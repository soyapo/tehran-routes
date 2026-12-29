import{D as e,E as t,F as n,L as r,M as i,N,O,P,T,_,b,j,v,w,x,y}from"./expression-BNHbeV5k.js";import{s}from"./vertex-format-decoder-CqrOhy2T.js";import{t as l}from"./common-BNBWKv23.js";import{i as f}from"./gpu-vector-Di1V9XmQ.js";function h(e,t=`unnamed`){let n=/#define[^\S\r\n]*SHADER_NAME[^\S\r\n]*([A-Za-z0-9_-]+)\s*/.exec(e);return n?n[1]:t}var u=[[/^(#version[ \t]+(100|300[ \t]+es))?[ \t]*\n/,`#version 300 es
`],[/\btexture(2D|2DProj|Cube)Lod(EXT)?\(/g,`textureLod(`],[/\btexture(2D|2DProj|Cube)(EXT)?\(/g,`texture(`]],m=[...u,[p(`attribute`),`in $1`],[p(`varying`),`out $1`]],S=[...u,[p(`varying`),`in $1`]];function C(e,t){for(let[n,r]of t)e=e.replace(n,r);return e}function p(e){return RegExp(`\\b${e}[ \\t]+(\\w+[ \\t]+\\w+(\\[\\w+\\])?;)`,`g`)}var c=`precision highp float;
`;function E(e,P){let{source:_,stage:s,language:l=`glsl`,modules:f,defines:u={},injectionTargets:p=[],inject:E={},pluginInjections:o={},pluginVertexInputs:k={},pluginInterStageVariables:A={},prologue:d=!0,log:M}=P;r(typeof _==`string`,`shader source must be a string`);let a=l===`glsl`?function(e,t){return{name:h(e,t),language:`glsl`,version:function(e){let t=100,n=e.match(/[^\s]+/g);if(n&&n.length>=2&&n[0]===`#version`){let e=parseInt(n[1],10);Number.isFinite(e)&&(t=e)}if(t!==100&&t!==300)throw Error(`Invalid GLSL version ${t}`);return t}(e)}}(_).version:-1,g=e.shaderLanguageVersion,F=a===100?`#version 100`:`#version 300 es`,I=_.split(`
`).slice(1).join(`
`),L={};f.forEach(e=>{Object.assign(L,e.defines)}),Object.assign(L,u);let R=``;l===`glsl`&&(R=d?`${F}

// ----- PROLOGUE -------------------------
#define SHADER_TYPE_${s.toUpperCase()}

${function(e){switch(e?.gpu.toLowerCase()){case`apple`:return`#define APPLE_GPU
// Apple optimizes away the calculation necessary for emulated fp64
#define LUMA_FP64_CODE_ELIMINATION_WORKAROUND 1
#define LUMA_FP32_TAN_PRECISION_WORKAROUND 1
// Intel GPU doesn't have full 32 bits precision in same cases, causes overflow
#define LUMA_FP64_HIGH_BITS_OVERFLOW_WORKAROUND 1
`;case`nvidia`:return`#define NVIDIA_GPU
// Nvidia optimizes away the calculation necessary for emulated fp64
#define LUMA_FP64_CODE_ELIMINATION_WORKAROUND 1
`;case`intel`:return`#define INTEL_GPU
// Intel optimizes away the calculation necessary for emulated fp64
#define LUMA_FP64_CODE_ELIMINATION_WORKAROUND 1
// Intel's built-in 'tan' function doesn't have acceptable precision
#define LUMA_FP32_TAN_PRECISION_WORKAROUND 1
// Intel GPU doesn't have full 32 bits precision in same cases, causes overflow
#define LUMA_FP64_HIGH_BITS_OVERFLOW_WORKAROUND 1
`;case`amd`:return`#define AMD_GPU
`;default:return`#define DEFAULT_GPU
// Prevent driver from optimizing away the calculation necessary for emulated fp64
#define LUMA_FP64_CODE_ELIMINATION_WORKAROUND 1
// Headless Chrome's software shader 'tan' function doesn't have acceptable precision
#define LUMA_FP32_TAN_PRECISION_WORKAROUND 1
// If the GPU doesn't have full 32 bits precision, will causes overflow
#define LUMA_FP64_HIGH_BITS_OVERFLOW_WORKAROUND 1
`}}(e)}
${s===`fragment`?c:``}

// ----- APPLICATION DEFINES -------------------------

${D(L)}

`:`${F}
`);let z=y(p,P.pluginInjectionTargets,`glsl`),B={},V={},H={};t(o,B,V,H);let U=Array.isArray(E)?N(E,`glsl`):{};t(U,B,V,H);let W=Array.isArray(E)?{}:E;for(let e in W){let t=typeof W[e]==`string`?{injection:W[e],order:0}:W[e],n=/^(v|f)s:(#)?([\w-]+)$/.exec(e);if(n){let r=n[2],i=n[3];r?i===`decl`?V[e]=[...V[e]||[],t]:H[e]=[...H[e]||[],t]:B[e]=[...B[e]||[],t]}else H[e]=[...H[e]||[],t]}if(s===`vertex`){let e=w(I,k);e&&(R+=`${e}
`)}let G=x(I,s,A);G.declarations&&(R+=`${G.declarations}
`),G.initialization&&(H[`vs:#main-start`]=H[`vs:#main-start`]||[],H[`vs:#main-start`].push({injection:G.initialization,order:-(2**53-1)}));for(let e of f){M&&n(e,I,M);let t=O(e,s,M);R+=t}return b(z,B,s),R+=`// ----- MAIN SHADER SOURCE -------------------------`,R+=T,R=i(R,s,V),R+=v(z[s],B),R+=I,R=i(R,s,H),l===`glsl`&&a!==g&&(R=function(e,t){if(Number(e.match(/^#version[ \t]+(\d+)/m)?.[1]||100)!==300)throw Error(`luma.gl v9 only supports GLSL 3.00 shader sources`);switch(t){case`vertex`:return e=C(e,m);case`fragment`:return e=C(e,S);default:throw Error(t)}}(R,s)),l===`glsl`&&j(R,s,M),R.trim()}function D(e={}){let t=``;for(let n in e){let r=e[n];(r||Number.isFinite(r))&&(t+=`#define ${n.toUpperCase()} ${e[n]}
`)}return t}var o=class extends _{shaderLanguage=`glsl`;assembleGLSLShaderPair(t){let n=this._getModuleList(t.modules),r=[...this._injectionTargets,...t.injectionTargets||[]],i=this._transpileShader(t,n,t.vs,`vertex`),N=this._transpileShader(t,n,t.fs,`fragment`);return{...function(t){let{vs:n,fs:r}=t,i=P(t.modules||[]);return{vs:E(t.platformInfo,{...t,source:n,stage:`vertex`,modules:i}),fs:E(t.platformInfo,{...t,source:r,stage:`fragment`,modules:i}),getUniforms:e(i)}}({...t,vs:i.code,fs:t.fs==null?void 0:N.code,modules:i.modules,injectionTargets:r}),modules:n}}},k=`#version 300 es
out vec4 transform_output;
void main() {
  transform_output = vec4(0);
}`;function A(e){let{input:t,inputChannels:n,output:r}=e||{};if(!t)return k;if(!n)throw Error(`inputChannels`);return`#version 300 es
in ${function(e){switch(e){case 1:return`float`;case 2:return`vec2`;case 3:return`vec3`;case 4:return`vec4`;default:throw Error(`invalid channels: ${e}`)}}(n)} ${t};
out vec4 ${r};
void main() {
  ${r} = ${function(e,t){switch(t){case 1:return`vec4(${e}, 0.0, 0.0, 1.0)`;case 2:return`vec4(${e}, 0.0, 1.0)`;case 3:return`vec4(${e}, 1.0)`;case 4:return e;default:throw Error(`invalid channels: ${t}`)}}(t,n)};
}`}var d=null,M=new ArrayBuffer(4),a=new Float32Array(M),g=new Uint32Array(M);function F(e){d||=I();let t=e>>10;return g[0]=d.mantissaTable[d.offsetTable[t]+(e&1023)]+d.exponentTable[t],a[0]}function I(){let e=new Uint32Array(512),t=new Uint32Array(512);for(let n=0;n<256;++n){let r=n-127;r<-27?(e[n]=0,e[n|256]=32768,t[n]=24,t[n|256]=24):r<-14?(e[n]=1024>>-r-14,e[n|256]=1024>>-r-14|32768,t[n]=-r-1,t[n|256]=-r-1):r<=15?(e[n]=r+15<<10,e[n|256]=r+15<<10|32768,t[n]=13,t[n|256]=13):r<128?(e[n]=31744,e[n|256]=64512,t[n]=24,t[n|256]=24):(e[n]=31744,e[n|256]=64512,t[n]=13,t[n|256]=13)}let n=new Uint32Array(2048),r=new Uint32Array(64),i=new Uint32Array(64);for(let e=1;e<1024;++e){let t=e<<13,r=0;for(;!(t&8388608);)t<<=1,r-=8388608;t&=-8388609,r+=947912704,n[e]=t|r}for(let e=1024;e<2048;++e)n[e]=939524096+(e-1024<<13);for(let e=1;e<31;++e)r[e]=e<<23;r[31]=0x47800000,r[32]=0x80000000;for(let e=33;e<63;++e)r[e]=0x80000000+(e-32<<23);r[63]=0xc7800000;for(let e=1;e<64;++e)e!==32&&(i[e]=1024);return{baseTable:e,shiftTable:t,mantissaTable:n,exponentTable:r,offsetTable:i}}var L=class{buffer;format;length;valueLength;byteOffset;byteStride;rowByteLength;valueOffsets;nullBitmap;constructor(e){let t=f(e.format),n=ArrayBuffer.isView(e.buffer)?e.buffer:void 0;this.buffer=n?n.buffer:e.buffer,this.format=e.format,this.length=e.length,this.valueLength=e.valueLength??e.length*(t.listSize??1);let r=e.byteOffset??0;this.byteOffset=(n?.byteOffset??0)+r,this.rowByteLength=e.rowByteLength??t.byteLength,this.byteStride=e.byteStride??this.rowByteLength,this.valueOffsets=e.valueOffsets,this.nullBitmap=e.nullBitmap;let i=t.vertexList||t.valueList,N=i?this.valueLength:this.length;s([this.length,this.valueLength,r,this.rowByteLength,this.byteStride].every(e=>Number.isSafeInteger(e)&&e>=0)),s(this.rowByteLength>=t.byteLength&&this.byteStride>=this.rowByteLength),s(i||this.valueLength===this.length*(t.listSize??1)),s(r+(N?(N-1)*this.byteStride+this.rowByteLength:0)<=e.buffer.byteLength)}};function R(e,t){t.setFloat32(0,e,!0);let n=t.getUint32(0,!0),r=n>>>16&32768,i=n>>>23&255,N=n&8388607;if(i===255)return r|31744|(N?512:0);if(i>142)return r|31744;if(i<102)return r;let O=i<113?126-i:13,P=i<113?N|8388608:N,T=2**O,_=Math.floor(P/T),b=P%T,j=_+(b>T/2||b===T/2&&_%2?1:0);return r|(i<113?0:(i-112)*1024)+j}var z=({inputs:e,output:t,target:n})=>B(e,t,n);async function B(e,t,n){let r=await e.source.ensureCPUValue(),i=f(e.inputFormat),N=f(e.outputFormat),O=new t.ValueType(t.length*t.size),P=e.source.offset/e.source.ValueType.BYTES_PER_ELEMENT,T=e.source.stride/e.source.ValueType.BYTES_PER_ELEMENT;for(let n=0;n<t.length;n++)for(let _=0;_<t.size;_++){let b=V(r[P+n*T+_],e.source.type,i.normalized);O[n*t.size+_]=H(b,t,N.normalized)}return n.write(O),{success:!0,value:O}}function V(e,t,n){if(t===`float16`)return F(e);if(!n)return e;let{minimum:r,maximum:i}=U(t);return Math.max(e/i,r<0?-1:0)}function H(e,t,n){if(t.type===`float16`)return function(e){d||=I(),e=l(e,-65504,65504),a[0]=e;let t=g[0],n=t>>23&511;return d.baseTable[n]+((t&8388607)>>d.shiftTable[n])}(e);if(!n&&t.type===`float32`)return e;let{minimum:r,maximum:i}=U(t.type),N=n?e*i:e;return Math.round(Math.min(i,Math.max(r,N)))}function U(e){switch(e){case`sint8`:return{minimum:-127,maximum:127};case`sint16`:return{minimum:-32767,maximum:32767};case`sint32`:return{minimum:-0x80000000,maximum:0x7fffffff};case`uint8`:return{minimum:0,maximum:255};case`uint16`:return{minimum:0,maximum:65535};case`uint32`:return{minimum:0,maximum:0xffffffff};default:throw Error(`castData CPU output does not support ${e}`)}}var W=async({inputs:e,target:t})=>{let{source:n,inputFormat:r,outputFormat:i}=e,N=function(e,t,n){let r=f(e.format),i=n?.startsWith(`float16`)?`float16`:r.signedDataType,N=n?.endsWith(`x3`)?3:r.components;s((N===3||N===4)&&[`uint8`,`float16`,`float32`].includes(i));let O=i===`uint8`?1:i===`float16`?2:4,P=new DataView(e.buffer,e.byteOffset),T=t===`unorm8x4`?new Uint8Array(e.length*4):t===`float16x4`?new Uint16Array(e.length*4):new Float32Array(e.length*4),_=new DataView(new ArrayBuffer(4));for(let n=0;n<e.length;n++)for(let r=0;r<4;r++){let b=n*e.byteStride+r*O,j=r>=N?1:i===`uint8`?P.getUint8(b)/255:i===`float16`?F(P.getUint16(b,!0)):P.getFloat32(b,!0);T[n*4+r]=t===`unorm8x4`?Math.round(Math.min(Math.max(j,0),1)*255):t===`float16x4`?R(j,_):j}return new L({buffer:T,format:t,length:e.length,nullBitmap:e.nullBitmap&&new Uint8Array(e.nullBitmap)})}(new L({buffer:await n.ensureCPUValue(),format:n.format??(r===`uint8x3`?`uint8x3-webgl`:r===`float16x3`?`uint16x3-webgl`:r),length:n.length,byteOffset:n.offset,byteStride:n.stride}),i,r),O=new Uint8Array(N.buffer,N.byteOffset,N.length*N.byteStride);return t.write(O),{success:!0}};export{o as i,z as n,A as r,W as t};