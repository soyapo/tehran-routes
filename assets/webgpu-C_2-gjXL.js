import{C as ae,D as at,E as en,F as an,L as i,M as a,N as o,O as s,P as c,S as l,T as u,_ as d,a as f,b,c as _,g,h,m,n as S,r as y,s as p,t as x,v,y as ee}from"./expression-BNHbeV5k.js";import{a as te,c as ne,i as re,l as C,n as w,o as ie,r as e,s as T,u as oe}from"./compute-pipeline-ZqmKWPH6.js";import{t as E}from"./wgsl-interface-scan-CmhrRHwZ.js";import{i as D}from"./gpu-vector-Di1V9XmQ.js";var O=[RegExp(`@binding\\(\\s*(\\d+)\\s*\\)\\s*@group\\(\\s*(\\d+)\\s*\\)\\s*${e}\\s*:\\s*([^;]+);`,`g`),RegExp(`@group\\(\\s*(\\d+)\\s*\\)\\s*@binding\\(\\s*(\\d+)\\s*\\)\\s*${e}\\s*:\\s*([^;]+);`,`g`)];function k(e,t=[]){let n=C(e),r=new Map;for(let e of t)r.set(j(e.name,e.group,e.location),e.moduleName);let i=[];for(let e of O){e.lastIndex=0;let t;for(t=e.exec(n);t;){let a=e===O[0],o=Number(t[a?1:2]),s=Number(t[a?2:1]),c=t[3]?.trim(),l=t[4],u=t[5].trim(),d=r.get(j(l,s,o));i.push(A({name:l,group:s,binding:o,owner:d?`module`:`application`,moduleName:d,accessDeclaration:c,resourceType:u})),t=e.exec(n)}}return i.sort((e,t)=>e.group===t.group?e.binding===t.binding?e.name.localeCompare(t.name):e.binding-t.binding:e.group-t.group)}function A(e){let t={name:e.name,group:e.group,binding:e.binding,owner:e.owner,kind:`unknown`,moduleName:e.moduleName,resourceType:e.resourceType};if(e.accessDeclaration){let n=e.accessDeclaration.split(`,`).map(e=>e.trim());if(n[0]===`uniform`)return{...t,kind:`uniform`,access:`uniform`};if(n[0]===`storage`){let e=n[1]||`read_write`;return{...t,kind:e===`read`?`read-only-storage`:`storage`,access:e}}}return e.resourceType===`sampler`||e.resourceType===`sampler_comparison`?{...t,kind:`sampler`,samplerKind:e.resourceType===`sampler_comparison`?`comparison`:`filtering`}:e.resourceType.startsWith(`texture_storage_`)?{...t,kind:`storage-texture`,access:function(e){return/,\s*([A-Za-z_][A-Za-z0-9_]*)\s*>$/.exec(e)?.[1]}(e.resourceType),viewDimension:M(e.resourceType)}:e.resourceType.startsWith(`texture_`)?{...t,kind:`texture`,viewDimension:M(e.resourceType),sampleType:function(e){if(e.startsWith(`texture_depth_`))return`depth`;if(e.includes(`<i32>`))return`sint`;if(e.includes(`<u32>`))return`uint`;if(e.includes(`<f32>`))return`float`}(e.resourceType),multisampled:e.resourceType.startsWith(`texture_multisampled_`)}:t}function j(e,t,n){return`${t}:${n}:${e}`}function M(e){if(e.includes(`cube_array`))return`cube-array`;if(e.includes(`2d_array`))return`2d-array`;if(e.includes(`cube`))return`cube`;if(e.includes(`3d`))return`3d`;if(e.includes(`2d`))return`2d`;if(e.includes(`1d`))return`1d`}function N(e,t=``){let n=new Map,r=Object.values(e).flatMap(e=>Object.entries(e).map(([e,t])=>`${e.slice(3)}
${t.signature}
${t.header||``}
${t.footer||``}`)),i=new Set(C(`${t}
${r.join(`
`)}`).match(/[_\p{XID_Start}][\p{XID_Continue}]*/gu));for(let t of Object.keys(e.vertex)){let r=t.slice(3);e.fragment[`fs:${r}`]&&n.set(r,{vertex:P(`_luma_vertex_target_${r}`,i),fragment:P(`_luma_fragment_target_${r}`,i)})}return n}function se(e,t,n=N(t)){if(!n.size)return e;let r=C(e),a=new Map,o=/((?:@\w+(?:\([^)]*\))?\s*)*)\bfn\s+([_\p{XID_Start}][\p{XID_Continue}]*)\s*\(/gu;for(let e=o.exec(r);e;e=o.exec(r)){let t=r.indexOf(`{`,o.lastIndex),n=t+1,s=1;for(;n<r.length&&s;n++)r[n]===`{`&&s++,r[n]===`}`&&s--;i(t>=0&&s===0);let c=e[2],l=e.index+e[0].lastIndexOf(c),u=Array.from(r.slice(t+1,n-1).matchAll(/([_\p{XID_Start}][\p{XID_Continue}]*)\s*\(/gu),e=>e[1]);a.set(c,{name:c,start:e.index,end:n,nameStart:l,bodyStart:t,calls:u,stages:new Set,entryStage:/@vertex\b/.test(e[1])?`vertex`:/@fragment\b/.test(e[1])?`fragment`:void 0}),o.lastIndex=n}function s(e,t){let r=a.get(e);if(r&&!r.stages.has(t)){r.stages.add(t);for(let e of r.calls)s(n.get(e)?.[t]||e,t)}}for(let e of a.values())e.entryStage&&s(e.name,e.entryStage);for(let e of[`vertex`,`fragment`])for(let r of Object.keys(t[e])){let t=r.slice(3);s(n.get(t)?.[e]||t,e)}let c=new Set,l=!0;for(;l;){l=!1;for(let e of a.values())!c.has(e.name)&&e.calls.some(e=>n.has(e)||c.has(e))&&(c.add(e.name),l=!0)}let u=new Map,d=new Set(r.match(/[_\p{XID_Start}][\p{XID_Continue}]*/gu));for(let e of c)a.get(e)?.stages.size===2&&u.set(e,{vertex:P(`_luma_vertex_helper_${e}`,d),fragment:P(`_luma_fragment_helper_${e}`,d)});function f(e,t){return n.get(e)?.[t]||u.get(e)?.[t]||e}for(let t of[...a.values()].reverse()){if(!c.has(t.name))continue;if(!t.stages.size)throw Error(`Cannot infer WGSL target stage in ${t.name}`);let n=[],i=t.start;for(let a of t.stages){let o=e.slice(i,t.end),s=[...r.slice(t.bodyStart+1,t.end-1).matchAll(/([_\p{XID_Start}][\p{XID_Continue}]*)\s*\(/gu)];for(let e of s.reverse()){let n=t.bodyStart+1+e.index-i,r=f(e[1],a);o=o.slice(0,n)+r+o.slice(n+e[1].length)}let c=t.nameStart-i;o=o.slice(0,c)+f(t.name,a)+o.slice(c+t.name.length),n.push(o)}e=e.slice(0,i)+n.join(`
`)+e.slice(t.end)}return e}function P(e,t){let n=e,r=0;for(;t.has(n);)n=`${e}_${++r}`;return t.add(n),n}var F=`([a-zA-Z_][a-zA-Z0-9_]*)`,I=/^\s*\#\s*if\s+(.+?)\s*(?:\/\/.*)?$/,L=RegExp(`^\\s*\\#\\s*ifdef\\s*${F}\\s*$`),R=RegExp(`^\\s*\\#\\s*ifndef\\s*${F}\\s*(?:\\/\\/.*)?$`),ce=/^\s*\#\s*else\s*(?:\/\/.*)?$/,z=/^\s*\#\s*endif\s*$/,le=RegExp(`^\\s*\\#\\s*ifdef\\s*${F}\\s*(?:\\/\\/.*)?$`),ue=/^\s*\#\s*endif\s*(?:\/\/.*)?$/;function B(e,t){let n=e.split(`
`),r=[],i=[],a=!0;for(let e of n){let n=e.match(I),o=e.match(le)||e.match(L),s=e.match(R),c=e.match(ce),l=e.match(ue)||e.match(z);if(n){let e=de(n[1],t?.defines||{}),r=a&&e;i.push({parentActive:a,branchTaken:e,active:r}),a=r}else if(o||s){let e=(o||s)?.[1],n=!!t?.defines?.[e],r=o?n:!n,c=a&&r;i.push({parentActive:a,branchTaken:r,active:c}),a=c}else if(c){let e=i[i.length-1];if(!e)throw Error(`Encountered #else without matching #if, #ifdef or #ifndef`);e.active=e.parentActive&&!e.branchTaken,e.branchTaken=!0,a=e.active}else l?(i.pop(),a=!i.length||i[i.length-1].active):a&&r.push(e)}if(i.length>0)throw Error(`Unterminated conditional block in shader source`);return r.join(`
`)}function de(e,t){let n=e.trim();if(/^[+-]?\d+(?:\.\d+)?$/.test(n))return Number(n)!==0;if(n===`true`)return!0;if(n===`false`)return!1;let r=`(?:[A-Za-z_][A-Za-z0-9_]*|[+-]?\\d+(?:\\.\\d+)?)`,i=n.match(RegExp(`^(${r})\\s*(==|!=|<=|>=|<|>)\\s*(${r})$`));if(i){let e=e=>/^[A-Za-z_]/.test(e)?Number(t[e]??0):Number(e),n=e(i[1]),r=e(i[3]);switch(i[2]){case`==`:return n===r;case`!=`:return n!==r;case`<=`:return n<=r;case`>=`:return n>=r;case`<`:return n<r;case`>`:return n>r}}let a=n.match(RegExp(`^!\\s*${F}$`));if(a)return!t[a[1]];let o=n.match(RegExp(`^${F}$`));if(o)return!!t[o[1]];let s=n.match(RegExp(`^defined\\s*\\(\\s*${F}\\s*\\)$`));if(s)return t[s[1]]!==void 0;let c=n.match(RegExp(`^!\\s*defined\\s*\\(\\s*${F}\\s*\\)$`));if(c)return t[c[1]]===void 0;throw Error(`Unsupported #if expression "${e}"`)}function et(e,t,n=N(e)){return[`vertex`,`fragment`].map(r=>{let i=Object.fromEntries(Object.entries(e[r]).map(([e,t])=>{let i=e.slice(3),a=n.get(i)?.[r]||i;return[e,{...t,signature:a+t.signature.slice(i.length)}]}));return v(i,t,`wgsl`)}).join(``)}function tt(e,t){let{module:n,context:r,bindingAssignments:i,relocationState:a}=t,{match:o,bindingToken:s,groupToken:c,name:l}=e,u=Number(c);if(s===`auto`){let e=function(e,t,n){let r=t.get(e)||new Set,i=n??(e===0?100:r.size>0?Math.max(...r)+1:0);for(;r.has(i);)i++;return i}(u,r.usedBindingsByGroup,a.nextHintedBindingLocation??void 0);return nt(n.name,u,e,l),H(r.usedBindingsByGroup,u,e,`module "${n.name}" binding "${l}"`),i.push({moduleName:n.name,name:l,group:u,location:e}),a.nextHintedBindingLocation!==null&&(a.nextHintedBindingLocation=e+1),o.replace(/@binding\(\s*auto\s*\)/,`@binding(${e})`)}let d=Number(s);return i.push({moduleName:n.name,name:l,group:u,location:d}),o}function V(e,t,n){if(e===0&&t>=100)throw Error(`Application binding "${n}" in group 0 uses reserved binding ${t}. Application-owned explicit group-0 bindings must stay below 100.`)}function nt(e,t,n,r){if(t===0&&n<100)throw Error(`Module "${e}" binding "${r}" in group 0 uses reserved application binding ${n}. Module-owned explicit group-0 bindings must be 100 or higher.`)}function H(e,t,n,r){let i=e.get(t)||new Set;if(i.has(n))throw Error(`Duplicate WGSL binding assignment for ${r}: group ${t}, binding ${n}.`);i.add(n),e.set(t,i)}function rt(e,t){let n=t.get(e)||new Set,r=0;for(;n.has(r);)r++;return r}var it=class{byteLimit;entries=new Map;bytes=0;constructor(e=8388608){this.byteLimit=e}get(e){let t=this.entries.get(e);if(t)return this.entries.delete(e),this.entries.set(e,t),structuredClone(t.output)}put(e,t){let n=2*(e.length+JSON.stringify(t).length);if(!(n>this.byteLimit||this.entries.has(e))){this.entries.set(e,{output:structuredClone(t),bytes:n}),this.bytes+=n;for(let[e,t]of this.entries){if(this.bytes<=this.byteLimit)break;this.entries.delete(e),this.bytes-=t.bytes}}}},t=class e extends d{_cache=new it;shaderLanguage=`wgsl`;assembleWGSLShader(t){let n=this._getModuleList(t.modules),r=[...this._injectionTargets,...t.injectionTargets||[]],d=this._transpileShader(t,n,t.source,t.shaderStage??(t.computeEntryPoint?`compute`:void 0)),f={vertex:d.entryPoints?.vertex??t.vertexEntryPoint,fragment:d.entryPoints?.fragment??t.fragmentEntryPoint,compute:d.entryPoints?.compute??t.computeEntryPoint},_=e.getShaderPreprocessorDefines(t,n),g=t.cacheWGSL!==!1&&t.platformInfo.shaderLanguage===`wgsl`&&!t.shaderStage&&!f.compute?c(d.modules||[]):void 0,h=g&&!g.some(e=>e.deprecations?.length)?function(e){let t=!0,n=JSON.stringify(e,(e,n)=>(typeof n==`number`&&!Number.isFinite(n)&&(t=!1),n));return t?n:``}([d.code,g.map(e=>[e.name,e.source,e.firstBindingSlot,e.uniformTypes]),_,r,t.pluginInjectionTargets,t.inject,t.pluginInjections,t.pluginVertexInputs,t.pluginInterStageVariables,f,t.scanVertexAttributes]):``,m=h&&this._cache.get(h);if(m&&g)return{...m,modules:n,entryPoints:f,getUniforms:at(g)};let S=t.platformInfo.shaderLanguage===`wgsl`&&d.code?B(d.code,{defines:_}):d.code,{source:y,getUniforms:p,bindingAssignments:x}=function(e){let t=c(e.modules||[]),{source:n,bindingAssignments:r}=function(e,t){let{source:n,stage:r,modules:c,defines:d={},injectionTargets:f=[],inject:_={},pluginInjections:g={},pluginVertexInputs:h={},pluginInterStageVariables:m={},vertexEntryPoint:S=`vertexMain`,fragmentEntryPoint:y=`fragmentMain`,log:p}=t;i(typeof n==`string`,`shader source must be a string`);let x=B(n,{defines:d}),v=ae(x,S,h),C=l(v.source,S,y,m),E=C.source,D=``,O=ee(f,t.pluginInjectionTargets,`wgsl`),k={},A={},j={};en(g,k,A,j);let M=Array.isArray(_)?o(_,`wgsl`):{};en(M,k,A,j);let P=Array.isArray(_)?{}:_;for(let e in P){let t=typeof P[e]==`string`?{injection:P[e],order:0}:P[e],n=/^(v|f)s:(#)?([\w-]+)$/.exec(e);if(n){let r=n[2],i=n[3];r?i===`decl`?A[e]=[...A[e]||[],t]:j[e]=[...j[e]||[],t]:k[e]=[...k[e]||[],t]}else j[e]=[...j[e]||[],t]}(function(e,t,n,r){e&&(n[`vs:#decl`]=n[`vs:#decl`]||[],n[`vs:#decl`].push({injection:e,order:-(2**53-1)})),t&&(r[`vs:#main-start`]=r[`vs:#main-start`]||[],r[`vs:#main-start`].push({injection:t,order:-(2**53-1)}))})(v.declarations,v.initialization,A,j),function(e,t,n){e.declarations&&(t[`vs:#decl`]=t[`vs:#decl`]||[],t[`vs:#decl`].push({injection:e.declarations,order:-(2**53-1)})),e.vertexInitialization&&(n[`vs:#main-start`]=n[`vs:#main-start`]||[],n[`vs:#main-start`].push({injection:e.vertexInitialization,order:-(2**53-1)})),e.fragmentInitialization&&(n[`fs:#main-start`]=n[`fs:#main-start`]||[],n[`fs:#main-start`].push({injection:e.fragmentInitialization,order:-(2**53-1)}))}(C,A,j),b(O,k);let F=c.map(e=>({module:e,source:B(s(e,`wgsl`,p),{defines:d})})),I=function(e){let t=T(e,re),n=new Map;for(let e of t){if(e.bindingToken===`auto`)continue;let t=Number(e.bindingToken),r=Number(e.groupToken);V(r,t,e.name),H(n,r,t,`application binding "${e.name}"`)}let r={sawSupportedBindingDeclaration:t.length>0},i=oe(e,re,e=>function(e,t,n){let{match:r,bindingToken:i,groupToken:a,name:o}=e,s=Number(a);if(i===`auto`){let e=rt(s,t);return V(s,e,o),H(t,s,e,`application binding "${o}"`),r.replace(/@binding\(\s*auto\s*\)/,`@binding(${e})`)}return n.sawSupportedBindingDeclaration=!0,r}(e,n,r));if(ne(e)&&!r.sawSupportedBindingDeclaration)throw Error(`Unsupported @binding(auto) declaration form in application WGSL. Use adjacent "@group(N)" and "@binding(auto)" decorators followed by a bindable "var" declaration.`);return{source:i}}(E),L=function(e){let t=new Map;for(let n of T(e,te)){let e=Number(n.bindingToken),r=Number(n.groupToken);V(r,e,n.name),H(t,r,e,`application binding "${n.name}"`)}return t}(I.source);for(let{module:e,source:t}of F)for(let n of T(t,w)){let t=Number(n.groupToken);if(n.bindingToken===`auto`)continue;let r=Number(n.bindingToken);nt(e.name,t,r,n.name),H(L,t,r,`module "${e.name}" binding "${n.name}"`)}let R=[],ce=F.map(({module:e,source:t})=>{let n=function(e,t,n){let r=[],i={sawSupportedBindingDeclaration:T(e,w).length>0,nextHintedBindingLocation:typeof t.firstBindingSlot==`number`?t.firstBindingSlot:null},a=oe(e,w,e=>tt(e,{module:t,context:n,bindingAssignments:r,relocationState:i}));if(ne(e)&&!i.sawSupportedBindingDeclaration)throw Error(`Unsupported @binding(auto) declaration form in module "${t.name}". Use adjacent "@group(N)" and "@binding(auto)" decorators followed by a bindable "var" declaration.`);return{source:a,bindingAssignments:r}}(t,e,{usedBindingsByGroup:L});return R.push(...n.bindingAssignments),{module:e,source:n.source}});for(let{module:e,source:t}of ce)p&&an(e,E,p),D+=t;D+=u,D=a(D,r,function(e){let t=[...e[`vs:#decl`]||[],...e[`fs:#decl`]||[]];return t.length?{"vs:#decl":t}:{}}(A),!1,`wgsl`,{vertex:S,fragment:y});let z=N(O,[D,I.source,...Object.values(k).flat().map(e=>e.injection),...Object.values(j).flat().map(e=>e.injection)].join(`
`));return D+=et(O,k,z),D+=function(e){if(e.length===0)return``;let t=`// ----- MODULE WGSL BINDING ASSIGNMENTS ---------------
`;for(let n of e)t+=`// ${n.moduleName}.${n.name} -> @group(${n.group}) @binding(${n.location})
`;return t+=`
`}(R),D+=I.source,D=a(D,r,j,!1,`wgsl`,{vertex:S,fragment:y}),D=se(D,O,z),function(e){let t=ie(e,w);if(!t)return;let n=function(e,t){let n=/^\/\/ ----- MODULE ([^\n]+) ---------------$/gm,r,i;for(i=n.exec(e);i&&i.index<=t;)r=i[1],i=n.exec(e);return r}(e,t.index);throw n?Error(`Unresolved @binding(auto) for module "${n}" binding "${t.name}" remained in assembled WGSL source.`):function(e,t){let n=e.indexOf(u);return n>=0?t>n:!0}(e,t.index)?Error(`Unresolved @binding(auto) for application binding "${t.name}" remained in assembled WGSL source.`):Error(`Unresolved @binding(auto) remained in assembled WGSL source near "${t.match.replace(/\s+/g,` `).trim()}".`)}(D),{source:D,bindingAssignments:R}}(e.platformInfo,{...e,source:e.source,stage:`vertex`,modules:t});return{source:n,getUniforms:at(t),bindingAssignments:r}}({...t,source:S,vertexEntryPoint:f.vertex,fragmentEntryPoint:f.fragment,defines:_,modules:d.modules,injectionTargets:r}),v=t.platformInfo.shaderLanguage===`wgsl`?B(y,{defines:_}):y,C={source:v,bindingAssignments:x,bindingTable:k(v,x),shaderLayout:E(v,{vertexEntryPoint:f.vertex,scanVertexAttributes:t.scanVertexAttributes})};return h&&this._cache.put(h,C),{...C,entryPoints:f,getUniforms:p,modules:n}}static getShaderPreprocessorDefines(t,n){return{...e.getPlatformPreprocessorDefines(t.platformInfo),...n.reduce((e,t)=>(Object.assign(e,t.defines),e),{}),...t.defines}}static getPlatformPreprocessorDefines(e){let t=e.limits||{};return{LUMA_SUPPORTS_VERTEX_STORAGE_BUFFERS:e.type===`webgpu`&&(t.maxStorageBuffersInVertexStage||0)>0,LUMA_FP32_TAN_PRECISION_WORKAROUND:e.type===`webgpu`&&e.gpu.toLowerCase()!==`nvidia`&&e.gpu.toLowerCase()!==`amd`,LUMA_FP64_INTEGER_ARITHMETIC:e.type===`webgpu`&&e.gpu.toLowerCase()===`apple`}}},U=class e{static async createAsync(t,n){let r=!h.getAsyncCompilation(t),i=r?h.beginAsyncCompilation(t):h.getAsyncCompilation(t),a;try{a=new e(t,n)}finally{r&&h.endAsyncCompilation(t,i)}try{return r?await Promise.all(i):await a._pipelineInitialization,a}catch(e){throw a.destroy(),e}}device;id;source;pipelineFactory;shaderFactory;shader;pipeline;_pipelineInitialization;_destroyed=!1;constructor(e,t){if(e.type!==`webgpu`)throw Error(`Kernel is only supported in WebGPU`);let{source:n,pipelineFactory:r,shaderFactory:i,debugShaders:a,...o}=t;this.device=e,this.id=t.id??`kernel`,this.source=n,this.pipelineFactory=r??h.getDefaultPipelineFactory(e),this.shaderFactory=i??m.getDefaultShaderFactory(e),this.shader=this.shaderFactory.createShader({id:`${this.id}-compute`,stage:`compute`,source:this.source,debugShaders:a});let s={...o,shader:this.shader},c=h.getAsyncCompilation(e);if(c){let e=this.pipelineFactory.createComputePipelineAsync(s);this._pipelineInitialization=e,c.push(e.then(e=>(this.pipeline=e,e)))}else this.pipeline=this.pipelineFactory.createComputePipeline(s)}dispatch(e,t){this._setPipeline(e,t.bindings),e.dispatch(t.x,t.y,t.z)}dispatchIndirect(e,t){this._setPipeline(e,t.bindings),e.dispatchIndirect(t.indirectBuffer,t.indirectOffset??0)}[_](){this.destroy()}destroy(){this._destroyed||=(this.pipeline&&this.pipelineFactory.release(this.pipeline),this.shaderFactory.release(this.shader),!0)}_setPipeline(e,t={}){e.setPipeline(this.pipeline),e.setBindings(t)}},ot=65535;function W(e,t){let n=Number.isFinite(t)&&t>0?Math.floor(t):ot,r=Math.max(1,Math.ceil(e)),i=Math.min(r,n),a=Math.min(Math.ceil(r/i),n),o=Math.ceil(r/i/a);if(o>n)throw Error(`WebGPU dispatch requires ${r} workgroups, exceeding the 3D dispatch limit of ${n} per dimension`);return{x:i,y:a,z:o}}function st(e,t=`workgroupId`){return`((${t}.z * ${e.y}u + ${t}.y) * ${e.x}u + ${t}.x)`}function G(e,t,n=`workgroupId`,r=`localId`){return`(${st(e,n)} * ${t}u + ${r}.x)`}function K(e,t){switch(e){case`u32`:return`${t}u`;case`f32`:return Number.isInteger(t)?`${t}.0`:`${t}`;default:return`${t}`}}function q(e){switch(e){case`uint32`:return`0u`;case`sint32`:return`0`;case`float32`:return`0.0`;default:throw Error(`WebGPU operations only support 32-bit output types, got ${e}`)}}function J(e){switch(e){case`uint32`:return`u32`;case`sint32`:return`i32`;case`float32`:return`f32`;default:throw Error(`WebGPU operations only support 32-bit storage types, got ${e}`)}}var Y=64,ct=`GPGPU Operation Counts`,lt=`Computation Runs`,ut=new t;function X(e){return!e.isConstant||!e.value}function Z({scope:e,module:t,elementWise:n=!1,expression:r,inputs:i,output:a,operationType:o=a.type,outputBuffer:s}){if(!t.source)throw Error(`WebGPU kernel ${t.name} requires WGSL source`);let c=Array.isArray(i)?i.map((e,t)=>[`x${t}`,e]):Object.entries(i),l=c.map(([e,t])=>({name:e,input:t})),u=l.filter(({input:e})=>X(e)).map((e,t)=>({...e,index:t})),d=J(o),f=J(a.type),b={TYPE:d,RESULT_LEN:a.size.toString()},_=W(Math.ceil(a.length/Y),s.device.limits.maxComputeWorkgroupsPerDimension);for(let[e,t]of c)b[`${e.toUpperCase()}_LEN`]=t.size.toString();let g=`
${function(e,t){for(let n in t)e=e.replaceAll(`{${n}}`,t[n]);return e}(t.source,b)}
${u.map(({name:e,input:t,index:n})=>`@group(0) @binding(${n}) var<storage, read> ${e}: array<${J(t.type)}>;`).join(`
`)}
${l.map(({name:e,input:t})=>function(e,t,n){let r=J(n),i=t.type===n?``:r,a=t.stride/t.ValueType.BYTES_PER_ELEMENT,o=t.offset/t.ValueType.BYTES_PER_ELEMENT;return X(t)?`fn read_${e}(rowIndex: u32) -> array<${r}, ${t.size}> {
  var value: array<${r}, ${t.size}>;
  let rowOffset = ${o}u + ${t.isConstant?`0u`:`rowIndex`} * ${a}u;
${Array.from({length:t.size},(t,n)=>i?`  value[${n}] = ${i}(${e}[rowOffset + ${n}u]);`:`  value[${n}] = ${e}[rowOffset + ${n}u];`).join(`
`)}
  return value;
}`:`fn read_${e}(_rowIndex: u32) -> array<${r}, ${t.size}> {
  return array<${r}, ${t.size}>(${function(e,t){let n=e.value;if(!n)throw Error(`Constant input ${e} is missing CPU values`);return Array.from({length:e.size},(e,r)=>K(t,n[r]??0)).join(`, `)}(t,i)});
}`}(e,t,o)).join(`
`)}
${function(e,t){return`@group(0) @binding(${t}) var<storage, read_write> result: array<${J(e.type)}>;`}(a,u.length)}
${function(e){let t=e.stride/e.ValueType.BYTES_PER_ELEMENT,n=e.offset/e.ValueType.BYTES_PER_ELEMENT;return`fn write_result(rowIndex: u32, value: array<${J(e.type)}, ${e.size}>) {
  let rowOffset = ${n}u + rowIndex * ${t}u;
${Array.from({length:e.size},(e,t)=>`  result[rowOffset + ${t}u] = value[${t}];`).join(`
`)}
}`}(a)}

@compute @workgroup_size(${Y}) fn main(
  @builtin(workgroup_id) workgroupId: vec3<u32>,
  @builtin(local_invocation_id) localId: vec3<u32>
) {
  let rowIndex = ${G(_,Y)};
  if (rowIndex >= ${a.length}u) {
    return;
  }

${l.map(({name:e})=>`  let ${e} = read_${e}(rowIndex);`).join(`
`)}
  var result: array<${f}, ${a.size}>;
${function(e,t,n,r,i){let a=``;if(i)for(let e=0;e<n.size;e++)a+=`  result[${e}] = ${i(e)};
`;else if(r){let r=q(n.type),i=J(n.type);for(let o=0;o<n.size;o++){let n=t.map(([e,t])=>o<t.size?J(t.type)===i?`${e}[${o}]`:`${i}(${e}[${o}])`:r);a+=`  result[${o}] = ${e}(${n.join(`, `)});
`}}else a+=`result = ${e}(${t.map(([e])=>e).join(`, `)});`;return a.trimEnd()}(t.name,c,a,n,r)}
  write_result(rowIndex, result);
}
`,h=ut.assembleWGSLShader({platformInfo:p(s.device),source:g,modules:t.dependencies,shaderStage:`compute`,scanVertexAttributes:!1}),m=new U(s.device,{source:h.source,shaderLayout:{bindings:[...u.map(({name:e},t)=>({name:e,type:`storage`,group:0,location:t})),{name:`result`,type:`storage`,group:0,location:u.length}]}});e&&e.retain(()=>m.destroy());let S=Object.fromEntries(u.map(({name:e,input:t})=>[e,t.buffer]));S.result=s;let y=e?e.commandEncoder.beginComputePass({}):s.device.beginComputePass({});s.device.statsManager.getStats(ct).get(lt).incrementCount(),m.dispatch(y,{bindings:S,..._}),y.end(),e||(s.device.submit(),m.destroy())}var dt=`fn arithmetic_add(x: {TYPE}, y: {TYPE}) -> {TYPE} {
  return x + y;
}

fn arithmetic_subtract(x: {TYPE}, y: {TYPE}) -> {TYPE} {
  return x - y;
}

fn arithmetic_multiply(x: {TYPE}, y: {TYPE}) -> {TYPE} {
  return x * y;
}

fn arithmetic_divide(x: {TYPE}, y: {TYPE}) -> {TYPE} {
  return x / y;
}

fn arithmetic_tan(x: f32) -> f32 {
  return tan_fp32(x);
}
`,n=({inputs:e,output:t,target:n,scope:r})=>{let i=t.type,a=J(i),o=q(i),s=e.namedInputs;return Z({scope:r,module:{name:`arithmetic`,source:dt,dependencies:[g]},inputs:s,output:t,operationType:i,outputBuffer:n,expression:t=>x(e.expression,{operations:S,inputs:s,laneIndex:t,formatInput:e=>`${e}[${t}]`,formatOutOfBoundsInput:e=>s[e].size===1?`${e}[0]`:o,formatLiteral:e=>{let n=Array.isArray(e)?e[t]??0:e;return`${a}(${function(e,t){switch(e){case`uint32`:return K(`u32`,Math.trunc(t));case`sint32`:return`${Math.trunc(t)}`;case`float32`:return K(`f32`,t);default:throw Error(`WebGPU operations only support 32-bit output types, got ${e}`)}}(i,n)})`},formatCall:(e,t)=>`${e}(${t.join(`, `)})`})}),{success:!0}};n.supportsEvaluationScope=!0;var tn=64,nn=`GPGPU Operation Counts`,rn=`Computation Runs`,r=async({inputs:e,output:t,target:n})=>{let r=Math.ceil(t.byteLength/4),i=new U(n.device,{source:function(e,t){let n=D(e.inputFormat),r=D(e.outputFormat),i=n.components,a=t*i,o=r.elementByteLength/r.components,s=4/o;return`@group(0) @binding(0) var<storage, read> source: array<u32>;
@group(0) @binding(1) var<storage, read_write> result: array<u32>;

fn readByte(byteIndex: u32) -> u32 {
  let word = source[byteIndex / 4u];
  return (word >> ((byteIndex % 4u) * 8u)) & 0xffu;
}

fn readUint16(byteIndex: u32) -> u32 {
  return readByte(byteIndex) | (readByte(byteIndex + 1u) << 8u);
}

fn readSourceValue(scalarIndex: u32) -> f32 {
  let rowIndex = scalarIndex / ${i}u;
  let componentIndex = scalarIndex % ${i}u;
  let byteIndex = ${e.source.offset}u + rowIndex * ${e.source.stride}u +
    componentIndex * ${n.elementByteLength/i}u;
  ${function(e,t){switch(e){case`float32`:return`return bitcast<f32>(source[byteIndex / 4u]);`;case`float16`:return`let values = unpack2x16float(source[byteIndex / 4u]);
  return select(values.x, values.y, byteIndex % 4u == 2u);`;case`uint8`:return t?`return f32(readByte(byteIndex)) / 255.0;`:`return f32(readByte(byteIndex));`;case`sint8`:return t?`return max(f32(i32(readByte(byteIndex) << 24u) >> 24) / 127.0, -1.0);`:`return f32(i32(readByte(byteIndex) << 24u) >> 24);`;case`uint16`:return t?`return f32(readUint16(byteIndex)) / 65535.0;`:`return f32(readUint16(byteIndex));`;case`sint16`:return t?`return max(f32(i32(readUint16(byteIndex) << 16u) >> 16) / 32767.0, -1.0);`:`return f32(i32(readUint16(byteIndex) << 16u) >> 16);`;case`uint32`:return t?`return f32(source[byteIndex / 4u]) / 4294967295.0;`:`return f32(source[byteIndex / 4u]);`;case`sint32`:return t?`return max(f32(bitcast<i32>(source[byteIndex / 4u])) / 2147483647.0, -1.0);`:`return f32(bitcast<i32>(source[byteIndex / 4u]));`;default:throw Error(`castData WebGPU input does not support ${e}`)}}(n.signedDataType,n.normalized)}
}

${function(e){let{signedDataType:t,normalized:n}=D(e);if(t===`float32`||t===`float16`)return`fn encodeValue(value: f32) -> f32 { return value; }`;let r=function(e){switch(e){case`sint8`:return 127;case`uint8`:return 255;case`sint16`:return 32767;case`uint16`:return 65535;case`sint32`:return 0x7fffffff;case`uint32`:return 0xffffffff;default:throw Error(`castData WebGPU output does not support ${e}`)}}(t),i=t.startsWith(`sint`)?-r:0;return`fn encodeValue(value: f32) -> f32 { return ${n?`round(clamp(value, ${i<0?`-1.0`:`0.0`}, 1.0) * ${r}.0)`:`round(clamp(value, ${i}.0, ${r}.0))`}; }`}(e.outputFormat)}

@compute @workgroup_size(${tn}) fn main(
  @builtin(global_invocation_id) id: vec3<u32>
) {
  let wordIndex = id.x;
  let firstScalarIndex = wordIndex * ${s}u;
  if (firstScalarIndex >= ${a}u) {
    return;
  }
  ${function(e,t,n){if(t===4){let t=`encodeValue(readSourceValue(firstScalarIndex))`;return e===`float32`?`result[wordIndex] = bitcast<u32>(${t});`:e===`sint32`?`result[wordIndex] = bitcast<u32>(i32(${t}));`:`result[wordIndex] = u32(${t});`}if(t===2&&e===`float16`)return`let second = select(0.0, readSourceValue(firstScalarIndex + 1u), firstScalarIndex + 1u < ${n}u);
  result[wordIndex] = pack2x16float(vec2<f32>(
    encodeValue(readSourceValue(firstScalarIndex)),
    encodeValue(second)
  ));`;let r=4/t,i=t*8,a=i===8?`0xffu`:`0xffffu`;return`result[wordIndex] = ${Array.from({length:r},(t,r)=>{let o=`firstScalarIndex + ${r}u`;return`(select(0u, (${e.startsWith(`sint`)?`bitcast<u32>(i32(encodeValue(readSourceValue(${o}))))`:`u32(encodeValue(readSourceValue(${o})))`}) & ${a}, ${o} < ${n}u) << ${r*i}u)`}).join(` |
    `)};`}(r.signedDataType,o,a)}
}
`}(e,t.length),shaderLayout:{bindings:[{name:`source`,type:`storage`,group:0,location:0},{name:`result`,type:`storage`,group:0,location:1}]}}),a={source:e.source.buffer,result:n};if(r>0){let e=n.device.beginComputePass({});n.device.statsManager.getStats(nn).get(rn).incrementCount(),i.dispatch(e,{bindings:a,x:Math.ceil(r/tn)}),e.end(),n.device.submit()}return i.destroy(),{success:!0}},on=64,sn=`GPGPU Operation Counts`,cn=`Computation Runs`,ln=async({inputs:e,output:t,target:n,scope:r})=>{let{source:i,inputFormat:a}=e;if(t.length===0)return{success:!0};let o=new U(n.device,{source:function(e,t,n,r,i){return`@group(0) @binding(0) var<storage, read> source: array<u32>;
@group(0) @binding(1) var<storage, read_write> result: array<u32>;

// Treat the storage binding as raw 32-bit words so one shader can address packed Uint8, Float16,
// and Float32 rows with arbitrary supported strides. The float readers decode IEEE bit patterns;
// they do not numerically convert integer values to floats.

fn readByte(byteIndex: u32) -> u32 {
  let word = source[byteIndex / 4u];
  let shift = (byteIndex % 4u) * 8u;
  return (word >> shift) & 0xffu;
}

fn readUint8(byteIndex: u32) -> f32 {
  return f32(readByte(byteIndex)) / 255.0;
}

fn readFloat16Bits(byteIndex: u32) -> f32 {
  let word = source[byteIndex / 4u];
  let values = unpack2x16float(word);
  return select(values.x, values.y, byteIndex % 4u == 2u);
}

fn readFloat32Bits(byteIndex: u32) -> f32 {
  return bitcast<f32>(source[byteIndex / 4u]);
}

fn readColor(rowIndex: u32) -> vec4<f32> {
  let rowByteOffset = ${t}u + rowIndex * ${n}u;
${function(e){switch(e){case`uint8x3`:return`  return vec4<f32>(
    readUint8(rowByteOffset),
    readUint8(rowByteOffset + 1u),
    readUint8(rowByteOffset + 2u),
    1.0
  );`;case`uint8x4`:return`  return vec4<f32>(
    readUint8(rowByteOffset),
    readUint8(rowByteOffset + 1u),
    readUint8(rowByteOffset + 2u),
    readUint8(rowByteOffset + 3u)
  );`;case`float16x3`:return`  return vec4<f32>(
    readFloat16Bits(rowByteOffset),
    readFloat16Bits(rowByteOffset + 2u),
    readFloat16Bits(rowByteOffset + 4u),
    1.0
  );`;case`float16x4`:return`  return vec4<f32>(
    readFloat16Bits(rowByteOffset),
    readFloat16Bits(rowByteOffset + 2u),
    readFloat16Bits(rowByteOffset + 4u),
    readFloat16Bits(rowByteOffset + 6u)
  );`;case`float32x3`:return`  return vec4<f32>(
    readFloat32Bits(rowByteOffset),
    readFloat32Bits(rowByteOffset + 4u),
    readFloat32Bits(rowByteOffset + 8u),
    1.0
  );`;case`float32x4`:return`  return vec4<f32>(
    readFloat32Bits(rowByteOffset),
    readFloat32Bits(rowByteOffset + 4u),
    readFloat32Bits(rowByteOffset + 8u),
    readFloat32Bits(rowByteOffset + 12u)
  );`;default:throw Error(`Unsupported color input format ${e}`)}}(e)}
}

@compute @workgroup_size(${on}) fn main(
  @builtin(global_invocation_id) id: vec3<u32>
) {
  let rowIndex = id.x;
  if (rowIndex >= ${r}u) {
    return;
  }

  let color = readColor(rowIndex);
${i===`unorm8x4`?`  result[rowIndex] = pack4x8unorm(color);`:i===`float16x4`?`  result[rowIndex * 2u] = pack2x16float(color.xy);
  result[rowIndex * 2u + 1u] = pack2x16float(color.zw);`:`  result[rowIndex * 4u] = bitcast<u32>(color.x);
  result[rowIndex * 4u + 1u] = bitcast<u32>(color.y);
  result[rowIndex * 4u + 2u] = bitcast<u32>(color.z);
  result[rowIndex * 4u + 3u] = bitcast<u32>(color.w);`}
}
`}(a,i.offset,i.stride,t.length,e.outputFormat),shaderLayout:{bindings:[{name:`source`,type:`storage`,group:0,location:0},{name:`result`,type:`storage`,group:0,location:1}]}}),s={source:i.buffer,result:n};r&&r.retain(()=>o.destroy());try{let e=r?r.commandEncoder.beginComputePass({}):n.device.beginComputePass({});try{n.device.statsManager.getStats(sn).get(cn).incrementCount(),o.dispatch(e,{bindings:s,x:Math.ceil(t.length/on)})}finally{e.end()}r||n.device.submit()}finally{r||o.destroy()}return{success:!0}};ln.supportsEvaluationScope=!0;var un=`fn row_dot(x: array<{TYPE}, {X_LEN}>, y: array<{TYPE}, {Y_LEN}>) -> array<f32, 1> {
  var sum = 0.0;
  for (var i = 0u; i < {X_LEN}u; i = i + 1u) {
    sum += f32(x[i]) * f32(y[i]);
  }
  return array<f32, 1>(sum);
}
`,dn=({inputs:e,output:t,target:n,scope:r})=>(Z({scope:r,module:{name:`row_dot`,source:un},inputs:e,output:t,operationType:`float32`,outputBuffer:n}),{success:!0});dn.supportsEvaluationScope=!0;var er=`fn equalAll(x: array<{TYPE}, {X_LEN}>, y: array<{TYPE}, {Y_LEN}>) -> array<u32, 1> {
  var allEqual = 1u;
  for (var i = 0u; i < {X_LEN}u; i = i + 1u) {
    if (x[i] != y[i]) {
      allEqual = 0u;
      break;
    }
  }
  return array<u32, 1>(allEqual);
}
`,tr=({inputs:e,output:t,target:n,scope:r})=>(Z({scope:r,module:{name:`equalAll`,source:er},inputs:e,output:t,operationType:e.x.type,outputBuffer:n}),{success:!0});tr.supportsEvaluationScope=!0;function Q(e,t,n){return`@group(0) @binding(${n}) var<storage, read> ${e}: array<${J(t.type)}>;`}function nr(e,t,n,r=e){let i=J(n);if(t.isConstant){let e=t.value;if(!e)throw Error(`Constant input ${t} is missing CPU values`);return`fn read_${r}(_sourceIndex: u32) -> array<${i}, ${t.size}> {
  return array<${i}, ${t.size}>(${Array.from({length:t.size},(t,n)=>K(i,e[n]??0)).join(`, `)});
}`}let a=t.stride/t.ValueType.BYTES_PER_ELEMENT,o=t.offset/t.ValueType.BYTES_PER_ELEMENT,s=J(t.type)===i?``:`${i}`;return`fn read_${r}(sourceIndex: u32) -> array<${i}, ${t.size}> {
  var value: array<${i}, ${t.size}>;
  let rowOffset = ${o}u + sourceIndex * ${a}u;
${Array.from({length:t.size},(t,n)=>s?`  value[${n}] = ${s}(${e}[rowOffset + ${n}u]);`:`  value[${n}] = ${e}[rowOffset + ${n}u];`).join(`
`)}
  return value;
}`}function rr(e,t){return nr(`sourceValues`,e,t,`source_values`)}function $(e,t){return`@group(0) @binding(${t}) var<storage, read_write> result: array<${J(e.type)}>;`}function ir(e){let t=e.stride/e.ValueType.BYTES_PER_ELEMENT,n=e.offset/e.ValueType.BYTES_PER_ELEMENT;return`fn write_result(rowIndex: u32, value: array<${J(e.type)}, ${e.size}>) {
  let rowOffset = ${n}u + rowIndex * ${t}u;
${Array.from({length:e.size},(e,t)=>`  result[rowOffset + ${t}u] = value[${t}];`).join(`
`)}
}`}var ar=({inputs:e,output:t,target:n})=>{let{sourceValues:r}=e;if(r.length===0){let e=new t.ValueType(t.length*t.size);return n.write(e),{success:!0,value:e}}if(r.isConstant){let e=r.value;if(!e)throw Error(`Constant input ${r} is missing CPU values`);let i=new t.ValueType(t.length*t.size);for(let n=0;n<t.length;n++){let t=e[n];i[n*2]=t,i[n*2+1]=t}return n.write(i),{success:!0,value:i}}let i=[],a=r,o=`raw`,s=r.length;try{for(;;){let e=Math.ceil(s/64),r=t.length*e,c=e===1?n:f.createOrReuse(n.device,r*t.stride);if(e>1&&i.push(c),or({input:a,inputMode:o,inputGroupCount:s,channelCount:t.length,outputType:t.type,outputBuffer:c,outputLength:r,outputStride:t.stride,outputOffset:t.offset}),e===1)break;a=new y({buffer:c,type:t.type,size:2,length:r}),o=`partial`,s=e}return{success:!0}}finally{for(let e of i)f.recycle(e)}};function or({input:e,inputMode:t,inputGroupCount:n,channelCount:r,outputType:i,outputBuffer:a,outputLength:o,outputStride:s,outputOffset:c}){let l=J(i),u=W(o,a.device.limits.maxComputeWorkgroupsPerDimension),d=new y({buffer:a,type:i,size:2,length:o,stride:s,offset:c}),f=`
${e.isConstant?``:Q(`sourceValues`,e,0)}
${rr(e,i)}
${$(d,+!e.isConstant)}
${ir(d)}
${function(e,t,n,r){let i=J(t),[a,o]=function(e){switch(e){case`uint32`:return[`0xffffffffu`,`0u`];case`sint32`:return[`2147483647`,`-2147483648`];case`float32`:return[`3.402823e38`,`-3.402823e38`];default:throw Error(`Unsupported WebGPU extent type for ${e}`)}}(t);return e===`raw`?`fn extent_pass(channelIndex: u32, inputGroupIndex: u32) -> array<${i}, 2> {
  var result: array<${i}, 2>;
  result[0] = ${a};
  result[1] = ${o};

  if (inputGroupIndex < ${r}u) {
    let value = read_source_values(inputGroupIndex);
    result[0] = value[channelIndex];
    result[1] = value[channelIndex];
  }

  return result;
}`:`fn extent_pass(channelIndex: u32, inputGroupIndex: u32) -> array<${i}, 2> {
  var result: array<${i}, 2>;
  result[0] = ${a};
  result[1] = ${o};

  if (inputGroupIndex < ${r}u) {
    let rowIndex = inputGroupIndex * ${n}u + channelIndex;
    let value = read_source_values(rowIndex);
    result[0] = value[0];
    result[1] = value[1];
  }

  return result;
}`}(t,i,r,n)}

var<workgroup> sharedMin: array<${l}, 64>;
var<workgroup> sharedMax: array<${l}, 64>;

@compute @workgroup_size(64) fn main(
  @builtin(workgroup_id) workgroupId: vec3<u32>,
  @builtin(local_invocation_id) localId: vec3<u32>
) {
  let outputRowIndex = ${st(u)};
  if (outputRowIndex >= ${o}u) {
    return;
  }

  let channelIndex = outputRowIndex % ${r}u;
  let outputGroupIndex = outputRowIndex / ${r}u;
  let inputGroupIndex = outputGroupIndex * 64u + localId.x;

  let result = extent_pass(channelIndex, inputGroupIndex);
  sharedMin[localId.x] = result[0];
  sharedMax[localId.x] = result[1];
  workgroupBarrier();

  var stride = 32u;
  loop {
    if (stride == 0u) {
      break;
    }
    if (localId.x < stride) {
      let compareIndex = localId.x + stride;
      if (sharedMin[compareIndex] < sharedMin[localId.x]) {
        sharedMin[localId.x] = sharedMin[compareIndex];
      }
      if (sharedMax[compareIndex] > sharedMax[localId.x]) {
        sharedMax[localId.x] = sharedMax[compareIndex];
      }
    }
    workgroupBarrier();
    stride = stride / 2u;
  }

  if (localId.x == 0u) {
    write_result(outputRowIndex, array<${l}, 2>(sharedMin[0], sharedMax[0]));
  }
}
`,b=new U(a.device,{source:f,shaderLayout:{bindings:[...e.isConstant?[]:[{name:`sourceValues`,type:`storage`,group:0,location:0}],{name:`result`,type:`storage`,group:0,location:+!e.isConstant}]}}),_={result:a};e.isConstant||(_.sourceValues=e.buffer);let g=a.device.beginComputePass({});b.dispatch(g,{bindings:_,x:u.x,y:u.y,z:u.z}),g.end(),a.device.submit(),b.destroy()}var sr=`const LE: bool = ${function(){let e=new Uint16Array([255]);return new Uint8Array(e.buffer)[0]>0}()?`true`:`false`};
const F32_NAN: u32 = 0xffffffffu;
const F32_INF: u32 = 0x7f800000u;

fn roundShiftRight(value: u32, shift: i32) -> u32 {
  if (shift <= 0) {
    return value << u32(-shift);
  }

  if (shift >= 32) {
    if (shift == 32 && value > 0x80000000u) {
      return 1u;
    }
    return 0u;
  }

  let shiftU32 = u32(shift);
  let truncated = value >> shiftU32;
  let halfShift = 1u << u32(shift - 1);
  let remainder = value & ((1u << shiftU32) - 1u);
  if (remainder > halfShift || (remainder == halfShift && (truncated & 1u) == 1u)) {
    return truncated + 1u;
  }
  return truncated;
}

fn makeFloatImmediate(sign: u32, exponent: i32, mantissa: u32) -> u32 {
  return (sign << 31u) | (u32(exponent + 127) << 23u) | (mantissa & 0x7fffffu);
}

fn makeFloat(sign: u32, exponent: i32, significand: u32) -> u32 {
  if (significand == 0u) {
    return sign << 31u;
  }

  let leadingZeros = i32(countLeadingZeros(significand));
  var normalizedExponent = exponent + 31 - leadingZeros;

  if (normalizedExponent > 127) {
    return (sign << 31u) | F32_INF;
  }

  var mantissa: u32;
  if (normalizedExponent >= -126) {
    mantissa = roundShiftRight(significand, 8 - leadingZeros);
    if (mantissa >= 0x1000000u) {
      mantissa = mantissa >> 1u;
      normalizedExponent += 1;
      if (normalizedExponent > 127) {
        return (sign << 31u) | F32_INF;
      }
    }
    return makeFloatImmediate(sign, normalizedExponent, mantissa);
  }

  let subnormalShift = -149 - exponent;
  mantissa = roundShiftRight(significand, subnormalShift);
  if (mantissa >= 0x800000u) {
    return (sign << 31u) | (1u << 23u);
  }
  return (sign << 31u) | mantissa;
}

fn parseAsDouble(words: vec2<u32>) -> vec2<u32> {
  var d = words;
  if (LE) {
    d = d.yx;
  }

  let sign = (d.x >> 31u) & 1u;
  let exponentBits = (d.x >> 20u) & 0x7ffu;
  let exponent = i32(exponentBits) - 1023;
  let fractionHigh = d.x & 0xfffffu;
  let fractionLow = d.y;

  if (exponentBits == 0x7ffu) {
    if (fractionHigh == 0u && fractionLow == 0u) {
      return vec2<u32>((sign << 31u) | F32_INF, F32_NAN);
    }
    return vec2<u32>(F32_NAN);
  }

  if (exponentBits == 0u) {
    return vec2<u32>(sign << 31u);
  }

  if (exponent > 127) {
    return vec2<u32>((sign << 31u) | F32_INF, ((1u - sign) << 31u) | F32_INF);
  }

  let highSignificand = 0x800000u | (fractionHigh << 3u) | (fractionLow >> 29u);
  let lowSignificand = fractionLow & 0x1fffffffu;

  if (exponent < -126) {
    let highPart = makeFloat(sign, exponent - 23, highSignificand);
    let lowPart = makeFloat(sign, exponent - 52, lowSignificand);
    return vec2<u32>(highPart, lowPart);
  }

  let roundUp = lowSignificand > 0x10000000u ||
    (lowSignificand == 0x10000000u && (highSignificand & 1u) == 1u);

  var roundedSignificand = highSignificand + select(0u, 1u, roundUp);
  var highExponent = exponent;
  if (roundedSignificand == 0x1000000u) {
    roundedSignificand = 0x800000u;
    highExponent += 1;
  }

  if (highExponent > 127) {
    return vec2<u32>((sign << 31u) | F32_INF, ((1u - sign) << 31u) | F32_INF);
  }

  let highPart = makeFloatImmediate(sign, highExponent, roundedSignificand);

  var remainder = i32(lowSignificand);
  var lowSign = sign;
  if (roundUp) {
    remainder -= 0x20000000;
  }
  if (remainder < 0) {
    lowSign = 1u - sign;
    remainder = -remainder;
  }

  let lowPart = makeFloat(lowSign, exponent - 52, u32(remainder));
  return vec2<u32>(highPart, lowPart);
}

fn fround(x: array<u32, {X_LEN}>) -> array<f32, {RESULT_LEN}> {
  var result: array<f32, {RESULT_LEN}>;
  let n = {X_LEN}u / 2u;
  for (var i = 0u; i < n; i = i + 1u) {
    let parts = parseAsDouble(vec2<u32>(x[i * 2u], x[i * 2u + 1u]));
    result[i] = bitcast<f32>(parts.x);
    result[i + n] = bitcast<f32>(parts.y);
  }
  return result;
}
`,cr=({inputs:e,output:t,target:n,scope:r})=>(Z({scope:r,module:{name:`fround`,source:sr},inputs:e,output:t,operationType:`uint32`,outputBuffer:n}),{success:!0});cr.supportsEvaluationScope=!0;var lr=async({inputs:e,output:t,target:n})=>{let{ids:r,sourceValues:i}=e,a=J(r.type),o=[];r.isConstant||o.push({name:`ids`,input:r,index:o.length}),i.isConstant||o.push({name:`sourceValues`,input:i,index:o.length});let s=W(Math.ceil(t.length/64),n.device.limits.maxComputeWorkgroupsPerDimension),c=`
${o.map(({name:e,input:t,index:n})=>Q(e,t,n)).join(`
`)}
${function(e,t){if(e.isConstant){let n=e.value;if(!n)throw Error(`Constant input ${e} is missing CPU values`);return`fn read_ids(_rowIndex: u32) -> ${t} {
  return ${K(t,n[0]??0)};
}`}let n=e.stride/e.ValueType.BYTES_PER_ELEMENT;return`fn read_ids(rowIndex: u32) -> ${t} {
  let rowOffset = ${e.offset/e.ValueType.BYTES_PER_ELEMENT}u + rowIndex * ${n}u;
  return ids[rowOffset];
}`}(r,a)}
${rr(i,t.type)}
${$(t,o.length)}
${ir(t)}
${function(e,t){let n=q(e);return`fn zero_result() -> array<${J(e)}, ${t}> {
  var result: array<${J(e)}, ${t}>;
${Array.from({length:t},(e,t)=>`  result[${t}] = ${n};`).join(`
`)}
  return result;
}`}(t.type,t.size)}
${function(e,t,n,r){let i=J(e);return`fn gather(idsValue: ${i}) -> array<${J(t)}, ${n}> {
  let sourceIndex = ${i===`u32`?`i32(idsValue)`:i===`i32`?`idsValue`:`i32(idsValue)`};
  if (sourceIndex < 0 || sourceIndex >= ${r}) {
    return zero_result();
  }
  return read_source_values(u32(sourceIndex));
}`}(r.type,t.type,t.size,i.length)}

@compute @workgroup_size(64) fn main(
  @builtin(workgroup_id) workgroupId: vec3<u32>,
  @builtin(local_invocation_id) localId: vec3<u32>
) {
  let rowIndex = ${G(s,64)};
  if (rowIndex >= ${t.length}u) {
    return;
  }

  let idsValue = read_ids(rowIndex);
  let result = gather(idsValue);
  write_result(rowIndex, result);
}
`,l=new U(n.device,{source:c,shaderLayout:{bindings:[...o.map(({name:e,index:t})=>({name:e,type:`storage`,group:0,location:t})),{name:`result`,type:`storage`,group:0,location:o.length}]}}),u={};r.isConstant||(u.ids=r.buffer),i.isConstant||(u.sourceValues=i.buffer),u.result=n;let d=n.device.beginComputePass({});return l.dispatch(d,{bindings:u,x:s.x,y:s.y,z:s.z}),d.end(),n.device.submit(),l.destroy(),{success:!0}},ur=async({inputs:e,output:t,target:n})=>{let{segments:r}=e,i=r.isConstant?[]:[{name:`segments`,input:r,index:0}],a=W(Math.ceil(t.length/64),n.device.limits.maxComputeWorkgroupsPerDimension),o=`
${i.map(({name:e,input:t,index:n})=>Q(e,t,n)).join(`
`)}
${nr(`segments`,r,`uint32`)}
${$(t,i.length)}
${ir(t)}
${function(e){return`fn segmented_map(vertexIndex: u32) -> array<u32, 2> {
  var low = 0i;
  var high = ${e}i;
  while (low < high) {
    let mid = low + (high - low) / 2i;
    let midStart = read_segments(u32(mid))[0];
    if (midStart <= vertexIndex) {
      low = mid + 1i;
    } else {
      high = mid;
    }
  }

  let segmentIndex = u32(max(low - 1i, 0i));
  let segmentStart = read_segments(segmentIndex)[0];
  return array<u32, 2>(segmentIndex, vertexIndex - segmentStart);
}`}(r.length)}

@compute @workgroup_size(64) fn main(
  @builtin(workgroup_id) workgroupId: vec3<u32>,
  @builtin(local_invocation_id) localId: vec3<u32>
) {
  let rowIndex = ${G(a,64)};
  if (rowIndex >= ${t.length}u) {
    return;
  }

  let result = segmented_map(rowIndex);
  write_result(rowIndex, result);
}
`,s=new U(n.device,{source:o,shaderLayout:{bindings:[...i.map(({name:e,index:t})=>({name:e,type:`storage`,group:0,location:t})),{name:`result`,type:`storage`,group:0,location:i.length}]}}),c=Object.fromEntries(i.map(({name:e,input:t})=>[e,t.buffer]));c.result=n;let l=n.device.beginComputePass({});return s.dispatch(l,{bindings:c,x:a.x,y:a.y,z:a.z}),l.end(),n.device.submit(),s.destroy(),{success:!0}},dr=({inputs:e,output:t,target:n,scope:r})=>{let i=e.map((e,t)=>[`x${t}`,e]);{let e=n.device.limits,t=i.filter(([,e])=>X(e)).length+1;if(t>e.maxStorageBuffersPerShaderStage)throw Error(`interleave() requires ${t} storage buffers, exceeding device limit ${e.maxStorageBuffersPerShaderStage}`);if(t>e.maxBindingsPerBindGroup)throw Error(`interleave() requires ${t} bindings, exceeding bind group limit ${e.maxBindingsPerBindGroup}`)}let a=i.map(([e,t])=>`${e}: array<{TYPE}, ${t.size}>`).join(`, `),o=0;return Z({scope:r,module:{name:`interleave`,source:`fn interleave(${a}) -> array<{TYPE}, {RESULT_LEN}> {
  var out: array<{TYPE}, {RESULT_LEN}>;
${i.map(([e,t])=>{let n=Array.from({length:t.size},(t,n)=>`  out[${o+n}] = ${e}[${n}];`).join(`
`);return o+=t.size,n}).join(`
`)}
  return out;
}
`},inputs:e,output:t,outputBuffer:n}),{success:!0}};dr.supportsEvaluationScope=!0;var ei=`fn row_length(x: array<{TYPE}, {X_LEN}>) -> array<f32, 1> {
  var sum = 0.0;
  for (var i = 0u; i < {X_LEN}u; i = i + 1u) {
    sum += f32(x[i]) * f32(x[i]);
  }
  return array<f32, 1>(sqrt(sum));
}
`,ti=({inputs:e,output:t,target:n,scope:r})=>(Z({scope:r,module:{name:`row_length`,source:ei},inputs:e,output:t,operationType:`float32`,outputBuffer:n}),{success:!0});ti.supportsEvaluationScope=!0;var ni=async({inputs:e,output:t,target:n,scope:r})=>{let i=q(t.type);return Z({scope:r,module:{name:`select`,source:`// inline expression select
`},inputs:e,output:t,operationType:t.type,outputBuffer:n,expression:t=>{let n=ri(`condition`,e.condition,t,i),r=ri(`whenTrue`,e.whenTrue,t,i);return`select(${ri(`whenFalse`,e.whenFalse,t,i)}, ${r}, ${n} != ${i})`}}),{success:!0}};function ri(e,t,n,r){return n<t.size?`${e}[${n}]`:t.size===1?`${e}[0]`:r}ni.supportsEvaluationScope=!0;var ii=64,ai=({inputs:e,output:t,target:n})=>{let r=W(Math.ceil(t.length/ii),n.device.limits.maxComputeWorkgroupsPerDimension),i=`@group(0) @binding(0) var<storage, read_write> result: array<i32>;

@compute @workgroup_size(${ii}) fn main(
  @builtin(workgroup_id) workgroupId: vec3<u32>,
  @builtin(local_invocation_id) localId: vec3<u32>
) {
  let rowIndex = ${G(r,ii)};
  if (rowIndex >= ${t.length}u) {
    return;
  }

  let rowOffset = ${t.offset/t.ValueType.BYTES_PER_ELEMENT}u + rowIndex * ${t.stride/t.ValueType.BYTES_PER_ELEMENT}u;
  result[rowOffset] = ${e.start} + i32(rowIndex) * ${e.step};
}
`,a=new U(n.device,{source:i,shaderLayout:{bindings:[{name:`result`,type:`storage`,group:0,location:0}]}}),o={result:n},s=n.device.beginComputePass({});return a.dispatch(s,{bindings:o,x:r.x,y:r.y,z:r.z}),s.end(),n.device.submit(),a.destroy(),{success:!0}},oi=({inputs:e,output:t,target:n,scope:r})=>{let{columns:i}=e;return Z({scope:r,module:{name:`swizzle`,source:`// swizzle expression handled inline`},expression:e=>`x[${i[e]}]`,inputs:{x:e.x},output:t,outputBuffer:n}),{success:!0}};oi.supportsEvaluationScope=!0;export{dr as a,cr as c,dn as d,ln as f,t as h,ti as i,ar as l,n as m,ai as n,ur as o,r as p,ni as r,lr as s,oi as t,tr as u};