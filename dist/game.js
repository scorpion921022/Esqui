(()=>{var Ry=0,Jp=1,Cy=2;var xl=1,Iy=2,ts=3,Cs=0,mn=1,ns=2,As=0,Wr=1,$r=2,jp=3,Kp=4,Py=5,Zs=100,Ly=101,Dy=102,Uy=103,Ny=104,Fy=200,Oy=201,By=202,ky=203,du=204,fu=205,zy=206,Hy=207,Vy=208,Gy=209,Wy=210,Xy=211,qy=212,Yy=213,$y=214,pu=0,mu=1,gu=2,Zr=3,_u=4,yu=5,xu=6,vu=7,vl=0,Zy=1,Jy=2,Rs=0,jy=1,Ky=2,Qy=3,kd=4,tx=5,ex=6,nx=7;var o0=300,Jr=301,jr=302,Mu=303,bu=304,Ml=306,Qs=1e3,js=1001,Su=1002,Fn=1003,ix=1004;var ac=1005;var Ii=1006,Ph=1007;var Ks=1008;var os=1009,a0=1010,c0=1011,la=1012,zd=1013,tr=1014,Pi=1015,ba=1016,Hd=1017,Vd=1018,Kr=1020,l0=35902,h0=1021,u0=1022,gi=1023,d0=1024,f0=1025,Xr=1026,Qr=1027,Gd=1028,Wd=1029,p0=1030,Xd=1031;var qd=1033,Bc=33776,kc=33777,zc=33778,Hc=33779,wu=35840,Eu=35841,Tu=35842,Au=35843,Ru=36196,Cu=37492,Iu=37496,Pu=37808,Lu=37809,Du=37810,Uu=37811,Nu=37812,Fu=37813,Ou=37814,Bu=37815,ku=37816,zu=37817,Hu=37818,Vu=37819,Gu=37820,Wu=37821,Vc=36492,Xu=36494,qu=36495,m0=36283,Yu=36284,$u=36285,Zu=36286;var Gc=2300,Ju=2301,Lh=2302,Qp=2400,tm=2401,em=2402;var sx=3200,rx=3201;var Yd=0,ox=1,Es="",We="srgb",ao="srgb-linear",bl="linear",me="srgb";var Sr=7680;var nm=519,ax=512,cx=513,lx=514,g0=515,hx=516,ux=517,dx=518,fx=519,ju=35044;var im="300 es",is=2e3,Wc=2001,Is=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Dh=Math.PI/180,Ku=180/Math.PI;function ss(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(fn[n&255]+fn[n>>8&255]+fn[n>>16&255]+fn[n>>24&255]+"-"+fn[t&255]+fn[t>>8&255]+"-"+fn[t>>16&15|64]+fn[t>>24&255]+"-"+fn[e&63|128]+fn[e>>8&255]+"-"+fn[e>>16&255]+fn[e>>24&255]+fn[i&255]+fn[i>>8&255]+fn[i>>16&255]+fn[i>>24&255]).toLowerCase()}function an(n,t,e){return Math.max(t,Math.min(e,n))}function px(n,t){return(n%t+t)%t}function Uh(n,t,e){return(1-e)*n+e*t}function Ci(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function ge(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var et=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(an(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},$t=class n{constructor(t,e,i,s,r,o,a,c,h){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,h)}set(t,e,i,s,r,o,a,c,h){let l=this.elements;return l[0]=t,l[1]=s,l[2]=a,l[3]=e,l[4]=r,l[5]=c,l[6]=i,l[7]=o,l[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],h=i[1],l=i[4],d=i[7],u=i[2],f=i[5],m=i[8],_=s[0],g=s[3],p=s[6],M=s[1],b=s[4],y=s[7],L=s[2],T=s[5],C=s[8];return r[0]=o*_+a*M+c*L,r[3]=o*g+a*b+c*T,r[6]=o*p+a*y+c*C,r[1]=h*_+l*M+d*L,r[4]=h*g+l*b+d*T,r[7]=h*p+l*y+d*C,r[2]=u*_+f*M+m*L,r[5]=u*g+f*b+m*T,r[8]=u*p+f*y+m*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],h=t[7],l=t[8];return e*o*l-e*a*h-i*r*l+i*a*c+s*r*h-s*o*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],h=t[7],l=t[8],d=l*o-a*h,u=a*c-l*r,f=h*r-o*c,m=e*d+i*u+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return t[0]=d*_,t[1]=(s*h-l*i)*_,t[2]=(a*i-s*o)*_,t[3]=u*_,t[4]=(l*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=f*_,t[7]=(i*c-h*e)*_,t[8]=(o*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let c=Math.cos(r),h=Math.sin(r);return this.set(i*c,i*h,-i*(c*o+h*a)+o+t,-s*h,s*c,-s*(-h*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Nh.makeScale(t,e)),this}rotate(t){return this.premultiply(Nh.makeRotation(-t)),this}translate(t,e){return this.premultiply(Nh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Nh=new $t;function _0(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Xc(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function mx(){let n=Xc("canvas");return n.style.display="block",n}var sm={};function ia(n){n in sm||(sm[n]=!0,console.warn(n))}function gx(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function _x(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function yx(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var se={enabled:!0,workingColorSpace:ao,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===me&&(n.r=rs(n.r),n.g=rs(n.g),n.b=rs(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===me&&(n.r=qr(n.r),n.g=qr(n.g),n.b=qr(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Es?bl:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function rs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function qr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var rm=[.64,.33,.3,.6,.15,.06],om=[.2126,.7152,.0722],am=[.3127,.329],cm=new $t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),lm=new $t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);se.define({[ao]:{primaries:rm,whitePoint:am,transfer:bl,toXYZ:cm,fromXYZ:lm,luminanceCoefficients:om,workingColorSpaceConfig:{unpackColorSpace:We},outputColorSpaceConfig:{drawingBufferColorSpace:We}},[We]:{primaries:rm,whitePoint:am,transfer:me,toXYZ:cm,fromXYZ:lm,luminanceCoefficients:om,outputColorSpaceConfig:{drawingBufferColorSpace:We}}});var wr,Qu=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{wr===void 0&&(wr=Xc("canvas")),wr.width=t.width,wr.height=t.height;let i=wr.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=wr}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Xc("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=rs(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(rs(e[i]/255)*255):e[i]=rs(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},xx=0,qc=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:xx++}),this.uuid=ss(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Fh(s[o].image)):r.push(Fh(s[o]))}else r=Fh(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Fh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Qu.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var vx=0,Cn=class n extends Is{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=js,s=js,r=Ii,o=Ks,a=gi,c=os,h=n.DEFAULT_ANISOTROPY,l=Es){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vx++}),this.uuid=ss(),this.name="",this.source=new qc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=c,this.offset=new et(0,0),this.repeat=new et(1,1),this.center=new et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $t,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==o0)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Qs:t.x=t.x-Math.floor(t.x);break;case js:t.x=t.x<0?0:1;break;case Su:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Qs:t.y=t.y-Math.floor(t.y);break;case js:t.y=t.y<0?0:1;break;case Su:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Cn.DEFAULT_IMAGE=null;Cn.DEFAULT_MAPPING=o0;Cn.DEFAULT_ANISOTROPY=1;var Oe=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,h=c[0],l=c[4],d=c[8],u=c[1],f=c[5],m=c[9],_=c[2],g=c[6],p=c[10];if(Math.abs(l-u)<.01&&Math.abs(d-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(l+u)<.1&&Math.abs(d+_)<.1&&Math.abs(m+g)<.1&&Math.abs(h+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(h+1)/2,y=(f+1)/2,L=(p+1)/2,T=(l+u)/4,C=(d+_)/4,I=(m+g)/4;return b>y&&b>L?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=T/i,r=C/i):y>L?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=T/s,r=I/s):L<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),i=C/r,s=I/r),this.set(i,s,r,e),this}let M=Math.sqrt((g-m)*(g-m)+(d-_)*(d-_)+(u-l)*(u-l));return Math.abs(M)<.001&&(M=1),this.x=(g-m)/M,this.y=(d-_)/M,this.z=(u-l)/M,this.w=Math.acos((h+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},td=class extends Is{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Oe(0,0,t,e),this.scissorTest=!1,this.viewport=new Oe(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ii,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new Cn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new qc(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},as=class extends td{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Yc=class extends Cn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Fn,this.minFilter=Fn,this.wrapR=js,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ed=class extends Cn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Fn,this.minFilter=Fn,this.wrapR=js,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var _i=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],h=i[s+1],l=i[s+2],d=i[s+3],u=r[o+0],f=r[o+1],m=r[o+2],_=r[o+3];if(a===0){t[e+0]=c,t[e+1]=h,t[e+2]=l,t[e+3]=d;return}if(a===1){t[e+0]=u,t[e+1]=f,t[e+2]=m,t[e+3]=_;return}if(d!==_||c!==u||h!==f||l!==m){let g=1-a,p=c*u+h*f+l*m+d*_,M=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){let L=Math.sqrt(b),T=Math.atan2(L,p*M);g=Math.sin(g*T)/L,a=Math.sin(a*T)/L}let y=a*M;if(c=c*g+u*y,h=h*g+f*y,l=l*g+m*y,d=d*g+_*y,g===1-a){let L=1/Math.sqrt(c*c+h*h+l*l+d*d);c*=L,h*=L,l*=L,d*=L}}t[e]=c,t[e+1]=h,t[e+2]=l,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],c=i[s+1],h=i[s+2],l=i[s+3],d=r[o],u=r[o+1],f=r[o+2],m=r[o+3];return t[e]=a*m+l*d+c*f-h*u,t[e+1]=c*m+l*u+h*d-a*f,t[e+2]=h*m+l*f+a*u-c*d,t[e+3]=l*m-a*d-c*u-h*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,h=a(i/2),l=a(s/2),d=a(r/2),u=c(i/2),f=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=u*l*d+h*f*m,this._y=h*f*d-u*l*m,this._z=h*l*m+u*f*d,this._w=h*l*d-u*f*m;break;case"YXZ":this._x=u*l*d+h*f*m,this._y=h*f*d-u*l*m,this._z=h*l*m-u*f*d,this._w=h*l*d+u*f*m;break;case"ZXY":this._x=u*l*d-h*f*m,this._y=h*f*d+u*l*m,this._z=h*l*m+u*f*d,this._w=h*l*d-u*f*m;break;case"ZYX":this._x=u*l*d-h*f*m,this._y=h*f*d+u*l*m,this._z=h*l*m-u*f*d,this._w=h*l*d+u*f*m;break;case"YZX":this._x=u*l*d+h*f*m,this._y=h*f*d+u*l*m,this._z=h*l*m-u*f*d,this._w=h*l*d-u*f*m;break;case"XZY":this._x=u*l*d-h*f*m,this._y=h*f*d-u*l*m,this._z=h*l*m+u*f*d,this._w=h*l*d+u*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],h=e[2],l=e[6],d=e[10],u=i+a+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(l-c)*f,this._y=(r-h)*f,this._z=(o-s)*f}else if(i>a&&i>d){let f=2*Math.sqrt(1+i-a-d);this._w=(l-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+h)/f}else if(a>d){let f=2*Math.sqrt(1+a-i-d);this._w=(r-h)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+l)/f}else{let f=2*Math.sqrt(1+d-i-a);this._w=(o-s)/f,this._x=(r+h)/f,this._y=(c+l)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(an(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,h=e._z,l=e._w;return this._x=i*l+o*a+s*h-r*c,this._y=s*l+o*c+r*a-i*h,this._z=r*l+o*h+i*c-s*a,this._w=o*l-i*a-s*c-r*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*i+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let h=Math.sqrt(c),l=Math.atan2(h,a),d=Math.sin((1-e)*l)/h,u=Math.sin(e*l)/h;return this._w=o*d+this._w*u,this._x=i*d+this._x*u,this._y=s*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(hm.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(hm.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,h=2*(o*s-a*i),l=2*(a*e-r*s),d=2*(r*i-o*e);return this.x=e+c*h+o*d-a*l,this.y=i+c*l+a*h-r*d,this.z=s+c*d+r*l-o*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Oh.copy(this).projectOnVector(t),this.sub(Oh)}reflect(t){return this.sub(Oh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(an(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Oh=new P,hm=new _i,cs=class{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(fi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(fi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=fi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,fi):fi.fromBufferAttribute(r,o),fi.applyMatrix4(t.matrixWorld),this.expandByPoint(fi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),cc.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),cc.copy(i.boundingBox)),cc.applyMatrix4(t.matrixWorld),this.union(cc)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,fi),fi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter($o),lc.subVectors(this.max,$o),Er.subVectors(t.a,$o),Tr.subVectors(t.b,$o),Ar.subVectors(t.c,$o),xs.subVectors(Tr,Er),vs.subVectors(Ar,Tr),Vs.subVectors(Er,Ar);let e=[0,-xs.z,xs.y,0,-vs.z,vs.y,0,-Vs.z,Vs.y,xs.z,0,-xs.x,vs.z,0,-vs.x,Vs.z,0,-Vs.x,-xs.y,xs.x,0,-vs.y,vs.x,0,-Vs.y,Vs.x,0];return!Bh(e,Er,Tr,Ar,lc)||(e=[1,0,0,0,1,0,0,0,1],!Bh(e,Er,Tr,Ar,lc))?!1:(hc.crossVectors(xs,vs),e=[hc.x,hc.y,hc.z],Bh(e,Er,Tr,Ar,lc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,fi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(fi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Zi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Zi=[new P,new P,new P,new P,new P,new P,new P,new P],fi=new P,cc=new cs,Er=new P,Tr=new P,Ar=new P,xs=new P,vs=new P,Vs=new P,$o=new P,lc=new P,hc=new P,Gs=new P;function Bh(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Gs.fromArray(n,r);let a=s.x*Math.abs(Gs.x)+s.y*Math.abs(Gs.y)+s.z*Math.abs(Gs.z),c=t.dot(Gs),h=e.dot(Gs),l=i.dot(Gs);if(Math.max(-Math.max(c,h,l),Math.min(c,h,l))>a)return!1}return!0}var Mx=new cs,Zo=new P,kh=new P,Ps=class{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Mx.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Zo.subVectors(t,this.center);let e=Zo.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Zo,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(kh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Zo.copy(t.center).add(kh)),this.expandByPoint(Zo.copy(t.center).sub(kh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ji=new P,zh=new P,uc=new P,Ms=new P,Hh=new P,dc=new P,Vh=new P,$c=class{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ji)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ji.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ji.copy(this.origin).addScaledVector(this.direction,e),Ji.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){zh.copy(t).add(e).multiplyScalar(.5),uc.copy(e).sub(t).normalize(),Ms.copy(this.origin).sub(zh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(uc),a=Ms.dot(this.direction),c=-Ms.dot(uc),h=Ms.lengthSq(),l=Math.abs(1-o*o),d,u,f,m;if(l>0)if(d=o*c-a,u=o*a-c,m=r*l,d>=0)if(u>=-m)if(u<=m){let _=1/l;d*=_,u*=_,f=d*(d+o*u+2*a)+u*(o*d+u+2*c)+h}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+h;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+h;else u<=-m?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+h):u<=m?(d=0,u=Math.min(Math.max(-r,-c),r),f=u*(u+2*c)+h):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+h);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(zh).addScaledVector(uc,u),f}intersectSphere(t,e){Ji.subVectors(t.center,this.origin);let i=Ji.dot(this.direction),s=Ji.dot(Ji)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c,h=1/this.direction.x,l=1/this.direction.y,d=1/this.direction.z,u=this.origin;return h>=0?(i=(t.min.x-u.x)*h,s=(t.max.x-u.x)*h):(i=(t.max.x-u.x)*h,s=(t.min.x-u.x)*h),l>=0?(r=(t.min.y-u.y)*l,o=(t.max.y-u.y)*l):(r=(t.max.y-u.y)*l,o=(t.min.y-u.y)*l),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-u.z)*d,c=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,c=(t.min.z-u.z)*d),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Ji)!==null}intersectTriangle(t,e,i,s,r){Hh.subVectors(e,t),dc.subVectors(i,t),Vh.crossVectors(Hh,dc);let o=this.direction.dot(Vh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ms.subVectors(this.origin,t);let c=a*this.direction.dot(dc.crossVectors(Ms,dc));if(c<0)return null;let h=a*this.direction.dot(Hh.cross(Ms));if(h<0||c+h>o)return null;let l=-a*Ms.dot(Vh);return l<0?null:this.at(l/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ue=class n{constructor(t,e,i,s,r,o,a,c,h,l,d,u,f,m,_,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,h,l,d,u,f,m,_,g)}set(t,e,i,s,r,o,a,c,h,l,d,u,f,m,_,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=h,p[6]=l,p[10]=d,p[14]=u,p[3]=f,p[7]=m,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Rr.setFromMatrixColumn(t,0).length(),r=1/Rr.setFromMatrixColumn(t,1).length(),o=1/Rr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),h=Math.sin(s),l=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=o*l,f=o*d,m=a*l,_=a*d;e[0]=c*l,e[4]=-c*d,e[8]=h,e[1]=f+m*h,e[5]=u-_*h,e[9]=-a*c,e[2]=_-u*h,e[6]=m+f*h,e[10]=o*c}else if(t.order==="YXZ"){let u=c*l,f=c*d,m=h*l,_=h*d;e[0]=u+_*a,e[4]=m*a-f,e[8]=o*h,e[1]=o*d,e[5]=o*l,e[9]=-a,e[2]=f*a-m,e[6]=_+u*a,e[10]=o*c}else if(t.order==="ZXY"){let u=c*l,f=c*d,m=h*l,_=h*d;e[0]=u-_*a,e[4]=-o*d,e[8]=m+f*a,e[1]=f+m*a,e[5]=o*l,e[9]=_-u*a,e[2]=-o*h,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let u=o*l,f=o*d,m=a*l,_=a*d;e[0]=c*l,e[4]=m*h-f,e[8]=u*h+_,e[1]=c*d,e[5]=_*h+u,e[9]=f*h-m,e[2]=-h,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let u=o*c,f=o*h,m=a*c,_=a*h;e[0]=c*l,e[4]=_-u*d,e[8]=m*d+f,e[1]=d,e[5]=o*l,e[9]=-a*l,e[2]=-h*l,e[6]=f*d+m,e[10]=u-_*d}else if(t.order==="XZY"){let u=o*c,f=o*h,m=a*c,_=a*h;e[0]=c*l,e[4]=-d,e[8]=h*l,e[1]=u*d+_,e[5]=o*l,e[9]=f*d-m,e[2]=m*d-f,e[6]=a*l,e[10]=_*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(bx,t,Sx)}lookAt(t,e,i){let s=this.elements;return Un.subVectors(t,e),Un.lengthSq()===0&&(Un.z=1),Un.normalize(),bs.crossVectors(i,Un),bs.lengthSq()===0&&(Math.abs(i.z)===1?Un.x+=1e-4:Un.z+=1e-4,Un.normalize(),bs.crossVectors(i,Un)),bs.normalize(),fc.crossVectors(Un,bs),s[0]=bs.x,s[4]=fc.x,s[8]=Un.x,s[1]=bs.y,s[5]=fc.y,s[9]=Un.y,s[2]=bs.z,s[6]=fc.z,s[10]=Un.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],h=i[12],l=i[1],d=i[5],u=i[9],f=i[13],m=i[2],_=i[6],g=i[10],p=i[14],M=i[3],b=i[7],y=i[11],L=i[15],T=s[0],C=s[4],I=s[8],w=s[12],v=s[1],R=s[5],O=s[9],F=s[13],H=s[2],Y=s[6],V=s[10],Q=s[14],G=s[3],at=s[7],ut=s[11],pt=s[15];return r[0]=o*T+a*v+c*H+h*G,r[4]=o*C+a*R+c*Y+h*at,r[8]=o*I+a*O+c*V+h*ut,r[12]=o*w+a*F+c*Q+h*pt,r[1]=l*T+d*v+u*H+f*G,r[5]=l*C+d*R+u*Y+f*at,r[9]=l*I+d*O+u*V+f*ut,r[13]=l*w+d*F+u*Q+f*pt,r[2]=m*T+_*v+g*H+p*G,r[6]=m*C+_*R+g*Y+p*at,r[10]=m*I+_*O+g*V+p*ut,r[14]=m*w+_*F+g*Q+p*pt,r[3]=M*T+b*v+y*H+L*G,r[7]=M*C+b*R+y*Y+L*at,r[11]=M*I+b*O+y*V+L*ut,r[15]=M*w+b*F+y*Q+L*pt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],h=t[13],l=t[2],d=t[6],u=t[10],f=t[14],m=t[3],_=t[7],g=t[11],p=t[15];return m*(+r*c*d-s*h*d-r*a*u+i*h*u+s*a*f-i*c*f)+_*(+e*c*f-e*h*u+r*o*u-s*o*f+s*h*l-r*c*l)+g*(+e*h*d-e*a*f-r*o*d+i*o*f+r*a*l-i*h*l)+p*(-s*a*l-e*c*d+e*a*u+s*o*d-i*o*u+i*c*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],h=t[7],l=t[8],d=t[9],u=t[10],f=t[11],m=t[12],_=t[13],g=t[14],p=t[15],M=d*g*h-_*u*h+_*c*f-a*g*f-d*c*p+a*u*p,b=m*u*h-l*g*h-m*c*f+o*g*f+l*c*p-o*u*p,y=l*_*h-m*d*h+m*a*f-o*_*f-l*a*p+o*d*p,L=m*d*c-l*_*c-m*a*u+o*_*u+l*a*g-o*d*g,T=e*M+i*b+s*y+r*L;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/T;return t[0]=M*C,t[1]=(_*u*r-d*g*r-_*s*f+i*g*f+d*s*p-i*u*p)*C,t[2]=(a*g*r-_*c*r+_*s*h-i*g*h-a*s*p+i*c*p)*C,t[3]=(d*c*r-a*u*r-d*s*h+i*u*h+a*s*f-i*c*f)*C,t[4]=b*C,t[5]=(l*g*r-m*u*r+m*s*f-e*g*f-l*s*p+e*u*p)*C,t[6]=(m*c*r-o*g*r-m*s*h+e*g*h+o*s*p-e*c*p)*C,t[7]=(o*u*r-l*c*r+l*s*h-e*u*h-o*s*f+e*c*f)*C,t[8]=y*C,t[9]=(m*d*r-l*_*r-m*i*f+e*_*f+l*i*p-e*d*p)*C,t[10]=(o*_*r-m*a*r+m*i*h-e*_*h-o*i*p+e*a*p)*C,t[11]=(l*a*r-o*d*r-l*i*h+e*d*h+o*i*f-e*a*f)*C,t[12]=L*C,t[13]=(l*_*s-m*d*s+m*i*u-e*_*u-l*i*g+e*d*g)*C,t[14]=(m*a*s-o*_*s-m*i*c+e*_*c+o*i*g-e*a*g)*C,t[15]=(o*d*s-l*a*s+l*i*c-e*d*c-o*i*u+e*a*u)*C,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,h=r*o,l=r*a;return this.set(h*o+i,h*a-s*c,h*c+s*a,0,h*a+s*c,l*a+i,l*c-s*o,0,h*c-s*a,l*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,h=r+r,l=o+o,d=a+a,u=r*h,f=r*l,m=r*d,_=o*l,g=o*d,p=a*d,M=c*h,b=c*l,y=c*d,L=i.x,T=i.y,C=i.z;return s[0]=(1-(_+p))*L,s[1]=(f+y)*L,s[2]=(m-b)*L,s[3]=0,s[4]=(f-y)*T,s[5]=(1-(u+p))*T,s[6]=(g+M)*T,s[7]=0,s[8]=(m+b)*C,s[9]=(g-M)*C,s[10]=(1-(u+_))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Rr.set(s[0],s[1],s[2]).length(),o=Rr.set(s[4],s[5],s[6]).length(),a=Rr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],pi.copy(this);let h=1/r,l=1/o,d=1/a;return pi.elements[0]*=h,pi.elements[1]*=h,pi.elements[2]*=h,pi.elements[4]*=l,pi.elements[5]*=l,pi.elements[6]*=l,pi.elements[8]*=d,pi.elements[9]*=d,pi.elements[10]*=d,e.setFromRotationMatrix(pi),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=is){let c=this.elements,h=2*r/(e-t),l=2*r/(i-s),d=(e+t)/(e-t),u=(i+s)/(i-s),f,m;if(a===is)f=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===Wc)f=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=l,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=is){let c=this.elements,h=1/(e-t),l=1/(i-s),d=1/(o-r),u=(e+t)*h,f=(i+s)*l,m,_;if(a===is)m=(o+r)*d,_=-2*d;else if(a===Wc)m=r*d,_=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*h,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*l,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=_,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Rr=new P,pi=new ue,bx=new P(0,0,0),Sx=new P(1,1,1),bs=new P,fc=new P,Un=new P,um=new ue,dm=new _i,yi=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],h=s[5],l=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(an(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,h),this._z=0);break;case"YXZ":this._x=Math.asin(-an(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(an(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-an(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(an(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-l,h),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-an(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,h),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-l,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return um.makeRotationFromQuaternion(t),this.setFromRotationMatrix(um,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return dm.setFromEuler(this),this.setFromQuaternion(dm,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yi.DEFAULT_ORDER="XYZ";var Zc=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},wx=0,fm=new P,Cr=new _i,ji=new ue,pc=new P,Jo=new P,Ex=new P,Tx=new _i,pm=new P(1,0,0),mm=new P(0,1,0),gm=new P(0,0,1),_m={type:"added"},Ax={type:"removed"},Ir={type:"childadded",child:null},Gh={type:"childremoved",child:null},cn=class n extends Is{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wx++}),this.uuid=ss(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new P,e=new yi,i=new _i,s=new P(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ue},normalMatrix:{value:new $t}}),this.matrix=new ue,this.matrixWorld=new ue,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Zc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Cr.setFromAxisAngle(t,e),this.quaternion.multiply(Cr),this}rotateOnWorldAxis(t,e){return Cr.setFromAxisAngle(t,e),this.quaternion.premultiply(Cr),this}rotateX(t){return this.rotateOnAxis(pm,t)}rotateY(t){return this.rotateOnAxis(mm,t)}rotateZ(t){return this.rotateOnAxis(gm,t)}translateOnAxis(t,e){return fm.copy(t).applyQuaternion(this.quaternion),this.position.add(fm.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(pm,t)}translateY(t){return this.translateOnAxis(mm,t)}translateZ(t){return this.translateOnAxis(gm,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ji.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?pc.copy(t):pc.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Jo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ji.lookAt(Jo,pc,this.up):ji.lookAt(pc,Jo,this.up),this.quaternion.setFromRotationMatrix(ji),s&&(ji.extractRotation(s.matrixWorld),Cr.setFromRotationMatrix(ji),this.quaternion.premultiply(Cr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(_m),Ir.child=t,this.dispatchEvent(Ir),Ir.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ax),Gh.child=t,this.dispatchEvent(Gh),Gh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ji.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ji.multiply(t.parent.matrixWorld)),t.applyMatrix4(ji),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(_m),Ir.child=t,this.dispatchEvent(Ir),Ir.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jo,t,Ex),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jo,Tx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let h=0,l=c.length;h<l;h++){let d=c[h];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,h=this.material.length;c<h;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),h=o(t.textures),l=o(t.images),d=o(t.shapes),u=o(t.skeletons),f=o(t.animations),m=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),h.length>0&&(i.textures=h),l.length>0&&(i.images=l),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){let c=[];for(let h in a){let l=a[h];delete l.metadata,c.push(l)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};cn.DEFAULT_UP=new P(0,1,0);cn.DEFAULT_MATRIX_AUTO_UPDATE=!0;cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var mi=new P,Ki=new P,Wh=new P,Qi=new P,Pr=new P,Lr=new P,ym=new P,Xh=new P,qh=new P,Yh=new P,$h=new Oe,Zh=new Oe,Jh=new Oe,Ts=class n{constructor(t=new P,e=new P,i=new P){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),mi.subVectors(t,e),s.cross(mi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){mi.subVectors(s,e),Ki.subVectors(i,e),Wh.subVectors(t,e);let o=mi.dot(mi),a=mi.dot(Ki),c=mi.dot(Wh),h=Ki.dot(Ki),l=Ki.dot(Wh),d=o*h-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(h*c-a*l)*u,m=(o*l-a*c)*u;return r.set(1-f-m,m,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Qi)===null?!1:Qi.x>=0&&Qi.y>=0&&Qi.x+Qi.y<=1}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,Qi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Qi.x),c.addScaledVector(o,Qi.y),c.addScaledVector(a,Qi.z),c)}static getInterpolatedAttribute(t,e,i,s,r,o){return $h.setScalar(0),Zh.setScalar(0),Jh.setScalar(0),$h.fromBufferAttribute(t,e),Zh.fromBufferAttribute(t,i),Jh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector($h,r.x),o.addScaledVector(Zh,r.y),o.addScaledVector(Jh,r.z),o}static isFrontFacing(t,e,i,s){return mi.subVectors(i,e),Ki.subVectors(t,e),mi.cross(Ki).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return mi.subVectors(this.c,this.b),Ki.subVectors(this.a,this.b),mi.cross(Ki).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Pr.subVectors(s,i),Lr.subVectors(r,i),Xh.subVectors(t,i);let c=Pr.dot(Xh),h=Lr.dot(Xh);if(c<=0&&h<=0)return e.copy(i);qh.subVectors(t,s);let l=Pr.dot(qh),d=Lr.dot(qh);if(l>=0&&d<=l)return e.copy(s);let u=c*d-l*h;if(u<=0&&c>=0&&l<=0)return o=c/(c-l),e.copy(i).addScaledVector(Pr,o);Yh.subVectors(t,r);let f=Pr.dot(Yh),m=Lr.dot(Yh);if(m>=0&&f<=m)return e.copy(r);let _=f*h-c*m;if(_<=0&&h>=0&&m<=0)return a=h/(h-m),e.copy(i).addScaledVector(Lr,a);let g=l*m-f*d;if(g<=0&&d-l>=0&&f-m>=0)return ym.subVectors(r,s),a=(d-l)/(d-l+(f-m)),e.copy(s).addScaledVector(ym,a);let p=1/(g+_+u);return o=_*p,a=u*p,e.copy(i).addScaledVector(Pr,o).addScaledVector(Lr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},y0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ss={h:0,s:0,l:0},mc={h:0,s:0,l:0};function jh(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Ot=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=We){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,se.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=se.workingColorSpace){return this.r=t,this.g=e,this.b=i,se.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=se.workingColorSpace){if(t=px(t,1),e=an(e,0,1),i=an(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=jh(o,r,t+1/3),this.g=jh(o,r,t),this.b=jh(o,r,t-1/3)}return se.toWorkingColorSpace(this,s),this}setStyle(t,e=We){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=We){let i=y0[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=rs(t.r),this.g=rs(t.g),this.b=rs(t.b),this}copyLinearToSRGB(t){return this.r=qr(t.r),this.g=qr(t.g),this.b=qr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=We){return se.fromWorkingColorSpace(pn.copy(this),t),Math.round(an(pn.r*255,0,255))*65536+Math.round(an(pn.g*255,0,255))*256+Math.round(an(pn.b*255,0,255))}getHexString(t=We){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=se.workingColorSpace){se.fromWorkingColorSpace(pn.copy(this),e);let i=pn.r,s=pn.g,r=pn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,h,l=(a+o)/2;if(a===o)c=0,h=0;else{let d=o-a;switch(h=l<=.5?d/(o+a):d/(2-o-a),o){case i:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-i)/d+2;break;case r:c=(i-s)/d+4;break}c/=6}return t.h=c,t.s=h,t.l=l,t}getRGB(t,e=se.workingColorSpace){return se.fromWorkingColorSpace(pn.copy(this),e),t.r=pn.r,t.g=pn.g,t.b=pn.b,t}getStyle(t=We){se.fromWorkingColorSpace(pn.copy(this),t);let e=pn.r,i=pn.g,s=pn.b;return t!==We?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ss),this.setHSL(Ss.h+t,Ss.s+e,Ss.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ss),t.getHSL(mc);let i=Uh(Ss.h,mc.h,e),s=Uh(Ss.s,mc.s,e),r=Uh(Ss.l,mc.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pn=new Ot;Ot.NAMES=y0;var Rx=0,Li=class extends Is{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rx++}),this.uuid=ss(),this.name="",this.blending=Wr,this.side=Cs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=du,this.blendDst=fu,this.blendEquation=Zs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ot(0,0,0),this.blendAlpha=0,this.depthFunc=Zr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Sr,this.stencilZFail=Sr,this.stencilZPass=Sr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Wr&&(i.blending=this.blending),this.side!==Cs&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==du&&(i.blendSrc=this.blendSrc),this.blendDst!==fu&&(i.blendDst=this.blendDst),this.blendEquation!==Zs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Zr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==nm&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Sr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Sr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Sr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ln=class extends Li{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yi,this.combine=vl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ge=new P,gc=new et,Pe=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=ju,this.updateRanges=[],this.gpuType=Pi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)gc.fromBufferAttribute(this,e),gc.applyMatrix3(t),this.setXY(e,gc.x,gc.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix3(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix4(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ge.fromBufferAttribute(this,e),Ge.applyNormalMatrix(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ge.fromBufferAttribute(this,e),Ge.transformDirection(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Ci(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ge(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ci(e,this.array)),e}setX(t,e){return this.normalized&&(e=ge(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ci(e,this.array)),e}setY(t,e){return this.normalized&&(e=ge(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ci(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ge(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ci(e,this.array)),e}setW(t,e){return this.normalized&&(e=ge(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=ge(e,this.array),i=ge(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=ge(e,this.array),i=ge(i,this.array),s=ge(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=ge(e,this.array),i=ge(i,this.array),s=ge(s,this.array),r=ge(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ju&&(t.usage=this.usage),t}};var Jc=class extends Pe{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var jc=class extends Pe{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var de=class extends Pe{constructor(t,e,i){super(new Float32Array(t),e,i)}},Cx=0,Kn=new ue,Kh=new cn,Dr=new P,Nn=new cs,jo=new cs,sn=new P,Be=class n extends Is{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cx++}),this.uuid=ss(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(_0(t)?jc:Jc)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new $t().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Kn.makeRotationFromQuaternion(t),this.applyMatrix4(Kn),this}rotateX(t){return Kn.makeRotationX(t),this.applyMatrix4(Kn),this}rotateY(t){return Kn.makeRotationY(t),this.applyMatrix4(Kn),this}rotateZ(t){return Kn.makeRotationZ(t),this.applyMatrix4(Kn),this}translate(t,e,i){return Kn.makeTranslation(t,e,i),this.applyMatrix4(Kn),this}scale(t,e,i){return Kn.makeScale(t,e,i),this.applyMatrix4(Kn),this}lookAt(t){return Kh.lookAt(t),Kh.updateMatrix(),this.applyMatrix4(Kh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Dr).negate(),this.translate(Dr.x,Dr.y,Dr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new de(i,3))}else{for(let i=0,s=e.count;i<s;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new cs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Nn.setFromBufferAttribute(r),this.morphTargetsRelative?(sn.addVectors(this.boundingBox.min,Nn.min),this.boundingBox.expandByPoint(sn),sn.addVectors(this.boundingBox.max,Nn.max),this.boundingBox.expandByPoint(sn)):(this.boundingBox.expandByPoint(Nn.min),this.boundingBox.expandByPoint(Nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ps);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){let i=this.boundingSphere.center;if(Nn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];jo.setFromBufferAttribute(a),this.morphTargetsRelative?(sn.addVectors(Nn.min,jo.min),Nn.expandByPoint(sn),sn.addVectors(Nn.max,jo.max),Nn.expandByPoint(sn)):(Nn.expandByPoint(jo.min),Nn.expandByPoint(jo.max))}Nn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)sn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(sn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let h=0,l=a.count;h<l;h++)sn.fromBufferAttribute(a,h),c&&(Dr.fromBufferAttribute(t,h),sn.add(Dr)),s=Math.max(s,i.distanceToSquared(sn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Pe(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let I=0;I<i.count;I++)a[I]=new P,c[I]=new P;let h=new P,l=new P,d=new P,u=new et,f=new et,m=new et,_=new P,g=new P;function p(I,w,v){h.fromBufferAttribute(i,I),l.fromBufferAttribute(i,w),d.fromBufferAttribute(i,v),u.fromBufferAttribute(r,I),f.fromBufferAttribute(r,w),m.fromBufferAttribute(r,v),l.sub(h),d.sub(h),f.sub(u),m.sub(u);let R=1/(f.x*m.y-m.x*f.y);isFinite(R)&&(_.copy(l).multiplyScalar(m.y).addScaledVector(d,-f.y).multiplyScalar(R),g.copy(d).multiplyScalar(f.x).addScaledVector(l,-m.x).multiplyScalar(R),a[I].add(_),a[w].add(_),a[v].add(_),c[I].add(g),c[w].add(g),c[v].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let I=0,w=M.length;I<w;++I){let v=M[I],R=v.start,O=v.count;for(let F=R,H=R+O;F<H;F+=3)p(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let b=new P,y=new P,L=new P,T=new P;function C(I){L.fromBufferAttribute(s,I),T.copy(L);let w=a[I];b.copy(w),b.sub(L.multiplyScalar(L.dot(w))).normalize(),y.crossVectors(T,w);let R=y.dot(c[I])<0?-1:1;o.setXYZW(I,b.x,b.y,b.z,R)}for(let I=0,w=M.length;I<w;++I){let v=M[I],R=v.start,O=v.count;for(let F=R,H=R+O;F<H;F+=3)C(t.getX(F+0)),C(t.getX(F+1)),C(t.getX(F+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Pe(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let s=new P,r=new P,o=new P,a=new P,c=new P,h=new P,l=new P,d=new P;if(t)for(let u=0,f=t.count;u<f;u+=3){let m=t.getX(u+0),_=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,g),l.subVectors(o,r),d.subVectors(s,r),l.cross(d),a.fromBufferAttribute(i,m),c.fromBufferAttribute(i,_),h.fromBufferAttribute(i,g),a.add(l),c.add(l),h.add(l),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(g,h.x,h.y,h.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),l.subVectors(o,r),d.subVectors(s,r),l.cross(d),i.setXYZ(u+0,l.x,l.y,l.z),i.setXYZ(u+1,l.x,l.y,l.z),i.setXYZ(u+2,l.x,l.y,l.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)sn.fromBufferAttribute(t,e),sn.normalize(),t.setXYZ(e,sn.x,sn.y,sn.z)}toNonIndexed(){function t(a,c){let h=a.array,l=a.itemSize,d=a.normalized,u=new h.constructor(c.length*l),f=0,m=0;for(let _=0,g=c.length;_<g;_++){a.isInterleavedBufferAttribute?f=c[_]*a.data.stride+a.offset:f=c[_]*l;for(let p=0;p<l;p++)u[m++]=h[f++]}return new Pe(u,l,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],h=t(c,i);e.setAttribute(a,h)}let r=this.morphAttributes;for(let a in r){let c=[],h=r[a];for(let l=0,d=h.length;l<d;l++){let u=h[l],f=t(u,i);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let h=o[a];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let h in c)c[h]!==void 0&&(t[h]=c[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let h=i[c];t.data.attributes[c]=h.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let h=this.morphAttributes[c],l=[];for(let d=0,u=h.length;d<u;d++){let f=h[d];l.push(f.toJSON(t.data))}l.length>0&&(s[c]=l,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let h in s){let l=s[h];this.setAttribute(h,l.clone(e))}let r=t.morphAttributes;for(let h in r){let l=[],d=r[h];for(let u=0,f=d.length;u<f;u++)l.push(d[u].clone(e));this.morphAttributes[h]=l}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let h=0,l=o.length;h<l;h++){let d=o[h];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},xm=new ue,Ws=new $c,_c=new Ps,vm=new P,yc=new P,xc=new P,vc=new P,Qh=new P,Mc=new P,Mm=new P,bc=new P,Kt=class extends cn{constructor(t=new Be,e=new ln){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Mc.set(0,0,0);for(let c=0,h=r.length;c<h;c++){let l=a[c],d=r[c];l!==0&&(Qh.fromBufferAttribute(d,t),o?Mc.addScaledVector(Qh,l):Mc.addScaledVector(Qh.sub(e),l))}e.add(Mc)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),_c.copy(i.boundingSphere),_c.applyMatrix4(r),Ws.copy(t.ray).recast(t.near),!(_c.containsPoint(Ws.origin)===!1&&(Ws.intersectSphere(_c,vm)===null||Ws.origin.distanceToSquared(vm)>(t.far-t.near)**2))&&(xm.copy(r).invert(),Ws.copy(t.ray).applyMatrix4(xm),!(i.boundingBox!==null&&Ws.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ws)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,h=r.attributes.uv,l=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=u.length;m<_;m++){let g=u[m],p=o[g.materialIndex],M=Math.max(g.start,f.start),b=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let y=M,L=b;y<L;y+=3){let T=a.getX(y),C=a.getX(y+1),I=a.getX(y+2);s=Sc(this,p,t,i,h,l,d,T,C,I),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){let M=a.getX(g),b=a.getX(g+1),y=a.getX(g+2);s=Sc(this,o,t,i,h,l,d,M,b,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,_=u.length;m<_;m++){let g=u[m],p=o[g.materialIndex],M=Math.max(g.start,f.start),b=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let y=M,L=b;y<L;y+=3){let T=y,C=y+1,I=y+2;s=Sc(this,p,t,i,h,l,d,T,C,I),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){let M=g,b=g+1,y=g+2;s=Sc(this,o,t,i,h,l,d,M,b,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Ix(n,t,e,i,s,r,o,a){let c;if(t.side===mn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===Cs,a),c===null)return null;bc.copy(a),bc.applyMatrix4(n.matrixWorld);let h=e.ray.origin.distanceTo(bc);return h<e.near||h>e.far?null:{distance:h,point:bc.clone(),object:n}}function Sc(n,t,e,i,s,r,o,a,c,h){n.getVertexPosition(a,yc),n.getVertexPosition(c,xc),n.getVertexPosition(h,vc);let l=Ix(n,t,e,i,yc,xc,vc,Mm);if(l){let d=new P;Ts.getBarycoord(Mm,yc,xc,vc,d),s&&(l.uv=Ts.getInterpolatedAttribute(s,a,c,h,d,new et)),r&&(l.uv1=Ts.getInterpolatedAttribute(r,a,c,h,d,new et)),o&&(l.normal=Ts.getInterpolatedAttribute(o,a,c,h,d,new P),l.normal.dot(i.direction)>0&&l.normal.multiplyScalar(-1));let u={a,b:c,c:h,normal:new P,materialIndex:0};Ts.getNormal(yc,xc,vc,u.normal),l.face=u,l.barycoord=d}return l}var rn=class n extends Be{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],h=[],l=[],d=[],u=0,f=0;m("z","y","x",-1,-1,i,e,t,o,r,0),m("z","y","x",1,-1,i,e,-t,o,r,1),m("x","z","y",1,1,t,i,e,s,o,2),m("x","z","y",1,-1,t,i,-e,s,o,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new de(h,3)),this.setAttribute("normal",new de(l,3)),this.setAttribute("uv",new de(d,2));function m(_,g,p,M,b,y,L,T,C,I,w){let v=y/C,R=L/I,O=y/2,F=L/2,H=T/2,Y=C+1,V=I+1,Q=0,G=0,at=new P;for(let ut=0;ut<V;ut++){let pt=ut*R-F;for(let Vt=0;Vt<Y;Vt++){let te=Vt*v-O;at[_]=te*M,at[g]=pt*b,at[p]=H,h.push(at.x,at.y,at.z),at[_]=0,at[g]=0,at[p]=T>0?1:-1,l.push(at.x,at.y,at.z),d.push(Vt/C),d.push(1-ut/I),Q+=1}}for(let ut=0;ut<I;ut++)for(let pt=0;pt<C;pt++){let Vt=u+pt+Y*ut,te=u+pt+Y*(ut+1),$=u+(pt+1)+Y*(ut+1),st=u+(pt+1)+Y*ut;c.push(Vt,te,st),c.push(te,$,st),G+=6}a.addGroup(f,G,w),f+=G,u+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function to(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Sn(n){let t={};for(let e=0;e<n.length;e++){let i=to(n[e]);for(let s in i)t[s]=i[s]}return t}function Px(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function x0(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:se.workingColorSpace}var Lx={clone:to,merge:Sn},Dx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ux=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Qn=class extends Li{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Dx,this.fragmentShader=Ux,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=to(t.uniforms),this.uniformsGroups=Px(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Kc=class extends cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ue,this.projectionMatrix=new ue,this.projectionMatrixInverse=new ue,this.coordinateSystem=is}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ws=new P,bm=new et,Sm=new et,wn=class extends Kc{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ku*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Dh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ku*2*Math.atan(Math.tan(Dh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ws.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ws.x,ws.y).multiplyScalar(-t/ws.z),ws.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ws.x,ws.y).multiplyScalar(-t/ws.z)}getViewSize(t,e){return this.getViewBounds(t,bm,Sm),e.subVectors(Sm,bm)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Dh*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,h=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/h,s*=o.width/c,i*=o.height/h}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ur=-90,Nr=1,nd=class extends cn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new wn(Ur,Nr,t,e);s.layers=this.layers,this.add(s);let r=new wn(Ur,Nr,t,e);r.layers=this.layers,this.add(r);let o=new wn(Ur,Nr,t,e);o.layers=this.layers,this.add(o);let a=new wn(Ur,Nr,t,e);a.layers=this.layers,this.add(a);let c=new wn(Ur,Nr,t,e);c.layers=this.layers,this.add(c);let h=new wn(Ur,Nr,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(let h of e)this.remove(h);if(t===is)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Wc)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,h,l]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,h),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,s),t.render(e,l),t.setRenderTarget(d,u,f),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Qc=class extends Cn{constructor(t,e,i,s,r,o,a,c,h,l){t=t!==void 0?t:[],e=e!==void 0?e:Jr,super(t,e,i,s,r,o,a,c,h,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},id=class extends as{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Qc(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ii}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new rn(5,5,5),r=new Qn({name:"CubemapFromEquirect",uniforms:to(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:mn,blending:As});r.uniforms.tEquirect.value=e;let o=new Kt(s,r),a=e.minFilter;return e.minFilter===Ks&&(e.minFilter=Ii),new nd(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},tu=new P,Nx=new P,Fx=new $t,es=class{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=tu.subVectors(i,e).cross(Nx.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(tu),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Fx.getNormalMatrix(t),s=this.coplanarPoint(tu).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Xs=new Ps,wc=new P,ha=class{constructor(t=new es,e=new es,i=new es,s=new es,r=new es,o=new es){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=is){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],h=s[4],l=s[5],d=s[6],u=s[7],f=s[8],m=s[9],_=s[10],g=s[11],p=s[12],M=s[13],b=s[14],y=s[15];if(i[0].setComponents(c-r,u-h,g-f,y-p).normalize(),i[1].setComponents(c+r,u+h,g+f,y+p).normalize(),i[2].setComponents(c+o,u+l,g+m,y+M).normalize(),i[3].setComponents(c-o,u-l,g-m,y-M).normalize(),i[4].setComponents(c-a,u-d,g-_,y-b).normalize(),e===is)i[5].setComponents(c+a,u+d,g+_,y+b).normalize();else if(e===Wc)i[5].setComponents(a,d,_,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Xs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Xs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Xs)}intersectsSprite(t){return Xs.center.set(0,0,0),Xs.radius=.7071067811865476,Xs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Xs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(wc.x=s.normal.x>0?t.max.x:t.min.x,wc.y=s.normal.y>0?t.max.y:t.min.y,wc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(wc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function v0(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Ox(n){let t=new WeakMap;function e(a,c){let h=a.array,l=a.usage,d=h.byteLength,u=n.createBuffer();n.bindBuffer(c,u),n.bufferData(c,h,l),a.onUploadCallback();let f;if(h instanceof Float32Array)f=n.FLOAT;else if(h instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)f=n.SHORT;else if(h instanceof Uint32Array)f=n.UNSIGNED_INT;else if(h instanceof Int32Array)f=n.INT;else if(h instanceof Int8Array)f=n.BYTE;else if(h instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:u,type:f,bytesPerElement:h.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,c,h){let l=c.array,d=c.updateRanges;if(n.bindBuffer(h,a),d.length===0)n.bufferSubData(h,0,l);else{d.sort((f,m)=>f.start-m.start);let u=0;for(let f=1;f<d.length;f++){let m=d[u],_=d[f];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++u,d[u]=_)}d.length=u+1;for(let f=0,m=d.length;f<m;f++){let _=d[f];n.bufferSubData(h,_.start*l.BYTES_PER_ELEMENT,l,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let l=t.get(a);(!l||l.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let h=t.get(a);if(h===void 0)t.set(a,e(a,c));else if(h.version<a.version){if(h.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,a,c),h.version=a.version}}return{get:s,remove:r,update:o}}var ls=class n extends Be{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),h=a+1,l=c+1,d=t/a,u=e/c,f=[],m=[],_=[],g=[];for(let p=0;p<l;p++){let M=p*u-o;for(let b=0;b<h;b++){let y=b*d-r;m.push(y,-M,0),_.push(0,0,1),g.push(b/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let M=0;M<a;M++){let b=M+h*p,y=M+h*(p+1),L=M+1+h*(p+1),T=M+1+h*p;f.push(b,y,T),f.push(y,L,T)}this.setIndex(f),this.setAttribute("position",new de(m,3)),this.setAttribute("normal",new de(_,3)),this.setAttribute("uv",new de(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Bx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,kx=`#ifdef USE_ALPHAHASH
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
#endif`,zx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Hx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Vx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Gx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Wx=`#ifdef USE_AOMAP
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
#endif`,Xx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,qx=`#ifdef USE_BATCHING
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
#endif`,Yx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$x=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Zx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Jx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,jx=`#ifdef USE_IRIDESCENCE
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
#endif`,Kx=`#ifdef USE_BUMPMAP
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
#endif`,Qx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,tv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ev=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,nv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,iv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,sv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,rv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ov=`#if defined( USE_COLOR_ALPHA )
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
#endif`,av=`#define PI 3.141592653589793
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
} // validated`,cv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,lv=`vec3 transformedNormal = objectNormal;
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
#endif`,hv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,uv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,dv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,fv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,pv="gl_FragColor = linearToOutputTexel( gl_FragColor );",mv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,gv=`#ifdef USE_ENVMAP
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
#endif`,_v=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,yv=`#ifdef USE_ENVMAP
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
#endif`,xv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,vv=`#ifdef USE_ENVMAP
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
#endif`,Mv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,bv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Sv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,wv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ev=`#ifdef USE_GRADIENTMAP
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
}`,Tv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Av=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Rv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Cv=`uniform bool receiveShadow;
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
#endif`,Iv=`#ifdef USE_ENVMAP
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
#endif`,Pv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Lv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Dv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Uv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Nv=`PhysicalMaterial material;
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
#endif`,Fv=`struct PhysicalMaterial {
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
}`,Ov=`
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
#endif`,Bv=`#if defined( RE_IndirectDiffuse )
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
#endif`,kv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,zv=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Hv=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vv=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gv=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Wv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Xv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,qv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Yv=`#if defined( USE_POINTS_UV )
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
#endif`,$v=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Zv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Jv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,jv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Kv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qv=`#ifdef USE_MORPHTARGETS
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
#endif`,t2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,e2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,n2=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,i2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,s2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,r2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,o2=`#ifdef USE_NORMALMAP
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
#endif`,a2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,c2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,l2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,h2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,u2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,d2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,f2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,p2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,m2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,g2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,y2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,x2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,v2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,M2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,b2=`float getShadowMask() {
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
}`,S2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,w2=`#ifdef USE_SKINNING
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
#endif`,E2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,T2=`#ifdef USE_SKINNING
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
#endif`,A2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,R2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,C2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,I2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,P2=`#ifdef USE_TRANSMISSION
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
#endif`,L2=`#ifdef USE_TRANSMISSION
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
#endif`,D2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,U2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,N2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,F2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,O2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,B2=`uniform sampler2D t2D;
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
}`,k2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,z2=`#ifdef ENVMAP_TYPE_CUBE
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
}`,H2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,V2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,G2=`#include <common>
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
}`,W2=`#if DEPTH_PACKING == 3200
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
}`,X2=`#define DISTANCE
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
}`,q2=`#define DISTANCE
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
}`,Y2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Z2=`uniform float scale;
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
}`,J2=`uniform vec3 diffuse;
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
}`,j2=`#include <common>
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
}`,K2=`uniform vec3 diffuse;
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
}`,Q2=`#define LAMBERT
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
}`,tM=`#define LAMBERT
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
}`,eM=`#define MATCAP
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
}`,nM=`#define MATCAP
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
}`,iM=`#define NORMAL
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
}`,sM=`#define NORMAL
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
}`,rM=`#define PHONG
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
}`,oM=`#define PHONG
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
}`,aM=`#define STANDARD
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
}`,cM=`#define STANDARD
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
}`,lM=`#define TOON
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
}`,hM=`#define TOON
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
}`,uM=`uniform float size;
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
}`,dM=`uniform vec3 diffuse;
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
}`,fM=`#include <common>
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
}`,pM=`uniform vec3 color;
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
}`,mM=`uniform float rotation;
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
}`,gM=`uniform vec3 diffuse;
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
}`,Jt={alphahash_fragment:Bx,alphahash_pars_fragment:kx,alphamap_fragment:zx,alphamap_pars_fragment:Hx,alphatest_fragment:Vx,alphatest_pars_fragment:Gx,aomap_fragment:Wx,aomap_pars_fragment:Xx,batching_pars_vertex:qx,batching_vertex:Yx,begin_vertex:$x,beginnormal_vertex:Zx,bsdfs:Jx,iridescence_fragment:jx,bumpmap_pars_fragment:Kx,clipping_planes_fragment:Qx,clipping_planes_pars_fragment:tv,clipping_planes_pars_vertex:ev,clipping_planes_vertex:nv,color_fragment:iv,color_pars_fragment:sv,color_pars_vertex:rv,color_vertex:ov,common:av,cube_uv_reflection_fragment:cv,defaultnormal_vertex:lv,displacementmap_pars_vertex:hv,displacementmap_vertex:uv,emissivemap_fragment:dv,emissivemap_pars_fragment:fv,colorspace_fragment:pv,colorspace_pars_fragment:mv,envmap_fragment:gv,envmap_common_pars_fragment:_v,envmap_pars_fragment:yv,envmap_pars_vertex:xv,envmap_physical_pars_fragment:Iv,envmap_vertex:vv,fog_vertex:Mv,fog_pars_vertex:bv,fog_fragment:Sv,fog_pars_fragment:wv,gradientmap_pars_fragment:Ev,lightmap_pars_fragment:Tv,lights_lambert_fragment:Av,lights_lambert_pars_fragment:Rv,lights_pars_begin:Cv,lights_toon_fragment:Pv,lights_toon_pars_fragment:Lv,lights_phong_fragment:Dv,lights_phong_pars_fragment:Uv,lights_physical_fragment:Nv,lights_physical_pars_fragment:Fv,lights_fragment_begin:Ov,lights_fragment_maps:Bv,lights_fragment_end:kv,logdepthbuf_fragment:zv,logdepthbuf_pars_fragment:Hv,logdepthbuf_pars_vertex:Vv,logdepthbuf_vertex:Gv,map_fragment:Wv,map_pars_fragment:Xv,map_particle_fragment:qv,map_particle_pars_fragment:Yv,metalnessmap_fragment:$v,metalnessmap_pars_fragment:Zv,morphinstance_vertex:Jv,morphcolor_vertex:jv,morphnormal_vertex:Kv,morphtarget_pars_vertex:Qv,morphtarget_vertex:t2,normal_fragment_begin:e2,normal_fragment_maps:n2,normal_pars_fragment:i2,normal_pars_vertex:s2,normal_vertex:r2,normalmap_pars_fragment:o2,clearcoat_normal_fragment_begin:a2,clearcoat_normal_fragment_maps:c2,clearcoat_pars_fragment:l2,iridescence_pars_fragment:h2,opaque_fragment:u2,packing:d2,premultiplied_alpha_fragment:f2,project_vertex:p2,dithering_fragment:m2,dithering_pars_fragment:g2,roughnessmap_fragment:_2,roughnessmap_pars_fragment:y2,shadowmap_pars_fragment:x2,shadowmap_pars_vertex:v2,shadowmap_vertex:M2,shadowmask_pars_fragment:b2,skinbase_vertex:S2,skinning_pars_vertex:w2,skinning_vertex:E2,skinnormal_vertex:T2,specularmap_fragment:A2,specularmap_pars_fragment:R2,tonemapping_fragment:C2,tonemapping_pars_fragment:I2,transmission_fragment:P2,transmission_pars_fragment:L2,uv_pars_fragment:D2,uv_pars_vertex:U2,uv_vertex:N2,worldpos_vertex:F2,background_vert:O2,background_frag:B2,backgroundCube_vert:k2,backgroundCube_frag:z2,cube_vert:H2,cube_frag:V2,depth_vert:G2,depth_frag:W2,distanceRGBA_vert:X2,distanceRGBA_frag:q2,equirect_vert:Y2,equirect_frag:$2,linedashed_vert:Z2,linedashed_frag:J2,meshbasic_vert:j2,meshbasic_frag:K2,meshlambert_vert:Q2,meshlambert_frag:tM,meshmatcap_vert:eM,meshmatcap_frag:nM,meshnormal_vert:iM,meshnormal_frag:sM,meshphong_vert:rM,meshphong_frag:oM,meshphysical_vert:aM,meshphysical_frag:cM,meshtoon_vert:lM,meshtoon_frag:hM,points_vert:uM,points_frag:dM,shadow_vert:fM,shadow_frag:pM,sprite_vert:mM,sprite_frag:gM},ht={common:{diffuse:{value:new Ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $t}},envmap:{envMap:{value:null},envMapRotation:{value:new $t},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $t},normalScale:{value:new et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ot(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0},uvTransform:{value:new $t}},sprite:{diffuse:{value:new Ot(16777215)},opacity:{value:1},center:{value:new et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}}},Ri={basic:{uniforms:Sn([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:Sn([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new Ot(0)}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:Sn([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new Ot(0)},specular:{value:new Ot(1118481)},shininess:{value:30}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:Sn([ht.common,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.roughnessmap,ht.metalnessmap,ht.fog,ht.lights,{emissive:{value:new Ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:Sn([ht.common,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.gradientmap,ht.fog,ht.lights,{emissive:{value:new Ot(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:Sn([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:Sn([ht.points,ht.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:Sn([ht.common,ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:Sn([ht.common,ht.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:Sn([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:Sn([ht.sprite,ht.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new $t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $t}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distanceRGBA:{uniforms:Sn([ht.common,ht.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distanceRGBA_vert,fragmentShader:Jt.distanceRGBA_frag},shadow:{uniforms:Sn([ht.lights,ht.fog,{color:{value:new Ot(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};Ri.physical={uniforms:Sn([Ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $t},clearcoatNormalScale:{value:new et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $t},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $t},sheen:{value:0},sheenColor:{value:new Ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $t},transmissionSamplerSize:{value:new et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $t},attenuationDistance:{value:0},attenuationColor:{value:new Ot(0)},specularColor:{value:new Ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $t},anisotropyVector:{value:new et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $t}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};var Ec={r:0,b:0,g:0},qs=new yi,_M=new ue;function yM(n,t,e,i,s,r,o){let a=new Ot(0),c=r===!0?0:1,h,l,d=null,u=0,f=null;function m(M){let b=M.isScene===!0?M.background:null;return b&&b.isTexture&&(b=(M.backgroundBlurriness>0?e:t).get(b)),b}function _(M){let b=!1,y=m(M);y===null?p(a,c):y&&y.isColor&&(p(y,1),b=!0);let L=n.xr.getEnvironmentBlendMode();L==="additive"?i.buffers.color.setClear(0,0,0,1,o):L==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||b)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(M,b){let y=m(b);y&&(y.isCubeTexture||y.mapping===Ml)?(l===void 0&&(l=new Kt(new rn(1,1,1),new Qn({name:"BackgroundCubeMaterial",uniforms:to(Ri.backgroundCube.uniforms),vertexShader:Ri.backgroundCube.vertexShader,fragmentShader:Ri.backgroundCube.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(L,T,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(l)),qs.copy(b.backgroundRotation),qs.x*=-1,qs.y*=-1,qs.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(qs.y*=-1,qs.z*=-1),l.material.uniforms.envMap.value=y,l.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(_M.makeRotationFromEuler(qs)),l.material.toneMapped=se.getTransfer(y.colorSpace)!==me,(d!==y||u!==y.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,d=y,u=y.version,f=n.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null)):y&&y.isTexture&&(h===void 0&&(h=new Kt(new ls(2,2),new Qn({name:"BackgroundMaterial",uniforms:to(Ri.background.uniforms),vertexShader:Ri.background.vertexShader,fragmentShader:Ri.background.fragmentShader,side:Cs,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=y,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.toneMapped=se.getTransfer(y.colorSpace)!==me,y.matrixAutoUpdate===!0&&y.updateMatrix(),h.material.uniforms.uvTransform.value.copy(y.matrix),(d!==y||u!==y.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,d=y,u=y.version,f=n.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null))}function p(M,b){M.getRGB(Ec,x0(n)),i.buffers.color.setClear(Ec.r,Ec.g,Ec.b,b,o)}return{getClearColor:function(){return a},setClearColor:function(M,b=1){a.set(M),c=b,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,p(a,c)},render:_,addToRenderList:g}}function xM(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,o=!1;function a(v,R,O,F,H){let Y=!1,V=d(F,O,R);r!==V&&(r=V,h(r.object)),Y=f(v,F,O,H),Y&&m(v,F,O,H),H!==null&&t.update(H,n.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,y(v,R,O,F),H!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function c(){return n.createVertexArray()}function h(v){return n.bindVertexArray(v)}function l(v){return n.deleteVertexArray(v)}function d(v,R,O){let F=O.wireframe===!0,H=i[v.id];H===void 0&&(H={},i[v.id]=H);let Y=H[R.id];Y===void 0&&(Y={},H[R.id]=Y);let V=Y[F];return V===void 0&&(V=u(c()),Y[F]=V),V}function u(v){let R=[],O=[],F=[];for(let H=0;H<e;H++)R[H]=0,O[H]=0,F[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:O,attributeDivisors:F,object:v,attributes:{},index:null}}function f(v,R,O,F){let H=r.attributes,Y=R.attributes,V=0,Q=O.getAttributes();for(let G in Q)if(Q[G].location>=0){let ut=H[G],pt=Y[G];if(pt===void 0&&(G==="instanceMatrix"&&v.instanceMatrix&&(pt=v.instanceMatrix),G==="instanceColor"&&v.instanceColor&&(pt=v.instanceColor)),ut===void 0||ut.attribute!==pt||pt&&ut.data!==pt.data)return!0;V++}return r.attributesNum!==V||r.index!==F}function m(v,R,O,F){let H={},Y=R.attributes,V=0,Q=O.getAttributes();for(let G in Q)if(Q[G].location>=0){let ut=Y[G];ut===void 0&&(G==="instanceMatrix"&&v.instanceMatrix&&(ut=v.instanceMatrix),G==="instanceColor"&&v.instanceColor&&(ut=v.instanceColor));let pt={};pt.attribute=ut,ut&&ut.data&&(pt.data=ut.data),H[G]=pt,V++}r.attributes=H,r.attributesNum=V,r.index=F}function _(){let v=r.newAttributes;for(let R=0,O=v.length;R<O;R++)v[R]=0}function g(v){p(v,0)}function p(v,R){let O=r.newAttributes,F=r.enabledAttributes,H=r.attributeDivisors;O[v]=1,F[v]===0&&(n.enableVertexAttribArray(v),F[v]=1),H[v]!==R&&(n.vertexAttribDivisor(v,R),H[v]=R)}function M(){let v=r.newAttributes,R=r.enabledAttributes;for(let O=0,F=R.length;O<F;O++)R[O]!==v[O]&&(n.disableVertexAttribArray(O),R[O]=0)}function b(v,R,O,F,H,Y,V){V===!0?n.vertexAttribIPointer(v,R,O,H,Y):n.vertexAttribPointer(v,R,O,F,H,Y)}function y(v,R,O,F){_();let H=F.attributes,Y=O.getAttributes(),V=R.defaultAttributeValues;for(let Q in Y){let G=Y[Q];if(G.location>=0){let at=H[Q];if(at===void 0&&(Q==="instanceMatrix"&&v.instanceMatrix&&(at=v.instanceMatrix),Q==="instanceColor"&&v.instanceColor&&(at=v.instanceColor)),at!==void 0){let ut=at.normalized,pt=at.itemSize,Vt=t.get(at);if(Vt===void 0)continue;let te=Vt.buffer,$=Vt.type,st=Vt.bytesPerElement,wt=$===n.INT||$===n.UNSIGNED_INT||at.gpuType===zd;if(at.isInterleavedBufferAttribute){let ot=at.data,Ft=ot.stride,Wt=at.offset;if(ot.isInstancedInterleavedBuffer){for(let Ht=0;Ht<G.locationSize;Ht++)p(G.location+Ht,ot.meshPerAttribute);v.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let Ht=0;Ht<G.locationSize;Ht++)g(G.location+Ht);n.bindBuffer(n.ARRAY_BUFFER,te);for(let Ht=0;Ht<G.locationSize;Ht++)b(G.location+Ht,pt/G.locationSize,$,ut,Ft*st,(Wt+pt/G.locationSize*Ht)*st,wt)}else{if(at.isInstancedBufferAttribute){for(let ot=0;ot<G.locationSize;ot++)p(G.location+ot,at.meshPerAttribute);v.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let ot=0;ot<G.locationSize;ot++)g(G.location+ot);n.bindBuffer(n.ARRAY_BUFFER,te);for(let ot=0;ot<G.locationSize;ot++)b(G.location+ot,pt/G.locationSize,$,ut,pt*st,pt/G.locationSize*ot*st,wt)}}else if(V!==void 0){let ut=V[Q];if(ut!==void 0)switch(ut.length){case 2:n.vertexAttrib2fv(G.location,ut);break;case 3:n.vertexAttrib3fv(G.location,ut);break;case 4:n.vertexAttrib4fv(G.location,ut);break;default:n.vertexAttrib1fv(G.location,ut)}}}}M()}function L(){I();for(let v in i){let R=i[v];for(let O in R){let F=R[O];for(let H in F)l(F[H].object),delete F[H];delete R[O]}delete i[v]}}function T(v){if(i[v.id]===void 0)return;let R=i[v.id];for(let O in R){let F=R[O];for(let H in F)l(F[H].object),delete F[H];delete R[O]}delete i[v.id]}function C(v){for(let R in i){let O=i[R];if(O[v.id]===void 0)continue;let F=O[v.id];for(let H in F)l(F[H].object),delete F[H];delete O[v.id]}}function I(){w(),o=!0,r!==s&&(r=s,h(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:w,dispose:L,releaseStatesOfGeometry:T,releaseStatesOfProgram:C,initAttributes:_,enableAttribute:g,disableUnusedAttributes:M}}function vM(n,t,e){let i;function s(h){i=h}function r(h,l){n.drawArrays(i,h,l),e.update(l,i,1)}function o(h,l,d){d!==0&&(n.drawArraysInstanced(i,h,l,d),e.update(l,i,d))}function a(h,l,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,h,0,l,0,d);let f=0;for(let m=0;m<d;m++)f+=l[m];e.update(f,i,1)}function c(h,l,d,u){if(d===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<h.length;m++)o(h[m],l[m],u[m]);else{f.multiDrawArraysInstancedWEBGL(i,h,0,l,0,u,0,d);let m=0;for(let _=0;_<d;_++)m+=l[_]*u[_];e.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function MM(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==gi&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let I=C===ba&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==os&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Pi&&!I)}function c(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",l=c(h);l!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",l,"instead."),h=l);let d=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),L=m>0,T=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:h,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:M,maxVaryings:b,maxFragmentUniforms:y,vertexTextures:L,maxSamples:T}}function bM(n){let t=this,e=null,i=0,s=!1,r=!1,o=new es,a=new $t,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||i!==0||s;return s=u,i=d.length,f},this.beginShadows=function(){r=!0,l(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=l(d,u,0)},this.setState=function(d,u,f){let m=d.clippingPlanes,_=d.clipIntersection,g=d.clipShadows,p=n.get(d);if(!s||m===null||m.length===0||r&&!g)r?l(null):h();else{let M=r?0:i,b=M*4,y=p.clippingState||null;c.value=y,y=l(m,u,b,f);for(let L=0;L!==b;++L)y[L]=e[L];p.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function h(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function l(d,u,f,m){let _=d!==null?d.length:0,g=null;if(_!==0){if(g=c.value,m!==!0||g===null){let p=f+_*4,M=u.matrixWorldInverse;a.getNormalMatrix(M),(g===null||g.length<p)&&(g=new Float32Array(p));for(let b=0,y=f;b!==_;++b,y+=4)o.copy(d[b]).applyMatrix4(M,a),o.normal.toArray(g,y),g[y+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}function SM(n){let t=new WeakMap;function e(o,a){return a===Mu?o.mapping=Jr:a===bu&&(o.mapping=jr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Mu||a===bu)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let h=new id(c.height);return h.fromEquirectangularTexture(n,o),t.set(o,h),o.addEventListener("dispose",s),e(h.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var tl=class extends Kc{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,a-=l*this.view.offsetY,c=a-l*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Vr=4,wm=[.125,.215,.35,.446,.526,.582],Js=20,eu=new tl,Em=new Ot,nu=null,iu=0,su=0,ru=!1,$s=(1+Math.sqrt(5))/2,Fr=1/$s,Tm=[new P(-$s,Fr,0),new P($s,Fr,0),new P(-Fr,0,$s),new P(Fr,0,$s),new P(0,$s,-Fr),new P(0,$s,Fr),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],el=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){nu=this._renderer.getRenderTarget(),iu=this._renderer.getActiveCubeFace(),su=this._renderer.getActiveMipmapLevel(),ru=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(nu,iu,su),this._renderer.xr.enabled=ru,t.scissorTest=!1,Tc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Jr||t.mapping===jr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),nu=this._renderer.getRenderTarget(),iu=this._renderer.getActiveCubeFace(),su=this._renderer.getActiveMipmapLevel(),ru=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Ii,minFilter:Ii,generateMipmaps:!1,type:ba,format:gi,colorSpace:ao,depthBuffer:!1},s=Am(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Am(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=wM(r)),this._blurMaterial=EM(r,t,e)}return s}_compileMaterial(t){let e=new Kt(this._lodPlanes[0],t);this._renderer.compile(e,eu)}_sceneToCubeUV(t,e,i,s){let a=new wn(90,1,e,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],l=this._renderer,d=l.autoClear,u=l.toneMapping;l.getClearColor(Em),l.toneMapping=Rs,l.autoClear=!1;let f=new ln({name:"PMREM.Background",side:mn,depthWrite:!1,depthTest:!1}),m=new Kt(new rn,f),_=!1,g=t.background;g?g.isColor&&(f.color.copy(g),t.background=null,_=!0):(f.color.copy(Em),_=!0);for(let p=0;p<6;p++){let M=p%3;M===0?(a.up.set(0,c[p],0),a.lookAt(h[p],0,0)):M===1?(a.up.set(0,0,c[p]),a.lookAt(0,h[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,h[p]));let b=this._cubeSize;Tc(s,M*b,p>2?b:0,b,b),l.setRenderTarget(s),_&&l.render(m,a),l.render(t,a)}m.geometry.dispose(),m.material.dispose(),l.toneMapping=u,l.autoClear=d,t.background=g}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Jr||t.mapping===jr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cm()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Rm());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Kt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Tc(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,eu)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Tm[(s-r-1)%Tm.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let c=this._renderer,h=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let l=3,d=new Kt(this._lodPlanes[s],h),u=h.uniforms,f=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Js-1),_=r/m,g=isFinite(r)?1+Math.floor(l*_):Js;g>Js&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Js}`);let p=[],M=0;for(let C=0;C<Js;++C){let I=C/_,w=Math.exp(-I*I/2);p.push(w),C===0?M+=w:C<g&&(M+=2*w)}for(let C=0;C<p.length;C++)p[C]=p[C]/M;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=p,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:b}=this;u.dTheta.value=m,u.mipInt.value=b-i;let y=this._sizeLods[s],L=3*y*(s>b-Vr?s-b+Vr:0),T=4*(this._cubeSize-y);Tc(e,L,T,3*y,2*y),c.setRenderTarget(e),c.render(d,eu)}};function wM(n){let t=[],e=[],i=[],s=n,r=n-Vr+1+wm.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>n-Vr?c=wm[o-n+Vr-1]:o===0&&(c=0),i.push(c);let h=1/(a-2),l=-h,d=1+h,u=[l,l,d,l,d,d,l,l,d,d,l,d],f=6,m=6,_=3,g=2,p=1,M=new Float32Array(_*m*f),b=new Float32Array(g*m*f),y=new Float32Array(p*m*f);for(let T=0;T<f;T++){let C=T%3*2/3-1,I=T>2?0:-1,w=[C,I,0,C+2/3,I,0,C+2/3,I+1,0,C,I,0,C+2/3,I+1,0,C,I+1,0];M.set(w,_*m*T),b.set(u,g*m*T);let v=[T,T,T,T,T,T];y.set(v,p*m*T)}let L=new Be;L.setAttribute("position",new Pe(M,_)),L.setAttribute("uv",new Pe(b,g)),L.setAttribute("faceIndex",new Pe(y,p)),t.push(L),s>Vr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Am(n,t,e){let i=new as(n,t,e);return i.texture.mapping=Ml,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Tc(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function EM(n,t,e){let i=new Float32Array(Js),s=new P(0,1,0);return new Qn({name:"SphericalGaussianBlur",defines:{n:Js,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:$d(),fragmentShader:`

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
		`,blending:As,depthTest:!1,depthWrite:!1})}function Rm(){return new Qn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:$d(),fragmentShader:`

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
		`,blending:As,depthTest:!1,depthWrite:!1})}function Cm(){return new Qn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:$d(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:As,depthTest:!1,depthWrite:!1})}function $d(){return`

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
	`}function TM(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let c=a.mapping,h=c===Mu||c===bu,l=c===Jr||c===jr;if(h||l){let d=t.get(a),u=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new el(n)),d=h?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{let f=a.image;return h&&f&&f.height>0||l&&f&&s(f)?(e===null&&(e=new el(n)),d=h?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let c=0,h=6;for(let l=0;l<h;l++)a[l]!==void 0&&c++;return c===h}function r(a){let c=a.target;c.removeEventListener("dispose",r);let h=t.get(c);h!==void 0&&(t.delete(c),h.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function AM(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&ia("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function RM(n,t,e,i){let s={},r=new WeakMap;function o(d){let u=d.target;u.index!==null&&t.remove(u.index);for(let m in u.attributes)t.remove(u.attributes[m]);for(let m in u.morphAttributes){let _=u.morphAttributes[m];for(let g=0,p=_.length;g<p;g++)t.remove(_[g])}u.removeEventListener("dispose",o),delete s[u.id];let f=r.get(u);f&&(t.remove(f),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(d,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function c(d){let u=d.attributes;for(let m in u)t.update(u[m],n.ARRAY_BUFFER);let f=d.morphAttributes;for(let m in f){let _=f[m];for(let g=0,p=_.length;g<p;g++)t.update(_[g],n.ARRAY_BUFFER)}}function h(d){let u=[],f=d.index,m=d.attributes.position,_=0;if(f!==null){let M=f.array;_=f.version;for(let b=0,y=M.length;b<y;b+=3){let L=M[b+0],T=M[b+1],C=M[b+2];u.push(L,T,T,C,C,L)}}else if(m!==void 0){let M=m.array;_=m.version;for(let b=0,y=M.length/3-1;b<y;b+=3){let L=b+0,T=b+1,C=b+2;u.push(L,T,T,C,C,L)}}else return;let g=new(_0(u)?jc:Jc)(u,1);g.version=_;let p=r.get(d);p&&t.remove(p),r.set(d,g)}function l(d){let u=r.get(d);if(u){let f=d.index;f!==null&&u.version<f.version&&h(d)}else h(d);return r.get(d)}return{get:a,update:c,getWireframeAttribute:l}}function CM(n,t,e){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,f){n.drawElements(i,f,r,u*o),e.update(f,i,1)}function h(u,f,m){m!==0&&(n.drawElementsInstanced(i,f,r,u*o,m),e.update(f,i,m))}function l(u,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,u,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];e.update(g,i,1)}function d(u,f,m,_){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<u.length;p++)h(u[p]/o,f[p],_[p]);else{g.multiDrawElementsInstancedWEBGL(i,f,0,r,u,0,_,0,m);let p=0;for(let M=0;M<m;M++)p+=f[M]*_[M];e.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=h,this.renderMultiDraw=l,this.renderMultiDrawInstances=d}function IM(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function PM(n,t,e){let i=new WeakMap,s=new Oe;function r(o,a,c){let h=o.morphTargetInfluences,l=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=l!==void 0?l.length:0,u=i.get(a);if(u===void 0||u.count!==d){let w=function(){C.dispose(),i.delete(a),a.removeEventListener("dispose",w)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],b=0;f===!0&&(b=1),m===!0&&(b=2),_===!0&&(b=3);let y=a.attributes.position.count*b,L=1;y>t.maxTextureSize&&(L=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let T=new Float32Array(y*L*4*d),C=new Yc(T,y,L,d);C.type=Pi,C.needsUpdate=!0;let I=b*4;for(let v=0;v<d;v++){let R=g[v],O=p[v],F=M[v],H=y*L*4*v;for(let Y=0;Y<R.count;Y++){let V=Y*I;f===!0&&(s.fromBufferAttribute(R,Y),T[H+V+0]=s.x,T[H+V+1]=s.y,T[H+V+2]=s.z,T[H+V+3]=0),m===!0&&(s.fromBufferAttribute(O,Y),T[H+V+4]=s.x,T[H+V+5]=s.y,T[H+V+6]=s.z,T[H+V+7]=0),_===!0&&(s.fromBufferAttribute(F,Y),T[H+V+8]=s.x,T[H+V+9]=s.y,T[H+V+10]=s.z,T[H+V+11]=F.itemSize===4?s.w:1)}}u={count:d,texture:C,size:new et(y,L)},i.set(a,u),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let f=0;for(let _=0;_<h.length;_++)f+=h[_];let m=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(n,"morphTargetBaseInfluence",m),c.getUniforms().setValue(n,"morphTargetInfluences",h)}c.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function LM(n,t,e,i){let s=new WeakMap;function r(c){let h=i.render.frame,l=c.geometry,d=t.get(c,l);if(s.get(d)!==h&&(t.update(d),s.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;s.get(u)!==h&&(u.update(),s.set(u,h))}return d}function o(){s=new WeakMap}function a(c){let h=c.target;h.removeEventListener("dispose",a),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:o}}var nl=class extends Cn{constructor(t,e,i,s,r,o,a,c,h,l=Xr){if(l!==Xr&&l!==Qr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&l===Xr&&(i=tr),i===void 0&&l===Qr&&(i=Kr),super(null,s,r,o,a,c,l,i,h),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Fn,this.minFilter=c!==void 0?c:Fn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},M0=new Cn,Im=new nl(1,1),b0=new Yc,S0=new ed,w0=new Qc,Pm=[],Lm=[],Dm=new Float32Array(16),Um=new Float32Array(9),Nm=new Float32Array(4);function co(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Pm[s];if(r===void 0&&(r=new Float32Array(s),Pm[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Je(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function je(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Sl(n,t){let e=Lm[t];e===void 0&&(e=new Int32Array(t),Lm[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function DM(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function UM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;n.uniform2fv(this.addr,t),je(e,t)}}function NM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Je(e,t))return;n.uniform3fv(this.addr,t),je(e,t)}}function FM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;n.uniform4fv(this.addr,t),je(e,t)}}function OM(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Je(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),je(e,t)}else{if(Je(e,i))return;Nm.set(i),n.uniformMatrix2fv(this.addr,!1,Nm),je(e,i)}}function BM(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Je(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),je(e,t)}else{if(Je(e,i))return;Um.set(i),n.uniformMatrix3fv(this.addr,!1,Um),je(e,i)}}function kM(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Je(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),je(e,t)}else{if(Je(e,i))return;Dm.set(i),n.uniformMatrix4fv(this.addr,!1,Dm),je(e,i)}}function zM(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function HM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;n.uniform2iv(this.addr,t),je(e,t)}}function VM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Je(e,t))return;n.uniform3iv(this.addr,t),je(e,t)}}function GM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;n.uniform4iv(this.addr,t),je(e,t)}}function WM(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function XM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;n.uniform2uiv(this.addr,t),je(e,t)}}function qM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Je(e,t))return;n.uniform3uiv(this.addr,t),je(e,t)}}function YM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;n.uniform4uiv(this.addr,t),je(e,t)}}function $M(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Im.compareFunction=g0,r=Im):r=M0,e.setTexture2D(t||r,s)}function ZM(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||S0,s)}function JM(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||w0,s)}function jM(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||b0,s)}function KM(n){switch(n){case 5126:return DM;case 35664:return UM;case 35665:return NM;case 35666:return FM;case 35674:return OM;case 35675:return BM;case 35676:return kM;case 5124:case 35670:return zM;case 35667:case 35671:return HM;case 35668:case 35672:return VM;case 35669:case 35673:return GM;case 5125:return WM;case 36294:return XM;case 36295:return qM;case 36296:return YM;case 35678:case 36198:case 36298:case 36306:case 35682:return $M;case 35679:case 36299:case 36307:return ZM;case 35680:case 36300:case 36308:case 36293:return JM;case 36289:case 36303:case 36311:case 36292:return jM}}function QM(n,t){n.uniform1fv(this.addr,t)}function tb(n,t){let e=co(t,this.size,2);n.uniform2fv(this.addr,e)}function eb(n,t){let e=co(t,this.size,3);n.uniform3fv(this.addr,e)}function nb(n,t){let e=co(t,this.size,4);n.uniform4fv(this.addr,e)}function ib(n,t){let e=co(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function sb(n,t){let e=co(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function rb(n,t){let e=co(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function ob(n,t){n.uniform1iv(this.addr,t)}function ab(n,t){n.uniform2iv(this.addr,t)}function cb(n,t){n.uniform3iv(this.addr,t)}function lb(n,t){n.uniform4iv(this.addr,t)}function hb(n,t){n.uniform1uiv(this.addr,t)}function ub(n,t){n.uniform2uiv(this.addr,t)}function db(n,t){n.uniform3uiv(this.addr,t)}function fb(n,t){n.uniform4uiv(this.addr,t)}function pb(n,t,e){let i=this.cache,s=t.length,r=Sl(e,s);Je(i,r)||(n.uniform1iv(this.addr,r),je(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||M0,r[o])}function mb(n,t,e){let i=this.cache,s=t.length,r=Sl(e,s);Je(i,r)||(n.uniform1iv(this.addr,r),je(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||S0,r[o])}function gb(n,t,e){let i=this.cache,s=t.length,r=Sl(e,s);Je(i,r)||(n.uniform1iv(this.addr,r),je(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||w0,r[o])}function _b(n,t,e){let i=this.cache,s=t.length,r=Sl(e,s);Je(i,r)||(n.uniform1iv(this.addr,r),je(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||b0,r[o])}function yb(n){switch(n){case 5126:return QM;case 35664:return tb;case 35665:return eb;case 35666:return nb;case 35674:return ib;case 35675:return sb;case 35676:return rb;case 5124:case 35670:return ob;case 35667:case 35671:return ab;case 35668:case 35672:return cb;case 35669:case 35673:return lb;case 5125:return hb;case 36294:return ub;case 36295:return db;case 36296:return fb;case 35678:case 36198:case 36298:case 36306:case 35682:return pb;case 35679:case 36299:case 36307:return mb;case 35680:case 36300:case 36308:case 36293:return gb;case 36289:case 36303:case 36311:case 36292:return _b}}var sd=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=KM(e.type)}},rd=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=yb(e.type)}},od=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},ou=/(\w+)(\])?(\[|\.)?/g;function Fm(n,t){n.seq.push(t),n.map[t.id]=t}function xb(n,t,e){let i=n.name,s=i.length;for(ou.lastIndex=0;;){let r=ou.exec(i),o=ou.lastIndex,a=r[1],c=r[2]==="]",h=r[3];if(c&&(a=a|0),h===void 0||h==="["&&o+2===s){Fm(e,h===void 0?new sd(a,n,t):new rd(a,n,t));break}else{let d=e.map[a];d===void 0&&(d=new od(a),Fm(e,d)),e=d}}}var Yr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);xb(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Om(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var vb=37297,Mb=0;function bb(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Bm=new $t;function Sb(n){se._getMatrix(Bm,se.workingColorSpace,n);let t=`mat3( ${Bm.elements.map(e=>e.toFixed(4))} )`;switch(se.getTransfer(n)){case bl:return[t,"LinearTransferOETF"];case me:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function km(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+bb(n.getShaderSource(t),o)}else return s}function wb(n,t){let e=Sb(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Eb(n,t){let e;switch(t){case jy:e="Linear";break;case Ky:e="Reinhard";break;case Qy:e="Cineon";break;case kd:e="ACESFilmic";break;case ex:e="AgX";break;case nx:e="Neutral";break;case tx:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ac=new P;function Tb(){se.getLuminanceCoefficients(Ac);let n=Ac.x.toFixed(4),t=Ac.y.toFixed(4),e=Ac.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ab(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(sa).join(`
`)}function Rb(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Cb(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function sa(n){return n!==""}function zm(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Hm(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ib=/^[ \t]*#include +<([\w\d./]+)>/gm;function ad(n){return n.replace(Ib,Lb)}var Pb=new Map;function Lb(n,t){let e=Jt[t];if(e===void 0){let i=Pb.get(t);if(i!==void 0)e=Jt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return ad(e)}var Db=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vm(n){return n.replace(Db,Ub)}function Ub(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Gm(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function Nb(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===xl?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Iy?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ts&&(t="SHADOWMAP_TYPE_VSM"),t}function Fb(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Jr:case jr:t="ENVMAP_TYPE_CUBE";break;case Ml:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Ob(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===jr&&(t="ENVMAP_MODE_REFRACTION"),t}function Bb(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case vl:t="ENVMAP_BLENDING_MULTIPLY";break;case Zy:t="ENVMAP_BLENDING_MIX";break;case Jy:t="ENVMAP_BLENDING_ADD";break}return t}function kb(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function zb(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=Nb(e),h=Fb(e),l=Ob(e),d=Bb(e),u=kb(e),f=Ab(e),m=Rb(r),_=s.createProgram(),g,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(sa).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(sa).join(`
`),p.length>0&&(p+=`
`)):(g=[Gm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(sa).join(`
`),p=[Gm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+l:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Rs?"#define TONE_MAPPING":"",e.toneMapping!==Rs?Jt.tonemapping_pars_fragment:"",e.toneMapping!==Rs?Eb("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,wb("linearToOutputTexel",e.outputColorSpace),Tb(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(sa).join(`
`)),o=ad(o),o=zm(o,e),o=Hm(o,e),a=ad(a),a=zm(a,e),a=Hm(a,e),o=Vm(o),a=Vm(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===im?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===im?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=M+g+o,y=M+p+a,L=Om(s,s.VERTEX_SHADER,b),T=Om(s,s.FRAGMENT_SHADER,y);s.attachShader(_,L),s.attachShader(_,T),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function C(R){if(n.debug.checkShaderErrors){let O=s.getProgramInfoLog(_).trim(),F=s.getShaderInfoLog(L).trim(),H=s.getShaderInfoLog(T).trim(),Y=!0,V=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(Y=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,L,T);else{let Q=km(s,L,"vertex"),G=km(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+O+`
`+Q+`
`+G)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(F===""||H==="")&&(V=!1);V&&(R.diagnostics={runnable:Y,programLog:O,vertexShader:{log:F,prefix:g},fragmentShader:{log:H,prefix:p}})}s.deleteShader(L),s.deleteShader(T),I=new Yr(s,_),w=Cb(s,_)}let I;this.getUniforms=function(){return I===void 0&&C(this),I};let w;this.getAttributes=function(){return w===void 0&&C(this),w};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(_,vb)),v},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Mb++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=L,this.fragmentShader=T,this}var Hb=0,cd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new ld(t),e.set(t,i)),i}},ld=class{constructor(t){this.id=Hb++,this.code=t,this.usedTimes=0}};function Vb(n,t,e,i,s,r,o){let a=new Zc,c=new cd,h=new Set,l=[],d=s.logarithmicDepthBuffer,u=s.vertexTextures,f=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(w){return h.add(w),w===0?"uv":`uv${w}`}function g(w,v,R,O,F){let H=O.fog,Y=F.geometry,V=w.isMeshStandardMaterial?O.environment:null,Q=(w.isMeshStandardMaterial?e:t).get(w.envMap||V),G=Q&&Q.mapping===Ml?Q.image.height:null,at=m[w.type];w.precision!==null&&(f=s.getMaxPrecision(w.precision),f!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));let ut=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,pt=ut!==void 0?ut.length:0,Vt=0;Y.morphAttributes.position!==void 0&&(Vt=1),Y.morphAttributes.normal!==void 0&&(Vt=2),Y.morphAttributes.color!==void 0&&(Vt=3);let te,$,st,wt;if(at){let pe=Ri[at];te=pe.vertexShader,$=pe.fragmentShader}else te=w.vertexShader,$=w.fragmentShader,c.update(w),st=c.getVertexShaderID(w),wt=c.getFragmentShaderID(w);let ot=n.getRenderTarget(),Ft=n.state.buffers.depth.getReversed(),Wt=F.isInstancedMesh===!0,Ht=F.isBatchedMesh===!0,ie=!!w.map,j=!!w.matcap,it=!!Q,A=!!w.aoMap,Pt=!!w.lightMap,tt=!!w.bumpMap,vt=!!w.normalMap,ct=!!w.displacementMap,kt=!!w.emissiveMap,yt=!!w.metalnessMap,E=!!w.roughnessMap,x=w.anisotropy>0,B=w.clearcoat>0,X=w.dispersion>0,K=w.iridescence>0,q=w.sheen>0,Et=w.transmission>0,dt=x&&!!w.anisotropyMap,xt=B&&!!w.clearcoatMap,jt=B&&!!w.clearcoatNormalMap,nt=B&&!!w.clearcoatRoughnessMap,bt=K&&!!w.iridescenceMap,zt=K&&!!w.iridescenceThicknessMap,Gt=q&&!!w.sheenColorMap,St=q&&!!w.sheenRoughnessMap,ee=!!w.specularMap,Zt=!!w.specularColorMap,xe=!!w.specularIntensityMap,D=Et&&!!w.transmissionMap,ft=Et&&!!w.thicknessMap,W=!!w.gradientMap,Z=!!w.alphaMap,_t=w.alphaTest>0,mt=!!w.alphaHash,qt=!!w.extensions,Fe=Rs;w.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(Fe=n.toneMapping);let dn={shaderID:at,shaderType:w.type,shaderName:w.name,vertexShader:te,fragmentShader:$,defines:w.defines,customVertexShaderID:st,customFragmentShaderID:wt,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:Ht,batchingColor:Ht&&F._colorsTexture!==null,instancing:Wt,instancingColor:Wt&&F.instanceColor!==null,instancingMorph:Wt&&F.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:ot===null?n.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:ao,alphaToCoverage:!!w.alphaToCoverage,map:ie,matcap:j,envMap:it,envMapMode:it&&Q.mapping,envMapCubeUVHeight:G,aoMap:A,lightMap:Pt,bumpMap:tt,normalMap:vt,displacementMap:u&&ct,emissiveMap:kt,normalMapObjectSpace:vt&&w.normalMapType===ox,normalMapTangentSpace:vt&&w.normalMapType===Yd,metalnessMap:yt,roughnessMap:E,anisotropy:x,anisotropyMap:dt,clearcoat:B,clearcoatMap:xt,clearcoatNormalMap:jt,clearcoatRoughnessMap:nt,dispersion:X,iridescence:K,iridescenceMap:bt,iridescenceThicknessMap:zt,sheen:q,sheenColorMap:Gt,sheenRoughnessMap:St,specularMap:ee,specularColorMap:Zt,specularIntensityMap:xe,transmission:Et,transmissionMap:D,thicknessMap:ft,gradientMap:W,opaque:w.transparent===!1&&w.blending===Wr&&w.alphaToCoverage===!1,alphaMap:Z,alphaTest:_t,alphaHash:mt,combine:w.combine,mapUv:ie&&_(w.map.channel),aoMapUv:A&&_(w.aoMap.channel),lightMapUv:Pt&&_(w.lightMap.channel),bumpMapUv:tt&&_(w.bumpMap.channel),normalMapUv:vt&&_(w.normalMap.channel),displacementMapUv:ct&&_(w.displacementMap.channel),emissiveMapUv:kt&&_(w.emissiveMap.channel),metalnessMapUv:yt&&_(w.metalnessMap.channel),roughnessMapUv:E&&_(w.roughnessMap.channel),anisotropyMapUv:dt&&_(w.anisotropyMap.channel),clearcoatMapUv:xt&&_(w.clearcoatMap.channel),clearcoatNormalMapUv:jt&&_(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&_(w.clearcoatRoughnessMap.channel),iridescenceMapUv:bt&&_(w.iridescenceMap.channel),iridescenceThicknessMapUv:zt&&_(w.iridescenceThicknessMap.channel),sheenColorMapUv:Gt&&_(w.sheenColorMap.channel),sheenRoughnessMapUv:St&&_(w.sheenRoughnessMap.channel),specularMapUv:ee&&_(w.specularMap.channel),specularColorMapUv:Zt&&_(w.specularColorMap.channel),specularIntensityMapUv:xe&&_(w.specularIntensityMap.channel),transmissionMapUv:D&&_(w.transmissionMap.channel),thicknessMapUv:ft&&_(w.thicknessMap.channel),alphaMapUv:Z&&_(w.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(vt||x),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!Y.attributes.uv&&(ie||Z),fog:!!H,useFog:w.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Ft,skinning:F.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:pt,morphTextureStride:Vt,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:Fe,decodeVideoTexture:ie&&w.map.isVideoTexture===!0&&se.getTransfer(w.map.colorSpace)===me,decodeVideoTextureEmissive:kt&&w.emissiveMap.isVideoTexture===!0&&se.getTransfer(w.emissiveMap.colorSpace)===me,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===ns,flipSided:w.side===mn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:qt&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qt&&w.extensions.multiDraw===!0||Ht)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return dn.vertexUv1s=h.has(1),dn.vertexUv2s=h.has(2),dn.vertexUv3s=h.has(3),h.clear(),dn}function p(w){let v=[];if(w.shaderID?v.push(w.shaderID):(v.push(w.customVertexShaderID),v.push(w.customFragmentShaderID)),w.defines!==void 0)for(let R in w.defines)v.push(R),v.push(w.defines[R]);return w.isRawShaderMaterial===!1&&(M(v,w),b(v,w),v.push(n.outputColorSpace)),v.push(w.customProgramCacheKey),v.join()}function M(w,v){w.push(v.precision),w.push(v.outputColorSpace),w.push(v.envMapMode),w.push(v.envMapCubeUVHeight),w.push(v.mapUv),w.push(v.alphaMapUv),w.push(v.lightMapUv),w.push(v.aoMapUv),w.push(v.bumpMapUv),w.push(v.normalMapUv),w.push(v.displacementMapUv),w.push(v.emissiveMapUv),w.push(v.metalnessMapUv),w.push(v.roughnessMapUv),w.push(v.anisotropyMapUv),w.push(v.clearcoatMapUv),w.push(v.clearcoatNormalMapUv),w.push(v.clearcoatRoughnessMapUv),w.push(v.iridescenceMapUv),w.push(v.iridescenceThicknessMapUv),w.push(v.sheenColorMapUv),w.push(v.sheenRoughnessMapUv),w.push(v.specularMapUv),w.push(v.specularColorMapUv),w.push(v.specularIntensityMapUv),w.push(v.transmissionMapUv),w.push(v.thicknessMapUv),w.push(v.combine),w.push(v.fogExp2),w.push(v.sizeAttenuation),w.push(v.morphTargetsCount),w.push(v.morphAttributeCount),w.push(v.numDirLights),w.push(v.numPointLights),w.push(v.numSpotLights),w.push(v.numSpotLightMaps),w.push(v.numHemiLights),w.push(v.numRectAreaLights),w.push(v.numDirLightShadows),w.push(v.numPointLightShadows),w.push(v.numSpotLightShadows),w.push(v.numSpotLightShadowsWithMaps),w.push(v.numLightProbes),w.push(v.shadowMapType),w.push(v.toneMapping),w.push(v.numClippingPlanes),w.push(v.numClipIntersection),w.push(v.depthPacking)}function b(w,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reverseDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),w.push(a.mask)}function y(w){let v=m[w.type],R;if(v){let O=Ri[v];R=Lx.clone(O.uniforms)}else R=w.uniforms;return R}function L(w,v){let R;for(let O=0,F=l.length;O<F;O++){let H=l[O];if(H.cacheKey===v){R=H,++R.usedTimes;break}}return R===void 0&&(R=new zb(n,v,w,r),l.push(R)),R}function T(w){if(--w.usedTimes===0){let v=l.indexOf(w);l[v]=l[l.length-1],l.pop(),w.destroy()}}function C(w){c.remove(w)}function I(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:y,acquireProgram:L,releaseProgram:T,releaseShaderCache:C,programs:l,dispose:I}}function Gb(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Wb(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Wm(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Xm(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(d,u,f,m,_,g){let p=n[t];return p===void 0?(p={id:d.id,object:d,geometry:u,material:f,groupOrder:m,renderOrder:d.renderOrder,z:_,group:g},n[t]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=f,p.groupOrder=m,p.renderOrder=d.renderOrder,p.z=_,p.group=g),t++,p}function a(d,u,f,m,_,g){let p=o(d,u,f,m,_,g);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):e.push(p)}function c(d,u,f,m,_,g){let p=o(d,u,f,m,_,g);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function h(d,u){e.length>1&&e.sort(d||Wb),i.length>1&&i.sort(u||Wm),s.length>1&&s.sort(u||Wm)}function l(){for(let d=t,u=n.length;d<u;d++){let f=n[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:l,sort:h}}function Xb(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Xm,n.set(i,[o])):s>=r.length?(o=new Xm,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function qb(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new Ot};break;case"SpotLight":e={position:new P,direction:new P,color:new Ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new Ot,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new Ot,groundColor:new Ot};break;case"RectAreaLight":e={color:new Ot,position:new P,halfWidth:new P,halfHeight:new P};break}return n[t.id]=e,e}}}function Yb(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var $b=0;function Zb(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Jb(n){let t=new qb,e=Yb(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new P);let s=new P,r=new ue,o=new ue;function a(h){let l=0,d=0,u=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let f=0,m=0,_=0,g=0,p=0,M=0,b=0,y=0,L=0,T=0,C=0;h.sort(Zb);for(let w=0,v=h.length;w<v;w++){let R=h[w],O=R.color,F=R.intensity,H=R.distance,Y=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)l+=O.r*F,d+=O.g*F,u+=O.b*F;else if(R.isLightProbe){for(let V=0;V<9;V++)i.probe[V].addScaledVector(R.sh.coefficients[V],F);C++}else if(R.isDirectionalLight){let V=t.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let Q=R.shadow,G=e.get(R);G.shadowIntensity=Q.intensity,G.shadowBias=Q.bias,G.shadowNormalBias=Q.normalBias,G.shadowRadius=Q.radius,G.shadowMapSize=Q.mapSize,i.directionalShadow[f]=G,i.directionalShadowMap[f]=Y,i.directionalShadowMatrix[f]=R.shadow.matrix,M++}i.directional[f]=V,f++}else if(R.isSpotLight){let V=t.get(R);V.position.setFromMatrixPosition(R.matrixWorld),V.color.copy(O).multiplyScalar(F),V.distance=H,V.coneCos=Math.cos(R.angle),V.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),V.decay=R.decay,i.spot[_]=V;let Q=R.shadow;if(R.map&&(i.spotLightMap[L]=R.map,L++,Q.updateMatrices(R),R.castShadow&&T++),i.spotLightMatrix[_]=Q.matrix,R.castShadow){let G=e.get(R);G.shadowIntensity=Q.intensity,G.shadowBias=Q.bias,G.shadowNormalBias=Q.normalBias,G.shadowRadius=Q.radius,G.shadowMapSize=Q.mapSize,i.spotShadow[_]=G,i.spotShadowMap[_]=Y,y++}_++}else if(R.isRectAreaLight){let V=t.get(R);V.color.copy(O).multiplyScalar(F),V.halfWidth.set(R.width*.5,0,0),V.halfHeight.set(0,R.height*.5,0),i.rectArea[g]=V,g++}else if(R.isPointLight){let V=t.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),V.distance=R.distance,V.decay=R.decay,R.castShadow){let Q=R.shadow,G=e.get(R);G.shadowIntensity=Q.intensity,G.shadowBias=Q.bias,G.shadowNormalBias=Q.normalBias,G.shadowRadius=Q.radius,G.shadowMapSize=Q.mapSize,G.shadowCameraNear=Q.camera.near,G.shadowCameraFar=Q.camera.far,i.pointShadow[m]=G,i.pointShadowMap[m]=Y,i.pointShadowMatrix[m]=R.shadow.matrix,b++}i.point[m]=V,m++}else if(R.isHemisphereLight){let V=t.get(R);V.skyColor.copy(R.color).multiplyScalar(F),V.groundColor.copy(R.groundColor).multiplyScalar(F),i.hemi[p]=V,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ht.LTC_FLOAT_1,i.rectAreaLTC2=ht.LTC_FLOAT_2):(i.rectAreaLTC1=ht.LTC_HALF_1,i.rectAreaLTC2=ht.LTC_HALF_2)),i.ambient[0]=l,i.ambient[1]=d,i.ambient[2]=u;let I=i.hash;(I.directionalLength!==f||I.pointLength!==m||I.spotLength!==_||I.rectAreaLength!==g||I.hemiLength!==p||I.numDirectionalShadows!==M||I.numPointShadows!==b||I.numSpotShadows!==y||I.numSpotMaps!==L||I.numLightProbes!==C)&&(i.directional.length=f,i.spot.length=_,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=y+L-T,i.spotLightMap.length=L,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=C,I.directionalLength=f,I.pointLength=m,I.spotLength=_,I.rectAreaLength=g,I.hemiLength=p,I.numDirectionalShadows=M,I.numPointShadows=b,I.numSpotShadows=y,I.numSpotMaps=L,I.numLightProbes=C,i.version=$b++)}function c(h,l){let d=0,u=0,f=0,m=0,_=0,g=l.matrixWorldInverse;for(let p=0,M=h.length;p<M;p++){let b=h[p];if(b.isDirectionalLight){let y=i.directional[d];y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),d++}else if(b.isSpotLight){let y=i.spot[f];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),f++}else if(b.isRectAreaLight){let y=i.rectArea[m];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(g),o.identity(),r.copy(b.matrixWorld),r.premultiply(g),o.extractRotation(r),y.halfWidth.set(b.width*.5,0,0),y.halfHeight.set(0,b.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),m++}else if(b.isPointLight){let y=i.point[u];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(g),u++}else if(b.isHemisphereLight){let y=i.hemi[_];y.direction.setFromMatrixPosition(b.matrixWorld),y.direction.transformDirection(g),_++}}}return{setup:a,setupView:c,state:i}}function qm(n){let t=new Jb(n),e=[],i=[];function s(l){h.camera=l,e.length=0,i.length=0}function r(l){e.push(l)}function o(l){i.push(l)}function a(){t.setup(e)}function c(l){t.setupView(e,l)}let h={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function jb(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new qm(n),t.set(s,[a])):r>=o.length?(a=new qm(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var hd=class extends Li{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=sx,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ud=class extends Li{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Kb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Qb=`uniform sampler2D shadow_pass;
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
}`;function t3(n,t,e){let i=new ha,s=new et,r=new et,o=new Oe,a=new hd({depthPacking:rx}),c=new ud,h={},l=e.maxTextureSize,d={[Cs]:mn,[mn]:Cs,[ns]:ns},u=new Qn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new et},radius:{value:4}},vertexShader:Kb,fragmentShader:Qb}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let m=new Be;m.setAttribute("position",new Pe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Kt(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xl;let p=this.type;this.render=function(T,C,I){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;let w=n.getRenderTarget(),v=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),O=n.state;O.setBlending(As),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let F=p!==ts&&this.type===ts,H=p===ts&&this.type!==ts;for(let Y=0,V=T.length;Y<V;Y++){let Q=T[Y],G=Q.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let at=G.getFrameExtents();if(s.multiply(at),r.copy(G.mapSize),(s.x>l||s.y>l)&&(s.x>l&&(r.x=Math.floor(l/at.x),s.x=r.x*at.x,G.mapSize.x=r.x),s.y>l&&(r.y=Math.floor(l/at.y),s.y=r.y*at.y,G.mapSize.y=r.y)),G.map===null||F===!0||H===!0){let pt=this.type!==ts?{minFilter:Fn,magFilter:Fn}:{};G.map!==null&&G.map.dispose(),G.map=new as(s.x,s.y,pt),G.map.texture.name=Q.name+".shadowMap",G.camera.updateProjectionMatrix()}n.setRenderTarget(G.map),n.clear();let ut=G.getViewportCount();for(let pt=0;pt<ut;pt++){let Vt=G.getViewport(pt);o.set(r.x*Vt.x,r.y*Vt.y,r.x*Vt.z,r.y*Vt.w),O.viewport(o),G.updateMatrices(Q,pt),i=G.getFrustum(),y(C,I,G.camera,Q,this.type)}G.isPointLightShadow!==!0&&this.type===ts&&M(G,I),G.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(w,v,R)};function M(T,C){let I=t.update(_);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new as(s.x,s.y)),u.uniforms.shadow_pass.value=T.map.texture,u.uniforms.resolution.value=T.mapSize,u.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(C,null,I,u,_,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(C,null,I,f,_,null)}function b(T,C,I,w){let v=null,R=I.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(R!==void 0)v=R;else if(v=I.isPointLight===!0?c:a,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let O=v.uuid,F=C.uuid,H=h[O];H===void 0&&(H={},h[O]=H);let Y=H[F];Y===void 0&&(Y=v.clone(),H[F]=Y,C.addEventListener("dispose",L)),v=Y}if(v.visible=C.visible,v.wireframe=C.wireframe,w===ts?v.side=C.shadowSide!==null?C.shadowSide:C.side:v.side=C.shadowSide!==null?C.shadowSide:d[C.side],v.alphaMap=C.alphaMap,v.alphaTest=C.alphaTest,v.map=C.map,v.clipShadows=C.clipShadows,v.clippingPlanes=C.clippingPlanes,v.clipIntersection=C.clipIntersection,v.displacementMap=C.displacementMap,v.displacementScale=C.displacementScale,v.displacementBias=C.displacementBias,v.wireframeLinewidth=C.wireframeLinewidth,v.linewidth=C.linewidth,I.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let O=n.properties.get(v);O.light=I}return v}function y(T,C,I,w,v){if(T.visible===!1)return;if(T.layers.test(C.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&v===ts)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,T.matrixWorld);let F=t.update(T),H=T.material;if(Array.isArray(H)){let Y=F.groups;for(let V=0,Q=Y.length;V<Q;V++){let G=Y[V],at=H[G.materialIndex];if(at&&at.visible){let ut=b(T,at,w,v);T.onBeforeShadow(n,T,C,I,F,ut,G),n.renderBufferDirect(I,null,F,ut,T,G),T.onAfterShadow(n,T,C,I,F,ut,G)}}}else if(H.visible){let Y=b(T,H,w,v);T.onBeforeShadow(n,T,C,I,F,Y,null),n.renderBufferDirect(I,null,F,Y,T,null),T.onAfterShadow(n,T,C,I,F,Y,null)}}let O=T.children;for(let F=0,H=O.length;F<H;F++)y(O[F],C,I,w,v)}function L(T){T.target.removeEventListener("dispose",L);for(let I in h){let w=h[I],v=T.target.uuid;v in w&&(w[v].dispose(),delete w[v])}}}var e3={[pu]:mu,[gu]:xu,[_u]:vu,[Zr]:yu,[mu]:pu,[xu]:gu,[vu]:_u,[yu]:Zr};function n3(n,t){function e(){let D=!1,ft=new Oe,W=null,Z=new Oe(0,0,0,0);return{setMask:function(_t){W!==_t&&!D&&(n.colorMask(_t,_t,_t,_t),W=_t)},setLocked:function(_t){D=_t},setClear:function(_t,mt,qt,Fe,dn){dn===!0&&(_t*=Fe,mt*=Fe,qt*=Fe),ft.set(_t,mt,qt,Fe),Z.equals(ft)===!1&&(n.clearColor(_t,mt,qt,Fe),Z.copy(ft))},reset:function(){D=!1,W=null,Z.set(-1,0,0,0)}}}function i(){let D=!1,ft=!1,W=null,Z=null,_t=null;return{setReversed:function(mt){if(ft!==mt){let qt=t.get("EXT_clip_control");ft?qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.ZERO_TO_ONE_EXT):qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.NEGATIVE_ONE_TO_ONE_EXT);let Fe=_t;_t=null,this.setClear(Fe)}ft=mt},getReversed:function(){return ft},setTest:function(mt){mt?ot(n.DEPTH_TEST):Ft(n.DEPTH_TEST)},setMask:function(mt){W!==mt&&!D&&(n.depthMask(mt),W=mt)},setFunc:function(mt){if(ft&&(mt=e3[mt]),Z!==mt){switch(mt){case pu:n.depthFunc(n.NEVER);break;case mu:n.depthFunc(n.ALWAYS);break;case gu:n.depthFunc(n.LESS);break;case Zr:n.depthFunc(n.LEQUAL);break;case _u:n.depthFunc(n.EQUAL);break;case yu:n.depthFunc(n.GEQUAL);break;case xu:n.depthFunc(n.GREATER);break;case vu:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Z=mt}},setLocked:function(mt){D=mt},setClear:function(mt){_t!==mt&&(ft&&(mt=1-mt),n.clearDepth(mt),_t=mt)},reset:function(){D=!1,W=null,Z=null,_t=null,ft=!1}}}function s(){let D=!1,ft=null,W=null,Z=null,_t=null,mt=null,qt=null,Fe=null,dn=null;return{setTest:function(pe){D||(pe?ot(n.STENCIL_TEST):Ft(n.STENCIL_TEST))},setMask:function(pe){ft!==pe&&!D&&(n.stencilMask(pe),ft=pe)},setFunc:function(pe,ui,Yi){(W!==pe||Z!==ui||_t!==Yi)&&(n.stencilFunc(pe,ui,Yi),W=pe,Z=ui,_t=Yi)},setOp:function(pe,ui,Yi){(mt!==pe||qt!==ui||Fe!==Yi)&&(n.stencilOp(pe,ui,Yi),mt=pe,qt=ui,Fe=Yi)},setLocked:function(pe){D=pe},setClear:function(pe){dn!==pe&&(n.clearStencil(pe),dn=pe)},reset:function(){D=!1,ft=null,W=null,Z=null,_t=null,mt=null,qt=null,Fe=null,dn=null}}}let r=new e,o=new i,a=new s,c=new WeakMap,h=new WeakMap,l={},d={},u=new WeakMap,f=[],m=null,_=!1,g=null,p=null,M=null,b=null,y=null,L=null,T=null,C=new Ot(0,0,0),I=0,w=!1,v=null,R=null,O=null,F=null,H=null,Y=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,Q=0,G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(G)[1]),V=Q>=1):G.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),V=Q>=2);let at=null,ut={},pt=n.getParameter(n.SCISSOR_BOX),Vt=n.getParameter(n.VIEWPORT),te=new Oe().fromArray(pt),$=new Oe().fromArray(Vt);function st(D,ft,W,Z){let _t=new Uint8Array(4),mt=n.createTexture();n.bindTexture(D,mt),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let qt=0;qt<W;qt++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(ft,0,n.RGBA,1,1,Z,0,n.RGBA,n.UNSIGNED_BYTE,_t):n.texImage2D(ft+qt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,_t);return mt}let wt={};wt[n.TEXTURE_2D]=st(n.TEXTURE_2D,n.TEXTURE_2D,1),wt[n.TEXTURE_CUBE_MAP]=st(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),wt[n.TEXTURE_2D_ARRAY]=st(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),wt[n.TEXTURE_3D]=st(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ot(n.DEPTH_TEST),o.setFunc(Zr),tt(!1),vt(Jp),ot(n.CULL_FACE),A(As);function ot(D){l[D]!==!0&&(n.enable(D),l[D]=!0)}function Ft(D){l[D]!==!1&&(n.disable(D),l[D]=!1)}function Wt(D,ft){return d[D]!==ft?(n.bindFramebuffer(D,ft),d[D]=ft,D===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=ft),D===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=ft),!0):!1}function Ht(D,ft){let W=f,Z=!1;if(D){W=u.get(ft),W===void 0&&(W=[],u.set(ft,W));let _t=D.textures;if(W.length!==_t.length||W[0]!==n.COLOR_ATTACHMENT0){for(let mt=0,qt=_t.length;mt<qt;mt++)W[mt]=n.COLOR_ATTACHMENT0+mt;W.length=_t.length,Z=!0}}else W[0]!==n.BACK&&(W[0]=n.BACK,Z=!0);Z&&n.drawBuffers(W)}function ie(D){return m!==D?(n.useProgram(D),m=D,!0):!1}let j={[Zs]:n.FUNC_ADD,[Ly]:n.FUNC_SUBTRACT,[Dy]:n.FUNC_REVERSE_SUBTRACT};j[Uy]=n.MIN,j[Ny]=n.MAX;let it={[Fy]:n.ZERO,[Oy]:n.ONE,[By]:n.SRC_COLOR,[du]:n.SRC_ALPHA,[Wy]:n.SRC_ALPHA_SATURATE,[Vy]:n.DST_COLOR,[zy]:n.DST_ALPHA,[ky]:n.ONE_MINUS_SRC_COLOR,[fu]:n.ONE_MINUS_SRC_ALPHA,[Gy]:n.ONE_MINUS_DST_COLOR,[Hy]:n.ONE_MINUS_DST_ALPHA,[Xy]:n.CONSTANT_COLOR,[qy]:n.ONE_MINUS_CONSTANT_COLOR,[Yy]:n.CONSTANT_ALPHA,[$y]:n.ONE_MINUS_CONSTANT_ALPHA};function A(D,ft,W,Z,_t,mt,qt,Fe,dn,pe){if(D===As){_===!0&&(Ft(n.BLEND),_=!1);return}if(_===!1&&(ot(n.BLEND),_=!0),D!==Py){if(D!==g||pe!==w){if((p!==Zs||y!==Zs)&&(n.blendEquation(n.FUNC_ADD),p=Zs,y=Zs),pe)switch(D){case Wr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case $r:n.blendFunc(n.ONE,n.ONE);break;case jp:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Kp:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Wr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case $r:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case jp:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Kp:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}M=null,b=null,L=null,T=null,C.set(0,0,0),I=0,g=D,w=pe}return}_t=_t||ft,mt=mt||W,qt=qt||Z,(ft!==p||_t!==y)&&(n.blendEquationSeparate(j[ft],j[_t]),p=ft,y=_t),(W!==M||Z!==b||mt!==L||qt!==T)&&(n.blendFuncSeparate(it[W],it[Z],it[mt],it[qt]),M=W,b=Z,L=mt,T=qt),(Fe.equals(C)===!1||dn!==I)&&(n.blendColor(Fe.r,Fe.g,Fe.b,dn),C.copy(Fe),I=dn),g=D,w=!1}function Pt(D,ft){D.side===ns?Ft(n.CULL_FACE):ot(n.CULL_FACE);let W=D.side===mn;ft&&(W=!W),tt(W),D.blending===Wr&&D.transparent===!1?A(As):A(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);let Z=D.stencilWrite;a.setTest(Z),Z&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),kt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?ot(n.SAMPLE_ALPHA_TO_COVERAGE):Ft(n.SAMPLE_ALPHA_TO_COVERAGE)}function tt(D){v!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),v=D)}function vt(D){D!==Ry?(ot(n.CULL_FACE),D!==R&&(D===Jp?n.cullFace(n.BACK):D===Cy?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ft(n.CULL_FACE),R=D}function ct(D){D!==O&&(V&&n.lineWidth(D),O=D)}function kt(D,ft,W){D?(ot(n.POLYGON_OFFSET_FILL),(F!==ft||H!==W)&&(n.polygonOffset(ft,W),F=ft,H=W)):Ft(n.POLYGON_OFFSET_FILL)}function yt(D){D?ot(n.SCISSOR_TEST):Ft(n.SCISSOR_TEST)}function E(D){D===void 0&&(D=n.TEXTURE0+Y-1),at!==D&&(n.activeTexture(D),at=D)}function x(D,ft,W){W===void 0&&(at===null?W=n.TEXTURE0+Y-1:W=at);let Z=ut[W];Z===void 0&&(Z={type:void 0,texture:void 0},ut[W]=Z),(Z.type!==D||Z.texture!==ft)&&(at!==W&&(n.activeTexture(W),at=W),n.bindTexture(D,ft||wt[D]),Z.type=D,Z.texture=ft)}function B(){let D=ut[at];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function X(){try{n.compressedTexImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function K(){try{n.compressedTexImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function q(){try{n.texSubImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Et(){try{n.texSubImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function dt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function xt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function jt(){try{n.texStorage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function nt(){try{n.texStorage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function bt(){try{n.texImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function zt(){try{n.texImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Gt(D){te.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),te.copy(D))}function St(D){$.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),$.copy(D))}function ee(D,ft){let W=h.get(ft);W===void 0&&(W=new WeakMap,h.set(ft,W));let Z=W.get(D);Z===void 0&&(Z=n.getUniformBlockIndex(ft,D.name),W.set(D,Z))}function Zt(D,ft){let Z=h.get(ft).get(D);c.get(ft)!==Z&&(n.uniformBlockBinding(ft,Z,D.__bindingPointIndex),c.set(ft,Z))}function xe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),l={},at=null,ut={},d={},u=new WeakMap,f=[],m=null,_=!1,g=null,p=null,M=null,b=null,y=null,L=null,T=null,C=new Ot(0,0,0),I=0,w=!1,v=null,R=null,O=null,F=null,H=null,te.set(0,0,n.canvas.width,n.canvas.height),$.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ot,disable:Ft,bindFramebuffer:Wt,drawBuffers:Ht,useProgram:ie,setBlending:A,setMaterial:Pt,setFlipSided:tt,setCullFace:vt,setLineWidth:ct,setPolygonOffset:kt,setScissorTest:yt,activeTexture:E,bindTexture:x,unbindTexture:B,compressedTexImage2D:X,compressedTexImage3D:K,texImage2D:bt,texImage3D:zt,updateUBOMapping:ee,uniformBlockBinding:Zt,texStorage2D:jt,texStorage3D:nt,texSubImage2D:q,texSubImage3D:Et,compressedTexSubImage2D:dt,compressedTexSubImage3D:xt,scissor:Gt,viewport:St,reset:xe}}function Ym(n,t,e,i){let s=i3(i);switch(e){case h0:return n*t;case d0:return n*t;case f0:return n*t*2;case Gd:return n*t/s.components*s.byteLength;case Wd:return n*t/s.components*s.byteLength;case p0:return n*t*2/s.components*s.byteLength;case Xd:return n*t*2/s.components*s.byteLength;case u0:return n*t*3/s.components*s.byteLength;case gi:return n*t*4/s.components*s.byteLength;case qd:return n*t*4/s.components*s.byteLength;case Bc:case kc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case zc:case Hc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Eu:case Au:return Math.max(n,16)*Math.max(t,8)/4;case wu:case Tu:return Math.max(n,8)*Math.max(t,8)/2;case Ru:case Cu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Iu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Pu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Lu:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Du:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Uu:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Nu:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Fu:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Ou:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Bu:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case ku:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case zu:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Hu:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Vu:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Gu:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Wu:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Vc:case Xu:case qu:return Math.ceil(n/4)*Math.ceil(t/4)*16;case m0:case Yu:return Math.ceil(n/4)*Math.ceil(t/4)*8;case $u:case Zu:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function i3(n){switch(n){case os:case a0:return{byteLength:1,components:1};case la:case c0:case ba:return{byteLength:2,components:1};case Hd:case Vd:return{byteLength:2,components:4};case tr:case zd:case Pi:return{byteLength:4,components:1};case l0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function s3(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new et,l=new WeakMap,d,u=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(E,x){return f?new OffscreenCanvas(E,x):Xc("canvas")}function _(E,x,B){let X=1,K=yt(E);if((K.width>B||K.height>B)&&(X=B/Math.max(K.width,K.height)),X<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let q=Math.floor(X*K.width),Et=Math.floor(X*K.height);d===void 0&&(d=m(q,Et));let dt=x?m(q,Et):d;return dt.width=q,dt.height=Et,dt.getContext("2d").drawImage(E,0,0,q,Et),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+q+"x"+Et+")."),dt}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),E;return E}function g(E){return E.generateMipmaps}function p(E){n.generateMipmap(E)}function M(E){return E.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?n.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(E,x,B,X,K=!1){if(E!==null){if(n[E]!==void 0)return n[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let q=x;if(x===n.RED&&(B===n.FLOAT&&(q=n.R32F),B===n.HALF_FLOAT&&(q=n.R16F),B===n.UNSIGNED_BYTE&&(q=n.R8)),x===n.RED_INTEGER&&(B===n.UNSIGNED_BYTE&&(q=n.R8UI),B===n.UNSIGNED_SHORT&&(q=n.R16UI),B===n.UNSIGNED_INT&&(q=n.R32UI),B===n.BYTE&&(q=n.R8I),B===n.SHORT&&(q=n.R16I),B===n.INT&&(q=n.R32I)),x===n.RG&&(B===n.FLOAT&&(q=n.RG32F),B===n.HALF_FLOAT&&(q=n.RG16F),B===n.UNSIGNED_BYTE&&(q=n.RG8)),x===n.RG_INTEGER&&(B===n.UNSIGNED_BYTE&&(q=n.RG8UI),B===n.UNSIGNED_SHORT&&(q=n.RG16UI),B===n.UNSIGNED_INT&&(q=n.RG32UI),B===n.BYTE&&(q=n.RG8I),B===n.SHORT&&(q=n.RG16I),B===n.INT&&(q=n.RG32I)),x===n.RGB_INTEGER&&(B===n.UNSIGNED_BYTE&&(q=n.RGB8UI),B===n.UNSIGNED_SHORT&&(q=n.RGB16UI),B===n.UNSIGNED_INT&&(q=n.RGB32UI),B===n.BYTE&&(q=n.RGB8I),B===n.SHORT&&(q=n.RGB16I),B===n.INT&&(q=n.RGB32I)),x===n.RGBA_INTEGER&&(B===n.UNSIGNED_BYTE&&(q=n.RGBA8UI),B===n.UNSIGNED_SHORT&&(q=n.RGBA16UI),B===n.UNSIGNED_INT&&(q=n.RGBA32UI),B===n.BYTE&&(q=n.RGBA8I),B===n.SHORT&&(q=n.RGBA16I),B===n.INT&&(q=n.RGBA32I)),x===n.RGB&&B===n.UNSIGNED_INT_5_9_9_9_REV&&(q=n.RGB9_E5),x===n.RGBA){let Et=K?bl:se.getTransfer(X);B===n.FLOAT&&(q=n.RGBA32F),B===n.HALF_FLOAT&&(q=n.RGBA16F),B===n.UNSIGNED_BYTE&&(q=Et===me?n.SRGB8_ALPHA8:n.RGBA8),B===n.UNSIGNED_SHORT_4_4_4_4&&(q=n.RGBA4),B===n.UNSIGNED_SHORT_5_5_5_1&&(q=n.RGB5_A1)}return(q===n.R16F||q===n.R32F||q===n.RG16F||q===n.RG32F||q===n.RGBA16F||q===n.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function y(E,x){let B;return E?x===null||x===tr||x===Kr?B=n.DEPTH24_STENCIL8:x===Pi?B=n.DEPTH32F_STENCIL8:x===la&&(B=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===tr||x===Kr?B=n.DEPTH_COMPONENT24:x===Pi?B=n.DEPTH_COMPONENT32F:x===la&&(B=n.DEPTH_COMPONENT16),B}function L(E,x){return g(E)===!0||E.isFramebufferTexture&&E.minFilter!==Fn&&E.minFilter!==Ii?Math.log2(Math.max(x.width,x.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?x.mipmaps.length:1}function T(E){let x=E.target;x.removeEventListener("dispose",T),I(x),x.isVideoTexture&&l.delete(x)}function C(E){let x=E.target;x.removeEventListener("dispose",C),v(x)}function I(E){let x=i.get(E);if(x.__webglInit===void 0)return;let B=E.source,X=u.get(B);if(X){let K=X[x.__cacheKey];K.usedTimes--,K.usedTimes===0&&w(E),Object.keys(X).length===0&&u.delete(B)}i.remove(E)}function w(E){let x=i.get(E);n.deleteTexture(x.__webglTexture);let B=E.source,X=u.get(B);delete X[x.__cacheKey],o.memory.textures--}function v(E){let x=i.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),i.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(x.__webglFramebuffer[X]))for(let K=0;K<x.__webglFramebuffer[X].length;K++)n.deleteFramebuffer(x.__webglFramebuffer[X][K]);else n.deleteFramebuffer(x.__webglFramebuffer[X]);x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer[X])}else{if(Array.isArray(x.__webglFramebuffer))for(let X=0;X<x.__webglFramebuffer.length;X++)n.deleteFramebuffer(x.__webglFramebuffer[X]);else n.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&n.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let X=0;X<x.__webglColorRenderbuffer.length;X++)x.__webglColorRenderbuffer[X]&&n.deleteRenderbuffer(x.__webglColorRenderbuffer[X]);x.__webglDepthRenderbuffer&&n.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let B=E.textures;for(let X=0,K=B.length;X<K;X++){let q=i.get(B[X]);q.__webglTexture&&(n.deleteTexture(q.__webglTexture),o.memory.textures--),i.remove(B[X])}i.remove(E)}let R=0;function O(){R=0}function F(){let E=R;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),R+=1,E}function H(E){let x=[];return x.push(E.wrapS),x.push(E.wrapT),x.push(E.wrapR||0),x.push(E.magFilter),x.push(E.minFilter),x.push(E.anisotropy),x.push(E.internalFormat),x.push(E.format),x.push(E.type),x.push(E.generateMipmaps),x.push(E.premultiplyAlpha),x.push(E.flipY),x.push(E.unpackAlignment),x.push(E.colorSpace),x.join()}function Y(E,x){let B=i.get(E);if(E.isVideoTexture&&ct(E),E.isRenderTargetTexture===!1&&E.version>0&&B.__version!==E.version){let X=E.image;if(X===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(B,E,x);return}}e.bindTexture(n.TEXTURE_2D,B.__webglTexture,n.TEXTURE0+x)}function V(E,x){let B=i.get(E);if(E.version>0&&B.__version!==E.version){$(B,E,x);return}e.bindTexture(n.TEXTURE_2D_ARRAY,B.__webglTexture,n.TEXTURE0+x)}function Q(E,x){let B=i.get(E);if(E.version>0&&B.__version!==E.version){$(B,E,x);return}e.bindTexture(n.TEXTURE_3D,B.__webglTexture,n.TEXTURE0+x)}function G(E,x){let B=i.get(E);if(E.version>0&&B.__version!==E.version){st(B,E,x);return}e.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+x)}let at={[Qs]:n.REPEAT,[js]:n.CLAMP_TO_EDGE,[Su]:n.MIRRORED_REPEAT},ut={[Fn]:n.NEAREST,[ix]:n.NEAREST_MIPMAP_NEAREST,[ac]:n.NEAREST_MIPMAP_LINEAR,[Ii]:n.LINEAR,[Ph]:n.LINEAR_MIPMAP_NEAREST,[Ks]:n.LINEAR_MIPMAP_LINEAR},pt={[ax]:n.NEVER,[fx]:n.ALWAYS,[cx]:n.LESS,[g0]:n.LEQUAL,[lx]:n.EQUAL,[dx]:n.GEQUAL,[hx]:n.GREATER,[ux]:n.NOTEQUAL};function Vt(E,x){if(x.type===Pi&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===Ii||x.magFilter===Ph||x.magFilter===ac||x.magFilter===Ks||x.minFilter===Ii||x.minFilter===Ph||x.minFilter===ac||x.minFilter===Ks)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(E,n.TEXTURE_WRAP_S,at[x.wrapS]),n.texParameteri(E,n.TEXTURE_WRAP_T,at[x.wrapT]),(E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY)&&n.texParameteri(E,n.TEXTURE_WRAP_R,at[x.wrapR]),n.texParameteri(E,n.TEXTURE_MAG_FILTER,ut[x.magFilter]),n.texParameteri(E,n.TEXTURE_MIN_FILTER,ut[x.minFilter]),x.compareFunction&&(n.texParameteri(E,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(E,n.TEXTURE_COMPARE_FUNC,pt[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Fn||x.minFilter!==ac&&x.minFilter!==Ks||x.type===Pi&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){let B=t.get("EXT_texture_filter_anisotropic");n.texParameterf(E,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function te(E,x){let B=!1;E.__webglInit===void 0&&(E.__webglInit=!0,x.addEventListener("dispose",T));let X=x.source,K=u.get(X);K===void 0&&(K={},u.set(X,K));let q=H(x);if(q!==E.__cacheKey){K[q]===void 0&&(K[q]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,B=!0),K[q].usedTimes++;let Et=K[E.__cacheKey];Et!==void 0&&(K[E.__cacheKey].usedTimes--,Et.usedTimes===0&&w(x)),E.__cacheKey=q,E.__webglTexture=K[q].texture}return B}function $(E,x,B){let X=n.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(X=n.TEXTURE_2D_ARRAY),x.isData3DTexture&&(X=n.TEXTURE_3D);let K=te(E,x),q=x.source;e.bindTexture(X,E.__webglTexture,n.TEXTURE0+B);let Et=i.get(q);if(q.version!==Et.__version||K===!0){e.activeTexture(n.TEXTURE0+B);let dt=se.getPrimaries(se.workingColorSpace),xt=x.colorSpace===Es?null:se.getPrimaries(x.colorSpace),jt=x.colorSpace===Es||dt===xt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,jt);let nt=_(x.image,!1,s.maxTextureSize);nt=kt(x,nt);let bt=r.convert(x.format,x.colorSpace),zt=r.convert(x.type),Gt=b(x.internalFormat,bt,zt,x.colorSpace,x.isVideoTexture);Vt(X,x);let St,ee=x.mipmaps,Zt=x.isVideoTexture!==!0,xe=Et.__version===void 0||K===!0,D=q.dataReady,ft=L(x,nt);if(x.isDepthTexture)Gt=y(x.format===Qr,x.type),xe&&(Zt?e.texStorage2D(n.TEXTURE_2D,1,Gt,nt.width,nt.height):e.texImage2D(n.TEXTURE_2D,0,Gt,nt.width,nt.height,0,bt,zt,null));else if(x.isDataTexture)if(ee.length>0){Zt&&xe&&e.texStorage2D(n.TEXTURE_2D,ft,Gt,ee[0].width,ee[0].height);for(let W=0,Z=ee.length;W<Z;W++)St=ee[W],Zt?D&&e.texSubImage2D(n.TEXTURE_2D,W,0,0,St.width,St.height,bt,zt,St.data):e.texImage2D(n.TEXTURE_2D,W,Gt,St.width,St.height,0,bt,zt,St.data);x.generateMipmaps=!1}else Zt?(xe&&e.texStorage2D(n.TEXTURE_2D,ft,Gt,nt.width,nt.height),D&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,nt.width,nt.height,bt,zt,nt.data)):e.texImage2D(n.TEXTURE_2D,0,Gt,nt.width,nt.height,0,bt,zt,nt.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){Zt&&xe&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ft,Gt,ee[0].width,ee[0].height,nt.depth);for(let W=0,Z=ee.length;W<Z;W++)if(St=ee[W],x.format!==gi)if(bt!==null)if(Zt){if(D)if(x.layerUpdates.size>0){let _t=Ym(St.width,St.height,x.format,x.type);for(let mt of x.layerUpdates){let qt=St.data.subarray(mt*_t/St.data.BYTES_PER_ELEMENT,(mt+1)*_t/St.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,W,0,0,mt,St.width,St.height,1,bt,qt)}x.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,W,0,0,0,St.width,St.height,nt.depth,bt,St.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,W,Gt,St.width,St.height,nt.depth,0,St.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Zt?D&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,W,0,0,0,St.width,St.height,nt.depth,bt,zt,St.data):e.texImage3D(n.TEXTURE_2D_ARRAY,W,Gt,St.width,St.height,nt.depth,0,bt,zt,St.data)}else{Zt&&xe&&e.texStorage2D(n.TEXTURE_2D,ft,Gt,ee[0].width,ee[0].height);for(let W=0,Z=ee.length;W<Z;W++)St=ee[W],x.format!==gi?bt!==null?Zt?D&&e.compressedTexSubImage2D(n.TEXTURE_2D,W,0,0,St.width,St.height,bt,St.data):e.compressedTexImage2D(n.TEXTURE_2D,W,Gt,St.width,St.height,0,St.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Zt?D&&e.texSubImage2D(n.TEXTURE_2D,W,0,0,St.width,St.height,bt,zt,St.data):e.texImage2D(n.TEXTURE_2D,W,Gt,St.width,St.height,0,bt,zt,St.data)}else if(x.isDataArrayTexture)if(Zt){if(xe&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ft,Gt,nt.width,nt.height,nt.depth),D)if(x.layerUpdates.size>0){let W=Ym(nt.width,nt.height,x.format,x.type);for(let Z of x.layerUpdates){let _t=nt.data.subarray(Z*W/nt.data.BYTES_PER_ELEMENT,(Z+1)*W/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Z,nt.width,nt.height,1,bt,zt,_t)}x.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,bt,zt,nt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Gt,nt.width,nt.height,nt.depth,0,bt,zt,nt.data);else if(x.isData3DTexture)Zt?(xe&&e.texStorage3D(n.TEXTURE_3D,ft,Gt,nt.width,nt.height,nt.depth),D&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,bt,zt,nt.data)):e.texImage3D(n.TEXTURE_3D,0,Gt,nt.width,nt.height,nt.depth,0,bt,zt,nt.data);else if(x.isFramebufferTexture){if(xe)if(Zt)e.texStorage2D(n.TEXTURE_2D,ft,Gt,nt.width,nt.height);else{let W=nt.width,Z=nt.height;for(let _t=0;_t<ft;_t++)e.texImage2D(n.TEXTURE_2D,_t,Gt,W,Z,0,bt,zt,null),W>>=1,Z>>=1}}else if(ee.length>0){if(Zt&&xe){let W=yt(ee[0]);e.texStorage2D(n.TEXTURE_2D,ft,Gt,W.width,W.height)}for(let W=0,Z=ee.length;W<Z;W++)St=ee[W],Zt?D&&e.texSubImage2D(n.TEXTURE_2D,W,0,0,bt,zt,St):e.texImage2D(n.TEXTURE_2D,W,Gt,bt,zt,St);x.generateMipmaps=!1}else if(Zt){if(xe){let W=yt(nt);e.texStorage2D(n.TEXTURE_2D,ft,Gt,W.width,W.height)}D&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,bt,zt,nt)}else e.texImage2D(n.TEXTURE_2D,0,Gt,bt,zt,nt);g(x)&&p(X),Et.__version=q.version,x.onUpdate&&x.onUpdate(x)}E.__version=x.version}function st(E,x,B){if(x.image.length!==6)return;let X=te(E,x),K=x.source;e.bindTexture(n.TEXTURE_CUBE_MAP,E.__webglTexture,n.TEXTURE0+B);let q=i.get(K);if(K.version!==q.__version||X===!0){e.activeTexture(n.TEXTURE0+B);let Et=se.getPrimaries(se.workingColorSpace),dt=x.colorSpace===Es?null:se.getPrimaries(x.colorSpace),xt=x.colorSpace===Es||Et===dt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);let jt=x.isCompressedTexture||x.image[0].isCompressedTexture,nt=x.image[0]&&x.image[0].isDataTexture,bt=[];for(let Z=0;Z<6;Z++)!jt&&!nt?bt[Z]=_(x.image[Z],!0,s.maxCubemapSize):bt[Z]=nt?x.image[Z].image:x.image[Z],bt[Z]=kt(x,bt[Z]);let zt=bt[0],Gt=r.convert(x.format,x.colorSpace),St=r.convert(x.type),ee=b(x.internalFormat,Gt,St,x.colorSpace),Zt=x.isVideoTexture!==!0,xe=q.__version===void 0||X===!0,D=K.dataReady,ft=L(x,zt);Vt(n.TEXTURE_CUBE_MAP,x);let W;if(jt){Zt&&xe&&e.texStorage2D(n.TEXTURE_CUBE_MAP,ft,ee,zt.width,zt.height);for(let Z=0;Z<6;Z++){W=bt[Z].mipmaps;for(let _t=0;_t<W.length;_t++){let mt=W[_t];x.format!==gi?Gt!==null?Zt?D&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,_t,0,0,mt.width,mt.height,Gt,mt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,_t,ee,mt.width,mt.height,0,mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Zt?D&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,_t,0,0,mt.width,mt.height,Gt,St,mt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,_t,ee,mt.width,mt.height,0,Gt,St,mt.data)}}}else{if(W=x.mipmaps,Zt&&xe){W.length>0&&ft++;let Z=yt(bt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,ft,ee,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(nt){Zt?D&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,bt[Z].width,bt[Z].height,Gt,St,bt[Z].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,ee,bt[Z].width,bt[Z].height,0,Gt,St,bt[Z].data);for(let _t=0;_t<W.length;_t++){let qt=W[_t].image[Z].image;Zt?D&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,_t+1,0,0,qt.width,qt.height,Gt,St,qt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,_t+1,ee,qt.width,qt.height,0,Gt,St,qt.data)}}else{Zt?D&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,Gt,St,bt[Z]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,ee,Gt,St,bt[Z]);for(let _t=0;_t<W.length;_t++){let mt=W[_t];Zt?D&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,_t+1,0,0,Gt,St,mt.image[Z]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,_t+1,ee,Gt,St,mt.image[Z])}}}g(x)&&p(n.TEXTURE_CUBE_MAP),q.__version=K.version,x.onUpdate&&x.onUpdate(x)}E.__version=x.version}function wt(E,x,B,X,K,q){let Et=r.convert(B.format,B.colorSpace),dt=r.convert(B.type),xt=b(B.internalFormat,Et,dt,B.colorSpace),jt=i.get(x),nt=i.get(B);if(nt.__renderTarget=x,!jt.__hasExternalTextures){let bt=Math.max(1,x.width>>q),zt=Math.max(1,x.height>>q);K===n.TEXTURE_3D||K===n.TEXTURE_2D_ARRAY?e.texImage3D(K,q,xt,bt,zt,x.depth,0,Et,dt,null):e.texImage2D(K,q,xt,bt,zt,0,Et,dt,null)}e.bindFramebuffer(n.FRAMEBUFFER,E),vt(x)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,X,K,nt.__webglTexture,0,tt(x)):(K===n.TEXTURE_2D||K>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,X,K,nt.__webglTexture,q),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ot(E,x,B){if(n.bindRenderbuffer(n.RENDERBUFFER,E),x.depthBuffer){let X=x.depthTexture,K=X&&X.isDepthTexture?X.type:null,q=y(x.stencilBuffer,K),Et=x.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,dt=tt(x);vt(x)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,dt,q,x.width,x.height):B?n.renderbufferStorageMultisample(n.RENDERBUFFER,dt,q,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,q,x.width,x.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Et,n.RENDERBUFFER,E)}else{let X=x.textures;for(let K=0;K<X.length;K++){let q=X[K],Et=r.convert(q.format,q.colorSpace),dt=r.convert(q.type),xt=b(q.internalFormat,Et,dt,q.colorSpace),jt=tt(x);B&&vt(x)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,jt,xt,x.width,x.height):vt(x)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,jt,xt,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,xt,x.width,x.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ft(E,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,E),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let X=i.get(x.depthTexture);X.__renderTarget=x,(!X.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),Y(x.depthTexture,0);let K=X.__webglTexture,q=tt(x);if(x.depthTexture.format===Xr)vt(x)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,K,0,q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,K,0);else if(x.depthTexture.format===Qr)vt(x)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,K,0,q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function Wt(E){let x=i.get(E),B=E.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==E.depthTexture){let X=E.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),X){let K=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,X.removeEventListener("dispose",K)};X.addEventListener("dispose",K),x.__depthDisposeCallback=K}x.__boundDepthTexture=X}if(E.depthTexture&&!x.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");Ft(x.__webglFramebuffer,E)}else if(B){x.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(e.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[X]),x.__webglDepthbuffer[X]===void 0)x.__webglDepthbuffer[X]=n.createRenderbuffer(),ot(x.__webglDepthbuffer[X],E,!1);else{let K=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,q=x.__webglDepthbuffer[X];n.bindRenderbuffer(n.RENDERBUFFER,q),n.framebufferRenderbuffer(n.FRAMEBUFFER,K,n.RENDERBUFFER,q)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=n.createRenderbuffer(),ot(x.__webglDepthbuffer,E,!1);else{let X=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=x.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,X,n.RENDERBUFFER,K)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ht(E,x,B){let X=i.get(E);x!==void 0&&wt(X.__webglFramebuffer,E,E.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),B!==void 0&&Wt(E)}function ie(E){let x=E.texture,B=i.get(E),X=i.get(x);E.addEventListener("dispose",C);let K=E.textures,q=E.isWebGLCubeRenderTarget===!0,Et=K.length>1;if(Et||(X.__webglTexture===void 0&&(X.__webglTexture=n.createTexture()),X.__version=x.version,o.memory.textures++),q){B.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(x.mipmaps&&x.mipmaps.length>0){B.__webglFramebuffer[dt]=[];for(let xt=0;xt<x.mipmaps.length;xt++)B.__webglFramebuffer[dt][xt]=n.createFramebuffer()}else B.__webglFramebuffer[dt]=n.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){B.__webglFramebuffer=[];for(let dt=0;dt<x.mipmaps.length;dt++)B.__webglFramebuffer[dt]=n.createFramebuffer()}else B.__webglFramebuffer=n.createFramebuffer();if(Et)for(let dt=0,xt=K.length;dt<xt;dt++){let jt=i.get(K[dt]);jt.__webglTexture===void 0&&(jt.__webglTexture=n.createTexture(),o.memory.textures++)}if(E.samples>0&&vt(E)===!1){B.__webglMultisampledFramebuffer=n.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let dt=0;dt<K.length;dt++){let xt=K[dt];B.__webglColorRenderbuffer[dt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,B.__webglColorRenderbuffer[dt]);let jt=r.convert(xt.format,xt.colorSpace),nt=r.convert(xt.type),bt=b(xt.internalFormat,jt,nt,xt.colorSpace,E.isXRRenderTarget===!0),zt=tt(E);n.renderbufferStorageMultisample(n.RENDERBUFFER,zt,bt,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.RENDERBUFFER,B.__webglColorRenderbuffer[dt])}n.bindRenderbuffer(n.RENDERBUFFER,null),E.depthBuffer&&(B.__webglDepthRenderbuffer=n.createRenderbuffer(),ot(B.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(q){e.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture),Vt(n.TEXTURE_CUBE_MAP,x);for(let dt=0;dt<6;dt++)if(x.mipmaps&&x.mipmaps.length>0)for(let xt=0;xt<x.mipmaps.length;xt++)wt(B.__webglFramebuffer[dt][xt],E,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,xt);else wt(B.__webglFramebuffer[dt],E,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);g(x)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Et){for(let dt=0,xt=K.length;dt<xt;dt++){let jt=K[dt],nt=i.get(jt);e.bindTexture(n.TEXTURE_2D,nt.__webglTexture),Vt(n.TEXTURE_2D,jt),wt(B.__webglFramebuffer,E,jt,n.COLOR_ATTACHMENT0+dt,n.TEXTURE_2D,0),g(jt)&&p(n.TEXTURE_2D)}e.unbindTexture()}else{let dt=n.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(dt=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(dt,X.__webglTexture),Vt(dt,x),x.mipmaps&&x.mipmaps.length>0)for(let xt=0;xt<x.mipmaps.length;xt++)wt(B.__webglFramebuffer[xt],E,x,n.COLOR_ATTACHMENT0,dt,xt);else wt(B.__webglFramebuffer,E,x,n.COLOR_ATTACHMENT0,dt,0);g(x)&&p(dt),e.unbindTexture()}E.depthBuffer&&Wt(E)}function j(E){let x=E.textures;for(let B=0,X=x.length;B<X;B++){let K=x[B];if(g(K)){let q=M(E),Et=i.get(K).__webglTexture;e.bindTexture(q,Et),p(q),e.unbindTexture()}}}let it=[],A=[];function Pt(E){if(E.samples>0){if(vt(E)===!1){let x=E.textures,B=E.width,X=E.height,K=n.COLOR_BUFFER_BIT,q=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Et=i.get(E),dt=x.length>1;if(dt)for(let xt=0;xt<x.length;xt++)e.bindFramebuffer(n.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Et.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Et.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let xt=0;xt<x.length;xt++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(K|=n.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(K|=n.STENCIL_BUFFER_BIT)),dt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Et.__webglColorRenderbuffer[xt]);let jt=i.get(x[xt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,jt,0)}n.blitFramebuffer(0,0,B,X,0,0,B,X,K,n.NEAREST),c===!0&&(it.length=0,A.length=0,it.push(n.COLOR_ATTACHMENT0+xt),E.depthBuffer&&E.resolveDepthBuffer===!1&&(it.push(q),A.push(q),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,A)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,it))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),dt)for(let xt=0;xt<x.length;xt++){e.bindFramebuffer(n.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.RENDERBUFFER,Et.__webglColorRenderbuffer[xt]);let jt=i.get(x[xt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Et.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.TEXTURE_2D,jt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Et.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&c){let x=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[x])}}}function tt(E){return Math.min(s.maxSamples,E.samples)}function vt(E){let x=i.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function ct(E){let x=o.render.frame;l.get(E)!==x&&(l.set(E,x),E.update())}function kt(E,x){let B=E.colorSpace,X=E.format,K=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||B!==ao&&B!==Es&&(se.getTransfer(B)===me?(X!==gi||K!==os)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),x}function yt(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(h.width=E.naturalWidth||E.width,h.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(h.width=E.displayWidth,h.height=E.displayHeight):(h.width=E.width,h.height=E.height),h}this.allocateTextureUnit=F,this.resetTextureUnits=O,this.setTexture2D=Y,this.setTexture2DArray=V,this.setTexture3D=Q,this.setTextureCube=G,this.rebindTextures=Ht,this.setupRenderTarget=ie,this.updateRenderTargetMipmap=j,this.updateMultisampleRenderTarget=Pt,this.setupDepthRenderbuffer=Wt,this.setupFrameBufferTexture=wt,this.useMultisampledRTT=vt}function r3(n,t){function e(i,s=Es){let r,o=se.getTransfer(s);if(i===os)return n.UNSIGNED_BYTE;if(i===Hd)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Vd)return n.UNSIGNED_SHORT_5_5_5_1;if(i===l0)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===a0)return n.BYTE;if(i===c0)return n.SHORT;if(i===la)return n.UNSIGNED_SHORT;if(i===zd)return n.INT;if(i===tr)return n.UNSIGNED_INT;if(i===Pi)return n.FLOAT;if(i===ba)return n.HALF_FLOAT;if(i===h0)return n.ALPHA;if(i===u0)return n.RGB;if(i===gi)return n.RGBA;if(i===d0)return n.LUMINANCE;if(i===f0)return n.LUMINANCE_ALPHA;if(i===Xr)return n.DEPTH_COMPONENT;if(i===Qr)return n.DEPTH_STENCIL;if(i===Gd)return n.RED;if(i===Wd)return n.RED_INTEGER;if(i===p0)return n.RG;if(i===Xd)return n.RG_INTEGER;if(i===qd)return n.RGBA_INTEGER;if(i===Bc||i===kc||i===zc||i===Hc)if(o===me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Bc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===kc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===zc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Hc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Bc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===kc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===zc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Hc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===wu||i===Eu||i===Tu||i===Au)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===wu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Eu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Tu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Au)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ru||i===Cu||i===Iu)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ru||i===Cu)return o===me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Iu)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Pu||i===Lu||i===Du||i===Uu||i===Nu||i===Fu||i===Ou||i===Bu||i===ku||i===zu||i===Hu||i===Vu||i===Gu||i===Wu)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Pu)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Lu)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Du)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Uu)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Nu)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Fu)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ou)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Bu)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ku)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===zu)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Hu)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Vu)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Gu)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Wu)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Vc||i===Xu||i===qu)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Vc)return o===me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Xu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===qu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===m0||i===Yu||i===$u||i===Zu)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Vc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Yu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===$u)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Zu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Kr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var dd=class extends wn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Ze=class extends cn{constructor(){super(),this.isGroup=!0,this.type="Group"}},o3={type:"move"},ra=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ze,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ze,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ze,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){o=!0;for(let _ of t.hand.values()){let g=e.getJointPose(_,i),p=this._getHandJoint(h,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let l=h.joints["index-finger-tip"],d=h.joints["thumb-tip"],u=l.position.distanceTo(d.position),f=.02,m=.005;h.inputState.pinching&&u>f+m?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&u<=f-m&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(o3)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ze;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},a3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,c3=`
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

}`,fd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new Cn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Qn({vertexShader:a3,fragmentShader:c3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Kt(new ls(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},pd=class extends Is{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,h=null,l=null,d=null,u=null,f=null,m=null,_=new fd,g=e.getContextAttributes(),p=null,M=null,b=[],y=[],L=new et,T=null,C=new wn;C.viewport=new Oe;let I=new wn;I.viewport=new Oe;let w=[C,I],v=new dd,R=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let st=b[$];return st===void 0&&(st=new ra,b[$]=st),st.getTargetRaySpace()},this.getControllerGrip=function($){let st=b[$];return st===void 0&&(st=new ra,b[$]=st),st.getGripSpace()},this.getHand=function($){let st=b[$];return st===void 0&&(st=new ra,b[$]=st),st.getHandSpace()};function F($){let st=y.indexOf($.inputSource);if(st===-1)return;let wt=b[st];wt!==void 0&&(wt.update($.inputSource,$.frame,h||o),wt.dispatchEvent({type:$.type,data:$.inputSource}))}function H(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",Y);for(let $=0;$<b.length;$++){let st=y[$];st!==null&&(y[$]=null,b[$].disconnect(st))}R=null,O=null,_.reset(),t.setRenderTarget(p),f=null,u=null,d=null,s=null,M=null,te.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(L.width,L.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function($){h=$},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",H),s.addEventListener("inputsourceschange",Y),g.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(L),s.renderState.layers===void 0){let st={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,st),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new as(f.framebufferWidth,f.framebufferHeight,{format:gi,type:os,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let st=null,wt=null,ot=null;g.depth&&(ot=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,st=g.stencil?Qr:Xr,wt=g.stencil?Kr:tr);let Ft={colorFormat:e.RGBA8,depthFormat:ot,scaleFactor:r};d=new XRWebGLBinding(s,e),u=d.createProjectionLayer(Ft),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new as(u.textureWidth,u.textureHeight,{format:gi,type:os,depthTexture:new nl(u.textureWidth,u.textureHeight,wt,void 0,void 0,void 0,void 0,void 0,void 0,st),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),h=null,o=await s.requestReferenceSpace(a),te.setContext(s),te.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function Y($){for(let st=0;st<$.removed.length;st++){let wt=$.removed[st],ot=y.indexOf(wt);ot>=0&&(y[ot]=null,b[ot].disconnect(wt))}for(let st=0;st<$.added.length;st++){let wt=$.added[st],ot=y.indexOf(wt);if(ot===-1){for(let Wt=0;Wt<b.length;Wt++)if(Wt>=y.length){y.push(wt),ot=Wt;break}else if(y[Wt]===null){y[Wt]=wt,ot=Wt;break}if(ot===-1)break}let Ft=b[ot];Ft&&Ft.connect(wt)}}let V=new P,Q=new P;function G($,st,wt){V.setFromMatrixPosition(st.matrixWorld),Q.setFromMatrixPosition(wt.matrixWorld);let ot=V.distanceTo(Q),Ft=st.projectionMatrix.elements,Wt=wt.projectionMatrix.elements,Ht=Ft[14]/(Ft[10]-1),ie=Ft[14]/(Ft[10]+1),j=(Ft[9]+1)/Ft[5],it=(Ft[9]-1)/Ft[5],A=(Ft[8]-1)/Ft[0],Pt=(Wt[8]+1)/Wt[0],tt=Ht*A,vt=Ht*Pt,ct=ot/(-A+Pt),kt=ct*-A;if(st.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(kt),$.translateZ(ct),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Ft[10]===-1)$.projectionMatrix.copy(st.projectionMatrix),$.projectionMatrixInverse.copy(st.projectionMatrixInverse);else{let yt=Ht+ct,E=ie+ct,x=tt-kt,B=vt+(ot-kt),X=j*ie/E*yt,K=it*ie/E*yt;$.projectionMatrix.makePerspective(x,B,X,K,yt,E),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function at($,st){st===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(st.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let st=$.near,wt=$.far;_.texture!==null&&(_.depthNear>0&&(st=_.depthNear),_.depthFar>0&&(wt=_.depthFar)),v.near=I.near=C.near=st,v.far=I.far=C.far=wt,(R!==v.near||O!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),R=v.near,O=v.far),C.layers.mask=$.layers.mask|2,I.layers.mask=$.layers.mask|4,v.layers.mask=C.layers.mask|I.layers.mask;let ot=$.parent,Ft=v.cameras;at(v,ot);for(let Wt=0;Wt<Ft.length;Wt++)at(Ft[Wt],ot);Ft.length===2?G(v,C,I):v.projectionMatrix.copy(C.projectionMatrix),ut($,v,ot)};function ut($,st,wt){wt===null?$.matrix.copy(st.matrixWorld):($.matrix.copy(wt.matrixWorld),$.matrix.invert(),$.matrix.multiply(st.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(st.projectionMatrix),$.projectionMatrixInverse.copy(st.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Ku*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function($){c=$,u!==null&&(u.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(v)};let pt=null;function Vt($,st){if(l=st.getViewerPose(h||o),m=st,l!==null){let wt=l.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let ot=!1;wt.length!==v.cameras.length&&(v.cameras.length=0,ot=!0);for(let Wt=0;Wt<wt.length;Wt++){let Ht=wt[Wt],ie=null;if(f!==null)ie=f.getViewport(Ht);else{let it=d.getViewSubImage(u,Ht);ie=it.viewport,Wt===0&&(t.setRenderTargetTextures(M,it.colorTexture,u.ignoreDepthValues?void 0:it.depthStencilTexture),t.setRenderTarget(M))}let j=w[Wt];j===void 0&&(j=new wn,j.layers.enable(Wt),j.viewport=new Oe,w[Wt]=j),j.matrix.fromArray(Ht.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(Ht.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(ie.x,ie.y,ie.width,ie.height),Wt===0&&(v.matrix.copy(j.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),ot===!0&&v.cameras.push(j)}let Ft=s.enabledFeatures;if(Ft&&Ft.includes("depth-sensing")){let Wt=d.getDepthInformation(wt[0]);Wt&&Wt.isValid&&Wt.texture&&_.init(t,Wt,s.renderState)}}for(let wt=0;wt<b.length;wt++){let ot=y[wt],Ft=b[wt];ot!==null&&Ft!==void 0&&Ft.update(ot,st,h||o)}pt&&pt($,st),st.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:st}),m=null}let te=new v0;te.setAnimationLoop(Vt),this.setAnimationLoop=function($){pt=$},this.dispose=function(){}}},Ys=new yi,l3=new ue;function h3(n,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,x0(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,M,b,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),d(g,p)):p.isMeshPhongMaterial?(r(g,p),l(g,p)):p.isMeshStandardMaterial?(r(g,p),u(g,p),p.isMeshPhysicalMaterial&&f(g,p,y)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),_(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,M,b):p.isSpriteMaterial?h(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===mn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===mn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let M=t.get(p),b=M.envMap,y=M.envMapRotation;b&&(g.envMap.value=b,Ys.copy(y),Ys.x*=-1,Ys.y*=-1,Ys.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Ys.y*=-1,Ys.z*=-1),g.envMapRotation.value.setFromMatrix4(l3.makeRotationFromEuler(Ys)),g.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,M,b){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*M,g.scale.value=b*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,M){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===mn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){let M=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function u3(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,b){let y=b.program;i.uniformBlockBinding(M,y)}function h(M,b){let y=s[M.id];y===void 0&&(m(M),y=l(M),s[M.id]=y,M.addEventListener("dispose",g));let L=b.program;i.updateUBOMapping(M,L);let T=t.render.frame;r[M.id]!==T&&(u(M),r[M.id]=T)}function l(M){let b=d();M.__bindingPointIndex=b;let y=n.createBuffer(),L=M.__size,T=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,L,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,y),y}function d(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(M){let b=s[M.id],y=M.uniforms,L=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let T=0,C=y.length;T<C;T++){let I=Array.isArray(y[T])?y[T]:[y[T]];for(let w=0,v=I.length;w<v;w++){let R=I[w];if(f(R,T,w,L)===!0){let O=R.__offset,F=Array.isArray(R.value)?R.value:[R.value],H=0;for(let Y=0;Y<F.length;Y++){let V=F[Y],Q=_(V);typeof V=="number"||typeof V=="boolean"?(R.__data[0]=V,n.bufferSubData(n.UNIFORM_BUFFER,O+H,R.__data)):V.isMatrix3?(R.__data[0]=V.elements[0],R.__data[1]=V.elements[1],R.__data[2]=V.elements[2],R.__data[3]=0,R.__data[4]=V.elements[3],R.__data[5]=V.elements[4],R.__data[6]=V.elements[5],R.__data[7]=0,R.__data[8]=V.elements[6],R.__data[9]=V.elements[7],R.__data[10]=V.elements[8],R.__data[11]=0):(V.toArray(R.__data,H),H+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,O,R.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(M,b,y,L){let T=M.value,C=b+"_"+y;if(L[C]===void 0)return typeof T=="number"||typeof T=="boolean"?L[C]=T:L[C]=T.clone(),!0;{let I=L[C];if(typeof T=="number"||typeof T=="boolean"){if(I!==T)return L[C]=T,!0}else if(I.equals(T)===!1)return I.copy(T),!0}return!1}function m(M){let b=M.uniforms,y=0,L=16;for(let C=0,I=b.length;C<I;C++){let w=Array.isArray(b[C])?b[C]:[b[C]];for(let v=0,R=w.length;v<R;v++){let O=w[v],F=Array.isArray(O.value)?O.value:[O.value];for(let H=0,Y=F.length;H<Y;H++){let V=F[H],Q=_(V),G=y%L,at=G%Q.boundary,ut=G+at;y+=at,ut!==0&&L-ut<Q.storage&&(y+=L-ut),O.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=y,y+=Q.storage}}}let T=y%L;return T>0&&(y+=L-T),M.__size=y,M.__cache={},this}function _(M){let b={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(b.boundary=4,b.storage=4):M.isVector2?(b.boundary=8,b.storage=8):M.isVector3||M.isColor?(b.boundary=16,b.storage=12):M.isVector4?(b.boundary=16,b.storage=16):M.isMatrix3?(b.boundary=48,b.storage=48):M.isMatrix4?(b.boundary=64,b.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),b}function g(M){let b=M.target;b.removeEventListener("dispose",g);let y=o.indexOf(b.__bindingPointIndex);o.splice(y,1),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function p(){for(let M in s)n.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:c,update:h,dispose:p}}var il=class{constructor(t={}){let{canvas:e=mx(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let m=new Uint32Array(4),_=new Int32Array(4),g=null,p=null,M=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=We,this.toneMapping=Rs,this.toneMappingExposure=1;let y=this,L=!1,T=0,C=0,I=null,w=-1,v=null,R=new Oe,O=new Oe,F=null,H=new Ot(0),Y=0,V=e.width,Q=e.height,G=1,at=null,ut=null,pt=new Oe(0,0,V,Q),Vt=new Oe(0,0,V,Q),te=!1,$=new ha,st=!1,wt=!1,ot=new ue,Ft=new ue,Wt=new P,Ht=new Oe,ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},j=!1;function it(){return I===null?G:1}let A=i;function Pt(S,U){return e.getContext(S,U)}try{let S={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:l,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",Z,!1),e.addEventListener("webglcontextrestored",_t,!1),e.addEventListener("webglcontextcreationerror",mt,!1),A===null){let U="webgl2";if(A=Pt(U,S),A===null)throw Pt(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let tt,vt,ct,kt,yt,E,x,B,X,K,q,Et,dt,xt,jt,nt,bt,zt,Gt,St,ee,Zt,xe,D;function ft(){tt=new AM(A),tt.init(),Zt=new r3(A,tt),vt=new MM(A,tt,t,Zt),ct=new n3(A,tt),vt.reverseDepthBuffer&&u&&ct.buffers.depth.setReversed(!0),kt=new IM(A),yt=new Gb,E=new s3(A,tt,ct,yt,vt,Zt,kt),x=new SM(y),B=new TM(y),X=new Ox(A),xe=new xM(A,X),K=new RM(A,X,kt,xe),q=new LM(A,K,X,kt),Gt=new PM(A,vt,E),nt=new bM(yt),Et=new Vb(y,x,B,tt,vt,xe,nt),dt=new h3(y,yt),xt=new Xb,jt=new jb(tt),zt=new yM(y,x,B,ct,q,f,c),bt=new t3(y,q,vt),D=new u3(A,kt,vt,ct),St=new vM(A,tt,kt),ee=new CM(A,tt,kt),kt.programs=Et.programs,y.capabilities=vt,y.extensions=tt,y.properties=yt,y.renderLists=xt,y.shadowMap=bt,y.state=ct,y.info=kt}ft();let W=new pd(y,A);this.xr=W,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){let S=tt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=tt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(S){S!==void 0&&(G=S,this.setSize(V,Q,!1))},this.getSize=function(S){return S.set(V,Q)},this.setSize=function(S,U,k=!0){if(W.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=S,Q=U,e.width=Math.floor(S*G),e.height=Math.floor(U*G),k===!0&&(e.style.width=S+"px",e.style.height=U+"px"),this.setViewport(0,0,S,U)},this.getDrawingBufferSize=function(S){return S.set(V*G,Q*G).floor()},this.setDrawingBufferSize=function(S,U,k){V=S,Q=U,G=k,e.width=Math.floor(S*k),e.height=Math.floor(U*k),this.setViewport(0,0,S,U)},this.getCurrentViewport=function(S){return S.copy(R)},this.getViewport=function(S){return S.copy(pt)},this.setViewport=function(S,U,k,z){S.isVector4?pt.set(S.x,S.y,S.z,S.w):pt.set(S,U,k,z),ct.viewport(R.copy(pt).multiplyScalar(G).round())},this.getScissor=function(S){return S.copy(Vt)},this.setScissor=function(S,U,k,z){S.isVector4?Vt.set(S.x,S.y,S.z,S.w):Vt.set(S,U,k,z),ct.scissor(O.copy(Vt).multiplyScalar(G).round())},this.getScissorTest=function(){return te},this.setScissorTest=function(S){ct.setScissorTest(te=S)},this.setOpaqueSort=function(S){at=S},this.setTransparentSort=function(S){ut=S},this.getClearColor=function(S){return S.copy(zt.getClearColor())},this.setClearColor=function(){zt.setClearColor.apply(zt,arguments)},this.getClearAlpha=function(){return zt.getClearAlpha()},this.setClearAlpha=function(){zt.setClearAlpha.apply(zt,arguments)},this.clear=function(S=!0,U=!0,k=!0){let z=0;if(S){let N=!1;if(I!==null){let rt=I.texture.format;N=rt===qd||rt===Xd||rt===Wd}if(N){let rt=I.texture.type,gt=rt===os||rt===tr||rt===la||rt===Kr||rt===Hd||rt===Vd,Tt=zt.getClearColor(),At=zt.getClearAlpha(),Xt=Tt.r,Yt=Tt.g,Rt=Tt.b;gt?(m[0]=Xt,m[1]=Yt,m[2]=Rt,m[3]=At,A.clearBufferuiv(A.COLOR,0,m)):(_[0]=Xt,_[1]=Yt,_[2]=Rt,_[3]=At,A.clearBufferiv(A.COLOR,0,_))}else z|=A.COLOR_BUFFER_BIT}U&&(z|=A.DEPTH_BUFFER_BIT),k&&(z|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),A.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Z,!1),e.removeEventListener("webglcontextrestored",_t,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),xt.dispose(),jt.dispose(),yt.dispose(),x.dispose(),B.dispose(),q.dispose(),xe.dispose(),D.dispose(),Et.dispose(),W.dispose(),W.removeEventListener("sessionstart",Vp),W.removeEventListener("sessionend",Gp),Hs.stop()};function Z(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function _t(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;let S=kt.autoReset,U=bt.enabled,k=bt.autoUpdate,z=bt.needsUpdate,N=bt.type;ft(),kt.autoReset=S,bt.enabled=U,bt.autoUpdate=k,bt.needsUpdate=z,bt.type=N}function mt(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function qt(S){let U=S.target;U.removeEventListener("dispose",qt),Fe(U)}function Fe(S){dn(S),yt.remove(S)}function dn(S){let U=yt.get(S).programs;U!==void 0&&(U.forEach(function(k){Et.releaseProgram(k)}),S.isShaderMaterial&&Et.releaseShaderCache(S))}this.renderBufferDirect=function(S,U,k,z,N,rt){U===null&&(U=ie);let gt=N.isMesh&&N.matrixWorld.determinant()<0,Tt=Ey(S,U,k,z,N);ct.setMaterial(z,gt);let At=k.index,Xt=1;if(z.wireframe===!0){if(At=K.getWireframeAttribute(k),At===void 0)return;Xt=2}let Yt=k.drawRange,Rt=k.attributes.position,oe=Yt.start*Xt,ve=(Yt.start+Yt.count)*Xt;rt!==null&&(oe=Math.max(oe,rt.start*Xt),ve=Math.min(ve,(rt.start+rt.count)*Xt)),At!==null?(oe=Math.max(oe,0),ve=Math.min(ve,At.count)):Rt!=null&&(oe=Math.max(oe,0),ve=Math.min(ve,Rt.count));let be=ve-oe;if(be<0||be===1/0)return;xe.setup(N,z,Tt,k,At);let Rn,le=St;if(At!==null&&(Rn=X.get(At),le=ee,le.setIndex(Rn)),N.isMesh)z.wireframe===!0?(ct.setLineWidth(z.wireframeLinewidth*it()),le.setMode(A.LINES)):le.setMode(A.TRIANGLES);else if(N.isLine){let Dt=z.linewidth;Dt===void 0&&(Dt=1),ct.setLineWidth(Dt*it()),N.isLineSegments?le.setMode(A.LINES):N.isLineLoop?le.setMode(A.LINE_LOOP):le.setMode(A.LINE_STRIP)}else N.isPoints?le.setMode(A.POINTS):N.isSprite&&le.setMode(A.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)le.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(tt.get("WEBGL_multi_draw"))le.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{let Dt=N._multiDrawStarts,$i=N._multiDrawCounts,he=N._multiDrawCount,di=At?X.get(At).bytesPerElement:1,br=yt.get(z).currentProgram.getUniforms();for(let Dn=0;Dn<he;Dn++)br.setValue(A,"_gl_DrawID",Dn),le.render(Dt[Dn]/di,$i[Dn])}else if(N.isInstancedMesh)le.renderInstances(oe,be,N.count);else if(k.isInstancedBufferGeometry){let Dt=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,$i=Math.min(k.instanceCount,Dt);le.renderInstances(oe,be,$i)}else le.render(oe,be)};function pe(S,U,k){S.transparent===!0&&S.side===ns&&S.forceSinglePass===!1?(S.side=mn,S.needsUpdate=!0,oc(S,U,k),S.side=Cs,S.needsUpdate=!0,oc(S,U,k),S.side=ns):oc(S,U,k)}this.compile=function(S,U,k=null){k===null&&(k=S),p=jt.get(k),p.init(U),b.push(p),k.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),S!==k&&S.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),p.setupLights();let z=new Set;return S.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;let rt=N.material;if(rt)if(Array.isArray(rt))for(let gt=0;gt<rt.length;gt++){let Tt=rt[gt];pe(Tt,k,N),z.add(Tt)}else pe(rt,k,N),z.add(rt)}),b.pop(),p=null,z},this.compileAsync=function(S,U,k=null){let z=this.compile(S,U,k);return new Promise(N=>{function rt(){if(z.forEach(function(gt){yt.get(gt).currentProgram.isReady()&&z.delete(gt)}),z.size===0){N(S);return}setTimeout(rt,10)}tt.get("KHR_parallel_shader_compile")!==null?rt():setTimeout(rt,10)})};let ui=null;function Yi(S){ui&&ui(S)}function Vp(){Hs.stop()}function Gp(){Hs.start()}let Hs=new v0;Hs.setAnimationLoop(Yi),typeof self<"u"&&Hs.setContext(self),this.setAnimationLoop=function(S){ui=S,W.setAnimationLoop(S),S===null?Hs.stop():Hs.start()},W.addEventListener("sessionstart",Vp),W.addEventListener("sessionend",Gp),this.render=function(S,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),W.enabled===!0&&W.isPresenting===!0&&(W.cameraAutoUpdate===!0&&W.updateCamera(U),U=W.getCamera()),S.isScene===!0&&S.onBeforeRender(y,S,U,I),p=jt.get(S,b.length),p.init(U),b.push(p),Ft.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),$.setFromProjectionMatrix(Ft),wt=this.localClippingEnabled,st=nt.init(this.clippingPlanes,wt),g=xt.get(S,M.length),g.init(),M.push(g),W.enabled===!0&&W.isPresenting===!0){let rt=y.xr.getDepthSensingMesh();rt!==null&&Ih(rt,U,-1/0,y.sortObjects)}Ih(S,U,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(at,ut),j=W.enabled===!1||W.isPresenting===!1||W.hasDepthSensing()===!1,j&&zt.addToRenderList(g,S),this.info.render.frame++,st===!0&&nt.beginShadows();let k=p.state.shadowsArray;bt.render(k,S,U),st===!0&&nt.endShadows(),this.info.autoReset===!0&&this.info.reset();let z=g.opaque,N=g.transmissive;if(p.setupLights(),U.isArrayCamera){let rt=U.cameras;if(N.length>0)for(let gt=0,Tt=rt.length;gt<Tt;gt++){let At=rt[gt];Xp(z,N,S,At)}j&&zt.render(S);for(let gt=0,Tt=rt.length;gt<Tt;gt++){let At=rt[gt];Wp(g,S,At,At.viewport)}}else N.length>0&&Xp(z,N,S,U),j&&zt.render(S),Wp(g,S,U);I!==null&&(E.updateMultisampleRenderTarget(I),E.updateRenderTargetMipmap(I)),S.isScene===!0&&S.onAfterRender(y,S,U),xe.resetDefaultState(),w=-1,v=null,b.pop(),b.length>0?(p=b[b.length-1],st===!0&&nt.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?g=M[M.length-1]:g=null};function Ih(S,U,k,z){if(S.visible===!1)return;if(S.layers.test(U.layers)){if(S.isGroup)k=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(U);else if(S.isLight)p.pushLight(S),S.castShadow&&p.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||$.intersectsSprite(S)){z&&Ht.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Ft);let gt=q.update(S),Tt=S.material;Tt.visible&&g.push(S,gt,Tt,k,Ht.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||$.intersectsObject(S))){let gt=q.update(S),Tt=S.material;if(z&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Ht.copy(S.boundingSphere.center)):(gt.boundingSphere===null&&gt.computeBoundingSphere(),Ht.copy(gt.boundingSphere.center)),Ht.applyMatrix4(S.matrixWorld).applyMatrix4(Ft)),Array.isArray(Tt)){let At=gt.groups;for(let Xt=0,Yt=At.length;Xt<Yt;Xt++){let Rt=At[Xt],oe=Tt[Rt.materialIndex];oe&&oe.visible&&g.push(S,gt,oe,k,Ht.z,Rt)}}else Tt.visible&&g.push(S,gt,Tt,k,Ht.z,null)}}let rt=S.children;for(let gt=0,Tt=rt.length;gt<Tt;gt++)Ih(rt[gt],U,k,z)}function Wp(S,U,k,z){let N=S.opaque,rt=S.transmissive,gt=S.transparent;p.setupLightsView(k),st===!0&&nt.setGlobalState(y.clippingPlanes,k),z&&ct.viewport(R.copy(z)),N.length>0&&rc(N,U,k),rt.length>0&&rc(rt,U,k),gt.length>0&&rc(gt,U,k),ct.buffers.depth.setTest(!0),ct.buffers.depth.setMask(!0),ct.buffers.color.setMask(!0),ct.setPolygonOffset(!1)}function Xp(S,U,k,z){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[z.id]===void 0&&(p.state.transmissionRenderTarget[z.id]=new as(1,1,{generateMipmaps:!0,type:tt.has("EXT_color_buffer_half_float")||tt.has("EXT_color_buffer_float")?ba:os,minFilter:Ks,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:se.workingColorSpace}));let rt=p.state.transmissionRenderTarget[z.id],gt=z.viewport||R;rt.setSize(gt.z,gt.w);let Tt=y.getRenderTarget();y.setRenderTarget(rt),y.getClearColor(H),Y=y.getClearAlpha(),Y<1&&y.setClearColor(16777215,.5),y.clear(),j&&zt.render(k);let At=y.toneMapping;y.toneMapping=Rs;let Xt=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),p.setupLightsView(z),st===!0&&nt.setGlobalState(y.clippingPlanes,z),rc(S,k,z),E.updateMultisampleRenderTarget(rt),E.updateRenderTargetMipmap(rt),tt.has("WEBGL_multisampled_render_to_texture")===!1){let Yt=!1;for(let Rt=0,oe=U.length;Rt<oe;Rt++){let ve=U[Rt],be=ve.object,Rn=ve.geometry,le=ve.material,Dt=ve.group;if(le.side===ns&&be.layers.test(z.layers)){let $i=le.side;le.side=mn,le.needsUpdate=!0,qp(be,k,z,Rn,le,Dt),le.side=$i,le.needsUpdate=!0,Yt=!0}}Yt===!0&&(E.updateMultisampleRenderTarget(rt),E.updateRenderTargetMipmap(rt))}y.setRenderTarget(Tt),y.setClearColor(H,Y),Xt!==void 0&&(z.viewport=Xt),y.toneMapping=At}function rc(S,U,k){let z=U.isScene===!0?U.overrideMaterial:null;for(let N=0,rt=S.length;N<rt;N++){let gt=S[N],Tt=gt.object,At=gt.geometry,Xt=z===null?gt.material:z,Yt=gt.group;Tt.layers.test(k.layers)&&qp(Tt,U,k,At,Xt,Yt)}}function qp(S,U,k,z,N,rt){S.onBeforeRender(y,U,k,z,N,rt),S.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),N.onBeforeRender(y,U,k,z,S,rt),N.transparent===!0&&N.side===ns&&N.forceSinglePass===!1?(N.side=mn,N.needsUpdate=!0,y.renderBufferDirect(k,U,z,N,S,rt),N.side=Cs,N.needsUpdate=!0,y.renderBufferDirect(k,U,z,N,S,rt),N.side=ns):y.renderBufferDirect(k,U,z,N,S,rt),S.onAfterRender(y,U,k,z,N,rt)}function oc(S,U,k){U.isScene!==!0&&(U=ie);let z=yt.get(S),N=p.state.lights,rt=p.state.shadowsArray,gt=N.state.version,Tt=Et.getParameters(S,N.state,rt,U,k),At=Et.getProgramCacheKey(Tt),Xt=z.programs;z.environment=S.isMeshStandardMaterial?U.environment:null,z.fog=U.fog,z.envMap=(S.isMeshStandardMaterial?B:x).get(S.envMap||z.environment),z.envMapRotation=z.environment!==null&&S.envMap===null?U.environmentRotation:S.envMapRotation,Xt===void 0&&(S.addEventListener("dispose",qt),Xt=new Map,z.programs=Xt);let Yt=Xt.get(At);if(Yt!==void 0){if(z.currentProgram===Yt&&z.lightsStateVersion===gt)return $p(S,Tt),Yt}else Tt.uniforms=Et.getUniforms(S),S.onBeforeCompile(Tt,y),Yt=Et.acquireProgram(Tt,At),Xt.set(At,Yt),z.uniforms=Tt.uniforms;let Rt=z.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Rt.clippingPlanes=nt.uniform),$p(S,Tt),z.needsLights=Ay(S),z.lightsStateVersion=gt,z.needsLights&&(Rt.ambientLightColor.value=N.state.ambient,Rt.lightProbe.value=N.state.probe,Rt.directionalLights.value=N.state.directional,Rt.directionalLightShadows.value=N.state.directionalShadow,Rt.spotLights.value=N.state.spot,Rt.spotLightShadows.value=N.state.spotShadow,Rt.rectAreaLights.value=N.state.rectArea,Rt.ltc_1.value=N.state.rectAreaLTC1,Rt.ltc_2.value=N.state.rectAreaLTC2,Rt.pointLights.value=N.state.point,Rt.pointLightShadows.value=N.state.pointShadow,Rt.hemisphereLights.value=N.state.hemi,Rt.directionalShadowMap.value=N.state.directionalShadowMap,Rt.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Rt.spotShadowMap.value=N.state.spotShadowMap,Rt.spotLightMatrix.value=N.state.spotLightMatrix,Rt.spotLightMap.value=N.state.spotLightMap,Rt.pointShadowMap.value=N.state.pointShadowMap,Rt.pointShadowMatrix.value=N.state.pointShadowMatrix),z.currentProgram=Yt,z.uniformsList=null,Yt}function Yp(S){if(S.uniformsList===null){let U=S.currentProgram.getUniforms();S.uniformsList=Yr.seqWithValue(U.seq,S.uniforms)}return S.uniformsList}function $p(S,U){let k=yt.get(S);k.outputColorSpace=U.outputColorSpace,k.batching=U.batching,k.batchingColor=U.batchingColor,k.instancing=U.instancing,k.instancingColor=U.instancingColor,k.instancingMorph=U.instancingMorph,k.skinning=U.skinning,k.morphTargets=U.morphTargets,k.morphNormals=U.morphNormals,k.morphColors=U.morphColors,k.morphTargetsCount=U.morphTargetsCount,k.numClippingPlanes=U.numClippingPlanes,k.numIntersection=U.numClipIntersection,k.vertexAlphas=U.vertexAlphas,k.vertexTangents=U.vertexTangents,k.toneMapping=U.toneMapping}function Ey(S,U,k,z,N){U.isScene!==!0&&(U=ie),E.resetTextureUnits();let rt=U.fog,gt=z.isMeshStandardMaterial?U.environment:null,Tt=I===null?y.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:ao,At=(z.isMeshStandardMaterial?B:x).get(z.envMap||gt),Xt=z.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,Yt=!!k.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Rt=!!k.morphAttributes.position,oe=!!k.morphAttributes.normal,ve=!!k.morphAttributes.color,be=Rs;z.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(be=y.toneMapping);let Rn=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,le=Rn!==void 0?Rn.length:0,Dt=yt.get(z),$i=p.state.lights;if(st===!0&&(wt===!0||S!==v)){let jn=S===v&&z.id===w;nt.setState(z,S,jn)}let he=!1;z.version===Dt.__version?(Dt.needsLights&&Dt.lightsStateVersion!==$i.state.version||Dt.outputColorSpace!==Tt||N.isBatchedMesh&&Dt.batching===!1||!N.isBatchedMesh&&Dt.batching===!0||N.isBatchedMesh&&Dt.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Dt.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Dt.instancing===!1||!N.isInstancedMesh&&Dt.instancing===!0||N.isSkinnedMesh&&Dt.skinning===!1||!N.isSkinnedMesh&&Dt.skinning===!0||N.isInstancedMesh&&Dt.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Dt.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Dt.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Dt.instancingMorph===!1&&N.morphTexture!==null||Dt.envMap!==At||z.fog===!0&&Dt.fog!==rt||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==nt.numPlanes||Dt.numIntersection!==nt.numIntersection)||Dt.vertexAlphas!==Xt||Dt.vertexTangents!==Yt||Dt.morphTargets!==Rt||Dt.morphNormals!==oe||Dt.morphColors!==ve||Dt.toneMapping!==be||Dt.morphTargetsCount!==le)&&(he=!0):(he=!0,Dt.__version=z.version);let di=Dt.currentProgram;he===!0&&(di=oc(z,U,N));let br=!1,Dn=!1,qo=!1,Se=di.getUniforms(),Ai=Dt.uniforms;if(ct.useProgram(di.program)&&(br=!0,Dn=!0,qo=!0),z.id!==w&&(w=z.id,Dn=!0),br||v!==S){ct.buffers.depth.getReversed()?(ot.copy(S.projectionMatrix),_x(ot),yx(ot),Se.setValue(A,"projectionMatrix",ot)):Se.setValue(A,"projectionMatrix",S.projectionMatrix),Se.setValue(A,"viewMatrix",S.matrixWorldInverse);let _s=Se.map.cameraPosition;_s!==void 0&&_s.setValue(A,Wt.setFromMatrixPosition(S.matrixWorld)),vt.logarithmicDepthBuffer&&Se.setValue(A,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&Se.setValue(A,"isOrthographic",S.isOrthographicCamera===!0),v!==S&&(v=S,Dn=!0,qo=!0)}if(N.isSkinnedMesh){Se.setOptional(A,N,"bindMatrix"),Se.setOptional(A,N,"bindMatrixInverse");let jn=N.skeleton;jn&&(jn.boneTexture===null&&jn.computeBoneTexture(),Se.setValue(A,"boneTexture",jn.boneTexture,E))}N.isBatchedMesh&&(Se.setOptional(A,N,"batchingTexture"),Se.setValue(A,"batchingTexture",N._matricesTexture,E),Se.setOptional(A,N,"batchingIdTexture"),Se.setValue(A,"batchingIdTexture",N._indirectTexture,E),Se.setOptional(A,N,"batchingColorTexture"),N._colorsTexture!==null&&Se.setValue(A,"batchingColorTexture",N._colorsTexture,E));let Yo=k.morphAttributes;if((Yo.position!==void 0||Yo.normal!==void 0||Yo.color!==void 0)&&Gt.update(N,k,di),(Dn||Dt.receiveShadow!==N.receiveShadow)&&(Dt.receiveShadow=N.receiveShadow,Se.setValue(A,"receiveShadow",N.receiveShadow)),z.isMeshGouraudMaterial&&z.envMap!==null&&(Ai.envMap.value=At,Ai.flipEnvMap.value=At.isCubeTexture&&At.isRenderTargetTexture===!1?-1:1),z.isMeshStandardMaterial&&z.envMap===null&&U.environment!==null&&(Ai.envMapIntensity.value=U.environmentIntensity),Dn&&(Se.setValue(A,"toneMappingExposure",y.toneMappingExposure),Dt.needsLights&&Ty(Ai,qo),rt&&z.fog===!0&&dt.refreshFogUniforms(Ai,rt),dt.refreshMaterialUniforms(Ai,z,G,Q,p.state.transmissionRenderTarget[S.id]),Yr.upload(A,Yp(Dt),Ai,E)),z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(Yr.upload(A,Yp(Dt),Ai,E),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&Se.setValue(A,"center",N.center),Se.setValue(A,"modelViewMatrix",N.modelViewMatrix),Se.setValue(A,"normalMatrix",N.normalMatrix),Se.setValue(A,"modelMatrix",N.matrixWorld),z.isShaderMaterial||z.isRawShaderMaterial){let jn=z.uniformsGroups;for(let _s=0,ys=jn.length;_s<ys;_s++){let Zp=jn[_s];D.update(Zp,di),D.bind(Zp,di)}}return di}function Ty(S,U){S.ambientLightColor.needsUpdate=U,S.lightProbe.needsUpdate=U,S.directionalLights.needsUpdate=U,S.directionalLightShadows.needsUpdate=U,S.pointLights.needsUpdate=U,S.pointLightShadows.needsUpdate=U,S.spotLights.needsUpdate=U,S.spotLightShadows.needsUpdate=U,S.rectAreaLights.needsUpdate=U,S.hemisphereLights.needsUpdate=U}function Ay(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(S,U,k){yt.get(S.texture).__webglTexture=U,yt.get(S.depthTexture).__webglTexture=k;let z=yt.get(S);z.__hasExternalTextures=!0,z.__autoAllocateDepthBuffer=k===void 0,z.__autoAllocateDepthBuffer||tt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,U){let k=yt.get(S);k.__webglFramebuffer=U,k.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(S,U=0,k=0){I=S,T=U,C=k;let z=!0,N=null,rt=!1,gt=!1;if(S){let At=yt.get(S);if(At.__useDefaultFramebuffer!==void 0)ct.bindFramebuffer(A.FRAMEBUFFER,null),z=!1;else if(At.__webglFramebuffer===void 0)E.setupRenderTarget(S);else if(At.__hasExternalTextures)E.rebindTextures(S,yt.get(S.texture).__webglTexture,yt.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Rt=S.depthTexture;if(At.__boundDepthTexture!==Rt){if(Rt!==null&&yt.has(Rt)&&(S.width!==Rt.image.width||S.height!==Rt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");E.setupDepthRenderbuffer(S)}}let Xt=S.texture;(Xt.isData3DTexture||Xt.isDataArrayTexture||Xt.isCompressedArrayTexture)&&(gt=!0);let Yt=yt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Yt[U])?N=Yt[U][k]:N=Yt[U],rt=!0):S.samples>0&&E.useMultisampledRTT(S)===!1?N=yt.get(S).__webglMultisampledFramebuffer:Array.isArray(Yt)?N=Yt[k]:N=Yt,R.copy(S.viewport),O.copy(S.scissor),F=S.scissorTest}else R.copy(pt).multiplyScalar(G).floor(),O.copy(Vt).multiplyScalar(G).floor(),F=te;if(ct.bindFramebuffer(A.FRAMEBUFFER,N)&&z&&ct.drawBuffers(S,N),ct.viewport(R),ct.scissor(O),ct.setScissorTest(F),rt){let At=yt.get(S.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+U,At.__webglTexture,k)}else if(gt){let At=yt.get(S.texture),Xt=U||0;A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,At.__webglTexture,k||0,Xt)}w=-1},this.readRenderTargetPixels=function(S,U,k,z,N,rt,gt){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=yt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&gt!==void 0&&(Tt=Tt[gt]),Tt){ct.bindFramebuffer(A.FRAMEBUFFER,Tt);try{let At=S.texture,Xt=At.format,Yt=At.type;if(!vt.textureFormatReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!vt.textureTypeReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=S.width-z&&k>=0&&k<=S.height-N&&A.readPixels(U,k,z,N,Zt.convert(Xt),Zt.convert(Yt),rt)}finally{let At=I!==null?yt.get(I).__webglFramebuffer:null;ct.bindFramebuffer(A.FRAMEBUFFER,At)}}},this.readRenderTargetPixelsAsync=async function(S,U,k,z,N,rt,gt){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=yt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&gt!==void 0&&(Tt=Tt[gt]),Tt){let At=S.texture,Xt=At.format,Yt=At.type;if(!vt.textureFormatReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!vt.textureTypeReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=S.width-z&&k>=0&&k<=S.height-N){ct.bindFramebuffer(A.FRAMEBUFFER,Tt);let Rt=A.createBuffer();A.bindBuffer(A.PIXEL_PACK_BUFFER,Rt),A.bufferData(A.PIXEL_PACK_BUFFER,rt.byteLength,A.STREAM_READ),A.readPixels(U,k,z,N,Zt.convert(Xt),Zt.convert(Yt),0);let oe=I!==null?yt.get(I).__webglFramebuffer:null;ct.bindFramebuffer(A.FRAMEBUFFER,oe);let ve=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);return A.flush(),await gx(A,ve,4),A.bindBuffer(A.PIXEL_PACK_BUFFER,Rt),A.getBufferSubData(A.PIXEL_PACK_BUFFER,0,rt),A.deleteBuffer(Rt),A.deleteSync(ve),rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,U=null,k=0){S.isTexture!==!0&&(ia("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,S=arguments[1]);let z=Math.pow(2,-k),N=Math.floor(S.image.width*z),rt=Math.floor(S.image.height*z),gt=U!==null?U.x:0,Tt=U!==null?U.y:0;E.setTexture2D(S,0),A.copyTexSubImage2D(A.TEXTURE_2D,k,0,0,gt,Tt,N,rt),ct.unbindTexture()},this.copyTextureToTexture=function(S,U,k=null,z=null,N=0){S.isTexture!==!0&&(ia("WebGLRenderer: copyTextureToTexture function signature has changed."),z=arguments[0]||null,S=arguments[1],U=arguments[2],N=arguments[3]||0,k=null);let rt,gt,Tt,At,Xt,Yt,Rt,oe,ve,be=S.isCompressedTexture?S.mipmaps[N]:S.image;k!==null?(rt=k.max.x-k.min.x,gt=k.max.y-k.min.y,Tt=k.isBox3?k.max.z-k.min.z:1,At=k.min.x,Xt=k.min.y,Yt=k.isBox3?k.min.z:0):(rt=be.width,gt=be.height,Tt=be.depth||1,At=0,Xt=0,Yt=0),z!==null?(Rt=z.x,oe=z.y,ve=z.z):(Rt=0,oe=0,ve=0);let Rn=Zt.convert(U.format),le=Zt.convert(U.type),Dt;U.isData3DTexture?(E.setTexture3D(U,0),Dt=A.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(E.setTexture2DArray(U,0),Dt=A.TEXTURE_2D_ARRAY):(E.setTexture2D(U,0),Dt=A.TEXTURE_2D),A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,U.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,U.unpackAlignment);let $i=A.getParameter(A.UNPACK_ROW_LENGTH),he=A.getParameter(A.UNPACK_IMAGE_HEIGHT),di=A.getParameter(A.UNPACK_SKIP_PIXELS),br=A.getParameter(A.UNPACK_SKIP_ROWS),Dn=A.getParameter(A.UNPACK_SKIP_IMAGES);A.pixelStorei(A.UNPACK_ROW_LENGTH,be.width),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,be.height),A.pixelStorei(A.UNPACK_SKIP_PIXELS,At),A.pixelStorei(A.UNPACK_SKIP_ROWS,Xt),A.pixelStorei(A.UNPACK_SKIP_IMAGES,Yt);let qo=S.isDataArrayTexture||S.isData3DTexture,Se=U.isDataArrayTexture||U.isData3DTexture;if(S.isRenderTargetTexture||S.isDepthTexture){let Ai=yt.get(S),Yo=yt.get(U),jn=yt.get(Ai.__renderTarget),_s=yt.get(Yo.__renderTarget);ct.bindFramebuffer(A.READ_FRAMEBUFFER,jn.__webglFramebuffer),ct.bindFramebuffer(A.DRAW_FRAMEBUFFER,_s.__webglFramebuffer);for(let ys=0;ys<Tt;ys++)qo&&A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,yt.get(S).__webglTexture,N,Yt+ys),S.isDepthTexture?(Se&&A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,yt.get(U).__webglTexture,N,ve+ys),A.blitFramebuffer(At,Xt,rt,gt,Rt,oe,rt,gt,A.DEPTH_BUFFER_BIT,A.NEAREST)):Se?A.copyTexSubImage3D(Dt,N,Rt,oe,ve+ys,At,Xt,rt,gt):A.copyTexSubImage2D(Dt,N,Rt,oe,ve+ys,At,Xt,rt,gt);ct.bindFramebuffer(A.READ_FRAMEBUFFER,null),ct.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else Se?S.isDataTexture||S.isData3DTexture?A.texSubImage3D(Dt,N,Rt,oe,ve,rt,gt,Tt,Rn,le,be.data):U.isCompressedArrayTexture?A.compressedTexSubImage3D(Dt,N,Rt,oe,ve,rt,gt,Tt,Rn,be.data):A.texSubImage3D(Dt,N,Rt,oe,ve,rt,gt,Tt,Rn,le,be):S.isDataTexture?A.texSubImage2D(A.TEXTURE_2D,N,Rt,oe,rt,gt,Rn,le,be.data):S.isCompressedTexture?A.compressedTexSubImage2D(A.TEXTURE_2D,N,Rt,oe,be.width,be.height,Rn,be.data):A.texSubImage2D(A.TEXTURE_2D,N,Rt,oe,rt,gt,Rn,le,be);A.pixelStorei(A.UNPACK_ROW_LENGTH,$i),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,he),A.pixelStorei(A.UNPACK_SKIP_PIXELS,di),A.pixelStorei(A.UNPACK_SKIP_ROWS,br),A.pixelStorei(A.UNPACK_SKIP_IMAGES,Dn),N===0&&U.generateMipmaps&&A.generateMipmap(Dt),ct.unbindTexture()},this.copyTextureToTexture3D=function(S,U,k=null,z=null,N=0){return S.isTexture!==!0&&(ia("WebGLRenderer: copyTextureToTexture3D function signature has changed."),k=arguments[0]||null,z=arguments[1]||null,S=arguments[2],U=arguments[3],N=arguments[4]||0),ia('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,U,k,z,N)},this.initRenderTarget=function(S){yt.get(S).__webglFramebuffer===void 0&&E.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?E.setTextureCube(S,0):S.isData3DTexture?E.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?E.setTexture2DArray(S,0):E.setTexture2D(S,0),ct.unbindTexture()},this.resetState=function(){T=0,C=0,I=null,ct.reset(),xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return is}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=se._getDrawingBufferColorSpace(t),e.unpackColorSpace=se._getUnpackColorSpace()}};var sl=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ot(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},rl=class extends cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yi,this.environmentIntensity=1,this.environmentRotation=new yi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},ol=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ju,this.updateRanges=[],this.version=0,this.uuid=ss()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ss()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ss()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},bn=new P,ua=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)bn.fromBufferAttribute(this,e),bn.applyMatrix4(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)bn.fromBufferAttribute(this,e),bn.applyNormalMatrix(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)bn.fromBufferAttribute(this,e),bn.transformDirection(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=Ci(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ge(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=ge(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ge(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ge(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ge(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Ci(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Ci(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Ci(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Ci(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ge(e,this.array),i=ge(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ge(e,this.array),i=ge(i,this.array),s=ge(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ge(e,this.array),i=ge(i,this.array),s=ge(s,this.array),r=ge(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Pe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},da=class extends Li{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Ot(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Or,Ko=new P,Br=new P,kr=new P,zr=new et,Qo=new et,E0=new ue,Rc=new P,ta=new P,Cc=new P,$m=new et,au=new et,Zm=new et,al=class extends cn{constructor(t=new da){if(super(),this.isSprite=!0,this.type="Sprite",Or===void 0){Or=new Be;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new ol(e,5);Or.setIndex([0,1,2,0,2,3]),Or.setAttribute("position",new ua(i,3,0,!1)),Or.setAttribute("uv",new ua(i,2,3,!1))}this.geometry=Or,this.material=t,this.center=new et(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Br.setFromMatrixScale(this.matrixWorld),E0.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),kr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Br.multiplyScalar(-kr.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;Ic(Rc.set(-.5,-.5,0),kr,o,Br,s,r),Ic(ta.set(.5,-.5,0),kr,o,Br,s,r),Ic(Cc.set(.5,.5,0),kr,o,Br,s,r),$m.set(0,0),au.set(1,0),Zm.set(1,1);let a=t.ray.intersectTriangle(Rc,ta,Cc,!1,Ko);if(a===null&&(Ic(ta.set(-.5,.5,0),kr,o,Br,s,r),au.set(0,1),a=t.ray.intersectTriangle(Rc,Cc,ta,!1,Ko),a===null))return;let c=t.ray.origin.distanceTo(Ko);c<t.near||c>t.far||e.push({distance:c,point:Ko.clone(),uv:Ts.getInterpolation(Ko,Rc,ta,Cc,$m,au,Zm,new et),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Ic(n,t,e,i,s,r){zr.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Qo.x=r*zr.x-s*zr.y,Qo.y=s*zr.x+r*zr.y):Qo.copy(zr),n.copy(t),n.x+=Qo.x,n.y+=Qo.y,n.applyMatrix4(E0)}var md=class extends Cn{constructor(t=null,e=1,i=1,s,r,o,a,c,h=Fn,l=Fn,d,u){super(null,o,a,c,h,l,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var fa=class extends Pe{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Hr=new ue,Jm=new ue,Pc=[],jm=new cs,d3=new ue,ea=new Kt,na=new Ps,eo=class extends Kt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new fa(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,d3)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new cs),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Hr),jm.copy(t.boundingBox).applyMatrix4(Hr),this.boundingBox.union(jm)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ps),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Hr),na.copy(t.boundingSphere).applyMatrix4(Hr),this.boundingSphere.union(na)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(ea.geometry=this.geometry,ea.material=this.material,ea.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),na.copy(this.boundingSphere),na.applyMatrix4(i),t.ray.intersectsSphere(na)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Hr),Jm.multiplyMatrices(i,Hr),ea.matrixWorld=Jm,ea.raycast(t,Pc);for(let o=0,a=Pc.length;o<a;o++){let c=Pc[o];c.instanceId=r,c.object=this,e.push(c)}Pc.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new fa(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new md(new Float32Array(s*this.count),s,this.count,Gd,Pi));let r=this.morphTexture.source.data.data,o=0;for(let h=0;h<i.length;h++)o+=i[h];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var no=class extends Li{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Ot(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Km=new ue,gd=new $c,Lc=new Ps,Dc=new P,pa=class extends cn{constructor(t=new Be,e=new no){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Lc.copy(i.boundingSphere),Lc.applyMatrix4(s),Lc.radius+=r,t.ray.intersectsSphere(Lc)===!1)return;Km.copy(s).invert(),gd.copy(t.ray).applyMatrix4(Km);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,h=i.index,d=i.attributes.position;if(h!==null){let u=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let m=u,_=f;m<_;m++){let g=h.getX(m);Dc.fromBufferAttribute(d,g),Qm(Dc,g,c,s,t,e,this)}}else{let u=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let m=u,_=f;m<_;m++)Dc.fromBufferAttribute(d,m),Qm(Dc,m,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Qm(n,t,e,i,s,r,o){let a=gd.distanceSqToPoint(n);if(a<e){let c=new P;gd.closestPointToPoint(n,c),c.applyMatrix4(i);let h=s.ray.origin.distanceTo(c);if(h<s.near||h>s.far)return;r.push({distance:h,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var hs=class extends Cn{constructor(t,e,i,s,r,o,a,c,h){super(t,e,i,s,r,o,a,c,h),this.isCanvasTexture=!0,this.needsUpdate=!0}},ti=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,c=r-1,h;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),h=i[s]-o,h<0)a=s+1;else if(h>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let l=i[s],u=i[s+1]-l,f=(o-l)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new et:new P);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new P,s=[],r=[],o=[],a=new P,c=new ue;for(let f=0;f<=t;f++){let m=f/t;s[f]=this.getTangentAt(m,new P)}r[0]=new P,o[0]=new P;let h=Number.MAX_VALUE,l=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);l<=h&&(h=l,i.set(1,0,0)),d<=h&&(h=d,i.set(0,1,0)),u<=h&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(an(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,m))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(an(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],f*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},ma=class extends ti{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new et){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),h=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let l=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=c-this.aX,f=h-this.aY;c=u*l-f*d+this.aX,h=u*d+f*l+this.aY}return i.set(c,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},_d=class extends ma{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Zd(){let n=0,t=0,e=0,i=0;function s(r,o,a,c){n=r,t=a,e=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,h){s(o,a,h*(a-r),h*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,h,l,d){let u=(o-r)/h-(a-r)/(h+l)+(a-o)/l,f=(a-o)/l-(c-o)/(l+d)+(c-a)/d;u*=l,f*=l,s(o,a,u,f)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var Uc=new P,cu=new Zd,lu=new Zd,hu=new Zd,yd=class extends ti{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new P){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let h,l;this.closed||a>0?h=s[(a-1)%r]:(Uc.subVectors(s[0],s[1]).add(s[0]),h=Uc);let d=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?l=s[(a+2)%r]:(Uc.subVectors(s[r-1],s[r-2]).add(s[r-1]),l=Uc),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(h.distanceToSquared(d),f),_=Math.pow(d.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(l),f);_<1e-4&&(_=1),m<1e-4&&(m=_),g<1e-4&&(g=_),cu.initNonuniformCatmullRom(h.x,d.x,u.x,l.x,m,_,g),lu.initNonuniformCatmullRom(h.y,d.y,u.y,l.y,m,_,g),hu.initNonuniformCatmullRom(h.z,d.z,u.z,l.z,m,_,g)}else this.curveType==="catmullrom"&&(cu.initCatmullRom(h.x,d.x,u.x,l.x,this.tension),lu.initCatmullRom(h.y,d.y,u.y,l.y,this.tension),hu.initCatmullRom(h.z,d.z,u.z,l.z,this.tension));return i.set(cu.calc(c),lu.calc(c),hu.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new P().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function t0(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,c=n*a;return(2*e-2*i+r+o)*c+(-3*e+3*i-2*r-o)*a+r*n+e}function f3(n,t){let e=1-n;return e*e*t}function p3(n,t){return 2*(1-n)*n*t}function m3(n,t){return n*n*t}function oa(n,t,e,i){return f3(n,t)+p3(n,e)+m3(n,i)}function g3(n,t){let e=1-n;return e*e*e*t}function _3(n,t){let e=1-n;return 3*e*e*n*t}function y3(n,t){return 3*(1-n)*n*n*t}function x3(n,t){return n*n*n*t}function aa(n,t,e,i,s){return g3(n,t)+_3(n,e)+y3(n,i)+x3(n,s)}var cl=class extends ti{constructor(t=new et,e=new et,i=new et,s=new et){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new et){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(aa(t,s.x,r.x,o.x,a.x),aa(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},xd=class extends ti{constructor(t=new P,e=new P,i=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new P){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(aa(t,s.x,r.x,o.x,a.x),aa(t,s.y,r.y,o.y,a.y),aa(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ll=class extends ti{constructor(t=new et,e=new et){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new et){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new et){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},vd=class extends ti{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},hl=class extends ti{constructor(t=new et,e=new et,i=new et){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new et){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(oa(t,s.x,r.x,o.x),oa(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Md=class extends ti{constructor(t=new P,e=new P,i=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new P){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(oa(t,s.x,r.x,o.x),oa(t,s.y,r.y,o.y),oa(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ul=class extends ti{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new et){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],h=s[o],l=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return i.set(t0(a,c.x,h.x,l.x,d.x),t0(a,c.y,h.y,l.y,d.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new et().fromArray(s))}return this}},bd=Object.freeze({__proto__:null,ArcCurve:_d,CatmullRomCurve3:yd,CubicBezierCurve:cl,CubicBezierCurve3:xd,EllipseCurve:ma,LineCurve:ll,LineCurve3:vd,QuadraticBezierCurve:hl,QuadraticBezierCurve3:Md,SplineCurve:ul}),Sd=class extends ti{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new bd[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],c=a.getLength(),h=c===0?0:1-o/c;return a.getPointAt(h,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let h=0;h<c.length;h++){let l=c[h];i&&i.equals(l)||(e.push(l),i=l)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new bd[s.type]().fromJSON(s))}return this}},ga=class extends Sd{constructor(t){super(),this.type="Path",this.currentPoint=new et,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new ll(this.currentPoint.clone(),new et(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new hl(this.currentPoint.clone(),new et(t,e),new et(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new cl(this.currentPoint.clone(),new et(t,e),new et(i,s),new et(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new ul(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,c){let h=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(t+h,e+l,i,s,r,o,a,c),this}absellipse(t,e,i,s,r,o,a,c){let h=new ma(t,e,i,s,r,o,a,c);if(this.curves.length>0){let d=h.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(h);let l=h.getPoint(1);return this.currentPoint.copy(l),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},wd=class n extends Be{constructor(t=[new et(0,-.5),new et(.5,0),new et(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=an(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],h=[],l=1/e,d=new P,u=new et,f=new P,m=new P,_=new P,g=0,p=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:g=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,f.x=p*1,f.y=-g,f.z=p*0,_.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:c.push(_.x,_.y,_.z);break;default:g=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,f.x=p*1,f.y=-g,f.z=p*0,m.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),c.push(f.x,f.y,f.z),_.copy(m)}for(let M=0;M<=e;M++){let b=i+M*l*s,y=Math.sin(b),L=Math.cos(b);for(let T=0;T<=t.length-1;T++){d.x=t[T].x*y,d.y=t[T].y,d.z=t[T].x*L,o.push(d.x,d.y,d.z),u.x=M/e,u.y=T/(t.length-1),a.push(u.x,u.y);let C=c[3*T+0]*y,I=c[3*T+1],w=c[3*T+0]*L;h.push(C,I,w)}}for(let M=0;M<e;M++)for(let b=0;b<t.length-1;b++){let y=b+M*t.length,L=y,T=y+t.length,C=y+t.length+1,I=y+1;r.push(L,T,I),r.push(C,I,T)}this.setIndex(r),this.setAttribute("position",new de(o,3)),this.setAttribute("uv",new de(a,2)),this.setAttribute("normal",new de(h,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}},Di=class n extends wd{constructor(t=1,e=1,i=4,s=8){let r=new ga;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:i,radialSegments:s}}static fromJSON(t){return new n(t.radius,t.length,t.capSegments,t.radialSegments)}},dl=class n extends Be{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],h=new P,l=new et;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let f=i+d/e*s;h.x=t*Math.cos(f),h.y=t*Math.sin(f),o.push(h.x,h.y,h.z),a.push(0,0,1),l.x=(o[u]/t+1)/2,l.y=(o[u+1]/t+1)/2,c.push(l.x,l.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new de(o,3)),this.setAttribute("normal",new de(a,3)),this.setAttribute("uv",new de(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},we=class n extends Be{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let h=this;s=Math.floor(s),r=Math.floor(r);let l=[],d=[],u=[],f=[],m=0,_=[],g=i/2,p=0;M(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(l),this.setAttribute("position",new de(d,3)),this.setAttribute("normal",new de(u,3)),this.setAttribute("uv",new de(f,2));function M(){let y=new P,L=new P,T=0,C=(e-t)/i;for(let I=0;I<=r;I++){let w=[],v=I/r,R=v*(e-t)+t;for(let O=0;O<=s;O++){let F=O/s,H=F*c+a,Y=Math.sin(H),V=Math.cos(H);L.x=R*Y,L.y=-v*i+g,L.z=R*V,d.push(L.x,L.y,L.z),y.set(Y,C,V).normalize(),u.push(y.x,y.y,y.z),f.push(F,1-v),w.push(m++)}_.push(w)}for(let I=0;I<s;I++)for(let w=0;w<r;w++){let v=_[w][I],R=_[w+1][I],O=_[w+1][I+1],F=_[w][I+1];(t>0||w!==0)&&(l.push(v,R,F),T+=3),(e>0||w!==r-1)&&(l.push(R,O,F),T+=3)}h.addGroup(p,T,0),p+=T}function b(y){let L=m,T=new et,C=new P,I=0,w=y===!0?t:e,v=y===!0?1:-1;for(let O=1;O<=s;O++)d.push(0,g*v,0),u.push(0,v,0),f.push(.5,.5),m++;let R=m;for(let O=0;O<=s;O++){let H=O/s*c+a,Y=Math.cos(H),V=Math.sin(H);C.x=w*V,C.y=g*v,C.z=w*Y,d.push(C.x,C.y,C.z),u.push(0,v,0),T.x=Y*.5+.5,T.y=V*.5*v+.5,f.push(T.x,T.y),m++}for(let O=0;O<s;O++){let F=L+O,H=R+O;y===!0?l.push(H,H+1,F):l.push(H+1,H,F),I+=3}h.addGroup(p,I,y===!0?1:2),p+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},En=class n extends we{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},fl=class n extends Be{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),h(i),l(),this.setAttribute("position",new de(r,3)),this.setAttribute("normal",new de(r.slice(),3)),this.setAttribute("uv",new de(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let b=new P,y=new P,L=new P;for(let T=0;T<e.length;T+=3)f(e[T+0],b),f(e[T+1],y),f(e[T+2],L),c(b,y,L,M)}function c(M,b,y,L){let T=L+1,C=[];for(let I=0;I<=T;I++){C[I]=[];let w=M.clone().lerp(y,I/T),v=b.clone().lerp(y,I/T),R=T-I;for(let O=0;O<=R;O++)O===0&&I===T?C[I][O]=w:C[I][O]=w.clone().lerp(v,O/R)}for(let I=0;I<T;I++)for(let w=0;w<2*(T-I)-1;w++){let v=Math.floor(w/2);w%2===0?(u(C[I][v+1]),u(C[I+1][v]),u(C[I][v])):(u(C[I][v+1]),u(C[I+1][v+1]),u(C[I+1][v]))}}function h(M){let b=new P;for(let y=0;y<r.length;y+=3)b.x=r[y+0],b.y=r[y+1],b.z=r[y+2],b.normalize().multiplyScalar(M),r[y+0]=b.x,r[y+1]=b.y,r[y+2]=b.z}function l(){let M=new P;for(let b=0;b<r.length;b+=3){M.x=r[b+0],M.y=r[b+1],M.z=r[b+2];let y=g(M)/2/Math.PI+.5,L=p(M)/Math.PI+.5;o.push(y,1-L)}m(),d()}function d(){for(let M=0;M<o.length;M+=6){let b=o[M+0],y=o[M+2],L=o[M+4],T=Math.max(b,y,L),C=Math.min(b,y,L);T>.9&&C<.1&&(b<.2&&(o[M+0]+=1),y<.2&&(o[M+2]+=1),L<.2&&(o[M+4]+=1))}}function u(M){r.push(M.x,M.y,M.z)}function f(M,b){let y=M*3;b.x=t[y+0],b.y=t[y+1],b.z=t[y+2]}function m(){let M=new P,b=new P,y=new P,L=new P,T=new et,C=new et,I=new et;for(let w=0,v=0;w<r.length;w+=9,v+=6){M.set(r[w+0],r[w+1],r[w+2]),b.set(r[w+3],r[w+4],r[w+5]),y.set(r[w+6],r[w+7],r[w+8]),T.set(o[v+0],o[v+1]),C.set(o[v+2],o[v+3]),I.set(o[v+4],o[v+5]),L.copy(M).add(b).add(y).divideScalar(3);let R=g(L);_(T,v+0,M,R),_(C,v+2,b,R),_(I,v+4,y,R)}}function _(M,b,y,L){L<0&&M.x===1&&(o[b]=M.x-1),y.x===0&&y.z===0&&(o[b]=L/2/Math.PI+.5)}function g(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}},io=class n extends fl{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var _a=class extends ga{constructor(t){super(t),this.uuid=ss(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new ga().fromJSON(s))}return this}},v3={triangulate:function(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=T0(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,h,l,d,u,f;if(i&&(r=E3(n,t,r,e)),n.length>80*e){a=h=n[0],c=l=n[1];for(let m=e;m<s;m+=e)d=n[m],u=n[m+1],d<a&&(a=d),u<c&&(c=u),d>h&&(h=d),u>l&&(l=u);f=Math.max(h-a,l-c),f=f!==0?32767/f:0}return ya(r,o,e,a,c,f,0),o}};function T0(n,t,e,i,s){let r,o;if(s===F3(n,t,e,i)>0)for(r=t;r<e;r+=i)o=e0(r,n[r],n[r+1],o);else for(r=e-i;r>=t;r-=i)o=e0(r,n[r],n[r+1],o);return o&&wl(o,o.next)&&(va(o),o=o.next),o}function er(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(wl(e,e.next)||Ie(e.prev,e,e.next)===0)){if(va(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function ya(n,t,e,i,s,r,o){if(!n)return;!o&&r&&I3(n,i,s,r);let a=n,c,h;for(;n.prev!==n.next;){if(c=n.prev,h=n.next,r?b3(n,i,s,r):M3(n)){t.push(c.i/e|0),t.push(n.i/e|0),t.push(h.i/e|0),va(n),n=h.next,a=h.next;continue}if(n=h,n===a){o?o===1?(n=S3(er(n),t,e),ya(n,t,e,i,s,r,2)):o===2&&w3(n,t,e,i,s,r):ya(er(n),t,e,i,s,r,1);break}}}function M3(n){let t=n.prev,e=n,i=n.next;if(Ie(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,c=e.y,h=i.y,l=s<r?s<o?s:o:r<o?r:o,d=a<c?a<h?a:h:c<h?c:h,u=s>r?s>o?s:o:r>o?r:o,f=a>c?a>h?a:h:c>h?c:h,m=i.next;for(;m!==t;){if(m.x>=l&&m.x<=u&&m.y>=d&&m.y<=f&&Gr(s,a,r,c,o,h,m.x,m.y)&&Ie(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function b3(n,t,e,i){let s=n.prev,r=n,o=n.next;if(Ie(s,r,o)>=0)return!1;let a=s.x,c=r.x,h=o.x,l=s.y,d=r.y,u=o.y,f=a<c?a<h?a:h:c<h?c:h,m=l<d?l<u?l:u:d<u?d:u,_=a>c?a>h?a:h:c>h?c:h,g=l>d?l>u?l:u:d>u?d:u,p=Ed(f,m,t,e,i),M=Ed(_,g,t,e,i),b=n.prevZ,y=n.nextZ;for(;b&&b.z>=p&&y&&y.z<=M;){if(b.x>=f&&b.x<=_&&b.y>=m&&b.y<=g&&b!==s&&b!==o&&Gr(a,l,c,d,h,u,b.x,b.y)&&Ie(b.prev,b,b.next)>=0||(b=b.prevZ,y.x>=f&&y.x<=_&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&Gr(a,l,c,d,h,u,y.x,y.y)&&Ie(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;b&&b.z>=p;){if(b.x>=f&&b.x<=_&&b.y>=m&&b.y<=g&&b!==s&&b!==o&&Gr(a,l,c,d,h,u,b.x,b.y)&&Ie(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;y&&y.z<=M;){if(y.x>=f&&y.x<=_&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&Gr(a,l,c,d,h,u,y.x,y.y)&&Ie(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function S3(n,t,e){let i=n;do{let s=i.prev,r=i.next.next;!wl(s,r)&&A0(s,i,i.next,r)&&xa(s,r)&&xa(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),va(i),va(i.next),i=n=r),i=i.next}while(i!==n);return er(i)}function w3(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&D3(o,a)){let c=R0(o,a);o=er(o,o.next),c=er(c,c.next),ya(o,t,e,i,s,r,0),ya(c,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function E3(n,t,e,i){let s=[],r,o,a,c,h;for(r=0,o=t.length;r<o;r++)a=t[r]*i,c=r<o-1?t[r+1]*i:n.length,h=T0(n,a,c,i,!1),h===h.next&&(h.steiner=!0),s.push(L3(h));for(s.sort(T3),r=0;r<s.length;r++)e=A3(s[r],e);return e}function T3(n,t){return n.x-t.x}function A3(n,t){let e=R3(n,t);if(!e)return t;let i=R0(e,n);return er(i,i.next),er(e,e.next)}function R3(n,t){let e=t,i=-1/0,s,r=n.x,o=n.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let u=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=r&&u>i&&(i=u,s=e.x<e.next.x?e:e.next,u===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,c=s.x,h=s.y,l=1/0,d;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&Gr(o<h?r:i,o,c,h,o<h?i:r,o,e.x,e.y)&&(d=Math.abs(o-e.y)/(r-e.x),xa(e,n)&&(d<l||d===l&&(e.x>s.x||e.x===s.x&&C3(s,e)))&&(s=e,l=d)),e=e.next;while(e!==a);return s}function C3(n,t){return Ie(n.prev,n,t.prev)<0&&Ie(t.next,n,n.next)<0}function I3(n,t,e,i){let s=n;do s.z===0&&(s.z=Ed(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,P3(s)}function P3(n){let t,e,i,s,r,o,a,c,h=1;do{for(e=n,n=null,r=null,o=0;e;){for(o++,i=e,a=0,t=0;t<h&&(a++,i=i.nextZ,!!i);t++);for(c=h;a>0||c>0&&i;)a!==0&&(c===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,a--):(s=i,i=i.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,h*=2}while(o>1);return n}function Ed(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function L3(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Gr(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function D3(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!U3(n,t)&&(xa(n,t)&&xa(t,n)&&N3(n,t)&&(Ie(n.prev,n,t.prev)||Ie(n,t.prev,t))||wl(n,t)&&Ie(n.prev,n,n.next)>0&&Ie(t.prev,t,t.next)>0)}function Ie(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function wl(n,t){return n.x===t.x&&n.y===t.y}function A0(n,t,e,i){let s=Fc(Ie(n,t,e)),r=Fc(Ie(n,t,i)),o=Fc(Ie(e,i,n)),a=Fc(Ie(e,i,t));return!!(s!==r&&o!==a||s===0&&Nc(n,e,t)||r===0&&Nc(n,i,t)||o===0&&Nc(e,n,i)||a===0&&Nc(e,t,i))}function Nc(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Fc(n){return n>0?1:n<0?-1:0}function U3(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&A0(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function xa(n,t){return Ie(n.prev,n,n.next)<0?Ie(n,t,n.next)>=0&&Ie(n,n.prev,t)>=0:Ie(n,t,n.prev)<0||Ie(n,n.next,t)<0}function N3(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function R0(n,t){let e=new Td(n.i,n.x,n.y),i=new Td(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function e0(n,t,e,i){let s=new Td(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function va(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Td(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function F3(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var ca=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];n0(t),i0(i,t);let o=t.length;e.forEach(n0);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,i0(i,e[c]);let a=v3.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function n0(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function i0(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var pl=class n extends Be{constructor(t=new _a([new et(.5,.5),new et(-.5,.5),new et(-.5,-.5),new et(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let h=t[a];o(h)}this.setAttribute("position",new de(s,3)),this.setAttribute("uv",new de(r,2)),this.computeVertexNormals();function o(a){let c=[],h=e.curveSegments!==void 0?e.curveSegments:12,l=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:f-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:O3,b,y=!1,L,T,C,I;p&&(b=p.getSpacedPoints(l),y=!0,u=!1,L=p.computeFrenetFrames(l,!1),T=new P,C=new P,I=new P),u||(g=0,f=0,m=0,_=0);let w=a.extractPoints(h),v=w.shape,R=w.holes;if(!ca.isClockWise(v)){v=v.reverse();for(let j=0,it=R.length;j<it;j++){let A=R[j];ca.isClockWise(A)&&(R[j]=A.reverse())}}let F=ca.triangulateShape(v,R),H=v;for(let j=0,it=R.length;j<it;j++){let A=R[j];v=v.concat(A)}function Y(j,it,A){return it||console.error("THREE.ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(it,A)}let V=v.length,Q=F.length;function G(j,it,A){let Pt,tt,vt,ct=j.x-it.x,kt=j.y-it.y,yt=A.x-j.x,E=A.y-j.y,x=ct*ct+kt*kt,B=ct*E-kt*yt;if(Math.abs(B)>Number.EPSILON){let X=Math.sqrt(x),K=Math.sqrt(yt*yt+E*E),q=it.x-kt/X,Et=it.y+ct/X,dt=A.x-E/K,xt=A.y+yt/K,jt=((dt-q)*E-(xt-Et)*yt)/(ct*E-kt*yt);Pt=q+ct*jt-j.x,tt=Et+kt*jt-j.y;let nt=Pt*Pt+tt*tt;if(nt<=2)return new et(Pt,tt);vt=Math.sqrt(nt/2)}else{let X=!1;ct>Number.EPSILON?yt>Number.EPSILON&&(X=!0):ct<-Number.EPSILON?yt<-Number.EPSILON&&(X=!0):Math.sign(kt)===Math.sign(E)&&(X=!0),X?(Pt=-kt,tt=ct,vt=Math.sqrt(x)):(Pt=ct,tt=kt,vt=Math.sqrt(x/2))}return new et(Pt/vt,tt/vt)}let at=[];for(let j=0,it=H.length,A=it-1,Pt=j+1;j<it;j++,A++,Pt++)A===it&&(A=0),Pt===it&&(Pt=0),at[j]=G(H[j],H[A],H[Pt]);let ut=[],pt,Vt=at.concat();for(let j=0,it=R.length;j<it;j++){let A=R[j];pt=[];for(let Pt=0,tt=A.length,vt=tt-1,ct=Pt+1;Pt<tt;Pt++,vt++,ct++)vt===tt&&(vt=0),ct===tt&&(ct=0),pt[Pt]=G(A[Pt],A[vt],A[ct]);ut.push(pt),Vt=Vt.concat(pt)}for(let j=0;j<g;j++){let it=j/g,A=f*Math.cos(it*Math.PI/2),Pt=m*Math.sin(it*Math.PI/2)+_;for(let tt=0,vt=H.length;tt<vt;tt++){let ct=Y(H[tt],at[tt],Pt);ot(ct.x,ct.y,-A)}for(let tt=0,vt=R.length;tt<vt;tt++){let ct=R[tt];pt=ut[tt];for(let kt=0,yt=ct.length;kt<yt;kt++){let E=Y(ct[kt],pt[kt],Pt);ot(E.x,E.y,-A)}}}let te=m+_;for(let j=0;j<V;j++){let it=u?Y(v[j],Vt[j],te):v[j];y?(C.copy(L.normals[0]).multiplyScalar(it.x),T.copy(L.binormals[0]).multiplyScalar(it.y),I.copy(b[0]).add(C).add(T),ot(I.x,I.y,I.z)):ot(it.x,it.y,0)}for(let j=1;j<=l;j++)for(let it=0;it<V;it++){let A=u?Y(v[it],Vt[it],te):v[it];y?(C.copy(L.normals[j]).multiplyScalar(A.x),T.copy(L.binormals[j]).multiplyScalar(A.y),I.copy(b[j]).add(C).add(T),ot(I.x,I.y,I.z)):ot(A.x,A.y,d/l*j)}for(let j=g-1;j>=0;j--){let it=j/g,A=f*Math.cos(it*Math.PI/2),Pt=m*Math.sin(it*Math.PI/2)+_;for(let tt=0,vt=H.length;tt<vt;tt++){let ct=Y(H[tt],at[tt],Pt);ot(ct.x,ct.y,d+A)}for(let tt=0,vt=R.length;tt<vt;tt++){let ct=R[tt];pt=ut[tt];for(let kt=0,yt=ct.length;kt<yt;kt++){let E=Y(ct[kt],pt[kt],Pt);y?ot(E.x,E.y+b[l-1].y,b[l-1].x+A):ot(E.x,E.y,d+A)}}}$(),st();function $(){let j=s.length/3;if(u){let it=0,A=V*it;for(let Pt=0;Pt<Q;Pt++){let tt=F[Pt];Ft(tt[2]+A,tt[1]+A,tt[0]+A)}it=l+g*2,A=V*it;for(let Pt=0;Pt<Q;Pt++){let tt=F[Pt];Ft(tt[0]+A,tt[1]+A,tt[2]+A)}}else{for(let it=0;it<Q;it++){let A=F[it];Ft(A[2],A[1],A[0])}for(let it=0;it<Q;it++){let A=F[it];Ft(A[0]+V*l,A[1]+V*l,A[2]+V*l)}}i.addGroup(j,s.length/3-j,0)}function st(){let j=s.length/3,it=0;wt(H,it),it+=H.length;for(let A=0,Pt=R.length;A<Pt;A++){let tt=R[A];wt(tt,it),it+=tt.length}i.addGroup(j,s.length/3-j,1)}function wt(j,it){let A=j.length;for(;--A>=0;){let Pt=A,tt=A-1;tt<0&&(tt=j.length-1);for(let vt=0,ct=l+g*2;vt<ct;vt++){let kt=V*vt,yt=V*(vt+1),E=it+Pt+kt,x=it+tt+kt,B=it+tt+yt,X=it+Pt+yt;Wt(E,x,B,X)}}}function ot(j,it,A){c.push(j),c.push(it),c.push(A)}function Ft(j,it,A){Ht(j),Ht(it),Ht(A);let Pt=s.length/3,tt=M.generateTopUV(i,s,Pt-3,Pt-2,Pt-1);ie(tt[0]),ie(tt[1]),ie(tt[2])}function Wt(j,it,A,Pt){Ht(j),Ht(it),Ht(Pt),Ht(it),Ht(A),Ht(Pt);let tt=s.length/3,vt=M.generateSideWallUV(i,s,tt-6,tt-3,tt-2,tt-1);ie(vt[0]),ie(vt[1]),ie(vt[3]),ie(vt[1]),ie(vt[2]),ie(vt[3])}function Ht(j){s.push(c[j*3+0]),s.push(c[j*3+1]),s.push(c[j*3+2])}function ie(j){r.push(j.x),r.push(j.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return B3(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new bd[s.type]().fromJSON(s)),new n(i,t.options)}},O3={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],c=t[i*3+1],h=t[s*3],l=t[s*3+1];return[new et(r,o),new et(a,c),new et(h,l)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],h=t[i*3],l=t[i*3+1],d=t[i*3+2],u=t[s*3],f=t[s*3+1],m=t[s*3+2],_=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(a-l)<Math.abs(o-h)?[new et(o,1-c),new et(h,1-d),new et(u,1-m),new et(_,1-p)]:[new et(a,1-c),new et(l,1-d),new et(f,1-m),new et(g,1-p)]}};function B3(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var gn=class n extends fl{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var so=class n extends Be{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),h=0,l=[],d=new P,u=new P,f=[],m=[],_=[],g=[];for(let p=0;p<=i;p++){let M=[],b=p/i,y=0;p===0&&o===0?y=.5/e:p===i&&c===Math.PI&&(y=-.5/e);for(let L=0;L<=e;L++){let T=L/e;d.x=-t*Math.cos(s+T*r)*Math.sin(o+b*a),d.y=t*Math.cos(o+b*a),d.z=t*Math.sin(s+T*r)*Math.sin(o+b*a),m.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),g.push(T+y,1-b),M.push(h++)}l.push(M)}for(let p=0;p<i;p++)for(let M=0;M<e;M++){let b=l[p][M+1],y=l[p][M],L=l[p+1][M],T=l[p+1][M+1];(p!==0||o>0)&&f.push(b,y,T),(p!==i-1||c<Math.PI)&&f.push(y,L,T)}this.setIndex(f),this.setAttribute("position",new de(m,3)),this.setAttribute("normal",new de(_,3)),this.setAttribute("uv",new de(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ro=class n extends Be{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],c=[],h=[],l=new P,d=new P,u=new P;for(let f=0;f<=i;f++)for(let m=0;m<=s;m++){let _=m/s*r,g=f/i*Math.PI*2;d.x=(t+e*Math.cos(g))*Math.cos(_),d.y=(t+e*Math.cos(g))*Math.sin(_),d.z=e*Math.sin(g),a.push(d.x,d.y,d.z),l.x=t*Math.cos(_),l.y=t*Math.sin(_),u.subVectors(d,l).normalize(),c.push(u.x,u.y,u.z),h.push(m/s),h.push(f/i)}for(let f=1;f<=i;f++)for(let m=1;m<=s;m++){let _=(s+1)*f+m-1,g=(s+1)*(f-1)+m-1,p=(s+1)*(f-1)+m,M=(s+1)*f+m;o.push(_,g,M),o.push(g,p,M)}this.setIndex(o),this.setAttribute("position",new de(a,3)),this.setAttribute("normal",new de(c,3)),this.setAttribute("uv",new de(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var ml=class extends Li{static get type(){return"MeshPhongMaterial"}constructor(t){super(),this.isMeshPhongMaterial=!0,this.color=new Ot(16777215),this.specular=new Ot(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yd,this.normalScale=new et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yi,this.combine=vl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ei=class extends Li{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yd,this.normalScale=new et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yi,this.combine=vl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Oc(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function k3(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var oo=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];t:{e:{let o;n:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break e}o=e.length;break n}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break e}o=i,i=0;break n}break t}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ad=class extends oo{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Qp,endingEnd:Qp}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case tm:r=t,a=2*e-i;break;case em:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case tm:o=t,c=2*i-e;break;case em:o=1,c=i+s[1]-s[0];break;default:o=t-1,c=e}let h=(i-e)*.5,l=this.valueSize;this._weightPrev=h/(e-a),this._weightNext=h/(c-i),this._offsetPrev=r*l,this._offsetNext=o*l}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,h=c-a,l=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,m=(i-e)/(s-e),_=m*m,g=_*m,p=-u*g+2*u*_-u*m,M=(1+u)*g+(-1.5-2*u)*_+(-.5+u)*m+1,b=(-1-f)*g+(1.5+f)*_+.5*m,y=f*g-f*_;for(let L=0;L!==a;++L)r[L]=p*o[l+L]+M*o[h+L]+b*o[c+L]+y*o[d+L];return r}},Rd=class extends oo{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,h=c-a,l=(i-e)/(s-e),d=1-l;for(let u=0;u!==a;++u)r[u]=o[h+u]*d+o[c+u]*l;return r}},Cd=class extends oo{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},xi=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Oc(e,this.TimeBufferType),this.values=Oc(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Oc(t.times,Array),values:Oc(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Cd(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Rd(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ad(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Gc:e=this.InterpolantFactoryMethodDiscrete;break;case Ju:e=this.InterpolantFactoryMethodLinear;break;case Lh:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Gc;case this.InterpolantFactoryMethodLinear:return Ju;case this.InterpolantFactoryMethodSmooth:return Lh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&k3(s))for(let a=0,c=s.length;a!==c;++a){let h=s[a];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Lh,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,h=t[a],l=t[a+1];if(h!==l&&(a!==1||h!==t[0]))if(s)c=!0;else{let d=a*i,u=d-i,f=d+i;for(let m=0;m!==i;++m){let _=e[d+m];if(_!==e[u+m]||_!==e[f+m]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let d=a*i,u=o*i;for(let f=0;f!==i;++f)e[u+f]=e[d+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,h=0;h!==i;++h)e[c+h]=e[a+h];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};xi.prototype.TimeBufferType=Float32Array;xi.prototype.ValueBufferType=Float32Array;xi.prototype.DefaultInterpolation=Ju;var nr=class extends xi{constructor(t,e,i){super(t,e,i)}};nr.prototype.ValueTypeName="bool";nr.prototype.ValueBufferType=Array;nr.prototype.DefaultInterpolation=Gc;nr.prototype.InterpolantFactoryMethodLinear=void 0;nr.prototype.InterpolantFactoryMethodSmooth=void 0;var Id=class extends xi{};Id.prototype.ValueTypeName="color";var Pd=class extends xi{};Pd.prototype.ValueTypeName="number";var Ld=class extends oo{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(s-e),h=t*a;for(let l=h+a;h!==l;h+=4)_i.slerpFlat(r,0,o,h-a,o,h,c);return r}},gl=class extends xi{InterpolantFactoryMethodLinear(t){return new Ld(this.times,this.values,this.getValueSize(),t)}};gl.prototype.ValueTypeName="quaternion";gl.prototype.InterpolantFactoryMethodSmooth=void 0;var ir=class extends xi{constructor(t,e,i){super(t,e,i)}};ir.prototype.ValueTypeName="string";ir.prototype.ValueBufferType=Array;ir.prototype.DefaultInterpolation=Gc;ir.prototype.InterpolantFactoryMethodLinear=void 0;ir.prototype.InterpolantFactoryMethodSmooth=void 0;var Dd=class extends xi{};Dd.prototype.ValueTypeName="vector";var Ud=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,c,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(l){a++,r===!1&&s.onStart!==void 0&&s.onStart(l,o,a),r=!0},this.itemEnd=function(l){o++,s.onProgress!==void 0&&s.onProgress(l,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(l){s.onError!==void 0&&s.onError(l)},this.resolveURL=function(l){return c?c(l):l},this.setURLModifier=function(l){return c=l,this},this.addHandler=function(l,d){return h.push(l,d),this},this.removeHandler=function(l){let d=h.indexOf(l);return d!==-1&&h.splice(d,2),this},this.getHandler=function(l){for(let d=0,u=h.length;d<u;d+=2){let f=h[d],m=h[d+1];if(f.global&&(f.lastIndex=0),f.test(l))return m}return null}}},z3=new Ud,Nd=class{constructor(t){this.manager=t!==void 0?t:z3,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Nd.DEFAULT_MATERIAL_NAME="__DEFAULT";var _l=class extends cn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ot(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},yl=class extends _l{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ot(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},uu=new ue,s0=new P,r0=new P,Fd=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new et(512,512),this.map=null,this.mapPass=null,this.matrix=new ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ha,this._frameExtents=new et(1,1),this._viewportCount=1,this._viewports=[new Oe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;s0.setFromMatrixPosition(t.matrixWorld),e.position.copy(s0),r0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(r0),e.updateMatrixWorld(),uu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(uu),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(uu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Od=class extends Fd{constructor(){super(new tl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ma=class extends _l{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.target=new cn,this.shadow=new Od}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Jd="\\[\\]\\.:\\/",H3=new RegExp("["+Jd+"]","g"),jd="[^"+Jd+"]",V3="[^"+Jd.replace("\\.","")+"]",G3=/((?:WC+[\/:])*)/.source.replace("WC",jd),W3=/(WCOD+)?/.source.replace("WCOD",V3),X3=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",jd),q3=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",jd),Y3=new RegExp("^"+G3+W3+X3+q3+"$"),$3=["material","materials","bones","map"],Bd=class{constructor(t,e,i){let s=i||Ee.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ee=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(H3,"")}static parseTrackName(t){let e=Y3.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);$3.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let h=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let l=0;l<t.length;l++)if(t[l].name===h){h=l;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(h!==void 0){if(t[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let o=t[s];if(o===void 0){let h=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ee.Composite=Bd;Ee.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ee.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ee.prototype.GetterByBindingType=[Ee.prototype._getValue_direct,Ee.prototype._getValue_array,Ee.prototype._getValue_arrayElement,Ee.prototype._getValue_toArray];Ee.prototype.SetterByBindingTypeAndVersioning=[[Ee.prototype._setValue_direct,Ee.prototype._setValue_direct_setNeedsUpdate,Ee.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_array,Ee.prototype._setValue_array_setNeedsUpdate,Ee.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_arrayElement,Ee.prototype._setValue_arrayElement_setNeedsUpdate,Ee.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_fromArray,Ee.prototype._setValue_fromArray_setNeedsUpdate,Ee.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var aE=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");function P0(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,c=new Be,h=0;for(let l=0;l<n.length;++l){let d=n[l],u=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in d.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(d.attributes[f]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in d.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(d.morphAttributes[f])}if(t){let f;if(e)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". The geometry must have either an index or a position attribute"),null;c.addGroup(h,f,l),h+=f}}if(e){let l=0,d=[];for(let u=0;u<n.length;++u){let f=n[u].index;for(let m=0;m<f.count;++m)d.push(f.getX(m)+l);l+=n[u].attributes.position.count}c.setIndex(d)}for(let l in r){let d=I0(r[l]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" attribute."),null;c.setAttribute(l,d)}for(let l in o){let d=o[l][0].length;if(d===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[l]=[];for(let u=0;u<d;++u){let f=[];for(let _=0;_<o[l].length;++_)f.push(o[l][_][u]);let m=I0(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" morphAttribute."),null;c.morphAttributes[l].push(m)}}return c}function I0(n){let t,e,i,s=-1,r=0;for(let h=0;h<n.length;++h){let l=n[h];if(t===void 0&&(t=l.array.constructor),t!==l.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=l.itemSize),e!==l.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=l.normalized),i!==l.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=l.gpuType),s!==l.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=l.count*e}let o=new t(r),a=new Pe(o,e,i),c=0;for(let h=0;h<n.length;++h){let l=n[h];if(l.isInterleavedBufferAttribute){let d=c/e;for(let u=0,f=l.count;u<f;u++)for(let m=0;m<e;m++){let _=l.getComponent(u,m);a.setComponent(u+d,m,_)}}else o.set(l.array,c);c+=l.count*e}return s!==void 0&&(a.gpuType=s),a}var wa=new ei({vertexColors:!0,flatShading:!0});function lt(n,t,{x:e=0,y:i=0,z:s=0,rx:r=0,ry:o=0,rz:a=0,sx:c=1,sy:h=1,sz:l=1}={}){n=n.index?n.toNonIndexed():n,n.deleteAttribute("uv"),n.scale(c,h,l),r&&n.rotateX(r),o&&n.rotateY(o),a&&n.rotateZ(a),n.translate(e,i,s);let d=new Ot(t),u=n.attributes.position.count,f=new Float32Array(u*3);for(let m=0;m<u;m++)f[m*3]=d.r,f[m*3+1]=d.g,f[m*3+2]=d.b;return n.setAttribute("color",new Pe(f,3)),n}var On=n=>{let t=P0(n);return t.computeBoundingSphere(),t},L0=2055482,Z3=2782280,Ui=16054527,lo=7029798,J3=8094868,ni={};ni.tree=On([lt(new we(.16,.22,.9,6),lo,{y:.45}),lt(new En(1.25,1.7,7),L0,{y:1.5}),lt(new En(1.27,.3,7),Ui,{y:.78}),lt(new En(.95,1.4,7),Z3,{y:2.35,ry:.4}),lt(new En(.97,.26,7),Ui,{y:1.75,ry:.4}),lt(new En(.62,1.1,7),L0,{y:3.1}),lt(new En(.3,.5,7),Ui,{y:3.5})]);ni.fir=On([lt(new we(.14,.2,1.2,5),lo,{y:.6}),lt(new gn(1.05,0),2382917,{y:1.7,sy:1.25}),lt(new gn(.75,0),3108434,{y:2.75,sy:1.2,ry:.6}),lt(new gn(.55,0),Ui,{y:3.25,sy:.6}),lt(new gn(.7,0),Ui,{y:2.2,sy:.35,sx:1.2,sz:1.2})]);ni.rock=On([lt(new io(.85,0),J3,{y:.32,sx:1.25,sy:.7,sz:1,ry:.5}),lt(new io(.62,0),Ui,{y:.62,sx:1.15,sy:.35,sz:.9,ry:.9}),lt(new io(.45,0),6976130,{x:.8,y:.15,sy:.6,rz:.3})]);ni.log=On([lt(new we(.36,.36,5,8),lo,{y:.36,rz:Math.PI/2}),lt(new we(.3,.3,.04,8),13146722,{x:2.51,y:.36,rz:Math.PI/2}),lt(new we(.3,.3,.04,8),13146722,{x:-2.51,y:.36,rz:Math.PI/2}),lt(new rn(4.6,.12,.42),Ui,{y:.72}),lt(new rn(.1,.5,.1),lo,{x:1.2,y:.85,rz:.4})]);ni.snowman=On([lt(new gn(.72,1),Ui,{y:.62}),lt(new gn(.52,1),Ui,{y:1.55}),lt(new gn(.38,1),Ui,{y:2.25}),lt(new we(.42,.42,.12,10),13777723,{y:1.93}),lt(new rn(.16,.5,.06),13777723,{x:.2,y:1.7,z:.42,rz:.2}),lt(new En(.07,.4,6),16747039,{y:2.25,z:.5,rx:Math.PI/2}),lt(new rn(.07,.07,.04),1118481,{x:-.13,y:2.36,z:.34}),lt(new rn(.07,.07,.04),1118481,{x:.13,y:2.36,z:.34}),lt(new rn(.06,.06,.04),1118481,{y:1.65,z:.5}),lt(new rn(.06,.06,.04),1118481,{y:1.45,z:.52}),lt(new we(.3,.3,.06,10),1776418,{y:2.56}),lt(new we(.21,.23,.38,10),1776418,{y:2.78}),lt(new we(.22,.22,.07,10),13777723,{y:2.64}),lt(new we(.03,.02,.9,4),lo,{x:.75,y:1.7,rz:-1}),lt(new we(.03,.02,.9,4),lo,{x:-.75,y:1.7,rz:1})]);var Te={L:5,W:4.2,H:1.15};{let n=new _a([new et(0,0),new et(Te.L,0),new et(Te.L,Te.H)]),t=new pl(n,{depth:Te.W,bevelEnabled:!1});t.rotateY(Math.PI/2),t.translate(-Te.W/2,0,Te.L/2);let e=Math.atan2(Te.H,Te.L),i=s=>lt(new rn(.3,.03,Math.hypot(Te.L,Te.H)),16738859,{x:s,y:Te.H/2+.02,rx:e});ni.ramp=On([lt(t,12575743),i(-Te.W/2+.25),i(Te.W/2-.25),i(0)])}function U0(n,t){let e=i=>[lt(new we(.06,.06,2.2,6),16777215,{x:i,y:1.1}),lt(new rn(.9,.62,.04),t,{x:i+Math.sign(-i)*.45,y:1.85}),lt(new rn(.9,.1,.045),16777215,{x:i+Math.sign(-i)*.45,y:1.85})];return On([...e(-n),...e(n)])}var N0=On([lt(new we(.5,.5,.12,20),16763176,{rx:Math.PI/2}),lt(new ro(.5,.06,6,20),15771648),lt(new we(.22,.22,.14,5),16773288,{rx:Math.PI/2})]),F0=new ei({vertexColors:!0,emissive:6963712,flatShading:!0});function O0(n){let t=new Ze,e=document.createElement("canvas");e.width=512,e.height=64;let i=e.getContext("2d");for(let d=0;d<32;d++)for(let u=0;u<4;u++)i.fillStyle=(d+u)%2?"#111":"#fff",i.fillRect(d*16,u*16,16,16);i.fillStyle="rgba(255,106,43,0.95)",i.fillRect(176,6,160,52),i.fillStyle="#fff",i.font="900 40px system-ui, sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillText("META",256,34);let s=new hs(e);s.colorSpace=We;let r=new Kt(new rn(n,1.4,.15),[0,0,0,0,1,1].map(d=>d?new ln({map:s}):new ei({color:16738859})));r.position.y=7.4;let o=new ei({color:16738859});for(let d of[-1,1]){let u=new Kt(new we(.25,.3,8.2,10),o);u.position.set(d*n/2,4.1,0),t.add(u)}let a=document.createElement("canvas");a.width=256,a.height=16;let c=a.getContext("2d");for(let d=0;d<32;d++)for(let u=0;u<2;u++)c.fillStyle=(d+u)%2?"#111":"#fff",c.fillRect(d*8,u*8,8,8);let h=new hs(a);h.colorSpace=We;let l=new Kt(new ls(n,1.2),new ln({map:h,polygonOffset:!0,polygonOffsetFactor:-2}));return l.rotation.x=-Math.PI/2,l.position.y=.02,t.add(r,l),t}var Sa={W:3.2,L:6},El=(()=>{let n=document.createElement("canvas");n.width=64,n.height=128;let t=n.getContext("2d"),e=t.createLinearGradient(0,0,64,0);e.addColorStop(0,"#0b4fd6"),e.addColorStop(.5,"#1fa8ff"),e.addColorStop(1,"#0b4fd6"),t.fillStyle=e,t.fillRect(0,0,64,128),t.fillStyle="#ffd23a",t.fillRect(0,0,5,128),t.fillRect(59,0,5,128),t.strokeStyle="#fff",t.lineWidth=11,t.lineJoin=t.lineCap="round";for(let s of[18,82])t.beginPath(),t.moveTo(12,s+34),t.lineTo(32,s+8),t.lineTo(52,s+34),t.stroke();let i=new hs(n);return i.wrapS=i.wrapT=Qs,i.repeat.set(1,2),i.colorSpace=We,i.anisotropy=8,i})(),B0=new ls(Sa.W,Sa.L).rotateX(-Math.PI/2).translate(0,.04,0),k0=new ln({map:El,toneMapped:!1,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3});ni.pole=On([lt(new we(.07,.07,1.4,5),16738859,{y:.7}),lt(new we(.075,.075,.25,5),2236962,{y:1.2})]);var vi={magnet:{name:"Im\xE1n",color:"#ff4d5e",time:10},rocket:{name:"Cohete",color:"#ff8a1f",time:6},shield:{name:"Escudo",color:"#3aa0ff",time:20},x2:{name:"Puntos \xD72",color:"#ffc928",time:15},jump:{name:"Supersalto",color:"#4cdc6a",time:12}};function z0(n,t=128){let e=document.createElement("canvas");e.width=e.height=t;let i=e.getContext("2d"),s=t/128;i.scale(s,s),i.lineCap="round",i.lineJoin="round";let r=vi[n].color;if(i.fillStyle="#ffffff",i.beginPath(),i.arc(64,64,58,0,Math.PI*2),i.fill(),i.lineWidth=7,i.strokeStyle=r,i.stroke(),n==="magnet")i.lineWidth=22,i.strokeStyle=r,i.beginPath(),i.arc(64,60,24,Math.PI,0,!0),i.stroke(),i.beginPath(),i.moveTo(40,60),i.lineTo(40,40),i.moveTo(88,60),i.lineTo(88,40),i.stroke(),i.strokeStyle="#9aa6b6",i.lineCap="butt",i.beginPath(),i.moveTo(40,42),i.lineTo(40,28),i.moveTo(88,42),i.lineTo(88,28),i.stroke();else if(n==="rocket")i.save(),i.translate(64,64),i.rotate(-Math.PI/4),i.fillStyle="#ffcf3a",i.beginPath(),i.moveTo(-10,30),i.lineTo(0,52),i.lineTo(10,30),i.fill(),i.fillStyle=r,i.beginPath(),i.moveTo(0,-44),i.quadraticCurveTo(20,-20,14,30),i.lineTo(-14,30),i.quadraticCurveTo(-20,-20,0,-44),i.fill(),i.fillStyle="#d23b3b",i.beginPath(),i.moveTo(-14,10),i.lineTo(-28,34),i.lineTo(-14,30),i.fill(),i.beginPath(),i.moveTo(14,10),i.lineTo(28,34),i.lineTo(14,30),i.fill(),i.fillStyle="#bfe8ff",i.beginPath(),i.arc(0,-10,8,0,Math.PI*2),i.fill(),i.restore();else if(n==="shield")i.fillStyle=r,i.beginPath(),i.moveTo(64,22),i.lineTo(98,34),i.quadraticCurveTo(98,80,64,104),i.quadraticCurveTo(30,80,30,34),i.closePath(),i.fill(),i.fillStyle="#ffffff",i.beginPath(),i.moveTo(64,36),i.lineTo(86,44),i.quadraticCurveTo(86,76,64,92),i.closePath(),i.fill();else if(n==="x2")i.fillStyle="#c98a00",i.font="900 58px system-ui, sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillText("\xD72",64,68);else if(n==="jump"){i.strokeStyle=r,i.lineWidth=12;for(let o=0;o<3;o++){let a=86-o*22;i.beginPath(),i.moveTo(40,a),i.lineTo(64,a-18),i.lineTo(88,a),i.stroke()}}return e}var j3={};function Kd(n){return j3[n]||=z0(n,64).toDataURL()}var K3=new gn(.85,2),Q3=new ro(.95,.05,6,32);function H0(n){let t=new Ze,e=new Ot(vi[n].color),i=new Kt(K3,new ln({color:e,transparent:!0,opacity:.28,depthWrite:!1,blending:$r})),s=new Kt(Q3,new ln({color:e})),r=new hs(z0(n));r.colorSpace=We;let o=new al(new da({map:r,depthWrite:!1}));return o.scale.setScalar(1.2),t.add(i,s,o),t.userData={ring:s,bubble:i},t}function V0(){let n=new Ze,t=new gn(1.2,1),e=new Kt(t,new ln({color:3116287,transparent:!0,opacity:.12,depthWrite:!1})),i=new Kt(t,new ln({color:3842303,wireframe:!0,transparent:!0,opacity:.75}));return n.add(e,i),n.position.y=1,n.material=i.material,n}var D0=[{jacket:1618854,jacket2:952960,pants:1911642,helmet:16765471,ski:14826042,scarf:16738859,pack:16738859,visor:16742938},{jacket:9063935,jacket2:6959830,pants:2763317,helmet:16734885,ski:2864895,scarf:5037162,pack:2864895,visor:3855359}];function G0(n=0){let t=D0[n]||D0[0],e=new ei({vertexColors:!0,flatShading:!0}),i=new ml({color:t.visor,shininess:90,specular:16777215}),s=(R,O=0,F=0,H=0)=>{let Y=new Kt(On(R),e);return Y.position.set(O,F,H),Y.castShadow=!0,Y},r=(R,O,F)=>new rn(R,O,F),o=1382431,a=16777215,c=15843482,h=new Ze,l=new Ze;h.add(l);let d=new Ze;for(let R of[-1,1])d.add(s([lt(r(.13,.04,1.75),t.ski),lt(r(.13,.04,.3),t.ski,{rx:.5,y:.06,z:-.98}),lt(r(.15,.06,.34),o,{y:.04,z:.02}),lt(r(.135,.045,.5),a,{y:.002,z:.55})],R*.17,.03,-.05));h.add(d);let u=[],f=.46;for(let R of[-1,1]){let O=s([lt(r(.19,.24,.32),o,{z:.01}),lt(r(.2,.05,.34),t.ski,{y:.1,z:.01}),lt(new Di(.085,f-.1,3,8),t.pants,{y:f/2})],R*.17,.12,0),F=s([lt(new Di(.1,f-.1,3,8),t.pants,{y:f/2})],0,f,0);O.add(F),l.add(O),u.push({ankle:O,knee:F})}let m=s([lt(new Di(.17,.12,3,10),t.pants,{rz:Math.PI/2,y:.02})]);l.add(m);let _=s([lt(new Di(.21,.3,4,12),t.jacket,{sx:1.1,sz:.78,y:.3}),lt(r(.045,.42,.04),t.jacket2,{y:.3,z:-.17}),lt(new we(.235,.235,.07,12),a,{sx:1.05,sz:.8,y:.4}),lt(r(.34,.38,.16),t.pack,{y:.32,z:.2}),lt(r(.3,.1,.05),t.jacket2,{y:.42,z:.29})]);m.add(_);let g=s([lt(new we(.13,.15,.1,10),t.scarf),lt(new gn(.15,2),c,{y:.15}),lt(new so(.18,14,8,0,Math.PI*2,0,Math.PI/1.85),t.helmet,{y:.17,z:.01}),lt(r(.05,.03,.3),a,{y:.35,z:.02}),lt(new ro(.17,.02,4,16,Math.PI),o,{y:.16})],0,.6,0);_.add(g);let p=new Kt(new Di(.05,.16,3,8).rotateZ(Math.PI/2),i);p.position.set(0,.17,-.15),g.add(p);let M=s([lt(r(.1,.03,.22),t.scarf,{z:.11})],.06,0,.13);g.add(M);let b=s([lt(r(.09,.03,.2),t.scarf,{z:.1})],0,0,.22);M.add(b);let y=[];for(let R of[-1,1]){let O=s([lt(new Di(.075,.2,3,8),t.jacket,{y:-.16})],R*.29,.5,0);_.add(O);let F=s([lt(new Di(.068,.18,3,8),t.jacket,{y:-.13}),lt(r(.075,.04,.08),a,{y:-.24}),lt(new gn(.07,1),2239034,{y:-.32})],0,-.33,0);O.add(F);let H=s([lt(new we(.016,.016,1.2,5),13160664,{y:-.55}),lt(new we(.07,.07,.015,10),o,{y:-1.05})],0,-.32,0);H.rotation.x=-.85,F.add(H),y.push({sh:O,el:F,s:R})}let L=new Kt(new dl(.75,16),new ln({color:5601194,transparent:!0,opacity:.25,depthWrite:!1}));L.rotation.x=-Math.PI/2,L.scale.set(.8,1.6,1);let T=new Ze,C=new Kt(new En(.13,.7,8),new ln({color:16756784,transparent:!0,opacity:.9,blending:$r,depthWrite:!1}));C.rotation.x=Math.PI/2,C.position.z=.35;let I=new Kt(new En(.07,.45,8),new ln({color:16777215,transparent:!0,opacity:.9,blending:$r,depthWrite:!1}));I.rotation.x=Math.PI/2,I.position.z=.25,T.add(C,I),T.position.set(0,.32,.32),T.visible=!1,_.add(T);let w=0;function v({steer:R=0,tuck:O=0,air:F=0,speed:H=0,rocket:Y=!1,dt:V=.016}){w+=V;let Q=.32+O*.75+F*.25,G=Math.sin(w*9)*.015*(1-F);for(let{ankle:pt,knee:Vt}of u)pt.rotation.x=-Q,Vt.rotation.x=2*Q;m.position.set(0,.12+2*f*Math.cos(Q)+G,0);let at=.25+O*.75+(Y?.3:0);m.rotation.x=-at,g.rotation.x=at*.75;for(let{sh:pt,el:Vt,s:te}of y)pt.rotation.x=.35+O*.45+Math.sin(w*3+te)*.04*(1-O)-F*.3,pt.rotation.z=te*(.3-O*.12)+te*.6*F,Vt.rotation.x=.5+O*.3;d.children[0].position.x=-.17-Math.abs(R)*.05,d.children[1].position.x=.17+Math.abs(R)*.05,d.rotation.x=F*-.15;let ut=Math.min(1,H/30);if(M.rotation.x=-.25-ut*.9+Math.sin(w*14)*.15*ut,M.rotation.y=Math.sin(w*9)*.25*ut,b.rotation.x=Math.sin(w*16+1)*.4*ut,T.visible=Y,Y){let pt=.8+Math.random()*.5;T.scale.set(pt,pt,.8+Math.random()*.8)}}return v({}),{root:h,body:l,shadow:L,pose:v}}var Bn=(n,t,e)=>n<t?t:n>e?e:n,tS=n=>n==="play"||n==="idle",ii=(n,t,e)=>n+(t-n)*e,Qt=(n,t)=>n+Math.random()*(t-n);var eS=190,nS=18,Ea=12.5,iS=-.14,ho=[-10.5,-7,-3.5,0,3.5,7,10.5],Qd=22,sS=7.8,W0=5.5,sr=100,ef=3,uo=[{id:"verde",name:"Verde",color:"#2fbf71",len:800,seed:1101,diff:.15},{id:"azul",name:"Azul",color:"#2b6ef2",len:1500,seed:2202,diff:.4},{id:"roja",name:"Roja",color:"#e23a3a",len:2500,seed:3303,diff:.65},{id:"negra",name:"Negra",color:"#1b1b22",len:4e3,seed:4404,diff:.95}];function rS(n){return()=>{n|=0,n=n+1831565813|0;let t=Math.imul(n^n>>>15,1|n);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var oS=new P(0,1,0),aS=new P(1,1,1),Ta={tree:{r:.95,low:!1},snowman:{r:.8,low:!1},rock:{r:1.05,low:!0,h:.85},log:{hw:2.5,hd:.38,low:!0,h:.75}},cS=[["magnet",.25],["shield",.22],["x2",.2],["jump",.2],["rocket",.13]],X0=n=>{let t=Math.abs(n);if(t<13.6)return 0;let e=Math.min(1,(t-13.6)/10);return e*e*(3-2*e)*3.4},Tl=class{constructor(t,{quality:e="high"}={}){this.canvas=t,this.quality=e;let i=matchMedia("(pointer: coarse)").matches;this.renderer=new il({canvas:t,antialias:!i,powerPreference:"high-performance",stencil:!1}),this.mobile=i,this.setRatioLimits(),this.ratio=this.startRatio,this.renderer.setPixelRatio(this.ratio),this.renderer.outputColorSpace=We,this.renderer.toneMapping=kd,this.renderer.toneMappingExposure=1.08,this.renderer.shadowMap.enabled=!1,this.renderer.shadowMap.type=xl,this.scene=new rl,this.scene.fog=new sl(14543351,65,225),this.scene.background=new Ot(14543351),this.addLights(),this.addSky(),this.addMountains(),this.world=new Ze,this.world.rotation.x=iS,this.scene.add(this.world),this.track=new Ze,this.forest=new Ze,this.world.add(this.track,this.forest),this.addGround(),this.addBorders(),this.addParticles(),this.coinInst=new eo(N0,F0,400),this.coinInst.count=0,this.coinInst.frustumCulled=!1,this.track.add(this.coinInst),this.finish=O0(Ea*2+2.6),this.finish.visible=!1,this.track.add(this.finish),this.world.updateMatrixWorld(!0),this.rng=Math.random,this.mode="survival",this.trackDef=null,this.pools={},this.entities=[],this.listeners={},this.players=[],this.views=[],this.time=0,this.state="idle",this.setupPlayers(1),this.resetRun(),this.prefill()}on(t,e){(this.listeners[t]||=[]).push(e)}emit(t,e){for(let i of this.listeners[t]||[])i(e)}setQuality(t){this.quality=t,this.slow=!1,this.flakePts.visible=!0,this.setRatioLimits(),this.ratio=this.startRatio,this.w&&(this.renderer.setPixelRatio(this.ratio),this.renderer.setSize(this.w,this.h,!1)),this.applyShadows()}setRatioLimits(){let t=devicePixelRatio||1;this.maxRatio=this.quality==="high"?Math.min(t,this.mobile?1.25:1.5):Math.min(t,1),this.startRatio=Math.min(this.maxRatio,this.quality==="high"?1.25:1)}applyShadows(){let t=this.quality==="high"&&this.players.length===1&&!this.slow;this.renderer.shadowMap.enabled!==t&&(this.renderer.shadowMap.enabled=t,this.scene.traverse(e=>{e.material&&[].concat(e.material).forEach(i=>i.needsUpdate=!0)}));for(let e of this.players)e.skier.shadow.visible=!t}adapt(t){if(this.ft=this.ft?this.ft*.9+t*1e3*.1:16,this.adaptT=(this.adaptT||0)+t,this.adaptT<.8)return;this.adaptT=0;let e=this.ratio;this.ft>20&&e>.55?e=Math.max(.55,e-(this.ft>30?.2:.1)):this.ft<14.5&&e<this.maxRatio&&(e=Math.min(this.maxRatio,e+.1)),!this.slow&&e<=.55&&this.ft>24&&(this.slow=!0,this.flakePts.visible=!1,this.applyShadows()),e!==this.ratio&&(this.ratio=e,this.renderer.setPixelRatio(e),this.renderer.setSize(this.w,this.h,!1))}resize(t,e){this.w=t,this.h=e,this.renderer.setSize(t,e,!1),this.layout()}layout(){let t=this.w||1,e=this.h||1;return this.players.length===1?this.views=[{x:0,y:0,w:t,h:e}]:t>=e?this.views=[{x:0,y:0,w:t/2,h:e},{x:t/2,y:0,w:t/2,h:e}]:this.views=[{x:0,y:0,w:t,h:e/2},{x:0,y:e/2,w:t,h:e/2}],this.players.forEach((s,r)=>{let o=this.views[r],a=o.w/o.h;s.camera.aspect=a,s.baseFov=a<.8?80:a<1.2?70:60,s.camera.updateProjectionMatrix()}),this.views}addLights(){this.scene.add(new yl(15135231,9348808,1.25));let t=this.sun=new Ma(16773596,2.1);t.position.set(22,55,-30),t.target.position.set(0,0,-6),t.castShadow=!0,t.shadow.mapSize.set(1024,1024),Object.assign(t.shadow.camera,{left:-24,right:24,top:24,bottom:-24,near:1,far:140}),t.shadow.bias=-8e-4,t.shadow.normalBias=.02,this.scene.add(t,t.target);let e=new Ma(13623551,.55);e.position.set(-10,20,30),this.scene.add(e),this.sunDir=t.position.clone().sub(t.target.position).normalize()}addSky(){let t=new Qn({uniforms:{top:{value:new Ot(4161494)},horizon:{value:new Ot(14281211)},bottom:{value:new Ot(15660543)},sunDir:{value:new P}},vertexShader:"varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform vec3 top; uniform vec3 horizon; uniform vec3 bottom; uniform vec3 sunDir; varying vec3 vDir;
        void main(){
          vec3 d = normalize(vDir); float h = d.y;
          vec3 col = mix(horizon, top, smoothstep(0.0, 0.55, h));
          col = mix(col, bottom, smoothstep(0.0, -0.25, h));
          float s = max(dot(d, sunDir), 0.0);
          col += vec3(1.0, 0.86, 0.6) * (pow(s, 900.0) * 3.0 + pow(s, 40.0) * 0.35 + pow(s, 6.0) * 0.12);
          gl_FragColor = vec4(col, 1.0);
          #include <colorspace_fragment>
        }`,side:mn,depthWrite:!1,fog:!1});t.uniforms.sunDir.value.copy(this.sunDir);let e=new Kt(new so(450,24,12),t);e.renderOrder=-1,this.scene.add(e),this.clouds=new Ze;let i=new ei({vertexColors:!0,flatShading:!0,fog:!1,transparent:!0,opacity:.92});for(let s=0;s<9;s++){let r=[];for(let a=0;a<5;a++)r.push(lt(new gn(Qt(7,13),0),16777215,{x:a*9-18+Qt(-3,3),y:Qt(-2,3),z:Qt(-4,4),sy:.55}));let o=new Kt(On(r),i);o.position.set(Qt(-320,320),Qt(70,120),Qt(-420,-300)),this.clouds.add(o)}this.scene.add(this.clouds)}addMountains(){let t=[],e=(i,s,r,o,a)=>{for(let c=0;c<i;c++){let h=Qt(o,a),l=Qt(55,105),d=Qt(0,3),u=(c-i/2)*(900/i)+Qt(-25,25),f=s-Qt(0,60),m=h/2-75;t.push(lt(new En(l,h,7),r,{x:u,y:m,z:f,ry:d})),t.push(lt(new En(l*.38,h*.38,7),16777215,{x:u,y:m+h*.31,z:f,ry:d+.2}))}};e(12,-520,12833770,120,200),e(15,-440,10466772,80,150),this.scene.add(new Kt(On(t),new ei({vertexColors:!0,flatShading:!0,fog:!1})))}addGround(){let t=document.createElement("canvas");t.width=t.height=512;let e=t.getContext("2d"),i=e.createLinearGradient(0,0,512,0);i.addColorStop(0,"#eef4fc"),i.addColorStop(.5,"#f7faff"),i.addColorStop(1,"#eef4fc"),e.fillStyle=i,e.fillRect(0,0,512,512);for(let c=0;c<5e3;c++){let h=Math.random();e.fillStyle=h<.45?"rgba(170,195,230,0.22)":h<.9?"rgba(255,255,255,0.9)":"rgba(200,225,255,0.9)";let l=h>.97?3:2;e.fillRect(Math.random()*512,Math.random()*512,l,l)}e.strokeStyle="rgba(150,180,220,0.28)",e.lineWidth=3;for(let c=0;c<7;c++){let h=Qt(20,492);e.beginPath(),e.moveTo(h,0),e.bezierCurveTo(h+Qt(-12,12),170,h+Qt(-12,12),340,h,512),e.stroke()}let s=new hs(t);s.wrapS=s.wrapT=Qs,s.repeat.set(9,44),s.colorSpace=We,s.anisotropy=Math.min(4,this.renderer.capabilities.getMaxAnisotropy()),this.groundTex=s;let r=new ls(90,440,90,1),o=r.attributes.position;for(let c=0;c<o.count;c++)o.setZ(c,X0(o.getX(c)));r.computeVertexNormals();let a=new Kt(r,new ei({map:s}));a.rotation.x=-Math.PI/2,a.position.z=-180,a.receiveShadow=!0,this.world.add(a)}addBorders(){let t=new ue,e=new _i,i=new P,s=new P,r=new P(0,1,0),o=new Ot,a=[-1,0,1,2,3],c=(u,f)=>{let m=[];for(let p=0;p<f;p++){let b=(p%2?1:-1)*(Ea+3+Math.pow(Math.random(),1.5)*30);m.push({x:b,z:-Math.random()*sr,s:Qt(.8,1.8),r:Qt(0,6),t:Qt(.85,1.1)})}let _=new eo(u,wa,m.length*a.length),g=0;for(let p of a)for(let M of m)e.setFromAxisAngle(r,M.r),i.setScalar(M.s),s.set(M.x,X0(M.x)-.1,M.z-p*sr),_.setMatrixAt(g,t.compose(s,e,i)),_.setColorAt(g,o.setRGB(M.t,M.t*Qt(.97,1.03),M.t)),g++;return _.frustumCulled=!1,_};this.forest.add(c(ni.tree,34),c(ni.fir,26));let h=16,l=new eo(ni.pole,wa,h*2*a.length),d=0;e.identity(),i.setScalar(1);for(let u of a)for(let f=0;f<h;f++)for(let m of[-1,1])s.set(m*(Ea+1.2),0,-f*(sr/h)-u*sr),l.setMatrixAt(d++,t.compose(s,e,i));l.frustumCulled=!1,this.forest.add(l)}addParticles(){this.spray={n:500,i:0,p:new Float32Array(500*3),v:new Float32Array(500*3),c:new Float32Array(500*3),life:new Float32Array(500)};let e=new Be;e.setAttribute("position",new Pe(this.spray.p,3)),e.setAttribute("color",new Pe(this.spray.c,3)),this.sprayPts=new pa(e,new no({size:.24,vertexColors:!0,transparent:!0,opacity:.95,depthWrite:!1})),this.sprayPts.frustumCulled=!1,this.track.add(this.sprayPts);for(let r=0;r<500;r++)this.spray.p[r*3+1]=-99;let i=500;this.flakes=new Float32Array(i*3);for(let r=0;r<i;r++)this.flakes[r*3]=Qt(-40,40),this.flakes[r*3+1]=Qt(0,22),this.flakes[r*3+2]=Qt(-90,15);let s=new Be;s.setAttribute("position",new Pe(this.flakes,3)),this.flakePts=new pa(s,new no({color:16777215,size:.12,transparent:!0,opacity:.85,depthWrite:!1})),this.flakePts.frustumCulled=!1,this.world.add(this.flakePts)}emitSpray(t,e,i,s,{spread:r=1,up:o=3,vs:a=0,color:c=16777215}={}){let h=this.spray,l=new Ot(c);for(let d=0;d<s;d++){let u=h.i;h.i=(h.i+1)%h.n,h.p[u*3]=t+Qt(-.3,.3),h.p[u*3+1]=e+Qt(0,.2),h.p[u*3+2]=-i+Qt(-.4,.4),h.v[u*3]=Qt(-r,r)*3,h.v[u*3+1]=Qt(o*.4,o),h.v[u*3+2]=-a+Qt(1,5),h.c[u*3]=l.r,h.c[u*3+1]=l.g,h.c[u*3+2]=l.b,h.life[u]=Qt(.4,.9)}this.sprayPts.geometry.attributes.color.needsUpdate=!0}updateParticles(t,e){let i=this.spray;for(let r=0;r<i.n;r++)i.life[r]<=0||(i.life[r]-=t,i.v[r*3+1]-=9*t,i.p[r*3]+=i.v[r*3]*t,i.p[r*3+1]+=i.v[r*3+1]*t,i.p[r*3+2]+=i.v[r*3+2]*t,(i.life[r]<=0||i.p[r*3+1]<-1)&&(i.life[r]=0,i.p[r*3+1]=-99));this.sprayPts.geometry.attributes.position.needsUpdate=!0;let s=this.flakes;for(let r=0;r<s.length;r+=3)s[r+1]-=1.6*t,s[r]+=Math.sin(this.time+r)*.3*t,s[r+2]+=e*.9,(s[r+1]<0||s[r+2]>15)&&(s[r]=Qt(-40,40),s[r+1]=Qt(8,22),s[r+2]=Qt(-90,-10));this.flakePts.geometry.attributes.position.needsUpdate=!0;for(let r of this.clouds.children)r.position.x+=t*1.5,r.position.x>360&&(r.position.x=-360)}setupPlayers(t){for(let e of this.players)this.track.remove(e.skier.root,e.skier.shadow,e.trail.mesh,e.shieldMesh),this.world.remove(e.camera);this.players=[];for(let e=0;e<t;e++){let i=G0(e),s=new wn(62,1,.1,900),r=new tf,o=V0();o.visible=!1,i.root.add(o),i.shadow.visible=this.quality!=="high",this.track.add(i.root,i.shadow,r.mesh),this.world.add(s),this.players.push({id:e,skier:i,camera:s,trail:r,shieldMesh:o})}this.applyShadows(),this.layout()}resetRun(){let t=this.players.length;this.players.forEach((e,i)=>Object.assign(e,{x:t===1?0:i===0?-3.5:3.5,vx:0,y:0,vy:0,grounded:!0,speed:0,dist:0,prevDist:0,crashT:0,invuln:0,jumpBuf:0,air:0,tumble:0,lives:ef,alive:!0,coins:0,points:0,combo:1,gates:0,maxSpeed:0,camX:0,steerVis:0,tuckVis:0,shake:0,power:{magnet:0,rocket:0,shield:0,x2:0,jump:0},finished:!1,finishTime:null,place:0,boost:0,spin:0,trick:!1,nearMiss:0})),this.raceTime=0,this.finishedCount=0,this.firstFinishT=null,this.gateFlip=!1,this.finish.visible=!1,this.players.forEach(e=>e.trail.reset()),this.overT=0,this.overSent=!1,this.nextPowerAt=170,this.introT=0}get lead(){let t=0;for(let e of this.players)t=Math.max(t,e.dist);return t}get tail(){let t=1/0;for(let e of this.players)e.alive&&(t=Math.min(t,e.dist));return t===1/0?this.lead:t}score(t){return Math.floor(t.points)}startRun(t=this.players.length,e={}){this.mode=e.mode||"survival",this.trackDef=this.mode==="race"?e.track||uo[0]:null,this.rng=this.trackDef?rS(this.trackDef.seed):Math.random,t!==this.players.length&&this.setupPlayers(t),this.state="countdown",this.resetRun(),this.prefill()}idle(){this.mode="survival",this.trackDef=null,this.rng=Math.random,this.setupPlayers(1),this.resetRun(),this.prefill(),this.state="idle"}go(){this.state="play";for(let t of this.players)t.speed=10}obtain(t){let i=(this.pools[t]||=[]).pop();return i||(t==="gateR"||t==="gateB"?i=new Kt(U0(3.2,t==="gateR"?14826042:2846450),wa):t.startsWith("pw_")?i=H0(t.slice(3)):t==="boost"?(i=new Kt(B0,k0),i.renderOrder=2):i=new Kt(ni[t],wa),i.traverse(s=>{s.isMesh&&!t.startsWith("pw_")&&t!=="boost"&&(s.castShadow=Ta[t]!==void 0||t==="ramp"||t.startsWith("gate"))}),this.track.add(i)),i.visible=!0,i.rotation.set(0,0,0),i.scale.setScalar(1),i}spawn(t,e,i,s={}){if(t==="coin"){let a={type:t,x:e,s:i,y:s.y??1,mesh:null};return this.entities.push(a),a}let r=this.obtain(t),o={type:t,x:e,s:i,y:0,mesh:r,passed:[!1,!1],onRamp:[!1,!1],...s};return t==="coin"&&(o.y=s.y??1),t.startsWith("pw_")&&(o.y=1.3),t==="tree"&&(r.rotation.y=this.rr(0,6)),(t==="tree"||t==="snowman")&&r.scale.setScalar(this.rr(.95,1.15)),t==="rock"&&(r.rotation.y=this.rr(-.4,.4)),r.position.set(e,o.y,-i),this.entities.push(o),o}rr(t,e){return t+this.rng()*(e-t)}pk(t){return t[Math.floor(this.rng()*t.length)]}shuffle(t){for(let e=t.length-1;e>0;e--){let i=Math.floor(this.rng()*(e+1));[t[e],t[i]]=[t[i],t[e]]}return t}despawn(t){t.mesh&&(t.mesh.visible=!1,this.pools[t.type].push(t.mesh))}clearEntities(){for(let t of this.entities)this.despawn(t);this.entities=[]}spawnRow(t){let e=this.trackDef,i=Bn(e?e.diff*(.55+.45*t/e.len):t/2600,0,1),s=t<140&&this.state!=="idle";if(t>=this.nextPowerAt&&this.state!=="idle"&&e){this.nextPowerAt=t+this.rr(230,340);let u=this.pk([3.5,5.25,7]);for(let f of[-1,1]){for(let m=1;m<=3;m++)this.spawn("coin",f*u,t-m*3);this.spawn("pw_shield",f*u,t)}return 24}if(t>=this.nextPowerAt&&this.state!=="idle"){this.nextPowerAt=t+this.rr(260,420);let u=this.rng(),f="magnet";for(let[_,g]of cS)if(u-=g,u<=0){f=_;break}let m=this.pk(ho.slice(1,-1));for(let _=1;_<=3;_++)this.spawn("coin",m,t-_*3);return this.spawn("pw_"+f,m,t),24}let r=this.rng(),o=[["trees",.3],["rocks",.15],["log",t>150?.1:.02],["coins",.2],["gate",.12],["ramp",t>250?.07:0],["mix",.06+i*.12],["boost",t>100?.09:0]],a=o.reduce((u,f)=>u+f[1],0),c=0,h="coins";for(let[u,f]of o)if(c+=f/a,r<=c){h=u;break}s&&(h==="mix"||h==="log")&&(h="trees");let l=()=>{let u=Math.floor(this.rr(0,ho.length-1));return[u,u+1]},d=(u,f)=>{let m=l(),_=this.shuffle(ho.map((g,p)=>p).filter(g=>!m.includes(g))).slice(0,u);for(let g of _)this.spawn(this.pk(f),ho[g]+this.rr(-.8,.8),t+this.rr(-3,3));return m};switch(h){case"trees":{let u=s?1:1+Math.floor(this.rng()*(1.6+i*2.6)),f=d(Math.min(u,4),["tree","tree","snowman"]);if(this.rng()<.5)for(let m=0;m<3;m++)this.spawn("coin",ho[f[0]]+1.75,t+m*3);return ii(30,17,i)+this.rr(0,8)}case"rocks":return d(1+Math.floor(this.rng()*(1+i*2)),["rock"]),ii(26,15,i)+this.rr(0,6);case"log":{let u=this.pk([-7,-3.5,0,3.5,7]);return this.spawn("log",u,t),this.spawn("coin",u,t+.5,{y:2.2}),i>.3&&this.rng()<.6&&this.spawn("tree",u+(u>0?-6:6),t+this.rr(-2,2)),ii(28,17,i)+this.rr(0,6)}case"coins":{let u=6+Math.floor(this.rng()*4),f=this.rr(-8,8),m=this.rr(0,4),_=this.rr(0,6);for(let g=0;g<u;g++)this.spawn("coin",Bn(f+Math.sin(_+g*.55)*m,-11,11),t+g*3.2);return i>.2&&this.rng()<.5&&this.spawn("rock",Bn(f+this.rr(5,8)*(f>0?-1:1),-11,11),t+u*1.6),u*3.2+ii(20,12,i)}case"gate":{let u=this.rr(-7.5,7.5);return this.gateFlip=!this.gateFlip,this.spawn(this.gateFlip?"gateR":"gateB",u,t,{hw:3.2}),this.spawn("coin",u,t-2.5),i>.15&&this.spawn(this.pk(["tree","rock"]),Bn(u+(u>0?-1:1)*this.rr(6.5,9),-11.5,11.5),t+this.rr(-2,2)),ii(30,20,i)+this.rr(0,6)}case"ramp":{let u=this.rr(-6,6);this.spawn("ramp",u,t);for(let f=0;f<7;f++){let m=Te.L/2+3+f*3.3,_=m/22;this.spawn("coin",u,t+m,{y:1.2+Te.H+12*_-.5*Qd*_*_+1})}return 44+ii(14,6,i)}case"boost":{if(e){let u=this.pk([3.5,5.25,7]);this.spawn("boost",-u,t),this.spawn("boost",u,t);for(let f of[-1,1])for(let m=0;m<4;m++)this.spawn("coin",f*u,t+5+m*3.4)}else{let u=this.rr(-8,8);this.spawn("boost",u,t);for(let f=0;f<5;f++)this.spawn("coin",u,t+5+f*3.4);i>.25&&this.spawn(this.pk(["tree","rock"]),Bn(u+(u>0?-1:1)*this.rr(4,6),-11.5,11.5),t+22)}return 40+ii(10,4,i)}default:{let u=d(2+Math.floor(i*2),["tree","rock","snowman","rock"]);return this.spawn("coin",ho[u[1]],t+1,{y:1}),ii(30,18,i)+this.rr(0,6)}}}prefill(){this.clearEntities(),this.spawnCursor=this.lead+45,this.fillAhead()}fillAhead(){for(;this.spawnCursor<this.lead+eS;){if(this.trackDef&&this.spawnCursor>=this.trackDef.len-30){this.finish.position.set(0,0,-this.trackDef.len),this.finish.visible=!0,this.spawnCursor=1/0;break}this.spawnCursor+=this.spawnRow(this.spawnCursor)}}crash(t,e){if(t.power.shield>0){t.power.shield=0,t.invuln=1.2,this.emitSpray(t.x,1,t.dist,30,{spread:1.5,up:4,vs:t.speed*.5,color:8176895}),this.emit("shieldBreak",{pid:t.id});return}this.mode!=="race"&&t.lives--,t.crashT=1.3,t.tumble=0,t.combo=1,t.shake=.5;for(let i in t.power)t.power[i]=0;this.emitSpray(t.x,.3,t.dist,40,{spread:1.6,up:5,vs:t.speed*.4}),this.emit("crash",{pid:t.id,lives:t.lives}),this.mode!=="race"&&t.lives<=0&&(t.alive=!1,this.emit("out",{pid:t.id}))}gain(t,e){t.points+=e*(t.power.x2>0?2:1)}givePower(t,e){if(t.power[e]=vi[e].time,this.emit("power",{pid:t.id,type:e}),e==="rocket"){t.grounded=!1,t.vy=0,t.jumpBuf=0;let i=(t.speed*1.5+8)*vi.rocket.time,s=t.x;for(let r=25;r<i;r+=4.5)s=Bn(s+Qt(-1.2,1.2),-10,10),this.spawn("coin",s,t.dist+r,{y:W0+1})}}update(t,e=[]){this.time+=t;let i=this.state,s=i==="play"||i==="idle"||i==="over",r=this.players.length,o=this.lead,a=this.mode==="race";i==="play"&&a&&(this.raceTime+=t),i==="countdown"?this.introT+=t:i==="play"&&(this.introT=9),El.offset.y=(El.offset.y-t*2.2)%1;for(let l of this.players){let d=i==="idle"?this.autopilot(l):e[l.id]||{},u=Bn(d.steer||0,-1,1),f=Bn(d.tuck||0,0,1);d.jump&&(l.jumpBuf=.22),l.jumpBuf=Math.max(0,l.jumpBuf-t),(i!=="play"&&i!=="idle"||!l.alive)&&(u=0,f=0,l.jumpBuf=0);let m=l.power.rocket>0;if(l.crashT>0&&(l.crashT-=t,u=0,f=0,l.speed=Math.max(0,l.speed-28*t),l.tumble+=t*9,l.crashT<=0&&(l.tumble=0,l.alive?(l.speed=Math.max(l.speed,9),l.invuln=2):l.crashT=1e-4)),l.invuln=Math.max(0,l.invuln-t),l.boost=Math.max(0,l.boost-t),i==="play")for(let p in l.power)l.power[p]>0&&(l.power[p]=Math.max(0,l.power[p]-t),l.power[p]===0&&(this.emit("powerEnd",{pid:l.id,type:p}),p==="rocket"&&(l.invuln=1.5)));if(s&&l.alive){let p=17+Math.min(18,l.dist/110),M=i==="over"||l.crashT>0?0:p*(1+.45*f)-Math.abs(u)*4;m&&(M=p*1.5+8),l.boost>0&&(M=Math.max(M,p*1.45+6)),r>1&&o-l.dist>25&&!a&&(M*=1.1),l.finished&&(M=Math.min(M,8));let b=M>l.speed?4+f*3+(m?10:0)+(l.boost>0?14:0):7;l.speed+=Bn(M-l.speed,-b*t,b*t)}else l.alive||(l.speed=Math.max(0,l.speed-20*t));l.maxSpeed=Math.max(l.maxSpeed,l.speed);let _=u*(7+l.speed*.33);if(l.vx+=(_-l.vx)*Math.min(1,t*(l.grounded||m?8:2.5)),l.x+=l.vx*t,Math.abs(l.x)>Ea&&(l.x=Math.sign(l.x)*Ea,l.vx*=-.3,l.speed*=1-t*1.2,Math.random()<.5&&this.emitSpray(l.x,.1,l.dist,2,{vs:l.speed*.5})),r>1){let p=this.players[1-l.id];if(Math.abs(p.dist-l.dist)<1.2&&Math.abs(p.x-l.x)<.8&&Math.abs(p.y-l.y)<1){let M=(.8-Math.abs(p.x-l.x))*Math.sign(l.x-p.x||(l.id?1:-1));l.x+=M*.5,l.vx+=M*4}}l.prevDist=l.dist;let g=s?l.speed*t:0;if(l.dist+=g,i==="play"&&l.alive&&this.gain(l,g),a&&i==="play"&&!l.finished&&l.dist>=this.trackDef.len){let p=(l.dist-this.trackDef.len)/Math.max(1,l.speed);l.finished=!0,l.finishTime=Math.max(0,this.raceTime-p),l.place=++this.finishedCount,this.firstFinishT==null&&(this.firstFinishT=this.raceTime),this.emit("finish",{pid:l.id,time:l.finishTime,place:l.place});for(let M of[16738859,16763176,3129201,2846450,16734885,16777215])this.emitSpray(l.x,2,l.dist+9,12,{spread:2.4,up:6,vs:l.speed*.6,color:M})}if(l.grounded&&l.jumpBuf>0&&l.crashT<=0&&s&&!m&&(l.vy=sS*(l.power.jump>0?1.45:1),l.grounded=!1,l.jumpBuf=0,this.emit("jump",{pid:l.id})),this.interact(l,t,i),m)l.y+=(W0-l.y)*Math.min(1,t*3),l.vy=0,l.grounded=!1,Math.random()<.6&&this.emitSpray(l.x,l.y+.5,l.dist-.6,1,{spread:.3,up:.5,vs:l.speed*.2,color:16756784});else if(l.grounded)l.y=l.rampH;else{let p=l.power.jump>0?Qd*.8:Qd;l.vy-=p*t,l.y+=l.vy*t,l.y<=l.rampH&&(l.y=l.rampH,l.vy=0,l.grounded=!0,this.emitSpray(l.x,.1,l.dist,18,{spread:1.2,vs:l.speed*.6}),this.emit("land",{pid:l.id}),l.trick&&(l.trick=!1,l.spin>Math.PI*1.7&&i==="play"&&(this.gain(l,75),this.emit("trick",{pid:l.id}),this.emitSpray(l.x,.4,l.dist,26,{spread:1.4,up:4,vs:l.speed*.6,color:10217727})),l.spin=0))}l.air=l.grounded?Math.max(0,l.air-t*5):Math.min(1,l.air+t*4),l.trick&&!l.grounded&&(l.spin=Math.min(Math.PI*2,l.spin+t*Math.PI*2/.85)),l.grounded&&l.speed>5&&Math.random()<Math.abs(u)*1.2+f*.3&&this.emitSpray(l.x-Math.sign(u)*.3,.05,l.dist-.6,2,{spread:.6,up:2.5,vs:l.speed*.6}),l.trail.add(l.x,l.dist,l.grounded&&l.y<.05&&l.crashT<=0),l.steerVis=ii(l.steerVis,u,Math.min(1,t*10)),l.tuckVis=ii(l.tuckVis,f,Math.min(1,t*10)),this.updateSkier(l,t),this.updateCamera(l,t)}let c=this.tail;for(let l=this.entities.length-1;l>=0;l--){let d=this.entities[l];if(d.s<c-nS){this.despawn(d),this.entities.splice(l,1);continue}d.type.startsWith("pw_")&&(d.mesh.position.y=d.y+Math.sin(this.time*3+d.s)*.2,d.mesh.userData.ring.rotation.y+=t*2,d.mesh.userData.ring.rotation.x=Math.sin(this.time*2)*.5)}s&&this.fillAhead(),this.updateCoins();let h=0;for(let l of this.players)h=Math.max(h,l.dist-l.prevDist);this.updateParticles(t,h),i==="play"&&(a?this.players.every(d=>d.finished)||this.firstFinishT!=null&&this.raceTime-this.firstFinishT>30:this.players.every(d=>!d.alive))&&(this.state="over",this.overT=0),this.state==="over"&&(this.overT+=t,this.overT>1.4&&!this.overSent&&(this.overSent=!0,this.emit("over",this.players.map(l=>this.stats(l)))))}interact(t,e,i){let s=i==="play"&&t.alive,r=t.power.rocket>0;t.rampH=0;for(let o of this.entities){let a=o.s-t.dist;if(!(a>30||a<-8)){if(o.type==="coin"){if(o.taken)continue;if(t.power.magnet>0&&s&&a<20&&a>-1&&Math.abs(o.x-t.x)<8){let h=Math.min(1,e*7);o.x+=(t.x-o.x)*h,o.y+=(t.y+1-o.y)*h,o.s+=(t.dist-o.s)*h*.8}let c=o.s-t.dist;s&&Math.abs(c)<1&&Math.abs(o.x-t.x)<1.05&&Math.abs(o.y-(t.y+1))<1.3&&(o.taken=!0,t.coins++,this.gain(t,10),this.emitSpray(o.x,o.y,o.s,6,{spread:.5,up:2,vs:t.speed*.8,color:16765498}),this.emit("coin",{pid:t.id,coins:t.coins}))}else if(o.type.startsWith("pw_"))!o.taken&&s&&Math.abs(a)<1.3&&Math.abs(o.x-t.x)<1.4&&t.y<3.5&&(o.taken=!0,o.mesh.visible=!1,this.emitSpray(o.x,1.3,o.s,24,{spread:1,up:3,vs:t.speed*.7,color:new Ot(vi[o.type.slice(3)].color).getHex()}),this.givePower(t,o.type.slice(3)));else if(o.type==="gateR"||o.type==="gateB"){if(!o.passed[t.id]&&o.s>t.prevDist&&o.s<=t.dist&&s)if(o.passed[t.id]=!0,Math.abs(t.x-o.x)<o.hw&&!r){let c=50*t.combo;this.gain(t,c),t.gates++,this.emit("gate",{pid:t.id,pts:c*(t.power.x2>0?2:1),combo:t.combo}),t.combo=Math.min(10,t.combo+1)}else r||(t.combo=1,this.emit("gateMiss",{pid:t.id}))}else if(o.type==="boost")!o.used?.[t.id]&&Math.abs(a)<Sa.L/2&&Math.abs(o.x-t.x)<Sa.W/2+.2&&t.y<.6&&tS(i)&&t.alive&&((o.used||=[])[t.id]=!0,t.boost=1.8,t.speed+=6,t.shake=Math.max(t.shake,.15),this.emitSpray(t.x,.2,t.dist,20,{spread:.8,up:2,vs:t.speed*.9,color:8384767}),i==="play"&&this.emit("boost",{pid:t.id}));else if(o.type==="ramp"){let c=Math.abs(t.x-o.x)<Te.W/2;c&&a<=Te.L/2&&a>=-Te.L/2&&!r?(t.rampH=Math.max(t.rampH,Te.H*(Te.L/2-a)/Te.L),o.onRamp[t.id]=!0):o.onRamp[t.id]&&a<-Te.L/2?(o.onRamp[t.id]=!1,!r&&(t.grounded||t.y>.3)&&(t.vy=12+t.speed*.05,t.grounded=!1,t.y=Math.max(t.y,Te.H),t.trick=!0,t.spin=0,s&&(this.gain(t,25),this.emit("ramp",{pid:t.id})))):c||(o.onRamp[t.id]=!1)}else if(Ta[o.type]&&s&&t.crashT<=0&&!r&&!o.hitBy?.[t.id]){let c=Ta[o.type];(c.hw?Math.abs(a)<c.hd+.35&&Math.abs(o.x-t.x)<c.hw+.3:Math.abs(a)<c.r*.8+.3&&Math.abs(o.x-t.x)<c.r*o.mesh.scale.x+.3)?c.low&&t.y>c.h*.75?o.cleared?.[t.id]||((o.cleared||=[])[t.id]=!0,this.gain(t,10),this.emit("clear",{pid:t.id})):t.invuln<=0&&((o.hitBy||=[])[t.id]=!0,this.crash(t,o)):o.s>t.prevDist&&o.s<=t.dist&&!(o.near||=[])[t.id]&&t.y<.5&&t.invuln<=0&&(c.hw?Math.abs(o.x-t.x)-c.hw:Math.abs(o.x-t.x)-c.r*o.mesh.scale.x)<.75&&(o.near[t.id]=!0,this.gain(t,15),this.emit("nearMiss",{pid:t.id}))}}}}stats(t){return{pid:t.id,score:this.score(t),distance:Math.floor(t.dist),coins:t.coins,gates:t.gates,maxKmh:Math.round(t.maxSpeed*3.6),mode:this.mode,track:this.trackDef?.id,finished:t.finished,time:t.finishTime,place:t.place}}updateCoins(){let t=this._m||=new ue,e=this._q||=new _i,i=this._v||=new P,s=0;for(let r of this.entities)if(!(r.type!=="coin"||r.taken)){if(s>=400)break;e.setFromAxisAngle(oS,this.time*4+r.s*.3),i.set(r.x,r.y,-r.s),this.coinInst.setMatrixAt(s++,t.compose(i,e,aS))}this.coinInst.count=s,this.coinInst.instanceMatrix.needsUpdate=!0}autopilot(t){let e=Math.sin(this.time*.6)*.5-t.x/20;for(let i of this.entities){if(!Ta[i.type]&&i.type!=="ramp")continue;let s=i.s-t.dist;if(s>28||s<-1)continue;let r=(Ta[i.type]?.hw||1.2)+1.5;Math.abs(i.x-t.x)<r&&(e=i.x>t.x?-1:1)}return t.speed<14&&(t.speed=14),{steer:Bn(e,-1,1),tuck:.2,jump:!1}}updateSkier(t,e){let i=t.skier;i.root.position.set(t.x,t.y,-t.dist),i.root.rotation.z=-t.steerVis*.42,i.root.rotation.y=-t.steerVis*.3-t.vx*.01,i.body.rotation.x=t.crashT>0?-t.tumble:0,i.body.rotation.y=t.spin,i.body.position.y=t.crashT>0?Math.abs(Math.sin(t.tumble))*.6:0,!t.alive&&t.crashT<=.001&&(i.body.rotation.x=-Math.PI/2,i.body.position.y=.2),i.root.visible=!(t.invuln>0&&Math.floor(t.invuln*10)%2===0),i.pose({steer:t.steerVis,tuck:t.tuckVis,air:t.air,speed:t.speed,rocket:t.power.rocket>0,dt:e}),t.shieldMesh.visible=t.power.shield>0,t.shieldMesh.visible&&(t.shieldMesh.rotation.y+=e,t.shieldMesh.material.opacity=.6+Math.sin(this.time*6)*.15-(t.power.shield<3&&Math.sin(this.time*20)>0?.45:0)),i.shadow.position.set(t.x,.02,-t.dist+.1);let s=1/(1+t.y*.5);i.shadow.scale.set(.8*s,1.6*s,1)}updateCamera(t,e){let i=t.camera,s=this._cv||=new P,r=this._ct||=new P,o=this._cw||=new P;if(this.state==="idle"){let d=this.time*.22+.6,u=6.2+Math.sin(this.time*.17)*1.2;i.position.set(t.x+Math.sin(d)*u,1.7+Math.sin(this.time*.29)*.7+t.y,Math.cos(d)*u),i.lookAt(this.world.localToWorld(r.set(t.x,1+t.y,0)));let f=t.camera.aspect>1.15;f!==!!i.view?.enabled&&(f?i.setViewOffset(1e3,1e3/i.aspect,-230,0,1e3,1e3/i.aspect):i.clearViewOffset()),i.fov!==50&&(i.fov=50,i.updateProjectionMatrix());return}i.view?.enabled&&i.clearViewOffset(),t.camX=ii(t.camX,t.x*.75,Math.min(1,e*4));let a=Bn(t.speed/35,0,1.5),c=t.power.rocket>0?t.y*.7:t.y*.35;s.set(t.camX,4.3+c+a*.4,8.6+a*1.4-(t.boost>0?.8:0)),r.set(t.camX*.6+t.x*.4,1.1+t.y*.5,-8);let h=Bn(this.introT/2.1,0,1);if(h<1){let d=h*h*(3-2*h),u=this.players.length>1&&t.id===0?-1:1;o.set(t.x+u*3,17,24),s.lerpVectors(o,s,d),o.set(t.x,0,-26),r.lerpVectors(o,r,d)}i.position.copy(s),i.lookAt(this.world.localToWorld(r)),i.rotateZ(-t.steerVis*.05);let l=(t.baseFov||60)+a*10+(t.power.rocket>0?6:0)+(t.boost>0?12:0);Math.abs(i.fov-l)>.05&&(i.fov=ii(i.fov,l,Math.min(1,e*(t.boost>0?6:3))),i.updateProjectionMatrix()),t.shake>0&&(t.shake=Math.max(0,t.shake-e),i.position.x+=Qt(-1,1)*t.shake*.4,i.position.y+=Qt(-1,1)*t.shake*.4)}render(){let t=this.renderer,e=this.h||1,i=this.players.length;t.setScissorTest(i>1),this.players.forEach((s,r)=>{let o=this.views[r];if(!o)return;this.track.position.z=s.dist,this.forest.position.z=(s.dist%sr+sr)%sr,this.groundTex.offset.y=s.dist/10%1;let a=e-o.y-o.h;t.setViewport(o.x,a,o.w,o.h),t.setScissor(o.x,a,o.w,o.h),t.render(this.scene,s.camera)})}},tf=class{constructor(t=140){this.N=t,this.pts=[],this.pos=new Float32Array((t-1)*2*6*3);let e=new Be;e.setAttribute("position",new Pe(this.pos,3)),this.mesh=new Kt(e,new ln({color:11124700,transparent:!0,opacity:.5,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=1}reset(){this.pts=[],this.pos.fill(0),this.mesh.geometry.attributes.position.needsUpdate=!0}add(t,e,i){let s=this.pts[this.pts.length-1];if(s&&e-s.s<.7&&s.on===i)return;this.pts.push({x:t,s:e,on:i}),this.pts.length>this.N&&this.pts.shift();let r=this.pos;r.fill(0);let o=0,a=.055;for(let c=1;c<this.pts.length;c++){let h=this.pts[c-1],l=this.pts[c];if(!h.on||!l.on){o+=36;continue}for(let d of[-.17,.17]){let u=h.x+d,f=l.x+d,m=.015,_=[u-a,m,-h.s,u+a,m,-h.s,f+a,m,-l.s,u-a,m,-h.s,f+a,m,-l.s,f-a,m,-l.s];r.set(_,o),o+=18}}this.mesh.geometry.attributes.position.needsUpdate=!0}};var yo=typeof self<"u"?self:{};function t1(n,t){t:{for(var e=["CLOSURE_FLAGS"],i=yo,s=0;s<e.length;s++)if((i=i[e[s]])==null){e=null;break t}e=i}return(n=e&&e[n])!=null?n:t}function rr(){throw Error("Invalid UTF8")}function q0(n,t){return t=String.fromCharCode.apply(null,t),n==null?t:n+t}var Al,nf,lS=typeof TextDecoder<"u",hS,uS=typeof TextEncoder<"u";function e1(n){if(uS)n=(hS||=new TextEncoder).encode(n);else{let e=0,i=new Uint8Array(3*n.length);for(let s=0;s<n.length;s++){var t=n.charCodeAt(s);if(t<128)i[e++]=t;else{if(t<2048)i[e++]=t>>6|192;else{if(t>=55296&&t<=57343){if(t<=56319&&s<n.length){let r=n.charCodeAt(++s);if(r>=56320&&r<=57343){t=1024*(t-55296)+r-56320+65536,i[e++]=t>>18|240,i[e++]=t>>12&63|128,i[e++]=t>>6&63|128,i[e++]=63&t|128;continue}s--}t=65533}i[e++]=t>>12|224,i[e++]=t>>6&63|128}i[e++]=63&t|128}}n=e===i.length?i:i.subarray(0,e)}return n}function n1(n){yo.setTimeout((()=>{throw n}),0)}var df,dS=t1(610401301,!1),Y0=t1(748402147,!0);function $0(){var n=yo.navigator;return n&&(n=n.userAgent)?n:""}var Z0=yo.navigator;function Xl(n){return Xl[" "](n),n}df=Z0&&Z0.userAgentData||null,Xl[" "]=function(){};var i1={},Ca=null;function fS(n){let t=n.length,e=3*t/4;e%3?e=Math.floor(e):"=.".indexOf(n[t-1])!=-1&&(e="=.".indexOf(n[t-2])!=-1?e-2:e-1);let i=new Uint8Array(e),s=0;return(function(r,o){function a(h){for(;c<r.length;){let l=r.charAt(c++),d=Ca[l];if(d!=null)return d;if(!/^[\s\xa0]*$/.test(l))throw Error("Unknown base64 encoding at char: "+l)}return h}s1();let c=0;for(;;){let h=a(-1),l=a(0),d=a(64),u=a(64);if(u===64&&h===-1)break;o(h<<2|l>>4),d!=64&&(o(l<<4&240|d>>2),u!=64&&o(d<<6&192|u))}})(n,(function(r){i[s++]=r})),s!==e?i.subarray(0,s):i}function s1(){if(!Ca){Ca={};var n="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789".split(""),t=["+/=","+/","-_=","-_.","-_"];for(let e=0;e<5;e++){let i=n.concat(t[e].split(""));i1[e]=i;for(let s=0;s<i.length;s++){let r=i[s];Ca[r]===void 0&&(Ca[r]=s)}}}}var pS=typeof Uint8Array<"u",r1=!(!(dS&&df&&df.brands.length>0)&&($0().indexOf("Trident")!=-1||$0().indexOf("MSIE")!=-1))&&typeof btoa=="function",J0=/[-_.]/g,mS={"-":"+",_:"/",".":"="};function gS(n){return mS[n]||""}function o1(n){if(!r1)return fS(n);n=J0.test(n)?n.replace(J0,gS):n,n=atob(n);let t=new Uint8Array(n.length);for(let e=0;e<n.length;e++)t[e]=n.charCodeAt(e);return t}function Lf(n){return pS&&n!=null&&n instanceof Uint8Array}var xo={};function pr(){return _S||=new ki(null,xo)}function Df(n){a1(xo);var t=n.g;return(t=t==null||Lf(t)?t:typeof t=="string"?o1(t):null)==null?t:n.g=t}var ki=class{h(){return new Uint8Array(Df(this)||0)}constructor(n,t){if(a1(t),this.g=n,n!=null&&n.length===0)throw Error("ByteString should be constructed with non-empty values")}},_S,yS;function a1(n){if(n!==xo)throw Error("illegal external caller")}function c1(n,t){n.__closure__error__context__984382||(n.__closure__error__context__984382={}),n.__closure__error__context__984382.severity=t}function ff(n){return c1(n=Error(n),"warning"),n}function vo(n,t){if(n!=null){var e=yS??={},i=e[n]||0;i>=t||(e[n]=i+1,c1(n=Error(),"incident"),n1(n))}}function Io(){return typeof BigInt=="function"}var Po=typeof Symbol=="function"&&typeof Symbol()=="symbol";function Hi(n,t,e=!1){return typeof Symbol=="function"&&typeof Symbol()=="symbol"?e&&Symbol.for&&n?Symbol.for(n):n!=null?Symbol(n):Symbol():t}var xS=Hi("jas",void 0,!0),j0=Hi(void 0,"0di"),Aa=Hi(void 0,"1oa"),Vn=Hi(void 0,Symbol()),vS=Hi(void 0,"0ub"),MS=Hi(void 0,"0ubs"),pf=Hi(void 0,"0ubsb"),bS=Hi(void 0,"0actk"),Mo=Hi("m_m","Pa",!0),K0=Hi(),l1={Ga:{value:0,configurable:!0,writable:!0,enumerable:!1}},h1=Object.defineProperties,Ct=Po?xS:"Ga",_r,Q0=[];function Ha(n,t){Po||Ct in n||h1(n,l1),n[Ct]|=t}function nn(n,t){Po||Ct in n||h1(n,l1),n[Ct]=t}function Va(n){return Ha(n,34),n}function Fa(n){return Ha(n,8192),n}nn(Q0,7),_r=Object.freeze(Q0);var bo={};function Wn(n,t){return t===void 0?n.h!==mr&&!!(2&(0|n.v[Ct])):!!(2&t)&&n.h!==mr}var mr={};function Uf(n,t){if(n!=null){if(typeof n=="string")n=n?new ki(n,xo):pr();else if(n.constructor!==ki)if(Lf(n))n=n.length?new ki(new Uint8Array(n),xo):pr();else{if(!t)throw Error();n=void 0}}return n}var Ol=class{constructor(t,e,i){this.g=t,this.h=e,this.l=i}next(){let t=this.g.next();return t.done||(t.value=this.h.call(this.l,t.value)),t}[Symbol.iterator](){return this}},SS=Object.freeze({});function u1(n,t,e){let i=128&t?0:-1,s=n.length;var r;(r=!!s)&&(r=(r=n[s-1])!=null&&typeof r=="object"&&r.constructor===Object);let o=s+(r?-1:0);for(t=128&t?1:0;t<o;t++)e(t-i,n[t]);if(r){n=n[s-1];for(let a in n)!isNaN(a)&&e(+a,n[a])}}var d1={};function Lo(n){return 128&n?d1:void 0}function ql(n){return n.Na=!0,n}var wS=ql((n=>typeof n=="number")),tg=ql((n=>typeof n=="string")),ES=ql((n=>typeof n=="boolean")),Yl=typeof yo.BigInt=="function"&&typeof yo.BigInt(0)=="bigint";function Gn(n){var t=n;if(tg(t)){if(!/^\s*(?:-?[1-9]\d*|0)?\s*$/.test(t))throw Error(String(t))}else if(wS(t)&&!Number.isSafeInteger(t))throw Error(String(t));return Yl?BigInt(n):n=ES(n)?n?"1":"0":tg(n)?n.trim()||"0":String(n)}var mf=ql((n=>Yl?n>=AS&&n<=CS:n[0]==="-"?eg(n,TS):eg(n,RS))),TS=Number.MIN_SAFE_INTEGER.toString(),AS=Yl?BigInt(Number.MIN_SAFE_INTEGER):void 0,RS=Number.MAX_SAFE_INTEGER.toString(),CS=Yl?BigInt(Number.MAX_SAFE_INTEGER):void 0;function eg(n,t){if(n.length>t.length)return!1;if(n.length<t.length||n===t)return!0;for(let e=0;e<n.length;e++){let i=n[e],s=t[e];if(i>s)return!1;if(i<s)return!0}}var IS=typeof Uint8Array.prototype.slice=="function",PS,Le=0,Xe=0;function ng(n){let t=n>>>0;Le=t,Xe=(n-t)/4294967296>>>0}function So(n){if(n<0){ng(-n);let[t,e]=Of(Le,Xe);Le=t>>>0,Xe=e>>>0}else ng(n)}function Nf(n){let t=PS||=new DataView(new ArrayBuffer(8));t.setFloat32(0,+n,!0),Xe=0,Le=t.getUint32(0,!0)}function f1(n,t){let e=4294967296*t+(n>>>0);return Number.isSafeInteger(e)?e:Oa(n,t)}function LS(n,t){return Gn(Io()?BigInt.asUintN(64,(BigInt(t>>>0)<<BigInt(32))+BigInt(n>>>0)):Oa(n,t))}function p1(n,t){return Io()?Gn(BigInt.asIntN(64,(BigInt.asUintN(32,BigInt(t))<<BigInt(32))+BigInt.asUintN(32,BigInt(n)))):Gn(Ff(n,t))}function Oa(n,t){if(n>>>=0,(t>>>=0)<=2097151)var e=""+(4294967296*t+n);else Io()?e=""+(BigInt(t)<<BigInt(32)|BigInt(n)):(n=(16777215&n)+6777216*(e=16777215&(n>>>24|t<<8))+6710656*(t=t>>16&65535),e+=8147497*t,t*=2,n>=1e7&&(e+=n/1e7>>>0,n%=1e7),e>=1e7&&(t+=e/1e7>>>0,e%=1e7),e=t+ig(e)+ig(n));return e}function ig(n){return n=String(n),"0000000".slice(n.length)+n}function Ff(n,t){if(2147483648&t)if(Io())n=""+(BigInt(0|t)<<BigInt(32)|BigInt(n>>>0));else{let[e,i]=Of(n,t);n="-"+Oa(e,i)}else n=Oa(n,t);return n}function $l(n){if(n.length<16)So(Number(n));else if(Io())n=BigInt(n),Le=Number(n&BigInt(4294967295))>>>0,Xe=Number(n>>BigInt(32)&BigInt(4294967295));else{let t=+(n[0]==="-");Xe=Le=0;let e=n.length;for(let i=t,s=(e-t)%6+t;s<=e;i=s,s+=6){let r=Number(n.slice(i,s));Xe*=1e6,Le=1e6*Le+r,Le>=4294967296&&(Xe+=Math.trunc(Le/4294967296),Xe>>>=0,Le>>>=0)}if(t){let[i,s]=Of(Le,Xe);Le=i,Xe=s}}}function Of(n,t){return t=~t,n?n=1+~n:t+=1,[n,t]}function Mi(n){return Array.prototype.slice.call(n)}var Ga=typeof BigInt=="function"?BigInt.asIntN:void 0,DS=typeof BigInt=="function"?BigInt.asUintN:void 0,gr=Number.isSafeInteger,Zl=Number.isFinite,wo=Math.trunc,US=Gn(0);function Ia(n){if(n!=null&&typeof n!="number")throw Error(`Value of float/double field must be a number, found ${typeof n}: ${n}`);return n}function Bi(n){return n==null||typeof n=="number"?n:n==="NaN"||n==="Infinity"||n==="-Infinity"?Number(n):void 0}function Ba(n){if(n!=null&&typeof n!="boolean"){var t=typeof n;throw Error(`Expected boolean but got ${t!="object"?t:n?Array.isArray(n)?"array":t:"null"}: ${n}`)}return n}function m1(n){return n==null||typeof n=="boolean"?n:typeof n=="number"?!!n:void 0}var NS=/^-?([1-9][0-9]*|0)(\.[0-9]+)?$/;function Wa(n){switch(typeof n){case"bigint":return!0;case"number":return Zl(n);case"string":return NS.test(n);default:return!1}}function Do(n){if(n==null)return n;if(typeof n=="string"&&n)n=+n;else if(typeof n!="number")return;return Zl(n)?0|n:void 0}function g1(n){if(n==null)return n;if(typeof n=="string"&&n)n=+n;else if(typeof n!="number")return;return Zl(n)?n>>>0:void 0}function _1(n){let t=n.length;return(n[0]==="-"?t<20||t===20&&n<="-9223372036854775808":t<19||t===19&&n<="9223372036854775807")?n:($l(n),Ff(Le,Xe))}function Bf(n){if(n=wo(n),!gr(n)){So(n);var t=Le,e=Xe;(n=2147483648&e)&&(e=~e>>>0,(t=1+~t>>>0)==0&&(e=e+1>>>0)),n=typeof(t=f1(t,e))=="number"?n?-t:t:n?"-"+t:t}return n}function y1(n){var t=wo(Number(n));return gr(t)?String(t):((t=n.indexOf("."))!==-1&&(n=n.substring(0,t)),_1(n))}function x1(n){var t=wo(Number(n));return gr(t)?Gn(t):((t=n.indexOf("."))!==-1&&(n=n.substring(0,t)),Io()?Gn(Ga(64,BigInt(n))):Gn(_1(n)))}function v1(n){return gr(n)?n=Gn(Bf(n)):(n=wo(n),gr(n)?n=String(n):(So(n),n=Ff(Le,Xe)),n=Gn(n)),n}function Bl(n){let t=typeof n;return n==null?n:t==="bigint"?Gn(Ga(64,n)):Wa(n)?t==="string"?x1(n):v1(n):void 0}function M1(n){if(typeof n!="string")throw Error();return n}function Xa(n){if(n!=null&&typeof n!="string")throw Error();return n}function un(n){return n==null||typeof n=="string"?n:void 0}function kf(n,t,e,i){return n!=null&&n[Mo]===bo?n:Array.isArray(n)?((i=(e=0|n[Ct])|32&i|2&i)!==e&&nn(n,i),new t(n)):(e?2&i?((n=t[j0])||(Va((n=new t).v),n=t[j0]=n),t=n):t=new t:t=void 0,t)}function FS(n,t,e){if(t)t:{if(!Wa(t=n))throw ff("int64");switch(typeof t){case"string":t=x1(t);break t;case"bigint":t=Gn(Ga(64,t));break t;default:t=v1(t)}}else t=Bl(n);return(n=t)==null?e?US:void 0:n}var OS={},BS=(function(){try{return Xl(new class extends Map{constructor(){super()}}),!1}catch{return!0}})(),La=class{constructor(){this.g=new Map}get(t){return this.g.get(t)}set(t,e){return this.g.set(t,e),this.size=this.g.size,this}delete(t){return t=this.g.delete(t),this.size=this.g.size,t}clear(){this.g.clear(),this.size=this.g.size}has(t){return this.g.has(t)}entries(){return this.g.entries()}keys(){return this.g.keys()}values(){return this.g.values()}forEach(t,e){return this.g.forEach(t,e)}[Symbol.iterator](){return this.entries()}},kS=BS?(Object.setPrototypeOf(La.prototype,Map.prototype),Object.defineProperties(La.prototype,{size:{value:0,configurable:!0,enumerable:!0,writable:!0}}),La):class extends Map{constructor(){super()}};function sg(n){return n}function sf(n){if(2&n.J)throw Error("Cannot mutate an immutable Map")}var fs=class extends kS{constructor(n,t,e=sg,i=sg){super(),this.J=0|n[Ct],this.K=t,this.S=e,this.fa=this.K?zS:i;for(let s=0;s<n.length;s++){let r=n[s],o=e(r[0],!1,!0),a=r[1];t?a===void 0&&(a=null):a=i(r[1],!1,!0,void 0,void 0,this.J),super.set(o,a)}}V(n){return Fa(Array.from(super.entries(),n))}clear(){sf(this),super.clear()}delete(n){return sf(this),super.delete(this.S(n,!0,!1))}entries(){if(this.K){var n=super.keys();n=new Ol(n,HS,this)}else n=super.entries();return n}values(){if(this.K){var n=super.keys();n=new Ol(n,fs.prototype.get,this)}else n=super.values();return n}forEach(n,t){this.K?super.forEach(((e,i,s)=>{n.call(t,s.get(i),i,s)})):super.forEach(n,t)}set(n,t){return sf(this),(n=this.S(n,!0,!1))==null?this:t==null?(super.delete(n),this):super.set(n,this.fa(t,!0,!0,this.K,!1,this.J))}Ma(n){let t=this.S(n[0],!1,!0);n=n[1],n=this.K?n===void 0?null:n:this.fa(n,!1,!0,void 0,!1,this.J),super.set(t,n)}has(n){return super.has(this.S(n,!1,!1))}get(n){n=this.S(n,!1,!1);let t=super.get(n);if(t!==void 0){var e=this.K;return e?((e=this.fa(t,!1,!0,e,this.ra,this.J))!==t&&super.set(n,e),e):t}}[Symbol.iterator](){return this.entries()}};function zS(n,t,e,i,s,r){return n=kf(n,i,e,r),s&&(n=Hf(n)),n}function HS(n){return[n,this.get(n)]}var VS;function rg(){return VS||=new fs(Va([]),void 0,void 0,void 0,OS)}function Jl(n){return Vn?n[Vn]:void 0}function kl(n,t){for(let e in n)!isNaN(e)&&t(n,+e,n[e])}fs.prototype.toJSON=void 0;var gf=class{},GS={Ka:!0};function WS(n,t){t<100||vo(MS,1)}function jl(n,t,e,i){let s=i!==void 0;i=!!i;var r,o=Vn;!s&&Po&&o&&(r=n[o])&&kl(r,WS),o=[];var a=n.length;let c;r=4294967295;let h=!1,l=!!(64&t),d=l?128&t?0:-1:void 0;1&t||(c=a&&n[a-1],c!=null&&typeof c=="object"&&c.constructor===Object?r=--a:c=void 0,!l||128&t||s||(h=!0,r=r-d+d)),t=void 0;for(var u=0;u<a;u++){let f=n[u];if(f!=null&&(f=e(f,i))!=null)if(l&&u>=r){let m=u-d;(t??={})[m]=f}else o[u]=f}if(c)for(let f in c){if((a=c[f])==null||(a=e(a,i))==null)continue;let m;u=+f,l&&!Number.isNaN(u)&&(m=u+d)<r?o[m]=a:(t??={})[f]=a}return t&&(h?o.push(t):o[r]=t),s&&Vn&&(n=Jl(n))&&n instanceof gf&&(o[Vn]=(function(f){let m=new gf;return kl(f,((_,g,p)=>{m[g]=Mi(p)})),m.da=f.da,m})(n)),o}function XS(n){return n[0]=ka(n[0]),n[1]=ka(n[1]),n}function ka(n){switch(typeof n){case"number":return Number.isFinite(n)?n:""+n;case"bigint":return mf(n)?Number(n):""+n;case"boolean":return n?1:0;case"object":if(Array.isArray(n)){var t=0|n[Ct];return n.length===0&&1&t?void 0:jl(n,t,ka)}if(n!=null&&n[Mo]===bo)return b1(n);if(n instanceof ki){if((t=n.g)==null)n="";else if(typeof t=="string")n=t;else{if(r1){for(var e="",i=0,s=t.length-10240;i<s;)e+=String.fromCharCode.apply(null,t.subarray(i,i+=10240));e+=String.fromCharCode.apply(null,i?t.subarray(i):t),t=btoa(e)}else{e===void 0&&(e=0),s1(),e=i1[e],i=Array(Math.floor(t.length/3)),s=e[64]||"";let h=0,l=0;for(;h<t.length-2;h+=3){var r=t[h],o=t[h+1],a=t[h+2],c=e[r>>2];r=e[(3&r)<<4|o>>4],o=e[(15&o)<<2|a>>6],a=e[63&a],i[l++]=c+r+o+a}switch(c=0,a=s,t.length-h){case 2:a=e[(15&(c=t[h+1]))<<2]||s;case 1:t=t[h],i[l]=e[t>>2]+e[(3&t)<<4|c>>4]+a+s}t=i.join("")}n=n.g=t}return n}return n instanceof fs?n=n.size!==0?n.V(XS):void 0:void 0}return n}var qS,YS;function b1(n){return jl(n=n.v,0|n[Ct],ka)}function lr(n,t){return S1(n,t[0],t[1])}function S1(n,t,e,i=0){if(n==null){var s=32;e?(n=[e],s|=128):n=[],t&&(s=-16760833&s|(1023&t)<<14)}else{if(!Array.isArray(n))throw Error("narr");if(s=0|n[Ct],Y0&&1&s)throw Error("rfarr");if(2048&s&&!(2&s)&&(function(){if(Y0)throw Error("carr");vo(bS,5)})(),256&s)throw Error("farr");if(64&s)return(s|i)!==s&&nn(n,s|i),n;if(e&&(s|=128,e!==n[0]))throw Error("mid");t:{s|=64;var r=(e=n).length;if(r){var o=r-1;let c=e[o];if(c!=null&&typeof c=="object"&&c.constructor===Object){if((o-=t=128&s?0:-1)>=1024)throw Error("pvtlmt");for(var a in c)(r=+a)<o&&(e[r+t]=c[a],delete c[a]);s=-16760833&s|(1023&o)<<14;break t}}if(t){if((a=Math.max(t,r-(128&s?0:-1)))>1024)throw Error("spvt");s=-16760833&s|(1023&a)<<14}}}return nn(n,64|s|i),n}function $S(n,t){if(typeof n!="object")return n;if(Array.isArray(n)){var e=0|n[Ct];return n.length===0&&1&e?void 0:og(n,e,t)}if(n!=null&&n[Mo]===bo)return ag(n);if(n instanceof fs){if(2&(t=n.J))return n;if(!n.size)return;if(e=Va(n.V()),n.K)for(n=0;n<e.length;n++){let i=e[n],s=i[1];s=s==null||typeof s!="object"?void 0:s!=null&&s[Mo]===bo?ag(s):Array.isArray(s)?og(s,0|s[Ct],!!(32&t)):void 0,i[1]=s}return e}return n instanceof ki?n:void 0}function og(n,t,e){return 2&t||(!e||4096&t||16&t?n=Uo(n,t,!1,e&&!(16&t)):(Ha(n,34),4&t&&Object.freeze(n))),n}function zf(n,t,e){return n=new n.constructor(t),e&&(n.h=mr),n.m=mr,n}function ag(n){let t=n.v,e=0|t[Ct];return Wn(n,e)?n:Vf(n,t,e)?zf(n,t):Uo(t,e)}function Uo(n,t,e,i){return i??=!!(34&t),n=jl(n,t,$S,i),i=32,e&&(i|=2),nn(n,t=16769217&t|i),n}function Hf(n){let t=n.v,e=0|t[Ct];return Wn(n,e)?Vf(n,t,e)?zf(n,t,!0):new n.constructor(Uo(t,e,!1)):n}function No(n){if(n.h!==mr)return!1;var t=n.v;return Ha(t=Uo(t,0|t[Ct]),2048),n.v=t,n.h=void 0,n.m=void 0,!0}function Fo(n){if(!No(n)&&Wn(n,0|n.v[Ct]))throw Error()}function yr(n,t){t===void 0&&(t=0|n[Ct]),32&t&&!(4096&t)&&nn(n,4096|t)}function Vf(n,t,e){return!!(2&e)||!(!(32&e)||4096&e)&&(nn(t,2|e),n.h=mr,!0)}var w1=Gn(0),Ls={};function De(n,t,e,i,s){if((t=ps(n.v,t,e,s))!==null||i&&n.m!==mr)return t}function ps(n,t,e,i){if(t===-1)return null;let s=t+(e?0:-1),r=n.length-1,o,a;if(!(r<1+(e?0:-1))){if(s>=r)if(o=n[r],o!=null&&typeof o=="object"&&o.constructor===Object)e=o[t],a=!0;else{if(s!==r)return;e=o}else e=n[s];if(i&&e!=null){if((i=i(e))==null)return i;if(!Object.is(i,e))return a?o[t]=i:n[s]=i,i}return e}}function _e(n,t,e,i){Fo(n),tn(n=n.v,0|n[Ct],t,e,i)}function tn(n,t,e,i,s){let r=e+(s?0:-1);var o=n.length-1;if(o>=1+(s?0:-1)&&r>=o){let a=n[o];if(a!=null&&typeof a=="object"&&a.constructor===Object)return a[e]=i,t}return r<=o?(n[r]=i,t):(i!==void 0&&(e>=(o=(t??=0|n[Ct])>>14&1023||536870912)?i!=null&&(n[o+(s?0:-1)]={[e]:i}):n[r]=i),t)}function ar(){return SS===void 0?2:4}function cr(n,t,e,i,s){let r=n.v,o=0|r[Ct];i=Wn(n,o)?1:i,s=!!s||i===3,i===2&&No(n)&&(r=n.v,o=0|r[Ct]);let a=(n=Gf(r,t))===_r?7:0|n[Ct],c=Wf(a,o);var h=!(4&c);if(h){4&c&&(n=Mi(n),a=0,c=ur(c,o),o=tn(r,o,t,n));let l=0,d=0;for(;l<n.length;l++){let u=e(n[l]);u!=null&&(n[d++]=u)}d<l&&(n.length=d),e=-513&(4|c),c=e&=-1025,c&=-4097}return c!==a&&(nn(n,c),2&c&&Object.freeze(n)),E1(n,c,r,o,t,i,h,s)}function E1(n,t,e,i,s,r,o,a){let c=t;return r===1||r===4&&(2&t||!(16&t)&&32&i)?hr(t)||((t|=!n.length||o&&!(4096&t)||32&i&&!(4096&t||16&t)?2:256)!==c&&nn(n,t),Object.freeze(n)):(r===2&&hr(t)&&(n=Mi(n),c=0,t=ur(t,i),i=tn(e,i,s,n)),hr(t)||(a||(t|=16),t!==c&&nn(n,t))),2&t||!(4096&t||16&t)||yr(e,i),n}function Gf(n,t,e){return n=ps(n,t,e),Array.isArray(n)?n:_r}function Wf(n,t){return 2&t&&(n|=2),1|n}function hr(n){return!!(2&n)&&!!(4&n)||!!(256&n)}function T1(n){return Uf(n,!0)}function A1(n){n=Mi(n);for(let t=0;t<n.length;t++){let e=n[t]=Mi(n[t]);Array.isArray(e[1])&&(e[1]=Va(e[1]))}return Fa(n)}function Us(n,t,e,i){Fo(n),tn(n=n.v,0|n[Ct],t,(i==="0"?Number(e)===0:e===i)?void 0:e)}function Oo(n,t,e){if(2&t)throw Error();let i=Lo(t),s=Gf(n,e,i),r=s===_r?7:0|s[Ct],o=Wf(r,t);return(2&o||hr(o)||16&o)&&(o===r||hr(o)||nn(s,o),s=Mi(s),r=0,o=ur(o,t),tn(n,t,e,s,i)),o&=-13,o!==r&&nn(s,o),s}function rf(n,t){var e=y_;return qf(Xf(n=n.v),n,void 0,e)===t?t:-1}function Xf(n){if(Po)return n[Aa]??(n[Aa]=new Map);if(Aa in n)return n[Aa];let t=new Map;return Object.defineProperty(n,Aa,{value:t}),t}function R1(n,t,e,i,s){let r=Xf(n),o=qf(r,n,t,e,s);return o!==i&&(o&&(t=tn(n,t,o,void 0,s)),r.set(e,i)),t}function qf(n,t,e,i,s){let r=n.get(i);if(r!=null)return r;r=0;for(let o=0;o<i.length;o++){let a=i[o];ps(t,a,s)!=null&&(r!==0&&(e=tn(t,e,r,void 0,s)),r=a)}return n.set(i,r),r}function Yf(n,t,e){let i=0|n[Ct],s=Lo(i),r=ps(n,e,s),o;if(r!=null&&r[Mo]===bo){if(!Wn(r))return No(r),r.v;o=r.v}else Array.isArray(r)&&(o=r);if(o){let a=0|o[Ct];2&a&&(o=Uo(o,a))}return o=lr(o,t),o!==r&&tn(n,i,e,o,s),o}function C1(n,t,e,i,s){let r=!1;if((i=ps(n,i,s,(o=>{let a=kf(o,e,!1,t);return r=a!==o&&a!=null,a})))!=null)return r&&!Wn(i)&&yr(n,t),i}function ae(n,t,e,i){let s=n.v,r=0|s[Ct];if((t=C1(s,r,t,e,i))==null)return t;if(r=0|s[Ct],!Wn(n,r)){let o=Hf(t);o!==t&&(No(n)&&(s=n.v,r=0|s[Ct]),r=tn(s,r,e,t=o,i),yr(s,r))}return t}function I1(n,t,e,i,s,r,o,a){var c=Wn(n,e);r=c?1:r,o=!!o||r===3,c=a&&!c,(r===2||c)&&No(n)&&(e=0|(t=n.v)[Ct]);var h=(n=Gf(t,s))===_r?7:0|n[Ct],l=Wf(h,e);if(a=!(4&l)){var d=n,u=e;let f=!!(2&l);f&&(u|=2);let m=!f,_=!0,g=0,p=0;for(;g<d.length;g++){let M=kf(d[g],i,!1,u);if(M instanceof i){if(!f){let b=Wn(M);m&&=!b,_&&=b}d[p++]=M}}p<g&&(d.length=p),l|=4,l=_?-4097&l:4096|l,l=m?8|l:-9&l}if(l!==h&&(nn(n,l),2&l&&Object.freeze(n)),c&&!(8&l||!n.length&&(r===1||r===4&&(2&l||!(16&l)&&32&e)))){for(hr(l)&&(n=Mi(n),l=ur(l,e),e=tn(t,e,s,n)),i=n,c=l,h=0;h<i.length;h++)(d=i[h])!==(l=Hf(d))&&(i[h]=l);c|=8,nn(n,l=c=i.length?4096|c:-4097&c)}return E1(n,l,t,e,s,r,a,o)}function ms(n,t,e){let i=n.v;return I1(n,i,0|i[Ct],t,e,ar(),!1,!0)}function P1(n){return n==null&&(n=void 0),n}function Bt(n,t,e,i,s){return _e(n,e,i=P1(i),s),i&&!Wn(i)&&yr(n.v),n}function Da(n,t,e,i){t:{var s=i=P1(i);Fo(n);let r=n.v,o=0|r[Ct];if(s==null){let a=Xf(r);if(qf(a,r,o,e)!==t)break t;a.set(e,0)}else o=R1(r,o,e,t);tn(r,o,t,s)}i&&!Wn(i)&&yr(n.v)}function ur(n,t){return-273&(2&t?2|n:-3&n)}function $f(n,t,e,i){var s=i;Fo(n),n=I1(n,i=n.v,0|i[Ct],e,t,2,!0),s=s??new e,n.push(s),t=e=n===_r?7:0|n[Ct],(s=Wn(s))?(e&=-9,n.length===1&&(e&=-4097)):e|=4096,e!==t&&nn(n,e),s||yr(i)}function ai(n,t,e){return Do(De(n,t,void 0,e))}function He(n,t){return De(n,t,void 0,void 0,Bi)??0}function gs(n,t,e){if(e!=null){if(typeof e!="number"||!Zl(e))throw ff("int32");e|=0}_e(n,t,e)}function Nt(n,t,e){_e(n,t,Ia(e))}function Xn(n,t,e){Us(n,t,Xa(e),"")}function zl(n,t,e){{Fo(n);let o=n.v,a=0|o[Ct];if(e==null)tn(o,a,t);else{var i=n=e===_r?7:0|e[Ct],s=hr(n),r=s||Object.isFrozen(e);for(s||(n=0),r||(e=Mi(e),i=0,n=ur(n,a),r=!1),n|=5,n|=(4&n?512&n?512:1024&n?1024:0:void 0)??1024,s=0;s<e.length;s++){let c=e[s],h=M1(c);Object.is(c,h)||(r&&(e=Mi(e),i=0,n=ur(n,a),r=!1),e[s]=h)}n!==i&&(r&&(e=Mi(e),n=ur(n,a)),nn(e,n)),tn(o,a,t,e)}}}function Kl(n,t,e){Fo(n),cr(n,t,un,2,!0).push(M1(e))}var fo=class{constructor(n,t,e){if(this.buffer=n,e&&!t)throw Error();this.g=t}};function Zf(n,t){if(typeof n=="string")return new fo(o1(n),t);if(Array.isArray(n))return new fo(new Uint8Array(n),t);if(n.constructor===Uint8Array)return new fo(n,!1);if(n.constructor===ArrayBuffer)return n=new Uint8Array(n),new fo(n,!1);if(n.constructor===ki)return t=Df(n)||new Uint8Array(0),new fo(t,!0,n);if(n instanceof Uint8Array)return n=n.constructor===Uint8Array?n:new Uint8Array(n.buffer,n.byteOffset,n.byteLength),new fo(n,!1);throw Error()}function Jf(n,t){let e,i=0,s=0,r=0,o=n.h,a=n.g;do e=o[a++],i|=(127&e)<<r,r+=7;while(r<32&&128&e);if(r>32)for(s|=(127&e)>>4,r=3;r<32&&128&e;r+=7)e=o[a++],s|=(127&e)<<r;if(dr(n,a),!(128&e))return t(i>>>0,s>>>0);throw Error()}function jf(n){let t=0,e=n.g,i=e+10,s=n.h;for(;e<i;){let r=s[e++];if(t|=r,(128&r)==0)return dr(n,e),!!(127&t)}throw Error()}function Fs(n){let t=n.h,e=n.g,i=t[e++],s=127&i;if(128&i&&(i=t[e++],s|=(127&i)<<7,128&i&&(i=t[e++],s|=(127&i)<<14,128&i&&(i=t[e++],s|=(127&i)<<21,128&i&&(i=t[e++],s|=i<<28,128&i&&128&t[e++]&&128&t[e++]&&128&t[e++]&&128&t[e++]&&128&t[e++])))))throw Error();return dr(n,e),s}function zi(n){return Fs(n)>>>0}function Hl(n){var t=n.h;let e=n.g;var i=t[e],s=t[e+1];let r=t[e+2];return t=t[e+3],dr(n,n.g+4),n=2*((s=(i<<0|s<<8|r<<16|t<<24)>>>0)>>31)+1,i=s>>>23&255,s&=8388607,i==255?s?NaN:n*(1/0):i==0?1401298464324817e-60*n*s:n*Math.pow(2,i-150)*(s+8388608)}function ZS(n){return Fs(n)}function dr(n,t){if(n.g=t,t>n.l)throw Error()}function L1(n,t){if(t<0)throw Error();let e=n.g;if((t=e+t)>n.l)throw Error();return n.g=t,e}function D1(n,t){if(t==0)return pr();var e=L1(n,t);return n.Y&&n.j?e=n.h.subarray(e,e+t):(n=n.h,e=e===(t=e+t)?new Uint8Array(0):IS?n.slice(e,t):new Uint8Array(n.subarray(e,t))),e.length==0?pr():new ki(e,xo)}var cg=[];function U1(n,t,e,i){if(Vl.length){let s=Vl.pop();return s.o(i),s.g.init(n,t,e,i),s}return new JS(n,t,e,i)}function N1(n){n.g.clear(),n.l=-1,n.h=-1,Vl.length<100&&Vl.push(n)}function F1(n){var t=n.g;if(t.g==t.l)return!1;n.m=n.g.g;var e=zi(n.g);if(t=e>>>3,!((e&=7)>=0&&e<=5)||t<1)throw Error();return n.l=t,n.h=e,!0}function Dl(n){switch(n.h){case 0:n.h!=0?Dl(n):jf(n.g);break;case 1:dr(n=n.g,n.g+8);break;case 2:if(n.h!=2)Dl(n);else{var t=zi(n.g);dr(n=n.g,n.g+t)}break;case 5:dr(n=n.g,n.g+4);break;case 3:for(t=n.l;;){if(!F1(n))throw Error();if(n.h==4){if(n.l!=t)throw Error();break}Dl(n)}break;default:throw Error()}}function qa(n,t,e){let i=n.g.l;var s=zi(n.g);let r=(s=n.g.g+s)-i;if(r<=0&&(n.g.l=s,e(t,n,void 0,void 0,void 0),r=s-n.g.g),r)throw Error();return n.g.g=s,n.g.l=i,t}function Kf(n){var t=zi(n.g),e=L1(n=n.g,t);if(n=n.h,lS){var i,s=n;(i=nf)||(i=nf=new TextDecoder("utf-8",{fatal:!0})),t=e+t,s=e===0&&t===s.length?s:s.subarray(e,t);try{var r=i.decode(s)}catch(a){if(Al===void 0){try{i.decode(new Uint8Array([128]))}catch{}try{i.decode(new Uint8Array([97])),Al=!0}catch{Al=!1}}throw!Al&&(nf=void 0),a}}else{t=(r=e)+t,e=[];let a,c=null;for(;r<t;){var o=n[r++];o<128?e.push(o):o<224?r>=t?rr():(a=n[r++],o<194||(192&a)!=128?(r--,rr()):e.push((31&o)<<6|63&a)):o<240?r>=t-1?rr():(a=n[r++],(192&a)!=128||o===224&&a<160||o===237&&a>=160||(192&(i=n[r++]))!=128?(r--,rr()):e.push((15&o)<<12|(63&a)<<6|63&i)):o<=244?r>=t-2?rr():(a=n[r++],(192&a)!=128||a-144+(o<<28)>>30!=0||(192&(i=n[r++]))!=128||(192&(s=n[r++]))!=128?(r--,rr()):(o=(7&o)<<18|(63&a)<<12|(63&i)<<6|63&s,o-=65536,e.push(55296+(o>>10&1023),56320+(1023&o)))):rr(),e.length>=8192&&(c=q0(c,e),e.length=0)}r=q0(c,e)}return r}function O1(n){let t=zi(n.g);return D1(n.g,t)}function Ql(n,t,e){var i=zi(n.g);for(i=n.g.g+i;n.g.g<i;)e.push(t(n.g))}var JS=class{constructor(n,t,e,i){if(cg.length){let s=cg.pop();s.init(n,t,e,i),n=s}else n=new class{constructor(s,r,o,a){this.h=null,this.j=!1,this.g=this.l=this.m=0,this.init(s,r,o,a)}init(s,r,o,{Y:a=!1,ea:c=!1}={}){this.Y=a,this.ea=c,s&&(s=Zf(s,this.ea),this.h=s.buffer,this.j=s.g,this.m=r||0,this.l=o!==void 0?this.m+o:this.h.length,this.g=this.m)}clear(){this.h=null,this.j=!1,this.g=this.l=this.m=0,this.Y=!1}}(n,t,e,i);this.g=n,this.m=this.g.g,this.h=this.l=-1,this.o(i)}o({ha:n=!1}={}){this.ha=n}},Vl=[];function lg(n){return n?/^\d+$/.test(n)?($l(n),new _f(Le,Xe)):null:jS||=new _f(0,0)}var _f=class{constructor(n,t){this.h=n>>>0,this.g=t>>>0}},jS;function hg(n){return n?/^-?\d+$/.test(n)?($l(n),new yf(Le,Xe)):null:KS||=new yf(0,0)}var yf=class{constructor(n,t){this.h=n>>>0,this.g=t>>>0}},KS;function go(n,t,e){for(;e>0||t>127;)n.g.push(127&t|128),t=(t>>>7|e<<25)>>>0,e>>>=7;n.g.push(t)}function Bo(n,t){for(;t>127;)n.g.push(127&t|128),t>>>=7;n.g.push(t)}function th(n,t){if(t>=0)Bo(n,t);else{for(let e=0;e<9;e++)n.g.push(127&t|128),t>>=7;n.g.push(1)}}function Qf(n){var t=Le;n.g.push(t>>>0&255),n.g.push(t>>>8&255),n.g.push(t>>>16&255),n.g.push(t>>>24&255)}function Eo(n,t){t.length!==0&&(n.l.push(t),n.h+=t.length)}function ci(n,t,e){Bo(n.g,8*t+e)}function tp(n,t){return ci(n,t,2),t=n.g.end(),Eo(n,t),t.push(n.h),t}function ep(n,t){var e=t.pop();for(e=n.h+n.g.length()-e;e>127;)t.push(127&e|128),e>>>=7,n.h++;t.push(e),n.h++}function eh(n,t,e){ci(n,t,2),Bo(n.g,e.length),Eo(n,n.g.end()),Eo(n,e)}function Gl(n,t,e,i){e!=null&&(t=tp(n,t),i(e,n),ep(n,t))}function Vi(){let n=class{constructor(){throw Error()}};return Object.setPrototypeOf(n,n.prototype),n}var np=Vi(),B1=Vi(),ip=Vi(),sp=Vi(),rp=Vi(),k1=Vi(),QS=Vi(),nh=Vi(),z1=Vi(),H1=Vi();function Gi(n,t,e){var i=n.v;Vn&&Vn in i&&(i=i[Vn])&&delete i[t.g],t.h?t.j(n,t.h,t.g,e,t.l):t.j(n,t.g,e,t.l)}var It=class{constructor(n,t){this.v=S1(n,t,void 0,2048)}toJSON(){return b1(this)}j(){var n=Dw,t=this.v,e=n.g,i=Vn;if(Po&&i&&t[i]?.[e]!=null&&vo(vS,3),t=n.g,K0&&Vn&&K0===void 0&&(i=(e=this.v)[Vn])&&(i=i.da))try{i(e,t,GS)}catch(s){n1(s)}return n.h?n.m(this,n.h,n.g,n.l):n.m(this,n.g,n.defaultValue,n.l)}clone(){let n=this.v,t=0|n[Ct];return Vf(this,n,t)?zf(this,n,!0):new this.constructor(Uo(n,t,!1))}};It.prototype[Mo]=bo,It.prototype.toString=function(){return this.v.toString()};var ko=class{constructor(n,t,e){this.g=n,this.h=t,n=np,this.l=!!n&&e===n||!1}};function ih(n,t){return new ko(n,t,np)}function V1(n,t,e,i,s){Gl(n,e,q1(t,i),s)}var tw=ih((function(n,t,e,i,s){return n.h===2&&(qa(n,Yf(t,i,e),s),!0)}),V1),ew=ih((function(n,t,e,i,s){return n.h===2&&(qa(n,Yf(t,i,e),s),!0)}),V1),sh=Symbol(),rh=Symbol(),xf=Symbol(),ug=Symbol(),dg=Symbol(),G1,W1;function xr(n,t,e,i){var s=i[n];if(s)return s;(s={}).qa=i,s.T=(function(d){switch(typeof d){case"boolean":return qS||=[0,void 0,!0];case"number":return d>0?void 0:d===0?YS||=[0,void 0]:[-d,void 0];case"string":return[0,d];case"object":return d}})(i[0]);var r=i[1];let o=1;r&&r.constructor===Object&&(s.ba=r,typeof(r=i[++o])=="function"&&(s.ma=!0,G1??=r,W1??=i[o+1],r=i[o+=2]));let a={};for(;r&&Array.isArray(r)&&r.length&&typeof r[0]=="number"&&r[0]>0;){for(var c=0;c<r.length;c++)a[r[c]]=r;r=i[++o]}for(c=1;r!==void 0;){let d;typeof r=="number"&&(c+=r,r=i[++o]);var h=void 0;if(r instanceof ko?d=r:(d=tw,o--),d?.l){r=i[++o],h=i;var l=o;typeof r=="function"&&(r=r(),h[l]=r),h=r}for(l=c+1,typeof(r=i[++o])=="number"&&r<0&&(l-=r,r=i[++o]);c<l;c++){let u=a[c];h?e(s,c,d,h,u):t(s,c,d,u)}}return i[n]=s}function X1(n){return Array.isArray(n)?n[0]instanceof ko?n:[ew,n]:[n,void 0]}function q1(n,t){return n instanceof It?n.v:Array.isArray(n)?lr(n,t):void 0}function op(n,t,e,i){let s=e.g;n[t]=i?(r,o,a)=>s(r,o,a,i):s}function ap(n,t,e,i,s){let r=e.g,o,a;n[t]=(c,h,l)=>r(c,h,l,a||=xr(rh,op,ap,i).T,o||=cp(i),s)}function cp(n){let t=n[xf];if(t!=null)return t;let e=xr(rh,op,ap,n);return t=e.ma?(i,s)=>G1(i,s,e):(i,s)=>{for(;F1(s)&&s.h!=4;){var r=s.l,o=e[r];if(o==null){var a=e.ba;a&&(a=a[r])&&(a=iw(a))!=null&&(o=e[r]=a)}if(o==null||!o(s,i,r)){if(o=(a=s).m,Dl(a),a.ha)var c=void 0;else c=a.g.g-o,a.g.g=o,c=D1(a.g,c);o=void 0,a=i,c&&((o=a[Vn]??(a[Vn]=new gf))[r]??(o[r]=[])).push(c)}}return(i=Jl(i))&&(i.da=e.qa[dg]),!0},n[xf]=t,n[dg]=nw.bind(n),t}function nw(n,t,e,i){var s=this[rh];let r=this[xf],o=lr(void 0,s.T),a=Jl(n);if(a){var c=!1,h=s.ba;if(h){if(s=(l,d,u)=>{if(u.length!==0)if(h[d])for(let f of u){l=U1(f);try{c=!0,r(o,l)}finally{N1(l)}}else i?.(n,d,u)},t==null)kl(a,s);else if(a!=null){let l=a[t];l&&s(a,t,l)}if(c){let l=0|n[Ct];if(2&l&&2048&l&&!e?.Ka)throw Error();let d=Lo(l),u=(f,m)=>{if(ps(n,f,d)!=null){if(e?.Qa===1)return;throw Error()}m!=null&&(l=tn(n,l,f,m,d)),delete a[f]};t==null?u1(o,0|o[Ct],((f,m)=>{u(f,m)})):u(t,ps(o,t,d))}}}}function iw(n){let t=(n=X1(n))[0].g;if(n=n[1]){let e=cp(n),i=xr(rh,op,ap,n).T;return(s,r,o)=>t(s,r,o,i,e)}return t}function oh(n,t,e){n[t]=e.h}function ah(n,t,e,i){let s,r,o=e.h;n[t]=(a,c,h)=>o(a,c,h,r||=xr(sh,oh,ah,i).T,s||=Y1(i))}function Y1(n){let t=n[ug];if(!t){let e=xr(sh,oh,ah,n);t=(i,s)=>$1(i,s,e),n[ug]=t}return t}function $1(n,t,e){u1(n,0|n[Ct],((i,s)=>{if(s!=null){var r=(function(o,a){var c=o[a];if(c)return c;if((c=o.ba)&&(c=c[a])){var h=(c=X1(c))[0].h;if(c=c[1]){let l=Y1(c),d=xr(sh,oh,ah,c).T;c=o.ma?W1(d,l):(u,f,m)=>h(u,f,m,d,l)}else c=h;return o[a]=c}})(e,i);r?r(t,s,i):i<500||vo(pf,3)}})),(n=Jl(n))&&kl(n,((i,s,r)=>{for(Eo(t,t.g.end()),i=0;i<r.length;i++)Eo(t,Df(r[i])||new Uint8Array(0))}))}var sw=Gn(0);function zo(n,t){if(Array.isArray(t)){var e=0|t[Ct];if(4&e)return t;for(var i=0,s=0;i<t.length;i++){let r=n(t[i]);r!=null&&(t[s++]=r)}return s<i&&(t.length=s),(n=-1537&(5|e))!==e&&nn(t,n),2&n&&Object.freeze(t),t}}function vn(n,t,e){return new ko(n,t,e)}function Ho(n,t,e){return new ko(n,t,e)}function Mn(n,t,e){tn(n,0|n[Ct],t,e,Lo(0|n[Ct]))}var rw=ih((function(n,t,e,i,s){if(n.h!==2)return!1;if(n=Mi(n=qa(n,lr([void 0,void 0],i),s)),s=Lo(i=0|t[Ct]),2&i)throw Error();let r=ps(t,e,s);if(r instanceof fs)(2&r.J)!=0?(r=r.V(),r.push(n),tn(t,i,e,r,s)):r.Ma(n);else if(Array.isArray(r)){var o=0|r[Ct];8192&o||nn(r,o|=8192),2&o&&(r=A1(r),tn(t,i,e,r,s)),r.push(n)}else tn(t,i,e,Fa([n]),s);return!0}),(function(n,t,e,i,s){if(t instanceof fs)t.forEach(((r,o)=>{Gl(n,e,lr([o,r],i),s)}));else if(Array.isArray(t)){for(let r=0;r<t.length;r++){let o=t[r];Array.isArray(o)&&Gl(n,e,lr(o,i),s)}Fa(t)}}));function Z1(n,t,e){(t=Bi(t))!=null&&(ci(n,e,5),n=n.g,Nf(t),Qf(n))}function J1(n,t,e){if(t=(function(i){if(i==null)return i;let s=typeof i;if(s==="bigint")return String(Ga(64,i));if(Wa(i)){if(s==="string")return y1(i);if(s==="number")return Bf(i)}})(t),t!=null&&(typeof t=="string"&&hg(t),t!=null))switch(ci(n,e,0),typeof t){case"number":n=n.g,So(t),go(n,Le,Xe);break;case"bigint":e=BigInt.asUintN(64,t),e=new yf(Number(e&BigInt(4294967295)),Number(e>>BigInt(32))),go(n.g,e.h,e.g);break;default:e=hg(t),go(n.g,e.h,e.g)}}function j1(n,t,e){(t=Do(t))!=null&&t!=null&&(ci(n,e,0),th(n.g,t))}function K1(n,t,e){(t=m1(t))!=null&&(ci(n,e,0),n.g.g.push(t?1:0))}function Q1(n,t,e){(t=un(t))!=null&&eh(n,e,e1(t))}function t_(n,t,e,i,s){Gl(n,e,q1(t,i),s)}function e_(n,t,e){(t=t==null||typeof t=="string"||t instanceof ki?t:void 0)!=null&&eh(n,e,Zf(t,!0).buffer)}function n_(n,t,e){(t=g1(t))!=null&&t!=null&&(ci(n,e,0),Bo(n.g,t))}function i_(n,t,e){return(n.h===5||n.h===2)&&(t=Oo(t,0|t[Ct],e),n.h==2?Ql(n,Hl,t):t.push(Hl(n.g)),!0)}var qe=vn((function(n,t,e){return n.h===5&&(Mn(t,e,Hl(n.g)),!0)}),Z1,nh),ow=Ho(i_,(function(n,t,e){if((t=zo(Bi,t))!=null)for(let o=0;o<t.length;o++){var i=n,s=e,r=t[o];r!=null&&(ci(i,s,5),i=i.g,Nf(r),Qf(i))}}),nh),lp=Ho(i_,(function(n,t,e){if((t=zo(Bi,t))!=null&&t.length){ci(n,e,2),Bo(n.g,4*t.length);for(let i=0;i<t.length;i++)e=n.g,Nf(t[i]),Qf(e)}}),nh),aw=vn((function(n,t,e){return n.h===5&&(Mn(t,e,(n=Hl(n.g))===0?void 0:n),!0)}),Z1,nh),Os=vn((function(n,t,e){return n.h!==0?n=!1:(Mn(t,e,Jf(n.g,p1)),n=!0),n}),J1,k1),of=vn((function(n,t,e){return n.h!==0?t=!1:(Mn(t,e,(n=Jf(n.g,p1))===sw?void 0:n),t=!0),t}),J1,k1),cw=vn((function(n,t,e){return n.h!==0?n=!1:(Mn(t,e,Jf(n.g,LS)),n=!0),n}),(function(n,t,e){if(t=(function(i){if(i==null)return i;var s=typeof i;if(s==="bigint")return String(DS(64,i));if(Wa(i)){if(s==="string")return s=wo(Number(i)),gr(s)&&s>=0?i=String(s):((s=i.indexOf("."))!==-1&&(i=i.substring(0,s)),(s=i[0]!=="-"&&((s=i.length)<20||s===20&&i<="18446744073709551615"))||($l(i),i=Oa(Le,Xe))),i;if(s==="number")return(i=wo(i))>=0&&gr(i)||(So(i),i=f1(Le,Xe)),i}})(t),t!=null&&(typeof t=="string"&&lg(t),t!=null))switch(ci(n,e,0),typeof t){case"number":n=n.g,So(t),go(n,Le,Xe);break;case"bigint":e=BigInt.asUintN(64,t),e=new _f(Number(e&BigInt(4294967295)),Number(e>>BigInt(32))),go(n.g,e.h,e.g);break;default:e=lg(t),go(n.g,e.h,e.g)}}),QS),Qe=vn((function(n,t,e){return n.h===0&&(Mn(t,e,Fs(n.g)),!0)}),j1,sp),Ya=Ho((function(n,t,e){return(n.h===0||n.h===2)&&(t=Oo(t,0|t[Ct],e),n.h==2?Ql(n,Fs,t):t.push(Fs(n.g)),!0)}),(function(n,t,e){if((t=zo(Do,t))!=null&&t.length){e=tp(n,e);for(let i=0;i<t.length;i++)th(n.g,t[i]);ep(n,e)}}),sp),mo=vn((function(n,t,e){return n.h===0&&(Mn(t,e,(n=Fs(n.g))===0?void 0:n),!0)}),j1,sp),Ue=vn((function(n,t,e){return n.h===0&&(Mn(t,e,jf(n.g)),!0)}),K1,B1),fr=vn((function(n,t,e){return n.h===0&&(Mn(t,e,(n=jf(n.g))===!1?void 0:n),!0)}),K1,B1),yn=Ho((function(n,t,e){return n.h===2&&(n=Kf(n),Oo(t,0|t[Ct],e).push(n),!0)}),(function(n,t,e){if((t=zo(un,t))!=null)for(let o=0;o<t.length;o++){var i=n,s=e,r=t[o];r!=null&&eh(i,s,e1(r))}}),ip),Ns=vn((function(n,t,e){return n.h===2&&(Mn(t,e,(n=Kf(n))===""?void 0:n),!0)}),Q1,ip),ye=vn((function(n,t,e){return n.h===2&&(Mn(t,e,Kf(n)),!0)}),Q1,ip),on=(function(n,t,e=np){return new ko(n,t,e)})((function(n,t,e,i,s){return n.h===2&&(i=lr(void 0,i),Oo(t,0|t[Ct],e).push(i),qa(n,i,s),!0)}),(function(n,t,e,i,s){if(Array.isArray(t)){for(let r=0;r<t.length;r++)t_(n,t[r],e,i,s);1&(n=0|t[Ct])||nn(t,1|n)}})),Re=ih((function(n,t,e,i,s,r){if(n.h!==2)return!1;let o=0|t[Ct];return R1(t,o,r,e,Lo(o)),qa(n,t=Yf(t,i,e),s),!0}),t_),s_=vn((function(n,t,e){return n.h===2&&(Mn(t,e,O1(n)),!0)}),e_,z1),lw=Ho((function(n,t,e){return(n.h===0||n.h===2)&&(t=Oo(t,0|t[Ct],e),n.h==2?Ql(n,zi,t):t.push(zi(n.g)),!0)}),(function(n,t,e){if((t=zo(g1,t))!=null)for(let o=0;o<t.length;o++){var i=n,s=e,r=t[o];r!=null&&(ci(i,s,0),Bo(i.g,r))}}),rp),hw=vn((function(n,t,e){return n.h===0&&(Mn(t,e,(n=zi(n.g))===0?void 0:n),!0)}),n_,rp),xn=vn((function(n,t,e){return n.h===0&&(Mn(t,e,Fs(n.g)),!0)}),(function(n,t,e){(t=Do(t))!=null&&(t=parseInt(t,10),ci(n,e,0),th(n.g,t))}),H1),vf=class{constructor(t,e){var i=Yn;this.g=t,this.h=e,this.m=ae,this.j=Bt,this.defaultValue=void 0,this.l=i.Oa!=null?d1:void 0}register(){Xl(this)}};function Wi(n,t){return new vf(n,t)}function ks(n,t){return(e,i)=>{{let r={ea:!0};i&&Object.assign(r,i),e=U1(e,void 0,void 0,r);try{let o=new n,a=o.v;cp(t)(a,e);var s=o}finally{N1(e)}}return s}}function ch(n){return function(){let t=new class{constructor(){this.l=[],this.h=0,this.g=new class{constructor(){this.g=[]}length(){return this.g.length}end(){let o=this.g;return this.g=[],o}}}};$1(this.v,t,xr(sh,oh,ah,n)),Eo(t,t.g.end());let e=new Uint8Array(t.h),i=t.l,s=i.length,r=0;for(let o=0;o<s;o++){let a=i[o];e.set(a,r),r+=a.length}return t.l=[e],e}}var fg=class extends It{constructor(n){super(n)}},pg=[0,Ns,vn((function(n,t,e){return n.h===2&&(Mn(t,e,(n=O1(n))===pr()?void 0:n),!0)}),(function(n,t,e){if(t!=null){if(t instanceof It){let i=t.Ra;return void(i?(t=i(t),t!=null&&eh(n,e,Zf(t,!0).buffer)):vo(pf,3))}if(Array.isArray(t))return void vo(pf,3)}e_(n,t,e)}),z1)],af,mg=globalThis.trustedTypes;function gg(n){var t;return af===void 0&&(af=(function(){let e=null;if(!mg)return e;try{let i=s=>s;e=mg.createPolicy("goog#html",{createHTML:i,createScript:i,createScriptURL:i})}catch{}return e})()),n=(t=af)?t.createScriptURL(n):n,new class{constructor(e){this.g=e}toString(){return this.g+""}}(n)}function Rl(n,...t){if(t.length===0)return gg(n[0]);let e=n[0];for(let i=0;i<t.length;i++)e+=encodeURIComponent(t[i])+n[i+1];return gg(e)}var r_=[0,Qe,xn,Ue,-1,Ya,xn,-1,Ue],uw=class extends It{constructor(n){super(n)}},o_=[0,Ue,ye,Ue,xn,-1,Ho((function(n,t,e){return(n.h===0||n.h===2)&&(t=Oo(t,0|t[Ct],e),n.h==2?Ql(n,ZS,t):t.push(Fs(n.g)),!0)}),(function(n,t,e){if((t=zo(Do,t))!=null&&t.length){e=tp(n,e);for(let i=0;i<t.length;i++)th(n.g,t[i]);ep(n,e)}}),H1),ye,-1,[0,Ue,-1],xn,Ue,-1],a_=[0,3,Ue,-1,2,[0,[2],Qe,Re,[0,vn((function(n,t,e){return n.h===0&&(Mn(t,e,zi(n.g)),!0)}),n_,rp)]],[0,xn,Ue,xn,Ue,xn,Ue,ye,-1],[0,[3,4],ye,-1,Re,[0,Qe],Re,[0,xn]],[0]],c_=[0,ye,-2],_g=class extends It{constructor(n){super(n)}},l_=[0],h_=[0,Qe,Ue,1,Ue,-4],Yn=class extends It{constructor(n){super(n,2)}},en={};en[336783863]=[0,ye,Ue,-1,Qe,[0,[1,2,3,4,5,6,7,8,9],Re,l_,Re,o_,Re,c_,Re,h_,Re,r_,Re,[0,ye,-2],Re,[0,ye,xn],Re,a_,Re,[0,xn,-1,Ue]],[0,ye],Ue,[0,[1,3],[2,4],Re,[0,Ya],-1,Re,[0,yn],-1,on,[0,ye,-1]],ye];var yg=[0,of,-1,fr,-3,of,Ya,Ns,mo,of,-1,fr,mo,fr,-2,Ns];function Ce(n,t){Kl(n,3,t)}function ne(n,t){Kl(n,4,t)}var Ln=class extends It{constructor(n){super(n,500)}o(n){return Bt(this,0,7,n)}},Ua=[-1,{}],xg=[0,ye,1,Ua],vg=[0,ye,yn,Ua];function li(n,t){$f(n,1,Ln,t)}function Ne(n,t){Kl(n,10,t)}function ce(n,t){Kl(n,15,t)}var $n=class extends It{constructor(n){super(n,500)}o(n){return Bt(this,0,1001,n)}},u_=[-500,on,[-500,Ns,-1,yn,-3,[-2,en,Ue],on,pg,mo,-1,xg,vg,on,[0,Ns,fr],Ns,yg,mo,yn,987,yn],4,on,[-500,ye,-1,[-1,{}],998,ye],on,[-500,ye,yn,-1,[-2,{},Ue],997,yn,-1],mo,on,[-500,ye,yn,Ua,998,yn],yn,mo,xg,vg,on,[0,Ns,-1,Ua],yn,-2,yg,Ns,-1,fr,[0,fr,hw],978,Ua,on,pg];$n.prototype.g=ch(u_);var dw=ks($n,u_),fw=class extends It{constructor(n){super(n)}},d_=class extends It{constructor(n){super(n)}g(){return ms(this,fw,1)}},f_=[0,on,[0,Qe,qe,ye,-1]],lh=ks(d_,f_),pw=class extends It{constructor(n){super(n)}},mw=class extends It{constructor(n){super(n)}},cf=class extends It{constructor(n){super(n)}l(){return ae(this,pw,2)}g(){return ms(this,mw,5)}},p_=ks(class extends It{constructor(n){super(n)}},[0,yn,Ya,lp,[0,xn,[0,Qe,-3],[0,qe,-3],[0,Qe,-1,[0,on,[0,Qe,-2]]],on,[0,qe,-1,ye,qe]],ye,-1,Os,on,[0,Qe,qe],yn,Os]),m_=class extends It{constructor(n){super(n)}},_o=ks(class extends It{constructor(n){super(n)}},[0,on,[0,qe,-4]]),g_=class extends It{constructor(n){super(n)}},$a=ks(class extends It{constructor(n){super(n)}},[0,on,[0,qe,-4]]),gw=class extends It{constructor(n){super(n)}},_w=[0,Qe,-1,lp,xn],__=class extends It{constructor(n){super(n)}};__.prototype.g=ch([0,qe,-4,Os]);var yw=class extends It{constructor(n){super(n)}},xw=ks(class extends It{constructor(n){super(n)}},[0,on,[0,1,Qe,ye,f_],Os]),Mg=class extends It{constructor(n){super(n)}},vw=class extends It{constructor(n){super(n)}na(){let n=De(this,1,void 0,void 0,T1);return n??pr()}},Mw=class extends It{constructor(n){super(n)}},y_=[1,2],bw=ks(class extends It{constructor(n){super(n)}},[0,on,[0,y_,Re,[0,lp],Re,[0,s_],Qe,ye],Os]),hp=class extends It{constructor(n){super(n)}},x_=[0,ye,Qe,qe,yn,-1],bg=class extends It{constructor(n){super(n)}},Sw=[0,Ue,-1],Sg=class extends It{constructor(n){super(n)}},Ul=[1,2,3,4,5,6],Wl=class extends It{constructor(n){super(n)}g(){return De(this,1,void 0,void 0,T1)!=null}l(){return un(De(this,2))!=null}},ze=class extends It{constructor(n){super(n)}g(){return m1(De(this,2))??!1}},v_=[0,s_,ye,[0,Qe,Os,-1],[0,cw,Os]],Ye=[0,v_,Ue,[0,Ul,Re,h_,Re,o_,Re,r_,Re,l_,Re,c_,Re,a_],xn],hh=class extends It{constructor(n){super(n)}},up=[0,Ye,qe,-1,Qe],ww=Wi(502141897,hh);en[502141897]=up;var Ew=ks(class extends It{constructor(n){super(n)}},[0,[0,xn,-1,ow,lw],_w]),M_=class extends It{constructor(n){super(n)}},b_=class extends It{constructor(n){super(n)}},Mf=[0,Ye,qe,[0,Ye],Ue],Tw=Wi(508968150,b_);en[508968150]=[0,Ye,up,Mf,qe,[0,[0,v_]]],en[508968149]=Mf;var po=class extends It{constructor(n){super(n)}l(){return ae(this,hp,2)}g(){_e(this,2)}},S_=[0,Ye,x_];en[478825465]=S_;var Aw=class extends It{constructor(n){super(n)}},w_=class extends It{constructor(n){super(n)}},dp=class extends It{constructor(n){super(n)}},fp=class extends It{constructor(n){super(n)}},E_=class extends It{constructor(n){super(n)}},wg=[0,Ye,[0,Ye],S_,-1],T_=[0,Ye,qe,Qe],pp=[0,Ye,qe],A_=[0,Ye,T_,pp,qe],Rw=Wi(479097054,E_);en[479097054]=[0,Ye,A_,wg],en[463370452]=wg,en[464864288]=T_;var Cw=Wi(462713202,fp);en[462713202]=A_,en[474472470]=pp;var Iw=class extends It{constructor(n){super(n)}},R_=class extends It{constructor(n){super(n)}},C_=class extends It{constructor(n){super(n)}},I_=class extends It{constructor(n){super(n)}},mp=[0,Ye,qe,-1,Qe],bf=[0,Ye,qe,Ue];I_.prototype.g=ch([0,Ye,pp,[0,Ye],up,Mf,mp,bf]);var P_=class extends It{constructor(n){super(n)}},Pw=Wi(456383383,P_);en[456383383]=[0,Ye,x_];var L_=class extends It{constructor(n){super(n)}},Lw=Wi(476348187,L_);en[476348187]=[0,Ye,Sw];var D_=class extends It{constructor(n){super(n)}},Eg=class extends It{constructor(n){super(n)}},U_=[0,xn,-1],Dw=Wi(458105876,class extends It{constructor(n){super(n)}g(){let n;var t=this.v;let e=0|t[Ct];return n=Wn(this,e),t=(function(i,s,r,o){var a=Eg;!o&&No(i)&&(r=0|(s=i.v)[Ct]);var c=ps(s,2);if(i=!1,c==null){if(o)return rg();c=[]}else if(c.constructor===fs){if(!(2&c.J)||o)return c;c=c.V()}else Array.isArray(c)?i=!!(2&(0|c[Ct])):c=[];if(o){if(!c.length)return rg();i||(i=!0,Va(c))}else i&&(i=!1,Fa(c),c=A1(c));return!i&&32&r&&Ha(c,32),r=tn(s,r,2,o=new fs(c,a,FS,void 0)),i||yr(s,r),o})(this,t,e,n),!n&&Eg&&(t.ra=!0),t}});en[458105876]=[0,U_,rw,[!0,Os,[0,ye,-1,yn]],[0,Ya,Ue,xn]];var gp=class extends It{constructor(n){super(n)}},N_=Wi(458105758,gp);en[458105758]=[0,Ye,ye,U_];var lf=class extends It{constructor(n){super(n)}},Tg=[0,aw,-1,fr],Uw=class extends It{constructor(n){super(n)}},F_=class extends It{constructor(n){super(n)}},Sf=[1,2];F_.prototype.g=ch([0,Sf,Re,Tg,Re,[0,on,Tg]]);var O_=class extends It{constructor(n){super(n)}},Nw=Wi(443442058,O_);en[443442058]=[0,Ye,ye,Qe,qe,yn,-1,Ue,qe],en[514774813]=mp;var B_=class extends It{constructor(n){super(n)}},Fw=Wi(516587230,B_);function wf(n,t){return t=t?t.clone():new hp,n.displayNamesLocale!==void 0?_e(t,1,Xa(n.displayNamesLocale)):n.displayNamesLocale===void 0&&_e(t,1),n.maxResults!==void 0?gs(t,2,n.maxResults):"maxResults"in n&&_e(t,2),n.scoreThreshold!==void 0?Nt(t,3,n.scoreThreshold):"scoreThreshold"in n&&_e(t,3),n.categoryAllowlist!==void 0?zl(t,4,n.categoryAllowlist):"categoryAllowlist"in n&&_e(t,4),n.categoryDenylist!==void 0?zl(t,5,n.categoryDenylist):"categoryDenylist"in n&&_e(t,5),t}function k_(n){let t=Number(n);return Number.isSafeInteger(t)?t:String(n)}function _p(n,t=-1,e=""){return{categories:n.map((i=>({index:ai(i,1)??0??-1,score:He(i,2)??0,categoryName:un(De(i,3))??""??"",displayName:un(De(i,4))??""??""}))),headIndex:t,headName:e}}function Ow(n){let t={classifications:ms(n,yw,1).map((e=>_p(ae(e,d_,4)?.g()??[],ai(e,2)??0,un(De(e,3))??"")))};return(function(e){return e==null?e:typeof e=="bigint"?(mf(e)?e=Number(e):(e=Ga(64,e),e=mf(e)?Number(e):String(e)),e):Wa(e)?typeof e=="number"?Bf(e):y1(e):void 0})(De(n,2,void 0,void 0,Bl))!=null&&(t.timestampMs=k_(De(n,2,void 0,void 0,Bl)??w1)),t}function z_(n){var t=cr(n,3,Bi,ar()),e=cr(n,2,Do,ar()),i=cr(n,1,un,ar()),s=cr(n,9,un,ar());let r={categories:[],keypoints:[]};for(let o=0;o<t.length;o++)r.categories.push({score:t[o],index:e[o]??-1,categoryName:i[o]??"",displayName:s[o]??""});if((t=ae(n,cf,4)?.l())&&(r.boundingBox={originX:ai(t,1,Ls)??0,originY:ai(t,2,Ls)??0,width:ai(t,3,Ls)??0,height:ai(t,4,Ls)??0,angle:0}),ae(n,cf,4)?.g().length)for(let o of ae(n,cf,4).g())r.keypoints.push({x:De(o,1,void 0,Ls,Bi)??0,y:De(o,2,void 0,Ls,Bi)??0,score:De(o,4,void 0,Ls,Bi)??0,label:un(De(o,3,void 0,Ls))??""});return r}function uh(n){let t=[];for(let e of ms(n,g_,1))t.push({x:He(e,1)??0,y:He(e,2)??0,z:He(e,3)??0,visibility:He(e,4)??0});return t}function Na(n){let t=[];for(let e of ms(n,m_,1))t.push({x:He(e,1)??0,y:He(e,2)??0,z:He(e,3)??0,visibility:He(e,4)??0});return t}function Ag(n){return Array.from(n,(t=>t>127?t-256:t))}function Rg(n,t){if(n.length!==t.length)throw Error(`Cannot compute cosine similarity between embeddings of different sizes (${n.length} vs. ${t.length}).`);let e=0,i=0,s=0;for(let r=0;r<n.length;r++)e+=n[r]*t[r],i+=n[r]*n[r],s+=t[r]*t[r];if(i<=0||s<=0)throw Error("Cannot compute cosine similarity on embedding with 0 norm.");return e/Math.sqrt(i*s)}var Cl;en[516587230]=[0,Ye,mp,bf,qe],en[518928384]=bf;var Bw=new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,10,1,8,0,65,0,253,15,253,98,11]);async function H_(n){if(n)return!0;if(Cl===void 0)try{await WebAssembly.instantiate(Bw),Cl=!0}catch{Cl=!1}return Cl}async function Il(n,t,e){return{wasmLoaderPath:`${t}/${n}_${e=`wasm${e?"_module":""}${await H_(e)?"":"_nosimd"}_internal`}.js`,wasmBinaryPath:`${t}/${n}_${e}.wasm`}}var or=class{};function V_(){var n=navigator;return typeof OffscreenCanvas<"u"&&(!(function(t=navigator){return(t=t.userAgent).includes("Safari")&&!t.includes("Chrome")})(n)||!!((n=n.userAgent.match(/Version\/([\d]+).*Safari/))&&n.length>=1&&Number(n[1])>=17))}async function Cg(n){if(typeof importScripts!="function"){let t=document.createElement("script");return t.src=n.toString(),t.crossOrigin="anonymous",new Promise(((e,i)=>{t.addEventListener("load",(()=>{e()}),!1),t.addEventListener("error",(s=>{i(s)}),!1),document.body.appendChild(t)}))}try{importScripts(n.toString())}catch(t){if(!(t instanceof TypeError))throw t;{let e=self.import;e?await e(n.toString()):await import(n.toString())}}}function G_(n){return n.videoWidth!==void 0?[n.videoWidth,n.videoHeight]:n.naturalWidth!==void 0?[n.naturalWidth,n.naturalHeight]:n.displayWidth!==void 0?[n.displayWidth,n.displayHeight]:[n.width,n.height]}function Lt(n,t,e){n.m||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target"),e(t=n.i.stringToNewUTF8(t)),n.i._free(t)}function Ig(n,t,e){if(!n.i.canvas)throw Error("No OpenGL canvas configured.");if(e?n.i._bindTextureToStream(e):n.i._bindTextureToCanvas(),!(e=n.i.canvas.getContext("webgl2")||n.i.canvas.getContext("webgl")))throw Error("Failed to obtain WebGL context from the provided canvas. `getContext()` should only be invoked with `webgl` or `webgl2`.");n.i.gpuOriginForWebTexturesIsBottomLeft&&e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!0),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,t),n.i.gpuOriginForWebTexturesIsBottomLeft&&e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1);let[i,s]=G_(t);return!n.l||i===n.i.canvas.width&&s===n.i.canvas.height||(n.i.canvas.width=i,n.i.canvas.height=s),[i,s]}function Pg(n,t,e){n.m||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target");let i=new Uint32Array(t.length);for(let s=0;s<t.length;s++)i[s]=n.i.stringToNewUTF8(t[s]);t=n.i._malloc(4*i.length),n.i.HEAPU32.set(i,t>>2),e(t);for(let s of i)n.i._free(s);n.i._free(t)}function Ni(n,t,e){n.i.simpleListeners=n.i.simpleListeners||{},n.i.simpleListeners[t]=e}function Ds(n,t,e){let i=[];n.i.simpleListeners=n.i.simpleListeners||{},n.i.simpleListeners[t]=(s,r,o)=>{r?(e(i,o),i=[]):i.push(s)}}or.forVisionTasks=function(n,t=!1){return Il("vision",n??Rl``,t)},or.forTextTasks=function(n,t=!1){return Il("text",n??Rl``,t)},or.forGenAiTasks=function(n,t=!1){return Il("genai",n??Rl``,t)},or.forAudioTasks=function(n,t=!1){return Il("audio",n??Rl``,t)},or.isSimdSupported=function(n=!1){return H_(n)};async function kw(n,t,e,i){return n=await(async(s,r,o,a,c)=>{if(r&&await Cg(r),!self.ModuleFactory||o&&(await Cg(o),!self.ModuleFactory))throw Error("ModuleFactory not set.");return self.Module&&c&&((r=self.Module).locateFile=c.locateFile,c.mainScriptUrlOrBlob&&(r.mainScriptUrlOrBlob=c.mainScriptUrlOrBlob)),c=await self.ModuleFactory(self.Module||c),self.ModuleFactory=self.Module=void 0,new s(c,a)})(n,e.wasmLoaderPath,e.assetLoaderPath,t,{locateFile:s=>s.endsWith(".wasm")?e.wasmBinaryPath.toString():e.assetBinaryPath&&s.endsWith(".data")?e.assetBinaryPath.toString():s}),await n.o(i),n}function hf(n,t){let e=ae(n.baseOptions,Wl,1)||new Wl;typeof t=="string"?(_e(e,2,Xa(t)),_e(e,1)):t instanceof Uint8Array&&(_e(e,1,Uf(t,!1)),_e(e,2)),Bt(n.baseOptions,0,1,e)}function Lg(n){try{let t=n.H.length;if(t===1)throw Error(n.H[0].message);if(t>1)throw Error("Encountered multiple errors: "+n.H.map((e=>e.message)).join(", "))}finally{n.H=[]}}function Mt(n,t){n.C=Math.max(n.C,t)}function dh(n,t){n.B=new Ln,Xn(n.B,2,"PassThroughCalculator"),Ce(n.B,"free_memory"),ne(n.B,"free_memory_unused_out"),Ne(t,"free_memory"),li(t,n.B)}function To(n,t){Ce(n.B,t),ne(n.B,t+"_unused_out")}function fh(n){n.g.addBoolToStream(!0,"free_memory",n.C)}var Ef=class{constructor(n){this.g=n,this.H=[],this.C=0,this.g.setAutoRenderToScreen(!1)}l(n,t=!0){if(t){let e=n.baseOptions||{};if(n.baseOptions?.modelAssetBuffer&&n.baseOptions?.modelAssetPath)throw Error("Cannot set both baseOptions.modelAssetPath and baseOptions.modelAssetBuffer");if(!(ae(this.baseOptions,Wl,1)?.g()||ae(this.baseOptions,Wl,1)?.l()||n.baseOptions?.modelAssetBuffer||n.baseOptions?.modelAssetPath))throw Error("Either baseOptions.modelAssetPath or baseOptions.modelAssetBuffer must be set");if((function(i,s){let r=ae(i.baseOptions,Sg,3);if(!r){var o=r=new Sg,a=new _g;Da(o,4,Ul,a)}"delegate"in s&&(s.delegate==="GPU"?(s=r,o=new uw,Da(s,2,Ul,o)):(s=r,o=new _g,Da(s,4,Ul,o))),Bt(i.baseOptions,0,3,r)})(this,e),e.modelAssetPath)return fetch(e.modelAssetPath.toString()).then((i=>{if(i.ok)return i.arrayBuffer();throw Error(`Failed to fetch model: ${e.modelAssetPath} (${i.status})`)})).then((i=>{try{this.g.i.FS_unlink("/model.dat")}catch{}this.g.i.FS_createDataFile("/","model.dat",new Uint8Array(i),!0,!1,!1),hf(this,"/model.dat"),this.m(),this.L()}));if(e.modelAssetBuffer instanceof Uint8Array)hf(this,e.modelAssetBuffer);else if(e.modelAssetBuffer)return(async function(i){let s=[];for(var r=0;;){let{done:o,value:a}=await i.read();if(o)break;s.push(a),r+=a.length}if(s.length===0)return new Uint8Array(0);if(s.length===1)return s[0];i=new Uint8Array(r),r=0;for(let o of s)i.set(o,r),r+=o.length;return i})(e.modelAssetBuffer).then((i=>{hf(this,i),this.m(),this.L()}))}return this.m(),this.L(),Promise.resolve()}L(){}ca(){let n;if(this.g.ca((t=>{n=dw(t)})),!n)throw Error("Failed to retrieve CalculatorGraphConfig");return n}setGraph(n,t){this.g.attachErrorListener(((e,i)=>{this.H.push(Error(i))})),this.g.Ja(),this.g.setGraph(n,t),this.B=void 0,Lg(this)}finishProcessing(){this.g.finishProcessing(),Lg(this)}close(){this.B=void 0,this.g.closeGraph()}};function Tn(n,t){if(!n)throw Error(`Unable to obtain required WebGL resource: ${t}`);return n}Ef.prototype.close=Ef.prototype.close;var Tf=class{constructor(t,e,i,s){this.g=t,this.h=e,this.m=i,this.l=s}bind(){this.g.bindVertexArray(this.h)}close(){this.g.deleteVertexArray(this.h),this.g.deleteBuffer(this.m),this.g.deleteBuffer(this.l)}};function Dg(n,t,e){let i=n.g;if(e=Tn(i.createShader(e),"Failed to create WebGL shader"),i.shaderSource(e,t),i.compileShader(e),!i.getShaderParameter(e,i.COMPILE_STATUS))throw Error(`Could not compile WebGL shader: ${i.getShaderInfoLog(e)}`);return i.attachShader(n.h,e),e}function Ug(n,t){let e=n.g,i=Tn(e.createVertexArray(),"Failed to create vertex array");e.bindVertexArray(i);let s=Tn(e.createBuffer(),"Failed to create buffer");e.bindBuffer(e.ARRAY_BUFFER,s),e.enableVertexAttribArray(n.O),e.vertexAttribPointer(n.O,2,e.FLOAT,!1,0,0),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,-1,1,1,1,1,-1]),e.STATIC_DRAW);let r=Tn(e.createBuffer(),"Failed to create buffer");return e.bindBuffer(e.ARRAY_BUFFER,r),e.enableVertexAttribArray(n.L),e.vertexAttribPointer(n.L,2,e.FLOAT,!1,0,0),e.bufferData(e.ARRAY_BUFFER,new Float32Array(t?[0,1,0,0,1,0,1,1]:[0,0,0,1,1,1,1,0]),e.STATIC_DRAW),e.bindBuffer(e.ARRAY_BUFFER,null),e.bindVertexArray(null),new Tf(e,i,s,r)}function yp(n,t){if(n.g){if(t!==n.g)throw Error("Cannot change GL context once initialized")}else n.g=t}function Za(n,t,e,i){return yp(n,t),n.h||(n.m(),n.D()),e?(n.u||(n.u=Ug(n,!0)),e=n.u):(n.A||(n.A=Ug(n,!1)),e=n.A),t.useProgram(n.h),e.bind(),n.l(),n=i(),e.g.bindVertexArray(null),n}function Bs(n,t,e){return yp(n,t),n=Tn(t.createTexture(),"Failed to create texture"),t.bindTexture(t.TEXTURE_2D,n),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,e??t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,e??t.LINEAR),t.bindTexture(t.TEXTURE_2D,null),n}function ph(n,t,e){yp(n,t),n.B||(n.B=Tn(t.createFramebuffer(),"Failed to create framebuffe.")),t.bindFramebuffer(t.FRAMEBUFFER,n.B),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,e,0)}function xp(n){n.g?.bindFramebuffer(n.g.FRAMEBUFFER,null)}var Vo=class{H(){return`
  precision mediump float;
  varying vec2 vTex;
  uniform sampler2D inputTexture;
  void main() {
    gl_FragColor = texture2D(inputTexture, vTex);
  }
 `}m(){let n=this.g;if(this.h=Tn(n.createProgram(),"Failed to create WebGL program"),this.X=Dg(this,`
  attribute vec2 aVertex;
  attribute vec2 aTex;
  varying vec2 vTex;
  void main(void) {
    gl_Position = vec4(aVertex, 0.0, 1.0);
    vTex = aTex;
  }`,n.VERTEX_SHADER),this.W=Dg(this,this.H(),n.FRAGMENT_SHADER),n.linkProgram(this.h),!n.getProgramParameter(this.h,n.LINK_STATUS))throw Error(`Error during program linking: ${n.getProgramInfoLog(this.h)}`);this.O=n.getAttribLocation(this.h,"aVertex"),this.L=n.getAttribLocation(this.h,"aTex")}D(){}l(){}close(){if(this.h){let n=this.g;n.deleteProgram(this.h),n.deleteShader(this.X),n.deleteShader(this.W)}this.B&&this.g.deleteFramebuffer(this.B),this.A&&this.A.close(),this.u&&this.u.close()}},zw=class extends Vo{H(){return`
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
 `}D(){let n=this.g;n.activeTexture(n.TEXTURE1),this.C=Bs(this,n,n.LINEAR),n.activeTexture(n.TEXTURE2),this.j=Bs(this,n,n.NEAREST)}m(){super.m();let n=this.g;this.P=Tn(n.getUniformLocation(this.h,"backgroundTexture"),"Uniform location"),this.U=Tn(n.getUniformLocation(this.h,"colorMappingTexture"),"Uniform location"),this.M=Tn(n.getUniformLocation(this.h,"maskTexture"),"Uniform location")}l(){super.l();let n=this.g;n.uniform1i(this.M,0),n.uniform1i(this.P,1),n.uniform1i(this.U,2)}close(){this.C&&this.g.deleteTexture(this.C),this.j&&this.g.deleteTexture(this.j),super.close()}},Hw=class extends Vo{H(){return`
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
 `}D(){let n=this.g;n.activeTexture(n.TEXTURE1),this.j=Bs(this,n),n.activeTexture(n.TEXTURE2),this.C=Bs(this,n)}m(){super.m();let n=this.g;this.M=Tn(n.getUniformLocation(this.h,"defaultTexture"),"Uniform location"),this.P=Tn(n.getUniformLocation(this.h,"overlayTexture"),"Uniform location"),this.I=Tn(n.getUniformLocation(this.h,"maskTexture"),"Uniform location")}l(){super.l();let n=this.g;n.uniform1i(this.I,0),n.uniform1i(this.M,1),n.uniform1i(this.P,2)}close(){this.j&&this.g.deleteTexture(this.j),this.C&&this.g.deleteTexture(this.C),super.close()}};function ds(n,t){switch(t){case 0:return n.g.find((e=>e instanceof Uint8Array));case 1:return n.g.find((e=>e instanceof Float32Array));case 2:return n.g.find((e=>typeof WebGLTexture<"u"&&e instanceof WebGLTexture));default:throw Error(`Type is not supported: ${t}`)}}function Af(n){var t=ds(n,1);if(!t){if(t=ds(n,0))t=new Float32Array(t).map((i=>i/255));else{t=new Float32Array(n.width*n.height);let i=Ao(n);var e=vp(n);if(ph(e,i,W_(n)),"iPad Simulator;iPhone Simulator;iPod Simulator;iPad;iPhone;iPod".split(";").includes(navigator.platform)||navigator.userAgent.includes("Mac")&&"document"in self&&"ontouchend"in self.document){e=new Float32Array(n.width*n.height*4),i.readPixels(0,0,n.width,n.height,i.RGBA,i.FLOAT,e);for(let s=0,r=0;s<t.length;++s,r+=4)t[s]=e[r]}else i.readPixels(0,0,n.width,n.height,i.RED,i.FLOAT,t)}n.g.push(t)}return t}function W_(n){let t=ds(n,2);if(!t){let e=Ao(n);t=q_(n);let i=Af(n),s=X_(n);e.texImage2D(e.TEXTURE_2D,0,s,n.width,n.height,0,e.RED,e.FLOAT,i),Rf(n)}return t}function Ao(n){if(!n.canvas)throw Error("Conversion to different image formats require that a canvas is passed when initializing the image.");return n.h||(n.h=Tn(n.canvas.getContext("webgl2"),"You cannot use a canvas that is already bound to a different type of rendering context.")),n.h}function X_(n){if(n=Ao(n),!Pl)if(n.getExtension("EXT_color_buffer_float")&&n.getExtension("OES_texture_float_linear")&&n.getExtension("EXT_float_blend"))Pl=n.R32F;else{if(!n.getExtension("EXT_color_buffer_half_float"))throw Error("GPU does not fully support 4-channel float32 or float16 formats");Pl=n.R16F}return Pl}function vp(n){return n.l||(n.l=new Vo),n.l}function q_(n){let t=Ao(n);t.viewport(0,0,n.width,n.height),t.activeTexture(t.TEXTURE0);let e=ds(n,2);return e||(e=Bs(vp(n),t,n.m?t.LINEAR:t.NEAREST),n.g.push(e),n.j=!0),t.bindTexture(t.TEXTURE_2D,e),e}function Rf(n){n.h.bindTexture(n.h.TEXTURE_2D,null)}var Pl,Ke=class{constructor(n,t,e,i,s,r,o){this.g=n,this.m=t,this.j=e,this.canvas=i,this.l=s,this.width=r,this.height=o,this.j&&--Ng===0&&console.error("You seem to be creating MPMask instances without invoking .close(). This leaks resources.")}Fa(){return!!ds(this,0)}ka(){return!!ds(this,1)}R(){return!!ds(this,2)}ja(){return(t=ds(n=this,0))||(t=Af(n),t=new Uint8Array(t.map((e=>Math.round(255*e)))),n.g.push(t)),t;var n,t}ia(){return Af(this)}N(){return W_(this)}clone(){let n=[];for(let t of this.g){let e;if(t instanceof Uint8Array)e=new Uint8Array(t);else if(t instanceof Float32Array)e=new Float32Array(t);else{if(!(t instanceof WebGLTexture))throw Error(`Type is not supported: ${t}`);{let i=Ao(this),s=vp(this);i.activeTexture(i.TEXTURE1),e=Bs(s,i,this.m?i.LINEAR:i.NEAREST),i.bindTexture(i.TEXTURE_2D,e);let r=X_(this);i.texImage2D(i.TEXTURE_2D,0,r,this.width,this.height,0,i.RED,i.FLOAT,null),i.bindTexture(i.TEXTURE_2D,null),ph(s,i,e),Za(s,i,!1,(()=>{q_(this),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.drawArrays(i.TRIANGLE_FAN,0,4),Rf(this)})),xp(s),Rf(this)}}n.push(e)}return new Ke(n,this.m,this.R(),this.canvas,this.l,this.width,this.height)}close(){this.j&&Ao(this).deleteTexture(ds(this,2)),Ng=-1}};Ke.prototype.close=Ke.prototype.close,Ke.prototype.clone=Ke.prototype.clone,Ke.prototype.getAsWebGLTexture=Ke.prototype.N,Ke.prototype.getAsFloat32Array=Ke.prototype.ia,Ke.prototype.getAsUint8Array=Ke.prototype.ja,Ke.prototype.hasWebGLTexture=Ke.prototype.R,Ke.prototype.hasFloat32Array=Ke.prototype.ka,Ke.prototype.hasUint8Array=Ke.prototype.Fa;var Ng=250,Vw={color:"white",lineWidth:4,radius:6};function uf(n){return{...Vw,fillColor:(n=n||{}).color,...n}}function us(n,t){return n instanceof Function?n(t):n}function Fg(n,t,e){return Math.max(Math.min(t,e),Math.min(Math.max(t,e),n))}function Ra(n){if(!n.l)throw Error("CPU rendering requested but CanvasRenderingContext2D not provided.");return n.l}function za(n){if(!n.j)throw Error("GPU rendering requested but WebGL2RenderingContext not provided.");return n.j}function Og(n,t,e){if(t.R())e(t.N());else{let i=t.ka()?t.ia():t.ja();n.m=n.m??new Vo;let s=za(n);e((n=new Ke([i],t.m,!1,s.canvas,n.m,t.width,t.height)).N()),n.close()}}function Bg(n,t,e,i){let s=(function(a){return a.g||(a.g=new zw),a.g})(n),r=za(n),o=Array.isArray(e)?new ImageData(new Uint8ClampedArray(e),1,1):e;Za(s,r,!0,(()=>{(function(c,h,l,d){let u=c.g;if(u.activeTexture(u.TEXTURE0),u.bindTexture(u.TEXTURE_2D,h),u.activeTexture(u.TEXTURE1),u.bindTexture(u.TEXTURE_2D,c.C),u.texImage2D(u.TEXTURE_2D,0,u.RGBA,u.RGBA,u.UNSIGNED_BYTE,l),c.I&&(function(f,m){if(f!==m)return!1;f=f.entries(),m=m.entries();for(let[_,g]of f){f=_;let p=g,M=m.next();if(M.done)return!1;let[b,y]=M.value;if(f!==b||p[0]!==y[0]||p[1]!==y[1]||p[2]!==y[2]||p[3]!==y[3])return!1}return!!m.next().done})(c.I,d))u.activeTexture(u.TEXTURE2),u.bindTexture(u.TEXTURE_2D,c.j);else{c.I=d;let f=Array(1024).fill(0);d.forEach(((m,_)=>{if(m.length!==4)throw Error(`Color at index ${_} is not a four-channel value.`);f[4*_]=m[0],f[4*_+1]=m[1],f[4*_+2]=m[2],f[4*_+3]=m[3]})),u.activeTexture(u.TEXTURE2),u.bindTexture(u.TEXTURE_2D,c.j),u.texImage2D(u.TEXTURE_2D,0,u.RGBA,256,1,0,u.RGBA,u.UNSIGNED_BYTE,new Uint8Array(f))}})(s,t,o,i),r.clearColor(0,0,0,0),r.clear(r.COLOR_BUFFER_BIT),r.drawArrays(r.TRIANGLE_FAN,0,4);let a=s.g;a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,null),a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,null),a.activeTexture(a.TEXTURE2),a.bindTexture(a.TEXTURE_2D,null)}))}function kg(n,t,e,i){let s=za(n),r=(function(c){return c.h||(c.h=new Hw),c.h})(n),o=Array.isArray(e)?new ImageData(new Uint8ClampedArray(e),1,1):e,a=Array.isArray(i)?new ImageData(new Uint8ClampedArray(i),1,1):i;Za(r,s,!0,(()=>{var c=r.g;c.activeTexture(c.TEXTURE0),c.bindTexture(c.TEXTURE_2D,t),c.activeTexture(c.TEXTURE1),c.bindTexture(c.TEXTURE_2D,r.j),c.texImage2D(c.TEXTURE_2D,0,c.RGBA,c.RGBA,c.UNSIGNED_BYTE,o),c.activeTexture(c.TEXTURE2),c.bindTexture(c.TEXTURE_2D,r.C),c.texImage2D(c.TEXTURE_2D,0,c.RGBA,c.RGBA,c.UNSIGNED_BYTE,a),s.clearColor(0,0,0,0),s.clear(s.COLOR_BUFFER_BIT),s.drawArrays(s.TRIANGLE_FAN,0,4),s.bindTexture(s.TEXTURE_2D,null),(c=r.g).activeTexture(c.TEXTURE0),c.bindTexture(c.TEXTURE_2D,null),c.activeTexture(c.TEXTURE1),c.bindTexture(c.TEXTURE_2D,null),c.activeTexture(c.TEXTURE2),c.bindTexture(c.TEXTURE_2D,null)}))}var In=class{constructor(n,t){typeof CanvasRenderingContext2D<"u"&&n instanceof CanvasRenderingContext2D||n instanceof OffscreenCanvasRenderingContext2D?(this.l=n,this.j=t):this.j=n}ya(n,t){if(n){var e=Ra(this);t=uf(t),e.save();var i=e.canvas,s=0;for(let r of n)e.fillStyle=us(t.fillColor,{index:s,from:r}),e.strokeStyle=us(t.color,{index:s,from:r}),e.lineWidth=us(t.lineWidth,{index:s,from:r}),(n=new Path2D).arc(r.x*i.width,r.y*i.height,us(t.radius,{index:s,from:r}),0,2*Math.PI),e.fill(n),e.stroke(n),++s;e.restore()}}xa(n,t,e){if(n&&t){var i=Ra(this);e=uf(e),i.save();var s=i.canvas,r=0;for(let o of t){i.beginPath(),t=n[o.start];let a=n[o.end];t&&a&&(i.strokeStyle=us(e.color,{index:r,from:t,to:a}),i.lineWidth=us(e.lineWidth,{index:r,from:t,to:a}),i.moveTo(t.x*s.width,t.y*s.height),i.lineTo(a.x*s.width,a.y*s.height)),++r,i.stroke()}i.restore()}}ua(n,t){let e=Ra(this);t=uf(t),e.save(),e.beginPath(),e.lineWidth=us(t.lineWidth,{}),e.strokeStyle=us(t.color,{}),e.fillStyle=us(t.fillColor,{}),e.moveTo(n.originX,n.originY),e.lineTo(n.originX+n.width,n.originY),e.lineTo(n.originX+n.width,n.originY+n.height),e.lineTo(n.originX,n.originY+n.height),e.lineTo(n.originX,n.originY),e.stroke(),e.fill(),e.restore()}va(n,t,e=[0,0,0,255]){this.l?(function(i,s,r,o){let a=za(i);Og(i,s,(c=>{Bg(i,c,r,o),(c=Ra(i)).drawImage(a.canvas,0,0,c.canvas.width,c.canvas.height)}))})(this,n,e,t):Bg(this,n.N(),e,t)}wa(n,t,e){this.l?(function(i,s,r,o){let a=za(i);Og(i,s,(c=>{kg(i,c,r,o),(c=Ra(i)).drawImage(a.canvas,0,0,c.canvas.width,c.canvas.height)}))})(this,n,t,e):kg(this,n.N(),t,e)}close(){this.g?.close(),this.g=void 0,this.h?.close(),this.h=void 0,this.m?.close(),this.m=void 0}};function Oi(n,t){switch(t){case 0:return n.g.find((e=>e instanceof ImageData));case 1:return n.g.find((e=>typeof ImageBitmap<"u"&&e instanceof ImageBitmap));case 2:return n.g.find((e=>typeof WebGLTexture<"u"&&e instanceof WebGLTexture));default:throw Error(`Type is not supported: ${t}`)}}function Y_(n){var t=Oi(n,0);if(!t){t=Ro(n);let e=mh(n),i=new Uint8Array(n.width*n.height*4);ph(e,t,Nl(n)),t.readPixels(0,0,n.width,n.height,t.RGBA,t.UNSIGNED_BYTE,i),xp(e),t=new ImageData(new Uint8ClampedArray(i.buffer),n.width,n.height),n.g.push(t)}return t}function Nl(n){let t=Oi(n,2);if(!t){let e=Ro(n);t=Fl(n);let i=Oi(n,1)||Y_(n);e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,i),Pa(n)}return t}function Ro(n){if(!n.canvas)throw Error("Conversion to different image formats require that a canvas is passed when initializing the image.");return n.h||(n.h=Tn(n.canvas.getContext("webgl2"),"You cannot use a canvas that is already bound to a different type of rendering context.")),n.h}function mh(n){return n.l||(n.l=new Vo),n.l}function Fl(n){let t=Ro(n);t.viewport(0,0,n.width,n.height),t.activeTexture(t.TEXTURE0);let e=Oi(n,2);return e||(e=Bs(mh(n),t),n.g.push(e),n.m=!0),t.bindTexture(t.TEXTURE_2D,e),e}function Pa(n){n.h.bindTexture(n.h.TEXTURE_2D,null)}function zg(n){let t=Ro(n);return Za(mh(n),t,!0,(()=>(function(e,i){let s=e.canvas;if(s.width===e.width&&s.height===e.height)return i();let r=s.width,o=s.height;return s.width=e.width,s.height=e.height,e=i(),s.width=r,s.height=o,e})(n,(()=>{if(t.bindFramebuffer(t.FRAMEBUFFER,null),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT),t.drawArrays(t.TRIANGLE_FAN,0,4),!(n.canvas instanceof OffscreenCanvas))throw Error("Conversion to ImageBitmap requires that the MediaPipe Tasks is initialized with an OffscreenCanvas");return n.canvas.transferToImageBitmap()}))))}In.prototype.close=In.prototype.close,In.prototype.drawConfidenceMask=In.prototype.wa,In.prototype.drawCategoryMask=In.prototype.va,In.prototype.drawBoundingBox=In.prototype.ua,In.prototype.drawConnectors=In.prototype.xa,In.prototype.drawLandmarks=In.prototype.ya,In.lerp=function(n,t,e,i,s){return Fg(i*(1-(n-t)/(e-t))+s*(1-(e-n)/(e-t)),i,s)},In.clamp=Fg;var hn=class{constructor(n,t,e,i,s,r,o){this.g=n,this.j=t,this.m=e,this.canvas=i,this.l=s,this.width=r,this.height=o,(this.j||this.m)&&--Hg===0&&console.error("You seem to be creating MPImage instances without invoking .close(). This leaks resources.")}Ea(){return!!Oi(this,0)}la(){return!!Oi(this,1)}R(){return!!Oi(this,2)}Ca(){return Y_(this)}Ba(){var n=Oi(this,1);return n||(Nl(this),Fl(this),n=zg(this),Pa(this),this.g.push(n),this.j=!0),n}N(){return Nl(this)}clone(){let n=[];for(let t of this.g){let e;if(t instanceof ImageData)e=new ImageData(t.data,this.width,this.height);else if(t instanceof WebGLTexture){let i=Ro(this),s=mh(this);i.activeTexture(i.TEXTURE1),e=Bs(s,i),i.bindTexture(i.TEXTURE_2D,e),i.texImage2D(i.TEXTURE_2D,0,i.RGBA,this.width,this.height,0,i.RGBA,i.UNSIGNED_BYTE,null),i.bindTexture(i.TEXTURE_2D,null),ph(s,i,e),Za(s,i,!1,(()=>{Fl(this),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.drawArrays(i.TRIANGLE_FAN,0,4),Pa(this)})),xp(s),Pa(this)}else{if(!(t instanceof ImageBitmap))throw Error(`Type is not supported: ${t}`);Nl(this),Fl(this),e=zg(this),Pa(this)}n.push(e)}return new hn(n,this.la(),this.R(),this.canvas,this.l,this.width,this.height)}close(){this.j&&Oi(this,1).close(),this.m&&Ro(this).deleteTexture(Oi(this,2)),Hg=-1}};hn.prototype.close=hn.prototype.close,hn.prototype.clone=hn.prototype.clone,hn.prototype.getAsWebGLTexture=hn.prototype.N,hn.prototype.getAsImageBitmap=hn.prototype.Ba,hn.prototype.getAsImageData=hn.prototype.Ca,hn.prototype.hasWebGLTexture=hn.prototype.R,hn.prototype.hasImageBitmap=hn.prototype.la,hn.prototype.hasImageData=hn.prototype.Ea;var Hg=250;function bi(...n){return n.map((([t,e])=>({start:t,end:e})))}var Gw=(function(n){return class extends n{Ja(){this.i._registerModelResourcesGraphService()}}})((Vg=class{constructor(n,t){this.l=!0,this.i=n,this.g=null,this.h=0,this.m=typeof this.i._addIntToInputStream=="function",t!==void 0?this.i.canvas=t:V_()?this.i.canvas=new OffscreenCanvas(1,1):(console.warn("OffscreenCanvas not supported and GraphRunner constructor glCanvas parameter is undefined. Creating backup canvas."),this.i.canvas=document.createElement("canvas"))}async initializeGraph(n){let t=await(await fetch(n)).arrayBuffer();n=!(n.endsWith(".pbtxt")||n.endsWith(".textproto")),this.setGraph(new Uint8Array(t),n)}setGraphFromString(n){this.setGraph(new TextEncoder().encode(n),!1)}setGraph(n,t){let e=n.length,i=this.i._malloc(e);this.i.HEAPU8.set(n,i),t?this.i._changeBinaryGraph(e,i):this.i._changeTextGraph(e,i),this.i._free(i)}configureAudio(n,t,e,i,s){this.i._configureAudio||console.warn('Attempting to use configureAudio without support for input audio. Is build dep ":gl_graph_runner_audio" missing?'),Lt(this,i||"input_audio",(r=>{Lt(this,s=s||"audio_header",(o=>{this.i._configureAudio(r,o,n,t??0,e)}))}))}setAutoResizeCanvas(n){this.l=n}setAutoRenderToScreen(n){this.i._setAutoRenderToScreen(n)}setGpuBufferVerticalFlip(n){this.i.gpuOriginForWebTexturesIsBottomLeft=n}ca(n){Ni(this,"__graph_config__",(t=>{n(t)})),Lt(this,"__graph_config__",(t=>{this.i._getGraphConfig(t,void 0)})),delete this.i.simpleListeners.__graph_config__}attachErrorListener(n){this.i.errorListener=n}attachEmptyPacketListener(n,t){this.i.emptyPacketListeners=this.i.emptyPacketListeners||{},this.i.emptyPacketListeners[n]=t}addAudioToStream(n,t,e){this.addAudioToStreamWithShape(n,0,0,t,e)}addAudioToStreamWithShape(n,t,e,i,s){let r=4*n.length;this.h!==r&&(this.g&&this.i._free(this.g),this.g=this.i._malloc(r),this.h=r),this.i.HEAPF32.set(n,this.g/4),Lt(this,i,(o=>{this.i._addAudioToInputStream(this.g,t,e,o,s)}))}addGpuBufferToStream(n,t,e){Lt(this,t,(i=>{let[s,r]=Ig(this,n,i);this.i._addBoundTextureToStream(i,s,r,e)}))}addBoolToStream(n,t,e){Lt(this,t,(i=>{this.i._addBoolToInputStream(n,i,e)}))}addDoubleToStream(n,t,e){Lt(this,t,(i=>{this.i._addDoubleToInputStream(n,i,e)}))}addFloatToStream(n,t,e){Lt(this,t,(i=>{this.i._addFloatToInputStream(n,i,e)}))}addIntToStream(n,t,e){Lt(this,t,(i=>{this.i._addIntToInputStream(n,i,e)}))}addUintToStream(n,t,e){Lt(this,t,(i=>{this.i._addUintToInputStream(n,i,e)}))}addStringToStream(n,t,e){Lt(this,t,(i=>{Lt(this,n,(s=>{this.i._addStringToInputStream(s,i,e)}))}))}addStringRecordToStream(n,t,e){Lt(this,t,(i=>{Pg(this,Object.keys(n),(s=>{Pg(this,Object.values(n),(r=>{this.i._addFlatHashMapToInputStream(s,r,Object.keys(n).length,i,e)}))}))}))}addProtoToStream(n,t,e,i){Lt(this,e,(s=>{Lt(this,t,(r=>{let o=this.i._malloc(n.length);this.i.HEAPU8.set(n,o),this.i._addProtoToInputStream(o,n.length,r,s,i),this.i._free(o)}))}))}addEmptyPacketToStream(n,t){Lt(this,n,(e=>{this.i._addEmptyPacketToInputStream(e,t)}))}addBoolVectorToStream(n,t,e){Lt(this,t,(i=>{let s=this.i._allocateBoolVector(n.length);if(!s)throw Error("Unable to allocate new bool vector on heap.");for(let r of n)this.i._addBoolVectorEntry(s,r);this.i._addBoolVectorToInputStream(s,i,e)}))}addDoubleVectorToStream(n,t,e){Lt(this,t,(i=>{let s=this.i._allocateDoubleVector(n.length);if(!s)throw Error("Unable to allocate new double vector on heap.");for(let r of n)this.i._addDoubleVectorEntry(s,r);this.i._addDoubleVectorToInputStream(s,i,e)}))}addFloatVectorToStream(n,t,e){Lt(this,t,(i=>{let s=this.i._allocateFloatVector(n.length);if(!s)throw Error("Unable to allocate new float vector on heap.");for(let r of n)this.i._addFloatVectorEntry(s,r);this.i._addFloatVectorToInputStream(s,i,e)}))}addIntVectorToStream(n,t,e){Lt(this,t,(i=>{let s=this.i._allocateIntVector(n.length);if(!s)throw Error("Unable to allocate new int vector on heap.");for(let r of n)this.i._addIntVectorEntry(s,r);this.i._addIntVectorToInputStream(s,i,e)}))}addUintVectorToStream(n,t,e){Lt(this,t,(i=>{let s=this.i._allocateUintVector(n.length);if(!s)throw Error("Unable to allocate new unsigned int vector on heap.");for(let r of n)this.i._addUintVectorEntry(s,r);this.i._addUintVectorToInputStream(s,i,e)}))}addStringVectorToStream(n,t,e){Lt(this,t,(i=>{let s=this.i._allocateStringVector(n.length);if(!s)throw Error("Unable to allocate new string vector on heap.");for(let r of n)Lt(this,r,(o=>{this.i._addStringVectorEntry(s,o)}));this.i._addStringVectorToInputStream(s,i,e)}))}addBoolToInputSidePacket(n,t){Lt(this,t,(e=>{this.i._addBoolToInputSidePacket(n,e)}))}addDoubleToInputSidePacket(n,t){Lt(this,t,(e=>{this.i._addDoubleToInputSidePacket(n,e)}))}addFloatToInputSidePacket(n,t){Lt(this,t,(e=>{this.i._addFloatToInputSidePacket(n,e)}))}addIntToInputSidePacket(n,t){Lt(this,t,(e=>{this.i._addIntToInputSidePacket(n,e)}))}addUintToInputSidePacket(n,t){Lt(this,t,(e=>{this.i._addUintToInputSidePacket(n,e)}))}addStringToInputSidePacket(n,t){Lt(this,t,(e=>{Lt(this,n,(i=>{this.i._addStringToInputSidePacket(i,e)}))}))}addProtoToInputSidePacket(n,t,e){Lt(this,e,(i=>{Lt(this,t,(s=>{let r=this.i._malloc(n.length);this.i.HEAPU8.set(n,r),this.i._addProtoToInputSidePacket(r,n.length,s,i),this.i._free(r)}))}))}addBoolVectorToInputSidePacket(n,t){Lt(this,t,(e=>{let i=this.i._allocateBoolVector(n.length);if(!i)throw Error("Unable to allocate new bool vector on heap.");for(let s of n)this.i._addBoolVectorEntry(i,s);this.i._addBoolVectorToInputSidePacket(i,e)}))}addDoubleVectorToInputSidePacket(n,t){Lt(this,t,(e=>{let i=this.i._allocateDoubleVector(n.length);if(!i)throw Error("Unable to allocate new double vector on heap.");for(let s of n)this.i._addDoubleVectorEntry(i,s);this.i._addDoubleVectorToInputSidePacket(i,e)}))}addFloatVectorToInputSidePacket(n,t){Lt(this,t,(e=>{let i=this.i._allocateFloatVector(n.length);if(!i)throw Error("Unable to allocate new float vector on heap.");for(let s of n)this.i._addFloatVectorEntry(i,s);this.i._addFloatVectorToInputSidePacket(i,e)}))}addIntVectorToInputSidePacket(n,t){Lt(this,t,(e=>{let i=this.i._allocateIntVector(n.length);if(!i)throw Error("Unable to allocate new int vector on heap.");for(let s of n)this.i._addIntVectorEntry(i,s);this.i._addIntVectorToInputSidePacket(i,e)}))}addUintVectorToInputSidePacket(n,t){Lt(this,t,(e=>{let i=this.i._allocateUintVector(n.length);if(!i)throw Error("Unable to allocate new unsigned int vector on heap.");for(let s of n)this.i._addUintVectorEntry(i,s);this.i._addUintVectorToInputSidePacket(i,e)}))}addStringVectorToInputSidePacket(n,t){Lt(this,t,(e=>{let i=this.i._allocateStringVector(n.length);if(!i)throw Error("Unable to allocate new string vector on heap.");for(let s of n)Lt(this,s,(r=>{this.i._addStringVectorEntry(i,r)}));this.i._addStringVectorToInputSidePacket(i,e)}))}attachBoolListener(n,t){Ni(this,n,t),Lt(this,n,(e=>{this.i._attachBoolListener(e)}))}attachBoolVectorListener(n,t){Ds(this,n,t),Lt(this,n,(e=>{this.i._attachBoolVectorListener(e)}))}attachIntListener(n,t){Ni(this,n,t),Lt(this,n,(e=>{this.i._attachIntListener(e)}))}attachIntVectorListener(n,t){Ds(this,n,t),Lt(this,n,(e=>{this.i._attachIntVectorListener(e)}))}attachUintListener(n,t){Ni(this,n,t),Lt(this,n,(e=>{this.i._attachUintListener(e)}))}attachUintVectorListener(n,t){Ds(this,n,t),Lt(this,n,(e=>{this.i._attachUintVectorListener(e)}))}attachDoubleListener(n,t){Ni(this,n,t),Lt(this,n,(e=>{this.i._attachDoubleListener(e)}))}attachDoubleVectorListener(n,t){Ds(this,n,t),Lt(this,n,(e=>{this.i._attachDoubleVectorListener(e)}))}attachFloatListener(n,t){Ni(this,n,t),Lt(this,n,(e=>{this.i._attachFloatListener(e)}))}attachFloatVectorListener(n,t){Ds(this,n,t),Lt(this,n,(e=>{this.i._attachFloatVectorListener(e)}))}attachStringListener(n,t){Ni(this,n,t),Lt(this,n,(e=>{this.i._attachStringListener(e)}))}attachStringVectorListener(n,t){Ds(this,n,t),Lt(this,n,(e=>{this.i._attachStringVectorListener(e)}))}attachProtoListener(n,t,e){Ni(this,n,t),Lt(this,n,(i=>{this.i._attachProtoListener(i,e||!1)}))}attachProtoVectorListener(n,t,e){Ds(this,n,t),Lt(this,n,(i=>{this.i._attachProtoVectorListener(i,e||!1)}))}attachAudioListener(n,t,e){this.i._attachAudioListener||console.warn('Attempting to use attachAudioListener without support for output audio. Is build dep ":gl_graph_runner_audio_out" missing?'),Ni(this,n,((i,s)=>{i=new Float32Array(i.buffer,i.byteOffset,i.length/4),t(i,s)})),Lt(this,n,(i=>{this.i._attachAudioListener(i,e||!1)}))}finishProcessing(){this.i._waitUntilIdle()}closeGraph(){this.i._closeGraph(),this.i.simpleListeners=void 0,this.i.emptyPacketListeners=void 0}},class extends Vg{get ga(){return this.i}pa(n,t,e){Lt(this,t,(i=>{let[s,r]=Ig(this,n,i);this.ga._addBoundTextureAsImageToStream(i,s,r,e)}))}Z(n,t){Ni(this,n,t),Lt(this,n,(e=>{this.ga._attachImageListener(e)}))}aa(n,t){Ds(this,n,t),Lt(this,n,(e=>{this.ga._attachImageVectorListener(e)}))}})),Vg,Si=class extends Gw{};async function re(n,t,e){return(async function(i,s,r,o){return kw(i,s,r,o)})(n,e.canvas??(V_()?void 0:document.createElement("canvas")),t,e)}function $_(n,t,e,i){if(n.U){let r=new __;if(e?.regionOfInterest){if(!n.oa)throw Error("This task doesn't support region-of-interest.");var s=e.regionOfInterest;if(s.left>=s.right||s.top>=s.bottom)throw Error("Expected RectF with left < right and top < bottom.");if(s.left<0||s.top<0||s.right>1||s.bottom>1)throw Error("Expected RectF values to be in [0,1].");Nt(r,1,(s.left+s.right)/2),Nt(r,2,(s.top+s.bottom)/2),Nt(r,4,s.right-s.left),Nt(r,3,s.bottom-s.top)}else Nt(r,1,.5),Nt(r,2,.5),Nt(r,4,1),Nt(r,3,1);if(e?.rotationDegrees){if(e?.rotationDegrees%90!=0)throw Error("Expected rotation to be a multiple of 90\xB0.");if(Nt(r,5,-Math.PI*e.rotationDegrees/180),e?.rotationDegrees%180!=0){let[o,a]=G_(t);e=He(r,3)*a/o,s=He(r,4)*o/a,Nt(r,4,e),Nt(r,3,s)}}n.g.addProtoToStream(r.g(),"mediapipe.NormalizedRect",n.U,i)}n.g.pa(t,n.X,i??performance.now()),n.finishProcessing()}function wi(n,t,e){if(n.baseOptions?.g())throw Error("Task is not initialized with image mode. 'runningMode' must be set to 'IMAGE'.");$_(n,t,e,n.C+1)}function Xi(n,t,e,i){if(!n.baseOptions?.g())throw Error("Task is not initialized with video mode. 'runningMode' must be set to 'VIDEO'.");$_(n,t,e,i)}function Co(n,t,e,i){var s=t.data;let r=t.width,o=r*(t=t.height);if((s instanceof Uint8Array||s instanceof Float32Array)&&s.length!==o)throw Error("Unsupported channel count: "+s.length/o);return n=new Ke([s],e,!1,n.g.i.canvas,n.P,r,t),i?n.clone():n}var qn=class extends Ef{constructor(n,t,e,i){super(n),this.g=n,this.X=t,this.U=e,this.oa=i,this.P=new Vo}l(n,t=!0){if("runningMode"in n&&_e(this.baseOptions,2,Ba(!!n.runningMode&&n.runningMode!=="IMAGE")),n.canvas!==void 0&&this.g.i.canvas!==n.canvas)throw Error("You must create a new task to reset the canvas.");return super.l(n,t)}close(){this.P.close(),super.close()}};qn.prototype.close=qn.prototype.close;var si=class extends qn{constructor(n,t){super(new Si(n,t),"image_in","norm_rect_in",!1),this.j={detections:[]},Bt(n=this.h=new hh,0,1,t=new ze),Nt(this.h,2,.5),Nt(this.h,3,.3)}get baseOptions(){return ae(this.h,ze,1)}set baseOptions(n){Bt(this.h,0,1,n)}o(n){return"minDetectionConfidence"in n&&Nt(this.h,2,n.minDetectionConfidence??.5),"minSuppressionThreshold"in n&&Nt(this.h,3,n.minSuppressionThreshold??.3),this.l(n)}F(n,t){return this.j={detections:[]},wi(this,n,t),this.j}G(n,t,e){return this.j={detections:[]},Xi(this,n,e,t),this.j}m(){var n=new $n;Ne(n,"image_in"),Ne(n,"norm_rect_in"),ce(n,"detections");let t=new Yn;Gi(t,ww,this.h);let e=new Ln;Xn(e,2,"mediapipe.tasks.vision.face_detector.FaceDetectorGraph"),Ce(e,"IMAGE:image_in"),Ce(e,"NORM_RECT:norm_rect_in"),ne(e,"DETECTIONS:detections"),e.o(t),li(n,e),this.g.attachProtoVectorListener("detections",((i,s)=>{for(let r of i)i=p_(r),this.j.detections.push(z_(i));Mt(this,s)})),this.g.attachEmptyPacketListener("detections",(i=>{Mt(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};si.prototype.detectForVideo=si.prototype.G,si.prototype.detect=si.prototype.F,si.prototype.setOptions=si.prototype.o,si.createFromModelPath=async function(n,t){return re(si,n,{baseOptions:{modelAssetPath:t}})},si.createFromModelBuffer=function(n,t){return re(si,n,{baseOptions:{modelAssetBuffer:t}})},si.createFromOptions=function(n,t){return re(si,n,t)};var Mp=bi([61,146],[146,91],[91,181],[181,84],[84,17],[17,314],[314,405],[405,321],[321,375],[375,291],[61,185],[185,40],[40,39],[39,37],[37,0],[0,267],[267,269],[269,270],[270,409],[409,291],[78,95],[95,88],[88,178],[178,87],[87,14],[14,317],[317,402],[402,318],[318,324],[324,308],[78,191],[191,80],[80,81],[81,82],[82,13],[13,312],[312,311],[311,310],[310,415],[415,308]),bp=bi([263,249],[249,390],[390,373],[373,374],[374,380],[380,381],[381,382],[382,362],[263,466],[466,388],[388,387],[387,386],[386,385],[385,384],[384,398],[398,362]),Sp=bi([276,283],[283,282],[282,295],[295,285],[300,293],[293,334],[334,296],[296,336]),Z_=bi([474,475],[475,476],[476,477],[477,474]),wp=bi([33,7],[7,163],[163,144],[144,145],[145,153],[153,154],[154,155],[155,133],[33,246],[246,161],[161,160],[160,159],[159,158],[158,157],[157,173],[173,133]),Ep=bi([46,53],[53,52],[52,65],[65,55],[70,63],[63,105],[105,66],[66,107]),J_=bi([469,470],[470,471],[471,472],[472,469]),Tp=bi([10,338],[338,297],[297,332],[332,284],[284,251],[251,389],[389,356],[356,454],[454,323],[323,361],[361,288],[288,397],[397,365],[365,379],[379,378],[378,400],[400,377],[377,152],[152,148],[148,176],[176,149],[149,150],[150,136],[136,172],[172,58],[58,132],[132,93],[93,234],[234,127],[127,162],[162,21],[21,54],[54,103],[103,67],[67,109],[109,10]),j_=[...Mp,...bp,...Sp,...wp,...Ep,...Tp],K_=bi([127,34],[34,139],[139,127],[11,0],[0,37],[37,11],[232,231],[231,120],[120,232],[72,37],[37,39],[39,72],[128,121],[121,47],[47,128],[232,121],[121,128],[128,232],[104,69],[69,67],[67,104],[175,171],[171,148],[148,175],[118,50],[50,101],[101,118],[73,39],[39,40],[40,73],[9,151],[151,108],[108,9],[48,115],[115,131],[131,48],[194,204],[204,211],[211,194],[74,40],[40,185],[185,74],[80,42],[42,183],[183,80],[40,92],[92,186],[186,40],[230,229],[229,118],[118,230],[202,212],[212,214],[214,202],[83,18],[18,17],[17,83],[76,61],[61,146],[146,76],[160,29],[29,30],[30,160],[56,157],[157,173],[173,56],[106,204],[204,194],[194,106],[135,214],[214,192],[192,135],[203,165],[165,98],[98,203],[21,71],[71,68],[68,21],[51,45],[45,4],[4,51],[144,24],[24,23],[23,144],[77,146],[146,91],[91,77],[205,50],[50,187],[187,205],[201,200],[200,18],[18,201],[91,106],[106,182],[182,91],[90,91],[91,181],[181,90],[85,84],[84,17],[17,85],[206,203],[203,36],[36,206],[148,171],[171,140],[140,148],[92,40],[40,39],[39,92],[193,189],[189,244],[244,193],[159,158],[158,28],[28,159],[247,246],[246,161],[161,247],[236,3],[3,196],[196,236],[54,68],[68,104],[104,54],[193,168],[168,8],[8,193],[117,228],[228,31],[31,117],[189,193],[193,55],[55,189],[98,97],[97,99],[99,98],[126,47],[47,100],[100,126],[166,79],[79,218],[218,166],[155,154],[154,26],[26,155],[209,49],[49,131],[131,209],[135,136],[136,150],[150,135],[47,126],[126,217],[217,47],[223,52],[52,53],[53,223],[45,51],[51,134],[134,45],[211,170],[170,140],[140,211],[67,69],[69,108],[108,67],[43,106],[106,91],[91,43],[230,119],[119,120],[120,230],[226,130],[130,247],[247,226],[63,53],[53,52],[52,63],[238,20],[20,242],[242,238],[46,70],[70,156],[156,46],[78,62],[62,96],[96,78],[46,53],[53,63],[63,46],[143,34],[34,227],[227,143],[123,117],[117,111],[111,123],[44,125],[125,19],[19,44],[236,134],[134,51],[51,236],[216,206],[206,205],[205,216],[154,153],[153,22],[22,154],[39,37],[37,167],[167,39],[200,201],[201,208],[208,200],[36,142],[142,100],[100,36],[57,212],[212,202],[202,57],[20,60],[60,99],[99,20],[28,158],[158,157],[157,28],[35,226],[226,113],[113,35],[160,159],[159,27],[27,160],[204,202],[202,210],[210,204],[113,225],[225,46],[46,113],[43,202],[202,204],[204,43],[62,76],[76,77],[77,62],[137,123],[123,116],[116,137],[41,38],[38,72],[72,41],[203,129],[129,142],[142,203],[64,98],[98,240],[240,64],[49,102],[102,64],[64,49],[41,73],[73,74],[74,41],[212,216],[216,207],[207,212],[42,74],[74,184],[184,42],[169,170],[170,211],[211,169],[170,149],[149,176],[176,170],[105,66],[66,69],[69,105],[122,6],[6,168],[168,122],[123,147],[147,187],[187,123],[96,77],[77,90],[90,96],[65,55],[55,107],[107,65],[89,90],[90,180],[180,89],[101,100],[100,120],[120,101],[63,105],[105,104],[104,63],[93,137],[137,227],[227,93],[15,86],[86,85],[85,15],[129,102],[102,49],[49,129],[14,87],[87,86],[86,14],[55,8],[8,9],[9,55],[100,47],[47,121],[121,100],[145,23],[23,22],[22,145],[88,89],[89,179],[179,88],[6,122],[122,196],[196,6],[88,95],[95,96],[96,88],[138,172],[172,136],[136,138],[215,58],[58,172],[172,215],[115,48],[48,219],[219,115],[42,80],[80,81],[81,42],[195,3],[3,51],[51,195],[43,146],[146,61],[61,43],[171,175],[175,199],[199,171],[81,82],[82,38],[38,81],[53,46],[46,225],[225,53],[144,163],[163,110],[110,144],[52,65],[65,66],[66,52],[229,228],[228,117],[117,229],[34,127],[127,234],[234,34],[107,108],[108,69],[69,107],[109,108],[108,151],[151,109],[48,64],[64,235],[235,48],[62,78],[78,191],[191,62],[129,209],[209,126],[126,129],[111,35],[35,143],[143,111],[117,123],[123,50],[50,117],[222,65],[65,52],[52,222],[19,125],[125,141],[141,19],[221,55],[55,65],[65,221],[3,195],[195,197],[197,3],[25,7],[7,33],[33,25],[220,237],[237,44],[44,220],[70,71],[71,139],[139,70],[122,193],[193,245],[245,122],[247,130],[130,33],[33,247],[71,21],[21,162],[162,71],[170,169],[169,150],[150,170],[188,174],[174,196],[196,188],[216,186],[186,92],[92,216],[2,97],[97,167],[167,2],[141,125],[125,241],[241,141],[164,167],[167,37],[37,164],[72,38],[38,12],[12,72],[38,82],[82,13],[13,38],[63,68],[68,71],[71,63],[226,35],[35,111],[111,226],[101,50],[50,205],[205,101],[206,92],[92,165],[165,206],[209,198],[198,217],[217,209],[165,167],[167,97],[97,165],[220,115],[115,218],[218,220],[133,112],[112,243],[243,133],[239,238],[238,241],[241,239],[214,135],[135,169],[169,214],[190,173],[173,133],[133,190],[171,208],[208,32],[32,171],[125,44],[44,237],[237,125],[86,87],[87,178],[178,86],[85,86],[86,179],[179,85],[84,85],[85,180],[180,84],[83,84],[84,181],[181,83],[201,83],[83,182],[182,201],[137,93],[93,132],[132,137],[76,62],[62,183],[183,76],[61,76],[76,184],[184,61],[57,61],[61,185],[185,57],[212,57],[57,186],[186,212],[214,207],[207,187],[187,214],[34,143],[143,156],[156,34],[79,239],[239,237],[237,79],[123,137],[137,177],[177,123],[44,1],[1,4],[4,44],[201,194],[194,32],[32,201],[64,102],[102,129],[129,64],[213,215],[215,138],[138,213],[59,166],[166,219],[219,59],[242,99],[99,97],[97,242],[2,94],[94,141],[141,2],[75,59],[59,235],[235,75],[24,110],[110,228],[228,24],[25,130],[130,226],[226,25],[23,24],[24,229],[229,23],[22,23],[23,230],[230,22],[26,22],[22,231],[231,26],[112,26],[26,232],[232,112],[189,190],[190,243],[243,189],[221,56],[56,190],[190,221],[28,56],[56,221],[221,28],[27,28],[28,222],[222,27],[29,27],[27,223],[223,29],[30,29],[29,224],[224,30],[247,30],[30,225],[225,247],[238,79],[79,20],[20,238],[166,59],[59,75],[75,166],[60,75],[75,240],[240,60],[147,177],[177,215],[215,147],[20,79],[79,166],[166,20],[187,147],[147,213],[213,187],[112,233],[233,244],[244,112],[233,128],[128,245],[245,233],[128,114],[114,188],[188,128],[114,217],[217,174],[174,114],[131,115],[115,220],[220,131],[217,198],[198,236],[236,217],[198,131],[131,134],[134,198],[177,132],[132,58],[58,177],[143,35],[35,124],[124,143],[110,163],[163,7],[7,110],[228,110],[110,25],[25,228],[356,389],[389,368],[368,356],[11,302],[302,267],[267,11],[452,350],[350,349],[349,452],[302,303],[303,269],[269,302],[357,343],[343,277],[277,357],[452,453],[453,357],[357,452],[333,332],[332,297],[297,333],[175,152],[152,377],[377,175],[347,348],[348,330],[330,347],[303,304],[304,270],[270,303],[9,336],[336,337],[337,9],[278,279],[279,360],[360,278],[418,262],[262,431],[431,418],[304,408],[408,409],[409,304],[310,415],[415,407],[407,310],[270,409],[409,410],[410,270],[450,348],[348,347],[347,450],[422,430],[430,434],[434,422],[313,314],[314,17],[17,313],[306,307],[307,375],[375,306],[387,388],[388,260],[260,387],[286,414],[414,398],[398,286],[335,406],[406,418],[418,335],[364,367],[367,416],[416,364],[423,358],[358,327],[327,423],[251,284],[284,298],[298,251],[281,5],[5,4],[4,281],[373,374],[374,253],[253,373],[307,320],[320,321],[321,307],[425,427],[427,411],[411,425],[421,313],[313,18],[18,421],[321,405],[405,406],[406,321],[320,404],[404,405],[405,320],[315,16],[16,17],[17,315],[426,425],[425,266],[266,426],[377,400],[400,369],[369,377],[322,391],[391,269],[269,322],[417,465],[465,464],[464,417],[386,257],[257,258],[258,386],[466,260],[260,388],[388,466],[456,399],[399,419],[419,456],[284,332],[332,333],[333,284],[417,285],[285,8],[8,417],[346,340],[340,261],[261,346],[413,441],[441,285],[285,413],[327,460],[460,328],[328,327],[355,371],[371,329],[329,355],[392,439],[439,438],[438,392],[382,341],[341,256],[256,382],[429,420],[420,360],[360,429],[364,394],[394,379],[379,364],[277,343],[343,437],[437,277],[443,444],[444,283],[283,443],[275,440],[440,363],[363,275],[431,262],[262,369],[369,431],[297,338],[338,337],[337,297],[273,375],[375,321],[321,273],[450,451],[451,349],[349,450],[446,342],[342,467],[467,446],[293,334],[334,282],[282,293],[458,461],[461,462],[462,458],[276,353],[353,383],[383,276],[308,324],[324,325],[325,308],[276,300],[300,293],[293,276],[372,345],[345,447],[447,372],[352,345],[345,340],[340,352],[274,1],[1,19],[19,274],[456,248],[248,281],[281,456],[436,427],[427,425],[425,436],[381,256],[256,252],[252,381],[269,391],[391,393],[393,269],[200,199],[199,428],[428,200],[266,330],[330,329],[329,266],[287,273],[273,422],[422,287],[250,462],[462,328],[328,250],[258,286],[286,384],[384,258],[265,353],[353,342],[342,265],[387,259],[259,257],[257,387],[424,431],[431,430],[430,424],[342,353],[353,276],[276,342],[273,335],[335,424],[424,273],[292,325],[325,307],[307,292],[366,447],[447,345],[345,366],[271,303],[303,302],[302,271],[423,266],[266,371],[371,423],[294,455],[455,460],[460,294],[279,278],[278,294],[294,279],[271,272],[272,304],[304,271],[432,434],[434,427],[427,432],[272,407],[407,408],[408,272],[394,430],[430,431],[431,394],[395,369],[369,400],[400,395],[334,333],[333,299],[299,334],[351,417],[417,168],[168,351],[352,280],[280,411],[411,352],[325,319],[319,320],[320,325],[295,296],[296,336],[336,295],[319,403],[403,404],[404,319],[330,348],[348,349],[349,330],[293,298],[298,333],[333,293],[323,454],[454,447],[447,323],[15,16],[16,315],[315,15],[358,429],[429,279],[279,358],[14,15],[15,316],[316,14],[285,336],[336,9],[9,285],[329,349],[349,350],[350,329],[374,380],[380,252],[252,374],[318,402],[402,403],[403,318],[6,197],[197,419],[419,6],[318,319],[319,325],[325,318],[367,364],[364,365],[365,367],[435,367],[367,397],[397,435],[344,438],[438,439],[439,344],[272,271],[271,311],[311,272],[195,5],[5,281],[281,195],[273,287],[287,291],[291,273],[396,428],[428,199],[199,396],[311,271],[271,268],[268,311],[283,444],[444,445],[445,283],[373,254],[254,339],[339,373],[282,334],[334,296],[296,282],[449,347],[347,346],[346,449],[264,447],[447,454],[454,264],[336,296],[296,299],[299,336],[338,10],[10,151],[151,338],[278,439],[439,455],[455,278],[292,407],[407,415],[415,292],[358,371],[371,355],[355,358],[340,345],[345,372],[372,340],[346,347],[347,280],[280,346],[442,443],[443,282],[282,442],[19,94],[94,370],[370,19],[441,442],[442,295],[295,441],[248,419],[419,197],[197,248],[263,255],[255,359],[359,263],[440,275],[275,274],[274,440],[300,383],[383,368],[368,300],[351,412],[412,465],[465,351],[263,467],[467,466],[466,263],[301,368],[368,389],[389,301],[395,378],[378,379],[379,395],[412,351],[351,419],[419,412],[436,426],[426,322],[322,436],[2,164],[164,393],[393,2],[370,462],[462,461],[461,370],[164,0],[0,267],[267,164],[302,11],[11,12],[12,302],[268,12],[12,13],[13,268],[293,300],[300,301],[301,293],[446,261],[261,340],[340,446],[330,266],[266,425],[425,330],[426,423],[423,391],[391,426],[429,355],[355,437],[437,429],[391,327],[327,326],[326,391],[440,457],[457,438],[438,440],[341,382],[382,362],[362,341],[459,457],[457,461],[461,459],[434,430],[430,394],[394,434],[414,463],[463,362],[362,414],[396,369],[369,262],[262,396],[354,461],[461,457],[457,354],[316,403],[403,402],[402,316],[315,404],[404,403],[403,315],[314,405],[405,404],[404,314],[313,406],[406,405],[405,313],[421,418],[418,406],[406,421],[366,401],[401,361],[361,366],[306,408],[408,407],[407,306],[291,409],[409,408],[408,291],[287,410],[410,409],[409,287],[432,436],[436,410],[410,432],[434,416],[416,411],[411,434],[264,368],[368,383],[383,264],[309,438],[438,457],[457,309],[352,376],[376,401],[401,352],[274,275],[275,4],[4,274],[421,428],[428,262],[262,421],[294,327],[327,358],[358,294],[433,416],[416,367],[367,433],[289,455],[455,439],[439,289],[462,370],[370,326],[326,462],[2,326],[326,370],[370,2],[305,460],[460,455],[455,305],[254,449],[449,448],[448,254],[255,261],[261,446],[446,255],[253,450],[450,449],[449,253],[252,451],[451,450],[450,252],[256,452],[452,451],[451,256],[341,453],[453,452],[452,341],[413,464],[464,463],[463,413],[441,413],[413,414],[414,441],[258,442],[442,441],[441,258],[257,443],[443,442],[442,257],[259,444],[444,443],[443,259],[260,445],[445,444],[444,260],[467,342],[342,445],[445,467],[459,458],[458,250],[250,459],[289,392],[392,290],[290,289],[290,328],[328,460],[460,290],[376,433],[433,435],[435,376],[250,290],[290,392],[392,250],[411,416],[416,433],[433,411],[341,463],[463,464],[464,341],[453,464],[464,465],[465,453],[357,465],[465,412],[412,357],[343,412],[412,399],[399,343],[360,363],[363,440],[440,360],[437,399],[399,456],[456,437],[420,456],[456,363],[363,420],[401,435],[435,288],[288,401],[372,383],[383,353],[353,372],[339,255],[255,249],[249,339],[448,261],[261,255],[255,448],[133,243],[243,190],[190,133],[133,155],[155,112],[112,133],[33,246],[246,247],[247,33],[33,130],[130,25],[25,33],[398,384],[384,286],[286,398],[362,398],[398,414],[414,362],[362,463],[463,341],[341,362],[263,359],[359,467],[467,263],[263,249],[249,255],[255,263],[466,467],[467,260],[260,466],[75,60],[60,166],[166,75],[238,239],[239,79],[79,238],[162,127],[127,139],[139,162],[72,11],[11,37],[37,72],[121,232],[232,120],[120,121],[73,72],[72,39],[39,73],[114,128],[128,47],[47,114],[233,232],[232,128],[128,233],[103,104],[104,67],[67,103],[152,175],[175,148],[148,152],[119,118],[118,101],[101,119],[74,73],[73,40],[40,74],[107,9],[9,108],[108,107],[49,48],[48,131],[131,49],[32,194],[194,211],[211,32],[184,74],[74,185],[185,184],[191,80],[80,183],[183,191],[185,40],[40,186],[186,185],[119,230],[230,118],[118,119],[210,202],[202,214],[214,210],[84,83],[83,17],[17,84],[77,76],[76,146],[146,77],[161,160],[160,30],[30,161],[190,56],[56,173],[173,190],[182,106],[106,194],[194,182],[138,135],[135,192],[192,138],[129,203],[203,98],[98,129],[54,21],[21,68],[68,54],[5,51],[51,4],[4,5],[145,144],[144,23],[23,145],[90,77],[77,91],[91,90],[207,205],[205,187],[187,207],[83,201],[201,18],[18,83],[181,91],[91,182],[182,181],[180,90],[90,181],[181,180],[16,85],[85,17],[17,16],[205,206],[206,36],[36,205],[176,148],[148,140],[140,176],[165,92],[92,39],[39,165],[245,193],[193,244],[244,245],[27,159],[159,28],[28,27],[30,247],[247,161],[161,30],[174,236],[236,196],[196,174],[103,54],[54,104],[104,103],[55,193],[193,8],[8,55],[111,117],[117,31],[31,111],[221,189],[189,55],[55,221],[240,98],[98,99],[99,240],[142,126],[126,100],[100,142],[219,166],[166,218],[218,219],[112,155],[155,26],[26,112],[198,209],[209,131],[131,198],[169,135],[135,150],[150,169],[114,47],[47,217],[217,114],[224,223],[223,53],[53,224],[220,45],[45,134],[134,220],[32,211],[211,140],[140,32],[109,67],[67,108],[108,109],[146,43],[43,91],[91,146],[231,230],[230,120],[120,231],[113,226],[226,247],[247,113],[105,63],[63,52],[52,105],[241,238],[238,242],[242,241],[124,46],[46,156],[156,124],[95,78],[78,96],[96,95],[70,46],[46,63],[63,70],[116,143],[143,227],[227,116],[116,123],[123,111],[111,116],[1,44],[44,19],[19,1],[3,236],[236,51],[51,3],[207,216],[216,205],[205,207],[26,154],[154,22],[22,26],[165,39],[39,167],[167,165],[199,200],[200,208],[208,199],[101,36],[36,100],[100,101],[43,57],[57,202],[202,43],[242,20],[20,99],[99,242],[56,28],[28,157],[157,56],[124,35],[35,113],[113,124],[29,160],[160,27],[27,29],[211,204],[204,210],[210,211],[124,113],[113,46],[46,124],[106,43],[43,204],[204,106],[96,62],[62,77],[77,96],[227,137],[137,116],[116,227],[73,41],[41,72],[72,73],[36,203],[203,142],[142,36],[235,64],[64,240],[240,235],[48,49],[49,64],[64,48],[42,41],[41,74],[74,42],[214,212],[212,207],[207,214],[183,42],[42,184],[184,183],[210,169],[169,211],[211,210],[140,170],[170,176],[176,140],[104,105],[105,69],[69,104],[193,122],[122,168],[168,193],[50,123],[123,187],[187,50],[89,96],[96,90],[90,89],[66,65],[65,107],[107,66],[179,89],[89,180],[180,179],[119,101],[101,120],[120,119],[68,63],[63,104],[104,68],[234,93],[93,227],[227,234],[16,15],[15,85],[85,16],[209,129],[129,49],[49,209],[15,14],[14,86],[86,15],[107,55],[55,9],[9,107],[120,100],[100,121],[121,120],[153,145],[145,22],[22,153],[178,88],[88,179],[179,178],[197,6],[6,196],[196,197],[89,88],[88,96],[96,89],[135,138],[138,136],[136,135],[138,215],[215,172],[172,138],[218,115],[115,219],[219,218],[41,42],[42,81],[81,41],[5,195],[195,51],[51,5],[57,43],[43,61],[61,57],[208,171],[171,199],[199,208],[41,81],[81,38],[38,41],[224,53],[53,225],[225,224],[24,144],[144,110],[110,24],[105,52],[52,66],[66,105],[118,229],[229,117],[117,118],[227,34],[34,234],[234,227],[66,107],[107,69],[69,66],[10,109],[109,151],[151,10],[219,48],[48,235],[235,219],[183,62],[62,191],[191,183],[142,129],[129,126],[126,142],[116,111],[111,143],[143,116],[118,117],[117,50],[50,118],[223,222],[222,52],[52,223],[94,19],[19,141],[141,94],[222,221],[221,65],[65,222],[196,3],[3,197],[197,196],[45,220],[220,44],[44,45],[156,70],[70,139],[139,156],[188,122],[122,245],[245,188],[139,71],[71,162],[162,139],[149,170],[170,150],[150,149],[122,188],[188,196],[196,122],[206,216],[216,92],[92,206],[164,2],[2,167],[167,164],[242,141],[141,241],[241,242],[0,164],[164,37],[37,0],[11,72],[72,12],[12,11],[12,38],[38,13],[13,12],[70,63],[63,71],[71,70],[31,226],[226,111],[111,31],[36,101],[101,205],[205,36],[203,206],[206,165],[165,203],[126,209],[209,217],[217,126],[98,165],[165,97],[97,98],[237,220],[220,218],[218,237],[237,239],[239,241],[241,237],[210,214],[214,169],[169,210],[140,171],[171,32],[32,140],[241,125],[125,237],[237,241],[179,86],[86,178],[178,179],[180,85],[85,179],[179,180],[181,84],[84,180],[180,181],[182,83],[83,181],[181,182],[194,201],[201,182],[182,194],[177,137],[137,132],[132,177],[184,76],[76,183],[183,184],[185,61],[61,184],[184,185],[186,57],[57,185],[185,186],[216,212],[212,186],[186,216],[192,214],[214,187],[187,192],[139,34],[34,156],[156,139],[218,79],[79,237],[237,218],[147,123],[123,177],[177,147],[45,44],[44,4],[4,45],[208,201],[201,32],[32,208],[98,64],[64,129],[129,98],[192,213],[213,138],[138,192],[235,59],[59,219],[219,235],[141,242],[242,97],[97,141],[97,2],[2,141],[141,97],[240,75],[75,235],[235,240],[229,24],[24,228],[228,229],[31,25],[25,226],[226,31],[230,23],[23,229],[229,230],[231,22],[22,230],[230,231],[232,26],[26,231],[231,232],[233,112],[112,232],[232,233],[244,189],[189,243],[243,244],[189,221],[221,190],[190,189],[222,28],[28,221],[221,222],[223,27],[27,222],[222,223],[224,29],[29,223],[223,224],[225,30],[30,224],[224,225],[113,247],[247,225],[225,113],[99,60],[60,240],[240,99],[213,147],[147,215],[215,213],[60,20],[20,166],[166,60],[192,187],[187,213],[213,192],[243,112],[112,244],[244,243],[244,233],[233,245],[245,244],[245,128],[128,188],[188,245],[188,114],[114,174],[174,188],[134,131],[131,220],[220,134],[174,217],[217,236],[236,174],[236,198],[198,134],[134,236],[215,177],[177,58],[58,215],[156,143],[143,124],[124,156],[25,110],[110,7],[7,25],[31,228],[228,25],[25,31],[264,356],[356,368],[368,264],[0,11],[11,267],[267,0],[451,452],[452,349],[349,451],[267,302],[302,269],[269,267],[350,357],[357,277],[277,350],[350,452],[452,357],[357,350],[299,333],[333,297],[297,299],[396,175],[175,377],[377,396],[280,347],[347,330],[330,280],[269,303],[303,270],[270,269],[151,9],[9,337],[337,151],[344,278],[278,360],[360,344],[424,418],[418,431],[431,424],[270,304],[304,409],[409,270],[272,310],[310,407],[407,272],[322,270],[270,410],[410,322],[449,450],[450,347],[347,449],[432,422],[422,434],[434,432],[18,313],[313,17],[17,18],[291,306],[306,375],[375,291],[259,387],[387,260],[260,259],[424,335],[335,418],[418,424],[434,364],[364,416],[416,434],[391,423],[423,327],[327,391],[301,251],[251,298],[298,301],[275,281],[281,4],[4,275],[254,373],[373,253],[253,254],[375,307],[307,321],[321,375],[280,425],[425,411],[411,280],[200,421],[421,18],[18,200],[335,321],[321,406],[406,335],[321,320],[320,405],[405,321],[314,315],[315,17],[17,314],[423,426],[426,266],[266,423],[396,377],[377,369],[369,396],[270,322],[322,269],[269,270],[413,417],[417,464],[464,413],[385,386],[386,258],[258,385],[248,456],[456,419],[419,248],[298,284],[284,333],[333,298],[168,417],[417,8],[8,168],[448,346],[346,261],[261,448],[417,413],[413,285],[285,417],[326,327],[327,328],[328,326],[277,355],[355,329],[329,277],[309,392],[392,438],[438,309],[381,382],[382,256],[256,381],[279,429],[429,360],[360,279],[365,364],[364,379],[379,365],[355,277],[277,437],[437,355],[282,443],[443,283],[283,282],[281,275],[275,363],[363,281],[395,431],[431,369],[369,395],[299,297],[297,337],[337,299],[335,273],[273,321],[321,335],[348,450],[450,349],[349,348],[359,446],[446,467],[467,359],[283,293],[293,282],[282,283],[250,458],[458,462],[462,250],[300,276],[276,383],[383,300],[292,308],[308,325],[325,292],[283,276],[276,293],[293,283],[264,372],[372,447],[447,264],[346,352],[352,340],[340,346],[354,274],[274,19],[19,354],[363,456],[456,281],[281,363],[426,436],[436,425],[425,426],[380,381],[381,252],[252,380],[267,269],[269,393],[393,267],[421,200],[200,428],[428,421],[371,266],[266,329],[329,371],[432,287],[287,422],[422,432],[290,250],[250,328],[328,290],[385,258],[258,384],[384,385],[446,265],[265,342],[342,446],[386,387],[387,257],[257,386],[422,424],[424,430],[430,422],[445,342],[342,276],[276,445],[422,273],[273,424],[424,422],[306,292],[292,307],[307,306],[352,366],[366,345],[345,352],[268,271],[271,302],[302,268],[358,423],[423,371],[371,358],[327,294],[294,460],[460,327],[331,279],[279,294],[294,331],[303,271],[271,304],[304,303],[436,432],[432,427],[427,436],[304,272],[272,408],[408,304],[395,394],[394,431],[431,395],[378,395],[395,400],[400,378],[296,334],[334,299],[299,296],[6,351],[351,168],[168,6],[376,352],[352,411],[411,376],[307,325],[325,320],[320,307],[285,295],[295,336],[336,285],[320,319],[319,404],[404,320],[329,330],[330,349],[349,329],[334,293],[293,333],[333,334],[366,323],[323,447],[447,366],[316,15],[15,315],[315,316],[331,358],[358,279],[279,331],[317,14],[14,316],[316,317],[8,285],[285,9],[9,8],[277,329],[329,350],[350,277],[253,374],[374,252],[252,253],[319,318],[318,403],[403,319],[351,6],[6,419],[419,351],[324,318],[318,325],[325,324],[397,367],[367,365],[365,397],[288,435],[435,397],[397,288],[278,344],[344,439],[439,278],[310,272],[272,311],[311,310],[248,195],[195,281],[281,248],[375,273],[273,291],[291,375],[175,396],[396,199],[199,175],[312,311],[311,268],[268,312],[276,283],[283,445],[445,276],[390,373],[373,339],[339,390],[295,282],[282,296],[296,295],[448,449],[449,346],[346,448],[356,264],[264,454],[454,356],[337,336],[336,299],[299,337],[337,338],[338,151],[151,337],[294,278],[278,455],[455,294],[308,292],[292,415],[415,308],[429,358],[358,355],[355,429],[265,340],[340,372],[372,265],[352,346],[346,280],[280,352],[295,442],[442,282],[282,295],[354,19],[19,370],[370,354],[285,441],[441,295],[295,285],[195,248],[248,197],[197,195],[457,440],[440,274],[274,457],[301,300],[300,368],[368,301],[417,351],[351,465],[465,417],[251,301],[301,389],[389,251],[394,395],[395,379],[379,394],[399,412],[412,419],[419,399],[410,436],[436,322],[322,410],[326,2],[2,393],[393,326],[354,370],[370,461],[461,354],[393,164],[164,267],[267,393],[268,302],[302,12],[12,268],[312,268],[268,13],[13,312],[298,293],[293,301],[301,298],[265,446],[446,340],[340,265],[280,330],[330,425],[425,280],[322,426],[426,391],[391,322],[420,429],[429,437],[437,420],[393,391],[391,326],[326,393],[344,440],[440,438],[438,344],[458,459],[459,461],[461,458],[364,434],[434,394],[394,364],[428,396],[396,262],[262,428],[274,354],[354,457],[457,274],[317,316],[316,402],[402,317],[316,315],[315,403],[403,316],[315,314],[314,404],[404,315],[314,313],[313,405],[405,314],[313,421],[421,406],[406,313],[323,366],[366,361],[361,323],[292,306],[306,407],[407,292],[306,291],[291,408],[408,306],[291,287],[287,409],[409,291],[287,432],[432,410],[410,287],[427,434],[434,411],[411,427],[372,264],[264,383],[383,372],[459,309],[309,457],[457,459],[366,352],[352,401],[401,366],[1,274],[274,4],[4,1],[418,421],[421,262],[262,418],[331,294],[294,358],[358,331],[435,433],[433,367],[367,435],[392,289],[289,439],[439,392],[328,462],[462,326],[326,328],[94,2],[2,370],[370,94],[289,305],[305,455],[455,289],[339,254],[254,448],[448,339],[359,255],[255,446],[446,359],[254,253],[253,449],[449,254],[253,252],[252,450],[450,253],[252,256],[256,451],[451,252],[256,341],[341,452],[452,256],[414,413],[413,463],[463,414],[286,441],[441,414],[414,286],[286,258],[258,441],[441,286],[258,257],[257,442],[442,258],[257,259],[259,443],[443,257],[259,260],[260,444],[444,259],[260,467],[467,445],[445,260],[309,459],[459,250],[250,309],[305,289],[289,290],[290,305],[305,290],[290,460],[460,305],[401,376],[376,435],[435,401],[309,250],[250,392],[392,309],[376,411],[411,433],[433,376],[453,341],[341,464],[464,453],[357,453],[453,465],[465,357],[343,357],[357,412],[412,343],[437,343],[343,399],[399,437],[344,360],[360,440],[440,344],[420,437],[437,456],[456,420],[360,420],[420,363],[363,360],[361,401],[401,288],[288,361],[265,372],[372,353],[353,265],[390,339],[339,249],[249,390],[339,448],[448,255],[255,339]);function Gg(n){n.j={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]}}var ke=class extends qn{constructor(n,t){super(new Si(n,t),"image_in","norm_rect",!1),this.j={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]},this.outputFacialTransformationMatrixes=this.outputFaceBlendshapes=!1,Bt(n=this.h=new b_,0,1,t=new ze),this.A=new M_,Bt(this.h,0,3,this.A),this.u=new hh,Bt(this.h,0,2,this.u),gs(this.u,4,1),Nt(this.u,2,.5),Nt(this.A,2,.5),Nt(this.h,4,.5)}get baseOptions(){return ae(this.h,ze,1)}set baseOptions(n){Bt(this.h,0,1,n)}o(n){return"numFaces"in n&&gs(this.u,4,n.numFaces??1),"minFaceDetectionConfidence"in n&&Nt(this.u,2,n.minFaceDetectionConfidence??.5),"minTrackingConfidence"in n&&Nt(this.h,4,n.minTrackingConfidence??.5),"minFacePresenceConfidence"in n&&Nt(this.A,2,n.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in n&&(this.outputFaceBlendshapes=!!n.outputFaceBlendshapes),"outputFacialTransformationMatrixes"in n&&(this.outputFacialTransformationMatrixes=!!n.outputFacialTransformationMatrixes),this.l(n)}F(n,t){return Gg(this),wi(this,n,t),this.j}G(n,t,e){return Gg(this),Xi(this,n,e,t),this.j}m(){var n=new $n;Ne(n,"image_in"),Ne(n,"norm_rect"),ce(n,"face_landmarks");let t=new Yn;Gi(t,Tw,this.h);let e=new Ln;Xn(e,2,"mediapipe.tasks.vision.face_landmarker.FaceLandmarkerGraph"),Ce(e,"IMAGE:image_in"),Ce(e,"NORM_RECT:norm_rect"),ne(e,"NORM_LANDMARKS:face_landmarks"),e.o(t),li(n,e),this.g.attachProtoVectorListener("face_landmarks",((i,s)=>{for(let r of i)i=$a(r),this.j.faceLandmarks.push(uh(i));Mt(this,s)})),this.g.attachEmptyPacketListener("face_landmarks",(i=>{Mt(this,i)})),this.outputFaceBlendshapes&&(ce(n,"blendshapes"),ne(e,"BLENDSHAPES:blendshapes"),this.g.attachProtoVectorListener("blendshapes",((i,s)=>{if(this.outputFaceBlendshapes)for(let r of i)i=lh(r),this.j.faceBlendshapes.push(_p(i.g()??[]));Mt(this,s)})),this.g.attachEmptyPacketListener("blendshapes",(i=>{Mt(this,i)}))),this.outputFacialTransformationMatrixes&&(ce(n,"face_geometry"),ne(e,"FACE_GEOMETRY:face_geometry"),this.g.attachProtoVectorListener("face_geometry",((i,s)=>{if(this.outputFacialTransformationMatrixes)for(let r of i)(i=ae(i=Ew(r),gw,2))&&this.j.facialTransformationMatrixes.push({rows:ai(i,1)??0??0,columns:ai(i,2)??0??0,data:cr(i,3,Bi,ar()).slice()??[]});Mt(this,s)})),this.g.attachEmptyPacketListener("face_geometry",(i=>{Mt(this,i)}))),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};ke.prototype.detectForVideo=ke.prototype.G,ke.prototype.detect=ke.prototype.F,ke.prototype.setOptions=ke.prototype.o,ke.createFromModelPath=function(n,t){return re(ke,n,{baseOptions:{modelAssetPath:t}})},ke.createFromModelBuffer=function(n,t){return re(ke,n,{baseOptions:{modelAssetBuffer:t}})},ke.createFromOptions=function(n,t){return re(ke,n,t)},ke.FACE_LANDMARKS_LIPS=Mp,ke.FACE_LANDMARKS_LEFT_EYE=bp,ke.FACE_LANDMARKS_LEFT_EYEBROW=Sp,ke.FACE_LANDMARKS_LEFT_IRIS=Z_,ke.FACE_LANDMARKS_RIGHT_EYE=wp,ke.FACE_LANDMARKS_RIGHT_EYEBROW=Ep,ke.FACE_LANDMARKS_RIGHT_IRIS=J_,ke.FACE_LANDMARKS_FACE_OVAL=Tp,ke.FACE_LANDMARKS_CONTOURS=j_,ke.FACE_LANDMARKS_TESSELATION=K_;var Ap=bi([0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[0,17],[17,18],[18,19],[19,20]);function Wg(n){n.gestures=[],n.landmarks=[],n.worldLandmarks=[],n.handedness=[]}function Xg(n){return n.gestures.length===0?{gestures:[],landmarks:[],worldLandmarks:[],handedness:[],handednesses:[]}:{gestures:n.gestures,landmarks:n.landmarks,worldLandmarks:n.worldLandmarks,handedness:n.handedness,handednesses:n.handedness}}function qg(n,t=!0){let e=[];for(let s of n){var i=lh(s);n=[];for(let r of i.g())i=t&&ai(r,1)!=null?ai(r,1)??0:-1,n.push({score:He(r,2)??0,index:i,categoryName:un(De(r,3))??""??"",displayName:un(De(r,4))??""??""});e.push(n)}return e}var kn=class extends qn{constructor(n,t){super(new Si(n,t),"image_in","norm_rect",!1),this.gestures=[],this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Bt(n=this.j=new E_,0,1,t=new ze),this.u=new fp,Bt(this.j,0,2,this.u),this.D=new dp,Bt(this.u,0,3,this.D),this.A=new w_,Bt(this.u,0,2,this.A),this.h=new Aw,Bt(this.j,0,3,this.h),Nt(this.A,2,.5),Nt(this.u,4,.5),Nt(this.D,2,.5)}get baseOptions(){return ae(this.j,ze,1)}set baseOptions(n){Bt(this.j,0,1,n)}o(n){if(gs(this.A,3,n.numHands??1),"minHandDetectionConfidence"in n&&Nt(this.A,2,n.minHandDetectionConfidence??.5),"minTrackingConfidence"in n&&Nt(this.u,4,n.minTrackingConfidence??.5),"minHandPresenceConfidence"in n&&Nt(this.D,2,n.minHandPresenceConfidence??.5),n.cannedGesturesClassifierOptions){var t=new po,e=t,i=wf(n.cannedGesturesClassifierOptions,ae(this.h,po,3)?.l());Bt(e,0,2,i),Bt(this.h,0,3,t)}else n.cannedGesturesClassifierOptions===void 0&&ae(this.h,po,3)?.g();return n.customGesturesClassifierOptions?(Bt(e=t=new po,0,2,i=wf(n.customGesturesClassifierOptions,ae(this.h,po,4)?.l())),Bt(this.h,0,4,t)):n.customGesturesClassifierOptions===void 0&&ae(this.h,po,4)?.g(),this.l(n)}Ha(n,t){return Wg(this),wi(this,n,t),Xg(this)}Ia(n,t,e){return Wg(this),Xi(this,n,e,t),Xg(this)}m(){var n=new $n;Ne(n,"image_in"),Ne(n,"norm_rect"),ce(n,"hand_gestures"),ce(n,"hand_landmarks"),ce(n,"world_hand_landmarks"),ce(n,"handedness");let t=new Yn;Gi(t,Rw,this.j);let e=new Ln;Xn(e,2,"mediapipe.tasks.vision.gesture_recognizer.GestureRecognizerGraph"),Ce(e,"IMAGE:image_in"),Ce(e,"NORM_RECT:norm_rect"),ne(e,"HAND_GESTURES:hand_gestures"),ne(e,"LANDMARKS:hand_landmarks"),ne(e,"WORLD_LANDMARKS:world_hand_landmarks"),ne(e,"HANDEDNESS:handedness"),e.o(t),li(n,e),this.g.attachProtoVectorListener("hand_landmarks",((i,s)=>{for(let r of i){i=$a(r);let o=[];for(let a of ms(i,g_,1))o.push({x:He(a,1)??0,y:He(a,2)??0,z:He(a,3)??0,visibility:He(a,4)??0});this.landmarks.push(o)}Mt(this,s)})),this.g.attachEmptyPacketListener("hand_landmarks",(i=>{Mt(this,i)})),this.g.attachProtoVectorListener("world_hand_landmarks",((i,s)=>{for(let r of i){i=_o(r);let o=[];for(let a of ms(i,m_,1))o.push({x:He(a,1)??0,y:He(a,2)??0,z:He(a,3)??0,visibility:He(a,4)??0});this.worldLandmarks.push(o)}Mt(this,s)})),this.g.attachEmptyPacketListener("world_hand_landmarks",(i=>{Mt(this,i)})),this.g.attachProtoVectorListener("hand_gestures",((i,s)=>{this.gestures.push(...qg(i,!1)),Mt(this,s)})),this.g.attachEmptyPacketListener("hand_gestures",(i=>{Mt(this,i)})),this.g.attachProtoVectorListener("handedness",((i,s)=>{this.handedness.push(...qg(i)),Mt(this,s)})),this.g.attachEmptyPacketListener("handedness",(i=>{Mt(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};function Yg(n){return{landmarks:n.landmarks,worldLandmarks:n.worldLandmarks,handednesses:n.handedness,handedness:n.handedness}}kn.prototype.recognizeForVideo=kn.prototype.Ia,kn.prototype.recognize=kn.prototype.Ha,kn.prototype.setOptions=kn.prototype.o,kn.createFromModelPath=function(n,t){return re(kn,n,{baseOptions:{modelAssetPath:t}})},kn.createFromModelBuffer=function(n,t){return re(kn,n,{baseOptions:{modelAssetBuffer:t}})},kn.createFromOptions=function(n,t){return re(kn,n,t)},kn.HAND_CONNECTIONS=Ap;var zn=class extends qn{constructor(n,t){super(new Si(n,t),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Bt(n=this.h=new fp,0,1,t=new ze),this.u=new dp,Bt(this.h,0,3,this.u),this.j=new w_,Bt(this.h,0,2,this.j),gs(this.j,3,1),Nt(this.j,2,.5),Nt(this.u,2,.5),Nt(this.h,4,.5)}get baseOptions(){return ae(this.h,ze,1)}set baseOptions(n){Bt(this.h,0,1,n)}o(n){return"numHands"in n&&gs(this.j,3,n.numHands??1),"minHandDetectionConfidence"in n&&Nt(this.j,2,n.minHandDetectionConfidence??.5),"minTrackingConfidence"in n&&Nt(this.h,4,n.minTrackingConfidence??.5),"minHandPresenceConfidence"in n&&Nt(this.u,2,n.minHandPresenceConfidence??.5),this.l(n)}F(n,t){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],wi(this,n,t),Yg(this)}G(n,t,e){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Xi(this,n,e,t),Yg(this)}m(){var n=new $n;Ne(n,"image_in"),Ne(n,"norm_rect"),ce(n,"hand_landmarks"),ce(n,"world_hand_landmarks"),ce(n,"handedness");let t=new Yn;Gi(t,Cw,this.h);let e=new Ln;Xn(e,2,"mediapipe.tasks.vision.hand_landmarker.HandLandmarkerGraph"),Ce(e,"IMAGE:image_in"),Ce(e,"NORM_RECT:norm_rect"),ne(e,"LANDMARKS:hand_landmarks"),ne(e,"WORLD_LANDMARKS:world_hand_landmarks"),ne(e,"HANDEDNESS:handedness"),e.o(t),li(n,e),this.g.attachProtoVectorListener("hand_landmarks",((i,s)=>{for(let r of i)i=$a(r),this.landmarks.push(uh(i));Mt(this,s)})),this.g.attachEmptyPacketListener("hand_landmarks",(i=>{Mt(this,i)})),this.g.attachProtoVectorListener("world_hand_landmarks",((i,s)=>{for(let r of i)i=_o(r),this.worldLandmarks.push(Na(i));Mt(this,s)})),this.g.attachEmptyPacketListener("world_hand_landmarks",(i=>{Mt(this,i)})),this.g.attachProtoVectorListener("handedness",((i,s)=>{var r=this.handedness,o=r.push;let a=[];for(let c of i){i=lh(c);let h=[];for(let l of i.g())h.push({score:He(l,2)??0,index:ai(l,1)??0??-1,categoryName:un(De(l,3))??""??"",displayName:un(De(l,4))??""??""});a.push(h)}o.call(r,...a),Mt(this,s)})),this.g.attachEmptyPacketListener("handedness",(i=>{Mt(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};zn.prototype.detectForVideo=zn.prototype.G,zn.prototype.detect=zn.prototype.F,zn.prototype.setOptions=zn.prototype.o,zn.createFromModelPath=function(n,t){return re(zn,n,{baseOptions:{modelAssetPath:t}})},zn.createFromModelBuffer=function(n,t){return re(zn,n,{baseOptions:{modelAssetBuffer:t}})},zn.createFromOptions=function(n,t){return re(zn,n,t)},zn.HAND_CONNECTIONS=Ap;var Q_=bi([0,1],[1,2],[2,3],[3,7],[0,4],[4,5],[5,6],[6,8],[9,10],[11,12],[11,13],[13,15],[15,17],[15,19],[15,21],[17,19],[12,14],[14,16],[16,18],[16,20],[16,22],[18,20],[11,23],[12,24],[23,24],[23,25],[24,26],[25,27],[26,28],[27,29],[28,30],[29,31],[30,32],[27,31],[28,32]);function $g(n){n.h={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]}}function Zg(n){try{if(!n.D)return n.h;n.D(n.h)}finally{fh(n)}}function Ll(n,t){n=$a(n),t.push(uh(n))}var Ae=class extends qn{constructor(n,t){super(new Si(n,t),"input_frames_image",null,!1),this.h={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]},this.outputPoseSegmentationMasks=this.outputFaceBlendshapes=!1,Bt(n=this.j=new I_,0,1,t=new ze),this.I=new dp,Bt(this.j,0,2,this.I),this.W=new Iw,Bt(this.j,0,3,this.W),this.u=new hh,Bt(this.j,0,4,this.u),this.O=new M_,Bt(this.j,0,5,this.O),this.A=new R_,Bt(this.j,0,6,this.A),this.M=new C_,Bt(this.j,0,7,this.M),Nt(this.u,2,.5),Nt(this.u,3,.3),Nt(this.O,2,.5),Nt(this.A,2,.5),Nt(this.A,3,.3),Nt(this.M,2,.5),Nt(this.I,2,.5)}get baseOptions(){return ae(this.j,ze,1)}set baseOptions(n){Bt(this.j,0,1,n)}o(n){return"minFaceDetectionConfidence"in n&&Nt(this.u,2,n.minFaceDetectionConfidence??.5),"minFaceSuppressionThreshold"in n&&Nt(this.u,3,n.minFaceSuppressionThreshold??.3),"minFacePresenceConfidence"in n&&Nt(this.O,2,n.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in n&&(this.outputFaceBlendshapes=!!n.outputFaceBlendshapes),"minPoseDetectionConfidence"in n&&Nt(this.A,2,n.minPoseDetectionConfidence??.5),"minPoseSuppressionThreshold"in n&&Nt(this.A,3,n.minPoseSuppressionThreshold??.3),"minPosePresenceConfidence"in n&&Nt(this.M,2,n.minPosePresenceConfidence??.5),"outputPoseSegmentationMasks"in n&&(this.outputPoseSegmentationMasks=!!n.outputPoseSegmentationMasks),"minHandLandmarksConfidence"in n&&Nt(this.I,2,n.minHandLandmarksConfidence??.5),this.l(n)}F(n,t,e){let i=typeof t!="function"?t:{};return this.D=typeof t=="function"?t:e,$g(this),wi(this,n,i),Zg(this)}G(n,t,e,i){let s=typeof e!="function"?e:{};return this.D=typeof e=="function"?e:i,$g(this),Xi(this,n,s,t),Zg(this)}m(){var n=new $n;Ne(n,"input_frames_image"),ce(n,"pose_landmarks"),ce(n,"pose_world_landmarks"),ce(n,"face_landmarks"),ce(n,"left_hand_landmarks"),ce(n,"left_hand_world_landmarks"),ce(n,"right_hand_landmarks"),ce(n,"right_hand_world_landmarks");let t=new Yn,e=new fg;Xn(e,1,"type.googleapis.com/mediapipe.tasks.vision.holistic_landmarker.proto.HolisticLandmarkerGraphOptions"),(function(s,r){if(r!=null)if(Array.isArray(r))_e(s,2,jl(r,0,ka));else{if(!(typeof r=="string"||r instanceof ki||Lf(r)))throw Error("invalid value in Any.value field: "+r+" expected a ByteString, a base64 encoded string, a Uint8Array or a jspb array");Us(s,2,Uf(r,!1),pr())}})(e,this.j.g());let i=new Ln;Xn(i,2,"mediapipe.tasks.vision.holistic_landmarker.HolisticLandmarkerGraph"),$f(i,8,fg,e),Ce(i,"IMAGE:input_frames_image"),ne(i,"POSE_LANDMARKS:pose_landmarks"),ne(i,"POSE_WORLD_LANDMARKS:pose_world_landmarks"),ne(i,"FACE_LANDMARKS:face_landmarks"),ne(i,"LEFT_HAND_LANDMARKS:left_hand_landmarks"),ne(i,"LEFT_HAND_WORLD_LANDMARKS:left_hand_world_landmarks"),ne(i,"RIGHT_HAND_LANDMARKS:right_hand_landmarks"),ne(i,"RIGHT_HAND_WORLD_LANDMARKS:right_hand_world_landmarks"),i.o(t),li(n,i),dh(this,n),this.g.attachProtoListener("pose_landmarks",((s,r)=>{Ll(s,this.h.poseLandmarks),Mt(this,r)})),this.g.attachEmptyPacketListener("pose_landmarks",(s=>{Mt(this,s)})),this.g.attachProtoListener("pose_world_landmarks",((s,r)=>{var o=this.h.poseWorldLandmarks;s=_o(s),o.push(Na(s)),Mt(this,r)})),this.g.attachEmptyPacketListener("pose_world_landmarks",(s=>{Mt(this,s)})),this.outputPoseSegmentationMasks&&(ne(i,"POSE_SEGMENTATION_MASK:pose_segmentation_mask"),To(this,"pose_segmentation_mask"),this.g.Z("pose_segmentation_mask",((s,r)=>{this.h.poseSegmentationMasks=[Co(this,s,!0,!this.D)],Mt(this,r)})),this.g.attachEmptyPacketListener("pose_segmentation_mask",(s=>{this.h.poseSegmentationMasks=[],Mt(this,s)}))),this.g.attachProtoListener("face_landmarks",((s,r)=>{Ll(s,this.h.faceLandmarks),Mt(this,r)})),this.g.attachEmptyPacketListener("face_landmarks",(s=>{Mt(this,s)})),this.outputFaceBlendshapes&&(ce(n,"extra_blendshapes"),ne(i,"FACE_BLENDSHAPES:extra_blendshapes"),this.g.attachProtoListener("extra_blendshapes",((s,r)=>{var o=this.h.faceBlendshapes;this.outputFaceBlendshapes&&(s=lh(s),o.push(_p(s.g()??[]))),Mt(this,r)})),this.g.attachEmptyPacketListener("extra_blendshapes",(s=>{Mt(this,s)}))),this.g.attachProtoListener("left_hand_landmarks",((s,r)=>{Ll(s,this.h.leftHandLandmarks),Mt(this,r)})),this.g.attachEmptyPacketListener("left_hand_landmarks",(s=>{Mt(this,s)})),this.g.attachProtoListener("left_hand_world_landmarks",((s,r)=>{var o=this.h.leftHandWorldLandmarks;s=_o(s),o.push(Na(s)),Mt(this,r)})),this.g.attachEmptyPacketListener("left_hand_world_landmarks",(s=>{Mt(this,s)})),this.g.attachProtoListener("right_hand_landmarks",((s,r)=>{Ll(s,this.h.rightHandLandmarks),Mt(this,r)})),this.g.attachEmptyPacketListener("right_hand_landmarks",(s=>{Mt(this,s)})),this.g.attachProtoListener("right_hand_world_landmarks",((s,r)=>{var o=this.h.rightHandWorldLandmarks;s=_o(s),o.push(Na(s)),Mt(this,r)})),this.g.attachEmptyPacketListener("right_hand_world_landmarks",(s=>{Mt(this,s)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};Ae.prototype.detectForVideo=Ae.prototype.G,Ae.prototype.detect=Ae.prototype.F,Ae.prototype.setOptions=Ae.prototype.o,Ae.createFromModelPath=function(n,t){return re(Ae,n,{baseOptions:{modelAssetPath:t}})},Ae.createFromModelBuffer=function(n,t){return re(Ae,n,{baseOptions:{modelAssetBuffer:t}})},Ae.createFromOptions=function(n,t){return re(Ae,n,t)},Ae.HAND_CONNECTIONS=Ap,Ae.POSE_CONNECTIONS=Q_,Ae.FACE_LANDMARKS_LIPS=Mp,Ae.FACE_LANDMARKS_LEFT_EYE=bp,Ae.FACE_LANDMARKS_LEFT_EYEBROW=Sp,Ae.FACE_LANDMARKS_LEFT_IRIS=Z_,Ae.FACE_LANDMARKS_RIGHT_EYE=wp,Ae.FACE_LANDMARKS_RIGHT_EYEBROW=Ep,Ae.FACE_LANDMARKS_RIGHT_IRIS=J_,Ae.FACE_LANDMARKS_FACE_OVAL=Tp,Ae.FACE_LANDMARKS_CONTOURS=j_,Ae.FACE_LANDMARKS_TESSELATION=K_;var ri=class extends qn{constructor(n,t){super(new Si(n,t),"input_image","norm_rect",!0),this.j={classifications:[]},Bt(n=this.h=new P_,0,1,t=new ze)}get baseOptions(){return ae(this.h,ze,1)}set baseOptions(n){Bt(this.h,0,1,n)}o(n){return Bt(this.h,0,2,wf(n,ae(this.h,hp,2))),this.l(n)}sa(n,t){return this.j={classifications:[]},wi(this,n,t),this.j}ta(n,t,e){return this.j={classifications:[]},Xi(this,n,e,t),this.j}m(){var n=new $n;Ne(n,"input_image"),Ne(n,"norm_rect"),ce(n,"classifications");let t=new Yn;Gi(t,Pw,this.h);let e=new Ln;Xn(e,2,"mediapipe.tasks.vision.image_classifier.ImageClassifierGraph"),Ce(e,"IMAGE:input_image"),Ce(e,"NORM_RECT:norm_rect"),ne(e,"CLASSIFICATIONS:classifications"),e.o(t),li(n,e),this.g.attachProtoListener("classifications",((i,s)=>{this.j=Ow(xw(i)),Mt(this,s)})),this.g.attachEmptyPacketListener("classifications",(i=>{Mt(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};ri.prototype.classifyForVideo=ri.prototype.ta,ri.prototype.classify=ri.prototype.sa,ri.prototype.setOptions=ri.prototype.o,ri.createFromModelPath=function(n,t){return re(ri,n,{baseOptions:{modelAssetPath:t}})},ri.createFromModelBuffer=function(n,t){return re(ri,n,{baseOptions:{modelAssetBuffer:t}})},ri.createFromOptions=function(n,t){return re(ri,n,t)};var Hn=class extends qn{constructor(n,t){super(new Si(n,t),"image_in","norm_rect",!0),this.h=new L_,this.embeddings={embeddings:[]},Bt(n=this.h,0,1,t=new ze)}get baseOptions(){return ae(this.h,ze,1)}set baseOptions(n){Bt(this.h,0,1,n)}o(n){var t=this.h,e=ae(this.h,bg,2);return e=e?e.clone():new bg,n.l2Normalize!==void 0?_e(e,1,Ba(n.l2Normalize)):"l2Normalize"in n&&_e(e,1),n.quantize!==void 0?_e(e,2,Ba(n.quantize)):"quantize"in n&&_e(e,2),Bt(t,0,2,e),this.l(n)}za(n,t){return wi(this,n,t),this.embeddings}Aa(n,t,e){return Xi(this,n,e,t),this.embeddings}m(){var n=new $n;Ne(n,"image_in"),Ne(n,"norm_rect"),ce(n,"embeddings_out");let t=new Yn;Gi(t,Lw,this.h);let e=new Ln;Xn(e,2,"mediapipe.tasks.vision.image_embedder.ImageEmbedderGraph"),Ce(e,"IMAGE:image_in"),Ce(e,"NORM_RECT:norm_rect"),ne(e,"EMBEDDINGS:embeddings_out"),e.o(t),li(n,e),this.g.attachProtoListener("embeddings_out",((i,s)=>{i=bw(i),this.embeddings=(function(r){return{embeddings:ms(r,Mw,1).map((o=>{let a={headIndex:ai(o,3)??0??-1,headName:un(De(o,4))??""??""};var c=o.v;return C1(c,0|c[Ct],Mg,rf(o,1))!==void 0?(o=cr(o=ae(o,Mg,rf(o,1),void 0),1,Bi,ar()),a.floatEmbedding=o.slice()):(c=new Uint8Array(0),a.quantizedEmbedding=ae(o,vw,rf(o,2),void 0)?.na()?.h()??c),a})),timestampMs:k_(De(r,2,void 0,void 0,Bl)??w1)}})(i),Mt(this,s)})),this.g.attachEmptyPacketListener("embeddings_out",(i=>{Mt(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};Hn.cosineSimilarity=function(n,t){if(n.floatEmbedding&&t.floatEmbedding)n=Rg(n.floatEmbedding,t.floatEmbedding);else{if(!n.quantizedEmbedding||!t.quantizedEmbedding)throw Error("Cannot compute cosine similarity between quantized and float embeddings.");n=Rg(Ag(n.quantizedEmbedding),Ag(t.quantizedEmbedding))}return n},Hn.prototype.embedForVideo=Hn.prototype.Aa,Hn.prototype.embed=Hn.prototype.za,Hn.prototype.setOptions=Hn.prototype.o,Hn.createFromModelPath=function(n,t){return re(Hn,n,{baseOptions:{modelAssetPath:t}})},Hn.createFromModelBuffer=function(n,t){return re(Hn,n,{baseOptions:{modelAssetBuffer:t}})},Hn.createFromOptions=function(n,t){return re(Hn,n,t)};var Cf=class{constructor(n,t,e){this.confidenceMasks=n,this.categoryMask=t,this.qualityScores=e}close(){this.confidenceMasks?.forEach((n=>{n.close()})),this.categoryMask?.close()}};function Ww(n){let t=(function(e){return ms(e,Ln,1)})(n.ca()).filter((e=>(un(De(e,1))??"").includes("mediapipe.tasks.TensorsToSegmentationCalculator")));if(n.u=[],t.length>1)throw Error("The graph has more than one mediapipe.tasks.TensorsToSegmentationCalculator.");t.length===1&&(ae(t[0],Yn,7)?.j()?.g()??new Map).forEach(((e,i)=>{n.u[Number(i)]=un(De(e,1))??""}))}function Jg(n){n.categoryMask=void 0,n.confidenceMasks=void 0,n.qualityScores=void 0}function jg(n){try{let t=new Cf(n.confidenceMasks,n.categoryMask,n.qualityScores);if(!n.j)return t;n.j(t)}finally{fh(n)}}Cf.prototype.close=Cf.prototype.close;var Pn=class extends qn{constructor(n,t){super(new Si(n,t),"image_in","norm_rect",!1),this.u=[],this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.h=new gp,this.A=new D_,Bt(this.h,0,3,this.A),Bt(n=this.h,0,1,t=new ze)}get baseOptions(){return ae(this.h,ze,1)}set baseOptions(n){Bt(this.h,0,1,n)}o(n){return n.displayNamesLocale!==void 0?_e(this.h,2,Xa(n.displayNamesLocale)):"displayNamesLocale"in n&&_e(this.h,2),"outputCategoryMask"in n&&(this.outputCategoryMask=n.outputCategoryMask??!1),"outputConfidenceMasks"in n&&(this.outputConfidenceMasks=n.outputConfidenceMasks??!0),super.l(n)}L(){Ww(this)}segment(n,t,e){let i=typeof t!="function"?t:{};return this.j=typeof t=="function"?t:e,Jg(this),wi(this,n,i),jg(this)}La(n,t,e,i){let s=typeof e!="function"?e:{};return this.j=typeof e=="function"?e:i,Jg(this),Xi(this,n,s,t),jg(this)}Da(){return this.u}m(){var n=new $n;Ne(n,"image_in"),Ne(n,"norm_rect");let t=new Yn;Gi(t,N_,this.h);let e=new Ln;Xn(e,2,"mediapipe.tasks.vision.image_segmenter.ImageSegmenterGraph"),Ce(e,"IMAGE:image_in"),Ce(e,"NORM_RECT:norm_rect"),e.o(t),li(n,e),dh(this,n),this.outputConfidenceMasks&&(ce(n,"confidence_masks"),ne(e,"CONFIDENCE_MASKS:confidence_masks"),To(this,"confidence_masks"),this.g.aa("confidence_masks",((i,s)=>{this.confidenceMasks=i.map((r=>Co(this,r,!0,!this.j))),Mt(this,s)})),this.g.attachEmptyPacketListener("confidence_masks",(i=>{this.confidenceMasks=[],Mt(this,i)}))),this.outputCategoryMask&&(ce(n,"category_mask"),ne(e,"CATEGORY_MASK:category_mask"),To(this,"category_mask"),this.g.Z("category_mask",((i,s)=>{this.categoryMask=Co(this,i,!1,!this.j),Mt(this,s)})),this.g.attachEmptyPacketListener("category_mask",(i=>{this.categoryMask=void 0,Mt(this,i)}))),ce(n,"quality_scores"),ne(e,"QUALITY_SCORES:quality_scores"),this.g.attachFloatVectorListener("quality_scores",((i,s)=>{this.qualityScores=i,Mt(this,s)})),this.g.attachEmptyPacketListener("quality_scores",(i=>{this.categoryMask=void 0,Mt(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};Pn.prototype.getLabels=Pn.prototype.Da,Pn.prototype.segmentForVideo=Pn.prototype.La,Pn.prototype.segment=Pn.prototype.segment,Pn.prototype.setOptions=Pn.prototype.o,Pn.createFromModelPath=function(n,t){return re(Pn,n,{baseOptions:{modelAssetPath:t}})},Pn.createFromModelBuffer=function(n,t){return re(Pn,n,{baseOptions:{modelAssetBuffer:t}})},Pn.createFromOptions=function(n,t){return re(Pn,n,t)};var If=class{constructor(n,t,e){this.confidenceMasks=n,this.categoryMask=t,this.qualityScores=e}close(){this.confidenceMasks?.forEach((n=>{n.close()})),this.categoryMask?.close()}};If.prototype.close=If.prototype.close;var Fi=class extends qn{constructor(n,t){super(new Si(n,t),"image_in","norm_rect_in",!1),this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.h=new gp,this.u=new D_,Bt(this.h,0,3,this.u),Bt(n=this.h,0,1,t=new ze)}get baseOptions(){return ae(this.h,ze,1)}set baseOptions(n){Bt(this.h,0,1,n)}o(n){return"outputCategoryMask"in n&&(this.outputCategoryMask=n.outputCategoryMask??!1),"outputConfidenceMasks"in n&&(this.outputConfidenceMasks=n.outputConfidenceMasks??!0),super.l(n)}segment(n,t,e,i){let s=typeof e!="function"?e:{};if(this.j=typeof e=="function"?e:i,this.qualityScores=this.categoryMask=this.confidenceMasks=void 0,e=this.C+1,i=new F_,t.keypoint&&t.scribble)throw Error("Cannot provide both keypoint and scribble.");if(t.keypoint){var r=new lf;Us(r,3,Ba(!0),!1),Us(r,1,Ia(t.keypoint.x),0),Us(r,2,Ia(t.keypoint.y),0),Da(i,1,Sf,r)}else{if(!t.scribble)throw Error("Must provide either a keypoint or a scribble.");{let a=new Uw;for(r of t.scribble)Us(t=new lf,3,Ba(!0),!1),Us(t,1,Ia(r.x),0),Us(t,2,Ia(r.y),0),$f(a,1,lf,t);Da(i,2,Sf,a)}}this.g.addProtoToStream(i.g(),"mediapipe.tasks.vision.interactive_segmenter.proto.RegionOfInterest","roi_in",e),wi(this,n,s);t:{try{let a=new If(this.confidenceMasks,this.categoryMask,this.qualityScores);if(!this.j){var o=a;break t}this.j(a)}finally{fh(this)}o=void 0}return o}m(){var n=new $n;Ne(n,"image_in"),Ne(n,"roi_in"),Ne(n,"norm_rect_in");let t=new Yn;Gi(t,N_,this.h);let e=new Ln;Xn(e,2,"mediapipe.tasks.vision.interactive_segmenter.InteractiveSegmenterGraphV2"),Ce(e,"IMAGE:image_in"),Ce(e,"ROI:roi_in"),Ce(e,"NORM_RECT:norm_rect_in"),e.o(t),li(n,e),dh(this,n),this.outputConfidenceMasks&&(ce(n,"confidence_masks"),ne(e,"CONFIDENCE_MASKS:confidence_masks"),To(this,"confidence_masks"),this.g.aa("confidence_masks",((i,s)=>{this.confidenceMasks=i.map((r=>Co(this,r,!0,!this.j))),Mt(this,s)})),this.g.attachEmptyPacketListener("confidence_masks",(i=>{this.confidenceMasks=[],Mt(this,i)}))),this.outputCategoryMask&&(ce(n,"category_mask"),ne(e,"CATEGORY_MASK:category_mask"),To(this,"category_mask"),this.g.Z("category_mask",((i,s)=>{this.categoryMask=Co(this,i,!1,!this.j),Mt(this,s)})),this.g.attachEmptyPacketListener("category_mask",(i=>{this.categoryMask=void 0,Mt(this,i)}))),ce(n,"quality_scores"),ne(e,"QUALITY_SCORES:quality_scores"),this.g.attachFloatVectorListener("quality_scores",((i,s)=>{this.qualityScores=i,Mt(this,s)})),this.g.attachEmptyPacketListener("quality_scores",(i=>{this.categoryMask=void 0,Mt(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};Fi.prototype.segment=Fi.prototype.segment,Fi.prototype.setOptions=Fi.prototype.o,Fi.createFromModelPath=function(n,t){return re(Fi,n,{baseOptions:{modelAssetPath:t}})},Fi.createFromModelBuffer=function(n,t){return re(Fi,n,{baseOptions:{modelAssetBuffer:t}})},Fi.createFromOptions=function(n,t){return re(Fi,n,t)};var oi=class extends qn{constructor(n,t){super(new Si(n,t),"input_frame_gpu","norm_rect",!1),this.j={detections:[]},Bt(n=this.h=new O_,0,1,t=new ze)}get baseOptions(){return ae(this.h,ze,1)}set baseOptions(n){Bt(this.h,0,1,n)}o(n){return n.displayNamesLocale!==void 0?_e(this.h,2,Xa(n.displayNamesLocale)):"displayNamesLocale"in n&&_e(this.h,2),n.maxResults!==void 0?gs(this.h,3,n.maxResults):"maxResults"in n&&_e(this.h,3),n.scoreThreshold!==void 0?Nt(this.h,4,n.scoreThreshold):"scoreThreshold"in n&&_e(this.h,4),n.categoryAllowlist!==void 0?zl(this.h,5,n.categoryAllowlist):"categoryAllowlist"in n&&_e(this.h,5),n.categoryDenylist!==void 0?zl(this.h,6,n.categoryDenylist):"categoryDenylist"in n&&_e(this.h,6),this.l(n)}F(n,t){return this.j={detections:[]},wi(this,n,t),this.j}G(n,t,e){return this.j={detections:[]},Xi(this,n,e,t),this.j}m(){var n=new $n;Ne(n,"input_frame_gpu"),Ne(n,"norm_rect"),ce(n,"detections");let t=new Yn;Gi(t,Nw,this.h);let e=new Ln;Xn(e,2,"mediapipe.tasks.vision.ObjectDetectorGraph"),Ce(e,"IMAGE:input_frame_gpu"),Ce(e,"NORM_RECT:norm_rect"),ne(e,"DETECTIONS:detections"),e.o(t),li(n,e),this.g.attachProtoVectorListener("detections",((i,s)=>{for(let r of i)i=p_(r),this.j.detections.push(z_(i));Mt(this,s)})),this.g.attachEmptyPacketListener("detections",(i=>{Mt(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};oi.prototype.detectForVideo=oi.prototype.G,oi.prototype.detect=oi.prototype.F,oi.prototype.setOptions=oi.prototype.o,oi.createFromModelPath=async function(n,t){return re(oi,n,{baseOptions:{modelAssetPath:t}})},oi.createFromModelBuffer=function(n,t){return re(oi,n,{baseOptions:{modelAssetBuffer:t}})},oi.createFromOptions=function(n,t){return re(oi,n,t)};var Pf=class{constructor(n,t,e){this.landmarks=n,this.worldLandmarks=t,this.segmentationMasks=e}close(){this.segmentationMasks?.forEach((n=>{n.close()}))}};function Kg(n){n.landmarks=[],n.worldLandmarks=[],n.segmentationMasks=void 0}function Qg(n){try{let t=new Pf(n.landmarks,n.worldLandmarks,n.segmentationMasks);if(!n.u)return t;n.u(t)}finally{fh(n)}}Pf.prototype.close=Pf.prototype.close;var _n=class extends qn{constructor(n,t){super(new Si(n,t),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.outputSegmentationMasks=!1,Bt(n=this.h=new B_,0,1,t=new ze),this.A=new C_,Bt(this.h,0,3,this.A),this.j=new R_,Bt(this.h,0,2,this.j),gs(this.j,4,1),Nt(this.j,2,.5),Nt(this.A,2,.5),Nt(this.h,4,.5)}get baseOptions(){return ae(this.h,ze,1)}set baseOptions(n){Bt(this.h,0,1,n)}o(n){return"numPoses"in n&&gs(this.j,4,n.numPoses??1),"minPoseDetectionConfidence"in n&&Nt(this.j,2,n.minPoseDetectionConfidence??.5),"minTrackingConfidence"in n&&Nt(this.h,4,n.minTrackingConfidence??.5),"minPosePresenceConfidence"in n&&Nt(this.A,2,n.minPosePresenceConfidence??.5),"outputSegmentationMasks"in n&&(this.outputSegmentationMasks=n.outputSegmentationMasks??!1),this.l(n)}F(n,t,e){let i=typeof t!="function"?t:{};return this.u=typeof t=="function"?t:e,Kg(this),wi(this,n,i),Qg(this)}G(n,t,e,i){let s=typeof e!="function"?e:{};return this.u=typeof e=="function"?e:i,Kg(this),Xi(this,n,s,t),Qg(this)}m(){var n=new $n;Ne(n,"image_in"),Ne(n,"norm_rect"),ce(n,"normalized_landmarks"),ce(n,"world_landmarks"),ce(n,"segmentation_masks");let t=new Yn;Gi(t,Fw,this.h);let e=new Ln;Xn(e,2,"mediapipe.tasks.vision.pose_landmarker.PoseLandmarkerGraph"),Ce(e,"IMAGE:image_in"),Ce(e,"NORM_RECT:norm_rect"),ne(e,"NORM_LANDMARKS:normalized_landmarks"),ne(e,"WORLD_LANDMARKS:world_landmarks"),e.o(t),li(n,e),dh(this,n),this.g.attachProtoVectorListener("normalized_landmarks",((i,s)=>{this.landmarks=[];for(let r of i)i=$a(r),this.landmarks.push(uh(i));Mt(this,s)})),this.g.attachEmptyPacketListener("normalized_landmarks",(i=>{this.landmarks=[],Mt(this,i)})),this.g.attachProtoVectorListener("world_landmarks",((i,s)=>{this.worldLandmarks=[];for(let r of i)i=_o(r),this.worldLandmarks.push(Na(i));Mt(this,s)})),this.g.attachEmptyPacketListener("world_landmarks",(i=>{this.worldLandmarks=[],Mt(this,i)})),this.outputSegmentationMasks&&(ne(e,"SEGMENTATION_MASK:segmentation_masks"),To(this,"segmentation_masks"),this.g.aa("segmentation_masks",((i,s)=>{this.segmentationMasks=i.map((r=>Co(this,r,!0,!this.u))),Mt(this,s)})),this.g.attachEmptyPacketListener("segmentation_masks",(i=>{this.segmentationMasks=[],Mt(this,i)}))),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};_n.prototype.detectForVideo=_n.prototype.G,_n.prototype.detect=_n.prototype.F,_n.prototype.setOptions=_n.prototype.o,_n.createFromModelPath=function(n,t){return re(_n,n,{baseOptions:{modelAssetPath:t}})},_n.createFromModelBuffer=function(n,t){return re(_n,n,{baseOptions:{modelAssetBuffer:t}})},_n.createFromOptions=function(n,t){return re(_n,n,t)},_n.POSE_CONNECTIONS=Q_;var Xw=[[11,12],[11,13],[13,15],[12,14],[14,16],[11,23],[12,24],[23,24],[23,25],[25,27],[24,26],[26,28]];function ty(){return window.isSecureContext?navigator.mediaDevices?.getUserMedia?"ok":"unsupported":"insecure"}var gh=class{constructor(){this.video=document.createElement("video"),this.video.playsInline=!0,this.video.muted=!0,this.video.setAttribute("playsinline",""),this.landmarker=null,this.stream=null,this.landmarks=null,this.people=[],this.numPoses=1,this.lastVideoTime=-1,this.lastRun=0,this.interval=1e3/24,this.detectMs=0,this.delegate="",this.fps=0,this._count=0,this._countT=0}get aspect(){return(this.video.videoWidth||640)/(this.video.videoHeight||480)}async setPeople(t){this.numPoses=t,this.worker?this.worker.postMessage({type:"people",n:t}):this.landmarker&&await this.landmarker.setOptions({numPoses:t})}async start(t=()=>{}){if(t("Pidiendo permiso para usar la c\xE1mara\u2026"),this.stream=await navigator.mediaDevices.getUserMedia({audio:!1,video:{facingMode:"user",width:{ideal:640},height:{ideal:480},frameRate:{ideal:30,max:30}}}),this.video.srcObject=this.stream,await this.video.play(),!this.landmarker&&!this.worker){t("Cargando el detector de movimiento (solo tarda la primera vez)\u2026");let e=new URL(".",location.href).href;try{await this.startWorker(e)}catch(i){console.warn("Detector en hilo aparte no disponible, uso el principal:",i),this.pending?.terminate(),this.worker=null,await this.startMain(e)}}t("")}startWorker(t){return new Promise((e,i)=>{if(typeof Worker>"u"||typeof createImageBitmap>"u")return i(new Error("sin Worker"));let s=this.pending=new Worker(t+"dist/pose-worker.js"),r=setTimeout(()=>i(new Error("el detector no respondi\xF3")),45e3);s.onerror=o=>{clearTimeout(r),i(new Error(o.message||"error en el hilo del detector"))},s.onmessage=({data:o})=>{o.type==="ready"?(clearTimeout(r),this.worker=s,this.delegate=o.delegate+" \xB7 hilo aparte",s.onmessage=a=>this.onResult(a.data),e()):o.type==="error"&&(clearTimeout(r),i(new Error(o.message)))},s.postMessage({type:"init",base:t,numPoses:this.numPoses})})}async startMain(t){let e=await or.forVisionTasks(t+"vendor/mediapipe"),i=s=>({baseOptions:{modelAssetPath:t+"models/pose_landmarker_lite.task",delegate:s},runningMode:"VIDEO",numPoses:this.numPoses,minPoseDetectionConfidence:.5,minPosePresenceConfidence:.5,minTrackingConfidence:.5});try{this.landmarker=await _n.createFromOptions(e,i("GPU")),this.delegate="GPU"}catch(s){console.warn("GPU no disponible para el detector, uso CPU:",s),this.landmarker=await _n.createFromOptions(e,i("CPU")),this.delegate="CPU"}}onResult(t){t.type==="result"&&(this.busy=!1,this.detectMs=this.detectMs?this.detectMs*.9+t.ms*.1:t.ms,this.people=t.people,this.landmarks=this.people[0]||null,this.fresh=!0,this.count())}count(){let t=performance.now();this._count++,t-this._countT>1e3&&(this.fps=this._count*1e3/(t-this._countT),this._count=0,this._countT=t)}stop(){this.stream?.getTracks().forEach(t=>t.stop()),this.stream=null,this.landmarks=null,this.people=[],this.busy=!1,this.fresh=!1}get running(){return!!(this.stream&&(this.landmarker||this.worker))}tick(t){if(!this.running||this.video.readyState<2)return!1;if(this.worker){if(!this.busy&&t-this.lastRun>=1e3/30&&this.video.currentTime!==this.lastVideoTime){this.busy=!0,this.lastVideoTime=this.video.currentTime,this.lastRun=t;let r=this.video.videoWidth||640,o=this.video.videoHeight||480,a=Math.min(1,480/r);createImageBitmap(this.video,{resizeWidth:Math.round(r*a),resizeHeight:Math.round(o*a),resizeQuality:"low"}).then(c=>this.worker.postMessage({type:"frame",bitmap:c,ts:performance.now()},[c])).catch(()=>{this.busy=!1})}return this.fresh?(this.fresh=!1,!0):!1}if(t-this.lastRun<this.interval||this.video.currentTime===this.lastVideoTime)return!1;this.lastVideoTime=this.video.currentTime,this.lastRun=t;let e=performance.now(),i;try{i=this.landmarker.detectForVideo(this.video,t)}catch(r){return console.warn(r),!1}let s=performance.now()-e;return this.detectMs=this.detectMs?this.detectMs*.9+s*.1:s,this.interval=this.detectMs>30?1e3/12:this.detectMs>18?1e3/18:1e3/24,this.people=i.landmarks||[],this.landmarks=this.people[0]||null,this.count(),!0}draw(t,e){let i=t.getContext("2d"),s=t.clientWidth,r=t.clientHeight;(t.width!==s||t.height!==r)&&(t.width=s,t.height=r),i.clearRect(0,0,s,r);let o=this.video.videoWidth||640,a=this.video.videoHeight||480,c=Math.max(s/o,r/a),h=(s-o*c)/2,l=(r-a*c)/2,d=f=>[h+f.x*o*c,l+f.y*a*c],u=Math.max(2,s/160);for(let{lm:f,color:m,label:_}of e)if(f){i.lineWidth=u,i.strokeStyle=m,i.lineCap="round";for(let[g,p]of Xw){if((f[g].visibility??1)<.5||(f[p].visibility??1)<.5)continue;let[M,b]=d(f[g]),[y,L]=d(f[p]);i.beginPath(),i.moveTo(M,b),i.lineTo(y,L),i.stroke()}i.fillStyle="#fff";for(let g of[0,11,12,23,24]){if((f[g].visibility??1)<.5)continue;let[p,M]=d(f[g]);i.beginPath(),i.arc(p,M,u*1.4,0,Math.PI*2),i.fill()}if(_){let[g,p]=d(f[0]);i.save(),i.translate(g,p-r*.09),i.scale(-1,1),i.font=`900 ${Math.round(r/14)}px system-ui, sans-serif`,i.textAlign="center",i.lineWidth=5,i.strokeStyle="rgba(0,0,0,0.6)",i.strokeText(_,0,0),i.fillStyle=m,i.fillText(_,0,0),i.restore()}}}};var _h=(n,t,e)=>n<t?t:n>e?e:n,yh=n=>n.visibility??1;function qw(n,t=4/3){if(!n)return null;let e=n[11],i=n[12];if(!e||!i||yh(e)<.5||yh(i)<.5)return null;let s=u=>u.x*t,r=(s(e)+s(i))/2,o=(e.y+i.y)/2,a=Math.hypot(s(e)-s(i),e.y-i.y);if(a<.03)return null;let c=Math.atan2(i.y-e.y,s(e)-s(i)),h=null,l=n[23],d=n[24];if(l&&d&&yh(l)>.5&&yh(d)>.5&&l.y<1.02&&d.y<1.02){let u=(s(l)+s(d))/2,f=(l.y+d.y)/2;f-o>a*.5&&(h={hx:u,hy:f,lean:Math.atan2(-(r-u),f-o)})}return{sx:r,sy:o,sw:a,tilt:c,hips:h}}var Ja=class{constructor(){this.sensitivity=1.3,this.reset()}reset(){this.calib=null,this.samples=[],this.progress=0,this.steer=0,this.tuck=0,this.jumps=0,this.sw=0,this.last=null,this.lastT=0,this.cool=0,this.seenAt=-1e9,this.hipsVisible=!1,this.debug={lean:0,tilt:0,shift:0,drop:0,vy:0}}startCalibration(){let t=this.sensitivity;this.reset(),this.sensitivity=t}get calibrated(){return!!this.calib}update(t,e,i){let s=qw(t,e);if(!s)return!1;if(this.seenAt=i,this.hipsVisible=!!s.hips,!this.calib)return this._calibrate(s,i),!0;let r=this.calib,o=this.lastT?_h(i-this.lastT,.005,.5):.05;this.lastT=i,this.sw=this.sw?this.sw+(s.sw-this.sw)*.25:s.sw;let a=this.sw,c=(s.tilt-r.tilt)/.3,h=-(s.sx-r.sx)/(a*1.1),l;if(s.hips&&r.lean!=null){let g=(s.hips.lean-r.lean)/.22;l=.45*g+.3*c+.35*h,this.debug.lean=g}else l=.6*c+.5*h,this.debug.lean=0;l*=this.sensitivity;let d=.08;l=Math.sign(l)*Math.max(0,Math.abs(l)-d)/(1-d),l=_h(l,-1,1),this.steer+=(l-this.steer)*Math.min(1,o/.09),this.debug.tilt=c,this.debug.shift=h;let u=(s.sy-r.sy)/a,f=_h((u-.3)/.6,0,1);this.tuck+=(f-this.tuck)*Math.min(1,o/.12),this.debug.drop=u;let m=0;this.last&&(m=-(s.sy-this.last.sy)/o/a);let _=-u;return m>1.8&&_>.25&&i>=this.cool&&(this.jumps++,this.cool=i+.6),this.debug.vy=m,Math.abs(u)<.2&&Math.abs(m)<.6&&(r.sy+=(s.sy-r.sy)*Math.min(1,o/5)),this.last=s,!0}_calibrate(t,e){let i=this.samples;if(i.length){let s=Math.min(i.length,8),r=0,o=0;for(let a=i.length-s;a<i.length;a++)r+=i[a].sx,o+=i[a].sy;r/=s,o/=s,(Math.hypot(t.sx-r,t.sy-o)>.3*t.sw||Math.abs(t.sw-i[i.length-1].sw)>.2*t.sw)&&(i.length=0)}if(i.push({...t,t:e}),this.progress=i.length>1?_h((e-i[0].t)/1.5,0,1):0,this.progress>=1&&i.length>=8){let s=o=>i.reduce((a,c)=>a+c[o],0)/i.length,r=i.filter(o=>o.hips);this.calib={sx:s("sx"),sy:s("sy"),sw:s("sw"),tilt:s("tilt"),lean:r.length>i.length/2?r.reduce((o,a)=>o+a.hips.lean,0)/r.length:null},this.sw=this.calib.sw,this.lastT=e,this.last=t,this.cool=e+.5}}};function Yw(n){let t=n?.[11],e=n?.[12];return!t||!e?null:{x:(t.x+e.x)/2,w:Math.abs(t.x-e.x)}}function ey(n,t,e){let i=new Array(t).fill(null),s=(n||[]).map(a=>({lm:a,...Yw(a)})).filter(a=>a.x!=null);if(!s.length)return i;if(t===1)return s.sort((a,c)=>c.w-a.w),i[0]=s[0].lm,e[0]=s[0].x,i;if(s.length>=2){let[a,c]=s.sort((h,l)=>l.w-h.w).slice(0,2).sort((h,l)=>l.x-h.x);return i[0]=a.lm,i[1]=c.lm,e[0]=a.x,e[1]=c.x,i}let r=s[0],o;return e[0]!=null&&e[1]!=null?o=Math.abs(r.x-e[0])<=Math.abs(r.x-e[1])?0:1:e[0]!=null?o=Math.abs(r.x-e[0])<.2?0:1:o=r.x>.5?0:1,i[o]=r.lm,e[o]=r.x,i}var ny={wasd:{KeyA:"left",KeyD:"right",KeyS:"tuck",KeyW:"jump",Space:"jump"},arrows:{ArrowLeft:"left",ArrowRight:"right",ArrowDown:"tuck",ArrowUp:"jump",Enter:"jump",ShiftRight:"jump"}},xh=class{constructor(t){this.down={wasd:new Set,arrows:new Set},this.jumpQ={wasd:!1,arrows:!1},this.steer={wasd:0,arrows:0,all:0},this.touchSteer=0,this.touchTuck=0,this.touchJump=!1,addEventListener("keydown",s=>{if(s.target.tagName!=="INPUT")for(let r of["wasd","arrows"]){let o=ny[r][s.code];o&&(s.preventDefault(),o==="jump"&&!s.repeat&&(this.jumpQ[r]=!0),this.down[r].add(o))}}),addEventListener("keyup",s=>{for(let r of["wasd","arrows"]){let o=ny[r][s.code];o&&this.down[r].delete(o)}}),addEventListener("blur",()=>{this.down.wasd.clear(),this.down.arrows.clear()});let e=new Map;t.addEventListener("touchstart",s=>{for(let r of s.changedTouches)e.set(r.identifier,{y0:r.clientY,t0:performance.now(),x:r.clientX});this.touchTuck=e.size>=2?1:0,this.updateTouch(e)},{passive:!0}),t.addEventListener("touchmove",s=>{for(let r of s.changedTouches){let o=e.get(r.identifier);o&&(o.x=r.clientX)}this.updateTouch(e)},{passive:!0});let i=s=>{for(let r of s.changedTouches){let o=e.get(r.identifier);o&&o.y0-r.clientY>40&&performance.now()-o.t0<450&&(this.touchJump=!0),e.delete(r.identifier)}this.touchTuck=e.size>=2?1:0,this.updateTouch(e)};t.addEventListener("touchend",i),t.addEventListener("touchcancel",i)}updateTouch(t){let e=t.values().next().value;this.touchSteer=e?Math.max(-1,Math.min(1,(e.x-innerWidth/2)/(innerWidth*.3))):0}read(t,e="all"){let i=e==="all"?[this.down.wasd,this.down.arrows]:[this.down[e]],s=h=>i.some(l=>l.has(h)),r=(s("right")?1:0)-(s("left")?1:0);this.steer[e]+=(r-this.steer[e])*Math.min(1,t*7);let o=this.steer[e],a=s("tuck")?1:0,c;return e==="all"?(c=this.jumpQ.wasd||this.jumpQ.arrows||this.touchJump,this.jumpQ.wasd=this.jumpQ.arrows=this.touchJump=!1,Math.abs(this.touchSteer)>.05&&(o=this.touchSteer),a=Math.max(a,this.touchTuck)):(c=this.jumpQ[e],this.jumpQ[e]=!1),{steer:o,tuck:a,jump:c}}};var vh=class{constructor(){this.ctx=null,this.muted=localStorage.getItem("esqui.mute")==="1"}unlock(){if(!this.ctx){let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.ctx=new t;this.master=e.createGain(),this.master.gain.value=this.muted?0:.7,this.master.connect(e.destination);let i=e.sampleRate*2,s=e.createBuffer(1,i,e.sampleRate),r=s.getChannelData(0);for(let a=0;a<i;a++)r[a]=Math.random()*2-1;this.noise=s;let o=(a,c,h)=>{let l=e.createBufferSource();l.buffer=s,l.loop=!0;let d=e.createBiquadFilter();d.type=a,d.frequency.value=c,d.Q.value=h;let u=e.createGain();return u.gain.value=0,l.connect(d).connect(u).connect(this.master),l.start(),{f:d,g:u}};this.wind=o("bandpass",500,.6),this.carve=o("highpass",2500,.7)}this.ctx.state==="suspended"&&this.ctx.resume()}setMuted(t){this.muted=t,localStorage.setItem("esqui.mute",t?"1":"0"),this.master&&(this.master.gain.value=t?0:.7)}ambient(t,e,i,s){if(!this.ctx)return;let r=this.ctx.currentTime,o=s?Math.min(1,t/35):0;this.wind.g.gain.setTargetAtTime(.05+o*.22,r,.2),this.wind.f.frequency.setTargetAtTime(350+o*900,r,.2),this.carve.g.gain.setTargetAtTime(s&&i?Math.abs(e)*o*.25:0,r,.08)}tone(t,e,i="sine",s=.3,r=0,o=0){if(!this.ctx)return;let a=this.ctx.currentTime+o,c=this.ctx.createOscillator(),h=this.ctx.createGain();c.type=i,c.frequency.setValueAtTime(t,a),r&&c.frequency.exponentialRampToValueAtTime(Math.max(30,t+r),a+e),h.gain.setValueAtTime(s,a),h.gain.exponentialRampToValueAtTime(.001,a+e),c.connect(h).connect(this.master),c.start(a),c.stop(a+e+.02)}burst(t,e,i=.4,s="lowpass"){if(!this.ctx)return;let r=this.ctx.currentTime,o=this.ctx.createBufferSource();o.buffer=this.noise;let a=this.ctx.createBiquadFilter();a.type=s,a.frequency.value=e;let c=this.ctx.createGain();c.gain.setValueAtTime(i,r),c.gain.exponentialRampToValueAtTime(.001,r+t),o.connect(a).connect(c).connect(this.master),o.start(r,Math.random()),o.stop(r+t)}coin(){this.tone(988,.08,"square",.08),this.tone(1319,.18,"square",.08,0,.07)}gate(t){let e=523*Math.pow(1.06,Math.min(t,10));[0,4,7].forEach((i,s)=>this.tone(e*Math.pow(2,i/12),.25,"triangle",.15,0,s*.06))}miss(){this.tone(300,.25,"sawtooth",.08,-120)}jump(){this.burst(.25,1800,.15,"bandpass"),this.tone(320,.2,"sine",.08,300)}land(){this.burst(.18,900,.25)}ramp(){this.tone(440,.35,"triangle",.12,500)}crash(){this.burst(.6,400,.6),this.tone(120,.4,"sine",.4,-70)}power(){[0,4,7,12].forEach((t,e)=>this.tone(660*Math.pow(2,t/12),.18,"square",.07,0,e*.05))}shieldBreak(){this.burst(.4,3e3,.3,"highpass"),this.tone(900,.3,"triangle",.15,-600)}rocket(){this.burst(1.2,600,.35,"lowpass"),this.tone(200,1,"sawtooth",.06,400)}powerEnd(){this.tone(600,.25,"triangle",.1,-300)}levelUp(){[0,7,12].forEach((t,e)=>this.tone(523*Math.pow(2,t/12),.2,"triangle",.08,0,e*.08))}fanfare(){[0,4,7,12,7,12].forEach((t,e)=>this.tone(523*Math.pow(2,t/12),e===5?.6:.16,"square",.09,0,e*.11))}boost(){this.burst(.7,1400,.35,"bandpass"),this.tone(300,.6,"sawtooth",.07,900)}whoosh(){this.burst(.22,2200,.18,"bandpass")}trick(){[0,4,7,11,14].forEach((t,e)=>this.tone(659*Math.pow(2,t/12),.14,"triangle",.1,0,e*.05))}overtake(){this.tone(523,.12,"square",.08),this.tone(784,.25,"square",.08,0,.1)}go(){this.tone(880,.5,"square",.12),this.tone(1320,.5,"triangle",.1),this.burst(.5,1800,.25,"bandpass")}beep(t){this.tone(t?880:440,t?.4:.15,"sine",.2)}};var ja=n=>440*Math.pow(2,(n-69)/12),$w=[{root:45,notes:[57,60,64]},{root:41,notes:[57,60,65]},{root:48,notes:[55,60,64]},{root:43,notes:[55,59,62]}],iy=[57,60,62,64,67,69,72,74,76],Mh=class{constructor(){this.ctx=null,this.muted=localStorage.getItem("esqui.music")==="0",this.level=0,this.target=0,this.boost=0,this.duck=1,this.step=0,this.bar=0,this.timer=null,this.motif=this.makeMotif()}attach(t,e){if(this.ctx)return;this.ctx=t,this.noise=e,this.comp=t.createDynamicsCompressor(),this.comp.threshold.value=-16,this.comp.ratio.value=4,this.out=t.createGain(),this.out.gain.value=this.muted?0:.55,this.comp.connect(this.out).connect(t.destination),this.filter=t.createBiquadFilter(),this.filter.type="lowpass",this.filter.frequency.value=1400,this.filter.Q.value=.5,this.filter.connect(this.comp),this.delay=t.createDelay(1),this.delay.delayTime.value=.27;let i=t.createGain();i.gain.value=.28;let s=t.createGain();s.gain.value=.25,this.delay.connect(i).connect(this.delay),this.delay.connect(s).connect(this.filter)}setMuted(t){this.muted=t,localStorage.setItem("esqui.music",t?"0":"1"),this.out&&this.out.gain.setTargetAtTime(t?0:.55,this.ctx.currentTime,.1)}get bpm(){return 104+Math.min(this.level,5)*6}start(){!this.ctx||this.timer||(this.next=this.ctx.currentTime+.08,this.timer=setInterval(()=>this.schedule(),25))}stop(){clearInterval(this.timer),this.timer=null}setIntensity(t,e=0){this.target=Math.max(0,Math.min(4,t)),this.boost=e?1:0}setDuck(t){this.duck=t}makeMotif(){let t=[],e=3;for(let i=0;i<16;i++){if(i%2===1&&Math.random()<.5){t.push(null);continue}if(Math.random()<.25){t.push(null);continue}e=Math.max(0,Math.min(iy.length-1,e+Math.floor(Math.random()*5)-2)),t.push(iy[e])}return t}schedule(){let t=this.ctx;for(;this.next<t.currentTime+.12;){if(this.step%16===0){let e=Math.min(5,this.target+this.boost);this.level=e,this.bar%8===0&&this.bar>0&&(this.motif=this.makeMotif());let i=[900,1500,2600,4200,7e3,12e3][this.level];this.filter.frequency.setTargetAtTime(i*(this.duck<1?.35:1),this.next,.3)}this.play(this.step%16,this.next),this.next+=60/this.bpm/4,this.step++,this.step%16===0&&this.bar++}}play(t,e){let i=this.level,s=$w[this.bar%4],r=this.duck;if(t===0&&this.pad(s.notes,e,60/this.bpm*4,r),i>=1&&((t===0||t===8||i>=2&&(t===4||t===12))&&this.kick(e,r),t%2===0&&this.bass(ja(s.root+(t%8===6?12:0)),e,r)),i>=2&&((t===4||t===12)&&this.snare(e,r),(t%2===0||i>=3)&&this.hat(e,t%4===2?.07:.035,r)),i>=3){let o=s.notes[t%3]+12+(t%8>=6?12:0);this.pluck(ja(o),e,.05*r,"square")}if(i>=4){let o=this.motif[t];o&&this.pluck(ja(o+12),e,.09*r,"sawtooth",.22)}i>=5&&t%4===0&&this.pluck(ja(s.notes[0]+24),e,.04*r,"triangle",.4)}env(t,e,i,s,r){t.gain.setValueAtTime(1e-4,e),t.gain.exponentialRampToValueAtTime(s,e+i),t.gain.exponentialRampToValueAtTime(1e-4,e+i+r)}pad(t,e,i,s){let r=this.ctx;for(let o of t)for(let a of[-7,7]){let c=r.createOscillator(),h=r.createGain();c.type="sawtooth",c.frequency.value=ja(o-12),c.detune.value=a,h.gain.setValueAtTime(1e-4,e),h.gain.exponentialRampToValueAtTime(.022*s,e+.4),h.gain.setValueAtTime(.022*s,e+i-.3),h.gain.exponentialRampToValueAtTime(1e-4,e+i+.2),c.connect(h).connect(this.filter),c.start(e),c.stop(e+i+.25)}}kick(t,e){let i=this.ctx,s=i.createOscillator(),r=i.createGain();s.frequency.setValueAtTime(140,t),s.frequency.exponentialRampToValueAtTime(42,t+.12),this.env(r,t,.003,.55*e,.22),s.connect(r).connect(this.comp),s.start(t),s.stop(t+.3)}bass(t,e,i){let s=this.ctx,r=s.createOscillator(),o=s.createGain(),a=s.createBiquadFilter();r.type="sawtooth",r.frequency.value=t,a.type="lowpass",a.frequency.setValueAtTime(900,e),a.frequency.exponentialRampToValueAtTime(220,e+.15),this.env(o,e,.005,.16*i,.17),r.connect(a).connect(o).connect(this.comp),r.start(e),r.stop(e+.25)}noiseHit(t,e,i,s,r,o){let a=this.ctx,c=a.createBufferSource(),h=a.createBiquadFilter(),l=a.createGain();c.buffer=this.noise,h.type=e,h.frequency.value=i,this.env(l,t,.002,s,r),c.connect(h).connect(l).connect(o),c.start(t,Math.random()*1.5),c.stop(t+r+.05)}snare(t,e){this.noiseHit(t,"bandpass",1800,.22*e,.16,this.comp);let i=this.ctx.createOscillator(),s=this.ctx.createGain();i.frequency.value=190,this.env(s,t,.002,.1*e,.08),i.connect(s).connect(this.comp),i.start(t),i.stop(t+.12)}hat(t,e,i){this.noiseHit(t,"highpass",7500,e*i,.04,this.comp)}pluck(t,e,i,s,r=.14){let o=this.ctx,a=o.createOscillator(),c=o.createGain();a.type=s,a.frequency.value=t,this.env(c,e,.004,i,r),a.connect(c),c.connect(this.filter),c.connect(this.delay),a.start(e),a.stop(e+r+.05)}};function Ka(){return Number(localStorage.getItem("esqui.best")||0)}function sy(n){let t=Ka();return n>t?(localStorage.setItem("esqui.best",String(n)),!0):!1}async function Rp(){try{let n=await fetch("api/scores",{cache:"no-store"});return n.ok?await n.json():null}catch{return null}}async function ry(n){try{let t=await fetch("api/scores",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(n)});return t.ok?await t.json():null}catch{return null}}function Cp(n){try{return JSON.parse(localStorage.getItem("esqui.race."+n))||null}catch{return null}}function oy(n,t,e){let i=Cp(n);return!i||t<i.time?(localStorage.setItem("esqui.race."+n,JSON.stringify({time:t,name:e})),!0):!1}async function bh(n){try{let t=await fetch("api/race?track="+encodeURIComponent(n),{cache:"no-store"});return t.ok?await t.json():null}catch{return null}}async function ay(n){try{let t=await fetch("api/race",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(n)});return t.ok?await t.json():null}catch{return null}}function zs(n){if(n==null)return"\u2014";let t=Math.floor(n/60),e=n-t*60;return`${t}:${e.toFixed(2).padStart(5,"0")}`}var J=n=>document.getElementById(n),Zw=["#2ef2c8","#c39bff"],Jw={magnet:"Atrae las monedas cercanas.",rocket:"Vuelas por encima de todo y recoges monedas en el aire.",shield:"Aguanta un choque sin perder vida.",x2:"Todos los puntos valen el doble.",jump:"Saltas mucho m\xE1s alto."},uy=J("scene"),bA=matchMedia("(pointer: coarse)").matches,Go=localStorage.getItem("esqui.quality2")||"low",Ut=new Tl(uy,{quality:Go}),Ve=new gh,Zn=[new Ja,new Ja],jw=new xh(uy),fe=new vh,Jn=new Mh,Ei="manual",Me=1,Ti="survival",Wo=null,dy=null,Ip=!1,$e="menu",Pp=[null,null],Eh=[0,0],Th=[0,0],Sh=0,wh=0,nc=!1,ic={left:!1,right:!1,tuck:!1,jump:!1},vr=[!1,!1],Qa=0,Lp=0,Xo=[],fy=Number(localStorage.getItem("esqui.sens")||1.3);Zn.forEach(n=>n.sensitivity=fy);J("sens").value=fy;J("name1").value=localStorage.getItem("esqui.name")||"";J("name2").value=localStorage.getItem("esqui.name2")||"";J("best").textContent=Ka();var hi=n=>J(`name${n+1}`).value.trim()||`Esquiador ${n+1}`;function Mr(){fe.unlock(),fe.ctx&&(Jn.attach(fe.ctx,fe.noise),Jn.start())}addEventListener("pointerdown",Mr,{once:!0});addEventListener("keydown",Mr,{once:!0});var Kw=["menu","modeScreen","calib","pause","over","help","topScreen"];function An(n){$e=n;for(let t of Kw)J(t).hidden=t!==n;J("hud").hidden=!["play","pause","countdown"].includes(n),document.body.dataset.screen=n}An("menu");function Ah(n){let t=n==="calib"?document.querySelector("#calib .cam"):document.querySelector("#pip .cam");Ve.video.parentElement!==t&&t.appendChild(Ve.video),J("pip").hidden=!(n==="pip"&&Ei==="camera"&&localStorage.getItem("esqui.pip")!=="0"),J("pip").classList.toggle("duo",Me>1),Ve.video.paused&&Ve.stream&&Ve.video.play().catch(()=>{})}var Dp=ty();if(Dp!=="ok"){let n=J("camWarn");n.hidden=!1,n.innerHTML=Dp==="insecure"?'La c\xE1mara solo funciona con <b>https://</b> (o en <b>localhost</b>). En la red local abre la direcci\xF3n <b>https://\u2026:8443</b> que muestra el servidor e instala su certificado (<a href="esqui-ca.crt">esqui-ca.crt</a>). En Render ya va con HTTPS.':"Este navegador no permite usar la c\xE1mara. Prueba con Chrome, Edge, Firefox o Safari actualizados."}function Rh(){J("btnMute").textContent=fe.muted?"\u{1F507} Efectos":"\u{1F50A} Efectos",J("btnMusic").textContent=Jn.muted?"\u{1F3B5} M\xFAsica: no":"\u{1F3B5} M\xFAsica: s\xED",J("btnQuality").textContent=Go==="high"?"\u2728 Gr\xE1ficos: altos":"\u26A1 Gr\xE1ficos: ligeros"}Rh();J("btnMute").onclick=()=>{Mr(),fe.setMuted(!fe.muted),Rh()};J("btnMusic").onclick=()=>{Mr(),Jn.setMuted(!Jn.muted),Rh()};J("btnQuality").onclick=()=>{Go=Go==="high"?"low":"high",localStorage.setItem("esqui.quality2",Go),Ut.setQuality(Go),Rh()};J("name1").oninput=()=>localStorage.setItem("esqui.name",J("name1").value.trim());J("name2").oninput=()=>localStorage.setItem("esqui.name2",J("name2").value.trim());J("btnHelp").onclick=()=>An("help");J("btnHelpBack").onclick=()=>An("menu");J("btnTop").onclick=()=>{An("topScreen"),My("survival")};J("btnTopBack").onclick=()=>An("menu");J("powerHelp").innerHTML=Object.entries(vi).map(([n,t])=>`<div class="ph"><img src="${Kd(n)}" alt=""><div><b>${t.name}</b> <small>${t.time} s</small><br>${Jw[n]}</div></div>`).join("");J("btnKeys1").onclick=()=>{Ti="survival",Wo=null,gy(1)};J("btnCam1").onclick=()=>{Ti="survival",Wo=null,Op(1)};J("btnKeys2").onclick=()=>py("keys");J("btnCam2").onclick=()=>py("camera");function py(n){Mr(),dy=n,J("trackList").innerHTML=uo.map(t=>{let e=Cp(t.id);return`<button class="track-btn" data-track="${t.id}" style="--tc:${t.color}"><b>${t.name}</b><span>${t.len} m</span>
      <small data-rec="${t.id}">${e?`Tu r\xE9cord: ${zs(e.time)}`:"Sin r\xE9cord todav\xEDa"}</small></button>`}).join(""),J("trackList").querySelectorAll(".track-btn").forEach(t=>t.onclick=()=>{Ti="race",Wo=uo.find(e=>e.id===t.dataset.track),my()}),An("modeScreen"),uo.forEach(async t=>{let e=await bh(t.id),i=document.querySelector(`[data-rec="${t.id}"]`);i&&e&&e[0]&&(i.textContent=`R\xE9cord: ${zs(e[0].time)} \xB7 ${e[0].name}`)})}function my(){dy==="camera"?Op(2):gy(2)}J("btnSurvival").onclick=()=>{Ti="survival",Wo=null,my()};J("btnModeBack").onclick=()=>An("menu");function gy(n){Mr(),Ei="manual",Me=n,Ve.stop(),sc()}async function Op(n){if(Mr(),Dp!=="ok"){J("camWarn").classList.add("shake"),setTimeout(()=>J("camWarn").classList.remove("shake"),500);return}Ei="camera",Me=n,Pp[0]=Pp[1]=null,An("calib"),Ah("calib"),Bp();try{await Ve.setPeople(n),Ve.running||await Ve.start(t=>{t&&(J("calibMsg").textContent=t)}),J("camInfo").textContent=`Detector: ${Ve.delegate}. Todo se procesa en este dispositivo; el v\xEDdeo no sale de aqu\xED.`}catch(t){console.error(t),J("calibMsg").textContent=t.name==="NotAllowedError"?"No hay permiso para usar la c\xE1mara. Act\xEDvalo en el navegador y vuelve a intentarlo.":t.name==="NotFoundError"?"No encuentro ninguna c\xE1mara en este dispositivo.":"No pude iniciar la c\xE1mara o el detector: "+(t.message||t)}}function Bp(){Zn.forEach(t=>t.startCalibration()),Th[0]=Th[1]=0,vr[0]=vr[1]=!1,Qa=0,Object.keys(ic).forEach(t=>ic[t]=!1),document.querySelectorAll("#tests li").forEach(t=>t.classList.remove("done")),J("tests").hidden=!0,J("btnGo").disabled=!0;let n=Me>1;J("calibTitle").textContent=n?Ti==="race"?`Carrera \xB7 Pista ${Wo.name}`:"Calibraci\xF3n \xB7 2 jugadores":"Calibraci\xF3n",document.querySelector(".split-guide").hidden=!n,J("calibSteps").innerHTML=n?"<li>Apoya el dispositivo a la altura del pecho. Poneos los dos a unos <b>3 metros</b>, separados.</li><li><b>Jugador 1 a la izquierda</b> de la pantalla, <b>jugador 2 a la derecha</b>. Que se vean hombros y caderas.</li><li>Quedaos <b>quietos y derechos</b> un momento.</li>":"<li>Apoya el dispositivo a la altura del pecho y al\xE9jate unos <b>2 metros</b>.</li><li>Que se vean tus <b>hombros y caderas</b>, con buena luz.</li><li>Qu\xE9date <b>quieto y derecho</b> un momento.</li>",J("calibPlayers").innerHTML=Array.from({length:Me},(t,e)=>`
    <div class="cp p${e+1}">
      <div class="cp-head"><b>${n?`J${e+1} \xB7 `:""}${Hp(hi(e))}</b><span class="cp-status">Buscando\u2026</span></div>
      <div class="progress"><div class="bar"></div></div>
      <div class="lean mini"><div class="lean-track"><i class="mid"></i><div class="dot"></div></div></div>
    </div>`).join("")}J("btnRecal").onclick=Bp;J("btnBack").onclick=()=>zp();J("btnGo").onclick=()=>sc();J("sens").oninput=()=>{Zn.forEach(n=>n.sensitivity=Number(J("sens").value)),localStorage.setItem("esqui.sens",J("sens").value)};function Qw(n){if(!Ve.running)return;let t=n/1e3,e=Me>1,i=document.querySelectorAll("#calibPlayers .cp"),s=!0,r=[!1,!1];for(let a=0;a<Me;a++){let c=Zn[a],h=i[a],l=t-c.seenAt<.5,d;c.calibrated?(h.querySelector(".bar").style.width="100%",c.jumps>Th[a]&&(Th[a]=c.jumps,r[a]=!0,e&&!vr[a]&&(vr[a]=!0,fe.coin())),d=l?e?vr[a]?"\xA1Listo! \u2713":"Salta para empezar":"Listo \u2713":"No te veo"):(s=!1,d=l?c.hipsVisible?"Quieto\u2026":"Al\xE9jate un poco (no veo las caderas)":"No te veo",h.querySelector(".bar").style.width=`${Math.round(c.progress*100)}%`),h.querySelector(".cp-status").textContent=d,h.classList.toggle("ok",c.calibrated&&l);let u=h.querySelector(".dot");u.style.left=`${50+c.steer*46}%`,u.classList.toggle("tuck",c.tuck>.5)}let o;if(!s)Ve.people.length?e&&Ve.people.length<2?o="Solo veo a una persona. Separaos un poco y que se vea a los dos enteros.":o=e?"Quedaos quietos y derechos\u2026":Zn[0].hipsVisible?"Qu\xE9date quieto y derecho\u2026":"Al\xE9jate un poco m\xE1s: no veo tus caderas. Qu\xE9date quieto\u2026":o=e?"No os veo. Poneos los dos delante de la c\xE1mara, a unos 3 metros.":"No te veo. Col\xF3cate delante de la c\xE1mara, a unos 2 metros.";else if(e)J("btnGo").disabled=!1,o="\xA1Listos! Saltad los dos para empezar (o pulsad \xAB\xA1A esquiar!\xBB)",vr[0]&&vr[1]&&(Qa||=n,o="\xA1Vamos!",n-Qa>800&&sc());else{J("btnGo").disabled=!1,J("tests").hidden=!1;let a=Zn[0];o="\xA1Listo! Prueba los movimientos o pulsa \xAB\xA1A esquiar!\xBB";let c=h=>{ic[h]||(ic[h]=!0,document.querySelector(`#tests li[data-t="${h}"]`).classList.add("done"),fe.coin())};a.steer<-.6&&c("left"),a.steer>.6&&c("right"),a.tuck>.6&&c("tuck"),r[0]&&c("jump"),Object.values(ic).every(Boolean)&&(Qa||=n,o="\xA1Perfecto! Empezamos\u2026",n-Qa>1200&&sc())}J("calibMsg").textContent=o}var Up=0,tc=0;function sc(){Ut.startRun(Me,{mode:Ti,track:Wo}),Ip=!1,ec=-1;for(let n=0;n<2;n++)Eh[n]=Zn[n].jumps;nc=!1,Lp=1,eE(),_y()}function _y(){An("countdown"),Ah("pip"),Ut.state!=="countdown"&&(Ut.state="countdown"),tc=3,Up=performance.now(),J("countdown").hidden=!1,J("countdown").textContent="3",J("countdown").classList.remove("go"),Np(J("countdown")),fe.beep(!1)}function tE(n){$e==="countdown"&&n-Up>700&&(Up=n,tc--,tc>0?(J("countdown").textContent=String(tc),fe.beep(!1),Np(J("countdown"))):tc===0?(J("countdown").textContent="\xA1YA!",J("countdown").classList.add("go"),fe.go(),Np(J("countdown")),Ut.state==="countdown"?Ut.go():Ut.state="play"):(J("countdown").hidden=!0,An("play")))}function Np(n){n.style.animation="none",n.offsetWidth,n.style.animation=""}function Ch(n){Ut.state==="play"&&(Ut.state="paused",nc=n==="lost",J("pauseTitle").textContent=nc?Me>1?"No os veo":"No te veo":"Pausa",J("pauseMsg").textContent=nc?"Volved delante de la c\xE1mara y seguimos solos.":"",J("btnRecal2").hidden=Ei!=="camera",An("pause"),Ah("pip"))}function kp(){for(let n=0;n<2;n++)Eh[n]=Zn[n].jumps;_y()}function zp(){Ve.stop(),Ut.idle(),An("menu"),J("best").textContent=Ka()}J("btnPause").onclick=()=>Ch("user");J("btnResume").onclick=kp;J("btnQuit").onclick=zp;J("btnRecal2").onclick=()=>{Ut.state="idle",An("calib"),Ah("calib"),Bp()};J("btnAgain").onclick=()=>{Ei==="camera"&&!Ve.running?Op(Me):sc()};J("btnMenu").onclick=zp;J("pip").onclick=()=>{localStorage.setItem("esqui.pip","0"),J("pip").hidden=!0};addEventListener("keydown",n=>{if((n.code==="KeyP"||n.code==="Escape")&&($e==="play"?Ch("user"):$e==="pause"&&kp()),n.code==="KeyC"&&Ei==="camera"){let t=J("pip").hidden;localStorage.setItem("esqui.pip",t?"1":"0"),J("pip").hidden=!t}});document.addEventListener("visibilitychange",()=>{document.hidden&&Ch("user")});function eE(){let n=J("views");n.innerHTML="",Xo=Ut.players.map((t,e)=>{let i=J("viewTpl").content.firstElementChild.cloneNode(!0);i.classList.add(`p${e+1}`),Me>1&&i.classList.add("duo");let s=Ti==="race";s&&i.classList.add("race"),i.querySelector(".racebox").hidden=!s,i.querySelector(".racebar").hidden=!s,i.querySelector(".rdot.d2").hidden=Me<2;let r=i.querySelector(".tag");r.textContent=Me>1?`J${e+1} \xB7 ${hi(e)}`:"",r.hidden=Me===1,n.appendChild(i);let o=a=>i.querySelector(a);return{root:i,k:Object.fromEntries([...i.querySelectorAll("[data-k]")].map(a=>[a.dataset.k,a])),powers:o(".powers"),combo:o(".combo"),toast:o(".toast"),out:o(".outmsg"),dot:o(".dot"),tuck:o(".tuck"),speed:o(".speedlines"),flash:o(".flash"),cache:{},pw:{},toastTimer:0,rtime:o(".rtime"),rplace:o(".rplace"),rleft:o(".rleft"),dots:[o(".rdot.d1"),o(".rdot.d2")],fin:o(".finishmsg"),fplace:o(".fplace"),ftime:o(".ftime"),fwait:o(".finishmsg small")}}),yy()}function yy(){Ut.views.forEach((n,t)=>{let e=Xo[t];e&&Object.assign(e.root.style,{left:n.x+"px",top:n.y+"px",width:n.w+"px",height:n.h+"px"})})}function nE(n){Ut.players.forEach((t,e)=>{let i=Xo[e];if(!i)return;let s=(d,u)=>{i.cache[d]!==u&&(i.cache[d]=u,i.k[d].textContent=u)};s("score",Ut.score(t)),s("dist",Math.floor(t.dist)),s("coins",t.coins),s("speed",Math.round(t.speed*3.6)),s("lives","\u2764".repeat(Math.max(0,t.lives))+"\u2661".repeat(Math.max(0,ef-t.lives)));let r=t.combo>1?`Racha \xD7${t.combo}`:"";i.cache.combo!==r&&(i.cache.combo=r,i.combo.textContent=r);for(let d in t.power){let u=t.power[d],f=i.pw[d];if(u>0&&!f&&(f=i.pw[d]=document.createElement("div"),f.className="pw",f.style.setProperty("--c",vi[d].color),f.innerHTML=`<img src="${Kd(d)}" alt=""><span><i></i></span>`,i.powers.appendChild(f)),f){if(u<=0){f.remove(),delete i.pw[d];continue}f.firstBar||=f.querySelector("i"),f.firstBar.style.transform=`scaleX(${(u/vi[d].time).toFixed(3)})`,u<2&&!f.ending&&(f.ending=!0,f.classList.add("ending"))}}let o=t.speed*3.6,a=t.power.rocket>0||t.boost>0?1:Math.max(0,Math.min(1,(o-85)/40));Math.abs((i.cache.sl??-1)-a)>.02&&(i.cache.sl=a,i.speed.style.opacity=a,i.speed.classList.toggle("on",a>.02));let c=t.alive||Me===1;if(i.out.hidden!==c&&(i.out.hidden=c),Ti==="race"){let d=Ut.trackDef.len,u=zs(t.finished?t.finishTime:Ut.raceTime);i.cache.rt!==u&&(i.cache.rt=u,i.rtime.textContent=u);let f=Me>1?`${sE(t)}\xBA`:"";i.cache.rp!==f&&(i.cache.rp=f,i.rplace.textContent=f);let m=t.finished?"\xA1Meta!":`faltan ${Math.max(0,Math.ceil(d-t.dist))} m`;i.cache.rl!==m&&(i.cache.rl=m,i.rleft.textContent=m),Ut.players.forEach((p,M)=>{let b=Math.min(100,p.dist/d*100).toFixed(1);i.cache["d"+M]!==b&&(i.cache["d"+M]=b,i.dots[M].style.left=b+"%")});let _=!t.finished,g=Me<2||Ut.players.every(p=>p.finished);i.fin.hidden!==_&&(i.fin.hidden=_),i.fwait.hidden!==g&&(i.fwait.hidden=g)}else i.fin.hidden||(i.fin.hidden=!0);let h=(50+(n[e]?.steer||0)*46).toFixed(1);i.cache.dl!==h&&(i.cache.dl=h,i.dot.style.left=h+"%");let l=(n[e]?.tuck||0)>.5;i.cache.tk!==l&&(i.cache.tk=l,i.tuck.classList.toggle("on",l))})}var ec=-1,cy=0;function iE(n){let[t,e]=Ut.players;if(!t.alive||!e.alive||t.finished||e.finished)return;let i=t.dist-e.dist,s=i>1.5?0:i<-1.5?1:ec;s!==ec&&(ec>=0&&n-cy>2500&&(Fp(`\xA1${hi(s)} adelanta!`),fe.overtake()),ec=s,cy=n)}function sE(n){return[...Ut.players].sort((e,i)=>e.finished&&i.finished?e.place-i.place:e.finished?-1:i.finished?1:i.dist-e.dist).indexOf(n)+1}function qi(n,t,e=""){let i=Xo[n];i&&(i.toast.textContent=t,i.toast.className="toast show "+e,clearTimeout(i.toastTimer),i.toastTimer=setTimeout(()=>i.toast.className="toast",900))}function xy(n,t){let e=Xo[n];e&&(e.flash.className="flash",e.flash.offsetWidth,e.flash.className="flash "+t)}var ly=0;function Fp(n){let t=J("banner");t.textContent=n,t.classList.remove("show"),t.offsetWidth,t.classList.add("show"),clearTimeout(ly),ly=setTimeout(()=>t.classList.remove("show"),1800)}Ut.on("coin",()=>fe.coin());Ut.on("gate",({pid:n,pts:t,combo:e})=>{fe.gate(e),qi(n,`Puerta +${t}`,"good")});Ut.on("gateMiss",({pid:n})=>{fe.miss(),qi(n,"Puerta fallada","bad")});Ut.on("jump",()=>fe.jump());Ut.on("land",()=>fe.land());Ut.on("ramp",({pid:n})=>{fe.ramp(),qi(n,"\xA1Gran salto!","good")});Ut.on("clear",({pid:n})=>qi(n,"\xA1Salvado! +10","good"));Ut.on("power",({pid:n,type:t})=>{t==="rocket"?fe.rocket():fe.power(),qi(n,`\xA1${vi[t].name}!`,"power")});Ut.on("powerEnd",()=>fe.powerEnd());Ut.on("boost",({pid:n})=>{fe.boost(),qi(n,"\xA1Turbo!","power"),xy(n,"boost")});Ut.on("trick",({pid:n})=>{fe.trick(),qi(n,"\xA1Giro 360! +75","good")});Ut.on("nearMiss",({pid:n})=>{fe.whoosh(),qi(n,"\xA1Por poco! +15","good")});Ut.on("finish",({pid:n,time:t,place:e})=>{fe.fanfare();let i=Xo[n];i&&(i.fplace.textContent=Me>1?`${e}\xBA`:"\xA1Meta!",i.ftime.textContent=zs(t),xy(n,"gold"))});Ut.on("shieldBreak",({pid:n})=>{fe.shieldBreak(),qi(n,"\xA1El escudo te salv\xF3!","good")});Ut.on("crash",({pid:n,lives:t})=>{fe.crash(),Jn.setDuck(.4),setTimeout(()=>Jn.setDuck(1),700),qi(n,t>0?"\xA1Ay!":Me>1?"\xA1Fuera!":"\xA1Se acab\xF3!","bad"),navigator.vibrate&&navigator.vibrate(150)});Ut.on("over",n=>Ti==="race"?rE(n):oE(n));async function rE(n){let t=Ut.trackDef,e=n.length>1,i=n.filter(c=>c.finished).sort((c,h)=>c.time-h.time),s=i[0];J("overTitle").textContent=e?s?`\xA1Gana ${hi(s.pid)}!`:"Nadie lleg\xF3 a la meta":`Pista ${t.name}: ${zs(s?.time)}`;let r=!1,o=n.map(c=>{let h=c.finished&&oy(t.id,c.time,hi(c.pid));return h&&(r=!0),h});J("newBest").hidden=!r,J("newBest").textContent=`\xA1Nuevo r\xE9cord en la pista ${t.name}!`,J("results").className="results"+(e?" duo":""),J("results").innerHTML=n.map((c,h)=>{let l=s&&c.finished&&c!==s?` (+${(c.time-s.time).toFixed(2)} s)`:"";return`<div class="res p${h+1} ${e&&s===c?"win":""}">
      ${e?`<div class="res-name">${s===c?"\u{1F451} ":""}J${h+1} \xB7 ${Hp(hi(h))}</div>`:""}
      <div class="rt">${c.finished?zs(c.time):"No lleg\xF3"}</div>
      <div class="rp">${c.finished?`${c.place}\xBA puesto${l}`:`${c.distance} de ${t.len} m`} \xB7 ${c.coins} monedas \xB7 ${c.maxKmh} km/h m\xE1x.</div>
      ${o[h]?'<span class="rec">\xA1Tu mejor tiempo!</span>':""}
    </div>`}).join(""),J("topTitle").textContent=`Mejores tiempos \xB7 Pista ${t.name}`,An("over"),Jn.setIntensity(0),J("topList").innerHTML='<li class="muted">Cargando\u2026</li>';let a=null;for(let c of i)a=await ay({track:t.id,name:hi(c.pid),time:c.time,camera:Ei==="camera"})||a;vy(J("topList"),a?a.top:await bh(t.id))}function vy(n,t){if(!t){n.innerHTML='<li class="muted">La tabla compartida no est\xE1 disponible (\xBFabriste el archivo sin servidor?).</li>';return}if(!t.length){n.innerHTML='<li class="muted">Todav\xEDa no hay tiempos en esta pista.</li>';return}n.innerHTML="";let e=new Set(Array.from({length:Me},(i,s)=>hi(s)));t.slice(0,10).forEach(i=>{let s=document.createElement("li");$e==="over"&&e.has(i.name)&&(s.className="me");let r=document.createElement("span");r.textContent=`${i.camera?"\u{1F4F7} ":""}${i.name} `;let o=document.createElement("small");o.textContent=i.date||"",r.appendChild(o);let a=document.createElement("b");a.textContent=zs(i.time),s.append(r,a),n.appendChild(s)})}function My(n){J("topTabs").innerHTML=[["survival","\u2764\uFE0F Supervivencia"],...uo.map(t=>[t.id,`\u{1F3C1} ${t.name}`])].map(([t,e])=>`<button data-tab="${t}" class="${t===n?"on":""}">${e}</button>`).join(""),J("topTabs").querySelectorAll("button").forEach(t=>t.onclick=()=>My(t.dataset.tab)),J("topList2").innerHTML='<li class="muted">Cargando\u2026</li>',n==="survival"?Rp().then(t=>by(J("topList2"),t)):bh(n).then(t=>vy(J("topList2"),t))}async function oE(n){J("topTitle").textContent="Mejores marcas",J("newBest").textContent="\xA1Nuevo r\xE9cord personal!";let t=Math.max(...n.map(o=>o.score)),e=sy(t);J("newBest").hidden=!e,J("best").textContent=Ka();let i=n.length>1,s=i?n[0].score===n[1].score?-1:n[0].score>n[1].score?0:1:0;J("overTitle").textContent=i?s<0?"\xA1Empate!":`\xA1Gana ${hi(s)}!`:"\xA1Fin de la bajada!",J("results").className="results"+(i?" duo":""),J("results").innerHTML=n.map((o,a)=>`
    <div class="res p${a+1} ${i&&s===a?"win":""}">
      ${i?`<div class="res-name">${s===a?"\u{1F451} ":""}J${a+1} \xB7 ${Hp(hi(a))}</div>`:""}
      <div class="final">
        <div><b>${o.score}</b><small>puntos</small></div><div><b>${o.distance}</b><small>metros</small></div>
        <div><b>${o.coins}</b><small>monedas</small></div><div><b>${o.gates}</b><small>puertas</small></div>
        <div><b>${o.maxKmh}</b><small>km/h m\xE1x.</small></div>
      </div>
    </div>`).join(""),An("over"),Jn.setIntensity(0),J("topList").innerHTML='<li class="muted">Cargando\u2026</li>';let r=null;for(let o of n)r=await ry({name:hi(o.pid),score:o.score,distance:o.distance,coins:o.coins,camera:Ei==="camera"})||r;by(J("topList"),r?r.top:await Rp())}function Hp(n){return String(n).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t])}function by(n,t){if(!t){n.innerHTML='<li class="muted">La tabla compartida no est\xE1 disponible (\xBFabriste el archivo sin servidor?).</li>';return}if(!t.length){n.innerHTML='<li class="muted">Todav\xEDa no hay marcas. \xA1S\xE9 el primero!</li>';return}n.innerHTML="";let e=new Set(Array.from({length:Me},(i,s)=>hi(s)));t.slice(0,10).forEach(i=>{let s=document.createElement("li");$e==="over"&&e.has(i.name)&&(s.className="me");let r=document.createElement("span");r.textContent=`${i.camera?"\u{1F4F7} ":""}${i.name}`;let o=document.createElement("b");o.textContent=i.score,s.append(r,o),n.appendChild(s)})}function Sy(){Ut.resize(innerWidth,innerHeight),yy()}addEventListener("resize",Sy);Sy();var hy=performance.now();function wy(n){requestAnimationFrame(wy);let t=Math.min(.05,(n-hy)/1e3);hy=n;let e=n/1e3;if(Ei==="camera"&&Ve.running&&Ve.tick(n)){let o=ey(Ve.people,Me,Pp);o.forEach((c,h)=>{c&&Zn[h].update(c,Ve.aspect,e)});let a=$e==="calib"?J("calibCanvas"):J("pip").querySelector("canvas");a.closest("[hidden]")||Ve.draw(a,o.map((c,h)=>({lm:c,color:Zn[h].calibrated?Zw[h]:"#ffd21f",label:Me>1?`J${h+1}`:""})))}$e==="calib"&&Qw(n),tE(n);let i=[];for(let o=0;o<Me;o++){let a=jw.read(t,Me===1?"all":o===0?"wasd":"arrows"),c=a,h=Zn[o];if(Ei==="camera"&&h.calibrated&&$e!=="calib"){let l=h.jumps>Eh[o];Eh[o]=h.jumps,c={steer:Math.abs(a.steer)>.05?a.steer:h.steer,tuck:Math.max(a.tuck,h.tuck),jump:l||a.jump}}i.push(c)}Ei==="camera"&&($e==="play"||$e==="pause")&&(Ut.players.every(a=>!a.alive||e-Zn[a.id].seenAt<.4)?(Sh=0,wh||=n):(wh=0,Sh||=n),$e==="play"&&Sh&&n-Sh>1500&&Ch("lost"),$e==="pause"&&nc&&wh&&n-wh>700&&kp()),Ut.update(t,i),Ut.render(),Ut.adapt(t);let s=0;if(Ut.state==="play"||$e==="countdown"){let o=Ut.lead;if(Ti==="race"){let a=o/Ut.trackDef.len;s=a<.2?1:a<.5?2:a<.8?3:4,a>=.8&&a<1&&!Ip&&Ut.state==="play"&&(Ip=!0,Fp("\xA1\xDAltimo tramo!"))}else s=o<150?1:o<500?2:o<1e3?3:4}Ut.state==="play"&&s>Lp&&s>=2&&((Ti!=="race"||s<4)&&Fp("\xA1Sube el ritmo!"),fe.levelUp()),Ut.state==="play"&&(Lp=s),Jn.setIntensity(s,Ut.state==="play"&&Ut.players.some(o=>o.power.rocket>0)),$e==="pause"?Jn.setDuck(.5):$e==="play"&&Jn.setDuck(1);let r=Ut.players.reduce((o,a)=>a.speed>o.speed?a:o,Ut.players[0]);fe.ambient(r.speed,i[Ut.players.indexOf(r)]?.steer||0,r.grounded,Ut.state==="play"),($e==="play"||$e==="countdown"||$e==="pause")&&nE(i),$e==="play"&&Me>1&&iE(n)}requestAnimationFrame(wy);window.esqui={game:Ut,tracker:Ve,motions:Zn,music:Jn};})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
