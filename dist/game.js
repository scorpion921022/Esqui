(()=>{var by=0,qp=1,Sy=2;var n0=1,Ud=2,Qi=3,Ts=0,pn=1,es=2,Es=0,Gr=1,Yr=2,Yp=3,$p=4,Ey=5,$s=100,wy=101,Ty=102,Ay=103,Ry=104,Cy=200,Iy=201,Py=202,Ly=203,au=204,cu=205,Dy=206,Uy=207,Ny=208,Fy=209,Oy=210,By=211,ky=212,zy=213,Hy=214,lu=0,hu=1,uu=2,$r=3,du=4,fu=5,pu=6,mu=7,Nd=0,Vy=1,Gy=2,ws=0,Wy=1,Xy=2,qy=3,Fd=4,Yy=5,$y=6,Zy=7;var i0=300,Zr=301,jr=302,gu=303,_u=304,_l=306,aa=1e3,js=1001,yu=1002,Fn=1003,jy=1004;var oc=1005;var Ii=1006,Th=1007;var Js=1008;var rs=1009,s0=1010,r0=1011,ca=1012,Od=1013,Ks=1014,Pi=1015,ba=1016,Bd=1017,kd=1018,Jr=1020,o0=35902,a0=1021,c0=1022,di=1023,l0=1024,h0=1025,Wr=1026,Kr=1027,zd=1028,Hd=1029,u0=1030,Vd=1031;var Gd=1033,Oc=33776,Bc=33777,kc=33778,zc=33779,xu=35840,vu=35841,Mu=35842,bu=35843,Su=36196,Eu=37492,wu=37496,Tu=37808,Au=37809,Ru=37810,Cu=37811,Iu=37812,Pu=37813,Lu=37814,Du=37815,Uu=37816,Nu=37817,Fu=37818,Ou=37819,Bu=37820,ku=37821,Hc=36492,zu=36494,Hu=36495,d0=36283,Vu=36284,Gu=36285,Wu=36286;var Vc=2300,Xu=2301,Ah=2302,Zp=2400,jp=2401,Jp=2402;var Jy=3200,Ky=3201;var Wd=0,Qy=1,bs="",Ye="srgb",oo="srgb-linear",yl="linear",pe="srgb";var br=7680;var Kp=519,tx=512,ex=513,nx=514,f0=515,ix=516,sx=517,rx=518,ox=519,qu=35044;var Qp="300 es",ns=2e3,Gc=2001,As=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Rh=Math.PI/180,Yu=180/Math.PI;function is(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(dn[n&255]+dn[n>>8&255]+dn[n>>16&255]+dn[n>>24&255]+"-"+dn[t&255]+dn[t>>8&255]+"-"+dn[t>>16&15|64]+dn[t>>24&255]+"-"+dn[e&63|128]+dn[e>>8&255]+"-"+dn[e>>16&255]+dn[e>>24&255]+dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]).toLowerCase()}function an(n,t,e){return Math.max(t,Math.min(e,n))}function ax(n,t){return(n%t+t)%t}function Ch(n,t,e){return(1-e)*n+e*t}function Ci(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function me(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var et=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(an(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},$t=class n{constructor(t,e,i,s,r,o,a,c,h){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,h)}set(t,e,i,s,r,o,a,c,h){let l=this.elements;return l[0]=t,l[1]=s,l[2]=a,l[3]=e,l[4]=r,l[5]=c,l[6]=i,l[7]=o,l[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],h=i[1],l=i[4],d=i[7],u=i[2],f=i[5],m=i[8],_=s[0],g=s[3],p=s[6],M=s[1],b=s[4],y=s[7],L=s[2],T=s[5],C=s[8];return r[0]=o*_+a*M+c*L,r[3]=o*g+a*b+c*T,r[6]=o*p+a*y+c*C,r[1]=h*_+l*M+d*L,r[4]=h*g+l*b+d*T,r[7]=h*p+l*y+d*C,r[2]=u*_+f*M+m*L,r[5]=u*g+f*b+m*T,r[8]=u*p+f*y+m*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],h=t[7],l=t[8];return e*o*l-e*a*h-i*r*l+i*a*c+s*r*h-s*o*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],h=t[7],l=t[8],d=l*o-a*h,u=a*c-l*r,f=h*r-o*c,m=e*d+i*u+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return t[0]=d*_,t[1]=(s*h-l*i)*_,t[2]=(a*i-s*o)*_,t[3]=u*_,t[4]=(l*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=f*_,t[7]=(i*c-h*e)*_,t[8]=(o*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let c=Math.cos(r),h=Math.sin(r);return this.set(i*c,i*h,-i*(c*o+h*a)+o+t,-s*h,s*c,-s*(-h*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ih.makeScale(t,e)),this}rotate(t){return this.premultiply(Ih.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ih.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ih=new $t;function p0(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Wc(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function cx(){let n=Wc("canvas");return n.style.display="block",n}var tm={};function ea(n){n in tm||(tm[n]=!0,console.warn(n))}function lx(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function hx(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function ux(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var se={enabled:!0,workingColorSpace:oo,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===pe&&(n.r=ss(n.r),n.g=ss(n.g),n.b=ss(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===pe&&(n.r=Xr(n.r),n.g=Xr(n.g),n.b=Xr(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===bs?yl:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function ss(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Xr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var em=[.64,.33,.3,.6,.15,.06],nm=[.2126,.7152,.0722],im=[.3127,.329],sm=new $t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),rm=new $t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);se.define({[oo]:{primaries:em,whitePoint:im,transfer:yl,toXYZ:sm,fromXYZ:rm,luminanceCoefficients:nm,workingColorSpaceConfig:{unpackColorSpace:Ye},outputColorSpaceConfig:{drawingBufferColorSpace:Ye}},[Ye]:{primaries:em,whitePoint:im,transfer:pe,toXYZ:sm,fromXYZ:rm,luminanceCoefficients:nm,outputColorSpaceConfig:{drawingBufferColorSpace:Ye}}});var Sr,$u=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Sr===void 0&&(Sr=Wc("canvas")),Sr.width=t.width,Sr.height=t.height;let i=Sr.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Sr}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Wc("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ss(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ss(e[i]/255)*255):e[i]=ss(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},dx=0,Xc=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:dx++}),this.uuid=is(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ph(s[o].image)):r.push(Ph(s[o]))}else r=Ph(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Ph(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?$u.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var fx=0,Cn=class n extends As{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=js,s=js,r=Ii,o=Js,a=di,c=rs,h=n.DEFAULT_ANISOTROPY,l=bs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:fx++}),this.uuid=is(),this.name="",this.source=new Xc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=c,this.offset=new et(0,0),this.repeat=new et(1,1),this.center=new et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $t,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==i0)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case aa:t.x=t.x-Math.floor(t.x);break;case js:t.x=t.x<0?0:1;break;case yu:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case aa:t.y=t.y-Math.floor(t.y);break;case js:t.y=t.y<0?0:1;break;case yu:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Cn.DEFAULT_IMAGE=null;Cn.DEFAULT_MAPPING=i0;Cn.DEFAULT_ANISOTROPY=1;var Oe=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,h=c[0],l=c[4],d=c[8],u=c[1],f=c[5],m=c[9],_=c[2],g=c[6],p=c[10];if(Math.abs(l-u)<.01&&Math.abs(d-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(l+u)<.1&&Math.abs(d+_)<.1&&Math.abs(m+g)<.1&&Math.abs(h+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(h+1)/2,y=(f+1)/2,L=(p+1)/2,T=(l+u)/4,C=(d+_)/4,I=(m+g)/4;return b>y&&b>L?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=T/i,r=C/i):y>L?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=T/s,r=I/s):L<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),i=C/r,s=I/r),this.set(i,s,r,e),this}let M=Math.sqrt((g-m)*(g-m)+(d-_)*(d-_)+(u-l)*(u-l));return Math.abs(M)<.001&&(M=1),this.x=(g-m)/M,this.y=(d-_)/M,this.z=(u-l)/M,this.w=Math.acos((h+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Zu=class extends As{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Oe(0,0,t,e),this.scissorTest=!1,this.viewport=new Oe(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ii,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new Cn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Xc(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},os=class extends Zu{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},qc=class extends Cn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Fn,this.minFilter=Fn,this.wrapR=js,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ju=class extends Cn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Fn,this.minFilter=Fn,this.wrapR=js,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var fi=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],h=i[s+1],l=i[s+2],d=i[s+3],u=r[o+0],f=r[o+1],m=r[o+2],_=r[o+3];if(a===0){t[e+0]=c,t[e+1]=h,t[e+2]=l,t[e+3]=d;return}if(a===1){t[e+0]=u,t[e+1]=f,t[e+2]=m,t[e+3]=_;return}if(d!==_||c!==u||h!==f||l!==m){let g=1-a,p=c*u+h*f+l*m+d*_,M=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){let L=Math.sqrt(b),T=Math.atan2(L,p*M);g=Math.sin(g*T)/L,a=Math.sin(a*T)/L}let y=a*M;if(c=c*g+u*y,h=h*g+f*y,l=l*g+m*y,d=d*g+_*y,g===1-a){let L=1/Math.sqrt(c*c+h*h+l*l+d*d);c*=L,h*=L,l*=L,d*=L}}t[e]=c,t[e+1]=h,t[e+2]=l,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],c=i[s+1],h=i[s+2],l=i[s+3],d=r[o],u=r[o+1],f=r[o+2],m=r[o+3];return t[e]=a*m+l*d+c*f-h*u,t[e+1]=c*m+l*u+h*d-a*f,t[e+2]=h*m+l*f+a*u-c*d,t[e+3]=l*m-a*d-c*u-h*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,h=a(i/2),l=a(s/2),d=a(r/2),u=c(i/2),f=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=u*l*d+h*f*m,this._y=h*f*d-u*l*m,this._z=h*l*m+u*f*d,this._w=h*l*d-u*f*m;break;case"YXZ":this._x=u*l*d+h*f*m,this._y=h*f*d-u*l*m,this._z=h*l*m-u*f*d,this._w=h*l*d+u*f*m;break;case"ZXY":this._x=u*l*d-h*f*m,this._y=h*f*d+u*l*m,this._z=h*l*m+u*f*d,this._w=h*l*d-u*f*m;break;case"ZYX":this._x=u*l*d-h*f*m,this._y=h*f*d+u*l*m,this._z=h*l*m-u*f*d,this._w=h*l*d+u*f*m;break;case"YZX":this._x=u*l*d+h*f*m,this._y=h*f*d+u*l*m,this._z=h*l*m-u*f*d,this._w=h*l*d-u*f*m;break;case"XZY":this._x=u*l*d-h*f*m,this._y=h*f*d-u*l*m,this._z=h*l*m+u*f*d,this._w=h*l*d+u*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],h=e[2],l=e[6],d=e[10],u=i+a+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(l-c)*f,this._y=(r-h)*f,this._z=(o-s)*f}else if(i>a&&i>d){let f=2*Math.sqrt(1+i-a-d);this._w=(l-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+h)/f}else if(a>d){let f=2*Math.sqrt(1+a-i-d);this._w=(r-h)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+l)/f}else{let f=2*Math.sqrt(1+d-i-a);this._w=(o-s)/f,this._x=(r+h)/f,this._y=(c+l)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(an(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,h=e._z,l=e._w;return this._x=i*l+o*a+s*h-r*c,this._y=s*l+o*c+r*a-i*h,this._z=r*l+o*h+i*c-s*a,this._w=o*l-i*a-s*c-r*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*i+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let h=Math.sqrt(c),l=Math.atan2(h,a),d=Math.sin((1-e)*l)/h,u=Math.sin(e*l)/h;return this._w=o*d+this._w*u,this._x=i*d+this._x*u,this._y=s*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(om.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(om.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,h=2*(o*s-a*i),l=2*(a*e-r*s),d=2*(r*i-o*e);return this.x=e+c*h+o*d-a*l,this.y=i+c*l+a*h-r*d,this.z=s+c*d+r*l-o*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Lh.copy(this).projectOnVector(t),this.sub(Lh)}reflect(t){return this.sub(Lh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(an(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Lh=new P,om=new fi,as=class{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(li.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(li.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=li.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,li):li.fromBufferAttribute(r,o),li.applyMatrix4(t.matrixWorld),this.expandByPoint(li);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ac.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ac.copy(i.boundingBox)),ac.applyMatrix4(t.matrixWorld),this.union(ac)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,li),li.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(qo),cc.subVectors(this.max,qo),Er.subVectors(t.a,qo),wr.subVectors(t.b,qo),Tr.subVectors(t.c,qo),gs.subVectors(wr,Er),_s.subVectors(Tr,wr),Hs.subVectors(Er,Tr);let e=[0,-gs.z,gs.y,0,-_s.z,_s.y,0,-Hs.z,Hs.y,gs.z,0,-gs.x,_s.z,0,-_s.x,Hs.z,0,-Hs.x,-gs.y,gs.x,0,-_s.y,_s.x,0,-Hs.y,Hs.x,0];return!Dh(e,Er,wr,Tr,cc)||(e=[1,0,0,0,1,0,0,0,1],!Dh(e,Er,wr,Tr,cc))?!1:(lc.crossVectors(gs,_s),e=[lc.x,lc.y,lc.z],Dh(e,Er,wr,Tr,cc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,li).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(li).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:($i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),$i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),$i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),$i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),$i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),$i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),$i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),$i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints($i),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},$i=[new P,new P,new P,new P,new P,new P,new P,new P],li=new P,ac=new as,Er=new P,wr=new P,Tr=new P,gs=new P,_s=new P,Hs=new P,qo=new P,cc=new P,lc=new P,Vs=new P;function Dh(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Vs.fromArray(n,r);let a=s.x*Math.abs(Vs.x)+s.y*Math.abs(Vs.y)+s.z*Math.abs(Vs.z),c=t.dot(Vs),h=e.dot(Vs),l=i.dot(Vs);if(Math.max(-Math.max(c,h,l),Math.min(c,h,l))>a)return!1}return!0}var px=new as,Yo=new P,Uh=new P,Rs=class{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):px.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Yo.subVectors(t,this.center);let e=Yo.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Yo,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Uh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Yo.copy(t.center).add(Uh)),this.expandByPoint(Yo.copy(t.center).sub(Uh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Zi=new P,Nh=new P,hc=new P,ys=new P,Fh=new P,uc=new P,Oh=new P,Yc=class{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Zi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Zi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Zi.copy(this.origin).addScaledVector(this.direction,e),Zi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Nh.copy(t).add(e).multiplyScalar(.5),hc.copy(e).sub(t).normalize(),ys.copy(this.origin).sub(Nh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(hc),a=ys.dot(this.direction),c=-ys.dot(hc),h=ys.lengthSq(),l=Math.abs(1-o*o),d,u,f,m;if(l>0)if(d=o*c-a,u=o*a-c,m=r*l,d>=0)if(u>=-m)if(u<=m){let _=1/l;d*=_,u*=_,f=d*(d+o*u+2*a)+u*(o*d+u+2*c)+h}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+h;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+h;else u<=-m?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+h):u<=m?(d=0,u=Math.min(Math.max(-r,-c),r),f=u*(u+2*c)+h):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+h);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Nh).addScaledVector(hc,u),f}intersectSphere(t,e){Zi.subVectors(t.center,this.origin);let i=Zi.dot(this.direction),s=Zi.dot(Zi)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c,h=1/this.direction.x,l=1/this.direction.y,d=1/this.direction.z,u=this.origin;return h>=0?(i=(t.min.x-u.x)*h,s=(t.max.x-u.x)*h):(i=(t.max.x-u.x)*h,s=(t.min.x-u.x)*h),l>=0?(r=(t.min.y-u.y)*l,o=(t.max.y-u.y)*l):(r=(t.max.y-u.y)*l,o=(t.min.y-u.y)*l),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-u.z)*d,c=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,c=(t.min.z-u.z)*d),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Zi)!==null}intersectTriangle(t,e,i,s,r){Fh.subVectors(e,t),uc.subVectors(i,t),Oh.crossVectors(Fh,uc);let o=this.direction.dot(Oh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ys.subVectors(this.origin,t);let c=a*this.direction.dot(uc.crossVectors(ys,uc));if(c<0)return null;let h=a*this.direction.dot(Fh.cross(ys));if(h<0||c+h>o)return null;let l=-a*ys.dot(Oh);return l<0?null:this.at(l/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ue=class n{constructor(t,e,i,s,r,o,a,c,h,l,d,u,f,m,_,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,h,l,d,u,f,m,_,g)}set(t,e,i,s,r,o,a,c,h,l,d,u,f,m,_,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=h,p[6]=l,p[10]=d,p[14]=u,p[3]=f,p[7]=m,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Ar.setFromMatrixColumn(t,0).length(),r=1/Ar.setFromMatrixColumn(t,1).length(),o=1/Ar.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),h=Math.sin(s),l=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=o*l,f=o*d,m=a*l,_=a*d;e[0]=c*l,e[4]=-c*d,e[8]=h,e[1]=f+m*h,e[5]=u-_*h,e[9]=-a*c,e[2]=_-u*h,e[6]=m+f*h,e[10]=o*c}else if(t.order==="YXZ"){let u=c*l,f=c*d,m=h*l,_=h*d;e[0]=u+_*a,e[4]=m*a-f,e[8]=o*h,e[1]=o*d,e[5]=o*l,e[9]=-a,e[2]=f*a-m,e[6]=_+u*a,e[10]=o*c}else if(t.order==="ZXY"){let u=c*l,f=c*d,m=h*l,_=h*d;e[0]=u-_*a,e[4]=-o*d,e[8]=m+f*a,e[1]=f+m*a,e[5]=o*l,e[9]=_-u*a,e[2]=-o*h,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let u=o*l,f=o*d,m=a*l,_=a*d;e[0]=c*l,e[4]=m*h-f,e[8]=u*h+_,e[1]=c*d,e[5]=_*h+u,e[9]=f*h-m,e[2]=-h,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let u=o*c,f=o*h,m=a*c,_=a*h;e[0]=c*l,e[4]=_-u*d,e[8]=m*d+f,e[1]=d,e[5]=o*l,e[9]=-a*l,e[2]=-h*l,e[6]=f*d+m,e[10]=u-_*d}else if(t.order==="XZY"){let u=o*c,f=o*h,m=a*c,_=a*h;e[0]=c*l,e[4]=-d,e[8]=h*l,e[1]=u*d+_,e[5]=o*l,e[9]=f*d-m,e[2]=m*d-f,e[6]=a*l,e[10]=_*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(mx,t,gx)}lookAt(t,e,i){let s=this.elements;return Un.subVectors(t,e),Un.lengthSq()===0&&(Un.z=1),Un.normalize(),xs.crossVectors(i,Un),xs.lengthSq()===0&&(Math.abs(i.z)===1?Un.x+=1e-4:Un.z+=1e-4,Un.normalize(),xs.crossVectors(i,Un)),xs.normalize(),dc.crossVectors(Un,xs),s[0]=xs.x,s[4]=dc.x,s[8]=Un.x,s[1]=xs.y,s[5]=dc.y,s[9]=Un.y,s[2]=xs.z,s[6]=dc.z,s[10]=Un.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],h=i[12],l=i[1],d=i[5],u=i[9],f=i[13],m=i[2],_=i[6],g=i[10],p=i[14],M=i[3],b=i[7],y=i[11],L=i[15],T=s[0],C=s[4],I=s[8],E=s[12],v=s[1],R=s[5],O=s[9],F=s[13],H=s[2],Y=s[6],V=s[10],Q=s[14],G=s[3],at=s[7],ut=s[11],pt=s[15];return r[0]=o*T+a*v+c*H+h*G,r[4]=o*C+a*R+c*Y+h*at,r[8]=o*I+a*O+c*V+h*ut,r[12]=o*E+a*F+c*Q+h*pt,r[1]=l*T+d*v+u*H+f*G,r[5]=l*C+d*R+u*Y+f*at,r[9]=l*I+d*O+u*V+f*ut,r[13]=l*E+d*F+u*Q+f*pt,r[2]=m*T+_*v+g*H+p*G,r[6]=m*C+_*R+g*Y+p*at,r[10]=m*I+_*O+g*V+p*ut,r[14]=m*E+_*F+g*Q+p*pt,r[3]=M*T+b*v+y*H+L*G,r[7]=M*C+b*R+y*Y+L*at,r[11]=M*I+b*O+y*V+L*ut,r[15]=M*E+b*F+y*Q+L*pt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],h=t[13],l=t[2],d=t[6],u=t[10],f=t[14],m=t[3],_=t[7],g=t[11],p=t[15];return m*(+r*c*d-s*h*d-r*a*u+i*h*u+s*a*f-i*c*f)+_*(+e*c*f-e*h*u+r*o*u-s*o*f+s*h*l-r*c*l)+g*(+e*h*d-e*a*f-r*o*d+i*o*f+r*a*l-i*h*l)+p*(-s*a*l-e*c*d+e*a*u+s*o*d-i*o*u+i*c*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],h=t[7],l=t[8],d=t[9],u=t[10],f=t[11],m=t[12],_=t[13],g=t[14],p=t[15],M=d*g*h-_*u*h+_*c*f-a*g*f-d*c*p+a*u*p,b=m*u*h-l*g*h-m*c*f+o*g*f+l*c*p-o*u*p,y=l*_*h-m*d*h+m*a*f-o*_*f-l*a*p+o*d*p,L=m*d*c-l*_*c-m*a*u+o*_*u+l*a*g-o*d*g,T=e*M+i*b+s*y+r*L;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/T;return t[0]=M*C,t[1]=(_*u*r-d*g*r-_*s*f+i*g*f+d*s*p-i*u*p)*C,t[2]=(a*g*r-_*c*r+_*s*h-i*g*h-a*s*p+i*c*p)*C,t[3]=(d*c*r-a*u*r-d*s*h+i*u*h+a*s*f-i*c*f)*C,t[4]=b*C,t[5]=(l*g*r-m*u*r+m*s*f-e*g*f-l*s*p+e*u*p)*C,t[6]=(m*c*r-o*g*r-m*s*h+e*g*h+o*s*p-e*c*p)*C,t[7]=(o*u*r-l*c*r+l*s*h-e*u*h-o*s*f+e*c*f)*C,t[8]=y*C,t[9]=(m*d*r-l*_*r-m*i*f+e*_*f+l*i*p-e*d*p)*C,t[10]=(o*_*r-m*a*r+m*i*h-e*_*h-o*i*p+e*a*p)*C,t[11]=(l*a*r-o*d*r-l*i*h+e*d*h+o*i*f-e*a*f)*C,t[12]=L*C,t[13]=(l*_*s-m*d*s+m*i*u-e*_*u-l*i*g+e*d*g)*C,t[14]=(m*a*s-o*_*s-m*i*c+e*_*c+o*i*g-e*a*g)*C,t[15]=(o*d*s-l*a*s+l*i*c-e*d*c-o*i*u+e*a*u)*C,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,h=r*o,l=r*a;return this.set(h*o+i,h*a-s*c,h*c+s*a,0,h*a+s*c,l*a+i,l*c-s*o,0,h*c-s*a,l*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,h=r+r,l=o+o,d=a+a,u=r*h,f=r*l,m=r*d,_=o*l,g=o*d,p=a*d,M=c*h,b=c*l,y=c*d,L=i.x,T=i.y,C=i.z;return s[0]=(1-(_+p))*L,s[1]=(f+y)*L,s[2]=(m-b)*L,s[3]=0,s[4]=(f-y)*T,s[5]=(1-(u+p))*T,s[6]=(g+M)*T,s[7]=0,s[8]=(m+b)*C,s[9]=(g-M)*C,s[10]=(1-(u+_))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Ar.set(s[0],s[1],s[2]).length(),o=Ar.set(s[4],s[5],s[6]).length(),a=Ar.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],hi.copy(this);let h=1/r,l=1/o,d=1/a;return hi.elements[0]*=h,hi.elements[1]*=h,hi.elements[2]*=h,hi.elements[4]*=l,hi.elements[5]*=l,hi.elements[6]*=l,hi.elements[8]*=d,hi.elements[9]*=d,hi.elements[10]*=d,e.setFromRotationMatrix(hi),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=ns){let c=this.elements,h=2*r/(e-t),l=2*r/(i-s),d=(e+t)/(e-t),u=(i+s)/(i-s),f,m;if(a===ns)f=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===Gc)f=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=l,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=ns){let c=this.elements,h=1/(e-t),l=1/(i-s),d=1/(o-r),u=(e+t)*h,f=(i+s)*l,m,_;if(a===ns)m=(o+r)*d,_=-2*d;else if(a===Gc)m=r*d,_=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*h,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*l,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=_,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Ar=new P,hi=new ue,mx=new P(0,0,0),gx=new P(1,1,1),xs=new P,dc=new P,Un=new P,am=new ue,cm=new fi,pi=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],h=s[5],l=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(an(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,h),this._z=0);break;case"YXZ":this._x=Math.asin(-an(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(an(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-an(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(an(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-l,h),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-an(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,h),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-l,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return am.makeRotationFromQuaternion(t),this.setFromRotationMatrix(am,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return cm.setFromEuler(this),this.setFromQuaternion(cm,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};pi.DEFAULT_ORDER="XYZ";var $c=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},_x=0,lm=new P,Rr=new fi,ji=new ue,fc=new P,$o=new P,yx=new P,xx=new fi,hm=new P(1,0,0),um=new P(0,1,0),dm=new P(0,0,1),fm={type:"added"},vx={type:"removed"},Cr={type:"childadded",child:null},Bh={type:"childremoved",child:null},cn=class n extends As{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_x++}),this.uuid=is(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new P,e=new pi,i=new fi,s=new P(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ue},normalMatrix:{value:new $t}}),this.matrix=new ue,this.matrixWorld=new ue,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new $c,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Rr.setFromAxisAngle(t,e),this.quaternion.multiply(Rr),this}rotateOnWorldAxis(t,e){return Rr.setFromAxisAngle(t,e),this.quaternion.premultiply(Rr),this}rotateX(t){return this.rotateOnAxis(hm,t)}rotateY(t){return this.rotateOnAxis(um,t)}rotateZ(t){return this.rotateOnAxis(dm,t)}translateOnAxis(t,e){return lm.copy(t).applyQuaternion(this.quaternion),this.position.add(lm.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(hm,t)}translateY(t){return this.translateOnAxis(um,t)}translateZ(t){return this.translateOnAxis(dm,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ji.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?fc.copy(t):fc.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),$o.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ji.lookAt($o,fc,this.up):ji.lookAt(fc,$o,this.up),this.quaternion.setFromRotationMatrix(ji),s&&(ji.extractRotation(s.matrixWorld),Rr.setFromRotationMatrix(ji),this.quaternion.premultiply(Rr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(fm),Cr.child=t,this.dispatchEvent(Cr),Cr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(vx),Bh.child=t,this.dispatchEvent(Bh),Bh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ji.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ji.multiply(t.parent.matrixWorld)),t.applyMatrix4(ji),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(fm),Cr.child=t,this.dispatchEvent(Cr),Cr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($o,t,yx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($o,xx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let h=0,l=c.length;h<l;h++){let d=c[h];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,h=this.material.length;c<h;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),h=o(t.textures),l=o(t.images),d=o(t.shapes),u=o(t.skeletons),f=o(t.animations),m=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),h.length>0&&(i.textures=h),l.length>0&&(i.images=l),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){let c=[];for(let h in a){let l=a[h];delete l.metadata,c.push(l)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};cn.DEFAULT_UP=new P(0,1,0);cn.DEFAULT_MATRIX_AUTO_UPDATE=!0;cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ui=new P,Ji=new P,kh=new P,Ki=new P,Ir=new P,Pr=new P,pm=new P,zh=new P,Hh=new P,Vh=new P,Gh=new Oe,Wh=new Oe,Xh=new Oe,Ss=class n{constructor(t=new P,e=new P,i=new P){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),ui.subVectors(t,e),s.cross(ui);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){ui.subVectors(s,e),Ji.subVectors(i,e),kh.subVectors(t,e);let o=ui.dot(ui),a=ui.dot(Ji),c=ui.dot(kh),h=Ji.dot(Ji),l=Ji.dot(kh),d=o*h-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(h*c-a*l)*u,m=(o*l-a*c)*u;return r.set(1-f-m,m,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Ki)===null?!1:Ki.x>=0&&Ki.y>=0&&Ki.x+Ki.y<=1}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,Ki)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ki.x),c.addScaledVector(o,Ki.y),c.addScaledVector(a,Ki.z),c)}static getInterpolatedAttribute(t,e,i,s,r,o){return Gh.setScalar(0),Wh.setScalar(0),Xh.setScalar(0),Gh.fromBufferAttribute(t,e),Wh.fromBufferAttribute(t,i),Xh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Gh,r.x),o.addScaledVector(Wh,r.y),o.addScaledVector(Xh,r.z),o}static isFrontFacing(t,e,i,s){return ui.subVectors(i,e),Ji.subVectors(t,e),ui.cross(Ji).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ui.subVectors(this.c,this.b),Ji.subVectors(this.a,this.b),ui.cross(Ji).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Ir.subVectors(s,i),Pr.subVectors(r,i),zh.subVectors(t,i);let c=Ir.dot(zh),h=Pr.dot(zh);if(c<=0&&h<=0)return e.copy(i);Hh.subVectors(t,s);let l=Ir.dot(Hh),d=Pr.dot(Hh);if(l>=0&&d<=l)return e.copy(s);let u=c*d-l*h;if(u<=0&&c>=0&&l<=0)return o=c/(c-l),e.copy(i).addScaledVector(Ir,o);Vh.subVectors(t,r);let f=Ir.dot(Vh),m=Pr.dot(Vh);if(m>=0&&f<=m)return e.copy(r);let _=f*h-c*m;if(_<=0&&h>=0&&m<=0)return a=h/(h-m),e.copy(i).addScaledVector(Pr,a);let g=l*m-f*d;if(g<=0&&d-l>=0&&f-m>=0)return pm.subVectors(r,s),a=(d-l)/(d-l+(f-m)),e.copy(s).addScaledVector(pm,a);let p=1/(g+_+u);return o=_*p,a=u*p,e.copy(i).addScaledVector(Ir,o).addScaledVector(Pr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},m0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vs={h:0,s:0,l:0},pc={h:0,s:0,l:0};function qh(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Bt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ye){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,se.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=se.workingColorSpace){return this.r=t,this.g=e,this.b=i,se.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=se.workingColorSpace){if(t=ax(t,1),e=an(e,0,1),i=an(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=qh(o,r,t+1/3),this.g=qh(o,r,t),this.b=qh(o,r,t-1/3)}return se.toWorkingColorSpace(this,s),this}setStyle(t,e=Ye){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ye){let i=m0[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ss(t.r),this.g=ss(t.g),this.b=ss(t.b),this}copyLinearToSRGB(t){return this.r=Xr(t.r),this.g=Xr(t.g),this.b=Xr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ye){return se.fromWorkingColorSpace(fn.copy(this),t),Math.round(an(fn.r*255,0,255))*65536+Math.round(an(fn.g*255,0,255))*256+Math.round(an(fn.b*255,0,255))}getHexString(t=Ye){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=se.workingColorSpace){se.fromWorkingColorSpace(fn.copy(this),e);let i=fn.r,s=fn.g,r=fn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,h,l=(a+o)/2;if(a===o)c=0,h=0;else{let d=o-a;switch(h=l<=.5?d/(o+a):d/(2-o-a),o){case i:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-i)/d+2;break;case r:c=(i-s)/d+4;break}c/=6}return t.h=c,t.s=h,t.l=l,t}getRGB(t,e=se.workingColorSpace){return se.fromWorkingColorSpace(fn.copy(this),e),t.r=fn.r,t.g=fn.g,t.b=fn.b,t}getStyle(t=Ye){se.fromWorkingColorSpace(fn.copy(this),t);let e=fn.r,i=fn.g,s=fn.b;return t!==Ye?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(vs),this.setHSL(vs.h+t,vs.s+e,vs.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(vs),t.getHSL(pc);let i=Ch(vs.h,pc.h,e),s=Ch(vs.s,pc.s,e),r=Ch(vs.l,pc.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fn=new Bt;Bt.NAMES=m0;var Mx=0,Li=class extends As{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Mx++}),this.uuid=is(),this.name="",this.blending=Gr,this.side=Ts,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=au,this.blendDst=cu,this.blendEquation=$s,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Bt(0,0,0),this.blendAlpha=0,this.depthFunc=$r,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Kp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=br,this.stencilZFail=br,this.stencilZPass=br,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Gr&&(i.blending=this.blending),this.side!==Ts&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==au&&(i.blendSrc=this.blendSrc),this.blendDst!==cu&&(i.blendDst=this.blendDst),this.blendEquation!==$s&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==$r&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Kp&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==br&&(i.stencilFail=this.stencilFail),this.stencilZFail!==br&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==br&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},mn=class extends Li{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.combine=Nd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ge=new P,mc=new et,Pe=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=qu,this.updateRanges=[],this.gpuType=Pi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)mc.fromBufferAttribute(this,e),mc.applyMatrix3(t),this.setXY(e,mc.x,mc.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix3(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix4(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ge.fromBufferAttribute(this,e),Ge.applyNormalMatrix(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ge.fromBufferAttribute(this,e),Ge.transformDirection(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Ci(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=me(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ci(e,this.array)),e}setX(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ci(e,this.array)),e}setY(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ci(e,this.array)),e}setZ(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ci(e,this.array)),e}setW(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=me(e,this.array),i=me(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=me(e,this.array),i=me(i,this.array),s=me(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=me(e,this.array),i=me(i,this.array),s=me(s,this.array),r=me(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==qu&&(t.usage=this.usage),t}};var Zc=class extends Pe{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var jc=class extends Pe{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var de=class extends Pe{constructor(t,e,i){super(new Float32Array(t),e,i)}},bx=0,Jn=new ue,Yh=new cn,Lr=new P,Nn=new as,Zo=new as,sn=new P,Be=class n extends As{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bx++}),this.uuid=is(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(p0(t)?jc:Zc)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new $t().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Jn.makeRotationFromQuaternion(t),this.applyMatrix4(Jn),this}rotateX(t){return Jn.makeRotationX(t),this.applyMatrix4(Jn),this}rotateY(t){return Jn.makeRotationY(t),this.applyMatrix4(Jn),this}rotateZ(t){return Jn.makeRotationZ(t),this.applyMatrix4(Jn),this}translate(t,e,i){return Jn.makeTranslation(t,e,i),this.applyMatrix4(Jn),this}scale(t,e,i){return Jn.makeScale(t,e,i),this.applyMatrix4(Jn),this}lookAt(t){return Yh.lookAt(t),Yh.updateMatrix(),this.applyMatrix4(Yh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Lr).negate(),this.translate(Lr.x,Lr.y,Lr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new de(i,3))}else{for(let i=0,s=e.count;i<s;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new as);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Nn.setFromBufferAttribute(r),this.morphTargetsRelative?(sn.addVectors(this.boundingBox.min,Nn.min),this.boundingBox.expandByPoint(sn),sn.addVectors(this.boundingBox.max,Nn.max),this.boundingBox.expandByPoint(sn)):(this.boundingBox.expandByPoint(Nn.min),this.boundingBox.expandByPoint(Nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Rs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){let i=this.boundingSphere.center;if(Nn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Zo.setFromBufferAttribute(a),this.morphTargetsRelative?(sn.addVectors(Nn.min,Zo.min),Nn.expandByPoint(sn),sn.addVectors(Nn.max,Zo.max),Nn.expandByPoint(sn)):(Nn.expandByPoint(Zo.min),Nn.expandByPoint(Zo.max))}Nn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)sn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(sn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let h=0,l=a.count;h<l;h++)sn.fromBufferAttribute(a,h),c&&(Lr.fromBufferAttribute(t,h),sn.add(Lr)),s=Math.max(s,i.distanceToSquared(sn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Pe(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let I=0;I<i.count;I++)a[I]=new P,c[I]=new P;let h=new P,l=new P,d=new P,u=new et,f=new et,m=new et,_=new P,g=new P;function p(I,E,v){h.fromBufferAttribute(i,I),l.fromBufferAttribute(i,E),d.fromBufferAttribute(i,v),u.fromBufferAttribute(r,I),f.fromBufferAttribute(r,E),m.fromBufferAttribute(r,v),l.sub(h),d.sub(h),f.sub(u),m.sub(u);let R=1/(f.x*m.y-m.x*f.y);isFinite(R)&&(_.copy(l).multiplyScalar(m.y).addScaledVector(d,-f.y).multiplyScalar(R),g.copy(d).multiplyScalar(f.x).addScaledVector(l,-m.x).multiplyScalar(R),a[I].add(_),a[E].add(_),a[v].add(_),c[I].add(g),c[E].add(g),c[v].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let I=0,E=M.length;I<E;++I){let v=M[I],R=v.start,O=v.count;for(let F=R,H=R+O;F<H;F+=3)p(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let b=new P,y=new P,L=new P,T=new P;function C(I){L.fromBufferAttribute(s,I),T.copy(L);let E=a[I];b.copy(E),b.sub(L.multiplyScalar(L.dot(E))).normalize(),y.crossVectors(T,E);let R=y.dot(c[I])<0?-1:1;o.setXYZW(I,b.x,b.y,b.z,R)}for(let I=0,E=M.length;I<E;++I){let v=M[I],R=v.start,O=v.count;for(let F=R,H=R+O;F<H;F+=3)C(t.getX(F+0)),C(t.getX(F+1)),C(t.getX(F+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Pe(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let s=new P,r=new P,o=new P,a=new P,c=new P,h=new P,l=new P,d=new P;if(t)for(let u=0,f=t.count;u<f;u+=3){let m=t.getX(u+0),_=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,g),l.subVectors(o,r),d.subVectors(s,r),l.cross(d),a.fromBufferAttribute(i,m),c.fromBufferAttribute(i,_),h.fromBufferAttribute(i,g),a.add(l),c.add(l),h.add(l),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(g,h.x,h.y,h.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),l.subVectors(o,r),d.subVectors(s,r),l.cross(d),i.setXYZ(u+0,l.x,l.y,l.z),i.setXYZ(u+1,l.x,l.y,l.z),i.setXYZ(u+2,l.x,l.y,l.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)sn.fromBufferAttribute(t,e),sn.normalize(),t.setXYZ(e,sn.x,sn.y,sn.z)}toNonIndexed(){function t(a,c){let h=a.array,l=a.itemSize,d=a.normalized,u=new h.constructor(c.length*l),f=0,m=0;for(let _=0,g=c.length;_<g;_++){a.isInterleavedBufferAttribute?f=c[_]*a.data.stride+a.offset:f=c[_]*l;for(let p=0;p<l;p++)u[m++]=h[f++]}return new Pe(u,l,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],h=t(c,i);e.setAttribute(a,h)}let r=this.morphAttributes;for(let a in r){let c=[],h=r[a];for(let l=0,d=h.length;l<d;l++){let u=h[l],f=t(u,i);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let h=o[a];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let h in c)c[h]!==void 0&&(t[h]=c[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let h=i[c];t.data.attributes[c]=h.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let h=this.morphAttributes[c],l=[];for(let d=0,u=h.length;d<u;d++){let f=h[d];l.push(f.toJSON(t.data))}l.length>0&&(s[c]=l,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let h in s){let l=s[h];this.setAttribute(h,l.clone(e))}let r=t.morphAttributes;for(let h in r){let l=[],d=r[h];for(let u=0,f=d.length;u<f;u++)l.push(d[u].clone(e));this.morphAttributes[h]=l}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let h=0,l=o.length;h<l;h++){let d=o[h];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},mm=new ue,Gs=new Yc,gc=new Rs,gm=new P,_c=new P,yc=new P,xc=new P,$h=new P,vc=new P,_m=new P,Mc=new P,ee=class extends cn{constructor(t=new Be,e=new mn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){vc.set(0,0,0);for(let c=0,h=r.length;c<h;c++){let l=a[c],d=r[c];l!==0&&($h.fromBufferAttribute(d,t),o?vc.addScaledVector($h,l):vc.addScaledVector($h.sub(e),l))}e.add(vc)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),gc.copy(i.boundingSphere),gc.applyMatrix4(r),Gs.copy(t.ray).recast(t.near),!(gc.containsPoint(Gs.origin)===!1&&(Gs.intersectSphere(gc,gm)===null||Gs.origin.distanceToSquared(gm)>(t.far-t.near)**2))&&(mm.copy(r).invert(),Gs.copy(t.ray).applyMatrix4(mm),!(i.boundingBox!==null&&Gs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Gs)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,h=r.attributes.uv,l=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=u.length;m<_;m++){let g=u[m],p=o[g.materialIndex],M=Math.max(g.start,f.start),b=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let y=M,L=b;y<L;y+=3){let T=a.getX(y),C=a.getX(y+1),I=a.getX(y+2);s=bc(this,p,t,i,h,l,d,T,C,I),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){let M=a.getX(g),b=a.getX(g+1),y=a.getX(g+2);s=bc(this,o,t,i,h,l,d,M,b,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,_=u.length;m<_;m++){let g=u[m],p=o[g.materialIndex],M=Math.max(g.start,f.start),b=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let y=M,L=b;y<L;y+=3){let T=y,C=y+1,I=y+2;s=bc(this,p,t,i,h,l,d,T,C,I),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){let M=g,b=g+1,y=g+2;s=bc(this,o,t,i,h,l,d,M,b,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Sx(n,t,e,i,s,r,o,a){let c;if(t.side===pn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===Ts,a),c===null)return null;Mc.copy(a),Mc.applyMatrix4(n.matrixWorld);let h=e.ray.origin.distanceTo(Mc);return h<e.near||h>e.far?null:{distance:h,point:Mc.clone(),object:n}}function bc(n,t,e,i,s,r,o,a,c,h){n.getVertexPosition(a,_c),n.getVertexPosition(c,yc),n.getVertexPosition(h,xc);let l=Sx(n,t,e,i,_c,yc,xc,_m);if(l){let d=new P;Ss.getBarycoord(_m,_c,yc,xc,d),s&&(l.uv=Ss.getInterpolatedAttribute(s,a,c,h,d,new et)),r&&(l.uv1=Ss.getInterpolatedAttribute(r,a,c,h,d,new et)),o&&(l.normal=Ss.getInterpolatedAttribute(o,a,c,h,d,new P),l.normal.dot(i.direction)>0&&l.normal.multiplyScalar(-1));let u={a,b:c,c:h,normal:new P,materialIndex:0};Ss.getNormal(_c,yc,xc,u.normal),l.face=u,l.barycoord=d}return l}var rn=class n extends Be{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],h=[],l=[],d=[],u=0,f=0;m("z","y","x",-1,-1,i,e,t,o,r,0),m("z","y","x",1,-1,i,e,-t,o,r,1),m("x","z","y",1,1,t,i,e,s,o,2),m("x","z","y",1,-1,t,i,-e,s,o,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new de(h,3)),this.setAttribute("normal",new de(l,3)),this.setAttribute("uv",new de(d,2));function m(_,g,p,M,b,y,L,T,C,I,E){let v=y/C,R=L/I,O=y/2,F=L/2,H=T/2,Y=C+1,V=I+1,Q=0,G=0,at=new P;for(let ut=0;ut<V;ut++){let pt=ut*R-F;for(let Vt=0;Vt<Y;Vt++){let Qt=Vt*v-O;at[_]=Qt*M,at[g]=pt*b,at[p]=H,h.push(at.x,at.y,at.z),at[_]=0,at[g]=0,at[p]=T>0?1:-1,l.push(at.x,at.y,at.z),d.push(Vt/C),d.push(1-ut/I),Q+=1}}for(let ut=0;ut<I;ut++)for(let pt=0;pt<C;pt++){let Vt=u+pt+Y*ut,Qt=u+pt+Y*(ut+1),$=u+(pt+1)+Y*(ut+1),st=u+(pt+1)+Y*ut;c.push(Vt,Qt,st),c.push(Qt,$,st),G+=6}a.addGroup(f,G,E),f+=G,u+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Qr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Sn(n){let t={};for(let e=0;e<n.length;e++){let i=Qr(n[e]);for(let s in i)t[s]=i[s]}return t}function Ex(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function g0(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:se.workingColorSpace}var wx={clone:Qr,merge:Sn},Tx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ax=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Kn=class extends Li{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Tx,this.fragmentShader=Ax,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Qr(t.uniforms),this.uniformsGroups=Ex(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Jc=class extends cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ue,this.projectionMatrix=new ue,this.projectionMatrixInverse=new ue,this.coordinateSystem=ns}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ms=new P,ym=new et,xm=new et,En=class extends Jc{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Yu*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Rh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Yu*2*Math.atan(Math.tan(Rh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ms.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ms.x,Ms.y).multiplyScalar(-t/Ms.z),Ms.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ms.x,Ms.y).multiplyScalar(-t/Ms.z)}getViewSize(t,e){return this.getViewBounds(t,ym,xm),e.subVectors(xm,ym)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Rh*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,h=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/h,s*=o.width/c,i*=o.height/h}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Dr=-90,Ur=1,Ju=class extends cn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new En(Dr,Ur,t,e);s.layers=this.layers,this.add(s);let r=new En(Dr,Ur,t,e);r.layers=this.layers,this.add(r);let o=new En(Dr,Ur,t,e);o.layers=this.layers,this.add(o);let a=new En(Dr,Ur,t,e);a.layers=this.layers,this.add(a);let c=new En(Dr,Ur,t,e);c.layers=this.layers,this.add(c);let h=new En(Dr,Ur,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(let h of e)this.remove(h);if(t===ns)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Gc)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,h,l]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,h),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,s),t.render(e,l),t.setRenderTarget(d,u,f),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Kc=class extends Cn{constructor(t,e,i,s,r,o,a,c,h,l){t=t!==void 0?t:[],e=e!==void 0?e:Zr,super(t,e,i,s,r,o,a,c,h,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ku=class extends os{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Kc(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ii}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new rn(5,5,5),r=new Kn({name:"CubemapFromEquirect",uniforms:Qr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:pn,blending:Es});r.uniforms.tEquirect.value=e;let o=new ee(s,r),a=e.minFilter;return e.minFilter===Js&&(e.minFilter=Ii),new Ju(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Zh=new P,Rx=new P,Cx=new $t,ts=class{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Zh.subVectors(i,e).cross(Rx.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Zh),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Cx.getNormalMatrix(t),s=this.coplanarPoint(Zh).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ws=new Rs,Sc=new P,la=class{constructor(t=new ts,e=new ts,i=new ts,s=new ts,r=new ts,o=new ts){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ns){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],h=s[4],l=s[5],d=s[6],u=s[7],f=s[8],m=s[9],_=s[10],g=s[11],p=s[12],M=s[13],b=s[14],y=s[15];if(i[0].setComponents(c-r,u-h,g-f,y-p).normalize(),i[1].setComponents(c+r,u+h,g+f,y+p).normalize(),i[2].setComponents(c+o,u+l,g+m,y+M).normalize(),i[3].setComponents(c-o,u-l,g-m,y-M).normalize(),i[4].setComponents(c-a,u-d,g-_,y-b).normalize(),e===ns)i[5].setComponents(c+a,u+d,g+_,y+b).normalize();else if(e===Gc)i[5].setComponents(a,d,_,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ws.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ws.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ws)}intersectsSprite(t){return Ws.center.set(0,0,0),Ws.radius=.7071067811865476,Ws.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ws)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Sc.x=s.normal.x>0?t.max.x:t.min.x,Sc.y=s.normal.y>0?t.max.y:t.min.y,Sc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Sc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function _0(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Ix(n){let t=new WeakMap;function e(a,c){let h=a.array,l=a.usage,d=h.byteLength,u=n.createBuffer();n.bindBuffer(c,u),n.bufferData(c,h,l),a.onUploadCallback();let f;if(h instanceof Float32Array)f=n.FLOAT;else if(h instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)f=n.SHORT;else if(h instanceof Uint32Array)f=n.UNSIGNED_INT;else if(h instanceof Int32Array)f=n.INT;else if(h instanceof Int8Array)f=n.BYTE;else if(h instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:u,type:f,bytesPerElement:h.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,c,h){let l=c.array,d=c.updateRanges;if(n.bindBuffer(h,a),d.length===0)n.bufferSubData(h,0,l);else{d.sort((f,m)=>f.start-m.start);let u=0;for(let f=1;f<d.length;f++){let m=d[u],_=d[f];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++u,d[u]=_)}d.length=u+1;for(let f=0,m=d.length;f<m;f++){let _=d[f];n.bufferSubData(h,_.start*l.BYTES_PER_ELEMENT,l,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let l=t.get(a);(!l||l.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let h=t.get(a);if(h===void 0)t.set(a,e(a,c));else if(h.version<a.version){if(h.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,a,c),h.version=a.version}}return{get:s,remove:r,update:o}}var Cs=class n extends Be{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),h=a+1,l=c+1,d=t/a,u=e/c,f=[],m=[],_=[],g=[];for(let p=0;p<l;p++){let M=p*u-o;for(let b=0;b<h;b++){let y=b*d-r;m.push(y,-M,0),_.push(0,0,1),g.push(b/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let M=0;M<a;M++){let b=M+h*p,y=M+h*(p+1),L=M+1+h*(p+1),T=M+1+h*p;f.push(b,y,T),f.push(y,L,T)}this.setIndex(f),this.setAttribute("position",new de(m,3)),this.setAttribute("normal",new de(_,3)),this.setAttribute("uv",new de(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Px=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Lx=`#ifdef USE_ALPHAHASH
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
#endif`,Dx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ux=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Nx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Fx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ox=`#ifdef USE_AOMAP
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
#endif`,Bx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,kx=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,zx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Hx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Vx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Gx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Wx=`#ifdef USE_IRIDESCENCE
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
#endif`,Xx=`#ifdef USE_BUMPMAP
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
#endif`,qx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Yx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$x=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Zx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,jx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Jx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Kx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Qx=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,tv=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,ev=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,nv=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,iv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,sv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,rv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ov=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,av="gl_FragColor = linearToOutputTexel( gl_FragColor );",cv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,lv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,hv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,uv=`#ifdef USE_ENVMAP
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
#endif`,dv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,fv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,pv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,mv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_v=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,yv=`#ifdef USE_GRADIENTMAP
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
}`,xv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,vv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Mv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bv=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,Sv=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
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
	#endif
#endif`,Ev=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,wv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Tv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Av=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Rv=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Cv=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
	vec3 f0 = material.specularColor;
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Iv=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Pv=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Lv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Dv=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Uv=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Nv=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fv=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ov=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Bv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,kv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,zv=`#if defined( USE_POINTS_UV )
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
#endif`,Hv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Vv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Gv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Wv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Xv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qv=`#ifdef USE_MORPHTARGETS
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
#endif`,Yv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$v=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Zv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,jv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Qv=`#ifdef USE_NORMALMAP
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
#endif`,t2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,e2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,n2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,i2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,s2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,r2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,o2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,a2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,c2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,l2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,h2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,u2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,d2=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,f2=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,p2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,m2=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,g2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_2=`#ifdef USE_SKINNING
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
#endif`,y2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,x2=`#ifdef USE_SKINNING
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
#endif`,v2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,M2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,b2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,S2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,E2=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,w2=`#ifdef USE_TRANSMISSION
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
#endif`,T2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,A2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,I2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,P2=`uniform sampler2D t2D;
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
}`,L2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,D2=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,U2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,N2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,F2=`#include <common>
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
}`,O2=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,B2=`#define DISTANCE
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
}`,k2=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,z2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,H2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,V2=`uniform float scale;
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
}`,G2=`uniform vec3 diffuse;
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
}`,W2=`#include <common>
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
}`,X2=`uniform vec3 diffuse;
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
}`,q2=`#define LAMBERT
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
}`,Y2=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,$2=`#define MATCAP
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
}`,Z2=`#define MATCAP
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
}`,j2=`#define NORMAL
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
}`,J2=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,K2=`#define PHONG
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
}`,Q2=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,tM=`#define STANDARD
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
}`,eM=`#define STANDARD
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
#include <packing>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,nM=`#define TOON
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
}`,iM=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,sM=`uniform float size;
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
}`,rM=`uniform vec3 diffuse;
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
}`,oM=`#include <common>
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
}`,aM=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,cM=`uniform float rotation;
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
}`,lM=`uniform vec3 diffuse;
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
}`,jt={alphahash_fragment:Px,alphahash_pars_fragment:Lx,alphamap_fragment:Dx,alphamap_pars_fragment:Ux,alphatest_fragment:Nx,alphatest_pars_fragment:Fx,aomap_fragment:Ox,aomap_pars_fragment:Bx,batching_pars_vertex:kx,batching_vertex:zx,begin_vertex:Hx,beginnormal_vertex:Vx,bsdfs:Gx,iridescence_fragment:Wx,bumpmap_pars_fragment:Xx,clipping_planes_fragment:qx,clipping_planes_pars_fragment:Yx,clipping_planes_pars_vertex:$x,clipping_planes_vertex:Zx,color_fragment:jx,color_pars_fragment:Jx,color_pars_vertex:Kx,color_vertex:Qx,common:tv,cube_uv_reflection_fragment:ev,defaultnormal_vertex:nv,displacementmap_pars_vertex:iv,displacementmap_vertex:sv,emissivemap_fragment:rv,emissivemap_pars_fragment:ov,colorspace_fragment:av,colorspace_pars_fragment:cv,envmap_fragment:lv,envmap_common_pars_fragment:hv,envmap_pars_fragment:uv,envmap_pars_vertex:dv,envmap_physical_pars_fragment:Sv,envmap_vertex:fv,fog_vertex:pv,fog_pars_vertex:mv,fog_fragment:gv,fog_pars_fragment:_v,gradientmap_pars_fragment:yv,lightmap_pars_fragment:xv,lights_lambert_fragment:vv,lights_lambert_pars_fragment:Mv,lights_pars_begin:bv,lights_toon_fragment:Ev,lights_toon_pars_fragment:wv,lights_phong_fragment:Tv,lights_phong_pars_fragment:Av,lights_physical_fragment:Rv,lights_physical_pars_fragment:Cv,lights_fragment_begin:Iv,lights_fragment_maps:Pv,lights_fragment_end:Lv,logdepthbuf_fragment:Dv,logdepthbuf_pars_fragment:Uv,logdepthbuf_pars_vertex:Nv,logdepthbuf_vertex:Fv,map_fragment:Ov,map_pars_fragment:Bv,map_particle_fragment:kv,map_particle_pars_fragment:zv,metalnessmap_fragment:Hv,metalnessmap_pars_fragment:Vv,morphinstance_vertex:Gv,morphcolor_vertex:Wv,morphnormal_vertex:Xv,morphtarget_pars_vertex:qv,morphtarget_vertex:Yv,normal_fragment_begin:$v,normal_fragment_maps:Zv,normal_pars_fragment:jv,normal_pars_vertex:Jv,normal_vertex:Kv,normalmap_pars_fragment:Qv,clearcoat_normal_fragment_begin:t2,clearcoat_normal_fragment_maps:e2,clearcoat_pars_fragment:n2,iridescence_pars_fragment:i2,opaque_fragment:s2,packing:r2,premultiplied_alpha_fragment:o2,project_vertex:a2,dithering_fragment:c2,dithering_pars_fragment:l2,roughnessmap_fragment:h2,roughnessmap_pars_fragment:u2,shadowmap_pars_fragment:d2,shadowmap_pars_vertex:f2,shadowmap_vertex:p2,shadowmask_pars_fragment:m2,skinbase_vertex:g2,skinning_pars_vertex:_2,skinning_vertex:y2,skinnormal_vertex:x2,specularmap_fragment:v2,specularmap_pars_fragment:M2,tonemapping_fragment:b2,tonemapping_pars_fragment:S2,transmission_fragment:E2,transmission_pars_fragment:w2,uv_pars_fragment:T2,uv_pars_vertex:A2,uv_vertex:R2,worldpos_vertex:C2,background_vert:I2,background_frag:P2,backgroundCube_vert:L2,backgroundCube_frag:D2,cube_vert:U2,cube_frag:N2,depth_vert:F2,depth_frag:O2,distanceRGBA_vert:B2,distanceRGBA_frag:k2,equirect_vert:z2,equirect_frag:H2,linedashed_vert:V2,linedashed_frag:G2,meshbasic_vert:W2,meshbasic_frag:X2,meshlambert_vert:q2,meshlambert_frag:Y2,meshmatcap_vert:$2,meshmatcap_frag:Z2,meshnormal_vert:j2,meshnormal_frag:J2,meshphong_vert:K2,meshphong_frag:Q2,meshphysical_vert:tM,meshphysical_frag:eM,meshtoon_vert:nM,meshtoon_frag:iM,points_vert:sM,points_frag:rM,shadow_vert:oM,shadow_frag:aM,sprite_vert:cM,sprite_frag:lM},ht={common:{diffuse:{value:new Bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $t}},envmap:{envMap:{value:null},envMapRotation:{value:new $t},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $t},normalScale:{value:new et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0},uvTransform:{value:new $t}},sprite:{diffuse:{value:new Bt(16777215)},opacity:{value:1},center:{value:new et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}}},Ri={basic:{uniforms:Sn([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:Sn([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new Bt(0)}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:Sn([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new Bt(0)},specular:{value:new Bt(1118481)},shininess:{value:30}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:Sn([ht.common,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.roughnessmap,ht.metalnessmap,ht.fog,ht.lights,{emissive:{value:new Bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:Sn([ht.common,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.gradientmap,ht.fog,ht.lights,{emissive:{value:new Bt(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:Sn([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:Sn([ht.points,ht.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:Sn([ht.common,ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:Sn([ht.common,ht.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:Sn([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:Sn([ht.sprite,ht.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new $t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $t}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distanceRGBA:{uniforms:Sn([ht.common,ht.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distanceRGBA_vert,fragmentShader:jt.distanceRGBA_frag},shadow:{uniforms:Sn([ht.lights,ht.fog,{color:{value:new Bt(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};Ri.physical={uniforms:Sn([Ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $t},clearcoatNormalScale:{value:new et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $t},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $t},sheen:{value:0},sheenColor:{value:new Bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $t},transmissionSamplerSize:{value:new et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $t},attenuationDistance:{value:0},attenuationColor:{value:new Bt(0)},specularColor:{value:new Bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $t},anisotropyVector:{value:new et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $t}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};var Ec={r:0,b:0,g:0},Xs=new pi,hM=new ue;function uM(n,t,e,i,s,r,o){let a=new Bt(0),c=r===!0?0:1,h,l,d=null,u=0,f=null;function m(M){let b=M.isScene===!0?M.background:null;return b&&b.isTexture&&(b=(M.backgroundBlurriness>0?e:t).get(b)),b}function _(M){let b=!1,y=m(M);y===null?p(a,c):y&&y.isColor&&(p(y,1),b=!0);let L=n.xr.getEnvironmentBlendMode();L==="additive"?i.buffers.color.setClear(0,0,0,1,o):L==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||b)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(M,b){let y=m(b);y&&(y.isCubeTexture||y.mapping===_l)?(l===void 0&&(l=new ee(new rn(1,1,1),new Kn({name:"BackgroundCubeMaterial",uniforms:Qr(Ri.backgroundCube.uniforms),vertexShader:Ri.backgroundCube.vertexShader,fragmentShader:Ri.backgroundCube.fragmentShader,side:pn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(L,T,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(l)),Xs.copy(b.backgroundRotation),Xs.x*=-1,Xs.y*=-1,Xs.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Xs.y*=-1,Xs.z*=-1),l.material.uniforms.envMap.value=y,l.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(hM.makeRotationFromEuler(Xs)),l.material.toneMapped=se.getTransfer(y.colorSpace)!==pe,(d!==y||u!==y.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,d=y,u=y.version,f=n.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null)):y&&y.isTexture&&(h===void 0&&(h=new ee(new Cs(2,2),new Kn({name:"BackgroundMaterial",uniforms:Qr(Ri.background.uniforms),vertexShader:Ri.background.vertexShader,fragmentShader:Ri.background.fragmentShader,side:Ts,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=y,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.toneMapped=se.getTransfer(y.colorSpace)!==pe,y.matrixAutoUpdate===!0&&y.updateMatrix(),h.material.uniforms.uvTransform.value.copy(y.matrix),(d!==y||u!==y.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,d=y,u=y.version,f=n.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null))}function p(M,b){M.getRGB(Ec,g0(n)),i.buffers.color.setClear(Ec.r,Ec.g,Ec.b,b,o)}return{getClearColor:function(){return a},setClearColor:function(M,b=1){a.set(M),c=b,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,p(a,c)},render:_,addToRenderList:g}}function dM(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,o=!1;function a(v,R,O,F,H){let Y=!1,V=d(F,O,R);r!==V&&(r=V,h(r.object)),Y=f(v,F,O,H),Y&&m(v,F,O,H),H!==null&&t.update(H,n.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,y(v,R,O,F),H!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function c(){return n.createVertexArray()}function h(v){return n.bindVertexArray(v)}function l(v){return n.deleteVertexArray(v)}function d(v,R,O){let F=O.wireframe===!0,H=i[v.id];H===void 0&&(H={},i[v.id]=H);let Y=H[R.id];Y===void 0&&(Y={},H[R.id]=Y);let V=Y[F];return V===void 0&&(V=u(c()),Y[F]=V),V}function u(v){let R=[],O=[],F=[];for(let H=0;H<e;H++)R[H]=0,O[H]=0,F[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:O,attributeDivisors:F,object:v,attributes:{},index:null}}function f(v,R,O,F){let H=r.attributes,Y=R.attributes,V=0,Q=O.getAttributes();for(let G in Q)if(Q[G].location>=0){let ut=H[G],pt=Y[G];if(pt===void 0&&(G==="instanceMatrix"&&v.instanceMatrix&&(pt=v.instanceMatrix),G==="instanceColor"&&v.instanceColor&&(pt=v.instanceColor)),ut===void 0||ut.attribute!==pt||pt&&ut.data!==pt.data)return!0;V++}return r.attributesNum!==V||r.index!==F}function m(v,R,O,F){let H={},Y=R.attributes,V=0,Q=O.getAttributes();for(let G in Q)if(Q[G].location>=0){let ut=Y[G];ut===void 0&&(G==="instanceMatrix"&&v.instanceMatrix&&(ut=v.instanceMatrix),G==="instanceColor"&&v.instanceColor&&(ut=v.instanceColor));let pt={};pt.attribute=ut,ut&&ut.data&&(pt.data=ut.data),H[G]=pt,V++}r.attributes=H,r.attributesNum=V,r.index=F}function _(){let v=r.newAttributes;for(let R=0,O=v.length;R<O;R++)v[R]=0}function g(v){p(v,0)}function p(v,R){let O=r.newAttributes,F=r.enabledAttributes,H=r.attributeDivisors;O[v]=1,F[v]===0&&(n.enableVertexAttribArray(v),F[v]=1),H[v]!==R&&(n.vertexAttribDivisor(v,R),H[v]=R)}function M(){let v=r.newAttributes,R=r.enabledAttributes;for(let O=0,F=R.length;O<F;O++)R[O]!==v[O]&&(n.disableVertexAttribArray(O),R[O]=0)}function b(v,R,O,F,H,Y,V){V===!0?n.vertexAttribIPointer(v,R,O,H,Y):n.vertexAttribPointer(v,R,O,F,H,Y)}function y(v,R,O,F){_();let H=F.attributes,Y=O.getAttributes(),V=R.defaultAttributeValues;for(let Q in Y){let G=Y[Q];if(G.location>=0){let at=H[Q];if(at===void 0&&(Q==="instanceMatrix"&&v.instanceMatrix&&(at=v.instanceMatrix),Q==="instanceColor"&&v.instanceColor&&(at=v.instanceColor)),at!==void 0){let ut=at.normalized,pt=at.itemSize,Vt=t.get(at);if(Vt===void 0)continue;let Qt=Vt.buffer,$=Vt.type,st=Vt.bytesPerElement,Et=$===n.INT||$===n.UNSIGNED_INT||at.gpuType===Od;if(at.isInterleavedBufferAttribute){let ot=at.data,Nt=ot.stride,Wt=at.offset;if(ot.isInstancedInterleavedBuffer){for(let Ht=0;Ht<G.locationSize;Ht++)p(G.location+Ht,ot.meshPerAttribute);v.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let Ht=0;Ht<G.locationSize;Ht++)g(G.location+Ht);n.bindBuffer(n.ARRAY_BUFFER,Qt);for(let Ht=0;Ht<G.locationSize;Ht++)b(G.location+Ht,pt/G.locationSize,$,ut,Nt*st,(Wt+pt/G.locationSize*Ht)*st,Et)}else{if(at.isInstancedBufferAttribute){for(let ot=0;ot<G.locationSize;ot++)p(G.location+ot,at.meshPerAttribute);v.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let ot=0;ot<G.locationSize;ot++)g(G.location+ot);n.bindBuffer(n.ARRAY_BUFFER,Qt);for(let ot=0;ot<G.locationSize;ot++)b(G.location+ot,pt/G.locationSize,$,ut,pt*st,pt/G.locationSize*ot*st,Et)}}else if(V!==void 0){let ut=V[Q];if(ut!==void 0)switch(ut.length){case 2:n.vertexAttrib2fv(G.location,ut);break;case 3:n.vertexAttrib3fv(G.location,ut);break;case 4:n.vertexAttrib4fv(G.location,ut);break;default:n.vertexAttrib1fv(G.location,ut)}}}}M()}function L(){I();for(let v in i){let R=i[v];for(let O in R){let F=R[O];for(let H in F)l(F[H].object),delete F[H];delete R[O]}delete i[v]}}function T(v){if(i[v.id]===void 0)return;let R=i[v.id];for(let O in R){let F=R[O];for(let H in F)l(F[H].object),delete F[H];delete R[O]}delete i[v.id]}function C(v){for(let R in i){let O=i[R];if(O[v.id]===void 0)continue;let F=O[v.id];for(let H in F)l(F[H].object),delete F[H];delete O[v.id]}}function I(){E(),o=!0,r!==s&&(r=s,h(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:E,dispose:L,releaseStatesOfGeometry:T,releaseStatesOfProgram:C,initAttributes:_,enableAttribute:g,disableUnusedAttributes:M}}function fM(n,t,e){let i;function s(h){i=h}function r(h,l){n.drawArrays(i,h,l),e.update(l,i,1)}function o(h,l,d){d!==0&&(n.drawArraysInstanced(i,h,l,d),e.update(l,i,d))}function a(h,l,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,h,0,l,0,d);let f=0;for(let m=0;m<d;m++)f+=l[m];e.update(f,i,1)}function c(h,l,d,u){if(d===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<h.length;m++)o(h[m],l[m],u[m]);else{f.multiDrawArraysInstancedWEBGL(i,h,0,l,0,u,0,d);let m=0;for(let _=0;_<d;_++)m+=l[_]*u[_];e.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function pM(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==di&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let I=C===ba&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==rs&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Pi&&!I)}function c(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",l=c(h);l!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",l,"instead."),h=l);let d=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),L=m>0,T=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:h,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:M,maxVaryings:b,maxFragmentUniforms:y,vertexTextures:L,maxSamples:T}}function mM(n){let t=this,e=null,i=0,s=!1,r=!1,o=new ts,a=new $t,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||i!==0||s;return s=u,i=d.length,f},this.beginShadows=function(){r=!0,l(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=l(d,u,0)},this.setState=function(d,u,f){let m=d.clippingPlanes,_=d.clipIntersection,g=d.clipShadows,p=n.get(d);if(!s||m===null||m.length===0||r&&!g)r?l(null):h();else{let M=r?0:i,b=M*4,y=p.clippingState||null;c.value=y,y=l(m,u,b,f);for(let L=0;L!==b;++L)y[L]=e[L];p.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function h(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function l(d,u,f,m){let _=d!==null?d.length:0,g=null;if(_!==0){if(g=c.value,m!==!0||g===null){let p=f+_*4,M=u.matrixWorldInverse;a.getNormalMatrix(M),(g===null||g.length<p)&&(g=new Float32Array(p));for(let b=0,y=f;b!==_;++b,y+=4)o.copy(d[b]).applyMatrix4(M,a),o.normal.toArray(g,y),g[y+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}function gM(n){let t=new WeakMap;function e(o,a){return a===gu?o.mapping=Zr:a===_u&&(o.mapping=jr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===gu||a===_u)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let h=new Ku(c.height);return h.fromEquirectangularTexture(n,o),t.set(o,h),o.addEventListener("dispose",s),e(h.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var Qc=class extends Jc{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,a-=l*this.view.offsetY,c=a-l*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Hr=4,vm=[.125,.215,.35,.446,.526,.582],Zs=20,jh=new Qc,Mm=new Bt,Jh=null,Kh=0,Qh=0,tu=!1,Ys=(1+Math.sqrt(5))/2,Nr=1/Ys,bm=[new P(-Ys,Nr,0),new P(Ys,Nr,0),new P(-Nr,0,Ys),new P(Nr,0,Ys),new P(0,Ys,-Nr),new P(0,Ys,Nr),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],tl=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){Jh=this._renderer.getRenderTarget(),Kh=this._renderer.getActiveCubeFace(),Qh=this._renderer.getActiveMipmapLevel(),tu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Em(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Jh,Kh,Qh),this._renderer.xr.enabled=tu,t.scissorTest=!1,wc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Zr||t.mapping===jr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Jh=this._renderer.getRenderTarget(),Kh=this._renderer.getActiveCubeFace(),Qh=this._renderer.getActiveMipmapLevel(),tu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Ii,minFilter:Ii,generateMipmaps:!1,type:ba,format:di,colorSpace:oo,depthBuffer:!1},s=Sm(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Sm(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=_M(r)),this._blurMaterial=yM(r,t,e)}return s}_compileMaterial(t){let e=new ee(this._lodPlanes[0],t);this._renderer.compile(e,jh)}_sceneToCubeUV(t,e,i,s){let a=new En(90,1,e,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],l=this._renderer,d=l.autoClear,u=l.toneMapping;l.getClearColor(Mm),l.toneMapping=ws,l.autoClear=!1;let f=new mn({name:"PMREM.Background",side:pn,depthWrite:!1,depthTest:!1}),m=new ee(new rn,f),_=!1,g=t.background;g?g.isColor&&(f.color.copy(g),t.background=null,_=!0):(f.color.copy(Mm),_=!0);for(let p=0;p<6;p++){let M=p%3;M===0?(a.up.set(0,c[p],0),a.lookAt(h[p],0,0)):M===1?(a.up.set(0,0,c[p]),a.lookAt(0,h[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,h[p]));let b=this._cubeSize;wc(s,M*b,p>2?b:0,b,b),l.setRenderTarget(s),_&&l.render(m,a),l.render(t,a)}m.geometry.dispose(),m.material.dispose(),l.toneMapping=u,l.autoClear=d,t.background=g}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Zr||t.mapping===jr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=wm()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Em());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ee(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;wc(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,jh)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=bm[(s-r-1)%bm.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let c=this._renderer,h=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let l=3,d=new ee(this._lodPlanes[s],h),u=h.uniforms,f=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Zs-1),_=r/m,g=isFinite(r)?1+Math.floor(l*_):Zs;g>Zs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Zs}`);let p=[],M=0;for(let C=0;C<Zs;++C){let I=C/_,E=Math.exp(-I*I/2);p.push(E),C===0?M+=E:C<g&&(M+=2*E)}for(let C=0;C<p.length;C++)p[C]=p[C]/M;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=p,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:b}=this;u.dTheta.value=m,u.mipInt.value=b-i;let y=this._sizeLods[s],L=3*y*(s>b-Hr?s-b+Hr:0),T=4*(this._cubeSize-y);wc(e,L,T,3*y,2*y),c.setRenderTarget(e),c.render(d,jh)}};function _M(n){let t=[],e=[],i=[],s=n,r=n-Hr+1+vm.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>n-Hr?c=vm[o-n+Hr-1]:o===0&&(c=0),i.push(c);let h=1/(a-2),l=-h,d=1+h,u=[l,l,d,l,d,d,l,l,d,d,l,d],f=6,m=6,_=3,g=2,p=1,M=new Float32Array(_*m*f),b=new Float32Array(g*m*f),y=new Float32Array(p*m*f);for(let T=0;T<f;T++){let C=T%3*2/3-1,I=T>2?0:-1,E=[C,I,0,C+2/3,I,0,C+2/3,I+1,0,C,I,0,C+2/3,I+1,0,C,I+1,0];M.set(E,_*m*T),b.set(u,g*m*T);let v=[T,T,T,T,T,T];y.set(v,p*m*T)}let L=new Be;L.setAttribute("position",new Pe(M,_)),L.setAttribute("uv",new Pe(b,g)),L.setAttribute("faceIndex",new Pe(y,p)),t.push(L),s>Hr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Sm(n,t,e){let i=new os(n,t,e);return i.texture.mapping=_l,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function wc(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function yM(n,t,e){let i=new Float32Array(Zs),s=new P(0,1,0);return new Kn({name:"SphericalGaussianBlur",defines:{n:Zs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Xd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Es,depthTest:!1,depthWrite:!1})}function Em(){return new Kn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Xd(),fragmentShader:`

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
		`,blending:Es,depthTest:!1,depthWrite:!1})}function wm(){return new Kn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Xd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Es,depthTest:!1,depthWrite:!1})}function Xd(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function xM(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let c=a.mapping,h=c===gu||c===_u,l=c===Zr||c===jr;if(h||l){let d=t.get(a),u=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new tl(n)),d=h?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{let f=a.image;return h&&f&&f.height>0||l&&f&&s(f)?(e===null&&(e=new tl(n)),d=h?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let c=0,h=6;for(let l=0;l<h;l++)a[l]!==void 0&&c++;return c===h}function r(a){let c=a.target;c.removeEventListener("dispose",r);let h=t.get(c);h!==void 0&&(t.delete(c),h.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function vM(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&ea("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function MM(n,t,e,i){let s={},r=new WeakMap;function o(d){let u=d.target;u.index!==null&&t.remove(u.index);for(let m in u.attributes)t.remove(u.attributes[m]);for(let m in u.morphAttributes){let _=u.morphAttributes[m];for(let g=0,p=_.length;g<p;g++)t.remove(_[g])}u.removeEventListener("dispose",o),delete s[u.id];let f=r.get(u);f&&(t.remove(f),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(d,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function c(d){let u=d.attributes;for(let m in u)t.update(u[m],n.ARRAY_BUFFER);let f=d.morphAttributes;for(let m in f){let _=f[m];for(let g=0,p=_.length;g<p;g++)t.update(_[g],n.ARRAY_BUFFER)}}function h(d){let u=[],f=d.index,m=d.attributes.position,_=0;if(f!==null){let M=f.array;_=f.version;for(let b=0,y=M.length;b<y;b+=3){let L=M[b+0],T=M[b+1],C=M[b+2];u.push(L,T,T,C,C,L)}}else if(m!==void 0){let M=m.array;_=m.version;for(let b=0,y=M.length/3-1;b<y;b+=3){let L=b+0,T=b+1,C=b+2;u.push(L,T,T,C,C,L)}}else return;let g=new(p0(u)?jc:Zc)(u,1);g.version=_;let p=r.get(d);p&&t.remove(p),r.set(d,g)}function l(d){let u=r.get(d);if(u){let f=d.index;f!==null&&u.version<f.version&&h(d)}else h(d);return r.get(d)}return{get:a,update:c,getWireframeAttribute:l}}function bM(n,t,e){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,f){n.drawElements(i,f,r,u*o),e.update(f,i,1)}function h(u,f,m){m!==0&&(n.drawElementsInstanced(i,f,r,u*o,m),e.update(f,i,m))}function l(u,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,u,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];e.update(g,i,1)}function d(u,f,m,_){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<u.length;p++)h(u[p]/o,f[p],_[p]);else{g.multiDrawElementsInstancedWEBGL(i,f,0,r,u,0,_,0,m);let p=0;for(let M=0;M<m;M++)p+=f[M]*_[M];e.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=h,this.renderMultiDraw=l,this.renderMultiDrawInstances=d}function SM(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function EM(n,t,e){let i=new WeakMap,s=new Oe;function r(o,a,c){let h=o.morphTargetInfluences,l=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=l!==void 0?l.length:0,u=i.get(a);if(u===void 0||u.count!==d){let E=function(){C.dispose(),i.delete(a),a.removeEventListener("dispose",E)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],b=0;f===!0&&(b=1),m===!0&&(b=2),_===!0&&(b=3);let y=a.attributes.position.count*b,L=1;y>t.maxTextureSize&&(L=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let T=new Float32Array(y*L*4*d),C=new qc(T,y,L,d);C.type=Pi,C.needsUpdate=!0;let I=b*4;for(let v=0;v<d;v++){let R=g[v],O=p[v],F=M[v],H=y*L*4*v;for(let Y=0;Y<R.count;Y++){let V=Y*I;f===!0&&(s.fromBufferAttribute(R,Y),T[H+V+0]=s.x,T[H+V+1]=s.y,T[H+V+2]=s.z,T[H+V+3]=0),m===!0&&(s.fromBufferAttribute(O,Y),T[H+V+4]=s.x,T[H+V+5]=s.y,T[H+V+6]=s.z,T[H+V+7]=0),_===!0&&(s.fromBufferAttribute(F,Y),T[H+V+8]=s.x,T[H+V+9]=s.y,T[H+V+10]=s.z,T[H+V+11]=F.itemSize===4?s.w:1)}}u={count:d,texture:C,size:new et(y,L)},i.set(a,u),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let f=0;for(let _=0;_<h.length;_++)f+=h[_];let m=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(n,"morphTargetBaseInfluence",m),c.getUniforms().setValue(n,"morphTargetInfluences",h)}c.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function wM(n,t,e,i){let s=new WeakMap;function r(c){let h=i.render.frame,l=c.geometry,d=t.get(c,l);if(s.get(d)!==h&&(t.update(d),s.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;s.get(u)!==h&&(u.update(),s.set(u,h))}return d}function o(){s=new WeakMap}function a(c){let h=c.target;h.removeEventListener("dispose",a),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:o}}var el=class extends Cn{constructor(t,e,i,s,r,o,a,c,h,l=Wr){if(l!==Wr&&l!==Kr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&l===Wr&&(i=Ks),i===void 0&&l===Kr&&(i=Jr),super(null,s,r,o,a,c,l,i,h),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Fn,this.minFilter=c!==void 0?c:Fn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},y0=new Cn,Tm=new el(1,1),x0=new qc,v0=new ju,M0=new Kc,Am=[],Rm=[],Cm=new Float32Array(16),Im=new Float32Array(9),Pm=new Float32Array(4);function ao(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Am[s];if(r===void 0&&(r=new Float32Array(s),Am[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Ze(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function je(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function xl(n,t){let e=Rm[t];e===void 0&&(e=new Int32Array(t),Rm[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function TM(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function AM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;n.uniform2fv(this.addr,t),je(e,t)}}function RM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ze(e,t))return;n.uniform3fv(this.addr,t),je(e,t)}}function CM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;n.uniform4fv(this.addr,t),je(e,t)}}function IM(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ze(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),je(e,t)}else{if(Ze(e,i))return;Pm.set(i),n.uniformMatrix2fv(this.addr,!1,Pm),je(e,i)}}function PM(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ze(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),je(e,t)}else{if(Ze(e,i))return;Im.set(i),n.uniformMatrix3fv(this.addr,!1,Im),je(e,i)}}function LM(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ze(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),je(e,t)}else{if(Ze(e,i))return;Cm.set(i),n.uniformMatrix4fv(this.addr,!1,Cm),je(e,i)}}function DM(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function UM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;n.uniform2iv(this.addr,t),je(e,t)}}function NM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;n.uniform3iv(this.addr,t),je(e,t)}}function FM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;n.uniform4iv(this.addr,t),je(e,t)}}function OM(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function BM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;n.uniform2uiv(this.addr,t),je(e,t)}}function kM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;n.uniform3uiv(this.addr,t),je(e,t)}}function zM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;n.uniform4uiv(this.addr,t),je(e,t)}}function HM(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Tm.compareFunction=f0,r=Tm):r=y0,e.setTexture2D(t||r,s)}function VM(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||v0,s)}function GM(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||M0,s)}function WM(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||x0,s)}function XM(n){switch(n){case 5126:return TM;case 35664:return AM;case 35665:return RM;case 35666:return CM;case 35674:return IM;case 35675:return PM;case 35676:return LM;case 5124:case 35670:return DM;case 35667:case 35671:return UM;case 35668:case 35672:return NM;case 35669:case 35673:return FM;case 5125:return OM;case 36294:return BM;case 36295:return kM;case 36296:return zM;case 35678:case 36198:case 36298:case 36306:case 35682:return HM;case 35679:case 36299:case 36307:return VM;case 35680:case 36300:case 36308:case 36293:return GM;case 36289:case 36303:case 36311:case 36292:return WM}}function qM(n,t){n.uniform1fv(this.addr,t)}function YM(n,t){let e=ao(t,this.size,2);n.uniform2fv(this.addr,e)}function $M(n,t){let e=ao(t,this.size,3);n.uniform3fv(this.addr,e)}function ZM(n,t){let e=ao(t,this.size,4);n.uniform4fv(this.addr,e)}function jM(n,t){let e=ao(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function JM(n,t){let e=ao(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function KM(n,t){let e=ao(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function QM(n,t){n.uniform1iv(this.addr,t)}function tb(n,t){n.uniform2iv(this.addr,t)}function eb(n,t){n.uniform3iv(this.addr,t)}function nb(n,t){n.uniform4iv(this.addr,t)}function ib(n,t){n.uniform1uiv(this.addr,t)}function sb(n,t){n.uniform2uiv(this.addr,t)}function rb(n,t){n.uniform3uiv(this.addr,t)}function ob(n,t){n.uniform4uiv(this.addr,t)}function ab(n,t,e){let i=this.cache,s=t.length,r=xl(e,s);Ze(i,r)||(n.uniform1iv(this.addr,r),je(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||y0,r[o])}function cb(n,t,e){let i=this.cache,s=t.length,r=xl(e,s);Ze(i,r)||(n.uniform1iv(this.addr,r),je(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||v0,r[o])}function lb(n,t,e){let i=this.cache,s=t.length,r=xl(e,s);Ze(i,r)||(n.uniform1iv(this.addr,r),je(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||M0,r[o])}function hb(n,t,e){let i=this.cache,s=t.length,r=xl(e,s);Ze(i,r)||(n.uniform1iv(this.addr,r),je(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||x0,r[o])}function ub(n){switch(n){case 5126:return qM;case 35664:return YM;case 35665:return $M;case 35666:return ZM;case 35674:return jM;case 35675:return JM;case 35676:return KM;case 5124:case 35670:return QM;case 35667:case 35671:return tb;case 35668:case 35672:return eb;case 35669:case 35673:return nb;case 5125:return ib;case 36294:return sb;case 36295:return rb;case 36296:return ob;case 35678:case 36198:case 36298:case 36306:case 35682:return ab;case 35679:case 36299:case 36307:return cb;case 35680:case 36300:case 36308:case 36293:return lb;case 36289:case 36303:case 36311:case 36292:return hb}}var Qu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=XM(e.type)}},td=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ub(e.type)}},ed=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},eu=/(\w+)(\])?(\[|\.)?/g;function Lm(n,t){n.seq.push(t),n.map[t.id]=t}function db(n,t,e){let i=n.name,s=i.length;for(eu.lastIndex=0;;){let r=eu.exec(i),o=eu.lastIndex,a=r[1],c=r[2]==="]",h=r[3];if(c&&(a=a|0),h===void 0||h==="["&&o+2===s){Lm(e,h===void 0?new Qu(a,n,t):new td(a,n,t));break}else{let d=e.map[a];d===void 0&&(d=new ed(a),Lm(e,d)),e=d}}}var qr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);db(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Dm(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var fb=37297,pb=0;function mb(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Um=new $t;function gb(n){se._getMatrix(Um,se.workingColorSpace,n);let t=`mat3( ${Um.elements.map(e=>e.toFixed(4))} )`;switch(se.getTransfer(n)){case yl:return[t,"LinearTransferOETF"];case pe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Nm(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+mb(n.getShaderSource(t),o)}else return s}function _b(n,t){let e=gb(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function yb(n,t){let e;switch(t){case Wy:e="Linear";break;case Xy:e="Reinhard";break;case qy:e="Cineon";break;case Fd:e="ACESFilmic";break;case $y:e="AgX";break;case Zy:e="Neutral";break;case Yy:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Tc=new P;function xb(){se.getLuminanceCoefficients(Tc);let n=Tc.x.toFixed(4),t=Tc.y.toFixed(4),e=Tc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function vb(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(na).join(`
`)}function Mb(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function bb(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function na(n){return n!==""}function Fm(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Om(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Sb=/^[ \t]*#include +<([\w\d./]+)>/gm;function nd(n){return n.replace(Sb,wb)}var Eb=new Map;function wb(n,t){let e=jt[t];if(e===void 0){let i=Eb.get(t);if(i!==void 0)e=jt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return nd(e)}var Tb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Bm(n){return n.replace(Tb,Ab)}function Ab(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function km(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function Rb(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===n0?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Ud?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Qi&&(t="SHADOWMAP_TYPE_VSM"),t}function Cb(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Zr:case jr:t="ENVMAP_TYPE_CUBE";break;case _l:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Ib(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===jr&&(t="ENVMAP_MODE_REFRACTION"),t}function Pb(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Nd:t="ENVMAP_BLENDING_MULTIPLY";break;case Vy:t="ENVMAP_BLENDING_MIX";break;case Gy:t="ENVMAP_BLENDING_ADD";break}return t}function Lb(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Db(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=Rb(e),h=Cb(e),l=Ib(e),d=Pb(e),u=Lb(e),f=vb(e),m=Mb(r),_=s.createProgram(),g,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(na).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(na).join(`
`),p.length>0&&(p+=`
`)):(g=[km(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(na).join(`
`),p=[km(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+l:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ws?"#define TONE_MAPPING":"",e.toneMapping!==ws?jt.tonemapping_pars_fragment:"",e.toneMapping!==ws?yb("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,_b("linearToOutputTexel",e.outputColorSpace),xb(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(na).join(`
`)),o=nd(o),o=Fm(o,e),o=Om(o,e),a=nd(a),a=Fm(a,e),a=Om(a,e),o=Bm(o),a=Bm(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Qp?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Qp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=M+g+o,y=M+p+a,L=Dm(s,s.VERTEX_SHADER,b),T=Dm(s,s.FRAGMENT_SHADER,y);s.attachShader(_,L),s.attachShader(_,T),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function C(R){if(n.debug.checkShaderErrors){let O=s.getProgramInfoLog(_).trim(),F=s.getShaderInfoLog(L).trim(),H=s.getShaderInfoLog(T).trim(),Y=!0,V=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(Y=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,L,T);else{let Q=Nm(s,L,"vertex"),G=Nm(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+O+`
`+Q+`
`+G)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(F===""||H==="")&&(V=!1);V&&(R.diagnostics={runnable:Y,programLog:O,vertexShader:{log:F,prefix:g},fragmentShader:{log:H,prefix:p}})}s.deleteShader(L),s.deleteShader(T),I=new qr(s,_),E=bb(s,_)}let I;this.getUniforms=function(){return I===void 0&&C(this),I};let E;this.getAttributes=function(){return E===void 0&&C(this),E};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(_,fb)),v},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=pb++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=L,this.fragmentShader=T,this}var Ub=0,id=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new sd(t),e.set(t,i)),i}},sd=class{constructor(t){this.id=Ub++,this.code=t,this.usedTimes=0}};function Nb(n,t,e,i,s,r,o){let a=new $c,c=new id,h=new Set,l=[],d=s.logarithmicDepthBuffer,u=s.vertexTextures,f=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(E){return h.add(E),E===0?"uv":`uv${E}`}function g(E,v,R,O,F){let H=O.fog,Y=F.geometry,V=E.isMeshStandardMaterial?O.environment:null,Q=(E.isMeshStandardMaterial?e:t).get(E.envMap||V),G=Q&&Q.mapping===_l?Q.image.height:null,at=m[E.type];E.precision!==null&&(f=s.getMaxPrecision(E.precision),f!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",f,"instead."));let ut=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,pt=ut!==void 0?ut.length:0,Vt=0;Y.morphAttributes.position!==void 0&&(Vt=1),Y.morphAttributes.normal!==void 0&&(Vt=2),Y.morphAttributes.color!==void 0&&(Vt=3);let Qt,$,st,Et;if(at){let fe=Ri[at];Qt=fe.vertexShader,$=fe.fragmentShader}else Qt=E.vertexShader,$=E.fragmentShader,c.update(E),st=c.getVertexShaderID(E),Et=c.getFragmentShaderID(E);let ot=n.getRenderTarget(),Nt=n.state.buffers.depth.getReversed(),Wt=F.isInstancedMesh===!0,Ht=F.isBatchedMesh===!0,ie=!!E.map,j=!!E.matcap,it=!!Q,A=!!E.aoMap,Pt=!!E.lightMap,tt=!!E.bumpMap,vt=!!E.normalMap,ct=!!E.displacementMap,kt=!!E.emissiveMap,yt=!!E.metalnessMap,w=!!E.roughnessMap,x=E.anisotropy>0,B=E.clearcoat>0,X=E.dispersion>0,K=E.iridescence>0,q=E.sheen>0,wt=E.transmission>0,dt=x&&!!E.anisotropyMap,xt=B&&!!E.clearcoatMap,Jt=B&&!!E.clearcoatNormalMap,nt=B&&!!E.clearcoatRoughnessMap,bt=K&&!!E.iridescenceMap,zt=K&&!!E.iridescenceThicknessMap,Gt=q&&!!E.sheenColorMap,St=q&&!!E.sheenRoughnessMap,te=!!E.specularMap,Zt=!!E.specularColorMap,ye=!!E.specularIntensityMap,D=wt&&!!E.transmissionMap,ft=wt&&!!E.thicknessMap,W=!!E.gradientMap,Z=!!E.alphaMap,_t=E.alphaTest>0,mt=!!E.alphaHash,qt=!!E.extensions,Fe=ws;E.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(Fe=n.toneMapping);let un={shaderID:at,shaderType:E.type,shaderName:E.name,vertexShader:Qt,fragmentShader:$,defines:E.defines,customVertexShaderID:st,customFragmentShaderID:Et,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:f,batching:Ht,batchingColor:Ht&&F._colorsTexture!==null,instancing:Wt,instancingColor:Wt&&F.instanceColor!==null,instancingMorph:Wt&&F.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:ot===null?n.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:oo,alphaToCoverage:!!E.alphaToCoverage,map:ie,matcap:j,envMap:it,envMapMode:it&&Q.mapping,envMapCubeUVHeight:G,aoMap:A,lightMap:Pt,bumpMap:tt,normalMap:vt,displacementMap:u&&ct,emissiveMap:kt,normalMapObjectSpace:vt&&E.normalMapType===Qy,normalMapTangentSpace:vt&&E.normalMapType===Wd,metalnessMap:yt,roughnessMap:w,anisotropy:x,anisotropyMap:dt,clearcoat:B,clearcoatMap:xt,clearcoatNormalMap:Jt,clearcoatRoughnessMap:nt,dispersion:X,iridescence:K,iridescenceMap:bt,iridescenceThicknessMap:zt,sheen:q,sheenColorMap:Gt,sheenRoughnessMap:St,specularMap:te,specularColorMap:Zt,specularIntensityMap:ye,transmission:wt,transmissionMap:D,thicknessMap:ft,gradientMap:W,opaque:E.transparent===!1&&E.blending===Gr&&E.alphaToCoverage===!1,alphaMap:Z,alphaTest:_t,alphaHash:mt,combine:E.combine,mapUv:ie&&_(E.map.channel),aoMapUv:A&&_(E.aoMap.channel),lightMapUv:Pt&&_(E.lightMap.channel),bumpMapUv:tt&&_(E.bumpMap.channel),normalMapUv:vt&&_(E.normalMap.channel),displacementMapUv:ct&&_(E.displacementMap.channel),emissiveMapUv:kt&&_(E.emissiveMap.channel),metalnessMapUv:yt&&_(E.metalnessMap.channel),roughnessMapUv:w&&_(E.roughnessMap.channel),anisotropyMapUv:dt&&_(E.anisotropyMap.channel),clearcoatMapUv:xt&&_(E.clearcoatMap.channel),clearcoatNormalMapUv:Jt&&_(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&_(E.clearcoatRoughnessMap.channel),iridescenceMapUv:bt&&_(E.iridescenceMap.channel),iridescenceThicknessMapUv:zt&&_(E.iridescenceThicknessMap.channel),sheenColorMapUv:Gt&&_(E.sheenColorMap.channel),sheenRoughnessMapUv:St&&_(E.sheenRoughnessMap.channel),specularMapUv:te&&_(E.specularMap.channel),specularColorMapUv:Zt&&_(E.specularColorMap.channel),specularIntensityMapUv:ye&&_(E.specularIntensityMap.channel),transmissionMapUv:D&&_(E.transmissionMap.channel),thicknessMapUv:ft&&_(E.thicknessMap.channel),alphaMapUv:Z&&_(E.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(vt||x),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!Y.attributes.uv&&(ie||Z),fog:!!H,useFog:E.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Nt,skinning:F.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:pt,morphTextureStride:Vt,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:Fe,decodeVideoTexture:ie&&E.map.isVideoTexture===!0&&se.getTransfer(E.map.colorSpace)===pe,decodeVideoTextureEmissive:kt&&E.emissiveMap.isVideoTexture===!0&&se.getTransfer(E.emissiveMap.colorSpace)===pe,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===es,flipSided:E.side===pn,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:qt&&E.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qt&&E.extensions.multiDraw===!0||Ht)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return un.vertexUv1s=h.has(1),un.vertexUv2s=h.has(2),un.vertexUv3s=h.has(3),h.clear(),un}function p(E){let v=[];if(E.shaderID?v.push(E.shaderID):(v.push(E.customVertexShaderID),v.push(E.customFragmentShaderID)),E.defines!==void 0)for(let R in E.defines)v.push(R),v.push(E.defines[R]);return E.isRawShaderMaterial===!1&&(M(v,E),b(v,E),v.push(n.outputColorSpace)),v.push(E.customProgramCacheKey),v.join()}function M(E,v){E.push(v.precision),E.push(v.outputColorSpace),E.push(v.envMapMode),E.push(v.envMapCubeUVHeight),E.push(v.mapUv),E.push(v.alphaMapUv),E.push(v.lightMapUv),E.push(v.aoMapUv),E.push(v.bumpMapUv),E.push(v.normalMapUv),E.push(v.displacementMapUv),E.push(v.emissiveMapUv),E.push(v.metalnessMapUv),E.push(v.roughnessMapUv),E.push(v.anisotropyMapUv),E.push(v.clearcoatMapUv),E.push(v.clearcoatNormalMapUv),E.push(v.clearcoatRoughnessMapUv),E.push(v.iridescenceMapUv),E.push(v.iridescenceThicknessMapUv),E.push(v.sheenColorMapUv),E.push(v.sheenRoughnessMapUv),E.push(v.specularMapUv),E.push(v.specularColorMapUv),E.push(v.specularIntensityMapUv),E.push(v.transmissionMapUv),E.push(v.thicknessMapUv),E.push(v.combine),E.push(v.fogExp2),E.push(v.sizeAttenuation),E.push(v.morphTargetsCount),E.push(v.morphAttributeCount),E.push(v.numDirLights),E.push(v.numPointLights),E.push(v.numSpotLights),E.push(v.numSpotLightMaps),E.push(v.numHemiLights),E.push(v.numRectAreaLights),E.push(v.numDirLightShadows),E.push(v.numPointLightShadows),E.push(v.numSpotLightShadows),E.push(v.numSpotLightShadowsWithMaps),E.push(v.numLightProbes),E.push(v.shadowMapType),E.push(v.toneMapping),E.push(v.numClippingPlanes),E.push(v.numClipIntersection),E.push(v.depthPacking)}function b(E,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),E.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reverseDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),E.push(a.mask)}function y(E){let v=m[E.type],R;if(v){let O=Ri[v];R=wx.clone(O.uniforms)}else R=E.uniforms;return R}function L(E,v){let R;for(let O=0,F=l.length;O<F;O++){let H=l[O];if(H.cacheKey===v){R=H,++R.usedTimes;break}}return R===void 0&&(R=new Db(n,v,E,r),l.push(R)),R}function T(E){if(--E.usedTimes===0){let v=l.indexOf(E);l[v]=l[l.length-1],l.pop(),E.destroy()}}function C(E){c.remove(E)}function I(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:y,acquireProgram:L,releaseProgram:T,releaseShaderCache:C,programs:l,dispose:I}}function Fb(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Ob(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function zm(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Hm(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(d,u,f,m,_,g){let p=n[t];return p===void 0?(p={id:d.id,object:d,geometry:u,material:f,groupOrder:m,renderOrder:d.renderOrder,z:_,group:g},n[t]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=f,p.groupOrder=m,p.renderOrder=d.renderOrder,p.z=_,p.group=g),t++,p}function a(d,u,f,m,_,g){let p=o(d,u,f,m,_,g);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):e.push(p)}function c(d,u,f,m,_,g){let p=o(d,u,f,m,_,g);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function h(d,u){e.length>1&&e.sort(d||Ob),i.length>1&&i.sort(u||zm),s.length>1&&s.sort(u||zm)}function l(){for(let d=t,u=n.length;d<u;d++){let f=n[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:l,sort:h}}function Bb(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Hm,n.set(i,[o])):s>=r.length?(o=new Hm,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function kb(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new Bt};break;case"SpotLight":e={position:new P,direction:new P,color:new Bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new Bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new Bt,groundColor:new Bt};break;case"RectAreaLight":e={color:new Bt,position:new P,halfWidth:new P,halfHeight:new P};break}return n[t.id]=e,e}}}function zb(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Hb=0;function Vb(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Gb(n){let t=new kb,e=zb(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new P);let s=new P,r=new ue,o=new ue;function a(h){let l=0,d=0,u=0;for(let E=0;E<9;E++)i.probe[E].set(0,0,0);let f=0,m=0,_=0,g=0,p=0,M=0,b=0,y=0,L=0,T=0,C=0;h.sort(Vb);for(let E=0,v=h.length;E<v;E++){let R=h[E],O=R.color,F=R.intensity,H=R.distance,Y=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)l+=O.r*F,d+=O.g*F,u+=O.b*F;else if(R.isLightProbe){for(let V=0;V<9;V++)i.probe[V].addScaledVector(R.sh.coefficients[V],F);C++}else if(R.isDirectionalLight){let V=t.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let Q=R.shadow,G=e.get(R);G.shadowIntensity=Q.intensity,G.shadowBias=Q.bias,G.shadowNormalBias=Q.normalBias,G.shadowRadius=Q.radius,G.shadowMapSize=Q.mapSize,i.directionalShadow[f]=G,i.directionalShadowMap[f]=Y,i.directionalShadowMatrix[f]=R.shadow.matrix,M++}i.directional[f]=V,f++}else if(R.isSpotLight){let V=t.get(R);V.position.setFromMatrixPosition(R.matrixWorld),V.color.copy(O).multiplyScalar(F),V.distance=H,V.coneCos=Math.cos(R.angle),V.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),V.decay=R.decay,i.spot[_]=V;let Q=R.shadow;if(R.map&&(i.spotLightMap[L]=R.map,L++,Q.updateMatrices(R),R.castShadow&&T++),i.spotLightMatrix[_]=Q.matrix,R.castShadow){let G=e.get(R);G.shadowIntensity=Q.intensity,G.shadowBias=Q.bias,G.shadowNormalBias=Q.normalBias,G.shadowRadius=Q.radius,G.shadowMapSize=Q.mapSize,i.spotShadow[_]=G,i.spotShadowMap[_]=Y,y++}_++}else if(R.isRectAreaLight){let V=t.get(R);V.color.copy(O).multiplyScalar(F),V.halfWidth.set(R.width*.5,0,0),V.halfHeight.set(0,R.height*.5,0),i.rectArea[g]=V,g++}else if(R.isPointLight){let V=t.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),V.distance=R.distance,V.decay=R.decay,R.castShadow){let Q=R.shadow,G=e.get(R);G.shadowIntensity=Q.intensity,G.shadowBias=Q.bias,G.shadowNormalBias=Q.normalBias,G.shadowRadius=Q.radius,G.shadowMapSize=Q.mapSize,G.shadowCameraNear=Q.camera.near,G.shadowCameraFar=Q.camera.far,i.pointShadow[m]=G,i.pointShadowMap[m]=Y,i.pointShadowMatrix[m]=R.shadow.matrix,b++}i.point[m]=V,m++}else if(R.isHemisphereLight){let V=t.get(R);V.skyColor.copy(R.color).multiplyScalar(F),V.groundColor.copy(R.groundColor).multiplyScalar(F),i.hemi[p]=V,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ht.LTC_FLOAT_1,i.rectAreaLTC2=ht.LTC_FLOAT_2):(i.rectAreaLTC1=ht.LTC_HALF_1,i.rectAreaLTC2=ht.LTC_HALF_2)),i.ambient[0]=l,i.ambient[1]=d,i.ambient[2]=u;let I=i.hash;(I.directionalLength!==f||I.pointLength!==m||I.spotLength!==_||I.rectAreaLength!==g||I.hemiLength!==p||I.numDirectionalShadows!==M||I.numPointShadows!==b||I.numSpotShadows!==y||I.numSpotMaps!==L||I.numLightProbes!==C)&&(i.directional.length=f,i.spot.length=_,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=y+L-T,i.spotLightMap.length=L,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=C,I.directionalLength=f,I.pointLength=m,I.spotLength=_,I.rectAreaLength=g,I.hemiLength=p,I.numDirectionalShadows=M,I.numPointShadows=b,I.numSpotShadows=y,I.numSpotMaps=L,I.numLightProbes=C,i.version=Hb++)}function c(h,l){let d=0,u=0,f=0,m=0,_=0,g=l.matrixWorldInverse;for(let p=0,M=h.length;p<M;p++){let b=h[p];if(b.isDirectionalLight){let y=i.directional[d];y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),d++}else if(b.isSpotLight){let y=i.spot[f];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),f++}else if(b.isRectAreaLight){let y=i.rectArea[m];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(g),o.identity(),r.copy(b.matrixWorld),r.premultiply(g),o.extractRotation(r),y.halfWidth.set(b.width*.5,0,0),y.halfHeight.set(0,b.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),m++}else if(b.isPointLight){let y=i.point[u];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(g),u++}else if(b.isHemisphereLight){let y=i.hemi[_];y.direction.setFromMatrixPosition(b.matrixWorld),y.direction.transformDirection(g),_++}}}return{setup:a,setupView:c,state:i}}function Vm(n){let t=new Gb(n),e=[],i=[];function s(l){h.camera=l,e.length=0,i.length=0}function r(l){e.push(l)}function o(l){i.push(l)}function a(){t.setup(e)}function c(l){t.setupView(e,l)}let h={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Wb(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Vm(n),t.set(s,[a])):r>=o.length?(a=new Vm(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var rd=class extends Li{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Jy,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},od=class extends Li{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Xb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,qb=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Yb(n,t,e){let i=new la,s=new et,r=new et,o=new Oe,a=new rd({depthPacking:Ky}),c=new od,h={},l=e.maxTextureSize,d={[Ts]:pn,[pn]:Ts,[es]:es},u=new Kn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new et},radius:{value:4}},vertexShader:Xb,fragmentShader:qb}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let m=new Be;m.setAttribute("position",new Pe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ee(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=n0;let p=this.type;this.render=function(T,C,I){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;let E=n.getRenderTarget(),v=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),O=n.state;O.setBlending(Es),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let F=p!==Qi&&this.type===Qi,H=p===Qi&&this.type!==Qi;for(let Y=0,V=T.length;Y<V;Y++){let Q=T[Y],G=Q.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let at=G.getFrameExtents();if(s.multiply(at),r.copy(G.mapSize),(s.x>l||s.y>l)&&(s.x>l&&(r.x=Math.floor(l/at.x),s.x=r.x*at.x,G.mapSize.x=r.x),s.y>l&&(r.y=Math.floor(l/at.y),s.y=r.y*at.y,G.mapSize.y=r.y)),G.map===null||F===!0||H===!0){let pt=this.type!==Qi?{minFilter:Fn,magFilter:Fn}:{};G.map!==null&&G.map.dispose(),G.map=new os(s.x,s.y,pt),G.map.texture.name=Q.name+".shadowMap",G.camera.updateProjectionMatrix()}n.setRenderTarget(G.map),n.clear();let ut=G.getViewportCount();for(let pt=0;pt<ut;pt++){let Vt=G.getViewport(pt);o.set(r.x*Vt.x,r.y*Vt.y,r.x*Vt.z,r.y*Vt.w),O.viewport(o),G.updateMatrices(Q,pt),i=G.getFrustum(),y(C,I,G.camera,Q,this.type)}G.isPointLightShadow!==!0&&this.type===Qi&&M(G,I),G.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(E,v,R)};function M(T,C){let I=t.update(_);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new os(s.x,s.y)),u.uniforms.shadow_pass.value=T.map.texture,u.uniforms.resolution.value=T.mapSize,u.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(C,null,I,u,_,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(C,null,I,f,_,null)}function b(T,C,I,E){let v=null,R=I.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(R!==void 0)v=R;else if(v=I.isPointLight===!0?c:a,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let O=v.uuid,F=C.uuid,H=h[O];H===void 0&&(H={},h[O]=H);let Y=H[F];Y===void 0&&(Y=v.clone(),H[F]=Y,C.addEventListener("dispose",L)),v=Y}if(v.visible=C.visible,v.wireframe=C.wireframe,E===Qi?v.side=C.shadowSide!==null?C.shadowSide:C.side:v.side=C.shadowSide!==null?C.shadowSide:d[C.side],v.alphaMap=C.alphaMap,v.alphaTest=C.alphaTest,v.map=C.map,v.clipShadows=C.clipShadows,v.clippingPlanes=C.clippingPlanes,v.clipIntersection=C.clipIntersection,v.displacementMap=C.displacementMap,v.displacementScale=C.displacementScale,v.displacementBias=C.displacementBias,v.wireframeLinewidth=C.wireframeLinewidth,v.linewidth=C.linewidth,I.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let O=n.properties.get(v);O.light=I}return v}function y(T,C,I,E,v){if(T.visible===!1)return;if(T.layers.test(C.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&v===Qi)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,T.matrixWorld);let F=t.update(T),H=T.material;if(Array.isArray(H)){let Y=F.groups;for(let V=0,Q=Y.length;V<Q;V++){let G=Y[V],at=H[G.materialIndex];if(at&&at.visible){let ut=b(T,at,E,v);T.onBeforeShadow(n,T,C,I,F,ut,G),n.renderBufferDirect(I,null,F,ut,T,G),T.onAfterShadow(n,T,C,I,F,ut,G)}}}else if(H.visible){let Y=b(T,H,E,v);T.onBeforeShadow(n,T,C,I,F,Y,null),n.renderBufferDirect(I,null,F,Y,T,null),T.onAfterShadow(n,T,C,I,F,Y,null)}}let O=T.children;for(let F=0,H=O.length;F<H;F++)y(O[F],C,I,E,v)}function L(T){T.target.removeEventListener("dispose",L);for(let I in h){let E=h[I],v=T.target.uuid;v in E&&(E[v].dispose(),delete E[v])}}}var $b={[lu]:hu,[uu]:pu,[du]:mu,[$r]:fu,[hu]:lu,[pu]:uu,[mu]:du,[fu]:$r};function Zb(n,t){function e(){let D=!1,ft=new Oe,W=null,Z=new Oe(0,0,0,0);return{setMask:function(_t){W!==_t&&!D&&(n.colorMask(_t,_t,_t,_t),W=_t)},setLocked:function(_t){D=_t},setClear:function(_t,mt,qt,Fe,un){un===!0&&(_t*=Fe,mt*=Fe,qt*=Fe),ft.set(_t,mt,qt,Fe),Z.equals(ft)===!1&&(n.clearColor(_t,mt,qt,Fe),Z.copy(ft))},reset:function(){D=!1,W=null,Z.set(-1,0,0,0)}}}function i(){let D=!1,ft=!1,W=null,Z=null,_t=null;return{setReversed:function(mt){if(ft!==mt){let qt=t.get("EXT_clip_control");ft?qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.ZERO_TO_ONE_EXT):qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.NEGATIVE_ONE_TO_ONE_EXT);let Fe=_t;_t=null,this.setClear(Fe)}ft=mt},getReversed:function(){return ft},setTest:function(mt){mt?ot(n.DEPTH_TEST):Nt(n.DEPTH_TEST)},setMask:function(mt){W!==mt&&!D&&(n.depthMask(mt),W=mt)},setFunc:function(mt){if(ft&&(mt=$b[mt]),Z!==mt){switch(mt){case lu:n.depthFunc(n.NEVER);break;case hu:n.depthFunc(n.ALWAYS);break;case uu:n.depthFunc(n.LESS);break;case $r:n.depthFunc(n.LEQUAL);break;case du:n.depthFunc(n.EQUAL);break;case fu:n.depthFunc(n.GEQUAL);break;case pu:n.depthFunc(n.GREATER);break;case mu:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Z=mt}},setLocked:function(mt){D=mt},setClear:function(mt){_t!==mt&&(ft&&(mt=1-mt),n.clearDepth(mt),_t=mt)},reset:function(){D=!1,W=null,Z=null,_t=null,ft=!1}}}function s(){let D=!1,ft=null,W=null,Z=null,_t=null,mt=null,qt=null,Fe=null,un=null;return{setTest:function(fe){D||(fe?ot(n.STENCIL_TEST):Nt(n.STENCIL_TEST))},setMask:function(fe){ft!==fe&&!D&&(n.stencilMask(fe),ft=fe)},setFunc:function(fe,ai,qi){(W!==fe||Z!==ai||_t!==qi)&&(n.stencilFunc(fe,ai,qi),W=fe,Z=ai,_t=qi)},setOp:function(fe,ai,qi){(mt!==fe||qt!==ai||Fe!==qi)&&(n.stencilOp(fe,ai,qi),mt=fe,qt=ai,Fe=qi)},setLocked:function(fe){D=fe},setClear:function(fe){un!==fe&&(n.clearStencil(fe),un=fe)},reset:function(){D=!1,ft=null,W=null,Z=null,_t=null,mt=null,qt=null,Fe=null,un=null}}}let r=new e,o=new i,a=new s,c=new WeakMap,h=new WeakMap,l={},d={},u=new WeakMap,f=[],m=null,_=!1,g=null,p=null,M=null,b=null,y=null,L=null,T=null,C=new Bt(0,0,0),I=0,E=!1,v=null,R=null,O=null,F=null,H=null,Y=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,Q=0,G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(G)[1]),V=Q>=1):G.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),V=Q>=2);let at=null,ut={},pt=n.getParameter(n.SCISSOR_BOX),Vt=n.getParameter(n.VIEWPORT),Qt=new Oe().fromArray(pt),$=new Oe().fromArray(Vt);function st(D,ft,W,Z){let _t=new Uint8Array(4),mt=n.createTexture();n.bindTexture(D,mt),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let qt=0;qt<W;qt++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(ft,0,n.RGBA,1,1,Z,0,n.RGBA,n.UNSIGNED_BYTE,_t):n.texImage2D(ft+qt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,_t);return mt}let Et={};Et[n.TEXTURE_2D]=st(n.TEXTURE_2D,n.TEXTURE_2D,1),Et[n.TEXTURE_CUBE_MAP]=st(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Et[n.TEXTURE_2D_ARRAY]=st(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Et[n.TEXTURE_3D]=st(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ot(n.DEPTH_TEST),o.setFunc($r),tt(!1),vt(qp),ot(n.CULL_FACE),A(Es);function ot(D){l[D]!==!0&&(n.enable(D),l[D]=!0)}function Nt(D){l[D]!==!1&&(n.disable(D),l[D]=!1)}function Wt(D,ft){return d[D]!==ft?(n.bindFramebuffer(D,ft),d[D]=ft,D===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=ft),D===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=ft),!0):!1}function Ht(D,ft){let W=f,Z=!1;if(D){W=u.get(ft),W===void 0&&(W=[],u.set(ft,W));let _t=D.textures;if(W.length!==_t.length||W[0]!==n.COLOR_ATTACHMENT0){for(let mt=0,qt=_t.length;mt<qt;mt++)W[mt]=n.COLOR_ATTACHMENT0+mt;W.length=_t.length,Z=!0}}else W[0]!==n.BACK&&(W[0]=n.BACK,Z=!0);Z&&n.drawBuffers(W)}function ie(D){return m!==D?(n.useProgram(D),m=D,!0):!1}let j={[$s]:n.FUNC_ADD,[wy]:n.FUNC_SUBTRACT,[Ty]:n.FUNC_REVERSE_SUBTRACT};j[Ay]=n.MIN,j[Ry]=n.MAX;let it={[Cy]:n.ZERO,[Iy]:n.ONE,[Py]:n.SRC_COLOR,[au]:n.SRC_ALPHA,[Oy]:n.SRC_ALPHA_SATURATE,[Ny]:n.DST_COLOR,[Dy]:n.DST_ALPHA,[Ly]:n.ONE_MINUS_SRC_COLOR,[cu]:n.ONE_MINUS_SRC_ALPHA,[Fy]:n.ONE_MINUS_DST_COLOR,[Uy]:n.ONE_MINUS_DST_ALPHA,[By]:n.CONSTANT_COLOR,[ky]:n.ONE_MINUS_CONSTANT_COLOR,[zy]:n.CONSTANT_ALPHA,[Hy]:n.ONE_MINUS_CONSTANT_ALPHA};function A(D,ft,W,Z,_t,mt,qt,Fe,un,fe){if(D===Es){_===!0&&(Nt(n.BLEND),_=!1);return}if(_===!1&&(ot(n.BLEND),_=!0),D!==Ey){if(D!==g||fe!==E){if((p!==$s||y!==$s)&&(n.blendEquation(n.FUNC_ADD),p=$s,y=$s),fe)switch(D){case Gr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Yr:n.blendFunc(n.ONE,n.ONE);break;case Yp:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case $p:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Gr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Yr:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Yp:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case $p:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}M=null,b=null,L=null,T=null,C.set(0,0,0),I=0,g=D,E=fe}return}_t=_t||ft,mt=mt||W,qt=qt||Z,(ft!==p||_t!==y)&&(n.blendEquationSeparate(j[ft],j[_t]),p=ft,y=_t),(W!==M||Z!==b||mt!==L||qt!==T)&&(n.blendFuncSeparate(it[W],it[Z],it[mt],it[qt]),M=W,b=Z,L=mt,T=qt),(Fe.equals(C)===!1||un!==I)&&(n.blendColor(Fe.r,Fe.g,Fe.b,un),C.copy(Fe),I=un),g=D,E=!1}function Pt(D,ft){D.side===es?Nt(n.CULL_FACE):ot(n.CULL_FACE);let W=D.side===pn;ft&&(W=!W),tt(W),D.blending===Gr&&D.transparent===!1?A(Es):A(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);let Z=D.stencilWrite;a.setTest(Z),Z&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),kt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?ot(n.SAMPLE_ALPHA_TO_COVERAGE):Nt(n.SAMPLE_ALPHA_TO_COVERAGE)}function tt(D){v!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),v=D)}function vt(D){D!==by?(ot(n.CULL_FACE),D!==R&&(D===qp?n.cullFace(n.BACK):D===Sy?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Nt(n.CULL_FACE),R=D}function ct(D){D!==O&&(V&&n.lineWidth(D),O=D)}function kt(D,ft,W){D?(ot(n.POLYGON_OFFSET_FILL),(F!==ft||H!==W)&&(n.polygonOffset(ft,W),F=ft,H=W)):Nt(n.POLYGON_OFFSET_FILL)}function yt(D){D?ot(n.SCISSOR_TEST):Nt(n.SCISSOR_TEST)}function w(D){D===void 0&&(D=n.TEXTURE0+Y-1),at!==D&&(n.activeTexture(D),at=D)}function x(D,ft,W){W===void 0&&(at===null?W=n.TEXTURE0+Y-1:W=at);let Z=ut[W];Z===void 0&&(Z={type:void 0,texture:void 0},ut[W]=Z),(Z.type!==D||Z.texture!==ft)&&(at!==W&&(n.activeTexture(W),at=W),n.bindTexture(D,ft||Et[D]),Z.type=D,Z.texture=ft)}function B(){let D=ut[at];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function X(){try{n.compressedTexImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function K(){try{n.compressedTexImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function q(){try{n.texSubImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function wt(){try{n.texSubImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function dt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function xt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Jt(){try{n.texStorage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function nt(){try{n.texStorage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function bt(){try{n.texImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function zt(){try{n.texImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Gt(D){Qt.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),Qt.copy(D))}function St(D){$.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),$.copy(D))}function te(D,ft){let W=h.get(ft);W===void 0&&(W=new WeakMap,h.set(ft,W));let Z=W.get(D);Z===void 0&&(Z=n.getUniformBlockIndex(ft,D.name),W.set(D,Z))}function Zt(D,ft){let Z=h.get(ft).get(D);c.get(ft)!==Z&&(n.uniformBlockBinding(ft,Z,D.__bindingPointIndex),c.set(ft,Z))}function ye(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),l={},at=null,ut={},d={},u=new WeakMap,f=[],m=null,_=!1,g=null,p=null,M=null,b=null,y=null,L=null,T=null,C=new Bt(0,0,0),I=0,E=!1,v=null,R=null,O=null,F=null,H=null,Qt.set(0,0,n.canvas.width,n.canvas.height),$.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ot,disable:Nt,bindFramebuffer:Wt,drawBuffers:Ht,useProgram:ie,setBlending:A,setMaterial:Pt,setFlipSided:tt,setCullFace:vt,setLineWidth:ct,setPolygonOffset:kt,setScissorTest:yt,activeTexture:w,bindTexture:x,unbindTexture:B,compressedTexImage2D:X,compressedTexImage3D:K,texImage2D:bt,texImage3D:zt,updateUBOMapping:te,uniformBlockBinding:Zt,texStorage2D:Jt,texStorage3D:nt,texSubImage2D:q,texSubImage3D:wt,compressedTexSubImage2D:dt,compressedTexSubImage3D:xt,scissor:Gt,viewport:St,reset:ye}}function Gm(n,t,e,i){let s=jb(i);switch(e){case a0:return n*t;case l0:return n*t;case h0:return n*t*2;case zd:return n*t/s.components*s.byteLength;case Hd:return n*t/s.components*s.byteLength;case u0:return n*t*2/s.components*s.byteLength;case Vd:return n*t*2/s.components*s.byteLength;case c0:return n*t*3/s.components*s.byteLength;case di:return n*t*4/s.components*s.byteLength;case Gd:return n*t*4/s.components*s.byteLength;case Oc:case Bc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case kc:case zc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case vu:case bu:return Math.max(n,16)*Math.max(t,8)/4;case xu:case Mu:return Math.max(n,8)*Math.max(t,8)/2;case Su:case Eu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case wu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Tu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Au:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Ru:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Cu:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Iu:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Pu:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Lu:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Du:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Uu:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Nu:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Fu:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Ou:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Bu:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case ku:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Hc:case zu:case Hu:return Math.ceil(n/4)*Math.ceil(t/4)*16;case d0:case Vu:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Gu:case Wu:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function jb(n){switch(n){case rs:case s0:return{byteLength:1,components:1};case ca:case r0:case ba:return{byteLength:2,components:1};case Bd:case kd:return{byteLength:2,components:4};case Ks:case Od:case Pi:return{byteLength:4,components:1};case o0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function Jb(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new et,l=new WeakMap,d,u=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(w,x){return f?new OffscreenCanvas(w,x):Wc("canvas")}function _(w,x,B){let X=1,K=yt(w);if((K.width>B||K.height>B)&&(X=B/Math.max(K.width,K.height)),X<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let q=Math.floor(X*K.width),wt=Math.floor(X*K.height);d===void 0&&(d=m(q,wt));let dt=x?m(q,wt):d;return dt.width=q,dt.height=wt,dt.getContext("2d").drawImage(w,0,0,q,wt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+q+"x"+wt+")."),dt}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),w;return w}function g(w){return w.generateMipmaps}function p(w){n.generateMipmap(w)}function M(w){return w.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?n.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(w,x,B,X,K=!1){if(w!==null){if(n[w]!==void 0)return n[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let q=x;if(x===n.RED&&(B===n.FLOAT&&(q=n.R32F),B===n.HALF_FLOAT&&(q=n.R16F),B===n.UNSIGNED_BYTE&&(q=n.R8)),x===n.RED_INTEGER&&(B===n.UNSIGNED_BYTE&&(q=n.R8UI),B===n.UNSIGNED_SHORT&&(q=n.R16UI),B===n.UNSIGNED_INT&&(q=n.R32UI),B===n.BYTE&&(q=n.R8I),B===n.SHORT&&(q=n.R16I),B===n.INT&&(q=n.R32I)),x===n.RG&&(B===n.FLOAT&&(q=n.RG32F),B===n.HALF_FLOAT&&(q=n.RG16F),B===n.UNSIGNED_BYTE&&(q=n.RG8)),x===n.RG_INTEGER&&(B===n.UNSIGNED_BYTE&&(q=n.RG8UI),B===n.UNSIGNED_SHORT&&(q=n.RG16UI),B===n.UNSIGNED_INT&&(q=n.RG32UI),B===n.BYTE&&(q=n.RG8I),B===n.SHORT&&(q=n.RG16I),B===n.INT&&(q=n.RG32I)),x===n.RGB_INTEGER&&(B===n.UNSIGNED_BYTE&&(q=n.RGB8UI),B===n.UNSIGNED_SHORT&&(q=n.RGB16UI),B===n.UNSIGNED_INT&&(q=n.RGB32UI),B===n.BYTE&&(q=n.RGB8I),B===n.SHORT&&(q=n.RGB16I),B===n.INT&&(q=n.RGB32I)),x===n.RGBA_INTEGER&&(B===n.UNSIGNED_BYTE&&(q=n.RGBA8UI),B===n.UNSIGNED_SHORT&&(q=n.RGBA16UI),B===n.UNSIGNED_INT&&(q=n.RGBA32UI),B===n.BYTE&&(q=n.RGBA8I),B===n.SHORT&&(q=n.RGBA16I),B===n.INT&&(q=n.RGBA32I)),x===n.RGB&&B===n.UNSIGNED_INT_5_9_9_9_REV&&(q=n.RGB9_E5),x===n.RGBA){let wt=K?yl:se.getTransfer(X);B===n.FLOAT&&(q=n.RGBA32F),B===n.HALF_FLOAT&&(q=n.RGBA16F),B===n.UNSIGNED_BYTE&&(q=wt===pe?n.SRGB8_ALPHA8:n.RGBA8),B===n.UNSIGNED_SHORT_4_4_4_4&&(q=n.RGBA4),B===n.UNSIGNED_SHORT_5_5_5_1&&(q=n.RGB5_A1)}return(q===n.R16F||q===n.R32F||q===n.RG16F||q===n.RG32F||q===n.RGBA16F||q===n.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function y(w,x){let B;return w?x===null||x===Ks||x===Jr?B=n.DEPTH24_STENCIL8:x===Pi?B=n.DEPTH32F_STENCIL8:x===ca&&(B=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Ks||x===Jr?B=n.DEPTH_COMPONENT24:x===Pi?B=n.DEPTH_COMPONENT32F:x===ca&&(B=n.DEPTH_COMPONENT16),B}function L(w,x){return g(w)===!0||w.isFramebufferTexture&&w.minFilter!==Fn&&w.minFilter!==Ii?Math.log2(Math.max(x.width,x.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?x.mipmaps.length:1}function T(w){let x=w.target;x.removeEventListener("dispose",T),I(x),x.isVideoTexture&&l.delete(x)}function C(w){let x=w.target;x.removeEventListener("dispose",C),v(x)}function I(w){let x=i.get(w);if(x.__webglInit===void 0)return;let B=w.source,X=u.get(B);if(X){let K=X[x.__cacheKey];K.usedTimes--,K.usedTimes===0&&E(w),Object.keys(X).length===0&&u.delete(B)}i.remove(w)}function E(w){let x=i.get(w);n.deleteTexture(x.__webglTexture);let B=w.source,X=u.get(B);delete X[x.__cacheKey],o.memory.textures--}function v(w){let x=i.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),i.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(x.__webglFramebuffer[X]))for(let K=0;K<x.__webglFramebuffer[X].length;K++)n.deleteFramebuffer(x.__webglFramebuffer[X][K]);else n.deleteFramebuffer(x.__webglFramebuffer[X]);x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer[X])}else{if(Array.isArray(x.__webglFramebuffer))for(let X=0;X<x.__webglFramebuffer.length;X++)n.deleteFramebuffer(x.__webglFramebuffer[X]);else n.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&n.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let X=0;X<x.__webglColorRenderbuffer.length;X++)x.__webglColorRenderbuffer[X]&&n.deleteRenderbuffer(x.__webglColorRenderbuffer[X]);x.__webglDepthRenderbuffer&&n.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let B=w.textures;for(let X=0,K=B.length;X<K;X++){let q=i.get(B[X]);q.__webglTexture&&(n.deleteTexture(q.__webglTexture),o.memory.textures--),i.remove(B[X])}i.remove(w)}let R=0;function O(){R=0}function F(){let w=R;return w>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures),R+=1,w}function H(w){let x=[];return x.push(w.wrapS),x.push(w.wrapT),x.push(w.wrapR||0),x.push(w.magFilter),x.push(w.minFilter),x.push(w.anisotropy),x.push(w.internalFormat),x.push(w.format),x.push(w.type),x.push(w.generateMipmaps),x.push(w.premultiplyAlpha),x.push(w.flipY),x.push(w.unpackAlignment),x.push(w.colorSpace),x.join()}function Y(w,x){let B=i.get(w);if(w.isVideoTexture&&ct(w),w.isRenderTargetTexture===!1&&w.version>0&&B.__version!==w.version){let X=w.image;if(X===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(B,w,x);return}}e.bindTexture(n.TEXTURE_2D,B.__webglTexture,n.TEXTURE0+x)}function V(w,x){let B=i.get(w);if(w.version>0&&B.__version!==w.version){$(B,w,x);return}e.bindTexture(n.TEXTURE_2D_ARRAY,B.__webglTexture,n.TEXTURE0+x)}function Q(w,x){let B=i.get(w);if(w.version>0&&B.__version!==w.version){$(B,w,x);return}e.bindTexture(n.TEXTURE_3D,B.__webglTexture,n.TEXTURE0+x)}function G(w,x){let B=i.get(w);if(w.version>0&&B.__version!==w.version){st(B,w,x);return}e.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+x)}let at={[aa]:n.REPEAT,[js]:n.CLAMP_TO_EDGE,[yu]:n.MIRRORED_REPEAT},ut={[Fn]:n.NEAREST,[jy]:n.NEAREST_MIPMAP_NEAREST,[oc]:n.NEAREST_MIPMAP_LINEAR,[Ii]:n.LINEAR,[Th]:n.LINEAR_MIPMAP_NEAREST,[Js]:n.LINEAR_MIPMAP_LINEAR},pt={[tx]:n.NEVER,[ox]:n.ALWAYS,[ex]:n.LESS,[f0]:n.LEQUAL,[nx]:n.EQUAL,[rx]:n.GEQUAL,[ix]:n.GREATER,[sx]:n.NOTEQUAL};function Vt(w,x){if(x.type===Pi&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===Ii||x.magFilter===Th||x.magFilter===oc||x.magFilter===Js||x.minFilter===Ii||x.minFilter===Th||x.minFilter===oc||x.minFilter===Js)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(w,n.TEXTURE_WRAP_S,at[x.wrapS]),n.texParameteri(w,n.TEXTURE_WRAP_T,at[x.wrapT]),(w===n.TEXTURE_3D||w===n.TEXTURE_2D_ARRAY)&&n.texParameteri(w,n.TEXTURE_WRAP_R,at[x.wrapR]),n.texParameteri(w,n.TEXTURE_MAG_FILTER,ut[x.magFilter]),n.texParameteri(w,n.TEXTURE_MIN_FILTER,ut[x.minFilter]),x.compareFunction&&(n.texParameteri(w,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(w,n.TEXTURE_COMPARE_FUNC,pt[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Fn||x.minFilter!==oc&&x.minFilter!==Js||x.type===Pi&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){let B=t.get("EXT_texture_filter_anisotropic");n.texParameterf(w,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function Qt(w,x){let B=!1;w.__webglInit===void 0&&(w.__webglInit=!0,x.addEventListener("dispose",T));let X=x.source,K=u.get(X);K===void 0&&(K={},u.set(X,K));let q=H(x);if(q!==w.__cacheKey){K[q]===void 0&&(K[q]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,B=!0),K[q].usedTimes++;let wt=K[w.__cacheKey];wt!==void 0&&(K[w.__cacheKey].usedTimes--,wt.usedTimes===0&&E(x)),w.__cacheKey=q,w.__webglTexture=K[q].texture}return B}function $(w,x,B){let X=n.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(X=n.TEXTURE_2D_ARRAY),x.isData3DTexture&&(X=n.TEXTURE_3D);let K=Qt(w,x),q=x.source;e.bindTexture(X,w.__webglTexture,n.TEXTURE0+B);let wt=i.get(q);if(q.version!==wt.__version||K===!0){e.activeTexture(n.TEXTURE0+B);let dt=se.getPrimaries(se.workingColorSpace),xt=x.colorSpace===bs?null:se.getPrimaries(x.colorSpace),Jt=x.colorSpace===bs||dt===xt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Jt);let nt=_(x.image,!1,s.maxTextureSize);nt=kt(x,nt);let bt=r.convert(x.format,x.colorSpace),zt=r.convert(x.type),Gt=b(x.internalFormat,bt,zt,x.colorSpace,x.isVideoTexture);Vt(X,x);let St,te=x.mipmaps,Zt=x.isVideoTexture!==!0,ye=wt.__version===void 0||K===!0,D=q.dataReady,ft=L(x,nt);if(x.isDepthTexture)Gt=y(x.format===Kr,x.type),ye&&(Zt?e.texStorage2D(n.TEXTURE_2D,1,Gt,nt.width,nt.height):e.texImage2D(n.TEXTURE_2D,0,Gt,nt.width,nt.height,0,bt,zt,null));else if(x.isDataTexture)if(te.length>0){Zt&&ye&&e.texStorage2D(n.TEXTURE_2D,ft,Gt,te[0].width,te[0].height);for(let W=0,Z=te.length;W<Z;W++)St=te[W],Zt?D&&e.texSubImage2D(n.TEXTURE_2D,W,0,0,St.width,St.height,bt,zt,St.data):e.texImage2D(n.TEXTURE_2D,W,Gt,St.width,St.height,0,bt,zt,St.data);x.generateMipmaps=!1}else Zt?(ye&&e.texStorage2D(n.TEXTURE_2D,ft,Gt,nt.width,nt.height),D&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,nt.width,nt.height,bt,zt,nt.data)):e.texImage2D(n.TEXTURE_2D,0,Gt,nt.width,nt.height,0,bt,zt,nt.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){Zt&&ye&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ft,Gt,te[0].width,te[0].height,nt.depth);for(let W=0,Z=te.length;W<Z;W++)if(St=te[W],x.format!==di)if(bt!==null)if(Zt){if(D)if(x.layerUpdates.size>0){let _t=Gm(St.width,St.height,x.format,x.type);for(let mt of x.layerUpdates){let qt=St.data.subarray(mt*_t/St.data.BYTES_PER_ELEMENT,(mt+1)*_t/St.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,W,0,0,mt,St.width,St.height,1,bt,qt)}x.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,W,0,0,0,St.width,St.height,nt.depth,bt,St.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,W,Gt,St.width,St.height,nt.depth,0,St.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Zt?D&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,W,0,0,0,St.width,St.height,nt.depth,bt,zt,St.data):e.texImage3D(n.TEXTURE_2D_ARRAY,W,Gt,St.width,St.height,nt.depth,0,bt,zt,St.data)}else{Zt&&ye&&e.texStorage2D(n.TEXTURE_2D,ft,Gt,te[0].width,te[0].height);for(let W=0,Z=te.length;W<Z;W++)St=te[W],x.format!==di?bt!==null?Zt?D&&e.compressedTexSubImage2D(n.TEXTURE_2D,W,0,0,St.width,St.height,bt,St.data):e.compressedTexImage2D(n.TEXTURE_2D,W,Gt,St.width,St.height,0,St.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Zt?D&&e.texSubImage2D(n.TEXTURE_2D,W,0,0,St.width,St.height,bt,zt,St.data):e.texImage2D(n.TEXTURE_2D,W,Gt,St.width,St.height,0,bt,zt,St.data)}else if(x.isDataArrayTexture)if(Zt){if(ye&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ft,Gt,nt.width,nt.height,nt.depth),D)if(x.layerUpdates.size>0){let W=Gm(nt.width,nt.height,x.format,x.type);for(let Z of x.layerUpdates){let _t=nt.data.subarray(Z*W/nt.data.BYTES_PER_ELEMENT,(Z+1)*W/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Z,nt.width,nt.height,1,bt,zt,_t)}x.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,bt,zt,nt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Gt,nt.width,nt.height,nt.depth,0,bt,zt,nt.data);else if(x.isData3DTexture)Zt?(ye&&e.texStorage3D(n.TEXTURE_3D,ft,Gt,nt.width,nt.height,nt.depth),D&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,bt,zt,nt.data)):e.texImage3D(n.TEXTURE_3D,0,Gt,nt.width,nt.height,nt.depth,0,bt,zt,nt.data);else if(x.isFramebufferTexture){if(ye)if(Zt)e.texStorage2D(n.TEXTURE_2D,ft,Gt,nt.width,nt.height);else{let W=nt.width,Z=nt.height;for(let _t=0;_t<ft;_t++)e.texImage2D(n.TEXTURE_2D,_t,Gt,W,Z,0,bt,zt,null),W>>=1,Z>>=1}}else if(te.length>0){if(Zt&&ye){let W=yt(te[0]);e.texStorage2D(n.TEXTURE_2D,ft,Gt,W.width,W.height)}for(let W=0,Z=te.length;W<Z;W++)St=te[W],Zt?D&&e.texSubImage2D(n.TEXTURE_2D,W,0,0,bt,zt,St):e.texImage2D(n.TEXTURE_2D,W,Gt,bt,zt,St);x.generateMipmaps=!1}else if(Zt){if(ye){let W=yt(nt);e.texStorage2D(n.TEXTURE_2D,ft,Gt,W.width,W.height)}D&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,bt,zt,nt)}else e.texImage2D(n.TEXTURE_2D,0,Gt,bt,zt,nt);g(x)&&p(X),wt.__version=q.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function st(w,x,B){if(x.image.length!==6)return;let X=Qt(w,x),K=x.source;e.bindTexture(n.TEXTURE_CUBE_MAP,w.__webglTexture,n.TEXTURE0+B);let q=i.get(K);if(K.version!==q.__version||X===!0){e.activeTexture(n.TEXTURE0+B);let wt=se.getPrimaries(se.workingColorSpace),dt=x.colorSpace===bs?null:se.getPrimaries(x.colorSpace),xt=x.colorSpace===bs||wt===dt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);let Jt=x.isCompressedTexture||x.image[0].isCompressedTexture,nt=x.image[0]&&x.image[0].isDataTexture,bt=[];for(let Z=0;Z<6;Z++)!Jt&&!nt?bt[Z]=_(x.image[Z],!0,s.maxCubemapSize):bt[Z]=nt?x.image[Z].image:x.image[Z],bt[Z]=kt(x,bt[Z]);let zt=bt[0],Gt=r.convert(x.format,x.colorSpace),St=r.convert(x.type),te=b(x.internalFormat,Gt,St,x.colorSpace),Zt=x.isVideoTexture!==!0,ye=q.__version===void 0||X===!0,D=K.dataReady,ft=L(x,zt);Vt(n.TEXTURE_CUBE_MAP,x);let W;if(Jt){Zt&&ye&&e.texStorage2D(n.TEXTURE_CUBE_MAP,ft,te,zt.width,zt.height);for(let Z=0;Z<6;Z++){W=bt[Z].mipmaps;for(let _t=0;_t<W.length;_t++){let mt=W[_t];x.format!==di?Gt!==null?Zt?D&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,_t,0,0,mt.width,mt.height,Gt,mt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,_t,te,mt.width,mt.height,0,mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Zt?D&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,_t,0,0,mt.width,mt.height,Gt,St,mt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,_t,te,mt.width,mt.height,0,Gt,St,mt.data)}}}else{if(W=x.mipmaps,Zt&&ye){W.length>0&&ft++;let Z=yt(bt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,ft,te,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(nt){Zt?D&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,bt[Z].width,bt[Z].height,Gt,St,bt[Z].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,te,bt[Z].width,bt[Z].height,0,Gt,St,bt[Z].data);for(let _t=0;_t<W.length;_t++){let qt=W[_t].image[Z].image;Zt?D&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,_t+1,0,0,qt.width,qt.height,Gt,St,qt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,_t+1,te,qt.width,qt.height,0,Gt,St,qt.data)}}else{Zt?D&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,Gt,St,bt[Z]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,te,Gt,St,bt[Z]);for(let _t=0;_t<W.length;_t++){let mt=W[_t];Zt?D&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,_t+1,0,0,Gt,St,mt.image[Z]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,_t+1,te,Gt,St,mt.image[Z])}}}g(x)&&p(n.TEXTURE_CUBE_MAP),q.__version=K.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function Et(w,x,B,X,K,q){let wt=r.convert(B.format,B.colorSpace),dt=r.convert(B.type),xt=b(B.internalFormat,wt,dt,B.colorSpace),Jt=i.get(x),nt=i.get(B);if(nt.__renderTarget=x,!Jt.__hasExternalTextures){let bt=Math.max(1,x.width>>q),zt=Math.max(1,x.height>>q);K===n.TEXTURE_3D||K===n.TEXTURE_2D_ARRAY?e.texImage3D(K,q,xt,bt,zt,x.depth,0,wt,dt,null):e.texImage2D(K,q,xt,bt,zt,0,wt,dt,null)}e.bindFramebuffer(n.FRAMEBUFFER,w),vt(x)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,X,K,nt.__webglTexture,0,tt(x)):(K===n.TEXTURE_2D||K>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,X,K,nt.__webglTexture,q),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ot(w,x,B){if(n.bindRenderbuffer(n.RENDERBUFFER,w),x.depthBuffer){let X=x.depthTexture,K=X&&X.isDepthTexture?X.type:null,q=y(x.stencilBuffer,K),wt=x.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,dt=tt(x);vt(x)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,dt,q,x.width,x.height):B?n.renderbufferStorageMultisample(n.RENDERBUFFER,dt,q,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,q,x.width,x.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,wt,n.RENDERBUFFER,w)}else{let X=x.textures;for(let K=0;K<X.length;K++){let q=X[K],wt=r.convert(q.format,q.colorSpace),dt=r.convert(q.type),xt=b(q.internalFormat,wt,dt,q.colorSpace),Jt=tt(x);B&&vt(x)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Jt,xt,x.width,x.height):vt(x)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Jt,xt,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,xt,x.width,x.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Nt(w,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,w),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let X=i.get(x.depthTexture);X.__renderTarget=x,(!X.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),Y(x.depthTexture,0);let K=X.__webglTexture,q=tt(x);if(x.depthTexture.format===Wr)vt(x)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,K,0,q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,K,0);else if(x.depthTexture.format===Kr)vt(x)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,K,0,q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function Wt(w){let x=i.get(w),B=w.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==w.depthTexture){let X=w.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),X){let K=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,X.removeEventListener("dispose",K)};X.addEventListener("dispose",K),x.__depthDisposeCallback=K}x.__boundDepthTexture=X}if(w.depthTexture&&!x.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");Nt(x.__webglFramebuffer,w)}else if(B){x.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(e.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[X]),x.__webglDepthbuffer[X]===void 0)x.__webglDepthbuffer[X]=n.createRenderbuffer(),ot(x.__webglDepthbuffer[X],w,!1);else{let K=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,q=x.__webglDepthbuffer[X];n.bindRenderbuffer(n.RENDERBUFFER,q),n.framebufferRenderbuffer(n.FRAMEBUFFER,K,n.RENDERBUFFER,q)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=n.createRenderbuffer(),ot(x.__webglDepthbuffer,w,!1);else{let X=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=x.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,X,n.RENDERBUFFER,K)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ht(w,x,B){let X=i.get(w);x!==void 0&&Et(X.__webglFramebuffer,w,w.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),B!==void 0&&Wt(w)}function ie(w){let x=w.texture,B=i.get(w),X=i.get(x);w.addEventListener("dispose",C);let K=w.textures,q=w.isWebGLCubeRenderTarget===!0,wt=K.length>1;if(wt||(X.__webglTexture===void 0&&(X.__webglTexture=n.createTexture()),X.__version=x.version,o.memory.textures++),q){B.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(x.mipmaps&&x.mipmaps.length>0){B.__webglFramebuffer[dt]=[];for(let xt=0;xt<x.mipmaps.length;xt++)B.__webglFramebuffer[dt][xt]=n.createFramebuffer()}else B.__webglFramebuffer[dt]=n.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){B.__webglFramebuffer=[];for(let dt=0;dt<x.mipmaps.length;dt++)B.__webglFramebuffer[dt]=n.createFramebuffer()}else B.__webglFramebuffer=n.createFramebuffer();if(wt)for(let dt=0,xt=K.length;dt<xt;dt++){let Jt=i.get(K[dt]);Jt.__webglTexture===void 0&&(Jt.__webglTexture=n.createTexture(),o.memory.textures++)}if(w.samples>0&&vt(w)===!1){B.__webglMultisampledFramebuffer=n.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let dt=0;dt<K.length;dt++){let xt=K[dt];B.__webglColorRenderbuffer[dt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,B.__webglColorRenderbuffer[dt]);let Jt=r.convert(xt.format,xt.colorSpace),nt=r.convert(xt.type),bt=b(xt.internalFormat,Jt,nt,xt.colorSpace,w.isXRRenderTarget===!0),zt=tt(w);n.renderbufferStorageMultisample(n.RENDERBUFFER,zt,bt,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.RENDERBUFFER,B.__webglColorRenderbuffer[dt])}n.bindRenderbuffer(n.RENDERBUFFER,null),w.depthBuffer&&(B.__webglDepthRenderbuffer=n.createRenderbuffer(),ot(B.__webglDepthRenderbuffer,w,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(q){e.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture),Vt(n.TEXTURE_CUBE_MAP,x);for(let dt=0;dt<6;dt++)if(x.mipmaps&&x.mipmaps.length>0)for(let xt=0;xt<x.mipmaps.length;xt++)Et(B.__webglFramebuffer[dt][xt],w,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,xt);else Et(B.__webglFramebuffer[dt],w,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);g(x)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(wt){for(let dt=0,xt=K.length;dt<xt;dt++){let Jt=K[dt],nt=i.get(Jt);e.bindTexture(n.TEXTURE_2D,nt.__webglTexture),Vt(n.TEXTURE_2D,Jt),Et(B.__webglFramebuffer,w,Jt,n.COLOR_ATTACHMENT0+dt,n.TEXTURE_2D,0),g(Jt)&&p(n.TEXTURE_2D)}e.unbindTexture()}else{let dt=n.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(dt=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(dt,X.__webglTexture),Vt(dt,x),x.mipmaps&&x.mipmaps.length>0)for(let xt=0;xt<x.mipmaps.length;xt++)Et(B.__webglFramebuffer[xt],w,x,n.COLOR_ATTACHMENT0,dt,xt);else Et(B.__webglFramebuffer,w,x,n.COLOR_ATTACHMENT0,dt,0);g(x)&&p(dt),e.unbindTexture()}w.depthBuffer&&Wt(w)}function j(w){let x=w.textures;for(let B=0,X=x.length;B<X;B++){let K=x[B];if(g(K)){let q=M(w),wt=i.get(K).__webglTexture;e.bindTexture(q,wt),p(q),e.unbindTexture()}}}let it=[],A=[];function Pt(w){if(w.samples>0){if(vt(w)===!1){let x=w.textures,B=w.width,X=w.height,K=n.COLOR_BUFFER_BIT,q=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,wt=i.get(w),dt=x.length>1;if(dt)for(let xt=0;xt<x.length;xt++)e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let xt=0;xt<x.length;xt++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(K|=n.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(K|=n.STENCIL_BUFFER_BIT)),dt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,wt.__webglColorRenderbuffer[xt]);let Jt=i.get(x[xt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Jt,0)}n.blitFramebuffer(0,0,B,X,0,0,B,X,K,n.NEAREST),c===!0&&(it.length=0,A.length=0,it.push(n.COLOR_ATTACHMENT0+xt),w.depthBuffer&&w.resolveDepthBuffer===!1&&(it.push(q),A.push(q),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,A)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,it))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),dt)for(let xt=0;xt<x.length;xt++){e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.RENDERBUFFER,wt.__webglColorRenderbuffer[xt]);let Jt=i.get(x[xt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.TEXTURE_2D,Jt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&c){let x=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[x])}}}function tt(w){return Math.min(s.maxSamples,w.samples)}function vt(w){let x=i.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function ct(w){let x=o.render.frame;l.get(w)!==x&&(l.set(w,x),w.update())}function kt(w,x){let B=w.colorSpace,X=w.format,K=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||B!==oo&&B!==bs&&(se.getTransfer(B)===pe?(X!==di||K!==rs)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),x}function yt(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(h.width=w.naturalWidth||w.width,h.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(h.width=w.displayWidth,h.height=w.displayHeight):(h.width=w.width,h.height=w.height),h}this.allocateTextureUnit=F,this.resetTextureUnits=O,this.setTexture2D=Y,this.setTexture2DArray=V,this.setTexture3D=Q,this.setTextureCube=G,this.rebindTextures=Ht,this.setupRenderTarget=ie,this.updateRenderTargetMipmap=j,this.updateMultisampleRenderTarget=Pt,this.setupDepthRenderbuffer=Wt,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=vt}function Kb(n,t){function e(i,s=bs){let r,o=se.getTransfer(s);if(i===rs)return n.UNSIGNED_BYTE;if(i===Bd)return n.UNSIGNED_SHORT_4_4_4_4;if(i===kd)return n.UNSIGNED_SHORT_5_5_5_1;if(i===o0)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===s0)return n.BYTE;if(i===r0)return n.SHORT;if(i===ca)return n.UNSIGNED_SHORT;if(i===Od)return n.INT;if(i===Ks)return n.UNSIGNED_INT;if(i===Pi)return n.FLOAT;if(i===ba)return n.HALF_FLOAT;if(i===a0)return n.ALPHA;if(i===c0)return n.RGB;if(i===di)return n.RGBA;if(i===l0)return n.LUMINANCE;if(i===h0)return n.LUMINANCE_ALPHA;if(i===Wr)return n.DEPTH_COMPONENT;if(i===Kr)return n.DEPTH_STENCIL;if(i===zd)return n.RED;if(i===Hd)return n.RED_INTEGER;if(i===u0)return n.RG;if(i===Vd)return n.RG_INTEGER;if(i===Gd)return n.RGBA_INTEGER;if(i===Oc||i===Bc||i===kc||i===zc)if(o===pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Oc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Bc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===kc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===zc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Oc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Bc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===kc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===zc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===xu||i===vu||i===Mu||i===bu)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===xu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===vu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Mu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===bu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Su||i===Eu||i===wu)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Su||i===Eu)return o===pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===wu)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Tu||i===Au||i===Ru||i===Cu||i===Iu||i===Pu||i===Lu||i===Du||i===Uu||i===Nu||i===Fu||i===Ou||i===Bu||i===ku)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Tu)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Au)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ru)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Cu)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Iu)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Pu)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Lu)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Du)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Uu)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Nu)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Fu)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ou)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Bu)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ku)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Hc||i===zu||i===Hu)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Hc)return o===pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===zu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Hu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===d0||i===Vu||i===Gu||i===Wu)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Hc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Vu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Gu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Wu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Jr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var ad=class extends En{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},$e=class extends cn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Qb={type:"move"},ia=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $e,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $e,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $e,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){o=!0;for(let _ of t.hand.values()){let g=e.getJointPose(_,i),p=this._getHandJoint(h,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let l=h.joints["index-finger-tip"],d=h.joints["thumb-tip"],u=l.position.distanceTo(d.position),f=.02,m=.005;h.inputState.pinching&&u>f+m?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&u<=f-m&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Qb)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new $e;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},t3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,e3=`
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

}`,cd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new Cn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Kn({vertexShader:t3,fragmentShader:e3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ee(new Cs(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ld=class extends As{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,h=null,l=null,d=null,u=null,f=null,m=null,_=new cd,g=e.getContextAttributes(),p=null,M=null,b=[],y=[],L=new et,T=null,C=new En;C.viewport=new Oe;let I=new En;I.viewport=new Oe;let E=[C,I],v=new ad,R=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let st=b[$];return st===void 0&&(st=new ia,b[$]=st),st.getTargetRaySpace()},this.getControllerGrip=function($){let st=b[$];return st===void 0&&(st=new ia,b[$]=st),st.getGripSpace()},this.getHand=function($){let st=b[$];return st===void 0&&(st=new ia,b[$]=st),st.getHandSpace()};function F($){let st=y.indexOf($.inputSource);if(st===-1)return;let Et=b[st];Et!==void 0&&(Et.update($.inputSource,$.frame,h||o),Et.dispatchEvent({type:$.type,data:$.inputSource}))}function H(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",Y);for(let $=0;$<b.length;$++){let st=y[$];st!==null&&(y[$]=null,b[$].disconnect(st))}R=null,O=null,_.reset(),t.setRenderTarget(p),f=null,u=null,d=null,s=null,M=null,Qt.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(L.width,L.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function($){h=$},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",H),s.addEventListener("inputsourceschange",Y),g.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(L),s.renderState.layers===void 0){let st={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,st),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new os(f.framebufferWidth,f.framebufferHeight,{format:di,type:rs,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let st=null,Et=null,ot=null;g.depth&&(ot=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,st=g.stencil?Kr:Wr,Et=g.stencil?Jr:Ks);let Nt={colorFormat:e.RGBA8,depthFormat:ot,scaleFactor:r};d=new XRWebGLBinding(s,e),u=d.createProjectionLayer(Nt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new os(u.textureWidth,u.textureHeight,{format:di,type:rs,depthTexture:new el(u.textureWidth,u.textureHeight,Et,void 0,void 0,void 0,void 0,void 0,void 0,st),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),h=null,o=await s.requestReferenceSpace(a),Qt.setContext(s),Qt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function Y($){for(let st=0;st<$.removed.length;st++){let Et=$.removed[st],ot=y.indexOf(Et);ot>=0&&(y[ot]=null,b[ot].disconnect(Et))}for(let st=0;st<$.added.length;st++){let Et=$.added[st],ot=y.indexOf(Et);if(ot===-1){for(let Wt=0;Wt<b.length;Wt++)if(Wt>=y.length){y.push(Et),ot=Wt;break}else if(y[Wt]===null){y[Wt]=Et,ot=Wt;break}if(ot===-1)break}let Nt=b[ot];Nt&&Nt.connect(Et)}}let V=new P,Q=new P;function G($,st,Et){V.setFromMatrixPosition(st.matrixWorld),Q.setFromMatrixPosition(Et.matrixWorld);let ot=V.distanceTo(Q),Nt=st.projectionMatrix.elements,Wt=Et.projectionMatrix.elements,Ht=Nt[14]/(Nt[10]-1),ie=Nt[14]/(Nt[10]+1),j=(Nt[9]+1)/Nt[5],it=(Nt[9]-1)/Nt[5],A=(Nt[8]-1)/Nt[0],Pt=(Wt[8]+1)/Wt[0],tt=Ht*A,vt=Ht*Pt,ct=ot/(-A+Pt),kt=ct*-A;if(st.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(kt),$.translateZ(ct),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Nt[10]===-1)$.projectionMatrix.copy(st.projectionMatrix),$.projectionMatrixInverse.copy(st.projectionMatrixInverse);else{let yt=Ht+ct,w=ie+ct,x=tt-kt,B=vt+(ot-kt),X=j*ie/w*yt,K=it*ie/w*yt;$.projectionMatrix.makePerspective(x,B,X,K,yt,w),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function at($,st){st===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(st.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let st=$.near,Et=$.far;_.texture!==null&&(_.depthNear>0&&(st=_.depthNear),_.depthFar>0&&(Et=_.depthFar)),v.near=I.near=C.near=st,v.far=I.far=C.far=Et,(R!==v.near||O!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),R=v.near,O=v.far),C.layers.mask=$.layers.mask|2,I.layers.mask=$.layers.mask|4,v.layers.mask=C.layers.mask|I.layers.mask;let ot=$.parent,Nt=v.cameras;at(v,ot);for(let Wt=0;Wt<Nt.length;Wt++)at(Nt[Wt],ot);Nt.length===2?G(v,C,I):v.projectionMatrix.copy(C.projectionMatrix),ut($,v,ot)};function ut($,st,Et){Et===null?$.matrix.copy(st.matrixWorld):($.matrix.copy(Et.matrixWorld),$.matrix.invert(),$.matrix.multiply(st.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(st.projectionMatrix),$.projectionMatrixInverse.copy(st.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Yu*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function($){c=$,u!==null&&(u.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(v)};let pt=null;function Vt($,st){if(l=st.getViewerPose(h||o),m=st,l!==null){let Et=l.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let ot=!1;Et.length!==v.cameras.length&&(v.cameras.length=0,ot=!0);for(let Wt=0;Wt<Et.length;Wt++){let Ht=Et[Wt],ie=null;if(f!==null)ie=f.getViewport(Ht);else{let it=d.getViewSubImage(u,Ht);ie=it.viewport,Wt===0&&(t.setRenderTargetTextures(M,it.colorTexture,u.ignoreDepthValues?void 0:it.depthStencilTexture),t.setRenderTarget(M))}let j=E[Wt];j===void 0&&(j=new En,j.layers.enable(Wt),j.viewport=new Oe,E[Wt]=j),j.matrix.fromArray(Ht.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(Ht.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(ie.x,ie.y,ie.width,ie.height),Wt===0&&(v.matrix.copy(j.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),ot===!0&&v.cameras.push(j)}let Nt=s.enabledFeatures;if(Nt&&Nt.includes("depth-sensing")){let Wt=d.getDepthInformation(Et[0]);Wt&&Wt.isValid&&Wt.texture&&_.init(t,Wt,s.renderState)}}for(let Et=0;Et<b.length;Et++){let ot=y[Et],Nt=b[Et];ot!==null&&Nt!==void 0&&Nt.update(ot,st,h||o)}pt&&pt($,st),st.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:st}),m=null}let Qt=new _0;Qt.setAnimationLoop(Vt),this.setAnimationLoop=function($){pt=$},this.dispose=function(){}}},qs=new pi,n3=new ue;function i3(n,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,g0(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,M,b,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),d(g,p)):p.isMeshPhongMaterial?(r(g,p),l(g,p)):p.isMeshStandardMaterial?(r(g,p),u(g,p),p.isMeshPhysicalMaterial&&f(g,p,y)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),_(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,M,b):p.isSpriteMaterial?h(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===pn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===pn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let M=t.get(p),b=M.envMap,y=M.envMapRotation;b&&(g.envMap.value=b,qs.copy(y),qs.x*=-1,qs.y*=-1,qs.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(qs.y*=-1,qs.z*=-1),g.envMapRotation.value.setFromMatrix4(n3.makeRotationFromEuler(qs)),g.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,M,b){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*M,g.scale.value=b*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,M){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===pn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){let M=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function s3(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,b){let y=b.program;i.uniformBlockBinding(M,y)}function h(M,b){let y=s[M.id];y===void 0&&(m(M),y=l(M),s[M.id]=y,M.addEventListener("dispose",g));let L=b.program;i.updateUBOMapping(M,L);let T=t.render.frame;r[M.id]!==T&&(u(M),r[M.id]=T)}function l(M){let b=d();M.__bindingPointIndex=b;let y=n.createBuffer(),L=M.__size,T=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,L,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,y),y}function d(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(M){let b=s[M.id],y=M.uniforms,L=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let T=0,C=y.length;T<C;T++){let I=Array.isArray(y[T])?y[T]:[y[T]];for(let E=0,v=I.length;E<v;E++){let R=I[E];if(f(R,T,E,L)===!0){let O=R.__offset,F=Array.isArray(R.value)?R.value:[R.value],H=0;for(let Y=0;Y<F.length;Y++){let V=F[Y],Q=_(V);typeof V=="number"||typeof V=="boolean"?(R.__data[0]=V,n.bufferSubData(n.UNIFORM_BUFFER,O+H,R.__data)):V.isMatrix3?(R.__data[0]=V.elements[0],R.__data[1]=V.elements[1],R.__data[2]=V.elements[2],R.__data[3]=0,R.__data[4]=V.elements[3],R.__data[5]=V.elements[4],R.__data[6]=V.elements[5],R.__data[7]=0,R.__data[8]=V.elements[6],R.__data[9]=V.elements[7],R.__data[10]=V.elements[8],R.__data[11]=0):(V.toArray(R.__data,H),H+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,O,R.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(M,b,y,L){let T=M.value,C=b+"_"+y;if(L[C]===void 0)return typeof T=="number"||typeof T=="boolean"?L[C]=T:L[C]=T.clone(),!0;{let I=L[C];if(typeof T=="number"||typeof T=="boolean"){if(I!==T)return L[C]=T,!0}else if(I.equals(T)===!1)return I.copy(T),!0}return!1}function m(M){let b=M.uniforms,y=0,L=16;for(let C=0,I=b.length;C<I;C++){let E=Array.isArray(b[C])?b[C]:[b[C]];for(let v=0,R=E.length;v<R;v++){let O=E[v],F=Array.isArray(O.value)?O.value:[O.value];for(let H=0,Y=F.length;H<Y;H++){let V=F[H],Q=_(V),G=y%L,at=G%Q.boundary,ut=G+at;y+=at,ut!==0&&L-ut<Q.storage&&(y+=L-ut),O.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=y,y+=Q.storage}}}let T=y%L;return T>0&&(y+=L-T),M.__size=y,M.__cache={},this}function _(M){let b={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(b.boundary=4,b.storage=4):M.isVector2?(b.boundary=8,b.storage=8):M.isVector3||M.isColor?(b.boundary=16,b.storage=12):M.isVector4?(b.boundary=16,b.storage=16):M.isMatrix3?(b.boundary=48,b.storage=48):M.isMatrix4?(b.boundary=64,b.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),b}function g(M){let b=M.target;b.removeEventListener("dispose",g);let y=o.indexOf(b.__bindingPointIndex);o.splice(y,1),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function p(){for(let M in s)n.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:c,update:h,dispose:p}}var nl=class{constructor(t={}){let{canvas:e=cx(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let m=new Uint32Array(4),_=new Int32Array(4),g=null,p=null,M=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ye,this.toneMapping=ws,this.toneMappingExposure=1;let y=this,L=!1,T=0,C=0,I=null,E=-1,v=null,R=new Oe,O=new Oe,F=null,H=new Bt(0),Y=0,V=e.width,Q=e.height,G=1,at=null,ut=null,pt=new Oe(0,0,V,Q),Vt=new Oe(0,0,V,Q),Qt=!1,$=new la,st=!1,Et=!1,ot=new ue,Nt=new ue,Wt=new P,Ht=new Oe,ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},j=!1;function it(){return I===null?G:1}let A=i;function Pt(S,U){return e.getContext(S,U)}try{let S={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:l,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",Z,!1),e.addEventListener("webglcontextrestored",_t,!1),e.addEventListener("webglcontextcreationerror",mt,!1),A===null){let U="webgl2";if(A=Pt(U,S),A===null)throw Pt(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let tt,vt,ct,kt,yt,w,x,B,X,K,q,wt,dt,xt,Jt,nt,bt,zt,Gt,St,te,Zt,ye,D;function ft(){tt=new vM(A),tt.init(),Zt=new Kb(A,tt),vt=new pM(A,tt,t,Zt),ct=new Zb(A,tt),vt.reverseDepthBuffer&&u&&ct.buffers.depth.setReversed(!0),kt=new SM(A),yt=new Fb,w=new Jb(A,tt,ct,yt,vt,Zt,kt),x=new gM(y),B=new xM(y),X=new Ix(A),ye=new dM(A,X),K=new MM(A,X,kt,ye),q=new wM(A,K,X,kt),Gt=new EM(A,vt,w),nt=new mM(yt),wt=new Nb(y,x,B,tt,vt,ye,nt),dt=new i3(y,yt),xt=new Bb,Jt=new Wb(tt),zt=new uM(y,x,B,ct,q,f,c),bt=new Yb(y,q,vt),D=new s3(A,kt,vt,ct),St=new fM(A,tt,kt),te=new bM(A,tt,kt),kt.programs=wt.programs,y.capabilities=vt,y.extensions=tt,y.properties=yt,y.renderLists=xt,y.shadowMap=bt,y.state=ct,y.info=kt}ft();let W=new ld(y,A);this.xr=W,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){let S=tt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=tt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(S){S!==void 0&&(G=S,this.setSize(V,Q,!1))},this.getSize=function(S){return S.set(V,Q)},this.setSize=function(S,U,k=!0){if(W.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=S,Q=U,e.width=Math.floor(S*G),e.height=Math.floor(U*G),k===!0&&(e.style.width=S+"px",e.style.height=U+"px"),this.setViewport(0,0,S,U)},this.getDrawingBufferSize=function(S){return S.set(V*G,Q*G).floor()},this.setDrawingBufferSize=function(S,U,k){V=S,Q=U,G=k,e.width=Math.floor(S*k),e.height=Math.floor(U*k),this.setViewport(0,0,S,U)},this.getCurrentViewport=function(S){return S.copy(R)},this.getViewport=function(S){return S.copy(pt)},this.setViewport=function(S,U,k,z){S.isVector4?pt.set(S.x,S.y,S.z,S.w):pt.set(S,U,k,z),ct.viewport(R.copy(pt).multiplyScalar(G).round())},this.getScissor=function(S){return S.copy(Vt)},this.setScissor=function(S,U,k,z){S.isVector4?Vt.set(S.x,S.y,S.z,S.w):Vt.set(S,U,k,z),ct.scissor(O.copy(Vt).multiplyScalar(G).round())},this.getScissorTest=function(){return Qt},this.setScissorTest=function(S){ct.setScissorTest(Qt=S)},this.setOpaqueSort=function(S){at=S},this.setTransparentSort=function(S){ut=S},this.getClearColor=function(S){return S.copy(zt.getClearColor())},this.setClearColor=function(){zt.setClearColor.apply(zt,arguments)},this.getClearAlpha=function(){return zt.getClearAlpha()},this.setClearAlpha=function(){zt.setClearAlpha.apply(zt,arguments)},this.clear=function(S=!0,U=!0,k=!0){let z=0;if(S){let N=!1;if(I!==null){let rt=I.texture.format;N=rt===Gd||rt===Vd||rt===Hd}if(N){let rt=I.texture.type,gt=rt===rs||rt===Ks||rt===ca||rt===Jr||rt===Bd||rt===kd,Tt=zt.getClearColor(),At=zt.getClearAlpha(),Xt=Tt.r,Yt=Tt.g,Rt=Tt.b;gt?(m[0]=Xt,m[1]=Yt,m[2]=Rt,m[3]=At,A.clearBufferuiv(A.COLOR,0,m)):(_[0]=Xt,_[1]=Yt,_[2]=Rt,_[3]=At,A.clearBufferiv(A.COLOR,0,_))}else z|=A.COLOR_BUFFER_BIT}U&&(z|=A.DEPTH_BUFFER_BIT),k&&(z|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),A.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Z,!1),e.removeEventListener("webglcontextrestored",_t,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),xt.dispose(),Jt.dispose(),yt.dispose(),x.dispose(),B.dispose(),q.dispose(),ye.dispose(),D.dispose(),wt.dispose(),W.dispose(),W.removeEventListener("sessionstart",Bp),W.removeEventListener("sessionend",kp),zs.stop()};function Z(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function _t(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;let S=kt.autoReset,U=bt.enabled,k=bt.autoUpdate,z=bt.needsUpdate,N=bt.type;ft(),kt.autoReset=S,bt.enabled=U,bt.autoUpdate=k,bt.needsUpdate=z,bt.type=N}function mt(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function qt(S){let U=S.target;U.removeEventListener("dispose",qt),Fe(U)}function Fe(S){un(S),yt.remove(S)}function un(S){let U=yt.get(S).programs;U!==void 0&&(U.forEach(function(k){wt.releaseProgram(k)}),S.isShaderMaterial&&wt.releaseShaderCache(S))}this.renderBufferDirect=function(S,U,k,z,N,rt){U===null&&(U=ie);let gt=N.isMesh&&N.matrixWorld.determinant()<0,Tt=xy(S,U,k,z,N);ct.setMaterial(z,gt);let At=k.index,Xt=1;if(z.wireframe===!0){if(At=K.getWireframeAttribute(k),At===void 0)return;Xt=2}let Yt=k.drawRange,Rt=k.attributes.position,oe=Yt.start*Xt,xe=(Yt.start+Yt.count)*Xt;rt!==null&&(oe=Math.max(oe,rt.start*Xt),xe=Math.min(xe,(rt.start+rt.count)*Xt)),At!==null?(oe=Math.max(oe,0),xe=Math.min(xe,At.count)):Rt!=null&&(oe=Math.max(oe,0),xe=Math.min(xe,Rt.count));let Me=xe-oe;if(Me<0||Me===1/0)return;ye.setup(N,z,Tt,k,At);let Rn,le=St;if(At!==null&&(Rn=X.get(At),le=te,le.setIndex(Rn)),N.isMesh)z.wireframe===!0?(ct.setLineWidth(z.wireframeLinewidth*it()),le.setMode(A.LINES)):le.setMode(A.TRIANGLES);else if(N.isLine){let Dt=z.linewidth;Dt===void 0&&(Dt=1),ct.setLineWidth(Dt*it()),N.isLineSegments?le.setMode(A.LINES):N.isLineLoop?le.setMode(A.LINE_LOOP):le.setMode(A.LINE_STRIP)}else N.isPoints?le.setMode(A.POINTS):N.isSprite&&le.setMode(A.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)le.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(tt.get("WEBGL_multi_draw"))le.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{let Dt=N._multiDrawStarts,Yi=N._multiDrawCounts,he=N._multiDrawCount,ci=At?X.get(At).bytesPerElement:1,Mr=yt.get(z).currentProgram.getUniforms();for(let Dn=0;Dn<he;Dn++)Mr.setValue(A,"_gl_DrawID",Dn),le.render(Dt[Dn]/ci,Yi[Dn])}else if(N.isInstancedMesh)le.renderInstances(oe,Me,N.count);else if(k.isInstancedBufferGeometry){let Dt=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,Yi=Math.min(k.instanceCount,Dt);le.renderInstances(oe,Me,Yi)}else le.render(oe,Me)};function fe(S,U,k){S.transparent===!0&&S.side===es&&S.forceSinglePass===!1?(S.side=pn,S.needsUpdate=!0,rc(S,U,k),S.side=Ts,S.needsUpdate=!0,rc(S,U,k),S.side=es):rc(S,U,k)}this.compile=function(S,U,k=null){k===null&&(k=S),p=Jt.get(k),p.init(U),b.push(p),k.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),S!==k&&S.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),p.setupLights();let z=new Set;return S.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;let rt=N.material;if(rt)if(Array.isArray(rt))for(let gt=0;gt<rt.length;gt++){let Tt=rt[gt];fe(Tt,k,N),z.add(Tt)}else fe(rt,k,N),z.add(rt)}),b.pop(),p=null,z},this.compileAsync=function(S,U,k=null){let z=this.compile(S,U,k);return new Promise(N=>{function rt(){if(z.forEach(function(gt){yt.get(gt).currentProgram.isReady()&&z.delete(gt)}),z.size===0){N(S);return}setTimeout(rt,10)}tt.get("KHR_parallel_shader_compile")!==null?rt():setTimeout(rt,10)})};let ai=null;function qi(S){ai&&ai(S)}function Bp(){zs.stop()}function kp(){zs.start()}let zs=new _0;zs.setAnimationLoop(qi),typeof self<"u"&&zs.setContext(self),this.setAnimationLoop=function(S){ai=S,W.setAnimationLoop(S),S===null?zs.stop():zs.start()},W.addEventListener("sessionstart",Bp),W.addEventListener("sessionend",kp),this.render=function(S,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),W.enabled===!0&&W.isPresenting===!0&&(W.cameraAutoUpdate===!0&&W.updateCamera(U),U=W.getCamera()),S.isScene===!0&&S.onBeforeRender(y,S,U,I),p=Jt.get(S,b.length),p.init(U),b.push(p),Nt.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),$.setFromProjectionMatrix(Nt),Et=this.localClippingEnabled,st=nt.init(this.clippingPlanes,Et),g=xt.get(S,M.length),g.init(),M.push(g),W.enabled===!0&&W.isPresenting===!0){let rt=y.xr.getDepthSensingMesh();rt!==null&&wh(rt,U,-1/0,y.sortObjects)}wh(S,U,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(at,ut),j=W.enabled===!1||W.isPresenting===!1||W.hasDepthSensing()===!1,j&&zt.addToRenderList(g,S),this.info.render.frame++,st===!0&&nt.beginShadows();let k=p.state.shadowsArray;bt.render(k,S,U),st===!0&&nt.endShadows(),this.info.autoReset===!0&&this.info.reset();let z=g.opaque,N=g.transmissive;if(p.setupLights(),U.isArrayCamera){let rt=U.cameras;if(N.length>0)for(let gt=0,Tt=rt.length;gt<Tt;gt++){let At=rt[gt];Hp(z,N,S,At)}j&&zt.render(S);for(let gt=0,Tt=rt.length;gt<Tt;gt++){let At=rt[gt];zp(g,S,At,At.viewport)}}else N.length>0&&Hp(z,N,S,U),j&&zt.render(S),zp(g,S,U);I!==null&&(w.updateMultisampleRenderTarget(I),w.updateRenderTargetMipmap(I)),S.isScene===!0&&S.onAfterRender(y,S,U),ye.resetDefaultState(),E=-1,v=null,b.pop(),b.length>0?(p=b[b.length-1],st===!0&&nt.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?g=M[M.length-1]:g=null};function wh(S,U,k,z){if(S.visible===!1)return;if(S.layers.test(U.layers)){if(S.isGroup)k=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(U);else if(S.isLight)p.pushLight(S),S.castShadow&&p.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||$.intersectsSprite(S)){z&&Ht.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Nt);let gt=q.update(S),Tt=S.material;Tt.visible&&g.push(S,gt,Tt,k,Ht.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||$.intersectsObject(S))){let gt=q.update(S),Tt=S.material;if(z&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Ht.copy(S.boundingSphere.center)):(gt.boundingSphere===null&&gt.computeBoundingSphere(),Ht.copy(gt.boundingSphere.center)),Ht.applyMatrix4(S.matrixWorld).applyMatrix4(Nt)),Array.isArray(Tt)){let At=gt.groups;for(let Xt=0,Yt=At.length;Xt<Yt;Xt++){let Rt=At[Xt],oe=Tt[Rt.materialIndex];oe&&oe.visible&&g.push(S,gt,oe,k,Ht.z,Rt)}}else Tt.visible&&g.push(S,gt,Tt,k,Ht.z,null)}}let rt=S.children;for(let gt=0,Tt=rt.length;gt<Tt;gt++)wh(rt[gt],U,k,z)}function zp(S,U,k,z){let N=S.opaque,rt=S.transmissive,gt=S.transparent;p.setupLightsView(k),st===!0&&nt.setGlobalState(y.clippingPlanes,k),z&&ct.viewport(R.copy(z)),N.length>0&&sc(N,U,k),rt.length>0&&sc(rt,U,k),gt.length>0&&sc(gt,U,k),ct.buffers.depth.setTest(!0),ct.buffers.depth.setMask(!0),ct.buffers.color.setMask(!0),ct.setPolygonOffset(!1)}function Hp(S,U,k,z){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[z.id]===void 0&&(p.state.transmissionRenderTarget[z.id]=new os(1,1,{generateMipmaps:!0,type:tt.has("EXT_color_buffer_half_float")||tt.has("EXT_color_buffer_float")?ba:rs,minFilter:Js,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:se.workingColorSpace}));let rt=p.state.transmissionRenderTarget[z.id],gt=z.viewport||R;rt.setSize(gt.z,gt.w);let Tt=y.getRenderTarget();y.setRenderTarget(rt),y.getClearColor(H),Y=y.getClearAlpha(),Y<1&&y.setClearColor(16777215,.5),y.clear(),j&&zt.render(k);let At=y.toneMapping;y.toneMapping=ws;let Xt=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),p.setupLightsView(z),st===!0&&nt.setGlobalState(y.clippingPlanes,z),sc(S,k,z),w.updateMultisampleRenderTarget(rt),w.updateRenderTargetMipmap(rt),tt.has("WEBGL_multisampled_render_to_texture")===!1){let Yt=!1;for(let Rt=0,oe=U.length;Rt<oe;Rt++){let xe=U[Rt],Me=xe.object,Rn=xe.geometry,le=xe.material,Dt=xe.group;if(le.side===es&&Me.layers.test(z.layers)){let Yi=le.side;le.side=pn,le.needsUpdate=!0,Vp(Me,k,z,Rn,le,Dt),le.side=Yi,le.needsUpdate=!0,Yt=!0}}Yt===!0&&(w.updateMultisampleRenderTarget(rt),w.updateRenderTargetMipmap(rt))}y.setRenderTarget(Tt),y.setClearColor(H,Y),Xt!==void 0&&(z.viewport=Xt),y.toneMapping=At}function sc(S,U,k){let z=U.isScene===!0?U.overrideMaterial:null;for(let N=0,rt=S.length;N<rt;N++){let gt=S[N],Tt=gt.object,At=gt.geometry,Xt=z===null?gt.material:z,Yt=gt.group;Tt.layers.test(k.layers)&&Vp(Tt,U,k,At,Xt,Yt)}}function Vp(S,U,k,z,N,rt){S.onBeforeRender(y,U,k,z,N,rt),S.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),N.onBeforeRender(y,U,k,z,S,rt),N.transparent===!0&&N.side===es&&N.forceSinglePass===!1?(N.side=pn,N.needsUpdate=!0,y.renderBufferDirect(k,U,z,N,S,rt),N.side=Ts,N.needsUpdate=!0,y.renderBufferDirect(k,U,z,N,S,rt),N.side=es):y.renderBufferDirect(k,U,z,N,S,rt),S.onAfterRender(y,U,k,z,N,rt)}function rc(S,U,k){U.isScene!==!0&&(U=ie);let z=yt.get(S),N=p.state.lights,rt=p.state.shadowsArray,gt=N.state.version,Tt=wt.getParameters(S,N.state,rt,U,k),At=wt.getProgramCacheKey(Tt),Xt=z.programs;z.environment=S.isMeshStandardMaterial?U.environment:null,z.fog=U.fog,z.envMap=(S.isMeshStandardMaterial?B:x).get(S.envMap||z.environment),z.envMapRotation=z.environment!==null&&S.envMap===null?U.environmentRotation:S.envMapRotation,Xt===void 0&&(S.addEventListener("dispose",qt),Xt=new Map,z.programs=Xt);let Yt=Xt.get(At);if(Yt!==void 0){if(z.currentProgram===Yt&&z.lightsStateVersion===gt)return Wp(S,Tt),Yt}else Tt.uniforms=wt.getUniforms(S),S.onBeforeCompile(Tt,y),Yt=wt.acquireProgram(Tt,At),Xt.set(At,Yt),z.uniforms=Tt.uniforms;let Rt=z.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Rt.clippingPlanes=nt.uniform),Wp(S,Tt),z.needsLights=My(S),z.lightsStateVersion=gt,z.needsLights&&(Rt.ambientLightColor.value=N.state.ambient,Rt.lightProbe.value=N.state.probe,Rt.directionalLights.value=N.state.directional,Rt.directionalLightShadows.value=N.state.directionalShadow,Rt.spotLights.value=N.state.spot,Rt.spotLightShadows.value=N.state.spotShadow,Rt.rectAreaLights.value=N.state.rectArea,Rt.ltc_1.value=N.state.rectAreaLTC1,Rt.ltc_2.value=N.state.rectAreaLTC2,Rt.pointLights.value=N.state.point,Rt.pointLightShadows.value=N.state.pointShadow,Rt.hemisphereLights.value=N.state.hemi,Rt.directionalShadowMap.value=N.state.directionalShadowMap,Rt.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Rt.spotShadowMap.value=N.state.spotShadowMap,Rt.spotLightMatrix.value=N.state.spotLightMatrix,Rt.spotLightMap.value=N.state.spotLightMap,Rt.pointShadowMap.value=N.state.pointShadowMap,Rt.pointShadowMatrix.value=N.state.pointShadowMatrix),z.currentProgram=Yt,z.uniformsList=null,Yt}function Gp(S){if(S.uniformsList===null){let U=S.currentProgram.getUniforms();S.uniformsList=qr.seqWithValue(U.seq,S.uniforms)}return S.uniformsList}function Wp(S,U){let k=yt.get(S);k.outputColorSpace=U.outputColorSpace,k.batching=U.batching,k.batchingColor=U.batchingColor,k.instancing=U.instancing,k.instancingColor=U.instancingColor,k.instancingMorph=U.instancingMorph,k.skinning=U.skinning,k.morphTargets=U.morphTargets,k.morphNormals=U.morphNormals,k.morphColors=U.morphColors,k.morphTargetsCount=U.morphTargetsCount,k.numClippingPlanes=U.numClippingPlanes,k.numIntersection=U.numClipIntersection,k.vertexAlphas=U.vertexAlphas,k.vertexTangents=U.vertexTangents,k.toneMapping=U.toneMapping}function xy(S,U,k,z,N){U.isScene!==!0&&(U=ie),w.resetTextureUnits();let rt=U.fog,gt=z.isMeshStandardMaterial?U.environment:null,Tt=I===null?y.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:oo,At=(z.isMeshStandardMaterial?B:x).get(z.envMap||gt),Xt=z.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,Yt=!!k.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Rt=!!k.morphAttributes.position,oe=!!k.morphAttributes.normal,xe=!!k.morphAttributes.color,Me=ws;z.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Me=y.toneMapping);let Rn=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,le=Rn!==void 0?Rn.length:0,Dt=yt.get(z),Yi=p.state.lights;if(st===!0&&(Et===!0||S!==v)){let jn=S===v&&z.id===E;nt.setState(z,S,jn)}let he=!1;z.version===Dt.__version?(Dt.needsLights&&Dt.lightsStateVersion!==Yi.state.version||Dt.outputColorSpace!==Tt||N.isBatchedMesh&&Dt.batching===!1||!N.isBatchedMesh&&Dt.batching===!0||N.isBatchedMesh&&Dt.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Dt.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Dt.instancing===!1||!N.isInstancedMesh&&Dt.instancing===!0||N.isSkinnedMesh&&Dt.skinning===!1||!N.isSkinnedMesh&&Dt.skinning===!0||N.isInstancedMesh&&Dt.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Dt.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Dt.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Dt.instancingMorph===!1&&N.morphTexture!==null||Dt.envMap!==At||z.fog===!0&&Dt.fog!==rt||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==nt.numPlanes||Dt.numIntersection!==nt.numIntersection)||Dt.vertexAlphas!==Xt||Dt.vertexTangents!==Yt||Dt.morphTargets!==Rt||Dt.morphNormals!==oe||Dt.morphColors!==xe||Dt.toneMapping!==Me||Dt.morphTargetsCount!==le)&&(he=!0):(he=!0,Dt.__version=z.version);let ci=Dt.currentProgram;he===!0&&(ci=rc(z,U,N));let Mr=!1,Dn=!1,Wo=!1,be=ci.getUniforms(),Ai=Dt.uniforms;if(ct.useProgram(ci.program)&&(Mr=!0,Dn=!0,Wo=!0),z.id!==E&&(E=z.id,Dn=!0),Mr||v!==S){ct.buffers.depth.getReversed()?(ot.copy(S.projectionMatrix),hx(ot),ux(ot),be.setValue(A,"projectionMatrix",ot)):be.setValue(A,"projectionMatrix",S.projectionMatrix),be.setValue(A,"viewMatrix",S.matrixWorldInverse);let ps=be.map.cameraPosition;ps!==void 0&&ps.setValue(A,Wt.setFromMatrixPosition(S.matrixWorld)),vt.logarithmicDepthBuffer&&be.setValue(A,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&be.setValue(A,"isOrthographic",S.isOrthographicCamera===!0),v!==S&&(v=S,Dn=!0,Wo=!0)}if(N.isSkinnedMesh){be.setOptional(A,N,"bindMatrix"),be.setOptional(A,N,"bindMatrixInverse");let jn=N.skeleton;jn&&(jn.boneTexture===null&&jn.computeBoneTexture(),be.setValue(A,"boneTexture",jn.boneTexture,w))}N.isBatchedMesh&&(be.setOptional(A,N,"batchingTexture"),be.setValue(A,"batchingTexture",N._matricesTexture,w),be.setOptional(A,N,"batchingIdTexture"),be.setValue(A,"batchingIdTexture",N._indirectTexture,w),be.setOptional(A,N,"batchingColorTexture"),N._colorsTexture!==null&&be.setValue(A,"batchingColorTexture",N._colorsTexture,w));let Xo=k.morphAttributes;if((Xo.position!==void 0||Xo.normal!==void 0||Xo.color!==void 0)&&Gt.update(N,k,ci),(Dn||Dt.receiveShadow!==N.receiveShadow)&&(Dt.receiveShadow=N.receiveShadow,be.setValue(A,"receiveShadow",N.receiveShadow)),z.isMeshGouraudMaterial&&z.envMap!==null&&(Ai.envMap.value=At,Ai.flipEnvMap.value=At.isCubeTexture&&At.isRenderTargetTexture===!1?-1:1),z.isMeshStandardMaterial&&z.envMap===null&&U.environment!==null&&(Ai.envMapIntensity.value=U.environmentIntensity),Dn&&(be.setValue(A,"toneMappingExposure",y.toneMappingExposure),Dt.needsLights&&vy(Ai,Wo),rt&&z.fog===!0&&dt.refreshFogUniforms(Ai,rt),dt.refreshMaterialUniforms(Ai,z,G,Q,p.state.transmissionRenderTarget[S.id]),qr.upload(A,Gp(Dt),Ai,w)),z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(qr.upload(A,Gp(Dt),Ai,w),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&be.setValue(A,"center",N.center),be.setValue(A,"modelViewMatrix",N.modelViewMatrix),be.setValue(A,"normalMatrix",N.normalMatrix),be.setValue(A,"modelMatrix",N.matrixWorld),z.isShaderMaterial||z.isRawShaderMaterial){let jn=z.uniformsGroups;for(let ps=0,ms=jn.length;ps<ms;ps++){let Xp=jn[ps];D.update(Xp,ci),D.bind(Xp,ci)}}return ci}function vy(S,U){S.ambientLightColor.needsUpdate=U,S.lightProbe.needsUpdate=U,S.directionalLights.needsUpdate=U,S.directionalLightShadows.needsUpdate=U,S.pointLights.needsUpdate=U,S.pointLightShadows.needsUpdate=U,S.spotLights.needsUpdate=U,S.spotLightShadows.needsUpdate=U,S.rectAreaLights.needsUpdate=U,S.hemisphereLights.needsUpdate=U}function My(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(S,U,k){yt.get(S.texture).__webglTexture=U,yt.get(S.depthTexture).__webglTexture=k;let z=yt.get(S);z.__hasExternalTextures=!0,z.__autoAllocateDepthBuffer=k===void 0,z.__autoAllocateDepthBuffer||tt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,U){let k=yt.get(S);k.__webglFramebuffer=U,k.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(S,U=0,k=0){I=S,T=U,C=k;let z=!0,N=null,rt=!1,gt=!1;if(S){let At=yt.get(S);if(At.__useDefaultFramebuffer!==void 0)ct.bindFramebuffer(A.FRAMEBUFFER,null),z=!1;else if(At.__webglFramebuffer===void 0)w.setupRenderTarget(S);else if(At.__hasExternalTextures)w.rebindTextures(S,yt.get(S.texture).__webglTexture,yt.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Rt=S.depthTexture;if(At.__boundDepthTexture!==Rt){if(Rt!==null&&yt.has(Rt)&&(S.width!==Rt.image.width||S.height!==Rt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");w.setupDepthRenderbuffer(S)}}let Xt=S.texture;(Xt.isData3DTexture||Xt.isDataArrayTexture||Xt.isCompressedArrayTexture)&&(gt=!0);let Yt=yt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Yt[U])?N=Yt[U][k]:N=Yt[U],rt=!0):S.samples>0&&w.useMultisampledRTT(S)===!1?N=yt.get(S).__webglMultisampledFramebuffer:Array.isArray(Yt)?N=Yt[k]:N=Yt,R.copy(S.viewport),O.copy(S.scissor),F=S.scissorTest}else R.copy(pt).multiplyScalar(G).floor(),O.copy(Vt).multiplyScalar(G).floor(),F=Qt;if(ct.bindFramebuffer(A.FRAMEBUFFER,N)&&z&&ct.drawBuffers(S,N),ct.viewport(R),ct.scissor(O),ct.setScissorTest(F),rt){let At=yt.get(S.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+U,At.__webglTexture,k)}else if(gt){let At=yt.get(S.texture),Xt=U||0;A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,At.__webglTexture,k||0,Xt)}E=-1},this.readRenderTargetPixels=function(S,U,k,z,N,rt,gt){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=yt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&gt!==void 0&&(Tt=Tt[gt]),Tt){ct.bindFramebuffer(A.FRAMEBUFFER,Tt);try{let At=S.texture,Xt=At.format,Yt=At.type;if(!vt.textureFormatReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!vt.textureTypeReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=S.width-z&&k>=0&&k<=S.height-N&&A.readPixels(U,k,z,N,Zt.convert(Xt),Zt.convert(Yt),rt)}finally{let At=I!==null?yt.get(I).__webglFramebuffer:null;ct.bindFramebuffer(A.FRAMEBUFFER,At)}}},this.readRenderTargetPixelsAsync=async function(S,U,k,z,N,rt,gt){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=yt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&gt!==void 0&&(Tt=Tt[gt]),Tt){let At=S.texture,Xt=At.format,Yt=At.type;if(!vt.textureFormatReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!vt.textureTypeReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=S.width-z&&k>=0&&k<=S.height-N){ct.bindFramebuffer(A.FRAMEBUFFER,Tt);let Rt=A.createBuffer();A.bindBuffer(A.PIXEL_PACK_BUFFER,Rt),A.bufferData(A.PIXEL_PACK_BUFFER,rt.byteLength,A.STREAM_READ),A.readPixels(U,k,z,N,Zt.convert(Xt),Zt.convert(Yt),0);let oe=I!==null?yt.get(I).__webglFramebuffer:null;ct.bindFramebuffer(A.FRAMEBUFFER,oe);let xe=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);return A.flush(),await lx(A,xe,4),A.bindBuffer(A.PIXEL_PACK_BUFFER,Rt),A.getBufferSubData(A.PIXEL_PACK_BUFFER,0,rt),A.deleteBuffer(Rt),A.deleteSync(xe),rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,U=null,k=0){S.isTexture!==!0&&(ea("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,S=arguments[1]);let z=Math.pow(2,-k),N=Math.floor(S.image.width*z),rt=Math.floor(S.image.height*z),gt=U!==null?U.x:0,Tt=U!==null?U.y:0;w.setTexture2D(S,0),A.copyTexSubImage2D(A.TEXTURE_2D,k,0,0,gt,Tt,N,rt),ct.unbindTexture()},this.copyTextureToTexture=function(S,U,k=null,z=null,N=0){S.isTexture!==!0&&(ea("WebGLRenderer: copyTextureToTexture function signature has changed."),z=arguments[0]||null,S=arguments[1],U=arguments[2],N=arguments[3]||0,k=null);let rt,gt,Tt,At,Xt,Yt,Rt,oe,xe,Me=S.isCompressedTexture?S.mipmaps[N]:S.image;k!==null?(rt=k.max.x-k.min.x,gt=k.max.y-k.min.y,Tt=k.isBox3?k.max.z-k.min.z:1,At=k.min.x,Xt=k.min.y,Yt=k.isBox3?k.min.z:0):(rt=Me.width,gt=Me.height,Tt=Me.depth||1,At=0,Xt=0,Yt=0),z!==null?(Rt=z.x,oe=z.y,xe=z.z):(Rt=0,oe=0,xe=0);let Rn=Zt.convert(U.format),le=Zt.convert(U.type),Dt;U.isData3DTexture?(w.setTexture3D(U,0),Dt=A.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(w.setTexture2DArray(U,0),Dt=A.TEXTURE_2D_ARRAY):(w.setTexture2D(U,0),Dt=A.TEXTURE_2D),A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,U.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,U.unpackAlignment);let Yi=A.getParameter(A.UNPACK_ROW_LENGTH),he=A.getParameter(A.UNPACK_IMAGE_HEIGHT),ci=A.getParameter(A.UNPACK_SKIP_PIXELS),Mr=A.getParameter(A.UNPACK_SKIP_ROWS),Dn=A.getParameter(A.UNPACK_SKIP_IMAGES);A.pixelStorei(A.UNPACK_ROW_LENGTH,Me.width),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,Me.height),A.pixelStorei(A.UNPACK_SKIP_PIXELS,At),A.pixelStorei(A.UNPACK_SKIP_ROWS,Xt),A.pixelStorei(A.UNPACK_SKIP_IMAGES,Yt);let Wo=S.isDataArrayTexture||S.isData3DTexture,be=U.isDataArrayTexture||U.isData3DTexture;if(S.isRenderTargetTexture||S.isDepthTexture){let Ai=yt.get(S),Xo=yt.get(U),jn=yt.get(Ai.__renderTarget),ps=yt.get(Xo.__renderTarget);ct.bindFramebuffer(A.READ_FRAMEBUFFER,jn.__webglFramebuffer),ct.bindFramebuffer(A.DRAW_FRAMEBUFFER,ps.__webglFramebuffer);for(let ms=0;ms<Tt;ms++)Wo&&A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,yt.get(S).__webglTexture,N,Yt+ms),S.isDepthTexture?(be&&A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,yt.get(U).__webglTexture,N,xe+ms),A.blitFramebuffer(At,Xt,rt,gt,Rt,oe,rt,gt,A.DEPTH_BUFFER_BIT,A.NEAREST)):be?A.copyTexSubImage3D(Dt,N,Rt,oe,xe+ms,At,Xt,rt,gt):A.copyTexSubImage2D(Dt,N,Rt,oe,xe+ms,At,Xt,rt,gt);ct.bindFramebuffer(A.READ_FRAMEBUFFER,null),ct.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else be?S.isDataTexture||S.isData3DTexture?A.texSubImage3D(Dt,N,Rt,oe,xe,rt,gt,Tt,Rn,le,Me.data):U.isCompressedArrayTexture?A.compressedTexSubImage3D(Dt,N,Rt,oe,xe,rt,gt,Tt,Rn,Me.data):A.texSubImage3D(Dt,N,Rt,oe,xe,rt,gt,Tt,Rn,le,Me):S.isDataTexture?A.texSubImage2D(A.TEXTURE_2D,N,Rt,oe,rt,gt,Rn,le,Me.data):S.isCompressedTexture?A.compressedTexSubImage2D(A.TEXTURE_2D,N,Rt,oe,Me.width,Me.height,Rn,Me.data):A.texSubImage2D(A.TEXTURE_2D,N,Rt,oe,rt,gt,Rn,le,Me);A.pixelStorei(A.UNPACK_ROW_LENGTH,Yi),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,he),A.pixelStorei(A.UNPACK_SKIP_PIXELS,ci),A.pixelStorei(A.UNPACK_SKIP_ROWS,Mr),A.pixelStorei(A.UNPACK_SKIP_IMAGES,Dn),N===0&&U.generateMipmaps&&A.generateMipmap(Dt),ct.unbindTexture()},this.copyTextureToTexture3D=function(S,U,k=null,z=null,N=0){return S.isTexture!==!0&&(ea("WebGLRenderer: copyTextureToTexture3D function signature has changed."),k=arguments[0]||null,z=arguments[1]||null,S=arguments[2],U=arguments[3],N=arguments[4]||0),ea('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,U,k,z,N)},this.initRenderTarget=function(S){yt.get(S).__webglFramebuffer===void 0&&w.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?w.setTextureCube(S,0):S.isData3DTexture?w.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?w.setTexture2DArray(S,0):w.setTexture2D(S,0),ct.unbindTexture()},this.resetState=function(){T=0,C=0,I=null,ct.reset(),ye.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ns}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=se._getDrawingBufferColorSpace(t),e.unpackColorSpace=se._getUnpackColorSpace()}};var il=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Bt(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},sl=class extends cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pi,this.environmentIntensity=1,this.environmentRotation=new pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},rl=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=qu,this.updateRanges=[],this.version=0,this.uuid=is()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=is()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=is()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},bn=new P,ha=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)bn.fromBufferAttribute(this,e),bn.applyMatrix4(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)bn.fromBufferAttribute(this,e),bn.applyNormalMatrix(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)bn.fromBufferAttribute(this,e),bn.transformDirection(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=Ci(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=me(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Ci(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Ci(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Ci(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Ci(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=me(e,this.array),i=me(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=me(e,this.array),i=me(i,this.array),s=me(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=me(e,this.array),i=me(i,this.array),s=me(s,this.array),r=me(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Pe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ua=class extends Li{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Bt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Fr,jo=new P,Or=new P,Br=new P,kr=new et,Jo=new et,b0=new ue,Ac=new P,Ko=new P,Rc=new P,Wm=new et,nu=new et,Xm=new et,ol=class extends cn{constructor(t=new ua){if(super(),this.isSprite=!0,this.type="Sprite",Fr===void 0){Fr=new Be;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new rl(e,5);Fr.setIndex([0,1,2,0,2,3]),Fr.setAttribute("position",new ha(i,3,0,!1)),Fr.setAttribute("uv",new ha(i,2,3,!1))}this.geometry=Fr,this.material=t,this.center=new et(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Or.setFromMatrixScale(this.matrixWorld),b0.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Br.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Or.multiplyScalar(-Br.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;Cc(Ac.set(-.5,-.5,0),Br,o,Or,s,r),Cc(Ko.set(.5,-.5,0),Br,o,Or,s,r),Cc(Rc.set(.5,.5,0),Br,o,Or,s,r),Wm.set(0,0),nu.set(1,0),Xm.set(1,1);let a=t.ray.intersectTriangle(Ac,Ko,Rc,!1,jo);if(a===null&&(Cc(Ko.set(-.5,.5,0),Br,o,Or,s,r),nu.set(0,1),a=t.ray.intersectTriangle(Ac,Rc,Ko,!1,jo),a===null))return;let c=t.ray.origin.distanceTo(jo);c<t.near||c>t.far||e.push({distance:c,point:jo.clone(),uv:Ss.getInterpolation(jo,Ac,Ko,Rc,Wm,nu,Xm,new et),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Cc(n,t,e,i,s,r){kr.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Jo.x=r*kr.x-s*kr.y,Jo.y=s*kr.x+r*kr.y):Jo.copy(kr),n.copy(t),n.x+=Jo.x,n.y+=Jo.y,n.applyMatrix4(b0)}var hd=class extends Cn{constructor(t=null,e=1,i=1,s,r,o,a,c,h=Fn,l=Fn,d,u){super(null,o,a,c,h,l,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var da=class extends Pe{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},zr=new ue,qm=new ue,Ic=[],Ym=new as,r3=new ue,Qo=new ee,ta=new Rs,to=class extends ee{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new da(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,r3)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new as),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,zr),Ym.copy(t.boundingBox).applyMatrix4(zr),this.boundingBox.union(Ym)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Rs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,zr),ta.copy(t.boundingSphere).applyMatrix4(zr),this.boundingSphere.union(ta)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Qo.geometry=this.geometry,Qo.material=this.material,Qo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ta.copy(this.boundingSphere),ta.applyMatrix4(i),t.ray.intersectsSphere(ta)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,zr),qm.multiplyMatrices(i,zr),Qo.matrixWorld=qm,Qo.raycast(t,Ic);for(let o=0,a=Ic.length;o<a;o++){let c=Ic[o];c.instanceId=r,c.object=this,e.push(c)}Ic.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new da(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new hd(new Float32Array(s*this.count),s,this.count,zd,Pi));let r=this.morphTexture.source.data.data,o=0;for(let h=0;h<i.length;h++)o+=i[h];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var eo=class extends Li{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Bt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},$m=new ue,ud=new Yc,Pc=new Rs,Lc=new P,fa=class extends cn{constructor(t=new Be,e=new eo){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Pc.copy(i.boundingSphere),Pc.applyMatrix4(s),Pc.radius+=r,t.ray.intersectsSphere(Pc)===!1)return;$m.copy(s).invert(),ud.copy(t.ray).applyMatrix4($m);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,h=i.index,d=i.attributes.position;if(h!==null){let u=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let m=u,_=f;m<_;m++){let g=h.getX(m);Lc.fromBufferAttribute(d,g),Zm(Lc,g,c,s,t,e,this)}}else{let u=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let m=u,_=f;m<_;m++)Lc.fromBufferAttribute(d,m),Zm(Lc,m,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Zm(n,t,e,i,s,r,o){let a=ud.distanceSqToPoint(n);if(a<e){let c=new P;ud.closestPointToPoint(n,c),c.applyMatrix4(i);let h=s.ray.origin.distanceTo(c);if(h<s.near||h>s.far)return;r.push({distance:h,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Is=class extends Cn{constructor(t,e,i,s,r,o,a,c,h){super(t,e,i,s,r,o,a,c,h),this.isCanvasTexture=!0,this.needsUpdate=!0}},Qn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,c=r-1,h;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),h=i[s]-o,h<0)a=s+1;else if(h>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let l=i[s],u=i[s+1]-l,f=(o-l)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new et:new P);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new P,s=[],r=[],o=[],a=new P,c=new ue;for(let f=0;f<=t;f++){let m=f/t;s[f]=this.getTangentAt(m,new P)}r[0]=new P,o[0]=new P;let h=Number.MAX_VALUE,l=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);l<=h&&(h=l,i.set(1,0,0)),d<=h&&(h=d,i.set(0,1,0)),u<=h&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(an(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,m))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(an(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],f*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},pa=class extends Qn{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new et){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),h=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let l=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=c-this.aX,f=h-this.aY;c=u*l-f*d+this.aX,h=u*d+f*l+this.aY}return i.set(c,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},dd=class extends pa{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function qd(){let n=0,t=0,e=0,i=0;function s(r,o,a,c){n=r,t=a,e=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,h){s(o,a,h*(a-r),h*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,h,l,d){let u=(o-r)/h-(a-r)/(h+l)+(a-o)/l,f=(a-o)/l-(c-o)/(l+d)+(c-a)/d;u*=l,f*=l,s(o,a,u,f)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var Dc=new P,iu=new qd,su=new qd,ru=new qd,fd=class extends Qn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new P){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let h,l;this.closed||a>0?h=s[(a-1)%r]:(Dc.subVectors(s[0],s[1]).add(s[0]),h=Dc);let d=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?l=s[(a+2)%r]:(Dc.subVectors(s[r-1],s[r-2]).add(s[r-1]),l=Dc),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(h.distanceToSquared(d),f),_=Math.pow(d.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(l),f);_<1e-4&&(_=1),m<1e-4&&(m=_),g<1e-4&&(g=_),iu.initNonuniformCatmullRom(h.x,d.x,u.x,l.x,m,_,g),su.initNonuniformCatmullRom(h.y,d.y,u.y,l.y,m,_,g),ru.initNonuniformCatmullRom(h.z,d.z,u.z,l.z,m,_,g)}else this.curveType==="catmullrom"&&(iu.initCatmullRom(h.x,d.x,u.x,l.x,this.tension),su.initCatmullRom(h.y,d.y,u.y,l.y,this.tension),ru.initCatmullRom(h.z,d.z,u.z,l.z,this.tension));return i.set(iu.calc(c),su.calc(c),ru.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new P().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function jm(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,c=n*a;return(2*e-2*i+r+o)*c+(-3*e+3*i-2*r-o)*a+r*n+e}function o3(n,t){let e=1-n;return e*e*t}function a3(n,t){return 2*(1-n)*n*t}function c3(n,t){return n*n*t}function sa(n,t,e,i){return o3(n,t)+a3(n,e)+c3(n,i)}function l3(n,t){let e=1-n;return e*e*e*t}function h3(n,t){let e=1-n;return 3*e*e*n*t}function u3(n,t){return 3*(1-n)*n*n*t}function d3(n,t){return n*n*n*t}function ra(n,t,e,i,s){return l3(n,t)+h3(n,e)+u3(n,i)+d3(n,s)}var al=class extends Qn{constructor(t=new et,e=new et,i=new et,s=new et){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new et){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ra(t,s.x,r.x,o.x,a.x),ra(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},pd=class extends Qn{constructor(t=new P,e=new P,i=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new P){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ra(t,s.x,r.x,o.x,a.x),ra(t,s.y,r.y,o.y,a.y),ra(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},cl=class extends Qn{constructor(t=new et,e=new et){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new et){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new et){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},md=class extends Qn{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ll=class extends Qn{constructor(t=new et,e=new et,i=new et){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new et){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(sa(t,s.x,r.x,o.x),sa(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},gd=class extends Qn{constructor(t=new P,e=new P,i=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new P){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(sa(t,s.x,r.x,o.x),sa(t,s.y,r.y,o.y),sa(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},hl=class extends Qn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new et){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],h=s[o],l=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return i.set(jm(a,c.x,h.x,l.x,d.x),jm(a,c.y,h.y,l.y,d.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new et().fromArray(s))}return this}},_d=Object.freeze({__proto__:null,ArcCurve:dd,CatmullRomCurve3:fd,CubicBezierCurve:al,CubicBezierCurve3:pd,EllipseCurve:pa,LineCurve:cl,LineCurve3:md,QuadraticBezierCurve:ll,QuadraticBezierCurve3:gd,SplineCurve:hl}),yd=class extends Qn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new _d[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],c=a.getLength(),h=c===0?0:1-o/c;return a.getPointAt(h,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let h=0;h<c.length;h++){let l=c[h];i&&i.equals(l)||(e.push(l),i=l)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new _d[s.type]().fromJSON(s))}return this}},ma=class extends yd{constructor(t){super(),this.type="Path",this.currentPoint=new et,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new cl(this.currentPoint.clone(),new et(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new ll(this.currentPoint.clone(),new et(t,e),new et(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new al(this.currentPoint.clone(),new et(t,e),new et(i,s),new et(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new hl(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,c){let h=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(t+h,e+l,i,s,r,o,a,c),this}absellipse(t,e,i,s,r,o,a,c){let h=new pa(t,e,i,s,r,o,a,c);if(this.curves.length>0){let d=h.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(h);let l=h.getPoint(1);return this.currentPoint.copy(l),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},xd=class n extends Be{constructor(t=[new et(0,-.5),new et(.5,0),new et(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=an(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],h=[],l=1/e,d=new P,u=new et,f=new P,m=new P,_=new P,g=0,p=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:g=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,f.x=p*1,f.y=-g,f.z=p*0,_.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:c.push(_.x,_.y,_.z);break;default:g=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,f.x=p*1,f.y=-g,f.z=p*0,m.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),c.push(f.x,f.y,f.z),_.copy(m)}for(let M=0;M<=e;M++){let b=i+M*l*s,y=Math.sin(b),L=Math.cos(b);for(let T=0;T<=t.length-1;T++){d.x=t[T].x*y,d.y=t[T].y,d.z=t[T].x*L,o.push(d.x,d.y,d.z),u.x=M/e,u.y=T/(t.length-1),a.push(u.x,u.y);let C=c[3*T+0]*y,I=c[3*T+1],E=c[3*T+0]*L;h.push(C,I,E)}}for(let M=0;M<e;M++)for(let b=0;b<t.length-1;b++){let y=b+M*t.length,L=y,T=y+t.length,C=y+t.length+1,I=y+1;r.push(L,T,I),r.push(C,I,T)}this.setIndex(r),this.setAttribute("position",new de(o,3)),this.setAttribute("uv",new de(a,2)),this.setAttribute("normal",new de(h,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}},Di=class n extends xd{constructor(t=1,e=1,i=4,s=8){let r=new ma;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:i,radialSegments:s}}static fromJSON(t){return new n(t.radius,t.length,t.capSegments,t.radialSegments)}},ul=class n extends Be{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],h=new P,l=new et;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let f=i+d/e*s;h.x=t*Math.cos(f),h.y=t*Math.sin(f),o.push(h.x,h.y,h.z),a.push(0,0,1),l.x=(o[u]/t+1)/2,l.y=(o[u+1]/t+1)/2,c.push(l.x,l.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new de(o,3)),this.setAttribute("normal",new de(a,3)),this.setAttribute("uv",new de(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Se=class n extends Be{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let h=this;s=Math.floor(s),r=Math.floor(r);let l=[],d=[],u=[],f=[],m=0,_=[],g=i/2,p=0;M(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(l),this.setAttribute("position",new de(d,3)),this.setAttribute("normal",new de(u,3)),this.setAttribute("uv",new de(f,2));function M(){let y=new P,L=new P,T=0,C=(e-t)/i;for(let I=0;I<=r;I++){let E=[],v=I/r,R=v*(e-t)+t;for(let O=0;O<=s;O++){let F=O/s,H=F*c+a,Y=Math.sin(H),V=Math.cos(H);L.x=R*Y,L.y=-v*i+g,L.z=R*V,d.push(L.x,L.y,L.z),y.set(Y,C,V).normalize(),u.push(y.x,y.y,y.z),f.push(F,1-v),E.push(m++)}_.push(E)}for(let I=0;I<s;I++)for(let E=0;E<r;E++){let v=_[E][I],R=_[E+1][I],O=_[E+1][I+1],F=_[E][I+1];(t>0||E!==0)&&(l.push(v,R,F),T+=3),(e>0||E!==r-1)&&(l.push(R,O,F),T+=3)}h.addGroup(p,T,0),p+=T}function b(y){let L=m,T=new et,C=new P,I=0,E=y===!0?t:e,v=y===!0?1:-1;for(let O=1;O<=s;O++)d.push(0,g*v,0),u.push(0,v,0),f.push(.5,.5),m++;let R=m;for(let O=0;O<=s;O++){let H=O/s*c+a,Y=Math.cos(H),V=Math.sin(H);C.x=E*V,C.y=g*v,C.z=E*Y,d.push(C.x,C.y,C.z),u.push(0,v,0),T.x=Y*.5+.5,T.y=V*.5*v+.5,f.push(T.x,T.y),m++}for(let O=0;O<s;O++){let F=L+O,H=R+O;y===!0?l.push(H,H+1,F):l.push(H+1,H,F),I+=3}h.addGroup(p,I,y===!0?1:2),p+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},wn=class n extends Se{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},dl=class n extends Be{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),h(i),l(),this.setAttribute("position",new de(r,3)),this.setAttribute("normal",new de(r.slice(),3)),this.setAttribute("uv",new de(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let b=new P,y=new P,L=new P;for(let T=0;T<e.length;T+=3)f(e[T+0],b),f(e[T+1],y),f(e[T+2],L),c(b,y,L,M)}function c(M,b,y,L){let T=L+1,C=[];for(let I=0;I<=T;I++){C[I]=[];let E=M.clone().lerp(y,I/T),v=b.clone().lerp(y,I/T),R=T-I;for(let O=0;O<=R;O++)O===0&&I===T?C[I][O]=E:C[I][O]=E.clone().lerp(v,O/R)}for(let I=0;I<T;I++)for(let E=0;E<2*(T-I)-1;E++){let v=Math.floor(E/2);E%2===0?(u(C[I][v+1]),u(C[I+1][v]),u(C[I][v])):(u(C[I][v+1]),u(C[I+1][v+1]),u(C[I+1][v]))}}function h(M){let b=new P;for(let y=0;y<r.length;y+=3)b.x=r[y+0],b.y=r[y+1],b.z=r[y+2],b.normalize().multiplyScalar(M),r[y+0]=b.x,r[y+1]=b.y,r[y+2]=b.z}function l(){let M=new P;for(let b=0;b<r.length;b+=3){M.x=r[b+0],M.y=r[b+1],M.z=r[b+2];let y=g(M)/2/Math.PI+.5,L=p(M)/Math.PI+.5;o.push(y,1-L)}m(),d()}function d(){for(let M=0;M<o.length;M+=6){let b=o[M+0],y=o[M+2],L=o[M+4],T=Math.max(b,y,L),C=Math.min(b,y,L);T>.9&&C<.1&&(b<.2&&(o[M+0]+=1),y<.2&&(o[M+2]+=1),L<.2&&(o[M+4]+=1))}}function u(M){r.push(M.x,M.y,M.z)}function f(M,b){let y=M*3;b.x=t[y+0],b.y=t[y+1],b.z=t[y+2]}function m(){let M=new P,b=new P,y=new P,L=new P,T=new et,C=new et,I=new et;for(let E=0,v=0;E<r.length;E+=9,v+=6){M.set(r[E+0],r[E+1],r[E+2]),b.set(r[E+3],r[E+4],r[E+5]),y.set(r[E+6],r[E+7],r[E+8]),T.set(o[v+0],o[v+1]),C.set(o[v+2],o[v+3]),I.set(o[v+4],o[v+5]),L.copy(M).add(b).add(y).divideScalar(3);let R=g(L);_(T,v+0,M,R),_(C,v+2,b,R),_(I,v+4,y,R)}}function _(M,b,y,L){L<0&&M.x===1&&(o[b]=M.x-1),y.x===0&&y.z===0&&(o[b]=L/2/Math.PI+.5)}function g(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}},no=class n extends dl{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var ga=class extends ma{constructor(t){super(t),this.uuid=is(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new ma().fromJSON(s))}return this}},f3={triangulate:function(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=S0(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,h,l,d,u,f;if(i&&(r=y3(n,t,r,e)),n.length>80*e){a=h=n[0],c=l=n[1];for(let m=e;m<s;m+=e)d=n[m],u=n[m+1],d<a&&(a=d),u<c&&(c=u),d>h&&(h=d),u>l&&(l=u);f=Math.max(h-a,l-c),f=f!==0?32767/f:0}return _a(r,o,e,a,c,f,0),o}};function S0(n,t,e,i,s){let r,o;if(s===C3(n,t,e,i)>0)for(r=t;r<e;r+=i)o=Jm(r,n[r],n[r+1],o);else for(r=e-i;r>=t;r-=i)o=Jm(r,n[r],n[r+1],o);return o&&vl(o,o.next)&&(xa(o),o=o.next),o}function Qs(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(vl(e,e.next)||Ie(e.prev,e,e.next)===0)){if(xa(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function _a(n,t,e,i,s,r,o){if(!n)return;!o&&r&&S3(n,i,s,r);let a=n,c,h;for(;n.prev!==n.next;){if(c=n.prev,h=n.next,r?m3(n,i,s,r):p3(n)){t.push(c.i/e|0),t.push(n.i/e|0),t.push(h.i/e|0),xa(n),n=h.next,a=h.next;continue}if(n=h,n===a){o?o===1?(n=g3(Qs(n),t,e),_a(n,t,e,i,s,r,2)):o===2&&_3(n,t,e,i,s,r):_a(Qs(n),t,e,i,s,r,1);break}}}function p3(n){let t=n.prev,e=n,i=n.next;if(Ie(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,c=e.y,h=i.y,l=s<r?s<o?s:o:r<o?r:o,d=a<c?a<h?a:h:c<h?c:h,u=s>r?s>o?s:o:r>o?r:o,f=a>c?a>h?a:h:c>h?c:h,m=i.next;for(;m!==t;){if(m.x>=l&&m.x<=u&&m.y>=d&&m.y<=f&&Vr(s,a,r,c,o,h,m.x,m.y)&&Ie(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function m3(n,t,e,i){let s=n.prev,r=n,o=n.next;if(Ie(s,r,o)>=0)return!1;let a=s.x,c=r.x,h=o.x,l=s.y,d=r.y,u=o.y,f=a<c?a<h?a:h:c<h?c:h,m=l<d?l<u?l:u:d<u?d:u,_=a>c?a>h?a:h:c>h?c:h,g=l>d?l>u?l:u:d>u?d:u,p=vd(f,m,t,e,i),M=vd(_,g,t,e,i),b=n.prevZ,y=n.nextZ;for(;b&&b.z>=p&&y&&y.z<=M;){if(b.x>=f&&b.x<=_&&b.y>=m&&b.y<=g&&b!==s&&b!==o&&Vr(a,l,c,d,h,u,b.x,b.y)&&Ie(b.prev,b,b.next)>=0||(b=b.prevZ,y.x>=f&&y.x<=_&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&Vr(a,l,c,d,h,u,y.x,y.y)&&Ie(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;b&&b.z>=p;){if(b.x>=f&&b.x<=_&&b.y>=m&&b.y<=g&&b!==s&&b!==o&&Vr(a,l,c,d,h,u,b.x,b.y)&&Ie(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;y&&y.z<=M;){if(y.x>=f&&y.x<=_&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&Vr(a,l,c,d,h,u,y.x,y.y)&&Ie(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function g3(n,t,e){let i=n;do{let s=i.prev,r=i.next.next;!vl(s,r)&&E0(s,i,i.next,r)&&ya(s,r)&&ya(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),xa(i),xa(i.next),i=n=r),i=i.next}while(i!==n);return Qs(i)}function _3(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&T3(o,a)){let c=w0(o,a);o=Qs(o,o.next),c=Qs(c,c.next),_a(o,t,e,i,s,r,0),_a(c,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function y3(n,t,e,i){let s=[],r,o,a,c,h;for(r=0,o=t.length;r<o;r++)a=t[r]*i,c=r<o-1?t[r+1]*i:n.length,h=S0(n,a,c,i,!1),h===h.next&&(h.steiner=!0),s.push(w3(h));for(s.sort(x3),r=0;r<s.length;r++)e=v3(s[r],e);return e}function x3(n,t){return n.x-t.x}function v3(n,t){let e=M3(n,t);if(!e)return t;let i=w0(e,n);return Qs(i,i.next),Qs(e,e.next)}function M3(n,t){let e=t,i=-1/0,s,r=n.x,o=n.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let u=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=r&&u>i&&(i=u,s=e.x<e.next.x?e:e.next,u===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,c=s.x,h=s.y,l=1/0,d;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&Vr(o<h?r:i,o,c,h,o<h?i:r,o,e.x,e.y)&&(d=Math.abs(o-e.y)/(r-e.x),ya(e,n)&&(d<l||d===l&&(e.x>s.x||e.x===s.x&&b3(s,e)))&&(s=e,l=d)),e=e.next;while(e!==a);return s}function b3(n,t){return Ie(n.prev,n,t.prev)<0&&Ie(t.next,n,n.next)<0}function S3(n,t,e,i){let s=n;do s.z===0&&(s.z=vd(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,E3(s)}function E3(n){let t,e,i,s,r,o,a,c,h=1;do{for(e=n,n=null,r=null,o=0;e;){for(o++,i=e,a=0,t=0;t<h&&(a++,i=i.nextZ,!!i);t++);for(c=h;a>0||c>0&&i;)a!==0&&(c===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,a--):(s=i,i=i.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,h*=2}while(o>1);return n}function vd(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function w3(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Vr(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function T3(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!A3(n,t)&&(ya(n,t)&&ya(t,n)&&R3(n,t)&&(Ie(n.prev,n,t.prev)||Ie(n,t.prev,t))||vl(n,t)&&Ie(n.prev,n,n.next)>0&&Ie(t.prev,t,t.next)>0)}function Ie(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function vl(n,t){return n.x===t.x&&n.y===t.y}function E0(n,t,e,i){let s=Nc(Ie(n,t,e)),r=Nc(Ie(n,t,i)),o=Nc(Ie(e,i,n)),a=Nc(Ie(e,i,t));return!!(s!==r&&o!==a||s===0&&Uc(n,e,t)||r===0&&Uc(n,i,t)||o===0&&Uc(e,n,i)||a===0&&Uc(e,t,i))}function Uc(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Nc(n){return n>0?1:n<0?-1:0}function A3(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&E0(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function ya(n,t){return Ie(n.prev,n,n.next)<0?Ie(n,t,n.next)>=0&&Ie(n,n.prev,t)>=0:Ie(n,t,n.prev)<0||Ie(n,n.next,t)<0}function R3(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function w0(n,t){let e=new Md(n.i,n.x,n.y),i=new Md(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Jm(n,t,e,i){let s=new Md(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function xa(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Md(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function C3(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var oa=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Km(t),Qm(i,t);let o=t.length;e.forEach(Km);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Qm(i,e[c]);let a=f3.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Km(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Qm(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var fl=class n extends Be{constructor(t=new ga([new et(.5,.5),new et(-.5,.5),new et(-.5,-.5),new et(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let h=t[a];o(h)}this.setAttribute("position",new de(s,3)),this.setAttribute("uv",new de(r,2)),this.computeVertexNormals();function o(a){let c=[],h=e.curveSegments!==void 0?e.curveSegments:12,l=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:f-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:I3,b,y=!1,L,T,C,I;p&&(b=p.getSpacedPoints(l),y=!0,u=!1,L=p.computeFrenetFrames(l,!1),T=new P,C=new P,I=new P),u||(g=0,f=0,m=0,_=0);let E=a.extractPoints(h),v=E.shape,R=E.holes;if(!oa.isClockWise(v)){v=v.reverse();for(let j=0,it=R.length;j<it;j++){let A=R[j];oa.isClockWise(A)&&(R[j]=A.reverse())}}let F=oa.triangulateShape(v,R),H=v;for(let j=0,it=R.length;j<it;j++){let A=R[j];v=v.concat(A)}function Y(j,it,A){return it||console.error("THREE.ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(it,A)}let V=v.length,Q=F.length;function G(j,it,A){let Pt,tt,vt,ct=j.x-it.x,kt=j.y-it.y,yt=A.x-j.x,w=A.y-j.y,x=ct*ct+kt*kt,B=ct*w-kt*yt;if(Math.abs(B)>Number.EPSILON){let X=Math.sqrt(x),K=Math.sqrt(yt*yt+w*w),q=it.x-kt/X,wt=it.y+ct/X,dt=A.x-w/K,xt=A.y+yt/K,Jt=((dt-q)*w-(xt-wt)*yt)/(ct*w-kt*yt);Pt=q+ct*Jt-j.x,tt=wt+kt*Jt-j.y;let nt=Pt*Pt+tt*tt;if(nt<=2)return new et(Pt,tt);vt=Math.sqrt(nt/2)}else{let X=!1;ct>Number.EPSILON?yt>Number.EPSILON&&(X=!0):ct<-Number.EPSILON?yt<-Number.EPSILON&&(X=!0):Math.sign(kt)===Math.sign(w)&&(X=!0),X?(Pt=-kt,tt=ct,vt=Math.sqrt(x)):(Pt=ct,tt=kt,vt=Math.sqrt(x/2))}return new et(Pt/vt,tt/vt)}let at=[];for(let j=0,it=H.length,A=it-1,Pt=j+1;j<it;j++,A++,Pt++)A===it&&(A=0),Pt===it&&(Pt=0),at[j]=G(H[j],H[A],H[Pt]);let ut=[],pt,Vt=at.concat();for(let j=0,it=R.length;j<it;j++){let A=R[j];pt=[];for(let Pt=0,tt=A.length,vt=tt-1,ct=Pt+1;Pt<tt;Pt++,vt++,ct++)vt===tt&&(vt=0),ct===tt&&(ct=0),pt[Pt]=G(A[Pt],A[vt],A[ct]);ut.push(pt),Vt=Vt.concat(pt)}for(let j=0;j<g;j++){let it=j/g,A=f*Math.cos(it*Math.PI/2),Pt=m*Math.sin(it*Math.PI/2)+_;for(let tt=0,vt=H.length;tt<vt;tt++){let ct=Y(H[tt],at[tt],Pt);ot(ct.x,ct.y,-A)}for(let tt=0,vt=R.length;tt<vt;tt++){let ct=R[tt];pt=ut[tt];for(let kt=0,yt=ct.length;kt<yt;kt++){let w=Y(ct[kt],pt[kt],Pt);ot(w.x,w.y,-A)}}}let Qt=m+_;for(let j=0;j<V;j++){let it=u?Y(v[j],Vt[j],Qt):v[j];y?(C.copy(L.normals[0]).multiplyScalar(it.x),T.copy(L.binormals[0]).multiplyScalar(it.y),I.copy(b[0]).add(C).add(T),ot(I.x,I.y,I.z)):ot(it.x,it.y,0)}for(let j=1;j<=l;j++)for(let it=0;it<V;it++){let A=u?Y(v[it],Vt[it],Qt):v[it];y?(C.copy(L.normals[j]).multiplyScalar(A.x),T.copy(L.binormals[j]).multiplyScalar(A.y),I.copy(b[j]).add(C).add(T),ot(I.x,I.y,I.z)):ot(A.x,A.y,d/l*j)}for(let j=g-1;j>=0;j--){let it=j/g,A=f*Math.cos(it*Math.PI/2),Pt=m*Math.sin(it*Math.PI/2)+_;for(let tt=0,vt=H.length;tt<vt;tt++){let ct=Y(H[tt],at[tt],Pt);ot(ct.x,ct.y,d+A)}for(let tt=0,vt=R.length;tt<vt;tt++){let ct=R[tt];pt=ut[tt];for(let kt=0,yt=ct.length;kt<yt;kt++){let w=Y(ct[kt],pt[kt],Pt);y?ot(w.x,w.y+b[l-1].y,b[l-1].x+A):ot(w.x,w.y,d+A)}}}$(),st();function $(){let j=s.length/3;if(u){let it=0,A=V*it;for(let Pt=0;Pt<Q;Pt++){let tt=F[Pt];Nt(tt[2]+A,tt[1]+A,tt[0]+A)}it=l+g*2,A=V*it;for(let Pt=0;Pt<Q;Pt++){let tt=F[Pt];Nt(tt[0]+A,tt[1]+A,tt[2]+A)}}else{for(let it=0;it<Q;it++){let A=F[it];Nt(A[2],A[1],A[0])}for(let it=0;it<Q;it++){let A=F[it];Nt(A[0]+V*l,A[1]+V*l,A[2]+V*l)}}i.addGroup(j,s.length/3-j,0)}function st(){let j=s.length/3,it=0;Et(H,it),it+=H.length;for(let A=0,Pt=R.length;A<Pt;A++){let tt=R[A];Et(tt,it),it+=tt.length}i.addGroup(j,s.length/3-j,1)}function Et(j,it){let A=j.length;for(;--A>=0;){let Pt=A,tt=A-1;tt<0&&(tt=j.length-1);for(let vt=0,ct=l+g*2;vt<ct;vt++){let kt=V*vt,yt=V*(vt+1),w=it+Pt+kt,x=it+tt+kt,B=it+tt+yt,X=it+Pt+yt;Wt(w,x,B,X)}}}function ot(j,it,A){c.push(j),c.push(it),c.push(A)}function Nt(j,it,A){Ht(j),Ht(it),Ht(A);let Pt=s.length/3,tt=M.generateTopUV(i,s,Pt-3,Pt-2,Pt-1);ie(tt[0]),ie(tt[1]),ie(tt[2])}function Wt(j,it,A,Pt){Ht(j),Ht(it),Ht(Pt),Ht(it),Ht(A),Ht(Pt);let tt=s.length/3,vt=M.generateSideWallUV(i,s,tt-6,tt-3,tt-2,tt-1);ie(vt[0]),ie(vt[1]),ie(vt[3]),ie(vt[1]),ie(vt[2]),ie(vt[3])}function Ht(j){s.push(c[j*3+0]),s.push(c[j*3+1]),s.push(c[j*3+2])}function ie(j){r.push(j.x),r.push(j.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return P3(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new _d[s.type]().fromJSON(s)),new n(i,t.options)}},I3={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],c=t[i*3+1],h=t[s*3],l=t[s*3+1];return[new et(r,o),new et(a,c),new et(h,l)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],h=t[i*3],l=t[i*3+1],d=t[i*3+2],u=t[s*3],f=t[s*3+1],m=t[s*3+2],_=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(a-l)<Math.abs(o-h)?[new et(o,1-c),new et(h,1-d),new et(u,1-m),new et(_,1-p)]:[new et(a,1-c),new et(l,1-d),new et(f,1-m),new et(g,1-p)]}};function P3(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var gn=class n extends dl{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var io=class n extends Be{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),h=0,l=[],d=new P,u=new P,f=[],m=[],_=[],g=[];for(let p=0;p<=i;p++){let M=[],b=p/i,y=0;p===0&&o===0?y=.5/e:p===i&&c===Math.PI&&(y=-.5/e);for(let L=0;L<=e;L++){let T=L/e;d.x=-t*Math.cos(s+T*r)*Math.sin(o+b*a),d.y=t*Math.cos(o+b*a),d.z=t*Math.sin(s+T*r)*Math.sin(o+b*a),m.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),g.push(T+y,1-b),M.push(h++)}l.push(M)}for(let p=0;p<i;p++)for(let M=0;M<e;M++){let b=l[p][M+1],y=l[p][M],L=l[p+1][M],T=l[p+1][M+1];(p!==0||o>0)&&f.push(b,y,T),(p!==i-1||c<Math.PI)&&f.push(y,L,T)}this.setIndex(f),this.setAttribute("position",new de(m,3)),this.setAttribute("normal",new de(_,3)),this.setAttribute("uv",new de(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var so=class n extends Be{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],c=[],h=[],l=new P,d=new P,u=new P;for(let f=0;f<=i;f++)for(let m=0;m<=s;m++){let _=m/s*r,g=f/i*Math.PI*2;d.x=(t+e*Math.cos(g))*Math.cos(_),d.y=(t+e*Math.cos(g))*Math.sin(_),d.z=e*Math.sin(g),a.push(d.x,d.y,d.z),l.x=t*Math.cos(_),l.y=t*Math.sin(_),u.subVectors(d,l).normalize(),c.push(u.x,u.y,u.z),h.push(m/s),h.push(f/i)}for(let f=1;f<=i;f++)for(let m=1;m<=s;m++){let _=(s+1)*f+m-1,g=(s+1)*(f-1)+m-1,p=(s+1)*(f-1)+m,M=(s+1)*f+m;o.push(_,g,M),o.push(g,p,M)}this.setIndex(o),this.setAttribute("position",new de(a,3)),this.setAttribute("normal",new de(c,3)),this.setAttribute("uv",new de(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var va=class extends Li{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Bt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wd,this.normalScale=new et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var mi=class extends Li{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wd,this.normalScale=new et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.combine=Nd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Fc(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function L3(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var ro=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];t:{e:{let o;n:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break e}o=e.length;break n}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break e}o=i,i=0;break n}break t}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},bd=class extends ro{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Zp,endingEnd:Zp}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case jp:r=t,a=2*e-i;break;case Jp:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case jp:o=t,c=2*i-e;break;case Jp:o=1,c=i+s[1]-s[0];break;default:o=t-1,c=e}let h=(i-e)*.5,l=this.valueSize;this._weightPrev=h/(e-a),this._weightNext=h/(c-i),this._offsetPrev=r*l,this._offsetNext=o*l}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,h=c-a,l=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,m=(i-e)/(s-e),_=m*m,g=_*m,p=-u*g+2*u*_-u*m,M=(1+u)*g+(-1.5-2*u)*_+(-.5+u)*m+1,b=(-1-f)*g+(1.5+f)*_+.5*m,y=f*g-f*_;for(let L=0;L!==a;++L)r[L]=p*o[l+L]+M*o[h+L]+b*o[c+L]+y*o[d+L];return r}},Sd=class extends ro{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,h=c-a,l=(i-e)/(s-e),d=1-l;for(let u=0;u!==a;++u)r[u]=o[h+u]*d+o[c+u]*l;return r}},Ed=class extends ro{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},gi=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Fc(e,this.TimeBufferType),this.values=Fc(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Fc(t.times,Array),values:Fc(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Ed(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Sd(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new bd(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Vc:e=this.InterpolantFactoryMethodDiscrete;break;case Xu:e=this.InterpolantFactoryMethodLinear;break;case Ah:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vc;case this.InterpolantFactoryMethodLinear:return Xu;case this.InterpolantFactoryMethodSmooth:return Ah}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&L3(s))for(let a=0,c=s.length;a!==c;++a){let h=s[a];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ah,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,h=t[a],l=t[a+1];if(h!==l&&(a!==1||h!==t[0]))if(s)c=!0;else{let d=a*i,u=d-i,f=d+i;for(let m=0;m!==i;++m){let _=e[d+m];if(_!==e[u+m]||_!==e[f+m]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let d=a*i,u=o*i;for(let f=0;f!==i;++f)e[u+f]=e[d+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,h=0;h!==i;++h)e[c+h]=e[a+h];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};gi.prototype.TimeBufferType=Float32Array;gi.prototype.ValueBufferType=Float32Array;gi.prototype.DefaultInterpolation=Xu;var tr=class extends gi{constructor(t,e,i){super(t,e,i)}};tr.prototype.ValueTypeName="bool";tr.prototype.ValueBufferType=Array;tr.prototype.DefaultInterpolation=Vc;tr.prototype.InterpolantFactoryMethodLinear=void 0;tr.prototype.InterpolantFactoryMethodSmooth=void 0;var wd=class extends gi{};wd.prototype.ValueTypeName="color";var Td=class extends gi{};Td.prototype.ValueTypeName="number";var Ad=class extends ro{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(s-e),h=t*a;for(let l=h+a;h!==l;h+=4)fi.slerpFlat(r,0,o,h-a,o,h,c);return r}},pl=class extends gi{InterpolantFactoryMethodLinear(t){return new Ad(this.times,this.values,this.getValueSize(),t)}};pl.prototype.ValueTypeName="quaternion";pl.prototype.InterpolantFactoryMethodSmooth=void 0;var er=class extends gi{constructor(t,e,i){super(t,e,i)}};er.prototype.ValueTypeName="string";er.prototype.ValueBufferType=Array;er.prototype.DefaultInterpolation=Vc;er.prototype.InterpolantFactoryMethodLinear=void 0;er.prototype.InterpolantFactoryMethodSmooth=void 0;var Rd=class extends gi{};Rd.prototype.ValueTypeName="vector";var Cd=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,c,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(l){a++,r===!1&&s.onStart!==void 0&&s.onStart(l,o,a),r=!0},this.itemEnd=function(l){o++,s.onProgress!==void 0&&s.onProgress(l,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(l){s.onError!==void 0&&s.onError(l)},this.resolveURL=function(l){return c?c(l):l},this.setURLModifier=function(l){return c=l,this},this.addHandler=function(l,d){return h.push(l,d),this},this.removeHandler=function(l){let d=h.indexOf(l);return d!==-1&&h.splice(d,2),this},this.getHandler=function(l){for(let d=0,u=h.length;d<u;d+=2){let f=h[d],m=h[d+1];if(f.global&&(f.lastIndex=0),f.test(l))return m}return null}}},D3=new Cd,Id=class{constructor(t){this.manager=t!==void 0?t:D3,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Id.DEFAULT_MATERIAL_NAME="__DEFAULT";var ml=class extends cn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Bt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},gl=class extends ml{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Bt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},ou=new ue,t0=new P,e0=new P,Pd=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new et(512,512),this.map=null,this.mapPass=null,this.matrix=new ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new la,this._frameExtents=new et(1,1),this._viewportCount=1,this._viewports=[new Oe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;t0.setFromMatrixPosition(t.matrixWorld),e.position.copy(t0),e0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(e0),e.updateMatrixWorld(),ou.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ou),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(ou)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Ld=class extends Pd{constructor(){super(new Qc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ma=class extends ml{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.target=new cn,this.shadow=new Ld}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Yd="\\[\\]\\.:\\/",U3=new RegExp("["+Yd+"]","g"),$d="[^"+Yd+"]",N3="[^"+Yd.replace("\\.","")+"]",F3=/((?:WC+[\/:])*)/.source.replace("WC",$d),O3=/(WCOD+)?/.source.replace("WCOD",N3),B3=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",$d),k3=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",$d),z3=new RegExp("^"+F3+O3+B3+k3+"$"),H3=["material","materials","bones","map"],Dd=class{constructor(t,e,i){let s=i||we.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},we=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(U3,"")}static parseTrackName(t){let e=z3.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);H3.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let h=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let l=0;l<t.length;l++)if(t[l].name===h){h=l;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(h!==void 0){if(t[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let o=t[s];if(o===void 0){let h=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};we.Composite=Dd;we.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};we.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};we.prototype.GetterByBindingType=[we.prototype._getValue_direct,we.prototype._getValue_array,we.prototype._getValue_arrayElement,we.prototype._getValue_toArray];we.prototype.SetterByBindingTypeAndVersioning=[[we.prototype._setValue_direct,we.prototype._setValue_direct_setNeedsUpdate,we.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[we.prototype._setValue_array,we.prototype._setValue_array_setNeedsUpdate,we.prototype._setValue_array_setMatrixWorldNeedsUpdate],[we.prototype._setValue_arrayElement,we.prototype._setValue_arrayElement_setNeedsUpdate,we.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[we.prototype._setValue_fromArray,we.prototype._setValue_fromArray_setNeedsUpdate,we.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var QE=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");function R0(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,c=new Be,h=0;for(let l=0;l<n.length;++l){let d=n[l],u=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in d.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(d.attributes[f]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in d.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(d.morphAttributes[f])}if(t){let f;if(e)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". The geometry must have either an index or a position attribute"),null;c.addGroup(h,f,l),h+=f}}if(e){let l=0,d=[];for(let u=0;u<n.length;++u){let f=n[u].index;for(let m=0;m<f.count;++m)d.push(f.getX(m)+l);l+=n[u].attributes.position.count}c.setIndex(d)}for(let l in r){let d=A0(r[l]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" attribute."),null;c.setAttribute(l,d)}for(let l in o){let d=o[l][0].length;if(d===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[l]=[];for(let u=0;u<d;++u){let f=[];for(let _=0;_<o[l].length;++_)f.push(o[l][_][u]);let m=A0(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" morphAttribute."),null;c.morphAttributes[l].push(m)}}return c}function A0(n){let t,e,i,s=-1,r=0;for(let h=0;h<n.length;++h){let l=n[h];if(t===void 0&&(t=l.array.constructor),t!==l.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=l.itemSize),e!==l.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=l.normalized),i!==l.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=l.gpuType),s!==l.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=l.count*e}let o=new t(r),a=new Pe(o,e,i),c=0;for(let h=0;h<n.length;++h){let l=n[h];if(l.isInterleavedBufferAttribute){let d=c/e;for(let u=0,f=l.count;u<f;u++)for(let m=0;m<e;m++){let _=l.getComponent(u,m);a.setComponent(u+d,m,_)}}else o.set(l.array,c);c+=l.count*e}return s!==void 0&&(a.gpuType=s),a}var Sa=new mi({vertexColors:!0,flatShading:!0});function lt(n,t,{x:e=0,y:i=0,z:s=0,rx:r=0,ry:o=0,rz:a=0,sx:c=1,sy:h=1,sz:l=1}={}){n=n.index?n.toNonIndexed():n,n.deleteAttribute("uv"),n.scale(c,h,l),r&&n.rotateX(r),o&&n.rotateY(o),a&&n.rotateZ(a),n.translate(e,i,s);let d=new Bt(t),u=n.attributes.position.count,f=new Float32Array(u*3);for(let m=0;m<u;m++)f[m*3]=d.r,f[m*3+1]=d.g,f[m*3+2]=d.b;return n.setAttribute("color",new Pe(f,3)),n}var On=n=>{let t=R0(n);return t.computeBoundingSphere(),t},C0=2055482,V3=2782280,Ui=16054527,co=7029798,G3=8094868,ti={};ti.tree=On([lt(new Se(.16,.22,.9,6),co,{y:.45}),lt(new wn(1.25,1.7,7),C0,{y:1.5}),lt(new wn(1.27,.3,7),Ui,{y:.78}),lt(new wn(.95,1.4,7),V3,{y:2.35,ry:.4}),lt(new wn(.97,.26,7),Ui,{y:1.75,ry:.4}),lt(new wn(.62,1.1,7),C0,{y:3.1}),lt(new wn(.3,.5,7),Ui,{y:3.5})]);ti.fir=On([lt(new Se(.14,.2,1.2,5),co,{y:.6}),lt(new gn(1.05,0),2382917,{y:1.7,sy:1.25}),lt(new gn(.75,0),3108434,{y:2.75,sy:1.2,ry:.6}),lt(new gn(.55,0),Ui,{y:3.25,sy:.6}),lt(new gn(.7,0),Ui,{y:2.2,sy:.35,sx:1.2,sz:1.2})]);ti.rock=On([lt(new no(.85,0),G3,{y:.32,sx:1.25,sy:.7,sz:1,ry:.5}),lt(new no(.62,0),Ui,{y:.62,sx:1.15,sy:.35,sz:.9,ry:.9}),lt(new no(.45,0),6976130,{x:.8,y:.15,sy:.6,rz:.3})]);ti.log=On([lt(new Se(.36,.36,5,8),co,{y:.36,rz:Math.PI/2}),lt(new Se(.3,.3,.04,8),13146722,{x:2.51,y:.36,rz:Math.PI/2}),lt(new Se(.3,.3,.04,8),13146722,{x:-2.51,y:.36,rz:Math.PI/2}),lt(new rn(4.6,.12,.42),Ui,{y:.72}),lt(new rn(.1,.5,.1),co,{x:1.2,y:.85,rz:.4})]);ti.snowman=On([lt(new gn(.72,1),Ui,{y:.62}),lt(new gn(.52,1),Ui,{y:1.55}),lt(new gn(.38,1),Ui,{y:2.25}),lt(new Se(.42,.42,.12,10),13777723,{y:1.93}),lt(new rn(.16,.5,.06),13777723,{x:.2,y:1.7,z:.42,rz:.2}),lt(new wn(.07,.4,6),16747039,{y:2.25,z:.5,rx:Math.PI/2}),lt(new rn(.07,.07,.04),1118481,{x:-.13,y:2.36,z:.34}),lt(new rn(.07,.07,.04),1118481,{x:.13,y:2.36,z:.34}),lt(new rn(.06,.06,.04),1118481,{y:1.65,z:.5}),lt(new rn(.06,.06,.04),1118481,{y:1.45,z:.52}),lt(new Se(.3,.3,.06,10),1776418,{y:2.56}),lt(new Se(.21,.23,.38,10),1776418,{y:2.78}),lt(new Se(.22,.22,.07,10),13777723,{y:2.64}),lt(new Se(.03,.02,.9,4),co,{x:.75,y:1.7,rz:-1}),lt(new Se(.03,.02,.9,4),co,{x:-.75,y:1.7,rz:1})]);var Te={L:5,W:4.2,H:1.15};{let n=new ga([new et(0,0),new et(Te.L,0),new et(Te.L,Te.H)]),t=new fl(n,{depth:Te.W,bevelEnabled:!1});t.rotateY(Math.PI/2),t.translate(-Te.W/2,0,Te.L/2);let e=Math.atan2(Te.H,Te.L),i=s=>lt(new rn(.3,.03,Math.hypot(Te.L,Te.H)),16738859,{x:s,y:Te.H/2+.02,rx:e});ti.ramp=On([lt(t,12575743),i(-Te.W/2+.25),i(Te.W/2-.25),i(0)])}function P0(n,t){let e=i=>[lt(new Se(.06,.06,2.2,6),16777215,{x:i,y:1.1}),lt(new rn(.9,.62,.04),t,{x:i+Math.sign(-i)*.45,y:1.85}),lt(new rn(.9,.1,.045),16777215,{x:i+Math.sign(-i)*.45,y:1.85})];return On([...e(-n),...e(n)])}var L0=On([lt(new Se(.5,.5,.12,20),16763176,{rx:Math.PI/2}),lt(new so(.5,.06,6,20),15771648),lt(new Se(.22,.22,.14,5),16773288,{rx:Math.PI/2})]),D0=new mi({vertexColors:!0,emissive:6963712,flatShading:!0});function U0(n){let t=new $e,e=document.createElement("canvas");e.width=512,e.height=64;let i=e.getContext("2d");for(let d=0;d<32;d++)for(let u=0;u<4;u++)i.fillStyle=(d+u)%2?"#111":"#fff",i.fillRect(d*16,u*16,16,16);i.fillStyle="rgba(255,106,43,0.95)",i.fillRect(176,6,160,52),i.fillStyle="#fff",i.font="900 40px system-ui, sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillText("META",256,34);let s=new Is(e);s.colorSpace=Ye;let r=new ee(new rn(n,1.4,.15),[0,0,0,0,1,1].map(d=>d?new mn({map:s}):new mi({color:16738859})));r.position.y=5.2;let o=new mi({color:16738859});for(let d of[-1,1]){let u=new ee(new Se(.25,.3,6,10),o);u.position.set(d*n/2,3,0),t.add(u)}let a=document.createElement("canvas");a.width=256,a.height=16;let c=a.getContext("2d");for(let d=0;d<32;d++)for(let u=0;u<2;u++)c.fillStyle=(d+u)%2?"#111":"#fff",c.fillRect(d*8,u*8,8,8);let h=new Is(a);h.colorSpace=Ye;let l=new ee(new Cs(n,1.2),new mn({map:h,polygonOffset:!0,polygonOffsetFactor:-2}));return l.rotation.x=-Math.PI/2,l.position.y=.02,t.add(r,l),t}ti.pole=On([lt(new Se(.07,.07,1.4,5),16738859,{y:.7}),lt(new Se(.075,.075,.25,5),2236962,{y:1.2})]);var _i={magnet:{name:"Im\xE1n",color:"#ff4d5e",time:10},rocket:{name:"Cohete",color:"#ff8a1f",time:6},shield:{name:"Escudo",color:"#3aa0ff",time:20},x2:{name:"Puntos \xD72",color:"#ffc928",time:15},jump:{name:"Supersalto",color:"#4cdc6a",time:12}};function N0(n,t=128){let e=document.createElement("canvas");e.width=e.height=t;let i=e.getContext("2d"),s=t/128;i.scale(s,s),i.lineCap="round",i.lineJoin="round";let r=_i[n].color;if(i.fillStyle="#ffffff",i.beginPath(),i.arc(64,64,58,0,Math.PI*2),i.fill(),i.lineWidth=7,i.strokeStyle=r,i.stroke(),n==="magnet")i.lineWidth=22,i.strokeStyle=r,i.beginPath(),i.arc(64,60,24,Math.PI,0,!0),i.stroke(),i.beginPath(),i.moveTo(40,60),i.lineTo(40,40),i.moveTo(88,60),i.lineTo(88,40),i.stroke(),i.strokeStyle="#9aa6b6",i.lineCap="butt",i.beginPath(),i.moveTo(40,42),i.lineTo(40,28),i.moveTo(88,42),i.lineTo(88,28),i.stroke();else if(n==="rocket")i.save(),i.translate(64,64),i.rotate(-Math.PI/4),i.fillStyle="#ffcf3a",i.beginPath(),i.moveTo(-10,30),i.lineTo(0,52),i.lineTo(10,30),i.fill(),i.fillStyle=r,i.beginPath(),i.moveTo(0,-44),i.quadraticCurveTo(20,-20,14,30),i.lineTo(-14,30),i.quadraticCurveTo(-20,-20,0,-44),i.fill(),i.fillStyle="#d23b3b",i.beginPath(),i.moveTo(-14,10),i.lineTo(-28,34),i.lineTo(-14,30),i.fill(),i.beginPath(),i.moveTo(14,10),i.lineTo(28,34),i.lineTo(14,30),i.fill(),i.fillStyle="#bfe8ff",i.beginPath(),i.arc(0,-10,8,0,Math.PI*2),i.fill(),i.restore();else if(n==="shield")i.fillStyle=r,i.beginPath(),i.moveTo(64,22),i.lineTo(98,34),i.quadraticCurveTo(98,80,64,104),i.quadraticCurveTo(30,80,30,34),i.closePath(),i.fill(),i.fillStyle="#ffffff",i.beginPath(),i.moveTo(64,36),i.lineTo(86,44),i.quadraticCurveTo(86,76,64,92),i.closePath(),i.fill();else if(n==="x2")i.fillStyle="#c98a00",i.font="900 58px system-ui, sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillText("\xD72",64,68);else if(n==="jump"){i.strokeStyle=r,i.lineWidth=12;for(let o=0;o<3;o++){let a=86-o*22;i.beginPath(),i.moveTo(40,a),i.lineTo(64,a-18),i.lineTo(88,a),i.stroke()}}return e}var W3={};function Zd(n){return W3[n]||=N0(n,64).toDataURL()}var X3=new gn(.85,2),q3=new so(.95,.05,6,32);function F0(n){let t=new $e,e=new Bt(_i[n].color),i=new ee(X3,new mn({color:e,transparent:!0,opacity:.28,depthWrite:!1,blending:Yr})),s=new ee(q3,new mn({color:e})),r=new Is(N0(n));r.colorSpace=Ye;let o=new ol(new ua({map:r,depthWrite:!1}));return o.scale.setScalar(1.2),t.add(i,s,o),t.userData={ring:s,bubble:i},t}function O0(){let n=new $e,t=new gn(1.2,1),e=new ee(t,new mn({color:3116287,transparent:!0,opacity:.12,depthWrite:!1})),i=new ee(t,new mn({color:3842303,wireframe:!0,transparent:!0,opacity:.75}));return n.add(e,i),n.position.y=1,n.material=i.material,n}var I0=[{jacket:1618854,jacket2:952960,pants:1911642,helmet:16765471,ski:14826042,scarf:16738859,pack:16738859,visor:16742938},{jacket:9063935,jacket2:6959830,pants:2763317,helmet:16734885,ski:2864895,scarf:5037162,pack:2864895,visor:3855359}];function B0(n=0){let t=I0[n]||I0[0],e=new va({vertexColors:!0,roughness:.62,metalness:.04,flatShading:!0}),i=new va({color:t.visor,metalness:.9,roughness:.15}),s=(R,O=0,F=0,H=0)=>{let Y=new ee(On(R),e);return Y.position.set(O,F,H),Y.castShadow=!0,Y},r=(R,O,F)=>new rn(R,O,F),o=1382431,a=16777215,c=15843482,h=new $e,l=new $e;h.add(l);let d=new $e;for(let R of[-1,1])d.add(s([lt(r(.13,.04,1.75),t.ski),lt(r(.13,.04,.3),t.ski,{rx:.5,y:.06,z:-.98}),lt(r(.15,.06,.34),o,{y:.04,z:.02}),lt(r(.135,.045,.5),a,{y:.002,z:.55})],R*.17,.03,-.05));h.add(d);let u=[],f=.46;for(let R of[-1,1]){let O=s([lt(r(.19,.24,.32),o,{z:.01}),lt(r(.2,.05,.34),t.ski,{y:.1,z:.01}),lt(new Di(.085,f-.1,3,8),t.pants,{y:f/2})],R*.17,.12,0),F=s([lt(new Di(.1,f-.1,3,8),t.pants,{y:f/2})],0,f,0);O.add(F),l.add(O),u.push({ankle:O,knee:F})}let m=s([lt(new Di(.17,.12,3,10),t.pants,{rz:Math.PI/2,y:.02})]);l.add(m);let _=s([lt(new Di(.21,.3,4,12),t.jacket,{sx:1.1,sz:.78,y:.3}),lt(r(.045,.42,.04),t.jacket2,{y:.3,z:-.17}),lt(new Se(.235,.235,.07,12),a,{sx:1.05,sz:.8,y:.4}),lt(r(.34,.38,.16),t.pack,{y:.32,z:.2}),lt(r(.3,.1,.05),t.jacket2,{y:.42,z:.29})]);m.add(_);let g=s([lt(new Se(.13,.15,.1,10),t.scarf),lt(new gn(.15,2),c,{y:.15}),lt(new io(.18,14,8,0,Math.PI*2,0,Math.PI/1.85),t.helmet,{y:.17,z:.01}),lt(r(.05,.03,.3),a,{y:.35,z:.02}),lt(new so(.17,.02,4,16,Math.PI),o,{y:.16})],0,.6,0);_.add(g);let p=new ee(new Di(.05,.16,3,8).rotateZ(Math.PI/2),i);p.position.set(0,.17,-.15),g.add(p);let M=s([lt(r(.1,.03,.22),t.scarf,{z:.11})],.06,0,.13);g.add(M);let b=s([lt(r(.09,.03,.2),t.scarf,{z:.1})],0,0,.22);M.add(b);let y=[];for(let R of[-1,1]){let O=s([lt(new Di(.075,.2,3,8),t.jacket,{y:-.16})],R*.29,.5,0);_.add(O);let F=s([lt(new Di(.068,.18,3,8),t.jacket,{y:-.13}),lt(r(.075,.04,.08),a,{y:-.24}),lt(new gn(.07,1),2239034,{y:-.32})],0,-.33,0);O.add(F);let H=s([lt(new Se(.016,.016,1.2,5),13160664,{y:-.55}),lt(new Se(.07,.07,.015,10),o,{y:-1.05})],0,-.32,0);H.rotation.x=-.85,F.add(H),y.push({sh:O,el:F,s:R})}let L=new ee(new ul(.75,16),new mn({color:5601194,transparent:!0,opacity:.25,depthWrite:!1}));L.rotation.x=-Math.PI/2,L.scale.set(.8,1.6,1);let T=new $e,C=new ee(new wn(.13,.7,8),new mn({color:16756784,transparent:!0,opacity:.9,blending:Yr,depthWrite:!1}));C.rotation.x=Math.PI/2,C.position.z=.35;let I=new ee(new wn(.07,.45,8),new mn({color:16777215,transparent:!0,opacity:.9,blending:Yr,depthWrite:!1}));I.rotation.x=Math.PI/2,I.position.z=.25,T.add(C,I),T.position.set(0,.32,.32),T.visible=!1,_.add(T);let E=0;function v({steer:R=0,tuck:O=0,air:F=0,speed:H=0,rocket:Y=!1,dt:V=.016}){E+=V;let Q=.32+O*.75+F*.25,G=Math.sin(E*9)*.015*(1-F);for(let{ankle:pt,knee:Vt}of u)pt.rotation.x=-Q,Vt.rotation.x=2*Q;m.position.set(0,.12+2*f*Math.cos(Q)+G,0);let at=.25+O*.75+(Y?.3:0);m.rotation.x=-at,g.rotation.x=at*.75;for(let{sh:pt,el:Vt,s:Qt}of y)pt.rotation.x=.35+O*.45+Math.sin(E*3+Qt)*.04*(1-O)-F*.3,pt.rotation.z=Qt*(.3-O*.12)+Qt*.6*F,Vt.rotation.x=.5+O*.3;d.children[0].position.x=-.17-Math.abs(R)*.05,d.children[1].position.x=.17+Math.abs(R)*.05,d.rotation.x=F*-.15;let ut=Math.min(1,H/30);if(M.rotation.x=-.25-ut*.9+Math.sin(E*14)*.15*ut,M.rotation.y=Math.sin(E*9)*.25*ut,b.rotation.x=Math.sin(E*16+1)*.4*ut,T.visible=Y,Y){let pt=.8+Math.random()*.5;T.scale.set(pt,pt,.8+Math.random()*.8)}}return v({}),{root:h,body:l,shadow:L,pose:v}}var yi=(n,t,e)=>n<t?t:n>e?e:n,xi=(n,t,e)=>n+(t-n)*e,Kt=(n,t)=>n+Math.random()*(t-n);var Y3=190,$3=18,Ea=12.5,Z3=-.14,lo=[-10.5,-7,-3.5,0,3.5,7,10.5],jd=22,j3=7.8,k0=5.5,nr=100,Kd=3,ho=[{id:"verde",name:"Verde",color:"#2fbf71",len:800,seed:1101,diff:.15},{id:"azul",name:"Azul",color:"#2b6ef2",len:1500,seed:2202,diff:.4},{id:"roja",name:"Roja",color:"#e23a3a",len:2500,seed:3303,diff:.65},{id:"negra",name:"Negra",color:"#1b1b22",len:4e3,seed:4404,diff:.95}];function J3(n){return()=>{n|=0,n=n+1831565813|0;let t=Math.imul(n^n>>>15,1|n);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var K3=new P(0,1,0),Q3=new P(1,1,1),wa={tree:{r:.95,low:!1},snowman:{r:.8,low:!1},rock:{r:1.05,low:!0,h:.85},log:{hw:2.5,hd:.38,low:!0,h:.75}},tS=[["magnet",.25],["shield",.22],["x2",.2],["jump",.2],["rocket",.13]],z0=n=>{let t=Math.abs(n);if(t<13.6)return 0;let e=Math.min(1,(t-13.6)/10);return e*e*(3-2*e)*3.4},Ml=class{constructor(t,{quality:e="high"}={}){this.canvas=t,this.quality=e;let i=matchMedia("(pointer: coarse)").matches;this.renderer=new nl({canvas:t,antialias:!i,powerPreference:"high-performance"}),this.maxRatio=Math.min(devicePixelRatio||1,i?1.25:1.5),this.ratio=this.maxRatio,this.renderer.setPixelRatio(this.ratio),this.renderer.outputColorSpace=Ye,this.renderer.toneMapping=Fd,this.renderer.toneMappingExposure=1.08,this.renderer.shadowMap.enabled=!1,this.renderer.shadowMap.type=Ud,this.scene=new sl,this.scene.fog=new il(14543351,65,225),this.scene.background=new Bt(14543351),this.addLights(),this.addSky(),this.addMountains(),this.world=new $e,this.world.rotation.x=Z3,this.scene.add(this.world),this.track=new $e,this.forest=new $e,this.world.add(this.track,this.forest),this.addGround(),this.addBorders(),this.addParticles(),this.coinInst=new to(L0,D0,400),this.coinInst.count=0,this.coinInst.frustumCulled=!1,this.track.add(this.coinInst),this.finish=U0(Ea*2+2.6),this.finish.visible=!1,this.track.add(this.finish),this.world.updateMatrixWorld(!0),this.rng=Math.random,this.mode="survival",this.trackDef=null,this.pools={},this.entities=[],this.listeners={},this.players=[],this.views=[],this.time=0,this.state="idle",this.setupPlayers(1),this.resetRun(),this.prefill()}on(t,e){(this.listeners[t]||=[]).push(e)}emit(t,e){for(let i of this.listeners[t]||[])i(e)}setQuality(t){this.quality=t,this.applyShadows()}applyShadows(){let t=this.quality==="high"&&this.players.length===1;this.renderer.shadowMap.enabled!==t&&(this.renderer.shadowMap.enabled=t,this.scene.traverse(e=>{e.material&&[].concat(e.material).forEach(i=>i.needsUpdate=!0)}));for(let e of this.players)e.skier.shadow.visible=!t}adapt(t){if(this.ft=this.ft?this.ft*.93+t*1e3*.07:16,this.adaptT=(this.adaptT||0)+t,this.adaptT<1.2)return;this.adaptT=0;let e=this.ratio;this.ft>22&&e>.6?e=Math.max(.6,e-.15):this.ft<14.5&&e<this.maxRatio&&(e=Math.min(this.maxRatio,e+.1)),e!==this.ratio&&(this.ratio=e,this.renderer.setPixelRatio(e),this.renderer.setSize(this.w,this.h,!1))}resize(t,e){this.w=t,this.h=e,this.renderer.setSize(t,e,!1),this.layout()}layout(){let t=this.w||1,e=this.h||1;return this.players.length===1?this.views=[{x:0,y:0,w:t,h:e}]:t>=e?this.views=[{x:0,y:0,w:t/2,h:e},{x:t/2,y:0,w:t/2,h:e}]:this.views=[{x:0,y:0,w:t,h:e/2},{x:0,y:e/2,w:t,h:e/2}],this.players.forEach((s,r)=>{let o=this.views[r],a=o.w/o.h;s.camera.aspect=a,s.baseFov=a<.8?80:a<1.2?70:60,s.camera.updateProjectionMatrix()}),this.views}addLights(){this.scene.add(new gl(15135231,9348808,1.25));let t=this.sun=new Ma(16773596,2.1);t.position.set(22,55,-30),t.target.position.set(0,0,-6),t.castShadow=!0,t.shadow.mapSize.set(1024,1024),Object.assign(t.shadow.camera,{left:-24,right:24,top:24,bottom:-24,near:1,far:140}),t.shadow.bias=-8e-4,t.shadow.normalBias=.02,this.scene.add(t,t.target);let e=new Ma(13623551,.55);e.position.set(-10,20,30),this.scene.add(e),this.sunDir=t.position.clone().sub(t.target.position).normalize()}addSky(){let t=new Kn({uniforms:{top:{value:new Bt(4161494)},horizon:{value:new Bt(14281211)},bottom:{value:new Bt(15660543)},sunDir:{value:new P}},vertexShader:"varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform vec3 top; uniform vec3 horizon; uniform vec3 bottom; uniform vec3 sunDir; varying vec3 vDir;
        void main(){
          vec3 d = normalize(vDir); float h = d.y;
          vec3 col = mix(horizon, top, smoothstep(0.0, 0.55, h));
          col = mix(col, bottom, smoothstep(0.0, -0.25, h));
          float s = max(dot(d, sunDir), 0.0);
          col += vec3(1.0, 0.86, 0.6) * (pow(s, 900.0) * 3.0 + pow(s, 40.0) * 0.35 + pow(s, 6.0) * 0.12);
          gl_FragColor = vec4(col, 1.0);
          #include <colorspace_fragment>
        }`,side:pn,depthWrite:!1,fog:!1});t.uniforms.sunDir.value.copy(this.sunDir);let e=new ee(new io(450,24,12),t);e.renderOrder=-1,this.scene.add(e),this.clouds=new $e;let i=new mi({vertexColors:!0,flatShading:!0,fog:!1,transparent:!0,opacity:.92});for(let s=0;s<9;s++){let r=[];for(let a=0;a<5;a++)r.push(lt(new gn(Kt(7,13),0),16777215,{x:a*9-18+Kt(-3,3),y:Kt(-2,3),z:Kt(-4,4),sy:.55}));let o=new ee(On(r),i);o.position.set(Kt(-320,320),Kt(70,120),Kt(-420,-300)),this.clouds.add(o)}this.scene.add(this.clouds)}addMountains(){let t=[],e=(i,s,r,o,a)=>{for(let c=0;c<i;c++){let h=Kt(o,a),l=Kt(55,105),d=Kt(0,3),u=(c-i/2)*(900/i)+Kt(-25,25),f=s-Kt(0,60),m=h/2-75;t.push(lt(new wn(l,h,7),r,{x:u,y:m,z:f,ry:d})),t.push(lt(new wn(l*.38,h*.38,7),16777215,{x:u,y:m+h*.31,z:f,ry:d+.2}))}};e(12,-520,12833770,120,200),e(15,-440,10466772,80,150),this.scene.add(new ee(On(t),new mi({vertexColors:!0,flatShading:!0,fog:!1})))}addGround(){let t=document.createElement("canvas");t.width=t.height=512;let e=t.getContext("2d"),i=e.createLinearGradient(0,0,512,0);i.addColorStop(0,"#eef4fc"),i.addColorStop(.5,"#f7faff"),i.addColorStop(1,"#eef4fc"),e.fillStyle=i,e.fillRect(0,0,512,512);for(let c=0;c<5e3;c++){let h=Math.random();e.fillStyle=h<.45?"rgba(170,195,230,0.22)":h<.9?"rgba(255,255,255,0.9)":"rgba(200,225,255,0.9)";let l=h>.97?3:2;e.fillRect(Math.random()*512,Math.random()*512,l,l)}e.strokeStyle="rgba(150,180,220,0.28)",e.lineWidth=3;for(let c=0;c<7;c++){let h=Kt(20,492);e.beginPath(),e.moveTo(h,0),e.bezierCurveTo(h+Kt(-12,12),170,h+Kt(-12,12),340,h,512),e.stroke()}let s=new Is(t);s.wrapS=s.wrapT=aa,s.repeat.set(9,44),s.colorSpace=Ye,s.anisotropy=Math.min(8,this.renderer.capabilities.getMaxAnisotropy()),this.groundTex=s;let r=new Cs(90,440,90,1),o=r.attributes.position;for(let c=0;c<o.count;c++)o.setZ(c,z0(o.getX(c)));r.computeVertexNormals();let a=new ee(r,new mi({map:s}));a.rotation.x=-Math.PI/2,a.position.z=-180,a.receiveShadow=!0,this.world.add(a)}addBorders(){let t=new ue,e=new fi,i=new P,s=new P,r=new P(0,1,0),o=new Bt,a=[-1,0,1,2,3],c=(u,f)=>{let m=[];for(let p=0;p<f;p++){let b=(p%2?1:-1)*(Ea+3+Math.pow(Math.random(),1.5)*30);m.push({x:b,z:-Math.random()*nr,s:Kt(.8,1.8),r:Kt(0,6),t:Kt(.85,1.1)})}let _=new to(u,Sa,m.length*a.length),g=0;for(let p of a)for(let M of m)e.setFromAxisAngle(r,M.r),i.setScalar(M.s),s.set(M.x,z0(M.x)-.1,M.z-p*nr),_.setMatrixAt(g,t.compose(s,e,i)),_.setColorAt(g,o.setRGB(M.t,M.t*Kt(.97,1.03),M.t)),g++;return _.frustumCulled=!1,_};this.forest.add(c(ti.tree,34),c(ti.fir,26));let h=16,l=new to(ti.pole,Sa,h*2*a.length),d=0;e.identity(),i.setScalar(1);for(let u of a)for(let f=0;f<h;f++)for(let m of[-1,1])s.set(m*(Ea+1.2),0,-f*(nr/h)-u*nr),l.setMatrixAt(d++,t.compose(s,e,i));l.frustumCulled=!1,this.forest.add(l)}addParticles(){this.spray={n:500,i:0,p:new Float32Array(500*3),v:new Float32Array(500*3),c:new Float32Array(500*3),life:new Float32Array(500)};let e=new Be;e.setAttribute("position",new Pe(this.spray.p,3)),e.setAttribute("color",new Pe(this.spray.c,3)),this.sprayPts=new fa(e,new eo({size:.24,vertexColors:!0,transparent:!0,opacity:.95,depthWrite:!1})),this.sprayPts.frustumCulled=!1,this.track.add(this.sprayPts);for(let r=0;r<500;r++)this.spray.p[r*3+1]=-99;let i=500;this.flakes=new Float32Array(i*3);for(let r=0;r<i;r++)this.flakes[r*3]=Kt(-40,40),this.flakes[r*3+1]=Kt(0,22),this.flakes[r*3+2]=Kt(-90,15);let s=new Be;s.setAttribute("position",new Pe(this.flakes,3)),this.flakePts=new fa(s,new eo({color:16777215,size:.12,transparent:!0,opacity:.85,depthWrite:!1})),this.flakePts.frustumCulled=!1,this.world.add(this.flakePts)}emitSpray(t,e,i,s,{spread:r=1,up:o=3,vs:a=0,color:c=16777215}={}){let h=this.spray,l=new Bt(c);for(let d=0;d<s;d++){let u=h.i;h.i=(h.i+1)%h.n,h.p[u*3]=t+Kt(-.3,.3),h.p[u*3+1]=e+Kt(0,.2),h.p[u*3+2]=-i+Kt(-.4,.4),h.v[u*3]=Kt(-r,r)*3,h.v[u*3+1]=Kt(o*.4,o),h.v[u*3+2]=-a+Kt(1,5),h.c[u*3]=l.r,h.c[u*3+1]=l.g,h.c[u*3+2]=l.b,h.life[u]=Kt(.4,.9)}this.sprayPts.geometry.attributes.color.needsUpdate=!0}updateParticles(t,e){let i=this.spray;for(let r=0;r<i.n;r++)i.life[r]<=0||(i.life[r]-=t,i.v[r*3+1]-=9*t,i.p[r*3]+=i.v[r*3]*t,i.p[r*3+1]+=i.v[r*3+1]*t,i.p[r*3+2]+=i.v[r*3+2]*t,(i.life[r]<=0||i.p[r*3+1]<-1)&&(i.life[r]=0,i.p[r*3+1]=-99));this.sprayPts.geometry.attributes.position.needsUpdate=!0;let s=this.flakes;for(let r=0;r<s.length;r+=3)s[r+1]-=1.6*t,s[r]+=Math.sin(this.time+r)*.3*t,s[r+2]+=e*.9,(s[r+1]<0||s[r+2]>15)&&(s[r]=Kt(-40,40),s[r+1]=Kt(8,22),s[r+2]=Kt(-90,-10));this.flakePts.geometry.attributes.position.needsUpdate=!0;for(let r of this.clouds.children)r.position.x+=t*1.5,r.position.x>360&&(r.position.x=-360)}setupPlayers(t){for(let e of this.players)this.track.remove(e.skier.root,e.skier.shadow,e.trail.mesh,e.shieldMesh),this.world.remove(e.camera);this.players=[];for(let e=0;e<t;e++){let i=B0(e),s=new En(62,1,.1,900),r=new Jd,o=O0();o.visible=!1,i.root.add(o),i.shadow.visible=this.quality!=="high",this.track.add(i.root,i.shadow,r.mesh),this.world.add(s),this.players.push({id:e,skier:i,camera:s,trail:r,shieldMesh:o})}this.applyShadows(),this.layout()}resetRun(){let t=this.players.length;this.players.forEach((e,i)=>Object.assign(e,{x:t===1?0:i===0?-3.5:3.5,vx:0,y:0,vy:0,grounded:!0,speed:0,dist:0,prevDist:0,crashT:0,invuln:0,jumpBuf:0,air:0,tumble:0,lives:Kd,alive:!0,coins:0,points:0,combo:1,gates:0,maxSpeed:0,camX:0,steerVis:0,tuckVis:0,shake:0,power:{magnet:0,rocket:0,shield:0,x2:0,jump:0},finished:!1,finishTime:null,place:0})),this.raceTime=0,this.finishedCount=0,this.firstFinishT=null,this.gateFlip=!1,this.finish.visible=!1,this.players.forEach(e=>e.trail.reset()),this.overT=0,this.overSent=!1,this.nextPowerAt=170}get lead(){let t=0;for(let e of this.players)t=Math.max(t,e.dist);return t}get tail(){let t=1/0;for(let e of this.players)e.alive&&(t=Math.min(t,e.dist));return t===1/0?this.lead:t}score(t){return Math.floor(t.points)}startRun(t=this.players.length,e={}){this.mode=e.mode||"survival",this.trackDef=this.mode==="race"?e.track||ho[0]:null,this.rng=this.trackDef?J3(this.trackDef.seed):Math.random,t!==this.players.length&&this.setupPlayers(t),this.state="countdown",this.resetRun(),this.prefill()}idle(){this.mode="survival",this.trackDef=null,this.rng=Math.random,this.setupPlayers(1),this.resetRun(),this.prefill(),this.state="idle"}go(){this.state="play";for(let t of this.players)t.speed=10}obtain(t){let i=(this.pools[t]||=[]).pop();return i||(t==="gateR"||t==="gateB"?i=new ee(P0(3.2,t==="gateR"?14826042:2846450),Sa):t.startsWith("pw_")?i=F0(t.slice(3)):i=new ee(ti[t],Sa),i.traverse(s=>{s.isMesh&&!t.startsWith("pw_")&&(s.castShadow=wa[t]!==void 0||t==="ramp"||t.startsWith("gate"))}),this.track.add(i)),i.visible=!0,i.rotation.set(0,0,0),i.scale.setScalar(1),i}spawn(t,e,i,s={}){if(t==="coin"){let a={type:t,x:e,s:i,y:s.y??1,mesh:null};return this.entities.push(a),a}let r=this.obtain(t),o={type:t,x:e,s:i,y:0,mesh:r,passed:[!1,!1],onRamp:[!1,!1],...s};return t==="coin"&&(o.y=s.y??1),t.startsWith("pw_")&&(o.y=1.3),t==="tree"&&(r.rotation.y=this.rr(0,6)),(t==="tree"||t==="snowman")&&r.scale.setScalar(this.rr(.95,1.15)),t==="rock"&&(r.rotation.y=this.rr(-.4,.4)),r.position.set(e,o.y,-i),this.entities.push(o),o}rr(t,e){return t+this.rng()*(e-t)}pk(t){return t[Math.floor(this.rng()*t.length)]}shuffle(t){for(let e=t.length-1;e>0;e--){let i=Math.floor(this.rng()*(e+1));[t[e],t[i]]=[t[i],t[e]]}return t}despawn(t){t.mesh&&(t.mesh.visible=!1,this.pools[t.type].push(t.mesh))}clearEntities(){for(let t of this.entities)this.despawn(t);this.entities=[]}spawnRow(t){let e=this.trackDef,i=yi(e?e.diff*(.55+.45*t/e.len):t/2600,0,1),s=t<140&&this.state!=="idle";if(t>=this.nextPowerAt&&this.state!=="idle"){this.nextPowerAt=t+this.rr(260,420);let u=this.rng(),f="magnet";for(let[_,g]of tS)if(u-=g,u<=0){f=_;break}let m=this.pk(lo.slice(1,-1));for(let _=1;_<=3;_++)this.spawn("coin",m,t-_*3);return this.spawn("pw_"+f,m,t),24}let r=this.rng(),o=[["trees",.3],["rocks",.15],["log",t>150?.1:.02],["coins",.2],["gate",.12],["ramp",t>250?.07:0],["mix",.06+i*.12]],a=o.reduce((u,f)=>u+f[1],0),c=0,h="coins";for(let[u,f]of o)if(c+=f/a,r<=c){h=u;break}s&&(h==="mix"||h==="log")&&(h="trees");let l=()=>{let u=Math.floor(this.rr(0,lo.length-1));return[u,u+1]},d=(u,f)=>{let m=l(),_=this.shuffle(lo.map((g,p)=>p).filter(g=>!m.includes(g))).slice(0,u);for(let g of _)this.spawn(this.pk(f),lo[g]+this.rr(-.8,.8),t+this.rr(-3,3));return m};switch(h){case"trees":{let u=s?1:1+Math.floor(this.rng()*(1.6+i*2.6)),f=d(Math.min(u,4),["tree","tree","snowman"]);if(this.rng()<.5)for(let m=0;m<3;m++)this.spawn("coin",lo[f[0]]+1.75,t+m*3);return xi(30,17,i)+this.rr(0,8)}case"rocks":return d(1+Math.floor(this.rng()*(1+i*2)),["rock"]),xi(26,15,i)+this.rr(0,6);case"log":{let u=this.pk([-7,-3.5,0,3.5,7]);return this.spawn("log",u,t),this.spawn("coin",u,t+.5,{y:2.2}),i>.3&&this.rng()<.6&&this.spawn("tree",u+(u>0?-6:6),t+this.rr(-2,2)),xi(28,17,i)+this.rr(0,6)}case"coins":{let u=6+Math.floor(this.rng()*4),f=this.rr(-8,8),m=this.rr(0,4),_=this.rr(0,6);for(let g=0;g<u;g++)this.spawn("coin",yi(f+Math.sin(_+g*.55)*m,-11,11),t+g*3.2);return i>.2&&this.rng()<.5&&this.spawn("rock",yi(f+this.rr(5,8)*(f>0?-1:1),-11,11),t+u*1.6),u*3.2+xi(20,12,i)}case"gate":{let u=this.rr(-7.5,7.5);return this.gateFlip=!this.gateFlip,this.spawn(this.gateFlip?"gateR":"gateB",u,t,{hw:3.2}),this.spawn("coin",u,t-2.5),i>.15&&this.spawn(this.pk(["tree","rock"]),yi(u+(u>0?-1:1)*this.rr(6.5,9),-11.5,11.5),t+this.rr(-2,2)),xi(30,20,i)+this.rr(0,6)}case"ramp":{let u=this.rr(-6,6);this.spawn("ramp",u,t);for(let f=0;f<7;f++){let m=Te.L/2+3+f*3.3,_=m/22;this.spawn("coin",u,t+m,{y:1.2+Te.H+12*_-.5*jd*_*_+1})}return 44+xi(14,6,i)}default:{let u=d(2+Math.floor(i*2),["tree","rock","snowman","rock"]);return this.spawn("coin",lo[u[1]],t+1,{y:1}),xi(30,18,i)+this.rr(0,6)}}}prefill(){this.clearEntities(),this.spawnCursor=this.lead+45,this.fillAhead()}fillAhead(){for(;this.spawnCursor<this.lead+Y3;){if(this.trackDef&&this.spawnCursor>=this.trackDef.len-30){this.finish.position.set(0,0,-this.trackDef.len),this.finish.visible=!0,this.spawnCursor=1/0;break}this.spawnCursor+=this.spawnRow(this.spawnCursor)}}crash(t,e){if(t.power.shield>0){t.power.shield=0,t.invuln=1.2,this.emitSpray(t.x,1,t.dist,30,{spread:1.5,up:4,vs:t.speed*.5,color:8176895}),this.emit("shieldBreak",{pid:t.id});return}this.mode!=="race"&&t.lives--,t.crashT=1.3,t.tumble=0,t.combo=1,t.shake=.5;for(let i in t.power)t.power[i]=0;this.emitSpray(t.x,.3,t.dist,40,{spread:1.6,up:5,vs:t.speed*.4}),this.emit("crash",{pid:t.id,lives:t.lives}),this.mode!=="race"&&t.lives<=0&&(t.alive=!1,this.emit("out",{pid:t.id}))}gain(t,e){t.points+=e*(t.power.x2>0?2:1)}givePower(t,e){if(t.power[e]=_i[e].time,this.emit("power",{pid:t.id,type:e}),e==="rocket"){t.grounded=!1,t.vy=0,t.jumpBuf=0;let i=(t.speed*1.5+8)*_i.rocket.time,s=t.x;for(let r=25;r<i;r+=4.5)s=yi(s+Kt(-1.2,1.2),-10,10),this.spawn("coin",s,t.dist+r,{y:k0+1})}}update(t,e=[]){this.time+=t;let i=this.state,s=i==="play"||i==="idle"||i==="over",r=this.players.length,o=this.lead,a=this.mode==="race";i==="play"&&a&&(this.raceTime+=t);for(let l of this.players){let d=i==="idle"?this.autopilot(l):e[l.id]||{},u=yi(d.steer||0,-1,1),f=yi(d.tuck||0,0,1);d.jump&&(l.jumpBuf=.22),l.jumpBuf=Math.max(0,l.jumpBuf-t),(i!=="play"&&i!=="idle"||!l.alive)&&(u=0,f=0,l.jumpBuf=0);let m=l.power.rocket>0;if(l.crashT>0&&(l.crashT-=t,u=0,f=0,l.speed=Math.max(0,l.speed-28*t),l.tumble+=t*9,l.crashT<=0&&(l.tumble=0,l.alive?(l.speed=Math.max(l.speed,9),l.invuln=2):l.crashT=1e-4)),l.invuln=Math.max(0,l.invuln-t),i==="play")for(let p in l.power)l.power[p]>0&&(l.power[p]=Math.max(0,l.power[p]-t),l.power[p]===0&&(this.emit("powerEnd",{pid:l.id,type:p}),p==="rocket"&&(l.invuln=1.5)));if(s&&l.alive){let p=17+Math.min(18,l.dist/110),M=i==="over"||l.crashT>0?0:p*(1+.45*f)-Math.abs(u)*4;m&&(M=p*1.5+8),r>1&&o-l.dist>25&&!a&&(M*=1.1),l.finished&&(M=Math.min(M,8));let b=M>l.speed?4+f*3+(m?10:0):7;l.speed+=yi(M-l.speed,-b*t,b*t)}else l.alive||(l.speed=Math.max(0,l.speed-20*t));l.maxSpeed=Math.max(l.maxSpeed,l.speed);let _=u*(7+l.speed*.33);if(l.vx+=(_-l.vx)*Math.min(1,t*(l.grounded||m?8:2.5)),l.x+=l.vx*t,Math.abs(l.x)>Ea&&(l.x=Math.sign(l.x)*Ea,l.vx*=-.3,l.speed*=1-t*1.2,Math.random()<.5&&this.emitSpray(l.x,.1,l.dist,2,{vs:l.speed*.5})),r>1){let p=this.players[1-l.id];if(Math.abs(p.dist-l.dist)<1.2&&Math.abs(p.x-l.x)<.8&&Math.abs(p.y-l.y)<1){let M=(.8-Math.abs(p.x-l.x))*Math.sign(l.x-p.x||(l.id?1:-1));l.x+=M*.5,l.vx+=M*4}}l.prevDist=l.dist;let g=s?l.speed*t:0;if(l.dist+=g,i==="play"&&l.alive&&this.gain(l,g),a&&i==="play"&&!l.finished&&l.dist>=this.trackDef.len){let p=(l.dist-this.trackDef.len)/Math.max(1,l.speed);l.finished=!0,l.finishTime=Math.max(0,this.raceTime-p),l.place=++this.finishedCount,this.firstFinishT==null&&(this.firstFinishT=this.raceTime),this.emit("finish",{pid:l.id,time:l.finishTime,place:l.place})}if(l.grounded&&l.jumpBuf>0&&l.crashT<=0&&s&&!m&&(l.vy=j3*(l.power.jump>0?1.45:1),l.grounded=!1,l.jumpBuf=0,this.emit("jump",{pid:l.id})),this.interact(l,t,i),m)l.y+=(k0-l.y)*Math.min(1,t*3),l.vy=0,l.grounded=!1,Math.random()<.6&&this.emitSpray(l.x,l.y+.5,l.dist-.6,1,{spread:.3,up:.5,vs:l.speed*.2,color:16756784});else if(l.grounded)l.y=l.rampH;else{let p=l.power.jump>0?jd*.8:jd;l.vy-=p*t,l.y+=l.vy*t,l.y<=l.rampH&&(l.y=l.rampH,l.vy=0,l.grounded=!0,this.emitSpray(l.x,.1,l.dist,18,{spread:1.2,vs:l.speed*.6}),this.emit("land",{pid:l.id}))}l.air=l.grounded?Math.max(0,l.air-t*5):Math.min(1,l.air+t*4),l.grounded&&l.speed>5&&Math.random()<Math.abs(u)*1.2+f*.3&&this.emitSpray(l.x-Math.sign(u)*.3,.05,l.dist-.6,2,{spread:.6,up:2.5,vs:l.speed*.6}),l.trail.add(l.x,l.dist,l.grounded&&l.y<.05&&l.crashT<=0),l.steerVis=xi(l.steerVis,u,Math.min(1,t*10)),l.tuckVis=xi(l.tuckVis,f,Math.min(1,t*10)),this.updateSkier(l,t),this.updateCamera(l,t)}let c=this.tail;for(let l=this.entities.length-1;l>=0;l--){let d=this.entities[l];if(d.s<c-$3){this.despawn(d),this.entities.splice(l,1);continue}d.type.startsWith("pw_")&&(d.mesh.position.y=d.y+Math.sin(this.time*3+d.s)*.2,d.mesh.userData.ring.rotation.y+=t*2,d.mesh.userData.ring.rotation.x=Math.sin(this.time*2)*.5)}s&&this.fillAhead(),this.updateCoins();let h=0;for(let l of this.players)h=Math.max(h,l.dist-l.prevDist);this.updateParticles(t,h),i==="play"&&(a?this.players.every(d=>d.finished)||this.firstFinishT!=null&&this.raceTime-this.firstFinishT>30:this.players.every(d=>!d.alive))&&(this.state="over",this.overT=0),this.state==="over"&&(this.overT+=t,this.overT>1.4&&!this.overSent&&(this.overSent=!0,this.emit("over",this.players.map(l=>this.stats(l)))))}interact(t,e,i){let s=i==="play"&&t.alive,r=t.power.rocket>0;t.rampH=0;for(let o of this.entities){let a=o.s-t.dist;if(!(a>30||a<-8)){if(o.type==="coin"){if(o.taken)continue;if(t.power.magnet>0&&s&&a<20&&a>-1&&Math.abs(o.x-t.x)<8){let h=Math.min(1,e*7);o.x+=(t.x-o.x)*h,o.y+=(t.y+1-o.y)*h,o.s+=(t.dist-o.s)*h*.8}let c=o.s-t.dist;s&&Math.abs(c)<1&&Math.abs(o.x-t.x)<1.05&&Math.abs(o.y-(t.y+1))<1.3&&(o.taken=!0,t.coins++,this.gain(t,10),this.emitSpray(o.x,o.y,o.s,6,{spread:.5,up:2,vs:t.speed*.8,color:16765498}),this.emit("coin",{pid:t.id,coins:t.coins}))}else if(o.type.startsWith("pw_"))!o.taken&&s&&Math.abs(a)<1.3&&Math.abs(o.x-t.x)<1.4&&t.y<3.5&&(o.taken=!0,o.mesh.visible=!1,this.emitSpray(o.x,1.3,o.s,24,{spread:1,up:3,vs:t.speed*.7,color:new Bt(_i[o.type.slice(3)].color).getHex()}),this.givePower(t,o.type.slice(3)));else if(o.type==="gateR"||o.type==="gateB"){if(!o.passed[t.id]&&o.s>t.prevDist&&o.s<=t.dist&&s)if(o.passed[t.id]=!0,Math.abs(t.x-o.x)<o.hw&&!r){let c=50*t.combo;this.gain(t,c),t.gates++,this.emit("gate",{pid:t.id,pts:c*(t.power.x2>0?2:1),combo:t.combo}),t.combo=Math.min(10,t.combo+1)}else r||(t.combo=1,this.emit("gateMiss",{pid:t.id}))}else if(o.type==="ramp"){let c=Math.abs(t.x-o.x)<Te.W/2;c&&a<=Te.L/2&&a>=-Te.L/2&&!r?(t.rampH=Math.max(t.rampH,Te.H*(Te.L/2-a)/Te.L),o.onRamp[t.id]=!0):o.onRamp[t.id]&&a<-Te.L/2?(o.onRamp[t.id]=!1,!r&&(t.grounded||t.y>.3)&&(t.vy=12+t.speed*.05,t.grounded=!1,t.y=Math.max(t.y,Te.H),s&&(this.gain(t,25),this.emit("ramp",{pid:t.id})))):c||(o.onRamp[t.id]=!1)}else if(wa[o.type]&&s&&t.crashT<=0&&!r&&!o.hitBy?.[t.id]){let c=wa[o.type];(c.hw?Math.abs(a)<c.hd+.35&&Math.abs(o.x-t.x)<c.hw+.3:Math.abs(a)<c.r*.8+.3&&Math.abs(o.x-t.x)<c.r*o.mesh.scale.x+.3)&&(c.low&&t.y>c.h*.75?o.cleared?.[t.id]||((o.cleared||=[])[t.id]=!0,this.gain(t,10),this.emit("clear",{pid:t.id})):t.invuln<=0&&((o.hitBy||=[])[t.id]=!0,this.crash(t,o)))}}}}stats(t){return{pid:t.id,score:this.score(t),distance:Math.floor(t.dist),coins:t.coins,gates:t.gates,maxKmh:Math.round(t.maxSpeed*3.6),mode:this.mode,track:this.trackDef?.id,finished:t.finished,time:t.finishTime,place:t.place}}updateCoins(){let t=this._m||=new ue,e=this._q||=new fi,i=this._v||=new P,s=0;for(let r of this.entities)if(!(r.type!=="coin"||r.taken)){if(s>=400)break;e.setFromAxisAngle(K3,this.time*4+r.s*.3),i.set(r.x,r.y,-r.s),this.coinInst.setMatrixAt(s++,t.compose(i,e,Q3))}this.coinInst.count=s,this.coinInst.instanceMatrix.needsUpdate=!0}autopilot(t){let e=Math.sin(this.time*.6)*.5-t.x/20;for(let i of this.entities){if(!wa[i.type]&&i.type!=="ramp")continue;let s=i.s-t.dist;if(s>28||s<-1)continue;let r=(wa[i.type]?.hw||1.2)+1.5;Math.abs(i.x-t.x)<r&&(e=i.x>t.x?-1:1)}return t.speed<14&&(t.speed=14),{steer:yi(e,-1,1),tuck:.2,jump:!1}}updateSkier(t,e){let i=t.skier;i.root.position.set(t.x,t.y,-t.dist),i.root.rotation.z=-t.steerVis*.42,i.root.rotation.y=-t.steerVis*.3-t.vx*.01,i.body.rotation.x=t.crashT>0?-t.tumble:0,i.body.position.y=t.crashT>0?Math.abs(Math.sin(t.tumble))*.6:0,!t.alive&&t.crashT<=.001&&(i.body.rotation.x=-Math.PI/2,i.body.position.y=.2),i.root.visible=!(t.invuln>0&&Math.floor(t.invuln*10)%2===0),i.pose({steer:t.steerVis,tuck:t.tuckVis,air:t.air,speed:t.speed,rocket:t.power.rocket>0,dt:e}),t.shieldMesh.visible=t.power.shield>0,t.shieldMesh.visible&&(t.shieldMesh.rotation.y+=e,t.shieldMesh.material.opacity=.6+Math.sin(this.time*6)*.15-(t.power.shield<3&&Math.sin(this.time*20)>0?.45:0)),i.shadow.position.set(t.x,.02,-t.dist+.1);let s=1/(1+t.y*.5);i.shadow.scale.set(.8*s,1.6*s,1)}updateCamera(t,e){t.camX=xi(t.camX,t.x*.75,Math.min(1,e*4));let i=yi(t.speed/35,0,1.5),s=t.camera,r=t.power.rocket>0?t.y*.7:t.y*.35;s.position.set(t.camX,4.3+r+i*.4,8.6+i*1.4);let o=this.world.localToWorld(new P(t.camX*.6+t.x*.4,1.1+t.y*.5,-8));s.lookAt(o),s.rotateZ(-t.steerVis*.05);let a=(t.baseFov||60)+i*10+(t.power.rocket>0?6:0);Math.abs(s.fov-a)>.05&&(s.fov=xi(s.fov,a,Math.min(1,e*3)),s.updateProjectionMatrix()),t.shake>0&&(t.shake=Math.max(0,t.shake-e),s.position.x+=Kt(-1,1)*t.shake*.4,s.position.y+=Kt(-1,1)*t.shake*.4)}render(){let t=this.renderer,e=this.h||1,i=this.players.length;t.setScissorTest(i>1),this.players.forEach((s,r)=>{let o=this.views[r];if(!o)return;this.track.position.z=s.dist,this.forest.position.z=(s.dist%nr+nr)%nr,this.groundTex.offset.y=s.dist/10%1;let a=e-o.y-o.h;t.setViewport(o.x,a,o.w,o.h),t.setScissor(o.x,a,o.w,o.h),t.render(this.scene,s.camera)})}},Jd=class{constructor(t=140){this.N=t,this.pts=[],this.pos=new Float32Array((t-1)*2*6*3);let e=new Be;e.setAttribute("position",new Pe(this.pos,3)),this.mesh=new ee(e,new mn({color:11124700,transparent:!0,opacity:.5,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=1}reset(){this.pts=[],this.pos.fill(0),this.mesh.geometry.attributes.position.needsUpdate=!0}add(t,e,i){let s=this.pts[this.pts.length-1];if(s&&e-s.s<.7&&s.on===i)return;this.pts.push({x:t,s:e,on:i}),this.pts.length>this.N&&this.pts.shift();let r=this.pos;r.fill(0);let o=0,a=.055;for(let c=1;c<this.pts.length;c++){let h=this.pts[c-1],l=this.pts[c];if(!h.on||!l.on){o+=36;continue}for(let d of[-.17,.17]){let u=h.x+d,f=l.x+d,m=.015,_=[u-a,m,-h.s,u+a,m,-h.s,f+a,m,-l.s,u-a,m,-h.s,f+a,m,-l.s,f-a,m,-l.s];r.set(_,o),o+=18}}this.mesh.geometry.attributes.position.needsUpdate=!0}};var _o=typeof self<"u"?self:{};function Zg(n,t){t:{for(var e=["CLOSURE_FLAGS"],i=_o,s=0;s<e.length;s++)if((i=i[e[s]])==null){e=null;break t}e=i}return(n=e&&e[n])!=null?n:t}function ir(){throw Error("Invalid UTF8")}function H0(n,t){return t=String.fromCharCode.apply(null,t),n==null?t:n+t}var bl,Qd,eS=typeof TextDecoder<"u",nS,iS=typeof TextEncoder<"u";function jg(n){if(iS)n=(nS||=new TextEncoder).encode(n);else{let e=0,i=new Uint8Array(3*n.length);for(let s=0;s<n.length;s++){var t=n.charCodeAt(s);if(t<128)i[e++]=t;else{if(t<2048)i[e++]=t>>6|192;else{if(t>=55296&&t<=57343){if(t<=56319&&s<n.length){let r=n.charCodeAt(++s);if(r>=56320&&r<=57343){t=1024*(t-55296)+r-56320+65536,i[e++]=t>>18|240,i[e++]=t>>12&63|128,i[e++]=t>>6&63|128,i[e++]=63&t|128;continue}s--}t=65533}i[e++]=t>>12|224,i[e++]=t>>6&63|128}i[e++]=63&t|128}}n=e===i.length?i:i.subarray(0,e)}return n}function Jg(n){_o.setTimeout((()=>{throw n}),0)}var lf,sS=Zg(610401301,!1),V0=Zg(748402147,!0);function G0(){var n=_o.navigator;return n&&(n=n.userAgent)?n:""}var W0=_o.navigator;function zl(n){return zl[" "](n),n}lf=W0&&W0.userAgentData||null,zl[" "]=function(){};var Kg={},Ra=null;function rS(n){let t=n.length,e=3*t/4;e%3?e=Math.floor(e):"=.".indexOf(n[t-1])!=-1&&(e="=.".indexOf(n[t-2])!=-1?e-2:e-1);let i=new Uint8Array(e),s=0;return(function(r,o){function a(h){for(;c<r.length;){let l=r.charAt(c++),d=Ra[l];if(d!=null)return d;if(!/^[\s\xa0]*$/.test(l))throw Error("Unknown base64 encoding at char: "+l)}return h}Qg();let c=0;for(;;){let h=a(-1),l=a(0),d=a(64),u=a(64);if(u===64&&h===-1)break;o(h<<2|l>>4),d!=64&&(o(l<<4&240|d>>2),u!=64&&o(d<<6&192|u))}})(n,(function(r){i[s++]=r})),s!==e?i.subarray(0,s):i}function Qg(){if(!Ra){Ra={};var n="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789".split(""),t=["+/=","+/","-_=","-_.","-_"];for(let e=0;e<5;e++){let i=n.concat(t[e].split(""));Kg[e]=i;for(let s=0;s<i.length;s++){let r=i[s];Ra[r]===void 0&&(Ra[r]=s)}}}}var oS=typeof Uint8Array<"u",t1=!(!(sS&&lf&&lf.brands.length>0)&&(G0().indexOf("Trident")!=-1||G0().indexOf("MSIE")!=-1))&&typeof btoa=="function",X0=/[-_.]/g,aS={"-":"+",_:"/",".":"="};function cS(n){return aS[n]||""}function e1(n){if(!t1)return rS(n);n=X0.test(n)?n.replace(X0,cS):n,n=atob(n);let t=new Uint8Array(n.length);for(let e=0;e<n.length;e++)t[e]=n.charCodeAt(e);return t}function Cf(n){return oS&&n!=null&&n instanceof Uint8Array}var yo={};function dr(){return lS||=new ki(null,yo)}function If(n){n1(yo);var t=n.g;return(t=t==null||Cf(t)?t:typeof t=="string"?e1(t):null)==null?t:n.g=t}var ki=class{h(){return new Uint8Array(If(this)||0)}constructor(n,t){if(n1(t),this.g=n,n!=null&&n.length===0)throw Error("ByteString should be constructed with non-empty values")}},lS,hS;function n1(n){if(n!==yo)throw Error("illegal external caller")}function i1(n,t){n.__closure__error__context__984382||(n.__closure__error__context__984382={}),n.__closure__error__context__984382.severity=t}function hf(n){return i1(n=Error(n),"warning"),n}function xo(n,t){if(n!=null){var e=hS??={},i=e[n]||0;i>=t||(e[n]=i+1,i1(n=Error(),"incident"),Jg(n))}}function Co(){return typeof BigInt=="function"}var Io=typeof Symbol=="function"&&typeof Symbol()=="symbol";function Hi(n,t,e=!1){return typeof Symbol=="function"&&typeof Symbol()=="symbol"?e&&Symbol.for&&n?Symbol.for(n):n!=null?Symbol(n):Symbol():t}var uS=Hi("jas",void 0,!0),q0=Hi(void 0,"0di"),Ta=Hi(void 0,"1oa"),Hn=Hi(void 0,Symbol()),dS=Hi(void 0,"0ub"),fS=Hi(void 0,"0ubs"),uf=Hi(void 0,"0ubsb"),pS=Hi(void 0,"0actk"),vo=Hi("m_m","Pa",!0),Y0=Hi(),s1={Ga:{value:0,configurable:!0,writable:!0,enumerable:!1}},r1=Object.defineProperties,Ct=Io?uS:"Ga",mr,$0=[];function za(n,t){Io||Ct in n||r1(n,s1),n[Ct]|=t}function en(n,t){Io||Ct in n||r1(n,s1),n[Ct]=t}function Ha(n){return za(n,34),n}function Na(n){return za(n,8192),n}en($0,7),mr=Object.freeze($0);var Mo={};function Gn(n,t){return t===void 0?n.h!==fr&&!!(2&(0|n.v[Ct])):!!(2&t)&&n.h!==fr}var fr={};function Pf(n,t){if(n!=null){if(typeof n=="string")n=n?new ki(n,yo):dr();else if(n.constructor!==ki)if(Cf(n))n=n.length?new ki(new Uint8Array(n),yo):dr();else{if(!t)throw Error();n=void 0}}return n}var Ll=class{constructor(t,e,i){this.g=t,this.h=e,this.l=i}next(){let t=this.g.next();return t.done||(t.value=this.h.call(this.l,t.value)),t}[Symbol.iterator](){return this}},mS=Object.freeze({});function o1(n,t,e){let i=128&t?0:-1,s=n.length;var r;(r=!!s)&&(r=(r=n[s-1])!=null&&typeof r=="object"&&r.constructor===Object);let o=s+(r?-1:0);for(t=128&t?1:0;t<o;t++)e(t-i,n[t]);if(r){n=n[s-1];for(let a in n)!isNaN(a)&&e(+a,n[a])}}var a1={};function Po(n){return 128&n?a1:void 0}function Hl(n){return n.Na=!0,n}var gS=Hl((n=>typeof n=="number")),Z0=Hl((n=>typeof n=="string")),_S=Hl((n=>typeof n=="boolean")),Vl=typeof _o.BigInt=="function"&&typeof _o.BigInt(0)=="bigint";function Vn(n){var t=n;if(Z0(t)){if(!/^\s*(?:-?[1-9]\d*|0)?\s*$/.test(t))throw Error(String(t))}else if(gS(t)&&!Number.isSafeInteger(t))throw Error(String(t));return Vl?BigInt(n):n=_S(n)?n?"1":"0":Z0(n)?n.trim()||"0":String(n)}var df=Hl((n=>Vl?n>=xS&&n<=MS:n[0]==="-"?j0(n,yS):j0(n,vS))),yS=Number.MIN_SAFE_INTEGER.toString(),xS=Vl?BigInt(Number.MIN_SAFE_INTEGER):void 0,vS=Number.MAX_SAFE_INTEGER.toString(),MS=Vl?BigInt(Number.MAX_SAFE_INTEGER):void 0;function j0(n,t){if(n.length>t.length)return!1;if(n.length<t.length||n===t)return!0;for(let e=0;e<n.length;e++){let i=n[e],s=t[e];if(i>s)return!1;if(i<s)return!0}}var bS=typeof Uint8Array.prototype.slice=="function",SS,Le=0,We=0;function J0(n){let t=n>>>0;Le=t,We=(n-t)/4294967296>>>0}function bo(n){if(n<0){J0(-n);let[t,e]=Uf(Le,We);Le=t>>>0,We=e>>>0}else J0(n)}function Lf(n){let t=SS||=new DataView(new ArrayBuffer(8));t.setFloat32(0,+n,!0),We=0,Le=t.getUint32(0,!0)}function c1(n,t){let e=4294967296*t+(n>>>0);return Number.isSafeInteger(e)?e:Fa(n,t)}function ES(n,t){return Vn(Co()?BigInt.asUintN(64,(BigInt(t>>>0)<<BigInt(32))+BigInt(n>>>0)):Fa(n,t))}function l1(n,t){return Co()?Vn(BigInt.asIntN(64,(BigInt.asUintN(32,BigInt(t))<<BigInt(32))+BigInt.asUintN(32,BigInt(n)))):Vn(Df(n,t))}function Fa(n,t){if(n>>>=0,(t>>>=0)<=2097151)var e=""+(4294967296*t+n);else Co()?e=""+(BigInt(t)<<BigInt(32)|BigInt(n)):(n=(16777215&n)+6777216*(e=16777215&(n>>>24|t<<8))+6710656*(t=t>>16&65535),e+=8147497*t,t*=2,n>=1e7&&(e+=n/1e7>>>0,n%=1e7),e>=1e7&&(t+=e/1e7>>>0,e%=1e7),e=t+K0(e)+K0(n));return e}function K0(n){return n=String(n),"0000000".slice(n.length)+n}function Df(n,t){if(2147483648&t)if(Co())n=""+(BigInt(0|t)<<BigInt(32)|BigInt(n>>>0));else{let[e,i]=Uf(n,t);n="-"+Fa(e,i)}else n=Fa(n,t);return n}function Gl(n){if(n.length<16)bo(Number(n));else if(Co())n=BigInt(n),Le=Number(n&BigInt(4294967295))>>>0,We=Number(n>>BigInt(32)&BigInt(4294967295));else{let t=+(n[0]==="-");We=Le=0;let e=n.length;for(let i=t,s=(e-t)%6+t;s<=e;i=s,s+=6){let r=Number(n.slice(i,s));We*=1e6,Le=1e6*Le+r,Le>=4294967296&&(We+=Math.trunc(Le/4294967296),We>>>=0,Le>>>=0)}if(t){let[i,s]=Uf(Le,We);Le=i,We=s}}}function Uf(n,t){return t=~t,n?n=1+~n:t+=1,[n,t]}function vi(n){return Array.prototype.slice.call(n)}var Va=typeof BigInt=="function"?BigInt.asIntN:void 0,wS=typeof BigInt=="function"?BigInt.asUintN:void 0,pr=Number.isSafeInteger,Wl=Number.isFinite,So=Math.trunc,TS=Vn(0);function Ca(n){if(n!=null&&typeof n!="number")throw Error(`Value of float/double field must be a number, found ${typeof n}: ${n}`);return n}function Bi(n){return n==null||typeof n=="number"?n:n==="NaN"||n==="Infinity"||n==="-Infinity"?Number(n):void 0}function Oa(n){if(n!=null&&typeof n!="boolean"){var t=typeof n;throw Error(`Expected boolean but got ${t!="object"?t:n?Array.isArray(n)?"array":t:"null"}: ${n}`)}return n}function h1(n){return n==null||typeof n=="boolean"?n:typeof n=="number"?!!n:void 0}var AS=/^-?([1-9][0-9]*|0)(\.[0-9]+)?$/;function Ga(n){switch(typeof n){case"bigint":return!0;case"number":return Wl(n);case"string":return AS.test(n);default:return!1}}function Lo(n){if(n==null)return n;if(typeof n=="string"&&n)n=+n;else if(typeof n!="number")return;return Wl(n)?0|n:void 0}function u1(n){if(n==null)return n;if(typeof n=="string"&&n)n=+n;else if(typeof n!="number")return;return Wl(n)?n>>>0:void 0}function d1(n){let t=n.length;return(n[0]==="-"?t<20||t===20&&n<="-9223372036854775808":t<19||t===19&&n<="9223372036854775807")?n:(Gl(n),Df(Le,We))}function Nf(n){if(n=So(n),!pr(n)){bo(n);var t=Le,e=We;(n=2147483648&e)&&(e=~e>>>0,(t=1+~t>>>0)==0&&(e=e+1>>>0)),n=typeof(t=c1(t,e))=="number"?n?-t:t:n?"-"+t:t}return n}function f1(n){var t=So(Number(n));return pr(t)?String(t):((t=n.indexOf("."))!==-1&&(n=n.substring(0,t)),d1(n))}function p1(n){var t=So(Number(n));return pr(t)?Vn(t):((t=n.indexOf("."))!==-1&&(n=n.substring(0,t)),Co()?Vn(Va(64,BigInt(n))):Vn(d1(n)))}function m1(n){return pr(n)?n=Vn(Nf(n)):(n=So(n),pr(n)?n=String(n):(bo(n),n=Df(Le,We)),n=Vn(n)),n}function Dl(n){let t=typeof n;return n==null?n:t==="bigint"?Vn(Va(64,n)):Ga(n)?t==="string"?p1(n):m1(n):void 0}function g1(n){if(typeof n!="string")throw Error();return n}function Wa(n){if(n!=null&&typeof n!="string")throw Error();return n}function hn(n){return n==null||typeof n=="string"?n:void 0}function Ff(n,t,e,i){return n!=null&&n[vo]===Mo?n:Array.isArray(n)?((i=(e=0|n[Ct])|32&i|2&i)!==e&&en(n,i),new t(n)):(e?2&i?((n=t[q0])||(Ha((n=new t).v),n=t[q0]=n),t=n):t=new t:t=void 0,t)}function RS(n,t,e){if(t)t:{if(!Ga(t=n))throw hf("int64");switch(typeof t){case"string":t=p1(t);break t;case"bigint":t=Vn(Va(64,t));break t;default:t=m1(t)}}else t=Dl(n);return(n=t)==null?e?TS:void 0:n}var CS={},IS=(function(){try{return zl(new class extends Map{constructor(){super()}}),!1}catch{return!0}})(),Pa=class{constructor(){this.g=new Map}get(t){return this.g.get(t)}set(t,e){return this.g.set(t,e),this.size=this.g.size,this}delete(t){return t=this.g.delete(t),this.size=this.g.size,t}clear(){this.g.clear(),this.size=this.g.size}has(t){return this.g.has(t)}entries(){return this.g.entries()}keys(){return this.g.keys()}values(){return this.g.values()}forEach(t,e){return this.g.forEach(t,e)}[Symbol.iterator](){return this.entries()}},PS=IS?(Object.setPrototypeOf(Pa.prototype,Map.prototype),Object.defineProperties(Pa.prototype,{size:{value:0,configurable:!0,enumerable:!0,writable:!0}}),Pa):class extends Map{constructor(){super()}};function Q0(n){return n}function tf(n){if(2&n.J)throw Error("Cannot mutate an immutable Map")}var hs=class extends PS{constructor(n,t,e=Q0,i=Q0){super(),this.J=0|n[Ct],this.K=t,this.S=e,this.fa=this.K?LS:i;for(let s=0;s<n.length;s++){let r=n[s],o=e(r[0],!1,!0),a=r[1];t?a===void 0&&(a=null):a=i(r[1],!1,!0,void 0,void 0,this.J),super.set(o,a)}}V(n){return Na(Array.from(super.entries(),n))}clear(){tf(this),super.clear()}delete(n){return tf(this),super.delete(this.S(n,!0,!1))}entries(){if(this.K){var n=super.keys();n=new Ll(n,DS,this)}else n=super.entries();return n}values(){if(this.K){var n=super.keys();n=new Ll(n,hs.prototype.get,this)}else n=super.values();return n}forEach(n,t){this.K?super.forEach(((e,i,s)=>{n.call(t,s.get(i),i,s)})):super.forEach(n,t)}set(n,t){return tf(this),(n=this.S(n,!0,!1))==null?this:t==null?(super.delete(n),this):super.set(n,this.fa(t,!0,!0,this.K,!1,this.J))}Ma(n){let t=this.S(n[0],!1,!0);n=n[1],n=this.K?n===void 0?null:n:this.fa(n,!1,!0,void 0,!1,this.J),super.set(t,n)}has(n){return super.has(this.S(n,!1,!1))}get(n){n=this.S(n,!1,!1);let t=super.get(n);if(t!==void 0){var e=this.K;return e?((e=this.fa(t,!1,!0,e,this.ra,this.J))!==t&&super.set(n,e),e):t}}[Symbol.iterator](){return this.entries()}};function LS(n,t,e,i,s,r){return n=Ff(n,i,e,r),s&&(n=Bf(n)),n}function DS(n){return[n,this.get(n)]}var US;function tg(){return US||=new hs(Ha([]),void 0,void 0,void 0,CS)}function Xl(n){return Hn?n[Hn]:void 0}function Ul(n,t){for(let e in n)!isNaN(e)&&t(n,+e,n[e])}hs.prototype.toJSON=void 0;var ff=class{},NS={Ka:!0};function FS(n,t){t<100||xo(fS,1)}function ql(n,t,e,i){let s=i!==void 0;i=!!i;var r,o=Hn;!s&&Io&&o&&(r=n[o])&&Ul(r,FS),o=[];var a=n.length;let c;r=4294967295;let h=!1,l=!!(64&t),d=l?128&t?0:-1:void 0;1&t||(c=a&&n[a-1],c!=null&&typeof c=="object"&&c.constructor===Object?r=--a:c=void 0,!l||128&t||s||(h=!0,r=r-d+d)),t=void 0;for(var u=0;u<a;u++){let f=n[u];if(f!=null&&(f=e(f,i))!=null)if(l&&u>=r){let m=u-d;(t??={})[m]=f}else o[u]=f}if(c)for(let f in c){if((a=c[f])==null||(a=e(a,i))==null)continue;let m;u=+f,l&&!Number.isNaN(u)&&(m=u+d)<r?o[m]=a:(t??={})[f]=a}return t&&(h?o.push(t):o[r]=t),s&&Hn&&(n=Xl(n))&&n instanceof ff&&(o[Hn]=(function(f){let m=new ff;return Ul(f,((_,g,p)=>{m[g]=vi(p)})),m.da=f.da,m})(n)),o}function OS(n){return n[0]=Ba(n[0]),n[1]=Ba(n[1]),n}function Ba(n){switch(typeof n){case"number":return Number.isFinite(n)?n:""+n;case"bigint":return df(n)?Number(n):""+n;case"boolean":return n?1:0;case"object":if(Array.isArray(n)){var t=0|n[Ct];return n.length===0&&1&t?void 0:ql(n,t,Ba)}if(n!=null&&n[vo]===Mo)return _1(n);if(n instanceof ki){if((t=n.g)==null)n="";else if(typeof t=="string")n=t;else{if(t1){for(var e="",i=0,s=t.length-10240;i<s;)e+=String.fromCharCode.apply(null,t.subarray(i,i+=10240));e+=String.fromCharCode.apply(null,i?t.subarray(i):t),t=btoa(e)}else{e===void 0&&(e=0),Qg(),e=Kg[e],i=Array(Math.floor(t.length/3)),s=e[64]||"";let h=0,l=0;for(;h<t.length-2;h+=3){var r=t[h],o=t[h+1],a=t[h+2],c=e[r>>2];r=e[(3&r)<<4|o>>4],o=e[(15&o)<<2|a>>6],a=e[63&a],i[l++]=c+r+o+a}switch(c=0,a=s,t.length-h){case 2:a=e[(15&(c=t[h+1]))<<2]||s;case 1:t=t[h],i[l]=e[t>>2]+e[(3&t)<<4|c>>4]+a+s}t=i.join("")}n=n.g=t}return n}return n instanceof hs?n=n.size!==0?n.V(OS):void 0:void 0}return n}var BS,kS;function _1(n){return ql(n=n.v,0|n[Ct],Ba)}function ar(n,t){return y1(n,t[0],t[1])}function y1(n,t,e,i=0){if(n==null){var s=32;e?(n=[e],s|=128):n=[],t&&(s=-16760833&s|(1023&t)<<14)}else{if(!Array.isArray(n))throw Error("narr");if(s=0|n[Ct],V0&&1&s)throw Error("rfarr");if(2048&s&&!(2&s)&&(function(){if(V0)throw Error("carr");xo(pS,5)})(),256&s)throw Error("farr");if(64&s)return(s|i)!==s&&en(n,s|i),n;if(e&&(s|=128,e!==n[0]))throw Error("mid");t:{s|=64;var r=(e=n).length;if(r){var o=r-1;let c=e[o];if(c!=null&&typeof c=="object"&&c.constructor===Object){if((o-=t=128&s?0:-1)>=1024)throw Error("pvtlmt");for(var a in c)(r=+a)<o&&(e[r+t]=c[a],delete c[a]);s=-16760833&s|(1023&o)<<14;break t}}if(t){if((a=Math.max(t,r-(128&s?0:-1)))>1024)throw Error("spvt");s=-16760833&s|(1023&a)<<14}}}return en(n,64|s|i),n}function zS(n,t){if(typeof n!="object")return n;if(Array.isArray(n)){var e=0|n[Ct];return n.length===0&&1&e?void 0:eg(n,e,t)}if(n!=null&&n[vo]===Mo)return ng(n);if(n instanceof hs){if(2&(t=n.J))return n;if(!n.size)return;if(e=Ha(n.V()),n.K)for(n=0;n<e.length;n++){let i=e[n],s=i[1];s=s==null||typeof s!="object"?void 0:s!=null&&s[vo]===Mo?ng(s):Array.isArray(s)?eg(s,0|s[Ct],!!(32&t)):void 0,i[1]=s}return e}return n instanceof ki?n:void 0}function eg(n,t,e){return 2&t||(!e||4096&t||16&t?n=Do(n,t,!1,e&&!(16&t)):(za(n,34),4&t&&Object.freeze(n))),n}function Of(n,t,e){return n=new n.constructor(t),e&&(n.h=fr),n.m=fr,n}function ng(n){let t=n.v,e=0|t[Ct];return Gn(n,e)?n:kf(n,t,e)?Of(n,t):Do(t,e)}function Do(n,t,e,i){return i??=!!(34&t),n=ql(n,t,zS,i),i=32,e&&(i|=2),en(n,t=16769217&t|i),n}function Bf(n){let t=n.v,e=0|t[Ct];return Gn(n,e)?kf(n,t,e)?Of(n,t,!0):new n.constructor(Do(t,e,!1)):n}function Uo(n){if(n.h!==fr)return!1;var t=n.v;return za(t=Do(t,0|t[Ct]),2048),n.v=t,n.h=void 0,n.m=void 0,!0}function No(n){if(!Uo(n)&&Gn(n,0|n.v[Ct]))throw Error()}function gr(n,t){t===void 0&&(t=0|n[Ct]),32&t&&!(4096&t)&&en(n,4096|t)}function kf(n,t,e){return!!(2&e)||!(!(32&e)||4096&e)&&(en(t,2|e),n.h=fr,!0)}var x1=Vn(0),Ps={};function De(n,t,e,i,s){if((t=us(n.v,t,e,s))!==null||i&&n.m!==fr)return t}function us(n,t,e,i){if(t===-1)return null;let s=t+(e?0:-1),r=n.length-1,o,a;if(!(r<1+(e?0:-1))){if(s>=r)if(o=n[r],o!=null&&typeof o=="object"&&o.constructor===Object)e=o[t],a=!0;else{if(s!==r)return;e=o}else e=n[s];if(i&&e!=null){if((i=i(e))==null)return i;if(!Object.is(i,e))return a?o[t]=i:n[s]=i,i}return e}}function ge(n,t,e,i){No(n),Qe(n=n.v,0|n[Ct],t,e,i)}function Qe(n,t,e,i,s){let r=e+(s?0:-1);var o=n.length-1;if(o>=1+(s?0:-1)&&r>=o){let a=n[o];if(a!=null&&typeof a=="object"&&a.constructor===Object)return a[e]=i,t}return r<=o?(n[r]=i,t):(i!==void 0&&(e>=(o=(t??=0|n[Ct])>>14&1023||536870912)?i!=null&&(n[o+(s?0:-1)]={[e]:i}):n[r]=i),t)}function rr(){return mS===void 0?2:4}function or(n,t,e,i,s){let r=n.v,o=0|r[Ct];i=Gn(n,o)?1:i,s=!!s||i===3,i===2&&Uo(n)&&(r=n.v,o=0|r[Ct]);let a=(n=zf(r,t))===mr?7:0|n[Ct],c=Hf(a,o);var h=!(4&c);if(h){4&c&&(n=vi(n),a=0,c=lr(c,o),o=Qe(r,o,t,n));let l=0,d=0;for(;l<n.length;l++){let u=e(n[l]);u!=null&&(n[d++]=u)}d<l&&(n.length=d),e=-513&(4|c),c=e&=-1025,c&=-4097}return c!==a&&(en(n,c),2&c&&Object.freeze(n)),v1(n,c,r,o,t,i,h,s)}function v1(n,t,e,i,s,r,o,a){let c=t;return r===1||r===4&&(2&t||!(16&t)&&32&i)?cr(t)||((t|=!n.length||o&&!(4096&t)||32&i&&!(4096&t||16&t)?2:256)!==c&&en(n,t),Object.freeze(n)):(r===2&&cr(t)&&(n=vi(n),c=0,t=lr(t,i),i=Qe(e,i,s,n)),cr(t)||(a||(t|=16),t!==c&&en(n,t))),2&t||!(4096&t||16&t)||gr(e,i),n}function zf(n,t,e){return n=us(n,t,e),Array.isArray(n)?n:mr}function Hf(n,t){return 2&t&&(n|=2),1|n}function cr(n){return!!(2&n)&&!!(4&n)||!!(256&n)}function M1(n){return Pf(n,!0)}function b1(n){n=vi(n);for(let t=0;t<n.length;t++){let e=n[t]=vi(n[t]);Array.isArray(e[1])&&(e[1]=Ha(e[1]))}return Na(n)}function Ds(n,t,e,i){No(n),Qe(n=n.v,0|n[Ct],t,(i==="0"?Number(e)===0:e===i)?void 0:e)}function Fo(n,t,e){if(2&t)throw Error();let i=Po(t),s=zf(n,e,i),r=s===mr?7:0|s[Ct],o=Hf(r,t);return(2&o||cr(o)||16&o)&&(o===r||cr(o)||en(s,o),s=vi(s),r=0,o=lr(o,t),Qe(n,t,e,s,i)),o&=-13,o!==r&&en(s,o),s}function ef(n,t){var e=f_;return Gf(Vf(n=n.v),n,void 0,e)===t?t:-1}function Vf(n){if(Io)return n[Ta]??(n[Ta]=new Map);if(Ta in n)return n[Ta];let t=new Map;return Object.defineProperty(n,Ta,{value:t}),t}function S1(n,t,e,i,s){let r=Vf(n),o=Gf(r,n,t,e,s);return o!==i&&(o&&(t=Qe(n,t,o,void 0,s)),r.set(e,i)),t}function Gf(n,t,e,i,s){let r=n.get(i);if(r!=null)return r;r=0;for(let o=0;o<i.length;o++){let a=i[o];us(t,a,s)!=null&&(r!==0&&(e=Qe(t,e,r,void 0,s)),r=a)}return n.set(i,r),r}function Wf(n,t,e){let i=0|n[Ct],s=Po(i),r=us(n,e,s),o;if(r!=null&&r[vo]===Mo){if(!Gn(r))return Uo(r),r.v;o=r.v}else Array.isArray(r)&&(o=r);if(o){let a=0|o[Ct];2&a&&(o=Do(o,a))}return o=ar(o,t),o!==r&&Qe(n,i,e,o,s),o}function E1(n,t,e,i,s){let r=!1;if((i=us(n,i,s,(o=>{let a=Ff(o,e,!1,t);return r=a!==o&&a!=null,a})))!=null)return r&&!Gn(i)&&gr(n,t),i}function ae(n,t,e,i){let s=n.v,r=0|s[Ct];if((t=E1(s,r,t,e,i))==null)return t;if(r=0|s[Ct],!Gn(n,r)){let o=Bf(t);o!==t&&(Uo(n)&&(s=n.v,r=0|s[Ct]),r=Qe(s,r,e,t=o,i),gr(s,r))}return t}function w1(n,t,e,i,s,r,o,a){var c=Gn(n,e);r=c?1:r,o=!!o||r===3,c=a&&!c,(r===2||c)&&Uo(n)&&(e=0|(t=n.v)[Ct]);var h=(n=zf(t,s))===mr?7:0|n[Ct],l=Hf(h,e);if(a=!(4&l)){var d=n,u=e;let f=!!(2&l);f&&(u|=2);let m=!f,_=!0,g=0,p=0;for(;g<d.length;g++){let M=Ff(d[g],i,!1,u);if(M instanceof i){if(!f){let b=Gn(M);m&&=!b,_&&=b}d[p++]=M}}p<g&&(d.length=p),l|=4,l=_?-4097&l:4096|l,l=m?8|l:-9&l}if(l!==h&&(en(n,l),2&l&&Object.freeze(n)),c&&!(8&l||!n.length&&(r===1||r===4&&(2&l||!(16&l)&&32&e)))){for(cr(l)&&(n=vi(n),l=lr(l,e),e=Qe(t,e,s,n)),i=n,c=l,h=0;h<i.length;h++)(d=i[h])!==(l=Bf(d))&&(i[h]=l);c|=8,en(n,l=c=i.length?4096|c:-4097&c)}return v1(n,l,t,e,s,r,a,o)}function ds(n,t,e){let i=n.v;return w1(n,i,0|i[Ct],t,e,rr(),!1,!0)}function T1(n){return n==null&&(n=void 0),n}function Ot(n,t,e,i,s){return ge(n,e,i=T1(i),s),i&&!Gn(i)&&gr(n.v),n}function La(n,t,e,i){t:{var s=i=T1(i);No(n);let r=n.v,o=0|r[Ct];if(s==null){let a=Vf(r);if(Gf(a,r,o,e)!==t)break t;a.set(e,0)}else o=S1(r,o,e,t);Qe(r,o,t,s)}i&&!Gn(i)&&gr(n.v)}function lr(n,t){return-273&(2&t?2|n:-3&n)}function Xf(n,t,e,i){var s=i;No(n),n=w1(n,i=n.v,0|i[Ct],e,t,2,!0),s=s??new e,n.push(s),t=e=n===mr?7:0|n[Ct],(s=Gn(s))?(e&=-9,n.length===1&&(e&=-4097)):e|=4096,e!==t&&en(n,e),s||gr(i)}function si(n,t,e){return Lo(De(n,t,void 0,e))}function He(n,t){return De(n,t,void 0,void 0,Bi)??0}function fs(n,t,e){if(e!=null){if(typeof e!="number"||!Wl(e))throw hf("int32");e|=0}ge(n,t,e)}function Ut(n,t,e){ge(n,t,Ca(e))}function Wn(n,t,e){Ds(n,t,Wa(e),"")}function Nl(n,t,e){{No(n);let o=n.v,a=0|o[Ct];if(e==null)Qe(o,a,t);else{var i=n=e===mr?7:0|e[Ct],s=cr(n),r=s||Object.isFrozen(e);for(s||(n=0),r||(e=vi(e),i=0,n=lr(n,a),r=!1),n|=5,n|=(4&n?512&n?512:1024&n?1024:0:void 0)??1024,s=0;s<e.length;s++){let c=e[s],h=g1(c);Object.is(c,h)||(r&&(e=vi(e),i=0,n=lr(n,a),r=!1),e[s]=h)}n!==i&&(r&&(e=vi(e),n=lr(n,a)),en(e,n)),Qe(o,a,t,e)}}}function Yl(n,t,e){No(n),or(n,t,hn,2,!0).push(g1(e))}var uo=class{constructor(n,t,e){if(this.buffer=n,e&&!t)throw Error();this.g=t}};function qf(n,t){if(typeof n=="string")return new uo(e1(n),t);if(Array.isArray(n))return new uo(new Uint8Array(n),t);if(n.constructor===Uint8Array)return new uo(n,!1);if(n.constructor===ArrayBuffer)return n=new Uint8Array(n),new uo(n,!1);if(n.constructor===ki)return t=If(n)||new Uint8Array(0),new uo(t,!0,n);if(n instanceof Uint8Array)return n=n.constructor===Uint8Array?n:new Uint8Array(n.buffer,n.byteOffset,n.byteLength),new uo(n,!1);throw Error()}function Yf(n,t){let e,i=0,s=0,r=0,o=n.h,a=n.g;do e=o[a++],i|=(127&e)<<r,r+=7;while(r<32&&128&e);if(r>32)for(s|=(127&e)>>4,r=3;r<32&&128&e;r+=7)e=o[a++],s|=(127&e)<<r;if(hr(n,a),!(128&e))return t(i>>>0,s>>>0);throw Error()}function $f(n){let t=0,e=n.g,i=e+10,s=n.h;for(;e<i;){let r=s[e++];if(t|=r,(128&r)==0)return hr(n,e),!!(127&t)}throw Error()}function Ns(n){let t=n.h,e=n.g,i=t[e++],s=127&i;if(128&i&&(i=t[e++],s|=(127&i)<<7,128&i&&(i=t[e++],s|=(127&i)<<14,128&i&&(i=t[e++],s|=(127&i)<<21,128&i&&(i=t[e++],s|=i<<28,128&i&&128&t[e++]&&128&t[e++]&&128&t[e++]&&128&t[e++]&&128&t[e++])))))throw Error();return hr(n,e),s}function zi(n){return Ns(n)>>>0}function Fl(n){var t=n.h;let e=n.g;var i=t[e],s=t[e+1];let r=t[e+2];return t=t[e+3],hr(n,n.g+4),n=2*((s=(i<<0|s<<8|r<<16|t<<24)>>>0)>>31)+1,i=s>>>23&255,s&=8388607,i==255?s?NaN:n*(1/0):i==0?1401298464324817e-60*n*s:n*Math.pow(2,i-150)*(s+8388608)}function HS(n){return Ns(n)}function hr(n,t){if(n.g=t,t>n.l)throw Error()}function A1(n,t){if(t<0)throw Error();let e=n.g;if((t=e+t)>n.l)throw Error();return n.g=t,e}function R1(n,t){if(t==0)return dr();var e=A1(n,t);return n.Y&&n.j?e=n.h.subarray(e,e+t):(n=n.h,e=e===(t=e+t)?new Uint8Array(0):bS?n.slice(e,t):new Uint8Array(n.subarray(e,t))),e.length==0?dr():new ki(e,yo)}var ig=[];function C1(n,t,e,i){if(Ol.length){let s=Ol.pop();return s.o(i),s.g.init(n,t,e,i),s}return new VS(n,t,e,i)}function I1(n){n.g.clear(),n.l=-1,n.h=-1,Ol.length<100&&Ol.push(n)}function P1(n){var t=n.g;if(t.g==t.l)return!1;n.m=n.g.g;var e=zi(n.g);if(t=e>>>3,!((e&=7)>=0&&e<=5)||t<1)throw Error();return n.l=t,n.h=e,!0}function Rl(n){switch(n.h){case 0:n.h!=0?Rl(n):$f(n.g);break;case 1:hr(n=n.g,n.g+8);break;case 2:if(n.h!=2)Rl(n);else{var t=zi(n.g);hr(n=n.g,n.g+t)}break;case 5:hr(n=n.g,n.g+4);break;case 3:for(t=n.l;;){if(!P1(n))throw Error();if(n.h==4){if(n.l!=t)throw Error();break}Rl(n)}break;default:throw Error()}}function Xa(n,t,e){let i=n.g.l;var s=zi(n.g);let r=(s=n.g.g+s)-i;if(r<=0&&(n.g.l=s,e(t,n,void 0,void 0,void 0),r=s-n.g.g),r)throw Error();return n.g.g=s,n.g.l=i,t}function Zf(n){var t=zi(n.g),e=A1(n=n.g,t);if(n=n.h,eS){var i,s=n;(i=Qd)||(i=Qd=new TextDecoder("utf-8",{fatal:!0})),t=e+t,s=e===0&&t===s.length?s:s.subarray(e,t);try{var r=i.decode(s)}catch(a){if(bl===void 0){try{i.decode(new Uint8Array([128]))}catch{}try{i.decode(new Uint8Array([97])),bl=!0}catch{bl=!1}}throw!bl&&(Qd=void 0),a}}else{t=(r=e)+t,e=[];let a,c=null;for(;r<t;){var o=n[r++];o<128?e.push(o):o<224?r>=t?ir():(a=n[r++],o<194||(192&a)!=128?(r--,ir()):e.push((31&o)<<6|63&a)):o<240?r>=t-1?ir():(a=n[r++],(192&a)!=128||o===224&&a<160||o===237&&a>=160||(192&(i=n[r++]))!=128?(r--,ir()):e.push((15&o)<<12|(63&a)<<6|63&i)):o<=244?r>=t-2?ir():(a=n[r++],(192&a)!=128||a-144+(o<<28)>>30!=0||(192&(i=n[r++]))!=128||(192&(s=n[r++]))!=128?(r--,ir()):(o=(7&o)<<18|(63&a)<<12|(63&i)<<6|63&s,o-=65536,e.push(55296+(o>>10&1023),56320+(1023&o)))):ir(),e.length>=8192&&(c=H0(c,e),e.length=0)}r=H0(c,e)}return r}function L1(n){let t=zi(n.g);return R1(n.g,t)}function $l(n,t,e){var i=zi(n.g);for(i=n.g.g+i;n.g.g<i;)e.push(t(n.g))}var VS=class{constructor(n,t,e,i){if(ig.length){let s=ig.pop();s.init(n,t,e,i),n=s}else n=new class{constructor(s,r,o,a){this.h=null,this.j=!1,this.g=this.l=this.m=0,this.init(s,r,o,a)}init(s,r,o,{Y:a=!1,ea:c=!1}={}){this.Y=a,this.ea=c,s&&(s=qf(s,this.ea),this.h=s.buffer,this.j=s.g,this.m=r||0,this.l=o!==void 0?this.m+o:this.h.length,this.g=this.m)}clear(){this.h=null,this.j=!1,this.g=this.l=this.m=0,this.Y=!1}}(n,t,e,i);this.g=n,this.m=this.g.g,this.h=this.l=-1,this.o(i)}o({ha:n=!1}={}){this.ha=n}},Ol=[];function sg(n){return n?/^\d+$/.test(n)?(Gl(n),new pf(Le,We)):null:GS||=new pf(0,0)}var pf=class{constructor(n,t){this.h=n>>>0,this.g=t>>>0}},GS;function rg(n){return n?/^-?\d+$/.test(n)?(Gl(n),new mf(Le,We)):null:WS||=new mf(0,0)}var mf=class{constructor(n,t){this.h=n>>>0,this.g=t>>>0}},WS;function mo(n,t,e){for(;e>0||t>127;)n.g.push(127&t|128),t=(t>>>7|e<<25)>>>0,e>>>=7;n.g.push(t)}function Oo(n,t){for(;t>127;)n.g.push(127&t|128),t>>>=7;n.g.push(t)}function Zl(n,t){if(t>=0)Oo(n,t);else{for(let e=0;e<9;e++)n.g.push(127&t|128),t>>=7;n.g.push(1)}}function jf(n){var t=Le;n.g.push(t>>>0&255),n.g.push(t>>>8&255),n.g.push(t>>>16&255),n.g.push(t>>>24&255)}function Eo(n,t){t.length!==0&&(n.l.push(t),n.h+=t.length)}function ri(n,t,e){Oo(n.g,8*t+e)}function Jf(n,t){return ri(n,t,2),t=n.g.end(),Eo(n,t),t.push(n.h),t}function Kf(n,t){var e=t.pop();for(e=n.h+n.g.length()-e;e>127;)t.push(127&e|128),e>>>=7,n.h++;t.push(e),n.h++}function jl(n,t,e){ri(n,t,2),Oo(n.g,e.length),Eo(n,n.g.end()),Eo(n,e)}function Bl(n,t,e,i){e!=null&&(t=Jf(n,t),i(e,n),Kf(n,t))}function Vi(){let n=class{constructor(){throw Error()}};return Object.setPrototypeOf(n,n.prototype),n}var Qf=Vi(),D1=Vi(),tp=Vi(),ep=Vi(),np=Vi(),U1=Vi(),XS=Vi(),Jl=Vi(),N1=Vi(),F1=Vi();function Gi(n,t,e){var i=n.v;Hn&&Hn in i&&(i=i[Hn])&&delete i[t.g],t.h?t.j(n,t.h,t.g,e,t.l):t.j(n,t.g,e,t.l)}var It=class{constructor(n,t){this.v=y1(n,t,void 0,2048)}toJSON(){return _1(this)}j(){var n=wE,t=this.v,e=n.g,i=Hn;if(Io&&i&&t[i]?.[e]!=null&&xo(dS,3),t=n.g,Y0&&Hn&&Y0===void 0&&(i=(e=this.v)[Hn])&&(i=i.da))try{i(e,t,NS)}catch(s){Jg(s)}return n.h?n.m(this,n.h,n.g,n.l):n.m(this,n.g,n.defaultValue,n.l)}clone(){let n=this.v,t=0|n[Ct];return kf(this,n,t)?Of(this,n,!0):new this.constructor(Do(n,t,!1))}};It.prototype[vo]=Mo,It.prototype.toString=function(){return this.v.toString()};var Bo=class{constructor(n,t,e){this.g=n,this.h=t,n=Qf,this.l=!!n&&e===n||!1}};function Kl(n,t){return new Bo(n,t,Qf)}function O1(n,t,e,i,s){Bl(n,e,H1(t,i),s)}var qS=Kl((function(n,t,e,i,s){return n.h===2&&(Xa(n,Wf(t,i,e),s),!0)}),O1),YS=Kl((function(n,t,e,i,s){return n.h===2&&(Xa(n,Wf(t,i,e),s),!0)}),O1),Ql=Symbol(),th=Symbol(),gf=Symbol(),og=Symbol(),ag=Symbol(),B1,k1;function _r(n,t,e,i){var s=i[n];if(s)return s;(s={}).qa=i,s.T=(function(d){switch(typeof d){case"boolean":return BS||=[0,void 0,!0];case"number":return d>0?void 0:d===0?kS||=[0,void 0]:[-d,void 0];case"string":return[0,d];case"object":return d}})(i[0]);var r=i[1];let o=1;r&&r.constructor===Object&&(s.ba=r,typeof(r=i[++o])=="function"&&(s.ma=!0,B1??=r,k1??=i[o+1],r=i[o+=2]));let a={};for(;r&&Array.isArray(r)&&r.length&&typeof r[0]=="number"&&r[0]>0;){for(var c=0;c<r.length;c++)a[r[c]]=r;r=i[++o]}for(c=1;r!==void 0;){let d;typeof r=="number"&&(c+=r,r=i[++o]);var h=void 0;if(r instanceof Bo?d=r:(d=qS,o--),d?.l){r=i[++o],h=i;var l=o;typeof r=="function"&&(r=r(),h[l]=r),h=r}for(l=c+1,typeof(r=i[++o])=="number"&&r<0&&(l-=r,r=i[++o]);c<l;c++){let u=a[c];h?e(s,c,d,h,u):t(s,c,d,u)}}return i[n]=s}function z1(n){return Array.isArray(n)?n[0]instanceof Bo?n:[YS,n]:[n,void 0]}function H1(n,t){return n instanceof It?n.v:Array.isArray(n)?ar(n,t):void 0}function ip(n,t,e,i){let s=e.g;n[t]=i?(r,o,a)=>s(r,o,a,i):s}function sp(n,t,e,i,s){let r=e.g,o,a;n[t]=(c,h,l)=>r(c,h,l,a||=_r(th,ip,sp,i).T,o||=rp(i),s)}function rp(n){let t=n[gf];if(t!=null)return t;let e=_r(th,ip,sp,n);return t=e.ma?(i,s)=>B1(i,s,e):(i,s)=>{for(;P1(s)&&s.h!=4;){var r=s.l,o=e[r];if(o==null){var a=e.ba;a&&(a=a[r])&&(a=ZS(a))!=null&&(o=e[r]=a)}if(o==null||!o(s,i,r)){if(o=(a=s).m,Rl(a),a.ha)var c=void 0;else c=a.g.g-o,a.g.g=o,c=R1(a.g,c);o=void 0,a=i,c&&((o=a[Hn]??(a[Hn]=new ff))[r]??(o[r]=[])).push(c)}}return(i=Xl(i))&&(i.da=e.qa[ag]),!0},n[gf]=t,n[ag]=$S.bind(n),t}function $S(n,t,e,i){var s=this[th];let r=this[gf],o=ar(void 0,s.T),a=Xl(n);if(a){var c=!1,h=s.ba;if(h){if(s=(l,d,u)=>{if(u.length!==0)if(h[d])for(let f of u){l=C1(f);try{c=!0,r(o,l)}finally{I1(l)}}else i?.(n,d,u)},t==null)Ul(a,s);else if(a!=null){let l=a[t];l&&s(a,t,l)}if(c){let l=0|n[Ct];if(2&l&&2048&l&&!e?.Ka)throw Error();let d=Po(l),u=(f,m)=>{if(us(n,f,d)!=null){if(e?.Qa===1)return;throw Error()}m!=null&&(l=Qe(n,l,f,m,d)),delete a[f]};t==null?o1(o,0|o[Ct],((f,m)=>{u(f,m)})):u(t,us(o,t,d))}}}}function ZS(n){let t=(n=z1(n))[0].g;if(n=n[1]){let e=rp(n),i=_r(th,ip,sp,n).T;return(s,r,o)=>t(s,r,o,i,e)}return t}function eh(n,t,e){n[t]=e.h}function nh(n,t,e,i){let s,r,o=e.h;n[t]=(a,c,h)=>o(a,c,h,r||=_r(Ql,eh,nh,i).T,s||=V1(i))}function V1(n){let t=n[og];if(!t){let e=_r(Ql,eh,nh,n);t=(i,s)=>G1(i,s,e),n[og]=t}return t}function G1(n,t,e){o1(n,0|n[Ct],((i,s)=>{if(s!=null){var r=(function(o,a){var c=o[a];if(c)return c;if((c=o.ba)&&(c=c[a])){var h=(c=z1(c))[0].h;if(c=c[1]){let l=V1(c),d=_r(Ql,eh,nh,c).T;c=o.ma?k1(d,l):(u,f,m)=>h(u,f,m,d,l)}else c=h;return o[a]=c}})(e,i);r?r(t,s,i):i<500||xo(uf,3)}})),(n=Xl(n))&&Ul(n,((i,s,r)=>{for(Eo(t,t.g.end()),i=0;i<r.length;i++)Eo(t,If(r[i])||new Uint8Array(0))}))}var jS=Vn(0);function ko(n,t){if(Array.isArray(t)){var e=0|t[Ct];if(4&e)return t;for(var i=0,s=0;i<t.length;i++){let r=n(t[i]);r!=null&&(t[s++]=r)}return s<i&&(t.length=s),(n=-1537&(5|e))!==e&&en(t,n),2&n&&Object.freeze(t),t}}function vn(n,t,e){return new Bo(n,t,e)}function zo(n,t,e){return new Bo(n,t,e)}function Mn(n,t,e){Qe(n,0|n[Ct],t,e,Po(0|n[Ct]))}var JS=Kl((function(n,t,e,i,s){if(n.h!==2)return!1;if(n=vi(n=Xa(n,ar([void 0,void 0],i),s)),s=Po(i=0|t[Ct]),2&i)throw Error();let r=us(t,e,s);if(r instanceof hs)(2&r.J)!=0?(r=r.V(),r.push(n),Qe(t,i,e,r,s)):r.Ma(n);else if(Array.isArray(r)){var o=0|r[Ct];8192&o||en(r,o|=8192),2&o&&(r=b1(r),Qe(t,i,e,r,s)),r.push(n)}else Qe(t,i,e,Na([n]),s);return!0}),(function(n,t,e,i,s){if(t instanceof hs)t.forEach(((r,o)=>{Bl(n,e,ar([o,r],i),s)}));else if(Array.isArray(t)){for(let r=0;r<t.length;r++){let o=t[r];Array.isArray(o)&&Bl(n,e,ar(o,i),s)}Na(t)}}));function W1(n,t,e){(t=Bi(t))!=null&&(ri(n,e,5),n=n.g,Lf(t),jf(n))}function X1(n,t,e){if(t=(function(i){if(i==null)return i;let s=typeof i;if(s==="bigint")return String(Va(64,i));if(Ga(i)){if(s==="string")return f1(i);if(s==="number")return Nf(i)}})(t),t!=null&&(typeof t=="string"&&rg(t),t!=null))switch(ri(n,e,0),typeof t){case"number":n=n.g,bo(t),mo(n,Le,We);break;case"bigint":e=BigInt.asUintN(64,t),e=new mf(Number(e&BigInt(4294967295)),Number(e>>BigInt(32))),mo(n.g,e.h,e.g);break;default:e=rg(t),mo(n.g,e.h,e.g)}}function q1(n,t,e){(t=Lo(t))!=null&&t!=null&&(ri(n,e,0),Zl(n.g,t))}function Y1(n,t,e){(t=h1(t))!=null&&(ri(n,e,0),n.g.g.push(t?1:0))}function $1(n,t,e){(t=hn(t))!=null&&jl(n,e,jg(t))}function Z1(n,t,e,i,s){Bl(n,e,H1(t,i),s)}function j1(n,t,e){(t=t==null||typeof t=="string"||t instanceof ki?t:void 0)!=null&&jl(n,e,qf(t,!0).buffer)}function J1(n,t,e){(t=u1(t))!=null&&t!=null&&(ri(n,e,0),Oo(n.g,t))}function K1(n,t,e){return(n.h===5||n.h===2)&&(t=Fo(t,0|t[Ct],e),n.h==2?$l(n,Fl,t):t.push(Fl(n.g)),!0)}var Xe=vn((function(n,t,e){return n.h===5&&(Mn(t,e,Fl(n.g)),!0)}),W1,Jl),KS=zo(K1,(function(n,t,e){if((t=ko(Bi,t))!=null)for(let o=0;o<t.length;o++){var i=n,s=e,r=t[o];r!=null&&(ri(i,s,5),i=i.g,Lf(r),jf(i))}}),Jl),op=zo(K1,(function(n,t,e){if((t=ko(Bi,t))!=null&&t.length){ri(n,e,2),Oo(n.g,4*t.length);for(let i=0;i<t.length;i++)e=n.g,Lf(t[i]),jf(e)}}),Jl),QS=vn((function(n,t,e){return n.h===5&&(Mn(t,e,(n=Fl(n.g))===0?void 0:n),!0)}),W1,Jl),Fs=vn((function(n,t,e){return n.h!==0?n=!1:(Mn(t,e,Yf(n.g,l1)),n=!0),n}),X1,U1),nf=vn((function(n,t,e){return n.h!==0?t=!1:(Mn(t,e,(n=Yf(n.g,l1))===jS?void 0:n),t=!0),t}),X1,U1),tE=vn((function(n,t,e){return n.h!==0?n=!1:(Mn(t,e,Yf(n.g,ES)),n=!0),n}),(function(n,t,e){if(t=(function(i){if(i==null)return i;var s=typeof i;if(s==="bigint")return String(wS(64,i));if(Ga(i)){if(s==="string")return s=So(Number(i)),pr(s)&&s>=0?i=String(s):((s=i.indexOf("."))!==-1&&(i=i.substring(0,s)),(s=i[0]!=="-"&&((s=i.length)<20||s===20&&i<="18446744073709551615"))||(Gl(i),i=Fa(Le,We))),i;if(s==="number")return(i=So(i))>=0&&pr(i)||(bo(i),i=c1(Le,We)),i}})(t),t!=null&&(typeof t=="string"&&sg(t),t!=null))switch(ri(n,e,0),typeof t){case"number":n=n.g,bo(t),mo(n,Le,We);break;case"bigint":e=BigInt.asUintN(64,t),e=new pf(Number(e&BigInt(4294967295)),Number(e>>BigInt(32))),mo(n.g,e.h,e.g);break;default:e=sg(t),mo(n.g,e.h,e.g)}}),XS),Ke=vn((function(n,t,e){return n.h===0&&(Mn(t,e,Ns(n.g)),!0)}),q1,ep),qa=zo((function(n,t,e){return(n.h===0||n.h===2)&&(t=Fo(t,0|t[Ct],e),n.h==2?$l(n,Ns,t):t.push(Ns(n.g)),!0)}),(function(n,t,e){if((t=ko(Lo,t))!=null&&t.length){e=Jf(n,e);for(let i=0;i<t.length;i++)Zl(n.g,t[i]);Kf(n,e)}}),ep),po=vn((function(n,t,e){return n.h===0&&(Mn(t,e,(n=Ns(n.g))===0?void 0:n),!0)}),q1,ep),Ue=vn((function(n,t,e){return n.h===0&&(Mn(t,e,$f(n.g)),!0)}),Y1,D1),ur=vn((function(n,t,e){return n.h===0&&(Mn(t,e,(n=$f(n.g))===!1?void 0:n),!0)}),Y1,D1),yn=zo((function(n,t,e){return n.h===2&&(n=Zf(n),Fo(t,0|t[Ct],e).push(n),!0)}),(function(n,t,e){if((t=ko(hn,t))!=null)for(let o=0;o<t.length;o++){var i=n,s=e,r=t[o];r!=null&&jl(i,s,jg(r))}}),tp),Us=vn((function(n,t,e){return n.h===2&&(Mn(t,e,(n=Zf(n))===""?void 0:n),!0)}),$1,tp),_e=vn((function(n,t,e){return n.h===2&&(Mn(t,e,Zf(n)),!0)}),$1,tp),on=(function(n,t,e=Qf){return new Bo(n,t,e)})((function(n,t,e,i,s){return n.h===2&&(i=ar(void 0,i),Fo(t,0|t[Ct],e).push(i),Xa(n,i,s),!0)}),(function(n,t,e,i,s){if(Array.isArray(t)){for(let r=0;r<t.length;r++)Z1(n,t[r],e,i,s);1&(n=0|t[Ct])||en(t,1|n)}})),Re=Kl((function(n,t,e,i,s,r){if(n.h!==2)return!1;let o=0|t[Ct];return S1(t,o,r,e,Po(o)),Xa(n,t=Wf(t,i,e),s),!0}),Z1),Q1=vn((function(n,t,e){return n.h===2&&(Mn(t,e,L1(n)),!0)}),j1,N1),eE=zo((function(n,t,e){return(n.h===0||n.h===2)&&(t=Fo(t,0|t[Ct],e),n.h==2?$l(n,zi,t):t.push(zi(n.g)),!0)}),(function(n,t,e){if((t=ko(u1,t))!=null)for(let o=0;o<t.length;o++){var i=n,s=e,r=t[o];r!=null&&(ri(i,s,0),Oo(i.g,r))}}),np),nE=vn((function(n,t,e){return n.h===0&&(Mn(t,e,(n=zi(n.g))===0?void 0:n),!0)}),J1,np),xn=vn((function(n,t,e){return n.h===0&&(Mn(t,e,Ns(n.g)),!0)}),(function(n,t,e){(t=Lo(t))!=null&&(t=parseInt(t,10),ri(n,e,0),Zl(n.g,t))}),F1),_f=class{constructor(t,e){var i=qn;this.g=t,this.h=e,this.m=ae,this.j=Ot,this.defaultValue=void 0,this.l=i.Oa!=null?a1:void 0}register(){zl(this)}};function Wi(n,t){return new _f(n,t)}function Bs(n,t){return(e,i)=>{{let r={ea:!0};i&&Object.assign(r,i),e=C1(e,void 0,void 0,r);try{let o=new n,a=o.v;rp(t)(a,e);var s=o}finally{I1(e)}}return s}}function ih(n){return function(){let t=new class{constructor(){this.l=[],this.h=0,this.g=new class{constructor(){this.g=[]}length(){return this.g.length}end(){let o=this.g;return this.g=[],o}}}};G1(this.v,t,_r(Ql,eh,nh,n)),Eo(t,t.g.end());let e=new Uint8Array(t.h),i=t.l,s=i.length,r=0;for(let o=0;o<s;o++){let a=i[o];e.set(a,r),r+=a.length}return t.l=[e],e}}var cg=class extends It{constructor(n){super(n)}},lg=[0,Us,vn((function(n,t,e){return n.h===2&&(Mn(t,e,(n=L1(n))===dr()?void 0:n),!0)}),(function(n,t,e){if(t!=null){if(t instanceof It){let i=t.Ra;return void(i?(t=i(t),t!=null&&jl(n,e,qf(t,!0).buffer)):xo(uf,3))}if(Array.isArray(t))return void xo(uf,3)}j1(n,t,e)}),N1)],sf,hg=globalThis.trustedTypes;function ug(n){var t;return sf===void 0&&(sf=(function(){let e=null;if(!hg)return e;try{let i=s=>s;e=hg.createPolicy("goog#html",{createHTML:i,createScript:i,createScriptURL:i})}catch{}return e})()),n=(t=sf)?t.createScriptURL(n):n,new class{constructor(e){this.g=e}toString(){return this.g+""}}(n)}function Sl(n,...t){if(t.length===0)return ug(n[0]);let e=n[0];for(let i=0;i<t.length;i++)e+=encodeURIComponent(t[i])+n[i+1];return ug(e)}var t_=[0,Ke,xn,Ue,-1,qa,xn,-1,Ue],iE=class extends It{constructor(n){super(n)}},e_=[0,Ue,_e,Ue,xn,-1,zo((function(n,t,e){return(n.h===0||n.h===2)&&(t=Fo(t,0|t[Ct],e),n.h==2?$l(n,HS,t):t.push(Ns(n.g)),!0)}),(function(n,t,e){if((t=ko(Lo,t))!=null&&t.length){e=Jf(n,e);for(let i=0;i<t.length;i++)Zl(n.g,t[i]);Kf(n,e)}}),F1),_e,-1,[0,Ue,-1],xn,Ue,-1],n_=[0,3,Ue,-1,2,[0,[2],Ke,Re,[0,vn((function(n,t,e){return n.h===0&&(Mn(t,e,zi(n.g)),!0)}),J1,np)]],[0,xn,Ue,xn,Ue,xn,Ue,_e,-1],[0,[3,4],_e,-1,Re,[0,Ke],Re,[0,xn]],[0]],i_=[0,_e,-2],dg=class extends It{constructor(n){super(n)}},s_=[0],r_=[0,Ke,Ue,1,Ue,-4],qn=class extends It{constructor(n){super(n,2)}},tn={};tn[336783863]=[0,_e,Ue,-1,Ke,[0,[1,2,3,4,5,6,7,8,9],Re,s_,Re,e_,Re,i_,Re,r_,Re,t_,Re,[0,_e,-2],Re,[0,_e,xn],Re,n_,Re,[0,xn,-1,Ue]],[0,_e],Ue,[0,[1,3],[2,4],Re,[0,qa],-1,Re,[0,yn],-1,on,[0,_e,-1]],_e];var fg=[0,nf,-1,ur,-3,nf,qa,Us,po,nf,-1,ur,po,ur,-2,Us];function Ce(n,t){Yl(n,3,t)}function ne(n,t){Yl(n,4,t)}var Ln=class extends It{constructor(n){super(n,500)}o(n){return Ot(this,0,7,n)}},Da=[-1,{}],pg=[0,_e,1,Da],mg=[0,_e,yn,Da];function oi(n,t){Xf(n,1,Ln,t)}function Ne(n,t){Yl(n,10,t)}function ce(n,t){Yl(n,15,t)}var Yn=class extends It{constructor(n){super(n,500)}o(n){return Ot(this,0,1001,n)}},o_=[-500,on,[-500,Us,-1,yn,-3,[-2,tn,Ue],on,lg,po,-1,pg,mg,on,[0,Us,ur],Us,fg,po,yn,987,yn],4,on,[-500,_e,-1,[-1,{}],998,_e],on,[-500,_e,yn,-1,[-2,{},Ue],997,yn,-1],po,on,[-500,_e,yn,Da,998,yn],yn,po,pg,mg,on,[0,Us,-1,Da],yn,-2,fg,Us,-1,ur,[0,ur,nE],978,Da,on,lg];Yn.prototype.g=ih(o_);var sE=Bs(Yn,o_),rE=class extends It{constructor(n){super(n)}},a_=class extends It{constructor(n){super(n)}g(){return ds(this,rE,1)}},c_=[0,on,[0,Ke,Xe,_e,-1]],sh=Bs(a_,c_),oE=class extends It{constructor(n){super(n)}},aE=class extends It{constructor(n){super(n)}},rf=class extends It{constructor(n){super(n)}l(){return ae(this,oE,2)}g(){return ds(this,aE,5)}},l_=Bs(class extends It{constructor(n){super(n)}},[0,yn,qa,op,[0,xn,[0,Ke,-3],[0,Xe,-3],[0,Ke,-1,[0,on,[0,Ke,-2]]],on,[0,Xe,-1,_e,Xe]],_e,-1,Fs,on,[0,Ke,Xe],yn,Fs]),h_=class extends It{constructor(n){super(n)}},go=Bs(class extends It{constructor(n){super(n)}},[0,on,[0,Xe,-4]]),u_=class extends It{constructor(n){super(n)}},Ya=Bs(class extends It{constructor(n){super(n)}},[0,on,[0,Xe,-4]]),cE=class extends It{constructor(n){super(n)}},lE=[0,Ke,-1,op,xn],d_=class extends It{constructor(n){super(n)}};d_.prototype.g=ih([0,Xe,-4,Fs]);var hE=class extends It{constructor(n){super(n)}},uE=Bs(class extends It{constructor(n){super(n)}},[0,on,[0,1,Ke,_e,c_],Fs]),gg=class extends It{constructor(n){super(n)}},dE=class extends It{constructor(n){super(n)}na(){let n=De(this,1,void 0,void 0,M1);return n??dr()}},fE=class extends It{constructor(n){super(n)}},f_=[1,2],pE=Bs(class extends It{constructor(n){super(n)}},[0,on,[0,f_,Re,[0,op],Re,[0,Q1],Ke,_e],Fs]),ap=class extends It{constructor(n){super(n)}},p_=[0,_e,Ke,Xe,yn,-1],_g=class extends It{constructor(n){super(n)}},mE=[0,Ue,-1],yg=class extends It{constructor(n){super(n)}},Cl=[1,2,3,4,5,6],kl=class extends It{constructor(n){super(n)}g(){return De(this,1,void 0,void 0,M1)!=null}l(){return hn(De(this,2))!=null}},ze=class extends It{constructor(n){super(n)}g(){return h1(De(this,2))??!1}},m_=[0,Q1,_e,[0,Ke,Fs,-1],[0,tE,Fs]],qe=[0,m_,Ue,[0,Cl,Re,r_,Re,e_,Re,t_,Re,s_,Re,i_,Re,n_],xn],rh=class extends It{constructor(n){super(n)}},cp=[0,qe,Xe,-1,Ke],gE=Wi(502141897,rh);tn[502141897]=cp;var _E=Bs(class extends It{constructor(n){super(n)}},[0,[0,xn,-1,KS,eE],lE]),g_=class extends It{constructor(n){super(n)}},__=class extends It{constructor(n){super(n)}},yf=[0,qe,Xe,[0,qe],Ue],yE=Wi(508968150,__);tn[508968150]=[0,qe,cp,yf,Xe,[0,[0,m_]]],tn[508968149]=yf;var fo=class extends It{constructor(n){super(n)}l(){return ae(this,ap,2)}g(){ge(this,2)}},y_=[0,qe,p_];tn[478825465]=y_;var xE=class extends It{constructor(n){super(n)}},x_=class extends It{constructor(n){super(n)}},lp=class extends It{constructor(n){super(n)}},hp=class extends It{constructor(n){super(n)}},v_=class extends It{constructor(n){super(n)}},xg=[0,qe,[0,qe],y_,-1],M_=[0,qe,Xe,Ke],up=[0,qe,Xe],b_=[0,qe,M_,up,Xe],vE=Wi(479097054,v_);tn[479097054]=[0,qe,b_,xg],tn[463370452]=xg,tn[464864288]=M_;var ME=Wi(462713202,hp);tn[462713202]=b_,tn[474472470]=up;var bE=class extends It{constructor(n){super(n)}},S_=class extends It{constructor(n){super(n)}},E_=class extends It{constructor(n){super(n)}},w_=class extends It{constructor(n){super(n)}},dp=[0,qe,Xe,-1,Ke],xf=[0,qe,Xe,Ue];w_.prototype.g=ih([0,qe,up,[0,qe],cp,yf,dp,xf]);var T_=class extends It{constructor(n){super(n)}},SE=Wi(456383383,T_);tn[456383383]=[0,qe,p_];var A_=class extends It{constructor(n){super(n)}},EE=Wi(476348187,A_);tn[476348187]=[0,qe,mE];var R_=class extends It{constructor(n){super(n)}},vg=class extends It{constructor(n){super(n)}},C_=[0,xn,-1],wE=Wi(458105876,class extends It{constructor(n){super(n)}g(){let n;var t=this.v;let e=0|t[Ct];return n=Gn(this,e),t=(function(i,s,r,o){var a=vg;!o&&Uo(i)&&(r=0|(s=i.v)[Ct]);var c=us(s,2);if(i=!1,c==null){if(o)return tg();c=[]}else if(c.constructor===hs){if(!(2&c.J)||o)return c;c=c.V()}else Array.isArray(c)?i=!!(2&(0|c[Ct])):c=[];if(o){if(!c.length)return tg();i||(i=!0,Ha(c))}else i&&(i=!1,Na(c),c=b1(c));return!i&&32&r&&za(c,32),r=Qe(s,r,2,o=new hs(c,a,RS,void 0)),i||gr(s,r),o})(this,t,e,n),!n&&vg&&(t.ra=!0),t}});tn[458105876]=[0,C_,JS,[!0,Fs,[0,_e,-1,yn]],[0,qa,Ue,xn]];var fp=class extends It{constructor(n){super(n)}},I_=Wi(458105758,fp);tn[458105758]=[0,qe,_e,C_];var of=class extends It{constructor(n){super(n)}},Mg=[0,QS,-1,ur],TE=class extends It{constructor(n){super(n)}},P_=class extends It{constructor(n){super(n)}},vf=[1,2];P_.prototype.g=ih([0,vf,Re,Mg,Re,[0,on,Mg]]);var L_=class extends It{constructor(n){super(n)}},AE=Wi(443442058,L_);tn[443442058]=[0,qe,_e,Ke,Xe,yn,-1,Ue,Xe],tn[514774813]=dp;var D_=class extends It{constructor(n){super(n)}},RE=Wi(516587230,D_);function Mf(n,t){return t=t?t.clone():new ap,n.displayNamesLocale!==void 0?ge(t,1,Wa(n.displayNamesLocale)):n.displayNamesLocale===void 0&&ge(t,1),n.maxResults!==void 0?fs(t,2,n.maxResults):"maxResults"in n&&ge(t,2),n.scoreThreshold!==void 0?Ut(t,3,n.scoreThreshold):"scoreThreshold"in n&&ge(t,3),n.categoryAllowlist!==void 0?Nl(t,4,n.categoryAllowlist):"categoryAllowlist"in n&&ge(t,4),n.categoryDenylist!==void 0?Nl(t,5,n.categoryDenylist):"categoryDenylist"in n&&ge(t,5),t}function U_(n){let t=Number(n);return Number.isSafeInteger(t)?t:String(n)}function pp(n,t=-1,e=""){return{categories:n.map((i=>({index:si(i,1)??0??-1,score:He(i,2)??0,categoryName:hn(De(i,3))??""??"",displayName:hn(De(i,4))??""??""}))),headIndex:t,headName:e}}function CE(n){let t={classifications:ds(n,hE,1).map((e=>pp(ae(e,a_,4)?.g()??[],si(e,2)??0,hn(De(e,3))??"")))};return(function(e){return e==null?e:typeof e=="bigint"?(df(e)?e=Number(e):(e=Va(64,e),e=df(e)?Number(e):String(e)),e):Ga(e)?typeof e=="number"?Nf(e):f1(e):void 0})(De(n,2,void 0,void 0,Dl))!=null&&(t.timestampMs=U_(De(n,2,void 0,void 0,Dl)??x1)),t}function N_(n){var t=or(n,3,Bi,rr()),e=or(n,2,Lo,rr()),i=or(n,1,hn,rr()),s=or(n,9,hn,rr());let r={categories:[],keypoints:[]};for(let o=0;o<t.length;o++)r.categories.push({score:t[o],index:e[o]??-1,categoryName:i[o]??"",displayName:s[o]??""});if((t=ae(n,rf,4)?.l())&&(r.boundingBox={originX:si(t,1,Ps)??0,originY:si(t,2,Ps)??0,width:si(t,3,Ps)??0,height:si(t,4,Ps)??0,angle:0}),ae(n,rf,4)?.g().length)for(let o of ae(n,rf,4).g())r.keypoints.push({x:De(o,1,void 0,Ps,Bi)??0,y:De(o,2,void 0,Ps,Bi)??0,score:De(o,4,void 0,Ps,Bi)??0,label:hn(De(o,3,void 0,Ps))??""});return r}function oh(n){let t=[];for(let e of ds(n,u_,1))t.push({x:He(e,1)??0,y:He(e,2)??0,z:He(e,3)??0,visibility:He(e,4)??0});return t}function Ua(n){let t=[];for(let e of ds(n,h_,1))t.push({x:He(e,1)??0,y:He(e,2)??0,z:He(e,3)??0,visibility:He(e,4)??0});return t}function bg(n){return Array.from(n,(t=>t>127?t-256:t))}function Sg(n,t){if(n.length!==t.length)throw Error(`Cannot compute cosine similarity between embeddings of different sizes (${n.length} vs. ${t.length}).`);let e=0,i=0,s=0;for(let r=0;r<n.length;r++)e+=n[r]*t[r],i+=n[r]*n[r],s+=t[r]*t[r];if(i<=0||s<=0)throw Error("Cannot compute cosine similarity on embedding with 0 norm.");return e/Math.sqrt(i*s)}var El;tn[516587230]=[0,qe,dp,xf,Xe],tn[518928384]=xf;var IE=new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,10,1,8,0,65,0,253,15,253,98,11]);async function F_(n){if(n)return!0;if(El===void 0)try{await WebAssembly.instantiate(IE),El=!0}catch{El=!1}return El}async function wl(n,t,e){return{wasmLoaderPath:`${t}/${n}_${e=`wasm${e?"_module":""}${await F_(e)?"":"_nosimd"}_internal`}.js`,wasmBinaryPath:`${t}/${n}_${e}.wasm`}}var sr=class{};function O_(){var n=navigator;return typeof OffscreenCanvas<"u"&&(!(function(t=navigator){return(t=t.userAgent).includes("Safari")&&!t.includes("Chrome")})(n)||!!((n=n.userAgent.match(/Version\/([\d]+).*Safari/))&&n.length>=1&&Number(n[1])>=17))}async function Eg(n){if(typeof importScripts!="function"){let t=document.createElement("script");return t.src=n.toString(),t.crossOrigin="anonymous",new Promise(((e,i)=>{t.addEventListener("load",(()=>{e()}),!1),t.addEventListener("error",(s=>{i(s)}),!1),document.body.appendChild(t)}))}try{importScripts(n.toString())}catch(t){if(!(t instanceof TypeError))throw t;{let e=self.import;e?await e(n.toString()):await import(n.toString())}}}function B_(n){return n.videoWidth!==void 0?[n.videoWidth,n.videoHeight]:n.naturalWidth!==void 0?[n.naturalWidth,n.naturalHeight]:n.displayWidth!==void 0?[n.displayWidth,n.displayHeight]:[n.width,n.height]}function Lt(n,t,e){n.m||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target"),e(t=n.i.stringToNewUTF8(t)),n.i._free(t)}function wg(n,t,e){if(!n.i.canvas)throw Error("No OpenGL canvas configured.");if(e?n.i._bindTextureToStream(e):n.i._bindTextureToCanvas(),!(e=n.i.canvas.getContext("webgl2")||n.i.canvas.getContext("webgl")))throw Error("Failed to obtain WebGL context from the provided canvas. `getContext()` should only be invoked with `webgl` or `webgl2`.");n.i.gpuOriginForWebTexturesIsBottomLeft&&e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!0),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,t),n.i.gpuOriginForWebTexturesIsBottomLeft&&e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1);let[i,s]=B_(t);return!n.l||i===n.i.canvas.width&&s===n.i.canvas.height||(n.i.canvas.width=i,n.i.canvas.height=s),[i,s]}function Tg(n,t,e){n.m||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target");let i=new Uint32Array(t.length);for(let s=0;s<t.length;s++)i[s]=n.i.stringToNewUTF8(t[s]);t=n.i._malloc(4*i.length),n.i.HEAPU32.set(i,t>>2),e(t);for(let s of i)n.i._free(s);n.i._free(t)}function Ni(n,t,e){n.i.simpleListeners=n.i.simpleListeners||{},n.i.simpleListeners[t]=e}function Ls(n,t,e){let i=[];n.i.simpleListeners=n.i.simpleListeners||{},n.i.simpleListeners[t]=(s,r,o)=>{r?(e(i,o),i=[]):i.push(s)}}sr.forVisionTasks=function(n,t=!1){return wl("vision",n??Sl``,t)},sr.forTextTasks=function(n,t=!1){return wl("text",n??Sl``,t)},sr.forGenAiTasks=function(n,t=!1){return wl("genai",n??Sl``,t)},sr.forAudioTasks=function(n,t=!1){return wl("audio",n??Sl``,t)},sr.isSimdSupported=function(n=!1){return F_(n)};async function PE(n,t,e,i){return n=await(async(s,r,o,a,c)=>{if(r&&await Eg(r),!self.ModuleFactory||o&&(await Eg(o),!self.ModuleFactory))throw Error("ModuleFactory not set.");return self.Module&&c&&((r=self.Module).locateFile=c.locateFile,c.mainScriptUrlOrBlob&&(r.mainScriptUrlOrBlob=c.mainScriptUrlOrBlob)),c=await self.ModuleFactory(self.Module||c),self.ModuleFactory=self.Module=void 0,new s(c,a)})(n,e.wasmLoaderPath,e.assetLoaderPath,t,{locateFile:s=>s.endsWith(".wasm")?e.wasmBinaryPath.toString():e.assetBinaryPath&&s.endsWith(".data")?e.assetBinaryPath.toString():s}),await n.o(i),n}function af(n,t){let e=ae(n.baseOptions,kl,1)||new kl;typeof t=="string"?(ge(e,2,Wa(t)),ge(e,1)):t instanceof Uint8Array&&(ge(e,1,Pf(t,!1)),ge(e,2)),Ot(n.baseOptions,0,1,e)}function Ag(n){try{let t=n.H.length;if(t===1)throw Error(n.H[0].message);if(t>1)throw Error("Encountered multiple errors: "+n.H.map((e=>e.message)).join(", "))}finally{n.H=[]}}function Mt(n,t){n.C=Math.max(n.C,t)}function ah(n,t){n.B=new Ln,Wn(n.B,2,"PassThroughCalculator"),Ce(n.B,"free_memory"),ne(n.B,"free_memory_unused_out"),Ne(t,"free_memory"),oi(t,n.B)}function wo(n,t){Ce(n.B,t),ne(n.B,t+"_unused_out")}function ch(n){n.g.addBoolToStream(!0,"free_memory",n.C)}var bf=class{constructor(n){this.g=n,this.H=[],this.C=0,this.g.setAutoRenderToScreen(!1)}l(n,t=!0){if(t){let e=n.baseOptions||{};if(n.baseOptions?.modelAssetBuffer&&n.baseOptions?.modelAssetPath)throw Error("Cannot set both baseOptions.modelAssetPath and baseOptions.modelAssetBuffer");if(!(ae(this.baseOptions,kl,1)?.g()||ae(this.baseOptions,kl,1)?.l()||n.baseOptions?.modelAssetBuffer||n.baseOptions?.modelAssetPath))throw Error("Either baseOptions.modelAssetPath or baseOptions.modelAssetBuffer must be set");if((function(i,s){let r=ae(i.baseOptions,yg,3);if(!r){var o=r=new yg,a=new dg;La(o,4,Cl,a)}"delegate"in s&&(s.delegate==="GPU"?(s=r,o=new iE,La(s,2,Cl,o)):(s=r,o=new dg,La(s,4,Cl,o))),Ot(i.baseOptions,0,3,r)})(this,e),e.modelAssetPath)return fetch(e.modelAssetPath.toString()).then((i=>{if(i.ok)return i.arrayBuffer();throw Error(`Failed to fetch model: ${e.modelAssetPath} (${i.status})`)})).then((i=>{try{this.g.i.FS_unlink("/model.dat")}catch{}this.g.i.FS_createDataFile("/","model.dat",new Uint8Array(i),!0,!1,!1),af(this,"/model.dat"),this.m(),this.L()}));if(e.modelAssetBuffer instanceof Uint8Array)af(this,e.modelAssetBuffer);else if(e.modelAssetBuffer)return(async function(i){let s=[];for(var r=0;;){let{done:o,value:a}=await i.read();if(o)break;s.push(a),r+=a.length}if(s.length===0)return new Uint8Array(0);if(s.length===1)return s[0];i=new Uint8Array(r),r=0;for(let o of s)i.set(o,r),r+=o.length;return i})(e.modelAssetBuffer).then((i=>{af(this,i),this.m(),this.L()}))}return this.m(),this.L(),Promise.resolve()}L(){}ca(){let n;if(this.g.ca((t=>{n=sE(t)})),!n)throw Error("Failed to retrieve CalculatorGraphConfig");return n}setGraph(n,t){this.g.attachErrorListener(((e,i)=>{this.H.push(Error(i))})),this.g.Ja(),this.g.setGraph(n,t),this.B=void 0,Ag(this)}finishProcessing(){this.g.finishProcessing(),Ag(this)}close(){this.B=void 0,this.g.closeGraph()}};function Tn(n,t){if(!n)throw Error(`Unable to obtain required WebGL resource: ${t}`);return n}bf.prototype.close=bf.prototype.close;var Sf=class{constructor(t,e,i,s){this.g=t,this.h=e,this.m=i,this.l=s}bind(){this.g.bindVertexArray(this.h)}close(){this.g.deleteVertexArray(this.h),this.g.deleteBuffer(this.m),this.g.deleteBuffer(this.l)}};function Rg(n,t,e){let i=n.g;if(e=Tn(i.createShader(e),"Failed to create WebGL shader"),i.shaderSource(e,t),i.compileShader(e),!i.getShaderParameter(e,i.COMPILE_STATUS))throw Error(`Could not compile WebGL shader: ${i.getShaderInfoLog(e)}`);return i.attachShader(n.h,e),e}function Cg(n,t){let e=n.g,i=Tn(e.createVertexArray(),"Failed to create vertex array");e.bindVertexArray(i);let s=Tn(e.createBuffer(),"Failed to create buffer");e.bindBuffer(e.ARRAY_BUFFER,s),e.enableVertexAttribArray(n.O),e.vertexAttribPointer(n.O,2,e.FLOAT,!1,0,0),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,-1,1,1,1,1,-1]),e.STATIC_DRAW);let r=Tn(e.createBuffer(),"Failed to create buffer");return e.bindBuffer(e.ARRAY_BUFFER,r),e.enableVertexAttribArray(n.L),e.vertexAttribPointer(n.L,2,e.FLOAT,!1,0,0),e.bufferData(e.ARRAY_BUFFER,new Float32Array(t?[0,1,0,0,1,0,1,1]:[0,0,0,1,1,1,1,0]),e.STATIC_DRAW),e.bindBuffer(e.ARRAY_BUFFER,null),e.bindVertexArray(null),new Sf(e,i,s,r)}function mp(n,t){if(n.g){if(t!==n.g)throw Error("Cannot change GL context once initialized")}else n.g=t}function $a(n,t,e,i){return mp(n,t),n.h||(n.m(),n.D()),e?(n.u||(n.u=Cg(n,!0)),e=n.u):(n.A||(n.A=Cg(n,!1)),e=n.A),t.useProgram(n.h),e.bind(),n.l(),n=i(),e.g.bindVertexArray(null),n}function Os(n,t,e){return mp(n,t),n=Tn(t.createTexture(),"Failed to create texture"),t.bindTexture(t.TEXTURE_2D,n),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,e??t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,e??t.LINEAR),t.bindTexture(t.TEXTURE_2D,null),n}function lh(n,t,e){mp(n,t),n.B||(n.B=Tn(t.createFramebuffer(),"Failed to create framebuffe.")),t.bindFramebuffer(t.FRAMEBUFFER,n.B),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,e,0)}function gp(n){n.g?.bindFramebuffer(n.g.FRAMEBUFFER,null)}var Ho=class{H(){return`
  precision mediump float;
  varying vec2 vTex;
  uniform sampler2D inputTexture;
  void main() {
    gl_FragColor = texture2D(inputTexture, vTex);
  }
 `}m(){let n=this.g;if(this.h=Tn(n.createProgram(),"Failed to create WebGL program"),this.X=Rg(this,`
  attribute vec2 aVertex;
  attribute vec2 aTex;
  varying vec2 vTex;
  void main(void) {
    gl_Position = vec4(aVertex, 0.0, 1.0);
    vTex = aTex;
  }`,n.VERTEX_SHADER),this.W=Rg(this,this.H(),n.FRAGMENT_SHADER),n.linkProgram(this.h),!n.getProgramParameter(this.h,n.LINK_STATUS))throw Error(`Error during program linking: ${n.getProgramInfoLog(this.h)}`);this.O=n.getAttribLocation(this.h,"aVertex"),this.L=n.getAttribLocation(this.h,"aTex")}D(){}l(){}close(){if(this.h){let n=this.g;n.deleteProgram(this.h),n.deleteShader(this.X),n.deleteShader(this.W)}this.B&&this.g.deleteFramebuffer(this.B),this.A&&this.A.close(),this.u&&this.u.close()}},LE=class extends Ho{H(){return`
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
 `}D(){let n=this.g;n.activeTexture(n.TEXTURE1),this.C=Os(this,n,n.LINEAR),n.activeTexture(n.TEXTURE2),this.j=Os(this,n,n.NEAREST)}m(){super.m();let n=this.g;this.P=Tn(n.getUniformLocation(this.h,"backgroundTexture"),"Uniform location"),this.U=Tn(n.getUniformLocation(this.h,"colorMappingTexture"),"Uniform location"),this.M=Tn(n.getUniformLocation(this.h,"maskTexture"),"Uniform location")}l(){super.l();let n=this.g;n.uniform1i(this.M,0),n.uniform1i(this.P,1),n.uniform1i(this.U,2)}close(){this.C&&this.g.deleteTexture(this.C),this.j&&this.g.deleteTexture(this.j),super.close()}},DE=class extends Ho{H(){return`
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
 `}D(){let n=this.g;n.activeTexture(n.TEXTURE1),this.j=Os(this,n),n.activeTexture(n.TEXTURE2),this.C=Os(this,n)}m(){super.m();let n=this.g;this.M=Tn(n.getUniformLocation(this.h,"defaultTexture"),"Uniform location"),this.P=Tn(n.getUniformLocation(this.h,"overlayTexture"),"Uniform location"),this.I=Tn(n.getUniformLocation(this.h,"maskTexture"),"Uniform location")}l(){super.l();let n=this.g;n.uniform1i(this.I,0),n.uniform1i(this.M,1),n.uniform1i(this.P,2)}close(){this.j&&this.g.deleteTexture(this.j),this.C&&this.g.deleteTexture(this.C),super.close()}};function ls(n,t){switch(t){case 0:return n.g.find((e=>e instanceof Uint8Array));case 1:return n.g.find((e=>e instanceof Float32Array));case 2:return n.g.find((e=>typeof WebGLTexture<"u"&&e instanceof WebGLTexture));default:throw Error(`Type is not supported: ${t}`)}}function Ef(n){var t=ls(n,1);if(!t){if(t=ls(n,0))t=new Float32Array(t).map((i=>i/255));else{t=new Float32Array(n.width*n.height);let i=To(n);var e=_p(n);if(lh(e,i,k_(n)),"iPad Simulator;iPhone Simulator;iPod Simulator;iPad;iPhone;iPod".split(";").includes(navigator.platform)||navigator.userAgent.includes("Mac")&&"document"in self&&"ontouchend"in self.document){e=new Float32Array(n.width*n.height*4),i.readPixels(0,0,n.width,n.height,i.RGBA,i.FLOAT,e);for(let s=0,r=0;s<t.length;++s,r+=4)t[s]=e[r]}else i.readPixels(0,0,n.width,n.height,i.RED,i.FLOAT,t)}n.g.push(t)}return t}function k_(n){let t=ls(n,2);if(!t){let e=To(n);t=H_(n);let i=Ef(n),s=z_(n);e.texImage2D(e.TEXTURE_2D,0,s,n.width,n.height,0,e.RED,e.FLOAT,i),wf(n)}return t}function To(n){if(!n.canvas)throw Error("Conversion to different image formats require that a canvas is passed when initializing the image.");return n.h||(n.h=Tn(n.canvas.getContext("webgl2"),"You cannot use a canvas that is already bound to a different type of rendering context.")),n.h}function z_(n){if(n=To(n),!Tl)if(n.getExtension("EXT_color_buffer_float")&&n.getExtension("OES_texture_float_linear")&&n.getExtension("EXT_float_blend"))Tl=n.R32F;else{if(!n.getExtension("EXT_color_buffer_half_float"))throw Error("GPU does not fully support 4-channel float32 or float16 formats");Tl=n.R16F}return Tl}function _p(n){return n.l||(n.l=new Ho),n.l}function H_(n){let t=To(n);t.viewport(0,0,n.width,n.height),t.activeTexture(t.TEXTURE0);let e=ls(n,2);return e||(e=Os(_p(n),t,n.m?t.LINEAR:t.NEAREST),n.g.push(e),n.j=!0),t.bindTexture(t.TEXTURE_2D,e),e}function wf(n){n.h.bindTexture(n.h.TEXTURE_2D,null)}var Tl,Je=class{constructor(n,t,e,i,s,r,o){this.g=n,this.m=t,this.j=e,this.canvas=i,this.l=s,this.width=r,this.height=o,this.j&&--Ig===0&&console.error("You seem to be creating MPMask instances without invoking .close(). This leaks resources.")}Fa(){return!!ls(this,0)}ka(){return!!ls(this,1)}R(){return!!ls(this,2)}ja(){return(t=ls(n=this,0))||(t=Ef(n),t=new Uint8Array(t.map((e=>Math.round(255*e)))),n.g.push(t)),t;var n,t}ia(){return Ef(this)}N(){return k_(this)}clone(){let n=[];for(let t of this.g){let e;if(t instanceof Uint8Array)e=new Uint8Array(t);else if(t instanceof Float32Array)e=new Float32Array(t);else{if(!(t instanceof WebGLTexture))throw Error(`Type is not supported: ${t}`);{let i=To(this),s=_p(this);i.activeTexture(i.TEXTURE1),e=Os(s,i,this.m?i.LINEAR:i.NEAREST),i.bindTexture(i.TEXTURE_2D,e);let r=z_(this);i.texImage2D(i.TEXTURE_2D,0,r,this.width,this.height,0,i.RED,i.FLOAT,null),i.bindTexture(i.TEXTURE_2D,null),lh(s,i,e),$a(s,i,!1,(()=>{H_(this),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.drawArrays(i.TRIANGLE_FAN,0,4),wf(this)})),gp(s),wf(this)}}n.push(e)}return new Je(n,this.m,this.R(),this.canvas,this.l,this.width,this.height)}close(){this.j&&To(this).deleteTexture(ls(this,2)),Ig=-1}};Je.prototype.close=Je.prototype.close,Je.prototype.clone=Je.prototype.clone,Je.prototype.getAsWebGLTexture=Je.prototype.N,Je.prototype.getAsFloat32Array=Je.prototype.ia,Je.prototype.getAsUint8Array=Je.prototype.ja,Je.prototype.hasWebGLTexture=Je.prototype.R,Je.prototype.hasFloat32Array=Je.prototype.ka,Je.prototype.hasUint8Array=Je.prototype.Fa;var Ig=250,UE={color:"white",lineWidth:4,radius:6};function cf(n){return{...UE,fillColor:(n=n||{}).color,...n}}function cs(n,t){return n instanceof Function?n(t):n}function Pg(n,t,e){return Math.max(Math.min(t,e),Math.min(Math.max(t,e),n))}function Aa(n){if(!n.l)throw Error("CPU rendering requested but CanvasRenderingContext2D not provided.");return n.l}function ka(n){if(!n.j)throw Error("GPU rendering requested but WebGL2RenderingContext not provided.");return n.j}function Lg(n,t,e){if(t.R())e(t.N());else{let i=t.ka()?t.ia():t.ja();n.m=n.m??new Ho;let s=ka(n);e((n=new Je([i],t.m,!1,s.canvas,n.m,t.width,t.height)).N()),n.close()}}function Dg(n,t,e,i){let s=(function(a){return a.g||(a.g=new LE),a.g})(n),r=ka(n),o=Array.isArray(e)?new ImageData(new Uint8ClampedArray(e),1,1):e;$a(s,r,!0,(()=>{(function(c,h,l,d){let u=c.g;if(u.activeTexture(u.TEXTURE0),u.bindTexture(u.TEXTURE_2D,h),u.activeTexture(u.TEXTURE1),u.bindTexture(u.TEXTURE_2D,c.C),u.texImage2D(u.TEXTURE_2D,0,u.RGBA,u.RGBA,u.UNSIGNED_BYTE,l),c.I&&(function(f,m){if(f!==m)return!1;f=f.entries(),m=m.entries();for(let[_,g]of f){f=_;let p=g,M=m.next();if(M.done)return!1;let[b,y]=M.value;if(f!==b||p[0]!==y[0]||p[1]!==y[1]||p[2]!==y[2]||p[3]!==y[3])return!1}return!!m.next().done})(c.I,d))u.activeTexture(u.TEXTURE2),u.bindTexture(u.TEXTURE_2D,c.j);else{c.I=d;let f=Array(1024).fill(0);d.forEach(((m,_)=>{if(m.length!==4)throw Error(`Color at index ${_} is not a four-channel value.`);f[4*_]=m[0],f[4*_+1]=m[1],f[4*_+2]=m[2],f[4*_+3]=m[3]})),u.activeTexture(u.TEXTURE2),u.bindTexture(u.TEXTURE_2D,c.j),u.texImage2D(u.TEXTURE_2D,0,u.RGBA,256,1,0,u.RGBA,u.UNSIGNED_BYTE,new Uint8Array(f))}})(s,t,o,i),r.clearColor(0,0,0,0),r.clear(r.COLOR_BUFFER_BIT),r.drawArrays(r.TRIANGLE_FAN,0,4);let a=s.g;a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,null),a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,null),a.activeTexture(a.TEXTURE2),a.bindTexture(a.TEXTURE_2D,null)}))}function Ug(n,t,e,i){let s=ka(n),r=(function(c){return c.h||(c.h=new DE),c.h})(n),o=Array.isArray(e)?new ImageData(new Uint8ClampedArray(e),1,1):e,a=Array.isArray(i)?new ImageData(new Uint8ClampedArray(i),1,1):i;$a(r,s,!0,(()=>{var c=r.g;c.activeTexture(c.TEXTURE0),c.bindTexture(c.TEXTURE_2D,t),c.activeTexture(c.TEXTURE1),c.bindTexture(c.TEXTURE_2D,r.j),c.texImage2D(c.TEXTURE_2D,0,c.RGBA,c.RGBA,c.UNSIGNED_BYTE,o),c.activeTexture(c.TEXTURE2),c.bindTexture(c.TEXTURE_2D,r.C),c.texImage2D(c.TEXTURE_2D,0,c.RGBA,c.RGBA,c.UNSIGNED_BYTE,a),s.clearColor(0,0,0,0),s.clear(s.COLOR_BUFFER_BIT),s.drawArrays(s.TRIANGLE_FAN,0,4),s.bindTexture(s.TEXTURE_2D,null),(c=r.g).activeTexture(c.TEXTURE0),c.bindTexture(c.TEXTURE_2D,null),c.activeTexture(c.TEXTURE1),c.bindTexture(c.TEXTURE_2D,null),c.activeTexture(c.TEXTURE2),c.bindTexture(c.TEXTURE_2D,null)}))}var In=class{constructor(n,t){typeof CanvasRenderingContext2D<"u"&&n instanceof CanvasRenderingContext2D||n instanceof OffscreenCanvasRenderingContext2D?(this.l=n,this.j=t):this.j=n}ya(n,t){if(n){var e=Aa(this);t=cf(t),e.save();var i=e.canvas,s=0;for(let r of n)e.fillStyle=cs(t.fillColor,{index:s,from:r}),e.strokeStyle=cs(t.color,{index:s,from:r}),e.lineWidth=cs(t.lineWidth,{index:s,from:r}),(n=new Path2D).arc(r.x*i.width,r.y*i.height,cs(t.radius,{index:s,from:r}),0,2*Math.PI),e.fill(n),e.stroke(n),++s;e.restore()}}xa(n,t,e){if(n&&t){var i=Aa(this);e=cf(e),i.save();var s=i.canvas,r=0;for(let o of t){i.beginPath(),t=n[o.start];let a=n[o.end];t&&a&&(i.strokeStyle=cs(e.color,{index:r,from:t,to:a}),i.lineWidth=cs(e.lineWidth,{index:r,from:t,to:a}),i.moveTo(t.x*s.width,t.y*s.height),i.lineTo(a.x*s.width,a.y*s.height)),++r,i.stroke()}i.restore()}}ua(n,t){let e=Aa(this);t=cf(t),e.save(),e.beginPath(),e.lineWidth=cs(t.lineWidth,{}),e.strokeStyle=cs(t.color,{}),e.fillStyle=cs(t.fillColor,{}),e.moveTo(n.originX,n.originY),e.lineTo(n.originX+n.width,n.originY),e.lineTo(n.originX+n.width,n.originY+n.height),e.lineTo(n.originX,n.originY+n.height),e.lineTo(n.originX,n.originY),e.stroke(),e.fill(),e.restore()}va(n,t,e=[0,0,0,255]){this.l?(function(i,s,r,o){let a=ka(i);Lg(i,s,(c=>{Dg(i,c,r,o),(c=Aa(i)).drawImage(a.canvas,0,0,c.canvas.width,c.canvas.height)}))})(this,n,e,t):Dg(this,n.N(),e,t)}wa(n,t,e){this.l?(function(i,s,r,o){let a=ka(i);Lg(i,s,(c=>{Ug(i,c,r,o),(c=Aa(i)).drawImage(a.canvas,0,0,c.canvas.width,c.canvas.height)}))})(this,n,t,e):Ug(this,n.N(),t,e)}close(){this.g?.close(),this.g=void 0,this.h?.close(),this.h=void 0,this.m?.close(),this.m=void 0}};function Oi(n,t){switch(t){case 0:return n.g.find((e=>e instanceof ImageData));case 1:return n.g.find((e=>typeof ImageBitmap<"u"&&e instanceof ImageBitmap));case 2:return n.g.find((e=>typeof WebGLTexture<"u"&&e instanceof WebGLTexture));default:throw Error(`Type is not supported: ${t}`)}}function V_(n){var t=Oi(n,0);if(!t){t=Ao(n);let e=hh(n),i=new Uint8Array(n.width*n.height*4);lh(e,t,Il(n)),t.readPixels(0,0,n.width,n.height,t.RGBA,t.UNSIGNED_BYTE,i),gp(e),t=new ImageData(new Uint8ClampedArray(i.buffer),n.width,n.height),n.g.push(t)}return t}function Il(n){let t=Oi(n,2);if(!t){let e=Ao(n);t=Pl(n);let i=Oi(n,1)||V_(n);e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,i),Ia(n)}return t}function Ao(n){if(!n.canvas)throw Error("Conversion to different image formats require that a canvas is passed when initializing the image.");return n.h||(n.h=Tn(n.canvas.getContext("webgl2"),"You cannot use a canvas that is already bound to a different type of rendering context.")),n.h}function hh(n){return n.l||(n.l=new Ho),n.l}function Pl(n){let t=Ao(n);t.viewport(0,0,n.width,n.height),t.activeTexture(t.TEXTURE0);let e=Oi(n,2);return e||(e=Os(hh(n),t),n.g.push(e),n.m=!0),t.bindTexture(t.TEXTURE_2D,e),e}function Ia(n){n.h.bindTexture(n.h.TEXTURE_2D,null)}function Ng(n){let t=Ao(n);return $a(hh(n),t,!0,(()=>(function(e,i){let s=e.canvas;if(s.width===e.width&&s.height===e.height)return i();let r=s.width,o=s.height;return s.width=e.width,s.height=e.height,e=i(),s.width=r,s.height=o,e})(n,(()=>{if(t.bindFramebuffer(t.FRAMEBUFFER,null),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT),t.drawArrays(t.TRIANGLE_FAN,0,4),!(n.canvas instanceof OffscreenCanvas))throw Error("Conversion to ImageBitmap requires that the MediaPipe Tasks is initialized with an OffscreenCanvas");return n.canvas.transferToImageBitmap()}))))}In.prototype.close=In.prototype.close,In.prototype.drawConfidenceMask=In.prototype.wa,In.prototype.drawCategoryMask=In.prototype.va,In.prototype.drawBoundingBox=In.prototype.ua,In.prototype.drawConnectors=In.prototype.xa,In.prototype.drawLandmarks=In.prototype.ya,In.lerp=function(n,t,e,i,s){return Pg(i*(1-(n-t)/(e-t))+s*(1-(e-n)/(e-t)),i,s)},In.clamp=Pg;var ln=class{constructor(n,t,e,i,s,r,o){this.g=n,this.j=t,this.m=e,this.canvas=i,this.l=s,this.width=r,this.height=o,(this.j||this.m)&&--Fg===0&&console.error("You seem to be creating MPImage instances without invoking .close(). This leaks resources.")}Ea(){return!!Oi(this,0)}la(){return!!Oi(this,1)}R(){return!!Oi(this,2)}Ca(){return V_(this)}Ba(){var n=Oi(this,1);return n||(Il(this),Pl(this),n=Ng(this),Ia(this),this.g.push(n),this.j=!0),n}N(){return Il(this)}clone(){let n=[];for(let t of this.g){let e;if(t instanceof ImageData)e=new ImageData(t.data,this.width,this.height);else if(t instanceof WebGLTexture){let i=Ao(this),s=hh(this);i.activeTexture(i.TEXTURE1),e=Os(s,i),i.bindTexture(i.TEXTURE_2D,e),i.texImage2D(i.TEXTURE_2D,0,i.RGBA,this.width,this.height,0,i.RGBA,i.UNSIGNED_BYTE,null),i.bindTexture(i.TEXTURE_2D,null),lh(s,i,e),$a(s,i,!1,(()=>{Pl(this),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.drawArrays(i.TRIANGLE_FAN,0,4),Ia(this)})),gp(s),Ia(this)}else{if(!(t instanceof ImageBitmap))throw Error(`Type is not supported: ${t}`);Il(this),Pl(this),e=Ng(this),Ia(this)}n.push(e)}return new ln(n,this.la(),this.R(),this.canvas,this.l,this.width,this.height)}close(){this.j&&Oi(this,1).close(),this.m&&Ao(this).deleteTexture(Oi(this,2)),Fg=-1}};ln.prototype.close=ln.prototype.close,ln.prototype.clone=ln.prototype.clone,ln.prototype.getAsWebGLTexture=ln.prototype.N,ln.prototype.getAsImageBitmap=ln.prototype.Ba,ln.prototype.getAsImageData=ln.prototype.Ca,ln.prototype.hasWebGLTexture=ln.prototype.R,ln.prototype.hasImageBitmap=ln.prototype.la,ln.prototype.hasImageData=ln.prototype.Ea;var Fg=250;function Mi(...n){return n.map((([t,e])=>({start:t,end:e})))}var NE=(function(n){return class extends n{Ja(){this.i._registerModelResourcesGraphService()}}})((Og=class{constructor(n,t){this.l=!0,this.i=n,this.g=null,this.h=0,this.m=typeof this.i._addIntToInputStream=="function",t!==void 0?this.i.canvas=t:O_()?this.i.canvas=new OffscreenCanvas(1,1):(console.warn("OffscreenCanvas not supported and GraphRunner constructor glCanvas parameter is undefined. Creating backup canvas."),this.i.canvas=document.createElement("canvas"))}async initializeGraph(n){let t=await(await fetch(n)).arrayBuffer();n=!(n.endsWith(".pbtxt")||n.endsWith(".textproto")),this.setGraph(new Uint8Array(t),n)}setGraphFromString(n){this.setGraph(new TextEncoder().encode(n),!1)}setGraph(n,t){let e=n.length,i=this.i._malloc(e);this.i.HEAPU8.set(n,i),t?this.i._changeBinaryGraph(e,i):this.i._changeTextGraph(e,i),this.i._free(i)}configureAudio(n,t,e,i,s){this.i._configureAudio||console.warn('Attempting to use configureAudio without support for input audio. Is build dep ":gl_graph_runner_audio" missing?'),Lt(this,i||"input_audio",(r=>{Lt(this,s=s||"audio_header",(o=>{this.i._configureAudio(r,o,n,t??0,e)}))}))}setAutoResizeCanvas(n){this.l=n}setAutoRenderToScreen(n){this.i._setAutoRenderToScreen(n)}setGpuBufferVerticalFlip(n){this.i.gpuOriginForWebTexturesIsBottomLeft=n}ca(n){Ni(this,"__graph_config__",(t=>{n(t)})),Lt(this,"__graph_config__",(t=>{this.i._getGraphConfig(t,void 0)})),delete this.i.simpleListeners.__graph_config__}attachErrorListener(n){this.i.errorListener=n}attachEmptyPacketListener(n,t){this.i.emptyPacketListeners=this.i.emptyPacketListeners||{},this.i.emptyPacketListeners[n]=t}addAudioToStream(n,t,e){this.addAudioToStreamWithShape(n,0,0,t,e)}addAudioToStreamWithShape(n,t,e,i,s){let r=4*n.length;this.h!==r&&(this.g&&this.i._free(this.g),this.g=this.i._malloc(r),this.h=r),this.i.HEAPF32.set(n,this.g/4),Lt(this,i,(o=>{this.i._addAudioToInputStream(this.g,t,e,o,s)}))}addGpuBufferToStream(n,t,e){Lt(this,t,(i=>{let[s,r]=wg(this,n,i);this.i._addBoundTextureToStream(i,s,r,e)}))}addBoolToStream(n,t,e){Lt(this,t,(i=>{this.i._addBoolToInputStream(n,i,e)}))}addDoubleToStream(n,t,e){Lt(this,t,(i=>{this.i._addDoubleToInputStream(n,i,e)}))}addFloatToStream(n,t,e){Lt(this,t,(i=>{this.i._addFloatToInputStream(n,i,e)}))}addIntToStream(n,t,e){Lt(this,t,(i=>{this.i._addIntToInputStream(n,i,e)}))}addUintToStream(n,t,e){Lt(this,t,(i=>{this.i._addUintToInputStream(n,i,e)}))}addStringToStream(n,t,e){Lt(this,t,(i=>{Lt(this,n,(s=>{this.i._addStringToInputStream(s,i,e)}))}))}addStringRecordToStream(n,t,e){Lt(this,t,(i=>{Tg(this,Object.keys(n),(s=>{Tg(this,Object.values(n),(r=>{this.i._addFlatHashMapToInputStream(s,r,Object.keys(n).length,i,e)}))}))}))}addProtoToStream(n,t,e,i){Lt(this,e,(s=>{Lt(this,t,(r=>{let o=this.i._malloc(n.length);this.i.HEAPU8.set(n,o),this.i._addProtoToInputStream(o,n.length,r,s,i),this.i._free(o)}))}))}addEmptyPacketToStream(n,t){Lt(this,n,(e=>{this.i._addEmptyPacketToInputStream(e,t)}))}addBoolVectorToStream(n,t,e){Lt(this,t,(i=>{let s=this.i._allocateBoolVector(n.length);if(!s)throw Error("Unable to allocate new bool vector on heap.");for(let r of n)this.i._addBoolVectorEntry(s,r);this.i._addBoolVectorToInputStream(s,i,e)}))}addDoubleVectorToStream(n,t,e){Lt(this,t,(i=>{let s=this.i._allocateDoubleVector(n.length);if(!s)throw Error("Unable to allocate new double vector on heap.");for(let r of n)this.i._addDoubleVectorEntry(s,r);this.i._addDoubleVectorToInputStream(s,i,e)}))}addFloatVectorToStream(n,t,e){Lt(this,t,(i=>{let s=this.i._allocateFloatVector(n.length);if(!s)throw Error("Unable to allocate new float vector on heap.");for(let r of n)this.i._addFloatVectorEntry(s,r);this.i._addFloatVectorToInputStream(s,i,e)}))}addIntVectorToStream(n,t,e){Lt(this,t,(i=>{let s=this.i._allocateIntVector(n.length);if(!s)throw Error("Unable to allocate new int vector on heap.");for(let r of n)this.i._addIntVectorEntry(s,r);this.i._addIntVectorToInputStream(s,i,e)}))}addUintVectorToStream(n,t,e){Lt(this,t,(i=>{let s=this.i._allocateUintVector(n.length);if(!s)throw Error("Unable to allocate new unsigned int vector on heap.");for(let r of n)this.i._addUintVectorEntry(s,r);this.i._addUintVectorToInputStream(s,i,e)}))}addStringVectorToStream(n,t,e){Lt(this,t,(i=>{let s=this.i._allocateStringVector(n.length);if(!s)throw Error("Unable to allocate new string vector on heap.");for(let r of n)Lt(this,r,(o=>{this.i._addStringVectorEntry(s,o)}));this.i._addStringVectorToInputStream(s,i,e)}))}addBoolToInputSidePacket(n,t){Lt(this,t,(e=>{this.i._addBoolToInputSidePacket(n,e)}))}addDoubleToInputSidePacket(n,t){Lt(this,t,(e=>{this.i._addDoubleToInputSidePacket(n,e)}))}addFloatToInputSidePacket(n,t){Lt(this,t,(e=>{this.i._addFloatToInputSidePacket(n,e)}))}addIntToInputSidePacket(n,t){Lt(this,t,(e=>{this.i._addIntToInputSidePacket(n,e)}))}addUintToInputSidePacket(n,t){Lt(this,t,(e=>{this.i._addUintToInputSidePacket(n,e)}))}addStringToInputSidePacket(n,t){Lt(this,t,(e=>{Lt(this,n,(i=>{this.i._addStringToInputSidePacket(i,e)}))}))}addProtoToInputSidePacket(n,t,e){Lt(this,e,(i=>{Lt(this,t,(s=>{let r=this.i._malloc(n.length);this.i.HEAPU8.set(n,r),this.i._addProtoToInputSidePacket(r,n.length,s,i),this.i._free(r)}))}))}addBoolVectorToInputSidePacket(n,t){Lt(this,t,(e=>{let i=this.i._allocateBoolVector(n.length);if(!i)throw Error("Unable to allocate new bool vector on heap.");for(let s of n)this.i._addBoolVectorEntry(i,s);this.i._addBoolVectorToInputSidePacket(i,e)}))}addDoubleVectorToInputSidePacket(n,t){Lt(this,t,(e=>{let i=this.i._allocateDoubleVector(n.length);if(!i)throw Error("Unable to allocate new double vector on heap.");for(let s of n)this.i._addDoubleVectorEntry(i,s);this.i._addDoubleVectorToInputSidePacket(i,e)}))}addFloatVectorToInputSidePacket(n,t){Lt(this,t,(e=>{let i=this.i._allocateFloatVector(n.length);if(!i)throw Error("Unable to allocate new float vector on heap.");for(let s of n)this.i._addFloatVectorEntry(i,s);this.i._addFloatVectorToInputSidePacket(i,e)}))}addIntVectorToInputSidePacket(n,t){Lt(this,t,(e=>{let i=this.i._allocateIntVector(n.length);if(!i)throw Error("Unable to allocate new int vector on heap.");for(let s of n)this.i._addIntVectorEntry(i,s);this.i._addIntVectorToInputSidePacket(i,e)}))}addUintVectorToInputSidePacket(n,t){Lt(this,t,(e=>{let i=this.i._allocateUintVector(n.length);if(!i)throw Error("Unable to allocate new unsigned int vector on heap.");for(let s of n)this.i._addUintVectorEntry(i,s);this.i._addUintVectorToInputSidePacket(i,e)}))}addStringVectorToInputSidePacket(n,t){Lt(this,t,(e=>{let i=this.i._allocateStringVector(n.length);if(!i)throw Error("Unable to allocate new string vector on heap.");for(let s of n)Lt(this,s,(r=>{this.i._addStringVectorEntry(i,r)}));this.i._addStringVectorToInputSidePacket(i,e)}))}attachBoolListener(n,t){Ni(this,n,t),Lt(this,n,(e=>{this.i._attachBoolListener(e)}))}attachBoolVectorListener(n,t){Ls(this,n,t),Lt(this,n,(e=>{this.i._attachBoolVectorListener(e)}))}attachIntListener(n,t){Ni(this,n,t),Lt(this,n,(e=>{this.i._attachIntListener(e)}))}attachIntVectorListener(n,t){Ls(this,n,t),Lt(this,n,(e=>{this.i._attachIntVectorListener(e)}))}attachUintListener(n,t){Ni(this,n,t),Lt(this,n,(e=>{this.i._attachUintListener(e)}))}attachUintVectorListener(n,t){Ls(this,n,t),Lt(this,n,(e=>{this.i._attachUintVectorListener(e)}))}attachDoubleListener(n,t){Ni(this,n,t),Lt(this,n,(e=>{this.i._attachDoubleListener(e)}))}attachDoubleVectorListener(n,t){Ls(this,n,t),Lt(this,n,(e=>{this.i._attachDoubleVectorListener(e)}))}attachFloatListener(n,t){Ni(this,n,t),Lt(this,n,(e=>{this.i._attachFloatListener(e)}))}attachFloatVectorListener(n,t){Ls(this,n,t),Lt(this,n,(e=>{this.i._attachFloatVectorListener(e)}))}attachStringListener(n,t){Ni(this,n,t),Lt(this,n,(e=>{this.i._attachStringListener(e)}))}attachStringVectorListener(n,t){Ls(this,n,t),Lt(this,n,(e=>{this.i._attachStringVectorListener(e)}))}attachProtoListener(n,t,e){Ni(this,n,t),Lt(this,n,(i=>{this.i._attachProtoListener(i,e||!1)}))}attachProtoVectorListener(n,t,e){Ls(this,n,t),Lt(this,n,(i=>{this.i._attachProtoVectorListener(i,e||!1)}))}attachAudioListener(n,t,e){this.i._attachAudioListener||console.warn('Attempting to use attachAudioListener without support for output audio. Is build dep ":gl_graph_runner_audio_out" missing?'),Ni(this,n,((i,s)=>{i=new Float32Array(i.buffer,i.byteOffset,i.length/4),t(i,s)})),Lt(this,n,(i=>{this.i._attachAudioListener(i,e||!1)}))}finishProcessing(){this.i._waitUntilIdle()}closeGraph(){this.i._closeGraph(),this.i.simpleListeners=void 0,this.i.emptyPacketListeners=void 0}},class extends Og{get ga(){return this.i}pa(n,t,e){Lt(this,t,(i=>{let[s,r]=wg(this,n,i);this.ga._addBoundTextureAsImageToStream(i,s,r,e)}))}Z(n,t){Ni(this,n,t),Lt(this,n,(e=>{this.ga._attachImageListener(e)}))}aa(n,t){Ls(this,n,t),Lt(this,n,(e=>{this.ga._attachImageVectorListener(e)}))}})),Og,bi=class extends NE{};async function re(n,t,e){return(async function(i,s,r,o){return PE(i,s,r,o)})(n,e.canvas??(O_()?void 0:document.createElement("canvas")),t,e)}function G_(n,t,e,i){if(n.U){let r=new d_;if(e?.regionOfInterest){if(!n.oa)throw Error("This task doesn't support region-of-interest.");var s=e.regionOfInterest;if(s.left>=s.right||s.top>=s.bottom)throw Error("Expected RectF with left < right and top < bottom.");if(s.left<0||s.top<0||s.right>1||s.bottom>1)throw Error("Expected RectF values to be in [0,1].");Ut(r,1,(s.left+s.right)/2),Ut(r,2,(s.top+s.bottom)/2),Ut(r,4,s.right-s.left),Ut(r,3,s.bottom-s.top)}else Ut(r,1,.5),Ut(r,2,.5),Ut(r,4,1),Ut(r,3,1);if(e?.rotationDegrees){if(e?.rotationDegrees%90!=0)throw Error("Expected rotation to be a multiple of 90\xB0.");if(Ut(r,5,-Math.PI*e.rotationDegrees/180),e?.rotationDegrees%180!=0){let[o,a]=B_(t);e=He(r,3)*a/o,s=He(r,4)*o/a,Ut(r,4,e),Ut(r,3,s)}}n.g.addProtoToStream(r.g(),"mediapipe.NormalizedRect",n.U,i)}n.g.pa(t,n.X,i??performance.now()),n.finishProcessing()}function Si(n,t,e){if(n.baseOptions?.g())throw Error("Task is not initialized with image mode. 'runningMode' must be set to 'IMAGE'.");G_(n,t,e,n.C+1)}function Xi(n,t,e,i){if(!n.baseOptions?.g())throw Error("Task is not initialized with video mode. 'runningMode' must be set to 'VIDEO'.");G_(n,t,e,i)}function Ro(n,t,e,i){var s=t.data;let r=t.width,o=r*(t=t.height);if((s instanceof Uint8Array||s instanceof Float32Array)&&s.length!==o)throw Error("Unsupported channel count: "+s.length/o);return n=new Je([s],e,!1,n.g.i.canvas,n.P,r,t),i?n.clone():n}var Xn=class extends bf{constructor(n,t,e,i){super(n),this.g=n,this.X=t,this.U=e,this.oa=i,this.P=new Ho}l(n,t=!0){if("runningMode"in n&&ge(this.baseOptions,2,Oa(!!n.runningMode&&n.runningMode!=="IMAGE")),n.canvas!==void 0&&this.g.i.canvas!==n.canvas)throw Error("You must create a new task to reset the canvas.");return super.l(n,t)}close(){this.P.close(),super.close()}};Xn.prototype.close=Xn.prototype.close;var ei=class extends Xn{constructor(n,t){super(new bi(n,t),"image_in","norm_rect_in",!1),this.j={detections:[]},Ot(n=this.h=new rh,0,1,t=new ze),Ut(this.h,2,.5),Ut(this.h,3,.3)}get baseOptions(){return ae(this.h,ze,1)}set baseOptions(n){Ot(this.h,0,1,n)}o(n){return"minDetectionConfidence"in n&&Ut(this.h,2,n.minDetectionConfidence??.5),"minSuppressionThreshold"in n&&Ut(this.h,3,n.minSuppressionThreshold??.3),this.l(n)}F(n,t){return this.j={detections:[]},Si(this,n,t),this.j}G(n,t,e){return this.j={detections:[]},Xi(this,n,e,t),this.j}m(){var n=new Yn;Ne(n,"image_in"),Ne(n,"norm_rect_in"),ce(n,"detections");let t=new qn;Gi(t,gE,this.h);let e=new Ln;Wn(e,2,"mediapipe.tasks.vision.face_detector.FaceDetectorGraph"),Ce(e,"IMAGE:image_in"),Ce(e,"NORM_RECT:norm_rect_in"),ne(e,"DETECTIONS:detections"),e.o(t),oi(n,e),this.g.attachProtoVectorListener("detections",((i,s)=>{for(let r of i)i=l_(r),this.j.detections.push(N_(i));Mt(this,s)})),this.g.attachEmptyPacketListener("detections",(i=>{Mt(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};ei.prototype.detectForVideo=ei.prototype.G,ei.prototype.detect=ei.prototype.F,ei.prototype.setOptions=ei.prototype.o,ei.createFromModelPath=async function(n,t){return re(ei,n,{baseOptions:{modelAssetPath:t}})},ei.createFromModelBuffer=function(n,t){return re(ei,n,{baseOptions:{modelAssetBuffer:t}})},ei.createFromOptions=function(n,t){return re(ei,n,t)};var yp=Mi([61,146],[146,91],[91,181],[181,84],[84,17],[17,314],[314,405],[405,321],[321,375],[375,291],[61,185],[185,40],[40,39],[39,37],[37,0],[0,267],[267,269],[269,270],[270,409],[409,291],[78,95],[95,88],[88,178],[178,87],[87,14],[14,317],[317,402],[402,318],[318,324],[324,308],[78,191],[191,80],[80,81],[81,82],[82,13],[13,312],[312,311],[311,310],[310,415],[415,308]),xp=Mi([263,249],[249,390],[390,373],[373,374],[374,380],[380,381],[381,382],[382,362],[263,466],[466,388],[388,387],[387,386],[386,385],[385,384],[384,398],[398,362]),vp=Mi([276,283],[283,282],[282,295],[295,285],[300,293],[293,334],[334,296],[296,336]),W_=Mi([474,475],[475,476],[476,477],[477,474]),Mp=Mi([33,7],[7,163],[163,144],[144,145],[145,153],[153,154],[154,155],[155,133],[33,246],[246,161],[161,160],[160,159],[159,158],[158,157],[157,173],[173,133]),bp=Mi([46,53],[53,52],[52,65],[65,55],[70,63],[63,105],[105,66],[66,107]),X_=Mi([469,470],[470,471],[471,472],[472,469]),Sp=Mi([10,338],[338,297],[297,332],[332,284],[284,251],[251,389],[389,356],[356,454],[454,323],[323,361],[361,288],[288,397],[397,365],[365,379],[379,378],[378,400],[400,377],[377,152],[152,148],[148,176],[176,149],[149,150],[150,136],[136,172],[172,58],[58,132],[132,93],[93,234],[234,127],[127,162],[162,21],[21,54],[54,103],[103,67],[67,109],[109,10]),q_=[...yp,...xp,...vp,...Mp,...bp,...Sp],Y_=Mi([127,34],[34,139],[139,127],[11,0],[0,37],[37,11],[232,231],[231,120],[120,232],[72,37],[37,39],[39,72],[128,121],[121,47],[47,128],[232,121],[121,128],[128,232],[104,69],[69,67],[67,104],[175,171],[171,148],[148,175],[118,50],[50,101],[101,118],[73,39],[39,40],[40,73],[9,151],[151,108],[108,9],[48,115],[115,131],[131,48],[194,204],[204,211],[211,194],[74,40],[40,185],[185,74],[80,42],[42,183],[183,80],[40,92],[92,186],[186,40],[230,229],[229,118],[118,230],[202,212],[212,214],[214,202],[83,18],[18,17],[17,83],[76,61],[61,146],[146,76],[160,29],[29,30],[30,160],[56,157],[157,173],[173,56],[106,204],[204,194],[194,106],[135,214],[214,192],[192,135],[203,165],[165,98],[98,203],[21,71],[71,68],[68,21],[51,45],[45,4],[4,51],[144,24],[24,23],[23,144],[77,146],[146,91],[91,77],[205,50],[50,187],[187,205],[201,200],[200,18],[18,201],[91,106],[106,182],[182,91],[90,91],[91,181],[181,90],[85,84],[84,17],[17,85],[206,203],[203,36],[36,206],[148,171],[171,140],[140,148],[92,40],[40,39],[39,92],[193,189],[189,244],[244,193],[159,158],[158,28],[28,159],[247,246],[246,161],[161,247],[236,3],[3,196],[196,236],[54,68],[68,104],[104,54],[193,168],[168,8],[8,193],[117,228],[228,31],[31,117],[189,193],[193,55],[55,189],[98,97],[97,99],[99,98],[126,47],[47,100],[100,126],[166,79],[79,218],[218,166],[155,154],[154,26],[26,155],[209,49],[49,131],[131,209],[135,136],[136,150],[150,135],[47,126],[126,217],[217,47],[223,52],[52,53],[53,223],[45,51],[51,134],[134,45],[211,170],[170,140],[140,211],[67,69],[69,108],[108,67],[43,106],[106,91],[91,43],[230,119],[119,120],[120,230],[226,130],[130,247],[247,226],[63,53],[53,52],[52,63],[238,20],[20,242],[242,238],[46,70],[70,156],[156,46],[78,62],[62,96],[96,78],[46,53],[53,63],[63,46],[143,34],[34,227],[227,143],[123,117],[117,111],[111,123],[44,125],[125,19],[19,44],[236,134],[134,51],[51,236],[216,206],[206,205],[205,216],[154,153],[153,22],[22,154],[39,37],[37,167],[167,39],[200,201],[201,208],[208,200],[36,142],[142,100],[100,36],[57,212],[212,202],[202,57],[20,60],[60,99],[99,20],[28,158],[158,157],[157,28],[35,226],[226,113],[113,35],[160,159],[159,27],[27,160],[204,202],[202,210],[210,204],[113,225],[225,46],[46,113],[43,202],[202,204],[204,43],[62,76],[76,77],[77,62],[137,123],[123,116],[116,137],[41,38],[38,72],[72,41],[203,129],[129,142],[142,203],[64,98],[98,240],[240,64],[49,102],[102,64],[64,49],[41,73],[73,74],[74,41],[212,216],[216,207],[207,212],[42,74],[74,184],[184,42],[169,170],[170,211],[211,169],[170,149],[149,176],[176,170],[105,66],[66,69],[69,105],[122,6],[6,168],[168,122],[123,147],[147,187],[187,123],[96,77],[77,90],[90,96],[65,55],[55,107],[107,65],[89,90],[90,180],[180,89],[101,100],[100,120],[120,101],[63,105],[105,104],[104,63],[93,137],[137,227],[227,93],[15,86],[86,85],[85,15],[129,102],[102,49],[49,129],[14,87],[87,86],[86,14],[55,8],[8,9],[9,55],[100,47],[47,121],[121,100],[145,23],[23,22],[22,145],[88,89],[89,179],[179,88],[6,122],[122,196],[196,6],[88,95],[95,96],[96,88],[138,172],[172,136],[136,138],[215,58],[58,172],[172,215],[115,48],[48,219],[219,115],[42,80],[80,81],[81,42],[195,3],[3,51],[51,195],[43,146],[146,61],[61,43],[171,175],[175,199],[199,171],[81,82],[82,38],[38,81],[53,46],[46,225],[225,53],[144,163],[163,110],[110,144],[52,65],[65,66],[66,52],[229,228],[228,117],[117,229],[34,127],[127,234],[234,34],[107,108],[108,69],[69,107],[109,108],[108,151],[151,109],[48,64],[64,235],[235,48],[62,78],[78,191],[191,62],[129,209],[209,126],[126,129],[111,35],[35,143],[143,111],[117,123],[123,50],[50,117],[222,65],[65,52],[52,222],[19,125],[125,141],[141,19],[221,55],[55,65],[65,221],[3,195],[195,197],[197,3],[25,7],[7,33],[33,25],[220,237],[237,44],[44,220],[70,71],[71,139],[139,70],[122,193],[193,245],[245,122],[247,130],[130,33],[33,247],[71,21],[21,162],[162,71],[170,169],[169,150],[150,170],[188,174],[174,196],[196,188],[216,186],[186,92],[92,216],[2,97],[97,167],[167,2],[141,125],[125,241],[241,141],[164,167],[167,37],[37,164],[72,38],[38,12],[12,72],[38,82],[82,13],[13,38],[63,68],[68,71],[71,63],[226,35],[35,111],[111,226],[101,50],[50,205],[205,101],[206,92],[92,165],[165,206],[209,198],[198,217],[217,209],[165,167],[167,97],[97,165],[220,115],[115,218],[218,220],[133,112],[112,243],[243,133],[239,238],[238,241],[241,239],[214,135],[135,169],[169,214],[190,173],[173,133],[133,190],[171,208],[208,32],[32,171],[125,44],[44,237],[237,125],[86,87],[87,178],[178,86],[85,86],[86,179],[179,85],[84,85],[85,180],[180,84],[83,84],[84,181],[181,83],[201,83],[83,182],[182,201],[137,93],[93,132],[132,137],[76,62],[62,183],[183,76],[61,76],[76,184],[184,61],[57,61],[61,185],[185,57],[212,57],[57,186],[186,212],[214,207],[207,187],[187,214],[34,143],[143,156],[156,34],[79,239],[239,237],[237,79],[123,137],[137,177],[177,123],[44,1],[1,4],[4,44],[201,194],[194,32],[32,201],[64,102],[102,129],[129,64],[213,215],[215,138],[138,213],[59,166],[166,219],[219,59],[242,99],[99,97],[97,242],[2,94],[94,141],[141,2],[75,59],[59,235],[235,75],[24,110],[110,228],[228,24],[25,130],[130,226],[226,25],[23,24],[24,229],[229,23],[22,23],[23,230],[230,22],[26,22],[22,231],[231,26],[112,26],[26,232],[232,112],[189,190],[190,243],[243,189],[221,56],[56,190],[190,221],[28,56],[56,221],[221,28],[27,28],[28,222],[222,27],[29,27],[27,223],[223,29],[30,29],[29,224],[224,30],[247,30],[30,225],[225,247],[238,79],[79,20],[20,238],[166,59],[59,75],[75,166],[60,75],[75,240],[240,60],[147,177],[177,215],[215,147],[20,79],[79,166],[166,20],[187,147],[147,213],[213,187],[112,233],[233,244],[244,112],[233,128],[128,245],[245,233],[128,114],[114,188],[188,128],[114,217],[217,174],[174,114],[131,115],[115,220],[220,131],[217,198],[198,236],[236,217],[198,131],[131,134],[134,198],[177,132],[132,58],[58,177],[143,35],[35,124],[124,143],[110,163],[163,7],[7,110],[228,110],[110,25],[25,228],[356,389],[389,368],[368,356],[11,302],[302,267],[267,11],[452,350],[350,349],[349,452],[302,303],[303,269],[269,302],[357,343],[343,277],[277,357],[452,453],[453,357],[357,452],[333,332],[332,297],[297,333],[175,152],[152,377],[377,175],[347,348],[348,330],[330,347],[303,304],[304,270],[270,303],[9,336],[336,337],[337,9],[278,279],[279,360],[360,278],[418,262],[262,431],[431,418],[304,408],[408,409],[409,304],[310,415],[415,407],[407,310],[270,409],[409,410],[410,270],[450,348],[348,347],[347,450],[422,430],[430,434],[434,422],[313,314],[314,17],[17,313],[306,307],[307,375],[375,306],[387,388],[388,260],[260,387],[286,414],[414,398],[398,286],[335,406],[406,418],[418,335],[364,367],[367,416],[416,364],[423,358],[358,327],[327,423],[251,284],[284,298],[298,251],[281,5],[5,4],[4,281],[373,374],[374,253],[253,373],[307,320],[320,321],[321,307],[425,427],[427,411],[411,425],[421,313],[313,18],[18,421],[321,405],[405,406],[406,321],[320,404],[404,405],[405,320],[315,16],[16,17],[17,315],[426,425],[425,266],[266,426],[377,400],[400,369],[369,377],[322,391],[391,269],[269,322],[417,465],[465,464],[464,417],[386,257],[257,258],[258,386],[466,260],[260,388],[388,466],[456,399],[399,419],[419,456],[284,332],[332,333],[333,284],[417,285],[285,8],[8,417],[346,340],[340,261],[261,346],[413,441],[441,285],[285,413],[327,460],[460,328],[328,327],[355,371],[371,329],[329,355],[392,439],[439,438],[438,392],[382,341],[341,256],[256,382],[429,420],[420,360],[360,429],[364,394],[394,379],[379,364],[277,343],[343,437],[437,277],[443,444],[444,283],[283,443],[275,440],[440,363],[363,275],[431,262],[262,369],[369,431],[297,338],[338,337],[337,297],[273,375],[375,321],[321,273],[450,451],[451,349],[349,450],[446,342],[342,467],[467,446],[293,334],[334,282],[282,293],[458,461],[461,462],[462,458],[276,353],[353,383],[383,276],[308,324],[324,325],[325,308],[276,300],[300,293],[293,276],[372,345],[345,447],[447,372],[352,345],[345,340],[340,352],[274,1],[1,19],[19,274],[456,248],[248,281],[281,456],[436,427],[427,425],[425,436],[381,256],[256,252],[252,381],[269,391],[391,393],[393,269],[200,199],[199,428],[428,200],[266,330],[330,329],[329,266],[287,273],[273,422],[422,287],[250,462],[462,328],[328,250],[258,286],[286,384],[384,258],[265,353],[353,342],[342,265],[387,259],[259,257],[257,387],[424,431],[431,430],[430,424],[342,353],[353,276],[276,342],[273,335],[335,424],[424,273],[292,325],[325,307],[307,292],[366,447],[447,345],[345,366],[271,303],[303,302],[302,271],[423,266],[266,371],[371,423],[294,455],[455,460],[460,294],[279,278],[278,294],[294,279],[271,272],[272,304],[304,271],[432,434],[434,427],[427,432],[272,407],[407,408],[408,272],[394,430],[430,431],[431,394],[395,369],[369,400],[400,395],[334,333],[333,299],[299,334],[351,417],[417,168],[168,351],[352,280],[280,411],[411,352],[325,319],[319,320],[320,325],[295,296],[296,336],[336,295],[319,403],[403,404],[404,319],[330,348],[348,349],[349,330],[293,298],[298,333],[333,293],[323,454],[454,447],[447,323],[15,16],[16,315],[315,15],[358,429],[429,279],[279,358],[14,15],[15,316],[316,14],[285,336],[336,9],[9,285],[329,349],[349,350],[350,329],[374,380],[380,252],[252,374],[318,402],[402,403],[403,318],[6,197],[197,419],[419,6],[318,319],[319,325],[325,318],[367,364],[364,365],[365,367],[435,367],[367,397],[397,435],[344,438],[438,439],[439,344],[272,271],[271,311],[311,272],[195,5],[5,281],[281,195],[273,287],[287,291],[291,273],[396,428],[428,199],[199,396],[311,271],[271,268],[268,311],[283,444],[444,445],[445,283],[373,254],[254,339],[339,373],[282,334],[334,296],[296,282],[449,347],[347,346],[346,449],[264,447],[447,454],[454,264],[336,296],[296,299],[299,336],[338,10],[10,151],[151,338],[278,439],[439,455],[455,278],[292,407],[407,415],[415,292],[358,371],[371,355],[355,358],[340,345],[345,372],[372,340],[346,347],[347,280],[280,346],[442,443],[443,282],[282,442],[19,94],[94,370],[370,19],[441,442],[442,295],[295,441],[248,419],[419,197],[197,248],[263,255],[255,359],[359,263],[440,275],[275,274],[274,440],[300,383],[383,368],[368,300],[351,412],[412,465],[465,351],[263,467],[467,466],[466,263],[301,368],[368,389],[389,301],[395,378],[378,379],[379,395],[412,351],[351,419],[419,412],[436,426],[426,322],[322,436],[2,164],[164,393],[393,2],[370,462],[462,461],[461,370],[164,0],[0,267],[267,164],[302,11],[11,12],[12,302],[268,12],[12,13],[13,268],[293,300],[300,301],[301,293],[446,261],[261,340],[340,446],[330,266],[266,425],[425,330],[426,423],[423,391],[391,426],[429,355],[355,437],[437,429],[391,327],[327,326],[326,391],[440,457],[457,438],[438,440],[341,382],[382,362],[362,341],[459,457],[457,461],[461,459],[434,430],[430,394],[394,434],[414,463],[463,362],[362,414],[396,369],[369,262],[262,396],[354,461],[461,457],[457,354],[316,403],[403,402],[402,316],[315,404],[404,403],[403,315],[314,405],[405,404],[404,314],[313,406],[406,405],[405,313],[421,418],[418,406],[406,421],[366,401],[401,361],[361,366],[306,408],[408,407],[407,306],[291,409],[409,408],[408,291],[287,410],[410,409],[409,287],[432,436],[436,410],[410,432],[434,416],[416,411],[411,434],[264,368],[368,383],[383,264],[309,438],[438,457],[457,309],[352,376],[376,401],[401,352],[274,275],[275,4],[4,274],[421,428],[428,262],[262,421],[294,327],[327,358],[358,294],[433,416],[416,367],[367,433],[289,455],[455,439],[439,289],[462,370],[370,326],[326,462],[2,326],[326,370],[370,2],[305,460],[460,455],[455,305],[254,449],[449,448],[448,254],[255,261],[261,446],[446,255],[253,450],[450,449],[449,253],[252,451],[451,450],[450,252],[256,452],[452,451],[451,256],[341,453],[453,452],[452,341],[413,464],[464,463],[463,413],[441,413],[413,414],[414,441],[258,442],[442,441],[441,258],[257,443],[443,442],[442,257],[259,444],[444,443],[443,259],[260,445],[445,444],[444,260],[467,342],[342,445],[445,467],[459,458],[458,250],[250,459],[289,392],[392,290],[290,289],[290,328],[328,460],[460,290],[376,433],[433,435],[435,376],[250,290],[290,392],[392,250],[411,416],[416,433],[433,411],[341,463],[463,464],[464,341],[453,464],[464,465],[465,453],[357,465],[465,412],[412,357],[343,412],[412,399],[399,343],[360,363],[363,440],[440,360],[437,399],[399,456],[456,437],[420,456],[456,363],[363,420],[401,435],[435,288],[288,401],[372,383],[383,353],[353,372],[339,255],[255,249],[249,339],[448,261],[261,255],[255,448],[133,243],[243,190],[190,133],[133,155],[155,112],[112,133],[33,246],[246,247],[247,33],[33,130],[130,25],[25,33],[398,384],[384,286],[286,398],[362,398],[398,414],[414,362],[362,463],[463,341],[341,362],[263,359],[359,467],[467,263],[263,249],[249,255],[255,263],[466,467],[467,260],[260,466],[75,60],[60,166],[166,75],[238,239],[239,79],[79,238],[162,127],[127,139],[139,162],[72,11],[11,37],[37,72],[121,232],[232,120],[120,121],[73,72],[72,39],[39,73],[114,128],[128,47],[47,114],[233,232],[232,128],[128,233],[103,104],[104,67],[67,103],[152,175],[175,148],[148,152],[119,118],[118,101],[101,119],[74,73],[73,40],[40,74],[107,9],[9,108],[108,107],[49,48],[48,131],[131,49],[32,194],[194,211],[211,32],[184,74],[74,185],[185,184],[191,80],[80,183],[183,191],[185,40],[40,186],[186,185],[119,230],[230,118],[118,119],[210,202],[202,214],[214,210],[84,83],[83,17],[17,84],[77,76],[76,146],[146,77],[161,160],[160,30],[30,161],[190,56],[56,173],[173,190],[182,106],[106,194],[194,182],[138,135],[135,192],[192,138],[129,203],[203,98],[98,129],[54,21],[21,68],[68,54],[5,51],[51,4],[4,5],[145,144],[144,23],[23,145],[90,77],[77,91],[91,90],[207,205],[205,187],[187,207],[83,201],[201,18],[18,83],[181,91],[91,182],[182,181],[180,90],[90,181],[181,180],[16,85],[85,17],[17,16],[205,206],[206,36],[36,205],[176,148],[148,140],[140,176],[165,92],[92,39],[39,165],[245,193],[193,244],[244,245],[27,159],[159,28],[28,27],[30,247],[247,161],[161,30],[174,236],[236,196],[196,174],[103,54],[54,104],[104,103],[55,193],[193,8],[8,55],[111,117],[117,31],[31,111],[221,189],[189,55],[55,221],[240,98],[98,99],[99,240],[142,126],[126,100],[100,142],[219,166],[166,218],[218,219],[112,155],[155,26],[26,112],[198,209],[209,131],[131,198],[169,135],[135,150],[150,169],[114,47],[47,217],[217,114],[224,223],[223,53],[53,224],[220,45],[45,134],[134,220],[32,211],[211,140],[140,32],[109,67],[67,108],[108,109],[146,43],[43,91],[91,146],[231,230],[230,120],[120,231],[113,226],[226,247],[247,113],[105,63],[63,52],[52,105],[241,238],[238,242],[242,241],[124,46],[46,156],[156,124],[95,78],[78,96],[96,95],[70,46],[46,63],[63,70],[116,143],[143,227],[227,116],[116,123],[123,111],[111,116],[1,44],[44,19],[19,1],[3,236],[236,51],[51,3],[207,216],[216,205],[205,207],[26,154],[154,22],[22,26],[165,39],[39,167],[167,165],[199,200],[200,208],[208,199],[101,36],[36,100],[100,101],[43,57],[57,202],[202,43],[242,20],[20,99],[99,242],[56,28],[28,157],[157,56],[124,35],[35,113],[113,124],[29,160],[160,27],[27,29],[211,204],[204,210],[210,211],[124,113],[113,46],[46,124],[106,43],[43,204],[204,106],[96,62],[62,77],[77,96],[227,137],[137,116],[116,227],[73,41],[41,72],[72,73],[36,203],[203,142],[142,36],[235,64],[64,240],[240,235],[48,49],[49,64],[64,48],[42,41],[41,74],[74,42],[214,212],[212,207],[207,214],[183,42],[42,184],[184,183],[210,169],[169,211],[211,210],[140,170],[170,176],[176,140],[104,105],[105,69],[69,104],[193,122],[122,168],[168,193],[50,123],[123,187],[187,50],[89,96],[96,90],[90,89],[66,65],[65,107],[107,66],[179,89],[89,180],[180,179],[119,101],[101,120],[120,119],[68,63],[63,104],[104,68],[234,93],[93,227],[227,234],[16,15],[15,85],[85,16],[209,129],[129,49],[49,209],[15,14],[14,86],[86,15],[107,55],[55,9],[9,107],[120,100],[100,121],[121,120],[153,145],[145,22],[22,153],[178,88],[88,179],[179,178],[197,6],[6,196],[196,197],[89,88],[88,96],[96,89],[135,138],[138,136],[136,135],[138,215],[215,172],[172,138],[218,115],[115,219],[219,218],[41,42],[42,81],[81,41],[5,195],[195,51],[51,5],[57,43],[43,61],[61,57],[208,171],[171,199],[199,208],[41,81],[81,38],[38,41],[224,53],[53,225],[225,224],[24,144],[144,110],[110,24],[105,52],[52,66],[66,105],[118,229],[229,117],[117,118],[227,34],[34,234],[234,227],[66,107],[107,69],[69,66],[10,109],[109,151],[151,10],[219,48],[48,235],[235,219],[183,62],[62,191],[191,183],[142,129],[129,126],[126,142],[116,111],[111,143],[143,116],[118,117],[117,50],[50,118],[223,222],[222,52],[52,223],[94,19],[19,141],[141,94],[222,221],[221,65],[65,222],[196,3],[3,197],[197,196],[45,220],[220,44],[44,45],[156,70],[70,139],[139,156],[188,122],[122,245],[245,188],[139,71],[71,162],[162,139],[149,170],[170,150],[150,149],[122,188],[188,196],[196,122],[206,216],[216,92],[92,206],[164,2],[2,167],[167,164],[242,141],[141,241],[241,242],[0,164],[164,37],[37,0],[11,72],[72,12],[12,11],[12,38],[38,13],[13,12],[70,63],[63,71],[71,70],[31,226],[226,111],[111,31],[36,101],[101,205],[205,36],[203,206],[206,165],[165,203],[126,209],[209,217],[217,126],[98,165],[165,97],[97,98],[237,220],[220,218],[218,237],[237,239],[239,241],[241,237],[210,214],[214,169],[169,210],[140,171],[171,32],[32,140],[241,125],[125,237],[237,241],[179,86],[86,178],[178,179],[180,85],[85,179],[179,180],[181,84],[84,180],[180,181],[182,83],[83,181],[181,182],[194,201],[201,182],[182,194],[177,137],[137,132],[132,177],[184,76],[76,183],[183,184],[185,61],[61,184],[184,185],[186,57],[57,185],[185,186],[216,212],[212,186],[186,216],[192,214],[214,187],[187,192],[139,34],[34,156],[156,139],[218,79],[79,237],[237,218],[147,123],[123,177],[177,147],[45,44],[44,4],[4,45],[208,201],[201,32],[32,208],[98,64],[64,129],[129,98],[192,213],[213,138],[138,192],[235,59],[59,219],[219,235],[141,242],[242,97],[97,141],[97,2],[2,141],[141,97],[240,75],[75,235],[235,240],[229,24],[24,228],[228,229],[31,25],[25,226],[226,31],[230,23],[23,229],[229,230],[231,22],[22,230],[230,231],[232,26],[26,231],[231,232],[233,112],[112,232],[232,233],[244,189],[189,243],[243,244],[189,221],[221,190],[190,189],[222,28],[28,221],[221,222],[223,27],[27,222],[222,223],[224,29],[29,223],[223,224],[225,30],[30,224],[224,225],[113,247],[247,225],[225,113],[99,60],[60,240],[240,99],[213,147],[147,215],[215,213],[60,20],[20,166],[166,60],[192,187],[187,213],[213,192],[243,112],[112,244],[244,243],[244,233],[233,245],[245,244],[245,128],[128,188],[188,245],[188,114],[114,174],[174,188],[134,131],[131,220],[220,134],[174,217],[217,236],[236,174],[236,198],[198,134],[134,236],[215,177],[177,58],[58,215],[156,143],[143,124],[124,156],[25,110],[110,7],[7,25],[31,228],[228,25],[25,31],[264,356],[356,368],[368,264],[0,11],[11,267],[267,0],[451,452],[452,349],[349,451],[267,302],[302,269],[269,267],[350,357],[357,277],[277,350],[350,452],[452,357],[357,350],[299,333],[333,297],[297,299],[396,175],[175,377],[377,396],[280,347],[347,330],[330,280],[269,303],[303,270],[270,269],[151,9],[9,337],[337,151],[344,278],[278,360],[360,344],[424,418],[418,431],[431,424],[270,304],[304,409],[409,270],[272,310],[310,407],[407,272],[322,270],[270,410],[410,322],[449,450],[450,347],[347,449],[432,422],[422,434],[434,432],[18,313],[313,17],[17,18],[291,306],[306,375],[375,291],[259,387],[387,260],[260,259],[424,335],[335,418],[418,424],[434,364],[364,416],[416,434],[391,423],[423,327],[327,391],[301,251],[251,298],[298,301],[275,281],[281,4],[4,275],[254,373],[373,253],[253,254],[375,307],[307,321],[321,375],[280,425],[425,411],[411,280],[200,421],[421,18],[18,200],[335,321],[321,406],[406,335],[321,320],[320,405],[405,321],[314,315],[315,17],[17,314],[423,426],[426,266],[266,423],[396,377],[377,369],[369,396],[270,322],[322,269],[269,270],[413,417],[417,464],[464,413],[385,386],[386,258],[258,385],[248,456],[456,419],[419,248],[298,284],[284,333],[333,298],[168,417],[417,8],[8,168],[448,346],[346,261],[261,448],[417,413],[413,285],[285,417],[326,327],[327,328],[328,326],[277,355],[355,329],[329,277],[309,392],[392,438],[438,309],[381,382],[382,256],[256,381],[279,429],[429,360],[360,279],[365,364],[364,379],[379,365],[355,277],[277,437],[437,355],[282,443],[443,283],[283,282],[281,275],[275,363],[363,281],[395,431],[431,369],[369,395],[299,297],[297,337],[337,299],[335,273],[273,321],[321,335],[348,450],[450,349],[349,348],[359,446],[446,467],[467,359],[283,293],[293,282],[282,283],[250,458],[458,462],[462,250],[300,276],[276,383],[383,300],[292,308],[308,325],[325,292],[283,276],[276,293],[293,283],[264,372],[372,447],[447,264],[346,352],[352,340],[340,346],[354,274],[274,19],[19,354],[363,456],[456,281],[281,363],[426,436],[436,425],[425,426],[380,381],[381,252],[252,380],[267,269],[269,393],[393,267],[421,200],[200,428],[428,421],[371,266],[266,329],[329,371],[432,287],[287,422],[422,432],[290,250],[250,328],[328,290],[385,258],[258,384],[384,385],[446,265],[265,342],[342,446],[386,387],[387,257],[257,386],[422,424],[424,430],[430,422],[445,342],[342,276],[276,445],[422,273],[273,424],[424,422],[306,292],[292,307],[307,306],[352,366],[366,345],[345,352],[268,271],[271,302],[302,268],[358,423],[423,371],[371,358],[327,294],[294,460],[460,327],[331,279],[279,294],[294,331],[303,271],[271,304],[304,303],[436,432],[432,427],[427,436],[304,272],[272,408],[408,304],[395,394],[394,431],[431,395],[378,395],[395,400],[400,378],[296,334],[334,299],[299,296],[6,351],[351,168],[168,6],[376,352],[352,411],[411,376],[307,325],[325,320],[320,307],[285,295],[295,336],[336,285],[320,319],[319,404],[404,320],[329,330],[330,349],[349,329],[334,293],[293,333],[333,334],[366,323],[323,447],[447,366],[316,15],[15,315],[315,316],[331,358],[358,279],[279,331],[317,14],[14,316],[316,317],[8,285],[285,9],[9,8],[277,329],[329,350],[350,277],[253,374],[374,252],[252,253],[319,318],[318,403],[403,319],[351,6],[6,419],[419,351],[324,318],[318,325],[325,324],[397,367],[367,365],[365,397],[288,435],[435,397],[397,288],[278,344],[344,439],[439,278],[310,272],[272,311],[311,310],[248,195],[195,281],[281,248],[375,273],[273,291],[291,375],[175,396],[396,199],[199,175],[312,311],[311,268],[268,312],[276,283],[283,445],[445,276],[390,373],[373,339],[339,390],[295,282],[282,296],[296,295],[448,449],[449,346],[346,448],[356,264],[264,454],[454,356],[337,336],[336,299],[299,337],[337,338],[338,151],[151,337],[294,278],[278,455],[455,294],[308,292],[292,415],[415,308],[429,358],[358,355],[355,429],[265,340],[340,372],[372,265],[352,346],[346,280],[280,352],[295,442],[442,282],[282,295],[354,19],[19,370],[370,354],[285,441],[441,295],[295,285],[195,248],[248,197],[197,195],[457,440],[440,274],[274,457],[301,300],[300,368],[368,301],[417,351],[351,465],[465,417],[251,301],[301,389],[389,251],[394,395],[395,379],[379,394],[399,412],[412,419],[419,399],[410,436],[436,322],[322,410],[326,2],[2,393],[393,326],[354,370],[370,461],[461,354],[393,164],[164,267],[267,393],[268,302],[302,12],[12,268],[312,268],[268,13],[13,312],[298,293],[293,301],[301,298],[265,446],[446,340],[340,265],[280,330],[330,425],[425,280],[322,426],[426,391],[391,322],[420,429],[429,437],[437,420],[393,391],[391,326],[326,393],[344,440],[440,438],[438,344],[458,459],[459,461],[461,458],[364,434],[434,394],[394,364],[428,396],[396,262],[262,428],[274,354],[354,457],[457,274],[317,316],[316,402],[402,317],[316,315],[315,403],[403,316],[315,314],[314,404],[404,315],[314,313],[313,405],[405,314],[313,421],[421,406],[406,313],[323,366],[366,361],[361,323],[292,306],[306,407],[407,292],[306,291],[291,408],[408,306],[291,287],[287,409],[409,291],[287,432],[432,410],[410,287],[427,434],[434,411],[411,427],[372,264],[264,383],[383,372],[459,309],[309,457],[457,459],[366,352],[352,401],[401,366],[1,274],[274,4],[4,1],[418,421],[421,262],[262,418],[331,294],[294,358],[358,331],[435,433],[433,367],[367,435],[392,289],[289,439],[439,392],[328,462],[462,326],[326,328],[94,2],[2,370],[370,94],[289,305],[305,455],[455,289],[339,254],[254,448],[448,339],[359,255],[255,446],[446,359],[254,253],[253,449],[449,254],[253,252],[252,450],[450,253],[252,256],[256,451],[451,252],[256,341],[341,452],[452,256],[414,413],[413,463],[463,414],[286,441],[441,414],[414,286],[286,258],[258,441],[441,286],[258,257],[257,442],[442,258],[257,259],[259,443],[443,257],[259,260],[260,444],[444,259],[260,467],[467,445],[445,260],[309,459],[459,250],[250,309],[305,289],[289,290],[290,305],[305,290],[290,460],[460,305],[401,376],[376,435],[435,401],[309,250],[250,392],[392,309],[376,411],[411,433],[433,376],[453,341],[341,464],[464,453],[357,453],[453,465],[465,357],[343,357],[357,412],[412,343],[437,343],[343,399],[399,437],[344,360],[360,440],[440,344],[420,437],[437,456],[456,420],[360,420],[420,363],[363,360],[361,401],[401,288],[288,361],[265,372],[372,353],[353,265],[390,339],[339,249],[249,390],[339,448],[448,255],[255,339]);function Bg(n){n.j={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]}}var ke=class extends Xn{constructor(n,t){super(new bi(n,t),"image_in","norm_rect",!1),this.j={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]},this.outputFacialTransformationMatrixes=this.outputFaceBlendshapes=!1,Ot(n=this.h=new __,0,1,t=new ze),this.A=new g_,Ot(this.h,0,3,this.A),this.u=new rh,Ot(this.h,0,2,this.u),fs(this.u,4,1),Ut(this.u,2,.5),Ut(this.A,2,.5),Ut(this.h,4,.5)}get baseOptions(){return ae(this.h,ze,1)}set baseOptions(n){Ot(this.h,0,1,n)}o(n){return"numFaces"in n&&fs(this.u,4,n.numFaces??1),"minFaceDetectionConfidence"in n&&Ut(this.u,2,n.minFaceDetectionConfidence??.5),"minTrackingConfidence"in n&&Ut(this.h,4,n.minTrackingConfidence??.5),"minFacePresenceConfidence"in n&&Ut(this.A,2,n.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in n&&(this.outputFaceBlendshapes=!!n.outputFaceBlendshapes),"outputFacialTransformationMatrixes"in n&&(this.outputFacialTransformationMatrixes=!!n.outputFacialTransformationMatrixes),this.l(n)}F(n,t){return Bg(this),Si(this,n,t),this.j}G(n,t,e){return Bg(this),Xi(this,n,e,t),this.j}m(){var n=new Yn;Ne(n,"image_in"),Ne(n,"norm_rect"),ce(n,"face_landmarks");let t=new qn;Gi(t,yE,this.h);let e=new Ln;Wn(e,2,"mediapipe.tasks.vision.face_landmarker.FaceLandmarkerGraph"),Ce(e,"IMAGE:image_in"),Ce(e,"NORM_RECT:norm_rect"),ne(e,"NORM_LANDMARKS:face_landmarks"),e.o(t),oi(n,e),this.g.attachProtoVectorListener("face_landmarks",((i,s)=>{for(let r of i)i=Ya(r),this.j.faceLandmarks.push(oh(i));Mt(this,s)})),this.g.attachEmptyPacketListener("face_landmarks",(i=>{Mt(this,i)})),this.outputFaceBlendshapes&&(ce(n,"blendshapes"),ne(e,"BLENDSHAPES:blendshapes"),this.g.attachProtoVectorListener("blendshapes",((i,s)=>{if(this.outputFaceBlendshapes)for(let r of i)i=sh(r),this.j.faceBlendshapes.push(pp(i.g()??[]));Mt(this,s)})),this.g.attachEmptyPacketListener("blendshapes",(i=>{Mt(this,i)}))),this.outputFacialTransformationMatrixes&&(ce(n,"face_geometry"),ne(e,"FACE_GEOMETRY:face_geometry"),this.g.attachProtoVectorListener("face_geometry",((i,s)=>{if(this.outputFacialTransformationMatrixes)for(let r of i)(i=ae(i=_E(r),cE,2))&&this.j.facialTransformationMatrixes.push({rows:si(i,1)??0??0,columns:si(i,2)??0??0,data:or(i,3,Bi,rr()).slice()??[]});Mt(this,s)})),this.g.attachEmptyPacketListener("face_geometry",(i=>{Mt(this,i)}))),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};ke.prototype.detectForVideo=ke.prototype.G,ke.prototype.detect=ke.prototype.F,ke.prototype.setOptions=ke.prototype.o,ke.createFromModelPath=function(n,t){return re(ke,n,{baseOptions:{modelAssetPath:t}})},ke.createFromModelBuffer=function(n,t){return re(ke,n,{baseOptions:{modelAssetBuffer:t}})},ke.createFromOptions=function(n,t){return re(ke,n,t)},ke.FACE_LANDMARKS_LIPS=yp,ke.FACE_LANDMARKS_LEFT_EYE=xp,ke.FACE_LANDMARKS_LEFT_EYEBROW=vp,ke.FACE_LANDMARKS_LEFT_IRIS=W_,ke.FACE_LANDMARKS_RIGHT_EYE=Mp,ke.FACE_LANDMARKS_RIGHT_EYEBROW=bp,ke.FACE_LANDMARKS_RIGHT_IRIS=X_,ke.FACE_LANDMARKS_FACE_OVAL=Sp,ke.FACE_LANDMARKS_CONTOURS=q_,ke.FACE_LANDMARKS_TESSELATION=Y_;var Ep=Mi([0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[0,17],[17,18],[18,19],[19,20]);function kg(n){n.gestures=[],n.landmarks=[],n.worldLandmarks=[],n.handedness=[]}function zg(n){return n.gestures.length===0?{gestures:[],landmarks:[],worldLandmarks:[],handedness:[],handednesses:[]}:{gestures:n.gestures,landmarks:n.landmarks,worldLandmarks:n.worldLandmarks,handedness:n.handedness,handednesses:n.handedness}}function Hg(n,t=!0){let e=[];for(let s of n){var i=sh(s);n=[];for(let r of i.g())i=t&&si(r,1)!=null?si(r,1)??0:-1,n.push({score:He(r,2)??0,index:i,categoryName:hn(De(r,3))??""??"",displayName:hn(De(r,4))??""??""});e.push(n)}return e}var Bn=class extends Xn{constructor(n,t){super(new bi(n,t),"image_in","norm_rect",!1),this.gestures=[],this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Ot(n=this.j=new v_,0,1,t=new ze),this.u=new hp,Ot(this.j,0,2,this.u),this.D=new lp,Ot(this.u,0,3,this.D),this.A=new x_,Ot(this.u,0,2,this.A),this.h=new xE,Ot(this.j,0,3,this.h),Ut(this.A,2,.5),Ut(this.u,4,.5),Ut(this.D,2,.5)}get baseOptions(){return ae(this.j,ze,1)}set baseOptions(n){Ot(this.j,0,1,n)}o(n){if(fs(this.A,3,n.numHands??1),"minHandDetectionConfidence"in n&&Ut(this.A,2,n.minHandDetectionConfidence??.5),"minTrackingConfidence"in n&&Ut(this.u,4,n.minTrackingConfidence??.5),"minHandPresenceConfidence"in n&&Ut(this.D,2,n.minHandPresenceConfidence??.5),n.cannedGesturesClassifierOptions){var t=new fo,e=t,i=Mf(n.cannedGesturesClassifierOptions,ae(this.h,fo,3)?.l());Ot(e,0,2,i),Ot(this.h,0,3,t)}else n.cannedGesturesClassifierOptions===void 0&&ae(this.h,fo,3)?.g();return n.customGesturesClassifierOptions?(Ot(e=t=new fo,0,2,i=Mf(n.customGesturesClassifierOptions,ae(this.h,fo,4)?.l())),Ot(this.h,0,4,t)):n.customGesturesClassifierOptions===void 0&&ae(this.h,fo,4)?.g(),this.l(n)}Ha(n,t){return kg(this),Si(this,n,t),zg(this)}Ia(n,t,e){return kg(this),Xi(this,n,e,t),zg(this)}m(){var n=new Yn;Ne(n,"image_in"),Ne(n,"norm_rect"),ce(n,"hand_gestures"),ce(n,"hand_landmarks"),ce(n,"world_hand_landmarks"),ce(n,"handedness");let t=new qn;Gi(t,vE,this.j);let e=new Ln;Wn(e,2,"mediapipe.tasks.vision.gesture_recognizer.GestureRecognizerGraph"),Ce(e,"IMAGE:image_in"),Ce(e,"NORM_RECT:norm_rect"),ne(e,"HAND_GESTURES:hand_gestures"),ne(e,"LANDMARKS:hand_landmarks"),ne(e,"WORLD_LANDMARKS:world_hand_landmarks"),ne(e,"HANDEDNESS:handedness"),e.o(t),oi(n,e),this.g.attachProtoVectorListener("hand_landmarks",((i,s)=>{for(let r of i){i=Ya(r);let o=[];for(let a of ds(i,u_,1))o.push({x:He(a,1)??0,y:He(a,2)??0,z:He(a,3)??0,visibility:He(a,4)??0});this.landmarks.push(o)}Mt(this,s)})),this.g.attachEmptyPacketListener("hand_landmarks",(i=>{Mt(this,i)})),this.g.attachProtoVectorListener("world_hand_landmarks",((i,s)=>{for(let r of i){i=go(r);let o=[];for(let a of ds(i,h_,1))o.push({x:He(a,1)??0,y:He(a,2)??0,z:He(a,3)??0,visibility:He(a,4)??0});this.worldLandmarks.push(o)}Mt(this,s)})),this.g.attachEmptyPacketListener("world_hand_landmarks",(i=>{Mt(this,i)})),this.g.attachProtoVectorListener("hand_gestures",((i,s)=>{this.gestures.push(...Hg(i,!1)),Mt(this,s)})),this.g.attachEmptyPacketListener("hand_gestures",(i=>{Mt(this,i)})),this.g.attachProtoVectorListener("handedness",((i,s)=>{this.handedness.push(...Hg(i)),Mt(this,s)})),this.g.attachEmptyPacketListener("handedness",(i=>{Mt(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};function Vg(n){return{landmarks:n.landmarks,worldLandmarks:n.worldLandmarks,handednesses:n.handedness,handedness:n.handedness}}Bn.prototype.recognizeForVideo=Bn.prototype.Ia,Bn.prototype.recognize=Bn.prototype.Ha,Bn.prototype.setOptions=Bn.prototype.o,Bn.createFromModelPath=function(n,t){return re(Bn,n,{baseOptions:{modelAssetPath:t}})},Bn.createFromModelBuffer=function(n,t){return re(Bn,n,{baseOptions:{modelAssetBuffer:t}})},Bn.createFromOptions=function(n,t){return re(Bn,n,t)},Bn.HAND_CONNECTIONS=Ep;var kn=class extends Xn{constructor(n,t){super(new bi(n,t),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Ot(n=this.h=new hp,0,1,t=new ze),this.u=new lp,Ot(this.h,0,3,this.u),this.j=new x_,Ot(this.h,0,2,this.j),fs(this.j,3,1),Ut(this.j,2,.5),Ut(this.u,2,.5),Ut(this.h,4,.5)}get baseOptions(){return ae(this.h,ze,1)}set baseOptions(n){Ot(this.h,0,1,n)}o(n){return"numHands"in n&&fs(this.j,3,n.numHands??1),"minHandDetectionConfidence"in n&&Ut(this.j,2,n.minHandDetectionConfidence??.5),"minTrackingConfidence"in n&&Ut(this.h,4,n.minTrackingConfidence??.5),"minHandPresenceConfidence"in n&&Ut(this.u,2,n.minHandPresenceConfidence??.5),this.l(n)}F(n,t){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Si(this,n,t),Vg(this)}G(n,t,e){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Xi(this,n,e,t),Vg(this)}m(){var n=new Yn;Ne(n,"image_in"),Ne(n,"norm_rect"),ce(n,"hand_landmarks"),ce(n,"world_hand_landmarks"),ce(n,"handedness");let t=new qn;Gi(t,ME,this.h);let e=new Ln;Wn(e,2,"mediapipe.tasks.vision.hand_landmarker.HandLandmarkerGraph"),Ce(e,"IMAGE:image_in"),Ce(e,"NORM_RECT:norm_rect"),ne(e,"LANDMARKS:hand_landmarks"),ne(e,"WORLD_LANDMARKS:world_hand_landmarks"),ne(e,"HANDEDNESS:handedness"),e.o(t),oi(n,e),this.g.attachProtoVectorListener("hand_landmarks",((i,s)=>{for(let r of i)i=Ya(r),this.landmarks.push(oh(i));Mt(this,s)})),this.g.attachEmptyPacketListener("hand_landmarks",(i=>{Mt(this,i)})),this.g.attachProtoVectorListener("world_hand_landmarks",((i,s)=>{for(let r of i)i=go(r),this.worldLandmarks.push(Ua(i));Mt(this,s)})),this.g.attachEmptyPacketListener("world_hand_landmarks",(i=>{Mt(this,i)})),this.g.attachProtoVectorListener("handedness",((i,s)=>{var r=this.handedness,o=r.push;let a=[];for(let c of i){i=sh(c);let h=[];for(let l of i.g())h.push({score:He(l,2)??0,index:si(l,1)??0??-1,categoryName:hn(De(l,3))??""??"",displayName:hn(De(l,4))??""??""});a.push(h)}o.call(r,...a),Mt(this,s)})),this.g.attachEmptyPacketListener("handedness",(i=>{Mt(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};kn.prototype.detectForVideo=kn.prototype.G,kn.prototype.detect=kn.prototype.F,kn.prototype.setOptions=kn.prototype.o,kn.createFromModelPath=function(n,t){return re(kn,n,{baseOptions:{modelAssetPath:t}})},kn.createFromModelBuffer=function(n,t){return re(kn,n,{baseOptions:{modelAssetBuffer:t}})},kn.createFromOptions=function(n,t){return re(kn,n,t)},kn.HAND_CONNECTIONS=Ep;var $_=Mi([0,1],[1,2],[2,3],[3,7],[0,4],[4,5],[5,6],[6,8],[9,10],[11,12],[11,13],[13,15],[15,17],[15,19],[15,21],[17,19],[12,14],[14,16],[16,18],[16,20],[16,22],[18,20],[11,23],[12,24],[23,24],[23,25],[24,26],[25,27],[26,28],[27,29],[28,30],[29,31],[30,32],[27,31],[28,32]);function Gg(n){n.h={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]}}function Wg(n){try{if(!n.D)return n.h;n.D(n.h)}finally{ch(n)}}function Al(n,t){n=Ya(n),t.push(oh(n))}var Ae=class extends Xn{constructor(n,t){super(new bi(n,t),"input_frames_image",null,!1),this.h={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]},this.outputPoseSegmentationMasks=this.outputFaceBlendshapes=!1,Ot(n=this.j=new w_,0,1,t=new ze),this.I=new lp,Ot(this.j,0,2,this.I),this.W=new bE,Ot(this.j,0,3,this.W),this.u=new rh,Ot(this.j,0,4,this.u),this.O=new g_,Ot(this.j,0,5,this.O),this.A=new S_,Ot(this.j,0,6,this.A),this.M=new E_,Ot(this.j,0,7,this.M),Ut(this.u,2,.5),Ut(this.u,3,.3),Ut(this.O,2,.5),Ut(this.A,2,.5),Ut(this.A,3,.3),Ut(this.M,2,.5),Ut(this.I,2,.5)}get baseOptions(){return ae(this.j,ze,1)}set baseOptions(n){Ot(this.j,0,1,n)}o(n){return"minFaceDetectionConfidence"in n&&Ut(this.u,2,n.minFaceDetectionConfidence??.5),"minFaceSuppressionThreshold"in n&&Ut(this.u,3,n.minFaceSuppressionThreshold??.3),"minFacePresenceConfidence"in n&&Ut(this.O,2,n.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in n&&(this.outputFaceBlendshapes=!!n.outputFaceBlendshapes),"minPoseDetectionConfidence"in n&&Ut(this.A,2,n.minPoseDetectionConfidence??.5),"minPoseSuppressionThreshold"in n&&Ut(this.A,3,n.minPoseSuppressionThreshold??.3),"minPosePresenceConfidence"in n&&Ut(this.M,2,n.minPosePresenceConfidence??.5),"outputPoseSegmentationMasks"in n&&(this.outputPoseSegmentationMasks=!!n.outputPoseSegmentationMasks),"minHandLandmarksConfidence"in n&&Ut(this.I,2,n.minHandLandmarksConfidence??.5),this.l(n)}F(n,t,e){let i=typeof t!="function"?t:{};return this.D=typeof t=="function"?t:e,Gg(this),Si(this,n,i),Wg(this)}G(n,t,e,i){let s=typeof e!="function"?e:{};return this.D=typeof e=="function"?e:i,Gg(this),Xi(this,n,s,t),Wg(this)}m(){var n=new Yn;Ne(n,"input_frames_image"),ce(n,"pose_landmarks"),ce(n,"pose_world_landmarks"),ce(n,"face_landmarks"),ce(n,"left_hand_landmarks"),ce(n,"left_hand_world_landmarks"),ce(n,"right_hand_landmarks"),ce(n,"right_hand_world_landmarks");let t=new qn,e=new cg;Wn(e,1,"type.googleapis.com/mediapipe.tasks.vision.holistic_landmarker.proto.HolisticLandmarkerGraphOptions"),(function(s,r){if(r!=null)if(Array.isArray(r))ge(s,2,ql(r,0,Ba));else{if(!(typeof r=="string"||r instanceof ki||Cf(r)))throw Error("invalid value in Any.value field: "+r+" expected a ByteString, a base64 encoded string, a Uint8Array or a jspb array");Ds(s,2,Pf(r,!1),dr())}})(e,this.j.g());let i=new Ln;Wn(i,2,"mediapipe.tasks.vision.holistic_landmarker.HolisticLandmarkerGraph"),Xf(i,8,cg,e),Ce(i,"IMAGE:input_frames_image"),ne(i,"POSE_LANDMARKS:pose_landmarks"),ne(i,"POSE_WORLD_LANDMARKS:pose_world_landmarks"),ne(i,"FACE_LANDMARKS:face_landmarks"),ne(i,"LEFT_HAND_LANDMARKS:left_hand_landmarks"),ne(i,"LEFT_HAND_WORLD_LANDMARKS:left_hand_world_landmarks"),ne(i,"RIGHT_HAND_LANDMARKS:right_hand_landmarks"),ne(i,"RIGHT_HAND_WORLD_LANDMARKS:right_hand_world_landmarks"),i.o(t),oi(n,i),ah(this,n),this.g.attachProtoListener("pose_landmarks",((s,r)=>{Al(s,this.h.poseLandmarks),Mt(this,r)})),this.g.attachEmptyPacketListener("pose_landmarks",(s=>{Mt(this,s)})),this.g.attachProtoListener("pose_world_landmarks",((s,r)=>{var o=this.h.poseWorldLandmarks;s=go(s),o.push(Ua(s)),Mt(this,r)})),this.g.attachEmptyPacketListener("pose_world_landmarks",(s=>{Mt(this,s)})),this.outputPoseSegmentationMasks&&(ne(i,"POSE_SEGMENTATION_MASK:pose_segmentation_mask"),wo(this,"pose_segmentation_mask"),this.g.Z("pose_segmentation_mask",((s,r)=>{this.h.poseSegmentationMasks=[Ro(this,s,!0,!this.D)],Mt(this,r)})),this.g.attachEmptyPacketListener("pose_segmentation_mask",(s=>{this.h.poseSegmentationMasks=[],Mt(this,s)}))),this.g.attachProtoListener("face_landmarks",((s,r)=>{Al(s,this.h.faceLandmarks),Mt(this,r)})),this.g.attachEmptyPacketListener("face_landmarks",(s=>{Mt(this,s)})),this.outputFaceBlendshapes&&(ce(n,"extra_blendshapes"),ne(i,"FACE_BLENDSHAPES:extra_blendshapes"),this.g.attachProtoListener("extra_blendshapes",((s,r)=>{var o=this.h.faceBlendshapes;this.outputFaceBlendshapes&&(s=sh(s),o.push(pp(s.g()??[]))),Mt(this,r)})),this.g.attachEmptyPacketListener("extra_blendshapes",(s=>{Mt(this,s)}))),this.g.attachProtoListener("left_hand_landmarks",((s,r)=>{Al(s,this.h.leftHandLandmarks),Mt(this,r)})),this.g.attachEmptyPacketListener("left_hand_landmarks",(s=>{Mt(this,s)})),this.g.attachProtoListener("left_hand_world_landmarks",((s,r)=>{var o=this.h.leftHandWorldLandmarks;s=go(s),o.push(Ua(s)),Mt(this,r)})),this.g.attachEmptyPacketListener("left_hand_world_landmarks",(s=>{Mt(this,s)})),this.g.attachProtoListener("right_hand_landmarks",((s,r)=>{Al(s,this.h.rightHandLandmarks),Mt(this,r)})),this.g.attachEmptyPacketListener("right_hand_landmarks",(s=>{Mt(this,s)})),this.g.attachProtoListener("right_hand_world_landmarks",((s,r)=>{var o=this.h.rightHandWorldLandmarks;s=go(s),o.push(Ua(s)),Mt(this,r)})),this.g.attachEmptyPacketListener("right_hand_world_landmarks",(s=>{Mt(this,s)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};Ae.prototype.detectForVideo=Ae.prototype.G,Ae.prototype.detect=Ae.prototype.F,Ae.prototype.setOptions=Ae.prototype.o,Ae.createFromModelPath=function(n,t){return re(Ae,n,{baseOptions:{modelAssetPath:t}})},Ae.createFromModelBuffer=function(n,t){return re(Ae,n,{baseOptions:{modelAssetBuffer:t}})},Ae.createFromOptions=function(n,t){return re(Ae,n,t)},Ae.HAND_CONNECTIONS=Ep,Ae.POSE_CONNECTIONS=$_,Ae.FACE_LANDMARKS_LIPS=yp,Ae.FACE_LANDMARKS_LEFT_EYE=xp,Ae.FACE_LANDMARKS_LEFT_EYEBROW=vp,Ae.FACE_LANDMARKS_LEFT_IRIS=W_,Ae.FACE_LANDMARKS_RIGHT_EYE=Mp,Ae.FACE_LANDMARKS_RIGHT_EYEBROW=bp,Ae.FACE_LANDMARKS_RIGHT_IRIS=X_,Ae.FACE_LANDMARKS_FACE_OVAL=Sp,Ae.FACE_LANDMARKS_CONTOURS=q_,Ae.FACE_LANDMARKS_TESSELATION=Y_;var ni=class extends Xn{constructor(n,t){super(new bi(n,t),"input_image","norm_rect",!0),this.j={classifications:[]},Ot(n=this.h=new T_,0,1,t=new ze)}get baseOptions(){return ae(this.h,ze,1)}set baseOptions(n){Ot(this.h,0,1,n)}o(n){return Ot(this.h,0,2,Mf(n,ae(this.h,ap,2))),this.l(n)}sa(n,t){return this.j={classifications:[]},Si(this,n,t),this.j}ta(n,t,e){return this.j={classifications:[]},Xi(this,n,e,t),this.j}m(){var n=new Yn;Ne(n,"input_image"),Ne(n,"norm_rect"),ce(n,"classifications");let t=new qn;Gi(t,SE,this.h);let e=new Ln;Wn(e,2,"mediapipe.tasks.vision.image_classifier.ImageClassifierGraph"),Ce(e,"IMAGE:input_image"),Ce(e,"NORM_RECT:norm_rect"),ne(e,"CLASSIFICATIONS:classifications"),e.o(t),oi(n,e),this.g.attachProtoListener("classifications",((i,s)=>{this.j=CE(uE(i)),Mt(this,s)})),this.g.attachEmptyPacketListener("classifications",(i=>{Mt(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};ni.prototype.classifyForVideo=ni.prototype.ta,ni.prototype.classify=ni.prototype.sa,ni.prototype.setOptions=ni.prototype.o,ni.createFromModelPath=function(n,t){return re(ni,n,{baseOptions:{modelAssetPath:t}})},ni.createFromModelBuffer=function(n,t){return re(ni,n,{baseOptions:{modelAssetBuffer:t}})},ni.createFromOptions=function(n,t){return re(ni,n,t)};var zn=class extends Xn{constructor(n,t){super(new bi(n,t),"image_in","norm_rect",!0),this.h=new A_,this.embeddings={embeddings:[]},Ot(n=this.h,0,1,t=new ze)}get baseOptions(){return ae(this.h,ze,1)}set baseOptions(n){Ot(this.h,0,1,n)}o(n){var t=this.h,e=ae(this.h,_g,2);return e=e?e.clone():new _g,n.l2Normalize!==void 0?ge(e,1,Oa(n.l2Normalize)):"l2Normalize"in n&&ge(e,1),n.quantize!==void 0?ge(e,2,Oa(n.quantize)):"quantize"in n&&ge(e,2),Ot(t,0,2,e),this.l(n)}za(n,t){return Si(this,n,t),this.embeddings}Aa(n,t,e){return Xi(this,n,e,t),this.embeddings}m(){var n=new Yn;Ne(n,"image_in"),Ne(n,"norm_rect"),ce(n,"embeddings_out");let t=new qn;Gi(t,EE,this.h);let e=new Ln;Wn(e,2,"mediapipe.tasks.vision.image_embedder.ImageEmbedderGraph"),Ce(e,"IMAGE:image_in"),Ce(e,"NORM_RECT:norm_rect"),ne(e,"EMBEDDINGS:embeddings_out"),e.o(t),oi(n,e),this.g.attachProtoListener("embeddings_out",((i,s)=>{i=pE(i),this.embeddings=(function(r){return{embeddings:ds(r,fE,1).map((o=>{let a={headIndex:si(o,3)??0??-1,headName:hn(De(o,4))??""??""};var c=o.v;return E1(c,0|c[Ct],gg,ef(o,1))!==void 0?(o=or(o=ae(o,gg,ef(o,1),void 0),1,Bi,rr()),a.floatEmbedding=o.slice()):(c=new Uint8Array(0),a.quantizedEmbedding=ae(o,dE,ef(o,2),void 0)?.na()?.h()??c),a})),timestampMs:U_(De(r,2,void 0,void 0,Dl)??x1)}})(i),Mt(this,s)})),this.g.attachEmptyPacketListener("embeddings_out",(i=>{Mt(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};zn.cosineSimilarity=function(n,t){if(n.floatEmbedding&&t.floatEmbedding)n=Sg(n.floatEmbedding,t.floatEmbedding);else{if(!n.quantizedEmbedding||!t.quantizedEmbedding)throw Error("Cannot compute cosine similarity between quantized and float embeddings.");n=Sg(bg(n.quantizedEmbedding),bg(t.quantizedEmbedding))}return n},zn.prototype.embedForVideo=zn.prototype.Aa,zn.prototype.embed=zn.prototype.za,zn.prototype.setOptions=zn.prototype.o,zn.createFromModelPath=function(n,t){return re(zn,n,{baseOptions:{modelAssetPath:t}})},zn.createFromModelBuffer=function(n,t){return re(zn,n,{baseOptions:{modelAssetBuffer:t}})},zn.createFromOptions=function(n,t){return re(zn,n,t)};var Tf=class{constructor(n,t,e){this.confidenceMasks=n,this.categoryMask=t,this.qualityScores=e}close(){this.confidenceMasks?.forEach((n=>{n.close()})),this.categoryMask?.close()}};function FE(n){let t=(function(e){return ds(e,Ln,1)})(n.ca()).filter((e=>(hn(De(e,1))??"").includes("mediapipe.tasks.TensorsToSegmentationCalculator")));if(n.u=[],t.length>1)throw Error("The graph has more than one mediapipe.tasks.TensorsToSegmentationCalculator.");t.length===1&&(ae(t[0],qn,7)?.j()?.g()??new Map).forEach(((e,i)=>{n.u[Number(i)]=hn(De(e,1))??""}))}function Xg(n){n.categoryMask=void 0,n.confidenceMasks=void 0,n.qualityScores=void 0}function qg(n){try{let t=new Tf(n.confidenceMasks,n.categoryMask,n.qualityScores);if(!n.j)return t;n.j(t)}finally{ch(n)}}Tf.prototype.close=Tf.prototype.close;var Pn=class extends Xn{constructor(n,t){super(new bi(n,t),"image_in","norm_rect",!1),this.u=[],this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.h=new fp,this.A=new R_,Ot(this.h,0,3,this.A),Ot(n=this.h,0,1,t=new ze)}get baseOptions(){return ae(this.h,ze,1)}set baseOptions(n){Ot(this.h,0,1,n)}o(n){return n.displayNamesLocale!==void 0?ge(this.h,2,Wa(n.displayNamesLocale)):"displayNamesLocale"in n&&ge(this.h,2),"outputCategoryMask"in n&&(this.outputCategoryMask=n.outputCategoryMask??!1),"outputConfidenceMasks"in n&&(this.outputConfidenceMasks=n.outputConfidenceMasks??!0),super.l(n)}L(){FE(this)}segment(n,t,e){let i=typeof t!="function"?t:{};return this.j=typeof t=="function"?t:e,Xg(this),Si(this,n,i),qg(this)}La(n,t,e,i){let s=typeof e!="function"?e:{};return this.j=typeof e=="function"?e:i,Xg(this),Xi(this,n,s,t),qg(this)}Da(){return this.u}m(){var n=new Yn;Ne(n,"image_in"),Ne(n,"norm_rect");let t=new qn;Gi(t,I_,this.h);let e=new Ln;Wn(e,2,"mediapipe.tasks.vision.image_segmenter.ImageSegmenterGraph"),Ce(e,"IMAGE:image_in"),Ce(e,"NORM_RECT:norm_rect"),e.o(t),oi(n,e),ah(this,n),this.outputConfidenceMasks&&(ce(n,"confidence_masks"),ne(e,"CONFIDENCE_MASKS:confidence_masks"),wo(this,"confidence_masks"),this.g.aa("confidence_masks",((i,s)=>{this.confidenceMasks=i.map((r=>Ro(this,r,!0,!this.j))),Mt(this,s)})),this.g.attachEmptyPacketListener("confidence_masks",(i=>{this.confidenceMasks=[],Mt(this,i)}))),this.outputCategoryMask&&(ce(n,"category_mask"),ne(e,"CATEGORY_MASK:category_mask"),wo(this,"category_mask"),this.g.Z("category_mask",((i,s)=>{this.categoryMask=Ro(this,i,!1,!this.j),Mt(this,s)})),this.g.attachEmptyPacketListener("category_mask",(i=>{this.categoryMask=void 0,Mt(this,i)}))),ce(n,"quality_scores"),ne(e,"QUALITY_SCORES:quality_scores"),this.g.attachFloatVectorListener("quality_scores",((i,s)=>{this.qualityScores=i,Mt(this,s)})),this.g.attachEmptyPacketListener("quality_scores",(i=>{this.categoryMask=void 0,Mt(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};Pn.prototype.getLabels=Pn.prototype.Da,Pn.prototype.segmentForVideo=Pn.prototype.La,Pn.prototype.segment=Pn.prototype.segment,Pn.prototype.setOptions=Pn.prototype.o,Pn.createFromModelPath=function(n,t){return re(Pn,n,{baseOptions:{modelAssetPath:t}})},Pn.createFromModelBuffer=function(n,t){return re(Pn,n,{baseOptions:{modelAssetBuffer:t}})},Pn.createFromOptions=function(n,t){return re(Pn,n,t)};var Af=class{constructor(n,t,e){this.confidenceMasks=n,this.categoryMask=t,this.qualityScores=e}close(){this.confidenceMasks?.forEach((n=>{n.close()})),this.categoryMask?.close()}};Af.prototype.close=Af.prototype.close;var Fi=class extends Xn{constructor(n,t){super(new bi(n,t),"image_in","norm_rect_in",!1),this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.h=new fp,this.u=new R_,Ot(this.h,0,3,this.u),Ot(n=this.h,0,1,t=new ze)}get baseOptions(){return ae(this.h,ze,1)}set baseOptions(n){Ot(this.h,0,1,n)}o(n){return"outputCategoryMask"in n&&(this.outputCategoryMask=n.outputCategoryMask??!1),"outputConfidenceMasks"in n&&(this.outputConfidenceMasks=n.outputConfidenceMasks??!0),super.l(n)}segment(n,t,e,i){let s=typeof e!="function"?e:{};if(this.j=typeof e=="function"?e:i,this.qualityScores=this.categoryMask=this.confidenceMasks=void 0,e=this.C+1,i=new P_,t.keypoint&&t.scribble)throw Error("Cannot provide both keypoint and scribble.");if(t.keypoint){var r=new of;Ds(r,3,Oa(!0),!1),Ds(r,1,Ca(t.keypoint.x),0),Ds(r,2,Ca(t.keypoint.y),0),La(i,1,vf,r)}else{if(!t.scribble)throw Error("Must provide either a keypoint or a scribble.");{let a=new TE;for(r of t.scribble)Ds(t=new of,3,Oa(!0),!1),Ds(t,1,Ca(r.x),0),Ds(t,2,Ca(r.y),0),Xf(a,1,of,t);La(i,2,vf,a)}}this.g.addProtoToStream(i.g(),"mediapipe.tasks.vision.interactive_segmenter.proto.RegionOfInterest","roi_in",e),Si(this,n,s);t:{try{let a=new Af(this.confidenceMasks,this.categoryMask,this.qualityScores);if(!this.j){var o=a;break t}this.j(a)}finally{ch(this)}o=void 0}return o}m(){var n=new Yn;Ne(n,"image_in"),Ne(n,"roi_in"),Ne(n,"norm_rect_in");let t=new qn;Gi(t,I_,this.h);let e=new Ln;Wn(e,2,"mediapipe.tasks.vision.interactive_segmenter.InteractiveSegmenterGraphV2"),Ce(e,"IMAGE:image_in"),Ce(e,"ROI:roi_in"),Ce(e,"NORM_RECT:norm_rect_in"),e.o(t),oi(n,e),ah(this,n),this.outputConfidenceMasks&&(ce(n,"confidence_masks"),ne(e,"CONFIDENCE_MASKS:confidence_masks"),wo(this,"confidence_masks"),this.g.aa("confidence_masks",((i,s)=>{this.confidenceMasks=i.map((r=>Ro(this,r,!0,!this.j))),Mt(this,s)})),this.g.attachEmptyPacketListener("confidence_masks",(i=>{this.confidenceMasks=[],Mt(this,i)}))),this.outputCategoryMask&&(ce(n,"category_mask"),ne(e,"CATEGORY_MASK:category_mask"),wo(this,"category_mask"),this.g.Z("category_mask",((i,s)=>{this.categoryMask=Ro(this,i,!1,!this.j),Mt(this,s)})),this.g.attachEmptyPacketListener("category_mask",(i=>{this.categoryMask=void 0,Mt(this,i)}))),ce(n,"quality_scores"),ne(e,"QUALITY_SCORES:quality_scores"),this.g.attachFloatVectorListener("quality_scores",((i,s)=>{this.qualityScores=i,Mt(this,s)})),this.g.attachEmptyPacketListener("quality_scores",(i=>{this.categoryMask=void 0,Mt(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};Fi.prototype.segment=Fi.prototype.segment,Fi.prototype.setOptions=Fi.prototype.o,Fi.createFromModelPath=function(n,t){return re(Fi,n,{baseOptions:{modelAssetPath:t}})},Fi.createFromModelBuffer=function(n,t){return re(Fi,n,{baseOptions:{modelAssetBuffer:t}})},Fi.createFromOptions=function(n,t){return re(Fi,n,t)};var ii=class extends Xn{constructor(n,t){super(new bi(n,t),"input_frame_gpu","norm_rect",!1),this.j={detections:[]},Ot(n=this.h=new L_,0,1,t=new ze)}get baseOptions(){return ae(this.h,ze,1)}set baseOptions(n){Ot(this.h,0,1,n)}o(n){return n.displayNamesLocale!==void 0?ge(this.h,2,Wa(n.displayNamesLocale)):"displayNamesLocale"in n&&ge(this.h,2),n.maxResults!==void 0?fs(this.h,3,n.maxResults):"maxResults"in n&&ge(this.h,3),n.scoreThreshold!==void 0?Ut(this.h,4,n.scoreThreshold):"scoreThreshold"in n&&ge(this.h,4),n.categoryAllowlist!==void 0?Nl(this.h,5,n.categoryAllowlist):"categoryAllowlist"in n&&ge(this.h,5),n.categoryDenylist!==void 0?Nl(this.h,6,n.categoryDenylist):"categoryDenylist"in n&&ge(this.h,6),this.l(n)}F(n,t){return this.j={detections:[]},Si(this,n,t),this.j}G(n,t,e){return this.j={detections:[]},Xi(this,n,e,t),this.j}m(){var n=new Yn;Ne(n,"input_frame_gpu"),Ne(n,"norm_rect"),ce(n,"detections");let t=new qn;Gi(t,AE,this.h);let e=new Ln;Wn(e,2,"mediapipe.tasks.vision.ObjectDetectorGraph"),Ce(e,"IMAGE:input_frame_gpu"),Ce(e,"NORM_RECT:norm_rect"),ne(e,"DETECTIONS:detections"),e.o(t),oi(n,e),this.g.attachProtoVectorListener("detections",((i,s)=>{for(let r of i)i=l_(r),this.j.detections.push(N_(i));Mt(this,s)})),this.g.attachEmptyPacketListener("detections",(i=>{Mt(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};ii.prototype.detectForVideo=ii.prototype.G,ii.prototype.detect=ii.prototype.F,ii.prototype.setOptions=ii.prototype.o,ii.createFromModelPath=async function(n,t){return re(ii,n,{baseOptions:{modelAssetPath:t}})},ii.createFromModelBuffer=function(n,t){return re(ii,n,{baseOptions:{modelAssetBuffer:t}})},ii.createFromOptions=function(n,t){return re(ii,n,t)};var Rf=class{constructor(n,t,e){this.landmarks=n,this.worldLandmarks=t,this.segmentationMasks=e}close(){this.segmentationMasks?.forEach((n=>{n.close()}))}};function Yg(n){n.landmarks=[],n.worldLandmarks=[],n.segmentationMasks=void 0}function $g(n){try{let t=new Rf(n.landmarks,n.worldLandmarks,n.segmentationMasks);if(!n.u)return t;n.u(t)}finally{ch(n)}}Rf.prototype.close=Rf.prototype.close;var _n=class extends Xn{constructor(n,t){super(new bi(n,t),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.outputSegmentationMasks=!1,Ot(n=this.h=new D_,0,1,t=new ze),this.A=new E_,Ot(this.h,0,3,this.A),this.j=new S_,Ot(this.h,0,2,this.j),fs(this.j,4,1),Ut(this.j,2,.5),Ut(this.A,2,.5),Ut(this.h,4,.5)}get baseOptions(){return ae(this.h,ze,1)}set baseOptions(n){Ot(this.h,0,1,n)}o(n){return"numPoses"in n&&fs(this.j,4,n.numPoses??1),"minPoseDetectionConfidence"in n&&Ut(this.j,2,n.minPoseDetectionConfidence??.5),"minTrackingConfidence"in n&&Ut(this.h,4,n.minTrackingConfidence??.5),"minPosePresenceConfidence"in n&&Ut(this.A,2,n.minPosePresenceConfidence??.5),"outputSegmentationMasks"in n&&(this.outputSegmentationMasks=n.outputSegmentationMasks??!1),this.l(n)}F(n,t,e){let i=typeof t!="function"?t:{};return this.u=typeof t=="function"?t:e,Yg(this),Si(this,n,i),$g(this)}G(n,t,e,i){let s=typeof e!="function"?e:{};return this.u=typeof e=="function"?e:i,Yg(this),Xi(this,n,s,t),$g(this)}m(){var n=new Yn;Ne(n,"image_in"),Ne(n,"norm_rect"),ce(n,"normalized_landmarks"),ce(n,"world_landmarks"),ce(n,"segmentation_masks");let t=new qn;Gi(t,RE,this.h);let e=new Ln;Wn(e,2,"mediapipe.tasks.vision.pose_landmarker.PoseLandmarkerGraph"),Ce(e,"IMAGE:image_in"),Ce(e,"NORM_RECT:norm_rect"),ne(e,"NORM_LANDMARKS:normalized_landmarks"),ne(e,"WORLD_LANDMARKS:world_landmarks"),e.o(t),oi(n,e),ah(this,n),this.g.attachProtoVectorListener("normalized_landmarks",((i,s)=>{this.landmarks=[];for(let r of i)i=Ya(r),this.landmarks.push(oh(i));Mt(this,s)})),this.g.attachEmptyPacketListener("normalized_landmarks",(i=>{this.landmarks=[],Mt(this,i)})),this.g.attachProtoVectorListener("world_landmarks",((i,s)=>{this.worldLandmarks=[];for(let r of i)i=go(r),this.worldLandmarks.push(Ua(i));Mt(this,s)})),this.g.attachEmptyPacketListener("world_landmarks",(i=>{this.worldLandmarks=[],Mt(this,i)})),this.outputSegmentationMasks&&(ne(e,"SEGMENTATION_MASK:segmentation_masks"),wo(this,"segmentation_masks"),this.g.aa("segmentation_masks",((i,s)=>{this.segmentationMasks=i.map((r=>Ro(this,r,!0,!this.u))),Mt(this,s)})),this.g.attachEmptyPacketListener("segmentation_masks",(i=>{this.segmentationMasks=[],Mt(this,i)}))),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};_n.prototype.detectForVideo=_n.prototype.G,_n.prototype.detect=_n.prototype.F,_n.prototype.setOptions=_n.prototype.o,_n.createFromModelPath=function(n,t){return re(_n,n,{baseOptions:{modelAssetPath:t}})},_n.createFromModelBuffer=function(n,t){return re(_n,n,{baseOptions:{modelAssetBuffer:t}})},_n.createFromOptions=function(n,t){return re(_n,n,t)},_n.POSE_CONNECTIONS=$_;var OE=[[11,12],[11,13],[13,15],[12,14],[14,16],[11,23],[12,24],[23,24],[23,25],[25,27],[24,26],[26,28]];function Z_(){return window.isSecureContext?navigator.mediaDevices?.getUserMedia?"ok":"unsupported":"insecure"}var uh=class{constructor(){this.video=document.createElement("video"),this.video.playsInline=!0,this.video.muted=!0,this.video.setAttribute("playsinline",""),this.landmarker=null,this.stream=null,this.landmarks=null,this.people=[],this.numPoses=1,this.lastVideoTime=-1,this.lastRun=0,this.interval=1e3/24,this.detectMs=0,this.delegate="",this.fps=0,this._count=0,this._countT=0}get aspect(){return(this.video.videoWidth||640)/(this.video.videoHeight||480)}async setPeople(t){this.numPoses=t,this.landmarker&&await this.landmarker.setOptions({numPoses:t})}async start(t=()=>{}){if(t("Pidiendo permiso para usar la c\xE1mara\u2026"),this.stream=await navigator.mediaDevices.getUserMedia({audio:!1,video:{facingMode:"user",width:{ideal:640},height:{ideal:480},frameRate:{ideal:30,max:30}}}),this.video.srcObject=this.stream,await this.video.play(),!this.landmarker){t("Cargando el detector de movimiento (solo tarda la primera vez)\u2026");let e=new URL(".",location.href).href,i=await sr.forVisionTasks(e+"vendor/mediapipe"),s=r=>({baseOptions:{modelAssetPath:e+"models/pose_landmarker_lite.task",delegate:r},runningMode:"VIDEO",numPoses:this.numPoses,minPoseDetectionConfidence:.5,minPosePresenceConfidence:.5,minTrackingConfidence:.5});try{this.landmarker=await _n.createFromOptions(i,s("GPU")),this.delegate="GPU"}catch(r){console.warn("GPU no disponible para el detector, uso CPU:",r),this.landmarker=await _n.createFromOptions(i,s("CPU")),this.delegate="CPU"}}t("")}stop(){this.stream?.getTracks().forEach(t=>t.stop()),this.stream=null,this.landmarks=null,this.people=[]}get running(){return!!(this.stream&&this.landmarker)}tick(t){if(!this.running||this.video.readyState<2||t-this.lastRun<this.interval||this.video.currentTime===this.lastVideoTime)return!1;this.lastVideoTime=this.video.currentTime,this.lastRun=t;let e=performance.now(),i;try{i=this.landmarker.detectForVideo(this.video,t)}catch(r){return console.warn(r),!1}let s=performance.now()-e;return this.detectMs=this.detectMs?this.detectMs*.9+s*.1:s,this.interval=this.detectMs>30?1e3/12:this.detectMs>18?1e3/18:1e3/24,this.people=i.landmarks||[],this.landmarks=this.people[0]||null,this._count++,t-this._countT>1e3&&(this.fps=this._count*1e3/(t-this._countT),this._count=0,this._countT=t),!0}draw(t,e){let i=t.getContext("2d"),s=t.clientWidth,r=t.clientHeight;(t.width!==s||t.height!==r)&&(t.width=s,t.height=r),i.clearRect(0,0,s,r);let o=this.video.videoWidth||640,a=this.video.videoHeight||480,c=Math.max(s/o,r/a),h=(s-o*c)/2,l=(r-a*c)/2,d=f=>[h+f.x*o*c,l+f.y*a*c],u=Math.max(2,s/160);for(let{lm:f,color:m,label:_}of e)if(f){i.lineWidth=u,i.strokeStyle=m,i.lineCap="round";for(let[g,p]of OE){if((f[g].visibility??1)<.5||(f[p].visibility??1)<.5)continue;let[M,b]=d(f[g]),[y,L]=d(f[p]);i.beginPath(),i.moveTo(M,b),i.lineTo(y,L),i.stroke()}i.fillStyle="#fff";for(let g of[0,11,12,23,24]){if((f[g].visibility??1)<.5)continue;let[p,M]=d(f[g]);i.beginPath(),i.arc(p,M,u*1.4,0,Math.PI*2),i.fill()}if(_){let[g,p]=d(f[0]);i.save(),i.translate(g,p-r*.09),i.scale(-1,1),i.font=`900 ${Math.round(r/14)}px system-ui, sans-serif`,i.textAlign="center",i.lineWidth=5,i.strokeStyle="rgba(0,0,0,0.6)",i.strokeText(_,0,0),i.fillStyle=m,i.fillText(_,0,0),i.restore()}}}};var dh=(n,t,e)=>n<t?t:n>e?e:n,fh=n=>n.visibility??1;function BE(n,t=4/3){if(!n)return null;let e=n[11],i=n[12];if(!e||!i||fh(e)<.5||fh(i)<.5)return null;let s=u=>u.x*t,r=(s(e)+s(i))/2,o=(e.y+i.y)/2,a=Math.hypot(s(e)-s(i),e.y-i.y);if(a<.03)return null;let c=Math.atan2(i.y-e.y,s(e)-s(i)),h=null,l=n[23],d=n[24];if(l&&d&&fh(l)>.5&&fh(d)>.5&&l.y<1.02&&d.y<1.02){let u=(s(l)+s(d))/2,f=(l.y+d.y)/2;f-o>a*.5&&(h={hx:u,hy:f,lean:Math.atan2(-(r-u),f-o)})}return{sx:r,sy:o,sw:a,tilt:c,hips:h}}var Za=class{constructor(){this.sensitivity=1.3,this.reset()}reset(){this.calib=null,this.samples=[],this.progress=0,this.steer=0,this.tuck=0,this.jumps=0,this.sw=0,this.last=null,this.lastT=0,this.cool=0,this.seenAt=-1e9,this.hipsVisible=!1,this.debug={lean:0,tilt:0,shift:0,drop:0,vy:0}}startCalibration(){let t=this.sensitivity;this.reset(),this.sensitivity=t}get calibrated(){return!!this.calib}update(t,e,i){let s=BE(t,e);if(!s)return!1;if(this.seenAt=i,this.hipsVisible=!!s.hips,!this.calib)return this._calibrate(s,i),!0;let r=this.calib,o=this.lastT?dh(i-this.lastT,.005,.5):.05;this.lastT=i,this.sw=this.sw?this.sw+(s.sw-this.sw)*.25:s.sw;let a=this.sw,c=(s.tilt-r.tilt)/.3,h=-(s.sx-r.sx)/(a*1.1),l;if(s.hips&&r.lean!=null){let g=(s.hips.lean-r.lean)/.22;l=.45*g+.3*c+.35*h,this.debug.lean=g}else l=.6*c+.5*h,this.debug.lean=0;l*=this.sensitivity;let d=.08;l=Math.sign(l)*Math.max(0,Math.abs(l)-d)/(1-d),l=dh(l,-1,1),this.steer+=(l-this.steer)*Math.min(1,o/.09),this.debug.tilt=c,this.debug.shift=h;let u=(s.sy-r.sy)/a,f=dh((u-.3)/.6,0,1);this.tuck+=(f-this.tuck)*Math.min(1,o/.12),this.debug.drop=u;let m=0;this.last&&(m=-(s.sy-this.last.sy)/o/a);let _=-u;return m>1.8&&_>.25&&i>=this.cool&&(this.jumps++,this.cool=i+.6),this.debug.vy=m,Math.abs(u)<.2&&Math.abs(m)<.6&&(r.sy+=(s.sy-r.sy)*Math.min(1,o/5)),this.last=s,!0}_calibrate(t,e){let i=this.samples;if(i.length){let s=Math.min(i.length,8),r=0,o=0;for(let a=i.length-s;a<i.length;a++)r+=i[a].sx,o+=i[a].sy;r/=s,o/=s,(Math.hypot(t.sx-r,t.sy-o)>.3*t.sw||Math.abs(t.sw-i[i.length-1].sw)>.2*t.sw)&&(i.length=0)}if(i.push({...t,t:e}),this.progress=i.length>1?dh((e-i[0].t)/1.5,0,1):0,this.progress>=1&&i.length>=8){let s=o=>i.reduce((a,c)=>a+c[o],0)/i.length,r=i.filter(o=>o.hips);this.calib={sx:s("sx"),sy:s("sy"),sw:s("sw"),tilt:s("tilt"),lean:r.length>i.length/2?r.reduce((o,a)=>o+a.hips.lean,0)/r.length:null},this.sw=this.calib.sw,this.lastT=e,this.last=t,this.cool=e+.5}}};function kE(n){let t=n?.[11],e=n?.[12];return!t||!e?null:{x:(t.x+e.x)/2,w:Math.abs(t.x-e.x)}}function j_(n,t,e){let i=new Array(t).fill(null),s=(n||[]).map(a=>({lm:a,...kE(a)})).filter(a=>a.x!=null);if(!s.length)return i;if(t===1)return s.sort((a,c)=>c.w-a.w),i[0]=s[0].lm,e[0]=s[0].x,i;if(s.length>=2){let[a,c]=s.sort((h,l)=>l.w-h.w).slice(0,2).sort((h,l)=>l.x-h.x);return i[0]=a.lm,i[1]=c.lm,e[0]=a.x,e[1]=c.x,i}let r=s[0],o;return e[0]!=null&&e[1]!=null?o=Math.abs(r.x-e[0])<=Math.abs(r.x-e[1])?0:1:e[0]!=null?o=Math.abs(r.x-e[0])<.2?0:1:o=r.x>.5?0:1,i[o]=r.lm,e[o]=r.x,i}var J_={wasd:{KeyA:"left",KeyD:"right",KeyS:"tuck",KeyW:"jump",Space:"jump"},arrows:{ArrowLeft:"left",ArrowRight:"right",ArrowDown:"tuck",ArrowUp:"jump",Enter:"jump",ShiftRight:"jump"}},ph=class{constructor(t){this.down={wasd:new Set,arrows:new Set},this.jumpQ={wasd:!1,arrows:!1},this.steer={wasd:0,arrows:0,all:0},this.touchSteer=0,this.touchTuck=0,this.touchJump=!1,addEventListener("keydown",s=>{if(s.target.tagName!=="INPUT")for(let r of["wasd","arrows"]){let o=J_[r][s.code];o&&(s.preventDefault(),o==="jump"&&!s.repeat&&(this.jumpQ[r]=!0),this.down[r].add(o))}}),addEventListener("keyup",s=>{for(let r of["wasd","arrows"]){let o=J_[r][s.code];o&&this.down[r].delete(o)}}),addEventListener("blur",()=>{this.down.wasd.clear(),this.down.arrows.clear()});let e=new Map;t.addEventListener("touchstart",s=>{for(let r of s.changedTouches)e.set(r.identifier,{y0:r.clientY,t0:performance.now(),x:r.clientX});this.touchTuck=e.size>=2?1:0,this.updateTouch(e)},{passive:!0}),t.addEventListener("touchmove",s=>{for(let r of s.changedTouches){let o=e.get(r.identifier);o&&(o.x=r.clientX)}this.updateTouch(e)},{passive:!0});let i=s=>{for(let r of s.changedTouches){let o=e.get(r.identifier);o&&o.y0-r.clientY>40&&performance.now()-o.t0<450&&(this.touchJump=!0),e.delete(r.identifier)}this.touchTuck=e.size>=2?1:0,this.updateTouch(e)};t.addEventListener("touchend",i),t.addEventListener("touchcancel",i)}updateTouch(t){let e=t.values().next().value;this.touchSteer=e?Math.max(-1,Math.min(1,(e.x-innerWidth/2)/(innerWidth*.3))):0}read(t,e="all"){let i=e==="all"?[this.down.wasd,this.down.arrows]:[this.down[e]],s=h=>i.some(l=>l.has(h)),r=(s("right")?1:0)-(s("left")?1:0);this.steer[e]+=(r-this.steer[e])*Math.min(1,t*7);let o=this.steer[e],a=s("tuck")?1:0,c;return e==="all"?(c=this.jumpQ.wasd||this.jumpQ.arrows||this.touchJump,this.jumpQ.wasd=this.jumpQ.arrows=this.touchJump=!1,Math.abs(this.touchSteer)>.05&&(o=this.touchSteer),a=Math.max(a,this.touchTuck)):(c=this.jumpQ[e],this.jumpQ[e]=!1),{steer:o,tuck:a,jump:c}}};var mh=class{constructor(){this.ctx=null,this.muted=localStorage.getItem("esqui.mute")==="1"}unlock(){if(!this.ctx){let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.ctx=new t;this.master=e.createGain(),this.master.gain.value=this.muted?0:.7,this.master.connect(e.destination);let i=e.sampleRate*2,s=e.createBuffer(1,i,e.sampleRate),r=s.getChannelData(0);for(let a=0;a<i;a++)r[a]=Math.random()*2-1;this.noise=s;let o=(a,c,h)=>{let l=e.createBufferSource();l.buffer=s,l.loop=!0;let d=e.createBiquadFilter();d.type=a,d.frequency.value=c,d.Q.value=h;let u=e.createGain();return u.gain.value=0,l.connect(d).connect(u).connect(this.master),l.start(),{f:d,g:u}};this.wind=o("bandpass",500,.6),this.carve=o("highpass",2500,.7)}this.ctx.state==="suspended"&&this.ctx.resume()}setMuted(t){this.muted=t,localStorage.setItem("esqui.mute",t?"1":"0"),this.master&&(this.master.gain.value=t?0:.7)}ambient(t,e,i,s){if(!this.ctx)return;let r=this.ctx.currentTime,o=s?Math.min(1,t/35):0;this.wind.g.gain.setTargetAtTime(.05+o*.22,r,.2),this.wind.f.frequency.setTargetAtTime(350+o*900,r,.2),this.carve.g.gain.setTargetAtTime(s&&i?Math.abs(e)*o*.25:0,r,.08)}tone(t,e,i="sine",s=.3,r=0,o=0){if(!this.ctx)return;let a=this.ctx.currentTime+o,c=this.ctx.createOscillator(),h=this.ctx.createGain();c.type=i,c.frequency.setValueAtTime(t,a),r&&c.frequency.exponentialRampToValueAtTime(Math.max(30,t+r),a+e),h.gain.setValueAtTime(s,a),h.gain.exponentialRampToValueAtTime(.001,a+e),c.connect(h).connect(this.master),c.start(a),c.stop(a+e+.02)}burst(t,e,i=.4,s="lowpass"){if(!this.ctx)return;let r=this.ctx.currentTime,o=this.ctx.createBufferSource();o.buffer=this.noise;let a=this.ctx.createBiquadFilter();a.type=s,a.frequency.value=e;let c=this.ctx.createGain();c.gain.setValueAtTime(i,r),c.gain.exponentialRampToValueAtTime(.001,r+t),o.connect(a).connect(c).connect(this.master),o.start(r,Math.random()),o.stop(r+t)}coin(){this.tone(988,.08,"square",.08),this.tone(1319,.18,"square",.08,0,.07)}gate(t){let e=523*Math.pow(1.06,Math.min(t,10));[0,4,7].forEach((i,s)=>this.tone(e*Math.pow(2,i/12),.25,"triangle",.15,0,s*.06))}miss(){this.tone(300,.25,"sawtooth",.08,-120)}jump(){this.burst(.25,1800,.15,"bandpass"),this.tone(320,.2,"sine",.08,300)}land(){this.burst(.18,900,.25)}ramp(){this.tone(440,.35,"triangle",.12,500)}crash(){this.burst(.6,400,.6),this.tone(120,.4,"sine",.4,-70)}power(){[0,4,7,12].forEach((t,e)=>this.tone(660*Math.pow(2,t/12),.18,"square",.07,0,e*.05))}shieldBreak(){this.burst(.4,3e3,.3,"highpass"),this.tone(900,.3,"triangle",.15,-600)}rocket(){this.burst(1.2,600,.35,"lowpass"),this.tone(200,1,"sawtooth",.06,400)}powerEnd(){this.tone(600,.25,"triangle",.1,-300)}levelUp(){[0,7,12].forEach((t,e)=>this.tone(523*Math.pow(2,t/12),.2,"triangle",.08,0,e*.08))}fanfare(){[0,4,7,12,7,12].forEach((t,e)=>this.tone(523*Math.pow(2,t/12),e===5?.6:.16,"square",.09,0,e*.11))}beep(t){this.tone(t?880:440,t?.4:.15,"sine",.2)}};var ja=n=>440*Math.pow(2,(n-69)/12),zE=[{root:45,notes:[57,60,64]},{root:41,notes:[57,60,65]},{root:48,notes:[55,60,64]},{root:43,notes:[55,59,62]}],K_=[57,60,62,64,67,69,72,74,76],gh=class{constructor(){this.ctx=null,this.muted=localStorage.getItem("esqui.music")==="0",this.level=0,this.target=0,this.boost=0,this.duck=1,this.step=0,this.bar=0,this.timer=null,this.motif=this.makeMotif()}attach(t,e){if(this.ctx)return;this.ctx=t,this.noise=e,this.comp=t.createDynamicsCompressor(),this.comp.threshold.value=-16,this.comp.ratio.value=4,this.out=t.createGain(),this.out.gain.value=this.muted?0:.55,this.comp.connect(this.out).connect(t.destination),this.filter=t.createBiquadFilter(),this.filter.type="lowpass",this.filter.frequency.value=1400,this.filter.Q.value=.5,this.filter.connect(this.comp),this.delay=t.createDelay(1),this.delay.delayTime.value=.27;let i=t.createGain();i.gain.value=.28;let s=t.createGain();s.gain.value=.25,this.delay.connect(i).connect(this.delay),this.delay.connect(s).connect(this.filter)}setMuted(t){this.muted=t,localStorage.setItem("esqui.music",t?"0":"1"),this.out&&this.out.gain.setTargetAtTime(t?0:.55,this.ctx.currentTime,.1)}get bpm(){return 104+Math.min(this.level,5)*6}start(){!this.ctx||this.timer||(this.next=this.ctx.currentTime+.08,this.timer=setInterval(()=>this.schedule(),25))}stop(){clearInterval(this.timer),this.timer=null}setIntensity(t,e=0){this.target=Math.max(0,Math.min(4,t)),this.boost=e?1:0}setDuck(t){this.duck=t}makeMotif(){let t=[],e=3;for(let i=0;i<16;i++){if(i%2===1&&Math.random()<.5){t.push(null);continue}if(Math.random()<.25){t.push(null);continue}e=Math.max(0,Math.min(K_.length-1,e+Math.floor(Math.random()*5)-2)),t.push(K_[e])}return t}schedule(){let t=this.ctx;for(;this.next<t.currentTime+.12;){if(this.step%16===0){let e=Math.min(5,this.target+this.boost);this.level=e,this.bar%8===0&&this.bar>0&&(this.motif=this.makeMotif());let i=[900,1500,2600,4200,7e3,12e3][this.level];this.filter.frequency.setTargetAtTime(i*(this.duck<1?.35:1),this.next,.3)}this.play(this.step%16,this.next),this.next+=60/this.bpm/4,this.step++,this.step%16===0&&this.bar++}}play(t,e){let i=this.level,s=zE[this.bar%4],r=this.duck;if(t===0&&this.pad(s.notes,e,60/this.bpm*4,r),i>=1&&((t===0||t===8||i>=2&&(t===4||t===12))&&this.kick(e,r),t%2===0&&this.bass(ja(s.root+(t%8===6?12:0)),e,r)),i>=2&&((t===4||t===12)&&this.snare(e,r),(t%2===0||i>=3)&&this.hat(e,t%4===2?.07:.035,r)),i>=3){let o=s.notes[t%3]+12+(t%8>=6?12:0);this.pluck(ja(o),e,.05*r,"square")}if(i>=4){let o=this.motif[t];o&&this.pluck(ja(o+12),e,.09*r,"sawtooth",.22)}i>=5&&t%4===0&&this.pluck(ja(s.notes[0]+24),e,.04*r,"triangle",.4)}env(t,e,i,s,r){t.gain.setValueAtTime(1e-4,e),t.gain.exponentialRampToValueAtTime(s,e+i),t.gain.exponentialRampToValueAtTime(1e-4,e+i+r)}pad(t,e,i,s){let r=this.ctx;for(let o of t)for(let a of[-7,7]){let c=r.createOscillator(),h=r.createGain();c.type="sawtooth",c.frequency.value=ja(o-12),c.detune.value=a,h.gain.setValueAtTime(1e-4,e),h.gain.exponentialRampToValueAtTime(.022*s,e+.4),h.gain.setValueAtTime(.022*s,e+i-.3),h.gain.exponentialRampToValueAtTime(1e-4,e+i+.2),c.connect(h).connect(this.filter),c.start(e),c.stop(e+i+.25)}}kick(t,e){let i=this.ctx,s=i.createOscillator(),r=i.createGain();s.frequency.setValueAtTime(140,t),s.frequency.exponentialRampToValueAtTime(42,t+.12),this.env(r,t,.003,.55*e,.22),s.connect(r).connect(this.comp),s.start(t),s.stop(t+.3)}bass(t,e,i){let s=this.ctx,r=s.createOscillator(),o=s.createGain(),a=s.createBiquadFilter();r.type="sawtooth",r.frequency.value=t,a.type="lowpass",a.frequency.setValueAtTime(900,e),a.frequency.exponentialRampToValueAtTime(220,e+.15),this.env(o,e,.005,.16*i,.17),r.connect(a).connect(o).connect(this.comp),r.start(e),r.stop(e+.25)}noiseHit(t,e,i,s,r,o){let a=this.ctx,c=a.createBufferSource(),h=a.createBiquadFilter(),l=a.createGain();c.buffer=this.noise,h.type=e,h.frequency.value=i,this.env(l,t,.002,s,r),c.connect(h).connect(l).connect(o),c.start(t,Math.random()*1.5),c.stop(t+r+.05)}snare(t,e){this.noiseHit(t,"bandpass",1800,.22*e,.16,this.comp);let i=this.ctx.createOscillator(),s=this.ctx.createGain();i.frequency.value=190,this.env(s,t,.002,.1*e,.08),i.connect(s).connect(this.comp),i.start(t),i.stop(t+.12)}hat(t,e,i){this.noiseHit(t,"highpass",7500,e*i,.04,this.comp)}pluck(t,e,i,s,r=.14){let o=this.ctx,a=o.createOscillator(),c=o.createGain();a.type=s,a.frequency.value=t,this.env(c,e,.004,i,r),a.connect(c),c.connect(this.filter),c.connect(this.delay),a.start(e),a.stop(e+r+.05)}};function Ja(){return Number(localStorage.getItem("esqui.best")||0)}function Q_(n){let t=Ja();return n>t?(localStorage.setItem("esqui.best",String(n)),!0):!1}async function wp(){try{let n=await fetch("api/scores",{cache:"no-store"});return n.ok?await n.json():null}catch{return null}}async function ty(n){try{let t=await fetch("api/scores",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(n)});return t.ok?await t.json():null}catch{return null}}function Tp(n){try{return JSON.parse(localStorage.getItem("esqui.race."+n))||null}catch{return null}}function ey(n,t,e){let i=Tp(n);return!i||t<i.time?(localStorage.setItem("esqui.race."+n,JSON.stringify({time:t,name:e})),!0):!1}async function _h(n){try{let t=await fetch("api/race?track="+encodeURIComponent(n),{cache:"no-store"});return t.ok?await t.json():null}catch{return null}}async function ny(n){try{let t=await fetch("api/race",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(n)});return t.ok?await t.json():null}catch{return null}}function ks(n){if(n==null)return"\u2014";let t=Math.floor(n/60),e=n-t*60;return`${t}:${e.toFixed(2).padStart(5,"0")}`}var J=n=>document.getElementById(n),HE=["#2ef2c8","#c39bff"],VE={magnet:"Atrae las monedas cercanas.",rocket:"Vuelas por encima de todo y recoges monedas en el aire.",shield:"Aguanta un choque sin perder vida.",x2:"Todos los puntos valen el doble.",jump:"Saltas mucho m\xE1s alto."},oy=J("scene"),GE=matchMedia("(pointer: coarse)").matches,Vo=localStorage.getItem("esqui.quality")||(GE?"low":"high"),Ft=new Ml(oy,{quality:Vo}),Ve=new uh,$n=[new Za,new Za],WE=new ph(oy),ve=new mh,Zn=new gh,wi="manual",Ee=1,Ti="survival",Go=null,ay=null,Ap=!1,nn="menu",Rp=[null,null],vh=[0,0],Mh=[0,0],yh=0,xh=0,tc=!1,ec={left:!1,right:!1,tuck:!1,jump:!1},yr=[!1,!1],Ka=0,Cp=0,ic=[],cy=Number(localStorage.getItem("esqui.sens")||1.3);$n.forEach(n=>n.sensitivity=cy);J("sens").value=cy;J("name1").value=localStorage.getItem("esqui.name")||"";J("name2").value=localStorage.getItem("esqui.name2")||"";J("best").textContent=Ja();var Ei=n=>J(`name${n+1}`).value.trim()||`Esquiador ${n+1}`;function xr(){ve.unlock(),ve.ctx&&(Zn.attach(ve.ctx,ve.noise),Zn.start())}addEventListener("pointerdown",xr,{once:!0});addEventListener("keydown",xr,{once:!0});var XE=["menu","modeScreen","calib","pause","over","help","topScreen"];function An(n){nn=n;for(let t of XE)J(t).hidden=t!==n;J("hud").hidden=!["play","pause","countdown"].includes(n),document.body.dataset.screen=n}An("menu");function bh(n){let t=n==="calib"?document.querySelector("#calib .cam"):document.querySelector("#pip .cam");Ve.video.parentElement!==t&&t.appendChild(Ve.video),J("pip").hidden=!(n==="pip"&&wi==="camera"&&localStorage.getItem("esqui.pip")!=="0"),J("pip").classList.toggle("duo",Ee>1),Ve.video.paused&&Ve.stream&&Ve.video.play().catch(()=>{})}var Ip=Z_();if(Ip!=="ok"){let n=J("camWarn");n.hidden=!1,n.innerHTML=Ip==="insecure"?'La c\xE1mara solo funciona con <b>https://</b> (o en <b>localhost</b>). En la red local abre la direcci\xF3n <b>https://\u2026:8443</b> que muestra el servidor e instala su certificado (<a href="esqui-ca.crt">esqui-ca.crt</a>). En Render ya va con HTTPS.':"Este navegador no permite usar la c\xE1mara. Prueba con Chrome, Edge, Firefox o Safari actualizados."}function Sh(){J("btnMute").textContent=ve.muted?"\u{1F507} Efectos":"\u{1F50A} Efectos",J("btnMusic").textContent=Zn.muted?"\u{1F3B5} M\xFAsica: no":"\u{1F3B5} M\xFAsica: s\xED",J("btnQuality").textContent=Vo==="high"?"\u2728 Gr\xE1ficos: altos":"\u26A1 Gr\xE1ficos: ligeros"}Sh();J("btnMute").onclick=()=>{xr(),ve.setMuted(!ve.muted),Sh()};J("btnMusic").onclick=()=>{xr(),Zn.setMuted(!Zn.muted),Sh()};J("btnQuality").onclick=()=>{Vo=Vo==="high"?"low":"high",localStorage.setItem("esqui.quality",Vo),Ft.setQuality(Vo),Sh()};J("name1").oninput=()=>localStorage.setItem("esqui.name",J("name1").value.trim());J("name2").oninput=()=>localStorage.setItem("esqui.name2",J("name2").value.trim());J("btnHelp").onclick=()=>An("help");J("btnHelpBack").onclick=()=>An("menu");J("btnTop").onclick=()=>{An("topScreen"),my("survival")};J("btnTopBack").onclick=()=>An("menu");J("powerHelp").innerHTML=Object.entries(_i).map(([n,t])=>`<div class="ph"><img src="${Zd(n)}" alt=""><div><b>${t.name}</b> <small>${t.time} s</small><br>${VE[n]}</div></div>`).join("");J("btnKeys1").onclick=()=>{Ti="survival",Go=null,uy(1)};J("btnCam1").onclick=()=>{Ti="survival",Go=null,Dp(1)};J("btnKeys2").onclick=()=>ly("keys");J("btnCam2").onclick=()=>ly("camera");function ly(n){xr(),ay=n,J("trackList").innerHTML=ho.map(t=>{let e=Tp(t.id);return`<button class="track-btn" data-track="${t.id}" style="--tc:${t.color}"><b>${t.name}</b><span>${t.len} m</span>
      <small data-rec="${t.id}">${e?`Tu r\xE9cord: ${ks(e.time)}`:"Sin r\xE9cord todav\xEDa"}</small></button>`}).join(""),J("trackList").querySelectorAll(".track-btn").forEach(t=>t.onclick=()=>{Ti="race",Go=ho.find(e=>e.id===t.dataset.track),hy()}),An("modeScreen"),ho.forEach(async t=>{let e=await _h(t.id),i=document.querySelector(`[data-rec="${t.id}"]`);i&&e&&e[0]&&(i.textContent=`R\xE9cord: ${ks(e[0].time)} \xB7 ${e[0].name}`)})}function hy(){ay==="camera"?Dp(2):uy(2)}J("btnSurvival").onclick=()=>{Ti="survival",Go=null,hy()};J("btnModeBack").onclick=()=>An("menu");function uy(n){xr(),wi="manual",Ee=n,Ve.stop(),nc()}async function Dp(n){if(xr(),Ip!=="ok"){J("camWarn").classList.add("shake"),setTimeout(()=>J("camWarn").classList.remove("shake"),500);return}wi="camera",Ee=n,Rp[0]=Rp[1]=null,An("calib"),bh("calib"),Up();try{await Ve.setPeople(n),Ve.running||await Ve.start(t=>{t&&(J("calibMsg").textContent=t)}),J("camInfo").textContent=`Detector: ${Ve.delegate}. Todo se procesa en este dispositivo; el v\xEDdeo no sale de aqu\xED.`}catch(t){console.error(t),J("calibMsg").textContent=t.name==="NotAllowedError"?"No hay permiso para usar la c\xE1mara. Act\xEDvalo en el navegador y vuelve a intentarlo.":t.name==="NotFoundError"?"No encuentro ninguna c\xE1mara en este dispositivo.":"No pude iniciar la c\xE1mara o el detector: "+(t.message||t)}}function Up(){$n.forEach(t=>t.startCalibration()),Mh[0]=Mh[1]=0,yr[0]=yr[1]=!1,Ka=0,Object.keys(ec).forEach(t=>ec[t]=!1),document.querySelectorAll("#tests li").forEach(t=>t.classList.remove("done")),J("tests").hidden=!0,J("btnGo").disabled=!0;let n=Ee>1;J("calibTitle").textContent=n?Ti==="race"?`Carrera \xB7 Pista ${Go.name}`:"Calibraci\xF3n \xB7 2 jugadores":"Calibraci\xF3n",document.querySelector(".split-guide").hidden=!n,J("calibSteps").innerHTML=n?"<li>Apoya el dispositivo a la altura del pecho. Poneos los dos a unos <b>3 metros</b>, separados.</li><li><b>Jugador 1 a la izquierda</b> de la pantalla, <b>jugador 2 a la derecha</b>. Que se vean hombros y caderas.</li><li>Quedaos <b>quietos y derechos</b> un momento.</li>":"<li>Apoya el dispositivo a la altura del pecho y al\xE9jate unos <b>2 metros</b>.</li><li>Que se vean tus <b>hombros y caderas</b>, con buena luz.</li><li>Qu\xE9date <b>quieto y derecho</b> un momento.</li>",J("calibPlayers").innerHTML=Array.from({length:Ee},(t,e)=>`
    <div class="cp p${e+1}">
      <div class="cp-head"><b>${n?`J${e+1} \xB7 `:""}${Op(Ei(e))}</b><span class="cp-status">Buscando\u2026</span></div>
      <div class="progress"><div class="bar"></div></div>
      <div class="lean mini"><div class="lean-track"><i class="mid"></i><div class="dot"></div></div></div>
    </div>`).join("")}J("btnRecal").onclick=Up;J("btnBack").onclick=()=>Fp();J("btnGo").onclick=()=>nc();J("sens").oninput=()=>{$n.forEach(n=>n.sensitivity=Number(J("sens").value)),localStorage.setItem("esqui.sens",J("sens").value)};function qE(n){if(!Ve.running)return;let t=n/1e3,e=Ee>1,i=document.querySelectorAll("#calibPlayers .cp"),s=!0,r=[!1,!1];for(let a=0;a<Ee;a++){let c=$n[a],h=i[a],l=t-c.seenAt<.5,d;c.calibrated?(h.querySelector(".bar").style.width="100%",c.jumps>Mh[a]&&(Mh[a]=c.jumps,r[a]=!0,e&&!yr[a]&&(yr[a]=!0,ve.coin())),d=l?e?yr[a]?"\xA1Listo! \u2713":"Salta para empezar":"Listo \u2713":"No te veo"):(s=!1,d=l?c.hipsVisible?"Quieto\u2026":"Al\xE9jate un poco (no veo las caderas)":"No te veo",h.querySelector(".bar").style.width=`${Math.round(c.progress*100)}%`),h.querySelector(".cp-status").textContent=d,h.classList.toggle("ok",c.calibrated&&l);let u=h.querySelector(".dot");u.style.left=`${50+c.steer*46}%`,u.classList.toggle("tuck",c.tuck>.5)}let o;if(!s)Ve.people.length?e&&Ve.people.length<2?o="Solo veo a una persona. Separaos un poco y que se vea a los dos enteros.":o=e?"Quedaos quietos y derechos\u2026":$n[0].hipsVisible?"Qu\xE9date quieto y derecho\u2026":"Al\xE9jate un poco m\xE1s: no veo tus caderas. Qu\xE9date quieto\u2026":o=e?"No os veo. Poneos los dos delante de la c\xE1mara, a unos 3 metros.":"No te veo. Col\xF3cate delante de la c\xE1mara, a unos 2 metros.";else if(e)J("btnGo").disabled=!1,o="\xA1Listos! Saltad los dos para empezar (o pulsad \xAB\xA1A esquiar!\xBB)",yr[0]&&yr[1]&&(Ka||=n,o="\xA1Vamos!",n-Ka>800&&nc());else{J("btnGo").disabled=!1,J("tests").hidden=!1;let a=$n[0];o="\xA1Listo! Prueba los movimientos o pulsa \xAB\xA1A esquiar!\xBB";let c=h=>{ec[h]||(ec[h]=!0,document.querySelector(`#tests li[data-t="${h}"]`).classList.add("done"),ve.coin())};a.steer<-.6&&c("left"),a.steer>.6&&c("right"),a.tuck>.6&&c("tuck"),r[0]&&c("jump"),Object.values(ec).every(Boolean)&&(Ka||=n,o="\xA1Perfecto! Empezamos\u2026",n-Ka>1200&&nc())}J("calibMsg").textContent=o}var Pp=0,Qa=0;function nc(){Ft.startRun(Ee,{mode:Ti,track:Go}),Ap=!1;for(let n=0;n<2;n++)vh[n]=$n[n].jumps;tc=!1,Cp=1,$E(),dy()}function dy(){An("countdown"),bh("pip"),Ft.state!=="countdown"&&(Ft.state="countdown"),Qa=3,Pp=performance.now(),J("countdown").hidden=!1,J("countdown").textContent="3",Lp(J("countdown")),ve.beep(!1)}function YE(n){nn==="countdown"&&n-Pp>700&&(Pp=n,Qa--,Qa>0?(J("countdown").textContent=String(Qa),ve.beep(!1),Lp(J("countdown"))):Qa===0?(J("countdown").textContent="\xA1YA!",ve.beep(!0),Lp(J("countdown")),Ft.state==="countdown"?Ft.go():Ft.state="play"):(J("countdown").hidden=!0,An("play")))}function Lp(n){n.style.animation="none",n.offsetWidth,n.style.animation=""}function Eh(n){Ft.state==="play"&&(Ft.state="paused",tc=n==="lost",J("pauseTitle").textContent=tc?Ee>1?"No os veo":"No te veo":"Pausa",J("pauseMsg").textContent=tc?"Volved delante de la c\xE1mara y seguimos solos.":"",J("btnRecal2").hidden=wi!=="camera",An("pause"),bh("pip"))}function Np(){for(let n=0;n<2;n++)vh[n]=$n[n].jumps;dy()}function Fp(){Ve.stop(),Ft.idle(),An("menu"),J("best").textContent=Ja()}J("btnPause").onclick=()=>Eh("user");J("btnResume").onclick=Np;J("btnQuit").onclick=Fp;J("btnRecal2").onclick=()=>{Ft.state="idle",An("calib"),bh("calib"),Up()};J("btnAgain").onclick=()=>{wi==="camera"&&!Ve.running?Dp(Ee):nc()};J("btnMenu").onclick=Fp;J("pip").onclick=()=>{localStorage.setItem("esqui.pip","0"),J("pip").hidden=!0};addEventListener("keydown",n=>{if((n.code==="KeyP"||n.code==="Escape")&&(nn==="play"?Eh("user"):nn==="pause"&&Np()),n.code==="KeyC"&&wi==="camera"){let t=J("pip").hidden;localStorage.setItem("esqui.pip",t?"1":"0"),J("pip").hidden=!t}});document.addEventListener("visibilitychange",()=>{document.hidden&&Eh("user")});function $E(){let n=J("views");n.innerHTML="",ic=Ft.players.map((t,e)=>{let i=J("viewTpl").content.firstElementChild.cloneNode(!0);i.classList.add(`p${e+1}`),Ee>1&&i.classList.add("duo");let s=Ti==="race";s&&i.classList.add("race"),i.querySelector(".racebox").hidden=!s,i.querySelector(".racebar").hidden=!s,i.querySelector(".rdot.d2").hidden=Ee<2;let r=i.querySelector(".tag");r.textContent=Ee>1?`J${e+1} \xB7 ${Ei(e)}`:"",r.hidden=Ee===1,n.appendChild(i);let o=a=>i.querySelector(a);return{root:i,k:Object.fromEntries([...i.querySelectorAll("[data-k]")].map(a=>[a.dataset.k,a])),powers:o(".powers"),combo:o(".combo"),toast:o(".toast"),out:o(".outmsg"),dot:o(".dot"),tuck:o(".tuck"),speed:o(".speedlines"),cache:{},pw:{},toastTimer:0,rtime:o(".rtime"),rplace:o(".rplace"),rleft:o(".rleft"),dots:[o(".rdot.d1"),o(".rdot.d2")],fin:o(".finishmsg"),fplace:o(".fplace"),ftime:o(".ftime"),fwait:o(".finishmsg small")}}),fy()}function fy(){Ft.views.forEach((n,t)=>{let e=ic[t];e&&Object.assign(e.root.style,{left:n.x+"px",top:n.y+"px",width:n.w+"px",height:n.h+"px"})})}function ZE(n){Ft.players.forEach((t,e)=>{let i=ic[e];if(!i)return;let s=(c,h)=>{i.cache[c]!==h&&(i.cache[c]=h,i.k[c].textContent=h)};s("score",Ft.score(t)),s("dist",Math.floor(t.dist)),s("coins",t.coins),s("speed",Math.round(t.speed*3.6)),s("lives","\u2764".repeat(Math.max(0,t.lives))+"\u2661".repeat(Math.max(0,Kd-t.lives)));let r=t.combo>1?`Racha \xD7${t.combo}`:"";i.cache.combo!==r&&(i.cache.combo=r,i.combo.textContent=r);for(let c in t.power){let h=t.power[c],l=i.pw[c];if(h>0&&!l&&(l=i.pw[c]=document.createElement("div"),l.className="pw",l.style.setProperty("--c",_i[c].color),l.innerHTML=`<img src="${Zd(c)}" alt=""><span><i></i></span>`,i.powers.appendChild(l)),l){if(h<=0){l.remove(),delete i.pw[c];continue}l.querySelector("i").style.width=`${h/_i[c].time*100}%`,l.classList.toggle("ending",h<2)}}let o=t.speed*3.6,a=t.power.rocket>0?1:Math.max(0,Math.min(1,(o-85)/40));if(Math.abs((i.cache.sl??-1)-a)>.02&&(i.cache.sl=a,i.speed.style.opacity=a),i.out.hidden=t.alive||Ee===1,Ti==="race"){let c=Ft.trackDef.len,h=ks(t.finished?t.finishTime:Ft.raceTime);i.cache.rt!==h&&(i.cache.rt=h,i.rtime.textContent=h);let l=Ee>1?`${jE(t)}\xBA`:"";i.cache.rp!==l&&(i.cache.rp=l,i.rplace.textContent=l);let d=t.finished?"\xA1Meta!":`faltan ${Math.max(0,Math.ceil(c-t.dist))} m`;i.cache.rl!==d&&(i.cache.rl=d,i.rleft.textContent=d),Ft.players.forEach((u,f)=>{i.dots[f].style.left=`${Math.min(100,u.dist/c*100)}%`}),t.finished?(i.fin.hidden=!1,i.fwait.hidden=Ee<2||Ft.players.every(u=>u.finished)):i.fin.hidden=!0}else i.fin.hidden=!0;i.dot.style.left=`${50+(n[e]?.steer||0)*46}%`,i.tuck.classList.toggle("on",(n[e]?.tuck||0)>.5)})}function jE(n){return[...Ft.players].sort((e,i)=>e.finished&&i.finished?e.place-i.place:e.finished?-1:i.finished?1:i.dist-e.dist).indexOf(n)+1}function vr(n,t,e=""){let i=ic[n];i&&(i.toast.textContent=t,i.toast.className="toast show "+e,clearTimeout(i.toastTimer),i.toastTimer=setTimeout(()=>i.toast.className="toast",900))}var iy=0;function sy(n){let t=J("banner");t.textContent=n,t.classList.remove("show"),t.offsetWidth,t.classList.add("show"),clearTimeout(iy),iy=setTimeout(()=>t.classList.remove("show"),1800)}Ft.on("coin",()=>ve.coin());Ft.on("gate",({pid:n,pts:t,combo:e})=>{ve.gate(e),vr(n,`Puerta +${t}`,"good")});Ft.on("gateMiss",({pid:n})=>{ve.miss(),vr(n,"Puerta fallada","bad")});Ft.on("jump",()=>ve.jump());Ft.on("land",()=>ve.land());Ft.on("ramp",({pid:n})=>{ve.ramp(),vr(n,"\xA1Gran salto!","good")});Ft.on("clear",({pid:n})=>vr(n,"\xA1Salvado! +10","good"));Ft.on("power",({pid:n,type:t})=>{t==="rocket"?ve.rocket():ve.power(),vr(n,`\xA1${_i[t].name}!`,"power")});Ft.on("powerEnd",()=>ve.powerEnd());Ft.on("finish",({pid:n,time:t,place:e})=>{ve.fanfare();let i=ic[n];i&&(i.fplace.textContent=Ee>1?`${e}\xBA`:"\xA1Meta!",i.ftime.textContent=ks(t))});Ft.on("shieldBreak",({pid:n})=>{ve.shieldBreak(),vr(n,"\xA1El escudo te salv\xF3!","good")});Ft.on("crash",({pid:n,lives:t})=>{ve.crash(),Zn.setDuck(.4),setTimeout(()=>Zn.setDuck(1),700),vr(n,t>0?"\xA1Ay!":Ee>1?"\xA1Fuera!":"\xA1Se acab\xF3!","bad"),navigator.vibrate&&navigator.vibrate(150)});Ft.on("over",n=>Ti==="race"?JE(n):KE(n));async function JE(n){let t=Ft.trackDef,e=n.length>1,i=n.filter(c=>c.finished).sort((c,h)=>c.time-h.time),s=i[0];J("overTitle").textContent=e?s?`\xA1Gana ${Ei(s.pid)}!`:"Nadie lleg\xF3 a la meta":`Pista ${t.name}: ${ks(s?.time)}`;let r=!1,o=n.map(c=>{let h=c.finished&&ey(t.id,c.time,Ei(c.pid));return h&&(r=!0),h});J("newBest").hidden=!r,J("newBest").textContent=`\xA1Nuevo r\xE9cord en la pista ${t.name}!`,J("results").className="results"+(e?" duo":""),J("results").innerHTML=n.map((c,h)=>{let l=s&&c.finished&&c!==s?` (+${(c.time-s.time).toFixed(2)} s)`:"";return`<div class="res p${h+1} ${e&&s===c?"win":""}">
      ${e?`<div class="res-name">${s===c?"\u{1F451} ":""}J${h+1} \xB7 ${Op(Ei(h))}</div>`:""}
      <div class="rt">${c.finished?ks(c.time):"No lleg\xF3"}</div>
      <div class="rp">${c.finished?`${c.place}\xBA puesto${l}`:`${c.distance} de ${t.len} m`} \xB7 ${c.coins} monedas \xB7 ${c.maxKmh} km/h m\xE1x.</div>
      ${o[h]?'<span class="rec">\xA1Tu mejor tiempo!</span>':""}
    </div>`}).join(""),J("topTitle").textContent=`Mejores tiempos \xB7 Pista ${t.name}`,An("over"),Zn.setIntensity(0),J("topList").innerHTML='<li class="muted">Cargando\u2026</li>';let a=null;for(let c of i)a=await ny({track:t.id,name:Ei(c.pid),time:c.time,camera:wi==="camera"})||a;py(J("topList"),a?a.top:await _h(t.id))}function py(n,t){if(!t){n.innerHTML='<li class="muted">La tabla compartida no est\xE1 disponible (\xBFabriste el archivo sin servidor?).</li>';return}if(!t.length){n.innerHTML='<li class="muted">Todav\xEDa no hay tiempos en esta pista.</li>';return}n.innerHTML="";let e=new Set(Array.from({length:Ee},(i,s)=>Ei(s)));t.slice(0,10).forEach(i=>{let s=document.createElement("li");nn==="over"&&e.has(i.name)&&(s.className="me");let r=document.createElement("span");r.textContent=`${i.camera?"\u{1F4F7} ":""}${i.name} `;let o=document.createElement("small");o.textContent=i.date||"",r.appendChild(o);let a=document.createElement("b");a.textContent=ks(i.time),s.append(r,a),n.appendChild(s)})}function my(n){J("topTabs").innerHTML=[["survival","\u2764\uFE0F Supervivencia"],...ho.map(t=>[t.id,`\u{1F3C1} ${t.name}`])].map(([t,e])=>`<button data-tab="${t}" class="${t===n?"on":""}">${e}</button>`).join(""),J("topTabs").querySelectorAll("button").forEach(t=>t.onclick=()=>my(t.dataset.tab)),J("topList2").innerHTML='<li class="muted">Cargando\u2026</li>',n==="survival"?wp().then(t=>gy(J("topList2"),t)):_h(n).then(t=>py(J("topList2"),t))}async function KE(n){J("topTitle").textContent="Mejores marcas",J("newBest").textContent="\xA1Nuevo r\xE9cord personal!";let t=Math.max(...n.map(o=>o.score)),e=Q_(t);J("newBest").hidden=!e,J("best").textContent=Ja();let i=n.length>1,s=i?n[0].score===n[1].score?-1:n[0].score>n[1].score?0:1:0;J("overTitle").textContent=i?s<0?"\xA1Empate!":`\xA1Gana ${Ei(s)}!`:"\xA1Fin de la bajada!",J("results").className="results"+(i?" duo":""),J("results").innerHTML=n.map((o,a)=>`
    <div class="res p${a+1} ${i&&s===a?"win":""}">
      ${i?`<div class="res-name">${s===a?"\u{1F451} ":""}J${a+1} \xB7 ${Op(Ei(a))}</div>`:""}
      <div class="final">
        <div><b>${o.score}</b><small>puntos</small></div><div><b>${o.distance}</b><small>metros</small></div>
        <div><b>${o.coins}</b><small>monedas</small></div><div><b>${o.gates}</b><small>puertas</small></div>
        <div><b>${o.maxKmh}</b><small>km/h m\xE1x.</small></div>
      </div>
    </div>`).join(""),An("over"),Zn.setIntensity(0),J("topList").innerHTML='<li class="muted">Cargando\u2026</li>';let r=null;for(let o of n)r=await ty({name:Ei(o.pid),score:o.score,distance:o.distance,coins:o.coins,camera:wi==="camera"})||r;gy(J("topList"),r?r.top:await wp())}function Op(n){return String(n).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t])}function gy(n,t){if(!t){n.innerHTML='<li class="muted">La tabla compartida no est\xE1 disponible (\xBFabriste el archivo sin servidor?).</li>';return}if(!t.length){n.innerHTML='<li class="muted">Todav\xEDa no hay marcas. \xA1S\xE9 el primero!</li>';return}n.innerHTML="";let e=new Set(Array.from({length:Ee},(i,s)=>Ei(s)));t.slice(0,10).forEach(i=>{let s=document.createElement("li");nn==="over"&&e.has(i.name)&&(s.className="me");let r=document.createElement("span");r.textContent=`${i.camera?"\u{1F4F7} ":""}${i.name}`;let o=document.createElement("b");o.textContent=i.score,s.append(r,o),n.appendChild(s)})}function _y(){Ft.resize(innerWidth,innerHeight),fy()}addEventListener("resize",_y);_y();var ry=performance.now();function yy(n){requestAnimationFrame(yy);let t=Math.min(.05,(n-ry)/1e3);ry=n;let e=n/1e3;if(wi==="camera"&&Ve.running&&Ve.tick(n)){let o=j_(Ve.people,Ee,Rp);o.forEach((c,h)=>{c&&$n[h].update(c,Ve.aspect,e)});let a=nn==="calib"?J("calibCanvas"):J("pip").querySelector("canvas");a.closest("[hidden]")||Ve.draw(a,o.map((c,h)=>({lm:c,color:$n[h].calibrated?HE[h]:"#ffd21f",label:Ee>1?`J${h+1}`:""})))}nn==="calib"&&qE(n),YE(n);let i=[];for(let o=0;o<Ee;o++){let a=WE.read(t,Ee===1?"all":o===0?"wasd":"arrows"),c=a,h=$n[o];if(wi==="camera"&&h.calibrated&&nn!=="calib"){let l=h.jumps>vh[o];vh[o]=h.jumps,c={steer:Math.abs(a.steer)>.05?a.steer:h.steer,tuck:Math.max(a.tuck,h.tuck),jump:l||a.jump}}i.push(c)}wi==="camera"&&(nn==="play"||nn==="pause")&&(Ft.players.every(a=>!a.alive||e-$n[a.id].seenAt<.4)?(yh=0,xh||=n):(xh=0,yh||=n),nn==="play"&&yh&&n-yh>1500&&Eh("lost"),nn==="pause"&&tc&&xh&&n-xh>700&&Np()),Ft.update(t,i),Ft.render(),Ft.adapt(t);let s=0;if(Ft.state==="play"||nn==="countdown"){let o=Ft.lead;if(Ti==="race"){let a=o/Ft.trackDef.len;s=a<.2?1:a<.5?2:a<.8?3:4,a>=.8&&a<1&&!Ap&&Ft.state==="play"&&(Ap=!0,sy("\xA1\xDAltimo tramo!"))}else s=o<150?1:o<500?2:o<1e3?3:4}Ft.state==="play"&&s>Cp&&s>=2&&((Ti!=="race"||s<4)&&sy("\xA1Sube el ritmo!"),ve.levelUp()),Ft.state==="play"&&(Cp=s),Zn.setIntensity(s,Ft.state==="play"&&Ft.players.some(o=>o.power.rocket>0)),nn==="pause"?Zn.setDuck(.5):nn==="play"&&Zn.setDuck(1);let r=Ft.players.reduce((o,a)=>a.speed>o.speed?a:o,Ft.players[0]);ve.ambient(r.speed,i[Ft.players.indexOf(r)]?.steer||0,r.grounded,Ft.state==="play"),(nn==="play"||nn==="countdown"||nn==="pause")&&ZE(i)}requestAnimationFrame(yy);window.esqui={game:Ft,tracker:Ve,motions:$n,music:Zn};})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
