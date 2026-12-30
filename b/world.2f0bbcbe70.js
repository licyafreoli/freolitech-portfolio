var jc="170";var fd=0,qh=1,dd=2;var hf=1,th=2,di=3,Ni=0,un=1,Ze=2,ei=0,Vs=1,Fi=2,Yh=3,Zh=4,pd=5,as=100,md=101,gd=102,xd=103,_d=104,vd=200,yd=201,Md=202,Sd=203,Fl=204,Ol=205,bd=206,Ed=207,wd=208,Td=209,Ad=210,Rd=211,Cd=212,Pd=213,Id=214,Bl=0,zl=1,Hl=2,qs=3,kl=4,Vl=5,Gl=6,Wl=7,eh=0,Ld=1,Dd=2,Ui=0,nh=1,ih=2,sh=3,$r=4,Ud=5,rh=6,oh=7,$h="attached",Nd="detached",uf=300,Ys=301,Zs=302,Xl=303,ql=304,Ea=306,Oi=1e3,cs=1001,Yl=1002,An=1003,Fd=1004;var _o=1005;var Un=1006,Qa=1007;var Tn=1008;var xi=1009,ff=1010,df=1011,Dr=1012,ah=1013,hs=1014,Xn=1015,pn=1016,lh=1017,ch=1018,$s=1020,pf=35902,mf=1021,gf=1022,yn=1023,xf=1024,_f=1025,Gs=1026,Js=1027,hh=1028,uh=1029,vf=1030,fh=1031;var dh=1033,Zo=33776,$o=33777,Jo=33778,Ko=33779,Zl=35840,$l=35841,Jl=35842,Kl=35843,Ql=36196,jl=37492,tc=37496,ec=37808,nc=37809,ic=37810,sc=37811,rc=37812,oc=37813,ac=37814,lc=37815,cc=37816,hc=37817,uc=37818,fc=37819,dc=37820,pc=37821,Qo=36492,mc=36494,gc=36495,yf=36283,xc=36284,_c=36285,vc=36286;var jo=2300,yc=2301,ja=2302,Jh=2400,Kh=2401,Qh=2402;var Od=3200,ph=3201;var mh=0,Bd=1,Li="",rn="srgb",rr="srgb-linear",wa="linear",Ce="srgb";var Ss=7680;var jh=519,zd=512,Hd=513,kd=514,Mf=515,Vd=516,Gd=517,Wd=518,Xd=519,Mc=35044;var tu="300 es",pi=2e3,ta=2001,Bi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var tl=Math.PI/180,Sc=180/Math.PI;function mi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ln[i&255]+ln[i>>8&255]+ln[i>>16&255]+ln[i>>24&255]+"-"+ln[t&255]+ln[t>>8&255]+"-"+ln[t>>16&15|64]+ln[t>>24&255]+"-"+ln[e&63|128]+ln[e>>8&255]+"-"+ln[e>>16&255]+ln[e>>24&255]+ln[n&255]+ln[n>>8&255]+ln[n>>16&255]+ln[n>>24&255]).toLowerCase()}function on(i,t,e){return Math.max(t,Math.min(e,i))}function qd(i,t){return(i%t+t)%t}function el(i,t,e){return(1-e)*i+e*t}function ti(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ne(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Bt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(on(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},he=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],x=n[8],_=s[0],g=s[3],p=s[6],M=s[1],E=s[4],v=s[7],O=s[2],R=s[5],P=s[8];return r[0]=o*_+a*M+l*O,r[3]=o*g+a*E+l*R,r[6]=o*p+a*v+l*P,r[1]=c*_+h*M+u*O,r[4]=c*g+h*E+u*R,r[7]=c*p+h*v+u*P,r[2]=d*_+f*M+x*O,r[5]=d*g+f*E+x*R,r[8]=d*p+f*v+x*P,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,x=e*u+n*d+s*f;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/x;return t[0]=u*_,t[1]=(s*c-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=d*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=f*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(nl.makeScale(t,e)),this}rotate(t){return this.premultiply(nl.makeRotation(-t)),this}translate(t,e){return this.premultiply(nl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},nl=new he;function Sf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ea(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Yd(){let i=ea("canvas");return i.style.display="block",i}var eu={};function Pr(i){i in eu||(eu[i]=!0,console.warn(i))}function Zd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function $d(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Jd(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Me={enabled:!0,workingColorSpace:rr,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Ce&&(i.r=gi(i.r),i.g=gi(i.g),i.b=gi(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Ce&&(i.r=Ws(i.r),i.g=Ws(i.g),i.b=Ws(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Li?wa:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function gi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ws(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var nu=[.64,.33,.3,.6,.15,.06],iu=[.2126,.7152,.0722],su=[.3127,.329],ru=new he().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ou=new he().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Me.define({[rr]:{primaries:nu,whitePoint:su,transfer:wa,toXYZ:ru,fromXYZ:ou,luminanceCoefficients:iu,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:nu,whitePoint:su,transfer:Ce,toXYZ:ru,fromXYZ:ou,luminanceCoefficients:iu,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}});var bs,bc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{bs===void 0&&(bs=ea("canvas")),bs.width=t.width,bs.height=t.height;let n=bs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=bs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ea("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=gi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(gi(e[n]/255)*255):e[n]=gi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Kd=0,na=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=mi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(il(s[o].image)):r.push(il(s[o]))}else r=il(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function il(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?bc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Qd=0,Mn=class i extends Bi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=cs,s=cs,r=Un,o=Tn,a=yn,l=xi,c=i.DEFAULT_ANISOTROPY,h=Li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qd++}),this.uuid=mi(),this.name="",this.source=new na(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Bt(0,0),this.repeat=new Bt(1,1),this.center=new Bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new he,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==uf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Oi:t.x=t.x-Math.floor(t.x);break;case cs:t.x=t.x<0?0:1;break;case Yl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Oi:t.y=t.y-Math.floor(t.y);break;case cs:t.y=t.y<0?0:1;break;case Yl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Mn.DEFAULT_IMAGE=null;Mn.DEFAULT_MAPPING=uf;Mn.DEFAULT_ANISOTROPY=1;var me=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],x=l[9],_=l[2],g=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(x-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(x+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(c+1)/2,v=(f+1)/2,O=(p+1)/2,R=(h+d)/4,P=(u+_)/4,N=(x+g)/4;return E>v&&E>O?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=R/n,r=P/n):v>O?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=R/s,r=N/s):O<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(O),n=P/r,s=N/r),this.set(n,s,r,e),this}let M=Math.sqrt((g-x)*(g-x)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(g-x)/M,this.y=(u-_)/M,this.z=(d-h)/M,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ec=class extends Bi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new me(0,0,t,e),this.scissorTest=!1,this.viewport=new me(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Un,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Mn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new na(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},tn=class extends Ec{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ia=class extends Mn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=An,this.minFilter=An,this.wrapR=cs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var wc=class extends Mn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=An,this.minFilter=An,this.wrapR=cs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Nn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],x=r[o+2],_=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=x,t[e+3]=_;return}if(u!==_||l!==d||c!==f||h!==x){let g=1-a,p=l*d+c*f+h*x+u*_,M=p>=0?1:-1,E=1-p*p;if(E>Number.EPSILON){let O=Math.sqrt(E),R=Math.atan2(O,p*M);g=Math.sin(g*R)/O,a=Math.sin(a*R)/O}let v=a*M;if(l=l*g+d*v,c=c*g+f*v,h=h*g+x*v,u=u*g+_*v,g===1-a){let O=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=O,c*=O,h*=O,u*=O}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],x=r[o+3];return t[e]=a*x+h*u+l*f-c*d,t[e+1]=l*x+h*d+c*u-a*f,t[e+2]=c*x+h*f+a*d-l*u,t[e+3]=h*x-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),d=l(n/2),f=l(s/2),x=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*x,this._y=c*f*u-d*h*x,this._z=c*h*x+d*f*u,this._w=c*h*u-d*f*x;break;case"YXZ":this._x=d*h*u+c*f*x,this._y=c*f*u-d*h*x,this._z=c*h*x-d*f*u,this._w=c*h*u+d*f*x;break;case"ZXY":this._x=d*h*u-c*f*x,this._y=c*f*u+d*h*x,this._z=c*h*x+d*f*u,this._w=c*h*u-d*f*x;break;case"ZYX":this._x=d*h*u-c*f*x,this._y=c*f*u+d*h*x,this._z=c*h*x-d*f*u,this._w=c*h*u+d*f*x;break;case"YZX":this._x=d*h*u+c*f*x,this._y=c*f*u+d*h*x,this._z=c*h*x-d*f*u,this._w=c*h*u-d*f*x;break;case"XZY":this._x=d*h*u-c*f*x,this._y=c*f*u-d*h*x,this._z=c*h*x+d*f*u,this._w=c*h*u+d*f*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(on(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(au.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(au.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return sl.copy(this).projectOnVector(t),this.sub(sl)}reflect(t){return this.sub(sl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(on(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},sl=new U,au=new Nn,ni=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(kn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(kn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=kn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,kn):kn.fromBufferAttribute(r,o),kn.applyMatrix4(t.matrixWorld),this.expandByPoint(kn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),vo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),vo.copy(n.boundingBox)),vo.applyMatrix4(t.matrixWorld),this.union(vo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,kn),kn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(yr),yo.subVectors(this.max,yr),Es.subVectors(t.a,yr),ws.subVectors(t.b,yr),Ts.subVectors(t.c,yr),Ti.subVectors(ws,Es),Ai.subVectors(Ts,ws),ts.subVectors(Es,Ts);let e=[0,-Ti.z,Ti.y,0,-Ai.z,Ai.y,0,-ts.z,ts.y,Ti.z,0,-Ti.x,Ai.z,0,-Ai.x,ts.z,0,-ts.x,-Ti.y,Ti.x,0,-Ai.y,Ai.x,0,-ts.y,ts.x,0];return!rl(e,Es,ws,Ts,yo)||(e=[1,0,0,0,1,0,0,0,1],!rl(e,Es,ws,Ts,yo))?!1:(Mo.crossVectors(Ti,Ai),e=[Mo.x,Mo.y,Mo.z],rl(e,Es,ws,Ts,yo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,kn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(kn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(li),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},li=[new U,new U,new U,new U,new U,new U,new U,new U],kn=new U,vo=new ni,Es=new U,ws=new U,Ts=new U,Ti=new U,Ai=new U,ts=new U,yr=new U,yo=new U,Mo=new U,es=new U;function rl(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){es.fromArray(i,r);let a=s.x*Math.abs(es.x)+s.y*Math.abs(es.y)+s.z*Math.abs(es.z),l=t.dot(es),c=e.dot(es),h=n.dot(es);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var jd=new ni,Mr=new U,ol=new U,ii=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):jd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Mr.subVectors(t,this.center);let e=Mr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Mr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ol.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Mr.copy(t.center).add(ol)),this.expandByPoint(Mr.copy(t.center).sub(ol))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},ci=new U,al=new U,So=new U,Ri=new U,ll=new U,bo=new U,cl=new U,Ks=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ci)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ci.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ci.copy(this.origin).addScaledVector(this.direction,e),ci.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){al.copy(t).add(e).multiplyScalar(.5),So.copy(e).sub(t).normalize(),Ri.copy(this.origin).sub(al);let r=t.distanceTo(e)*.5,o=-this.direction.dot(So),a=Ri.dot(this.direction),l=-Ri.dot(So),c=Ri.lengthSq(),h=Math.abs(1-o*o),u,d,f,x;if(h>0)if(u=o*l-a,d=o*a-l,x=r*h,u>=0)if(d>=-x)if(d<=x){let _=1/h;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-x?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=x?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(al).addScaledVector(So,d),f}intersectSphere(t,e){ci.subVectors(t.center,this.origin);let n=ci.dot(this.direction),s=ci.dot(ci)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ci)!==null}intersectTriangle(t,e,n,s,r){ll.subVectors(e,t),bo.subVectors(n,t),cl.crossVectors(ll,bo);let o=this.direction.dot(cl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ri.subVectors(this.origin,t);let l=a*this.direction.dot(bo.crossVectors(Ri,bo));if(l<0)return null;let c=a*this.direction.dot(ll.cross(Ri));if(c<0||l+c>o)return null;let h=-a*Ri.dot(cl);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},fe=class i{constructor(t,e,n,s,r,o,a,l,c,h,u,d,f,x,_,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,d,f,x,_,g)}set(t,e,n,s,r,o,a,l,c,h,u,d,f,x,_,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=x,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/As.setFromMatrixColumn(t,0).length(),r=1/As.setFromMatrixColumn(t,1).length(),o=1/As.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,x=a*h,_=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+x*c,e[5]=d-_*c,e[9]=-a*l,e[2]=_-d*c,e[6]=x+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,x=c*h,_=c*u;e[0]=d+_*a,e[4]=x*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-x,e[6]=_+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,x=c*h,_=c*u;e[0]=d-_*a,e[4]=-o*u,e[8]=x+f*a,e[1]=f+x*a,e[5]=o*h,e[9]=_-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,f=o*u,x=a*h,_=a*u;e[0]=l*h,e[4]=x*c-f,e[8]=d*c+_,e[1]=l*u,e[5]=_*c+d,e[9]=f*c-x,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,x=a*l,_=a*c;e[0]=l*h,e[4]=_-d*u,e[8]=x*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+x,e[10]=d-_*u}else if(t.order==="XZY"){let d=o*l,f=o*c,x=a*l,_=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+_,e[5]=o*h,e[9]=f*u-x,e[2]=x*u-f,e[6]=a*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(tp,t,ep)}lookAt(t,e,n){let s=this.elements;return En.subVectors(t,e),En.lengthSq()===0&&(En.z=1),En.normalize(),Ci.crossVectors(n,En),Ci.lengthSq()===0&&(Math.abs(n.z)===1?En.x+=1e-4:En.z+=1e-4,En.normalize(),Ci.crossVectors(n,En)),Ci.normalize(),Eo.crossVectors(En,Ci),s[0]=Ci.x,s[4]=Eo.x,s[8]=En.x,s[1]=Ci.y,s[5]=Eo.y,s[9]=En.y,s[2]=Ci.z,s[6]=Eo.z,s[10]=En.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],x=n[2],_=n[6],g=n[10],p=n[14],M=n[3],E=n[7],v=n[11],O=n[15],R=s[0],P=s[4],N=s[8],S=s[12],y=s[1],D=s[5],J=s[9],Z=s[13],W=s[2],j=s[6],q=s[10],tt=s[14],H=s[3],ht=s[7],rt=s[11],et=s[15];return r[0]=o*R+a*y+l*W+c*H,r[4]=o*P+a*D+l*j+c*ht,r[8]=o*N+a*J+l*q+c*rt,r[12]=o*S+a*Z+l*tt+c*et,r[1]=h*R+u*y+d*W+f*H,r[5]=h*P+u*D+d*j+f*ht,r[9]=h*N+u*J+d*q+f*rt,r[13]=h*S+u*Z+d*tt+f*et,r[2]=x*R+_*y+g*W+p*H,r[6]=x*P+_*D+g*j+p*ht,r[10]=x*N+_*J+g*q+p*rt,r[14]=x*S+_*Z+g*tt+p*et,r[3]=M*R+E*y+v*W+O*H,r[7]=M*P+E*D+v*j+O*ht,r[11]=M*N+E*J+v*q+O*rt,r[15]=M*S+E*Z+v*tt+O*et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],x=t[3],_=t[7],g=t[11],p=t[15];return x*(+r*l*u-s*c*u-r*a*d+n*c*d+s*a*f-n*l*f)+_*(+e*l*f-e*c*d+r*o*d-s*o*f+s*c*h-r*l*h)+g*(+e*c*u-e*a*f-r*o*u+n*o*f+r*a*h-n*c*h)+p*(-s*a*h-e*l*u+e*a*d+s*o*u-n*o*d+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],x=t[12],_=t[13],g=t[14],p=t[15],M=u*g*c-_*d*c+_*l*f-a*g*f-u*l*p+a*d*p,E=x*d*c-h*g*c-x*l*f+o*g*f+h*l*p-o*d*p,v=h*_*c-x*u*c+x*a*f-o*_*f-h*a*p+o*u*p,O=x*u*l-h*_*l-x*a*d+o*_*d+h*a*g-o*u*g,R=e*M+n*E+s*v+r*O;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/R;return t[0]=M*P,t[1]=(_*d*r-u*g*r-_*s*f+n*g*f+u*s*p-n*d*p)*P,t[2]=(a*g*r-_*l*r+_*s*c-n*g*c-a*s*p+n*l*p)*P,t[3]=(u*l*r-a*d*r-u*s*c+n*d*c+a*s*f-n*l*f)*P,t[4]=E*P,t[5]=(h*g*r-x*d*r+x*s*f-e*g*f-h*s*p+e*d*p)*P,t[6]=(x*l*r-o*g*r-x*s*c+e*g*c+o*s*p-e*l*p)*P,t[7]=(o*d*r-h*l*r+h*s*c-e*d*c-o*s*f+e*l*f)*P,t[8]=v*P,t[9]=(x*u*r-h*_*r-x*n*f+e*_*f+h*n*p-e*u*p)*P,t[10]=(o*_*r-x*a*r+x*n*c-e*_*c-o*n*p+e*a*p)*P,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*f-e*a*f)*P,t[12]=O*P,t[13]=(h*_*s-x*u*s+x*n*d-e*_*d-h*n*g+e*u*g)*P,t[14]=(x*a*s-o*_*s-x*n*l+e*_*l+o*n*g-e*a*g)*P,t[15]=(o*u*s-h*a*s+h*n*l-e*u*l-o*n*d+e*a*d)*P,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,x=r*u,_=o*h,g=o*u,p=a*u,M=l*c,E=l*h,v=l*u,O=n.x,R=n.y,P=n.z;return s[0]=(1-(_+p))*O,s[1]=(f+v)*O,s[2]=(x-E)*O,s[3]=0,s[4]=(f-v)*R,s[5]=(1-(d+p))*R,s[6]=(g+M)*R,s[7]=0,s[8]=(x+E)*P,s[9]=(g-M)*P,s[10]=(1-(d+_))*P,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=As.set(s[0],s[1],s[2]).length(),o=As.set(s[4],s[5],s[6]).length(),a=As.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Vn.copy(this);let c=1/r,h=1/o,u=1/a;return Vn.elements[0]*=c,Vn.elements[1]*=c,Vn.elements[2]*=c,Vn.elements[4]*=h,Vn.elements[5]*=h,Vn.elements[6]*=h,Vn.elements[8]*=u,Vn.elements[9]*=u,Vn.elements[10]*=u,e.setFromRotationMatrix(Vn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=pi){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),f,x;if(a===pi)f=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===ta)f=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=pi){let l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(o-r),d=(e+t)*c,f=(n+s)*h,x,_;if(a===pi)x=(o+r)*u,_=-2*u;else if(a===ta)x=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},As=new U,Vn=new fe,tp=new U(0,0,0),ep=new U(1,1,1),Ci=new U,Eo=new U,En=new U,lu=new fe,cu=new Nn,qn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(on(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-on(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(on(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-on(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(on(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-on(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return lu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(lu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return cu.setFromEuler(this),this.setFromQuaternion(cu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};qn.DEFAULT_ORDER="XYZ";var Ur=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},np=0,hu=new U,Rs=new Nn,hi=new fe,wo=new U,Sr=new U,ip=new U,sp=new Nn,uu=new U(1,0,0),fu=new U(0,1,0),du=new U(0,0,1),pu={type:"added"},rp={type:"removed"},Cs={type:"childadded",child:null},hl={type:"childremoved",child:null},en=class i extends Bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:np++}),this.uuid=mi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new U,e=new qn,n=new Nn,s=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new fe},normalMatrix:{value:new he}}),this.matrix=new fe,this.matrixWorld=new fe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ur,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Rs.setFromAxisAngle(t,e),this.quaternion.multiply(Rs),this}rotateOnWorldAxis(t,e){return Rs.setFromAxisAngle(t,e),this.quaternion.premultiply(Rs),this}rotateX(t){return this.rotateOnAxis(uu,t)}rotateY(t){return this.rotateOnAxis(fu,t)}rotateZ(t){return this.rotateOnAxis(du,t)}translateOnAxis(t,e){return hu.copy(t).applyQuaternion(this.quaternion),this.position.add(hu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(uu,t)}translateY(t){return this.translateOnAxis(fu,t)}translateZ(t){return this.translateOnAxis(du,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(hi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?wo.copy(t):wo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Sr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hi.lookAt(Sr,wo,this.up):hi.lookAt(wo,Sr,this.up),this.quaternion.setFromRotationMatrix(hi),s&&(hi.extractRotation(s.matrixWorld),Rs.setFromRotationMatrix(hi),this.quaternion.premultiply(Rs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(pu),Cs.child=t,this.dispatchEvent(Cs),Cs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(rp),hl.child=t,this.dispatchEvent(hl),hl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),hi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),hi.multiply(t.parent.matrixWorld)),t.applyMatrix4(hi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(pu),Cs.child=t,this.dispatchEvent(Cs),Cs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sr,t,ip),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sr,sp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),x=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};en.DEFAULT_UP=new U(0,1,0);en.DEFAULT_MATRIX_AUTO_UPDATE=!0;en.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Gn=new U,ui=new U,ul=new U,fi=new U,Ps=new U,Is=new U,mu=new U,fl=new U,dl=new U,pl=new U,ml=new me,gl=new me,xl=new me,Di=class i{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Gn.subVectors(t,e),s.cross(Gn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Gn.subVectors(s,e),ui.subVectors(n,e),ul.subVectors(t,e);let o=Gn.dot(Gn),a=Gn.dot(ui),l=Gn.dot(ul),c=ui.dot(ui),h=ui.dot(ul),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,x=(o*h-a*l)*d;return r.set(1-f-x,x,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,fi)===null?!1:fi.x>=0&&fi.y>=0&&fi.x+fi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,fi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,fi.x),l.addScaledVector(o,fi.y),l.addScaledVector(a,fi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return ml.setScalar(0),gl.setScalar(0),xl.setScalar(0),ml.fromBufferAttribute(t,e),gl.fromBufferAttribute(t,n),xl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(ml,r.x),o.addScaledVector(gl,r.y),o.addScaledVector(xl,r.z),o}static isFrontFacing(t,e,n,s){return Gn.subVectors(n,e),ui.subVectors(t,e),Gn.cross(ui).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Gn.subVectors(this.c,this.b),ui.subVectors(this.a,this.b),Gn.cross(ui).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Ps.subVectors(s,n),Is.subVectors(r,n),fl.subVectors(t,n);let l=Ps.dot(fl),c=Is.dot(fl);if(l<=0&&c<=0)return e.copy(n);dl.subVectors(t,s);let h=Ps.dot(dl),u=Is.dot(dl);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Ps,o);pl.subVectors(t,r);let f=Ps.dot(pl),x=Is.dot(pl);if(x>=0&&f<=x)return e.copy(r);let _=f*c-l*x;if(_<=0&&c>=0&&x<=0)return a=c/(c-x),e.copy(n).addScaledVector(Is,a);let g=h*x-f*u;if(g<=0&&u-h>=0&&f-x>=0)return mu.subVectors(r,s),a=(u-h)/(u-h+(f-x)),e.copy(s).addScaledVector(mu,a);let p=1/(g+_+d);return o=_*p,a=d*p,e.copy(n).addScaledVector(Ps,o).addScaledVector(Is,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},bf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pi={h:0,s:0,l:0},To={h:0,s:0,l:0};function _l(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var bt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=rn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Me.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Me.workingColorSpace){return this.r=t,this.g=e,this.b=n,Me.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Me.workingColorSpace){if(t=qd(t,1),e=on(e,0,1),n=on(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=_l(o,r,t+1/3),this.g=_l(o,r,t),this.b=_l(o,r,t-1/3)}return Me.toWorkingColorSpace(this,s),this}setStyle(t,e=rn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=rn){let n=bf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=gi(t.r),this.g=gi(t.g),this.b=gi(t.b),this}copyLinearToSRGB(t){return this.r=Ws(t.r),this.g=Ws(t.g),this.b=Ws(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=rn){return Me.fromWorkingColorSpace(cn.copy(this),t),Math.round(on(cn.r*255,0,255))*65536+Math.round(on(cn.g*255,0,255))*256+Math.round(on(cn.b*255,0,255))}getHexString(t=rn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Me.workingColorSpace){Me.fromWorkingColorSpace(cn.copy(this),e);let n=cn.r,s=cn.g,r=cn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Me.workingColorSpace){return Me.fromWorkingColorSpace(cn.copy(this),e),t.r=cn.r,t.g=cn.g,t.b=cn.b,t}getStyle(t=rn){Me.fromWorkingColorSpace(cn.copy(this),t);let e=cn.r,n=cn.g,s=cn.b;return t!==rn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Pi),this.setHSL(Pi.h+t,Pi.s+e,Pi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Pi),t.getHSL(To);let n=el(Pi.h,To.h,e),s=el(Pi.s,To.s,e),r=el(Pi.l,To.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},cn=new bt;bt.NAMES=bf;var op=0,si=class extends Bi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:op++}),this.uuid=mi(),this.name="",this.blending=Vs,this.side=Ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fl,this.blendDst=Ol,this.blendEquation=as,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new bt(0,0,0),this.blendAlpha=0,this.depthFunc=qs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ss,this.stencilZFail=Ss,this.stencilZPass=Ss,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Vs&&(n.blending=this.blending),this.side!==Ni&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Fl&&(n.blendSrc=this.blendSrc),this.blendDst!==Ol&&(n.blendDst=this.blendDst),this.blendEquation!==as&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==qs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==jh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ss&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ss&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ss&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ri=class extends si{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.combine=eh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var qe=new U,Ao=new Bt,De=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Mc,this.updateRanges=[],this.gpuType=Xn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ao.fromBufferAttribute(this,e),Ao.applyMatrix3(t),this.setXY(e,Ao.x,Ao.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix3(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix4(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyNormalMatrix(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.transformDirection(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ti(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ne(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ti(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ne(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ti(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ne(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ti(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ne(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ti(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ne(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ne(e,this.array),n=Ne(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ne(e,this.array),n=Ne(n,this.array),s=Ne(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Ne(e,this.array),n=Ne(n,this.array),s=Ne(s,this.array),r=Ne(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Mc&&(t.usage=this.usage),t}};var sa=class extends De{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ra=class extends De{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ne=class extends De{constructor(t,e,n){super(new Float32Array(t),e,n)}},ap=0,Dn=new fe,vl=new en,Ls=new U,wn=new ni,br=new ni,je=new U,Ae=class i extends Bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ap++}),this.uuid=mi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Sf(t)?ra:sa)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new he().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Dn.makeRotationFromQuaternion(t),this.applyMatrix4(Dn),this}rotateX(t){return Dn.makeRotationX(t),this.applyMatrix4(Dn),this}rotateY(t){return Dn.makeRotationY(t),this.applyMatrix4(Dn),this}rotateZ(t){return Dn.makeRotationZ(t),this.applyMatrix4(Dn),this}translate(t,e,n){return Dn.makeTranslation(t,e,n),this.applyMatrix4(Dn),this}scale(t,e,n){return Dn.makeScale(t,e,n),this.applyMatrix4(Dn),this}lookAt(t){return vl.lookAt(t),vl.updateMatrix(),this.applyMatrix4(vl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ls).negate(),this.translate(Ls.x,Ls.y,Ls.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ne(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ni);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];wn.setFromBufferAttribute(r),this.morphTargetsRelative?(je.addVectors(this.boundingBox.min,wn.min),this.boundingBox.expandByPoint(je),je.addVectors(this.boundingBox.max,wn.max),this.boundingBox.expandByPoint(je)):(this.boundingBox.expandByPoint(wn.min),this.boundingBox.expandByPoint(wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ii);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let n=this.boundingSphere.center;if(wn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];br.setFromBufferAttribute(a),this.morphTargetsRelative?(je.addVectors(wn.min,br.min),wn.expandByPoint(je),je.addVectors(wn.max,br.max),wn.expandByPoint(je)):(wn.expandByPoint(br.min),wn.expandByPoint(br.max))}wn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)je.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(je));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)je.fromBufferAttribute(a,c),l&&(Ls.fromBufferAttribute(t,c),je.add(Ls)),s=Math.max(s,n.distanceToSquared(je))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new De(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let N=0;N<n.count;N++)a[N]=new U,l[N]=new U;let c=new U,h=new U,u=new U,d=new Bt,f=new Bt,x=new Bt,_=new U,g=new U;function p(N,S,y){c.fromBufferAttribute(n,N),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,y),d.fromBufferAttribute(r,N),f.fromBufferAttribute(r,S),x.fromBufferAttribute(r,y),h.sub(c),u.sub(c),f.sub(d),x.sub(d);let D=1/(f.x*x.y-x.x*f.y);isFinite(D)&&(_.copy(h).multiplyScalar(x.y).addScaledVector(u,-f.y).multiplyScalar(D),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-x.x).multiplyScalar(D),a[N].add(_),a[S].add(_),a[y].add(_),l[N].add(g),l[S].add(g),l[y].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let N=0,S=M.length;N<S;++N){let y=M[N],D=y.start,J=y.count;for(let Z=D,W=D+J;Z<W;Z+=3)p(t.getX(Z+0),t.getX(Z+1),t.getX(Z+2))}let E=new U,v=new U,O=new U,R=new U;function P(N){O.fromBufferAttribute(s,N),R.copy(O);let S=a[N];E.copy(S),E.sub(O.multiplyScalar(O.dot(S))).normalize(),v.crossVectors(R,S);let D=v.dot(l[N])<0?-1:1;o.setXYZW(N,E.x,E.y,E.z,D)}for(let N=0,S=M.length;N<S;++N){let y=M[N],D=y.start,J=y.count;for(let Z=D,W=D+J;Z<W;Z+=3)P(t.getX(Z+0)),P(t.getX(Z+1)),P(t.getX(Z+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new De(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new U,r=new U,o=new U,a=new U,l=new U,c=new U,h=new U,u=new U;if(t)for(let d=0,f=t.count;d<f;d+=3){let x=t.getX(d+0),_=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,x),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)je.fromBufferAttribute(t,e),je.normalize(),t.setXYZ(e,je.x,je.y,je.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,x=0;for(let _=0,g=l.length;_<g;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*h;for(let p=0;p<h;p++)d[x++]=c[f++]}return new De(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},gu=new fe,ns=new Ks,Ro=new ii,xu=new U,Co=new U,Po=new U,Io=new U,yl=new U,Lo=new U,_u=new U,Do=new U,ue=class extends en{constructor(t=new Ae,e=new ri){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Lo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(yl.fromBufferAttribute(u,t),o?Lo.addScaledVector(yl,h):Lo.addScaledVector(yl.sub(e),h))}e.add(Lo)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ro.copy(n.boundingSphere),Ro.applyMatrix4(r),ns.copy(t.ray).recast(t.near),!(Ro.containsPoint(ns.origin)===!1&&(ns.intersectSphere(Ro,xu)===null||ns.origin.distanceToSquared(xu)>(t.far-t.near)**2))&&(gu.copy(r).invert(),ns.copy(t.ray).applyMatrix4(gu),!(n.boundingBox!==null&&ns.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ns)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,_=d.length;x<_;x++){let g=d[x],p=o[g.materialIndex],M=Math.max(g.start,f.start),E=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let v=M,O=E;v<O;v+=3){let R=a.getX(v),P=a.getX(v+1),N=a.getX(v+2);s=Uo(this,p,t,n,c,h,u,R,P,N),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let x=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let g=x,p=_;g<p;g+=3){let M=a.getX(g),E=a.getX(g+1),v=a.getX(g+2);s=Uo(this,o,t,n,c,h,u,M,E,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let x=0,_=d.length;x<_;x++){let g=d[x],p=o[g.materialIndex],M=Math.max(g.start,f.start),E=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let v=M,O=E;v<O;v+=3){let R=v,P=v+1,N=v+2;s=Uo(this,p,t,n,c,h,u,R,P,N),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let x=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let g=x,p=_;g<p;g+=3){let M=g,E=g+1,v=g+2;s=Uo(this,o,t,n,c,h,u,M,E,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function lp(i,t,e,n,s,r,o,a){let l;if(t.side===un?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Ni,a),l===null)return null;Do.copy(a),Do.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Do);return c<e.near||c>e.far?null:{distance:c,point:Do.clone(),object:i}}function Uo(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Co),i.getVertexPosition(l,Po),i.getVertexPosition(c,Io);let h=lp(i,t,e,n,Co,Po,Io,_u);if(h){let u=new U;Di.getBarycoord(_u,Co,Po,Io,u),s&&(h.uv=Di.getInterpolatedAttribute(s,a,l,c,u,new Bt)),r&&(h.uv1=Di.getInterpolatedAttribute(r,a,l,c,u,new Bt)),o&&(h.normal=Di.getInterpolatedAttribute(o,a,l,c,u,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new U,materialIndex:0};Di.getNormal(Co,Po,Io,d.normal),h.face=d,h.barycoord=u}return h}var Nr=class i extends Ae{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;x("z","y","x",-1,-1,n,e,t,o,r,0),x("z","y","x",1,-1,n,e,-t,o,r,1),x("x","z","y",1,1,t,n,e,s,o,2),x("x","z","y",1,-1,t,n,-e,s,o,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ne(c,3)),this.setAttribute("normal",new ne(h,3)),this.setAttribute("uv",new ne(u,2));function x(_,g,p,M,E,v,O,R,P,N,S){let y=v/P,D=O/N,J=v/2,Z=O/2,W=R/2,j=P+1,q=N+1,tt=0,H=0,ht=new U;for(let rt=0;rt<q;rt++){let et=rt*D-Z;for(let at=0;at<j;at++){let Et=at*y-J;ht[_]=Et*M,ht[g]=et*E,ht[p]=W,c.push(ht.x,ht.y,ht.z),ht[_]=0,ht[g]=0,ht[p]=R>0?1:-1,h.push(ht.x,ht.y,ht.z),u.push(at/P),u.push(1-rt/N),tt+=1}}for(let rt=0;rt<N;rt++)for(let et=0;et<P;et++){let at=d+et+j*rt,Et=d+et+j*(rt+1),it=d+(et+1)+j*(rt+1),pt=d+(et+1)+j*rt;l.push(at,Et,pt),l.push(Et,it,pt),H+=6}a.addGroup(f,H,S),f+=H,d+=tt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Qs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function dn(i){let t={};for(let e=0;e<i.length;e++){let n=Qs(i[e]);for(let s in n)t[s]=n[s]}return t}function cp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Ef(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Me.workingColorSpace}var ki={clone:Qs,merge:dn},hp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,up=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ze=class extends si{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hp,this.fragmentShader=up,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Qs(t.uniforms),this.uniformsGroups=cp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},oa=class extends en{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new fe,this.projectionMatrix=new fe,this.projectionMatrixInverse=new fe,this.coordinateSystem=pi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ii=new U,vu=new Bt,yu=new Bt,hn=class extends oa{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Sc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(tl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Sc*2*Math.atan(Math.tan(tl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ii.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ii.x,Ii.y).multiplyScalar(-t/Ii.z),Ii.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ii.x,Ii.y).multiplyScalar(-t/Ii.z)}getViewSize(t,e){return this.getViewBounds(t,vu,yu),e.subVectors(yu,vu)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(tl*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ds=-90,Us=1,Fr=class extends en{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new hn(Ds,Us,t,e);s.layers=this.layers,this.add(s);let r=new hn(Ds,Us,t,e);r.layers=this.layers,this.add(r);let o=new hn(Ds,Us,t,e);o.layers=this.layers,this.add(o);let a=new hn(Ds,Us,t,e);a.layers=this.layers,this.add(a);let l=new hn(Ds,Us,t,e);l.layers=this.layers,this.add(l);let c=new hn(Ds,Us,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===pi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ta)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},aa=class extends Mn{constructor(t,e,n,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Ys,super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Or=class extends tn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new aa(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Un}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Nr(5,5,5),r=new ze({name:"CubemapFromEquirect",uniforms:Qs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:un,blending:ei});r.uniforms.tEquirect.value=e;let o=new ue(s,r),a=e.minFilter;return e.minFilter===Tn&&(e.minFilter=Un),new Fr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Ml=new U,fp=new U,dp=new he,Wn=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Ml.subVectors(n,e).cross(fp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Ml),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||dp.getNormalMatrix(t),s=this.coplanarPoint(Ml).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},is=new ii,No=new U,Br=class{constructor(t=new Wn,e=new Wn,n=new Wn,s=new Wn,r=new Wn,o=new Wn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=pi){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],x=s[9],_=s[10],g=s[11],p=s[12],M=s[13],E=s[14],v=s[15];if(n[0].setComponents(l-r,d-c,g-f,v-p).normalize(),n[1].setComponents(l+r,d+c,g+f,v+p).normalize(),n[2].setComponents(l+o,d+h,g+x,v+M).normalize(),n[3].setComponents(l-o,d-h,g-x,v-M).normalize(),n[4].setComponents(l-a,d-u,g-_,v-E).normalize(),e===pi)n[5].setComponents(l+a,d+u,g+_,v+E).normalize();else if(e===ta)n[5].setComponents(a,u,_,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),is.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),is.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(is)}intersectsSprite(t){return is.center.set(0,0,0),is.radius=.7071067811865476,is.applyMatrix4(t.matrixWorld),this.intersectsSphere(is)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(No.x=s.normal.x>0?t.max.x:t.min.x,No.y=s.normal.y>0?t.max.y:t.min.y,No.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(No)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function wf(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function pp(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,x)=>f.start-x.start);let d=0;for(let f=1;f<u.length;f++){let x=u[d],_=u[f];_.start<=x.start+x.count+1?x.count=Math.max(x.count,_.start+_.count-x.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,x=u.length;f<x;f++){let _=u[f];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Rn=class i extends Ae{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,d=e/l,f=[],x=[],_=[],g=[];for(let p=0;p<h;p++){let M=p*d-o;for(let E=0;E<c;E++){let v=E*u-r;x.push(v,-M,0),_.push(0,0,1),g.push(E/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<a;M++){let E=M+c*p,v=M+c*(p+1),O=M+1+c*(p+1),R=M+1+c*p;f.push(E,v,R),f.push(v,O,R)}this.setIndex(f),this.setAttribute("position",new ne(x,3)),this.setAttribute("normal",new ne(_,3)),this.setAttribute("uv",new ne(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},mp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,gp=`#ifdef USE_ALPHAHASH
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
#endif`,xp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_p=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,yp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Mp=`#ifdef USE_AOMAP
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
#endif`,Sp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,bp=`#ifdef USE_BATCHING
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
#endif`,Ep=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,wp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Tp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ap=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Rp=`#ifdef USE_IRIDESCENCE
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
#endif`,Cp=`#ifdef USE_BUMPMAP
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
#endif`,Pp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ip=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Lp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Dp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Up=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Np=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Fp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Op=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Bp=`#define PI 3.141592653589793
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
} // validated`,zp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Hp=`vec3 transformedNormal = objectNormal;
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
#endif`,kp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Vp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Gp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Wp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Xp="gl_FragColor = linearToOutputTexel( gl_FragColor );",qp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Yp=`#ifdef USE_ENVMAP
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
#endif`,Zp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,$p=`#ifdef USE_ENVMAP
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
#endif`,Jp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Kp=`#ifdef USE_ENVMAP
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
#endif`,Qp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,jp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,tm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,em=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,nm=`#ifdef USE_GRADIENTMAP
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
}`,im=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,sm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,rm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,om=`uniform bool receiveShadow;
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
#endif`,am=`#ifdef USE_ENVMAP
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
#endif`,lm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,cm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,hm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,um=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,fm=`PhysicalMaterial material;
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
#endif`,dm=`struct PhysicalMaterial {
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
}`,pm=`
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
#endif`,mm=`#if defined( RE_IndirectDiffuse )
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
#endif`,gm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,xm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_m=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ym=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Mm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Sm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,bm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Em=`#if defined( USE_POINTS_UV )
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
#endif`,wm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Tm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Am=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Rm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Cm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pm=`#ifdef USE_MORPHTARGETS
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
#endif`,Im=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Dm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Um=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Om=`#ifdef USE_NORMALMAP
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
#endif`,Bm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,zm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Hm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,km=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Vm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Gm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Wm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Xm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,qm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ym=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Zm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$m=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Jm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Km=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,jm=`float getShadowMask() {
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
}`,t0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,e0=`#ifdef USE_SKINNING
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
#endif`,n0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,i0=`#ifdef USE_SKINNING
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
#endif`,s0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,r0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,o0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,a0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,l0=`#ifdef USE_TRANSMISSION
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
#endif`,c0=`#ifdef USE_TRANSMISSION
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
#endif`,h0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,u0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,f0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,d0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,p0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,m0=`uniform sampler2D t2D;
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
}`,g0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,x0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,_0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,v0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,y0=`#include <common>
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
}`,M0=`#if DEPTH_PACKING == 3200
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
}`,S0=`#define DISTANCE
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
}`,b0=`#define DISTANCE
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
}`,E0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,w0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,T0=`uniform float scale;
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
}`,A0=`uniform vec3 diffuse;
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
}`,R0=`#include <common>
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
}`,C0=`uniform vec3 diffuse;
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
}`,P0=`#define LAMBERT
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
}`,I0=`#define LAMBERT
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
}`,L0=`#define MATCAP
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
}`,D0=`#define MATCAP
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
}`,U0=`#define NORMAL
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
}`,N0=`#define NORMAL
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
}`,F0=`#define PHONG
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
}`,O0=`#define PHONG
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
}`,B0=`#define STANDARD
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
}`,z0=`#define STANDARD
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
}`,H0=`#define TOON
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
}`,k0=`#define TOON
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
}`,V0=`uniform float size;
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
}`,G0=`uniform vec3 diffuse;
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
}`,W0=`#include <common>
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
}`,X0=`uniform vec3 color;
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
}`,q0=`uniform float rotation;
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
}`,Y0=`uniform vec3 diffuse;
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
}`,oe={alphahash_fragment:mp,alphahash_pars_fragment:gp,alphamap_fragment:xp,alphamap_pars_fragment:_p,alphatest_fragment:vp,alphatest_pars_fragment:yp,aomap_fragment:Mp,aomap_pars_fragment:Sp,batching_pars_vertex:bp,batching_vertex:Ep,begin_vertex:wp,beginnormal_vertex:Tp,bsdfs:Ap,iridescence_fragment:Rp,bumpmap_pars_fragment:Cp,clipping_planes_fragment:Pp,clipping_planes_pars_fragment:Ip,clipping_planes_pars_vertex:Lp,clipping_planes_vertex:Dp,color_fragment:Up,color_pars_fragment:Np,color_pars_vertex:Fp,color_vertex:Op,common:Bp,cube_uv_reflection_fragment:zp,defaultnormal_vertex:Hp,displacementmap_pars_vertex:kp,displacementmap_vertex:Vp,emissivemap_fragment:Gp,emissivemap_pars_fragment:Wp,colorspace_fragment:Xp,colorspace_pars_fragment:qp,envmap_fragment:Yp,envmap_common_pars_fragment:Zp,envmap_pars_fragment:$p,envmap_pars_vertex:Jp,envmap_physical_pars_fragment:am,envmap_vertex:Kp,fog_vertex:Qp,fog_pars_vertex:jp,fog_fragment:tm,fog_pars_fragment:em,gradientmap_pars_fragment:nm,lightmap_pars_fragment:im,lights_lambert_fragment:sm,lights_lambert_pars_fragment:rm,lights_pars_begin:om,lights_toon_fragment:lm,lights_toon_pars_fragment:cm,lights_phong_fragment:hm,lights_phong_pars_fragment:um,lights_physical_fragment:fm,lights_physical_pars_fragment:dm,lights_fragment_begin:pm,lights_fragment_maps:mm,lights_fragment_end:gm,logdepthbuf_fragment:xm,logdepthbuf_pars_fragment:_m,logdepthbuf_pars_vertex:vm,logdepthbuf_vertex:ym,map_fragment:Mm,map_pars_fragment:Sm,map_particle_fragment:bm,map_particle_pars_fragment:Em,metalnessmap_fragment:wm,metalnessmap_pars_fragment:Tm,morphinstance_vertex:Am,morphcolor_vertex:Rm,morphnormal_vertex:Cm,morphtarget_pars_vertex:Pm,morphtarget_vertex:Im,normal_fragment_begin:Lm,normal_fragment_maps:Dm,normal_pars_fragment:Um,normal_pars_vertex:Nm,normal_vertex:Fm,normalmap_pars_fragment:Om,clearcoat_normal_fragment_begin:Bm,clearcoat_normal_fragment_maps:zm,clearcoat_pars_fragment:Hm,iridescence_pars_fragment:km,opaque_fragment:Vm,packing:Gm,premultiplied_alpha_fragment:Wm,project_vertex:Xm,dithering_fragment:qm,dithering_pars_fragment:Ym,roughnessmap_fragment:Zm,roughnessmap_pars_fragment:$m,shadowmap_pars_fragment:Jm,shadowmap_pars_vertex:Km,shadowmap_vertex:Qm,shadowmask_pars_fragment:jm,skinbase_vertex:t0,skinning_pars_vertex:e0,skinning_vertex:n0,skinnormal_vertex:i0,specularmap_fragment:s0,specularmap_pars_fragment:r0,tonemapping_fragment:o0,tonemapping_pars_fragment:a0,transmission_fragment:l0,transmission_pars_fragment:c0,uv_pars_fragment:h0,uv_pars_vertex:u0,uv_vertex:f0,worldpos_vertex:d0,background_vert:p0,background_frag:m0,backgroundCube_vert:g0,backgroundCube_frag:x0,cube_vert:_0,cube_frag:v0,depth_vert:y0,depth_frag:M0,distanceRGBA_vert:S0,distanceRGBA_frag:b0,equirect_vert:E0,equirect_frag:w0,linedashed_vert:T0,linedashed_frag:A0,meshbasic_vert:R0,meshbasic_frag:C0,meshlambert_vert:P0,meshlambert_frag:I0,meshmatcap_vert:L0,meshmatcap_frag:D0,meshnormal_vert:U0,meshnormal_frag:N0,meshphong_vert:F0,meshphong_frag:O0,meshphysical_vert:B0,meshphysical_frag:z0,meshtoon_vert:H0,meshtoon_frag:k0,points_vert:V0,points_frag:G0,shadow_vert:W0,shadow_frag:X0,sprite_vert:q0,sprite_frag:Y0},Pt={common:{diffuse:{value:new bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new he}},envmap:{envMap:{value:null},envMapRotation:{value:new he},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new he}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new he}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new he},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new he},normalScale:{value:new Bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new he},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new he}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new he}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new he}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0},uvTransform:{value:new he}},sprite:{diffuse:{value:new bt(16777215)},opacity:{value:1},center:{value:new Bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}}},jn={basic:{uniforms:dn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.fog]),vertexShader:oe.meshbasic_vert,fragmentShader:oe.meshbasic_frag},lambert:{uniforms:dn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new bt(0)}}]),vertexShader:oe.meshlambert_vert,fragmentShader:oe.meshlambert_frag},phong:{uniforms:dn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new bt(0)},specular:{value:new bt(1118481)},shininess:{value:30}}]),vertexShader:oe.meshphong_vert,fragmentShader:oe.meshphong_frag},standard:{uniforms:dn([Pt.common,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.roughnessmap,Pt.metalnessmap,Pt.fog,Pt.lights,{emissive:{value:new bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag},toon:{uniforms:dn([Pt.common,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.gradientmap,Pt.fog,Pt.lights,{emissive:{value:new bt(0)}}]),vertexShader:oe.meshtoon_vert,fragmentShader:oe.meshtoon_frag},matcap:{uniforms:dn([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,{matcap:{value:null}}]),vertexShader:oe.meshmatcap_vert,fragmentShader:oe.meshmatcap_frag},points:{uniforms:dn([Pt.points,Pt.fog]),vertexShader:oe.points_vert,fragmentShader:oe.points_frag},dashed:{uniforms:dn([Pt.common,Pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:oe.linedashed_vert,fragmentShader:oe.linedashed_frag},depth:{uniforms:dn([Pt.common,Pt.displacementmap]),vertexShader:oe.depth_vert,fragmentShader:oe.depth_frag},normal:{uniforms:dn([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,{opacity:{value:1}}]),vertexShader:oe.meshnormal_vert,fragmentShader:oe.meshnormal_frag},sprite:{uniforms:dn([Pt.sprite,Pt.fog]),vertexShader:oe.sprite_vert,fragmentShader:oe.sprite_frag},background:{uniforms:{uvTransform:{value:new he},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:oe.background_vert,fragmentShader:oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new he}},vertexShader:oe.backgroundCube_vert,fragmentShader:oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:oe.cube_vert,fragmentShader:oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:oe.equirect_vert,fragmentShader:oe.equirect_frag},distanceRGBA:{uniforms:dn([Pt.common,Pt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:oe.distanceRGBA_vert,fragmentShader:oe.distanceRGBA_frag},shadow:{uniforms:dn([Pt.lights,Pt.fog,{color:{value:new bt(0)},opacity:{value:1}}]),vertexShader:oe.shadow_vert,fragmentShader:oe.shadow_frag}};jn.physical={uniforms:dn([jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new he},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new he},clearcoatNormalScale:{value:new Bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new he},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new he},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new he},sheen:{value:0},sheenColor:{value:new bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new he},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new he},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new he},transmissionSamplerSize:{value:new Bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new he},attenuationDistance:{value:0},attenuationColor:{value:new bt(0)},specularColor:{value:new bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new he},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new he},anisotropyVector:{value:new Bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new he}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag};var Fo={r:0,b:0,g:0},ss=new qn,Z0=new fe;function $0(i,t,e,n,s,r,o){let a=new bt(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function x(M){let E=M.isScene===!0?M.background:null;return E&&E.isTexture&&(E=(M.backgroundBlurriness>0?e:t).get(E)),E}function _(M){let E=!1,v=x(M);v===null?p(a,l):v&&v.isColor&&(p(v,1),E=!0);let O=i.xr.getEnvironmentBlendMode();O==="additive"?n.buffers.color.setClear(0,0,0,1,o):O==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||E)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(M,E){let v=x(E);v&&(v.isCubeTexture||v.mapping===Ea)?(h===void 0&&(h=new ue(new Nr(1,1,1),new ze({name:"BackgroundCubeMaterial",uniforms:Qs(jn.backgroundCube.uniforms),vertexShader:jn.backgroundCube.vertexShader,fragmentShader:jn.backgroundCube.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(O,R,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ss.copy(E.backgroundRotation),ss.x*=-1,ss.y*=-1,ss.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(ss.y*=-1,ss.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Z0.makeRotationFromEuler(ss)),h.material.toneMapped=Me.getTransfer(v.colorSpace)!==Ce,(u!==v||d!==v.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=v,d=v.version,f=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new ue(new Rn(2,2),new ze({name:"BackgroundMaterial",uniforms:Qs(jn.background.uniforms),vertexShader:jn.background.vertexShader,fragmentShader:jn.background.fragmentShader,side:Ni,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.toneMapped=Me.getTransfer(v.colorSpace)!==Ce,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||d!==v.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=v,d=v.version,f=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,E){M.getRGB(Fo,Ef(i)),n.buffers.color.setClear(Fo.r,Fo.g,Fo.b,E,o)}return{getClearColor:function(){return a},setClearColor:function(M,E=1){a.set(M),l=E,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(a,l)},render:_,addToRenderList:g}}function J0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(y,D,J,Z,W){let j=!1,q=u(Z,J,D);r!==q&&(r=q,c(r.object)),j=f(y,Z,J,W),j&&x(y,Z,J,W),W!==null&&t.update(W,i.ELEMENT_ARRAY_BUFFER),(j||o)&&(o=!1,v(y,D,J,Z),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function l(){return i.createVertexArray()}function c(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function u(y,D,J){let Z=J.wireframe===!0,W=n[y.id];W===void 0&&(W={},n[y.id]=W);let j=W[D.id];j===void 0&&(j={},W[D.id]=j);let q=j[Z];return q===void 0&&(q=d(l()),j[Z]=q),q}function d(y){let D=[],J=[],Z=[];for(let W=0;W<e;W++)D[W]=0,J[W]=0,Z[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:J,attributeDivisors:Z,object:y,attributes:{},index:null}}function f(y,D,J,Z){let W=r.attributes,j=D.attributes,q=0,tt=J.getAttributes();for(let H in tt)if(tt[H].location>=0){let rt=W[H],et=j[H];if(et===void 0&&(H==="instanceMatrix"&&y.instanceMatrix&&(et=y.instanceMatrix),H==="instanceColor"&&y.instanceColor&&(et=y.instanceColor)),rt===void 0||rt.attribute!==et||et&&rt.data!==et.data)return!0;q++}return r.attributesNum!==q||r.index!==Z}function x(y,D,J,Z){let W={},j=D.attributes,q=0,tt=J.getAttributes();for(let H in tt)if(tt[H].location>=0){let rt=j[H];rt===void 0&&(H==="instanceMatrix"&&y.instanceMatrix&&(rt=y.instanceMatrix),H==="instanceColor"&&y.instanceColor&&(rt=y.instanceColor));let et={};et.attribute=rt,rt&&rt.data&&(et.data=rt.data),W[H]=et,q++}r.attributes=W,r.attributesNum=q,r.index=Z}function _(){let y=r.newAttributes;for(let D=0,J=y.length;D<J;D++)y[D]=0}function g(y){p(y,0)}function p(y,D){let J=r.newAttributes,Z=r.enabledAttributes,W=r.attributeDivisors;J[y]=1,Z[y]===0&&(i.enableVertexAttribArray(y),Z[y]=1),W[y]!==D&&(i.vertexAttribDivisor(y,D),W[y]=D)}function M(){let y=r.newAttributes,D=r.enabledAttributes;for(let J=0,Z=D.length;J<Z;J++)D[J]!==y[J]&&(i.disableVertexAttribArray(J),D[J]=0)}function E(y,D,J,Z,W,j,q){q===!0?i.vertexAttribIPointer(y,D,J,W,j):i.vertexAttribPointer(y,D,J,Z,W,j)}function v(y,D,J,Z){_();let W=Z.attributes,j=J.getAttributes(),q=D.defaultAttributeValues;for(let tt in j){let H=j[tt];if(H.location>=0){let ht=W[tt];if(ht===void 0&&(tt==="instanceMatrix"&&y.instanceMatrix&&(ht=y.instanceMatrix),tt==="instanceColor"&&y.instanceColor&&(ht=y.instanceColor)),ht!==void 0){let rt=ht.normalized,et=ht.itemSize,at=t.get(ht);if(at===void 0)continue;let Et=at.buffer,it=at.type,pt=at.bytesPerElement,ut=it===i.INT||it===i.UNSIGNED_INT||ht.gpuType===ah;if(ht.isInterleavedBufferAttribute){let _t=ht.data,Mt=_t.stride,Ct=ht.offset;if(_t.isInstancedInterleavedBuffer){for(let $t=0;$t<H.locationSize;$t++)p(H.location+$t,_t.meshPerAttribute);y.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=_t.meshPerAttribute*_t.count)}else for(let $t=0;$t<H.locationSize;$t++)g(H.location+$t);i.bindBuffer(i.ARRAY_BUFFER,Et);for(let $t=0;$t<H.locationSize;$t++)E(H.location+$t,et/H.locationSize,it,rt,Mt*pt,(Ct+et/H.locationSize*$t)*pt,ut)}else{if(ht.isInstancedBufferAttribute){for(let _t=0;_t<H.locationSize;_t++)p(H.location+_t,ht.meshPerAttribute);y.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let _t=0;_t<H.locationSize;_t++)g(H.location+_t);i.bindBuffer(i.ARRAY_BUFFER,Et);for(let _t=0;_t<H.locationSize;_t++)E(H.location+_t,et/H.locationSize,it,rt,et*pt,et/H.locationSize*_t*pt,ut)}}else if(q!==void 0){let rt=q[tt];if(rt!==void 0)switch(rt.length){case 2:i.vertexAttrib2fv(H.location,rt);break;case 3:i.vertexAttrib3fv(H.location,rt);break;case 4:i.vertexAttrib4fv(H.location,rt);break;default:i.vertexAttrib1fv(H.location,rt)}}}}M()}function O(){N();for(let y in n){let D=n[y];for(let J in D){let Z=D[J];for(let W in Z)h(Z[W].object),delete Z[W];delete D[J]}delete n[y]}}function R(y){if(n[y.id]===void 0)return;let D=n[y.id];for(let J in D){let Z=D[J];for(let W in Z)h(Z[W].object),delete Z[W];delete D[J]}delete n[y.id]}function P(y){for(let D in n){let J=n[D];if(J[y.id]===void 0)continue;let Z=J[y.id];for(let W in Z)h(Z[W].object),delete Z[W];delete J[y.id]}}function N(){S(),o=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:N,resetDefaultState:S,dispose:O,releaseStatesOfGeometry:R,releaseStatesOfProgram:P,initAttributes:_,enableAttribute:g,disableUnusedAttributes:M}}function K0(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let x=0;x<u;x++)f+=h[x];e.update(f,n,1)}function l(c,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let x=0;x<c.length;x++)o(c[x],h[x],d[x]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let x=0;for(let _=0;_<u;_++)x+=h[_]*d[_];e.update(x,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Q0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let P=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(P){return!(P!==yn&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(P){let N=P===pn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(P!==xi&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==Xn&&!N)}function l(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),O=x>0,R=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:x,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:M,maxVaryings:E,maxFragmentUniforms:v,vertexTextures:O,maxSamples:R}}function j0(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Wn,a=new he,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let x=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,p=i.get(u);if(!s||x===null||x.length===0||r&&!g)r?h(null):c();else{let M=r?0:n,E=M*4,v=p.clippingState||null;l.value=v,v=h(x,d,E,f);for(let O=0;O!==E;++O)v[O]=e[O];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,x){let _=u!==null?u.length:0,g=null;if(_!==0){if(g=l.value,x!==!0||g===null){let p=f+_*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(g===null||g.length<p)&&(g=new Float32Array(p));for(let E=0,v=f;E!==_;++E,v+=4)o.copy(u[E]).applyMatrix4(M,a),o.normal.toArray(g,v),g[v+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}function tg(i){let t=new WeakMap;function e(o,a){return a===Xl?o.mapping=Ys:a===ql&&(o.mapping=Zs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Xl||a===ql)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Or(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var zi=class extends oa{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ks=4,Mu=[.125,.215,.35,.446,.526,.582],ls=20,Sl=new zi,Su=new bt,bl=null,El=0,wl=0,Tl=!1,os=(1+Math.sqrt(5))/2,Ns=1/os,bu=[new U(-os,Ns,0),new U(os,Ns,0),new U(-Ns,0,os),new U(Ns,0,os),new U(0,os,-Ns),new U(0,os,Ns),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],la=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){bl=this._renderer.getRenderTarget(),El=this._renderer.getActiveCubeFace(),wl=this._renderer.getActiveMipmapLevel(),Tl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Tu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(bl,El,wl),this._renderer.xr.enabled=Tl,t.scissorTest=!1,Oo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ys||t.mapping===Zs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),bl=this._renderer.getRenderTarget(),El=this._renderer.getActiveCubeFace(),wl=this._renderer.getActiveMipmapLevel(),Tl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Un,minFilter:Un,generateMipmaps:!1,type:pn,format:yn,colorSpace:rr,depthBuffer:!1},s=Eu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Eu(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=eg(r)),this._blurMaterial=ng(r,t,e)}return s}_compileMaterial(t){let e=new ue(this._lodPlanes[0],t);this._renderer.compile(e,Sl)}_sceneToCubeUV(t,e,n,s){let a=new hn(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Su),h.toneMapping=Ui,h.autoClear=!1;let f=new ri({name:"PMREM.Background",side:un,depthWrite:!1,depthTest:!1}),x=new ue(new Nr,f),_=!1,g=t.background;g?g.isColor&&(f.color.copy(g),t.background=null,_=!0):(f.color.copy(Su),_=!0);for(let p=0;p<6;p++){let M=p%3;M===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):M===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let E=this._cubeSize;Oo(s,M*E,p>2?E:0,E,E),h.setRenderTarget(s),_&&h.render(x,a),h.render(t,a)}x.geometry.dispose(),x.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Ys||t.mapping===Zs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Tu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=wu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ue(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Oo(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Sl)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=bu[(s-r-1)%bu.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ue(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*ls-1),_=r/x,g=isFinite(r)?1+Math.floor(h*_):ls;g>ls&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ls}`);let p=[],M=0;for(let P=0;P<ls;++P){let N=P/_,S=Math.exp(-N*N/2);p.push(S),P===0?M+=S:P<g&&(M+=2*S)}for(let P=0;P<p.length;P++)p[P]=p[P]/M;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:E}=this;d.dTheta.value=x,d.mipInt.value=E-n;let v=this._sizeLods[s],O=3*v*(s>E-ks?s-E+ks:0),R=4*(this._cubeSize-v);Oo(e,O,R,3*v,2*v),l.setRenderTarget(e),l.render(u,Sl)}};function eg(i){let t=[],e=[],n=[],s=i,r=i-ks+1+Mu.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-ks?l=Mu[o-i+ks-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,x=6,_=3,g=2,p=1,M=new Float32Array(_*x*f),E=new Float32Array(g*x*f),v=new Float32Array(p*x*f);for(let R=0;R<f;R++){let P=R%3*2/3-1,N=R>2?0:-1,S=[P,N,0,P+2/3,N,0,P+2/3,N+1,0,P,N,0,P+2/3,N+1,0,P,N+1,0];M.set(S,_*x*R),E.set(d,g*x*R);let y=[R,R,R,R,R,R];v.set(y,p*x*R)}let O=new Ae;O.setAttribute("position",new De(M,_)),O.setAttribute("uv",new De(E,g)),O.setAttribute("faceIndex",new De(v,p)),t.push(O),s>ks&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Eu(i,t,e){let n=new tn(i,t,e);return n.texture.mapping=Ea,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Oo(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function ng(i,t,e){let n=new Float32Array(ls),s=new U(0,1,0);return new ze({name:"SphericalGaussianBlur",defines:{n:ls,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:gh(),fragmentShader:`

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
		`,blending:ei,depthTest:!1,depthWrite:!1})}function wu(){return new ze({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:gh(),fragmentShader:`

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
		`,blending:ei,depthTest:!1,depthWrite:!1})}function Tu(){return new ze({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:gh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ei,depthTest:!1,depthWrite:!1})}function gh(){return`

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
	`}function ig(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Xl||l===ql,h=l===Ys||l===Zs;if(c||h){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new la(i)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new la(i)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function sg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Pr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function rg(i,t,e,n){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let x in d.attributes)t.remove(d.attributes[x]);for(let x in d.morphAttributes){let _=d.morphAttributes[x];for(let g=0,p=_.length;g<p;g++)t.remove(_[g])}d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let x in d)t.update(d[x],i.ARRAY_BUFFER);let f=u.morphAttributes;for(let x in f){let _=f[x];for(let g=0,p=_.length;g<p;g++)t.update(_[g],i.ARRAY_BUFFER)}}function c(u){let d=[],f=u.index,x=u.attributes.position,_=0;if(f!==null){let M=f.array;_=f.version;for(let E=0,v=M.length;E<v;E+=3){let O=M[E+0],R=M[E+1],P=M[E+2];d.push(O,R,R,P,P,O)}}else if(x!==void 0){let M=x.array;_=x.version;for(let E=0,v=M.length/3-1;E<v;E+=3){let O=E+0,R=E+1,P=E+2;d.push(O,R,R,P,P,O)}}else return;let g=new(Sf(d)?ra:sa)(d,1);g.version=_;let p=r.get(u);p&&t.remove(p),r.set(u,g)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function og(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*o),e.update(f,n,1)}function c(d,f,x){x!==0&&(i.drawElementsInstanced(n,f,r,d*o,x),e.update(f,n,x))}function h(d,f,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,x);let g=0;for(let p=0;p<x;p++)g+=f[p];e.update(g,n,1)}function u(d,f,x,_){if(x===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],_[p]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,_,0,x);let p=0;for(let M=0;M<x;M++)p+=f[M]*_[M];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function ag(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function lg(i,t,e){let n=new WeakMap,s=new me;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let S=function(){P.dispose(),n.delete(a),a.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],E=0;f===!0&&(E=1),x===!0&&(E=2),_===!0&&(E=3);let v=a.attributes.position.count*E,O=1;v>t.maxTextureSize&&(O=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let R=new Float32Array(v*O*4*u),P=new ia(R,v,O,u);P.type=Xn,P.needsUpdate=!0;let N=E*4;for(let y=0;y<u;y++){let D=g[y],J=p[y],Z=M[y],W=v*O*4*y;for(let j=0;j<D.count;j++){let q=j*N;f===!0&&(s.fromBufferAttribute(D,j),R[W+q+0]=s.x,R[W+q+1]=s.y,R[W+q+2]=s.z,R[W+q+3]=0),x===!0&&(s.fromBufferAttribute(J,j),R[W+q+4]=s.x,R[W+q+5]=s.y,R[W+q+6]=s.z,R[W+q+7]=0),_===!0&&(s.fromBufferAttribute(Z,j),R[W+q+8]=s.x,R[W+q+9]=s.y,R[W+q+10]=s.z,R[W+q+11]=Z.itemSize===4?s.w:1)}}d={count:u,texture:P,size:new Bt(v,O)},n.set(a,d),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let x=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function cg(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var ca=class extends Mn{constructor(t,e,n,s,r,o,a,l,c,h=Gs){if(h!==Gs&&h!==Js)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Gs&&(n=hs),n===void 0&&h===Js&&(n=$s),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:An,this.minFilter=l!==void 0?l:An,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Tf=new Mn,Au=new ca(1,1),Af=new ia,Rf=new wc,Cf=new aa,Ru=[],Cu=[],Pu=new Float32Array(16),Iu=new Float32Array(9),Lu=new Float32Array(4);function or(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Ru[s];if(r===void 0&&(r=new Float32Array(s),Ru[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function $e(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Je(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ta(i,t){let e=Cu[t];e===void 0&&(e=new Int32Array(t),Cu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function hg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function ug(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;i.uniform2fv(this.addr,t),Je(e,t)}}function fg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if($e(e,t))return;i.uniform3fv(this.addr,t),Je(e,t)}}function dg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;i.uniform4fv(this.addr,t),Je(e,t)}}function pg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if($e(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Je(e,t)}else{if($e(e,n))return;Lu.set(n),i.uniformMatrix2fv(this.addr,!1,Lu),Je(e,n)}}function mg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if($e(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Je(e,t)}else{if($e(e,n))return;Iu.set(n),i.uniformMatrix3fv(this.addr,!1,Iu),Je(e,n)}}function gg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if($e(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Je(e,t)}else{if($e(e,n))return;Pu.set(n),i.uniformMatrix4fv(this.addr,!1,Pu),Je(e,n)}}function xg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function _g(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;i.uniform2iv(this.addr,t),Je(e,t)}}function vg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($e(e,t))return;i.uniform3iv(this.addr,t),Je(e,t)}}function yg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;i.uniform4iv(this.addr,t),Je(e,t)}}function Mg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Sg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;i.uniform2uiv(this.addr,t),Je(e,t)}}function bg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($e(e,t))return;i.uniform3uiv(this.addr,t),Je(e,t)}}function Eg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;i.uniform4uiv(this.addr,t),Je(e,t)}}function wg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Au.compareFunction=Mf,r=Au):r=Tf,e.setTexture2D(t||r,s)}function Tg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Rf,s)}function Ag(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Cf,s)}function Rg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Af,s)}function Cg(i){switch(i){case 5126:return hg;case 35664:return ug;case 35665:return fg;case 35666:return dg;case 35674:return pg;case 35675:return mg;case 35676:return gg;case 5124:case 35670:return xg;case 35667:case 35671:return _g;case 35668:case 35672:return vg;case 35669:case 35673:return yg;case 5125:return Mg;case 36294:return Sg;case 36295:return bg;case 36296:return Eg;case 35678:case 36198:case 36298:case 36306:case 35682:return wg;case 35679:case 36299:case 36307:return Tg;case 35680:case 36300:case 36308:case 36293:return Ag;case 36289:case 36303:case 36311:case 36292:return Rg}}function Pg(i,t){i.uniform1fv(this.addr,t)}function Ig(i,t){let e=or(t,this.size,2);i.uniform2fv(this.addr,e)}function Lg(i,t){let e=or(t,this.size,3);i.uniform3fv(this.addr,e)}function Dg(i,t){let e=or(t,this.size,4);i.uniform4fv(this.addr,e)}function Ug(i,t){let e=or(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Ng(i,t){let e=or(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Fg(i,t){let e=or(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Og(i,t){i.uniform1iv(this.addr,t)}function Bg(i,t){i.uniform2iv(this.addr,t)}function zg(i,t){i.uniform3iv(this.addr,t)}function Hg(i,t){i.uniform4iv(this.addr,t)}function kg(i,t){i.uniform1uiv(this.addr,t)}function Vg(i,t){i.uniform2uiv(this.addr,t)}function Gg(i,t){i.uniform3uiv(this.addr,t)}function Wg(i,t){i.uniform4uiv(this.addr,t)}function Xg(i,t,e){let n=this.cache,s=t.length,r=Ta(e,s);$e(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Tf,r[o])}function qg(i,t,e){let n=this.cache,s=t.length,r=Ta(e,s);$e(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Rf,r[o])}function Yg(i,t,e){let n=this.cache,s=t.length,r=Ta(e,s);$e(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Cf,r[o])}function Zg(i,t,e){let n=this.cache,s=t.length,r=Ta(e,s);$e(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Af,r[o])}function $g(i){switch(i){case 5126:return Pg;case 35664:return Ig;case 35665:return Lg;case 35666:return Dg;case 35674:return Ug;case 35675:return Ng;case 35676:return Fg;case 5124:case 35670:return Og;case 35667:case 35671:return Bg;case 35668:case 35672:return zg;case 35669:case 35673:return Hg;case 5125:return kg;case 36294:return Vg;case 36295:return Gg;case 36296:return Wg;case 35678:case 36198:case 36298:case 36306:case 35682:return Xg;case 35679:case 36299:case 36307:return qg;case 35680:case 36300:case 36308:case 36293:return Yg;case 36289:case 36303:case 36311:case 36292:return Zg}}var Tc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Cg(e.type)}},Ac=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=$g(e.type)}},Rc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Al=/(\w+)(\])?(\[|\.)?/g;function Du(i,t){i.seq.push(t),i.map[t.id]=t}function Jg(i,t,e){let n=i.name,s=n.length;for(Al.lastIndex=0;;){let r=Al.exec(n),o=Al.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Du(e,c===void 0?new Tc(a,i,t):new Ac(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Rc(a),Du(e,u)),e=u}}}var Xs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Jg(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Uu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Kg=37297,Qg=0;function jg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Nu=new he;function tx(i){Me._getMatrix(Nu,Me.workingColorSpace,i);let t=`mat3( ${Nu.elements.map(e=>e.toFixed(4))} )`;switch(Me.getTransfer(i)){case wa:return[t,"LinearTransferOETF"];case Ce:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Fu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+jg(i.getShaderSource(t),o)}else return s}function ex(i,t){let e=tx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function nx(i,t){let e;switch(t){case nh:e="Linear";break;case ih:e="Reinhard";break;case sh:e="Cineon";break;case $r:e="ACESFilmic";break;case rh:e="AgX";break;case oh:e="Neutral";break;case Ud:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Bo=new U;function ix(){Me.getLuminanceCoefficients(Bo);let i=Bo.x.toFixed(4),t=Bo.y.toFixed(4),e=Bo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function sx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ir).join(`
`)}function rx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function ox(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Ir(i){return i!==""}function Ou(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Bu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ax=/^[ \t]*#include +<([\w\d./]+)>/gm;function Cc(i){return i.replace(ax,cx)}var lx=new Map;function cx(i,t){let e=oe[t];if(e===void 0){let n=lx.get(t);if(n!==void 0)e=oe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Cc(e)}var hx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zu(i){return i.replace(hx,ux)}function ux(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Hu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function fx(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===hf?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===th?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===di&&(t="SHADOWMAP_TYPE_VSM"),t}function dx(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ys:case Zs:t="ENVMAP_TYPE_CUBE";break;case Ea:t="ENVMAP_TYPE_CUBE_UV";break}return t}function px(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Zs:t="ENVMAP_MODE_REFRACTION";break}return t}function mx(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case eh:t="ENVMAP_BLENDING_MULTIPLY";break;case Ld:t="ENVMAP_BLENDING_MIX";break;case Dd:t="ENVMAP_BLENDING_ADD";break}return t}function gx(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function xx(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=fx(e),c=dx(e),h=px(e),u=mx(e),d=gx(e),f=sx(e),x=rx(r),_=s.createProgram(),g,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Ir).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Ir).join(`
`),p.length>0&&(p+=`
`)):(g=[Hu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ir).join(`
`),p=[Hu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ui?"#define TONE_MAPPING":"",e.toneMapping!==Ui?oe.tonemapping_pars_fragment:"",e.toneMapping!==Ui?nx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",oe.colorspace_pars_fragment,ex("linearToOutputTexel",e.outputColorSpace),ix(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ir).join(`
`)),o=Cc(o),o=Ou(o,e),o=Bu(o,e),a=Cc(a),a=Ou(a,e),a=Bu(a,e),o=zu(o),a=zu(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===tu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===tu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let E=M+g+o,v=M+p+a,O=Uu(s,s.VERTEX_SHADER,E),R=Uu(s,s.FRAGMENT_SHADER,v);s.attachShader(_,O),s.attachShader(_,R),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function P(D){if(i.debug.checkShaderErrors){let J=s.getProgramInfoLog(_).trim(),Z=s.getShaderInfoLog(O).trim(),W=s.getShaderInfoLog(R).trim(),j=!0,q=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(j=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,O,R);else{let tt=Fu(s,O,"vertex"),H=Fu(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+J+`
`+tt+`
`+H)}else J!==""?console.warn("THREE.WebGLProgram: Program Info Log:",J):(Z===""||W==="")&&(q=!1);q&&(D.diagnostics={runnable:j,programLog:J,vertexShader:{log:Z,prefix:g},fragmentShader:{log:W,prefix:p}})}s.deleteShader(O),s.deleteShader(R),N=new Xs(s,_),S=ox(s,_)}let N;this.getUniforms=function(){return N===void 0&&P(this),N};let S;this.getAttributes=function(){return S===void 0&&P(this),S};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(_,Kg)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Qg++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=O,this.fragmentShader=R,this}var _x=0,Pc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ic(t),e.set(t,n)),n}},Ic=class{constructor(t){this.id=_x++,this.code=t,this.usedTimes=0}};function vx(i,t,e,n,s,r,o){let a=new Ur,l=new Pc,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return c.add(S),S===0?"uv":`uv${S}`}function g(S,y,D,J,Z){let W=J.fog,j=Z.geometry,q=S.isMeshStandardMaterial?J.environment:null,tt=(S.isMeshStandardMaterial?e:t).get(S.envMap||q),H=tt&&tt.mapping===Ea?tt.image.height:null,ht=x[S.type];S.precision!==null&&(f=s.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));let rt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,et=rt!==void 0?rt.length:0,at=0;j.morphAttributes.position!==void 0&&(at=1),j.morphAttributes.normal!==void 0&&(at=2),j.morphAttributes.color!==void 0&&(at=3);let Et,it,pt,ut;if(ht){let Re=jn[ht];Et=Re.vertexShader,it=Re.fragmentShader}else Et=S.vertexShader,it=S.fragmentShader,l.update(S),pt=l.getVertexShaderID(S),ut=l.getFragmentShaderID(S);let _t=i.getRenderTarget(),Mt=i.state.buffers.depth.getReversed(),Ct=Z.isInstancedMesh===!0,$t=Z.isBatchedMesh===!0,ee=!!S.map,jt=!!S.matcap,Kt=!!tt,I=!!S.aoMap,Ve=!!S.lightMap,Ft=!!S.bumpMap,de=!!S.normalMap,Jt=!!S.displacementMap,Fe=!!S.emissiveMap,Yt=!!S.metalnessMap,L=!!S.roughnessMap,b=S.anisotropy>0,nt=S.clearcoat>0,vt=S.dispersion>0,St=S.iridescence>0,mt=S.sheen>0,Wt=S.transmission>0,At=b&&!!S.anisotropyMap,Ot=nt&&!!S.clearcoatMap,le=nt&&!!S.clearcoatNormalMap,wt=nt&&!!S.clearcoatRoughnessMap,zt=St&&!!S.iridescenceMap,Zt=St&&!!S.iridescenceThicknessMap,Qt=mt&&!!S.sheenColorMap,Dt=mt&&!!S.sheenRoughnessMap,ge=!!S.specularMap,re=!!S.specularColorMap,we=!!S.specularIntensityMap,$=Wt&&!!S.transmissionMap,Rt=Wt&&!!S.thicknessMap,lt=!!S.gradientMap,xt=!!S.alphaMap,Ut=S.alphaTest>0,Nt=!!S.alphaHash,se=!!S.extensions,He=Ui;S.toneMapped&&(_t===null||_t.isXRRenderTarget===!0)&&(He=i.toneMapping);let Te={shaderID:ht,shaderType:S.type,shaderName:S.name,vertexShader:Et,fragmentShader:it,defines:S.defines,customVertexShaderID:pt,customFragmentShaderID:ut,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:$t,batchingColor:$t&&Z._colorsTexture!==null,instancing:Ct,instancingColor:Ct&&Z.instanceColor!==null,instancingMorph:Ct&&Z.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:_t===null?i.outputColorSpace:_t.isXRRenderTarget===!0?_t.texture.colorSpace:rr,alphaToCoverage:!!S.alphaToCoverage,map:ee,matcap:jt,envMap:Kt,envMapMode:Kt&&tt.mapping,envMapCubeUVHeight:H,aoMap:I,lightMap:Ve,bumpMap:Ft,normalMap:de,displacementMap:d&&Jt,emissiveMap:Fe,normalMapObjectSpace:de&&S.normalMapType===Bd,normalMapTangentSpace:de&&S.normalMapType===mh,metalnessMap:Yt,roughnessMap:L,anisotropy:b,anisotropyMap:At,clearcoat:nt,clearcoatMap:Ot,clearcoatNormalMap:le,clearcoatRoughnessMap:wt,dispersion:vt,iridescence:St,iridescenceMap:zt,iridescenceThicknessMap:Zt,sheen:mt,sheenColorMap:Qt,sheenRoughnessMap:Dt,specularMap:ge,specularColorMap:re,specularIntensityMap:we,transmission:Wt,transmissionMap:$,thicknessMap:Rt,gradientMap:lt,opaque:S.transparent===!1&&S.blending===Vs&&S.alphaToCoverage===!1,alphaMap:xt,alphaTest:Ut,alphaHash:Nt,combine:S.combine,mapUv:ee&&_(S.map.channel),aoMapUv:I&&_(S.aoMap.channel),lightMapUv:Ve&&_(S.lightMap.channel),bumpMapUv:Ft&&_(S.bumpMap.channel),normalMapUv:de&&_(S.normalMap.channel),displacementMapUv:Jt&&_(S.displacementMap.channel),emissiveMapUv:Fe&&_(S.emissiveMap.channel),metalnessMapUv:Yt&&_(S.metalnessMap.channel),roughnessMapUv:L&&_(S.roughnessMap.channel),anisotropyMapUv:At&&_(S.anisotropyMap.channel),clearcoatMapUv:Ot&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:le&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:wt&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:zt&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:Zt&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:Qt&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:Dt&&_(S.sheenRoughnessMap.channel),specularMapUv:ge&&_(S.specularMap.channel),specularColorMapUv:re&&_(S.specularColorMap.channel),specularIntensityMapUv:we&&_(S.specularIntensityMap.channel),transmissionMapUv:$&&_(S.transmissionMap.channel),thicknessMapUv:Rt&&_(S.thicknessMap.channel),alphaMapUv:xt&&_(S.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(de||b),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:Z.isPoints===!0&&!!j.attributes.uv&&(ee||xt),fog:!!W,useFog:S.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Mt,skinning:Z.isSkinnedMesh===!0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:et,morphTextureStride:at,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:He,decodeVideoTexture:ee&&S.map.isVideoTexture===!0&&Me.getTransfer(S.map.colorSpace)===Ce,decodeVideoTextureEmissive:Fe&&S.emissiveMap.isVideoTexture===!0&&Me.getTransfer(S.emissiveMap.colorSpace)===Ce,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Ze,flipSided:S.side===un,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:se&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(se&&S.extensions.multiDraw===!0||$t)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Te.vertexUv1s=c.has(1),Te.vertexUv2s=c.has(2),Te.vertexUv3s=c.has(3),c.clear(),Te}function p(S){let y=[];if(S.shaderID?y.push(S.shaderID):(y.push(S.customVertexShaderID),y.push(S.customFragmentShaderID)),S.defines!==void 0)for(let D in S.defines)y.push(D),y.push(S.defines[D]);return S.isRawShaderMaterial===!1&&(M(y,S),E(y,S),y.push(i.outputColorSpace)),y.push(S.customProgramCacheKey),y.join()}function M(S,y){S.push(y.precision),S.push(y.outputColorSpace),S.push(y.envMapMode),S.push(y.envMapCubeUVHeight),S.push(y.mapUv),S.push(y.alphaMapUv),S.push(y.lightMapUv),S.push(y.aoMapUv),S.push(y.bumpMapUv),S.push(y.normalMapUv),S.push(y.displacementMapUv),S.push(y.emissiveMapUv),S.push(y.metalnessMapUv),S.push(y.roughnessMapUv),S.push(y.anisotropyMapUv),S.push(y.clearcoatMapUv),S.push(y.clearcoatNormalMapUv),S.push(y.clearcoatRoughnessMapUv),S.push(y.iridescenceMapUv),S.push(y.iridescenceThicknessMapUv),S.push(y.sheenColorMapUv),S.push(y.sheenRoughnessMapUv),S.push(y.specularMapUv),S.push(y.specularColorMapUv),S.push(y.specularIntensityMapUv),S.push(y.transmissionMapUv),S.push(y.thicknessMapUv),S.push(y.combine),S.push(y.fogExp2),S.push(y.sizeAttenuation),S.push(y.morphTargetsCount),S.push(y.morphAttributeCount),S.push(y.numDirLights),S.push(y.numPointLights),S.push(y.numSpotLights),S.push(y.numSpotLightMaps),S.push(y.numHemiLights),S.push(y.numRectAreaLights),S.push(y.numDirLightShadows),S.push(y.numPointLightShadows),S.push(y.numSpotLightShadows),S.push(y.numSpotLightShadowsWithMaps),S.push(y.numLightProbes),S.push(y.shadowMapType),S.push(y.toneMapping),S.push(y.numClippingPlanes),S.push(y.numClipIntersection),S.push(y.depthPacking)}function E(S,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),S.push(a.mask)}function v(S){let y=x[S.type],D;if(y){let J=jn[y];D=ki.clone(J.uniforms)}else D=S.uniforms;return D}function O(S,y){let D;for(let J=0,Z=h.length;J<Z;J++){let W=h[J];if(W.cacheKey===y){D=W,++D.usedTimes;break}}return D===void 0&&(D=new xx(i,y,S,r),h.push(D)),D}function R(S){if(--S.usedTimes===0){let y=h.indexOf(S);h[y]=h[h.length-1],h.pop(),S.destroy()}}function P(S){l.remove(S)}function N(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:v,acquireProgram:O,releaseProgram:R,releaseShaderCache:P,programs:h,dispose:N}}function yx(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Mx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function ku(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Vu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,d,f,x,_,g){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:x,renderOrder:u.renderOrder,z:_,group:g},i[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=x,p.renderOrder=u.renderOrder,p.z=_,p.group=g),t++,p}function a(u,d,f,x,_,g){let p=o(u,d,f,x,_,g);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(u,d,f,x,_,g){let p=o(u,d,f,x,_,g);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||Mx),n.length>1&&n.sort(d||ku),s.length>1&&s.sort(d||ku)}function h(){for(let u=t,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Sx(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Vu,i.set(n,[o])):s>=r.length?(o=new Vu,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function bx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new bt};break;case"SpotLight":e={position:new U,direction:new U,color:new bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new bt,groundColor:new bt};break;case"RectAreaLight":e={color:new bt,position:new U,halfWidth:new U,halfHeight:new U};break}return i[t.id]=e,e}}}function Ex(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var wx=0;function Tx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Ax(i){let t=new bx,e=Ex(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new U);let s=new U,r=new fe,o=new fe;function a(c){let h=0,u=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,x=0,_=0,g=0,p=0,M=0,E=0,v=0,O=0,R=0,P=0;c.sort(Tx);for(let S=0,y=c.length;S<y;S++){let D=c[S],J=D.color,Z=D.intensity,W=D.distance,j=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=J.r*Z,u+=J.g*Z,d+=J.b*Z;else if(D.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(D.sh.coefficients[q],Z);P++}else if(D.isDirectionalLight){let q=t.get(D);if(q.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let tt=D.shadow,H=e.get(D);H.shadowIntensity=tt.intensity,H.shadowBias=tt.bias,H.shadowNormalBias=tt.normalBias,H.shadowRadius=tt.radius,H.shadowMapSize=tt.mapSize,n.directionalShadow[f]=H,n.directionalShadowMap[f]=j,n.directionalShadowMatrix[f]=D.shadow.matrix,M++}n.directional[f]=q,f++}else if(D.isSpotLight){let q=t.get(D);q.position.setFromMatrixPosition(D.matrixWorld),q.color.copy(J).multiplyScalar(Z),q.distance=W,q.coneCos=Math.cos(D.angle),q.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),q.decay=D.decay,n.spot[_]=q;let tt=D.shadow;if(D.map&&(n.spotLightMap[O]=D.map,O++,tt.updateMatrices(D),D.castShadow&&R++),n.spotLightMatrix[_]=tt.matrix,D.castShadow){let H=e.get(D);H.shadowIntensity=tt.intensity,H.shadowBias=tt.bias,H.shadowNormalBias=tt.normalBias,H.shadowRadius=tt.radius,H.shadowMapSize=tt.mapSize,n.spotShadow[_]=H,n.spotShadowMap[_]=j,v++}_++}else if(D.isRectAreaLight){let q=t.get(D);q.color.copy(J).multiplyScalar(Z),q.halfWidth.set(D.width*.5,0,0),q.halfHeight.set(0,D.height*.5,0),n.rectArea[g]=q,g++}else if(D.isPointLight){let q=t.get(D);if(q.color.copy(D.color).multiplyScalar(D.intensity),q.distance=D.distance,q.decay=D.decay,D.castShadow){let tt=D.shadow,H=e.get(D);H.shadowIntensity=tt.intensity,H.shadowBias=tt.bias,H.shadowNormalBias=tt.normalBias,H.shadowRadius=tt.radius,H.shadowMapSize=tt.mapSize,H.shadowCameraNear=tt.camera.near,H.shadowCameraFar=tt.camera.far,n.pointShadow[x]=H,n.pointShadowMap[x]=j,n.pointShadowMatrix[x]=D.shadow.matrix,E++}n.point[x]=q,x++}else if(D.isHemisphereLight){let q=t.get(D);q.skyColor.copy(D.color).multiplyScalar(Z),q.groundColor.copy(D.groundColor).multiplyScalar(Z),n.hemi[p]=q,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pt.LTC_FLOAT_1,n.rectAreaLTC2=Pt.LTC_FLOAT_2):(n.rectAreaLTC1=Pt.LTC_HALF_1,n.rectAreaLTC2=Pt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let N=n.hash;(N.directionalLength!==f||N.pointLength!==x||N.spotLength!==_||N.rectAreaLength!==g||N.hemiLength!==p||N.numDirectionalShadows!==M||N.numPointShadows!==E||N.numSpotShadows!==v||N.numSpotMaps!==O||N.numLightProbes!==P)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=g,n.point.length=x,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=E,n.pointShadowMap.length=E,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=E,n.spotLightMatrix.length=v+O-R,n.spotLightMap.length=O,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=P,N.directionalLength=f,N.pointLength=x,N.spotLength=_,N.rectAreaLength=g,N.hemiLength=p,N.numDirectionalShadows=M,N.numPointShadows=E,N.numSpotShadows=v,N.numSpotMaps=O,N.numLightProbes=P,n.version=wx++)}function l(c,h){let u=0,d=0,f=0,x=0,_=0,g=h.matrixWorldInverse;for(let p=0,M=c.length;p<M;p++){let E=c[p];if(E.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),u++}else if(E.isSpotLight){let v=n.spot[f];v.position.setFromMatrixPosition(E.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),f++}else if(E.isRectAreaLight){let v=n.rectArea[x];v.position.setFromMatrixPosition(E.matrixWorld),v.position.applyMatrix4(g),o.identity(),r.copy(E.matrixWorld),r.premultiply(g),o.extractRotation(r),v.halfWidth.set(E.width*.5,0,0),v.halfHeight.set(0,E.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),x++}else if(E.isPointLight){let v=n.point[d];v.position.setFromMatrixPosition(E.matrixWorld),v.position.applyMatrix4(g),d++}else if(E.isHemisphereLight){let v=n.hemi[_];v.direction.setFromMatrixPosition(E.matrixWorld),v.direction.transformDirection(g),_++}}}return{setup:a,setupView:l,state:n}}function Gu(i){let t=new Ax(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Rx(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Gu(i),t.set(s,[a])):r>=o.length?(a=new Gu(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var zr=class extends si{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Od,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Lc=class extends si{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Cx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Px=`uniform sampler2D shadow_pass;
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
}`;function Ix(i,t,e){let n=new Br,s=new Bt,r=new Bt,o=new me,a=new zr({depthPacking:ph}),l=new Lc,c={},h=e.maxTextureSize,u={[Ni]:un,[un]:Ni,[Ze]:Ze},d=new ze({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Bt},radius:{value:4}},vertexShader:Cx,fragmentShader:Px}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let x=new Ae;x.setAttribute("position",new De(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ue(x,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=hf;let p=this.type;this.render=function(R,P,N){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||R.length===0)return;let S=i.getRenderTarget(),y=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),J=i.state;J.setBlending(ei),J.buffers.color.setClear(1,1,1,1),J.buffers.depth.setTest(!0),J.setScissorTest(!1);let Z=p!==di&&this.type===di,W=p===di&&this.type!==di;for(let j=0,q=R.length;j<q;j++){let tt=R[j],H=tt.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",tt,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let ht=H.getFrameExtents();if(s.multiply(ht),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ht.x),s.x=r.x*ht.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ht.y),s.y=r.y*ht.y,H.mapSize.y=r.y)),H.map===null||Z===!0||W===!0){let et=this.type!==di?{minFilter:An,magFilter:An}:{};H.map!==null&&H.map.dispose(),H.map=new tn(s.x,s.y,et),H.map.texture.name=tt.name+".shadowMap",H.camera.updateProjectionMatrix()}i.setRenderTarget(H.map),i.clear();let rt=H.getViewportCount();for(let et=0;et<rt;et++){let at=H.getViewport(et);o.set(r.x*at.x,r.y*at.y,r.x*at.z,r.y*at.w),J.viewport(o),H.updateMatrices(tt,et),n=H.getFrustum(),v(P,N,H.camera,tt,this.type)}H.isPointLightShadow!==!0&&this.type===di&&M(H,N),H.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(S,y,D)};function M(R,P){let N=t.update(_);d.defines.VSM_SAMPLES!==R.blurSamples&&(d.defines.VSM_SAMPLES=R.blurSamples,f.defines.VSM_SAMPLES=R.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new tn(s.x,s.y)),d.uniforms.shadow_pass.value=R.map.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(P,null,N,d,_,null),f.uniforms.shadow_pass.value=R.mapPass.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(P,null,N,f,_,null)}function E(R,P,N,S){let y=null,D=N.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(D!==void 0)y=D;else if(y=N.isPointLight===!0?l:a,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){let J=y.uuid,Z=P.uuid,W=c[J];W===void 0&&(W={},c[J]=W);let j=W[Z];j===void 0&&(j=y.clone(),W[Z]=j,P.addEventListener("dispose",O)),y=j}if(y.visible=P.visible,y.wireframe=P.wireframe,S===di?y.side=P.shadowSide!==null?P.shadowSide:P.side:y.side=P.shadowSide!==null?P.shadowSide:u[P.side],y.alphaMap=P.alphaMap,y.alphaTest=P.alphaTest,y.map=P.map,y.clipShadows=P.clipShadows,y.clippingPlanes=P.clippingPlanes,y.clipIntersection=P.clipIntersection,y.displacementMap=P.displacementMap,y.displacementScale=P.displacementScale,y.displacementBias=P.displacementBias,y.wireframeLinewidth=P.wireframeLinewidth,y.linewidth=P.linewidth,N.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let J=i.properties.get(y);J.light=N}return y}function v(R,P,N,S,y){if(R.visible===!1)return;if(R.layers.test(P.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&y===di)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,R.matrixWorld);let Z=t.update(R),W=R.material;if(Array.isArray(W)){let j=Z.groups;for(let q=0,tt=j.length;q<tt;q++){let H=j[q],ht=W[H.materialIndex];if(ht&&ht.visible){let rt=E(R,ht,S,y);R.onBeforeShadow(i,R,P,N,Z,rt,H),i.renderBufferDirect(N,null,Z,rt,R,H),R.onAfterShadow(i,R,P,N,Z,rt,H)}}}else if(W.visible){let j=E(R,W,S,y);R.onBeforeShadow(i,R,P,N,Z,j,null),i.renderBufferDirect(N,null,Z,j,R,null),R.onAfterShadow(i,R,P,N,Z,j,null)}}let J=R.children;for(let Z=0,W=J.length;Z<W;Z++)v(J[Z],P,N,S,y)}function O(R){R.target.removeEventListener("dispose",O);for(let N in c){let S=c[N],y=R.target.uuid;y in S&&(S[y].dispose(),delete S[y])}}}var Lx={[Bl]:zl,[Hl]:Gl,[kl]:Wl,[qs]:Vl,[zl]:Bl,[Gl]:Hl,[Wl]:kl,[Vl]:qs};function Dx(i,t){function e(){let $=!1,Rt=new me,lt=null,xt=new me(0,0,0,0);return{setMask:function(Ut){lt!==Ut&&!$&&(i.colorMask(Ut,Ut,Ut,Ut),lt=Ut)},setLocked:function(Ut){$=Ut},setClear:function(Ut,Nt,se,He,Te){Te===!0&&(Ut*=He,Nt*=He,se*=He),Rt.set(Ut,Nt,se,He),xt.equals(Rt)===!1&&(i.clearColor(Ut,Nt,se,He),xt.copy(Rt))},reset:function(){$=!1,lt=null,xt.set(-1,0,0,0)}}}function n(){let $=!1,Rt=!1,lt=null,xt=null,Ut=null;return{setReversed:function(Nt){if(Rt!==Nt){let se=t.get("EXT_clip_control");Rt?se.clipControlEXT(se.LOWER_LEFT_EXT,se.ZERO_TO_ONE_EXT):se.clipControlEXT(se.LOWER_LEFT_EXT,se.NEGATIVE_ONE_TO_ONE_EXT);let He=Ut;Ut=null,this.setClear(He)}Rt=Nt},getReversed:function(){return Rt},setTest:function(Nt){Nt?_t(i.DEPTH_TEST):Mt(i.DEPTH_TEST)},setMask:function(Nt){lt!==Nt&&!$&&(i.depthMask(Nt),lt=Nt)},setFunc:function(Nt){if(Rt&&(Nt=Lx[Nt]),xt!==Nt){switch(Nt){case Bl:i.depthFunc(i.NEVER);break;case zl:i.depthFunc(i.ALWAYS);break;case Hl:i.depthFunc(i.LESS);break;case qs:i.depthFunc(i.LEQUAL);break;case kl:i.depthFunc(i.EQUAL);break;case Vl:i.depthFunc(i.GEQUAL);break;case Gl:i.depthFunc(i.GREATER);break;case Wl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}xt=Nt}},setLocked:function(Nt){$=Nt},setClear:function(Nt){Ut!==Nt&&(Rt&&(Nt=1-Nt),i.clearDepth(Nt),Ut=Nt)},reset:function(){$=!1,lt=null,xt=null,Ut=null,Rt=!1}}}function s(){let $=!1,Rt=null,lt=null,xt=null,Ut=null,Nt=null,se=null,He=null,Te=null;return{setTest:function(Re){$||(Re?_t(i.STENCIL_TEST):Mt(i.STENCIL_TEST))},setMask:function(Re){Rt!==Re&&!$&&(i.stencilMask(Re),Rt=Re)},setFunc:function(Re,In,Jn){(lt!==Re||xt!==In||Ut!==Jn)&&(i.stencilFunc(Re,In,Jn),lt=Re,xt=In,Ut=Jn)},setOp:function(Re,In,Jn){(Nt!==Re||se!==In||He!==Jn)&&(i.stencilOp(Re,In,Jn),Nt=Re,se=In,He=Jn)},setLocked:function(Re){$=Re},setClear:function(Re){Te!==Re&&(i.clearStencil(Re),Te=Re)},reset:function(){$=!1,Rt=null,lt=null,xt=null,Ut=null,Nt=null,se=null,He=null,Te=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],x=null,_=!1,g=null,p=null,M=null,E=null,v=null,O=null,R=null,P=new bt(0,0,0),N=0,S=!1,y=null,D=null,J=null,Z=null,W=null,j=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,tt=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(H)[1]),q=tt>=1):H.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),q=tt>=2);let ht=null,rt={},et=i.getParameter(i.SCISSOR_BOX),at=i.getParameter(i.VIEWPORT),Et=new me().fromArray(et),it=new me().fromArray(at);function pt($,Rt,lt,xt){let Ut=new Uint8Array(4),Nt=i.createTexture();i.bindTexture($,Nt),i.texParameteri($,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri($,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let se=0;se<lt;se++)$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?i.texImage3D(Rt,0,i.RGBA,1,1,xt,0,i.RGBA,i.UNSIGNED_BYTE,Ut):i.texImage2D(Rt+se,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ut);return Nt}let ut={};ut[i.TEXTURE_2D]=pt(i.TEXTURE_2D,i.TEXTURE_2D,1),ut[i.TEXTURE_CUBE_MAP]=pt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ut[i.TEXTURE_2D_ARRAY]=pt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ut[i.TEXTURE_3D]=pt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),_t(i.DEPTH_TEST),o.setFunc(qs),Ft(!1),de(qh),_t(i.CULL_FACE),I(ei);function _t($){h[$]!==!0&&(i.enable($),h[$]=!0)}function Mt($){h[$]!==!1&&(i.disable($),h[$]=!1)}function Ct($,Rt){return u[$]!==Rt?(i.bindFramebuffer($,Rt),u[$]=Rt,$===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Rt),$===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Rt),!0):!1}function $t($,Rt){let lt=f,xt=!1;if($){lt=d.get(Rt),lt===void 0&&(lt=[],d.set(Rt,lt));let Ut=$.textures;if(lt.length!==Ut.length||lt[0]!==i.COLOR_ATTACHMENT0){for(let Nt=0,se=Ut.length;Nt<se;Nt++)lt[Nt]=i.COLOR_ATTACHMENT0+Nt;lt.length=Ut.length,xt=!0}}else lt[0]!==i.BACK&&(lt[0]=i.BACK,xt=!0);xt&&i.drawBuffers(lt)}function ee($){return x!==$?(i.useProgram($),x=$,!0):!1}let jt={[as]:i.FUNC_ADD,[md]:i.FUNC_SUBTRACT,[gd]:i.FUNC_REVERSE_SUBTRACT};jt[xd]=i.MIN,jt[_d]=i.MAX;let Kt={[vd]:i.ZERO,[yd]:i.ONE,[Md]:i.SRC_COLOR,[Fl]:i.SRC_ALPHA,[Ad]:i.SRC_ALPHA_SATURATE,[wd]:i.DST_COLOR,[bd]:i.DST_ALPHA,[Sd]:i.ONE_MINUS_SRC_COLOR,[Ol]:i.ONE_MINUS_SRC_ALPHA,[Td]:i.ONE_MINUS_DST_COLOR,[Ed]:i.ONE_MINUS_DST_ALPHA,[Rd]:i.CONSTANT_COLOR,[Cd]:i.ONE_MINUS_CONSTANT_COLOR,[Pd]:i.CONSTANT_ALPHA,[Id]:i.ONE_MINUS_CONSTANT_ALPHA};function I($,Rt,lt,xt,Ut,Nt,se,He,Te,Re){if($===ei){_===!0&&(Mt(i.BLEND),_=!1);return}if(_===!1&&(_t(i.BLEND),_=!0),$!==pd){if($!==g||Re!==S){if((p!==as||v!==as)&&(i.blendEquation(i.FUNC_ADD),p=as,v=as),Re)switch($){case Vs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fi:i.blendFunc(i.ONE,i.ONE);break;case Yh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Zh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}else switch($){case Vs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fi:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Yh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Zh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}M=null,E=null,O=null,R=null,P.set(0,0,0),N=0,g=$,S=Re}return}Ut=Ut||Rt,Nt=Nt||lt,se=se||xt,(Rt!==p||Ut!==v)&&(i.blendEquationSeparate(jt[Rt],jt[Ut]),p=Rt,v=Ut),(lt!==M||xt!==E||Nt!==O||se!==R)&&(i.blendFuncSeparate(Kt[lt],Kt[xt],Kt[Nt],Kt[se]),M=lt,E=xt,O=Nt,R=se),(He.equals(P)===!1||Te!==N)&&(i.blendColor(He.r,He.g,He.b,Te),P.copy(He),N=Te),g=$,S=!1}function Ve($,Rt){$.side===Ze?Mt(i.CULL_FACE):_t(i.CULL_FACE);let lt=$.side===un;Rt&&(lt=!lt),Ft(lt),$.blending===Vs&&$.transparent===!1?I(ei):I($.blending,$.blendEquation,$.blendSrc,$.blendDst,$.blendEquationAlpha,$.blendSrcAlpha,$.blendDstAlpha,$.blendColor,$.blendAlpha,$.premultipliedAlpha),o.setFunc($.depthFunc),o.setTest($.depthTest),o.setMask($.depthWrite),r.setMask($.colorWrite);let xt=$.stencilWrite;a.setTest(xt),xt&&(a.setMask($.stencilWriteMask),a.setFunc($.stencilFunc,$.stencilRef,$.stencilFuncMask),a.setOp($.stencilFail,$.stencilZFail,$.stencilZPass)),Fe($.polygonOffset,$.polygonOffsetFactor,$.polygonOffsetUnits),$.alphaToCoverage===!0?_t(i.SAMPLE_ALPHA_TO_COVERAGE):Mt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ft($){y!==$&&($?i.frontFace(i.CW):i.frontFace(i.CCW),y=$)}function de($){$!==fd?(_t(i.CULL_FACE),$!==D&&($===qh?i.cullFace(i.BACK):$===dd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Mt(i.CULL_FACE),D=$}function Jt($){$!==J&&(q&&i.lineWidth($),J=$)}function Fe($,Rt,lt){$?(_t(i.POLYGON_OFFSET_FILL),(Z!==Rt||W!==lt)&&(i.polygonOffset(Rt,lt),Z=Rt,W=lt)):Mt(i.POLYGON_OFFSET_FILL)}function Yt($){$?_t(i.SCISSOR_TEST):Mt(i.SCISSOR_TEST)}function L($){$===void 0&&($=i.TEXTURE0+j-1),ht!==$&&(i.activeTexture($),ht=$)}function b($,Rt,lt){lt===void 0&&(ht===null?lt=i.TEXTURE0+j-1:lt=ht);let xt=rt[lt];xt===void 0&&(xt={type:void 0,texture:void 0},rt[lt]=xt),(xt.type!==$||xt.texture!==Rt)&&(ht!==lt&&(i.activeTexture(lt),ht=lt),i.bindTexture($,Rt||ut[$]),xt.type=$,xt.texture=Rt)}function nt(){let $=rt[ht];$!==void 0&&$.type!==void 0&&(i.bindTexture($.type,null),$.type=void 0,$.texture=void 0)}function vt(){try{i.compressedTexImage2D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function St(){try{i.compressedTexImage3D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function mt(){try{i.texSubImage2D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Wt(){try{i.texSubImage3D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function At(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Ot(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function le(){try{i.texStorage2D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function wt(){try{i.texStorage3D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function zt(){try{i.texImage2D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Zt(){try{i.texImage3D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Qt($){Et.equals($)===!1&&(i.scissor($.x,$.y,$.z,$.w),Et.copy($))}function Dt($){it.equals($)===!1&&(i.viewport($.x,$.y,$.z,$.w),it.copy($))}function ge($,Rt){let lt=c.get(Rt);lt===void 0&&(lt=new WeakMap,c.set(Rt,lt));let xt=lt.get($);xt===void 0&&(xt=i.getUniformBlockIndex(Rt,$.name),lt.set($,xt))}function re($,Rt){let xt=c.get(Rt).get($);l.get(Rt)!==xt&&(i.uniformBlockBinding(Rt,xt,$.__bindingPointIndex),l.set(Rt,xt))}function we(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ht=null,rt={},u={},d=new WeakMap,f=[],x=null,_=!1,g=null,p=null,M=null,E=null,v=null,O=null,R=null,P=new bt(0,0,0),N=0,S=!1,y=null,D=null,J=null,Z=null,W=null,Et.set(0,0,i.canvas.width,i.canvas.height),it.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:_t,disable:Mt,bindFramebuffer:Ct,drawBuffers:$t,useProgram:ee,setBlending:I,setMaterial:Ve,setFlipSided:Ft,setCullFace:de,setLineWidth:Jt,setPolygonOffset:Fe,setScissorTest:Yt,activeTexture:L,bindTexture:b,unbindTexture:nt,compressedTexImage2D:vt,compressedTexImage3D:St,texImage2D:zt,texImage3D:Zt,updateUBOMapping:ge,uniformBlockBinding:re,texStorage2D:le,texStorage3D:wt,texSubImage2D:mt,texSubImage3D:Wt,compressedTexSubImage2D:At,compressedTexSubImage3D:Ot,scissor:Qt,viewport:Dt,reset:we}}function Wu(i,t,e,n){let s=Ux(n);switch(e){case mf:return i*t;case xf:return i*t;case _f:return i*t*2;case hh:return i*t/s.components*s.byteLength;case uh:return i*t/s.components*s.byteLength;case vf:return i*t*2/s.components*s.byteLength;case fh:return i*t*2/s.components*s.byteLength;case gf:return i*t*3/s.components*s.byteLength;case yn:return i*t*4/s.components*s.byteLength;case dh:return i*t*4/s.components*s.byteLength;case Zo:case $o:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Jo:case Ko:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case $l:case Kl:return Math.max(i,16)*Math.max(t,8)/4;case Zl:case Jl:return Math.max(i,8)*Math.max(t,8)/2;case Ql:case jl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case tc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ec:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case nc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ic:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case sc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case rc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case oc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ac:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case lc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case cc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case hc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case uc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case fc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case dc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case pc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Qo:case mc:case gc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case yf:case xc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case _c:case vc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ux(i){switch(i){case xi:case ff:return{byteLength:1,components:1};case Dr:case df:case pn:return{byteLength:2,components:1};case lh:case ch:return{byteLength:2,components:4};case hs:case ah:case Xn:return{byteLength:4,components:1};case pf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Nx(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Bt,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(L,b){return f?new OffscreenCanvas(L,b):ea("canvas")}function _(L,b,nt){let vt=1,St=Yt(L);if((St.width>nt||St.height>nt)&&(vt=nt/Math.max(St.width,St.height)),vt<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let mt=Math.floor(vt*St.width),Wt=Math.floor(vt*St.height);u===void 0&&(u=x(mt,Wt));let At=b?x(mt,Wt):u;return At.width=mt,At.height=Wt,At.getContext("2d").drawImage(L,0,0,mt,Wt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+St.width+"x"+St.height+") to ("+mt+"x"+Wt+")."),At}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+St.width+"x"+St.height+")."),L;return L}function g(L){return L.generateMipmaps}function p(L){i.generateMipmap(L)}function M(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(L,b,nt,vt,St=!1){if(L!==null){if(i[L]!==void 0)return i[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let mt=b;if(b===i.RED&&(nt===i.FLOAT&&(mt=i.R32F),nt===i.HALF_FLOAT&&(mt=i.R16F),nt===i.UNSIGNED_BYTE&&(mt=i.R8)),b===i.RED_INTEGER&&(nt===i.UNSIGNED_BYTE&&(mt=i.R8UI),nt===i.UNSIGNED_SHORT&&(mt=i.R16UI),nt===i.UNSIGNED_INT&&(mt=i.R32UI),nt===i.BYTE&&(mt=i.R8I),nt===i.SHORT&&(mt=i.R16I),nt===i.INT&&(mt=i.R32I)),b===i.RG&&(nt===i.FLOAT&&(mt=i.RG32F),nt===i.HALF_FLOAT&&(mt=i.RG16F),nt===i.UNSIGNED_BYTE&&(mt=i.RG8)),b===i.RG_INTEGER&&(nt===i.UNSIGNED_BYTE&&(mt=i.RG8UI),nt===i.UNSIGNED_SHORT&&(mt=i.RG16UI),nt===i.UNSIGNED_INT&&(mt=i.RG32UI),nt===i.BYTE&&(mt=i.RG8I),nt===i.SHORT&&(mt=i.RG16I),nt===i.INT&&(mt=i.RG32I)),b===i.RGB_INTEGER&&(nt===i.UNSIGNED_BYTE&&(mt=i.RGB8UI),nt===i.UNSIGNED_SHORT&&(mt=i.RGB16UI),nt===i.UNSIGNED_INT&&(mt=i.RGB32UI),nt===i.BYTE&&(mt=i.RGB8I),nt===i.SHORT&&(mt=i.RGB16I),nt===i.INT&&(mt=i.RGB32I)),b===i.RGBA_INTEGER&&(nt===i.UNSIGNED_BYTE&&(mt=i.RGBA8UI),nt===i.UNSIGNED_SHORT&&(mt=i.RGBA16UI),nt===i.UNSIGNED_INT&&(mt=i.RGBA32UI),nt===i.BYTE&&(mt=i.RGBA8I),nt===i.SHORT&&(mt=i.RGBA16I),nt===i.INT&&(mt=i.RGBA32I)),b===i.RGB&&nt===i.UNSIGNED_INT_5_9_9_9_REV&&(mt=i.RGB9_E5),b===i.RGBA){let Wt=St?wa:Me.getTransfer(vt);nt===i.FLOAT&&(mt=i.RGBA32F),nt===i.HALF_FLOAT&&(mt=i.RGBA16F),nt===i.UNSIGNED_BYTE&&(mt=Wt===Ce?i.SRGB8_ALPHA8:i.RGBA8),nt===i.UNSIGNED_SHORT_4_4_4_4&&(mt=i.RGBA4),nt===i.UNSIGNED_SHORT_5_5_5_1&&(mt=i.RGB5_A1)}return(mt===i.R16F||mt===i.R32F||mt===i.RG16F||mt===i.RG32F||mt===i.RGBA16F||mt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),mt}function v(L,b){let nt;return L?b===null||b===hs||b===$s?nt=i.DEPTH24_STENCIL8:b===Xn?nt=i.DEPTH32F_STENCIL8:b===Dr&&(nt=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===hs||b===$s?nt=i.DEPTH_COMPONENT24:b===Xn?nt=i.DEPTH_COMPONENT32F:b===Dr&&(nt=i.DEPTH_COMPONENT16),nt}function O(L,b){return g(L)===!0||L.isFramebufferTexture&&L.minFilter!==An&&L.minFilter!==Un?Math.log2(Math.max(b.width,b.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?b.mipmaps.length:1}function R(L){let b=L.target;b.removeEventListener("dispose",R),N(b),b.isVideoTexture&&h.delete(b)}function P(L){let b=L.target;b.removeEventListener("dispose",P),y(b)}function N(L){let b=n.get(L);if(b.__webglInit===void 0)return;let nt=L.source,vt=d.get(nt);if(vt){let St=vt[b.__cacheKey];St.usedTimes--,St.usedTimes===0&&S(L),Object.keys(vt).length===0&&d.delete(nt)}n.remove(L)}function S(L){let b=n.get(L);i.deleteTexture(b.__webglTexture);let nt=L.source,vt=d.get(nt);delete vt[b.__cacheKey],o.memory.textures--}function y(L){let b=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let vt=0;vt<6;vt++){if(Array.isArray(b.__webglFramebuffer[vt]))for(let St=0;St<b.__webglFramebuffer[vt].length;St++)i.deleteFramebuffer(b.__webglFramebuffer[vt][St]);else i.deleteFramebuffer(b.__webglFramebuffer[vt]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[vt])}else{if(Array.isArray(b.__webglFramebuffer))for(let vt=0;vt<b.__webglFramebuffer.length;vt++)i.deleteFramebuffer(b.__webglFramebuffer[vt]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let vt=0;vt<b.__webglColorRenderbuffer.length;vt++)b.__webglColorRenderbuffer[vt]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[vt]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let nt=L.textures;for(let vt=0,St=nt.length;vt<St;vt++){let mt=n.get(nt[vt]);mt.__webglTexture&&(i.deleteTexture(mt.__webglTexture),o.memory.textures--),n.remove(nt[vt])}n.remove(L)}let D=0;function J(){D=0}function Z(){let L=D;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),D+=1,L}function W(L){let b=[];return b.push(L.wrapS),b.push(L.wrapT),b.push(L.wrapR||0),b.push(L.magFilter),b.push(L.minFilter),b.push(L.anisotropy),b.push(L.internalFormat),b.push(L.format),b.push(L.type),b.push(L.generateMipmaps),b.push(L.premultiplyAlpha),b.push(L.flipY),b.push(L.unpackAlignment),b.push(L.colorSpace),b.join()}function j(L,b){let nt=n.get(L);if(L.isVideoTexture&&Jt(L),L.isRenderTargetTexture===!1&&L.version>0&&nt.__version!==L.version){let vt=L.image;if(vt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(vt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{it(nt,L,b);return}}e.bindTexture(i.TEXTURE_2D,nt.__webglTexture,i.TEXTURE0+b)}function q(L,b){let nt=n.get(L);if(L.version>0&&nt.__version!==L.version){it(nt,L,b);return}e.bindTexture(i.TEXTURE_2D_ARRAY,nt.__webglTexture,i.TEXTURE0+b)}function tt(L,b){let nt=n.get(L);if(L.version>0&&nt.__version!==L.version){it(nt,L,b);return}e.bindTexture(i.TEXTURE_3D,nt.__webglTexture,i.TEXTURE0+b)}function H(L,b){let nt=n.get(L);if(L.version>0&&nt.__version!==L.version){pt(nt,L,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,nt.__webglTexture,i.TEXTURE0+b)}let ht={[Oi]:i.REPEAT,[cs]:i.CLAMP_TO_EDGE,[Yl]:i.MIRRORED_REPEAT},rt={[An]:i.NEAREST,[Fd]:i.NEAREST_MIPMAP_NEAREST,[_o]:i.NEAREST_MIPMAP_LINEAR,[Un]:i.LINEAR,[Qa]:i.LINEAR_MIPMAP_NEAREST,[Tn]:i.LINEAR_MIPMAP_LINEAR},et={[zd]:i.NEVER,[Xd]:i.ALWAYS,[Hd]:i.LESS,[Mf]:i.LEQUAL,[kd]:i.EQUAL,[Wd]:i.GEQUAL,[Vd]:i.GREATER,[Gd]:i.NOTEQUAL};function at(L,b){if(b.type===Xn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Un||b.magFilter===Qa||b.magFilter===_o||b.magFilter===Tn||b.minFilter===Un||b.minFilter===Qa||b.minFilter===_o||b.minFilter===Tn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,ht[b.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,ht[b.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,ht[b.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,rt[b.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,rt[b.minFilter]),b.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,et[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===An||b.minFilter!==_o&&b.minFilter!==Tn||b.type===Xn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let nt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,nt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Et(L,b){let nt=!1;L.__webglInit===void 0&&(L.__webglInit=!0,b.addEventListener("dispose",R));let vt=b.source,St=d.get(vt);St===void 0&&(St={},d.set(vt,St));let mt=W(b);if(mt!==L.__cacheKey){St[mt]===void 0&&(St[mt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,nt=!0),St[mt].usedTimes++;let Wt=St[L.__cacheKey];Wt!==void 0&&(St[L.__cacheKey].usedTimes--,Wt.usedTimes===0&&S(b)),L.__cacheKey=mt,L.__webglTexture=St[mt].texture}return nt}function it(L,b,nt){let vt=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(vt=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(vt=i.TEXTURE_3D);let St=Et(L,b),mt=b.source;e.bindTexture(vt,L.__webglTexture,i.TEXTURE0+nt);let Wt=n.get(mt);if(mt.version!==Wt.__version||St===!0){e.activeTexture(i.TEXTURE0+nt);let At=Me.getPrimaries(Me.workingColorSpace),Ot=b.colorSpace===Li?null:Me.getPrimaries(b.colorSpace),le=b.colorSpace===Li||At===Ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,le);let wt=_(b.image,!1,s.maxTextureSize);wt=Fe(b,wt);let zt=r.convert(b.format,b.colorSpace),Zt=r.convert(b.type),Qt=E(b.internalFormat,zt,Zt,b.colorSpace,b.isVideoTexture);at(vt,b);let Dt,ge=b.mipmaps,re=b.isVideoTexture!==!0,we=Wt.__version===void 0||St===!0,$=mt.dataReady,Rt=O(b,wt);if(b.isDepthTexture)Qt=v(b.format===Js,b.type),we&&(re?e.texStorage2D(i.TEXTURE_2D,1,Qt,wt.width,wt.height):e.texImage2D(i.TEXTURE_2D,0,Qt,wt.width,wt.height,0,zt,Zt,null));else if(b.isDataTexture)if(ge.length>0){re&&we&&e.texStorage2D(i.TEXTURE_2D,Rt,Qt,ge[0].width,ge[0].height);for(let lt=0,xt=ge.length;lt<xt;lt++)Dt=ge[lt],re?$&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,Dt.width,Dt.height,zt,Zt,Dt.data):e.texImage2D(i.TEXTURE_2D,lt,Qt,Dt.width,Dt.height,0,zt,Zt,Dt.data);b.generateMipmaps=!1}else re?(we&&e.texStorage2D(i.TEXTURE_2D,Rt,Qt,wt.width,wt.height),$&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,wt.width,wt.height,zt,Zt,wt.data)):e.texImage2D(i.TEXTURE_2D,0,Qt,wt.width,wt.height,0,zt,Zt,wt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){re&&we&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Rt,Qt,ge[0].width,ge[0].height,wt.depth);for(let lt=0,xt=ge.length;lt<xt;lt++)if(Dt=ge[lt],b.format!==yn)if(zt!==null)if(re){if($)if(b.layerUpdates.size>0){let Ut=Wu(Dt.width,Dt.height,b.format,b.type);for(let Nt of b.layerUpdates){let se=Dt.data.subarray(Nt*Ut/Dt.data.BYTES_PER_ELEMENT,(Nt+1)*Ut/Dt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,Nt,Dt.width,Dt.height,1,zt,se)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,0,Dt.width,Dt.height,wt.depth,zt,Dt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,lt,Qt,Dt.width,Dt.height,wt.depth,0,Dt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else re?$&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,0,Dt.width,Dt.height,wt.depth,zt,Zt,Dt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,lt,Qt,Dt.width,Dt.height,wt.depth,0,zt,Zt,Dt.data)}else{re&&we&&e.texStorage2D(i.TEXTURE_2D,Rt,Qt,ge[0].width,ge[0].height);for(let lt=0,xt=ge.length;lt<xt;lt++)Dt=ge[lt],b.format!==yn?zt!==null?re?$&&e.compressedTexSubImage2D(i.TEXTURE_2D,lt,0,0,Dt.width,Dt.height,zt,Dt.data):e.compressedTexImage2D(i.TEXTURE_2D,lt,Qt,Dt.width,Dt.height,0,Dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):re?$&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,Dt.width,Dt.height,zt,Zt,Dt.data):e.texImage2D(i.TEXTURE_2D,lt,Qt,Dt.width,Dt.height,0,zt,Zt,Dt.data)}else if(b.isDataArrayTexture)if(re){if(we&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Rt,Qt,wt.width,wt.height,wt.depth),$)if(b.layerUpdates.size>0){let lt=Wu(wt.width,wt.height,b.format,b.type);for(let xt of b.layerUpdates){let Ut=wt.data.subarray(xt*lt/wt.data.BYTES_PER_ELEMENT,(xt+1)*lt/wt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,xt,wt.width,wt.height,1,zt,Zt,Ut)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,wt.width,wt.height,wt.depth,zt,Zt,wt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Qt,wt.width,wt.height,wt.depth,0,zt,Zt,wt.data);else if(b.isData3DTexture)re?(we&&e.texStorage3D(i.TEXTURE_3D,Rt,Qt,wt.width,wt.height,wt.depth),$&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,wt.width,wt.height,wt.depth,zt,Zt,wt.data)):e.texImage3D(i.TEXTURE_3D,0,Qt,wt.width,wt.height,wt.depth,0,zt,Zt,wt.data);else if(b.isFramebufferTexture){if(we)if(re)e.texStorage2D(i.TEXTURE_2D,Rt,Qt,wt.width,wt.height);else{let lt=wt.width,xt=wt.height;for(let Ut=0;Ut<Rt;Ut++)e.texImage2D(i.TEXTURE_2D,Ut,Qt,lt,xt,0,zt,Zt,null),lt>>=1,xt>>=1}}else if(ge.length>0){if(re&&we){let lt=Yt(ge[0]);e.texStorage2D(i.TEXTURE_2D,Rt,Qt,lt.width,lt.height)}for(let lt=0,xt=ge.length;lt<xt;lt++)Dt=ge[lt],re?$&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,zt,Zt,Dt):e.texImage2D(i.TEXTURE_2D,lt,Qt,zt,Zt,Dt);b.generateMipmaps=!1}else if(re){if(we){let lt=Yt(wt);e.texStorage2D(i.TEXTURE_2D,Rt,Qt,lt.width,lt.height)}$&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,zt,Zt,wt)}else e.texImage2D(i.TEXTURE_2D,0,Qt,zt,Zt,wt);g(b)&&p(vt),Wt.__version=mt.version,b.onUpdate&&b.onUpdate(b)}L.__version=b.version}function pt(L,b,nt){if(b.image.length!==6)return;let vt=Et(L,b),St=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+nt);let mt=n.get(St);if(St.version!==mt.__version||vt===!0){e.activeTexture(i.TEXTURE0+nt);let Wt=Me.getPrimaries(Me.workingColorSpace),At=b.colorSpace===Li?null:Me.getPrimaries(b.colorSpace),Ot=b.colorSpace===Li||Wt===At?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot);let le=b.isCompressedTexture||b.image[0].isCompressedTexture,wt=b.image[0]&&b.image[0].isDataTexture,zt=[];for(let xt=0;xt<6;xt++)!le&&!wt?zt[xt]=_(b.image[xt],!0,s.maxCubemapSize):zt[xt]=wt?b.image[xt].image:b.image[xt],zt[xt]=Fe(b,zt[xt]);let Zt=zt[0],Qt=r.convert(b.format,b.colorSpace),Dt=r.convert(b.type),ge=E(b.internalFormat,Qt,Dt,b.colorSpace),re=b.isVideoTexture!==!0,we=mt.__version===void 0||vt===!0,$=St.dataReady,Rt=O(b,Zt);at(i.TEXTURE_CUBE_MAP,b);let lt;if(le){re&&we&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Rt,ge,Zt.width,Zt.height);for(let xt=0;xt<6;xt++){lt=zt[xt].mipmaps;for(let Ut=0;Ut<lt.length;Ut++){let Nt=lt[Ut];b.format!==yn?Qt!==null?re?$&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Ut,0,0,Nt.width,Nt.height,Qt,Nt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Ut,ge,Nt.width,Nt.height,0,Nt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):re?$&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Ut,0,0,Nt.width,Nt.height,Qt,Dt,Nt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Ut,ge,Nt.width,Nt.height,0,Qt,Dt,Nt.data)}}}else{if(lt=b.mipmaps,re&&we){lt.length>0&&Rt++;let xt=Yt(zt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Rt,ge,xt.width,xt.height)}for(let xt=0;xt<6;xt++)if(wt){re?$&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,zt[xt].width,zt[xt].height,Qt,Dt,zt[xt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,ge,zt[xt].width,zt[xt].height,0,Qt,Dt,zt[xt].data);for(let Ut=0;Ut<lt.length;Ut++){let se=lt[Ut].image[xt].image;re?$&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Ut+1,0,0,se.width,se.height,Qt,Dt,se.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Ut+1,ge,se.width,se.height,0,Qt,Dt,se.data)}}else{re?$&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,Qt,Dt,zt[xt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,ge,Qt,Dt,zt[xt]);for(let Ut=0;Ut<lt.length;Ut++){let Nt=lt[Ut];re?$&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Ut+1,0,0,Qt,Dt,Nt.image[xt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Ut+1,ge,Qt,Dt,Nt.image[xt])}}}g(b)&&p(i.TEXTURE_CUBE_MAP),mt.__version=St.version,b.onUpdate&&b.onUpdate(b)}L.__version=b.version}function ut(L,b,nt,vt,St,mt){let Wt=r.convert(nt.format,nt.colorSpace),At=r.convert(nt.type),Ot=E(nt.internalFormat,Wt,At,nt.colorSpace),le=n.get(b),wt=n.get(nt);if(wt.__renderTarget=b,!le.__hasExternalTextures){let zt=Math.max(1,b.width>>mt),Zt=Math.max(1,b.height>>mt);St===i.TEXTURE_3D||St===i.TEXTURE_2D_ARRAY?e.texImage3D(St,mt,Ot,zt,Zt,b.depth,0,Wt,At,null):e.texImage2D(St,mt,Ot,zt,Zt,0,Wt,At,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),de(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,vt,St,wt.__webglTexture,0,Ft(b)):(St===i.TEXTURE_2D||St>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&St<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,vt,St,wt.__webglTexture,mt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function _t(L,b,nt){if(i.bindRenderbuffer(i.RENDERBUFFER,L),b.depthBuffer){let vt=b.depthTexture,St=vt&&vt.isDepthTexture?vt.type:null,mt=v(b.stencilBuffer,St),Wt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=Ft(b);de(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,At,mt,b.width,b.height):nt?i.renderbufferStorageMultisample(i.RENDERBUFFER,At,mt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,mt,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Wt,i.RENDERBUFFER,L)}else{let vt=b.textures;for(let St=0;St<vt.length;St++){let mt=vt[St],Wt=r.convert(mt.format,mt.colorSpace),At=r.convert(mt.type),Ot=E(mt.internalFormat,Wt,At,mt.colorSpace),le=Ft(b);nt&&de(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,le,Ot,b.width,b.height):de(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,le,Ot,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Ot,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Mt(L,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let vt=n.get(b.depthTexture);vt.__renderTarget=b,(!vt.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),j(b.depthTexture,0);let St=vt.__webglTexture,mt=Ft(b);if(b.depthTexture.format===Gs)de(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,St,0,mt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,St,0);else if(b.depthTexture.format===Js)de(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,St,0,mt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,St,0);else throw new Error("Unknown depthTexture format")}function Ct(L){let b=n.get(L),nt=L.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==L.depthTexture){let vt=L.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),vt){let St=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,vt.removeEventListener("dispose",St)};vt.addEventListener("dispose",St),b.__depthDisposeCallback=St}b.__boundDepthTexture=vt}if(L.depthTexture&&!b.__autoAllocateDepthBuffer){if(nt)throw new Error("target.depthTexture not supported in Cube render targets");Mt(b.__webglFramebuffer,L)}else if(nt){b.__webglDepthbuffer=[];for(let vt=0;vt<6;vt++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[vt]),b.__webglDepthbuffer[vt]===void 0)b.__webglDepthbuffer[vt]=i.createRenderbuffer(),_t(b.__webglDepthbuffer[vt],L,!1);else{let St=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=b.__webglDepthbuffer[vt];i.bindRenderbuffer(i.RENDERBUFFER,mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,St,i.RENDERBUFFER,mt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),_t(b.__webglDepthbuffer,L,!1);else{let vt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,St),i.framebufferRenderbuffer(i.FRAMEBUFFER,vt,i.RENDERBUFFER,St)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function $t(L,b,nt){let vt=n.get(L);b!==void 0&&ut(vt.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),nt!==void 0&&Ct(L)}function ee(L){let b=L.texture,nt=n.get(L),vt=n.get(b);L.addEventListener("dispose",P);let St=L.textures,mt=L.isWebGLCubeRenderTarget===!0,Wt=St.length>1;if(Wt||(vt.__webglTexture===void 0&&(vt.__webglTexture=i.createTexture()),vt.__version=b.version,o.memory.textures++),mt){nt.__webglFramebuffer=[];for(let At=0;At<6;At++)if(b.mipmaps&&b.mipmaps.length>0){nt.__webglFramebuffer[At]=[];for(let Ot=0;Ot<b.mipmaps.length;Ot++)nt.__webglFramebuffer[At][Ot]=i.createFramebuffer()}else nt.__webglFramebuffer[At]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){nt.__webglFramebuffer=[];for(let At=0;At<b.mipmaps.length;At++)nt.__webglFramebuffer[At]=i.createFramebuffer()}else nt.__webglFramebuffer=i.createFramebuffer();if(Wt)for(let At=0,Ot=St.length;At<Ot;At++){let le=n.get(St[At]);le.__webglTexture===void 0&&(le.__webglTexture=i.createTexture(),o.memory.textures++)}if(L.samples>0&&de(L)===!1){nt.__webglMultisampledFramebuffer=i.createFramebuffer(),nt.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,nt.__webglMultisampledFramebuffer);for(let At=0;At<St.length;At++){let Ot=St[At];nt.__webglColorRenderbuffer[At]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,nt.__webglColorRenderbuffer[At]);let le=r.convert(Ot.format,Ot.colorSpace),wt=r.convert(Ot.type),zt=E(Ot.internalFormat,le,wt,Ot.colorSpace,L.isXRRenderTarget===!0),Zt=Ft(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,Zt,zt,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,nt.__webglColorRenderbuffer[At])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(nt.__webglDepthRenderbuffer=i.createRenderbuffer(),_t(nt.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(mt){e.bindTexture(i.TEXTURE_CUBE_MAP,vt.__webglTexture),at(i.TEXTURE_CUBE_MAP,b);for(let At=0;At<6;At++)if(b.mipmaps&&b.mipmaps.length>0)for(let Ot=0;Ot<b.mipmaps.length;Ot++)ut(nt.__webglFramebuffer[At][Ot],L,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Ot);else ut(nt.__webglFramebuffer[At],L,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0);g(b)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Wt){for(let At=0,Ot=St.length;At<Ot;At++){let le=St[At],wt=n.get(le);e.bindTexture(i.TEXTURE_2D,wt.__webglTexture),at(i.TEXTURE_2D,le),ut(nt.__webglFramebuffer,L,le,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,0),g(le)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let At=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(At=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(At,vt.__webglTexture),at(At,b),b.mipmaps&&b.mipmaps.length>0)for(let Ot=0;Ot<b.mipmaps.length;Ot++)ut(nt.__webglFramebuffer[Ot],L,b,i.COLOR_ATTACHMENT0,At,Ot);else ut(nt.__webglFramebuffer,L,b,i.COLOR_ATTACHMENT0,At,0);g(b)&&p(At),e.unbindTexture()}L.depthBuffer&&Ct(L)}function jt(L){let b=L.textures;for(let nt=0,vt=b.length;nt<vt;nt++){let St=b[nt];if(g(St)){let mt=M(L),Wt=n.get(St).__webglTexture;e.bindTexture(mt,Wt),p(mt),e.unbindTexture()}}}let Kt=[],I=[];function Ve(L){if(L.samples>0){if(de(L)===!1){let b=L.textures,nt=L.width,vt=L.height,St=i.COLOR_BUFFER_BIT,mt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Wt=n.get(L),At=b.length>1;if(At)for(let Ot=0;Ot<b.length;Ot++)e.bindFramebuffer(i.FRAMEBUFFER,Wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Wt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Wt.__webglFramebuffer);for(let Ot=0;Ot<b.length;Ot++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(St|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(St|=i.STENCIL_BUFFER_BIT)),At){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Wt.__webglColorRenderbuffer[Ot]);let le=n.get(b[Ot]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,le,0)}i.blitFramebuffer(0,0,nt,vt,0,0,nt,vt,St,i.NEAREST),l===!0&&(Kt.length=0,I.length=0,Kt.push(i.COLOR_ATTACHMENT0+Ot),L.depthBuffer&&L.resolveDepthBuffer===!1&&(Kt.push(mt),I.push(mt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,I)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Kt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),At)for(let Ot=0;Ot<b.length;Ot++){e.bindFramebuffer(i.FRAMEBUFFER,Wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.RENDERBUFFER,Wt.__webglColorRenderbuffer[Ot]);let le=n.get(b[Ot]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.TEXTURE_2D,le,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Wt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){let b=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function Ft(L){return Math.min(s.maxSamples,L.samples)}function de(L){let b=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Jt(L){let b=o.render.frame;h.get(L)!==b&&(h.set(L,b),L.update())}function Fe(L,b){let nt=L.colorSpace,vt=L.format,St=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||nt!==rr&&nt!==Li&&(Me.getTransfer(nt)===Ce?(vt!==yn||St!==xi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",nt)),b}function Yt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=Z,this.resetTextureUnits=J,this.setTexture2D=j,this.setTexture2DArray=q,this.setTexture3D=tt,this.setTextureCube=H,this.rebindTextures=$t,this.setupRenderTarget=ee,this.updateRenderTargetMipmap=jt,this.updateMultisampleRenderTarget=Ve,this.setupDepthRenderbuffer=Ct,this.setupFrameBufferTexture=ut,this.useMultisampledRTT=de}function Fx(i,t){function e(n,s=Li){let r,o=Me.getTransfer(s);if(n===xi)return i.UNSIGNED_BYTE;if(n===lh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ch)return i.UNSIGNED_SHORT_5_5_5_1;if(n===pf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ff)return i.BYTE;if(n===df)return i.SHORT;if(n===Dr)return i.UNSIGNED_SHORT;if(n===ah)return i.INT;if(n===hs)return i.UNSIGNED_INT;if(n===Xn)return i.FLOAT;if(n===pn)return i.HALF_FLOAT;if(n===mf)return i.ALPHA;if(n===gf)return i.RGB;if(n===yn)return i.RGBA;if(n===xf)return i.LUMINANCE;if(n===_f)return i.LUMINANCE_ALPHA;if(n===Gs)return i.DEPTH_COMPONENT;if(n===Js)return i.DEPTH_STENCIL;if(n===hh)return i.RED;if(n===uh)return i.RED_INTEGER;if(n===vf)return i.RG;if(n===fh)return i.RG_INTEGER;if(n===dh)return i.RGBA_INTEGER;if(n===Zo||n===$o||n===Jo||n===Ko)if(o===Ce)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Zo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===$o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Jo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Zo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===$o)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Jo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ko)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Zl||n===$l||n===Jl||n===Kl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Zl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===$l)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Jl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Kl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ql||n===jl||n===tc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ql||n===jl)return o===Ce?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===tc)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ec||n===nc||n===ic||n===sc||n===rc||n===oc||n===ac||n===lc||n===cc||n===hc||n===uc||n===fc||n===dc||n===pc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ec)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===nc)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ic)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===sc)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===rc)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===oc)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ac)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===lc)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===cc)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===hc)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===uc)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===fc)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===dc)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===pc)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Qo||n===mc||n===gc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Qo)return o===Ce?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===mc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===gc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===yf||n===xc||n===_c||n===vc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Qo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===xc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===_c)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===vc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===$s?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Dc=class extends hn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Ge=class extends en{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ox={type:"move"},Lr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ge,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ge,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ge,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let g=e.getJointPose(_,n),p=this._getHandJoint(c,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,x=.005;c.inputState.pinching&&d>f+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ox)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ge;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Bx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,zx=`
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

}`,Uc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new Mn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ze({vertexShader:Bx,fragmentShader:zx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ue(new Rn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Nc=class extends Bi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,x=null,_=new Uc,g=e.getContextAttributes(),p=null,M=null,E=[],v=[],O=new Bt,R=null,P=new hn;P.viewport=new me;let N=new hn;N.viewport=new me;let S=[P,N],y=new Dc,D=null,J=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(it){let pt=E[it];return pt===void 0&&(pt=new Lr,E[it]=pt),pt.getTargetRaySpace()},this.getControllerGrip=function(it){let pt=E[it];return pt===void 0&&(pt=new Lr,E[it]=pt),pt.getGripSpace()},this.getHand=function(it){let pt=E[it];return pt===void 0&&(pt=new Lr,E[it]=pt),pt.getHandSpace()};function Z(it){let pt=v.indexOf(it.inputSource);if(pt===-1)return;let ut=E[pt];ut!==void 0&&(ut.update(it.inputSource,it.frame,c||o),ut.dispatchEvent({type:it.type,data:it.inputSource}))}function W(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",j);for(let it=0;it<E.length;it++){let pt=v[it];pt!==null&&(v[it]=null,E[it].disconnect(pt))}D=null,J=null,_.reset(),t.setRenderTarget(p),f=null,d=null,u=null,s=null,M=null,Et.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(O.width,O.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(it){r=it,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(it){a=it,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(it){c=it},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(it){if(s=it,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",W),s.addEventListener("inputsourceschange",j),g.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(O),s.renderState.layers===void 0){let pt={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,pt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new tn(f.framebufferWidth,f.framebufferHeight,{format:yn,type:xi,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let pt=null,ut=null,_t=null;g.depth&&(_t=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,pt=g.stencil?Js:Gs,ut=g.stencil?$s:hs);let Mt={colorFormat:e.RGBA8,depthFormat:_t,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(Mt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new tn(d.textureWidth,d.textureHeight,{format:yn,type:xi,depthTexture:new ca(d.textureWidth,d.textureHeight,ut,void 0,void 0,void 0,void 0,void 0,void 0,pt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Et.setContext(s),Et.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function j(it){for(let pt=0;pt<it.removed.length;pt++){let ut=it.removed[pt],_t=v.indexOf(ut);_t>=0&&(v[_t]=null,E[_t].disconnect(ut))}for(let pt=0;pt<it.added.length;pt++){let ut=it.added[pt],_t=v.indexOf(ut);if(_t===-1){for(let Ct=0;Ct<E.length;Ct++)if(Ct>=v.length){v.push(ut),_t=Ct;break}else if(v[Ct]===null){v[Ct]=ut,_t=Ct;break}if(_t===-1)break}let Mt=E[_t];Mt&&Mt.connect(ut)}}let q=new U,tt=new U;function H(it,pt,ut){q.setFromMatrixPosition(pt.matrixWorld),tt.setFromMatrixPosition(ut.matrixWorld);let _t=q.distanceTo(tt),Mt=pt.projectionMatrix.elements,Ct=ut.projectionMatrix.elements,$t=Mt[14]/(Mt[10]-1),ee=Mt[14]/(Mt[10]+1),jt=(Mt[9]+1)/Mt[5],Kt=(Mt[9]-1)/Mt[5],I=(Mt[8]-1)/Mt[0],Ve=(Ct[8]+1)/Ct[0],Ft=$t*I,de=$t*Ve,Jt=_t/(-I+Ve),Fe=Jt*-I;if(pt.matrixWorld.decompose(it.position,it.quaternion,it.scale),it.translateX(Fe),it.translateZ(Jt),it.matrixWorld.compose(it.position,it.quaternion,it.scale),it.matrixWorldInverse.copy(it.matrixWorld).invert(),Mt[10]===-1)it.projectionMatrix.copy(pt.projectionMatrix),it.projectionMatrixInverse.copy(pt.projectionMatrixInverse);else{let Yt=$t+Jt,L=ee+Jt,b=Ft-Fe,nt=de+(_t-Fe),vt=jt*ee/L*Yt,St=Kt*ee/L*Yt;it.projectionMatrix.makePerspective(b,nt,vt,St,Yt,L),it.projectionMatrixInverse.copy(it.projectionMatrix).invert()}}function ht(it,pt){pt===null?it.matrixWorld.copy(it.matrix):it.matrixWorld.multiplyMatrices(pt.matrixWorld,it.matrix),it.matrixWorldInverse.copy(it.matrixWorld).invert()}this.updateCamera=function(it){if(s===null)return;let pt=it.near,ut=it.far;_.texture!==null&&(_.depthNear>0&&(pt=_.depthNear),_.depthFar>0&&(ut=_.depthFar)),y.near=N.near=P.near=pt,y.far=N.far=P.far=ut,(D!==y.near||J!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),D=y.near,J=y.far),P.layers.mask=it.layers.mask|2,N.layers.mask=it.layers.mask|4,y.layers.mask=P.layers.mask|N.layers.mask;let _t=it.parent,Mt=y.cameras;ht(y,_t);for(let Ct=0;Ct<Mt.length;Ct++)ht(Mt[Ct],_t);Mt.length===2?H(y,P,N):y.projectionMatrix.copy(P.projectionMatrix),rt(it,y,_t)};function rt(it,pt,ut){ut===null?it.matrix.copy(pt.matrixWorld):(it.matrix.copy(ut.matrixWorld),it.matrix.invert(),it.matrix.multiply(pt.matrixWorld)),it.matrix.decompose(it.position,it.quaternion,it.scale),it.updateMatrixWorld(!0),it.projectionMatrix.copy(pt.projectionMatrix),it.projectionMatrixInverse.copy(pt.projectionMatrixInverse),it.isPerspectiveCamera&&(it.fov=Sc*2*Math.atan(1/it.projectionMatrix.elements[5]),it.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(it){l=it,d!==null&&(d.fixedFoveation=it),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=it)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(y)};let et=null;function at(it,pt){if(h=pt.getViewerPose(c||o),x=pt,h!==null){let ut=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let _t=!1;ut.length!==y.cameras.length&&(y.cameras.length=0,_t=!0);for(let Ct=0;Ct<ut.length;Ct++){let $t=ut[Ct],ee=null;if(f!==null)ee=f.getViewport($t);else{let Kt=u.getViewSubImage(d,$t);ee=Kt.viewport,Ct===0&&(t.setRenderTargetTextures(M,Kt.colorTexture,d.ignoreDepthValues?void 0:Kt.depthStencilTexture),t.setRenderTarget(M))}let jt=S[Ct];jt===void 0&&(jt=new hn,jt.layers.enable(Ct),jt.viewport=new me,S[Ct]=jt),jt.matrix.fromArray($t.transform.matrix),jt.matrix.decompose(jt.position,jt.quaternion,jt.scale),jt.projectionMatrix.fromArray($t.projectionMatrix),jt.projectionMatrixInverse.copy(jt.projectionMatrix).invert(),jt.viewport.set(ee.x,ee.y,ee.width,ee.height),Ct===0&&(y.matrix.copy(jt.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),_t===!0&&y.cameras.push(jt)}let Mt=s.enabledFeatures;if(Mt&&Mt.includes("depth-sensing")){let Ct=u.getDepthInformation(ut[0]);Ct&&Ct.isValid&&Ct.texture&&_.init(t,Ct,s.renderState)}}for(let ut=0;ut<E.length;ut++){let _t=v[ut],Mt=E[ut];_t!==null&&Mt!==void 0&&Mt.update(_t,pt,c||o)}et&&et(it,pt),pt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:pt}),x=null}let Et=new wf;Et.setAnimationLoop(at),this.setAnimationLoop=function(it){et=it},this.dispose=function(){}}},rs=new qn,Hx=new fe;function kx(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Ef(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,M,E,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,v)):p.isMeshMatcapMaterial?(r(g,p),x(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),_(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,M,E):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===un&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===un&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let M=t.get(p),E=M.envMap,v=M.envMapRotation;E&&(g.envMap.value=E,rs.copy(v),rs.x*=-1,rs.y*=-1,rs.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(rs.y*=-1,rs.z*=-1),g.envMapRotation.value.setFromMatrix4(Hx.makeRotationFromEuler(rs)),g.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,M,E){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*M,g.scale.value=E*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,M){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===un&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){let M=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Vx(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,E){let v=E.program;n.uniformBlockBinding(M,v)}function c(M,E){let v=s[M.id];v===void 0&&(x(M),v=h(M),s[M.id]=v,M.addEventListener("dispose",g));let O=E.program;n.updateUBOMapping(M,O);let R=t.render.frame;r[M.id]!==R&&(d(M),r[M.id]=R)}function h(M){let E=u();M.__bindingPointIndex=E;let v=i.createBuffer(),O=M.__size,R=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,O,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,E,v),v}function u(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){let E=s[M.id],v=M.uniforms,O=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let R=0,P=v.length;R<P;R++){let N=Array.isArray(v[R])?v[R]:[v[R]];for(let S=0,y=N.length;S<y;S++){let D=N[S];if(f(D,R,S,O)===!0){let J=D.__offset,Z=Array.isArray(D.value)?D.value:[D.value],W=0;for(let j=0;j<Z.length;j++){let q=Z[j],tt=_(q);typeof q=="number"||typeof q=="boolean"?(D.__data[0]=q,i.bufferSubData(i.UNIFORM_BUFFER,J+W,D.__data)):q.isMatrix3?(D.__data[0]=q.elements[0],D.__data[1]=q.elements[1],D.__data[2]=q.elements[2],D.__data[3]=0,D.__data[4]=q.elements[3],D.__data[5]=q.elements[4],D.__data[6]=q.elements[5],D.__data[7]=0,D.__data[8]=q.elements[6],D.__data[9]=q.elements[7],D.__data[10]=q.elements[8],D.__data[11]=0):(q.toArray(D.__data,W),W+=tt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,J,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(M,E,v,O){let R=M.value,P=E+"_"+v;if(O[P]===void 0)return typeof R=="number"||typeof R=="boolean"?O[P]=R:O[P]=R.clone(),!0;{let N=O[P];if(typeof R=="number"||typeof R=="boolean"){if(N!==R)return O[P]=R,!0}else if(N.equals(R)===!1)return N.copy(R),!0}return!1}function x(M){let E=M.uniforms,v=0,O=16;for(let P=0,N=E.length;P<N;P++){let S=Array.isArray(E[P])?E[P]:[E[P]];for(let y=0,D=S.length;y<D;y++){let J=S[y],Z=Array.isArray(J.value)?J.value:[J.value];for(let W=0,j=Z.length;W<j;W++){let q=Z[W],tt=_(q),H=v%O,ht=H%tt.boundary,rt=H+ht;v+=ht,rt!==0&&O-rt<tt.storage&&(v+=O-rt),J.__data=new Float32Array(tt.storage/Float32Array.BYTES_PER_ELEMENT),J.__offset=v,v+=tt.storage}}}let R=v%O;return R>0&&(v+=O-R),M.__size=v,M.__cache={},this}function _(M){let E={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(E.boundary=4,E.storage=4):M.isVector2?(E.boundary=8,E.storage=8):M.isVector3||M.isColor?(E.boundary=16,E.storage=12):M.isVector4?(E.boundary=16,E.storage=16):M.isMatrix3?(E.boundary=48,E.storage=48):M.isMatrix4?(E.boundary=64,E.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),E}function g(M){let E=M.target;E.removeEventListener("dispose",g);let v=o.indexOf(E.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function p(){for(let M in s)i.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var ha=class{constructor(t={}){let{canvas:e=Yd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let x=new Uint32Array(4),_=new Int32Array(4),g=null,p=null,M=[],E=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=rn,this.toneMapping=Ui,this.toneMappingExposure=1;let v=this,O=!1,R=0,P=0,N=null,S=-1,y=null,D=new me,J=new me,Z=null,W=new bt(0),j=0,q=e.width,tt=e.height,H=1,ht=null,rt=null,et=new me(0,0,q,tt),at=new me(0,0,q,tt),Et=!1,it=new Br,pt=!1,ut=!1,_t=new fe,Mt=new fe,Ct=new U,$t=new me,ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},jt=!1;function Kt(){return N===null?H:1}let I=n;function Ve(w,B){return e.getContext(w,B)}try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${jc}`),e.addEventListener("webglcontextlost",xt,!1),e.addEventListener("webglcontextrestored",Ut,!1),e.addEventListener("webglcontextcreationerror",Nt,!1),I===null){let B="webgl2";if(I=Ve(B,w),I===null)throw Ve(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Ft,de,Jt,Fe,Yt,L,b,nt,vt,St,mt,Wt,At,Ot,le,wt,zt,Zt,Qt,Dt,ge,re,we,$;function Rt(){Ft=new sg(I),Ft.init(),re=new Fx(I,Ft),de=new Q0(I,Ft,t,re),Jt=new Dx(I,Ft),de.reverseDepthBuffer&&d&&Jt.buffers.depth.setReversed(!0),Fe=new ag(I),Yt=new yx,L=new Nx(I,Ft,Jt,Yt,de,re,Fe),b=new tg(v),nt=new ig(v),vt=new pp(I),we=new J0(I,vt),St=new rg(I,vt,Fe,we),mt=new cg(I,St,vt,Fe),Qt=new lg(I,de,L),wt=new j0(Yt),Wt=new vx(v,b,nt,Ft,de,we,wt),At=new kx(v,Yt),Ot=new Sx,le=new Rx(Ft),Zt=new $0(v,b,nt,Jt,mt,f,l),zt=new Ix(v,mt,de),$=new Vx(I,Fe,de,Jt),Dt=new K0(I,Ft,Fe),ge=new og(I,Ft,Fe),Fe.programs=Wt.programs,v.capabilities=de,v.extensions=Ft,v.properties=Yt,v.renderLists=Ot,v.shadowMap=zt,v.state=Jt,v.info=Fe}Rt();let lt=new Nc(v,I);this.xr=lt,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let w=Ft.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Ft.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(w){w!==void 0&&(H=w,this.setSize(q,tt,!1))},this.getSize=function(w){return w.set(q,tt)},this.setSize=function(w,B,st=!0){if(lt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=w,tt=B,e.width=Math.floor(w*H),e.height=Math.floor(B*H),st===!0&&(e.style.width=w+"px",e.style.height=B+"px"),this.setViewport(0,0,w,B)},this.getDrawingBufferSize=function(w){return w.set(q*H,tt*H).floor()},this.setDrawingBufferSize=function(w,B,st){q=w,tt=B,H=st,e.width=Math.floor(w*st),e.height=Math.floor(B*st),this.setViewport(0,0,w,B)},this.getCurrentViewport=function(w){return w.copy(D)},this.getViewport=function(w){return w.copy(et)},this.setViewport=function(w,B,st,ot){w.isVector4?et.set(w.x,w.y,w.z,w.w):et.set(w,B,st,ot),Jt.viewport(D.copy(et).multiplyScalar(H).round())},this.getScissor=function(w){return w.copy(at)},this.setScissor=function(w,B,st,ot){w.isVector4?at.set(w.x,w.y,w.z,w.w):at.set(w,B,st,ot),Jt.scissor(J.copy(at).multiplyScalar(H).round())},this.getScissorTest=function(){return Et},this.setScissorTest=function(w){Jt.setScissorTest(Et=w)},this.setOpaqueSort=function(w){ht=w},this.setTransparentSort=function(w){rt=w},this.getClearColor=function(w){return w.copy(Zt.getClearColor())},this.setClearColor=function(){Zt.setClearColor.apply(Zt,arguments)},this.getClearAlpha=function(){return Zt.getClearAlpha()},this.setClearAlpha=function(){Zt.setClearAlpha.apply(Zt,arguments)},this.clear=function(w=!0,B=!0,st=!0){let ot=0;if(w){let Q=!1;if(N!==null){let Tt=N.texture.format;Q=Tt===dh||Tt===fh||Tt===uh}if(Q){let Tt=N.texture.type,It=Tt===xi||Tt===hs||Tt===Dr||Tt===$s||Tt===lh||Tt===ch,Vt=Zt.getClearColor(),Ht=Zt.getClearAlpha(),te=Vt.r,qt=Vt.g,kt=Vt.b;It?(x[0]=te,x[1]=qt,x[2]=kt,x[3]=Ht,I.clearBufferuiv(I.COLOR,0,x)):(_[0]=te,_[1]=qt,_[2]=kt,_[3]=Ht,I.clearBufferiv(I.COLOR,0,_))}else ot|=I.COLOR_BUFFER_BIT}B&&(ot|=I.DEPTH_BUFFER_BIT),st&&(ot|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(ot)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",xt,!1),e.removeEventListener("webglcontextrestored",Ut,!1),e.removeEventListener("webglcontextcreationerror",Nt,!1),Ot.dispose(),le.dispose(),Yt.dispose(),b.dispose(),nt.dispose(),mt.dispose(),we.dispose(),$.dispose(),Wt.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",xs),lt.removeEventListener("sessionend",pr),gn.stop()};function xt(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),O=!0}function Ut(){console.log("THREE.WebGLRenderer: Context Restored."),O=!1;let w=Fe.autoReset,B=zt.enabled,st=zt.autoUpdate,ot=zt.needsUpdate,Q=zt.type;Rt(),Fe.autoReset=w,zt.enabled=B,zt.autoUpdate=st,zt.needsUpdate=ot,zt.type=Q}function Nt(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function se(w){let B=w.target;B.removeEventListener("dispose",se),He(B)}function He(w){Te(w),Yt.remove(w)}function Te(w){let B=Yt.get(w).programs;B!==void 0&&(B.forEach(function(st){Wt.releaseProgram(st)}),w.isShaderMaterial&&Wt.releaseShaderCache(w))}this.renderBufferDirect=function(w,B,st,ot,Q,Tt){B===null&&(B=ee);let It=Q.isMesh&&Q.matrixWorld.determinant()<0,Vt=mr(w,B,st,ot,Q);Jt.setMaterial(ot,It);let Ht=st.index,te=1;if(ot.wireframe===!0){if(Ht=St.getWireframeAttribute(st),Ht===void 0)return;te=2}let qt=st.drawRange,kt=st.attributes.position,xe=qt.start*te,Ie=(qt.start+qt.count)*te;Tt!==null&&(xe=Math.max(xe,Tt.start*te),Ie=Math.min(Ie,(Tt.start+Tt.count)*te)),Ht!==null?(xe=Math.max(xe,0),Ie=Math.min(Ie,Ht.count)):kt!=null&&(xe=Math.max(xe,0),Ie=Math.min(Ie,kt.count));let Ue=Ie-xe;if(Ue<0||Ue===1/0)return;we.setup(Q,ot,Vt,st,Ht);let sn,Se=Dt;if(Ht!==null&&(sn=vt.get(Ht),Se=ge,Se.setIndex(sn)),Q.isMesh)ot.wireframe===!0?(Jt.setLineWidth(ot.wireframeLinewidth*Kt()),Se.setMode(I.LINES)):Se.setMode(I.TRIANGLES);else if(Q.isLine){let Xt=ot.linewidth;Xt===void 0&&(Xt=1),Jt.setLineWidth(Xt*Kt()),Q.isLineSegments?Se.setMode(I.LINES):Q.isLineLoop?Se.setMode(I.LINE_LOOP):Se.setMode(I.LINE_STRIP)}else Q.isPoints?Se.setMode(I.POINTS):Q.isSprite&&Se.setMode(I.TRIANGLES);if(Q.isBatchedMesh)if(Q._multiDrawInstances!==null)Se.renderMultiDrawInstances(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount,Q._multiDrawInstances);else if(Ft.get("WEBGL_multi_draw"))Se.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let Xt=Q._multiDrawStarts,Ln=Q._multiDrawCounts,be=Q._multiDrawCount,xn=Ht?vt.get(Ht).bytesPerElement:1,ai=Yt.get(ot).currentProgram.getUniforms();for(let an=0;an<be;an++)ai.setValue(I,"_gl_DrawID",an),Se.render(Xt[an]/xn,Ln[an])}else if(Q.isInstancedMesh)Se.renderInstances(xe,Ue,Q.count);else if(st.isInstancedBufferGeometry){let Xt=st._maxInstanceCount!==void 0?st._maxInstanceCount:1/0,Ln=Math.min(st.instanceCount,Xt);Se.renderInstances(xe,Ue,Ln)}else Se.render(xe,Ue)};function Re(w,B,st){w.transparent===!0&&w.side===Ze&&w.forceSinglePass===!1?(w.side=un,w.needsUpdate=!0,_s(w,B,st),w.side=Ni,w.needsUpdate=!0,_s(w,B,st),w.side=Ze):_s(w,B,st)}this.compile=function(w,B,st=null){st===null&&(st=w),p=le.get(st),p.init(B),E.push(p),st.traverseVisible(function(Q){Q.isLight&&Q.layers.test(B.layers)&&(p.pushLight(Q),Q.castShadow&&p.pushShadow(Q))}),w!==st&&w.traverseVisible(function(Q){Q.isLight&&Q.layers.test(B.layers)&&(p.pushLight(Q),Q.castShadow&&p.pushShadow(Q))}),p.setupLights();let ot=new Set;return w.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let Tt=Q.material;if(Tt)if(Array.isArray(Tt))for(let It=0;It<Tt.length;It++){let Vt=Tt[It];Re(Vt,st,Q),ot.add(Vt)}else Re(Tt,st,Q),ot.add(Tt)}),E.pop(),p=null,ot},this.compileAsync=function(w,B,st=null){let ot=this.compile(w,B,st);return new Promise(Q=>{function Tt(){if(ot.forEach(function(It){Yt.get(It).currentProgram.isReady()&&ot.delete(It)}),ot.size===0){Q(w);return}setTimeout(Tt,10)}Ft.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let In=null;function Jn(w){In&&In(w)}function xs(){gn.stop()}function pr(){gn.start()}let gn=new wf;gn.setAnimationLoop(Jn),typeof self<"u"&&gn.setContext(self),this.setAnimationLoop=function(w){In=w,lt.setAnimationLoop(w),w===null?gn.stop():gn.start()},lt.addEventListener("sessionstart",xs),lt.addEventListener("sessionend",pr),this.render=function(w,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(B),B=lt.getCamera()),w.isScene===!0&&w.onBeforeRender(v,w,B,N),p=le.get(w,E.length),p.init(B),E.push(p),Mt.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),it.setFromProjectionMatrix(Mt),ut=this.localClippingEnabled,pt=wt.init(this.clippingPlanes,ut),g=Ot.get(w,M.length),g.init(),M.push(g),lt.enabled===!0&&lt.isPresenting===!0){let Tt=v.xr.getDepthSensingMesh();Tt!==null&&Mi(Tt,B,-1/0,v.sortObjects)}Mi(w,B,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(ht,rt),jt=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,jt&&Zt.addToRenderList(g,w),this.info.render.frame++,pt===!0&&wt.beginShadows();let st=p.state.shadowsArray;zt.render(st,w,B),pt===!0&&wt.endShadows(),this.info.autoReset===!0&&this.info.reset();let ot=g.opaque,Q=g.transmissive;if(p.setupLights(),B.isArrayCamera){let Tt=B.cameras;if(Q.length>0)for(let It=0,Vt=Tt.length;It<Vt;It++){let Ht=Tt[It];no(ot,Q,w,Ht)}jt&&Zt.render(w);for(let It=0,Vt=Tt.length;It<Vt;It++){let Ht=Tt[It];Zi(g,w,Ht,Ht.viewport)}}else Q.length>0&&no(ot,Q,w,B),jt&&Zt.render(w),Zi(g,w,B);N!==null&&(L.updateMultisampleRenderTarget(N),L.updateRenderTargetMipmap(N)),w.isScene===!0&&w.onAfterRender(v,w,B),we.resetDefaultState(),S=-1,y=null,E.pop(),E.length>0?(p=E[E.length-1],pt===!0&&wt.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?g=M[M.length-1]:g=null};function Mi(w,B,st,ot){if(w.visible===!1)return;if(w.layers.test(B.layers)){if(w.isGroup)st=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(B);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||it.intersectsSprite(w)){ot&&$t.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Mt);let It=mt.update(w),Vt=w.material;Vt.visible&&g.push(w,It,Vt,st,$t.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||it.intersectsObject(w))){let It=mt.update(w),Vt=w.material;if(ot&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),$t.copy(w.boundingSphere.center)):(It.boundingSphere===null&&It.computeBoundingSphere(),$t.copy(It.boundingSphere.center)),$t.applyMatrix4(w.matrixWorld).applyMatrix4(Mt)),Array.isArray(Vt)){let Ht=It.groups;for(let te=0,qt=Ht.length;te<qt;te++){let kt=Ht[te],xe=Vt[kt.materialIndex];xe&&xe.visible&&g.push(w,It,xe,st,$t.z,kt)}}else Vt.visible&&g.push(w,It,Vt,st,$t.z,null)}}let Tt=w.children;for(let It=0,Vt=Tt.length;It<Vt;It++)Mi(Tt[It],B,st,ot)}function Zi(w,B,st,ot){let Q=w.opaque,Tt=w.transmissive,It=w.transparent;p.setupLightsView(st),pt===!0&&wt.setGlobalState(v.clippingPlanes,st),ot&&Jt.viewport(D.copy(ot)),Q.length>0&&$i(Q,B,st),Tt.length>0&&$i(Tt,B,st),It.length>0&&$i(It,B,st),Jt.buffers.depth.setTest(!0),Jt.buffers.depth.setMask(!0),Jt.buffers.color.setMask(!0),Jt.setPolygonOffset(!1)}function no(w,B,st,ot){if((st.isScene===!0?st.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ot.id]===void 0&&(p.state.transmissionRenderTarget[ot.id]=new tn(1,1,{generateMipmaps:!0,type:Ft.has("EXT_color_buffer_half_float")||Ft.has("EXT_color_buffer_float")?pn:xi,minFilter:Tn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Me.workingColorSpace}));let Tt=p.state.transmissionRenderTarget[ot.id],It=ot.viewport||D;Tt.setSize(It.z,It.w);let Vt=v.getRenderTarget();v.setRenderTarget(Tt),v.getClearColor(W),j=v.getClearAlpha(),j<1&&v.setClearColor(16777215,.5),v.clear(),jt&&Zt.render(st);let Ht=v.toneMapping;v.toneMapping=Ui;let te=ot.viewport;if(ot.viewport!==void 0&&(ot.viewport=void 0),p.setupLightsView(ot),pt===!0&&wt.setGlobalState(v.clippingPlanes,ot),$i(w,st,ot),L.updateMultisampleRenderTarget(Tt),L.updateRenderTargetMipmap(Tt),Ft.has("WEBGL_multisampled_render_to_texture")===!1){let qt=!1;for(let kt=0,xe=B.length;kt<xe;kt++){let Ie=B[kt],Ue=Ie.object,sn=Ie.geometry,Se=Ie.material,Xt=Ie.group;if(Se.side===Ze&&Ue.layers.test(ot.layers)){let Ln=Se.side;Se.side=un,Se.needsUpdate=!0,io(Ue,st,ot,sn,Se,Xt),Se.side=Ln,Se.needsUpdate=!0,qt=!0}}qt===!0&&(L.updateMultisampleRenderTarget(Tt),L.updateRenderTargetMipmap(Tt))}v.setRenderTarget(Vt),v.setClearColor(W,j),te!==void 0&&(ot.viewport=te),v.toneMapping=Ht}function $i(w,B,st){let ot=B.isScene===!0?B.overrideMaterial:null;for(let Q=0,Tt=w.length;Q<Tt;Q++){let It=w[Q],Vt=It.object,Ht=It.geometry,te=ot===null?It.material:ot,qt=It.group;Vt.layers.test(st.layers)&&io(Vt,B,st,Ht,te,qt)}}function io(w,B,st,ot,Q,Tt){w.onBeforeRender(v,B,st,ot,Q,Tt),w.modelViewMatrix.multiplyMatrices(st.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),Q.onBeforeRender(v,B,st,ot,w,Tt),Q.transparent===!0&&Q.side===Ze&&Q.forceSinglePass===!1?(Q.side=un,Q.needsUpdate=!0,v.renderBufferDirect(st,B,ot,Q,w,Tt),Q.side=Ni,Q.needsUpdate=!0,v.renderBufferDirect(st,B,ot,Q,w,Tt),Q.side=Ze):v.renderBufferDirect(st,B,ot,Q,w,Tt),w.onAfterRender(v,B,st,ot,Q,Tt)}function _s(w,B,st){B.isScene!==!0&&(B=ee);let ot=Yt.get(w),Q=p.state.lights,Tt=p.state.shadowsArray,It=Q.state.version,Vt=Wt.getParameters(w,Q.state,Tt,B,st),Ht=Wt.getProgramCacheKey(Vt),te=ot.programs;ot.environment=w.isMeshStandardMaterial?B.environment:null,ot.fog=B.fog,ot.envMap=(w.isMeshStandardMaterial?nt:b).get(w.envMap||ot.environment),ot.envMapRotation=ot.environment!==null&&w.envMap===null?B.environmentRotation:w.envMapRotation,te===void 0&&(w.addEventListener("dispose",se),te=new Map,ot.programs=te);let qt=te.get(Ht);if(qt!==void 0){if(ot.currentProgram===qt&&ot.lightsStateVersion===It)return ro(w,Vt),qt}else Vt.uniforms=Wt.getUniforms(w),w.onBeforeCompile(Vt,v),qt=Wt.acquireProgram(Vt,Ht),te.set(Ht,qt),ot.uniforms=Vt.uniforms;let kt=ot.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(kt.clippingPlanes=wt.uniform),ro(w,Vt),ot.needsLights=Ji(w),ot.lightsStateVersion=It,ot.needsLights&&(kt.ambientLightColor.value=Q.state.ambient,kt.lightProbe.value=Q.state.probe,kt.directionalLights.value=Q.state.directional,kt.directionalLightShadows.value=Q.state.directionalShadow,kt.spotLights.value=Q.state.spot,kt.spotLightShadows.value=Q.state.spotShadow,kt.rectAreaLights.value=Q.state.rectArea,kt.ltc_1.value=Q.state.rectAreaLTC1,kt.ltc_2.value=Q.state.rectAreaLTC2,kt.pointLights.value=Q.state.point,kt.pointLightShadows.value=Q.state.pointShadow,kt.hemisphereLights.value=Q.state.hemi,kt.directionalShadowMap.value=Q.state.directionalShadowMap,kt.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,kt.spotShadowMap.value=Q.state.spotShadowMap,kt.spotLightMatrix.value=Q.state.spotLightMatrix,kt.spotLightMap.value=Q.state.spotLightMap,kt.pointShadowMap.value=Q.state.pointShadowMap,kt.pointShadowMatrix.value=Q.state.pointShadowMatrix),ot.currentProgram=qt,ot.uniformsList=null,qt}function so(w){if(w.uniformsList===null){let B=w.currentProgram.getUniforms();w.uniformsList=Xs.seqWithValue(B.seq,w.uniforms)}return w.uniformsList}function ro(w,B){let st=Yt.get(w);st.outputColorSpace=B.outputColorSpace,st.batching=B.batching,st.batchingColor=B.batchingColor,st.instancing=B.instancing,st.instancingColor=B.instancingColor,st.instancingMorph=B.instancingMorph,st.skinning=B.skinning,st.morphTargets=B.morphTargets,st.morphNormals=B.morphNormals,st.morphColors=B.morphColors,st.morphTargetsCount=B.morphTargetsCount,st.numClippingPlanes=B.numClippingPlanes,st.numIntersection=B.numClipIntersection,st.vertexAlphas=B.vertexAlphas,st.vertexTangents=B.vertexTangents,st.toneMapping=B.toneMapping}function mr(w,B,st,ot,Q){B.isScene!==!0&&(B=ee),L.resetTextureUnits();let Tt=B.fog,It=ot.isMeshStandardMaterial?B.environment:null,Vt=N===null?v.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:rr,Ht=(ot.isMeshStandardMaterial?nt:b).get(ot.envMap||It),te=ot.vertexColors===!0&&!!st.attributes.color&&st.attributes.color.itemSize===4,qt=!!st.attributes.tangent&&(!!ot.normalMap||ot.anisotropy>0),kt=!!st.morphAttributes.position,xe=!!st.morphAttributes.normal,Ie=!!st.morphAttributes.color,Ue=Ui;ot.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(Ue=v.toneMapping);let sn=st.morphAttributes.position||st.morphAttributes.normal||st.morphAttributes.color,Se=sn!==void 0?sn.length:0,Xt=Yt.get(ot),Ln=p.state.lights;if(pt===!0&&(ut===!0||w!==y)){let vn=w===y&&ot.id===S;wt.setState(ot,w,vn)}let be=!1;ot.version===Xt.__version?(Xt.needsLights&&Xt.lightsStateVersion!==Ln.state.version||Xt.outputColorSpace!==Vt||Q.isBatchedMesh&&Xt.batching===!1||!Q.isBatchedMesh&&Xt.batching===!0||Q.isBatchedMesh&&Xt.batchingColor===!0&&Q.colorTexture===null||Q.isBatchedMesh&&Xt.batchingColor===!1&&Q.colorTexture!==null||Q.isInstancedMesh&&Xt.instancing===!1||!Q.isInstancedMesh&&Xt.instancing===!0||Q.isSkinnedMesh&&Xt.skinning===!1||!Q.isSkinnedMesh&&Xt.skinning===!0||Q.isInstancedMesh&&Xt.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&Xt.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&Xt.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&Xt.instancingMorph===!1&&Q.morphTexture!==null||Xt.envMap!==Ht||ot.fog===!0&&Xt.fog!==Tt||Xt.numClippingPlanes!==void 0&&(Xt.numClippingPlanes!==wt.numPlanes||Xt.numIntersection!==wt.numIntersection)||Xt.vertexAlphas!==te||Xt.vertexTangents!==qt||Xt.morphTargets!==kt||Xt.morphNormals!==xe||Xt.morphColors!==Ie||Xt.toneMapping!==Ue||Xt.morphTargetsCount!==Se)&&(be=!0):(be=!0,Xt.__version=ot.version);let xn=Xt.currentProgram;be===!0&&(xn=_s(ot,B,Q));let ai=!1,an=!1,On=!1,Oe=xn.getUniforms(),_n=Xt.uniforms;if(Jt.useProgram(xn.program)&&(ai=!0,an=!0,On=!0),ot.id!==S&&(S=ot.id,an=!0),ai||y!==w){Jt.buffers.depth.getReversed()?(_t.copy(w.projectionMatrix),$d(_t),Jd(_t),Oe.setValue(I,"projectionMatrix",_t)):Oe.setValue(I,"projectionMatrix",w.projectionMatrix),Oe.setValue(I,"viewMatrix",w.matrixWorldInverse);let Bn=Oe.map.cameraPosition;Bn!==void 0&&Bn.setValue(I,Ct.setFromMatrixPosition(w.matrixWorld)),de.logarithmicDepthBuffer&&Oe.setValue(I,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(ot.isMeshPhongMaterial||ot.isMeshToonMaterial||ot.isMeshLambertMaterial||ot.isMeshBasicMaterial||ot.isMeshStandardMaterial||ot.isShaderMaterial)&&Oe.setValue(I,"isOrthographic",w.isOrthographicCamera===!0),y!==w&&(y=w,an=!0,On=!0)}if(Q.isSkinnedMesh){Oe.setOptional(I,Q,"bindMatrix"),Oe.setOptional(I,Q,"bindMatrixInverse");let vn=Q.skeleton;vn&&(vn.boneTexture===null&&vn.computeBoneTexture(),Oe.setValue(I,"boneTexture",vn.boneTexture,L))}Q.isBatchedMesh&&(Oe.setOptional(I,Q,"batchingTexture"),Oe.setValue(I,"batchingTexture",Q._matricesTexture,L),Oe.setOptional(I,Q,"batchingIdTexture"),Oe.setValue(I,"batchingIdTexture",Q._indirectTexture,L),Oe.setOptional(I,Q,"batchingColorTexture"),Q._colorsTexture!==null&&Oe.setValue(I,"batchingColorTexture",Q._colorsTexture,L));let Ki=st.morphAttributes;if((Ki.position!==void 0||Ki.normal!==void 0||Ki.color!==void 0)&&Qt.update(Q,st,xn),(an||Xt.receiveShadow!==Q.receiveShadow)&&(Xt.receiveShadow=Q.receiveShadow,Oe.setValue(I,"receiveShadow",Q.receiveShadow)),ot.isMeshGouraudMaterial&&ot.envMap!==null&&(_n.envMap.value=Ht,_n.flipEnvMap.value=Ht.isCubeTexture&&Ht.isRenderTargetTexture===!1?-1:1),ot.isMeshStandardMaterial&&ot.envMap===null&&B.environment!==null&&(_n.envMapIntensity.value=B.environmentIntensity),an&&(Oe.setValue(I,"toneMappingExposure",v.toneMappingExposure),Xt.needsLights&&gr(_n,On),Tt&&ot.fog===!0&&At.refreshFogUniforms(_n,Tt),At.refreshMaterialUniforms(_n,ot,H,tt,p.state.transmissionRenderTarget[w.id]),Xs.upload(I,so(Xt),_n,L)),ot.isShaderMaterial&&ot.uniformsNeedUpdate===!0&&(Xs.upload(I,so(Xt),_n,L),ot.uniformsNeedUpdate=!1),ot.isSpriteMaterial&&Oe.setValue(I,"center",Q.center),Oe.setValue(I,"modelViewMatrix",Q.modelViewMatrix),Oe.setValue(I,"normalMatrix",Q.normalMatrix),Oe.setValue(I,"modelMatrix",Q.matrixWorld),ot.isShaderMaterial||ot.isRawShaderMaterial){let vn=ot.uniformsGroups;for(let Bn=0,Kn=vn.length;Bn<Kn;Bn++){let oo=vn[Bn];$.update(oo,xn),$.bind(oo,xn)}}return xn}function gr(w,B){w.ambientLightColor.needsUpdate=B,w.lightProbe.needsUpdate=B,w.directionalLights.needsUpdate=B,w.directionalLightShadows.needsUpdate=B,w.pointLights.needsUpdate=B,w.pointLightShadows.needsUpdate=B,w.spotLights.needsUpdate=B,w.spotLightShadows.needsUpdate=B,w.rectAreaLights.needsUpdate=B,w.hemisphereLights.needsUpdate=B}function Ji(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(w,B,st){Yt.get(w.texture).__webglTexture=B,Yt.get(w.depthTexture).__webglTexture=st;let ot=Yt.get(w);ot.__hasExternalTextures=!0,ot.__autoAllocateDepthBuffer=st===void 0,ot.__autoAllocateDepthBuffer||Ft.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ot.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,B){let st=Yt.get(w);st.__webglFramebuffer=B,st.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(w,B=0,st=0){N=w,R=B,P=st;let ot=!0,Q=null,Tt=!1,It=!1;if(w){let Ht=Yt.get(w);if(Ht.__useDefaultFramebuffer!==void 0)Jt.bindFramebuffer(I.FRAMEBUFFER,null),ot=!1;else if(Ht.__webglFramebuffer===void 0)L.setupRenderTarget(w);else if(Ht.__hasExternalTextures)L.rebindTextures(w,Yt.get(w.texture).__webglTexture,Yt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let kt=w.depthTexture;if(Ht.__boundDepthTexture!==kt){if(kt!==null&&Yt.has(kt)&&(w.width!==kt.image.width||w.height!==kt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(w)}}let te=w.texture;(te.isData3DTexture||te.isDataArrayTexture||te.isCompressedArrayTexture)&&(It=!0);let qt=Yt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(qt[B])?Q=qt[B][st]:Q=qt[B],Tt=!0):w.samples>0&&L.useMultisampledRTT(w)===!1?Q=Yt.get(w).__webglMultisampledFramebuffer:Array.isArray(qt)?Q=qt[st]:Q=qt,D.copy(w.viewport),J.copy(w.scissor),Z=w.scissorTest}else D.copy(et).multiplyScalar(H).floor(),J.copy(at).multiplyScalar(H).floor(),Z=Et;if(Jt.bindFramebuffer(I.FRAMEBUFFER,Q)&&ot&&Jt.drawBuffers(w,Q),Jt.viewport(D),Jt.scissor(J),Jt.setScissorTest(Z),Tt){let Ht=Yt.get(w.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+B,Ht.__webglTexture,st)}else if(It){let Ht=Yt.get(w.texture),te=B||0;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ht.__webglTexture,st||0,te)}S=-1},this.readRenderTargetPixels=function(w,B,st,ot,Q,Tt,It){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Vt=Yt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&It!==void 0&&(Vt=Vt[It]),Vt){Jt.bindFramebuffer(I.FRAMEBUFFER,Vt);try{let Ht=w.texture,te=Ht.format,qt=Ht.type;if(!de.textureFormatReadable(te)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!de.textureTypeReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=w.width-ot&&st>=0&&st<=w.height-Q&&I.readPixels(B,st,ot,Q,re.convert(te),re.convert(qt),Tt)}finally{let Ht=N!==null?Yt.get(N).__webglFramebuffer:null;Jt.bindFramebuffer(I.FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(w,B,st,ot,Q,Tt,It){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Vt=Yt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&It!==void 0&&(Vt=Vt[It]),Vt){let Ht=w.texture,te=Ht.format,qt=Ht.type;if(!de.textureFormatReadable(te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!de.textureTypeReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=w.width-ot&&st>=0&&st<=w.height-Q){Jt.bindFramebuffer(I.FRAMEBUFFER,Vt);let kt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,kt),I.bufferData(I.PIXEL_PACK_BUFFER,Tt.byteLength,I.STREAM_READ),I.readPixels(B,st,ot,Q,re.convert(te),re.convert(qt),0);let xe=N!==null?Yt.get(N).__webglFramebuffer:null;Jt.bindFramebuffer(I.FRAMEBUFFER,xe);let Ie=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Zd(I,Ie,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,kt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,Tt),I.deleteBuffer(kt),I.deleteSync(Ie),Tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,B=null,st=0){w.isTexture!==!0&&(Pr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,w=arguments[1]);let ot=Math.pow(2,-st),Q=Math.floor(w.image.width*ot),Tt=Math.floor(w.image.height*ot),It=B!==null?B.x:0,Vt=B!==null?B.y:0;L.setTexture2D(w,0),I.copyTexSubImage2D(I.TEXTURE_2D,st,0,0,It,Vt,Q,Tt),Jt.unbindTexture()},this.copyTextureToTexture=function(w,B,st=null,ot=null,Q=0){w.isTexture!==!0&&(Pr("WebGLRenderer: copyTextureToTexture function signature has changed."),ot=arguments[0]||null,w=arguments[1],B=arguments[2],Q=arguments[3]||0,st=null);let Tt,It,Vt,Ht,te,qt,kt,xe,Ie,Ue=w.isCompressedTexture?w.mipmaps[Q]:w.image;st!==null?(Tt=st.max.x-st.min.x,It=st.max.y-st.min.y,Vt=st.isBox3?st.max.z-st.min.z:1,Ht=st.min.x,te=st.min.y,qt=st.isBox3?st.min.z:0):(Tt=Ue.width,It=Ue.height,Vt=Ue.depth||1,Ht=0,te=0,qt=0),ot!==null?(kt=ot.x,xe=ot.y,Ie=ot.z):(kt=0,xe=0,Ie=0);let sn=re.convert(B.format),Se=re.convert(B.type),Xt;B.isData3DTexture?(L.setTexture3D(B,0),Xt=I.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(L.setTexture2DArray(B,0),Xt=I.TEXTURE_2D_ARRAY):(L.setTexture2D(B,0),Xt=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,B.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,B.unpackAlignment);let Ln=I.getParameter(I.UNPACK_ROW_LENGTH),be=I.getParameter(I.UNPACK_IMAGE_HEIGHT),xn=I.getParameter(I.UNPACK_SKIP_PIXELS),ai=I.getParameter(I.UNPACK_SKIP_ROWS),an=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,Ue.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Ue.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Ht),I.pixelStorei(I.UNPACK_SKIP_ROWS,te),I.pixelStorei(I.UNPACK_SKIP_IMAGES,qt);let On=w.isDataArrayTexture||w.isData3DTexture,Oe=B.isDataArrayTexture||B.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){let _n=Yt.get(w),Ki=Yt.get(B),vn=Yt.get(_n.__renderTarget),Bn=Yt.get(Ki.__renderTarget);Jt.bindFramebuffer(I.READ_FRAMEBUFFER,vn.__webglFramebuffer),Jt.bindFramebuffer(I.DRAW_FRAMEBUFFER,Bn.__webglFramebuffer);for(let Kn=0;Kn<Vt;Kn++)On&&I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Yt.get(w).__webglTexture,Q,qt+Kn),w.isDepthTexture?(Oe&&I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Yt.get(B).__webglTexture,Q,Ie+Kn),I.blitFramebuffer(Ht,te,Tt,It,kt,xe,Tt,It,I.DEPTH_BUFFER_BIT,I.NEAREST)):Oe?I.copyTexSubImage3D(Xt,Q,kt,xe,Ie+Kn,Ht,te,Tt,It):I.copyTexSubImage2D(Xt,Q,kt,xe,Ie+Kn,Ht,te,Tt,It);Jt.bindFramebuffer(I.READ_FRAMEBUFFER,null),Jt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Oe?w.isDataTexture||w.isData3DTexture?I.texSubImage3D(Xt,Q,kt,xe,Ie,Tt,It,Vt,sn,Se,Ue.data):B.isCompressedArrayTexture?I.compressedTexSubImage3D(Xt,Q,kt,xe,Ie,Tt,It,Vt,sn,Ue.data):I.texSubImage3D(Xt,Q,kt,xe,Ie,Tt,It,Vt,sn,Se,Ue):w.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,Q,kt,xe,Tt,It,sn,Se,Ue.data):w.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,Q,kt,xe,Ue.width,Ue.height,sn,Ue.data):I.texSubImage2D(I.TEXTURE_2D,Q,kt,xe,Tt,It,sn,Se,Ue);I.pixelStorei(I.UNPACK_ROW_LENGTH,Ln),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,be),I.pixelStorei(I.UNPACK_SKIP_PIXELS,xn),I.pixelStorei(I.UNPACK_SKIP_ROWS,ai),I.pixelStorei(I.UNPACK_SKIP_IMAGES,an),Q===0&&B.generateMipmaps&&I.generateMipmap(Xt),Jt.unbindTexture()},this.copyTextureToTexture3D=function(w,B,st=null,ot=null,Q=0){return w.isTexture!==!0&&(Pr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),st=arguments[0]||null,ot=arguments[1]||null,w=arguments[2],B=arguments[3],Q=arguments[4]||0),Pr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,B,st,ot,Q)},this.initRenderTarget=function(w){Yt.get(w).__webglFramebuffer===void 0&&L.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?L.setTextureCube(w,0):w.isData3DTexture?L.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?L.setTexture2DArray(w,0):L.setTexture2D(w,0),Jt.unbindTexture()},this.resetState=function(){R=0,P=0,N=null,Jt.reset(),we.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Me._getDrawingBufferColorSpace(t),e.unpackColorSpace=Me._getUnpackColorSpace()}},ua=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new bt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var js=class extends en{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qn,this.environmentIntensity=1,this.environmentRotation=new qn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},fa=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Mc,this.updateRanges=[],this.version=0,this.uuid=mi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=mi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=mi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},fn=new U,Hr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.applyMatrix4(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.applyNormalMatrix(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.transformDirection(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=ti(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ne(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Ne(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ne(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ne(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ne(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=ti(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=ti(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=ti(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=ti(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ne(e,this.array),n=Ne(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ne(e,this.array),n=Ne(n,this.array),s=Ne(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ne(e,this.array),n=Ne(n,this.array),s=Ne(s,this.array),r=Ne(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new De(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},kr=class extends si{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new bt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Fs,Er=new U,Os=new U,Bs=new U,zs=new Bt,wr=new Bt,Pf=new fe,zo=new U,Tr=new U,Ho=new U,Xu=new Bt,Rl=new Bt,qu=new Bt,da=class extends en{constructor(t=new kr){if(super(),this.isSprite=!0,this.type="Sprite",Fs===void 0){Fs=new Ae;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new fa(e,5);Fs.setIndex([0,1,2,0,2,3]),Fs.setAttribute("position",new Hr(n,3,0,!1)),Fs.setAttribute("uv",new Hr(n,2,3,!1))}this.geometry=Fs,this.material=t,this.center=new Bt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Os.setFromMatrixScale(this.matrixWorld),Pf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Bs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Os.multiplyScalar(-Bs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;ko(zo.set(-.5,-.5,0),Bs,o,Os,s,r),ko(Tr.set(.5,-.5,0),Bs,o,Os,s,r),ko(Ho.set(.5,.5,0),Bs,o,Os,s,r),Xu.set(0,0),Rl.set(1,0),qu.set(1,1);let a=t.ray.intersectTriangle(zo,Tr,Ho,!1,Er);if(a===null&&(ko(Tr.set(-.5,.5,0),Bs,o,Os,s,r),Rl.set(0,1),a=t.ray.intersectTriangle(zo,Ho,Tr,!1,Er),a===null))return;let l=t.ray.origin.distanceTo(Er);l<t.near||l>t.far||e.push({distance:l,point:Er.clone(),uv:Di.getInterpolation(Er,zo,Tr,Ho,Xu,Rl,qu,new Bt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function ko(i,t,e,n,s,r){zs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(wr.x=r*zs.x-s*zs.y,wr.y=s*zs.x+r*zs.y):wr.copy(zs),i.copy(t),i.x+=wr.x,i.y+=wr.y,i.applyMatrix4(Pf)}var Yu=new U,Zu=new me,$u=new me,Gx=new U,Ju=new fe,Vo=new U,Cl=new ii,Ku=new fe,Pl=new Ks,Vr=class extends ue{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=$h,this.bindMatrix=new fe,this.bindMatrixInverse=new fe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new ni),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Vo),this.boundingBox.expandByPoint(Vo)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ii),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Vo),this.boundingSphere.expandByPoint(Vo)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Cl.copy(this.boundingSphere),Cl.applyMatrix4(s),t.ray.intersectsSphere(Cl)!==!1&&(Ku.copy(s).invert(),Pl.copy(t.ray).applyMatrix4(Ku),!(this.boundingBox!==null&&Pl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Pl)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new me,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===$h?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Nd?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;Zu.fromBufferAttribute(s.attributes.skinIndex,t),$u.fromBufferAttribute(s.attributes.skinWeight,t),Yu.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=$u.getComponent(r);if(o!==0){let a=Zu.getComponent(r);Ju.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(Gx.copy(Yu).applyMatrix4(Ju),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},us=class extends en{constructor(){super(),this.isBone=!0,this.type="Bone"}},tr=class extends Mn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=An,h=An,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Qu=new fe,Wx=new fe,Gr=class i{constructor(t=[],e=[]){this.uuid=mi(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new fe)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new fe;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:Wx;Qu.multiplyMatrices(a,e[r]),Qu.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new tr(e,t,t,yn,Xn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new us),this.bones.push(o),this.boneInverses.push(new fe().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=n[s];t.boneInverses.push(a.toArray())}return t}},Wr=class extends De{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Hs=new fe,ju=new fe,Go=[],tf=new ni,Xx=new fe,Ar=new ue,Rr=new ii,Xr=class extends ue{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Wr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Xx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ni),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Hs),tf.copy(t.boundingBox).applyMatrix4(Hs),this.boundingBox.union(tf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ii),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Hs),Rr.copy(t.boundingSphere).applyMatrix4(Hs),this.boundingSphere.union(Rr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ar.geometry=this.geometry,Ar.material=this.material,Ar.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Rr.copy(this.boundingSphere),Rr.applyMatrix4(n),t.ray.intersectsSphere(Rr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Hs),ju.multiplyMatrices(n,Hs),Ar.matrixWorld=ju,Ar.raycast(t,Go);for(let o=0,a=Go.length;o<a;o++){let l=Go[o];l.instanceId=r,l.object=this,e.push(l)}Go.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Wr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new tr(new Float32Array(s*this.count),s,this.count,hh,Xn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Fc=class extends si{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new bt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ef=new fe,Oc=new Ks,Wo=new ii,Xo=new U,pa=class extends en{constructor(t=new Ae,e=new Fc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Wo.copy(n.boundingSphere),Wo.applyMatrix4(s),Wo.radius+=r,t.ray.intersectsSphere(Wo)===!1)return;ef.copy(s).invert(),Oc.copy(t.ray).applyMatrix4(ef);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let x=d,_=f;x<_;x++){let g=c.getX(x);Xo.fromBufferAttribute(u,g),nf(Xo,g,l,s,t,e,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let x=d,_=f;x<_;x++)Xo.fromBufferAttribute(u,x),nf(Xo,x,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function nf(i,t,e,n,s,r,o){let a=Oc.distanceSqToPoint(i);if(a<e){let l=new U;Oc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var er=class extends Mn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Bc=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Bt:new U);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new U,s=[],r=[],o=[],a=new U,l=new fe;for(let f=0;f<=t;f++){let x=f/t;s[f]=this.getTangentAt(x,new U)}r[0]=new U,o[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(on(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,x))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(on(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let x=1;x<=t;x++)r[x].applyMatrix4(l.makeRotationAxis(s[x],f*x)),o[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}};function xh(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var qo=new U,Il=new xh,Ll=new xh,Dl=new xh,nr=class extends Bc{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new U){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(qo.subVectors(s[0],s[1]).add(s[0]),c=qo);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(qo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=qo),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),x<1e-4&&(x=_),g<1e-4&&(g=_),Il.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,x,_,g),Ll.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,x,_,g),Dl.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,x,_,g)}else this.curveType==="catmullrom"&&(Il.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Ll.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Dl.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Il.calc(l),Ll.calc(l),Dl.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new U().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};var ma=class i extends Ae{constructor(t=[new Bt(0,-.5),new Bt(.5,0),new Bt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=on(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new U,d=new Bt,f=new U,x=new U,_=new U,g=0,p=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:g=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,f.x=p*1,f.y=-g,f.z=p*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(_.x,_.y,_.z);break;default:g=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,f.x=p*1,f.y=-g,f.z=p*0,x.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(x)}for(let M=0;M<=e;M++){let E=n+M*h*s,v=Math.sin(E),O=Math.cos(E);for(let R=0;R<=t.length-1;R++){u.x=t[R].x*v,u.y=t[R].y,u.z=t[R].x*O,o.push(u.x,u.y,u.z),d.x=M/e,d.y=R/(t.length-1),a.push(d.x,d.y);let P=l[3*R+0]*v,N=l[3*R+1],S=l[3*R+0]*O;c.push(P,N,S)}}for(let M=0;M<e;M++)for(let E=0;E<t.length-1;E++){let v=E+M*t.length,O=v,R=v+t.length,P=v+t.length+1,N=v+1;r.push(O,R,N),r.push(P,N,R)}this.setIndex(r),this.setAttribute("position",new ne(o,3)),this.setAttribute("uv",new ne(a,2)),this.setAttribute("normal",new ne(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var fs=class i extends Ae{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new U,h=new Bt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ne(o,3)),this.setAttribute("normal",new ne(a,3)),this.setAttribute("uv",new ne(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ir=class i extends Ae{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],x=0,_=[],g=n/2,p=0;M(),o===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new ne(u,3)),this.setAttribute("normal",new ne(d,3)),this.setAttribute("uv",new ne(f,2));function M(){let v=new U,O=new U,R=0,P=(e-t)/n;for(let N=0;N<=r;N++){let S=[],y=N/r,D=y*(e-t)+t;for(let J=0;J<=s;J++){let Z=J/s,W=Z*l+a,j=Math.sin(W),q=Math.cos(W);O.x=D*j,O.y=-y*n+g,O.z=D*q,u.push(O.x,O.y,O.z),v.set(j,P,q).normalize(),d.push(v.x,v.y,v.z),f.push(Z,1-y),S.push(x++)}_.push(S)}for(let N=0;N<s;N++)for(let S=0;S<r;S++){let y=_[S][N],D=_[S+1][N],J=_[S+1][N+1],Z=_[S][N+1];(t>0||S!==0)&&(h.push(y,D,Z),R+=3),(e>0||S!==r-1)&&(h.push(D,J,Z),R+=3)}c.addGroup(p,R,0),p+=R}function E(v){let O=x,R=new Bt,P=new U,N=0,S=v===!0?t:e,y=v===!0?1:-1;for(let J=1;J<=s;J++)u.push(0,g*y,0),d.push(0,y,0),f.push(.5,.5),x++;let D=x;for(let J=0;J<=s;J++){let W=J/s*l+a,j=Math.cos(W),q=Math.sin(W);P.x=S*q,P.y=g*y,P.z=S*j,u.push(P.x,P.y,P.z),d.push(0,y,0),R.x=j*.5+.5,R.y=q*.5*y+.5,f.push(R.x,R.y),x++}for(let J=0;J<s;J++){let Z=O+J,W=D+J;v===!0?h.push(W,W+1,Z):h.push(W+1,W,Z),N+=3}c.addGroup(p,N,v===!0?1:2),p+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ga=class i extends ir{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},zc=class i extends Ae{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new ne(r,3)),this.setAttribute("normal",new ne(r.slice(),3)),this.setAttribute("uv",new ne(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let E=new U,v=new U,O=new U;for(let R=0;R<e.length;R+=3)f(e[R+0],E),f(e[R+1],v),f(e[R+2],O),l(E,v,O,M)}function l(M,E,v,O){let R=O+1,P=[];for(let N=0;N<=R;N++){P[N]=[];let S=M.clone().lerp(v,N/R),y=E.clone().lerp(v,N/R),D=R-N;for(let J=0;J<=D;J++)J===0&&N===R?P[N][J]=S:P[N][J]=S.clone().lerp(y,J/D)}for(let N=0;N<R;N++)for(let S=0;S<2*(R-N)-1;S++){let y=Math.floor(S/2);S%2===0?(d(P[N][y+1]),d(P[N+1][y]),d(P[N][y])):(d(P[N][y+1]),d(P[N+1][y+1]),d(P[N+1][y]))}}function c(M){let E=new U;for(let v=0;v<r.length;v+=3)E.x=r[v+0],E.y=r[v+1],E.z=r[v+2],E.normalize().multiplyScalar(M),r[v+0]=E.x,r[v+1]=E.y,r[v+2]=E.z}function h(){let M=new U;for(let E=0;E<r.length;E+=3){M.x=r[E+0],M.y=r[E+1],M.z=r[E+2];let v=g(M)/2/Math.PI+.5,O=p(M)/Math.PI+.5;o.push(v,1-O)}x(),u()}function u(){for(let M=0;M<o.length;M+=6){let E=o[M+0],v=o[M+2],O=o[M+4],R=Math.max(E,v,O),P=Math.min(E,v,O);R>.9&&P<.1&&(E<.2&&(o[M+0]+=1),v<.2&&(o[M+2]+=1),O<.2&&(o[M+4]+=1))}}function d(M){r.push(M.x,M.y,M.z)}function f(M,E){let v=M*3;E.x=t[v+0],E.y=t[v+1],E.z=t[v+2]}function x(){let M=new U,E=new U,v=new U,O=new U,R=new Bt,P=new Bt,N=new Bt;for(let S=0,y=0;S<r.length;S+=9,y+=6){M.set(r[S+0],r[S+1],r[S+2]),E.set(r[S+3],r[S+4],r[S+5]),v.set(r[S+6],r[S+7],r[S+8]),R.set(o[y+0],o[y+1]),P.set(o[y+2],o[y+3]),N.set(o[y+4],o[y+5]),O.copy(M).add(E).add(v).divideScalar(3);let D=g(O);_(R,y+0,M,D),_(P,y+2,E,D),_(N,y+4,v,D)}}function _(M,E,v,O){O<0&&M.x===1&&(o[E]=M.x-1),v.x===0&&v.z===0&&(o[E]=O/2/Math.PI+.5)}function g(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var Hi=class i extends zc{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Sn=class i extends Ae{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new U,d=new U,f=[],x=[],_=[],g=[];for(let p=0;p<=n;p++){let M=[],E=p/n,v=0;p===0&&o===0?v=.5/e:p===n&&l===Math.PI&&(v=-.5/e);for(let O=0;O<=e;O++){let R=O/e;u.x=-t*Math.cos(s+R*r)*Math.sin(o+E*a),u.y=t*Math.cos(o+E*a),u.z=t*Math.sin(s+R*r)*Math.sin(o+E*a),x.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),g.push(R+v,1-E),M.push(c++)}h.push(M)}for(let p=0;p<n;p++)for(let M=0;M<e;M++){let E=h[p][M+1],v=h[p][M],O=h[p+1][M],R=h[p+1][M+1];(p!==0||o>0)&&f.push(E,v,R),(p!==n-1||l<Math.PI)&&f.push(v,O,R)}this.setIndex(f),this.setAttribute("position",new ne(x,3)),this.setAttribute("normal",new ne(_,3)),this.setAttribute("uv",new ne(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var xa=class extends ze{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}},We=class extends si{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new bt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=mh,this.normalScale=new Bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var qr=class extends si{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=mh,this.normalScale=new Bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.combine=eh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Yo(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function qx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var sr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Hc=class extends sr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Jh,endingEnd:Jh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Kh:r=t,a=2*e-n;break;case Qh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Kh:o=t,l=2*n-e;break;case Qh:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,x=(n-e)/(s-e),_=x*x,g=_*x,p=-d*g+2*d*_-d*x,M=(1+d)*g+(-1.5-2*d)*_+(-.5+d)*x+1,E=(-1-f)*g+(1.5+f)*_+.5*x,v=f*g-f*_;for(let O=0;O!==a;++O)r[O]=p*o[h+O]+M*o[c+O]+E*o[l+O]+v*o[u+O];return r}},kc=class extends sr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},Vc=class extends sr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Yn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Yo(e,this.TimeBufferType),this.values=Yo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Yo(t.times,Array),values:Yo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Vc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new kc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Hc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case jo:e=this.InterpolantFactoryMethodDiscrete;break;case yc:e=this.InterpolantFactoryMethodLinear;break;case ja:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return jo;case this.InterpolantFactoryMethodLinear:return yc;case this.InterpolantFactoryMethodSmooth:return ja}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&qx(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ja,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let x=0;x!==n;++x){let _=e[u+x];if(_!==e[d+x]||_!==e[f+x]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Yn.prototype.TimeBufferType=Float32Array;Yn.prototype.ValueBufferType=Float32Array;Yn.prototype.DefaultInterpolation=yc;var ds=class extends Yn{constructor(t,e,n){super(t,e,n)}};ds.prototype.ValueTypeName="bool";ds.prototype.ValueBufferType=Array;ds.prototype.DefaultInterpolation=jo;ds.prototype.InterpolantFactoryMethodLinear=void 0;ds.prototype.InterpolantFactoryMethodSmooth=void 0;var Gc=class extends Yn{};Gc.prototype.ValueTypeName="color";var Wc=class extends Yn{};Wc.prototype.ValueTypeName="number";var Xc=class extends sr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Nn.slerpFlat(r,0,o,c-a,o,c,l);return r}},_a=class extends Yn{InterpolantFactoryMethodLinear(t){return new Xc(this.times,this.values,this.getValueSize(),t)}};_a.prototype.ValueTypeName="quaternion";_a.prototype.InterpolantFactoryMethodSmooth=void 0;var ps=class extends Yn{constructor(t,e,n){super(t,e,n)}};ps.prototype.ValueTypeName="string";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=jo;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;var qc=class extends Yn{};qc.prototype.ValueTypeName="vector";var Yc=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],x=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return x}return null}}},Yx=new Yc,Zc=class{constructor(t){this.manager=t!==void 0?t:Yx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Zc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Yr=class extends en{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new bt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},va=class extends Yr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.groundColor=new bt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Ul=new fe,sf=new U,rf=new U,ya=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Bt(512,512),this.map=null,this.mapPass=null,this.matrix=new fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Br,this._frameExtents=new Bt(1,1),this._viewportCount=1,this._viewports=[new me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;sf.setFromMatrixPosition(t.matrixWorld),e.position.copy(sf),rf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(rf),e.updateMatrixWorld(),Ul.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ul),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ul)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var of=new fe,Cr=new U,Nl=new U,$c=class extends ya{constructor(){super(new hn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Bt(4,2),this._viewportCount=6,this._viewports=[new me(2,1,1,1),new me(0,1,1,1),new me(3,1,1,1),new me(1,1,1,1),new me(3,0,1,1),new me(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Cr.setFromMatrixPosition(t.matrixWorld),n.position.copy(Cr),Nl.copy(n.position),Nl.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Nl),n.updateMatrixWorld(),s.makeTranslation(-Cr.x,-Cr.y,-Cr.z),of.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(of)}},Zr=class extends Yr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new $c}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Jc=class extends ya{constructor(){super(new zi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ma=class extends Yr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.target=new en,this.shadow=new Jc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Sa=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=af(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=af();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function af(){return performance.now()}var _h="\\[\\]\\.:\\/",Zx=new RegExp("["+_h+"]","g"),vh="[^"+_h+"]",$x="[^"+_h.replace("\\.","")+"]",Jx=/((?:WC+[\/:])*)/.source.replace("WC",vh),Kx=/(WCOD+)?/.source.replace("WCOD",$x),Qx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",vh),jx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",vh),t_=new RegExp("^"+Jx+Kx+Qx+jx+"$"),e_=["material","materials","bones","map"],Kc=class{constructor(t,e,n){let s=n||ke.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ke=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Zx,"")}static parseTrackName(t){let e=t_.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);e_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ke.Composite=Kc;ke.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ke.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ke.prototype.GetterByBindingType=[ke.prototype._getValue_direct,ke.prototype._getValue_array,ke.prototype._getValue_arrayElement,ke.prototype._getValue_toArray];ke.prototype.SetterByBindingTypeAndVersioning=[[ke.prototype._setValue_direct,ke.prototype._setValue_direct_setNeedsUpdate,ke.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_array,ke.prototype._setValue_array_setNeedsUpdate,ke.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_arrayElement,ke.prototype._setValue_arrayElement_setNeedsUpdate,ke.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_fromArray,ke.prototype._setValue_fromArray_setNeedsUpdate,ke.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var S_=new Float32Array(1);var lf=new fe,ba=class{constructor(t,e,n=0,s=1/0){this.ray=new Ks(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Ur,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return lf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(lf),this}intersectObject(t,e=!0,n=[]){return Qc(t,this,n,e),n.sort(cf),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Qc(t[s],this,n,e);return n.sort(cf),n}};function cf(i,t){return i.distance-t.distance}function Qc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Qc(r[o],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:jc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=jc);var Aa={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var Cn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},n_=new zi(-1,1,1,-1,0,1),yh=class extends Ae{constructor(){super(),this.setAttribute("position",new ne([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ne([0,2,0,0,2,0],2))}},i_=new yh,Vi=class{constructor(t){this._mesh=new ue(i_,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,n_)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var ar=class extends Cn{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof ze?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=ki.clone(t.uniforms),this.material=new ze({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Vi(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Kr=class extends Cn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Ra=class extends Cn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Ca=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new Bt);this._width=n.width,this._height=n.height,e=new tn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:pn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ar(Aa),this.copyPass.material.blending=ei,this.clock=new Sa}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Kr!==void 0&&(o instanceof Kr?n=!0:o instanceof Ra&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new Bt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Pa=class extends Cn{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new bt}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var If={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new bt(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var lr=class i extends Cn{constructor(t,e,n,s){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new Bt(t.x,t.y):new Bt(256,256),this.clearColor=new bt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new tn(r,o,{type:pn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let d=new tn(r,o,{type:pn});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let f=new tn(r,o,{type:pn});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}let a=If;this.highPassUniforms=ki.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ze({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Bt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=Aa;this.copyUniforms=ki.clone(h.uniforms),this.blendMaterial=new ze({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Fi,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new bt,this.oldClearAlpha=1,this.basic=new ri,this.fsQuad=new Vi(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Bt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeperableBlurMaterial(t){let e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new ze({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new Bt(.5,.5)},direction:{value:new Bt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new ze({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}};lr.BlurDirectionX=new Bt(1,0);lr.BlurDirectionY=new Bt(0,1);var Lf={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var Ia=class extends Cn{constructor(){super();let t=Lf;this.uniforms=ki.clone(t.uniforms),this.material=new xa({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Vi(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Me.getTransfer(this._outputColorSpace)===Ce&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===nh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===ih?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===sh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===$r?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===rh?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===oh&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};function Gi(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Ae,c=0;for(let h=0;h<i.length;++h){let u=i[h],d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let x=0;x<f.count;++x)u.push(f.getX(x)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Df(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let _=0;_<o[h].length;++_)f.push(o[h][_][d]);let x=Df(f);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(x)}}return l}function Df(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new De(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let d=0,f=h.count;d<f;d++)for(let x=0;x<e;x++){let _=h.getComponent(d,x);a.setComponent(d+u,x,_)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}function La(i,t=1e-4){t=Math.max(t,Number.EPSILON);let e={},n=i.getIndex(),s=i.getAttribute("position"),r=n?n.count:s.count,o=0,a=Object.keys(i.attributes),l={},c={},h=[],u=["getX","getY","getZ","getW"],d=["setX","setY","setZ","setW"];for(let M=0,E=a.length;M<E;M++){let v=a[M],O=i.attributes[v];l[v]=new O.constructor(new O.array.constructor(O.count*O.itemSize),O.itemSize,O.normalized);let R=i.morphAttributes[v];R&&(c[v]||(c[v]=[]),R.forEach((P,N)=>{let S=new P.array.constructor(P.count*P.itemSize);c[v][N]=new P.constructor(S,P.itemSize,P.normalized)}))}let f=t*.5,x=Math.log10(1/t),_=Math.pow(10,x),g=f*_;for(let M=0;M<r;M++){let E=n?n.getX(M):M,v="";for(let O=0,R=a.length;O<R;O++){let P=a[O],N=i.getAttribute(P),S=N.itemSize;for(let y=0;y<S;y++)v+=`${~~(N[u[y]](E)*_+g)},`}if(v in e)h.push(e[v]);else{for(let O=0,R=a.length;O<R;O++){let P=a[O],N=i.getAttribute(P),S=i.morphAttributes[P],y=N.itemSize,D=l[P],J=c[P];for(let Z=0;Z<y;Z++){let W=u[Z],j=d[Z];if(D[j](o,N[W](E)),S)for(let q=0,tt=S.length;q<tt;q++)J[q][j](o,S[q][W](E))}}e[v]=o,h.push(o),o++}}let p=i.clone();for(let M in i.attributes){let E=l[M];if(p.setAttribute(M,new E.constructor(E.array.slice(0,o*E.itemSize),E.itemSize,E.normalized)),M in c)for(let v=0;v<c[M].length;v++){let O=c[M][v];p.morphAttributes[M][v]=new O.constructor(O.array.slice(0,o*O.itemSize),O.itemSize,O.normalized)}}return p.setIndex(h),p}var Qr=9;async function _i(i,{cell:t=.016,k:e=.04,bones:n=1,soft:s=.05,paint:r=null,breathe:o=async()=>{}}){let a=i.map(W=>{let[j,q,tt,H,ht,rt,et,at,Et,it=1,pt=e]=W,ut=rt-q,_t=et-tt,Mt=at-H;return{b:j,ax:q,ay:tt,az:H,ra:ht,dx:ut,dy:_t,dz:Mt,rb:Et,sx:it,k:pt,l:ut*ut+_t*_t+Mt*Mt||1e-9}}),l=(W,j,q,tt)=>{let H=j-W.ax,ht=q-W.ay,rt=tt-W.az,et=(H*W.dx+ht*W.dy+rt*W.dz)/W.l;et=et<0?0:et>1?1:et;let at=(H-W.dx*et)/W.sx,Et=ht-W.dy*et,it=rt-W.dz*et;return(Math.sqrt(at*at+Et*Et+it*it)-(W.ra+(W.rb-W.ra)*et))*Math.min(1,W.sx)},c=(W,j,q,tt)=>{let H=Qr;for(let ht=0;ht<W.length;ht++){let rt=W[ht],et=l(rt,j,q,tt),at=Math.max(rt.k-Math.abs(H-et),0)/rt.k;H=Math.min(H,et)-at*at*rt.k*.25}return H},h=[1e9,1e9,1e9],u=[-1e9,-1e9,-1e9];for(let W of a)for(let[j,q,tt,H]of[[W.ax,W.ay,W.az,W.ra],[W.ax+W.dx,W.ay+W.dy,W.az+W.dz,W.rb]])[j,q,tt].forEach((ht,rt)=>{h[rt]=Math.min(h[rt],ht-H-.03),u[rt]=Math.max(u[rt],ht+H+.03)});let d=8,f=h.map((W,j)=>Math.ceil((u[j]-W)/t/d)*d+1),x=(W,j,q)=>W+f[0]*(j+f[1]*q),_=new Float32Array(f[0]*f[1]*f[2]).fill(Qr),g=new Int32Array(_.length).fill(-1),p=[],M=t*d*.5,E=M*Math.sqrt(3)+t;for(let W=0;W<f[2]-1;W+=d)for(let j=0;j<f[1]-1;j+=d){await o();for(let q=0;q<f[0]-1;q+=d){let tt=h[0]+q*t+M,H=h[1]+j*t+M,ht=h[2]+W*t+M;if(Math.abs(c(a,tt,H,ht))>E){if(c(a,tt,H,ht)<0)for(let et=0;et<=d;et++)for(let at=0;at<=d;at++)for(let Et=0;Et<=d;Et++){let it=x(q+Et,j+at,W+et);_[it]===Qr&&(_[it]=-1)}continue}let rt=a.filter(et=>l(et,tt,H,ht)<E*2+et.k);p.push([q,j,W,rt]);for(let et=0;et<=d;et++)for(let at=0;at<=d;at++)for(let Et=0;Et<=d;Et++)_[x(q+Et,j+at,W+et)]=c(rt,h[0]+(q+Et)*t,h[1]+(j+at)*t,h[2]+(W+et)*t)}}let v=[],O=[],R=[],P=[],N=[[0,1],[0,2],[0,4],[1,3],[1,5],[2,3],[2,6],[3,7],[4,5],[4,6],[5,7],[6,7]],S=new Float32Array(8);for(let[W,j,q,tt]of p){await o();for(let H=q;H<q+d;H++)for(let ht=j;ht<j+d;ht++)for(let rt=W;rt<W+d;rt++){let et=0;for(let Kt=0;Kt<8;Kt++)S[Kt]=_[x(rt+(Kt&1),ht+(Kt>>1&1),H+(Kt>>2))],S[Kt]<0&&(et|=1<<Kt);if(et===0||et===255)continue;let at=0,Et=0,it=0,pt=0;for(let[Kt,I]of N){if(S[Kt]<0==S[I]<0)continue;let Ve=S[Kt]/(S[Kt]-S[I]);at+=(Kt&1)+((I&1)-(Kt&1))*Ve,Et+=(Kt>>1&1)+((I>>1&1)-(Kt>>1&1))*Ve,it+=(Kt>>2)+((I>>2)-(Kt>>2))*Ve,pt++}g[x(rt,ht,H)]=v.length/3;let ut=h[0]+(rt+at/pt)*t,_t=h[1]+(ht+Et/pt)*t,Mt=h[2]+(H+it/pt)*t,Ct=t*.5,$t=()=>{let Kt=c(tt,ut+Ct,_t,Mt)-c(tt,ut-Ct,_t,Mt),I=c(tt,ut,_t+Ct,Mt)-c(tt,ut,_t-Ct,Mt),Ve=c(tt,ut,_t,Mt+Ct)-c(tt,ut,_t,Mt-Ct),Ft=Math.hypot(Kt,I,Ve)||1;return[Kt/Ft,I/Ft,Ve/Ft]},ee=$t(),jt=Math.max(-t,Math.min(t,c(tt,ut,_t,Mt)));ut-=ee[0]*jt,_t-=ee[1]*jt,Mt-=ee[2]*jt,ee=$t(),v.push(ut,_t,Mt),O.push(...ee),P.push(tt)}}for(let[W,j,q]of p){await o();for(let tt=Math.max(1,q);tt<q+d;tt++)for(let H=Math.max(1,j);H<j+d;H++)for(let ht=Math.max(1,W);ht<W+d;ht++){let rt=x(ht,H,tt),et=_[rt]<0;for(let at=0;at<3;at++){let Et=at===0?1:at===1?f[0]:f[0]*f[1];if(et===_[rt+Et]<0)continue;let it=at===0?f[0]:at===1?f[0]*f[1]:1,pt=at===0?f[0]*f[1]:at===1?1:f[0],ut=g[rt],_t=g[rt-it],Mt=g[rt-it-pt],Ct=g[rt-pt];ut<0||_t<0||Mt<0||Ct<0||(et?R.push(ut,_t,Mt,ut,Mt,Ct):R.push(ut,Mt,_t,ut,Ct,Mt))}}}await o();let y=v.length/3,D=new Ae,J=new Float32Array(v),Z=new Float32Array(O);if(D.setAttribute("position",new De(J,3)),D.setAttribute("normal",new De(Z,3)),D.setIndex(y>65535?new De(new Uint32Array(R),1):new De(new Uint16Array(R),1)),n>1){let W=new Uint8Array(y*4),j=new Float32Array(y*4),q=new Float32Array(n);for(let tt=0;tt<y;tt++){tt%200===0&&await o(),q.fill(Qr);let H=Qr;for(let et of P[tt]){let at=l(et,J[tt*3],J[tt*3+1],J[tt*3+2]);at<q[et.b]&&(q[et.b]=at),at<H&&(H=at)}let ht=[];for(let et=0;et<n;et++){let at=Math.max(0,1-(q[et]-H)/s);at>0&&ht.push([at*at,et])}ht.sort((et,at)=>at[0]-et[0]);let rt=ht.slice(0,4).reduce((et,at)=>et+at[0],0);for(let et=0;et<4&&et<ht.length;et++)W[tt*4+et]=ht[et][1],j[tt*4+et]=ht[et][0]/rt}D.setAttribute("skinIndex",new De(W,4)),D.setAttribute("skinWeight",new De(j,4))}if(r){let W=new Float32Array(y*3),j=new bt;for(let q=0;q<y;q++)q%200===0&&await o(),r(j,J[q*3],J[q*3+1],J[q*3+2],Z[q*3],Z[q*3+1],Z[q*3+2]),j.toArray(W,q*3);D.setAttribute("color",new De(W,3))}return D.computeBoundingSphere(),D}function Zn(i,t=8,e=4){let n=new nr(i.map(_=>new U(_[0],_[1],_[2])),!1,"centripetal"),s=(i.length-1)*e,r=[],o=[],a=new U,l=new U,c=new U,h=new U,u=new U(.31,.2,.93).normalize();for(let _=0;_<=s;_++){let g=_/s;n.getPoint(g,h),n.getTangent(g,a),l.crossVectors(a,u).normalize(),c.crossVectors(a,l);let p=g*(i.length-1),M=Math.min(i.length-2,p|0),E=i[M][3]+(i[M+1][3]-i[M][3])*(p-M);for(let v=0;v<t;v++){let O=v/t*Math.PI*2,R=Math.cos(O)*E,P=Math.sin(O)*E;r.push(h.x+l.x*R+c.x*P,h.y+l.y*R+c.y*P,h.z+l.z*R+c.z*P)}if(_)for(let v=0;v<t;v++){let O=(_-1)*t+v,R=(_-1)*t+(v+1)%t;o.push(O,O+t,R,R,O+t,R+t)}}let d=r.length/3,f=n.getPoint(1);r.push(f.x,f.y,f.z);for(let _=0;_<t;_++)o.push(d,s*t+(_+1)%t,s*t+_);let x=new Ae;return x.setAttribute("position",new ne(r,3)),x.setIndex(o),x.computeVertexNormals(),x}var{sin:ae,cos:Pn,max:qi,min:Wi,abs:vi,exp:Bf,hypot:Yi,atan2:$n,PI:Fn}=Math,fr=Fn*2,cr=(i,t=0,e=1)=>Wi(e,qi(t,i)),yi=(i,t,e)=>i+(t-i)*e,ie=(i,t,e)=>{let n=cr((e-i)/(t-i));return n*n*(3-2*n)},oi=(i,t,e,n)=>yi(i,t,1-Bf(-n*e)),jr=i=>[...i(1),...i(-1)],Xi=(()=>{let i=(t,e,n)=>{let s=ae(t*127.1+e*311.7+n*74.7)*43758.5453;return s-Math.floor(s)};return(t,e,n)=>{let s=Math.floor(t),r=Math.floor(e),o=Math.floor(n),a=t-s,l=e-r,c=n-o,h=a*a*(3-2*a),u=l*l*(3-2*l),d=c*c*(3-2*c),f=x=>yi(yi(i(s,r,o+x),i(s+1,r,o+x),h),yi(i(s,r+1,o+x),i(s+1,r+1,o+x),h),u);return yi(f(0),f(1),d)}})(),s_=`float hh(vec3 p){ return fract(sin(dot(p, vec3(127.1,311.7,74.7))) * 43758.5453); }
  float vn(vec3 p){ vec3 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(mix(hh(i),hh(i+vec3(1,0,0)),f.x),mix(hh(i+vec3(0,1,0)),hh(i+vec3(1,1,0)),f.x),f.y),mix(mix(hh(i+vec3(0,0,1)),hh(i+vec3(1,0,1)),f.x),mix(hh(i+vec3(0,1,1)),hh(i+vec3(1,1,1)),f.x),f.y),f.z); }`;function hr({kind:i="fur",scale:t=1,fill:e=1,rim:n=1,color:s="#fff",rough:r=.85,soft:o=0}={}){let a=new We({vertexColors:!0,roughness:r,metalness:0,color:s});return a.onBeforeCompile=l=>{l.vertexShader=`varying vec3 vO;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vO = position;`),l.fragmentShader=`varying vec3 vO;
${s_}
`+l.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        ${i==="fur"?`// fios: riscos finos que correm do dorso para a cauda e para baixo
        vec3 q = vO * ${(1/t).toFixed(3)}; float a = vn(q * vec3(150., 60., 34.)), b = vn(q * vec3(46., 22., 15.));
        float coatH = a * .65 + b * .5; diffuseColor.rgb *= ${(.62+o*.26).toFixed(2)} + ${(.66-o*.5).toFixed(2)} * coatH;`:`// penas: escamas sobrepostas em fileiras, com a ponta mais clara e a sombra da pena de cima
        vec3 q = vO * ${(1/t).toFixed(3)}; float ang = atan(q.x, q.z) * 1.9099, row = q.y * 23.; float r0 = floor(row); vec2 fc = vec2(fract(ang * 3. + mod(r0, 2.) * .5) - .5, fract(row));
        float tip = fc.y + fc.x * fc.x * 1.7; float scale1 = smoothstep(.02, .3, tip) * (1. - smoothstep(.96, 1.16, tip)); float barb = vn(vec3(fc.x * 34., q.y * 200., r0 * 7.));
        float coatH = scale1 * .75 + barb * .28; diffuseColor.rgb *= .5 + .72 * coatH;`}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        { vec3 dx = dFdx(-vViewPosition), dy = dFdy(-vViewPosition); float hx = dFdx(coatH), hy = dFdy(coatH); vec3 r1 = cross(dy, normal), r2 = cross(normal, dx); float dt = dot(dx, r1);
          float far = 1. - smoothstep(5., 26., length(vViewPosition)); vec3 bump = normal - (r1 * hx + r2 * hy) * sign(dt) * ${i==="fur"?".0035":".0045"} * far / max(abs(dt), 1e-9); if (dot(bump, bump) < 1e6) normal = normalize(bump); }`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        { vec3 up = normalize((viewMatrix * vec4(0., 1., 0., 0.)).xyz), v = normalize(vViewPosition); float f = pow(clamp(1. - dot(normal, v), 0., 1.), 3.);
          totalEmissiveRadiance += diffuseColor.rgb * mix(vec3(.018, .062, .072), vec3(.115, .215, .235), .5 + .5 * dot(normal, up)) * ${(.95*e).toFixed(3)};
          totalEmissiveRadiance += vec3(.42, .70, .72) * f * (.35 + .65 * clamp(dot(normal, up) + .3, 0., 1.)) * ${(.42*n).toFixed(3)}; }`)},a.customProgramCacheKey=()=>`coat-${i}-${t}-${e}-${n}-${o}`,a}var zf=new We({color:"#05080a",roughness:.12,metalness:0,emissive:"#06262a",emissiveIntensity:.6}),ur=(i,t)=>{let e=hr({rim:.6,...t});e.vertexColors=!1,e.color.set(i);let n=e.customProgramCacheKey;return e.customProgramCacheKey=()=>n()+"p",e},Ke=(i,t)=>new ue(i,t);function bh(i,t,e,n,s){let r=[],o=[],a=[],h=new bt(n),u=new bt(s);for(let x of[1,-1])for(let _=0;_<=10;_++)for(let g=0;g<=6;g++){let p=_/10,M=g/6*2-1,E=t*Math.sqrt(qi(0,ae(Fn*Math.pow(p,.62))))*(p<.06?.55:1);r.push(M*E,p*i,(M*M-1)*e*E-(x>0?0:.006*(1-M*M)));let v=x>0?u.clone().lerp(h,vi(M)**3*.8+p*.2):h;o.push(v.r,v.g,v.b)}let d=11*7;for(let x=0;x<2;x++)for(let _=0;_<10;_++)for(let g=0;g<6;g++){let p=x*d+_*7+g,M=p+6+1;x?a.push(p,M,p+1,p+1,M,M+1):a.push(p,p+1,M,p+1,M+1,M)}let f=new Ae;return f.setAttribute("position",new ne(r,3)),f.setAttribute("color",new ne(o,3)),f.setIndex(a),f.computeVertexNormals(),f}var r_={neck:[0,.9,.33],neck2:[0,1.1,.47],head:[0,1.31,.585],tail:[0,.93,-.5],fore:[[.085,.8,.3],[.08,.585,.27],[.072,.345,.325],[.07,.105,.315]],hind:[[.085,.86,-.34],[.095,.61,-.24],[.08,.41,-.475],[.078,.105,-.44]]};function o_(i){let t=i?1.12:1,e=i?1.34:1;return[[0,0,.8,.27,.165*t,0,.79,-.02,.172*t,.8,.07],[0,0,.785,-.02,.165*t,0,.85,-.32,.13,.84,.07],[0,0,.9,.22,.1*t,0,.915,-.3,.095,.8,.07],[0,0,.87,-.36,.145,0,.85,-.44,.11,.92,.06],[0,0,.72,.36,.1*t,0,.84,.4,.085*t,.8,.06],[1,0,.87,.33,.128*e,0,1.08,.455,.082*e,.82,.06],[2,0,1.06,.445,.085*e,0,1.27,.55,.06*(i?1.18:1),.86,.05],[3,0,1.335,.585,.066,0,1.325,.665,.053,.92,.03],[3,0,1.325,.66,.047,0,1.268,.8,.031,.86,.03],[3,0,1.28,.6,.045,0,1.24,.755,.023,.85,.03],[3,0,1.268,.79,.029,0,1.262,.825,.026,.9,.015],...jr(n=>[[3,n*.037,1.35,.635,.024,n*.034,1.342,.675,.018,1,.02]]),[4,0,.925,-.53,.04,0,.8,-.6,.034,1,.03],[4,0,.8,-.6,.034,0,.73,-.6,.012,1,.02],...jr(n=>[[5+(n<0?4:0),n*.068,.87,.25,.085*t,n*.09,.62,.3,.062,.72,.06],[6+(n<0?4:0),n*.085,.62,.27,.052,n*.073,.36,.322,.027,.85,.03],[7+(n<0?4:0),n*.072,.37,.325,.028,n*.07,.32,.325,.021,1,.015],[7+(n<0?4:0),n*.071,.33,.325,.021,n*.07,.12,.315,.0165,1,.012],[8+(n<0?4:0),n*.07,.115,.315,.0215,n*.07,.05,.345,.017,1,.012],[8+(n<0?4:0),n*.07,.04,.35,.021,n*.07,.012,.37,.0235,.95,.008],[13+(n<0?4:0),n*.068,.86,-.33,.118,n*.1,.64,-.245,.078,.72,.06],[13+(n<0?4:0),n*.07,.8,-.42,.09,n*.09,.6,-.36,.05,.75,.05],[14+(n<0?4:0),n*.1,.625,-.25,.064,n*.083,.43,-.455,.027,.8,.035],[15+(n<0?4:0),n*.081,.425,-.475,.0275,n*.08,.37,-.468,.022,.9,.012],[15+(n<0?4:0),n*.08,.39,-.472,.0215,n*.078,.12,-.44,.0175,1,.012],[16+(n<0?4:0),n*.078,.115,-.44,.022,n*.078,.05,-.412,.0175,1,.012],[16+(n<0?4:0),n*.078,.04,-.406,.0215,n*.078,.012,-.386,.024,.95,.008]])]}var nn=i=>new bt(i);function a_(i){let t=nn(i?"#4b3222":"#74492b"),e=nn(i?"#6d4a31":"#99653d"),n=nn("#cdb492"),s=nn("#e9dfcb"),r=nn("#241a14"),o=nn("#14100d"),a=nn("#3a281d");return(l,c,h,u,d,f,x)=>{let _=Xi(c*9,h*9,u*9),g=Xi(c*40,h*40,u*26);l.copy(e).lerp(t,ie(.1,.95,f+(_-.5)*.5)*.85),h>.55&&h<1.02&&u<.45&&l.lerp(n,ie(.25,.85,-f+(_-.5)*.35)*.9),h<.62&&(l.lerp(e,.4).lerp(t,ie(.4,.1,h)*.35),l.lerp(n,.5*ie(.078,.058,vi(c)+(_-.5)*.02)*ie(.14,.3,h)));let p=Yi(c*.9,h-.82,u+.56);if(l.lerp(s,ie(.2,.1,p+(_-.5)*.06)*(i?.7:.82)),u>.33&&h>.78&&(i&&l.lerp(a,ie(1.27,1.05,h)*ie(.33,.5,u)*ie(.8,1,h+(_-.5)*.12)*.55),l.lerp(s,.78*ie(-.05,.55,x+(_-.5)*.4)*ie(1.06,1.17,h)*ie(1.3,1.25,h)*ie(.7,.63,u)),u>.585)){l.lerp(t,ie(1.31,1.36,h)*.5),l.lerp(s,ie(1.27,1.24,h)*.8),l.lerp(r,ie(.79,.815,u)*ie(1.25,1.262,h));let M=Yi(vi(c)-.046,h-1.346,u-.652);l.lerp(s,ie(.034,.026,M)*.22),l.lerp(r,ie(.023,.017,M)*.8)}h<.034&&l.copy(o),l.multiplyScalar(.82+g*.34)}}async function Uf(i,t,e){return _i(o_(i),{cell:t,k:.05,bones:21,soft:.055,paint:a_(i),breathe:e})}function l_(i){let t=new Ge;for(let e of[1,-1]){let n=[[e*.028,.055,-.005,.017],[e*.06,.12,-.05,.0145],[e*.15,.24,-.13,.013],[e*.235,.37,-.13,.0118],[e*.275,.5,-.05,.0095],[e*.24,.62,.06,.0065],[e*.2,.68,.13,.002]];t.add(Ke(Zn(n,8,5),i),Ke(Zn([[e*.028,.045,-.005,.019],[e*.03,.062,-.008,.024],[e*.034,.075,-.014,.017]],8,3),i));for(let[s,r,o,a,l]of[[1,.02,.08,.15,.0105],[2,.035,.16,.1,.0105],[3,.05,.17,.05,.0098],[4,.035,.15,-.02,.008]]){let c=n[s];t.add(Ke(Zn([[c[0],c[1],c[2],l],[c[0]+e*r*.7,c[1]+o*.3,c[2]+a*.75,l*.85],[c[0]+e*r,c[1]+o,c[2]+a,.0018]],7,4),i))}}return t}function Mh(i,t,{stag:e=!1,size:n=1}={}){let s=(x,_,g=[0,0,0])=>{let p=new us;return p.position.set(_[0]-g[0],_[1]-g[1],_[2]-g[2]),x?.add(p),p},r=s(null,[0,0,0]),o=[r],a=r_;o[1]=s(r,a.neck),o[2]=s(o[1],a.neck2,a.neck),o[3]=s(o[2],a.head,a.neck2),o[4]=s(r,a.tail);let l=[];[["fore",1,5],["fore",-1,9],["hind",1,13],["hind",-1,17]].forEach(([x,_,g])=>{let p=a[x].map(O=>[O[0]*_,O[1],O[2]]),M=r,E=[0,0,0],v=[];p.forEach((O,R)=>{M=o[g+R]=s(M,O,E),E=O,v.push(M)}),l.push({L:v,hind:x==="hind",at:{fore1:.25,"fore-1":.75,hind1:0,"hind-1":.5}[x+_]})});let c=new Vr(i,t);c.add(r),c.updateMatrixWorld(!0),c.bind(new Gr(o)),c.frustumCulled=!1;let h=o[3],u=[],d=bh(.17,.044,1.1,e?"#5a3d2a":"#875937","#d9c2a6");for(let x of[1,-1]){let _=Ke(d,t);_.position.set(x*.042,.055,-.022),_.rotation.set(-.35,x*-.5,-x*.95,"YXZ"),h.add(_),u.push({e:_,s:x,z:-x*.95,y:x*-.5,next:1+Math.random()*4,t:1});let g=Ke(new Sn(.0185,14,12),zf);g.position.set(x*.0435,.035,.066),h.add(g)}e&&h.add(l_(ur("#8c7358",{scale:.4,fill:1.1})));let f=new Ge;return f.add(c),f.scale.setScalar(n),{g:f,B:o,legs:l,ears:u,head:h,neck:o[1],neck2:o[2],tail:o[4],root:r}}function Sh(i,t,e,{speed:n=.55,phase:s=0,wait:r=[4,9],seed:o=1,near:a=30}={}){let{camera:l,height:c,rng:h}=i,u=h(91+o*7),d=new U,f=new U,x=0,_=0,g=1.5+u()*3,p=0,M=0,E=s,v=.9,O=0,R=0,P=3+u()*5,N=0,S=0,y=()=>[e[x%e.length],e[(x+1)%e.length]],D=J=>{let[Z,W]=y(),j=Yi(W[0]-Z[0],W[1]-Z[1]),q=Wi(1,_/j),tt=yi(Z[0],W[0],q),H=yi(Z[1],W[1],q);t.g.position.set(tt,c(tt,H),H);let ht=$n(W[0]-Z[0],W[1]-Z[1])-t.g.rotation.y;ht=$n(ae(ht),Pn(ht)),t.g.rotation.y+=ht*(J?1-Bf(-J*1.6):1);let rt=t.g.rotation.y,et=c(tt+ae(rt)*.4,H+Pn(rt)*.4)-c(tt-ae(rt)*.4,H-Pn(rt)*.4);return t.g.rotation.x=oi(t.g.rotation.x,-$n(et,.8),4,J||9),j};return t.g.rotation.order="YXZ",D(0),i.scene.add(t.g),(J,Z,W)=>{let j=l.position.distanceTo(t.g.position);if(j>82){t.g.visible=!1;return}if(t.g.visible=!0,W){if(M){_+=n*p*Z;let et=D(Z);_>=et&&(_=0,x++,u()<.7&&(M=0,g=r[0]+u()*(r[1]-r[0])))}else(g-=Z)<=0&&R<.3&&(M=1);(P-=Z)<=0&&(R=1,P=7+u()*9),R=qi(0,R-Z*.3)}p=oi(p,M,2.4,W?Z:9);let q=j<a?ie(0,.5,R):0;O=oi(O,q,2.6,W?Z:9),v=oi(v,M?.12:1-qi(O,ie(0,.6,R)),1.5,W?Z:9);let tt=W&&!M?ae(J*7.5+s)*.02*(1-O):0,H=W?ae(J*1.7+s*3):0;t.head.getWorldPosition(f),d.copy(l.position).sub(f);let ht=$n(d.x,d.z)-t.g.rotation.y;ht=$n(ae(ht),Pn(ht)),N=oi(N,cr(ht,-1.5,1.5)*O,3,W?Z:9),S=oi(S,cr(-d.y/qi(1,Yi(d.x,d.z)),-.3,.3)*O,3,W?Z:9);let rt=ae(E*fr*2)*.045*p;t.neck.rotation.set(v*1.42-.06+rt+p*.14+H*.008,N*.28,0),t.neck2.rotation.set(v*.5-rt*.6,N*.32,0),t.head.rotation.set(-v*.62+S+tt-p*.1,N*.4,N*.06+(W?ae(J*.5+s)*.02:0)),t.root.position.y=-v*.035+vi(ae(E*fr*2))*.012*p,t.root.rotation.x=v*.055,t.root.scale.x=1+H*.008;for(let et of t.ears){W&&(et.next-=Z,et.next<0&&(et.next=.8+u()*4,et.t=0),et.t=Wi(1,et.t+Z*3.2));let at=ae(et.t*Fn*2)*(1-et.t);et.e.rotation.z=et.z+et.s*(at*.4+O*.35),et.e.rotation.y=et.y+at*.5-et.s*O*.25}t.tail.rotation.set(-.12-R*.9,0,W?ae(J*11+s)*.45*ie(.72,.95,ae(J*.8+s*2)):0),W&&(E+=Z*n*p/.86);for(let{L:et,hind:at,at:Et}of t.legs){let it=((E+Et)%1+1)%1,pt=it<.64?it/.64:0,ut=it>=.64?(it-.64)/.36:0,_t=it<.64?yi(-1,1,pt):-Pn(ut*Fn)*-1,Mt=ae(ut*Fn),Ct=p,$t=v*(at?0:.1)*(Et===.25?1:-.6);at?(et[0].rotation.x=(_t*.28-Mt*.2)*Ct,et[1].rotation.x=Mt*.62*Ct,et[2].rotation.x=-Mt*.72*Ct,et[3].rotation.x=(Mt*.75-.1*_t)*Ct):(et[0].rotation.x=(_t*.3-Mt*.12)*Ct-$t,et[1].rotation.x=-Mt*.5*Ct,et[2].rotation.x=Mt*1.05*Ct,et[3].rotation.x=(Mt*.7-.1*_t)*Ct+$t)}}}function c_(){return[[0,0,.2,0,.124,0,.34,.012,.142,.98,.07],[0,0,.27,.055,.1,0,.38,.055,.1,1,.06],[0,0,.1,-.03,.062,0,.2,0,.11,1,.07],[0,0,.1,-.06,.045,0,-.13,-.11,.034,1.5,.05],[0,0,.41,0,.128,0,.47,.005,.114,1.08,.06],[1,0,.515,0,.112,0,.53,.005,.108,1.1,.05],[1,0,.555,.06,.05,0,.5,.1,.022,1,.03],...jr(i=>[[1,i*.052,.525,.066,.05,i*.058,.51,.06,.052,1,.02],[1,i*.058,.6,.015,.034,i*.098,.705,-.015,.006,.8,.025],[0,i*.112,.395,-.01,.066,i*.118,.24,-.035,.062,.72,.05],[0,i*.116,.25,-.035,.06,i*.082,.06,-.075,.034,.66,.04],[0,i*.082,.07,-.075,.033,i*.034,-.07,-.115,.013,.7,.03],[0,i*.05,.09,.04,.05,i*.052,.02,.055,.033,1,.03],[0,i*.052,.012,.055,.017,i*.046,-.004,.105,.012,1,.01],[0,i*.055,.012,.055,.016,i*.076,-.004,.1,.011,1,.01],[0,i*.055,.012,.055,.016,i*.06,-.006,.02,.011,1,.01]])]}function Nf(i,t,e,n,s,r,o){let a=Xi(t*22,e*22,n*22),l=Xi(t*60,e*60,n*60),c=nn("#3a2a1e"),h=nn("#7d5f43"),u=nn("#c9a67a"),d=nn("#eadfc9");i.copy(h).lerp(c,ie(.42,.66,a)*.75).lerp(u,ie(.6,.8,l)*.4);let f=ie(.088,.112,vi(t)-n*.42+.03*(a-.5)),x=ie(-.05,.4,o)*(1-f);if(e<.45&&e>0){let _=a*3.4+ae(t*46)*.5,g=ae(e*235+_),p=ie(.4,.27,e),M=ie(.62,.8,Xi(t*70,e*16,3));i.lerp(nn("#b59673"),x*.7).lerp(d,x*ie(.35,.75,l)*.45).lerp(c,x*p*ie(.25,.8,g)*.62).lerp(c,x*(1-p)*M*.7),i.lerp(d,ie(.05,.022,Yi(t*.62,e-.428))*x*.9)}if(f>.5&&e<.43){let _=ie(.7,.82,Xi(t*34,e*44,n*34));i.lerp(c,.35).lerp(d,_*.55),e<.2&&i.lerp(c,ie(.1,.7,ae(e*120))*.5)}if(e>.44&&o>-.15&&n>.015){let _=vi(t)-.05,g=Yi(_*.95,e-.525),p=$n(e-.525,_);if(g<.088){let M=.5+.5*ae(p*22+a*3);i.copy(u).lerp(nn("#a4703f"),ie(.02,.07,g)*.75).lerp(h,M*.4),i.lerp(c,ie(.066,.076,g)*ie(.09,.08,g)*.95),i.lerp(c,ie(.036,.029,g)*.8)}i.lerp(d,ie(.022,.008,vi(vi(t)*.75-(e-.535)*.6))*ie(.53,.56,e)*ie(.615,.59,e)*.9),vi(t)<.02&&e<.54&&i.lerp(d,.7)}e>.62&&i.lerp(c,.75),e<.07&&n>.01&&i.copy(u).lerp(d,.4),e<.012&&n>.02&&i.copy(nn("#2a221c"))}function h_(i,t){let e=new Ge,n=new Ge;n.position.y=.47;let s=hr({kind:"feather",scale:1,fill:1.5,rim:1.15});e.add(Ke(i,s));let r=Ke(t,hr({kind:"fur",scale:.42,fill:1.6,rim:1.15}));r.position.y=-.47,n.add(r),e.add(n);let o=new We({roughness:.18,emissive:"#ffffff",emissiveIntensity:.8}),a=document.createElement("canvas");a.width=a.height=128;let l=a.getContext("2d");l.fillStyle="#0a0705",l.fillRect(0,0,128,128);let c=l.createRadialGradient(64,64,14,64,64,58);c.addColorStop(0,"#ffcf4d"),c.addColorStop(.55,"#e8921c"),c.addColorStop(.86,"#8a430b"),c.addColorStop(1,"#0a0705"),l.fillStyle=c,l.beginPath(),l.arc(64,64,58,0,7),l.fill();for(let f=0;f<90;f++){let x=f/90*fr;l.strokeStyle=f%2?"rgba(255,226,130,.32)":"rgba(110,48,6,.35)",l.lineWidth=1.4,l.beginPath(),l.moveTo(64+Pn(x)*28,64+ae(x)*28),l.lineTo(64+Pn(x)*54,64+ae(x)*54),l.stroke()}l.fillStyle="#040303",l.beginPath(),l.arc(64,64,27,0,7),l.fill(),l.fillStyle="rgba(255,255,255,.95)",l.beginPath(),l.arc(47,43,7.5,0,7),l.fill(),l.fillStyle="rgba(200,240,255,.5)",l.beginPath(),l.arc(80,82,4,0,7),l.fill(),o.map=o.emissiveMap=new er(a),o.map.colorSpace=rn;let h=[],u=ur("#6d5138",{scale:.4,fill:1.3});for(let f of[1,-1]){let x=new Ge;x.position.set(f*.049,.056,.0925),x.rotation.y=f*.16,n.add(x),x.add(Ke(new fs(.0268,30).translate(0,0,.0293),o),Ke(new Sn(.0285,16,12),new We({color:"#0b0806",roughness:.4})));let _=Ke(new Sn(.0335,18,10,0,fr,0,Fn*.5),u);_.rotation.x=-.95,x.add(_),h.push(_)}let d=Ke(Zn([[0,.03,.112,.013],[0,.012,.134,.0125],[0,-.012,.139,.0085],[0,-.03,.131,.0012]],9,5),ur("#2a241f",{scale:.4,rim:1.6,fill:1.6}));return d.scale.x=.85,n.add(d),{g:e,head:n,lids:h}}function u_(i,t){let{camera:e}=i,n=new U,s=0,r=0,o=0,a=0,l=0,c=3,h=0,u=0,d=0,f=t.g.rotation.y;return(x,_,g)=>{let p=n.copy(e.position).sub(t.g.position),M=p.length();if(M>60){t.g.visible=!1;return}t.g.visible=!0;let E=$n(p.x,p.z)-f;E=$n(ae(E),Pn(E)),g?((o-=_)<=0&&(o=.5+Math.random()*1.6,r=M<34?cr(E,-2.6,2.6):(Math.random()-.5)*3,l=Math.random()<.35?(Math.random()-.5)*.75:0,Math.random()<.12&&(d=1)),s=oi(s,r,11,_),a=oi(a,l,7,_),c-=_,c<0&&(c=2.5+Math.random()*5,h=1),h=qi(0,h-_*3.4),d=qi(0,d-_*.7)):(s=cr(E,-2.4,2.4),a=.06,h=0),u=oi(u,cr($n(-(p.y-.5),Yi(p.x,p.z)),-.5,.6),6,g?_:9),t.head.rotation.set(u,s,a,"YXZ"),t.head.position.x=g?ae(x*.9)*.004:0;let v=ae(Wi(1,h)*Fn);t.lids.forEach(P=>{P.rotation.x=-.95+v*1.55});let O=g?ae(x*1.4)*.008:0,R=d*ae(x*46)*.02;t.g.scale.set(1+O+d*.06+R,1+O*.4,1+O+d*.06-R)}}var f_=()=>[[0,0,.1,-.06,.086,0,.115,.05,.066,.92,.05],[0,0,.1,-.1,.07,0,.09,-.03,.075,1,.04],[0,0,.125,.06,.055,0,.185,.1,.045,.9,.04],[1,0,.205,.115,.049,0,.19,.165,.031,.88,.025],[1,0,.185,.125,.038,0,.175,.168,.024,1,.02],...jr(i=>[[0,i*.06,.085,-.07,.056,i*.066,.035,-.03,.03,.7,.03],[0,i*.065,.022,-.09,.02,i*.064,.018,0,.017,1,.015],[0,i*.034,.08,.07,.03,i*.036,.022,.095,.015,1,.02],[0,i*.036,.02,.09,.015,i*.036,.014,.12,.013,1,.01],[1,i*.03,.185,.142,.02,i*.024,.178,.165,.014,1,.015]])];function Ff(i,t,e,n,s,r){let o=Xi(t*60,e*60,n*60);i.set("#83694f").lerp(nn("#4d3b2c"),ie(-.1,.9,r)*.5+o*.3).lerp(nn("#e4d8c4"),ie(.2,.85,-r)*.85),n>.15&&e<.19&&i.lerp(nn("#e4d8c4"),.5)}var d_=()=>[[0,0,.06,.26,.1,0,.08,-.12,.15,.95,.07],[0,0,.1,-.1,.14,0,.17,-.42,.035,1,.06],[0,0,.09,.3,.09,0,.2,.37,.058,.95,.05],...jr(i=>[[0,i*.1,.13,.12,.08,i*.1,.19,-.18,.085,.7,.04],[0,i*.1,.18,-.16,.075,i*.035,.25,-.44,.02,.7,.03]]),[1,0,.17,.35,.06,0,.32,.4,.038,1,.03],[1,0,.32,.4,.037,0,.47,.345,.031,1,.03],[1,0,.47,.345,.031,0,.6,.335,.029,1,.03],[1,0,.6,.335,.029,0,.665,.385,.034,1,.03],[1,0,.665,.39,.036,0,.645,.445,.024,.9,.02]];function p_(i,t,e,n,s,r){let o=Xi(t*18,e*40,n*9);i.set("#f2f4ef").lerp(nn("#a9bcbf"),o*.28+ie(.2,-.6,r)*.35),n>.452&&e>.6&&i.set("#1a1512")}async function Hf(i){let{scene:t,LOW:e,breathe:n,S:s,trailAt:r,height:o,snag:a}=i,l=[],c=e?.0185:.0145,h=P=>(P.traverse(N=>{N.isMesh&&(N.castShadow=!e)}),P),u=hr({fill:.95,rim:1.2}),d=await Uf(!1,c,n),f=await Uf(!0,c,n),x=Mh(d,u,{size:1.12}),_=Mh(d,u,{size:.7}),g=Mh(f,u,{stag:!0,size:1.5}),p=[[5.2,82.5],[8.4,81.5],[11.2,79.6],[9.4,78],[6,79.6]];l.push(Sh(i,x,p,{speed:.52,phase:.1,wait:[6,12],seed:0}),Sh(i,_,p.map(([P,N])=>[P-2.7,N+.5]),{speed:.56,phase:1.7,wait:[4,8],seed:1})),l.push(Sh(i,g,[[73.4,-110],[76.6,-109.2],[80,-109.8],[77,-110.8]],{speed:.45,phase:.4,wait:[7,13],seed:3,near:60})),[x,_,g].forEach(P=>h(P.g));let M=c_(),E=e?.0105:.0078,v=await _i(M.filter(P=>P[0]===0),{cell:E,k:.04,paint:Nf,breathe:n}),O=await _i(M.filter(P=>P[0]===1),{cell:E,k:.04,paint:Nf,breathe:n}),R=h_(v,O);R.g.position.copy(a.perch),R.g.rotation.y=a.face,t.add(h(R.g)),l.push(u_(i,R));{let P=f_(),N=e?.012:.009,S=hr({scale:.45,fill:1.15}),y=new Ge,D=new Ge;D.position.set(0,.18,.1);let J=Ke(await _i(P.filter(pt=>pt[0]===1),{cell:N,k:.03,paint:Ff,breathe:n}),S);J.position.set(0,-.18,-.1),D.add(J),y.add(Ke(await _i(P.filter(pt=>pt[0]===0),{cell:N,k:.03,paint:Ff,breathe:n}),S),D);let Z=bh(.125,.019,1.2,"#7a6048","#d8b49a"),W=[];for(let pt of[1,-1]){let ut=Ke(Z,S);ut.position.set(pt*.02,.06,0),ut.rotation.set(-.32,0,-pt*.16),D.add(ut),W.push(ut);let _t=Ke(new Sn(.0098,10,8),zf);_t.position.set(pt*.038,.034,.036),D.add(_t)}let j=Ke(new Hi(.036,3),ur("#efe6d6",{scale:.4}));j.position.set(0,.115,-.155),y.add(j),y.scale.setScalar(1.35),t.add(h(y));let q=i.rng(55),tt=()=>{let pt=yi(s.aboutStart+4,s.aboutEnd-4,q()),ut=r(pt),_t=r(pt+1).sub(ut).normalize(),Mt=(q()<.5?-1:1)*(1.9+q()*2.2),Ct=ut.x+_t.z*Mt,$t=ut.z-_t.x*Mt;return new U(Ct,o(Ct,$t),$t)},H=tt(),ht=tt(),rt=-1,et=1,at=H.clone(),Et=0,it=new U;l.push((pt,ut,_t)=>{if(_t)if(rt<0)et-=ut,et<=0&&(H.distanceTo(ht)<.5&&(ht=tt()),at.copy(H),it.copy(ht).sub(H),it.setLength(Wi(.75,it.length())).add(H),it.y=o(it.x,it.z),rt=0,y.rotation.y=$n(it.x-H.x,it.z-H.z));else{rt+=ut/.34;let $t=Wi(1,rt);H.lerpVectors(at,it,$t),H.y+=ae($t*Fn)*.2,$t>=1&&(rt=-1,H.copy(it),et=q()<.3?2+q()*3.5:.1+q()*.18,Et=et>1?1:0)}y.position.copy(H);let Mt=rt<0?0:ae(Wi(1,rt)*Fn),Ct=oi(D.rotation.x,rt<0&&Et?-.28:.05,6,ut);y.rotation.x=-Mt*.28,y.scale.set(1.35*(1-Mt*.06),1.35*(1-Mt*.04),1.35*(1+Mt*.16)),D.rotation.x=Ct,D.position.y=.18+(_t&&rt<0?ae(pt*17)*.0014:0),W.forEach(($t,ee)=>{$t.rotation.x=-.32-Mt*.9+(_t&&rt<0?qi(0,ae(pt*2.1+ee*1.9))**8*.55:0)})})}{let P=d_(),N=await _i(P,{cell:e?.02:.015,k:.04,bones:2,soft:.1,paint:p_,breathe:n}),S=hr({scale:1.6,soft:1,fill:1.25,rim:1.2,rough:.7}),y=ur("#d9682a",{scale:.4,fill:1.7}),D=i.lake;[0,1].forEach(J=>{let Z=new Ge,W=new us,j=new us;j.position.set(0,.2,.36),W.add(j);let q=new Vr(N,S);q.add(W),q.updateMatrixWorld(!0),q.bind(new Gr([W,j])),q.frustumCulled=!1,Z.add(q);let tt=Ke(Zn([[0,.448,.095,.017],[0,.433,.14,.0125],[0,.425,.17,.008]],8,3),y);j.add(tt),Z.scale.setScalar(J?1.3:1.45),t.add(h(Z)),l.push((H,ht,rt)=>{if(Z.visible=Of(i.camera,D,95),!Z.visible)return;let et=(rt?H*.045:1.1)+J*.3+2.1,at=.5+.1*ae(et*2.3+J),Et=D.x+Pn(et)*D.rx*at+J*.9,it=D.z-1.5+ae(et)*D.rz*at,pt=.01,ut=D.x+Pn(et+pt)*D.rx*at+J*.9,_t=D.z-1.5+ae(et+pt)*D.rz*at;Z.position.set(Et,i.waterY-.035+(rt?ae(H*1.3+J*2)*.008:0),it),Z.rotation.set(0,$n(ut-Et,_t-it),rt?ae(H*.9+J)*.015:0);let Mt=rt?ie(.86,.97,ae(H*.21+J*2.4)):0;j.rotation.set(Mt*2.25+(rt?ae(H*.8+J)*.03:0),rt?ae(H*.33+J*1.7)*.28*(1-Mt):.2,0),i.wake(J,Et,it,Z.rotation.y)})})}{let P=ur("#8fb7b4",{scale:.35,soft:.6,fill:1.5,rim:1.6});P.roughness=.28;let N=new Ge,S=Zn([[0,0,.17,.006],[0,.004,.12,.03],[0,.008,.03,.046],[0,.004,-.08,.03],[0,0,-.16,.011]],10,4);S.scale(.55,1,1),N.add(Ke(S,P));for(let[W,j,q,tt,H,ht]of[[0,.012,-.15,.1,.05,.7],[0,-.012,-.15,.1,.05,2.45],[0,.045,.02,.06,.05,.5]]){let rt=bh(tt,H,0,"#7fa9a6","#a8cfcb");rt.rotateY(Fn/2),rt.rotateX(-ht);let et=Ke(rt,P);et.position.set(W,j,q),N.add(et)}N.visible=!1,t.add(N);let y=2.5,D=-1,J=0,Z=new U;l.push((W,j,q)=>{if(!q){N.visible=!1;return}if(D<0){if((y-=j)>0)return;let ht=i.camera.position,rt=Of(i.camera,i.lake,60),et=i.river.focus(i.river.s())>.4;if(!rt&&!et){y=1;return}if(rt){let at=Math.random()*fr,Et=.25+Math.random()*.4;Z.set(i.lake.x+Pn(at)*i.lake.rx*Et,0,i.lake.z+2+ae(at)*i.lake.rz*Et)}else{let at=ht.x+6+Math.random()*11;Z.set(at,0,i.river.z(at)+(Math.random()-.5)*2.4)}J=Math.random()*fr,D=0,N.scale.setScalar(rt?2.1:1.25),i.ripple(Z.x,Z.z)}D+=j/.95;let tt=Wi(1,D),H=(ht=>ht?1.9:1.15)(N.scale.x>2);N.visible=!0,N.position.set(Z.x+ae(J)*tt*H,i.waterY-.06+ae(tt*Fn)*H*.52,Z.z+Pn(J)*tt*H),N.rotation.set(-Pn(tt*Fn)*1.05,J,ae(W*26)*.16,"YXZ"),D>=1&&(D=-1,N.visible=!1,y=2.4+Math.random()*4.5,i.ripple(N.position.x,N.position.z))})}return l}var Of=(i,t,e)=>Yi(i.position.x-t.x,i.position.z-t.z)<e;async function kf(i,t,e){let n=i,s=new Float32Array(n*n),r=t(71),o=[];for(let u=0;u<46;u++){let d=1+Math.pow(r(),1.5)*15,f=r()*Math.PI*2;o.push([Math.round(Math.cos(f)*d),Math.round(Math.sin(f)*d),r()*6.283,1/Math.pow(d,1.05)])}for(let[u,d,f,x]of o)if(!(!u&&!d)){await e();for(let _=0;_<n;_++)for(let g=0;g<n;g++)s[_*n+g]+=Math.sin((u*g+d*_)/n*6.28318+f)*x}let a=Array.from({length:30},()=>[r(),r()]),l=new Uint8Array(n*n*4),c=0;for(let u of s)c=Math.max(c,Math.abs(u));for(let u=0;u<n;u++){u%8===0&&await e();for(let d=0;d<n;d++){let f=(O,R)=>s[(R+n)%n*n+(O+n)%n],x=(f(d+1,u)-f(d-1,u))/c*n*.075,_=(f(d,u+1)-f(d,u-1))/c*n*.075,g=9,p=9,M=d/n+f(d,u)/c*.035,E=u/n+f(d+31,u+17)/c*.035;for(let[O,R]of a){let P=Math.abs(M-O)%1,N=Math.abs(E-R)%1;P=Math.min(P,1-P),N=Math.min(N,1-N);let S=Math.sqrt(P*P+N*N);S<g?(p=g,g=S):S<p&&(p=S)}let v=(u*n+d)*4;l[v]=127.5+Math.max(-1,Math.min(1,x))*127,l[v+1]=127.5+Math.max(-1,Math.min(1,_))*127,l[v+2]=127.5+f(d,u)/c*127,l[v+3]=255*Math.pow(1-Math.min(1,(p-g)*9),3)}}let h=new tr(l,n,n,yn);return h.wrapS=h.wrapT=Oi,h.magFilter=Un,h.minFilter=Tn,h.generateMipmaps=!0,h.anisotropy=4,h.needsUpdate=!0,h}var m_="attribute float aDepth; varying vec3 vW; varying float vD; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; vD = aDepth; gl_Position = projectionMatrix * viewMatrix * w; }",g_=i=>`
  uniform float uTime, uFogD, uFlow, uGlow, uReady, uCalm; uniform vec3 uMoon, uFog, uProbe; uniform vec2 uHalf; uniform vec3 uLP[${i}], uLC[${i}]; uniform vec4 uRip, uWake[2]; uniform sampler2D uWaves; uniform samplerCube uEnv;
  varying vec3 vW; varying float vD;
  float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
  void main(){
    vec2 p = vW.xz; float t = uTime; vec2 fl = vec2(t * .34 * uFlow, t * .02);
    vec3 E = cameraPosition - vW; float dist = length(E); vec3 V = E / dist; float farK = 1. / (1. + dist * .045);
    vec4 a = texture2D(uWaves, p * .043 - fl * .06 + vec2(0., t * .006)), b = texture2D(uWaves, p.yx * .118 + vec2(t * .013, -t * .034 * uFlow - t * .008)), c = texture2D(uWaves, p * .41 - fl * .3 + vec2(-t * .021, t * .027));
    vec2 sl = ((a.rg - .5) * 1.1 + (b.rg - .5) * .8 + (c.rg - .5) * .55 * farK) * mix(1., .36, uCalm);
    float shore = smoothstep(0., .55, vD); sl *= .35 + .65 * shore;
    // anel do cursor ou do peixe
    float rt = t - uRip.z, rd = distance(p, uRip.xy), ring = 0.; if (rt > 0. && rt < 6.) { float w = rd - rt * 1.5; ring = sin(w * 7.) * exp(-w * w * 1.3) * exp(-rt * .75) * smoothstep(0., .25, rd); sl += (p - uRip.xy) / max(rd, .05) * ring * .55; }
    // esteira dos cisnes: um V que se abre atrás deles
    float wakeL = 0.; for (int i = 0; i < 2; i++) { vec2 q = p - uWake[i].xy; float al = -dot(q, uWake[i].zw), ac = dot(q, vec2(uWake[i].w, -uWake[i].z)); if (al > -.5 && al < 9.) { float arm = abs(ac) - (al + .3) * .34; float w = exp(-arm * arm * mix(34., 5., clamp(al / 9., 0., 1.))) * pow(clamp(1. - al / 9., 0., 1.), 1.6) * (.5 + .5 * sin(al * 5.5 - t * 3.)) * smoothstep(-.5, .3, al); sl += vec2(uWake[i].w, -uWake[i].z) * sign(ac) * w * cos(arm * 24.) * .5; wakeL += w; } }
    vec3 n = normalize(vec3(-sl.x * .30, 1., -sl.y * .30)); float nv = clamp(dot(n, V), 0., 1.), fres = .025 + .975 * pow(1. - nv, 5.);
    fres = mix(fres, 1., .10); vec3 R = reflect(-V, n); R.y = abs(R.y) + .012;
    // a foto em cubo foi tirada em uProbe; corrige pela caixa das margens
    vec3 o = vW - uProbe, q1 = (vec3(uHalf.x, 34., uHalf.y) - o) / R, q2 = (vec3(-uHalf.x, -34., -uHalf.y) - o) / R; vec3 fm = max(q1, q2); float k = min(min(fm.x, fm.y), fm.z); vec3 D = normalize(o + R * k);
    vec3 sky = mix(uFog, vec3(.012,.045,.075), smoothstep(0., .5, R.y)); vec3 env = mix(sky, min(textureCube(uEnv, D).rgb, vec3(.46)), uReady);
    float m = max(dot(R, uMoon), 0.);
    // corpo da água: raso esverdeado, fundo escuro, claridade espalhada pela lua
    float deep = 1. - exp(-max(vD, 0.) * 1.15); vec3 body = mix(vec3(.050,.105,.088), vec3(.004,.034,.046), deep) + vec3(.008,.050,.054) * (a.b * .6 + b.b * .4) * (1. - .45 * uCalm);
    vec3 col = mix(body, env, clamp(fres * 1.25, 0., 1.));
    // caminho da lua: faíscas que só acendem nas ondas certas
    float gl = min(pow(m, 900.) * 1.5, .8) + pow(m, 90.) * .05; col += vec3(.86,.98,.96) * gl * smoothstep(.36, .72, c.b);
    // veios bioluminescentes: mais vivos no rio, junto da margem, das lanternas e de quem passa a mão na água
    float vein = texture2D(uWaves, p * .16 - fl * .16 + sl * .05).a * texture2D(uWaves, p * .097 + vec2(t * .009, -t * .006) - fl * .09).a; float near = 0.; vec3 lamp = vec3(0.);
    for (int i = 0; i < ${i}; i++) { vec2 d = p - uLP[i].xz; vec2 toC = normalize(cameraPosition.xz - uLP[i].xz); float al = dot(d, toC), ac = dot(d, vec2(toC.y, -toC.x)) + sl.x * .55; float pool = exp(-dot(d, d) * .62), streak = al > 0. ? exp(-ac * ac * 9. - al * .42) : 0.; lamp += uLC[i] * (pool * (.42 + .5 * b.b) + streak * .85 * (.4 + c.b)); near += pool; }
    col += lamp; col += vec3(.10,.62,.58) * vein * uGlow * (.16 + .9 * near + .55 * (1. - shore));
    vec2 q = p * 1.7 + vec2(-t * .3 * uFlow, t * .02), cell = floor(q); float h = hash(cell), sp = (1. - smoothstep(0., .16, length(fract(q) - .5 + (vec2(hash(cell + 3.), hash(cell + 7.)) - .5) * .6))) * step(.955, h) * pow(.5 + .5 * sin(t * 1.9 + h * 90.), 2.); col += vec3(.42,1.,.92) * sp * uGlow * 2.4;
    col += vec3(.45,.95,.92) * (max(ring, 0.) * .32 + wakeL * .06);
    // espuma fina onde a água encosta na terra
    float lap = vD + (b.b - .5) * .10 + sin(t * .8 + p.x * .7) * .012, foam = smoothstep(.10, .035, lap) * smoothstep(-.01, .03, lap) * (.35 + .65 * c.b); col += vec3(.30,.44,.42) * foam * .55;
    float fog = 1. - exp(-uFogD * uFogD * dist * dist); gl_FragColor = vec4(mix(col, uFog, fog), smoothstep(-.005, .15, lap));
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`;function Vf(i,t){return new ze({uniforms:i,vertexShader:m_,fragmentShader:g_(t),transparent:!0,depthWrite:!0})}var{sin:Gf,cos:Wf,abs:cv,max:x_,min:hv,PI:__}=Math,v_=__*2;function dr(i,{wet:t=0,moss:e=1}={}){let n=new We({roughness:.9,metalness:0}),s=i==="rock";return n.onBeforeCompile=r=>{r.vertexShader=`varying vec3 vE; varying float vUp, vSeed, vH;
`+r.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
        { mat3 im = mat3(modelMatrix); vSeed = 0.; float sc = 1.; vec4 wp = vec4(position, 1.);
          #ifdef USE_INSTANCING
            im = im * mat3(instanceMatrix); wp = instanceMatrix * wp; vSeed = fract(instanceMatrix[3][0] * 7.13 + instanceMatrix[3][2] * 3.7);
          #endif
          wp = modelMatrix * wp; vH = wp.y; sc = length(im[0]); vE = position * sc + vSeed * 17.; vUp = normalize(im * (objectNormal / (sc * sc))).y; }`),r.fragmentShader=`varying vec3 vE; varying float vUp, vSeed, vH;
      float hh(vec3 p){ return fract(sin(dot(p, vec3(127.1,311.7,74.7))) * 43758.5453); }
      float vn(vec3 p){ vec3 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(mix(hh(i),hh(i+vec3(1,0,0)),f.x),mix(hh(i+vec3(0,1,0)),hh(i+vec3(1,1,0)),f.x),f.y),mix(mix(hh(i+vec3(0,0,1)),hh(i+vec3(1,0,1)),f.x),mix(hh(i+vec3(0,1,1)),hh(i+vec3(1,1,1)),f.x),f.y),f.z); }
`+r.fragmentShader.replace("#include <color_fragment>",`
        float big = vn(vE * 2.6), midN = vn(vE * 9.), grain = vn(vE * 46.), hgt; vec3 tint = vColor_();
        ${s?`float crack = 1. - smoothstep(0., .055, abs(vn(vE * 3.4 + 9.) - .5)); vec3 base = mix(vec3(.105,.125,.13), vec3(.30,.335,.335), big * .7 + midN * .4); base *= .74 + grain * .52; base *= 1. - crack * .46;
          float lich = smoothstep(.66, .78, vn(vE * 6.2 + 31.)) * smoothstep(-.2, .5, vUp); base = mix(base, vec3(.42,.50,.42) * (.7 + grain * .5), lich * .55); hgt = midN * .5 + grain * .16 - crack * .5;`:"float ang = atan(vE.x, vE.z); float fur1 = vn(vec3(ang * 5.5, vE.y * 1.7, big * 3.)), fur2 = vn(vec3(ang * 15., vE.y * 5., 3.)); float ridge = smoothstep(.28, .72, fur1 * .7 + fur2 * .4); vec3 base = mix(vec3(.030,.021,.016), vec3(.235,.175,.125), ridge); base *= .72 + grain * .55; hgt = ridge * .9 + grain * .14;"}
        // musgo: almofadas verdes nas faces viradas para o céu e nos vãos úmidos
        float mossA = smoothstep(${s?".30, .74":".12, .62"}, vUp + (big - .5) * .95 + (midN - .5) * .35) * ${e.toFixed(2)}; float tuft = vn(vE * 58.) * .6 + vn(vE * 19.) * .4; vec3 mossC = mix(vec3(.012,.036,.024), vec3(.085,.165,.075), tuft * .7 + (big - .3) * .6);
        diffuseColor.rgb = mix(base, mossC, mossA) * tint; hgt = mix(hgt, tuft * .55 + .4, mossA);
        ${t?"float wetA = 1. - smoothstep(-.52, -.36, vH + (midN - .5) * .07); diffuseColor.rgb *= 1. - wetA * .52;":"float wetA = 0.;"}`.replace("vColor_()","TINT")).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
 roughnessFactor = mix(mix(.86, 1., mossA), .22, wetA);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        { vec3 dx = dFdx(-vViewPosition), dy = dFdy(-vViewPosition); vec3 r1 = cross(dy, normal), r2 = cross(normal, dx); float dt = dot(dx, r1), far = 1. - smoothstep(4., 24., length(vViewPosition));
          vec3 b = normal - (r1 * dFdx(hgt) + r2 * dFdy(hgt)) * sign(dt) * .02 * far / max(abs(dt), 1e-9); if (dot(b, b) < 1e6) normal = normalize(b); }`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        totalEmissiveRadiance += diffuseColor.rgb * mix(vec3(.015,.05,.06), vec3(.09,.17,.18), .5 + .5 * vUp);`).replace(/\bTINT\b/,`
#ifdef USE_COLOR
 vColor
#else
 vec3(1.)
#endif
`)},n.customProgramCacheKey=()=>`earth-${i}-${t}-${e}`,n}function ms(i,t=3,{flat:e=1,cuts:n=11,noise:s}={}){let r=new Hi(1,t);r.deleteAttribute("uv"),r.deleteAttribute("normal");let o=La(r),a=o.attributes.position,l=[];for(let f=0;f<n;f++){let x=new U(i()*2-1,(i()*2-1)*.9,i()*2-1).normalize();l.push([x,.56+i()*.3])}e<1&&l.push([new U(.04*(i()-.5),1,.04*(i()-.5)).normalize(),.5]);let c=new U,h=i()*40,u=.82+i()*.4,d=.82+i()*.4;for(let f=0;f<a.count;f++){c.fromBufferAttribute(a,f);for(let[_,g]of l){let p=c.dot(_)-g;p>0&&c.addScaledVector(_,-p*.9)}let x=1+.13*s(c.x*1.9+h,c.z*1.9+c.y*1.3)+.05*s(c.x*5.2+h,c.z*5.2-c.y*4.1);c.multiplyScalar(x*1.18),a.setXYZ(f,c.x*u,x_(-.42,c.y*e*.84),c.z*d)}return o.computeVertexNormals(),o}var Xf=(i,t,e,n=.07)=>Array.from({length:t},(s,r)=>{let o=r/t*v_+(e()-.5)*.6,a=i*(1.5+e());return[0,Wf(o)*i*.4,.3+e()*.16,Gf(o)*i*.4,n*1.1,Wf(o)*a,-.05,Gf(o)*a,n*.55,1,.16]}),qf=i=>[[0,0,-.2,0,.235,.03,.75,.01,.165,1,.12],[0,.03,.72,.01,.168,-.02,1.72,-.03,.125,1,.12],[0,-.02,1.7,-.03,.122,-.06,2.02,-.05,.055,1,.08],[0,.03,1.72,.02,.07,.07,1.94,.03,.018,1,.06],[0,-.07,1.7,.05,.05,-.1,1.86,.07,.014,1,.06],[0,0,1.2,0,.1,.2,1.4,.05,.068,1,.1],[0,.2,1.4,.05,.068,.5,1.52,.09,.05,1,.05],[0,.5,1.52,.09,.05,.86,1.5,.14,.036,1,.05],[0,.86,1.5,.14,.036,1.12,1.6,.12,.014,1,.04],[0,.7,1.52,.11,.032,.84,1.7,.2,.01,1,.04],[0,-.08,.95,-.05,.06,-.32,1.12,-.12,.028,1,.08],[0,-.32,1.12,-.12,.028,-.4,1.3,-.2,.01,1,.04],...Xf(.3,6,i)],Yf=i=>[[0,-1.6,.24,0,.25,0,.22,.05,.235,1,.1],[0,0,.22,.05,.235,1.5,.2,-.04,.2,1,.1],[0,1.48,.24,-.04,.13,1.82,.3,-.03,.03,1,.1],[0,1.45,.12,-.1,.1,1.72,.1,-.12,.02,1,.08],[0,-.5,.34,.05,.075,-.42,.78,.24,.045,1,.1],[0,-.42,.78,.24,.045,-.3,.98,.3,.014,1,.05],[0,.7,.3,-.1,.06,.85,.52,-.42,.03,1,.1],[0,-1.62,.24,0,.19,-1.72,.3,.03,.11,1,.12]],Zf=i=>[[0,0,-.2,0,.3,0,.42,0,.235,1,.14],[0,-.08,.4,.05,.13,-.13,.66,.08,.035,1,.1],[0,.1,.38,-.06,.12,.12,.52,-.08,.03,1,.1],...Xf(.36,7,i,.085)],Da=(i,t,e,n=.08)=>_i(i,{cell:t,k:n,breathe:e});var eo=document.documentElement,wh=(i,t=document)=>t.querySelector(i),$f=(i,t=document)=>[...t.querySelectorAll(i)],to=()=>eo.dataset.motion==="on",mn=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),Qe=(i,t,e)=>i+(t-i)*e,Ye=(i,t,e)=>{let n=mn((e-i)/(t-i));return n*n*(3-2*n)},Jf=matchMedia("(pointer:coarse)").matches,Eh=matchMedia("(hover:hover) and (pointer:fine)").matches,gs=wh("#world"),Kf=["inicio","pratica","trabalhos","sobre","contato"].map(i=>document.getElementById(i)),Th=performance.now(),y_=()=>globalThis.scheduler?.yield?scheduler.yield():new Promise(i=>{let t=new MessageChannel;t.port1.onmessage=i,t.port2.postMessage(0)});async function Pe(i){!i&&performance.now()-Th<8||(await y_(),Th=performance.now())}async function Sv(){let i=gs.getContext("webgl2",{alpha:!1,antialias:!1,depth:!0,stencil:!1,powerPreference:"high-performance"});if(!i)throw new Error("sem WebGL2");async function t(){let m=i.fenceSync(i.SYNC_GPU_COMMANDS_COMPLETE,0);i.flush();for(let T=0;T<400&&i.getSyncParameter(m,i.SYNC_STATUS)!==i.SIGNALED;T++)await new Promise(A=>setTimeout(A,8));i.deleteSync(m),Th=performance.now()}await t();let e=Jf||innerWidth<760||(navigator.hardwareConcurrency||8)<=4;function n(m){return()=>{m|=0,m=m+1831565813|0;let T=Math.imul(m^m>>>15,1|m);return T=T+Math.imul(T^T>>>7,61|T)^T,((T^T>>>14)>>>0)/4294967296}}function s(m){let T=n(m),A=[...Array(256).keys()];for(let z=255;z>0;z--){let k=T()*(z+1)|0;[A[z],A[k]]=[A[k],A[z]]}let C=new Uint8Array(512);for(let z=0;z<512;z++)C[z]=A[z&255];let V=(z,k,X)=>{let Y=z&7,F=Y<4?k:X,K=Y<4?X:k;return(Y&1?-F:F)+(Y&2?-2*K:2*K)},G=z=>z*z*z*(z*(z*6-15)+10);return(z,k)=>{let X=Math.floor(z),Y=Math.floor(k),F=X&255,K=Y&255;z-=X,k-=Y;let ct=G(z),yt=G(k),gt=C[F]+K,ft=C[F+1]+K;return Qe(Qe(V(C[gt],z,k),V(C[ft],z-1,k),ct),Qe(V(C[gt+1],z,k-1),V(C[ft+1],z-1,k-1),ct),yt)*.5}}let r=s(7),o=s(19),a=(m,T,A,C=4)=>{let V=0,G=.5,z=1;for(let k=0;k<C;k++)V+=G*m(T*z,A*z),z*=2.03,G*=.5;return V},l=m=>2.2*Math.sin(m*.07)+1.4*Math.sin(m*.023+1),c=m=>2.2*.07*Math.cos(m*.07)+1.4*.023*Math.cos(m*.023+1),h=3.4,u=-.55,d={x:78,z:-73,r:23},f={x:86,z:-97,rx:17,rz:11},x=(m,T)=>new U(m,0,T),_=[x(.4,104),x(0,95),x(0,86),x(1.2,76),x(-.6,66),x(-2.6,56),x(-3.6,46),x(-2,36),x(.6,27),x(1.6,19),x(5,l(5)+7),x(12,l(12)+6.6),x(20,l(20)+6.3),x(28,l(28)+6.8),x(36,l(36)+6.4),x(44,l(44)+6.8),x(52,l(52)+6.3),x(58,l(58)+5.6),x(61.4,l(61.4)+3.7),x(62.2,l(62.2)+1.3),x(62.8,l(62.8)-1.3),x(63.3,l(63.3)-3.9),x(64,-12),x(66.5,-21),x(64.8,-30),x(67.5,-39),x(71.5,-48),x(74.3,-56.5),x(75.8,-63)],g=new nr(_,!1,"centripetal"),p=900,M=g.getSpacedPoints(p),E=g.getLength(),v=m=>m/p*E;function O(m,T){let A=0,C=1/0;return M.forEach((V,G)=>{let z=(V.x-m)**2+(V.z-T)**2;z<C&&(C=z,A=G)}),v(A)}function R(m){let T=mn(m/E)*p,A=Math.min(p-1,Math.floor(T)),C=T-A;return M[A].clone().lerp(M[A+1],C)}let P=8,N=new Map;for(let m=0;m<p;m++){let T=M[m],A=M[m+1];for(let C=Math.floor((Math.min(T.x,A.x)-30)/P);C<=Math.floor((Math.max(T.x,A.x)+30)/P);C++)for(let V=Math.floor((Math.min(T.z,A.z)-30)/P);V<=Math.floor((Math.max(T.z,A.z)+30)/P);V++){let G=C*10007+V,z=N.get(G);z||N.set(G,z=[]),z.push(m)}}function S(m,T){let A=N.get(Math.floor(m/P)*10007+Math.floor(T/P));if(!A)return 40;let C=1e9;for(let V of A){let G=M[V],z=M[V+1],k=z.x-G.x,X=z.z-G.z,Y=mn(((m-G.x)*k+(T-G.z)*X)/(k*k+X*X||1)),F=(m-G.x-k*Y)**2+(T-G.z-X*Y)**2;F<C&&(C=F)}return Math.min(40,Math.sqrt(C))}let y=(m,T)=>Math.abs(T-l(m))/Math.sqrt(1+c(m)**2),D=(m,T)=>(Math.hypot((m-f.x)/f.rx,(T-f.z)/f.rz)-1)*Math.min(f.rx,f.rz),J=(m,T)=>Math.hypot(m-d.x,T-d.z)-d.r,Z=m=>71+5*r(m*.05,3.1)+Math.max(0,Math.abs(m)-26)*.6,W=(m,T)=>T-Z(m),j={x:75.8,z:-63,dx:.1,dz:-1};function q(m,T){let A=m-j.x,C=T-j.z,V=Math.hypot(A,C);if(V<4||V>95)return!1;let G=Math.hypot(j.dx,j.dz);return(A*j.dx+C*j.dz)/(V*G)>Math.cos((34-V*.12)*Math.PI/180)}function tt(m,T){let A=S(m,T),C=y(m,T),V=D(m,T),G=J(m,T),z=Math.min(A,C-1,Math.max(G,0)+2,Math.max(V,0)+4,Math.max(-W(m,T),0)+3),k=a(r,m*.013,T*.013)*7+a(o,m*.06,T*.06,3)*1.1;return k*=.18+.82*Ye(3,30,z),k+=Ye(30,95,z)*(4+a(o,m*.008,T*.008)*9),k-=1.7*(1-Ye(h-1.2,h+2.6,C)),k-=1.9*(1-Ye(-3,3,V)),k}let H=new ha({canvas:gs,context:i,antialias:!1,stencil:!1});H.debug.checkShaderErrors=!1,["WEBGL_multisampled_render_to_texture","EXT_color_buffer_float","EXT_color_buffer_half_float","OES_texture_float_linear","KHR_parallel_shader_compile","EXT_texture_filter_anisotropic"].forEach(m=>H.extensions.has(m));let rt=Math.min(devicePixelRatio||1,1.5),et=()=>({w:Math.max(1,gs.clientWidth||innerWidth),h:Math.max(1,gs.clientHeight||innerHeight)}),at=et();H.setPixelRatio(rt),H.setSize(at.w,at.h,!1),H.setClearColor("#163f4a",1),H.toneMapping=$r,H.toneMappingExposure=1.08,H.outputColorSpace=rn,H.shadowMap.enabled=!e,H.shadowMap.type=th;let Et=new js,it=new bt("#215866"),pt=.019;Et.fog=new ua(it,pt);let ut=new hn(50,at.w/at.h,.1,900),_t=()=>at.w/at.h<.8?64:at.w/at.h<1.2?56:46;ut.fov=_t(),ut.updateProjectionMatrix();let Mt={uTime:{value:0}},Ct=new U(.3,.46,-.9).normalize(),$t=new va("#6aa2b2","#0a171b",.8);Et.add($t);let ee=new Ma("#cdeeff",2.6);ee.castShadow=!e,ee.shadow.mapSize.set(2048,2048),Object.assign(ee.shadow.camera,{left:-46,right:46,top:46,bottom:-46,near:1,far:240}),ee.shadow.autoUpdate=!1,ee.shadow.bias=-6e-4,ee.shadow.normalBias=.09,Et.add(ee,ee.target);let jt=[new Zr("#ffe7a8",0,14,1.6),new Zr("#ffe7a8",0,14,1.6)];jt.forEach(m=>Et.add(m));function Kt(m,T,A,C){let V=document.createElement("canvas");V.width=m,V.height=T,A(V.getContext("2d"),m,T);let G=new er(V);return G.colorSpace=rn,G.anisotropy=4,C&&(G.wrapS=G.wrapT=Oi,G.repeat.set(C,C)),G}let I=n(42),Ve=Kt(256,256,(m,T,A)=>{m.fillStyle="#c9d6cf",m.fillRect(0,0,T,A);for(let C=0;C<2600;C++){let V=150+I()*100|0;m.fillStyle=`rgba(${V-40},${V},${V-20},${.25+I()*.35})`;let G=1+I()*3;m.fillRect(I()*T,I()*A,G,G)}for(let C=0;C<70;C++){let V=I()*T,G=I()*A,z=10+I()*26,k=m.createRadialGradient(V,G,0,V,G,z);k.addColorStop(0,`rgba(40,70,60,${.08+I()*.1})`),k.addColorStop(1,"rgba(40,70,60,0)"),m.fillStyle=k,m.fillRect(V-z,G-z,z*2,z*2)}for(let C=0;C<900;C++){let V=I()*T,G=I()*A,z=I()*6.3,k=2+I()*4;m.strokeStyle=`rgba(${150+I()*40|0},${120+I()*30|0},${90+I()*20|0},${.25+I()*.3})`,m.lineWidth=.6,m.beginPath(),m.moveTo(V,G),m.lineTo(V+Math.cos(z)*k,G+Math.sin(z)*k),m.stroke()}for(let C=0;C<160;C++)m.fillStyle=`rgba(${210+I()*40|0},${225+I()*30|0},${200+I()*30|0},${.35+I()*.3})`,m.beginPath(),m.ellipse(I()*T,I()*A,1+I()*1.6,.6+I(),I()*3,0,7),m.fill()},90);await Pe();let Ft=Math.PI*2,de=Kt(256,1024,(m,T,A)=>{m.fillStyle="rgb(122,98,74)",m.fillRect(0,0,T,A);let C=(k,X,Y,F)=>{m.save(),m.translate(k,X),m.scale(.55,1.8);let K=m.createRadialGradient(0,0,0,0,0,Y);K.addColorStop(0,F),K.addColorStop(1,"rgba(0,0,0,0)"),m.fillStyle=K,m.fillRect(-Y,-Y,Y*2,Y*2),m.restore()};for(let k=0;k<320;k++){let X=I()*T,Y=I()*A,F=18+I()*60,K=I()<.5?"rgba(78,58,42,.16)":"rgba(168,140,106,.12)";C(X,Y,F,K),C(X,Y+A*(Y<A/2?1:-1),F,K)}for(let k of[.37,.63]){let X=m.createLinearGradient(T*(k-.13),0,T*(k+.13),0);X.addColorStop(0,"rgba(66,48,34,0)"),X.addColorStop(.5,"rgba(66,48,34,.42)"),X.addColorStop(1,"rgba(66,48,34,0)"),m.fillStyle=X,m.fillRect(0,0,T,A)}for(let k=0;k<3e4;k++){let X=I();m.fillStyle=X<.5?`rgba(58,42,30,${.14+I()*.3})`:`rgba(200,176,140,${.1+I()*.22})`,m.fillRect(I()*T,I()*A,1+I()*1.3,1+I()*1.3)}let V=(k,X,Y)=>{Y(k),k<X&&Y(k+A),k>A-X&&Y(k-A)};for(let k=0;k<900;k++){let X=I()*T,Y=I()*A,F=1+Math.pow(I(),2.6)*3.6,K=I()*3,ct=104+I()*50|0,yt=.55+I()*.35;V(Y,10,gt=>{m.fillStyle="rgba(40,30,24,.5)",m.beginPath(),m.ellipse(X+.8,gt+.9,F,F*.72,K,0,Ft),m.fill(),m.fillStyle=`rgba(${ct},${ct-10},${ct-26},${yt})`,m.beginPath(),m.ellipse(X,gt,F,F*.72,K,0,Ft),m.fill()})}for(let k=0;k<1900;k++){let X=I()*T,Y=I()*A,F=I()*Ft,K=4+I()*9;m.strokeStyle=`rgba(${108+I()*44|0},${62+I()*28|0},${36+I()*16|0},${.3+I()*.35})`,m.lineWidth=.7+I()*.5,V(Y,14,ct=>{m.beginPath(),m.moveTo(X,ct),m.lineTo(X+Math.cos(F)*K,ct+Math.sin(F)*K),m.stroke()})}for(let k=0;k<120;k++){let X=I()*T,Y=14+I()*(A-28),F=I()*Ft,K=5+I()*6;m.save(),m.translate(X,Y),m.rotate(F),m.fillStyle=`rgba(${130+I()*50|0},${84+I()*30|0},${48+I()*20|0},.75)`,m.beginPath(),m.ellipse(0,0,K,K*.42,0,0,Ft),m.fill(),m.strokeStyle="rgba(60,40,26,.6)",m.lineWidth=.6,m.beginPath(),m.moveTo(-K,0),m.lineTo(K,0),m.stroke(),m.restore()}for(let k=0;k<2;k++){let X=k===0,Y=A*(.28+k*.45),F=14,K=X?-6:T+6,ct=Y;for(let yt=0;yt<F;yt++){let gt=yt/F,ft=K+(X?1:-1)*(T*.42/F),dt=ct+Math.sin(yt*1.3+k)*7+(I()-.5)*5;m.lineCap="round",m.strokeStyle=`rgba(56,40,29,${.5*(1-gt)})`,m.lineWidth=6*(1-gt*.85),m.beginPath(),m.moveTo(K,ct),m.lineTo(ft,dt),m.stroke(),m.strokeStyle=`rgba(150,122,94,${.18*(1-gt)})`,m.lineWidth=1.2*(1-gt),m.beginPath(),m.moveTo(K,ct-1.6*(1-gt)),m.lineTo(ft,dt-1.6*(1-gt)),m.stroke(),K=ft,ct=dt}}for(let k=0;k<520;k++){let X=I()<.5,Y=X?Math.pow(I(),2)*T*.22:T-Math.pow(I(),2)*T*.22,F=I()*A;m.fillStyle=`rgba(${48+I()*30|0},${84+I()*40|0},${62+I()*26|0},${.45+I()*.4})`,m.beginPath(),m.arc(Y,F,1.5+I()*4,0,Ft),m.fill()}let G=document.createElement("canvas");G.width=T,G.height=A;let z=G.getContext("2d");for(let k=0;k<A;k+=2){let X=k/A*Ft,Y=.13+.06*Math.sin(X*3+1)+.04*Math.sin(X*13+2)+.02*Math.sin(X*37),F=.13+.06*Math.sin(X*4+3)+.04*Math.sin(X*11)+.02*Math.sin(X*41+1),K=m.createLinearGradient(0,0,T,0);K.addColorStop(0,"rgba(0,0,0,0)"),K.addColorStop(Y*.5,"rgba(0,0,0,.25)"),K.addColorStop(Y,"rgba(0,0,0,.7)"),K.addColorStop(Y+.12,"rgba(0,0,0,1)"),K.addColorStop(1-F-.12,"rgba(0,0,0,1)"),K.addColorStop(1-F,"rgba(0,0,0,.7)"),K.addColorStop(1-F*.5,"rgba(0,0,0,.25)"),K.addColorStop(1,"rgba(0,0,0,0)"),z.fillStyle=K,z.fillRect(0,k,T,2)}m.globalCompositeOperation="destination-in",m.drawImage(G,0,0),m.globalCompositeOperation="source-over"});await Pe();let Jt=.02,Fe=.055,Yt=.12;function L(m){let T=Kt(256,256,(A,C,V)=>{A.fillStyle="#fff",A.fillRect(0,V-18,C,18),A.save(),A.beginPath(),A.rect(0,0,C,V-26),A.clip(),m(A,C,V-26),A.restore()});return T.generateMipmaps=!0,T.minFilter=Tn,T}let b=L((m,T,A)=>{let C=A/2,V=(z,k,X,Y,F)=>{let K=120+I()*80|0;m.strokeStyle=`rgb(${K*.55|0},${K},${K*.78|0})`,m.lineWidth=F,m.beginPath(),m.moveTo(z,k),m.lineTo(z+Math.cos(X)*Y,k+Math.sin(X)*Y),m.stroke()};m.lineCap="round";let G=z=>Math.min(1,z*6)*(1-Math.pow(z,2.2)*.82);for(let z=0;z<9;z++){let k=20+z*24+I()*10,X=z%2?1:-1,Y=X*(.6+I()*.3),F=(90-z*7)*G(k/T);for(let K=0;K<F;K+=2.2){let ct=k+Math.cos(Y)*K,yt=C+Math.sin(Y)*K,gt=1-K/F;for(let ft of[-1,1])V(ct,yt,Y+ft*(.95+I()*.3),(10+I()*6)*(.4+gt*.6),1.3)}}for(let z=2;z<T-4;z+=1.6){let k=z/T,X=G(k);for(let Y of[-1,1])V(z,C+(I()-.5)*3,Y*(.75+I()*.35),(22+I()*16)*X,1.5)}m.strokeStyle="rgb(120,104,80)",m.lineWidth=2.4,m.beginPath(),m.moveTo(0,C),m.lineTo(T-6,C),m.stroke()});await Pe();let nt=L((m,T,A)=>{let C=T/2,V=A/2;for(let G=0;G<150;G++){let z=Math.sqrt(I())*T*.44,k=I()*Ft,X=C+Math.cos(k)*z,Y=V+Math.sin(k)*z*.92,F=9+I()*9,K=150+I()*100|0;m.save(),m.translate(X,Y),m.rotate(k+(I()-.5)*1.2),m.fillStyle=`rgb(${K-50|0},${K},${K-40|0})`,m.beginPath(),m.ellipse(F*.5,0,F,F*.45,0,0,Ft),m.fill(),m.strokeStyle="rgba(70,90,70,.55)",m.lineWidth=.8,m.beginPath(),m.moveTo(-F*.4,0),m.lineTo(F*1.4,0),m.stroke(),m.restore()}});await Pe();let vt=L((m,T,A)=>{let C=A/2;m.lineCap="round";for(let V=6;V<T-6;V+=5.5){let G=V/T,z=Math.sin(Math.min(1,G*1.1)*Math.PI*.92+.15)*(1-G*.55);for(let k of[-1,1]){let X=A*.44*z*(.9+I()*.15),Y=k*(1.12-G*.3),F=150+I()*80|0;m.save(),m.translate(V,C),m.rotate(Y),m.fillStyle=`rgb(${F-60|0},${F},${F-50|0})`;for(let K=0;K<X;K+=4.2){let ct=1-K/X;m.beginPath(),m.ellipse(K+2,0,3.2,2.6*ct+1,0,0,Ft),m.fill()}m.restore()}}m.strokeStyle="rgb(110,140,96)",m.lineWidth=2,m.beginPath(),m.moveTo(0,C),m.lineTo(T-4,C),m.stroke()});de.wrapT=Oi;let St=Kt(128,128,(m,T)=>{let A=m.createRadialGradient(T/2,T/2,0,T/2,T/2,T/2);A.addColorStop(0,"rgba(255,255,255,1)"),A.addColorStop(.18,"rgba(255,255,255,.55)"),A.addColorStop(.5,"rgba(255,255,255,.12)"),A.addColorStop(1,"rgba(255,255,255,0)"),m.fillStyle=A,m.fillRect(0,0,T,T)}),mt=Kt(256,256,(m,T)=>{let A=m.createRadialGradient(T*.42,T*.4,0,T/2,T/2,T/2);A.addColorStop(0,"#ffffff"),A.addColorStop(.7,"#e3f4ef"),A.addColorStop(.96,"#bfe0dc"),A.addColorStop(1,"rgba(190,224,220,0)"),m.fillStyle=A,m.beginPath(),m.arc(T/2,T/2,T/2,0,7),m.fill(),[[.36,.34,.1],[.6,.58,.07],[.48,.7,.05],[.66,.36,.045],[.3,.6,.04]].forEach(([C,V,G])=>{m.fillStyle="rgba(160,196,192,.45)",m.beginPath(),m.arc(T*C,T*V,T*G,0,7),m.fill(),m.fillStyle="rgba(255,255,255,.35)",m.beginPath(),m.arc(T*C-T*G*.25,T*V-T*G*.25,T*G*.55,0,7),m.fill()})});await Pe();let Wt=new ue(new Sn(800,48,24),new ze({side:un,depthWrite:!1,fog:!1,uniforms:{uTime:Mt.uTime,uMoon:{value:Ct},uHorizon:{value:it},uMid:{value:new bt("#0f3446")},uZenith:{value:new bt("#030a13")}},vertexShader:"varying vec3 vDir; void main(){ vDir = normalize(position); vec4 p = projectionMatrix * modelViewMatrix * vec4(position,1.); gl_Position = p.xyww; }",fragmentShader:`
    uniform float uTime; uniform vec3 uMoon, uHorizon, uMid, uZenith; varying vec3 vDir;
    float h3(vec3 p){ return fract(sin(dot(p, vec3(12.9898,78.233,37.719))) * 43758.5453); }
    float rn(float x){ float i = floor(x), f = fract(x); f = f * f * (3. - 2. * f); return mix(h3(vec3(i, 2., 5.)), h3(vec3(i + 1., 2., 5.)), f); }
    void main(){
      vec3 d = normalize(vDir); float y = d.y;
      vec3 c = mix(uHorizon, uMid, smoothstep(-.02, .22, y));
      c = mix(c, uZenith, smoothstep(.18, .75, y));
      float m = max(dot(d, uMoon), 0.);
      c += (vec3(.45,.75,.74) * pow(m, 6.) * .32 + vec3(.8,.95,.94) * pow(m, 60.) * .5) * smoothstep(-.01, .12, y);
      vec3 sp = d * 260.; vec3 cell = floor(sp); float h = h3(cell);
      float star = step(.9965, h) * smoothstep(.06, .3, y) * (1. - smoothstep(0., .16, length(fract(sp) - .5)));
      c += star * (1.1 + .6 * sin(uTime * 1.7 + h * 80.));
      // três serras cobertas de mata, cada uma mais perto e mais escura, com névoa parada nos vales
      if (y < .3) { float az = atan(d.x, -d.z), el = y / max(length(d.xz), .001), glow = pow(max(dot(normalize(vec3(d.x, .3, d.z)), uMoon), 0.), 5.);
        for (int i = 0; i < 3; i++) { float k = float(i), hill = .165 - k * .042 + (rn(az * (2.6 + k * 1.7) + k * 9.) - .5) * (.12 - k * .018) + (rn(az * (9. + k * 5.) + k * 4.) - .5) * .034;
          float tree = 0.; for (int q = 0; q < 2; q++) { float w = float(q), tx = az * (118. + w * 71. - k * 26.) + rn(az * 31. + w * 7.) * 1.4, id = floor(tx), fx = abs(fract(tx) - .5) * 2.; tree = max(tree, pow(h3(vec3(id, k + w * 3., 1.)), 1.6) * (1. - fx) * (1. - fx * .4) * (.0085 + k * .004) * (.4 + rn(az * 22. + k * 5.))); } float edge = hill + tree - el;
          vec3 tone = mix(uHorizon * .74, uHorizon * .42, k * .5) + vec3(.09,.15,.15) * glow * (1. - k * .3); tone = mix(tone, uHorizon * .95 + vec3(.05,.09,.09) * glow, smoothstep(.0, .13, edge) * .9); c = mix(c, tone, smoothstep(-.0012, .0012, edge)); } }
      c = mix(c, uHorizon, 1. - smoothstep(-.12, .02, y));
      gl_FragColor = vec4(c, 1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`}));Wt.frustumCulled=!1,Wt.renderOrder=-10,Et.add(Wt);let At=new ue(new Rn(46,46),new ri({map:mt,transparent:!0,fog:!1,depthWrite:!1,toneMapped:!1,color:new bt(1.9,2,1.95)}));At.renderOrder=-9,Et.add(At);let Ot=380,le=e?170:250,wt=40,zt=-15,Zt=new Rn(Ot,Ot,le,le);Zt.rotateX(-Math.PI/2);{let m=Zt.attributes.position,T=new Float32Array(m.count*3),A=new bt("#2c5a4e"),C=new bt("#4f8a6e"),V=new bt("#163a38"),G=new bt("#3a4a3c"),z=new bt("#5c9474"),k=new bt("#5e4a38"),X=new bt;for(let Y=0;Y<m.count;Y++){let F=m.getX(Y)+wt,K=m.getZ(Y)+zt;m.setX(Y,F),m.setZ(Y,K),Y%(le+1)===0&&await Pe();let ct=tt(F,K);m.setY(Y,ct);let yt=S(F,K),gt=y(F,K),ft=D(F,K),dt=J(F,K);X.copy(V).lerp(A,.5+a(o,F*.09,K*.09,2)*1.4).lerp(C,mn(a(r,F*.04,K*.04,2)+.2)*.6),X.lerp(z,Math.max(1-Ye(-4,6,dt),Ye(-3,6,W(F,K)))*.55),X.lerp(k,(1-Ye(1.2,3.6,yt))*.55),X.lerp(G,(1-Ye(h,h+2.2,Math.min(gt,ft+h)))*.8),X.multiplyScalar(.9+a(o,F*.3,K*.3,2)*.35),T.set([X.r,X.g,X.b],Y*3)}Zt.setAttribute("color",new De(T,3)),Zt.computeVertexNormals()}let Qt=new ue(Zt,e?new qr({vertexColors:!0,map:Ve,color:new bt(.5,.62,.56)}):new We({vertexColors:!0,map:Ve,roughness:.96,metalness:0}));Qt.receiveShadow=!0,Et.add(Qt);function Dt(m,T){let A=Zt.attributes.position,C=Ot/le,V=mn((m-wt+Ot/2)/C,0,le-.001),G=mn((T-zt+Ot/2)/C,0,le-.001),z=V|0,k=G|0,X=V-z,Y=G-k,F=(K,ct)=>A.getY((k+ct)*(le+1)+z+K);return X+Y<=1?F(0,0)+X*(F(1,0)-F(0,0))+Y*(F(0,1)-F(0,0)):F(1,1)+(1-X)*(F(0,1)-F(1,1))+(1-Y)*(F(1,0)-F(1,1))}function ge(m,T,A,C,V){let G=[],z=[],k=[],Y=0;m.forEach((ct,yt)=>{let gt=m[Math.max(0,yt-1)],ft=m[Math.min(m.length-1,yt+1)],dt=ft.x-gt.x,Lt=ft.z-gt.z,Gt=Math.hypot(dt,Lt)||1,_e=-Lt/Gt,pe=dt/Gt;yt&&(Y+=ct.distanceTo(m[yt-1]));let ve=T*(1+.12*r(ct.x*.2,ct.z*.2));for(let ce=0;ce<=6;ce++){let ye=ce/6*2-1,Ee=ct.x+_e*ve*ye,Be=ct.z+pe*ve*ye;G.push(Ee,Dt(Ee,Be)+A,Be),z.push(ce/6,Y/V)}if(yt)for(let ce=0;ce<6;ce++){let ye=(yt-1)*7+ce,Ee=yt*7+ce;k.push(ye,Ee,ye+1,ye+1,Ee,Ee+1)}});let F=new Ae;if(F.setAttribute("position",new ne(G,3)),F.setAttribute("uv",new ne(z,2)),F.setIndex(k),F.computeVertexNormals(),F.attributes.normal.getY(0)<0){for(let ct=0;ct<k.length;ct+=3){let yt=k[ct+1];k[ct+1]=k[ct+2],k[ct+2]=yt}F.setIndex(k),F.computeVertexNormals()}let K=new ue(F,C);return K.receiveShadow=!0,K}let re=new We({map:de,bumpMap:de,bumpScale:3.2,color:new bt(1.3,1.08,.84),transparent:!0,roughness:.92,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-6,polygonOffsetUnits:-24});{let m=[],T=()=>{m.length>3&&Et.add(ge(m,1.45,.045,re,9)),m=[]};M.forEach(A=>{y(A.x,A.z)<h+.6?T():m.push(A)}),T()}await Pe();let we=8,$=[new me(0,0,0,1),new me(0,0,0,1)],Rt={uTime:Mt.uTime,uMoon:{value:Ct},uFog:{value:it},uFogD:{value:pt},uWaves:{value:await kf(e?128:256,n,Pe)},uReady:{value:0},uLP:{value:Array.from({length:we},()=>new U(0,-99,0))},uLC:{value:Array.from({length:we},()=>new U)},uRip:{value:new me(0,0,-99,0)},uWake:{value:[new me(0,0,0,1),new me(0,0,0,1)]}},lt=(m,T,A,C)=>({rt:new Or(e?128:256,{type:pn,generateMipmaps:!0,minFilter:Tn}),at:new U(m,u+.7,T),half:new Bt(A,C)}),xt=[lt(34,l(34),42,9),lt(f.x,f.z+2,27,23)],Ut=(m,T)=>Vf({...Rt,uEnv:{value:m.rt.texture},uProbe:{value:m.at},uHalf:{value:m.half},...T},we),Nt=Ut(xt[0],{uFlow:{value:1},uGlow:{value:1},uCalm:{value:0}}),se=Ut(xt[1],{uFlow:{value:0},uGlow:{value:.2},uCalm:{value:1},uWake:{value:$}}),He=[];{let m=(T,A,C,V,G)=>{let z=[],k=[],X=[];for(let K=0;K<=T;K++)for(let ct=0;ct<=A;ct++){let[yt,gt]=C(K/T,ct/A);if(z.push(yt,u,gt),k.push(u-Dt(yt,gt)),K&&ct){let ft=K*(A+1)+ct,dt=ft-A-1;X.push(dt-1,dt,ft-1,dt,ft,ft-1)}}let Y=new Ae;if(Y.setAttribute("position",new ne(z,3)),Y.setAttribute("aDepth",new ne(k,1)),Y.setIndex(X),Y.computeVertexNormals(),Y.attributes.normal.getY(0)<0){for(let K=0;K<X.length;K+=3)[X[K+1],X[K+2]]=[X[K+2],X[K+1]];Y.setIndex(X)}let F=new ue(Y,V);F.renderOrder=1,Et.add(F),He.push(F)};m(e?210:300,14,(T,A)=>{let C=Qe(-70,170,T),V=c(C),G=Math.hypot(1,V),z=(A*2-1)*(h+2.3);return[C-V/G*z,l(C)+z/G]},Nt),await Pe(),m(22,84,(T,A)=>{let C=A*Ft,V=Math.sqrt(T);return[f.x+Math.cos(C)*(f.rx+4)*V,f.z+Math.sin(C)*(f.rz+4)*V]},se)}function Te(m,T){let A=m.attributes.position,C=new Float32Array(A.count*3),V=new bt;for(let G=0;G<A.count;G++)T(V,A.getX(G),A.getY(G),A.getZ(G),G),V.toArray(C,G*3);return m.setAttribute("color",new De(C,3)),m}function Re(m,T,A){let C=m.attributes.position,V=m.attributes.normal,G=new U,z=new U;for(let k=0;k<C.count;k++)z.set(C.getX(k)-T.x,(C.getY(k)-T.y)*.7,C.getZ(k)-T.z).normalize(),G.set(V.getX(k),V.getY(k),V.getZ(k)).lerp(z,A).normalize(),V.setXYZ(k,G.x,G.y,G.z)}let In=m=>(m.deleteAttribute("uv"),m.index?m.toNonIndexed():m),Jn=(m,T)=>{let A=new Hi(m,T);return A.deleteAttribute("uv"),A.deleteAttribute("normal"),La(A)};function xs(m,T,A,C,V){let G=[],z=[],k=[];for(let Y=0;Y<=A;Y++){let F=Y/A,K=F*m,ct=V?V(F):0;for(let yt=0;yt<2;yt++){let gt=yt?1:-1,ft=gt*T/2,dt=Math.cos(C),Lt=Math.sin(C);G.push(K,ct+ft*Lt,ft*dt),z.push(F,Yt+(yt?1:0)*(1-Yt-.01))}if(Y){let yt=Y*2;k.push(yt-2,yt-1,yt,yt-1,yt+1,yt)}}let X=new Ae;return X.setAttribute("position",new ne(G,3)),X.setAttribute("uv",new ne(z,2)),X.setAttribute("normal",new ne(new Float32Array(G.length),3)),X.setIndex(k),X}let pr=(m,T=Jt)=>{let A=m.attributes.uv;for(let C=0;C<A.count;C++)A.setXY(C,.5,T);return m};function gn(m,T,A,C,V){let G=m.attributes.position,z=m.attributes.normal,k=new U;for(let X=0;X<G.count;X++)k.set(G.getX(X)-T,(G.getY(X)-A)*.6+V,G.getZ(X)-C).normalize(),z.setXYZ(X,k.x,k.y,k.z)}function Mi(m,T,A,C,V=0){let G=Zn(m,T,A),z=G.attributes.position,k=C()*Ft;if(V)for(let X=0;X<z.count;X++){let Y=z.getY(X),F=Math.exp(-Math.max(0,Y)*26)*V;if(F<.02)continue;let K=Math.atan2(z.getZ(X),z.getX(X)),ct=1+F*(.55+.75*Math.max(0,Math.cos(K*5+k)));z.setX(X,z.getX(X)*ct),z.setZ(X,z.getZ(X)*ct)}return G.computeVertexNormals(),G.setAttribute("uv",new ne(new Float32Array(z.count*2),2)),pr(G),Te(G,(X,Y,F)=>X.set("#4a382b").lerp(new bt("#6d5846"),mn(F*2)).lerp(new bt("#12302a"),Ye(.45,.7,F)).multiplyScalar(e?.62:1))}function Zi(m,T,A,C=!1,V=!1){let G=[],z=V?.185:.262,k=new bt("#0a221e"),X=new bt("#1f4d41"),Y=new bt("#4f8a70"),F=new bt("#86bba6"),K=(A()-.5)*.02,ct=(A()-.5)*.02;G.push(Mi([[0,-.03,0,.034],[0,.08,0,.029],[K,.4,ct,.021],[K*.6,.72,ct*.6,.009],[0,.95,0,.0012]],C?5:8,C?1:2,A,C?0:1));let yt=new ga(V?.045:.058,.74,8,5,!0);yt.translate(0,.54,0);{let ft=yt.attributes.position;for(let dt=0;dt<ft.count;dt++)ft.getY(dt)<.2&&(ft.setX(dt,ft.getX(dt)*.3),ft.setZ(dt,ft.getZ(dt)*.3))}if(Te(yt,(ft,dt,Lt)=>ft.copy(k).lerp(X,mn((Lt-.2)/.8)*.45)),G.push(yt),!C)for(let ft=0;ft<5;ft++){let dt=A()*Ft,Lt=.07+A()*.09,Gt=.05+A()*.07;G.push(Te(Mi([[0,Lt,0,.005],[Math.cos(dt)*Gt*.6,Lt-.004,Math.sin(dt)*Gt*.6,.003],[Math.cos(dt)*Gt,Lt-.02+A()*.02,Math.sin(dt)*Gt,8e-4]],4,1,A),_e=>_e.set("#4b3f36")))}for(let ft=0;ft<m;ft++){let dt=ft/(m-1),Lt=.145+Math.pow(dt,.8)*.805,Gt=Math.pow(1-dt,.82),_e=(z*Gt*(dt<.12?.82+dt*1.5:1)+.032)*(.86+A()*.28),pe=Math.max(4,Math.round(T*(.5+.5*Gt))),ve=A()*Ft;for(let ce=0;ce<pe;ce++){let ye=ve+ce/pe*Ft+(A()-.5)*.55,Ee=_e*(.7+A()*.5),Be=(V?.42:.34)*(1-dt*.75)+A()*.16,Hn=Qe(V?-.12:.1,.85,dt*dt)+(A()-.5)*.16;if(!(dt>.1&&dt<.85&&A()<.06))for(let Qn of[.62,-.62]){let Ei=xs(Ee,Ee*(C?.95:.7),C?2:4,(C?ce%2?.5:-.5:Qn)+(A()-.5)*.35,wi=>.02*wi-wi*wi*Be*Ee+wi*wi*wi*Ee*.1);Ei.rotateZ(Hn),Ei.rotateY(ye),Ei.translate(K*(1-dt)*.5,Lt+(A()-.5)*.022,ct*(1-dt)*.5),gn(Ei,0,Lt-.06,0,.22);let Ka=.78+A()*.42;C&&Qn<0||(Te(Ei,(wi,hd,M_,ud)=>{let Xh=mn(Math.hypot(hd,ud)/(_e*1.05));wi.copy(k).lerp(X,Math.min(1,Xh*1.2)).lerp(Y,Math.pow(Xh,2.2)*(.4+dt*.3)).lerp(F,dt*dt*.1).multiplyScalar(Ka)}),G.push(Ei))}}}for(let ft=0;ft<3;ft++){let dt=xs(.1,.04,2,0,null);dt.rotateX(ft*1.05),dt.rotateZ(Math.PI/2),dt.translate(0,.925,0),gn(dt,0,.85,0,.3),Te(dt,Lt=>Lt.copy(X).lerp(Y,.5)),G.push(dt)}let gt=Gi(G);return gt.computeBoundingSphere(),gt}function no(m,T){let A=new tn(192,384,{type:pn,generateMipmaps:!0,minFilter:Tn}),C=new js,V=new zi(-.36,.36,1.05,-.02,.1,4),G=H.getClearColor(new bt),z=H.getClearAlpha();C.add(new ue(m,new ri({vertexColors:!0,map:T,alphaTest:.4,side:Ze}))),V.position.set(0,0,2),H.setClearColor("#12332c",0),H.setRenderTarget(A),H.clear(),H.render(C,V),H.setRenderTarget(null),H.setClearColor(G,z);let k=[];for(let Y=0;Y<3;Y++){let F=new Rn(.72,1.07,1,3);F.translate(0,.515,0),F.rotateY(Y*Math.PI/3),gn(F,0,.3,0,.22),Te(F,K=>K.setScalar(1)),k.push(F)}let X=Gi(k);return X.computeBoundingSphere(),[X,A.texture]}function $i(m,T,A,C,V,G,z){let k=new Nn,X=new U(0,0,1),Y=new U,F=new Nn;T.forEach(([K,ct,yt,gt])=>{let ft=new Sn(gt*.6,8,6);ft.translate(K,ct,yt),pr(ft,Fe),gn(ft,0,z,0,.3),Te(ft,Lt=>Lt.copy(V)),m.push(ft);let dt=Math.round(gt*C);for(let Lt=0;Lt<dt;Lt++){Y.set(A()*2-1,A()*1.9-.8,A()*2-1).normalize();let Gt=gt*(.75+A()*.45),_e=gt*(.72+A()*.32),pe=new Rn(Gt,Gt),ve=pe.attributes.uv;for(let ye=0;ye<ve.count;ye++)ve.setY(ye,Yt+ve.getY(ye)*(1-Yt-.01));k.setFromUnitVectors(X,Y),F.setFromAxisAngle(Y,A()*Ft),k.premultiply(F),pe.applyQuaternion(k),pe.translate(K+Y.x*_e,ct+Y.y*_e*.85,yt+Y.z*_e),gn(pe,0,z,0,.3);let ce=mn(.35+Y.y*.45+(A()-.5)*.3);Te(pe,(ye,Ee,Be)=>ye.copy(V).lerp(G,mn(ce+(Be-ct)/gt*.25))),m.push(pe)}})}function io(m){let T=[],A=[],C=(m()-.5)*.06,V=(m()-.5)*.06;T.push(Mi([[0,-.03,0,.05],[C*.4,.14,V*.4,.04],[C,.34,V,.031],[C*.4,.56,V*1.5,.018],[C*.2,.74,V,.006]],8,3,m,1.1));let G=6,z=m()*Ft;for(let X=0;X<G;X++){let Y=z+X*2.4,F=.27+X*.065,K=.235-X*.018+m()*.05,ct=.13+m()*.08,yt=Math.cos(Y),gt=Math.sin(Y),ft=[C+yt*K,F+ct,V+gt*K];T.push(Mi([[C*.9,F,V*.9,.019-X*.0015],[C+yt*K*.45,F+ct*.32,V+gt*K*.45,.013],[ft[0],ft[1],ft[2],.005]],5,2,m)),A.push([ft[0],ft[1]+.03,ft[2],.125+m()*.04]),X%2===0&&A.push([C+yt*K*.55-gt*.1,F+ct+.06,V+gt*K*.55+yt*.1,.1+m()*.03])}A.push([C*.3,.76,V,.15],[C*.3+.07,.87,V-.04,.1]),$i(T,A,m,165,new bt("#143a32"),new bt("#649f80"),.55);let k=Gi(T);return k.computeBoundingSphere(),k}function _s(m){let T=[];$i(T,[[0,.22,0,.3],[.22,.16,.1,.21],[-.2,.17,-.08,.23]],m,80,new bt("#0f332b"),new bt("#5f9c78"),.1);let A=Gi(T);return A.computeBoundingSphere(),A}function so(m){let T=[],A=new bt("#1d4a3a"),C=new bt("#8cc69e"),V=8;for(let z=0;z<V;z++){let k=z/V*Ft+(m()-.5)*.5,X=.5+m()*.32,Y=.55+m()*.35,F=xs(X,X*.5,6,(m()-.5)*.3,K=>K*X*Y-K*K*X*(Y+.25));F.rotateY(k),gn(F,0,-.4,0,.9),Te(F,(K,ct,yt,gt)=>K.copy(A).lerp(C,mn(Math.hypot(ct,gt)/X)*.8+.1)),T.push(F)}let G=Gi(T);return G.computeBoundingSphere(),G}function ro(m){let T=[],A=[],C=new bt("#1f4637"),V=new bt("#62957a"),G=new bt;for(let X=0;X<9;X++){let Y=m()*Math.PI*2,F=Math.cos(Y)*.16*m(),K=Math.sin(Y)*.16*m(),ct=.22+m()*.26,yt=.016+m()*.01,gt=(m()-.5)*.25,ft=m()*Math.PI,dt=Math.cos(ft),Lt=Math.sin(ft),Gt=3,_e=[];for(let pe=0;pe<=Gt;pe++){let ve=pe/Gt,ce=yt*(1-ve*.9),ye=gt*ve*ve;_e.push([F-dt*ce+ye,ct*ve,K-Lt*ce+ye*.5,ve],[F+dt*ce+ye,ct*ve,K+Lt*ce+ye*.5,ve])}for(let pe=0;pe<Gt;pe++){let[ve,ce,ye,Ee]=[_e[pe*2],_e[pe*2+1],_e[pe*2+2],_e[pe*2+3]];for(let Be of[ve,ce,ye,ce,Ee,ye])T.push(Be[0],Be[1],Be[2]),G.copy(C).lerp(V,Be[3]),A.push(G.r,G.g,G.b)}}let z=new Ae;z.setAttribute("position",new ne(T,3)),z.setAttribute("color",new ne(A,3)),z.computeVertexNormals();let k=z.attributes.normal;for(let X=0;X<k.count;X++)k.setXYZ(X,k.getX(X)*.3,1,k.getZ(X)*.3);return z}function mr(m,T,A,C){return m.onBeforeCompile=V=>{V.uniforms.uTime=Mt.uTime,V.vertexShader=`uniform float uTime;
`+V.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      #ifdef USE_INSTANCING
        vec3 ip = vec3(instanceMatrix[3][0], instanceMatrix[3][1], instanceMatrix[3][2]);
      #else
        vec3 ip = vec3(0.);
      #endif
      float bh = max(position.y - ${A.toFixed(2)}, 0.); bh *= bh;
      float w = sin(uTime * .9 + ip.x * .21 + ip.z * .17) * .6 + sin(uTime * 2.3 + ip.x * .6 + ip.z * .4) * .3;
      w += sin(uTime * 4.1 + position.x * 9. + position.z * 7. + ip.x) * .12;
      transformed.x += w * bh * ${T.toFixed(3)}; transformed.z += w * .5 * bh * ${T.toFixed(3)};`),C&&(V.fragmentShader=V.fragmentShader.replace("#include <normal_fragment_begin>",oe.normal_fragment_begin.replace(/gl_FrontFacing \? 1\.0 : - ?1\.0/,"1.0"))),m.map&&(V.vertexShader=V.vertexShader.replace("uniform float uTime;","uniform float uTime; varying vec3 vBark;").replace("#include <begin_vertex>",`#include <begin_vertex>
 vBark = position;`),V.fragmentShader=`varying vec3 vBark; float bh2(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); } float bn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(bh2(i),bh2(i+vec2(1,0)),f.x),mix(bh2(i+vec2(0,1)),bh2(i+vec2(1,1)),f.x),f.y); }
`+V.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
          float leafy = step(.038, vMapUv.y);
          if (leafy < .5) { float a = atan(vBark.x, vBark.z) * 3.2, r = smoothstep(.3, .72, bn(vec2(a * 1.6 + bn(vec2(a, vBark.y * 30.)) * .9, vBark.y * 24.)) * .75 + bn(vec2(a * 5., vBark.y * 90.)) * .35); diffuseColor.rgb *= .38 + r * .95;
            float ms = smoothstep(.5, .8, bn(vec2(a * .9, vBark.y * 13.)) + .32 - vBark.y * 1.7); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.075,.155,.075) * (.6 + r * .7), ms * .8); }`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
          { vec3 mv = normalize((viewMatrix * vec4(${Ct.toArray().map(G=>G.toFixed(4)).join(",")}, 0.)).xyz); float tr = pow(max(dot(-normalize(vViewPosition), mv), 0.), 5.); totalEmissiveRadiance += diffuseColor.rgb * vec3(.80,.98,1.08) * tr * 1.1 * leafy; }`))},m.customProgramCacheKey=()=>`wind-${T}-${A}-${C?2:1}-${m.map?1:0}`,m}let gr=({roughness:m,...T})=>new qr(T),Ji=(m,T,A)=>mr(gr({vertexColors:!0,map:m,alphaTest:.42,alphaToCoverage:!0,side:Ze}),T,A,!0),w=mr(gr({vertexColors:!0,side:Ze,...e?{}:{roughness:1}}),.55,0,!0),B=n(2026),st=new fe,ot=new Nn,Q=new U,Tt=new U,It=new U(0,1,0);function Vt(m){let T=m.attributes.normal,A=m.attributes.position;for(let C=0;C<A.count;C++)Number.isFinite(A.getX(C)+A.getY(C)+A.getZ(C))||A.setXYZ(C,0,0,0);if(!T)return m;for(let C=0;C<T.count;C++){let V=T.getX(C),G=T.getY(C),z=T.getZ(C),k=Math.hypot(V,G,z);!(k>1e-4)||!Number.isFinite(k)?T.setXYZ(C,0,1,0):T.setXYZ(C,V/k,G/k,z/k)}return m}let Ht=[],te=m=>{for(let T of Ht){let A=T.mesh.boundingSphere,C=m.distanceTo(A.center)-A.radius,V=C<T.far;T.mesh.visible=V&&(!T.low||C<T.near),T.low&&(T.low.visible=V&&C>=T.near)}};function qt(m,T,A,{cast:C=!1,receive:V=!0,far:G=130,lite:z=null,near:k=0}={}){Vt(m),z&&Vt(z);let X=48,Y=new Map,F=new bt;A.forEach(yt=>{let gt=Math.floor(yt.x/X)+","+Math.floor(yt.z/X);Y.has(gt)||Y.set(gt,[]),Y.get(gt).push(yt)});let K=C&&T.map&&T.alphaTest?new zr({depthPacking:ph,map:T.map,alphaTest:T.alphaTest}):null,ct=[];return Y.forEach(yt=>{let gt=new Xr(m,T,yt.length);yt.forEach((dt,Lt)=>{ot.setFromAxisAngle(It,dt.rot),Q.set(dt.s*(dt.sx||1),dt.s*(dt.sy||1),dt.s*(dt.sz||dt.sx||1)),Tt.set(dt.x,dt.y,dt.z),st.compose(Tt,ot,Q),gt.setMatrixAt(Lt,st),F.setScalar(dt.tint||1),gt.setColorAt(Lt,F)}),gt.computeBoundingSphere(),gt.boundingSphere.radius+=2,gt.castShadow=C,gt.receiveShadow=V,gt.frustumCulled=!0,K&&(gt.customDepthMaterial=K);let ft=null;z&&(ft=new Xr(z,T,0),ft.instanceMatrix=gt.instanceMatrix,ft.instanceColor=gt.instanceColor,ft.count=yt.length,ft.boundingSphere=gt.boundingSphere,ft.castShadow=C,ft.receiveShadow=V,ft.visible=!1,K&&(ft.customDepthMaterial=K),Et.add(ft)),Et.add(gt),Ht.push({mesh:gt,low:ft,far:G,near:k}),ct.push(gt)}),ct}let kt=[],xe=[],Ie=[],Ue=[],sn=[],Se=[],Xt=[],Ln=[];{let m=e?4.4:3.3,T=e?55:78;for(let C=-95;C<175;C+=m){await Pe();for(let V=-185;V<130;V+=m){let G=C+(B()-.5)*m*.9,z=V+(B()-.5)*m*.9,k=S(G,z),X=y(G,z),Y=D(G,z),F=J(G,z),K=Math.min(k,X,Math.max(F,0),Math.max(Y,0));if(K>T||X<h+2.2||Y<4||F<0||q(G,z)||W(G,z)>0||a(o,G*.05,z*.05,2)<-.12&&B()<.6)continue;let yt=tt(G,z)-.15,gt=X<16?.45:F<12?.3:.1,ft={x:G,y:yt,z,rot:B()*6.3,tint:.75+B()*.5},dt=B()<gt;dt?(ft.s=5+B()*4,ft.sx=.9+B()*.4):(ft.s=8+B()*8+Ye(10,50,K)*5,ft.sx=.85+B()*.35);let Lt=ft.s*ft.sx*(dt?.3:.33);k<Lt+1.3+Math.abs(r(G*.3,z*.3))*2.5||X<h+Lt*.6||(dt?Ie.push(ft):(k<32||F<14||X<24?kt:xe).push(ft))}}for(let C=0;C<46;C++){let V=C/46*Math.PI*2,G=d.r+3+C%2*2.4+B()*1.2,z=d.x+Math.cos(V)*G,k=d.z+Math.sin(V)*G,X=12+B()*5;S(z,k)<X*.32+1.5||D(z,k)<3||q(z,k)||kt.push({x:z,y:tt(z,k)-.15,z:k,rot:B()*6.3,s:X,sx:.9,tint:.85+B()*.3})}let A=e?5e3:15e3;for(let C=0,V=0;Se.length<A&&V<A*6;V++){V%250===0&&await Pe();let G=B()*E,z=R(G),k=(B()<.5?-1:1)*(1.4+Math.pow(B(),1.6)*22),X=R(Math.min(E,G+1)).sub(z).normalize(),Y=z.x-X.z*k+(B()-.5)*3,F=z.z+X.x*k+(B()-.5)*3,K=B();if(K<.2){let ct=B()*6.3,yt=Math.sqrt(B())*(d.r+2);Y=d.x+Math.cos(ct)*yt,F=d.z+Math.sin(ct)*yt}else K<.36&&(Y=(B()-.5)*64,F=70+B()*40);S(Y,F)<1.25||y(Y,F)<h+.6||D(Y,F)<.8||Se.push({x:Y,y:tt(Y,F)-.02,z:F,rot:B()*6.3,s:.75+B()*.8,sy:.55+B()*.75,tint:.6+B()*.5})}for(let C=0;C<(e?260:700);C++){let V=B()*E,G=R(V),z=(B()<.5?-1:1)*(2.2+B()*9),k=R(Math.min(E,V+1)).sub(G).normalize(),X=G.x-k.z*z,Y=G.z+k.x*z;S(X,Y)<2.6||y(X,Y)<h+.4||D(X,Y)<1||W(X,Y)>-2||Ue.push({x:X,y:tt(X,Y)-.05,z:Y,rot:B()*6.3,s:.55+B()*.9,tint:.75+B()*.5})}await Pe();for(let C=0;C<(e?500:1300);C++){let V,G;if(B()<.18){let z=B()*Ft,k=d.r-1+B()*6;if(V=d.x+Math.cos(z)*k,G=d.z+Math.sin(z)*k,q(V,G))continue}else{let z=B()*E,k=R(z),X=(B()<.5?-1:1)*(1.7+Math.pow(B(),1.4)*9),Y=R(Math.min(E,z+1)).sub(k).normalize();V=k.x-Y.z*X,G=k.z+Y.x*X}S(V,G)<1.7||y(V,G)<h+.5||D(V,G)<1.2||W(V,G)>-1||Ln.push({x:V,y:tt(V,G)-.03,z:G,rot:B()*Ft,s:.75+B()*.8,sy:.8+B()*.4,tint:.75+B()*.45})}for(let C=0;C<(e?120:260);C++){let V,G;if(B()<.55)V=-20+B()*200,G=l(V)+(B()<.5?-1:1)*(h+.4+B()*1.6);else{let z=R(B()*E);if(V=z.x+(B()-.5)*9,G=z.z+(B()-.5)*9,S(V,G)<1.4)continue}sn.push({x:V,y:tt(V,G)-.12,z:G,rot:B()*6.3,s:.18+Math.pow(B(),2.2)*.8,tint:.8+B()*.4})}for(let C=0;C<(e?70:170);C++){let V=R(B()*E),G=B()*6.3,z=1.8+B()*5,k=V.x+Math.cos(G)*z,X=V.z+Math.sin(G)*z;if(!(S(k,X)<1.5||y(k,X)<h+.3))for(let Y=0;Y<2+(B()*3|0);Y++)Xt.push({x:k+(B()-.5)*.5,y:tt(k,X),z:X+(B()-.5)*.5,rot:B()*6.3,s:.06+B()*.08,tint:1})}}let be=Ji(b,.07,.3);be.color.set("#eadcf6").multiplyScalar(e?.66:1.5);let xn=Ji(nt,.07,.3),ai=Ji(nt,.25,.1),an=Ji(vt,.35,0);xn.color.set("#ecdcf0").multiplyScalar(e?.62:1.15),e&&(ai.color.setScalar(.6),an.color.setScalar(.7),w.color.setScalar(1.15));let On=n(5);await Pe();for(let m of e?[!1]:[!1,!0]){let T=e?kt:kt.filter((V,G)=>G%5<2===m),A=e?15:20,C=e?8:10;qt(Zi(A,C,n(m?8:5),!1,m),be,T,{cast:!e,lite:Zi(A,C,n(m?8:5),!0,m),near:e?8:16}),await Pe()}if(await Pe(),e){let[m,T]=no(Zi(17,9,n(6)),b),A=Ji(T,.07,.3);A.color.setScalar(.62),A.alphaTest=.32,qt(m,A,xe,{far:120})}else qt(Zi(14,7,On,!0),be,xe,{far:112});await Pe();for(let m of[0,1])qt(io(On),xn,Ie.filter((T,A)=>A%2===m),{cast:!e});await Pe(),qt(_s(On),ai,Ue,{far:70}),await Pe(),qt(so(On),an,Ln,{far:60}),await Pe(),qt(ro(On),w,Se,{receive:!e,far:55}),await Pe();let Oe=dr("rock",{wet:1}),_n=dr("bark"),Ki=n(17);[0,1,2].forEach(m=>qt(ms(Ki,e?2:3,{noise:r}),Oe,sn.filter((T,A)=>A%3===m),{cast:!e,far:80})),await Pe();{let m=[],T=[],A=n(23);for(let C=0,V=0;C<(e?9:15)&&V<400;V++){let G=24+A()*(E-44),z=R(G),k=R(G+1).sub(z).normalize(),X=A()<.5?-1:1,Y=X*(3+A()*3.4),F=z.x-k.z*Y,K=z.z+k.x*Y;S(F,K)<2.7||y(F,K)<h+2.4||D(F,K)<3||J(F,K)<2||W(F,K)>-3||(C%3===2?T.push({x:F,y:Dt(F,K)-.04,z:K,rot:A()*Ft,s:.8+A()*.7}):m.push({x:F,y:Dt(F,K)-.1,z:K,rot:Math.atan2(-k.z,k.x)+(A()-.5)*.9,s:.75+A()*.45}),C++)}qt(await Da(Yf(A),e?.052:.04,Pe),_n,m,{cast:!e,far:70}),qt(await Da(Zf(A),e?.046:.036,Pe),_n,T,{cast:!e,far:70})}{let m=new ir(.18,.26,1,6);m.translate(0,.5,0);let T=new Sn(.62,10,6,0,Math.PI*2,0,Math.PI/2);T.translate(0,1,0),qt(m,new We({color:"#cfe6dc",roughness:.6}),Xt,{far:60}),qt(T,new We({color:"#3ee0d0",emissive:"#36e6d6",emissiveIntensity:2.2,roughness:.4}),Xt,{far:60})}{let m=n(61),T=[],A=[],C=[],V=[],G=(ct,yt)=>u-Dt(ct,yt);for(let ct=0;ct<(e?15:24);ct++){let yt=ct%3!==0,gt=m()*Ft,ft=yt?f.x+Math.cos(gt)*f.rx*.8:4+m()*56,dt=yt?f.z+Math.sin(gt)*f.rz*.74:l(ft)-1.9-m()*.9;for(let Lt=0,Gt=4+m()*6;Lt<Gt;Lt++){let _e=Math.sqrt(m())*1.7,pe=m()*Ft,ve=ft+Math.cos(pe)*_e,ce=dt+Math.sin(pe)*_e;if(G(ve,ce)<.12||T.some(Ee=>Math.hypot(Ee.x-ve,Ee.z-ce)<(Ee.s+.3)*.8))continue;let ye=.2+m()*.26;T.push({x:ve,y:u+.012,z:ce,rot:m()*Ft,s:ye,tint:.7+m()*.5}),m()<.3&&A.push({x:ve+.04,y:u+.03,z:ce,rot:m()*Ft,s:.13+m()*.06,tint:1})}}for(let ct=0,yt=0;ct<(e?130:300)&&yt<6e3;yt++){let gt,ft;if(m()<.56){let Lt=m()*Ft,Gt=.93+m()*.2;if(gt=f.x+Math.cos(Lt)*(f.rx+.4)*Gt,ft=f.z+Math.sin(Lt)*(f.rz+.4)*Gt,Math.abs(Math.atan2(gt-79,ft+97))<.5&&m()<.82)continue}else gt=-14+m()*100,ft=l(gt)+(m()<.78?-1:1)*(h-.5+m()*1.5);let dt=G(gt,ft);dt<-.14||dt>.5||S(gt,ft)<2.2||a(r,gt*.22,ft*.22,2)<-.03||(C.push({x:gt,y:Dt(gt,ft)-.03,z:ft,rot:m()*Ft,s:.8+m()*.6,tint:.7+m()*.5}),ct++)}for(let ct=0,yt=0;ct<(e?260:620)&&yt<9e3;yt++){let gt,ft;if(m()<.3){let Gt=m()*Ft,_e=1+(m()-.4)*.14;gt=f.x+Math.cos(Gt)*f.rx*_e,ft=f.z+Math.sin(Gt)*f.rz*_e}else gt=-14+m()*100,ft=l(gt)+(m()<.4?-1:1)*(h-.4+m()*1.6);let dt=G(gt,ft);if(dt<-.3||dt>.35||S(gt,ft)<1.3)continue;let Lt=.035+Math.pow(m(),2.4)*.15;V.push({x:gt,y:Dt(gt,ft)+Lt*.15,z:ft,rot:m()*Ft,s:Lt,sy:.7,tint:1}),ct++}let z=new fs(1,30,.22,Ft-.44);z.rotateX(-Math.PI/2),Te(z,(ct,yt,gt,ft)=>{let dt=Math.hypot(yt,ft),Lt=Math.atan2(ft,yt);ct.set("#1c4a33").lerp(new bt("#4f8a58"),.25+.3*Math.abs(Math.sin(Lt*9))*dt).lerp(new bt("#7a5a4a"),Ye(.9,1,dt)*.16)});let k=z.toNonIndexed(),X=k.attributes.position;for(let ct=0;ct<X.count;ct++){let yt=Math.hypot(X.getX(ct),X.getZ(ct));X.setY(ct,yt>.9?.06:yt<.1?-.01:0)}k.computeVertexNormals(),qt(k,new We({vertexColors:!0,roughness:.85,side:Ze}),T,{far:70});let Y=[];for(let[ct,yt,gt,ft,dt]of[[9,1.18,1,.3,"#f3cfe0"],[8,.8,.88,.27,"#f7e2ec"],[6,.4,.68,.22,"#fff5f3"]])for(let Lt=0;Lt<ct;Lt++){let Gt=new Rn(1,1,2,5),_e=Gt.attributes.position;for(let pe=0;pe<_e.count;pe++){let ve=_e.getX(pe)*2,ce=_e.getY(pe)+.5,ye=Math.sin(Math.PI*Math.pow(Math.min(.985,ce*.94+.05),.8));_e.setXYZ(pe,ve*ft*ye,ce*gt,-Math.pow(ve,2)*.12*ye+ce*ce*.16)}Gt.rotateX(yt),Gt.rotateY(Lt/ct*Ft+yt),Gt.computeVertexNormals(),Te(Gt,(pe,ve,ce,ye)=>pe.set("#ffd98a").lerp(new bt(dt),Ye(.05,.42,Math.hypot(ve,ce,ye)))),Y.push(Gt)}qt(Gi(Y),new We({vertexColors:!0,roughness:.6,side:Ze,emissive:"#c98aa8",emissiveIntensity:.34}),A,{far:80});let F=[],K=ct=>(ct.deleteAttribute("uv"),ct.index?ct.toNonIndexed():ct);for(let ct=0;ct<3;ct++){let yt=ct*2.2,gt=Math.cos(yt)*.07,ft=Math.sin(yt)*.07,dt=1.05+ct*.2,Lt=Math.cos(yt)*.1,Gt=Math.sin(yt)*.1;F.push(Te(K(Zn([[gt,0,ft,.009],[gt+Lt*.5,dt*.6,ft+Gt*.5,.007],[gt+Lt,dt,ft+Gt,.005]],5,2)),(_e,pe,ve)=>_e.set("#24482f").lerp(new bt("#8a9a63"),ve*.6))),F.push(Te(K(Zn([[gt+Lt,dt-.02,ft+Gt,.004],[gt+Lt,dt+.01,ft+Gt,.021],[gt+Lt,dt+.17,ft+Gt,.021],[gt+Lt,dt+.2,ft+Gt,.006],[gt+Lt,dt+.29,ft+Gt,.003]],6,2)),_e=>_e.set("#4a2c1a")))}for(let ct=0;ct<9;ct++){let yt=ct*2.4,gt=.75+ct%4*.2,ft=.015,dt=.22+ct%3*.12,Lt=Math.cos(yt),Gt=Math.sin(yt),_e=[],pe=5,ve=Ee=>{let Be=Ee/pe,Hn=.05+dt*Be*Be*Be,Qn=ft*(1-Be*Be*.95);return[[Lt*Hn-Gt*Qn,gt*Be*(1-Be*Be*.12),Gt*Hn+Lt*Qn],[Lt*Hn+Gt*Qn,gt*Be*(1-Be*Be*.12),Gt*Hn-Lt*Qn]]};for(let Ee=0;Ee<pe;Ee++){let[Be,Hn]=ve(Ee),[Qn,Ei]=ve(Ee+1);for(let Ka of[Be,Hn,Qn,Hn,Ei,Qn])_e.push(...Ka)}let ce=new Ae;ce.setAttribute("position",new ne(_e,3)),ce.computeVertexNormals();let ye=ce.attributes.normal;for(let Ee=0;Ee<ye.count;Ee++)ye.setXYZ(Ee,ye.getX(Ee)*.4,.8,ye.getZ(Ee)*.4);F.push(Te(ce,(Ee,Be,Hn)=>Ee.set("#1d3f2b").lerp(new bt("#7fa873"),Ye(.1,1.2,Hn))))}qt(Gi(F),mr(gr({vertexColors:!0,side:Ze}),.06,.1,!0),C,{far:75,cast:!e}),qt(ms(n(88),1,{cuts:5,noise:r}),dr("rock",{wet:1,moss:.15}),V,{far:34})}await Pe();{let m=n(9),T=[[],[]],A=dr("rock",{wet:1,moss:.3});for(let C=0;C<6;C++){let V=C/5,G=Qe(61.6,63.4,V)+(C%2?.35:-.35),z=Qe(l(61.6)+3.4,l(63.4)-3.4,V);T[C%2].push({x:G,y:u-.04,z,rot:C*1.3,s:.72+C%3*.08,sx:1.12,tint:1.05})}T.forEach(C=>qt(ms(m,e?3:4,{flat:.5,cuts:9,noise:r}),A,C,{cast:!e}))}let vn=window.LicyaPortfolio&&window.LicyaPortfolio.works||[],Bn=(m,T,A)=>{let C=new da(new kr({map:St,color:m,blending:Fi,transparent:!0,depthWrite:!1,opacity:A}));return C.scale.setScalar(T),C},Kn=(()=>{let m=[];for(let T=0;T<=10;T++){let A=T/10;m.push(new Bt(.05+Math.sin(A*Math.PI)*.2,A*.46))}return new ma(m,16)})(),oo=(()=>{let m=new fs(.62,22,.3,Math.PI*2-.6);return m.rotateX(-Math.PI/2),m})(),vs=[];for(let m=0;m<we;m++){let T=vn[m]||{id:"",tint:"#9fd0d4"},A=8+m*6.9,C=l(A)+(m%2?.9:-.7),V=new bt(T.tint),G=V.clone().lerp(new bt("#fff2c8"),.22),z=new Ge;z.position.set(A,u,C);let k=new ue(oo,new We({color:"#2f6a48",roughness:.45}));k.rotation.y=m*1.7,k.position.y=.02,z.add(k);let X=new ue(Kn,new We({color:G,emissive:G,emissiveIntensity:2.4,roughness:.55,side:Ze}));X.position.y=.06,z.add(X);let Y=new ue(new ir(.08,.1,.05,10),new We({color:"#2a2018",roughness:.6}));Y.position.y=.54,z.add(Y);let F=Bn(G,3.2,.55);F.position.y=.3,z.add(F),Et.add(z),vs.push({g:z,body:X,halo:F,tint:G,id:T.id,x:A,z:C,s:O(A,l(A)+6.5),on:1,focus:0,hover:0,out:0,ph:m*1.37})}let Ah=new Map,Rh=()=>{Ah=new Map($f(".brand-card").map(m=>[m.dataset.id,m]))};Rh(),document.addEventListener("portfolio:brands",Rh);let ao=m=>Ah.get(m),Ua=null;document.addEventListener("pointerover",m=>{let T=m.target.closest?.(".brand-card");Ua=T?T.dataset.id:null}),document.addEventListener("focusin",m=>{let T=m.target.closest?.(".brand-card");T&&(Ua=T.dataset.id)});let Qf=$f(".trail li"),Ch=[];{let m=O(64,-12),T=O(72.5,-50),A=dr("rock",{moss:.55}),C=n(31),V=[ms(C,3,{flat:.6,noise:r}),ms(C,3,{flat:.62,noise:r}),ms(C,3,{flat:.7,noise:r})];for(let G=0;G<5;G++){let z=Qe(m,T,G/4),k=R(z),X=R(z+1).sub(k).normalize(),Y=G%2?1:-1,F=k.x-X.z*1.9*Y,K=k.z+X.x*1.9*Y,ct=tt(F,K);[[.36,.06],[.235,.33],[.14,.5]].forEach(([ft,dt],Lt)=>{let Gt=new ue(V[(Lt+G)%3],A);Gt.scale.setScalar(ft),Gt.rotation.y=G*2.1+Lt*1.7,Gt.position.set(F+Math.sin(G*3+Lt)*.03*Lt,ct+dt,K+Math.cos(G*2+Lt)*.03*Lt),Gt.castShadow=!e,Et.add(Gt)});let yt=new ue(new Sn(.11,14,10),new We({color:"#fff6c8",emissive:"#f2ffc0",emissiveIntensity:0,roughness:.3}));yt.position.set(F,ct+.67,K),Et.add(yt);let gt=Bn(new bt("#eaffb8"),2.4,0);gt.position.copy(yt.position),Et.add(gt),Ch.push({s:z,orb:yt,halo:gt,lit:0})}}let Ph,jf=(()=>{let m=e?650:1700,T=new Float32Array(m*3),A=new Float32Array(m),C=n(77);for(let k=0;k<m;k++){let X,Y;if(C()<.25){let F=C()*6.3,K=Math.sqrt(C())*(d.r+8);X=d.x+Math.cos(F)*K,Y=d.z+Math.sin(F)*K}else{let F=R(C()*E);X=F.x+(C()-.5)*30,Y=F.z+(C()-.5)*30}T.set([X,Math.max(tt(X,Y),u)+.3+Math.pow(C(),1.5)*4.2,Y],k*3),A[k]=C()}let V=new Ae;V.setAttribute("position",new De(T,3)),V.setAttribute("aSeed",new De(A,1));let G=new ze({transparent:!0,depthWrite:!1,blending:Fi,uniforms:{uTime:Mt.uTime,uPR:{value:rt},uFog:{value:it}},vertexShader:`attribute float aSeed; uniform float uTime, uPR; varying float vA;
      void main(){ vec3 p = position; float t = uTime * .55 + aSeed * 40.;
        p += vec3(sin(t * .7 + aSeed * 6.) * .9, sin(t * 1.1 + aSeed * 3.) * .4, cos(t * .6 + aSeed * 9.) * .9);
        vec4 mv = modelViewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * mv;
        float blink = pow(clamp(.5 + .5 * sin(t * 2.2 + aSeed * 50.), 0., 1.), 3.);
        gl_PointSize = (26. + 26. * blink) * uPR / -mv.z;
        vA = (.25 + .75 * blink) * (1. - smoothstep(22., 55., -mv.z)); }`,fragmentShader:`varying float vA; void main(){ float d = length(gl_PointCoord - .5);
        float a = 1. - smoothstep(0., .5, d), core = 1. - smoothstep(0., .12, d);
        vec3 c = mix(vec3(.8, 1., .55), vec3(1.), core) * (a * .5 + core * 1.6) * vA * 1.8;
        gl_FragColor = vec4(c, 1.); }`}),z=new pa(V,G);return z.frustumCulled=!1,Et.add(z),Ph=z,G})(),Na=new Ge,Fa=new Ge;Et.add(Na,Fa);let td=new ze({transparent:!0,depthWrite:!1,uniforms:{uTime:Mt.uTime,uColor:{value:new bt("#8fc2c4")}},vertexShader:"varying vec3 vW; varying vec2 vUv; void main(){ vUv = uv; vec4 w = modelMatrix * vec4(position,1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`uniform float uTime; uniform vec3 uColor; varying vec3 vW; varying vec2 vUv;
    float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
    float noise(vec2 p){ vec2 i = floor(p), f = fract(p); vec2 u = f*f*(3.-2.*f); return mix(mix(hash(i), hash(i+vec2(1,0)), u.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), u.x), u.y); }
    void main(){ vec2 p = vW.xz * .06 + vec2(uTime * .012, uTime * .006);
      float n = noise(p) * .6 + noise(p * 2.3 + 4.) * .3 + noise(p * 5.1) * .1;
      float edge = 1. - smoothstep(.2, .5, length(vUv - .5));
      float a = smoothstep(.45, .9, n) * edge * .22;
      float near = smoothstep(6., 22., length(cameraPosition - vW));
      // de lado (rente ao chão) a lâmina de névoa vira uma linha dura: some suavemente
      float graze = smoothstep(.015, .12, abs(normalize(cameraPosition - vW).y));
      gl_FragColor = vec4(uColor, a * near * graze);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`});[[0,50],[-2,30],[10,3],[26,2],[44,0],[62,0],[66,-26],[72,-48],[80,-80],[92,-100],[-8,70],[30,40]].forEach(([T,A],C)=>{let V=new ue(new Rn(56,56),td);V.rotation.x=-Math.PI/2,V.position.set(T,Math.max(tt(T,A),u)+.7+C%3*.35,A),V.renderOrder=2,Na.add(V)});let ed=new ze({transparent:!0,depthWrite:!1,blending:Fi,side:Ze,uniforms:{uTime:Mt.uTime,uColor:{value:new bt("#cfeee8")}},vertexShader:"varying vec2 vUv; varying vec3 vW; void main(){ vUv = uv; vec4 w = modelMatrix * vec4(position,1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`uniform float uTime; uniform vec3 uColor; varying vec2 vUv; varying vec3 vW;
    float n1(float x){ float i = floor(x), f = fract(x); f = f * f * (3. - 2. * f); return mix(fract(sin(i * 91.7) * 4375.5), fract(sin((i + 1.) * 91.7) * 4375.5), f); }
    void main(){ float across = 1. - abs(vUv.x - .5) * 2.; float a = across * across * (3. - 2. * across) * smoothstep(0., .4, vUv.y) * (1. - smoothstep(.45, 1., vUv.y));
      a *= .25 + .75 * n1(vUv.x * 9. + uTime * .05 + vW.z * .02) * (.6 + .4 * n1(vUv.x * 23. - uTime * .07));   // a copa recorta o feixe em fios que se movem
      a *= .7 + .3 * sin(uTime * .35 + vW.x * .3 + vW.z * .2);
      float d = length(cameraPosition - vW); a *= smoothstep(4., 16., d) * (1. - smoothstep(60., 110., d));
      gl_FragColor = vec4(uColor * a * .062, 1.); }`});{let m=n(13),T=[[3,58],[-6,44],[5,34],[-4,22],[62,-20],[68,-36],[64,-52]],A=Ct.clone();T.forEach(([C,V])=>{let G=6+m()*6,z=46;for(let k=0;k<2;k++){let X=new ue(new Rn(G,z),ed);X.position.set(C,tt(C,V),V).addScaledVector(A,z/2-1),X.quaternion.setFromUnitVectors(It,A),X.rotateY(k*Math.PI/2+m()),X.renderOrder=3,Fa.add(X)}})}let Xe=new Ca(H,new tn(at.w*rt,at.h*rt,{type:pn,samples:e?2:4}));Xe.setPixelRatio(rt),Xe.setSize(at.w,at.h),Xe.addPass(new Pa(Et,ut)),Xe.addPass(new ar({uniforms:{tDiffuse:{value:null},uTexel:{value:new Bt(1/at.w,1/at.h)}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`uniform sampler2D tDiffuse; uniform vec2 uTexel; varying vec2 vUv;
    // confere os bits do número: o Direct3D descarta isnan() ao otimizar
    bool bad(vec3 c){ uvec3 e = floatBitsToUint(c) & 0x7f800000u; return e.x == 0x7f800000u || e.y == 0x7f800000u || e.z == 0x7f800000u; }
    void main(){ vec3 c = texture2D(tDiffuse, vUv).rgb;
      // pixel inválido: usa a média dos vizinhos válidos (nunca um ponto preto)
      if (bad(c)) { vec3 s = vec3(0.); float n = 0.;
        for (int i = 0; i < 8; i++) { float a = float(i) * .785398; vec3 v = texture2D(tDiffuse, vUv + vec2(cos(a), sin(a)) * uTexel * 2.).rgb;
          if (!bad(v)) { s += v; n += 1.; } }
        c = n > 0. ? s / n : vec3(.02, .06, .07); }
      gl_FragColor = vec4(clamp(c, 0., 64.), 1.); }`}));let ys=new lr(new Bt(at.w/2,at.h/2),e?.55:.7,.6,.78);Xe.addPass(ys),Xe.addPass(new Ia);let Le={start:O(0,99),manifesto:O(-3.4,46),riverStart:O(6,l(6)+7),riverEnd:O(56,l(56)+6),aboutStart:O(64,-12),aboutEnd:O(72.5,-50),end:E},Ms=[],Si=!0;function lo(){let m=innerHeight,T=K=>K.getBoundingClientRect().top+scrollY,[A,C,V,G,z]=Kf,k=Math.max(1,document.documentElement.scrollHeight-m),X=[[0,Le.start],[T(C)-m*.55,Le.manifesto-5],[T(C)+C.offsetHeight-m*.45,Le.manifesto+3],[T(V)-m*.25,Le.riverStart],[T(V)+V.offsetHeight-m*.75,Le.riverEnd],[T(G)-m*.3,Le.aboutStart],[T(G)+G.offsetHeight-m*.7,Le.aboutEnd],[T(z)-m*.15,Le.end-1],[k,Le.end]];Ms=[];let Y=-1,F=-1;X.forEach(([K,ct])=>{K=mn(K,Y+1,k),ct=Math.max(ct,F),Ms.push([K,ct]),Y=K,F=ct})}function Ih(m){for(let T=1;T<Ms.length;T++){let[A,C]=Ms[T-1],[V,G]=Ms[T];if(m<=V){let z=mn((m-A)/(V-A||1));return Qe(C,G,z*z*(3-2*z)*.35+z*.65)}}return Ms.at(-1)[1]}function nd(m){let T=innerHeight*.5,A=[Le.start,Le.manifesto,Le.riverStart+(Le.riverEnd-Le.riverStart)*.3,(Le.aboutStart+Le.aboutEnd)/2,Le.end],C=0;return Kf.forEach((V,G)=>{V.getBoundingClientRect().top+scrollY-T<=m&&(C=G)}),A[C]}lo(),new ResizeObserver(()=>{lo(),Si=!0}).observe(wh("main"));let co=m=>Ye(Le.riverStart-10,Le.riverStart+2,m)*(1-Ye(Le.riverEnd,Le.riverEnd+7,m)),Lh=m=>Ye(Le.end-18,Le.end,m),Qi=new U,Oa=new U,xr=new U,zn=new U,bn=Ih(scrollY),Ba=0,_r=to()?0:1,ho=0,uo=0,Dh=0,Uh=0;function Nh(m,T){let A=R(m),C=R(Math.min(E,m+13)),V=tt(A.x,A.z),G=1.75+Lh(m)*.9+co(m)*.5,z=Lh(m),k=A.x+2.2*z,X=A.z-13.5*z;Qi.set(k,Math.max(z>0?tt(k,X):V,u+.2)+G,X),xr.set(C.x,tt(C.x,C.z)+1.5,C.z);let Y=co(m);if(Y>0){let F=A.x+15;zn.set(F,u+.9,l(F)+1.2),xr.lerp(zn,Y*.75)}if(z>0&&(zn.set(71,8.6,-120),xr.lerp(zn,z)),xr.y+=(1-Ye(Le.start+4,Le.start+24,m))*3.2,to()){Ba+=Math.abs(m-za)*1.9;let F=mn(Math.abs(m-za)*6,0,1);Qi.y+=Math.sin(Ba)*.045*F,Qi.x+=Math.cos(Ba*.5)*.03*F;let K=1-Math.pow(1-_r,3);Qi.z+=(1-K)*9,Qi.y+=(1-K)*2.4,Qi.y+=Math.sin(Mt.uTime.value*.6)*.03}ut.position.copy(Qi),Oa.lerp(xr,T?1-Math.exp(-T*6):1),ut.lookAt(Oa),ut.rotateY(ho),ut.rotateX(uo)}let za=bn;Oa.copy(R(13)),Nh(bn,0),addEventListener("pointermove",m=>{Dh=m.clientX/innerWidth*2-1,Uh=m.clientY/innerHeight*2-1,sd(m),od(m)},{passive:!0});let fo=new ba,po=new Bt,id=new Wn(new U(0,1,0),-u),bi=new U,Ha=0;function sd(m){if(!to()||!Eh)return;let T=Mt.uTime.value;T-Ha<.45||(po.set(m.clientX/at.w*2-1,-(m.clientY/at.h)*2+1),fo.setFromCamera(po,ut),fo.ray.intersectPlane(id,bi)&&(bi.distanceTo(ut.position)>45||(y(bi.x,bi.z)<h+.4||D(bi.x,bi.z)<.5)&&(Rt.uRip.value.set(bi.x,bi.z,T,0),Ha=T)))}let rd=()=>vs.map(m=>m.body),ka=null;function Fh(m){po.set(m.clientX/at.w*2-1,-(m.clientY/at.h)*2+1),fo.setFromCamera(po,ut);let T=fo.intersectObjects(rd(),!1)[0];return T?vs.find(A=>A.body===T.object):null}function od(m){if(!Eh)return;let A=m.target.closest?.("a,button,input,dialog,.brand-card,.glass,.manifesto,.about-text,.trail")?null:Fh(m);A!==ka&&(ka=A,document.body.style.cursor=A?"pointer":"")}document.addEventListener("click",m=>{if(m.target.closest("a,button,input,dialog,.brand-card"))return;let T=Fh(m);T&&ao(T.id)?.querySelector("a")?.click()});let ji=(()=>{let m=Le.manifesto+10.5,T=R(m),A=R(m+1).sub(T).normalize(),C=new Ge,V=R(m-6);C.position.set(T.x+A.z*3.1,0,T.z-A.x*3.1),C.position.y=tt(C.position.x,C.position.z)-.08;let G=Math.atan2(V.x-C.position.x,V.z-C.position.z);return C.rotation.y=G-.25,C.updateMatrixWorld(),{g:C,face:G,perch:C.localToWorld(new U(.43,1.545,.085))}})();{let m=n(3),T=new ue(await Da(qf(m),e?.034:.025,Pe),_n);T.castShadow=!e,T.receiveShadow=!e,ji.g.add(T),Et.add(ji.g);let A=new Sn(1,14,8,0,Ft,0,Math.PI/2);A.scale(1,.42,1);let C=new We({color:"#2aa79c",emissive:"#33e0cf",emissiveIntensity:1.25,roughness:.5});for(let V=0;V<9;V++){let G=.3+V*.115+m()*.05,z=.5+Math.sin(V*1.9)*.75,k=.2-G*.045,X=new ue(A,C);X.position.set(Math.sin(z)*k,G,Math.cos(z)*k),X.scale.setScalar(.035+m()*.045),ji.g.add(X)}}let Va=await Hf({scene:Et,camera:ut,LOW:e,breathe:Pe,S:Le,trailAt:R,height:Dt,rng:n,snag:ji,lake:f,waterY:u,wake:(m,T,A,C)=>$[m].set(T,A,Math.sin(C),Math.cos(C)),river:{z:l,focus:m=>co(m),s:()=>bn},ripple:(m,T)=>{Mt.uTime.value-Ha>.8&&Rt.uRip.value.set(m,T,Mt.uTime.value,0)}});{let m=new ri({color:"#0b1a22",fog:!1,side:Ze}),T=F=>{let K=new Ae;return K.setAttribute("position",new ne(F,3)),K},A=T([0,0,.2,0,0,-.2,.62,0,.3,.62,0,.3,0,0,-.2,.62,0,-.06]),C=T([0,0,.3,0,0,-.06,.95,0,-.3]),V=T([.05,0,-.25,-.05,0,-.25,.16,0,-.62,-.05,0,-.25,-.16,0,-.62,.16,0,-.62]),G=[];for(let F=0;F<7;F++){let K=new Ge,ct=()=>{let Lt=new ue(A,m),Gt=new ue(C,m);return Gt.position.x=.62,Lt.add(Gt),Lt.userData.h=Gt,Lt},yt=ct(),gt=new Ge,ft=ct();gt.add(ft),gt.scale.x=-1;let dt=new ue(new Sn(.22,6,4),m);dt.scale.set(.42,.42,1.7),K.add(yt,gt,dt,new ue(V,m)),K.userData={l:yt,r:ft,off:new U((F%2?1:-1)*Math.ceil(F/2)*2.2,(I()-.5)*1.4,-Math.ceil(F/2)*2.4),ph:I()*6},K.visible=!1,K.renderOrder=-8,Et.add(K),G.push(K)}let z=new U,k=new U,X=new U,Y=new U;Va.push((F,K,ct)=>{let yt=F%34/34,gt=ct&&yt<.42;z.crossVectors(Ct,It).normalize(),k.crossVectors(z,Ct).normalize();let ft=yt/.42;X.copy(ut.position).addScaledVector(Ct,260).addScaledVector(z,Qe(-150,150,ft)).addScaledVector(k,Math.sin(ft*Math.PI)*18-14),G.forEach(dt=>{if(dt.visible=gt,!gt)return;dt.position.copy(X).addScaledVector(z,dt.userData.off.z*2.4).addScaledVector(k,dt.userData.off.y*1.6+dt.userData.off.x*1.15),dt.lookAt(Y.copy(dt.position).addScaledVector(z,.6).addScaledVector(Ct,.8)),dt.rotateZ(Math.sin(F*.4+dt.userData.ph)*.15-.12),dt.scale.setScalar(2.1);let Lt=F*7.5+dt.userData.ph,Gt=Ye(.2,.75,Math.sin(F*.7+dt.userData.ph)),_e=Qe(Math.sin(Lt)*.62,.16,Gt),pe=Qe(Math.sin(Lt-1)*.75-.15,-.1,Gt);for(let ve of[dt.userData.l,dt.userData.r])ve.rotation.z=_e,ve.userData.h.rotation.z=pe})})}let Ga=0,vr=performance.now(),mo=16,Wa=0,Xa=0,Oh=!1,go=null;addEventListener("scroll",()=>{Si=!0},{passive:!0});function Bh(){H.setPixelRatio(rt),H.setSize(at.w,at.h,!1),Xe.setPixelRatio(rt),Xe.setSize(at.w,at.h),jf.uniforms.uPR.value=rt}function ad(){let m=et();if(m.w===at.w&&m.h===at.h){lo();return}at=m,ut.aspect=at.w/at.h,ut.fov=_t(),ut.updateProjectionMatrix(),Bh(),ys.resolution.set(at.w/2,at.h/2),Xe.passes[1].uniforms.uTexel.value.set(1/at.w,1/at.h),lo(),Si=!0,Vh(performance.now())}new ResizeObserver(ad).observe(gs),gs.addEventListener("webglcontextlost",m=>{m.preventDefault(),eo.classList.add("world-lost")}),gs.addEventListener("webglcontextrestored",()=>{eo.classList.remove("world-lost"),Si=!0,Za.set(1e9,0,0)}),new MutationObserver(()=>{Si=!0,to()&&(_r=1)}).observe(eo,{attributes:!0,attributeFilter:["data-motion"]});let ld=wh("#case"),qa=0,zh=0,Ya=0;addEventListener("scroll",()=>{qa=performance.now()},{passive:!0});function Hh(m){if(requestAnimationFrame(Hh),document.hidden){vr=m;return}if(ld.open){if(Ya||=m,m-Ya>500){vr=m;return}}else Ya=0;let T=m-qa<900?0:Jf?31:14;m-zh<T||(zh=m,Vh(m))}let Za=new U(1e9,0,0),kh=0;function Vh(m){let T=Math.max(0,m-vr),A=Math.min(.05,T/1e3);vr=m;let C=to();if(!C&&!Si)return;Si=!1,C&&(Mt.uTime.value+=A,_r=Math.min(1,_r+A/3.4));let V=C?Ih(scrollY):nd(scrollY);za=bn,bn=C?Qe(bn,V,1-Math.exp(-A*2.6)):V,C&&Eh?(ho=Qe(ho,-Dh*.06,1-Math.exp(-A*2.5)),uo=Qe(uo,-Uh*.035,1-Math.exp(-A*2.5))):ho=uo=0,Nh(bn,C?A:0),Et.fog.density=pt*(1+(1-_r)*2.2),At.position.copy(ut.position).addScaledVector(Ct,600),At.lookAt(ut.position),zn.set(Math.round(ut.position.x/4)*4,0,Math.round(ut.position.z/4)*4),ee.target.position.copy(zn),ee.position.copy(zn).addScaledVector(Ct,120),(!Za.equals(zn)||--kh<0)&&(Za.copy(zn),kh=3,ee.shadow.needsUpdate=!0);let G=Mt.uTime.value,z=null,k=1e9;vs.forEach((F,K)=>{let ct=F.id?ao(F.id):null,yt=ct&&ct.classList.contains("is-out")?1:0;F.out=Qe(F.out,yt,C?1-Math.exp(-A*3):1);let gt=1-Ye(4,16,Math.abs(bn-F.s));F.focus=Qe(F.focus,Math.max(gt,Ua===F.id?1:0,ka===F?1:0),C?1-Math.exp(-A*4):1);let ft=Math.sin(G*1.3+F.ph)*.05;F.g.position.y=u+ft-F.out*.35,F.g.rotation.z=Math.sin(G*.9+F.ph)*.06,F.g.scale.setScalar(1+F.focus*.35);let dt=(1-F.out*.85)*(1+F.focus*.9),Lt=Ye(3,9,F.g.position.distanceTo(ut.position));F.body.material.emissiveIntensity=(.8+.25*Lt)*dt+Math.sin(G*7+F.ph)*.05,F.halo.material.opacity=.4*dt*Lt,F.halo.scale.setScalar(2.6+F.focus*1.6),Rt.uLP.value[K].set(F.x,F.g.position.y,F.z),Rt.uLC.value[K].set(F.tint.r,F.tint.g,F.tint.b).multiplyScalar(.75*dt);let Gt=Math.abs(bn-F.s);Gt<k&&!yt&&(k=Gt,z=F)});let X=[...vs].sort((F,K)=>F.g.position.distanceToSquared(ut.position)-K.g.position.distanceToSquared(ut.position)).slice(0,2);bn<Le.riverStart-12?(jt[0].position.copy(ji.perch).addScaledVector(zn.copy(ut.position).sub(ji.perch).setY(0).normalize(),1.1),jt[0].position.y-=.25,jt[0].color.set("#cfeedd"),jt[0].intensity=1.25,jt[1].intensity=0):X.forEach((F,K)=>{jt[K].position.copy(F.g.position).add(zn.set(0,.6,0)),jt[K].color.copy(F.tint),jt[K].intensity=3.2*(1-F.out)*(1+F.focus*.6)});let Y=z&&k<6&&co(bn)>.5?z.id:null;Y!==go&&(go&&ao(go)?.classList.remove("is-lit"),Y&&ao(Y)?.classList.add("is-lit"),go=Y),Ch.forEach((F,K)=>{let ct=bn>F.s-6||!C?1:0;F.lit=Qe(F.lit,ct,C?1-Math.exp(-A*2.5):1),F.orb.material.emissiveIntensity=F.lit*(3+Math.sin(G*3+K)*.4),F.halo.material.opacity=F.lit*.7,Qf[K]?.classList.toggle("lit",ct===1)}),Rt.uReady.value=C?Math.min(Ga,Rt.uReady.value+A*.8):Ga;for(let F of Va)F(Mt.uTime.value,A,C);te(ut.position),C&&T<120&&m-qa<900&&(mo=Qe(mo,T,.06),Wa++,Wa>50&&(Wa=0,mo>25&&Xa<4&&rt>.7&&(Xa++,Xa===1&&!e?Xe.renderTarget1.samples=Xe.renderTarget2.samples=2:rt=Math.max(.7,rt*.8),Bh(),Xe.renderTarget1.dispose(),Xe.renderTarget2.dispose(),mo=18))),Xe.render(),Oh||(Oh=!0,requestAnimationFrame(()=>eo.classList.add("world-ready")))}ut.updateMatrixWorld(),await t();let $a=new Map;Et.traverse(m=>{if(!m.material)return;let T=`${m.material.uuid}${+!!m.isSkinnedMesh}${+!!m.isInstancedMesh}${+!!m.receiveShadow}`;$a.has(T)||$a.set(T,m)});let cd=[Xe.passes[1].material,ys.materialHighPassFilter,...ys.separableBlurMaterials,ys.compositeMaterial,ys.blendMaterial].filter(Boolean),xo=new js,Gh=new Rn(2,2),Ja=[],Wh=(m,T)=>{H.setRenderTarget(Xe.renderTarget1),Ja.push(H.compileAsync(m,ut,T)),H.setRenderTarget(null)};for(let m of $a.values())Wh(m,Et),await Pe(!0);for(let m of cd){let T=new ue(Gh,m);xo.add(T),Wh(T,xo),await Pe(!0)}{let m=Xe.passes[Xe.passes.length-1];if(m.material){m.material.defines={SRGB_TRANSFER:"",ACES_FILMIC_TONE_MAPPING:""},m._outputColorSpace=H.outputColorSpace,m._toneMapping=H.toneMapping;let T=new ue(Gh,m.material);xo.add(T),Ja.push(H.compileAsync(T,ut,xo))}}if(await Promise.all(Ja),await t(),!e){let m=new Map,T=Et.children.map(A=>[A,A.visible]);Et.traverse(A=>{if(!A.castShadow||!A.material)return;let C=[+!!A.isSkinnedMesh,+!!A.isInstancedMesh,+!!A.customDepthMaterial,A.material.side].join();m.has(C)||m.set(C,A)});for(let A of m.values()){let C=A;for(;C.parent!==Et;)C=C.parent;for(let[z,k]of T)z.visible=z===C||k&&(z.isLight||z===ee.target);let V=A.visible,G=A.frustumCulled;A.visible=!0,A.frustumCulled=!1,ee.shadow.needsUpdate=H.shadowMap.needsUpdate=!0,H.setRenderTarget(Xe.renderTarget1),H.render(Et,ut),H.setRenderTarget(null),A.visible=V,A.frustumCulled=G,await Pe(!0)}for(let[A,C]of T)A.visible=C;ee.shadow.needsUpdate=H.shadowMap.needsUpdate=!0,await t()}for(let m of[Ve,de,b,nt,vt,St,mt])H.initTexture(m),await Pe();await t(),vr=performance.now(),requestAnimationFrame(Hh);{let m=new Fr(.3,400,xt[0].rt);m.coordinateSystem=H.coordinateSystem,m.updateCoordinateSystem();let T=[...He,Na,Fa,Ph,...vs.map(A=>A.g)];for(let A of xt){A.rt.texture.generateMipmaps=!1;for(let C=0;C<6;C++){await new Promise(Y=>setTimeout(Y,70)),await t();let V=T.map(Y=>Y.visible),G=Ht.map(Y=>[Y.mesh.visible,Y.low?.visible]),z=Et.fog.density,k=At.position.clone(),X=At.quaternion.clone();T.forEach(Y=>{Y.visible=!1}),Ht.forEach(Y=>{let F=A.at.distanceTo(Y.mesh.boundingSphere.center)-Y.mesh.boundingSphere.radius;Y.mesh.visible=!Y.low&&F<Math.min(Y.far,70),Y.low&&(Y.low.visible=F<Y.far)}),Et.fog.density=pt,At.position.copy(A.at).addScaledVector(Ct,390),At.scale.setScalar(.65),At.lookAt(A.at),m.position.copy(A.at),m.updateMatrixWorld(!0),C===5&&(A.rt.texture.generateMipmaps=!0),H.setRenderTarget(A.rt,C),H.clear(),H.render(Et,m.children[C]),H.setRenderTarget(null),T.forEach((Y,F)=>{Y.visible=V[F]}),Ht.forEach((Y,F)=>{Y.mesh.visible=G[F][0],Y.low&&(Y.low.visible=G[F][1])}),Et.fog.density=z,At.position.copy(k),At.quaternion.copy(X),At.scale.setScalar(1)}}Ga=1,Si=!0}window.LicyaWorld={renderer:H,composer:Xe,scene:Et,camera:ut,S:Le,snag:ji,animals:Va,cull:te,get s(){return bn},get pr(){return rt}}}export{Sv as start};
