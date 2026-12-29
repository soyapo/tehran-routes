import{a as e,c as t,g as n,h as r,m as i,n as a,r as o,s,t as c}from"./expression-BNHbeV5k.js";import{s as l}from"./vertex-format-decoder-CqrOhy2T.js";import{i as u,n as d,r as f,t as p}from"./convert-colors-B3J3Tm4m.js";import{t as m}from"./texture-Ba3NXnsC.js";var h=class e{static async createAsync(t,n){let i=!r.getAsyncCompilation(t),a=i?r.beginAsyncCompilation(t):r.getAsyncCompilation(t),o;try{o=new e(t,n)}finally{i&&r.endAsyncCompilation(t,a)}try{return i?await Promise.all(a):await o._pipelineInitialization,o}catch(e){throw o.destroy(),e}}device;id;vertexSource;fragmentSource;pipelineFactory;shaderFactory;vertexShader;fragmentShader;pipeline;_pipelineInitialization;_destroyed=!1;drawDefaults;constructor(e,t){if(e.type!==`webgpu`&&e.type!==`webgl`)throw Error(`RenderKernel requires WebGL or WebGPU`);if(e.type===`webgl`&&!t.fragmentSource)throw Error(`WebGL RenderKernel requires a fragment shader`);let{vertexSource:n,fragmentSource:a,pipelineFactory:o,shaderFactory:s,debugShaders:c,...l}=t;this.device=e,this.drawDefaults={parameters:t.parameters??{},topology:t.topology??`triangle-list`},this.id=t.id??`render-kernel`,this.vertexSource=n,this.fragmentSource=a,this.pipelineFactory=o??r.getDefaultPipelineFactory(e),this.shaderFactory=s??i.getDefaultShaderFactory(e),this.vertexShader=this.shaderFactory.createShader({id:`${this.id}-vertex`,stage:`vertex`,source:this.vertexSource,debugShaders:c}),this.fragmentShader=this.fragmentSource?this.shaderFactory.createShader({id:`${this.id}-fragment`,stage:`fragment`,source:this.fragmentSource,debugShaders:c}):null;let u={...l,vs:this.vertexShader,fs:this.fragmentShader},d=r.getAsyncCompilation(e);if(d){let e=this.pipelineFactory.createRenderPipelineAsync(u);this._pipelineInitialization=e,d.push(e.then(e=>(this.pipeline=e,e)))}else this.pipeline=this.pipelineFactory.createRenderPipeline(u)}draw(e,t){let{bindings:n={},vertexArray:r,...i}=t;return this._setPipeline(e,n,r),e.draw(this.device.type===`webgl`?{...this.drawDefaults,...i,isInstanced:i.isInstanced??i.instanceCount!==void 0}:i)}drawIndirect(e,t){if(this.device.type!==`webgpu`)throw Error(`Indirect drawing is only supported in WebGPU`);let{bindings:n={},vertexArray:r,indirectBuffer:i,indirectOffset:a=0}=t;this._setPipeline(e,n,r),e.drawIndirect(i,a)}drawIndexedIndirect(e,t){if(this.device.type!==`webgpu`)throw Error(`Indirect drawing is only supported in WebGPU`);let{bindings:n={},vertexArray:r,indirectBuffer:i,indirectOffset:a=0}=t;this._setPipeline(e,n,r),e.drawIndexedIndirect(i,a)}[t](){this.destroy()}destroy(){this._destroyed||=(this.pipeline&&this.pipelineFactory.release(this.pipeline),this.shaderFactory.release(this.vertexShader),this.fragmentShader&&this.shaderFactory.release(this.fragmentShader),!0)}_setPipeline(e,t,n){e.setPipeline(this.pipeline),e.setBindings(t),e.setVertexArray(n)}};function g(e,t,n){let{vs:r,fs:i}=(t.shaderAssembler??new u).assembleGLSLShaderPair({platformInfo:s(e),vs:t.vs,fs:f(),modules:t.modules,defines:t.defines}),a=t.bufferLayout??[],o=new h(e,{vertexSource:r,fragmentSource:i,topology:`point-list`,bufferLayout:a,varyings:t.outputs,bufferMode:35980}),c,d;try{c=e.createVertexArray({shaderLayout:o.pipeline.shaderLayout,bufferLayout:a});let r={...t.attributes,...n.inputBuffers};for(let e of o.pipeline.shaderLayout.attributes){let t=a.find(t=>t.attributes?t.attributes.some(t=>t.attribute===e.name):t.name===e.name),n=t&&r[t.name];l(n),c.setBuffer(e.location,n)}d=e.createTransformFeedback({layout:o.pipeline.shaderLayout,buffers:n.outputBuffers});let i=e.beginRenderPass({discard:!0});try{o.draw(i,{vertexArray:c,transformFeedback:d,bindings:t.bindings,vertexCount:t.vertexCount,instanceCount:t.instanceCount})}finally{i.end()}}finally{d?.destroy(),c?.destroy(),o.destroy()}}function _(e,t,n=!1){if(n)return t===1?`float`:`vec${t}`;switch(e){case`uint8`:case`uint16`:case`uint32`:return t===1?`uint`:`uvec${t}`;case`sint8`:case`sint16`:case`sint32`:return t===1?`int`:`ivec${t}`;default:return t===1?`float`:`vec${t}`}}function v(e,t,n=!1){let r;if(n)switch(e){case`uint8`:r=`unorm8`;break;case`sint8`:r=`snorm8`;break;case`uint16`:r=`unorm16`;break;case`sint16`:r=`snorm16`;break;case`float32`:r=`float32`;break;default:throw Error(`Unsupported normalized vertex format for ${e}`)}else r=e;return t===1?r:t===3&&!r.startsWith(`float32`)&&!r.endsWith(`32`)?`${r}x3-webgl`:`${r}x${t}`}function y(e){switch(e[0]){case`u`:return`0u`;case`s`:return`0`;default:return`0.`}}function b(e){return e}var x=`GPGPU Operation Counts`,S=`Transform Runs`,C=new u;function w({module:t,elementWise:n=!1,expression:r,inputs:i,output:a,operationType:s=a.type,outputBuffer:c}){let l=c.device,u=D(`result`,a.type,a.size,a.normalized),d=[t,u],f=[],p={},m=_(a.type,1,a.normalized),h=_(s,1,a.normalized),v=``,b=null,w={TYPE:h,RESULT_LEN:a.size.toString()},O=Array.isArray(i)?i.map((e,t)=>[`x${t}`,e]):Object.entries(i);for(let[t,n]of O)d.push(T(t,n.type,n.size,n.normalized,s)),f.push(E(t,n)),n instanceof o?p[t]=n.buffer:(b||=e.createOrReuse(l,c.byteLength),p[t]=b),v+=`TYPE ${t}[${n.size}]; get_${t}(${t});
`,w[`${t.toUpperCase()}_LEN`]=n.size.toString();let k=``;if(r)for(let e=0;e<a.size;e++)k+=`result[${e}]=${r(e)};
`;else if(n)for(let e=0;e<a.size;e++){let n=y(h),r=O.map(([t,r])=>e<r.size?`${t}[${e}]`:n);k+=`result[${e}]=${t.name}(${r.join(`, `)});
`}else k=`${t.name}(${O.map(([e])=>e).join(`, `)}, result);`;let A={vs:`#version 300 es

void main() {
${v}
${m} result[${a.size}];
${k}
set_result(result);
}
  `,shaderAssembler:C,defines:w,modules:d,bufferLayout:f,vertexCount:1,instanceCount:a.length,attributes:p,outputs:u.varyings};l.statsManager.getStats(x).get(S).incrementCount();try{g(l,A,{inputBuffers:p,outputBuffers:{[u.varyings[0]]:a.offset===0?c:{buffer:c,byteOffset:a.offset,byteLength:a.byteLength}}})}finally{b&&e.recycle(b)}}function T(e,t,n,r=!1,i=t){let a=``,o=``;for(let s=0;s<n;s+=4){let c=Math.min(n-s,4),l=_(t,c,r);a+=`in ${l} a${e}_${s};
`;for(let n=0;n<c;n++){let a=`a${e}_${s}`;c>1&&(a=`${a}[${n}]`),(r||t!==i)&&(a=`TYPE(${a})`),o+=`v[${s+n}]=${a};
`}}return{name:e,vs:`
${a}
void get_${e}(out TYPE v[${n}]) {
  ${o}
}
`}}function E(e,t){let n={name:e,stepMode:t.isConstant?`vertex`:`instance`,byteStride:t.stride,attributes:[]};for(let r=0;r<t.size;r+=4){let i=Math.min(t.size-r,4);n.attributes.push({attribute:`a${e}_${r}`,format:v(t.type,i,t.normalized),byteOffset:t.offset+t.ValueType.BYTES_PER_ELEMENT*r})}return n}function D(e,t,n,r=!1){let i=[],a=_(t,1,r),o=``,s=``;for(let a=0;a<n;a+=4){let c=Math.min(n-a,4),l=_(t,c,r);i.push(`${e}_${a}`),o+=`flat out ${l} ${e}_${a};
`;let u=Array.from({length:c},(e,t)=>a+t);s+=`${e}_${a} = ${l}(${u.map(e=>`v[${e}]`).join(`,`)});
`}return{name:e,varyings:i,vs:`
${o}
void set_${e}(in ${a} v[${n}]) {
  ${s}
}
`}}var O=`TYPE arithmetic_add(TYPE x, TYPE y) {
  return x + y;
}

TYPE arithmetic_subtract(TYPE x, TYPE y) {
  return x - y;
}

TYPE arithmetic_multiply(TYPE x, TYPE y) {
  return x * y;
}

TYPE arithmetic_divide(TYPE x, TYPE y) {
  return x / y;
}

float arithmetic_tan(float x) {
  return tan_fp32(x);
}
`,k=({inputs:e,output:t,target:r})=>{let i=t.type,o=_(i,1,t.normalized),s=y(o),l=e.namedInputs;return w({module:{name:`arithmetic`,dependencies:[n],vs:O},inputs:l,output:t,operationType:i,outputBuffer:r,expression:t=>c(e.expression,{operations:a,inputs:l,laneIndex:t,formatInput:e=>`${e}[${t}]`,formatOutOfBoundsInput:e=>l[e].size===1?`${e}[0]`:s,formatLiteral:e=>{let n=Array.isArray(e)?e[t]??0:e;return`${o}(${function(e,t){switch(e){case`uint8`:case`uint16`:case`uint32`:return`${Math.trunc(t)}u`;case`sint8`:case`sint16`:case`sint32`:return`${Math.trunc(t)}`;default:return Number.isInteger(t)?`${t}.0`:`${t}`}}(i,n)})`},formatCall:(e,t)=>`${e}(${t.join(`, `)})`})}),{success:!0}},A=`GPGPU Operation Counts`,j=`Transform Runs`,M=({inputs:t,output:n,target:r})=>{let{sourceValues:i}=t,a=r.device;if(i.length===0){let e=new n.ValueType(n.length*n.size);return r.write(e),{success:!0,value:e}}if(i.isConstant){let e=i.value,t=new n.ValueType(n.length*n.size);for(let r=0;r<n.length;r++){let n=e[r];t[r*2]=n,t[r*2+1]=n}return r.write(t),{success:!0,value:t}}let c=a.createTexture({width:1,height:n.length,format:`rg32float`,usage:m.RENDER|m.COPY_SRC|m.COPY_DST}),l=a.createFramebuffer({colorAttachments:[c]}),{vs:d,fs:f}=new u().assembleGLSLShaderPair({platformInfo:s(a),vs:`#version 300 es

flat out float extent_value;

void main() {
  float sourceValues[SOURCE_VALUES_LEN];
  get_sourceValues(sourceValues);
  extent_value = sourceValues[gl_VertexID];

  float y = (float(gl_VertexID) + 0.5) / float(CHANNEL_COUNT) * 2.0 - 1.0;
  gl_Position = vec4(0.0, y, 0.0, 1.0);
  gl_PointSize = 1.0;
}
  `,fs:`#version 300 es

precision highp float;

flat in float extent_value;
out vec2 fragColor;

void main() {
  fragColor = vec2(-extent_value, extent_value);
}
  `,modules:[T(`sourceValues`,i.type,i.size,i.normalized)],defines:{TYPE:`float`,SOURCE_VALUES_LEN:i.size,CHANNEL_COUNT:n.length}}),p=[E(`sourceValues`,i)],g=new h(a,{vertexSource:d,fragmentSource:f,topology:`point-list`,parameters:{depthCompare:`always`,blend:!0,blendColorSrcFactor:`one`,blendColorDstFactor:`one`,blendColorOperation:`max`,blendAlphaSrcFactor:`one`,blendAlphaDstFactor:`one`,blendAlphaOperation:`max`},bufferLayout:p,disableWarnings:!0}),_=a.createVertexArray({shaderLayout:g.pipeline.shaderLayout,bufferLayout:p});for(let e of g.pipeline.shaderLayout.attributes)_.setBuffer(e.location,i.buffer);let v=e.createOrReuse(a,n.byteLength);try{let e=a.beginRenderPass({framebuffer:l,parameters:{viewport:[0,0,1,n.length]},clearColor:[-N,-N,0,0],clearDepth:!1,clearStencil:!1});a.statsManager.getStats(A).get(j).incrementCount(),g.draw(e,{vertexArray:_,vertexCount:n.length,instanceCount:i.length}),e.end();let t=a.createCommandEncoder();return t.copyTextureToBuffer({sourceTexture:c,width:1,height:n.length,destinationBuffer:v,byteOffset:0,bytesPerRow:8}),a.submit(t.finish()),k({device:a,inputs:{expression:{kind:`call`,op:`multiply`,args:[{kind:`input`,name:`x`},{kind:`literal`,value:[-1,1]}]},namedInputs:{x:new o({buffer:v,size:2,type:`float32`,length:n.length})}},output:n,target:r})}finally{_.destroy(),g.destroy(),e.recycle(v),l.destroy(),c.destroy()}},N=3e38,P=({inputs:e,output:t,target:n})=>{let r=e.map((e,t)=>[`x${t}`,e]);(function(e,t){let n=t.reduce((e,[,t])=>e+Math.ceil(t.size/4),0);if(n>e)throw Error(`interleave() requires ${n} vertex attributes, exceeding device limit ${e}`)})(n.device.limits.maxVertexAttributes,r),function(e,t){if(t.size>e)throw Error(`interleave() output size ${t.size} exceeds device inter-stage component limit ${e}`)}(n.device.limits.maxInterStageShaderVariables,t);let i=r.map(([e,t])=>`in TYPE ${e}[${t.size}]`).join(`, `),a=0;return w({module:{name:`interleave`,vs:`void interleave(${i}, out TYPE result[RESULT_LEN]) {
${r.map(([e,t])=>{let n=Array.from({length:t.size},(t,n)=>`  result[${a+n}] = ${e}[${n}];`).join(`
`);return a+=t.size,n}).join(`
`)}
}
`},inputs:e,output:t,outputBuffer:n}),{success:!0}},F=`#define LE ${+!!function(){let e=new Uint16Array([255]);return new Uint8Array(e.buffer)[0]>0}()}
const uint F32_NAN = 0xffffffffu;
const uint F32_INF = 0x7f800000u;

// Find first set bit using binary search
// https://en.wikipedia.org/wiki/Find_first_set#CLZ
int countLeadingZeros(uint a) {
  if (a == 0u) return 32;
  int n = 0;
  if ((a & 0xffff0000u) == 0u) { n += 16; a = a << 16; }
  if ((a & 0xff000000u) == 0u) { n += 8;  a = a << 8;  }
  if ((a & 0xf0000000u) == 0u) { n += 4;  a = a << 4;  }
  if ((a & 0xc0000000u) == 0u) { n += 2;  a = a << 2;  }
  if ((a & 0x80000000u) == 0u) return n + 1;
  return n;
}

uint roundShiftRight(uint value, int shift) {
  if (shift <= 0) {
    return value << (-shift);
  }

  if (shift >= 32) {
    if (shift == 32 && value > 0x80000000u) {
      return 1u;
    }
    return 0u;
  }

  uint truncated = value >> shift;
  uint halfShift = 1u << (shift - 1);
  uint remainder = value & ((1u << shift) - 1u);
  if (remainder > halfShift || (remainder == halfShift && (truncated & 1u) == 1u)) {
    return truncated + 1u;
  }
  return truncated;
}

uint makeFloat_(uint sign, int exponent, uint mantissa) {
  return (sign << 31) | (uint(exponent + 127) << 23) | (mantissa & 0x7fffffu);
}

/**
 * Assemble a float32 in bit representation according to IEEE 754
 * https://en.wikipedia.org/wiki/Single-precision_floating-point_format
 */
uint makeFloat(uint sign, int exponent, uint significand) {
  if (significand == 0u) {
    return sign << 31;
  }

  // Remove any extra leading zeros for better precision
  int lead_zeros = countLeadingZeros(significand);
  // Significand is encoded as 1.fraction
  int normalizedExponent = exponent + 31 - lead_zeros;

  if (normalizedExponent > 127) {
    return (sign << 31) | F32_INF;
  }

  uint mantissa;
  if (normalizedExponent >= -126) {
    mantissa = roundShiftRight(significand, 8 - lead_zeros);
    if (mantissa >= 0x1000000u) {
      mantissa >>= 1;
      normalizedExponent++;
      if (normalizedExponent > 127) {
        return (sign << 31) | F32_INF;
      }
    }
    return makeFloat_(sign, normalizedExponent, mantissa);
  }

  int subnormalShift = -149 - exponent;
  mantissa = roundShiftRight(significand, subnormalShift);
  if (mantissa >= 0x800000u) {
    return (sign << 31) | (1u << 23);
  }
  return (sign << 31) | mantissa;
}

/**
 * Parse 8-byte memory as a float64 number according to IEEE 754
 * https://en.wikipedia.org/wiki/Double-precision_floating-point_format
 * Returns 8-byte memory as 2 float32 numbers, consisting of
 * high part: fround(d)
 * low part: d - fround(d)
 */
uvec2 parseAsDouble(uvec2 d) {
  #if LE
  d = d.yx; // to big endian
  #endif

  uint sign = (d[0] >> 31) & 1u; // first bit
  uint exponentBits = (d[0] >> 20) & 0x7ffu;
  int exponent = int(exponentBits) - 1023; // next 11 bits
  uint fractionHigh = d[0] & 0xfffffu;
  uint fractionLow = d[1];

  if (exponentBits == 0x7ffu) {
    if (fractionHigh == 0u && fractionLow == 0u) {
      return uvec2((sign << 31) | F32_INF, F32_NAN);
    }
    return uvec2(F32_NAN);
  }
  
  if (exponentBits == 0u) {
    // All float64 subnormals are too small to survive a float32 split.
    return uvec2(sign << 31);
  }

  if (exponent > 127) {
    return uvec2((sign << 31) | F32_INF, ((1u - sign) << 31) | F32_INF);
  }

  uint hi_part;
  uint low_part;

  // float64 significand has 52 bits
  // float32 significand has 23 bits
  // The significand of the high part is the significand of the double, trimmed
  uint f_hi = 0x800000u | (fractionHigh << 3) | (fractionLow >> 29);
  uint f_low = fractionLow & 0x1fffffffu;

  if (exponent < -126) {
    // For tiny normals, the top 24 significand bits still contribute to the float32
    // high part, but they land in the float32 subnormal range.
    hi_part = makeFloat(sign, exponent - 23, f_hi);

    // The residual keeps the remaining 29 significand bits at the original double scale.
    low_part = makeFloat(sign, exponent - 52, f_low);
    return uvec2(hi_part, low_part);
  }

  bool roundUp = f_low > 0x10000000u || (f_low == 0x10000000u && (f_hi & 1u) == 1u);

  uint f_rounded = f_hi + (roundUp ? 1u : 0u);
  int exponent_hi = exponent;
  if (f_rounded == 0x1000000u) {
    f_rounded = 0x800000u;
    exponent_hi++;
  }

  if (exponent_hi > 127) {
    // Overflows float32 limit
    hi_part = (sign << 31) | F32_INF;
    low_part = ((1u - sign) << 31) | F32_INF;
    return uvec2(hi_part, low_part);
  }
  
  hi_part = makeFloat_(sign, exponent_hi, f_rounded);

  int remainder = int(f_low);
  uint sign_low = sign;
  if (roundUp) {
    remainder -= 0x20000000;
  }
  if (remainder < 0) {
    sign_low = 1u - sign;
    remainder = -remainder;
  }
  low_part = makeFloat(sign_low, exponent - 52, uint(remainder));

  return uvec2(hi_part, low_part);
}

void fround(in uint x[X_LEN], out float result[X_LEN]) {
  int n = X_LEN / 2;
  for (int i = 0; i < n; i++) {
    uvec2 f = parseAsDouble(uvec2(x[i * 2], x[i * 2 + 1]));
    result[i] = uintBitsToFloat(f.x);
    result[i + n] = uintBitsToFloat(f.y);
  }
}
`,I=({inputs:e,output:t,target:n})=>(w({module:{name:`fround`,vs:F},inputs:e,output:t,operationType:`uint32`,outputBuffer:n}),{success:!0});function L(e,t,n){let r=function(e){switch(e){case`uint32`:return`usampler2D`;case`sint32`:return`isampler2D`;case`float32`:return`sampler2D`;default:throw Error(`Unsupported WebGL gather sampler type for ${e}`)}}(n),i=_(t,1),a=Array.from({length:e.size},(e,t)=>`  v[${t}] = ${i}(texelFetch(source_values_texture, ivec2(${t}, rowIndex), 0).r);`).join(`
`);return{name:`source_values_texture`,vs:`
uniform highp ${r} source_values_texture;
void read_source_values(int rowIndex, out TYPE v[${e.size}]) {
${a}
}
`}}function R(e,t,n){let r=n.createTexture({width:Math.max(e.size,1),height:e.length,format:function(e){switch(e){case`uint8`:return`r8uint`;case`sint8`:return`r8sint`;case`uint16`:return`r16uint`;case`sint16`:return`r16sint`;case`uint32`:return`r32uint`;case`sint32`:return`r32sint`;case`float32`:return`r32float`;default:throw Error(`Unsupported WebGL gather texture format for ${e}`)}}(t),usage:m.SAMPLE|m.COPY_DST});if(e.length===0)return r;let i=n.createCommandEncoder();return i.copyBufferToTexture({sourceBuffer:e.buffer,destinationTexture:r,byteOffset:e.offset,bytesPerRow:e.stride,rowsPerImage:e.length,size:[e.size,e.length,1]}),n.submit(i.finish()),r}var z=async({inputs:e,output:t,target:n})=>{var r;let{ids:i,sourceValues:a}=e,o=n.device,s=D(`result`,t.type,t.size),c=_(i.type,1),l=_(t.type,1),u=b(t.type),d=R(a,u,o),f={vs:`#version 300 es

void main() {
  INDEX_TYPE ids[1];
  get_ids(ids);
  TYPE result[${t.size}];
  gather(ids, result);
  set_result(result);
}
  `,defines:{INDEX_TYPE:c,TYPE:l,RESULT_LEN:t.size.toString(),SOURCE_VALUES_ROWS:a.length.toString()},modules:[function(e,t){let n=_(e.type,1),r=`aids_0`;return e.type!==function(e){switch(e){case`uint`:return`uint32`;case`int`:return`sint32`;default:return`float32`}}(t)&&(r=`${t}(${r})`),{name:`ids`,vs:`
in ${n} aids_0;
void get_ids(out INDEX_TYPE v[1]) {
  v[0] = ${r};
}
`}}(i,c),L(a,t.type,u),function(e){return{name:`gather`,vs:`
void zero_result(out TYPE result[RESULT_LEN]) {
  for (int i = 0; i < RESULT_LEN; i++) {
    result[i] = ${y(e)};
  }
}

void gather(in INDEX_TYPE ids[1], out TYPE result[RESULT_LEN]) {
  int sourceIndex = int(ids[0]);
  if (sourceIndex < 0 || sourceIndex >= SOURCE_VALUES_ROWS) {
    zero_result(result);
    return;
  }
  read_source_values(sourceIndex, result);
}
`}}(t.type),s],bindings:{source_values_texture:d},bufferLayout:[(r=i,{name:`ids`,stepMode:r.isConstant?`vertex`:`instance`,byteStride:r.stride,attributes:[{attribute:`aids_0`,format:v(r.type,1,r.normalized),byteOffset:r.offset}]})],vertexCount:1,instanceCount:t.length,outputs:s.varyings};try{return g(o,f,{inputBuffers:{ids:i.buffer},outputBuffers:{[s.varyings[0]]:n}}),{success:!0}}finally{d.destroy()}},B=`void row_dot(in TYPE x[X_LEN], in TYPE y[Y_LEN], out float result[1]) {
  float sum = 0.0;
  for (int i = 0; i < X_LEN; i++) {
    sum += float(x[i]) * float(y[i]);
  }
  result[0] = sum;
}
`,V=({inputs:e,output:t,target:n})=>(w({module:{name:`row_dot`,vs:B},inputs:e,output:t,operationType:`float32`,outputBuffer:n}),{success:!0}),H=`void equalAll(in TYPE x[X_LEN], in TYPE y[Y_LEN], out uint result[1]) {
  uint allEqual = uint(1);
  for (int i = 0; i < X_LEN; i++) {
    if (x[i] != y[i]) {
      allEqual = uint(0);
      break;
    }
  }
  result[0] = allEqual;
}
`,U=({inputs:e,output:t,target:n})=>(w({module:{name:`equalAll`,vs:H},inputs:e,output:t,operationType:t.type===`uint32`?e.x.type:t.type,outputBuffer:n}),{success:!0}),W=`void row_length(in TYPE x[X_LEN], out float result[1]) {
  float sum = 0.0;
  for (int i = 0; i < X_LEN; i++) {
    sum += float(x[i]) * float(x[i]);
  }
  result[0] = sqrt(sum);
}
`,G=({inputs:e,output:t,target:n})=>(w({module:{name:`row_length`,vs:W},inputs:e,output:t,operationType:`float32`,outputBuffer:n}),{success:!0}),K=async({inputs:e,output:t,target:n})=>{let{segments:r}=e,i=n.device,a=D(`result`,t.type,t.size),o=b(r.type),s=R(r,o,i),c={vs:`#version 300 es

void main() {
  TYPE result[RESULT_LEN];
  segmentedMap(result);
  set_result(result);
}
`,defines:{TYPE:`uint`,RESULT_LEN:t.size.toString(),SEGMENTS_LENGTH:r.length.toString()},modules:[L(r,t.type,o),{name:`segmentedMap`,vs:`
uint read_segment_start(int segmentIndex) {
  TYPE value[1];
  read_source_values(segmentIndex, value);
  return uint(value[0]);
}

void segmentedMap(out TYPE result[RESULT_LEN]) {
  uint vertexIndex = uint(gl_InstanceID);
  int low = 0;
  int high = SEGMENTS_LENGTH;

  while (low < high) {
    int mid = low + (high - low) / 2;
    uint midStart = read_segment_start(mid);
    if (midStart <= vertexIndex) {
      low = mid + 1;
    } else {
      high = mid;
    }
  }

  uint segmentIndex = uint(max(low - 1, 0));
  uint segmentStart = read_segment_start(int(segmentIndex));
  result[0] = segmentIndex;
  result[1] = vertexIndex - segmentStart;
}
`},a],bindings:{source_values_texture:s},vertexCount:1,instanceCount:t.length,outputs:a.varyings};try{return g(i,c,{outputBuffers:{[a.varyings[0]]:n}}),{success:!0}}finally{s.destroy()}},q=async({inputs:e,output:t,target:n})=>{let r=y(_(t.type,1,t.normalized));return w({module:{name:`select`,vs:``},inputs:e,output:t,operationType:t.type,outputBuffer:n,expression:t=>{let n=J(`condition`,e.condition,t,r),i=J(`whenTrue`,e.whenTrue,t,r),a=J(`whenFalse`,e.whenFalse,t,r);return`(${n} != ${r} ? ${i} : ${a})`}}),{success:!0}};function J(e,t,n,r){return n<t.size?`${e}[${n}]`:t.size===1?`${e}[0]`:r}var Y=({inputs:e,output:t,target:n})=>{let r=D(`result`,t.type,t.size),i={vs:`#version 300 es

void main() {
  int result[1];
  result[0] = START + gl_InstanceID * STEP;
  set_result(result);
}
`,defines:{START:e.start.toString(),STEP:e.step.toString()},modules:[r],vertexCount:1,instanceCount:t.length,outputs:r.varyings};return g(n.device,i,{outputBuffers:{[r.varyings[0]]:n}}),{success:!0}},X=({inputs:e,output:t,target:n})=>{let{columns:r}=e;return w({module:{name:`swizzle`,vs:`// swizzle expression handled inline`},expression:e=>`x[${r[e]}]`,inputs:{x:e.x},output:t,outputBuffer:n}),{success:!0}};export{k as arithmetic,d as castData,p as convertColors,V as dot,U as equalAll,M as extent,I as fround,z as gather,P as interleave,G as length,K as segmentedMap,q as select,Y as sequence,X as swizzle};