const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./webgpu-device-PKSt8KsN.js","./buffer-BVVnHu89.js","./vertex-format-decoder-CqrOhy2T.js","./buffer-layout-utils-DqaveEAh.js","./render-pipeline-q3HtOuVd.js","./log-C8vikIAm.js","./texture-Ba3NXnsC.js","./external-texture-7iFMy5E4.js","./stencil-state-D0-zTdsW.js","./compute-pipeline-ZqmKWPH6.js","./wgsl-interface-scan-CmhrRHwZ.js","./webgl-device-B4MswH6c.js","./debug-hooks-BMX4ejBp.js","./shader-block-layout-BLHXsK06.js","./webgl-BJPWK7OM.js","./expression-BNHbeV5k.js","./gpu-vector-Di1V9XmQ.js","./convert-colors-B3J3Tm4m.js","./common-BNBWKv23.js","./webgpu-B4aqw_tA.js","./webgpu-C_2-gjXL.js","./arrow-stream-processor-BP2cmVBb.js","./Arrow.dom-BrasgQXp.js","./rolldown-runtime-BLXQ4ufn.js","./vector-DrT2AJaM.js","./schema-Ck0wWxO2.js","./recordbatch-CS6IVRmK.js","./data-query-D1JcNaIf.js","./query-CuQuSQnK.js","./logical-table-query-BsHbhvph.js","./columnar-predicate-JkrQH-Of.js","./spatial-reference-3xej312V.js","./resolve-query-source-CDfU7Oqi.js","./authentication-Cq8TugPi.js","./preload-helper-DVGy2Y_0.js","./parse-sql-statement-BZWZrGj1.js","./parse-sql-select-CbBARmpX.js","./loader-utils-DJbjLcvz.js","./sql-parser-DtAr73yY.js","./accessor-queries-BdrpqLkY.js","./compiler-CFIrEm_Z.js","./utf8-utils-DUpVLmAx.js","./typed-array-brand-BVHiqMDD.js","./deep-equal-B7rmLcjp.js","./arrow-converter-DPqVqdmk.js","./append-arrow-column-L7rm9DL9.js","./bitmap-layer-mapping-D2tIOeSJ.js","./create-mesh-DjQ398yN.js","./Arrow.dom-CAQH91vI.js"])))=>i.map(i=>d[i]);
import{n as e,r as t,t as n}from"./rolldown-runtime-BLXQ4ufn.js";import{r,t as i}from"./log-C8vikIAm.js";import{i as a,r as o,t as s}from"./create-mesh-DjQ398yN.js";import{a as c,i as l,n as u,o as d,r as f,s as p,t as m}from"./common-BNBWKv23.js";import{i as h,n as g,r as _,t as v}from"./convert-colors-B3J3Tm4m.js";import{a as y,h as b}from"./webgpu-C_2-gjXL.js";import{t as x}from"./buffer-BVVnHu89.js";import{t as S}from"./external-texture-7iFMy5E4.js";import{t as C}from"./texture-Ba3NXnsC.js";import{_ as w,c as T,g as E,h as D,i as ee,l as te,m as O,r as ne,s as re,t as ie,u as ae,v as oe}from"./buffer-layout-utils-DqaveEAh.js";import{s as k,t as se}from"./render-pipeline-q3HtOuVd.js";import{A as ce,I as le,N as ue,P as de,c as fe,d as pe,f as me,g as he,h as ge,i as _e,k as ve,l as ye,m as be,n as xe,o as Se,p as Ce,r as we,s as Te,u as Ee}from"./expression-BNHbeV5k.js";import{a as et,f as tt,h as nt,i as rt,n as it,o as at,s as A,t as ot}from"./vertex-format-decoder-CqrOhy2T.js";import{n as st,r as ct,t as lt}from"./shader-block-layout-BLHXsK06.js";import{a as ut,n as dt,r as ft,s as pt}from"./debug-hooks-BMX4ejBp.js";import{t as mt}from"./typed-array-brand-BVHiqMDD.js";import{n as ht,r as gt,t as _t}from"./authentication-Cq8TugPi.js";import{c as vt,l as yt,o as bt,s as xt,t as St,u as Ct}from"./image-bundled-OwlKowSf.js";import{t as j}from"./deep-equal-B7rmLcjp.js";import{t as wt}from"./compute-pipeline-ZqmKWPH6.js";import{t as Tt}from"./preload-helper-DVGy2Y_0.js";import{n as Et,t as en}from"./loader-utils-DJbjLcvz.js";import{i as tn,t as nn}from"./gpu-vector-Di1V9XmQ.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var rn=e=>typeof e==`function`,an=e=>typeof e==`object`&&!!e,on=e=>an(e)&&e.constructor==={}.constructor,sn=e=>typeof SharedArrayBuffer<`u`&&e instanceof SharedArrayBuffer,cn=e=>an(e)&&typeof e.byteLength==`number`&&typeof e.slice==`function`,ln=e=>an(e)&&`then`in e&&rn(e.then),un=e=>!!e&&rn(e[Symbol.iterator]),dn=e=>!!e&&rn(e[Symbol.asyncIterator]),fn=e=>!!e&&rn(e.next),pn=e=>typeof Response<`u`&&e instanceof Response||an(e)&&rn(e.arrayBuffer)&&rn(e.text)&&rn(e.json),mn=e=>typeof Blob<`u`&&e instanceof Blob,hn=e=>typeof ReadableStream<`u`&&e instanceof ReadableStream||an(e)&&rn(e.tee)&&rn(e.cancel)&&rn(e.getReader)||an(e)&&rn(e.read)&&rn(e.pipe)&&(e=>typeof e==`boolean`)(e.readable);function gn(e,t){return _n(e||{},t)}function _n(e,t,n=0){if(n>3)return t;let r={...e};for(let[e,i]of Object.entries(t))r[e]=on(i)?_n(r[e]||{},t[e],n+1):t[e];return r}var vn=`latest`,yn=function(){let e=`5.0.11`;return globalThis._loadersgl_=globalThis._loadersgl_||{},globalThis._loadersgl_.version||=e,e}();function bn(e,t){if(!e)throw Error(t||`loaders.gl assertion failed.`)}var xn={self:typeof self<`u`&&self,window:typeof window<`u`&&window,global:typeof global<`u`&&global,document:typeof document<`u`&&document};xn.self||xn.window||xn.global,xn.window||xn.self||xn.global,xn.global||xn.self||xn.window,xn.document;var Sn=typeof process!=`object`||String(process)!==`[object process]`||process.browser,Cn=typeof window<`u`&&window.orientation!==void 0,wn=typeof process<`u`&&process.version&&/v([0-9]*)/.exec(process.version);wn&&parseFloat(wn[1]);var Tn=`latest`,En=typeof __VERSION__>`u`?Tn:__VERSION__;function er(e,t){if(!e)throw Error(t||`loaders.gl assertion failed.`)}var tr={self:typeof self<`u`&&self,window:typeof window<`u`&&window,global:typeof global<`u`&&global,document:typeof document<`u`&&document};tr.self||tr.window||tr.global,tr.window||tr.self||tr.global,tr.global||tr.self||tr.window,tr.document;var nr=typeof process!=`object`||String(process)!==`[object process]`||process.browser,rr=typeof window<`u`&&window.orientation!==void 0,ir=typeof process<`u`&&process.version&&/v([0-9]*)/.exec(process.version);ir&&parseFloat(ir[1]);var ar=class{constructor(e,t){this.isRunning=!0,this.isCancelled=!1,this.failed=!1,this.postMessageMs=0,this.complete=()=>{},this.processStarted=!1,this._resolve=()=>{},this._reject=()=>{},this.name=e,this.workerThread=t,this.completion=new Promise(e=>{this.complete=e}),this.result=new Promise((e,t)=>{this._resolve=e,this._reject=t})}postMessage(e,t,n){if(!this.isRunning||this.isCancelled)return;let r=performance.now();(e===`process`||e===`process-in-batches`||e===`preload`)&&(this.processStarted=!0);try{this.workerThread.postMessage({source:`loaders.gl`,type:e,payload:t},n)}finally{this.postMessageMs+=performance.now()-r}}done(e){this.isRunning&&(this.isRunning=!1,this.executionMs=e?.executionMs,clearTimeout(this.cancellationTimer),this.complete(),this.isCancelled||this._resolve(e))}error(e){this.isRunning&&(this.isRunning=!1,this.failed=!0,this.sharedState?.snapshot.cancelled&&(this.isCancelled=!0),clearTimeout(this.cancellationTimer),this.complete(),this._reject(e))}cancel(e,t=1e3){if(!this.isRunning||this.isCancelled)return;if(!Number.isFinite(t)||t<0){this.abort(RangeError(`cancellationTimeout must be finite and nonnegative`));return}this.isCancelled=!0,this.sharedState?.cancel();let n=arguments.length?e:or(`Worker job "${this.name}" was cancelled`);if(!this.processStarted)this.error(n);else{this._reject(n);try{this.workerThread.postMessage({source:`loaders.gl`,type:`cancel`,payload:{}},[]),this.cancellationTimer=setTimeout(()=>this.abort(e),t)}catch(e){this.abort(e)}}}abort(e){this.isRunning&&(this.isCancelled=!0,this.sharedState?.cancel(),this.workerThread.destroy(),this.error(arguments.length?e:or(`Worker job "${this.name}" was aborted`)))}};function or(e){let t=Error(e);return t.name=`AbortError`,t}var sr=class{constructor(...e){let t=globalThis.process?.getBuiltinModule?.(`node:worker_threads`).Worker;if(t)return new t(...e)}terminate(){}};globalThis.process?.getBuiltinModule?.(`node:worker_threads`)?.parentPort;var cr=new Map;function lr(e){let t=new Blob([e],{type:`application/javascript`});return URL.createObjectURL(t)}function ur(e,t=!0,n){let r=n||new Set,i=new Set;function a(e){if(e&&typeof e==`object`&&!i.has(e)){if(i.add(e),dr(e))r.add(e);else if(ArrayBuffer.isView(e))dr(e.buffer)&&r.add(e.buffer);else if(t&&typeof MessageChannel<`u`&&e instanceof MessageChannel)a(e.port1),a(e.port2);else if(t&&e instanceof Map)for(let[t,n]of e)a(t),a(n);else if(t&&e instanceof Set)for(let t of e)a(t);else if(t)for(let t of Object.keys(e))a(e[t])}}return a(e),n===void 0?Array.from(r):[]}function dr(e){return e?e instanceof ArrayBuffer||typeof MessagePort<`u`&&e instanceof MessagePort||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof OffscreenCanvas<`u`&&e instanceof OffscreenCanvas:!1}function fr(e){let t=new Map;function n(e){if(typeof e==`function`||e instanceof RegExp)return{};if(!e||typeof e!=`object`)return e;if(t.has(e))return t.get(e);if(ArrayBuffer.isView(e)||e instanceof ArrayBuffer||typeof SharedArrayBuffer<`u`&&e instanceof SharedArrayBuffer||e instanceof Date||typeof WebAssembly<`u`&&e instanceof WebAssembly.Module||dr(e))return e;let r=e instanceof Map?new Map:e instanceof Set?new Set:Array.isArray(e)?[]:{};if(t.set(e,r),e instanceof Map)for(let[t,i]of e)r.set(n(t),n(i));else if(e instanceof Set)for(let t of e)r.add(n(t));else for(let t of Object.keys(e))Object.defineProperty(r,t,{value:n(e[t]),enumerable:!0,writable:!0,configurable:!0});return r}return e===null?{}:n(e)}var pr=()=>{},mr=class{static isSupported(){return typeof Worker<`u`&&nr||sr!==void 0&&!nr}constructor(e){this.terminated=!1,this.createdAt=performance.now(),this._loadableURL=``;let{name:t,source:n,url:r,getUrl:i,loadWorker:a}=e;er(n||r||i||a),this.name=t,this.source=n,this.url=r,this.workerType=e.workerType??`classic`,this.getUrl=i,this.loadWorker=a,this.onMessage=pr,this.onError=e=>console.log(e);let o=performance.now();this.worker=nr?this._createBrowserWorker():this._createNodeWorker(),this.creationTimeMs=performance.now()-o}destroy(){return this.onMessage=pr,this.onError=pr,this.terminated?this.termination??Promise.resolve():(this.terminated=!0,this.termination=Promise.resolve(this.worker.terminate()).then(()=>void 0).finally(()=>this.releaseModuleWorkerURL()),this.termination.catch(()=>void 0),this.termination)}unref(){!nr&&typeof this.worker.unref==`function`&&this.worker.unref()}ref(){!nr&&typeof this.worker.ref==`function`&&this.worker.ref()}get isRunning(){return!!this.onMessage}postMessage(e,t){t||=ur(e),this.worker.postMessage(e,t)}_getErrorFromErrorEvent(e){let t=`Failed to load `;return t+=`worker ${this.name} from ${this.url||`built-in worker factory`}. `,e.message&&(t+=`${e.message} in `),e.lineno&&(t+=`:${e.lineno}:${e.colno}`),Error(t)}_createBrowserWorker(){if(this.loadWorker)try{let e=this.loadWorker();if(e)return this._initializeBrowserWorker(e)}catch(e){if(!this.source&&!this.url&&!this.getUrl)throw e}let e=this.url||this.getUrl?.();this._loadableURL=function(e){var t;if(er(e.source&&!e.url||!e.source&&e.url),e.url&&e.workerType===`module`){let t=globalThis.document?.baseURI??globalThis.location?.href;if(!t)return e.url;let n=new URL(e.url,t),r=globalThis.location?.origin;return/^https?:$/.test(n.protocol)&&n.origin!==r?lr(`import ${JSON.stringify(n.href)};`):e.url}let n=cr.get(e.source||e.url);return n||(e.url&&(n=(t=e.url).startsWith(`http`)?lr(function(e){return`try {
  importScripts('${e}');
} catch (error) {
  console.error(error);
  throw error;
}`}(t)):t,cr.set(e.url,n)),e.source&&(n=lr(e.source),cr.set(e.source,n))),er(n),n}({source:this.source,url:e,workerType:this.workerType}),this.workerType===`module`&&e&&this._loadableURL!==e&&this._loadableURL.startsWith(`blob:`)&&(this.ownedModuleWorkerURL=this._loadableURL);try{let e=new Worker(this._loadableURL,{name:this.name,type:this.workerType});return this._initializeBrowserWorker(e)}catch(e){throw this.releaseModuleWorkerURL(),e}}releaseModuleWorkerURL(){this.ownedModuleWorkerURL&&=(URL.revokeObjectURL(this.ownedModuleWorkerURL),void 0)}_initializeBrowserWorker(e){return e.onmessage=e=>{e.data?e.data.type===`ready`?this.startupTimeMs=performance.now()-this.createdAt:this.onMessage(e.data):this.onError(Error(`No data received`))},e.onerror=e=>{let t=this.onError,n=this._getErrorFromErrorEvent(e);this.destroy(),t(n)},e.onmessageerror=()=>{let e=this.onError;this.destroy(),e(Error(`Worker message could not be deserialized`))},e}_createNodeWorker(){let e;if(this.url){let t=this.url.includes(`:/`)||this.url.startsWith(`/`)?this.url:`./${this.url}`;e=new sr(t.startsWith(`file:`)?new URL(t):t,{eval:!1,type:this.url.endsWith(`.ts`)||this.url.endsWith(`.mjs`)?`module`:`commonjs`})}else if(this.source)e=new sr(this.source,{eval:!0});else throw Error(`no worker`);return e.on(`message`,e=>{e?.type===`ready`?this.startupTimeMs=performance.now()-this.createdAt:this.onMessage(e)}),e.on(`error`,e=>{this.terminated=!0,this.onError(e)}),this.termination=new Promise(t=>e.on(`exit`,()=>t())),e.on(`exit`,e=>{this.terminated||(this.terminated=!0,this.onError(Error(`Worker ${this.name} exited unexpectedly (code ${e})`)))}),e}},hr=class{get stats(){return{...this.totals,queuedJobs:this.jobQueue.length,activeJobs:this.activeJobs.size,queuedBytes:this.queuedBytes+this.reservedBytes,inFlightBytes:this.inFlightBytes,pendingAdmissions:this.admissions.length,reservations:this.reservations.size}}reserve(e,t={}){let{signal:n}=t;return n?.aborted?Promise.reject(n.reason):this.isDestroyed?Promise.reject(Error(`Worker pool was destroyed`)):this.isClosing?Promise.reject(Error(`Worker pool is closing`)):!Number.isSafeInteger(e)||e<0||e>this.maxQueuedBytes||e>this.maxInFlightBytes?Promise.reject(RangeError(`Reservation exceeds worker byte budgets`)):this.maxQueuedJobs<1||this.admissions.length>=this.maxPendingAdmissions?Promise.reject(RangeError(`Worker admission queue is full`)):new Promise((t,r)=>{let i=()=>{let e=this.admissions.indexOf(a);e>=0&&this.admissions.splice(e,1),a.cleanup(),r(n?.reason),this._admit()},a={inputBytes:e,resolve:t,reject:r,cleanup:()=>n?.removeEventListener(`abort`,i)};this.admissions.push(a),n?.addEventListener(`abort`,i,{once:!0}),this._admit()})}_admit(){for(;!this.isDestroyed&&!this.isClosing&&this.admissions.length;){let e=this.admissions[0];if(e.inputBytes>this.maxQueuedBytes||e.inputBytes>this.maxInFlightBytes){this.admissions.shift(),e.cleanup(),e.reject(RangeError(`Reservation exceeds worker byte budgets`));continue}if(this.jobQueue.length+this.reservations.size>=this.maxQueuedJobs||e.inputBytes>this.maxQueuedBytes-this.queuedBytes-this.reservedBytes)return;this.admissions.shift(),e.cleanup();let t={inputBytes:e.inputBytes,release:()=>{this.reservations.delete(t)&&(this.reservedBytes-=t.inputBytes,this._admit())}};this.reservations.add(t),this.reservedBytes+=t.inputBytes,this.totals.peakQueuedBytes=Math.max(this.totals.peakQueuedBytes,this.queuedBytes+this.reservedBytes),e.resolve(t)}}static isSupported(){return mr.isSupported()}constructor(e){this.name=`unnamed`,this.maxConcurrency=1,this.maxMobileConcurrency=1,this.onDebug=()=>{},this.reuseWorkers=!0,this.props={},this.jobQueue=[],this.idleQueue=[],this.activeJobs=new Set,this.startingJobs=0,this.count=0,this.workers=new Set,this.queuedBytes=0,this.inFlightBytes=0,this.maxQueuedBytes=1/0,this.maxInFlightBytes=1/0,this.isDestroyed=!1,this.isClosing=!1,this.maxQueuedJobs=1/0,this.maxPendingAdmissions=128,this.priorityAgingMs=1e3,this.reservations=new Set,this.admissions=[],this.reservedBytes=0,this.totals={peakQueuedBytes:0,peakInFlightBytes:0,workersCreated:0,workerRestarts:0,completed:0,failed:0,cancelled:0},this.source=e.source,this.url=e.url,this.workerType=e.workerType,this.getUrl=e.getUrl,this.loadWorker=e.loadWorker,this.setProps(e)}close(e={}){if(this.closing)return this.closing;if(this.isDestroyed)return this.destroy();if(e.timeout!==void 0&&(!Number.isFinite(e.timeout)||e.timeout<0||e.timeout>0x7fffffff))return Promise.reject(RangeError(`Close timeout must be between 0 and 2147483647 ms`));this.isClosing=!0;let t=Error(`Worker pool is closing`);this.admissions.splice(0).forEach(e=>{e.cleanup(),e.reject(t)}),this.reservations.clear(),this.reservedBytes=0;let n,r=new Promise(e=>{this.onDrained=e}),i=e.timeout===void 0?r:Promise.race([r,new Promise(t=>{n=setTimeout(t,e.timeout)})]);return this.closing=i.then(async()=>{clearTimeout(n),await this.destroy()}),this._checkDrained(),this.closing}_checkDrained(){this.isClosing&&!this.jobQueue.length&&!this.activeJobs.size&&!this.startingJobs&&this.onDrained?.()}destroy(e=Error(`Worker pool was destroyed`)){if(this.destruction)return this.destruction;let t=[...this.workers];this.isDestroyed=!0,this.onDrained?.(),this.activeJobs.forEach(t=>t.abort(e)),this.admissions.splice(0).forEach(t=>{t.cleanup(),t.reject(e)}),this.reservations.clear(),this.reservedBytes=0;let n=this.jobQueue.splice(0);return this.queuedBytes=0,n.forEach(t=>{t.removeAbortListener(),t.onReject(e)}),this.idleQueue.splice(0).forEach(e=>{e.destroy(),this.count--}),this.isDestroyed=!0,this.destruction=Promise.all(t.map(e=>e.destroy())).then(()=>{this.workers.clear()}),this.destruction.catch(()=>void 0),this.destruction}setProps(e){for(let t of[`maxQueuedBytes`,`maxInFlightBytes`,`maxQueuedJobs`,`maxPendingAdmissions`]){let n=e[t];if(n!==void 0&&(!(n>=0)||n!==1/0&&!Number.isSafeInteger(n)))throw RangeError(`${t} must be a nonnegative safe integer or Infinity`)}if(e.priorityAgingMs!==void 0&&(!Number.isFinite(e.priorityAgingMs)||e.priorityAgingMs<=0))throw RangeError(`priorityAgingMs must be positive and finite`);this.maxQueuedJobs=e.maxQueuedJobs??this.maxQueuedJobs,this.maxPendingAdmissions=e.maxPendingAdmissions??this.maxPendingAdmissions,this.priorityAgingMs=e.priorityAgingMs??this.priorityAgingMs,this.maxQueuedBytes=e.maxQueuedBytes??this.maxQueuedBytes,this.maxInFlightBytes=e.maxInFlightBytes??this.maxInFlightBytes,this.props={...this.props,...e},e.name!==void 0&&(this.name=e.name),e.maxConcurrency!==void 0&&(this.maxConcurrency=e.maxConcurrency),e.maxMobileConcurrency!==void 0&&(this.maxMobileConcurrency=e.maxMobileConcurrency),e.reuseWorkers!==void 0&&(this.reuseWorkers=e.reuseWorkers),e.onDebug!==void 0&&(this.onDebug=e.onDebug);for(let e of[...this.jobQueue])e.inputBytes>this.maxInFlightBytes&&(this.jobQueue.splice(this.jobQueue.indexOf(e),1),this.queuedBytes-=e.inputBytes,e.removeAbortListener(),e.onReject(RangeError(`Worker job exceeds maxInFlightBytes`)));this._admit(),this._startQueuedJob(),this._checkDrained()}get requiresInputBytes(){return this.maxQueuedBytes!==1/0||this.maxInFlightBytes!==1/0}async startJob(e,t=(e,t,n)=>e.done(n),n=(e,t)=>e.error(t),r,i={}){if(i.cancellationMode!==void 0&&![`terminate`,`cooperative`].includes(i.cancellationMode))throw Error(`Invalid worker cancellation mode`);if(i.cancellationTimeout!==void 0&&(!Number.isFinite(i.cancellationTimeout)||i.cancellationTimeout<0))throw RangeError(`cancellationTimeout must be finite and nonnegative`);if(r?.aborted)throw r.reason;if(this.isDestroyed)return Promise.reject(Error(`Worker pool was destroyed`));if(this.isClosing)return Promise.reject(Error(`Worker pool is closing`));let{inputBytes:a=0,priority:o=0}=i;if(!Number.isSafeInteger(a)||a<0||!Number.isFinite(o))throw RangeError(`Invalid worker scheduling inputBytes or priority`);if(a>this.maxInFlightBytes)throw RangeError(`Worker job exceeds maxInFlightBytes`);let s=i.admission;if(s&&(!this.reservations.has(s)||s.inputBytes!==a))throw Error(`Invalid or consumed worker admission`);let c=!this.jobQueue.length&&this.activeJobs.size<this._getMaxConcurrency()&&this.inFlightBytes+a<=this.maxInFlightBytes;if(!s&&!c&&(this.jobQueue.length+this.reservations.size>=this.maxQueuedJobs||a>this.maxQueuedBytes-this.queuedBytes-this.reservedBytes))throw RangeError(`Worker queue exceeds maxQueuedBytes or maxQueuedJobs`);s&&(this.reservations.delete(s),this.reservedBytes-=s.inputBytes);let l=new Promise((s,l)=>{let u=()=>{let e=this.jobQueue.indexOf(d);e>=0&&(this.jobQueue.splice(e,1),this.queuedBytes-=d.inputBytes,this._admit(),this._startQueuedJob(),d.removeAbortListener(),l(r?.reason),this._checkDrained())},d={name:e,inputBytes:a,priority:o,queuedAt:performance.now(),sharedState:i.sharedState,cancellationMode:i.cancellationMode,cancellationTimeout:i.cancellationTimeout,onMessage:t,onError:n,onStart:s,onReject:l,signal:r,removeAbortListener:()=>r?.removeEventListener(`abort`,u)},f=this.jobQueue.findIndex(e=>e.priority<o);return this.jobQueue.splice(f<0?this.jobQueue.length:f,0,d),this.queuedBytes+=a,c||(this.totals.peakQueuedBytes=Math.max(this.totals.peakQueuedBytes,this.queuedBytes+this.reservedBytes)),r?.addEventListener(`abort`,u,{once:!0}),this});return this._startQueuedJob(),await l}async _startQueuedJob(){if(!this.jobQueue.length)return;let e=performance.now(),t;if(this.jobQueue.sort((t,n)=>n.priority+Math.floor((e-n.queuedAt)/this.priorityAgingMs)-(t.priority+Math.floor((e-t.queuedAt)/this.priorityAgingMs))),this.jobQueue[0].inputBytes>this.maxInFlightBytes-this.inFlightBytes)return;try{t=this._getAvailableWorker()}catch(e){let t=this.jobQueue.shift();t&&(this.queuedBytes-=t.inputBytes),this._admit(),t?.removeAbortListener(),t?.onReject(e),this._startQueuedJob(),this._checkDrained();return}if(!t)return;let n=this.jobQueue.shift();if(n){this.startingJobs++,this.queuedBytes-=n.inputBytes,this.inFlightBytes+=n.inputBytes,this.totals.peakInFlightBytes=Math.max(this.totals.peakInFlightBytes,this.inFlightBytes),this._admit();let e=performance.now();try{this.onDebug({message:`Starting job`,name:n.name,workerThread:t,backlog:this.jobQueue.length})}catch{}if(this.isDestroyed||t.terminated){this.startingJobs--,this.inFlightBytes-=n.inputBytes,n.removeAbortListener(),n.onReject(Error(`Worker pool was destroyed before job start`)),this.returnWorkerToQueue(t);return}let r=new ar(n.name,t);r.sharedState=n.sharedState,n.removeAbortListener();let i=()=>{n.cancellationMode===`cooperative`?r.cancel(n.signal?.reason,n.cancellationTimeout):r.abort(n.signal?.reason)};n.signal?.addEventListener(`abort`,i,{once:!0}),n.signal?.aborted&&i(),this.activeJobs.add(r),this.startingJobs--,t.ref(),t.onMessage=e=>{try{r.isRunning&&n.onMessage(r,e.type,e.payload)}catch(e){r.abort(e)}},t.onError=e=>{try{n.onError(r,e)}catch(e){r.abort(e)}},r.result.catch(()=>void 0),n.onStart(r),this._startQueuedJob();try{await r.completion}catch{}finally{n.signal?.removeEventListener(`abort`,i),this.activeJobs.delete(r),this.inFlightBytes-=n.inputBytes;let a=r.isCancelled?`cancelled`:r.failed?`failed`:`completed`;this.totals[a]++;let o={name:r.name,outcome:a,queueWaitMs:e-n.queuedAt,durationMs:performance.now()-e,workerCreationMs:t.creationTimeMs,workerStartupMs:t.startupTimeMs,postMessageMs:r.postMessageMs,executionMs:r.executionMs,inputBytes:n.inputBytes};try{this.props.onMetrics?.(o),this.props.performanceMarks&&typeof performance.measure==`function`&&performance.measure(`math.gl.worker:${r.name}`,{start:n.queuedAt,end:performance.now(),detail:o})}catch{}this._admit(),this.returnWorkerToQueue(t)}}else this.returnWorkerToQueue(t)}returnWorkerToQueue(e){e.terminated||this.isDestroyed||!this.reuseWorkers||this.count>this._getMaxConcurrency()?(e.terminated&&!this.isDestroyed&&this.totals.workerRestarts++,e.terminated||e.destroy(),e.destroy().then(()=>this.workers.delete(e)),this.count--):(e.unref(),this.idleQueue.push(e)),this.isDestroyed||this._startQueuedJob(),this._checkDrained()}_getAvailableWorker(){for(;this.idleQueue.length>0;){let e=this.idleQueue.shift();if(e&&(e.terminated||this.count>this._getMaxConcurrency()))e.terminated&&this.totals.workerRestarts++,e.destroy().then(()=>this.workers.delete(e)),this.count--;else if(e)return e}if(this.count<this._getMaxConcurrency()){this.count++;let e=`${this.name.toLowerCase()} (#${this.count} of ${this.maxConcurrency})`;try{let t=new mr({name:e,source:this.source,url:this.url,workerType:this.workerType,getUrl:this.getUrl,loadWorker:this.loadWorker});return this.totals.workersCreated++,this.workers.add(t),t}catch(e){throw this.count--,e}}return null}_getMaxConcurrency(){return rr?this.maxMobileConcurrency:this.maxConcurrency}},gr={maxQueuedJobs:1/0,maxPendingAdmissions:128,priorityAgingMs:1e3,onMetrics:()=>{},performanceMarks:!1,maxQueuedBytes:1/0,maxInFlightBytes:1/0,maxConcurrency:3,maxMobileConcurrency:1,reuseWorkers:!0,onDebug:()=>{}},_r=new WeakMap,vr=1,yr=class e{static isSupported(){return mr.isSupported()}static getWorkerFarm(t={}){return e._workerFarm=e._workerFarm||new e({}),e._workerFarm.setProps(t),e._workerFarm}constructor(e){this.workerPools=new Map,this.props={...gr},this.setProps(e),this.workerPools=new Map}destroy(e){let t=[...this.workerPools.values()];return this.workerPools.clear(),Promise.all(t.map(t=>t.destroy(e))).then(()=>void 0)}setProps(e){let t={};for(let n of Object.keys(gr))e[n]!==void 0&&(t[n]=e[n]);this.props={...this.props,...t};for(let e of this.workerPools.values())e.setProps(this._getWorkerPoolProps())}getWorkerPool(e){let{name:t,source:n,url:r,getUrl:i,loadWorker:a,workerType:o}=e,s=function(e){var t,n;let{name:r,source:i,url:a,urlKey:o,loadWorker:s,workerType:c}=e;return[r,i?`source:${i}`:``,a||o?`url:${a||o}`:``,s?`loadWorker:${t=s,(n=_r.get(t))||(n=vr++,_r.set(t,n)),n}`:``,`type:${c||`classic`}`].filter(Boolean).join(`|`)}(e),c=this.workerPools.get(s);return c||((c=new hr({name:t,source:n,url:r,getUrl:i,loadWorker:a,workerType:o})).setProps(this._getWorkerPoolProps()),this.workerPools.set(s,c)),c}_getWorkerPoolProps(){return{maxQueuedJobs:this.props.maxQueuedJobs,maxPendingAdmissions:this.props.maxPendingAdmissions,priorityAgingMs:this.props.priorityAgingMs,onMetrics:this.props.onMetrics,performanceMarks:this.props.performanceMarks,maxQueuedBytes:this.props.maxQueuedBytes,maxInFlightBytes:this.props.maxInFlightBytes,maxConcurrency:this.props.maxConcurrency,maxMobileConcurrency:this.props.maxMobileConcurrency,reuseWorkers:this.props.reuseWorkers,onDebug:this.props.onDebug}}},br=class{constructor(){this._values=[],this._settlers=[],this._closed=!1}[Symbol.asyncIterator](){return this}push(e){return this.enqueue(e)}enqueue(e){if(this._closed)throw Error(`Closed`);if(this._settlers.length>0){if(this._values.length>0)throw Error(`Illegal internal state`);let t=this._settlers.shift();e instanceof Error?t.reject(e):t.resolve({value:e})}else this._values.push(e)}close(){for(;this._settlers.length>0;)this._settlers.shift().resolve({done:!0});this._closed=!0}next(){if(this._values.length>0){let e=this._values.shift();return e instanceof Error?Promise.reject(e):Promise.resolve({done:!1,value:e})}if(this._closed){if(this._settlers.length>0)throw Error(`Illegal internal state`);return Promise.resolve({done:!0,value:void 0})}return new Promise((e,t)=>{this._settlers.push({resolve:e,reject:t})})}},xr=new Set;function Sr(e){let t=e.version===En?``:` (worker-utils@${En})`;return`${e.name}@${e.version}${t}`}function Cr(e,t={}){let n=nr?e.workerFile||`${e.id}-worker.js`:e.workerNode||`${e.id}-worker-node.js`,r=wr(e,t),i=t._workerType||t?.core?._workerType;if(!r&&i===`test`){if(nr)r=`modules/${e.module}/dist/${n}`;else{let t=e.module===`tasks`&&e.workerNode?.startsWith(`worker-utils/`)?`worker-utils/workers`:`workers`,n=e.workerSourceNode||`${t}/${e.id}-worker-node.ts`;r=`modules/${e.module}/src/${n}`}}return r||null}function wr(e,t={}){return(t[e.id]||{}).workerUrl||(e.id===`compression`?t.workerUrl:null)||null}function Tr(e,t={}){let n=Cr(e,t),r=typeof e.worker==`string`?e.worker:null,i=n||r||Er(e,!0);return er(i),i}function Er(e,t=!1){let n=nr?e.workerFile||`${e.id}-worker.js`:e.workerNode||`${e.id}-worker-node.js`,r=e.version;r===`latest`&&(r=Tn);let i=r?`@${r}`:``,a=`https://unpkg.com/${e.packageName||`@loaders.gl/${e.module}`}${i}/dist/${n}`;return t&&function(e,t){if(e.version!==`latest`)return;let n=`${e.module}:${e.id}`;xr.has(n)||(xr.add(n),console.warn(`loaders.gl: ${e.name} loader worker version is "latest" because __VERSION__ was not injected. Fetching ${t} from CDN.`))}(e,a),a}function ei(){let e=typeof globalThis.crossOriginIsolated==`boolean`?globalThis.crossOriginIsolated:void 0,t={workers:mr.isSupported(),sharedMemory:!1,crossOriginIsolated:e};if(nr&&e!==!0)t.sharedMemoryUnavailableReason=`cross-origin-isolation`;else if(typeof SharedArrayBuffer>`u`||typeof Atomics>`u`||typeof structuredClone!=`function`)t.sharedMemoryUnavailableReason=`unsupported`;else try{let e=new SharedArrayBuffer(4),n=structuredClone(e);Atomics.store(new Int32Array(e),0,17),t.sharedMemory=Atomics.load(new Int32Array(n),0)===17,t.sharedMemory||(t.sharedMemoryUnavailableReason=`blocked`)}catch{t.sharedMemoryUnavailableReason=`blocked`}return t}var ti=class{constructor(e){if(typeof SharedArrayBuffer>`u`||!(e instanceof SharedArrayBuffer)||e.byteLength!==16)throw Error(`Expected a 16-byte shared worker control buffer`);this.buffer=e,this.values=new Int32Array(e)}get snapshot(){return{cancelled:Atomics.load(this.values,0)!==0,completed:Atomics.load(this.values,1),total:Atomics.load(this.values,2),revision:Atomics.load(this.values,3)}}cancel(){Atomics.store(this.values,0,1),Atomics.add(this.values,3,1),Atomics.notify(this.values,0)}throwIfCancelled(){if(Atomics.load(this.values,0)!==0){let e=Error(`Shared worker task was cancelled`);throw e.name=`AbortError`,e}}setProgress(e,t=-1){if(!Number.isInteger(e)||e<0||e>0x7fffffff||!Number.isInteger(t)||t<-1||t>0x7fffffff)throw RangeError(`Shared progress requires nonnegative int32 counts (or total -1)`);Atomics.store(this.values,1,e),Atomics.store(this.values,2,t),Atomics.add(this.values,3,1)}};function ni(e){if(e.sharedState===void 0&&e.cancellationMode===`cooperative`){let t=function(){if(!ei().sharedMemory)return null;let e=new ti(new SharedArrayBuffer(16));return e.setProgress(0),e}();return t?{...e,sharedState:t.buffer}:e}if(e.sharedState){if(!ei().sharedMemory)throw Error(`Shared worker memory is unavailable`);new ti(e.sharedState).throwIfCancelled()}return e}function ri(e){let t=new Set,n=0;function r(e){if(e&&typeof e==`object`&&!t.has(e)){if(t.add(e),ArrayBuffer.isView(e))r(e.buffer);else if(e instanceof ArrayBuffer||typeof SharedArrayBuffer<`u`&&e instanceof SharedArrayBuffer)n+=e.byteLength;else if(e instanceof Map)for(let[t,n]of e)r(t),r(n);else if(e instanceof Set)for(let t of e)r(t);else for(let t of Object.keys(e))r(e[t])}}return r(e),n}function ii(e){if(e!==void 0&&e!==`copy`&&e!==`transfer`)throw Error(`Invalid worker output ownership`)}async function ai(e,t,n={},r={},i={}){if(ii(n.outputOwnership),n.inputOwnership!==void 0&&![`copy`,`transfer`,`share`].includes(n.inputOwnership))throw Error(`Invalid worker input ownership`);n=ni(n),ci(n.signal),hi(n,[t,mi(n),i]);let a=Sr(e),o=n.workerPool??yr.getWorkerFarm(n).getWorkerPool(di(e,n,a)),s=n.jobName||e.name,c=await o.startJob(s,fi.bind(null,r,n),void 0,n.signal,{inputBytes:ri([t,gi(n),i]),priority:n.priority,admission:n.admission,sharedState:n.sharedState?new ti(n.sharedState):void 0,cancellationMode:n.cancellationMode,cancellationTimeout:n.cancellationTimeout});try{n.signal?.aborted&&!c.isCancelled&&c.abort(li(n.signal));let e=fr(mi(n)),r=fr(i);return c.isRunning&&c.postMessage(`process`,{input:t,options:e,context:r},n.inputOwnership===`copy`||n.inputOwnership===`share`?[]:void 0),(await c.result).result}catch(e){throw c.isCancelled||c.abort(e),e}}function oi(e,t,n={},r={},i={}){if(ii(n.outputOwnership),n.inputOwnership!==void 0&&![`copy`,`transfer`,`share`].includes(n.inputOwnership))throw Error(`Invalid worker input ownership`);return si(e,t,n,r,i)}async function*si(e,t,n,r,i){n=ni(n),ci(n.signal);let a=Sr(e),o=n.workerPool??yr.getWorkerFarm(n).getWorkerPool(di(e,n,a));hi(n,[mi(n),i]);let s=ri([gi(n),i]),c=n.inputBytes??s;if(o.requiresInputBytes&&n.inputBytes===void 0)throw Error(`Byte-bounded batch sessions require inputBytes`);if(!Number.isSafeInteger(c)||c<s)throw RangeError(`Batch inputBytes must cover options and context buffers`);let l=new br,u=function(e){return Symbol.asyncIterator in e?e[Symbol.asyncIterator]():(async function*(){yield*e})()}(t),d=!1,f=!1,p=!1,m=Promise.resolve(),h=Error(`Worker batch job failed`),g=()=>{!f&&!p&&(p=!0,function(e){try{Promise.resolve(e.return?.()).catch(()=>void 0)}catch{}}(u))},_=()=>{d||(d=!0,l.close())},v=e=>{d||(d=!0,l.enqueue(h),l.close())},y=await o.startJob(n.jobName||e.name,(e,t,i)=>{if(!(e.isCancelled&&t!==`done`&&t!==`error`))switch(t){case`progress`:pi(e,n,i);break;case`input-request`:m=m.then(async()=>{if(!e.isRunning)return;let t=await u.next();if(e.isRunning){if(t.done)f=!0,e.postMessage(`input-done`,{});else{if(hi(n,t.value),n.inputBytes!==void 0&&ri(t.value)+s>c)throw RangeError(`Worker batch exceeds reserved inputBytes`);e.postMessage(`input-batch`,{input:t.value},n.inputOwnership===`copy`||n.inputOwnership===`share`?[]:void 0)}}}).catch(t=>{e.isCancelled||e.abort(t)});break;case`output-batch`:l.push(i.result);break;case`done`:e.done(i),_();break;case`error`:{let t=Error(i.error||`Worker batch processing failed`);t.name=i.errorName||`Error`,e.error(t),v(t);break}case`process`:fi(r,n,e,t,i);break;default:{let n=Error(`Unexpected worker batch message: ${t}`);e.error(n),v(n)}}},void 0,n.signal,{inputBytes:c,priority:n.priority,admission:n.admission,sharedState:n.sharedState?new ti(n.sharedState):void 0,cancellationMode:n.cancellationMode,cancellationTimeout:n.cancellationTimeout}).catch(e=>{throw g(),e});y.result.catch(e=>{v(e),g()});try{let e=mi(n);y.isRunning&&y.postMessage(`process-in-batches`,{options:fr(e),context:fr(i)},n.inputOwnership===`copy`||n.inputOwnership===`share`?[]:void 0);try{for await(let e of l)yield e,y.isRunning&&y.postMessage(`output-ack`,{})}catch(e){throw e===h&&await y.result,e}await y.result}finally{y.isRunning&&!y.isCancelled&&y.abort(ui(`Worker batch iterator was closed`)),g()}}function ci(e){if(e?.aborted)throw li(e)}function li(e){return e?e.reason:ui(`Worker job was aborted`)}function ui(e){let t=Error(e);return t.name=`AbortError`,t}function di(e,t,n){if(t.source)return{name:n,source:t.source,workerType:t.workerType};let r=Cr(e,t);return r?{name:n,url:r,workerType:t.workerType}:nr&&e.loadWorker?{name:n,workerType:t.workerType,loadWorker:e.loadWorker,getUrl:()=>Tr(e,t),urlKey:Er(e)}:{name:n,url:Tr(e,t),workerType:t.workerType}}async function fi(e,t,n,r,i){if(!(n.isCancelled&&r!==`done`&&r!==`error`))switch(r){case`progress`:pi(n,t,i);break;case`done`:n.done(i);break;case`error`:let a=Error(i.error);a.name=i.errorName||`Error`,n.error(a);break;case`process`:let{id:o,input:s,options:c}=i;try{if(!e.process){n.postMessage(`error`,{id:o,error:`Worker not set up to process on main thread`});return}let r=await e.process(s,{...c,signal:t.signal,onProgress:t.onProgress},void 0,i.context||{});n.postMessage(`done`,{id:o,result:r})}catch(e){let t=e instanceof Error?e.message:`unknown error`;n.postMessage(`error`,{id:o,error:t})}break;default:console.warn(`process-on-worker: unknown message ${r}`)}}function pi(e,t,n){if(e.isRunning&&!e.isCancelled&&n.progress)try{t.onProgress?.(n.progress)}catch(t){e.abort(t)}}function mi(e){let{signal:t,onProgress:n,onMetrics:r,workerPool:i,admission:a,workerType:o,...s}=e;return s}function hi(e,t){if(e.inputOwnership===`share`&&ur(t).length)throw Error(`Share ownership requires SharedArrayBuffer storage; ordinary transferables are not allowed`)}function gi(e){let{sharedState:t,...n}=mi(e);return n}var _i=new WeakMap,vi=new WeakSet,yi=class extends Error{},bi=class{constructor(e){this.options=e,this.nextId=1,this.pending=new Map,this.incoming=new Map}request(e,t,n,r=[]){if(this.failure)return Promise.reject(this.failure.reason);if(n?.aborted)return Promise.reject(n.reason);let i=this.nextId++;return new Promise((a,o)=>{let s=()=>{let e=this.pending.get(i);e&&(this.pending.delete(i),e.cleanup(),o(n?.reason),this.send({source:`math.gl/tasks`,kind:`cancel`,id:i}))};this.pending.set(i,{resolve:a,reject:o,cleanup:()=>n?.removeEventListener(`abort`,s)}),n?.addEventListener(`abort`,s,{once:!0}),this.send({source:`math.gl/tasks`,kind:`request`,id:i,operation:e,value:t},r)})}emit(e,t,n=[]){if(this.failure)throw this.failure.reason;this.send({source:`math.gl/tasks`,kind:`event`,id:0,operation:e,value:t},n)}receive(e){if(!(this.failure||e?.source!==`math.gl/tasks`)){if(e.kind===`failure`){let t=Error(e.error?.message??`Task channel failed`);this.close(t),this.options.onFailure?.(t)}else if(e.kind===`result`||e.kind===`error`){let t=this.pending.get(e.id);if(!t)return;if(this.pending.delete(e.id),t.cleanup(),e.kind===`result`)t.resolve(e.value);else{let n=new yi(e.error?.message??`Task request failed`);n.name=e.error?.name??`Error`,t.reject(n)}}else if(e.kind===`cancel`)this.incoming.get(e.id)?.abort(new DOMException(`Task request cancelled`,`AbortError`));else if(e.kind===`event`)try{this.options.handleEvent?.(e.operation,e.value)}catch(e){this.fail(e)}else if(e.kind===`request`){if(this.incoming.has(e.id)){this.fail(Error(`Duplicate task request identifier`));return}let t=new AbortController;this.incoming.set(e.id,t),Promise.resolve().then(()=>(t.signal.throwIfAborted(),this.options.handleRequest(e.operation,e.value,t.signal))).then(n=>{!t.signal.aborted&&!this.failure&&this.send({source:`math.gl/tasks`,kind:`result`,id:e.id,value:n},this.options.getResultTransferList?.(n,e.value))}).catch(n=>{!t.signal.aborted&&!this.failure&&this.send({source:`math.gl/tasks`,kind:`error`,id:e.id,error:{name:n instanceof Error?n.name:`Error`,message:n instanceof Error?n.message:String(n)}})}).finally(()=>this.incoming.delete(e.id))}}}close(e=Error(`Task channel closed`)){if(!this.failure){this.failure={reason:e};for(let t of this.pending.values())t.cleanup(),t.reject(e);this.pending.clear();for(let t of this.incoming.values())t.abort(e);this.incoming.clear()}}send(e,t=[]){if(!this.failure)try{this.options.send(e,t)}catch(e){this.fail(e)}}fail(e){if(!this.failure){this.close(e);try{this.options.send({source:`math.gl/tasks`,kind:`failure`,id:0,error:{name:e instanceof Error?e.name:`Error`,message:e instanceof Error?e.message:String(e)}},[])}catch{}this.options.onFailure?.(e)}}};function xi(e){if(!e||typeof e!=`object`||Object.getPrototypeOf(e)!==Object.prototype)throw TypeError(`Task payloads must be plain objects with named fields`)}function Si(e,t=`copy`){if(xi(e),![`copy`,`transfer`,`share`].includes(t))throw TypeError(`Invalid input ownership`);let n=ur(e);if(t===`share`&&n.length)throw TypeError(`Share requires shared storage`);return structuredClone(e,{transfer:t===`transfer`?n:[]})}function Ci(e,t={}){let n=t.signal??new AbortController().signal;return{state:e,signal:n,requestHost:async(e,r,i)=>{if(n.throwIfAborted(),!t.requestHost)throw Error(`No host request handler configured`);return t.requestHost(e,r,i)},emitHost:(e,r)=>{n.throwIfAborted(),t.emitHost?.(e,r)},throwIfAborted:()=>{n.throwIfAborted(),t.throwIfAborted?.()},reportProgress:e=>t.reportProgress?.({...e,phase:e.phase??`process`,unit:e.unit??`items`})}}var wi=class{constructor(e){this.task=e,this.initialized=!1}async initialize(e,t={}){if(this.initialized)throw Error(`Task is already initialized`);return xi(e),await function(e,t){if(!e.preload)return Promise.resolve();let n=_i.get(e);return n||(n=Promise.resolve().then(()=>e.preload()).then(()=>{vi.add(e)}),_i.set(e,n),n.catch(()=>_i.delete(e))),function(e,t){return t?new Promise((n,r)=>{let i=()=>{t.removeEventListener(`abort`,i),r(t.reason)};t.addEventListener(`abort`,i,{once:!0}),t.aborted&&i(),e.then(e=>{t.removeEventListener(`abort`,i),n(e)},e=>{t.removeEventListener(`abort`,i),r(e)})}):e}(n,t)}(this.task,t.signal),t.signal?.throwIfAborted(),this.state=await this.task.initialize?.(e,Ci(void 0,t)),this.initialized=!0,{}}async destroy(){if(this.initialized){this.initialized=!1;let e=this.state;this.state=void 0,this.task.initialize&&await this.task.destroy?.(e)}return{}}async process(e,t,n={}){if(!this.initialized)throw Error(`Task is not initialized`);if(!this.task.process)throw Error(`Task has no atomic processor`);xi(e);let r=await this.task.process(e,t,Ci(this.state,n));return xi(r),r}async*stream(e,t,n={}){if(!this.initialized)throw Error(`Task is not initialized`);if(!this.task.processInBatches)throw Error(`Task has no streaming processor`);for await(let r of this.task.processInBatches(e,t,Ci(this.state,n)))xi(r),yield r}};function Ti(e){return{signal:e.signal,reportProgress:t=>e.onProgress?.(t)}}function Ei(e,t,n={}){if(e.preload&&!vi.has(e))throw Error(`Preload task on the main thread before runTaskSync`);if(`execution`in n)throw TypeError(`runTaskSync always runs on the calling thread`);if(!e.process)throw TypeError(`Task has no atomic processor`);for(let t of[e.initialize,e.process,e.destroy])if(t&&Object.prototype.toString.call(t)===`[object AsyncFunction]`)throw TypeError(`runTaskSync requires synchronous lifecycle hooks`);if(n.outputOwnership&&![`copy`,`transfer`].includes(n.outputOwnership))throw TypeError(`Invalid output ownership`);let r=Ci(void 0,Ti(n));r.throwIfAborted();let i=n.options??{};if(n.inputOwnership===`transfer`){let e=new Set(ur(i));if(ur(t).some(t=>e.has(t)))throw Error(`Transferred input aliases reusable options; use inputOwnership: copy`)}let a=Si(i),o=Si(n.initialization??{},n.initializationOwnership),s=!1,c,l=!1,u;try{let i=e.initialize?.(o,r);if(ea(i))throw Promise.resolve(i).then(t=>e.destroy?.(t)).catch(()=>{}),TypeError(`runTaskSync initialize returned a promise`);r.state=i,s=!0,r.throwIfAborted();let c=Si(t,n.inputOwnership),l=e.process(c,a,r);if(ea(l))throw s=!1,Promise.resolve(l).catch(()=>{}).then(()=>{if(e.initialize)return e.destroy?.(r.state)}).catch(()=>{}),TypeError(`runTaskSync process returned a promise`);xi(l),r.throwIfAborted(),u=Si(l,n.outputOwnership??`transfer`)}catch(e){l=!0,c=e}finally{if(s&&e.initialize)try{let t=e.destroy?.(r.state);if(ea(t))throw Promise.resolve(t).catch(()=>{}),TypeError(`runTaskSync destroy returned a promise`)}catch(e){throw l?AggregateError([c,e],`Task processing and destruction failed`):e}}if(l)throw c;return u}function ea(e){return!(!e||typeof e!=`object`&&typeof e!=`function`||typeof e.then!=`function`)}var ta=class{constructor(e){if(this.maxConcurrency=e,this.pending=[],this.active=0,this.exclusive=!1,this.closed=!1,this.idleWaiters=new Set,!Number.isSafeInteger(e)||e<1)throw RangeError(`maxConcurrency must be a positive safe integer`)}run(e,t,n){return this.closed?Promise.reject(Error(`Task operation queue is closed`)):e!==`parallel`&&e!==`exclusive`?Promise.reject(TypeError(`Invalid operation mode`)):n?.aborted?Promise.reject(n.reason):new Promise((r,i)=>{let a=()=>{let e=this.pending.indexOf(o);e>=0&&(this.pending.splice(e,1),o.cancel(n?.reason),this.pump())},o={mode:e,cancel:e=>{n?.removeEventListener(`abort`,a),i(e)},start:()=>{n?.removeEventListener(`abort`,a),this.active++,e===`exclusive`&&(this.exclusive=!0),Promise.resolve().then(()=>(n?.throwIfAborted(),t())).then(r,i).finally(()=>{this.active--,e===`exclusive`&&(this.exclusive=!1),this.pump()})}};this.pending.push(o),n?.addEventListener(`abort`,a,{once:!0}),n?.aborted?a():this.pump()})}cancelPending(e){this.closed=!0;for(let t of this.pending.splice(0))t.cancel(e);this.pump()}close(){return this.closed=!0,this.whenIdle()}whenIdle(){return!this.active&&!this.pending.length?Promise.resolve():new Promise(e=>this.idleWaiters.add(e))}pump(){for(;!this.exclusive&&this.pending.length&&this.active<this.maxConcurrency;){let e=this.pending[0];if(e.mode===`exclusive`&&this.active||(this.pending.shift(),e.start(),e.mode===`exclusive`))break}if(!this.active&&!this.pending.length){for(let e of this.idleWaiters)e();this.idleWaiters.clear()}}},na=class{constructor(e,t,n){this.thread=new mr({name:e,url:t.url?.toString(),loadWorker:t.create,workerType:`module`}),this.channel=new bi({...n,send:(e,t)=>this.thread.postMessage({source:`loaders.gl/tasks`,type:`task-channel`,payload:e},t)}),this.thread.onMessage=e=>{e?.type===`task-channel`&&this.channel.receive(e.payload)},this.thread.onError=e=>{this.channel.close(e),n.onFailure?.(e)}}async destroy(e){this.channel.close(e),await this.thread.destroy()}},ra=class{constructor(e,t,n,r){this.task=e,this.release=t,this.initializationControls=n,this.lease=r,this.nextProgressId=1,this.progressCallbacks=new Map,this.callbackFailures=new Map,this.closed=!1,this.finalized=!1,this.streams=new Set,this.invalid=!1,this.controller=new AbortController;let i=n;this.runtime=new wi(e);let a=i.operationConcurrency??1,o=e.concurrency?.maxConcurrency??1;if(!Number.isSafeInteger(o)||o<1||!Number.isSafeInteger(a)||a<1||a>o)throw RangeError(`Task concurrency must be between 1 and the task maximum`);this.operationQueue=new ta(a),this.concurrent=a>1;let s=i.execution??`auto`;if(![`auto`,`main-thread`,`worker`].includes(s))throw TypeError(`Invalid execution mode`);if(s===`worker`&&!e.worker)throw Error(`Task has no worker`);if(s!==`main-thread`&&e.worker){let t=e.worker;if(!!t.url==!!t.create)throw Error(`Supply exactly one worker URL or factory`);if(this.concurrent||i.onRequest||i.onEvent){this.workerChannel=new na(e.id,t,{handleRequest:async(e,t,n)=>{if(e===`task:next-input`){if(!this.channelInputs)throw Error(`No active task stream`);return this.channelInputs.next()}if(!i.onRequest)throw Error(`No host request handler configured`);if(e!==`task:host-request`)throw Error(`Unknown host request`);return i.onRequest(t.operation,t.payload,n)},getResultTransferList:(e,t)=>t.outputOwnership===`transfer`?ur(e):[],handleEvent:(e,t)=>{let{id:n}=t;try{e===`task:progress`?(this.progressCallbacks.get(t.id)??this.streamProgress)?.(t.progress):e===`task:host-event`&&i.onEvent?.(t.operation,t.payload)}catch(e){!this.progressCallbacks.has(n)&&this.streamProgressId!==n||this.callbackFailures.has(n)||this.callbackFailures.set(n,{reason:e})}},onFailure:e=>{this.invalid=!0,this.operationQueue.cancelPending(e),this.controller.abort(e)}});return}this.pool=r?.take()??new hr({name:e.id,url:t.url?.toString(),loadWorker:t.create,workerType:`module`,maxConcurrency:1,maxMobileConcurrency:1}),this.descriptor={id:e.id,name:e.id,module:`tasks`,version:`prototype`,options:{},worker:t.url?.toString()??!0,loadWorker:t.create,workerInBatches:t.capabilities.streaming}}}async initialize(e,t){try{xi(e),await this.enqueue(()=>this.invoke(`initialize`,e,{},t))}catch(e){throw await this.terminate(e),e}}runTask(e,...t){if(this.invalid)return Promise.reject(Error(`Initialized task is invalid; initialize a new instance`));if(this.closed)return Promise.reject(Error(`Initialized task is closed`));let n=t[0]?.timeout;if(n!==void 0&&(!Number.isSafeInteger(n)||n<0||n>0xffffffff))return Promise.reject(RangeError(`Invalid task timeout`));let r=n===void 0?void 0:AbortSignal.timeout(n),i=r&&t[0]?.signal?AbortSignal.any([r,t[0].signal]):r??t[0]?.signal,a={...t[0],signal:i},o=this.task.concurrency?.getSchedulingMode?.(e)??`exclusive`;return this.operationQueue.run(o,async()=>{i?.throwIfAborted(),this.checkCapability(`atomic`);let n=()=>{this.concurrent&&(this.invalid=!0,this.operationQueue.cancelPending(i?.reason),this.controller.abort(i?.reason))};i?.addEventListener(`abort`,n,{once:!0});try{return await this.invoke(`process`,e,t[0]?.options??{},a)}finally{i?.removeEventListener(`abort`,n)}},i)}runTasks(e,...t){return this.serialStream(async function*(n){n.checkCapability(`atomic`);for await(let r of oa(e,n.controls(t[0]).signal))yield await n.invoke(`process`,r,t[0]?.options??{},t[0])},t[0]?.signal)}runTaskInBatches(e,...t){return this.serialStream(async function*(n){n.checkCapability(`streaming`);let r=n.controls(t[0]),i=Si(t[0]?.options??{});async function*a(){for await(let n of oa(e,r.signal))r.signal?.throwIfAborted(),sa(n,t[0]?.options??{},r.inputOwnership),yield Si(n,r.inputOwnership)}let o=!1;try{if(n.workerChannel){n.channelInputs=a()[Symbol.asyncIterator](),n.streamProgress=r.onProgress;try{for(await n.invoke(`stream-open`,{},i,r);;){let e=await n.invoke(`stream-next`,{},{},r);if(e.done)break;yield e.value}}finally{try{n.invalid||await n.invoke(`stream-close`,{},{},r)}finally{await n.channelInputs.return?.(),n.channelInputs=void 0,n.streamProgress=void 0,n.streamProgressId!==void 0&&n.callbackFailures.delete(n.streamProgressId),n.streamProgressId=void 0}}}else if(n.pool)await n.invoke(`stream-options`,{},i,r),yield*oi(n.descriptor,a(),{...n.workerOptions(r),inputOwnership:`transfer`,workerInBatches:!0});else for await(let e of n.runtime.stream(a(),i,n.runtimeContext(r)))r.signal?.throwIfAborted(),yield Si(e,r.outputOwnership??`transfer`);o=!0}catch(e){throw n.workerChannel&&(n.invalid=!0,n.operationQueue.cancelPending(e),n.controller.abort(e),await n.workerChannel.destroy(e)),n.pool&&(n.invalid=!0,await n.pool.destroy(e)),e}finally{if(n.pool&&!o&&(n.invalid=!0),n.workerChannel&&!o&&!n.invalid){let e=Error(`Worker stream ended before completion`);n.invalid=!0,n.operationQueue.cancelPending(e),n.controller.abort(e),await n.workerChannel.destroy(e)}}},t[0]?.signal)}get state(){return this.invalid?`invalid`:this.finalized?`closed`:this.closed?`closing`:`ready`}close(){return this.closing||=(this.closed=!0,(async()=>{try{await this.operationQueue.close(),this.invalid?!this.pool&&!this.workerChannel&&await this.runtime.destroy():(await this.invoke(`destroy`,{},{}),this.pool&&this.lease&&!this.invalid&&!this.initializationControls.signal?.aborted&&this.lease.returnPool(this.pool)&&(this.pool=void 0))}finally{try{await this.pool?.destroy(),await this.workerChannel?.destroy()}finally{this.finalized=!0,this.release()}}})()),this.closing}async terminate(e=Error(`Task terminated`)){this.operationQueue.cancelPending(e),this.controller.abort(e),this.workerChannel&&(this.invalid=!0,await this.workerChannel.destroy(e)),this.pool&&(this.invalid=!0,await this.pool.destroy(e)),await Promise.allSettled([...this.streams].map(e=>e())),await this.close()}checkCapability(e){if(this.pool||this.workerChannel?!this.task.worker?.capabilities[e]:!(e===`atomic`?this.task.process:this.task.processInBatches))throw Error(`Task has no ${e} processor for this execution route`)}controls(e={}){if(e.outputOwnership&&![`copy`,`transfer`].includes(e.outputOwnership))throw TypeError(`Invalid output ownership`);return{...e,signal:e.signal?AbortSignal.any([e.signal,this.controller.signal]):this.controller.signal}}workerOptions(e){return{workerPool:this.pool,workerType:`module`,inputOwnership:e.inputOwnership??`copy`,outputOwnership:e.outputOwnership??`transfer`,signal:e.signal,onProgress:e.onProgress,cancellationMode:`terminate`}}async invoke(e,t,n,r={}){if(this.invalid)throw Error(`Initialized task is invalid; initialize a new instance`);let i=e===`destroy`?{}:this.controls(r);i.signal?.throwIfAborted(),xi(t),sa(t,n,i.inputOwnership);let a=Si(n);if(this.workerChannel){let n=this.nextProgressId++,r={input:Si(t,i.inputOwnership),options:a,outputOwnership:i.outputOwnership??`transfer`,progressId:n},o;e===`stream-open`&&(this.streamProgressId=n),this.progressCallbacks.set(n,i.onProgress);try{let t=await this.workerChannel.channel.request(e,r,i.signal,ur(r));if(o=this.callbackFailures.get(n)??(e.startsWith(`stream-`)&&this.streamProgressId!==void 0?this.callbackFailures.get(this.streamProgressId):void 0))throw o.reason;return t}catch(t){throw e===`process`&&!i.signal?.aborted&&(t instanceof yi||o)||(this.invalid=!0,this.operationQueue.cancelPending(t),this.controller.abort(t),await this.workerChannel.destroy(t)),t}finally{this.progressCallbacks.delete(n),this.streamProgressId!==n&&this.callbackFailures.delete(n)}}if(this.pool)try{return await ai(this.descriptor,{operation:e,input:Si(t,i.inputOwnership),options:a},this.workerOptions({...i,inputOwnership:`transfer`}))}catch(e){throw this.invalid=!0,await this.pool.destroy(e),e}if(e===`destroy`)return this.runtime.destroy();let o=Si(t,i.inputOwnership),s=this.runtimeContext(i);if(e===`initialize`){let e=await this.runtime.initialize(o,s);return i.signal?.throwIfAborted(),e}let c=await this.runtime.process(o,a,s);return i.signal?.throwIfAborted(),Si(c,i.outputOwnership??`transfer`)}runtimeContext(e){return{...Ti(e),requestHost:async(t,n,r={})=>{let i=e.signal??this.controller.signal;i.throwIfAborted();let a=this.initializationControls.onRequest;if(!a)throw Error(`No host request handler configured`);let o=await a(t,Si(n,r.inputOwnership),i);return i.throwIfAborted(),structuredClone(o,{transfer:r.outputOwnership===`transfer`?ur(o):[]})},emitHost:(e,t)=>this.initializationControls.onEvent?.(e,structuredClone(t))}}enqueue(e){return this.closed?Promise.reject(Error(`Initialized task is closed`)):this.operationQueue.run(`exclusive`,e)}serialStream(e,t){let n=new AbortController,r=AbortSignal.any([n.signal,this.controller.signal,t].filter(e=>!!e)),i=!1,a=this.acquireStream(e,r,()=>{i=!0}),o=()=>{i||n.abort(Error(`Stream returned before execution`))};return{[Symbol.asyncIterator](){return this},next:()=>a.next(),return:async()=>(o(),a.return(void 0)),throw:async e=>(o(),a.throw(e))}}async*acquireStream(e,t,n){if(this.closed)throw Error(`Initialized task is closed`);let r,i=new Promise(e=>{r=e}),a,o=new Promise(e=>{a=e}),s=this.operationQueue.run(`exclusive`,async()=>{r(),await o},t);if(await Promise.race([i,s]),t.aborted)throw a(),t.reason;n();let c=e(this)[Symbol.asyncIterator](),l,u=()=>l??=(async()=>{try{await c.return?.()}finally{this.streams.delete(u),a()}})();this.streams.add(u);try{for(;;){this.controller.signal.throwIfAborted();let e=await c.next();if(e.done)return;yield e.value}}finally{await u()}}},ia=class{constructor(e={}){if(this.idleWorkers=[],this.active=new Set,this.count=0,this.waiters=[],this.closed=!1,this.initializing=new Set,this.iterations=new Set,this.workerIdleTimeoutMs=e.workerIdleTimeoutMs??0,!Number.isSafeInteger(this.workerIdleTimeoutMs)||this.workerIdleTimeoutMs<0||this.workerIdleTimeoutMs>0x7fffffff)throw RangeError(`Invalid worker idle timeout`);if(this.maxConcurrency=e.maxConcurrency??1,!Number.isSafeInteger(this.maxConcurrency)||this.maxConcurrency<1)throw RangeError(`maxConcurrency must be a positive safe integer`)}runTaskSync(e,t,...n){if(this.closed)throw Error(`Task runner is closed`);if(this.count>=this.maxConcurrency)throw Error(`Task runner has no synchronous capacity`);this.count++;try{return Ei(e,t,n[0])}finally{let e=this.waiters.shift();e?e.resolve():this.count--}}initializeTask(e,t,n={}){let r=this.open(e,t,n);return this.initializing.add(r),r.then(()=>this.initializing.delete(r),()=>this.initializing.delete(r)),r}async runTask(e,t,...n){let r=n[0]??{},i=await this.initializeTask(e,r.initialization??{},{...r,inputOwnership:r.initializationOwnership??`copy`});return aa(i,()=>i.runTask(t,r))}async*runTasks(e,t,...n){let r=n[0]??{};if(this.closed)throw Error(`Task runner is closed`);if(r.initializationOwnership===`transfer`)throw TypeError(`runTasks initialization is a reusable template; use copy or share`);let i=r.concurrency??1;if(!Number.isSafeInteger(i)||i<1||i>this.maxConcurrency)throw RangeError(`concurrency must be between 1 and maxConcurrency`);let a=[],o=new Set,s=[],c=new AbortController;this.iterations.add(c);let l=r.signal?AbortSignal.any([r.signal,c.signal]):c.signal,u=oa(t,l)[Symbol.asyncIterator](),d=!1,f;try{for(;!d||s.length;){l.throwIfAborted(),!d&&!f&&s.length<i&&(f=u.next().then(e=>({kind:`input`,next:e})));let t=await Promise.race([...s.length?[s[0]]:[],...f?[f]:[]]);if(t.kind===`result`){if(s.shift(),o.delete(t.handle),t.failed)throw t.error;yield t.value;continue}if(f=void 0,t.next.done){d=!0;continue}let n=a.find(e=>!o.has(e));if(!n&&(a.length===0||this.count<this.maxConcurrency)&&(n=await this.initializeTask(e,Si(r.initialization??{},r.initializationOwnership),{...r,signal:l,inputOwnership:r.initializationOwnership??`copy`}),a.push(n)),!n){let e=await s.shift();if(o.delete(e.handle),e.failed)throw e.error;yield e.value,n=e.handle}o.add(n);let c=n;s.push(n.runTask(t.next.value,{...r,signal:l}).then(e=>({kind:`result`,handle:c,value:e}),e=>({kind:`result`,handle:c,failed:!0,error:e})))}}finally{this.iterations.delete(c),c.abort(Error(`Task iteration closed`));try{f&&await f.catch(()=>{}),d||await u.return?.()}finally{await Promise.all(s),await Promise.all(a.map(e=>e.close()))}}}async*runTaskInBatches(e,t,...n){let r=n[0]??{},i=await this.initializeTask(e,r.initialization??{},{...r,inputOwnership:r.initializationOwnership??`copy`});try{yield*i.runTaskInBatches(t,r)}finally{await i.close()}}close(){if(!this.closing){this.closed=!0;for(let e of this.waiters.splice(0))e.reject(Error(`Task runner is closed`));this.closing=(async()=>{let e=await Promise.allSettled(this.idleWorkers.splice(0).map(e=>(clearTimeout(e.timer),e.pool.destroy())));await Promise.allSettled(this.initializing);let t=await Promise.allSettled([...this.active].map(e=>e.close())),n=[...e,...t].find(e=>e.status===`rejected`);if(n?.status===`rejected`)throw n.reason})()}return this.closing}async terminate(e=Error(`Task runner terminated`)){for(let t of this.iterations)t.abort(e);let t=this.close();await Promise.allSettled([...this.active].map(t=>t.terminate(e))),await t}takeIdle(e){return clearTimeout(e.timer),this.idleWorkers.splice(this.idleWorkers.indexOf(e),1),e.pool}leaseWorker(e,t){let n=e.worker,r=this.workerIdleTimeoutMs&&n?.reuseVersion&&n.url&&t.execution!==`main-thread`&&!t.onRequest&&!t.onEvent&&(t.operationConcurrency??1)===1?JSON.stringify([e.id,n.url.toString(),n.reuseVersion]):null,i=this.idleWorkers.find(e=>e.key===r);if(!i&&this.idleWorkers.length+this.count>this.maxConcurrency&&this.takeIdle(this.idleWorkers[0]).destroy(),r)return{take:()=>i&&this.takeIdle(i),returnPool:e=>{if(this.closed)return!1;let t={key:r,pool:e,timer:setTimeout(()=>{this.takeIdle(t).destroy()},this.workerIdleTimeoutMs)};return t.timer.unref?.(),this.idleWorkers.push(t),!0}}}async open(e,t,n){if(this.closed)throw Error(`Task runner is closed`);n.signal?.throwIfAborted(),this.count>=this.maxConcurrency?await new Promise((e,t)=>{let r={resolve:()=>{a(),e()},reject:e=>{a(),t(e)}},i=()=>{this.waiters=this.waiters.filter(e=>e!==r),r.reject(n.signal?.reason)},a=()=>n.signal?.removeEventListener(`abort`,i);this.waiters.push(r),n.signal?.addEventListener(`abort`,i,{once:!0}),n.signal?.aborted&&i()}):this.count++;let r,i=!1,a=()=>{if(i)return;i=!0,r&&this.active.delete(r);let e=this.waiters.shift();e?e.resolve():this.count--};try{if(this.closed)throw Error(`Task runner is closed`);return r=new ra(e,a,n,this.leaseWorker(e,n)),this.active.add(r),await r.initialize(t,n),r}catch(e){throw a(),e}}};async function aa(e,t){let n;try{n=await t()}catch(t){try{await e.close()}catch(e){throw AggregateError([t,e],`Task processing and destruction failed`)}throw t}return await e.close(),n}async function*oa(e,t){let n=Symbol.asyncIterator in e?e[Symbol.asyncIterator]():e[Symbol.iterator](),r=!1,i=!1;try{for(;;){let e=await new Promise((e,r)=>{let a=()=>t?.removeEventListener(`abort`,o),o=()=>{a(),r(t?.reason)};if(t?.addEventListener(`abort`,o,{once:!0}),t?.aborted)o();else try{i=!0,Promise.resolve(n.next()).then(t=>{i=!1,a(),e(t)},e=>{i=!1,a(),r(e)})}catch(e){i=!1,a(),r(e)}});if(e.done){r=!0;return}yield e.value}}finally{if(!r){if(i)try{Promise.resolve(n.return?.()).catch(()=>{})}catch{}else await n.return?.()}}}function sa(e,t,n){if(n===`transfer`){let n=new Set(ur(t));if(ur(e).some(e=>n.has(e)))throw Error(`Transferred input aliases reusable options; use inputOwnership: copy`)}}var ca=new Set;function la(e,t={}){let n=Sn?e.workerFile||`${e.id}-worker.js`:e.workerNode||`${e.id}-worker-node.js`,r=ua(e,t),i=t._workerType||t?.core?._workerType;if(!r&&i===`test`){if(Sn)r=`modules/${e.module}/dist/${n}`;else{let t=e.module===`core`&&e.workerNode?.startsWith(`worker-utils/`)?`worker-utils/workers`:`workers`,n=e.workerSourceNode||`${t}/${e.id}-worker-node.ts`;r=`modules/${e.module}/src/${n}`}}return r||null}function ua(e,t={}){return(t[e.id]||{}).workerUrl||(e.id===`compression`?t.workerUrl:null)||null}function da(e,t={}){let n=la(e,t),r=typeof e.worker==`string`?e.worker:null,i=n||r||fa(e,!0);return bn(i),i}function fa(e,t=!1){let n=Sn?e.workerFile||`${e.id}-worker.js`:e.workerNode||`${e.id}-worker-node.js`,r=e.version;r===`latest`&&(r=vn);let i=r?`@${r}`:``,a=`https://unpkg.com/@loaders.gl/${e.module}${i}/dist/${n}`;return t&&function(e,t){if(e.version!==`latest`)return;let n=`${e.module}:${e.id}`;ca.has(n)||(ca.add(n),vt.warn(`loaders.gl: ${e.name} loader worker version is "latest" because __VERSION__ was not injected. Fetching ${t} from CDN.`)())}(e,a),a}function pa(e,t=!0,n){let r=n||new Set;if(e){if(ma(e))r.add(e);else if(ma(e.buffer))r.add(e.buffer);else if(!ArrayBuffer.isView(e)&&t&&typeof e==`object`)for(let n in e)pa(e[n],t,r)}return n===void 0?Array.from(r):[]}function ma(e){return e?e instanceof ArrayBuffer||typeof MessagePort<`u`&&e instanceof MessagePort||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof OffscreenCanvas<`u`&&e instanceof OffscreenCanvas:!1}function ha(e){if(e===null)return{};let t=Object.assign({},e);return Object.keys(t).forEach(n=>{e[n]!==null&&typeof e[n]==`object`&&!ArrayBuffer.isView(e[n])&&!(e[n]instanceof Array)?t[n]=ha(e[n]):typeof t[n]==`function`||t[n]instanceof RegExp?t[n]={}:t[n]=e[n]}),t}var ga=12e4,_a=new WeakMap,va=new Set,ya=new Map;function ba(e,t={}){return!!((Sn?typeof Worker<`u`:t._nodeWorkers)&&t.worker&&(e.worker||e.loadWorker||ua(e,t)))}function xa(e,t={}){return ba(e,t)?t.workerInBatches===void 0?!(!e.workerInBatches||ua(e,t)):t.workerInBatches:!1}async function Sa(e,t,n={},r={},i={}){let a=new AbortController,o=n.signal?AbortSignal.any([n.signal,a.signal]):a.signal,s=eo(e,{...n,signal:o},r,i);s.catch(()=>{});try{let e=t instanceof Promise?await Ca(t,o):t;return(await(await s).handle.runTask({value:e},{...Ta(n),options:Ea(n)})).value}catch(e){throw a.abort(e),e}finally{await(await s.catch(()=>void 0))?.close()}}async function Ca(e,t){let n;try{let r=new Promise((e,r)=>{n=()=>r(t.reason),t.addEventListener(`abort`,n,{once:!0}),t.aborted&&n()});return await Promise.race([e,r])}finally{t.removeEventListener(`abort`,n)}}async function*wa(e,t,n={},r={},i={}){let a=function(e,t){let n=Symbol.asyncIterator in e?e[Symbol.asyncIterator]():e[Symbol.iterator](),r=!1;return{[Symbol.asyncIterator](){return this},async next(){if(r)return{done:!0,value:void 0};let e=await n.next();return e.done||r?(r=!0,{done:!0,value:void 0}):{done:!1,value:{value:t?function(e){if(!ArrayBuffer.isView(e)||e.byteLength===e.buffer.byteLength)return e;let t=new Uint8Array(e.buffer,e.byteOffset,e.byteLength).slice();return e instanceof Uint8Array?t:new e.constructor(t.buffer)}(e.value):e.value}}},async return(){return r||(r=!0,await n.return?.()),{done:!0,value:void 0}}}}(t,(n.inputOwnership??`transfer`)===`transfer`),o;try{o=await eo(e,n,r,i);for await(let e of o.handle.runTaskInBatches(a,{...Ta(n),options:Ea(n)}))yield e.value}finally{(a.return?.())?.catch(()=>{}),await o?.close()}}function Ta(e){return{execution:`worker`,signal:e.signal,inputOwnership:e.inputOwnership??`transfer`,outputOwnership:e.outputOwnership??`transfer`,onProgress:e.onProgress?t=>e.onProgress?.({...t,phase:t.phase??`process`,unit:t.unit??`items`}):void 0}}function Ea(e){let{signal:t,onProgress:n,parserOptions:r,...i}=e;return ha(r??i)}async function eo(e,t,n,r){t.signal?.throwIfAborted();let i=function(e,t){if(t.source||t.core?.source)throw Error(`Inline legacy worker source is unsupported; use a TaskRunner worker URL or factory`);let n=!la(e,t)&&Sn?e.loadWorker:void 0;return{id:`${e.module}:${e.id}`,initialize:e=>e,worker:{...n?{create:()=>n()??function(e){let t=new URL(e,globalThis.document?.baseURI??globalThis.location.href),n=t.href;if(/^https?:$/.test(t.protocol)&&t.origin!==globalThis.location.origin){let e=ya.get(t.href);e||(e=URL.createObjectURL(new Blob([`import ${JSON.stringify(t.href)};`],{type:`application/javascript`})),ya.set(t.href,e)),n=e}return new Worker(n,{type:`module`})}(da(e,t))}:{url:da(e,t)},...Sn&&!n&&!ua(e,t)&&e.workerReusable&&t.reuseWorkers!==!1&&t.core?.reuseWorkers!==!1?{reuseVersion:e.version}:{},capabilities:{atomic:!0,streaming:!0}}}}(e,t),a=_a.get(e);a||(a={runner:new ia({workerIdleTimeoutMs:ga,maxConcurrency:Cn?t.maxMobileConcurrency??1:t.maxConcurrency??3}),requests:0},_a.set(e,a));let o=a,s=n.process?new MessageChannel:void 0,c=new AbortController,l=!1,u=()=>c.abort(t.signal?.reason);t.signal?.addEventListener(`abort`,u,{once:!0});let d=()=>{l=!0,t.signal?.removeEventListener(`abort`,u),c.abort(),s?.port1.close(),s?.port2.close()};s&&(s.port1.onmessage=async({data:e})=>{try{let t=await n.process(e.input,e.options,{signal:c.signal,throwIfAborted:()=>c.signal.throwIfAborted()},e.context);!l&&!c.signal.aborted&&s.port1.postMessage({identifier:e.identifier,value:t},pa(t))}catch(t){if(l||c.signal.aborted)return;s.port1.postMessage({identifier:e.identifier,error:{name:t instanceof Error?t.name:`Error`,message:t instanceof Error?t.message:String(t)}})}},s.port1.start()),clearTimeout(o.expiry),o.requests++,va.add(o);let f=!1,p=()=>{f||(f=!0,o.requests--,o.requests||(e.workerReusable&&Sn&&va.has(o)?o.expiry=setTimeout(()=>va.delete(o),ga):va.delete(o)))},m;try{m=await o.runner.initializeTask(i,{context:structuredClone(r),...s?{port:s.port2}:{}},{...Ta(t),inputOwnership:`transfer`})}catch(e){throw p(),d(),e}return{handle:m,async close(){try{d(),await m.close()}finally{p()}}}}function to(e,t=yn){bn(e,`no worker provided`);let n=e.version;return!(!t||!n)}function no(e,t){let n=t?.[e.id]?.workerUrl;if(t?.core?.worker===!1||!(e.worker||e.loadWorker||n)||t?.core?.credentials?.some(e=>e.type===`request`||`token`in e&&typeof e.token==`function`)||e.id===`shapefile`&&typeof t?.core?.fetch==`function`)return!1;let r=lo(t),i=r._nodeWorkers;return!Sn&&!i||e.id===`csv`&&(t?.csv?.shape??t?.core?.shape)!==`arrow`?!1:!!ba(e,r)}function ro(e,t,n,r,i=e){if(!no(e,n))return!1;if(n?.core?.worker!==`auto`||!i.getWorkerEstimate)return!0;try{let e=i.getWorkerEstimate(t,n,r);return e===void 0||!Number.isFinite(e)||e<0||e>1||e>=(n.core?.workerThreshold??.1)}catch{return!0}}async function io(e,t,n,r,i,a){let o=a||oo(n)||r?.signal,s=await Sa(e,t,{...lo(n,e),signal:o,onProgress:n?.onProgress||r?.reportProgress},{process:async(t,a,o,s)=>{if(!i)throw Error(`Worker not set up to parse on main thread`);let{_loaderIds:c,_loaderIsArray:l,...u}=s||{};return await so(i,t,a,r||s||o?.signal?{...r,...u,signal:o?.signal??r?.signal}:void 0,co(e,c,l,r,n))}},fo(r));return function(e){return typeof e.deserializeWorkerResult==`function`}(e)?e.deserializeWorkerResult(s,n,r):s}async function*ao(e,t,n,r,i,a){let o=a||oo(n)||r?.signal,s=wa(e,t,{...lo(n,e),signal:o,onProgress:n?.onProgress||r?.reportProgress},{process:async(t,a,o,s)=>{if(!i)throw Error(`Worker not set up to parse on main thread`);let{_loaderIds:c,_loaderIsArray:l,...u}=s||{};return await so(i,t,a,r||s||o?.signal?{...r,...u,signal:o?.signal??r?.signal}:void 0,co(e,c,l,r,n))}},fo(r));for await(let t of s)yield e.deserializeWorkerBatch?e.deserializeWorkerBatch(t,n,r):t}function oo(e){if(e?.signal)return e.signal;let t=e?.parquet?.signal;if(typeof AbortSignal<`u`&&t instanceof AbortSignal)return t}function so(e,t,n,r,i){return!i&&e.length<=2?e(t,n):e(t,i,n,r)}function co(e,t,n,r,i){if(!t)return;let a=new Map,o=new Set;for(let t of[e,...r?.loaders||[]])c(t);let s=t.map(e=>{let t=a.get(e);if(!t)throw Error(`Worker requested unknown loader "${e}". Declare it in loader.subloaders or pass it in context.loaders.`);return t});return n?s:s[0];function c(e){if(!o.has(e)){o.add(e),a.set(e.id,e);for(let[t,n]of Object.entries(e.subloaders||{})){let e=i?.core?.subloaders?.[t]||n;c(e),a.set(n.id,e)}}}}function lo(e={},t){var n;let r=t?.serializeWorkerOptions?.(e)||e,i={...r,signal:void 0,onProgress:void 0,...r.core?{core:{...r.core,authentications:void 0,log:(n=r.core.log)===null||n instanceof bt?null:void 0}}:{}},a=JSON.parse(JSON.stringify(i,(e,t)=>{if(typeof Headers<`u`&&t instanceof Headers)return Object.fromEntries(t.entries());if(!(typeof AbortSignal<`u`&&t instanceof AbortSignal))return typeof t==`bigint`?null:t}));return uo(i,a),a.core?.worker===`auto`&&(a.core.worker=!0),t&&(a._workerLoaderId=t.id),{...a,...a.core,parserOptions:a}}function uo(e,t){if(t&&typeof t==`object`)for(let n of Object.keys(t)){let r=e?.[n];typeof r==`bigint`?t[n]=r:uo(r,t[n])}}function fo(e){if(!e)return{};let{fetch:t,loaders:n,coreApi:r,signal:i,reportProgress:a,_parse:o,_parseSync:s,_parseInBatches:c,...l}=e;return JSON.parse(JSON.stringify(l))}function po(...e){return function(e){let t=e.map(e=>e instanceof ArrayBuffer?new Uint8Array(e):e),n=t.reduce((e,t)=>e+t.byteLength,0),r=new Uint8Array(n),i=0;for(let e of t)r.set(e,i),i+=e.byteLength;return r.buffer}(e)}async function mo(e){let t=[];for await(let n of e)t.push(ho(n));return po(...t)}function ho(e){if(e instanceof ArrayBuffer)return e;if(ArrayBuffer.isView(e)){let{buffer:t,byteOffset:n,byteLength:r}=e;return go(t,n,r)}return go(e)}function go(e,t=0,n=e.byteLength-t){let r=new Uint8Array(e,t,n),i=new Uint8Array(r.length);return i.set(r),i.buffer}var _o=Symbol(`loaders.gl.authenticated-fetch`),vo=new WeakMap;function yo(e,t){let n={...e,...t};if(e.headers||t?.headers){let r=new Headers(e.headers);new Headers(t?.headers).forEach((e,t)=>r.set(t,e)),n.headers=r}return n}async function bo(e,t,n,r){let i=[],a=e.options.signal;for(let o of t){let t=xo(e.url);if(!t||!So(o.origins).includes(t))continue;a?.throwIfAborted();let s=await o.authenticate({url:e.url,options:{...e.options,headers:new Headers(e.options.headers)},reason:n,response:r?{status:r.status,headers:new Headers(r.headers)}:void 0});if(!s||typeof s.url!=`string`||!s.options||typeof s.options!=`object`)throw Error(`Authentication callback returned an invalid request.`);e={url:s.url,options:{...s.options,...a?{signal:a}:{}}},i.push(o)}return a?.throwIfAborted(),{...e,credentials:i}}function xo(e){try{let t=new URL(e);return!t.host||t.username||t.password?null:t.origin===`null`?`${t.protocol}//${t.host}`:t.origin}catch{return null}}function So(e){if(!e.length)throw Error(`Request authentication requires at least one exact origin.`);return e.map(e=>{let t=xo(e),n;try{n=new URL(e)}catch{throw Error(`Invalid request authentication origin.`)}if(!t||n.pathname&&n.pathname!==`/`||n.search||n.hash)throw Error(`Invalid request authentication origin.`);return t})}async function Co(e,t,n,r=new Map,i=[]){let a=new URL(e),o=new Headers(t.headers),s=[],c=new Map(i.map(({credential:e,token:t})=>[e,t]));for(let t of n){if(!t.origins.includes(a.origin))continue;let n=r.get(t),i=c.get(t),l=t.type===`query-parameter`&&i!==void 0,u=t.type===`header`&&i!==void 0;if(t.type===`query-parameter`&&a.searchParams.has(t.name)&&!l||t.type===`header`&&o.has(t.name)&&!u)continue;let d=n??i??await To(t.token,{url:e.toString(),reason:`request`});d&&(t.type===`query-parameter`?a.searchParams.set(t.name,d):o.set(t.name,`${t.prefix||``}${d}`),s.push({credential:t,token:d}))}return{url:a.toString(),options:{...t,headers:o},credentials:s}}async function wo(e,t,n){let r=vo.get(e);if(r)return r;let i=e.token,a=Promise.resolve(i({url:t,reason:`refresh`,response:{status:n.status,headers:n.headers}})).finally(()=>vo.delete(e));return vo.set(e,a),a}async function To(e,t){return typeof e==`function`?e(t):e}function Eo(e){let t=(e.method||`GET`).toUpperCase();return[`GET`,`HEAD`,`OPTIONS`,`PUT`,`DELETE`].includes(t)?!(e.body&&typeof ReadableStream<`u`&&e.body instanceof ReadableStream):!1}var es=``,ts={};function ns(e){let t=e?e.lastIndexOf(`/`):-1;return t>=0?e.substr(t+1):e}function rs(e){let t=e?e.lastIndexOf(`/`):-1;return t>=0?e.substr(0,t):``}function is(e){return e&&typeof e==`object`&&e.isBuffer}function as(e){if(is(e)||e instanceof ArrayBuffer)return e;if(sn(e))return ss(e);if(ArrayBuffer.isView(e)){let t=e.buffer;return e.byteOffset===0&&e.byteLength===e.buffer.byteLength?t:t.slice(e.byteOffset,e.byteOffset+e.byteLength)}if(typeof e==`string`)return new TextEncoder().encode(e).buffer;if(e&&typeof e==`object`&&e._toArrayBuffer)return e._toArrayBuffer();throw Error(`toArrayBuffer`)}function os(e){if(e instanceof ArrayBuffer)return e;if(sn(e))return ss(e);let{buffer:t,byteOffset:n,byteLength:r}=e;return t instanceof ArrayBuffer&&n===0&&r===t.byteLength?t:ss(t,n,r)}function ss(e,t=0,n=e.byteLength-t){let r=new Uint8Array(e,t,n),i=new Uint8Array(r.length);return i.set(r),i.buffer}function cs(e){return ArrayBuffer.isView(e)?e:new Uint8Array(e)}function ls(e){if(!Number.isFinite(e)||e<0)throw RangeError(`core.batchMaxRowsPerSecond must be a finite nonnegative number`)}async function*us(e,{batchMaxRowsPerSecond:t=0,getRowCount:n,signal:r}){if(ls(t),r?.throwIfAborted(),t===0){yield*e;return}let i=0;for await(let a of e){r?.throwIfAborted();let e=n(a);if(e!==void 0&&e>0){let n=i-performance.now();for(;n>0;)await ds(Math.min(Math.ceil(n),2**31-1),r),n=i-performance.now();r?.throwIfAborted(),i=performance.now()+e/t*1e3}yield a,r?.throwIfAborted()}}function ds(e,t){return t?.throwIfAborted(),new Promise((n,r)=>{let i=setTimeout(()=>{t?.removeEventListener(`abort`,a),n()},e);function a(){clearTimeout(i),t?.removeEventListener(`abort`,a),r(t?.reason)}t?.addEventListener(`abort`,a,{once:!0})})}function fs(e,t){let n=t?.searchParams;if(!n||Object.keys(n).length===0||/^(?:data|blob):/i.test(e))return e;let r=e.indexOf(`#`),i=r>=0?e.slice(r):``,a=r>=0?e.slice(0,r):e,o=a.indexOf(`?`),s=o>=0?a.slice(0,o):a,c=o>=0?a.slice(o+1):``,l=new URLSearchParams(c),u=new URLSearchParams;for(let[e,t]of Object.entries(n))l.has(e)||u.set(e,String(t));let d=u.toString();return`${s}${o>=0?`?${c}`:``}${d?`${o>=0?`&`:`?`}${d}`:``}${i}`}var ps=class extends Error{constructor(e,t){super(e),this.reason=t.reason,this.url=t.url,this.response=t.response}reason;url;response},ms=/^data:([-\w.]+\/[-\w.+]+)(;|,)/,hs=/^([-\w.]+\/[-\w.+]+)/;function gs(e,t){return e.toLowerCase()===t.toLowerCase()}function _s(e){let t=ms.exec(e);return t?t[1]:``}var vs=/\?.*/;function ys(e){return e.replace(vs,``)}function bs(e){return pn(e)?e.url:mn(e)?(`name`in e?e.name:``)||``:typeof e==`string`?e:``}function xs(e){if(pn(e)){let t=e.headers.get(`content-type`)||``,n=ys(e.url);return function(e){let t=hs.exec(e);return t?t[1]:e}(t)||_s(n)}return mn(e)?e.type||``:typeof e==`string`?_s(e):``}async function Ss(e){var t;if(pn(e))return e;let n={},r=(t=e,pn(t)?t.headers[`content-length`]||-1:mn(t)?t.size:typeof t==`string`?t.length:t instanceof ArrayBuffer||ArrayBuffer.isView(t)?t.byteLength:-1);r>=0&&(n[`content-length`]=String(r));let i=bs(e),a=xs(e);a&&(n[`content-type`]=a);let o=await Ts(e);o&&(n[`x-first-bytes`]=o),typeof e==`string`&&(e=new TextEncoder().encode(e));let s=new Response(e,{headers:n});return Object.defineProperty(s,"url",{value:i}),s}async function Cs(e){if(!e.ok)throw await ws(e)}async function ws(e){let t=function(e){if(e.length<50)return e;let t=e.slice(e.length-15);return`${e.substr(0,32)}...${t}`}(e.url),n=`Failed to fetch resource (${e.status}) ${e.statusText}: ${t}`;n=n.length>100?`${n.slice(0,100)}...`:n;let r={reason:e.statusText,url:e.url,response:e};try{let t=e.headers.get(`Content-Type`);r.reason=!e.bodyUsed&&t?.includes(`application/json`)?await e.json():await e.text()}catch{}return new ps(n,r)}async function Ts(e){if(typeof e==`string`)return`data:,${e.slice(0,5)}`;if(e instanceof Blob){let t=e.slice(0,5);return await new Promise(e=>{let n=new FileReader;n.onload=t=>e(t?.target?.result),n.readAsDataURL(t)})}return e instanceof ArrayBuffer?`data:base64,${function(e){let t=new Uint8Array(e),n=[];for(let e=0;e<t.length;e+=12288)n.push(btoa(String.fromCharCode(...t.subarray(e,e+12288))));return n.join(``)}(e.slice(0,5))}`:null}async function Es(e,t){if(typeof e==`string`){let n=function(e){for(let t in ts)if(e.startsWith(t)){let n=ts[t];e=e.replace(t,n)}return!e.startsWith(`http://`)&&!e.startsWith(`https://`)&&(e=`${es}${e}`),e}(e);return function(e){return!(e.startsWith(`http:`)||e.startsWith(`https:`))&&!e.startsWith(`data:`)}(n)&&globalThis.loaders?.fetchNode?globalThis.loaders?.fetchNode(n,t):await fetch(n,t)}return await Ss(e)}var ec={searchParams:void 0,core:{baseUrl:void 0,fetch:null,requestScheduler:void 0,rangeRequestScheduler:void 0,supportsSuffixRangeRequests:void 0,mimeType:void 0,fallbackMimeType:void 0,ignoreRegisteredLoaders:void 0,nothrow:!1,shape:void 0,log:vt,useLocalLibraries:!1,subloaders:void 0,CDN:`https://unpkg.com/@loaders.gl`,worker:!0,workerThreshold:.1,workerInBatches:void 0,maxConcurrency:3,maxMobileConcurrency:1,reuseWorkers:yt,_nodeWorkers:!1,_workerType:``,batchSize:`auto`,batchMaxRowsPerSecond:0,metadata:!1,transforms:[]}},tc={baseUri:`core.baseUrl`,baseUrl:`core.baseUrl`,fetch:`core.fetch`,mimeType:`core.mimeType`,fallbackMimeType:`core.fallbackMimeType`,ignoreRegisteredLoaders:`core.ignoreRegisteredLoaders`,nothrow:`core.nothrow`,log:`core.log`,useLocalLibraries:`core.useLocalLibraries`,CDN:`core.CDN`,worker:`core.worker`,workerThreshold:`core.workerThreshold`,workerTransferBufferCopy:`core.workerTransferBufferCopy`,maxConcurrency:`core.maxConcurrency`,maxMobileConcurrency:`core.maxMobileConcurrency`,reuseWorkers:`core.reuseWorkers`,_nodeWorkers:`core._nodeWorkers`,_workerType:`core._workerType`,_worker:`core._workerType`,shape:`core.shape`,batchSize:`core.batchSize`,batchDebounceMs:`(removed; use core.batchMaxRowsPerSecond)`,metadata:`core.metadata`,transforms:`core.transforms`,throws:`nothrow`,dataType:`(no longer used)`,uri:`core.baseUrl`,method:`core.fetch.method`,headers:`core.fetch.headers`,body:`core.fetch.body`,mode:`core.fetch.mode`,credentials:`core.fetch.credentials`,cache:`core.fetch.cache`,redirect:`core.fetch.redirect`,referrer:`core.fetch.referrer`,referrerPolicy:`core.fetch.referrerPolicy`,integrity:`core.fetch.integrity`,keepalive:`core.fetch.keepalive`,signal:`core.fetch.signal`},nc=Symbol.for(`apache-arrow/RecordBatch`);function rc(e){let t=Object.keys(e.options||{}).filter(t=>{let n=e.options?.[t];return t!==`core`&&n&&typeof n==`object`&&`shape`in n});return t.includes(e.id)?e.id:t.length===1?t[0]:void 0}async function*ic(e){for await(let t of e){let e=t?.batchType;if(e!==`metadata`&&e!==`partial-result`&&e!==`final-result`){if(oc(t))yield t;else if(ac(t))yield*t.batches;else throw Error(`shape: "arrow" requires a native Arrow table or record batch`)}}}function ac(e){return!!(e&&typeof e==`object`&&`schema`in e&&`batches`in e&&Array.isArray(e.batches)&&`numRows`in e&&typeof e.numRows==`number`&&`getChildAt`in e&&typeof e.getChildAt==`function`)}function oc(e){return!e||typeof e!=`object`?!1:e[nc]===!0||typeof e.numRows==`number`&&Array.isArray(e.schema?.fields)&&Array.isArray(e.data?.children)&&typeof e.get==`function`&&typeof e.getChild==`function`}function sc(){globalThis.loaders=globalThis.loaders||{};let{loaders:e}=globalThis;return e._state||={},e._state}function cc(){var e,t;let n=sc();return n.globalOptions=n.globalOptions||{...ec,core:{...ec.core}},e=n.globalOptions,t={...e},e.core&&(t.core={...e.core}),t}function lc(e,t,n,r){n||=[],n=Array.isArray(n)?n:[n],function(e,t){dc(e,null,ec,tc,t);for(let n of t){let r=e&&e[n.id]||{},i=n.options&&n.options[n.id]||{},a=n.deprecatedOptions&&n.deprecatedOptions[n.id]||{};dc(r,n.id,i,a,t)}}(e,n),uc(e);let i=function(e,t,n){let r=e.options||{},i={...r};r.core&&(i.core={...r.core});let a=e.defaultShape&&rc(e);return a&&(i[a]={...r[a],shape:e.defaultShape}),pc(i,cc()),pc(i,t),function(e,t,n){let r=e.core?.shape;if(r===void 0)return;let i=rc(n);if(!i)return;let a=n.options?.[i];if(!on(a)||!(`shape`in a))return;let o=cc()[i];if(on(o)&&`shape`in o)return;let s=t[i];if(on(s)&&`shape`in s)return;let c=e[i];e[i]={...on(c)?c:{},shape:r}}(i,t,e),i.core?.log===null&&(i.core={...i.core,log:xt(i)}),function(e,t){t&&e.core?.baseUrl===void 0&&(e.core||={},e.core.baseUrl=rs(ys(t)))}(i,n),i}(t,e,r);return uc(i),i}function uc(e){let t=e.core?.workerThreshold;if(t!==void 0&&(!Number.isFinite(t)||t<0||t>1))throw Error(`core.workerThreshold must be a finite number between 0 and 1`)}function dc(e,t,n,r,i){let a=t||`Top level`,o=t?`${t}.`:``;for(let s in e){let c=!t&&an(e[s]),l=!t&&[`signal`,`onProgress`].includes(s),u=s===`workerUrl`&&t;if(!(s in n)&&!l&&!u){if(s in r)vt.level>0&&vt.warn(`${a} loader option '${o}${s}' no longer supported, use '${r[s]}'`)();else if(!c&&vt.level>0){let e=fc(s,i);vt.warn(`${a} loader option '${o}${s}' not recognized. ${e}`)()}}}}function fc(e,t){let n=e.toLowerCase(),r=``;for(let i of t)for(let t in i.options){if(e===t)return`Did you mean '${i.id}.${t}'?`;let a=t.toLowerCase();(n.startsWith(a)||a.startsWith(n))&&(r||=`Did you mean '${i.id}.${t}'?`)}return r}function pc(e,t){for(let n in t)n in t&&(e[n]=on(t[n])&&on(e[n])?{...e[n],...t[n]}:t[n])}function mc(e,t,n){if(Object.is(e,t))return!0;if(!e||!t||typeof e!=`object`||typeof t!=`object`)return!1;let r=Object.getPrototypeOf(e);if(r!==Object.getPrototypeOf(t))return!1;if(Array.isArray(e)){if(!Array.isArray(t)||e.length!==t.length)return!1}else if(r!==Object.prototype&&r!==null)return!1;let i=n.get(e);if(i?.has(t))return!0;i||(i=new WeakSet,n.set(e,i)),i.add(t);let a=hc(e),o=hc(t),s=e,c=t;return a.length===o.length&&a.every(e=>Object.prototype.propertyIsEnumerable.call(t,e)&&mc(s[e],c[e],n))}function hc(e){return Reflect.ownKeys(e).filter(t=>Object.prototype.propertyIsEnumerable.call(e,t))}function gc(e){return e?(Array.isArray(e)&&(e=e[0]),Array.isArray(e?.extensions)):!1}function _c(e){Ct(e,`null loader`),Ct(gc(e),`invalid loader`);let t;return Array.isArray(e)&&(t=e[1],e=e[0],e={...e,options:{...e.options,...t}}),(e?.parseTextSync||e?.parseText)&&(e.text=!0),e.text||(e.binary=!0),e}var vc=()=>{let e=sc();return e.loaderRegistry=e.loaderRegistry||[],e.loaderRegistry};function yc(){return vc()}var bc=/\.([^.]+)$/;async function xc(e,t=[],n,r,i=`parse`){if(!wc(e))return null;if(t&&!Array.isArray(t))return _c(t);let a=e instanceof Response&&function(e){let t=xs(e);return!!(t&&(t.startsWith(`text/`)||t===`application/json`||t.endsWith(`+json`)))}(e)?await e.clone().text():null,o;async function s(t){Ec(t);let s=a!==null&&Cc(a,t,n,r,i)||Cc(e,t,n,r,i);return!s&&mn(e)&&t.length?(o??=await e.slice(0,10).arrayBuffer(),Cc(o,t,n,r,i)):s}let c=await s(t||[]);if(!c&&!n?.core?.ignoreRegisteredLoaders&&(c=await s(yc())),!c&&!n?.core?.nothrow)throw Error(Tc(e));return c}function Sc(e,t=[],n,r,i=`parse`){if(!wc(e))return null;if(t&&!Array.isArray(t))return _c(t);let a=t||[];Ec(a);let o=Cc(e,a,n,r,i);if(!o&&!n?.core?.ignoreRegisteredLoaders&&(o=Cc(e,yc(),n,r,i)),!o&&!n?.core?.nothrow)throw Error(Tc(e));return o}function Cc(e,t,n,r,i=`parse`){let a=bs(e),o=xs(e),s=ys(a)||r?.url,c=null,l=``,u=n?.core&&`type`in n.core?n.core.type:void 0;u&&u!==`auto`&&(c=function(e,t){for(let n of e)if((n.type??n.id)===t)return n;return null}(t,u),l=c?`match forced by supplied source type ${u}`:``),n?.core?.mimeType&&(c=tl(t,n?.core?.mimeType),l=`match forced by supplied MIME type ${n?.core?.mimeType}`),!c&&i===`source`&&(c=el(t,s),l=c?`matched source url ${s}`:``);let d=i===`source`&&s?t.filter(e=>!e.testURL):t;return c||=function(e,t){let n=t&&bc.exec(t),r=n&&n[1];return r?function(e,t){t=t.toLowerCase();for(let n of e)for(let e of n.extensions)if(e.toLowerCase()===t)return n;return null}(e,r):null}(d,s),l||=c?`matched url ${s}`:``,!c&&i===`parse`&&(c=el(t,s),l=c?`matched source url ${s}`:``),c||=tl(d,o),l||=c?`matched MIME type ${o}`:``,c||=function(e,t){if(!t)return null;for(let n of e)if(typeof t==`string`){if(nl(t,n))return n}else if(ArrayBuffer.isView(t)){if(rl(t.buffer,t.byteOffset,n))return n}else if(t instanceof ArrayBuffer&&rl(t,0,n))return n;return null}(d,e),l||=c?`matched initial data ${il(e)}`:``,!c&&mn(e)&&(c=function(e,t){for(let n of e)if(n.testData&&n.testData?.(t))return n;return null}(t,e),l||=c?`matched source testData`:``),n?.core?.fallbackMimeType&&(c||=tl(d,n?.core?.fallbackMimeType),l||=c?`matched fallback MIME type ${o}`:``),l&&vt.log(1,`selectLoader selected ${c?.name}: ${l}.`),c}function wc(e){return!(e instanceof Response&&e.status===204)}function Tc(e){let t=bs(e),n=xs(e),r=`No valid loader found (`;r+=t?`${ns(t)}, `:`no url provided, `,r+=`MIME type: ${n?`"${n}"`:`not provided`}, `;let i=e?il(e):``;return r+=i?` first bytes: "${i}"`:`first bytes: not available`,r+=`)`}function Ec(e){for(let t of e)_c(t)}function el(e,t){if(!t)return null;for(let n of e)if(n.testURL?.(t))return n;return null}function tl(e,t){for(let n of e)if(n.mimeTypes?.some(e=>gs(t,e))||gs(t,`application/x.${n.id}`))return n;return null}function nl(e,t){return t.testText?t.testText(e):(Array.isArray(t.tests)?t.tests:[t.tests]).some(t=>e.startsWith(t))}function rl(e,t,n){return(Array.isArray(n.tests)?n.tests:[n.tests]).some(r=>function(e,t,n,r){if(cn(r))return function(e,t,n){if(n||=e.byteLength,e.byteLength<n||t.byteLength<n)return!1;let r=new Uint8Array(e),i=new Uint8Array(t);for(let e=0;e<r.length;++e)if(r[e]!==i[e])return!1;return!0}(r,e,r.byteLength);switch(typeof r){case`function`:return r(os(e));case`string`:return r===al(e,t,r.length);default:return!1}}(e,t,n,r))}function il(e,t=5){return typeof e==`string`?e.slice(0,t):ArrayBuffer.isView(e)?al(e.buffer,e.byteOffset,t):e instanceof ArrayBuffer?al(e,0,t):``}function al(e,t,n){if(e.byteLength<t+n)return``;let r=new DataView(e),i=``;for(let e=0;e<n;e++)i+=String.fromCharCode(r.getUint8(t+e));return i}var ol=262144;function*sl(e,t){let n=t?.chunkSize||ol,r=0,i=new TextEncoder;for(;r<e.length;){let t=Math.min(e.length-r,n),a=e.slice(r,r+t);r+=t,yield os(i.encode(a))}}var cl=262144;function*ll(e,t={}){let{chunkSize:n=cl}=t,r=0;for(;r<e.byteLength;){let t=Math.min(e.byteLength-r,n),i=new ArrayBuffer(t),a=new Uint8Array(e,r,t);new Uint8Array(i).set(a),r+=t,yield i}}var ul=1048576;async function*dl(e,t){let n=t?.chunkSize||ul,r=0;for(;r<e.size;){let t=r+n,i=await e.slice(r,t).arrayBuffer();r=t,yield i}}function fl(e,t){return typeof e.getReader==`function`?pl(e,t):ml(e,t)}async function*pl(e,t){let n=t?.signal;n?.throwIfAborted();let r=e.getReader(),i=()=>{r.cancel(n?.reason).catch(()=>{})};n?.addEventListener(`abort`,i,{once:!0});let a,o=!1,s=!1,c=!1;try{for(;;){let e=a||r.read(),i;a=void 0;try{i=await e}catch(e){throw s=!0,n?.throwIfAborted(),e}n?.throwIfAborted();let{done:c,value:l}=i;if(c){o=!0;return}t?._streamReadAhead&&(a=r.read()).catch(()=>{}),yield as(l)}}catch(e){throw c=!0,e}finally{n?.removeEventListener(`abort`,i);let e=!1,t;if(!o&&!s)try{await r.cancel()}catch(n){e=!0,t=n}try{r.releaseLock()}catch(n){e||(e=!0,t=n)}if(!c&&e)throw t}}async function*ml(e,t){let n=t?.signal;n?.throwIfAborted();let r=()=>e.destroy();n?.addEventListener(`abort`,r,{once:!0});try{for await(let t of e)n?.throwIfAborted(),yield as(t);n?.throwIfAborted()}catch(e){throw n?.throwIfAborted(),e}finally{n?.removeEventListener(`abort`,r)}}function hl(e,t){if(typeof e==`string`)return sl(e,t);if(e instanceof ArrayBuffer)return ll(e,t);if(mn(e))return dl(e,t);if(hn(e))return fl(e,t);if(pn(e)){let n=e.body;if(!n)throw Error(`Readable stream not available on Response`);return fl(n,t)}throw Error(`makeIterator`)}var gl=`Cannot convert supplied data type`;function _l(e,t,n){if(t.text&&typeof e==`string`)return e;if(is(e)&&(e=e.buffer),cn(e)){let n=cs(e);return t.text&&!t.binary?new TextDecoder(`utf8`).decode(n):as(n)}throw Error(gl)}async function vl(e,t,n){if(typeof e==`string`||cn(e))return _l(e,t,n);if(mn(e)&&(e=await Ss(e)),pn(e)){if(await Cs(e),n.signal&&e.body){let r=await bl(e,n.signal);return t.binary?r:new TextDecoder().decode(r)}return t.binary?await e.arrayBuffer():await e.text()}if(hn(e)&&(e=hl(e,n)),un(e)||dn(e))return mo(e);throw Error(gl)}async function yl(e,t){if(typeof e==`string`)return new TextEncoder().encode(e).buffer;if(cn(e))return as(cs(e));if(mn(e)&&(e=await Ss(e)),pn(e))return await Cs(e),t.signal&&e.body?await bl(e,t.signal):await e.arrayBuffer();if(hn(e)&&(e=hl(e,t)),un(e)||dn(e))return mo(e);throw Error(gl)}async function bl(e,t){let n=await e.body;return n?await mo(hl(n,{signal:t})):await e.arrayBuffer()}async function xl(e,t){if(ln(e)&&(e=await e),fn(e))return e;if(pn(e)){await Cs(e);let n=await e.body;if(!n)throw Error(gl);return hl(n,t)}return mn(e)||hn(e)?hl(e,t):dn(e)||un(e)?e:function(e){if(ArrayBuffer.isView(e)||cn(e))return(function*(){yield as(e)})();if(fn(e))return e;if(un(e))return e[Symbol.iterator]();throw Error(gl)}(e)}function Sl(e,t){let n=cc(),r=e||n,i=r.core?.fetch,a;a=typeof i==`function`?i:an(i)?t?.fetch||Es:t?.fetch?t.fetch:Es;let o=r.signal||t?.signal,s=an(i)?i:void 0;return function(e){let t=e.fetch||((e,t)=>fetch(e,t)),n=t[_o],r=new Map(n?.credentialResolutions),i=ht(e.credentials.map(e=>r.get(e)||e),e.authentications);if(e.credentials.forEach((e,t)=>{r.set(e,i[t])}),!e.fetchOptions&&(!i.length||n?.credentials.length===i.length&&i.every((e,t)=>e===n.credentials[t])))return t;let a=n?.fetch||t,o=n?[...new Set([...i,...n.credentials])]:i,s=yo(n?.fetchOptions||{},e.fetchOptions),c=o.filter(e=>e.type!==`request`),l=o.filter(e=>e.type===`request`);for(let e of l)So(e.origins);let u=async(e,t={})=>{if((t=yo(s,t)).signal?.throwIfAborted(),!o.length)return a(e,t);let n=function(e){try{let t=new URL(e);return[`http:`,`https:`].includes(t.protocol)?t:null}catch{return null}}(e),r=n?await Co(n,t,c):{url:e,options:t,credentials:[]},i=await bo(r,l,`request`),u=await a(i.url,i.options),d=[];for(let n of r.credentials){let{credential:r}=n;typeof r.token==`function`&&(Eo(t)||r.canReplayRequest?.(e,t))&&(Eo(i.options)||r.canReplayRequest?.(i.url,i.options))&&(r.refreshStatusCodes.includes(u.status)||await r.shouldRefresh?.(u))&&d.push(n)}let f=Eo(t)&&Eo(i.options)&&i.credentials.some(e=>e.refreshStatusCodes?.includes(u.status));if(!d.length&&!f)return u;t.signal?.throwIfAborted();let p=new Map;if(await Promise.all(d.map(async({credential:t})=>{let n=await wo(t,e,u);n&&p.set(t,n)})),!p.size&&!f)return u;await u.body?.cancel().catch(()=>{}),t.signal?.throwIfAborted();let m=await bo(n?await Co(n,t,c,p,r.credentials):{url:e,options:t},l,`retry`,u);return a(m.url,m.options)};return Object.defineProperty(u,_o,{value:{fetch:a,credentials:o,credentialResolutions:r,fetchOptions:s}}),u}({fetch:a,credentials:r.core?.credentials||[],authentications:r.core?.authentications,fetchOptions:o?{...s,signal:o}:s})}var Cl=new Map,wl=new Map;async function Tl(e,t,n){if(El(e)||!e.preload&&e.createDataSourceSync)return e;let r=tu(e,t),i=wl.get(e)?.get(r);if(i)return i;let a=Cl.get(e);a||(a=new Map,Cl.set(e,a));let o=a.get(r);return o||(o=eu(e,t,n).then(t=>{let n=wl.get(e);return n||(n=new Map,wl.set(e,n)),n.set(r,t),t}).catch(t=>{throw a.delete(r),a.size===0&&Cl.delete(e),t}),a.set(r,o)),await o}function El(e){return!!(e.parse||e.parseBlob||e.parseResponse||e.parseUrl||e.parseSync||e.parseInBatches||e.parseText||e.parseTextSync||e.parseFile||e.parseFileInBatches)}async function eu(e,t,n){if(e.preload){let r=await e.preload(n||``,t);if(r&&(El(r)||r.createDataSourceSync))return r;throw Error(`${e.id} loader preload() did not return a parser-bearing loader or a source factory`)}return await nu(function(e,t){if(t?.core?._workerType===`test`){let t=`modules/${e.module}/src/${e.id}-loader.ts`;return typeof window<`u`?`/${t}`:typeof process<`u`&&process.cwd?new URL(t,`file://${process.cwd()}/`).toString():t}throw Error(`${e.id} loader does not provide a parser implementation. Import a parser-bearing loader directly, or use preload() before parse/load.`)}(e,t),e.id)}function tu(e,t){let n=t?.[e.id],r=e.options?.[e.id];return String(n?.backend||r?.backend||``)}async function nu(e,t){let n=await import(e);for(let e of Object.values(n))if(e&&typeof e==`object`&&e.id===t&&El(e))return e;throw Error(`Could not find parser implementation for ${t} in ${e}`)}var ru=new WeakSet,iu=new WeakMap;async function au(e,t,n,r){(n.signal||r.signal)?.throwIfAborted(),to(e),n=gn(e.options,n);let i=await Tl(e,n,r.url);if(i.parseFile){let e=i.prepareParseOutput?.(n),a=await i.parseFile(t,e?.options??n,r);return e?e.convert(a):a}if(i.parse){let a=t.bigsize>0n?Number(t.bigsize):t.size;if(!a)throw Error(`${e.id} loader - cannot fall back to parse without a file size`);return await vu(await t.read(0n,a),i,n,r)}throw i.createDataSourceSync?Error(`${e.id} has no file parser. Use createDataSource() to open a source.`):Error(`${e.id} loader - no file parser found`)}async function ou(e,t,n,r){let i=Array.isArray(t)?t:void 0;!Array.isArray(t)&&!gc(t)&&(r=void 0,n=t,t=void 0),(n?.signal||r?.signal)?.throwIfAborted(),e=await e,((n||={}).signal||r?.signal)?.throwIfAborted();let a=bs(e),o=await xc(e,t,n);if(!o)return[];let s=lc(n,o,i,a),c=!o.getAuthentications&&s.core?.credentials?.length?await Tl(o,s,a||r?.url):o,l=await gt(c,a||``,s),u=function(e,t){let n=rc(e),r=n&&t[n];if(!r||typeof r!=`object`||!(`shape`in r)||r.shape!==`arrow`)return!1;if(t.core?.metadata)throw Error(`shape: "arrow" carries metadata in the Arrow schema and does not support core.metadata envelopes`);return!0}(o,l);r=gu({url:a,_parseInBatches:ou,_parse:vu,loaders:i},l,r||null);let d=await su(o,await Tl(o,l,r.url),e,l,r);return u?ic(d):d}async function su(e,t,n,r,i){let{batchMaxRowsPerSecond:a=0,batchSize:o}=r.core??{};if(ls(a),o!==void 0&&o!==`auto`&&(!Number.isSafeInteger(o)||o<1))throw RangeError(`core.batchSize must be a positive integer or "auto"`);let s=a?{...r,core:{...r.core,batchMaxRowsPerSecond:0}}:r,c=t.parseInBatches?t.prepareParseBatchOutput?.(s):null,l=await lu(t,n,c?.options??s,i),u=c?cu(l,c.convert):l,d=a?us(u,{batchMaxRowsPerSecond:a,getRowCount:e=>function(e,t){if(e&&typeof e==`object`){if(t===`geospatial`&&Array.isArray(e))return e.length;if((t!==`traces`||e.table===void 0||e.table===`spans`||e.table===`slices`)&&(e.batchType===void 0||e.batchType===`data`)&&e.shape!==`unknown`)return e.data?.numRows??e.numRows??e.header?.vertexCount??e.features?.length??e.length}}(e,t.module),signal:r.signal??i.signal}):u;if(!r?.core?.metadata)return d;let f={shape:`metadata`,batchType:`metadata`,metadata:{_loader:e,_context:i},data:[],bytesUsed:0};return async function*(e){yield f,yield*e}(d)}async function*cu(e,t){for await(let n of e)yield t(n)}async function lu(e,t,n,r){let i=await du(await xl(t,{...n,signal:n.signal??r.signal}),n?.core?.transforms||[]);return e.parseInBatches?function(e,t){let n=t?.parquet;return e.id===`parquet`&&typeof n?.keyRetriever==`function`?!1:!!(e.workerInBatches&&no(e,t)&&xa(e,lo(t)))}(e,n)?ao(e,i,n,r,vu):e.parseInBatches(i,n,r):uu(i,e,n,r)}async function*uu(e,t,n,r){let i=await vu(await mo(e),t,{...n,core:{...n?.core,mimeType:t.mimeTypes[0]}},r);ac(i)?yield*i.batches:yield function(e,t){let n=function(e){if(!e||typeof e!=`object`||!(`shape`in e))return!1;switch(e.shape){case`array-row-table`:case`object-row-table`:return Array.isArray(e.data);case`geojson-table`:return Array.isArray(e.features);case`columnar-table`:return!!(e.data&&typeof e.data==`object`);default:return!1}}(e)?{...e,length:function(e){switch(e.shape){case`array-row-table`:case`object-row-table`:return e.data.length;case`geojson-table`:return e.features.length;case`columnar-table`:for(let t of Object.values(e.data))return t.length||0;return 0}}(e),batchType:`data`}:{shape:`unknown`,batchType:`data`,data:e,length:Array.isArray(e)?e.length:1};return n.mimeType=t.mimeTypes[0],n}(i,t)}async function du(e,t=[]){let n=e;for await(let e of t)n=e(n);return n}async function fu(e,t,n,r){let i,a,o;if(!Array.isArray(t)&&!gc(t)?(i=[],a=t,r=void 0):(i=t,a=n),a||=cc(),typeof e==`string`||mn(e)){let t=await xc(e,i,{...a,core:{...a?.core,nothrow:!0}}),n=typeof e==`string`&&t?.fetchBeforePreload,s=t&&(typeof e==`string`||t.createDataSourceSync)?Tl(t,a,typeof e==`string`?e:void 0):null;if(n){let n=a,i=new AbortController,c=n.core?.fetch,l=n.signal||r?.signal||(typeof c==`object`?c?.signal:void 0),u=l?AbortSignal.any([l,i.signal]):i.signal;try{[,o]=await Promise.all([s,gt(t,e,n).then(t=>(u.throwIfAborted(),a=_t(t),Sl({...a,signal:u},r)(fs(e,a))))])}catch(e){throw i.abort(e),e}}let c=await s;if(t&&c?.createDataSourceSync&&!El(c))throw Error(`${t.id} creates sources. Use createDataSource() instead of load().`);if(!o&&t&&c&&typeof e==`string`){a=await gt(t.getAuthentications?t:c,e,a||{});let{parseUrl:n}=c;if(n)return n(fs(e,a),lc(a,t,[t],e),r)}}a&&=_t(a);let s=Sl(a,r),c=e;return typeof e==`string`&&(c=o??await s(fs(e,a))),mn(e)&&(c=await s(e)),typeof e==`string`&&(a?.core?.baseUrl||(a={...a,core:{...a?.core,baseUrl:e}})),await vu(c,i,a,r)}function pu(e,t,n,r){let i;return!Array.isArray(t)&&!gc(t)?(r=void 0,n=t,i=void 0):i=t,Array.isArray(e)?e.map(e=>mu(e,i,n||{},r)):mu(e,i,n||{},r)}async function mu(e,t,n,r){if((n.signal??r?.signal)?.throwIfAborted(),typeof e==`string`){let i=await xc(e,t,{...n,core:{...n.core,nothrow:!0}}),a=i&&!i.getAuthentications&&n.core?.credentials?.length?await Tl(i,n,e):i;return n=await gt(a,e,n),await ou(await Sl(n,r)(fs(e,n)),t,n,r)}return await ou(e,t,n,r)}var hu=Object.freeze({fetchFile:Es,parse:vu,parseFile:async function(e,t,n,r){t&&!Array.isArray(t)&&!gc(t)&&(r=void 0,n=t,t=void 0),((n||={}).signal||r?.signal)?.throwIfAborted();let i=e.url||``,a=_u(t,r),o=await xc(i,a,n);if(!o)return null;let s=lc(n,o,a,i),c=!o.getAuthentications&&s.core?.credentials?.length?await Tl(o,s,i||r?.url):o,l=await gt(c,i,s);return r=gu({url:i,_parse:vu,loaders:a},l,r||null),au(o,e,l,r)},parseSync:function(e,t,n,r){!Array.isArray(t)&&!gc(t)&&(r=void 0,n=t,t=void 0),n||={};let i=_u(t,r),a=Sc(e,i,n);if(!a)return null;let o=lc(n,a,i),s=bs(e),c=()=>{throw Error(`parseSync called parse (which is async`)};return r=gu({url:s,_parseSync:c,_parse:c,loaders:t},o,r||null),function(e,t,n,r){if(t=_l(t,e,n),e.parseTextSync&&typeof t==`string`)return e.parseTextSync(t,n);if(e.parseSync&&t instanceof ArrayBuffer)return e.parseSync(t,n,r);throw e.preload?Error(`${e.name} loader: 'parseSync' requires a parser-bearing loader. Import the loader implementation directly, or call preload(loader) before parseSync(). ${r.url||``}`):e.createDataSourceSync?Error(`${e.id} has no synchronous parser. Use createDataSource() to open a source.`):Error(`${e.name} loader: 'parseSync' not supported by this loader, use 'parse' instead. ${r.url||``}`)}(function(e,t){if(e.subloaders&&!ru.has(e)){let t=iu.get(e);if(t)return t;if(!El(e))return null}if(El(e)||!e.preload&&e.createDataSourceSync)return e;let n=tu(e,t);return wl.get(e)?.get(n)||null}(a)||a,e,o,r)},parseInBatches:ou,load:fu,loadInBatches:pu});function gu(e,t,n){if(n)return{...n,signal:t.signal||n.signal,reportProgress:t.onProgress||n.reportProgress,coreApi:n.coreApi||e.coreApi||hu,_parse:n._parse||e._parse,fetch:Sl(t,n)};let r={...e,signal:t.signal||e.signal,reportProgress:t.onProgress||e.reportProgress,fetch:Sl(t,e),coreApi:e.coreApi||hu};if(r.url){let e=ys(r.url);r.baseUrl=e,r.queryString=function(e){let t=e.match(vs);return t&&t[0]}(r.url),r.filename=ns(e),r.baseUrl=rs(e)}return Array.isArray(r.loaders)||(r.loaders=null),r}function _u(e,t){if(e&&!Array.isArray(e))return e;let n;if(e&&(n=Array.isArray(e)?e:[e]),t&&t.loaders){let e=Array.isArray(t.loaders)?t.loaders:[t.loaders];n=n?[...n,...e]:e}return n&&n.length?n:void 0}async function vu(e,t,n,r){t&&!Array.isArray(t)&&!gc(t)&&(r=void 0,n=t,t=void 0),(n?.signal||r?.signal)?.throwIfAborted(),e=await e,((n||={}).signal||r?.signal)?.throwIfAborted();let i=bs(e),a=_u(t,r),o=await xc(e,a,n);if(!o)return null;let s=lc(n,o,a,i),c=!o.getAuthentications&&s.core?.credentials?.length?await Tl(o,s,i||r?.url):o,l=await gt(c,i||``,s);return r=gu({url:i,_parse:vu,loaders:a},l,r||null),yu(o,e,l,r)}async function yu(e,t,n,r){if((n.signal||r.signal)?.throwIfAborted(),to(e),!(n=gn(e.options,n)).signal&&r.signal&&(n={...n,signal:r.signal}),pn(t)){let{ok:e,redirected:n,status:i,statusText:a,type:o,url:s}=t;r.response={headers:Object.fromEntries(t.headers.entries()),ok:e,redirected:n,status:i,statusText:a,type:o,url:s}}let i=await Tl(e,n,r.url);if(i.createDataSourceSync&&!El(i))throw Error(`${e.id} creates sources. Use createDataSource() to open a source.`);let a=i.prepareParseOutput?.(n),o=a?.options??n,s;return i.parseResponse&&pn(t)&&(await Cs(t),(s=await i.parseResponse(t,o,r))!==void 0)||(ro(i,t,o,r,e)?s=await io(i,pn(t)&&t.ok?yl(t,o):await yl(t,o),o,r,vu):mn(t)&&i.parseBlob?s=await i.parseBlob(t,o,r):(t=await vl(t,e,o),s=await bu(i,t,o,r))),a?a.convert(s):s}async function bu(e,t,n,r){if(e.parseText&&typeof t==`string`)return await e.parseText(t,n,r);if(e.parseTextSync&&typeof t==`string`)return e.parseTextSync(t,n,r);if(e.parse)return await e.parse(t,n,r);throw e.parseSync?Error(`${e.name} loader: 'parse' not available on parser-bearing sync loader. Add an async 'parse' function to this loader, or call preload(loader) before parseSync(). ${r.url||``}`):e.createDataSourceSync?Error(`${e.id} creates sources. Use createDataSource() to open a source.`):Error(`${e.id} loader - no parser found and worker is disabled`)}var M=new i({id:`deck`}),xu={};function Su(e){xu=e}function Cu(e,t,n,r){M.level>0&&xu[e]&&xu[e].call(null,t,n,r)}var wu={dataType:null,batchType:null,id:`JSON`,name:`JSON`,module:``,version:``,options:{},extensions:[`json`,`geojson`],mimeTypes:[`application/json`,`application/geo+json`],testText:function(e){let t=e[0],n=e[e.length-1];return t===`{`&&n===`}`||t===`[`&&n===`]`},parseTextSync:JSON.parse},Tu=function(){let e=`10.0.0`,t=globalThis.deck&&globalThis.deck.VERSION;if(t&&t!==e)throw Error(`deck.gl - multiple versions detected: ${t} vs ${e}`);return t||(M.log(1,`deck.gl ${e}`)(),globalThis.deck={...globalThis.deck,VERSION:e,version:e,log:M,_registerLoggers:Su},function(e){let t=vc();e=Array.isArray(e)?e:[e];for(let n of e){let e=_c(n);t.find(t=>e===t)||t.unshift(e)}}([wu,[St,{imagebitmap:{premultiplyAlpha:`none`}}]])),e}();function Eu(e=[],t){let n={modules:[],injectionTargets:[],defines:{},injections:{},vertexInputs:{},interStageVariables:{}};for(let r of e)td(n,r,t);let{vertexInputs:r,interStageVariables:i}=n;for(let e of Object.keys(i))if(r[e])throw Error(`ShaderPlugin name "${e}" cannot be both a vertex input and a varying`);return n}function ed(e=[],t=[],n={}){let r=[...e],i=new Map;for(let e of r){let t=i.get(e.name);t&&t!==e&&n.onConflict?.(e.name,t,e),t||i.set(e.name,e)}for(let e of t){let t=i.get(e.name);t&&t!==e&&n.onConflict?.(e.name,t,e),t||(r.push(e),i.set(e.name,e))}return r}function td(e,t,n){t.module&&e.modules.push(t.module),t.defines&&Object.assign(e.defines,t.defines);for(let[n,r]of Object.entries(t.vertexInputs||{})){nd(n,`vertex input`);let t=e.vertexInputs[n];if(t&&t!==r)throw Error(`ShaderPlugin vertex input "${n}" has conflicting types "${t}" and "${r}"`);e.vertexInputs[n]=r}for(let[n,r]of Object.entries(t.interStageVariables||{})){nd(n,`varying`);let t=rd(n,r),i=e.interStageVariables[n];if(i&&(i.type!==t.type||i.interpolation!==t.interpolation))throw Error(`ShaderPlugin varying "${n}" has conflicting declarations "${i.type}/${i.interpolation}" and "${t.type}/${t.interpolation}"`);e.interStageVariables[n]=t}for(let r of t.injectionTargets||[]){let t=r[n];if(!t)continue;let i=`${r.stage===`vertex`?`vs`:`fs`}:${r.name}`;if(!/^(vs|fs):[A-Za-z_][A-Za-z0-9_]*$/.test(i))throw Error(`Invalid ShaderPlugin injection target ${i}`);let a=e.injectionTargets.find(e=>e.stage===r.stage&&e.name===r.name),o=a?.[n];if(o&&(o.parameters!==t.parameters||(o.returnType||`void`)!==(t.returnType||`void`)||o.header!==t.header||o.footer!==t.footer))throw Error(`Conflicting ShaderPlugin injection target ${i}`);a||e.injectionTargets.push({name:r.name,stage:r.stage,[n]:t})}let r=Array.isArray(t.injections)?t.injections:Object.entries(t.injections||{}).flatMap(([e,t])=>{let r=function(e,t){let n=/^(glsl|wgsl):([\s\S]+)$/.exec(e);return n?n[1]===t?n[2]:void 0:e}(e,n);if(r===void 0)return[];let[i,...a]=r.split(`:`);if(i!==`vs`&&i!==`fs`)throw Error(`Invalid ShaderPlugin injection ${e}`);return[{stage:i===`vs`?`vertex`:`fragment`,target:a.join(`:`),[n]:t}]}),i=ue(r,n,t.name);for(let[t,n]of Object.entries(i))e.injections[t]||=[],e.injections[t].push(...n)}function nd(e,t){if(!/^[A-Za-z_][A-Za-z0-9_]*$/.test(e)||e.startsWith(`_luma_`))throw Error(`ShaderPlugin ${t} "${e}" must be a valid non-reserved identifier`)}function rd(e,t){let{primitiveType:n}=nt.getAttributeShaderTypeInfo(t.type),r=n===`i32`||n===`u32`,i=t.interpolation||(r?`flat`:`smooth`);if(r&&i===`smooth`)throw Error(`ShaderPlugin integer varying "${e}" must use flat interpolation`);return{type:t.type,interpolation:i}}var id=class extends Array{clone(){return new this.constructor().copy(this)}fromArray(e,t=0){for(let n=0;n<this.ELEMENTS;++n)this[n]=e[n+t];return this.check()}toArray(e=[],t=0){for(let n=0;n<this.ELEMENTS;++n)e[t+n]=this[n];return e}toObject(e){return e}from(e){return Array.isArray(e)?this.copy(e):this.fromObject(e)}to(e){return e===this?this:c(e)?this.toArray(e):this.toObject(e)}toTarget(e){return e?this.to(e):this}toString(){return this.formatString(u)}formatString(e){let t=``;for(let n=0;n<this.ELEMENTS;++n)t+=(n>0?`, `:``)+l(this[n],e);return`${e.printTypes?this.constructor.name:``}[${t}]`}equals(e){if(!e||this.length!==e.length)return!1;for(let t=0;t<this.ELEMENTS;++t)if(!f(this[t],e[t]))return!1;return!0}exactEquals(e){if(!e||this.length!==e.length)return!1;for(let t=0;t<this.ELEMENTS;++t)if(this[t]!==e[t])return!1;return!0}negate(){for(let e=0;e<this.ELEMENTS;++e)this[e]=-this[e];return this.check()}lerp(e,t,n){if(n===void 0)return this.lerp(this,e,t);for(let r=0;r<this.ELEMENTS;++r){let i=e[r],a=typeof t==`number`?t:t[r];this[r]=i+n*(a-i)}return this.check()}min(e){for(let t=0;t<this.ELEMENTS;++t)this[t]=Math.min(e[t],this[t]);return this.check()}max(e){for(let t=0;t<this.ELEMENTS;++t)this[t]=Math.max(e[t],this[t]);return this.check()}clamp(e,t){for(let n=0;n<this.ELEMENTS;++n)this[n]=Math.min(Math.max(this[n],e[n]),t[n]);return this.check()}add(...e){for(let t of e)for(let e=0;e<this.ELEMENTS;++e)this[e]+=t[e];return this.check()}subtract(...e){for(let t of e)for(let e=0;e<this.ELEMENTS;++e)this[e]-=t[e];return this.check()}scale(e){if(typeof e==`number`)for(let t=0;t<this.ELEMENTS;++t)this[t]*=e;else for(let t=0;t<this.ELEMENTS&&t<e.length;++t)this[t]*=e[t];return this.check()}multiplyByScalar(e){for(let t=0;t<this.ELEMENTS;++t)this[t]*=e;return this.check()}check(){if(u.debug&&!this.validate())throw Error(`math.gl: ${this.constructor.name} some fields set to invalid numbers'`);return this}validate(){let e=this.length===this.ELEMENTS;for(let t=0;t<this.ELEMENTS;++t)e&&=Number.isFinite(this[t]);return e}};function ad(e){if(!Number.isFinite(e))throw Error(`Invalid number ${JSON.stringify(e)}`);return e}function od(e,t,n=``){if(u.debug&&!function(e,t){if(e.length!==t)return!1;for(let t=0;t<e.length;++t)if(!Number.isFinite(e[t]))return!1;return!0}(e,t))throw Error(`math.gl: ${n} some fields set to invalid numbers'`);return e}var sd=class extends id{toString(){let e=`[`;if(u.printRowMajor){e+=`row-major:`;for(let t=0;t<this.RANK;++t)for(let n=0;n<this.RANK;++n)e+=` ${this[n*this.RANK+t]}`}else{e+=`column-major:`;for(let t=0;t<this.ELEMENTS;++t)e+=` ${this[t]}`}return e+=`]`}getElementIndex(e,t){return t*this.RANK+e}getElement(e,t){return this[t*this.RANK+e]}setElement(e,t,n){return this[t*this.RANK+e]=ad(n),this}getColumn(e,t=Array(this.RANK).fill(-0)){let n=e*this.RANK;for(let e=0;e<this.RANK;++e)t[e]=this[n+e];return t}setColumn(e,t){let n=e*this.RANK;for(let e=0;e<this.RANK;++e)this[n+e]=t[e];return this}};function cd(e,t){if(!e)throw Error(`math.gl assertion ${t}`)}var ld=class extends id{get x(){return this[0]}set x(e){this[0]=ad(e)}get y(){return this[1]}set y(e){this[1]=ad(e)}len(){return Math.sqrt(this.lengthSquared())}magnitude(){return this.len()}lengthSquared(){let e=0;for(let t=0;t<this.ELEMENTS;++t)e+=this[t]*this[t];return e}magnitudeSquared(){return this.lengthSquared()}distance(e){return Math.sqrt(this.distanceSquared(e))}distanceSquared(e){let t=0;for(let n=0;n<this.ELEMENTS;++n){let r=this[n]-e[n];t+=r*r}return ad(t)}dot(e){let t=0;for(let n=0;n<this.ELEMENTS;++n)t+=this[n]*e[n];return ad(t)}normalize(){let e=this.magnitude();if(e!==0)for(let t=0;t<this.ELEMENTS;++t)this[t]/=e;return this.check()}multiply(...e){for(let t of e)for(let e=0;e<this.ELEMENTS;++e)this[e]*=t[e];return this.check()}divide(...e){for(let t of e)for(let e=0;e<this.ELEMENTS;++e)this[e]/=t[e];return this.check()}lengthSq(){return this.lengthSquared()}distanceTo(e){return this.distance(e)}distanceToSquared(e){return this.distanceSquared(e)}getComponent(e){return cd(e>=0&&e<this.ELEMENTS,`index is out of range`),ad(this[e])}setComponent(e,t){return cd(e>=0&&e<this.ELEMENTS,`index is out of range`),this[e]=t,this.check()}addVectors(e,t){return this.copy(e).add(t)}subVectors(e,t){return this.copy(e).subtract(t)}multiplyVectors(e,t){return this.copy(e).multiply(t)}addScaledVector(e,t){for(let n=0;n<this.ELEMENTS;++n)this[n]+=e[n]*t;return this.check()}};function ud(e,t,n){return e[0]=t[0]+n[0],e[1]=t[1]+n[1],e}function dd(e,t,n,r){let i=t[0],a=t[1];return e[0]=i+r*(n[0]-i),e[1]=a+r*(n[1]-a),e}function fd(e,t,n){let r=t[0],i=t[1];return e[0]=n[0]*r+n[4]*i+n[12],e[1]=n[1]*r+n[5]*i+n[13],e}var pd=function(e,t,n){return e[0]=t[0]-n[0],e[1]=t[1]-n[1],e};function md(e,t,n){let r=t[0],i=t[1],a=n[3]*r+n[7]*i||1;return e[0]=(n[0]*r+n[4]*i)/a,e[1]=(n[1]*r+n[5]*i)/a,e}function hd(e,t,n){let r=t[0],i=t[1],a=t[2],o=n[3]*r+n[7]*i+n[11]*a||1;return e[0]=(n[0]*r+n[4]*i+n[8]*a)/o,e[1]=(n[1]*r+n[5]*i+n[9]*a)/o,e[2]=(n[2]*r+n[6]*i+n[10]*a)/o,e}function gd(e,t,n){let r=t[0],i=t[1],a=t[2],o=n[3]*r+n[7]*i+n[11]*a+n[15];return o||=1,e[0]=(n[0]*r+n[4]*i+n[8]*a+n[12])/o,e[1]=(n[1]*r+n[5]*i+n[9]*a+n[13])/o,e[2]=(n[2]*r+n[6]*i+n[10]*a+n[14])/o,e}var _d=function(e,t,n){return e[0]=t[0]-n[0],e[1]=t[1]-n[1],e[2]=t[2]-n[2],e},vd=function(e,t){let n=t[0]-e[0],r=t[1]-e[1],i=t[2]-e[2];return Math.sqrt(n*n+r*r+i*i)},yd=[0,0,0],bd,xd=class e extends ld{static get ZERO(){return bd||(bd=new e(0,0,0),Object.freeze(bd)),bd}constructor(e=0,t=0,n=0){super(-0,-0,-0),arguments.length===1&&c(e)?this.copy(e):(u.debug&&(ad(e),ad(t),ad(n)),this[0]=e,this[1]=t,this[2]=n)}set(e,t,n){return this[0]=e,this[1]=t,this[2]=n,this.check()}copy(e){return this[0]=e[0],this[1]=e[1],this[2]=e[2],this.check()}fromObject(e){return u.debug&&(ad(e.x),ad(e.y),ad(e.z)),this[0]=e.x,this[1]=e.y,this[2]=e.z,this.check()}toObject(e){return e.x=this[0],e.y=this[1],e.z=this[2],e}get ELEMENTS(){return 3}get z(){return this[2]}set z(e){this[2]=ad(e)}angle(e){return function(e,t){let n=e[0],r=e[1],i=e[2],a=t[0],o=t[1],s=t[2],c=Math.sqrt((n*n+r*r+i*i)*(a*a+o*o+s*s)),l=c&&(e[0]*t[0]+e[1]*t[1]+e[2]*t[2])/c;return Math.acos(Math.min(Math.max(l,-1),1))}(this,e)}cross(e){return function(e,t,n){let r=t[0],i=t[1],a=t[2],o=n[0],s=n[1],c=n[2];return e[0]=i*c-a*s,e[1]=a*o-r*c,e[2]=r*s-i*o,e}(this,this,e),this.check()}rotateX({radians:e,origin:t=yd}){return function(e,t,n,r){let i=[],a=[];return i[0]=t[0]-n[0],i[1]=t[1]-n[1],i[2]=t[2]-n[2],a[0]=i[0],a[1]=i[1]*Math.cos(r)-i[2]*Math.sin(r),a[2]=i[1]*Math.sin(r)+i[2]*Math.cos(r),e[0]=a[0]+n[0],e[1]=a[1]+n[1],e[2]=a[2]+n[2],e}(this,this,t,e),this.check()}rotateY({radians:e,origin:t=yd}){return function(e,t,n,r){let i=[],a=[];return i[0]=t[0]-n[0],i[1]=t[1]-n[1],i[2]=t[2]-n[2],a[0]=i[2]*Math.sin(r)+i[0]*Math.cos(r),a[1]=i[1],a[2]=i[2]*Math.cos(r)-i[0]*Math.sin(r),e[0]=a[0]+n[0],e[1]=a[1]+n[1],e[2]=a[2]+n[2],e}(this,this,t,e),this.check()}rotateZ({radians:e,origin:t=yd}){return function(e,t,n,r){let i=[],a=[];return i[0]=t[0]-n[0],i[1]=t[1]-n[1],i[2]=t[2]-n[2],a[0]=i[0]*Math.cos(r)-i[1]*Math.sin(r),a[1]=i[0]*Math.sin(r)+i[1]*Math.cos(r),a[2]=i[2],e[0]=a[0]+n[0],e[1]=a[1]+n[1],e[2]=a[2]+n[2],e}(this,this,t,e),this.check()}transform(e){return this.transformAsPoint(e)}transformAsPoint(e){return gd(this,this,e),this.check()}transformAsVector(e){return hd(this,this,e),this.check()}transformByMatrix3(e){return function(e,t,n){let r=t[0],i=t[1],a=t[2];return e[0]=r*n[0]+i*n[3]+a*n[6],e[1]=r*n[1]+i*n[4]+a*n[7],e[2]=r*n[2]+i*n[5]+a*n[8],e}(this,this,e),this.check()}transformByMatrix2(e){return function(e,t,n){let r=t[0],i=t[1];return e[0]=n[0]*r+n[2]*i,e[1]=n[1]*r+n[3]*i,e[2]=t[2],e}(this,this,e),this.check()}transformByQuaternion(e){return function(e,t,n){let r=n[0],i=n[1],a=n[2],o=n[3],s=t[0],c=t[1],l=t[2],u=i*l-a*c,d=a*s-r*l,f=r*c-i*s,p=i*f-a*d,m=a*u-r*f,h=r*d-i*u,g=o*2;return u*=g,d*=g,f*=g,p*=2,m*=2,h*=2,e[0]=s+u+p,e[1]=c+d+m,e[2]=l+f+h,e}(this,this,e),this.check()}};function Sd(e,t){let n=t[0],r=t[1],i=t[2],a=t[3],o=t[4],s=t[5],c=t[6],l=t[7],u=t[8],d=t[9],f=t[10],p=t[11],m=t[12],h=t[13],g=t[14],_=t[15],v=n*s-r*o,y=n*c-i*o,b=n*l-a*o,x=r*c-i*s,S=r*l-a*s,C=i*l-a*c,w=u*h-d*m,T=u*g-f*m,E=u*_-p*m,D=d*g-f*h,ee=d*_-p*h,te=f*_-p*g,O=v*te-y*ee+b*D+x*E-S*T+C*w;return O?(O=1/O,e[0]=(s*te-c*ee+l*D)*O,e[1]=(i*ee-r*te-a*D)*O,e[2]=(h*C-g*S+_*x)*O,e[3]=(f*S-d*C-p*x)*O,e[4]=(c*E-o*te-l*T)*O,e[5]=(n*te-i*E+a*T)*O,e[6]=(g*b-m*C-_*y)*O,e[7]=(u*C-f*b+p*y)*O,e[8]=(o*ee-s*E+l*w)*O,e[9]=(r*E-n*ee-a*w)*O,e[10]=(m*S-h*b+_*v)*O,e[11]=(d*b-u*S-p*v)*O,e[12]=(s*T-o*D-c*w)*O,e[13]=(n*D-r*T+i*w)*O,e[14]=(h*y-m*x-g*v)*O,e[15]=(u*x-d*y+f*v)*O,e):null}function Cd(e,t,n){let r=t[0],i=t[1],a=t[2],o=t[3],s=t[4],c=t[5],l=t[6],u=t[7],d=t[8],f=t[9],p=t[10],m=t[11],h=t[12],g=t[13],_=t[14],v=t[15],y=n[0],b=n[1],x=n[2],S=n[3];return e[0]=y*r+b*s+x*d+S*h,e[1]=y*i+b*c+x*f+S*g,e[2]=y*a+b*l+x*p+S*_,e[3]=y*o+b*u+x*m+S*v,y=n[4],b=n[5],x=n[6],S=n[7],e[4]=y*r+b*s+x*d+S*h,e[5]=y*i+b*c+x*f+S*g,e[6]=y*a+b*l+x*p+S*_,e[7]=y*o+b*u+x*m+S*v,y=n[8],b=n[9],x=n[10],S=n[11],e[8]=y*r+b*s+x*d+S*h,e[9]=y*i+b*c+x*f+S*g,e[10]=y*a+b*l+x*p+S*_,e[11]=y*o+b*u+x*m+S*v,y=n[12],b=n[13],x=n[14],S=n[15],e[12]=y*r+b*s+x*d+S*h,e[13]=y*i+b*c+x*f+S*g,e[14]=y*a+b*l+x*p+S*_,e[15]=y*o+b*u+x*m+S*v,e}function wd(e,t,n){let r=n[0],i=n[1],a=n[2],o,s,c,l,u,d,f,p,m,h,g,_;return t===e?(e[12]=t[0]*r+t[4]*i+t[8]*a+t[12],e[13]=t[1]*r+t[5]*i+t[9]*a+t[13],e[14]=t[2]*r+t[6]*i+t[10]*a+t[14],e[15]=t[3]*r+t[7]*i+t[11]*a+t[15]):(o=t[0],s=t[1],c=t[2],l=t[3],u=t[4],d=t[5],f=t[6],p=t[7],m=t[8],h=t[9],g=t[10],_=t[11],e[0]=o,e[1]=s,e[2]=c,e[3]=l,e[4]=u,e[5]=d,e[6]=f,e[7]=p,e[8]=m,e[9]=h,e[10]=g,e[11]=_,e[12]=o*r+u*i+m*a+t[12],e[13]=s*r+d*i+h*a+t[13],e[14]=c*r+f*i+g*a+t[14],e[15]=l*r+p*i+_*a+t[15]),e}function Td(e,t,n){let r=n[0],i=n[1],a=n[2];return e[0]=t[0]*r,e[1]=t[1]*r,e[2]=t[2]*r,e[3]=t[3]*r,e[4]=t[4]*i,e[5]=t[5]*i,e[6]=t[6]*i,e[7]=t[7]*i,e[8]=t[8]*a,e[9]=t[9]*a,e[10]=t[10]*a,e[11]=t[11]*a,e[12]=t[12],e[13]=t[13],e[14]=t[14],e[15]=t[15],e}function Ed(e,t,n){let r=Math.sin(n),i=Math.cos(n),a=t[4],o=t[5],s=t[6],c=t[7],l=t[8],u=t[9],d=t[10],f=t[11];return t!==e&&(e[0]=t[0],e[1]=t[1],e[2]=t[2],e[3]=t[3],e[12]=t[12],e[13]=t[13],e[14]=t[14],e[15]=t[15]),e[4]=a*i+l*r,e[5]=o*i+u*r,e[6]=s*i+d*r,e[7]=c*i+f*r,e[8]=l*i-a*r,e[9]=u*i-o*r,e[10]=d*i-s*r,e[11]=f*i-c*r,e}function ef(e,t,n){let r=Math.sin(n),i=Math.cos(n),a=t[0],o=t[1],s=t[2],c=t[3],l=t[4],u=t[5],d=t[6],f=t[7];return t!==e&&(e[8]=t[8],e[9]=t[9],e[10]=t[10],e[11]=t[11],e[12]=t[12],e[13]=t[13],e[14]=t[14],e[15]=t[15]),e[0]=a*i+l*r,e[1]=o*i+u*r,e[2]=s*i+d*r,e[3]=c*i+f*r,e[4]=l*i-a*r,e[5]=u*i-o*r,e[6]=d*i-s*r,e[7]=f*i-c*r,e}var tf=function(e,t,n,r,i){let a=1/Math.tan(t/2);if(e[0]=a/n,e[1]=0,e[2]=0,e[3]=0,e[4]=0,e[5]=a,e[6]=0,e[7]=0,e[8]=0,e[9]=0,e[11]=-1,e[12]=0,e[13]=0,e[15]=0,i!=null&&i!==1/0){let t=1/(r-i);e[10]=(i+r)*t,e[14]=2*i*r*t}else e[10]=-1,e[14]=-2*r;return e},nf=function(e,t,n,r,i,a,o){let s=1/(t-n),c=1/(r-i),l=1/(a-o);return e[0]=-2*s,e[1]=0,e[2]=0,e[3]=0,e[4]=0,e[5]=-2*c,e[6]=0,e[7]=0,e[8]=0,e[9]=0,e[10]=2*l,e[11]=0,e[12]=(t+n)*s,e[13]=(i+r)*c,e[14]=(o+a)*l,e[15]=1,e};function rf(e,t,n,r){let i=t*t+n*n+r*r;if(i===0||i===1/0){let e=Math.max(Math.abs(t),Math.abs(n),Math.abs(r));!e||e===1/0?i=0:(t/=e,n/=e,r/=e,i=t*t+n*n+r*r)}return i>0?(i=1/Math.sqrt(i),e[0]=t*i,e[1]=n*i,e[2]=r*i):(e[0]=0,e[1]=0,e[2]=0),e}var af=[0,0,0];function of(e){if(e.length!==16||Array.from(e).some(e=>!Number.isFinite(e))||e[3]!==0||e[7]!==0||e[11]!==0||e[15]!==1)throw RangeError(`Expected a finite affine matrix`);let t=[Math.hypot(e[0],e[1],e[2]),Math.hypot(e[4],e[5],e[6]),Math.hypot(e[8],e[9],e[10])];if(t.some(e=>e===0||!Number.isFinite(e)))throw RangeError(`Singular transform`);let n=Array.from({length:9},(n,r)=>e[Math.floor(r/3)*4+r%3]/t[Math.floor(r/3)]);for(let[e,t]of[[0,3],[0,6],[3,6]])if(Math.abs(n[e]*n[t]+n[e+1]*n[t+1]+n[e+2]*n[t+2])>1e-7)throw RangeError(`Sheared transforms do not have a TRS decomposition`);if(n[0]*(n[4]*n[8]-n[5]*n[7])-n[3]*(n[1]*n[8]-n[2]*n[7])+n[6]*(n[1]*n[5]-n[2]*n[4])<0){t[0]=-t[0];for(let e=0;e<3;e++)n[e]=-n[e]}return{rotation:n,scale:t,translation:[e[12],e[13],e[14]]}}function sf(e,t,n){let r=t[0],i=t[1],a=t[2],o=t[3];return e[0]=n[0]*r+n[4]*i+n[8]*a+n[12]*o,e[1]=n[1]*r+n[5]*i+n[9]*a+n[13]*o,e[2]=n[2]*r+n[6]*i+n[10]*a+n[14]*o,e[3]=n[3]*r+n[7]*i+n[11]*a+n[15]*o,e}var cf=45*Math.PI/180,lf=1,uf=.1,df=500,ff=Object.freeze([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]),N=class extends sd{static get IDENTITY(){return mf||(mf=new N,Object.freeze(mf)),mf}static get ZERO(){return pf||(pf=new N([0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]),Object.freeze(pf)),pf}get ELEMENTS(){return 16}get RANK(){return 4}constructor(e){super(-0,-0,-0,-0,-0,-0,-0,-0,-0,-0,-0,-0,-0,-0,-0,-0),arguments.length===1&&Array.isArray(e)?this.copy(e):this.identity()}copy(e){return this[0]=e[0],this[1]=e[1],this[2]=e[2],this[3]=e[3],this[4]=e[4],this[5]=e[5],this[6]=e[6],this[7]=e[7],this[8]=e[8],this[9]=e[9],this[10]=e[10],this[11]=e[11],this[12]=e[12],this[13]=e[13],this[14]=e[14],this[15]=e[15],this.check()}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){return this[0]=e,this[1]=t,this[2]=n,this[3]=r,this[4]=i,this[5]=a,this[6]=o,this[7]=s,this[8]=c,this[9]=l,this[10]=u,this[11]=d,this[12]=f,this[13]=p,this[14]=m,this[15]=h,this.check()}setRowMajor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){return this[0]=e,this[1]=i,this[2]=c,this[3]=f,this[4]=t,this[5]=a,this[6]=l,this[7]=p,this[8]=n,this[9]=o,this[10]=u,this[11]=m,this[12]=r,this[13]=s,this[14]=d,this[15]=h,this.check()}toRowMajor(e){return e[0]=this[0],e[1]=this[4],e[2]=this[8],e[3]=this[12],e[4]=this[1],e[5]=this[5],e[6]=this[9],e[7]=this[13],e[8]=this[2],e[9]=this[6],e[10]=this[10],e[11]=this[14],e[12]=this[3],e[13]=this[7],e[14]=this[11],e[15]=this[15],e}identity(){return this.copy(ff)}fromObject(e){return this.check()}fromQuaternion(e){return function(e,t){let n=t[0],r=t[1],i=t[2],a=t[3],o=n+n,s=r+r,c=i+i,l=n*o,u=r*o,d=r*s,f=i*o,p=i*s,m=i*c,h=a*o,g=a*s,_=a*c;return e[0]=1-d-m,e[1]=u+_,e[2]=f-g,e[3]=0,e[4]=u-_,e[5]=1-l-m,e[6]=p+h,e[7]=0,e[8]=f+g,e[9]=p-h,e[10]=1-l-d,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,e}(this,e),this.check()}fromMatrix3(e){return this.set(e[0],e[1],e[2],0,e[3],e[4],e[5],0,e[6],e[7],e[8],0,0,0,0,1)}frustum(e){let{left:t,right:n,bottom:r,top:i,near:a=uf,far:o=df}=e;return o===1/0?function(e,t,n,r,i,a){let o=2*a/(n-t),s=2*a/(i-r),c=(n+t)/(n-t),l=(i+r)/(i-r),u=-2*a;return e[0]=o,e[1]=0,e[2]=0,e[3]=0,e[4]=0,e[5]=s,e[6]=0,e[7]=0,e[8]=c,e[9]=l,e[10]=-1,e[11]=-1,e[12]=0,e[13]=0,e[14]=u,e[15]=0,e}(this,t,n,r,i,a):function(e,t,n,r,i,a,o){let s=1/(n-t),c=1/(i-r),l=1/(a-o);return e[0]=a*2*s,e[1]=0,e[2]=0,e[3]=0,e[4]=0,e[5]=a*2*c,e[6]=0,e[7]=0,e[8]=(n+t)*s,e[9]=(i+r)*c,e[10]=(o+a)*l,e[11]=-1,e[12]=0,e[13]=0,e[14]=o*a*2*l,e[15]=0,e}(this,t,n,r,i,a,o),this.check()}lookAt(e){let{eye:t,center:n=[0,0,0],up:r=[0,1,0]}=e;return function(e,t,n,r){var i;let a,o,s,c,l,u,d,f,p,m,h=t[0],g=t[1],_=t[2],v=r[0],y=r[1],b=r[2],x=n[0],S=n[1],C=n[2];if(Math.abs(h-x)<1e-6&&Math.abs(g-S)<1e-6&&Math.abs(_-C)<1e-6)return i=e,i[0]=1,i[1]=0,i[2]=0,i[3]=0,i[4]=0,i[5]=1,i[6]=0,i[7]=0,i[8]=0,i[9]=0,i[10]=1,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,i;f=h-x,p=g-S,m=_-C;let w=f,T=p,E=m;return a=1/Math.sqrt(f*f+p*p+m*m),f*=a,p*=a,m*=a,[o,s,c]=function(e,t,n,r,i,a,o,s,c,l){if(!i&&!a&&!o||!t&&!n&&!r)return rf(e,0,0,0);if((n*o-r*a!==0||r*i-t*o!==0||t*a-n*i!==0)&&(rf(e,n*l-r*c,r*s-t*l,t*c-n*s),e[0]||e[1]||e[2]))return e;let u=Math.abs(s),d=Math.abs(c),f=Math.abs(l),p=u>=d&&u>=f?Math.sign(t)*Math.sign(s):d>=f?Math.sign(n)*Math.sign(c):Math.sign(r)*Math.sign(l);return f<=u&&f<=d?rf(e,p*c,-p*s,0):u<=d?rf(e,0,p*l,-p*c):rf(e,-p*l,0,p*s)}(af,v,y,b,w,T,E,f,p,m),l=p*c-m*s,u=m*o-f*c,d=f*s-p*o,(a=Math.sqrt(l*l+u*u+d*d))?(a=1/a,l*=a,u*=a,d*=a):d=u=l=0,e[0]=o,e[1]=l,e[2]=f,e[3]=0,e[4]=s,e[5]=u,e[6]=p,e[7]=0,e[8]=c,e[9]=d,e[10]=m,e[11]=0,e[12]=-(o*h+s*g+c*_),e[13]=-(l*h+u*g+d*_),e[14]=-(f*h+p*g+m*_),e[15]=1,e}(this,t,n,r),this.check()}ortho(e){let{left:t,right:n,bottom:r,top:i,near:a=uf,far:o=df}=e;return nf(this,t,n,r,i,a,o),this.check()}orthographic(e){let{fovy:t=cf,aspect:n=lf,focalDistance:r=1,near:i=uf,far:a=df}=e;hf(t);let o=t/2,s=r*Math.tan(o),c=s*n;return this.ortho({left:-c,right:c,bottom:-s,top:s,near:i,far:a})}perspective(e){let{fovy:t=45*Math.PI/180,aspect:n=1,near:r=.1,far:i=500}=e;return hf(t),tf(this,t,n,r,i),this.check()}determinant(){return function(e){let t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=n*s-r*o,b=l*m-u*p,x=l*h-d*p,S=u*h-d*m,C=t*S-n*x+r*b,w=a*S-o*x+s*b,T=l*y-u*v+d*_,E=p*y-m*v+h*_;return c*C-i*w+g*T-f*E}(this)}getScale(e=[-0,-0,-0]){return e[0]=Math.sqrt(this[0]*this[0]+this[1]*this[1]+this[2]*this[2]),e[1]=Math.sqrt(this[4]*this[4]+this[5]*this[5]+this[6]*this[6]),e[2]=Math.sqrt(this[8]*this[8]+this[9]*this[9]+this[10]*this[10]),e}getTranslation(e=[-0,-0,-0]){return e[0]=this[12],e[1]=this[13],e[2]=this[14],e}getRotation(e,t){let{rotation:n,scale:r}=of(this);if(e||=Array(16),t)for(let e=0;e<3;e++)t[e]=r[e];for(let t=0;t<16;t++)e[t]=0;for(let t=0;t<9;t++)e[Math.floor(t/3)*4+t%3]=n[t];return e[15]=1,e}getRotationMatrix3(e,t){let{rotation:n,scale:r}=of(this);if(e||=Array(9),t)for(let e=0;e<3;e++)t[e]=r[e];for(let t=0;t<9;t++)e[t]=n[t];return e}transpose(){return function(e,t){if(e===t){let n=t[1],r=t[2],i=t[3],a=t[6],o=t[7],s=t[11];e[1]=t[4],e[2]=t[8],e[3]=t[12],e[4]=n,e[6]=t[9],e[7]=t[13],e[8]=r,e[9]=a,e[11]=t[14],e[12]=i,e[13]=o,e[14]=s}else e[0]=t[0],e[1]=t[4],e[2]=t[8],e[3]=t[12],e[4]=t[1],e[5]=t[5],e[6]=t[9],e[7]=t[13],e[8]=t[2],e[9]=t[6],e[10]=t[10],e[11]=t[14],e[12]=t[3],e[13]=t[7],e[14]=t[11],e[15]=t[15];return e}(this,this),this.check()}invert(){return Sd(this,this),this.check()}multiplyLeft(e){return Cd(this,e,this),this.check()}multiplyRight(e){return Cd(this,this,e),this.check()}rotateX(e){return Ed(this,this,e),this.check()}rotateY(e){return function(e,t,n){let r=Math.sin(n),i=Math.cos(n),a=t[0],o=t[1],s=t[2],c=t[3],l=t[8],u=t[9],d=t[10],f=t[11];return t!==e&&(e[4]=t[4],e[5]=t[5],e[6]=t[6],e[7]=t[7],e[12]=t[12],e[13]=t[13],e[14]=t[14],e[15]=t[15]),e[0]=a*i-l*r,e[1]=o*i-u*r,e[2]=s*i-d*r,e[3]=c*i-f*r,e[8]=a*r+l*i,e[9]=o*r+u*i,e[10]=s*r+d*i,e[11]=c*r+f*i,e}(this,this,e),this.check()}rotateZ(e){return ef(this,this,e),this.check()}rotateXYZ(e){return this.rotateX(e[0]).rotateY(e[1]).rotateZ(e[2])}rotateAxis(e,t){return function(e,t,n,r){let i=r[0],a=r[1],o=r[2],s=Math.sqrt(i*i+a*a+o*o),c,l,u,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,ee,te,O,ne;return s<1e-6?null:(s=1/s,i*=s,a*=s,o*=s,l=Math.sin(n),c=Math.cos(n),u=1-c,d=t[0],f=t[1],p=t[2],m=t[3],h=t[4],g=t[5],_=t[6],v=t[7],y=t[8],b=t[9],x=t[10],S=t[11],C=i*i*u+c,w=a*i*u+o*l,T=o*i*u-a*l,E=i*a*u-o*l,D=a*a*u+c,ee=o*a*u+i*l,te=i*o*u+a*l,O=a*o*u-i*l,ne=o*o*u+c,e[0]=d*C+h*w+y*T,e[1]=f*C+g*w+b*T,e[2]=p*C+_*w+x*T,e[3]=m*C+v*w+S*T,e[4]=d*E+h*D+y*ee,e[5]=f*E+g*D+b*ee,e[6]=p*E+_*D+x*ee,e[7]=m*E+v*D+S*ee,e[8]=d*te+h*O+y*ne,e[9]=f*te+g*O+b*ne,e[10]=p*te+_*O+x*ne,e[11]=m*te+v*O+S*ne,t!==e&&(e[12]=t[12],e[13]=t[13],e[14]=t[14],e[15]=t[15]),e)}(this,this,e,t),this.check()}scale(e){return Td(this,this,Array.isArray(e)?e:[e,e,e]),this.check()}translate(e){return wd(this,this,e),this.check()}transform(e,t){return e.length===4?(t=sf(t||[-0,-0,-0,-0],e,this),od(t,4),t):this.transformAsPoint(e,t)}transformAsPoint(e,t){let{length:n}=e,r;switch(n){case 2:r=fd(t||[-0,-0],e,this);break;case 3:r=gd(t||[-0,-0,-0],e,this);break;default:throw Error(`Illegal vector`)}return od(r,e.length),r}transformAsVector(e,t){let n;switch(e.length){case 2:n=md(t||[-0,-0],e,this);break;case 3:n=hd(t||[-0,-0,-0],e,this);break;default:throw Error(`Illegal vector`)}return od(n,e.length),n}makeRotationX(e){return this.identity().rotateX(e)}makeTranslation(e,t,n){return this.identity().translate([e,t,n])}},pf,mf;function hf(e){if(e>Math.PI*2)throw Error(`expected radians`)}function gf(e,t=[],n=0){let r=Math.fround(e),i=e-r;return t[n]=r,t[n+1]=i,t}function _f(e,t=!0){return e??t}function vf(e=[0,0,0],t=!0){if(xf(e)&&e.length===3)return e;let n=bf(e,t)?255:1;return[e[0]/n,e[1]/n,e[2]/n]}function yf(e,t=!0){let n=Number.isFinite(e[3]);if(xf(e)&&e.length===4&&n)return e;let r=bf(e,t)?255:1;return[e[0]/r,e[1]/r,e[2]/r,n?e[3]/r:1]}function bf(e,t){return Array.isArray(e)?t:`BYTES_PER_ELEMENT`in e&&e.BYTES_PER_ELEMENT===1}function xf(e){let t=Object.prototype.toString.call(e);return ArrayBuffer.isView(e)&&(t===`[object Float16Array]`||t===`[object Float32Array]`||t===`[object Float64Array]`)}var Sf=`
layout(std140) uniform fp64arithmeticUniforms {
  uniform float ONE;
  uniform float SPLIT;
} fp64;

/*
About LUMA_FP64_CODE_ELIMINATION_WORKAROUND

The purpose of this workaround is to prevent shader compilers from
optimizing away necessary arithmetic operations by swapping their sequences
or transform the equation to some 'equivalent' form.

These helpers implement Dekker/Veltkamp-style error tracking. If the compiler
folds constants or reassociates the arithmetic, the high/low split can stop
tracking the rounding error correctly. That failure mode tends to look fine in
simple coordinate setup, but then breaks down inside iterative arithmetic such
as fp64 Mandelbrot loops.

The method is to multiply an artifical variable, ONE, which will be known to
the compiler to be 1 only at runtime. The whole expression is then represented
as a polynomial with respective to ONE. In the coefficients of all terms, only one a
and one b should appear

err = (a + b) * ONE^6 - a * ONE^5 - (a + b) * ONE^4 + a * ONE^3 - b - (a + b) * ONE^2 + a * ONE
*/

float prevent_fp64_optimization(float value) {
#if defined(LUMA_FP64_CODE_ELIMINATION_WORKAROUND)
  return value + fp64.ONE * 0.0;
#else
  return value;
#endif
}

// Divide float number to high and low floats to extend fraction bits
vec2 split(float a) {
  // Keep SPLIT as a runtime uniform so the compiler cannot fold the Dekker
  // split into a constant expression and reassociate the recovery steps.
  float split = prevent_fp64_optimization(fp64.SPLIT);
  float t = prevent_fp64_optimization(a * split);
  float temp = t - a;
  float a_hi = t - temp;
  float a_lo = a - a_hi;
  return vec2(a_hi, a_lo);
}

// Divide float number again when high float uses too many fraction bits
vec2 split2(vec2 a) {
  vec2 b = split(a.x);
  b.y += a.y;
  return b;
}

// Special sum operation when a > b
vec2 quickTwoSum(float a, float b) {
#if defined(LUMA_FP64_CODE_ELIMINATION_WORKAROUND)
  float sum = (a + b) * fp64.ONE;
  float err = b - (sum - a) * fp64.ONE;
#else
  float sum = a + b;
  float err = b - (sum - a);
#endif
  return vec2(sum, err);
}

// General sum operation
vec2 twoSum(float a, float b) {
  float s = (a + b);
#if defined(LUMA_FP64_CODE_ELIMINATION_WORKAROUND)
  float v = (s * fp64.ONE - a) * fp64.ONE;
  float err = (a - (s - v) * fp64.ONE) * fp64.ONE * fp64.ONE * fp64.ONE + (b - v);
#else
  float v = s - a;
  float err = (a - (s - v)) + (b - v);
#endif
  return vec2(s, err);
}

vec2 twoSub(float a, float b) {
  float s = (a - b);
#if defined(LUMA_FP64_CODE_ELIMINATION_WORKAROUND)
  float v = (s * fp64.ONE - a) * fp64.ONE;
  float err = (a - (s - v) * fp64.ONE) * fp64.ONE * fp64.ONE * fp64.ONE - (b + v);
#else
  float v = s - a;
  float err = (a - (s - v)) - (b + v);
#endif
  return vec2(s, err);
}

vec2 twoSqr(float a) {
  float prod = a * a;
  vec2 a_fp64 = split(a);
#if defined(LUMA_FP64_CODE_ELIMINATION_WORKAROUND)
  float err = ((a_fp64.x * a_fp64.x - prod) * fp64.ONE + 2.0 * a_fp64.x *
    a_fp64.y * fp64.ONE * fp64.ONE) + a_fp64.y * a_fp64.y * fp64.ONE * fp64.ONE * fp64.ONE;
#else
  float err = ((a_fp64.x * a_fp64.x - prod) + 2.0 * a_fp64.x * a_fp64.y) + a_fp64.y * a_fp64.y;
#endif
  return vec2(prod, err);
}

vec2 twoProd(float a, float b) {
  float prod = a * b;
  vec2 a_fp64 = split(a);
  vec2 b_fp64 = split(b);
  // twoProd is especially sensitive because mul_fp64 and div_fp64 both depend
  // on the split terms and cross terms staying in the original evaluation
  // order. If the compiler folds or reassociates them, the low part tends to
  // collapse to zero or NaN on some drivers.
  float highProduct = prevent_fp64_optimization(a_fp64.x * b_fp64.x);
  float crossProduct1 = prevent_fp64_optimization(a_fp64.x * b_fp64.y);
  float crossProduct2 = prevent_fp64_optimization(a_fp64.y * b_fp64.x);
  float lowProduct = prevent_fp64_optimization(a_fp64.y * b_fp64.y);
#if defined(LUMA_FP64_CODE_ELIMINATION_WORKAROUND)
  float err1 = (highProduct - prod) * fp64.ONE;
  float err2 = crossProduct1 * fp64.ONE * fp64.ONE;
  float err3 = crossProduct2 * fp64.ONE * fp64.ONE * fp64.ONE;
  float err4 = lowProduct * fp64.ONE * fp64.ONE * fp64.ONE * fp64.ONE;
#else
  float err1 = highProduct - prod;
  float err2 = crossProduct1;
  float err3 = crossProduct2;
  float err4 = lowProduct;
#endif
  float err = ((err1 + err2) + err3) + err4;
  return vec2(prod, err);
}

vec2 sum_fp64(vec2 a, vec2 b) {
  vec2 s, t;
  s = twoSum(a.x, b.x);
  t = twoSum(a.y, b.y);
  s.y += t.x;
  s = quickTwoSum(s.x, s.y);
  s.y += t.y;
  s = quickTwoSum(s.x, s.y);
  return s;
}

vec2 sub_fp64(vec2 a, vec2 b) {
  vec2 s, t;
  s = twoSub(a.x, b.x);
  t = twoSub(a.y, b.y);
  s.y += t.x;
  s = quickTwoSum(s.x, s.y);
  s.y += t.y;
  s = quickTwoSum(s.x, s.y);
  return s;
}

vec2 mul_fp64(vec2 a, vec2 b) {
  vec2 prod = twoProd(a.x, b.x);
  // y component is for the error
  prod.y += a.x * b.y;
#if defined(LUMA_FP64_HIGH_BITS_OVERFLOW_WORKAROUND)
  prod = split2(prod);
#endif
  prod = quickTwoSum(prod.x, prod.y);
  prod.y += a.y * b.x;
#if defined(LUMA_FP64_HIGH_BITS_OVERFLOW_WORKAROUND)
  prod = split2(prod);
#endif
  prod = quickTwoSum(prod.x, prod.y);
  return prod;
}

vec2 div_fp64(vec2 a, vec2 b) {
  float xn = 1.0 / b.x;
#if defined(LUMA_FP64_HIGH_BITS_OVERFLOW_WORKAROUND)
  vec2 yn = mul_fp64(a, vec2(xn, 0));
#else
  vec2 yn = a * xn;
#endif
  float diff = (sub_fp64(a, mul_fp64(b, yn))).x;
  vec2 prod = twoProd(xn, diff);
  return sum_fp64(yn, prod);
}

vec2 sqrt_fp64(vec2 a) {
  if (a.x == 0.0 && a.y == 0.0) return vec2(0.0, 0.0);
  if (a.x < 0.0) return vec2(0.0 / 0.0, 0.0 / 0.0);

  float x = 1.0 / sqrt(a.x);
  float yn = a.x * x;
#if defined(LUMA_FP64_CODE_ELIMINATION_WORKAROUND)
  vec2 yn_sqr = twoSqr(yn) * fp64.ONE;
#else
  vec2 yn_sqr = twoSqr(yn);
#endif
  float diff = sub_fp64(a, yn_sqr).x;
  vec2 prod = twoProd(x * 0.5, diff);
#if defined(LUMA_FP64_HIGH_BITS_OVERFLOW_WORKAROUND)
  return sum_fp64(split(yn), prod);
#else
  return sum_fp64(vec2(yn, 0.0), prod);
#endif
}
`,Cf=`struct Fp64F32Bits {
  sign: u32,
  baseExponent: i32,
  significand: u32,
  isZero: bool,
  isInf: bool,
  isNan: bool,
};

// Decode an f32 as (-1)^sign * significand * 2^baseExponent.
fn fp64_decode_f32_bits(bits: u32) -> Fp64F32Bits {
  let sign = bits >> 31u;
  let exponentBits = (bits >> 23u) & 0xffu;
  let fraction = bits & 0x7fffffu;

  if (exponentBits == 0xffu) {
    return Fp64F32Bits(sign, 0, 0u, false, fraction == 0u, fraction != 0u);
  }
  if (exponentBits == 0u) {
    return Fp64F32Bits(sign, -149, fraction, fraction == 0u, false, false);
  }
  return Fp64F32Bits(sign, i32(exponentBits) - 150, 0x800000u | fraction, false, false, false);
}

fn fp64_f32_magnitude_compare(aBits: u32, bBits: u32) -> i32 {
  let aMagnitude = aBits & 0x7fffffffu;
  let bMagnitude = bBits & 0x7fffffffu;
  if (aMagnitude == bMagnitude) {
    return 0;
  }
  return select(-1, 1, aMagnitude > bMagnitude);
}

fn fp64_make_residual_f32_bits(
  exactSign: u32,
  exactMagnitude: vec2u,
  exactBaseExponent: i32,
  highBits: u32
) -> u32 {
  if (fp64_u64_is_zero(exactMagnitude)) {
    return 0u;
  }

  let high = fp64_decode_f32_bits(highBits);
  if (high.isInf || high.isNan) {
    return exactSign << 31u;
  }
  if (high.isZero) {
    return fp64_make_f32_bits_from_u64(exactSign, exactMagnitude, exactBaseExponent);
  }

  let commonBaseExponent = min(exactBaseExponent, high.baseExponent);
  let exactShift = exactBaseExponent - commonBaseExponent;
  let highShift = high.baseExponent - commonBaseExponent;

  // A normal two-sum/two-product residual never needs a shift this large.
  // This guard gives deterministic underflow behavior outside that contract.
  if (exactShift >= 64 || highShift >= 64) {
    return exactSign << 31u;
  }

  let exactAligned = fp64_u64_shift_left(exactMagnitude, u32(exactShift));
  let highAligned = fp64_u64_shift_left(vec2u(0u, high.significand), u32(highShift));
  let comparison = fp64_u64_compare(exactAligned, highAligned);
  if (comparison == 0) {
    return 0u;
  }

  var residualSign = exactSign;
  var residualMagnitude: vec2u;
  if (comparison > 0) {
    residualMagnitude = fp64_u64_sub(exactAligned, highAligned);
  } else {
    residualSign = exactSign ^ 1u;
    residualMagnitude = fp64_u64_sub(highAligned, exactAligned);
  }
  return fp64_make_f32_bits_from_u64(
    residualSign,
    residualMagnitude,
    commonBaseExponent
  );
}

fn fp64_split_accumulator_bits(
  sign: u32,
  magnitude: vec2u,
  baseExponent: i32
) -> vec2u {
  let highBits = fp64_make_f32_bits_from_u64(sign, magnitude, baseExponent);
  let lowBits = fp64_make_residual_f32_bits(sign, magnitude, baseExponent, highBits);
  return vec2u(highBits, lowBits);
}

fn fp64_two_sum_integer_bits(aBits: u32, bBits: u32) -> vec2u {
  let a = fp64_decode_f32_bits(aBits);
  let b = fp64_decode_f32_bits(bBits);

  if (a.isNan || b.isNan) {
    return vec2u(0x7fc00000u, 0u);
  }
  if (a.isInf || b.isInf) {
    if (a.isInf && b.isInf && a.sign != b.sign) {
      return vec2u(0x7fc00000u, 0u);
    }
    return select(vec2u(bBits, 0u), vec2u(aBits, 0u), a.isInf);
  }
  if (a.isZero && b.isZero) {
    return vec2u((a.sign & b.sign) << 31u, 0u);
  }
  if (a.isZero) {
    return vec2u(bBits, 0u);
  }
  if (b.isZero) {
    return vec2u(aBits, 0u);
  }

  let exponentDifference = select(
    b.baseExponent - a.baseExponent,
    a.baseExponent - b.baseExponent,
    a.baseExponent >= b.baseExponent
  );

  // Beyond half an ulp, rounding cannot change the larger operand. Returning
  // the smaller operand intact also avoids an unbounded integer alignment.
  // At a power-of-two boundary the spacing below the larger operand is half
  // the spacing above it, so an opposite-sign gap-25 operand can still change
  // the rounded high limb. Gap 26 is the first universally safe early-out.
  if (exponentDifference > 25) {
    if (fp64_f32_magnitude_compare(aBits, bBits) >= 0) {
      return vec2u(aBits, bBits);
    }
    return vec2u(bBits, aBits);
  }

  let commonBaseExponent = min(a.baseExponent, b.baseExponent);
  let aMagnitude = fp64_u64_shift_left(
    vec2u(0u, a.significand),
    u32(a.baseExponent - commonBaseExponent)
  );
  let bMagnitude = fp64_u64_shift_left(
    vec2u(0u, b.significand),
    u32(b.baseExponent - commonBaseExponent)
  );

  var resultSign = a.sign;
  var resultMagnitude: vec2u;
  if (a.sign == b.sign) {
    resultMagnitude = fp64_u64_add(aMagnitude, bMagnitude);
  } else {
    let comparison = fp64_u64_compare(aMagnitude, bMagnitude);
    if (comparison == 0) {
      return vec2u(0u, 0u);
    }
    if (comparison > 0) {
      resultMagnitude = fp64_u64_sub(aMagnitude, bMagnitude);
    } else {
      resultSign = b.sign;
      resultMagnitude = fp64_u64_sub(bMagnitude, aMagnitude);
    }
  }

  return fp64_split_accumulator_bits(resultSign, resultMagnitude, commonBaseExponent);
}

fn fp64_two_sum_integer(a: f32, b: f32) -> vec2f {
  let resultBits = fp64_two_sum_integer_bits(bitcast<u32>(a), bitcast<u32>(b));
  return vec2f(bitcast<f32>(resultBits.x), bitcast<f32>(resultBits.y));
}

fn fp64_multiply_significands(a: u32, b: u32) -> vec2u {
  let aLow = a & 0xffffu;
  let aHigh = a >> 16u;
  let bLow = b & 0xffffu;
  let bHigh = b >> 16u;
  let lowProduct = aLow * bLow;
  let crossProduct = aLow * bHigh + aHigh * bLow;
  let highProduct = aHigh * bHigh;

  var result = vec2u(0u, lowProduct);
  result = fp64_u64_add(
    result,
    fp64_u64_shift_left(vec2u(0u, crossProduct), 16u)
  );
  result = fp64_u64_add(result, vec2u(highProduct, 0u));
  return result;
}

fn fp64_two_prod_integer_bits(aBits: u32, bBits: u32) -> vec2u {
  let a = fp64_decode_f32_bits(aBits);
  let b = fp64_decode_f32_bits(bBits);
  let resultSign = a.sign ^ b.sign;

  if (a.isNan || b.isNan || ((a.isZero || b.isZero) && (a.isInf || b.isInf))) {
    return vec2u(0x7fc00000u, 0u);
  }
  if (a.isInf || b.isInf) {
    return vec2u((resultSign << 31u) | 0x7f800000u, resultSign << 31u);
  }
  if (a.isZero || b.isZero) {
    return vec2u(resultSign << 31u, resultSign << 31u);
  }

  let magnitude = fp64_multiply_significands(a.significand, b.significand);
  return fp64_split_accumulator_bits(
    resultSign,
    magnitude,
    a.baseExponent + b.baseExponent
  );
}

fn fp64_two_prod_integer(a: f32, b: f32) -> vec2f {
  let resultBits = fp64_two_prod_integer_bits(bitcast<u32>(a), bitcast<u32>(b));
  return vec2f(bitcast<f32>(resultBits.x), bitcast<f32>(resultBits.y));
}

fn fp64_round_add_integer(a: f32, b: f32) -> f32 {
  return fp64_two_sum_integer(a, b).x;
}

fn fp64_round_mul_integer(a: f32, b: f32) -> f32 {
  return fp64_two_prod_integer(a, b).x;
}

#ifndef LUMA_FP64_PREDICATE_ONLY
fn fp64_f32_finite_exponent(value: Fp64F32Bits) -> i32 {
  let mostSignificantBit = 31u - countLeadingZeros(value.significand);
  return value.baseExponent + i32(mostSignificantBit);
}

fn fp64_scale_f32_integer(value: f32, exponent: i32) -> f32 {
  let decoded = fp64_decode_f32_bits(bitcast<u32>(value));
  if (decoded.isZero || decoded.isInf || decoded.isNan) {
    return value;
  }
  let resultBits = fp64_make_f32_bits_from_u64(
    decoded.sign,
    vec2u(0u, decoded.significand),
    decoded.baseExponent + exponent
  );
  return bitcast<f32>(resultBits);
}

// Divide normalized significands so the hardware operation cannot overflow,
// underflow, or flush a subnormal result. Reapply the exponent with integer
// packing, which also produces subnormal correction limbs without relying on
// floating-point arithmetic to preserve them.
fn fp64_divide_f32_integer(aValue: f32, bValue: f32) -> f32 {
  let a = fp64_decode_f32_bits(bitcast<u32>(aValue));
  let b = fp64_decode_f32_bits(bitcast<u32>(bValue));
  if (a.isZero || b.isZero || a.isInf || b.isInf || a.isNan || b.isNan) {
    return aValue / bValue;
  }

  let aMostSignificantBit = 31u - countLeadingZeros(a.significand);
  let bMostSignificantBit = 31u - countLeadingZeros(b.significand);
  let normalizedABits = fp64_make_f32_bits_from_u64(
    a.sign,
    vec2u(0u, a.significand),
    -i32(aMostSignificantBit)
  );
  let normalizedBBits = fp64_make_f32_bits_from_u64(
    b.sign,
    vec2u(0u, b.significand),
    -i32(bMostSignificantBit)
  );
  let normalizedQuotient = bitcast<f32>(normalizedABits) / bitcast<f32>(normalizedBBits);
  let quotient = fp64_decode_f32_bits(bitcast<u32>(normalizedQuotient));
  let exponentShift =
    a.baseExponent + i32(aMostSignificantBit) -
    b.baseExponent - i32(bMostSignificantBit);
  let quotientBits = fp64_make_f32_bits_from_u64(
    quotient.sign,
    vec2u(0u, quotient.significand),
    quotient.baseExponent + exponentShift
  );
  return bitcast<f32>(quotientBits);
}
#endif

`,wf={name:`fp64arithmetic`,source:`struct Fp64ArithmeticUniforms {
  ONE: f32,
  SPLIT: f32,
};

@group(0) @binding(auto) var<uniform> fp64arithmetic : Fp64ArithmeticUniforms;

#ifndef LUMA_FP64_F32_INPUT_ONLY
struct Fp64Bits {
  sign: u32,
  exponent: i32,
  significand: vec2u,
  isZero: bool,
  isInf: bool,
  isNan: bool,
};
#endif

#ifndef LUMA_FP64_PREDICATE_ONLY
fn fp64_nan(seed: f32) -> f32 {
  let nanBits = 0x7fc00000u | select(0u, 1u, seed < 0.0);
  return bitcast<f32>(nanBits);
}
#endif

fn fp64_u64_is_zero(value: vec2u) -> bool {
  return value.x == 0u && value.y == 0u;
}

fn fp64_u64_compare(a: vec2u, b: vec2u) -> i32 {
  if (a.x != b.x) {
    return select(-1, 1, a.x > b.x);
  }
  if (a.y != b.y) {
    return select(-1, 1, a.y > b.y);
  }
  return 0;
}

fn fp64_u64_add(a: vec2u, b: vec2u) -> vec2u {
  let low = a.y + b.y;
  let carry = select(0u, 1u, low < a.y);
  return vec2u(a.x + b.x + carry, low);
}

fn fp64_u64_sub(a: vec2u, b: vec2u) -> vec2u {
  let borrow = select(0u, 1u, a.y < b.y);
  return vec2u(a.x - b.x - borrow, a.y - b.y);
}

fn fp64_u64_shift_left(value: vec2u, shift: u32) -> vec2u {
  if (shift == 0u) {
    return value;
  }
  if (shift < 32u) {
    return vec2u((value.x << shift) | (value.y >> (32u - shift)), value.y << shift);
  }
  if (shift == 32u) {
    return vec2u(value.y, 0u);
  }
  if (shift < 64u) {
    return vec2u(value.y << (shift - 32u), 0u);
  }
  return vec2u(0u);
}

fn fp64_u64_shift_right(value: vec2u, shift: u32) -> vec2u {
  if (shift == 0u) {
    return value;
  }
  if (shift < 32u) {
    return vec2u(value.x >> shift, (value.y >> shift) | (value.x << (32u - shift)));
  }
  if (shift == 32u) {
    return vec2u(0u, value.x);
  }
  if (shift < 64u) {
    return vec2u(0u, value.x >> (shift - 32u));
  }
  return vec2u(0u);
}

fn fp64_u64_get_bit(value: vec2u, bitIndex: u32) -> bool {
  if (bitIndex >= 64u) {
    return false;
  }
  if (bitIndex >= 32u) {
    return ((value.x >> (bitIndex - 32u)) & 1u) != 0u;
  }
  return ((value.y >> bitIndex) & 1u) != 0u;
}

fn fp64_u64_has_bits_below(value: vec2u, bitCount: u32) -> bool {
  if (bitCount == 0u) {
    return false;
  }
  if (bitCount >= 64u) {
    return !fp64_u64_is_zero(value);
  }
  if (bitCount > 32u) {
    let highBitCount = bitCount - 32u;
    let highMask = (1u << highBitCount) - 1u;
    return value.y != 0u || (value.x & highMask) != 0u;
  }
  if (bitCount == 32u) {
    return value.y != 0u;
  }
  let lowMask = (1u << bitCount) - 1u;
  return (value.y & lowMask) != 0u;
}

#ifndef LUMA_FP64_F32_INPUT_ONLY
fn fp64_u64_shift_right_sticky(value: vec2u, shift: u32) -> vec2u {
  var shifted = fp64_u64_shift_right(value, shift);
  if (fp64_u64_has_bits_below(value, shift)) {
    shifted.y = shifted.y | 1u;
  }
  return shifted;
}
#endif

fn fp64_u64_count_leading_zeros(value: vec2u) -> u32 {
  if (value.x != 0u) {
    return countLeadingZeros(value.x);
  }
  return 32u + countLeadingZeros(value.y);
}

fn fp64_round_shift_right_to_u32(value: vec2u, shift: u32) -> u32 {
  if (shift == 0u) {
    return value.y;
  }

  let truncated = fp64_u64_shift_right(value, shift);
  var rounded = truncated.y;
  let guard = fp64_u64_get_bit(value, shift - 1u);
  let hasTrailingBits = fp64_u64_has_bits_below(value, shift - 1u);
  if (guard && (hasTrailingBits || (rounded & 1u) == 1u)) {
    rounded = rounded + 1u;
  }
  return rounded;
}

#ifndef LUMA_FP64_F32_INPUT_ONLY
fn fp64_round_shift_right(value: vec2u, shift: u32) -> vec2u {
  if (shift == 0u) {
    return value;
  }

  var rounded = fp64_u64_shift_right(value, shift);
  let guard = fp64_u64_get_bit(value, shift - 1u);
  let hasTrailingBits = fp64_u64_has_bits_below(value, shift - 1u);
  if (guard && (hasTrailingBits || (rounded.y & 1u) == 1u)) {
    rounded = fp64_u64_add(rounded, vec2u(0u, 1u));
  }
  return rounded;
}
#endif

fn fp64_make_f32_bits_from_u64(sign: u32, significand: vec2u, baseExponent: i32) -> u32 {
  if (fp64_u64_is_zero(significand)) {
    return sign << 31u;
  }

  let leadingZeros = fp64_u64_count_leading_zeros(significand);
  let mostSignificantBit = 63u - leadingZeros;
  var exponent = baseExponent + i32(mostSignificantBit);

  if (exponent > 127) {
    return (sign << 31u) | 0x7f800000u;
  }

  if (exponent >= -126) {
    let shift = i32(mostSignificantBit) - 23;
    var significand24: u32;
    if (shift > 0) {
      significand24 = fp64_round_shift_right_to_u32(significand, u32(shift));
    } else {
      significand24 = fp64_u64_shift_left(significand, u32(-shift)).y;
    }

    if (significand24 >= 0x1000000u) {
      significand24 = significand24 >> 1u;
      exponent = exponent + 1;
      if (exponent > 127) {
        return (sign << 31u) | 0x7f800000u;
      }
    }

    return (sign << 31u) | (u32(exponent + 127) << 23u) | (significand24 & 0x7fffffu);
  }

  let scaleExponent = baseExponent + 149;
  var mantissa: u32;
  if (scaleExponent >= 0) {
    mantissa = fp64_u64_shift_left(significand, u32(scaleExponent)).y;
  } else {
    mantissa = fp64_round_shift_right_to_u32(significand, u32(-scaleExponent));
  }

  if (mantissa >= 0x800000u) {
    return (sign << 31u) | 0x00800000u;
  }
  return (sign << 31u) | mantissa;
}

#ifndef LUMA_FP64_F32_INPUT_ONLY
fn fp64_decode_bits(bits: vec2u) -> Fp64Bits {
  let sign = bits.x >> 31u;
  let exponentBits = (bits.x >> 20u) & 0x7ffu;
  let fractionHigh = bits.x & 0xfffffu;
  let fractionLow = bits.y;
  let fraction = vec2u(fractionHigh, fractionLow);

  if (exponentBits == 0x7ffu) {
    let isInf = fp64_u64_is_zero(fraction);
    return Fp64Bits(sign, 0, vec2u(0u), false, isInf, !isInf);
  }

  if (exponentBits == 0u) {
    let isZero = fp64_u64_is_zero(fraction);
    return Fp64Bits(sign, -1022, fraction, isZero, false, false);
  }

  return Fp64Bits(sign, i32(exponentBits) - 1023, vec2u((1u << 20u) | fractionHigh, fractionLow), false, false, false);
}

fn fp64_finite_magnitude_compare(a: Fp64Bits, b: Fp64Bits) -> i32 {
  if (a.exponent != b.exponent) {
    return select(-1, 1, a.exponent > b.exponent);
  }
  return fp64_u64_compare(a.significand, b.significand);
}
#endif

#ifndef LUMA_FP64_F32_INPUT_ONLY
struct Fp64RawF32Bits {
  sign: u32,
  baseExponent: i32,
  significand: u32,
  isZero: bool,
  isInf: bool,
  isNan: bool,
};

// Decode an f32 as (-1)^sign * significand * 2^baseExponent. This shared
// integer representation lets normalization remain independent of the
// selected double-single arithmetic implementation.
fn fp64_decode_raw_f32_bits(bits: u32) -> Fp64RawF32Bits {
  let sign = bits >> 31u;
  let exponentBits = (bits >> 23u) & 0xffu;
  let fraction = bits & 0x7fffffu;

  if (exponentBits == 0xffu) {
    return Fp64RawF32Bits(sign, 0, 0u, false, fraction == 0u, fraction != 0u);
  }
  if (exponentBits == 0u) {
    return Fp64RawF32Bits(sign, -149, fraction, fraction == 0u, false, false);
  }
  return Fp64RawF32Bits(
    sign,
    i32(exponentBits) - 150,
    0x800000u | fraction,
    false,
    false,
    false
  );
}

fn fp64_raw_f32_magnitude_compare(aBits: u32, bBits: u32) -> i32 {
  let aMagnitude = aBits & 0x7fffffffu;
  let bMagnitude = bBits & 0x7fffffffu;
  if (aMagnitude == bMagnitude) {
    return 0;
  }
  return select(-1, 1, aMagnitude > bMagnitude);
}

fn fp64_make_raw_residual_f32_bits(
  exactSign: u32,
  exactMagnitude: vec2u,
  exactBaseExponent: i32,
  highBits: u32
) -> u32 {
  if (fp64_u64_is_zero(exactMagnitude)) {
    return 0u;
  }

  let high = fp64_decode_raw_f32_bits(highBits);
  if (high.isInf || high.isNan) {
    return 0u;
  }
  if (high.isZero) {
    return fp64_make_f32_bits_from_u64(exactSign, exactMagnitude, exactBaseExponent);
  }

  let commonBaseExponent = min(exactBaseExponent, high.baseExponent);
  let exactShift = exactBaseExponent - commonBaseExponent;
  let highShift = high.baseExponent - commonBaseExponent;
  if (exactShift >= 64 || highShift >= 64) {
    return 0u;
  }

  let exactAligned = fp64_u64_shift_left(exactMagnitude, u32(exactShift));
  let highAligned = fp64_u64_shift_left(vec2u(0u, high.significand), u32(highShift));
  let comparison = fp64_u64_compare(exactAligned, highAligned);
  if (comparison == 0) {
    return 0u;
  }

  var residualSign = exactSign;
  var residualMagnitude: vec2u;
  if (comparison > 0) {
    residualMagnitude = fp64_u64_sub(exactAligned, highAligned);
  } else {
    residualSign = exactSign ^ 1u;
    residualMagnitude = fp64_u64_sub(highAligned, exactAligned);
  }
  return fp64_make_f32_bits_from_u64(
    residualSign,
    residualMagnitude,
    commonBaseExponent
  );
}

fn fp64_split_raw_accumulator_bits(
  sign: u32,
  magnitude: vec2u,
  baseExponent: i32
) -> vec2u {
  if (fp64_u64_is_zero(magnitude)) {
    return vec2u(0u);
  }
  let highBits = fp64_make_f32_bits_from_u64(sign, magnitude, baseExponent);
  let rawLowBits = fp64_make_raw_residual_f32_bits(sign, magnitude, baseExponent, highBits);
  let lowBits = select(rawLowBits, 0u, (rawLowBits & 0x7fffffffu) == 0u);
  if ((highBits & 0x7fffffffu) == 0u && (lowBits & 0x7fffffffu) == 0u) {
    return vec2u(0u);
  }
  return vec2u(highBits, lowBits);
}
#endif

#ifndef LUMA_FP64_F32_INPUT_ONLY
// Round an arithmetic accumulator to binary64 before splitting it. The
// aligned add/subtract paths retain three guard bits plus a sticky bit, which
// is sufficient for round-to-nearest-even at the binary64 boundary.
fn fp64_split_binary64_accumulator_bits(
  sign: u32,
  magnitude: vec2u,
  baseExponent: i32
) -> vec2u {
  if (fp64_u64_is_zero(magnitude)) {
    return vec2u(0u);
  }

  let mostSignificantBit = 63u - fp64_u64_count_leading_zeros(magnitude);
  let exponent = baseExponent + i32(mostSignificantBit);
  if (exponent > 1023) {
    return vec2u((sign << 31u) | 0x7f800000u, 0u);
  }

  var roundedMagnitude = magnitude;
  var roundedBaseExponent = baseExponent;
  if (exponent >= -1022) {
    if (mostSignificantBit > 52u) {
      let shift = mostSignificantBit - 52u;
      roundedMagnitude = fp64_round_shift_right(magnitude, shift);
      roundedBaseExponent = baseExponent + i32(shift);
    }
  } else {
    let shift = -1074 - baseExponent;
    if (shift > 0) {
      roundedMagnitude = fp64_round_shift_right(magnitude, u32(shift));
      roundedBaseExponent = -1074;
    }
  }

  if (fp64_u64_is_zero(roundedMagnitude)) {
    return vec2u(0u);
  }
  return fp64_split_raw_accumulator_bits(sign, roundedMagnitude, roundedBaseExponent);
}
#endif

#ifndef LUMA_FP64_PREDICATE_ONLY
fn fp64_add_raw_f32_bits(aBits: u32, bBits: u32) -> vec2u {
  let a = fp64_decode_raw_f32_bits(aBits);
  let b = fp64_decode_raw_f32_bits(bBits);

  if (a.isNan || b.isNan) {
    return vec2u(0x7fc00000u, 0u);
  }
  if (a.isInf || b.isInf) {
    if (a.isInf && b.isInf && a.sign != b.sign) {
      return vec2u(0x7fc00000u, 0u);
    }
    return select(vec2u(bBits, 0u), vec2u(aBits, 0u), a.isInf);
  }
  if (a.isZero && b.isZero) {
    return vec2u(0u);
  }
  if (a.isZero) {
    return vec2u(bBits, 0u);
  }
  if (b.isZero) {
    return vec2u(aBits, 0u);
  }

  let exponentDifference = abs(a.baseExponent - b.baseExponent);
  if (exponentDifference > 25) {
    if (fp64_raw_f32_magnitude_compare(aBits, bBits) >= 0) {
      return vec2u(aBits, bBits);
    }
    return vec2u(bBits, aBits);
  }

  let commonBaseExponent = min(a.baseExponent, b.baseExponent);
  let aMagnitude = fp64_u64_shift_left(
    vec2u(0u, a.significand),
    u32(a.baseExponent - commonBaseExponent)
  );
  let bMagnitude = fp64_u64_shift_left(
    vec2u(0u, b.significand),
    u32(b.baseExponent - commonBaseExponent)
  );

  var resultSign = a.sign;
  var resultMagnitude: vec2u;
  if (a.sign == b.sign) {
    resultMagnitude = fp64_u64_add(aMagnitude, bMagnitude);
  } else {
    let comparison = fp64_u64_compare(aMagnitude, bMagnitude);
    if (comparison == 0) {
      return vec2u(0u);
    }
    if (comparison > 0) {
      resultMagnitude = fp64_u64_sub(aMagnitude, bMagnitude);
    } else {
      resultSign = b.sign;
      resultMagnitude = fp64_u64_sub(bMagnitude, aMagnitude);
    }
  }

  return fp64_split_raw_accumulator_bits(
    resultSign,
    resultMagnitude,
    commonBaseExponent
  );
}
#endif

#ifndef LUMA_FP64_F32_INPUT_ONLY
fn fp64_add_aligned_magnitudes_to_fp64_bits(
  sign: u32,
  larger: Fp64Bits,
  smaller: Fp64Bits
) -> vec2u {
  let largeSignificand = fp64_u64_shift_left(larger.significand, 3u);
  let smallSignificand = fp64_u64_shift_right_sticky(
    fp64_u64_shift_left(smaller.significand, 3u),
    u32(larger.exponent - smaller.exponent)
  );
  let resultSignificand = fp64_u64_add(largeSignificand, smallSignificand);
  return fp64_split_binary64_accumulator_bits(
    sign,
    resultSignificand,
    larger.exponent - 55
  );
}

fn fp64_sub_aligned_magnitudes_to_fp64_bits(
  sign: u32,
  larger: Fp64Bits,
  smaller: Fp64Bits
) -> vec2u {
  let largeSignificand = fp64_u64_shift_left(larger.significand, 3u);
  let smallSignificand = fp64_u64_shift_right_sticky(
    fp64_u64_shift_left(smaller.significand, 3u),
    u32(larger.exponent - smaller.exponent)
  );
  let resultSignificand = fp64_u64_sub(largeSignificand, smallSignificand);
  return fp64_split_binary64_accumulator_bits(
    sign,
    resultSignificand,
    larger.exponent - 55
  );
}

fn fp64_add_aligned_magnitudes_to_f32_bits(sign: u32, larger: Fp64Bits, smaller: Fp64Bits) -> u32 {
  let largeSignificand = fp64_u64_shift_left(larger.significand, 3u);
  let smallSignificand = fp64_u64_shift_right_sticky(
    fp64_u64_shift_left(smaller.significand, 3u),
    u32(larger.exponent - smaller.exponent)
  );
  let resultSignificand = fp64_u64_add(largeSignificand, smallSignificand);
  return fp64_make_f32_bits_from_u64(sign, resultSignificand, larger.exponent - 55);
}

fn fp64_sub_aligned_magnitudes_to_f32_bits(sign: u32, larger: Fp64Bits, smaller: Fp64Bits) -> u32 {
  let largeSignificand = fp64_u64_shift_left(larger.significand, 3u);
  let smallSignificand = fp64_u64_shift_right_sticky(
    fp64_u64_shift_left(smaller.significand, 3u),
    u32(larger.exponent - smaller.exponent)
  );
  let resultSignificand = fp64_u64_sub(largeSignificand, smallSignificand);
  return fp64_make_f32_bits_from_u64(sign, resultSignificand, larger.exponent - 55);
}

// Subtract two raw binary64 values and round the exact result once to f32.
// The input words are canonical high/low words: .x contains sign/exponent/high
// fraction bits, and .y contains the low 32 fraction bits.
fn sub_fp64u32_to_f32_bits(aBits: vec2u, bBits: vec2u) -> u32 {
  let a = fp64_decode_bits(aBits);
  let b = fp64_decode_bits(bBits);
  let bSubtractionSign = b.sign ^ 1u;

  if (a.isNan || b.isNan) {
    return 0x7fc00000u;
  }
  if (a.isInf && b.isInf) {
    if (a.sign == bSubtractionSign) {
      return (a.sign << 31u) | 0x7f800000u;
    }
    return 0x7fc00000u;
  }
  if (a.isInf) {
    return (a.sign << 31u) | 0x7f800000u;
  }
  if (b.isInf) {
    return (bSubtractionSign << 31u) | 0x7f800000u;
  }
  if (a.isZero && b.isZero) {
    return select(0u, 0x80000000u, a.sign == 1u && b.sign == 0u);
  }

  let magnitudeComparison = fp64_finite_magnitude_compare(a, b);
  if (a.sign == bSubtractionSign) {
    if (magnitudeComparison >= 0) {
      return fp64_add_aligned_magnitudes_to_f32_bits(a.sign, a, b);
    }
    return fp64_add_aligned_magnitudes_to_f32_bits(a.sign, b, a);
  }

  if (magnitudeComparison == 0) {
    return 0u;
  }
  if (magnitudeComparison > 0) {
    return fp64_sub_aligned_magnitudes_to_f32_bits(a.sign, a, b);
  }
  return fp64_sub_aligned_magnitudes_to_f32_bits(bSubtractionSign, b, a);
}

fn sub_fp64u32_to_f32(aBits: vec2u, bBits: vec2u) -> f32 {
  return bitcast<f32>(sub_fp64u32_to_f32_bits(aBits, bBits));
}

// Subtract two raw binary64 values, round once to binary64, then split the
// result into normalized f32 limbs. Finite results must fit within the f32
// exponent range; larger magnitudes map to infinity and smaller magnitudes
// map to zero. The input words use canonical high/low word order.
fn sub_fp64u32_to_fp64_bits(aBits: vec2u, bBits: vec2u) -> vec2u {
  let a = fp64_decode_bits(aBits);
  let b = fp64_decode_bits(bBits);
  let bSubtractionSign = b.sign ^ 1u;

  if (a.isNan || b.isNan) {
    return vec2u(0x7fc00000u, 0u);
  }
  if (a.isInf && b.isInf) {
    if (a.sign == bSubtractionSign) {
      return vec2u((a.sign << 31u) | 0x7f800000u, 0u);
    }
    return vec2u(0x7fc00000u, 0u);
  }
  if (a.isInf) {
    return vec2u((a.sign << 31u) | 0x7f800000u, 0u);
  }
  if (b.isInf) {
    return vec2u((bSubtractionSign << 31u) | 0x7f800000u, 0u);
  }
  if (a.isZero && b.isZero) {
    return vec2u(0u);
  }

  let magnitudeComparison = fp64_finite_magnitude_compare(a, b);
  if (a.sign == bSubtractionSign) {
    if (magnitudeComparison >= 0) {
      return fp64_add_aligned_magnitudes_to_fp64_bits(a.sign, a, b);
    }
    return fp64_add_aligned_magnitudes_to_fp64_bits(a.sign, b, a);
  }

  if (magnitudeComparison == 0) {
    return vec2u(0u);
  }
  if (magnitudeComparison > 0) {
    return fp64_sub_aligned_magnitudes_to_fp64_bits(a.sign, a, b);
  }
  return fp64_sub_aligned_magnitudes_to_fp64_bits(bSubtractionSign, b, a);
}

fn sub_fp64u32_to_fp64(aBits: vec2u, bBits: vec2u) -> vec2f {
  let resultBits = sub_fp64u32_to_fp64_bits(aBits, bBits);
  return vec2f(bitcast<f32>(resultBits.x), bitcast<f32>(resultBits.y));
}
#endif

#ifndef LUMA_FP64_PREDICATE_ONLY
// Zero bits the compiler cannot prove are zero: the uniform ONE is 1.0 at runtime.
// Some WGSL backends compile with fast-math flags (e.g. Firefox WebGPU on Windows, where DXC
// runs without IEEE strictness). There, a float barrier such as \`x + ONE * 0.0\` folds away,
// and the error terms of the double-single transforms are re-associated and lost. An integer
// OR is opaque to floating-point simplification, and unlike XOR two nested barriers do not
// cancel. Each rounding step the transforms rely on gets its own barrier.
fn fp64_runtime_zero_bits() -> u32 {
  return bitcast<u32>(fp64arithmetic.ONE) ^ 0x3f800000u;
}

fn fp64_runtime_zero() -> f32 {
  return bitcast<f32>(fp64_runtime_zero_bits());
}

fn prevent_fp64_optimization(value: f32) -> f32 {
#ifdef LUMA_FP64_CODE_ELIMINATION_WORKAROUND
  return bitcast<f32>(bitcast<u32>(value) | fp64_runtime_zero_bits());
#else
  return value;
#endif
}
#endif

#ifdef LUMA_FP64_INTEGER_ARITHMETIC
${Cf}

#ifndef LUMA_FP64_PREDICATE_ONLY
fn split(a: f32) -> vec2f {
  let aBits = bitcast<u32>(a);
  let decoded = fp64_decode_f32_bits(aBits);
  if (decoded.isZero || decoded.isInf || decoded.isNan) {
    return vec2f(a, 0.0);
  }

  var roundedHigh = decoded.significand >> 12u;
  let remainder = decoded.significand & 0xfffu;
  if (remainder > 0x800u || (remainder == 0x800u && (roundedHigh & 1u) == 1u)) {
    roundedHigh = roundedHigh + 1u;
  }
  var highMagnitude = vec2u(0u, roundedHigh << 12u);
  var highBits = fp64_make_f32_bits_from_u64(
    decoded.sign,
    highMagnitude,
    decoded.baseExponent
  );
  // Rounding the high limb of a maximum-exponent value can overflow even
  // though the original value is finite. Truncate only in that boundary case
  // so split remains an exact finite decomposition.
  if (fp64_decode_f32_bits(highBits).isInf) {
    roundedHigh = decoded.significand >> 12u;
    highMagnitude = vec2u(0u, roundedHigh << 12u);
    highBits = fp64_make_f32_bits_from_u64(
      decoded.sign,
      highMagnitude,
      decoded.baseExponent
    );
  }
  let lowBits = fp64_make_residual_f32_bits(
    decoded.sign,
    vec2u(0u, decoded.significand),
    decoded.baseExponent,
    highBits
  );
  return vec2f(bitcast<f32>(highBits), bitcast<f32>(lowBits));
}

fn split2(a: vec2f) -> vec2f {
  var result = split(a.x);
  result.y = fp64_round_add_integer(result.y, a.y);
  return result;
}
#endif

#ifndef LUMA_FP64_PREDICATE_ONLY
fn quickTwoSum(a: f32, b: f32) -> vec2f {
  return fp64_two_sum_integer(a, b);
}
#endif

fn twoSum(a: f32, b: f32) -> vec2f {
  return fp64_two_sum_integer(a, b);
}

fn twoSub(a: f32, b: f32) -> vec2f {
  let bBits = bitcast<u32>(b) ^ 0x80000000u;
  let resultBits = fp64_two_sum_integer_bits(bitcast<u32>(a), bBits);
  return vec2f(bitcast<f32>(resultBits.x), bitcast<f32>(resultBits.y));
}

#ifndef LUMA_FP64_PREDICATE_ONLY
fn twoSqr(a: f32) -> vec2f {
  return fp64_two_prod_integer(a, a);
}

fn twoProd(a: f32, b: f32) -> vec2f {
  return fp64_two_prod_integer(a, b);
}
#endif

struct Fp64IntegerAccumulator {
  sign: u32,
  magnitude: vec2u,
};

fn fp64_accumulate_f32_integer(
  accumulator: Fp64IntegerAccumulator,
  value: Fp64F32Bits,
  commonBaseExponent: i32
) -> Fp64IntegerAccumulator {
  if (value.isZero) {
    return accumulator;
  }

  let magnitude = fp64_u64_shift_left(
    vec2u(0u, value.significand),
    u32(value.baseExponent - commonBaseExponent)
  );
  if (fp64_u64_is_zero(accumulator.magnitude)) {
    return Fp64IntegerAccumulator(value.sign, magnitude);
  }
  if (accumulator.sign == value.sign) {
    return Fp64IntegerAccumulator(
      accumulator.sign,
      fp64_u64_add(accumulator.magnitude, magnitude)
    );
  }

  let comparison = fp64_u64_compare(accumulator.magnitude, magnitude);
  if (comparison == 0) {
    return Fp64IntegerAccumulator(0u, vec2u(0u));
  }
  if (comparison > 0) {
    return Fp64IntegerAccumulator(
      accumulator.sign,
      fp64_u64_sub(accumulator.magnitude, magnitude)
    );
  }
  return Fp64IntegerAccumulator(
    value.sign,
    fp64_u64_sub(magnitude, accumulator.magnitude)
  );
}

fn fp64_sum_integer_unfused(a: vec2f, b: vec2f) -> vec2f {
  var sum = fp64_two_sum_integer(a.x, b.x);
  let lowSum = fp64_two_sum_integer(a.y, b.y);
  sum.y = fp64_round_add_integer(sum.y, lowSum.x);
  sum = fp64_two_sum_integer(sum.x, sum.y);
  sum.y = fp64_round_add_integer(sum.y, lowSum.y);
  return fp64_two_sum_integer(sum.x, sum.y);
}

fn sum_fp64(a: vec2f, b: vec2f) -> vec2f {
  let aHigh = fp64_decode_f32_bits(bitcast<u32>(a.x));
  let aLow = fp64_decode_f32_bits(bitcast<u32>(a.y));
  let bHigh = fp64_decode_f32_bits(bitcast<u32>(b.x));
  let bLow = fp64_decode_f32_bits(bitcast<u32>(b.y));
  if (
    aHigh.isInf || aHigh.isNan || aLow.isInf || aLow.isNan ||
    bHigh.isInf || bHigh.isNan || bLow.isInf || bLow.isNan
  ) {
    return fp64_sum_integer_unfused(a, b);
  }

  var minimumBaseExponent = 2147483647;
  var maximumBaseExponent = -2147483647;
  if (!aHigh.isZero) {
    minimumBaseExponent = min(minimumBaseExponent, aHigh.baseExponent);
    maximumBaseExponent = max(maximumBaseExponent, aHigh.baseExponent);
  }
  if (!aLow.isZero) {
    minimumBaseExponent = min(minimumBaseExponent, aLow.baseExponent);
    maximumBaseExponent = max(maximumBaseExponent, aLow.baseExponent);
  }
  if (!bHigh.isZero) {
    minimumBaseExponent = min(minimumBaseExponent, bHigh.baseExponent);
    maximumBaseExponent = max(maximumBaseExponent, bHigh.baseExponent);
  }
  if (!bLow.isZero) {
    minimumBaseExponent = min(minimumBaseExponent, bLow.baseExponent);
    maximumBaseExponent = max(maximumBaseExponent, bLow.baseExponent);
  }
  if (maximumBaseExponent < minimumBaseExponent) {
    return vec2f(0.0, 0.0);
  }

  // Four 24-bit significands spanning at most 38 bits fit in the 64-bit
  // accumulator, including the two extra carry bits needed by their sum.
  if (maximumBaseExponent - minimumBaseExponent > 38) {
    return fp64_sum_integer_unfused(a, b);
  }

  var accumulator = Fp64IntegerAccumulator(0u, vec2u(0u));
  accumulator = fp64_accumulate_f32_integer(accumulator, aHigh, minimumBaseExponent);
  accumulator = fp64_accumulate_f32_integer(accumulator, aLow, minimumBaseExponent);
  accumulator = fp64_accumulate_f32_integer(accumulator, bHigh, minimumBaseExponent);
  accumulator = fp64_accumulate_f32_integer(accumulator, bLow, minimumBaseExponent);
  let resultBits = fp64_split_accumulator_bits(
    accumulator.sign,
    accumulator.magnitude,
    minimumBaseExponent
  );
  return vec2f(bitcast<f32>(resultBits.x), bitcast<f32>(resultBits.y));
}

fn sub_fp64(a: vec2f, b: vec2f) -> vec2f {
  let negatedB = vec2f(
    bitcast<f32>(bitcast<u32>(b.x) ^ 0x80000000u),
    bitcast<f32>(bitcast<u32>(b.y) ^ 0x80000000u)
  );
  return sum_fp64(a, negatedB);
}

fn mul_fp64(a: vec2f, b: vec2f) -> vec2f {
  var product = fp64_two_prod_integer(a.x, b.x);
  let crossProduct1 = fp64_round_mul_integer(a.x, b.y);
  product = sum_fp64(product, vec2f(crossProduct1, 0.0));
  let crossProduct2 = fp64_round_mul_integer(a.y, b.x);
  return sum_fp64(product, vec2f(crossProduct2, 0.0));
}

#ifndef LUMA_FP64_PREDICATE_ONLY
fn fp64_scale_fp64_integer(value: vec2f, exponent: i32) -> vec2f {
  let high = fp64_scale_f32_integer(value.x, exponent);
  let low = fp64_scale_f32_integer(value.y, exponent);
  return sum_fp64(vec2f(high, 0.0), vec2f(low, 0.0));
}

fn fp64_div_fp64_normalized(a: vec2f, b: vec2f) -> vec2f {
  let quotientHigh = fp64_divide_f32_integer(a.x, b.x);
  var quotient = vec2f(quotientHigh, 0.0);

  let remainder = sub_fp64(a, mul_fp64(b, quotient));
  let quotientLow = fp64_divide_f32_integer(remainder.x, b.x);
  quotient = sum_fp64(quotient, vec2f(quotientLow, 0.0));

  let secondRemainder = sub_fp64(a, mul_fp64(b, quotient));
  let correction = fp64_divide_f32_integer(secondRemainder.x, b.x);
  return sum_fp64(quotient, vec2f(correction, 0.0));
}

fn div_fp64(a: vec2f, b: vec2f) -> vec2f {
  let decodedA = fp64_decode_f32_bits(bitcast<u32>(a.x));
  let decodedB = fp64_decode_f32_bits(bitcast<u32>(b.x));
  if (
    decodedA.isZero || decodedB.isZero ||
    decodedA.isInf || decodedB.isInf ||
    decodedA.isNan || decodedB.isNan
  ) {
    return fp64_div_fp64_normalized(a, b);
  }

  let exponentA = fp64_f32_finite_exponent(decodedA);
  let exponentB = fp64_f32_finite_exponent(decodedB);
  // Correct the quotient near unity so b * q and the remainder stay clear of
  // both f32 underflow and overflow. The exponent difference is applied once.
  let normalizedA = fp64_scale_fp64_integer(a, -exponentA);
  let normalizedB = fp64_scale_fp64_integer(b, -exponentB);
  let normalizedQuotient = fp64_div_fp64_normalized(normalizedA, normalizedB);
  return fp64_scale_fp64_integer(normalizedQuotient, exponentA - exponentB);
}

fn fp64_sqrt_fp64_normalized(a: vec2f) -> vec2f {
  let estimate = sqrt(a.x);
  let difference = sub_fp64(a, fp64_two_prod_integer(estimate, estimate)).x;
  let denominator = fp64_round_add_integer(estimate, estimate);
  let correction = fp64_divide_f32_integer(difference, denominator);
  return sum_fp64(vec2f(estimate, 0.0), vec2f(correction, 0.0));
}

fn sqrt_fp64(a: vec2f) -> vec2f {
  let decoded = fp64_decode_f32_bits(bitcast<u32>(a.x));
  let decodedLow = fp64_decode_f32_bits(bitcast<u32>(a.y));
  if (decoded.isZero && decodedLow.isZero) {
    return vec2f(0.0, 0.0);
  }
  if (decoded.sign == 1u) {
    let nanValue = fp64_nan(a.x);
    return vec2f(nanValue, nanValue);
  }

  if (decoded.isInf || decoded.isNan) {
    return fp64_sqrt_fp64_normalized(a);
  }
  let exponent = fp64_f32_finite_exponent(decoded);
  // An even scale lets the final square-root rescale use an integer exponent.
  let evenExponent = exponent - (exponent & 1);
  let normalizedA = fp64_scale_fp64_integer(a, -evenExponent);
  let normalizedRoot = fp64_sqrt_fp64_normalized(normalizedA);
  return fp64_scale_fp64_integer(normalizedRoot, evenExponent / 2);
}
#endif

#else
#ifdef LUMA_FP64_HYBRID_ARITHMETIC
${Cf}

#ifndef LUMA_FP64_PREDICATE_ONLY
fn split(a: f32) -> vec2f {
  let aBits = bitcast<u32>(a);
  let decoded = fp64_decode_f32_bits(aBits);
  if (decoded.isZero || decoded.isInf || decoded.isNan) {
    return vec2f(a, 0.0);
  }

  var roundedHigh = decoded.significand >> 12u;
  let remainder = decoded.significand & 0xfffu;
  if (remainder > 0x800u || (remainder == 0x800u && (roundedHigh & 1u) == 1u)) {
    roundedHigh = roundedHigh + 1u;
  }
  var highMagnitude = vec2u(0u, roundedHigh << 12u);
  var highBits = fp64_make_f32_bits_from_u64(
    decoded.sign,
    highMagnitude,
    decoded.baseExponent
  );
  if (fp64_decode_f32_bits(highBits).isInf) {
    roundedHigh = decoded.significand >> 12u;
    highMagnitude = vec2u(0u, roundedHigh << 12u);
    highBits = fp64_make_f32_bits_from_u64(
      decoded.sign,
      highMagnitude,
      decoded.baseExponent
    );
  }
  let lowBits = fp64_make_residual_f32_bits(
    decoded.sign,
    vec2u(0u, decoded.significand),
    decoded.baseExponent,
    highBits
  );
  return vec2f(bitcast<f32>(highBits), bitcast<f32>(lowBits));
}

fn split2(a: vec2f) -> vec2f {
  var result = split(a.x);
  result.y = result.y + a.y;
  return result;
}

fn quickTwoSum(a: f32, b: f32) -> vec2f {
  return fp64_two_sum_integer(a, b);
}
#endif

fn twoSum(a: f32, b: f32) -> vec2f {
  return fp64_two_sum_integer(a, b);
}

fn twoSub(a: f32, b: f32) -> vec2f {
  let bBits = bitcast<u32>(b) ^ 0x80000000u;
  let resultBits = fp64_two_sum_integer_bits(bitcast<u32>(a), bBits);
  return vec2f(bitcast<f32>(resultBits.x), bitcast<f32>(resultBits.y));
}

#ifndef LUMA_FP64_PREDICATE_ONLY
fn twoSqr(a: f32) -> vec2f {
  return fp64_two_prod_integer(a, a);
}

fn twoProd(a: f32, b: f32) -> vec2f {
  return fp64_two_prod_integer(a, b);
}
#endif

fn sum_fp64(a: vec2f, b: vec2f) -> vec2f {
  let highSum = fp64_two_sum_integer(a.x, b.x);
  let lowSum = prevent_fp64_optimization((a.y + b.y) + highSum.y);
  return fp64_two_sum_integer(highSum.x, lowSum);
}

fn sub_fp64(a: vec2f, b: vec2f) -> vec2f {
  let highDifference = twoSub(a.x, b.x);
  let lowDifference = prevent_fp64_optimization((a.y - b.y) + highDifference.y);
  return fp64_two_sum_integer(highDifference.x, lowDifference);
}

fn mul_fp64(a: vec2f, b: vec2f) -> vec2f {
  let highProduct = fp64_two_prod_integer(a.x, b.x);
  let crossTerms = prevent_fp64_optimization(a.x * b.y + a.y * b.x);
  let lowTerms = prevent_fp64_optimization((crossTerms + a.y * b.y) + highProduct.y);
  return fp64_two_sum_integer(highProduct.x, lowTerms);
}

#ifndef LUMA_FP64_PREDICATE_ONLY
fn div_fp64(a: vec2f, b: vec2f) -> vec2f {
  let estimate = prevent_fp64_optimization(1.0 / b.x);
  let quotient = mul_fp64(a, vec2f(estimate, fp64_runtime_zero()));
  let remainder = prevent_fp64_optimization(sub_fp64(a, mul_fp64(b, quotient)).x);
  return sum_fp64(quotient, twoProd(estimate, remainder));
}

fn sqrt_fp64(a: vec2f) -> vec2f {
  if (a.x == 0.0 && a.y == 0.0) {
    return vec2f(0.0, 0.0);
  }
  if (a.x < 0.0) {
    let nanValue = fp64_nan(a.x);
    return vec2f(nanValue, nanValue);
  }

  let reciprocalRoot = prevent_fp64_optimization(1.0 / sqrt(a.x));
  let estimate = prevent_fp64_optimization(a.x * reciprocalRoot);
  let difference = prevent_fp64_optimization(sub_fp64(a, twoSqr(estimate)).x);
  let correction = twoProd(prevent_fp64_optimization(reciprocalRoot * 0.5), difference);
  return sum_fp64(vec2f(estimate, 0.0), correction);
}
#endif

#else
fn split(a: f32) -> vec2f {
  let splitValue = prevent_fp64_optimization(fp64arithmetic.SPLIT + fp64_runtime_zero());
  let t = prevent_fp64_optimization(a * splitValue);
  let temp = prevent_fp64_optimization(t - a);
  let aHi = prevent_fp64_optimization(t - temp);
  let aLo = prevent_fp64_optimization(a - aHi);
  return vec2f(aHi, aLo);
}

fn split2(a: vec2f) -> vec2f {
  var b = split(a.x);
  b.y = prevent_fp64_optimization(b.y + a.y);
  return b;
}

fn quickTwoSum(a: f32, b: f32) -> vec2f {
  let sum = prevent_fp64_optimization(a + b);
  let err = prevent_fp64_optimization(b - prevent_fp64_optimization(sum - a));
  return vec2f(sum, err);
}

fn twoSum(a: f32, b: f32) -> vec2f {
  let s = prevent_fp64_optimization(a + b);
  let v = prevent_fp64_optimization(s - a);
  let aErr = prevent_fp64_optimization(a - prevent_fp64_optimization(s - v));
  let bErr = prevent_fp64_optimization(b - v);
  let err = prevent_fp64_optimization(aErr + bErr);
  return vec2f(s, err);
}

fn twoSub(a: f32, b: f32) -> vec2f {
  let s = prevent_fp64_optimization(a - b);
  let v = prevent_fp64_optimization(s - a);
  let aErr = prevent_fp64_optimization(a - prevent_fp64_optimization(s - v));
  let bErr = prevent_fp64_optimization(b + v);
  let err = prevent_fp64_optimization(aErr - bErr);
  return vec2f(s, err);
}

fn twoSqr(a: f32) -> vec2f {
  let prod = prevent_fp64_optimization(a * a);
  let aFp64 = split(a);
  let highProduct = prevent_fp64_optimization(aFp64.x * aFp64.x);
  let crossProduct = prevent_fp64_optimization(2.0 * aFp64.x * aFp64.y);
  let lowProduct = prevent_fp64_optimization(aFp64.y * aFp64.y);
  let highErr = prevent_fp64_optimization(highProduct - prod);
  let err = prevent_fp64_optimization(
    prevent_fp64_optimization(highErr + crossProduct) + lowProduct
  );
  return vec2f(prod, err);
}

fn twoProd(a: f32, b: f32) -> vec2f {
  let prod = prevent_fp64_optimization(a * b);
  let aFp64 = split(a);
  let bFp64 = split(b);
  let highProduct = prevent_fp64_optimization(aFp64.x * bFp64.x);
  let crossProduct1 = prevent_fp64_optimization(aFp64.x * bFp64.y);
  let crossProduct2 = prevent_fp64_optimization(aFp64.y * bFp64.x);
  let lowProduct = prevent_fp64_optimization(aFp64.y * bFp64.y);
#ifdef LUMA_FP64_CODE_ELIMINATION_WORKAROUND
  let err1 = (highProduct - prod) * fp64arithmetic.ONE;
  let err2 = crossProduct1 * fp64arithmetic.ONE * fp64arithmetic.ONE;
  let err3 = crossProduct2 * fp64arithmetic.ONE * fp64arithmetic.ONE * fp64arithmetic.ONE;
  let err4 =
    lowProduct *
    fp64arithmetic.ONE *
    fp64arithmetic.ONE *
    fp64arithmetic.ONE *
    fp64arithmetic.ONE;
#else
  let err1 = highProduct - prod;
  let err2 = crossProduct1;
  let err3 = crossProduct2;
  let err4 = lowProduct;
#endif
  let err12InputA = prevent_fp64_optimization(err1);
  let err12InputB = prevent_fp64_optimization(err2);
  let err12 = prevent_fp64_optimization(err12InputA + err12InputB);
  let err123InputA = prevent_fp64_optimization(err12);
  let err123InputB = prevent_fp64_optimization(err3);
  let err123 = prevent_fp64_optimization(err123InputA + err123InputB);
  let err1234InputA = prevent_fp64_optimization(err123);
  let err1234InputB = prevent_fp64_optimization(err4);
  let err = prevent_fp64_optimization(err1234InputA + err1234InputB);
  return vec2f(prod, err);
}

fn sum_fp64(a: vec2f, b: vec2f) -> vec2f {
  var s = twoSum(a.x, b.x);
  let t = twoSum(a.y, b.y);
  s.y = prevent_fp64_optimization(s.y + t.x);
  s = quickTwoSum(s.x, s.y);
  s.y = prevent_fp64_optimization(s.y + t.y);
  s = quickTwoSum(s.x, s.y);
  return s;
}

fn sub_fp64(a: vec2f, b: vec2f) -> vec2f {
  var s = twoSub(a.x, b.x);
  let t = twoSub(a.y, b.y);
  s.y = prevent_fp64_optimization(s.y + t.x);
  s = quickTwoSum(s.x, s.y);
  s.y = prevent_fp64_optimization(s.y + t.y);
  s = quickTwoSum(s.x, s.y);
  return s;
}

fn mul_fp64(a: vec2f, b: vec2f) -> vec2f {
  var prod = twoProd(a.x, b.x);
  let crossProduct1 = prevent_fp64_optimization(a.x * b.y);
  prod.y = prevent_fp64_optimization(prod.y + crossProduct1);
#ifdef LUMA_FP64_HIGH_BITS_OVERFLOW_WORKAROUND
  prod = split2(prod);
#endif
  prod = quickTwoSum(prod.x, prod.y);
  let crossProduct2 = prevent_fp64_optimization(a.y * b.x);
  prod.y = prevent_fp64_optimization(prod.y + crossProduct2);
#ifdef LUMA_FP64_HIGH_BITS_OVERFLOW_WORKAROUND
  prod = split2(prod);
#endif
  prod = quickTwoSum(prod.x, prod.y);
  return prod;
}

#ifndef LUMA_FP64_PREDICATE_ONLY
fn div_fp64(a: vec2f, b: vec2f) -> vec2f {
  let xn = prevent_fp64_optimization(1.0 / b.x);
  let yn = mul_fp64(a, vec2f(xn, fp64_runtime_zero()));
  let diff = prevent_fp64_optimization(sub_fp64(a, mul_fp64(b, yn)).x);
  let prod = twoProd(xn, diff);
  return sum_fp64(yn, prod);
}

fn sqrt_fp64(a: vec2f) -> vec2f {
  if (a.x == 0.0 && a.y == 0.0) {
    return vec2f(0.0, 0.0);
  }
  if (a.x < 0.0) {
    let nanValue = fp64_nan(a.x);
    return vec2f(nanValue, nanValue);
  }

  let x = prevent_fp64_optimization(1.0 / sqrt(a.x));
  let yn = prevent_fp64_optimization(a.x * x);
#ifdef LUMA_FP64_CODE_ELIMINATION_WORKAROUND
  let ynSqr = twoSqr(yn) * fp64arithmetic.ONE;
#else
  let ynSqr = twoSqr(yn);
#endif
  let diff = prevent_fp64_optimization(sub_fp64(a, ynSqr).x);
  let prod = twoProd(prevent_fp64_optimization(x * 0.5), diff);
#ifdef LUMA_FP64_HIGH_BITS_OVERFLOW_WORKAROUND
  return sum_fp64(split(yn), prod);
#else
  return sum_fp64(vec2f(yn, 0.0), prod);
#endif
}
#endif
#endif
#endif

#ifndef LUMA_FP64_PREDICATE_ONLY
fn fp64_f32_bits_is_nan(bits: u32) -> bool {
  return (bits & 0x7fffffffu) > 0x7f800000u;
}

fn fp64_f32_bits_is_inf(bits: u32) -> bool {
  return (bits & 0x7fffffffu) == 0x7f800000u;
}

fn fp64_compare_f32_bits(aBits: u32, bBits: u32) -> i32 {
  let aMagnitude = aBits & 0x7fffffffu;
  let bMagnitude = bBits & 0x7fffffffu;
  if (aMagnitude == 0u && bMagnitude == 0u) {
    return 0;
  }
  let aSign = aBits >> 31u;
  let bSign = bBits >> 31u;
  if (aSign != bSign) {
    return select(1, -1, aSign == 1u);
  }
  if (aMagnitude == bMagnitude) {
    return 0;
  }
  let magnitudeComparison = select(-1, 1, aMagnitude > bMagnitude);
  return select(magnitudeComparison, -magnitudeComparison, aSign == 1u);
}

// Normalize an arbitrary pair of finite f32 limbs with integer accumulation.
// This is independent of LUMA_FP64_INTEGER_ARITHMETIC and canonicalizes every
// representation of zero to vec2f(+0.0, +0.0).
fn normalize_fp64(value: vec2f) -> vec2f {
  let resultBits = fp64_add_raw_f32_bits(bitcast<u32>(value.x), bitcast<u32>(value.y));
  return vec2f(bitcast<f32>(resultBits.x), bitcast<f32>(resultBits.y));
}

fn is_nan_fp64(value: vec2f) -> bool {
  let normalized = normalize_fp64(value);
  return fp64_f32_bits_is_nan(bitcast<u32>(normalized.x)) ||
    fp64_f32_bits_is_nan(bitcast<u32>(normalized.y));
}

fn is_finite_fp64(value: vec2f) -> bool {
  let normalized = normalize_fp64(value);
  let highBits = bitcast<u32>(normalized.x);
  let lowBits = bitcast<u32>(normalized.y);
  return !fp64_f32_bits_is_nan(highBits) && !fp64_f32_bits_is_nan(lowBits) &&
    !fp64_f32_bits_is_inf(highBits) && !fp64_f32_bits_is_inf(lowBits);
}

// Returns -1, 0, or 1. NaN is unordered and returns 0; call is_nan_fp64 or
// is_finite_fp64 first when 0 must mean a finite zero.
fn sign_fp64(value: vec2f) -> i32 {
  let normalized = normalize_fp64(value);
  let highBits = bitcast<u32>(normalized.x);
  let lowBits = bitcast<u32>(normalized.y);
  if (fp64_f32_bits_is_nan(highBits) || fp64_f32_bits_is_nan(lowBits)) {
    return 0;
  }
  if ((highBits & 0x7fffffffu) != 0u) {
    return select(1, -1, (highBits >> 31u) == 1u);
  }
  if ((lowBits & 0x7fffffffu) != 0u) {
    return select(1, -1, (lowBits >> 31u) == 1u);
  }
  return 0;
}

// Compares double-single values and returns -1, 0, or 1. NaN is unordered
// and returns 0; callers that require equality semantics must first check
// is_nan_fp64 or is_finite_fp64.
fn compare_fp64(a: vec2f, b: vec2f) -> i32 {
  let normalizedA = normalize_fp64(a);
  let normalizedB = normalize_fp64(b);
  let aHighBits = bitcast<u32>(normalizedA.x);
  let aLowBits = bitcast<u32>(normalizedA.y);
  let bHighBits = bitcast<u32>(normalizedB.x);
  let bLowBits = bitcast<u32>(normalizedB.y);
  if (fp64_f32_bits_is_nan(aHighBits) || fp64_f32_bits_is_nan(aLowBits) ||
      fp64_f32_bits_is_nan(bHighBits) || fp64_f32_bits_is_nan(bLowBits)) {
    return 0;
  }
  let highComparison = fp64_compare_f32_bits(aHighBits, bHighBits);
  if (highComparison != 0) {
    return highComparison;
  }
  return fp64_compare_f32_bits(aLowBits, bLowBits);
}

// Scale by 2^exponent under either arithmetic. The classic path repacks each limb with
// integer operations and no floating-point arithmetic, so hardware that flushes subnormal
// results cannot zero a subnormal limb. Its result has the value of the integer path's,
// which also renormalizes the limbs; that renormalization would flush them here.
fn fp64_scale_fp64(value: vec2f, exponent: i32) -> vec2f {
#ifdef LUMA_FP64_INTEGER_ARITHMETIC
  return fp64_scale_fp64_integer(value, exponent);
#else
  let high = fp64_decode_raw_f32_bits(bitcast<u32>(value.x));
  let low = fp64_decode_raw_f32_bits(bitcast<u32>(value.y));
  var scaledHigh = value.x;
  if (!(high.isZero || high.isInf || high.isNan)) {
    scaledHigh = bitcast<f32>(
      fp64_make_f32_bits_from_u64(high.sign, vec2u(0u, high.significand), high.baseExponent + exponent)
    );
  }
  var scaledLow = value.y;
  if (!(low.isZero || low.isInf || low.isNan)) {
    scaledLow = bitcast<f32>(
      fp64_make_f32_bits_from_u64(low.sign, vec2u(0u, low.significand), low.baseExponent + exponent)
    );
  }
  return vec2f(scaledHigh, scaledLow);
#endif
}
#endif
`,fs:Sf,vs:Sf,defaultUniforms:{ONE:1,SPLIT:4097},uniformTypes:{ONE:`f32`,SPLIT:`f32`},fp64ify:gf,fp64LowPart:function(e){return e-Math.fround(e)},fp64ifyMatrix4:function(e){let t=new Float32Array(32);for(let n=0;n<4;++n)for(let r=0;r<4;++r){let i=n*4+r;gf(e[r*4+n],t,i*2)}return t}},Tf={useByteColors:`f32`},Ef={useByteColors:!0};4/Uint32Array.BYTES_PER_ELEMENT,tp(`colors`);var ep=tp(`floatColors`);np(`colors`);function tp(e){return`layout(std140) uniform ${e}Uniforms {
  float useByteColors;
} ${e};

vec3 ${e}_normalize(vec3 inputColor) {
  return ${e}.useByteColors > 0.5 ? inputColor / 255.0 : inputColor;
}

vec4 ${e}_normalize(vec4 inputColor) {
  return ${e}.useByteColors > 0.5 ? inputColor / 255.0 : inputColor;
}

vec4 ${e}_premultiplyAlpha(vec4 inputColor) {
  return vec4(inputColor.rgb * inputColor.a, inputColor.a);
}

vec4 ${e}_unpremultiplyAlpha(vec4 inputColor) {
  return inputColor.a > 0.0 ? vec4(inputColor.rgb / inputColor.a, inputColor.a) : vec4(0.0);
}

vec4 ${e}_premultiply_alpha(vec4 inputColor) {
  return ${e}_premultiplyAlpha(inputColor);
}

vec4 ${e}_unpremultiply_alpha(vec4 inputColor) {
  return ${e}_unpremultiplyAlpha(inputColor);
}
`}function np(e){return`struct ${e}Uniforms {
  useByteColors: f32
};

@group(0) @binding(auto) var<uniform> ${e} : ${e}Uniforms;

fn ${e}_normalize(inputColor: vec3<f32>) -> vec3<f32> {
  return select(inputColor, inputColor / 255.0, ${e}.useByteColors > 0.5);
}

fn ${e}_normalize4(inputColor: vec4<f32>) -> vec4<f32> {
  return select(inputColor, inputColor / 255.0, ${e}.useByteColors > 0.5);
}

fn ${e}_premultiplyAlpha(inputColor: vec4<f32>) -> vec4<f32> {
  return vec4<f32>(inputColor.rgb * inputColor.a, inputColor.a);
}

fn ${e}_unpremultiplyAlpha(inputColor: vec4<f32>) -> vec4<f32> {
  return select(
    vec4<f32>(0.0),
    vec4<f32>(inputColor.rgb / inputColor.a, inputColor.a),
    inputColor.a > 0.0
  );
}

fn ${e}_premultiply_alpha(inputColor: vec4<f32>) -> vec4<f32> {
  return ${e}_premultiplyAlpha(inputColor);
}

fn ${e}_unpremultiply_alpha(inputColor: vec4<f32>) -> vec4<f32> {
  return ${e}_unpremultiplyAlpha(inputColor);
}
`}var rp={name:`floatColors`,props:{},uniforms:{},vs:ep,fs:ep,source:np(`floatColors`),uniformTypes:Tf,defaultUniforms:Ef},ip={props:{},uniforms:{},name:`picking`,uniformTypes:{isActive:`f32`,isAttribute:`f32`,isHighlightActive:`f32`,useByteColors:`f32`,highlightedObjectColor:`vec3<f32>`,highlightColor:`vec4<f32>`},defaultUniforms:{isActive:!1,isAttribute:!1,isHighlightActive:!1,useByteColors:!0,highlightedObjectColor:[0,0,0],highlightColor:[0,1,1,1]},vs:`layout(std140) uniform pickingUniforms {
  float isActive;
  float isAttribute;
  float isHighlightActive;
  float useByteColors;
  vec3 highlightedObjectColor;
  vec4 highlightColor;
} picking;

out vec4 picking_vRGBcolor_Avalid;

// Normalize unsigned byte color to 0-1 range
vec3 picking_normalizeColor(vec3 color) {
  return picking.useByteColors > 0.5 ? color / 255.0 : color;
}

// Normalize unsigned byte color to 0-1 range
vec4 picking_normalizeColor(vec4 color) {
  return picking.useByteColors > 0.5 ? color / 255.0 : color;
}

bool picking_isColorZero(vec3 color) {
  return dot(color, vec3(1.0)) < 0.00001;
}

bool picking_isColorValid(vec3 color) {
  return dot(color, vec3(1.0)) > 0.00001;
}

// Check if this vertex is highlighted 
bool isVertexHighlighted(vec3 vertexColor) {
  vec3 highlightedObjectColor = picking_normalizeColor(picking.highlightedObjectColor);
  return
    bool(picking.isHighlightActive) && picking_isColorZero(abs(vertexColor - highlightedObjectColor));
}

// Set the current picking color
void picking_setPickingColor(vec3 pickingColor) {
  pickingColor = picking_normalizeColor(pickingColor);

  if (bool(picking.isActive)) {
    // Use alpha as the validity flag. If pickingColor is [0, 0, 0] fragment is non-pickable
    picking_vRGBcolor_Avalid.a = float(picking_isColorValid(pickingColor));

    if (!bool(picking.isAttribute)) {
      // Stores the picking color so that the fragment shader can render it during picking
      picking_vRGBcolor_Avalid.rgb = pickingColor;
    }
  } else {
    // Do the comparison with selected item color in vertex shader as it should mean fewer compares
    picking_vRGBcolor_Avalid.a = float(isVertexHighlighted(pickingColor));
  }
}

void picking_setPickingAttribute(float value) {
  if (bool(picking.isAttribute)) {
    picking_vRGBcolor_Avalid.r = value;
  }
}

void picking_setPickingAttribute(vec2 value) {
  if (bool(picking.isAttribute)) {
    picking_vRGBcolor_Avalid.rg = value;
  }
}

void picking_setPickingAttribute(vec3 value) {
  if (bool(picking.isAttribute)) {
    picking_vRGBcolor_Avalid.rgb = value;
  }
}
`,fs:`layout(std140) uniform pickingUniforms {
  float isActive;
  float isAttribute;
  float isHighlightActive;
  float useByteColors;
  vec3 highlightedObjectColor;
  vec4 highlightColor;
} picking;

in vec4 picking_vRGBcolor_Avalid;

/*
 * Returns highlight color if this item is selected.
 */
vec4 picking_filterHighlightColor(vec4 color) {
  // If we are still picking, we don't highlight
  if (picking.isActive > 0.5) {
    return color;
  }

  bool selected = bool(picking_vRGBcolor_Avalid.a);

  if (selected) {
    // Blend in highlight color based on its alpha value
    float highLightAlpha = picking.highlightColor.a;
    float blendedAlpha = highLightAlpha + color.a * (1.0 - highLightAlpha);
    float highLightRatio = highLightAlpha / blendedAlpha;

    vec3 blendedRGB = mix(color.rgb, picking.highlightColor.rgb, highLightRatio);
    return vec4(blendedRGB, blendedAlpha);
  } else {
    return color;
  }
}

/*
 * Returns picking color if picking enabled else unmodified argument.
 */
vec4 picking_filterPickingColor(vec4 color) {
  if (bool(picking.isActive)) {
    if (picking_vRGBcolor_Avalid.a == 0.0) {
      discard;
    }
    return picking_vRGBcolor_Avalid;
  }
  return color;
}

/*
 * Returns picking color if picking is enabled if not
 * highlight color if this item is selected, otherwise unmodified argument.
 */
vec4 picking_filterColor(vec4 color) {
  vec4 highlightColor = picking_filterHighlightColor(color);
  return picking_filterPickingColor(highlightColor);
}
`,getUniforms:function(e={},t){let n={},r=_f(e.useByteColors,!0);return e.highlightedObjectColor===void 0||(e.highlightedObjectColor===null?n.isHighlightActive=!1:(n.isHighlightActive=!0,n.highlightedObjectColor=e.highlightedObjectColor.slice(0,3))),e.highlightColor&&(n.highlightColor=yf(e.highlightColor,r)),e.isActive!==void 0&&(n.isActive=!!e.isActive,n.isAttribute=!!e.isAttribute),e.useByteColors!==void 0&&(n.useByteColors=!!e.useByteColors),n}},ap={color:`vec3<f32>`,position:`vec3<f32>`,halfAxisX:`vec3<f32>`,halfAxisY:`vec3<f32>`,normal:`vec3<f32>`,disk:`i32`};function op(e,t=!1){return Array.from({length:4},(n,r)=>{let i=e[r];if(!i)return{color:[0,0,0],position:[0,0,0],halfAxisX:[0,0,0],halfAxisY:[0,0,0],normal:[0,0,-1],disk:0};let a=vf(i.color||(t?[255,255,255]:[1,1,1]),t);return{position:i.position,halfAxisX:i.halfAxisX,halfAxisY:i.halfAxisY,normal:i.normal,disk:+(i.type===`disk`),color:a.map(e=>e*(i.intensity??1e3))}})}var sp=`precision highp int;

// #if (defined(SHADER_TYPE_FRAGMENT) && defined(LIGHTING_FRAGMENT)) || (defined(SHADER_TYPE_VERTEX) && defined(LIGHTING_VERTEX))
struct AmbientLight {
  vec3 color;
};

struct PointLight {
  vec3 color;
  vec3 position;
  vec3 attenuation; // 2nd order x:Constant-y:Linear-z:Exponential
};

struct SpotLight {
  vec3 color;
  vec3 position;
  vec3 direction;
  vec3 attenuation;
  vec2 coneCos;
};

struct DirectionalLight {
  vec3 color;
  vec3 direction;
};

struct UniformLight {
  vec3 color;
  vec3 position;
  vec3 direction;
  vec3 attenuation;
  vec2 coneCos;
};

struct AreaLightUniform {
  vec3 color; vec3 position; vec3 halfAxisX; vec3 halfAxisY; vec3 normal; int disk;
};

layout(std140) uniform lightingUniforms {
  int enabled;
  int directionalLightCount;
  int pointLightCount;
  int spotLightCount;
  vec3 ambientColor;
  UniformLight lights[5];
  int areaLightCount;
  AreaLightUniform areaLights[4];
} lighting;

PointLight lighting_getPointLight(int index) {
  UniformLight light = lighting.lights[index];
  return PointLight(light.color, light.position, light.attenuation);
}

SpotLight lighting_getSpotLight(int index) {
  UniformLight light = lighting.lights[lighting.pointLightCount + index];
  return SpotLight(light.color, light.position, light.direction, light.attenuation, light.coneCos);
}

DirectionalLight lighting_getDirectionalLight(int index) {
  UniformLight light =
    lighting.lights[lighting.pointLightCount + lighting.spotLightCount + index];
  return DirectionalLight(light.color, light.direction);
}

float getPointLightAttenuation(PointLight pointLight, float distance) {
  return pointLight.attenuation.x
       + pointLight.attenuation.y * distance
       + pointLight.attenuation.z * distance * distance;
}

float getSpotLightAttenuation(SpotLight spotLight, vec3 positionWorldspace) {
  vec3 light_direction = normalize(positionWorldspace - spotLight.position);
  float coneFactor = smoothstep(
    spotLight.coneCos.y,
    spotLight.coneCos.x,
    dot(normalize(spotLight.direction), light_direction)
  );
  float distanceAttenuation = getPointLightAttenuation(
    PointLight(spotLight.color, spotLight.position, spotLight.attenuation),
    distance(spotLight.position, positionWorldspace)
  );
  return distanceAttenuation / max(coneFactor, 0.0001);
}

// #endif
`,cp={props:{},uniforms:{},name:`lighting`,defines:{},uniformTypes:{enabled:`i32`,directionalLightCount:`i32`,pointLightCount:`i32`,spotLightCount:`i32`,ambientColor:`vec3<f32>`,lights:[{color:`vec3<f32>`,position:`vec3<f32>`,direction:`vec3<f32>`,attenuation:`vec3<f32>`,coneCos:`vec2<f32>`},5],areaLightCount:`i32`,areaLights:[ap,4]},defaultUniforms:dp(),bindingLayout:[{name:`lighting`,group:2}],firstBindingSlot:0,source:`// #if (defined(SHADER_TYPE_FRAGMENT) && defined(LIGHTING_FRAGMENT)) || (defined(SHADER_TYPE_VERTEX) && defined(LIGHTING_VERTEX))
const MAX_LIGHTS: i32 = 5;

struct AmbientLight {
  color: vec3<f32>,
};

struct PointLight {
  color: vec3<f32>,
  position: vec3<f32>,
  attenuation: vec3<f32>, // 2nd order x:Constant-y:Linear-z:Exponential
};

struct SpotLight {
  color: vec3<f32>,
  position: vec3<f32>,
  direction: vec3<f32>,
  attenuation: vec3<f32>,
  coneCos: vec2<f32>,
};

struct DirectionalLight {
  color: vec3<f32>,
  direction: vec3<f32>,
};

struct UniformLight {
  color: vec3<f32>,
  position: vec3<f32>,
  direction: vec3<f32>,
  attenuation: vec3<f32>,
  coneCos: vec2<f32>,
};

struct AreaLightUniform {
  color: vec3f, position: vec3f, halfAxisX: vec3f, halfAxisY: vec3f, normal: vec3f, disk: i32,
};

struct lightingUniforms {
  enabled: i32,
  directionalLightCount: i32,
  pointLightCount: i32,
  spotLightCount: i32,
  ambientColor: vec3<f32>,
  lights: array<UniformLight, 5>,
  areaLightCount: i32,
  areaLights: array<AreaLightUniform, 4>,
};

@group(2) @binding(auto) var<uniform> lighting : lightingUniforms;

fn lighting_getPointLight(index: i32) -> PointLight {
  let light = lighting.lights[index];
  return PointLight(light.color, light.position, light.attenuation);
}

fn lighting_getSpotLight(index: i32) -> SpotLight {
  let light = lighting.lights[lighting.pointLightCount + index];
  return SpotLight(light.color, light.position, light.direction, light.attenuation, light.coneCos);
}

fn lighting_getDirectionalLight(index: i32) -> DirectionalLight {
  let light = lighting.lights[lighting.pointLightCount + lighting.spotLightCount + index];
  return DirectionalLight(light.color, light.direction);
}

fn getPointLightAttenuation(pointLight: PointLight, distance: f32) -> f32 {
  return pointLight.attenuation.x
       + pointLight.attenuation.y * distance
       + pointLight.attenuation.z * distance * distance;
}

fn getSpotLightAttenuation(spotLight: SpotLight, positionWorldspace: vec3<f32>) -> f32 {
  let lightDirection = normalize(positionWorldspace - spotLight.position);
  let coneFactor = smoothstep(
    spotLight.coneCos.y,
    spotLight.coneCos.x,
    dot(normalize(spotLight.direction), lightDirection)
  );
  let distanceAttenuation = getPointLightAttenuation(
    PointLight(spotLight.color, spotLight.position, spotLight.attenuation),
    distance(spotLight.position, positionWorldspace)
  );
  return distanceAttenuation / max(coneFactor, 0.0001);
}
`,vs:sp,fs:sp,getUniforms:function(e,t={}){e&&={...e};let n=(e?.lights||[]).filter(e=>e.type===`rect`||e.type===`disk`);if(!e)return dp();e.lights&&(e={...e,...function(e){let t={pointLights:[],spotLights:[],directionalLights:[]};for(let n of e||[])switch(n.type){case`ambient`:t.ambientLight=n;break;case`directional`:t.directionalLights?.push(n);break;case`point`:t.pointLights?.push(n);break;case`spot`:t.spotLights?.push(n)}return t}(e.lights),lights:void 0});let{useByteColors:r,ambientLight:i,pointLights:a,spotLights:o,directionalLights:s}=e||{};if(!(i||a&&a.length>0||o&&o.length>0||s&&s.length>0)&&n.length===0)return{...dp(),enabled:0};let c={...dp(),...lp({useByteColors:r,ambientLight:i,pointLights:a,spotLights:o,directionalLights:s})};return c.areaLightCount=Math.min(n.length,4),c.areaLights=op(n,_f(e.useByteColors,!0)),e.enabled!==void 0&&(c.enabled=+!!e.enabled),c}};function lp({useByteColors:e,ambientLight:t,pointLights:n=[],spotLights:r=[],directionalLights:i=[]}){let a=fp(),o=0,s=0,c=0,l=0;for(let t of n){if(o>=5)break;a[o]={...a[o],color:up(t,e),position:t.position,attenuation:t.attenuation||[1,0,0]},o++,s++}for(let t of r){if(o>=5)break;a[o]={...a[o],color:up(t,e),position:t.position,direction:t.direction,attenuation:t.attenuation||[1,0,0],coneCos:pp(t)},o++,c++}for(let t of i){if(o>=5)break;a[o]={...a[o],color:up(t,e),direction:t.direction},o++,l++}return n.length+r.length+i.length>5&&console.warn(`MAX_LIGHTS exceeded, truncating to 5`),{ambientColor:up(t,e),directionalLightCount:l,pointLightCount:s,spotLightCount:c,lights:a}}function up(e={},t){let{color:n=[0,0,0],intensity:r=1}=e;return vf(n,_f(t,!0)).map(e=>e*r)}function dp(){return{enabled:1,directionalLightCount:0,pointLightCount:0,spotLightCount:0,ambientColor:[.1,.1,.1],lights:fp(),areaLightCount:0,areaLights:op([])}}function fp(){return Array.from({length:5},()=>({color:[1,1,1],position:[1,1,2],direction:[1,1,1],attenuation:[1,0,0],coneCos:[1,0]}))}function pp(e){let t=e.innerConeAngle??0,n=e.outerConeAngle??Math.PI/4;return[Math.cos(t),Math.cos(n)]}var mp=`layout(std140) uniform phongMaterialUniforms {
  uniform bool unlit;
  uniform float ambient;
  uniform float diffuse;
  uniform float shininess;
  uniform vec3  specularColor;
} material;
`,hp=`layout(std140) uniform phongMaterialUniforms {
  uniform bool unlit;
  uniform float ambient;
  uniform float diffuse;
  uniform float shininess;
  uniform vec3  specularColor;
} material;

vec3 lighting_getLightColor(vec3 surfaceColor, vec3 light_direction, vec3 view_direction, vec3 normal_worldspace, vec3 color) {
  vec3 halfway_direction = normalize(light_direction + view_direction);
  float lambertian = dot(light_direction, normal_worldspace);
  float specular = 0.0;
  if (lambertian > 0.0) {
    float specular_angle = max(dot(normal_worldspace, halfway_direction), 0.0);
    specular = pow(specular_angle, material.shininess);
  }
  lambertian = max(lambertian, 0.0);
  return (lambertian * material.diffuse * surfaceColor + specular * floatColors_normalize(material.specularColor)) * color;
}

vec3 lighting_getLightColor(vec3 surfaceColor, vec3 cameraPosition, vec3 position_worldspace, vec3 normal_worldspace) {
  vec3 lightColor = surfaceColor;

  if (material.unlit) {
    return surfaceColor;
  }

  if (lighting.enabled == 0) {
    return lightColor;
  }

  vec3 view_direction = normalize(cameraPosition - position_worldspace);
  lightColor = material.ambient * surfaceColor * lighting.ambientColor;

  for (int i = 0; i < lighting.pointLightCount; i++) {
    PointLight pointLight = lighting_getPointLight(i);
    vec3 light_position_worldspace = pointLight.position;
    vec3 light_direction = normalize(light_position_worldspace - position_worldspace);
    float light_attenuation = getPointLightAttenuation(pointLight, distance(light_position_worldspace, position_worldspace));
    lightColor += lighting_getLightColor(surfaceColor, light_direction, view_direction, normal_worldspace, pointLight.color / light_attenuation);
  }

  for (int i = 0; i < lighting.spotLightCount; i++) {
    SpotLight spotLight = lighting_getSpotLight(i);
    vec3 light_position_worldspace = spotLight.position;
    vec3 light_direction = normalize(light_position_worldspace - position_worldspace);
    float light_attenuation = getSpotLightAttenuation(spotLight, position_worldspace);
    lightColor += lighting_getLightColor(surfaceColor, light_direction, view_direction, normal_worldspace, spotLight.color / light_attenuation);
  }

  for (int i = 0; i < lighting.directionalLightCount; i++) {
    DirectionalLight directionalLight = lighting_getDirectionalLight(i);
    lightColor += lighting_getLightColor(surfaceColor, -directionalLight.direction, view_direction, normal_worldspace, directionalLight.color);
  }
  
  return lightColor;
}
`,gp=`struct phongMaterialUniforms {
  unlit: u32,
  ambient: f32,
  diffuse: f32,
  shininess: f32,
  specularColor: vec3<f32>,
};

@group(3) @binding(auto) var<uniform> phongMaterial : phongMaterialUniforms;

fn lighting_getLightColor(surfaceColor: vec3<f32>, light_direction: vec3<f32>, view_direction: vec3<f32>, normal_worldspace: vec3<f32>, color: vec3<f32>) -> vec3<f32> {
  let halfway_direction: vec3<f32> = normalize(light_direction + view_direction);
  var lambertian: f32 = dot(light_direction, normal_worldspace);
  var specular: f32 = 0.0;
  if (lambertian > 0.0) {
    let specular_angle = max(dot(normal_worldspace, halfway_direction), 0.0);
    specular = pow(specular_angle, phongMaterial.shininess);
  }
  lambertian = max(lambertian, 0.0);
  return (
    lambertian * phongMaterial.diffuse * surfaceColor +
    specular * floatColors_normalize(phongMaterial.specularColor)
  ) * color;
}

fn lighting_getLightColor2(surfaceColor: vec3<f32>, cameraPosition: vec3<f32>, position_worldspace: vec3<f32>, normal_worldspace: vec3<f32>) -> vec3<f32> {
  var lightColor: vec3<f32> = surfaceColor;

  if (phongMaterial.unlit != 0u) {
    return surfaceColor;
  }

  if (lighting.enabled == 0) {
    return lightColor;
  }

  let view_direction: vec3<f32> = normalize(cameraPosition - position_worldspace);
  lightColor = phongMaterial.ambient * surfaceColor * lighting.ambientColor;

  for (var i: i32 = 0; i < lighting.pointLightCount; i++) {
    let pointLight: PointLight = lighting_getPointLight(i);
    let light_position_worldspace: vec3<f32> = pointLight.position;
    let light_direction: vec3<f32> = normalize(light_position_worldspace - position_worldspace);
    let light_attenuation = getPointLightAttenuation(
      pointLight,
      distance(light_position_worldspace, position_worldspace)
    );
    lightColor += lighting_getLightColor(
      surfaceColor,
      light_direction,
      view_direction,
      normal_worldspace,
      pointLight.color / light_attenuation
    );
  }

  for (var i: i32 = 0; i < lighting.spotLightCount; i++) {
    let spotLight: SpotLight = lighting_getSpotLight(i);
    let light_position_worldspace: vec3<f32> = spotLight.position;
    let light_direction: vec3<f32> = normalize(light_position_worldspace - position_worldspace);
    let light_attenuation = getSpotLightAttenuation(spotLight, position_worldspace);
    lightColor += lighting_getLightColor(
      surfaceColor,
      light_direction,
      view_direction,
      normal_worldspace,
      spotLight.color / light_attenuation
    );
  }

  for (var i: i32 = 0; i < lighting.directionalLightCount; i++) {
    let directionalLight: DirectionalLight = lighting_getDirectionalLight(i);
    lightColor += lighting_getLightColor(surfaceColor, -directionalLight.direction, view_direction, normal_worldspace, directionalLight.color);
  }  
  
  return lightColor;
}

fn lighting_getSpecularLightColor(cameraPosition: vec3<f32>, position_worldspace: vec3<f32>, normal_worldspace: vec3<f32>) -> vec3<f32>{
  var lightColor = vec3<f32>(0, 0, 0);
  let surfaceColor = vec3<f32>(0, 0, 0);

  if (lighting.enabled != 0) {
    let view_direction = normalize(cameraPosition - position_worldspace);

    for (var i: i32 = 0; i < lighting.pointLightCount; i++) {
      let pointLight: PointLight = lighting_getPointLight(i);
      let light_position_worldspace: vec3<f32> = pointLight.position;
      let light_direction: vec3<f32> = normalize(light_position_worldspace - position_worldspace);
      let light_attenuation = getPointLightAttenuation(
        pointLight,
        distance(light_position_worldspace, position_worldspace)
      );
      lightColor += lighting_getLightColor(
        surfaceColor,
        light_direction,
        view_direction,
        normal_worldspace,
        pointLight.color / light_attenuation
      );
    }

    for (var i: i32 = 0; i < lighting.spotLightCount; i++) {
      let spotLight: SpotLight = lighting_getSpotLight(i);
      let light_position_worldspace: vec3<f32> = spotLight.position;
      let light_direction: vec3<f32> = normalize(light_position_worldspace - position_worldspace);
      let light_attenuation = getSpotLightAttenuation(spotLight, position_worldspace);
      lightColor += lighting_getLightColor(
        surfaceColor,
        light_direction,
        view_direction,
        normal_worldspace,
        spotLight.color / light_attenuation
      );
    }

    for (var i: i32 = 0; i < lighting.directionalLightCount; i++) {
        let directionalLight: DirectionalLight = lighting_getDirectionalLight(i);
        lightColor += lighting_getLightColor(surfaceColor, -directionalLight.direction, view_direction, normal_worldspace, directionalLight.color);
    }
  }
  return lightColor;
}
`,_p={props:{},name:`gouraudMaterial`,bindingLayout:[{name:`gouraudMaterial`,group:3}],vs:hp.replace(`phongMaterial`,`gouraudMaterial`),fs:mp.replace(`phongMaterial`,`gouraudMaterial`),source:gp.replaceAll(`phongMaterial`,`gouraudMaterial`),defines:{LIGHTING_VERTEX:!0},dependencies:[cp,rp],uniformTypes:{unlit:`i32`,ambient:`f32`,diffuse:`f32`,shininess:`f32`,specularColor:`vec3<f32>`},defaultUniforms:{unlit:!1,ambient:.35,diffuse:.6,shininess:32,specularColor:[38.25,38.25,38.25]},getUniforms(e){return{..._p.defaultUniforms,...e}}},vp={name:`phongMaterial`,firstBindingSlot:0,bindingLayout:[{name:`phongMaterial`,group:3}],dependencies:[cp,rp],source:gp,vs:mp,fs:hp,defines:{LIGHTING_FRAGMENT:!0},uniformTypes:{unlit:`i32`,ambient:`f32`,diffuse:`f32`,shininess:`f32`,specularColor:`vec3<f32>`},defaultUniforms:{unlit:!1,ambient:.35,diffuse:.6,shininess:32,specularColor:[38.25,38.25,38.25]},getUniforms(e){return{...vp.defaultUniforms,...e}}},yp=4,bp=4,xp=4,Sp={name:`shadow`,source:`const SHADOW_PI: f32 = 3.141592653589793;

struct DirectionalShadowLightUniform {
  direction: vec3f,
  strength: f32,
  normalBias: f32,
  sourceAngularRadius: f32,
  cascadeBlendFraction: f32,
  farFadeFraction: f32,
  shadowDistance: f32,
};

struct SpotShadowLightUniform {
  position: vec3f,
  range: f32,
  direction: vec3f,
  outerConeCos: f32,
  sourceRadius: f32,
  normalBias: f32,
  strength: f32,
  nearPlane: f32,
};

struct PointShadowLightUniform {
  position: vec3f,
  range: f32,
  sourceRadius: f32,
  normalBias: f32,
  strength: f32,
  nearPlane: f32,
};

struct ShadowUniforms {
  directionalLightCount: i32,
  spotLightCount: i32,
  pointLightCount: i32,
  cascadeCount: i32,
  blockerSampleCount: i32,
  filterSampleCount: i32,
  directionalCascadeSplits: array<vec4f, 4>,
  directionalViewProjectionMatrices: array<mat4x4f, 16>,
  spotViewProjectionMatrices: array<mat4x4f, 4>,
  pointViewProjectionMatrices: array<mat4x4f, 24>,
  directionalLights: array<DirectionalShadowLightUniform, 4>,
  spotLights: array<SpotShadowLightUniform, 4>,
  pointLights: array<PointShadowLightUniform, 4>,
};

@group(2) @binding(auto) var<uniform> shadow: ShadowUniforms;
@group(2) @binding(auto) var directionalShadowTexture: texture_depth_2d_array;
@group(2) @binding(auto) var spotShadowTexture: texture_depth_2d_array;
@group(2) @binding(auto) var pointShadowTexture: texture_depth_cube_array;
@group(2) @binding(auto) var directionalShadowTextureSampler: sampler;
@group(2) @binding(auto) var shadowComparisonSampler: sampler_comparison;

fn shadow_hash(position: vec3f) -> f32 {
  return fract(sin(dot(position, vec3f(12.9898, 78.233, 37.719))) * 43758.5453);
}

fn shadow_diskSample(index: i32, count: i32, rotation: f32) -> vec2f {
  let fraction = (f32(index) + 0.5) / max(f32(count), 1.0);
  let angle = f32(index) * 2.39996323 + rotation;
  return sqrt(fraction) * vec2f(cos(angle), sin(angle));
}

fn shadow_project(matrix: mat4x4f, worldPosition: vec3f) -> vec3f {
  let clip = matrix * vec4f(worldPosition, 1.0);
  let ndc = clip.xyz / max(abs(clip.w), 0.00001);
  return vec3f(ndc.x * 0.5 + 0.5, 0.5 - ndc.y * 0.5, ndc.z);
}

fn shadow_validProjection(projected: vec3f) -> bool {
  return all(projected.xy >= vec2f(0.0)) && all(projected.xy <= vec2f(1.0)) &&
    projected.z >= 0.0 && projected.z <= 1.0;
}

fn shadow_directionalCascadeIndex(lightIndex: i32, viewDepth: f32) -> i32 {
  var cascadeIndex = 0;
  for (var index: i32 = 0; index < 4; index++) {
    if (index >= shadow.cascadeCount) { break; }
    cascadeIndex = index;
    if (viewDepth <= shadow.directionalCascadeSplits[lightIndex][index]) { break; }
  }
  return cascadeIndex;
}

fn shadow_getDirectionalCascadeIndex(viewDepth: f32) -> i32 {
  if (shadow.directionalLightCount == 0) { return -1; }
  return shadow_directionalCascadeIndex(0, viewDepth);
}

fn shadow_directionalPCSS(lightIndex: i32, cascadeIndex: i32, worldPosition: vec3f, viewDepth: f32) -> f32 {
  let layerIndex = lightIndex * shadow.cascadeCount + cascadeIndex;
  let projected = shadow_project(shadow.directionalViewProjectionMatrices[layerIndex], worldPosition);
  if (!shadow_validProjection(projected)) { return 1.0; }
  let dimensions = vec2f(textureDimensions(directionalShadowTexture));
  let texel = 1.0 / dimensions;
  let light = shadow.directionalLights[lightIndex];
  let rotation = shadow_hash(worldPosition) * 2.0 * SHADOW_PI;
  let searchRadius = max(texel.x, light.sourceAngularRadius * viewDepth / max(light.shadowDistance, 0.001));
  var blockerDepth = 0.0;
  var blockerCount = 0.0;
  for (var index: i32 = 0; index < 24; index++) {
    if (index >= shadow.blockerSampleCount) { break; }
    let offset = shadow_diskSample(index, shadow.blockerSampleCount, rotation) * searchRadius;
    let sampleDepth = textureSampleLevel(
      directionalShadowTexture,
      directionalShadowTextureSampler,
      clamp(projected.xy + offset, vec2f(0.0), vec2f(1.0)),
      layerIndex,
      0
    );
    if (sampleDepth < projected.z) {
      blockerDepth += sampleDepth;
      blockerCount += 1.0;
    }
  }
  if (blockerCount == 0.0) { return 1.0; }
  let averageBlocker = blockerDepth / blockerCount;
  let penumbra = clamp((projected.z - averageBlocker) / max(abs(averageBlocker), 0.001), 0.0, 1.0);
  let filterRadius = max(texel.x, searchRadius * (1.0 + penumbra * 18.0));
  var visibility = 0.0;
  for (var index: i32 = 0; index < 48; index++) {
    if (index >= shadow.filterSampleCount) { break; }
    let offset = shadow_diskSample(index, shadow.filterSampleCount, rotation) * filterRadius;
    visibility += textureSampleCompareLevel(
      directionalShadowTexture,
      shadowComparisonSampler,
      clamp(projected.xy + offset, vec2f(0.0), vec2f(1.0)),
      layerIndex,
      projected.z
    );
  }
  return visibility / max(f32(shadow.filterSampleCount), 1.0);
}

fn shadow_getDirectionalLightFactor(lightIndex: i32, worldPosition: vec3f, worldNormal: vec3f, viewDepth: f32) -> f32 {
  if (lightIndex < 0 || lightIndex >= shadow.directionalLightCount || viewDepth <= 0.0) { return 1.0; }
  let light = shadow.directionalLights[lightIndex];
  if (viewDepth >= light.shadowDistance) { return 1.0; }
  let biasedPosition = worldPosition + normalize(worldNormal) * light.normalBias;
  let cascadeIndex = shadow_directionalCascadeIndex(lightIndex, viewDepth);
  var visibility = shadow_directionalPCSS(lightIndex, cascadeIndex, biasedPosition, viewDepth);
  if (cascadeIndex + 1 < shadow.cascadeCount) {
    var cascadeStart = 0.0;
    if (cascadeIndex > 0) { cascadeStart = shadow.directionalCascadeSplits[lightIndex][cascadeIndex - 1]; }
    let cascadeEnd = shadow.directionalCascadeSplits[lightIndex][cascadeIndex];
    let blendWidth = max((cascadeEnd - cascadeStart) * light.cascadeBlendFraction, 0.0001);
    let blend = smoothstep(cascadeEnd - blendWidth, cascadeEnd, viewDepth);
    if (blend > 0.0) {
      visibility = mix(
        visibility,
        shadow_directionalPCSS(lightIndex, cascadeIndex + 1, biasedPosition, viewDepth),
        blend
      );
    }
  }
  let fadeWidth = max(light.shadowDistance * light.farFadeFraction, 0.0001);
  let farFade = smoothstep(light.shadowDistance - fadeWidth, light.shadowDistance, viewDepth);
  visibility = mix(visibility, 1.0, farFade);
  return mix(1.0, visibility, light.strength);
}

// Preserve the first-light helper used by existing shader consumers.
fn shadow_getDirectionalFactor(worldPosition: vec3f, worldNormal: vec3f, viewDepth: f32) -> f32 {
  return shadow_getDirectionalLightFactor(0, worldPosition, worldNormal, viewDepth);
}

fn shadow_spotPCSS(lightIndex: i32, worldPosition: vec3f) -> f32 {
  let projected = shadow_project(shadow.spotViewProjectionMatrices[lightIndex], worldPosition);
  if (!shadow_validProjection(projected)) { return 1.0; }
  let light = shadow.spotLights[lightIndex];
  let dimensions = vec2f(textureDimensions(spotShadowTexture));
  let texel = 1.0 / dimensions;
  let distanceToLight = length(worldPosition - light.position);
  let searchRadius = max(texel.x, light.sourceRadius / max(distanceToLight, 0.001) * 0.5);
  let rotation = shadow_hash(worldPosition) * 2.0 * SHADOW_PI;
  var blockerDepth = 0.0;
  var blockerCount = 0.0;
  for (var index: i32 = 0; index < 24; index++) {
    if (index >= shadow.blockerSampleCount) { break; }
    let offset = shadow_diskSample(index, shadow.blockerSampleCount, rotation) * searchRadius;
    let sampleDepth = textureSampleLevel(
      spotShadowTexture,
      directionalShadowTextureSampler,
      clamp(projected.xy + offset, vec2f(0.0), vec2f(1.0)),
      lightIndex,
      0
    );
    if (sampleDepth < projected.z) { blockerDepth += sampleDepth; blockerCount += 1.0; }
  }
  if (blockerCount == 0.0) { return 1.0; }
  let averageBlocker = blockerDepth / blockerCount;
  let penumbra = clamp((projected.z - averageBlocker) / max(abs(averageBlocker), 0.001), 0.0, 1.0);
  let filterRadius = max(texel.x, searchRadius * (1.0 + penumbra * 16.0));
  var visibility = 0.0;
  for (var index: i32 = 0; index < 48; index++) {
    if (index >= shadow.filterSampleCount) { break; }
    let offset = shadow_diskSample(index, shadow.filterSampleCount, rotation) * filterRadius;
    visibility += textureSampleCompareLevel(
      spotShadowTexture,
      shadowComparisonSampler,
      clamp(projected.xy + offset, vec2f(0.0), vec2f(1.0)),
      lightIndex,
      projected.z
    );
  }
  return visibility / max(f32(shadow.filterSampleCount), 1.0);
}

fn shadow_getSpotFactor(lightIndex: i32, worldPosition: vec3f, worldNormal: vec3f) -> f32 {
  if (lightIndex < 0 || lightIndex >= shadow.spotLightCount) { return 1.0; }
  let light = shadow.spotLights[lightIndex];
  let fromLight = worldPosition - light.position;
  let distanceToLight = length(fromLight);
  let coneCos = dot(normalize(fromLight), normalize(light.direction));
  if (distanceToLight >= light.range || coneCos < light.outerConeCos) { return 1.0; }
  let biasedPosition = worldPosition + normalize(worldNormal) * light.normalBias;
  return mix(1.0, shadow_spotPCSS(lightIndex, biasedPosition), light.strength);
}

fn shadow_pointReferenceDepth(majorDistance: f32, nearPlane: f32, farPlane: f32) -> f32 {
  // Match the cube-face projection and stored WebGPU depth in [0, 1].
  return farPlane / (farPlane - nearPlane) -
    (farPlane * nearPlane) / ((farPlane - nearPlane) * majorDistance);
}

fn shadow_pointBasis(direction: vec3f) -> mat2x3f {
  let reference = select(vec3f(0.0, 1.0, 0.0), vec3f(0.0, 0.0, 1.0), abs(direction.y) > 0.99);
  let tangent = normalize(cross(direction, reference));
  return mat2x3f(tangent, normalize(cross(direction, tangent)));
}

fn shadow_getPointFactor(lightIndex: i32, worldPosition: vec3f, worldNormal: vec3f) -> f32 {
  if (lightIndex < 0 || lightIndex >= shadow.pointLightCount) { return 1.0; }
  let light = shadow.pointLights[lightIndex];
  let biasedPosition = worldPosition + normalize(worldNormal) * light.normalBias;
  let fromLight = biasedPosition - light.position;
  let distanceToLight = length(fromLight);
  if (distanceToLight >= light.range || distanceToLight <= light.nearPlane) { return 1.0; }
  let direction = normalize(fromLight);
  let majorDistance = max(max(abs(fromLight.x), abs(fromLight.y)), abs(fromLight.z));
  let referenceDepth = shadow_pointReferenceDepth(majorDistance, light.nearPlane, light.range);
  let searchRadius = light.sourceRadius / max(distanceToLight, 0.001);
  let rotation = shadow_hash(worldPosition) * 2.0 * SHADOW_PI;
  let basis = shadow_pointBasis(direction);
  var blockerDepth = 0.0;
  var blockerCount = 0.0;
  for (var index: i32 = 0; index < 24; index++) {
    if (index >= shadow.blockerSampleCount) { break; }
    let disk = shadow_diskSample(index, shadow.blockerSampleCount, rotation) * searchRadius;
    let sampleDirection = normalize(direction + basis[0] * disk.x + basis[1] * disk.y);
    let sampleDepth = textureSampleLevel(
      pointShadowTexture,
      directionalShadowTextureSampler,
      sampleDirection,
      lightIndex,
      0
    );
    if (sampleDepth < referenceDepth) { blockerDepth += sampleDepth; blockerCount += 1.0; }
  }
  if (blockerCount == 0.0) { return 1.0; }
  let averageBlocker = blockerDepth / blockerCount;
  let penumbra = clamp((referenceDepth - averageBlocker) / max(abs(averageBlocker), 0.001), 0.0, 1.0);
  let filterRadius = searchRadius * (1.0 + penumbra * 12.0);
  var visibility = 0.0;
  for (var index: i32 = 0; index < 48; index++) {
    if (index >= shadow.filterSampleCount) { break; }
    let disk = shadow_diskSample(index, shadow.filterSampleCount, rotation) * filterRadius;
    let sampleDirection = normalize(direction + basis[0] * disk.x + basis[1] * disk.y);
    visibility += textureSampleCompareLevel(
      pointShadowTexture,
      shadowComparisonSampler,
      sampleDirection,
      lightIndex,
      referenceDepth
    );
  }
  visibility /= max(f32(shadow.filterSampleCount), 1.0);
  return mix(1.0, visibility, light.strength);
}
`,fs:`
precision highp sampler2DArray;
struct DirectionalShadowLightUniform {
  vec3 direction;
  float strength;
  float normalBias;
  float sourceAngularRadius;
  float cascadeBlendFraction;
  float farFadeFraction;
  float shadowDistance;
};
struct SpotShadowLightUniform {
  vec3 position;
  float range;
  vec3 direction;
  float outerConeCos;
  float sourceRadius;
  float normalBias;
  float strength;
  float nearPlane;
};
struct PointShadowLightUniform {
  vec3 position;
  float range;
  float sourceRadius;
  float normalBias;
  float strength;
  float nearPlane;
};
layout(std140) uniform shadowUniforms {
  int directionalLightCount;
  int spotLightCount;
  int pointLightCount;
  int cascadeCount;
  int blockerSampleCount;
  int filterSampleCount;
  vec4 directionalCascadeSplits[4];
  mat4 directionalViewProjectionMatrices[16];
  mat4 spotViewProjectionMatrices[4];
  mat4 pointViewProjectionMatrices[24];
  DirectionalShadowLightUniform directionalLights[4];
  SpotShadowLightUniform spotLights[4];
  PointShadowLightUniform pointLights[4];
} shadow;
uniform sampler2DArray directionalShadowTexture;
uniform sampler2DArray spotShadowTexture;
uniform sampler2DArray pointShadowTexture;
const float SHADOW_PI = 3.141592653589793;
float shadow_hash(vec3 position) {
  return fract(sin(dot(position, vec3(12.9898, 78.233, 37.719))) * 43758.5453);
}
vec2 shadow_diskSample(int index, int count, float rotation) {
  float fraction = (float(index) + 0.5) / max(float(count), 1.0);
  float angle = float(index) * 2.39996323 + rotation;
  return sqrt(fraction) * vec2(cos(angle), sin(angle));
}
vec3 shadow_project(mat4 matrix, vec3 worldPosition) {
  vec4 clip = matrix * vec4(worldPosition, 1.0);
  vec3 projected = clip.xyz / max(abs(clip.w), 0.00001);
  // Shared matrices retain [0,1] depth; WebGL texture rows start at the bottom.
  return vec3(projected.xy * 0.5 + 0.5, projected.z);
}
bool shadow_validProjection(vec3 projected) {
  return all(greaterThanEqual(projected, vec3(0.0))) && all(lessThanEqual(projected, vec3(1.0)));
}
// Bilinear interpolation of four depth comparisons matches a hardware 2x2 PCF lookup.
float shadow_compare(sampler2DArray shadowMap, vec2 coordinate, int layer, float reference) {
  ivec2 dimensions = textureSize(shadowMap, 0).xy;
  vec2 position = coordinate * vec2(dimensions) - 0.5;
  ivec2 base = ivec2(floor(position));
  vec2 fraction = fract(position);
  ivec2 maximum = dimensions - 1;
  float lowerLeft = step(reference, texelFetch(shadowMap, ivec3(clamp(base, ivec2(0), maximum), layer), 0).r);
  float lowerRight = step(reference, texelFetch(shadowMap, ivec3(clamp(base + ivec2(1,0), ivec2(0), maximum), layer), 0).r);
  float upperLeft = step(reference, texelFetch(shadowMap, ivec3(clamp(base + ivec2(0,1), ivec2(0), maximum), layer), 0).r);
  float upperRight = step(reference, texelFetch(shadowMap, ivec3(clamp(base + ivec2(1,1), ivec2(0), maximum), layer), 0).r);
  return mix(mix(lowerLeft, lowerRight, fraction.x), mix(upperLeft, upperRight, fraction.x), fraction.y);
}
float shadow_arrayPCSS(sampler2DArray shadowMap, int layer, vec3 projected, float searchRadius, float rotation, float penumbraScale) {
  if (!shadow_validProjection(projected)) return 1.0;
  float texel = 1.0 / float(textureSize(shadowMap, 0).x);
  searchRadius = max(texel, searchRadius);
  float blockerDepth = 0.0;
  float blockerCount = 0.0;
  for (int index = 0; index < 24; index++) {
    if (index >= shadow.blockerSampleCount) break;
    vec2 coordinate = clamp(projected.xy + shadow_diskSample(index, shadow.blockerSampleCount, rotation) * searchRadius, vec2(0.0), vec2(1.0));
    float depth = textureLod(shadowMap, vec3(coordinate, float(layer)), 0.0).r;
    if (depth < projected.z) { blockerDepth += depth; blockerCount += 1.0; }
  }
  if (blockerCount == 0.0) return 1.0;
  float averageBlocker = blockerDepth / blockerCount;
  float penumbra = clamp((projected.z - averageBlocker) / max(abs(averageBlocker), 0.001), 0.0, 1.0);
  float radius = max(texel, searchRadius * (1.0 + penumbra * penumbraScale));
  float visibility = 0.0;
  for (int index = 0; index < 48; index++) {
    if (index >= shadow.filterSampleCount) break;
    vec2 coordinate = clamp(projected.xy + shadow_diskSample(index, shadow.filterSampleCount, rotation) * radius, vec2(0.0), vec2(1.0));
    visibility += shadow_compare(shadowMap, coordinate, layer, projected.z);
  }
  return visibility / max(float(shadow.filterSampleCount), 1.0);
}
int shadow_directionalCascadeIndex(int lightIndex, float viewDepth) {
  int cascadeIndex = 0;
  for (int index = 0; index < 4; index++) {
    if (index >= shadow.cascadeCount) break;
    cascadeIndex = index;
    if (viewDepth <= shadow.directionalCascadeSplits[lightIndex][index]) break;
  }
  return cascadeIndex;
}
int shadow_getDirectionalCascadeIndex(float viewDepth) {
  return shadow.directionalLightCount == 0 ? -1 : shadow_directionalCascadeIndex(0, viewDepth);
}
float shadow_directionalPCSS(int lightIndex, int cascadeIndex, vec3 worldPosition, float viewDepth) {
  DirectionalShadowLightUniform light = shadow.directionalLights[lightIndex];
  int layerIndex = lightIndex * shadow.cascadeCount + cascadeIndex;
  return shadow_arrayPCSS(directionalShadowTexture, layerIndex,
    shadow_project(shadow.directionalViewProjectionMatrices[layerIndex], worldPosition),
    light.sourceAngularRadius * viewDepth / max(light.shadowDistance, 0.001),
    shadow_hash(worldPosition) * 2.0 * SHADOW_PI, 18.0);
}
float shadow_getDirectionalLightFactor(int lightIndex, vec3 worldPosition, vec3 worldNormal, float viewDepth) {
  if (lightIndex < 0 || lightIndex >= shadow.directionalLightCount || viewDepth <= 0.0) return 1.0;
  DirectionalShadowLightUniform light = shadow.directionalLights[lightIndex];
  if (viewDepth >= light.shadowDistance) return 1.0;
  vec3 position = worldPosition + normalize(worldNormal) * light.normalBias;
  int cascadeIndex = shadow_directionalCascadeIndex(lightIndex, viewDepth);
  float visibility = shadow_directionalPCSS(lightIndex, cascadeIndex, position, viewDepth);
  if (cascadeIndex + 1 < shadow.cascadeCount) {
    float cascadeStart = cascadeIndex > 0 ? shadow.directionalCascadeSplits[lightIndex][cascadeIndex - 1] : 0.0;
    float cascadeEnd = shadow.directionalCascadeSplits[lightIndex][cascadeIndex];
    float blendWidth = max((cascadeEnd - cascadeStart) * light.cascadeBlendFraction, 0.0001);
    float blend = smoothstep(cascadeEnd - blendWidth, cascadeEnd, viewDepth);
    if (blend > 0.0) visibility = mix(visibility, shadow_directionalPCSS(lightIndex, cascadeIndex + 1, position, viewDepth), blend);
  }
  float fadeWidth = max(light.shadowDistance * light.farFadeFraction, 0.0001);
  visibility = mix(visibility, 1.0, smoothstep(light.shadowDistance - fadeWidth, light.shadowDistance, viewDepth));
  return mix(1.0, visibility, light.strength);
}
// Preserve the first-light helper used by existing shader consumers.
float shadow_getDirectionalFactor(vec3 worldPosition, vec3 worldNormal, float viewDepth) {
  return shadow_getDirectionalLightFactor(0, worldPosition, worldNormal, viewDepth);
}
float shadow_getSpotFactor(int lightIndex, vec3 worldPosition, vec3 worldNormal) {
  if (lightIndex < 0 || lightIndex >= shadow.spotLightCount) return 1.0;
  SpotShadowLightUniform light = shadow.spotLights[lightIndex];
  vec3 fromLight = worldPosition - light.position;
  float distanceToLight = length(fromLight);
  if (distanceToLight >= light.range || dot(normalize(fromLight), normalize(light.direction)) < light.outerConeCos) return 1.0;
  vec3 position = worldPosition + normalize(worldNormal) * light.normalBias;
  float visibility = shadow_arrayPCSS(spotShadowTexture, lightIndex,
    shadow_project(shadow.spotViewProjectionMatrices[lightIndex], position),
    light.sourceRadius / max(distanceToLight, 0.001) * 0.5,
    shadow_hash(worldPosition) * 2.0 * SHADOW_PI, 16.0);
  return mix(1.0, visibility, light.strength);
}
float shadow_pointReferenceDepth(float majorDistance, float nearPlane, float farPlane) {
  return farPlane / (farPlane - nearPlane) - (farPlane * nearPlane) / ((farPlane - nearPlane) * majorDistance);
}
vec3 shadow_pointCoordinate(int lightIndex, vec3 direction) {
  vec3 magnitude = abs(direction);
  int face = magnitude.x >= magnitude.y && magnitude.x >= magnitude.z ? (direction.x >= 0.0 ? 0 : 1)
    : magnitude.y >= magnitude.z ? (direction.y >= 0.0 ? 2 : 3) : (direction.z >= 0.0 ? 4 : 5);
  PointShadowLightUniform light = shadow.pointLights[lightIndex];
  vec3 projected = shadow_project(shadow.pointViewProjectionMatrices[lightIndex * 6 + face], light.position + direction * light.range * 0.5);
  return vec3(projected.xy, float(lightIndex * 6 + face));
}
float shadow_getPointFactor(int lightIndex, vec3 worldPosition, vec3 worldNormal) {
  if (lightIndex < 0 || lightIndex >= shadow.pointLightCount) return 1.0;
  PointShadowLightUniform light = shadow.pointLights[lightIndex];
  vec3 fromLight = worldPosition + normalize(worldNormal) * light.normalBias - light.position;
  float distanceToLight = length(fromLight);
  if (distanceToLight >= light.range || distanceToLight <= light.nearPlane) return 1.0;
  vec3 direction = normalize(fromLight);
  float referenceDepth = shadow_pointReferenceDepth(max(max(abs(fromLight.x), abs(fromLight.y)), abs(fromLight.z)), light.nearPlane, light.range);
  vec3 reference = abs(direction.y) > 0.99 ? vec3(0,0,1) : vec3(0,1,0);
  vec3 tangent = normalize(cross(direction, reference));
  vec3 bitangent = normalize(cross(direction, tangent));
  float searchRadius = light.sourceRadius / max(distanceToLight, 0.001);
  float rotation = shadow_hash(worldPosition) * 2.0 * SHADOW_PI;
  float blockerDepth = 0.0;
  float blockerCount = 0.0;
  for (int index = 0; index < 24; index++) {
    if (index >= shadow.blockerSampleCount) break;
    vec2 disk = shadow_diskSample(index, shadow.blockerSampleCount, rotation) * searchRadius;
    vec3 coordinate = shadow_pointCoordinate(lightIndex, normalize(direction + tangent * disk.x + bitangent * disk.y));
    float depth = textureLod(pointShadowTexture, coordinate, 0.0).r;
    if (depth < referenceDepth) { blockerDepth += depth; blockerCount += 1.0; }
  }
  if (blockerCount == 0.0) return 1.0;
  float averageBlocker = blockerDepth / blockerCount;
  float penumbra = clamp((referenceDepth - averageBlocker) / max(abs(averageBlocker), 0.001), 0.0, 1.0);
  float radius = searchRadius * (1.0 + penumbra * 12.0);
  float visibility = 0.0;
  for (int index = 0; index < 48; index++) {
    if (index >= shadow.filterSampleCount) break;
    vec2 disk = shadow_diskSample(index, shadow.filterSampleCount, rotation) * radius;
    vec3 coordinate = shadow_pointCoordinate(lightIndex, normalize(direction + tangent * disk.x + bitangent * disk.y));
    visibility += shadow_compare(pointShadowTexture, coordinate.xy, int(coordinate.z), referenceDepth);
  }
  return mix(1.0, visibility / max(float(shadow.filterSampleCount), 1.0), light.strength);
}
`,props:{},uniforms:{},bindings:{},uniformTypes:{directionalLightCount:`i32`,spotLightCount:`i32`,pointLightCount:`i32`,cascadeCount:`i32`,blockerSampleCount:`i32`,filterSampleCount:`i32`,directionalCascadeSplits:[`vec4<f32>`,yp],directionalViewProjectionMatrices:[`mat4x4<f32>`,16],spotViewProjectionMatrices:[`mat4x4<f32>`,bp],pointViewProjectionMatrices:[`mat4x4<f32>`,24],directionalLights:[{direction:`vec3<f32>`,strength:`f32`,normalBias:`f32`,sourceAngularRadius:`f32`,cascadeBlendFraction:`f32`,farFadeFraction:`f32`,shadowDistance:`f32`},yp],spotLights:[{position:`vec3<f32>`,range:`f32`,direction:`vec3<f32>`,outerConeCos:`f32`,sourceRadius:`f32`,normalBias:`f32`,strength:`f32`,nearPlane:`f32`},bp],pointLights:[{position:`vec3<f32>`,range:`f32`,sourceRadius:`f32`,normalBias:`f32`,strength:`f32`,nearPlane:`f32`},xp]},bindingLayout:[{name:`shadow`,group:2},{name:`directionalShadowTexture`,group:2},{name:`spotShadowTexture`,group:2},{name:`pointShadowTexture`,group:2},{name:`shadowComparisonSampler`,group:2}],getUniforms(e){return!e.directionalLights||!e.spotLights||!e.pointLights||!e.cascadeSplits||!e.directionalViewProjectionMatrices||!e.spotViewProjectionMatrices||!e.pointViewProjectionMatrices||!e.directionalShadowTexture||!e.spotShadowTexture||!e.pointShadowTexture||!e.nonFilteringSampler||!e.comparisonSampler?{}:{directionalLightCount:e.directionalLights.length,spotLightCount:e.spotLights.length,pointLightCount:e.pointLights.length,cascadeCount:e.cascadeCount,blockerSampleCount:e.blockerSampleCount,filterSampleCount:e.filterSampleCount,directionalCascadeSplits:Cp(e.directionalCascadeSplits??[e.cascadeSplits],yp,[0,0,0,0]),directionalViewProjectionMatrices:e.directionalViewProjectionMatrices,spotViewProjectionMatrices:e.spotViewProjectionMatrices,pointViewProjectionMatrices:e.pointViewProjectionMatrices,directionalLights:function(e){return Cp(e.map(e=>({direction:e.direction,strength:e.strength??1,normalBias:e.normalBias??.04,sourceAngularRadius:e.sourceAngularRadius??.00465,cascadeBlendFraction:e.cascadeBlendFraction??.1,farFadeFraction:e.farFadeFraction??.1,shadowDistance:e.shadowDistance??1})),yp,{direction:[0,1,0],strength:0,normalBias:0,sourceAngularRadius:0,cascadeBlendFraction:0,farFadeFraction:0,shadowDistance:1})}(e.directionalLights),spotLights:function(e){return Cp(e.map(e=>({position:e.position,range:e.range,direction:e.direction,outerConeCos:Math.cos(e.outerConeAngle),sourceRadius:e.sourceRadius??.2,normalBias:e.normalBias??.025,strength:e.strength??1,nearPlane:e.nearPlane??.1})),bp,{position:[0,0,0],range:1,direction:[0,-1,0],outerConeCos:1,sourceRadius:0,normalBias:0,strength:0,nearPlane:.1})}(e.spotLights),pointLights:function(e){return Cp(e.map(e=>({position:e.position,range:e.range,sourceRadius:e.sourceRadius??.2,normalBias:e.normalBias??.025,strength:e.strength??1,nearPlane:e.nearPlane??.1})),xp,{position:[0,0,0],range:1,sourceRadius:0,normalBias:0,strength:0,nearPlane:.1})}(e.pointLights),directionalShadowTexture:e.directionalShadowTexture,spotShadowTexture:e.spotShadowTexture,pointShadowTexture:e.pointShadowTexture,...e.directionalShadowTexture.device.type===`webgpu`?{shadowComparisonSampler:e.comparisonSampler}:{}}}};function Cp(e,t,n){let r=e.slice(0,t);for(;r.length<t;)r.push(n);return r}var wp=`LUMA_WEBGPU_ADAPTER_UNAVAILABLE`,Tp=`LUMA_WEBGPU_STARTUP_LOSS`,Ep=class{get pageLoaded(){return nm||=tm()||typeof window>`u`?Promise.resolve():new Promise(e=>window.addEventListener(`load`,()=>e()))}},em=r()&&typeof document<`u`,tm=()=>em&&document.readyState===`complete`,nm=null,rm=`set luma.log.level=1 (or higher) to trace rendering`,im="No matching device found. Ensure `@luma.gl/core/webgl` and/or `@luma.gl/core/webgpu` modules are imported.";function am(e){typeof alert<`u`&&alert(e instanceof Error?e.message:String(e))}var om=new class e{static defaultProps={...w,type:`best-available`,adapters:void 0,waitForPageLoad:!0};stats=E;log=k;VERSION=`10.0.7`;spector;preregisteredAdapters=new Map;constructor(){if(globalThis.luma){if(globalThis.luma.VERSION!==this.VERSION)throw k.error(`Found luma.gl ${globalThis.luma.VERSION} while initialzing ${this.VERSION}`)(),k.error(`'yarn why @luma.gl/core' can help identify the source of the conflict`)(),Error(`luma.gl - multiple versions detected: see console log`);k.error(`This version of luma.gl has already been initialized`)()}k.log(1,`${this.VERSION} - ${rm}`)(),globalThis.luma=this}async createDevice(t={}){let n={...e.defaultProps,...t};try{let e=this.selectAdapter(n.type,n.adapters);if(!e)throw Error(im);return n.waitForPageLoad&&await e.pageLoaded,await e.create(n).catch(t=>{if(n.type===`best-available`&&e.type===`webgpu`&&(t?.code===`LUMA_WEBGPU_ADAPTER_UNAVAILABLE`||t?.code===`LUMA_WEBGPU_STARTUP_LOSS`&&!Object.keys(n.requiredLimits??{}).length)){let e=this.selectAdapter(`webgl`,n.adapters);if(e?.isSupported())return e.create(n)}throw t})}catch(e){throw n.debug&&am(e),e}}async attachDevice(e,t){let n=this._getTypeFromHandle(e,t.adapters),r=n&&this.selectAdapter(n,t.adapters);if(!r)throw Error(im);return await r?.attach?.(e,t)}registerAdapters(e){for(let t of e)this.preregisteredAdapters.set(t.type,t)}getSupportedAdapters(e=[]){let t=this._getAdapterMap(e);return Array.from(t).map(([,e])=>e).filter(e=>e.isSupported?.()).map(e=>e.type)}getBestAvailableAdapterType(e=[]){let t=[`webgpu`,`webgl`,`null`],n=this._getAdapterMap(e);for(let e of t)if(n.get(e)?.isSupported?.())return e;return null}selectAdapter(e,t=[]){let n=e;e===`best-available`&&(n=this.getBestAvailableAdapterType(t));let r=this._getAdapterMap(t);return n&&r.get(n)||null}enforceWebGL2(e=!0,t=[]){let n=this._getAdapterMap(t).get(`webgl`);n||k.warn(`enforceWebGL2: webgl adapter not found`)(),n?.enforceWebGL2?.(e)}setDefaultDeviceProps(t){Object.assign(e.defaultProps,t)}_getAdapterMap(e=[]){let t=new Map(this.preregisteredAdapters);for(let n of e)t.set(n.type,n);return t}_getTypeFromHandle(e,t=[]){return e instanceof WebGL2RenderingContext?`webgl`:typeof GPUDevice<`u`&&e instanceof GPUDevice||e?.queue?`webgpu`:e===null?`null`:(e instanceof WebGLRenderingContext?k.warn(`WebGL1 is not supported`,e)():k.warn(`Unknown handle type`,e)(),null)}};function sm(e){return Array.isArray(e)?e.length===0||typeof e[0]==`number`:ArrayBuffer.isView(e)&&!(e instanceof DataView)}var cm=class{layout;constructor(e){this.layout=e}has(e){return!!this.layout.fields[e]}get(e){let t=this.layout.fields[e];return t?{offset:t.offset,size:t.size}:void 0}getFlatUniformValues(e){let t={};for(let[n,r]of Object.entries(e)){let e=this.layout.uniformTypes[n];e?this._flattenCompositeValue(t,n,e,r):this.layout.fields[n]&&(t[n]=r)}return t}getData(e){let t=pt(this.layout.byteLength);new Uint8Array(t,0,this.layout.byteLength).fill(0);let n={i32:new Int32Array(t),u32:new Uint32Array(t),f32:new Float32Array(t),f16:new Uint16Array(t)},r=this.getFlatUniformValues(e);for(let[e,t]of Object.entries(r))this._writeLeafValue(n,e,t);return new Uint8Array(t,0,this.layout.byteLength)}_flattenCompositeValue(e,t,n,r){if(r!==void 0){if(typeof n==`string`||this.layout.fields[t])e[t]=r;else if(Array.isArray(n)){let i=n[0],a=n[1];if(Array.isArray(i))throw Error(`Nested arrays are not supported for ${t}`);if(typeof i==`string`&&sm(r)){this._flattenPackedArray(e,t,i,a,r);return}if(!Array.isArray(r)){k.warn(`Unsupported uniform array value for ${t}:`,r)();return}for(let n=0;n<Math.min(r.length,a);n++){let a=r[n];a!==void 0&&this._flattenCompositeValue(e,`${t}[${n}]`,i,a)}}else if(st(n)&&function(e){return!!e&&typeof e==`object`&&!Array.isArray(e)&&!ArrayBuffer.isView(e)}(r))for(let[i,a]of Object.entries(r)){if(a===void 0)continue;let r=`${t}.${i}`;this._flattenCompositeValue(e,r,n[i],a)}else k.warn(`Unsupported uniform value for ${t}:`,r)()}}_flattenPackedArray(e,t,n,r,i){let a=lt(n,this.layout.layout).components;for(let n=0;n<r;n++){let r=n*a;if(r>=i.length)break;a===1?e[`${t}[${n}]`]=Number(i[r]):e[`${t}[${n}]`]=lm(i,r,r+a)}}_writeLeafValue(e,t,n){let r=this.layout.fields[t];if(!r){k.warn(`Uniform ${t} not found in layout`)();return}let{type:i,components:a,columns:o,rows:s,offset:c,columnStride:l}=r,u=e[i];if(a===1){u[c]=Number(n);return}if(o===1){for(let e=0;e<a;e++)u[c+e]=Number(n[e]??0);return}let d=0;for(let e=0;e<o;e++){let t=c+e*l;for(let e=0;e<s;e++)u[t+e]=Number(n[d++]??0)}}};function lm(e,t,n){return Array.prototype.slice.call(e,t,n)}var um=128;function dm(e,t,n=16){if(e===t)return!0;if(!sm(e)||!sm(t)||e.length!==t.length)return!1;let r=Math.min(n,um);if(e.length>r)return!1;for(let n=0;n<e.length;++n)if(t[n]!==e[n])return!1;return!0}var fm=class{name;uniforms={};modifiedUniforms={};modified=!0;bindingLayout={};needsRedraw=`initialized`;constructor(e){if(this.name=e?.name||`unnamed`,e?.name&&e?.shaderLayout){let t=e?.shaderLayout.bindings?.find(t=>t.type===`uniform`&&t.name===e?.name);if(!t)throw Error(e?.name);for(let e of t.uniforms||[])this.bindingLayout[e.name]=e}}setUniforms(e){for(let[t,n]of Object.entries(e))this._setUniform(t,n)&&!this.needsRedraw&&this.setNeedsRedraw(`${this.name}.${t}=${n}`)}setNeedsRedraw(e){this.needsRedraw=this.needsRedraw||e}getAllUniforms(){return this.modifiedUniforms={},this.needsRedraw=!1,this.uniforms||{}}_setUniform(e,t){return!dm(this.uniforms[e],t)&&(this.uniforms[e]=sm(t)?t.slice():t,this.modifiedUniforms[e]=!0,this.modified=!0,!0)}},pm=1024,mm=class extends at{device;uniformBlocks=new Map;shaderBlockLayouts=new Map;shaderBlockWriters=new Map;uniformBuffers=new Map;constructor(e,t,n={}){super(),this.device=e;for(let[n,r]of Object.entries(t)){let t=n,i=ct(r.uniformTypes??{},{layout:r.layout??hm(e)}),a=new cm(i);this.shaderBlockLayouts.set(t,i),this.shaderBlockWriters.set(t,a);let o=new fm({name:n});o.setUniforms(a.getFlatUniformValues(r.defaultUniforms||{})),this.uniformBlocks.set(t,o)}this._initializeOwner(n.owner)}setUniforms(e,t){for(let[t,n]of Object.entries(e)){let e=t,r=this.shaderBlockWriters.get(e)?.getFlatUniformValues(n||{});this.uniformBlocks.get(e)?.setUniforms(r||{})}this.updateUniformBuffers(t)}getUniformBufferByteLength(e){let t=this.shaderBlockLayouts.get(e)?.byteLength||0;return Math.max(t,pm)}getUniformBufferData(e){let t=this.uniformBlocks.get(e)?.getAllUniforms()||{};return this.shaderBlockWriters.get(e)?.getData(t)||new Uint8Array}createUniformBuffer(e,t){t&&this.setUniforms(t);let n=this.getUniformBufferByteLength(e),r=this.device.createBuffer({usage:x.UNIFORM|x.COPY_DST,byteLength:n}),i=this.getUniformBufferData(e);return r.write(i),r}getManagedUniformBuffer(e){if(!this.uniformBuffers.get(e)){let t=this.getUniformBufferByteLength(e),n=this.device.createBuffer({usage:x.UNIFORM|x.COPY_DST,byteLength:t})._initializeOwner(this);this.uniformBuffers.set(e,n)}return this.uniformBuffers.get(e)}updateUniformBuffers(e){let t=!1;for(let n of this.uniformBlocks.keys()){let r=this.updateUniformBuffer(n,e);t||=r}return t&&k.log(3,`UniformStore.updateUniformBuffers(): ${t}`)(),t}updateUniformBuffer(e,t){let n=this.uniformBlocks.get(e),r=this.uniformBuffers.get(e),i=!1;if(r&&n?.needsRedraw){i||=n.needsRedraw;let a=this.getUniformBufferData(e);if((r=this.uniformBuffers.get(e))&&(t?this.device.writeBufferViaCommandEncoder(t,r,a):r.write(a)),k.level>=4){let t=this.uniformBlocks.get(e)?.getAllUniforms();k.log(4,`Writing to uniform buffer ${String(e)}`,a,t)()}}return i}};function hm(e){return e.type===`webgpu`?`wgsl-uniform`:`std140`}var gm={};function _m(e=`id`){return gm[e]=gm[e]||1,`${e}-${gm[e]++}`}function vm(e){let t=mt(e);return t!==void 0&&t!==`BigInt64Array`&&t!==`BigUint64Array`}var ym=0,bm=class{constructor(e){this.userData={},this.id=e.id||`geometry-${++ym}`,this.topology=e.topology,this.attributes={};let t=e.indices?xm(e.indices):void 0;for(let[n,r]of Object.entries(e.attributes||{})){let e=xm(r);if((n===`POSITION`||n===`positions`)&&(e.size||=3),n===`indices`){if(t)throw Error(`Geometry has multiple index attributes`);t=e}else this.attributes[n]=e}if(t){if(!(t.value instanceof Uint16Array||t.value instanceof Uint32Array))throw Error(`Geometry indices must be a Uint16Array or Uint32Array`);t.size=1,this.indices=t,function(e,t){let n=-1;for(let t of e.value)n=Math.max(n,Number(t));for(let[e,r]of Object.entries(t))if(!r.constant&&r.size){let t=r.value.length/r.size;if(n>=t)throw Error(`Geometry index ${n} exceeds ${e} vertex count ${t}`)}}(t,this.attributes)}if(this.vertexCount=e.vertexCount??function(e,t){if(t)return t.value.length;let n=1/0;for(let t of Object.values(e))!t.constant&&t.size&&(n=Math.min(n,t.value.length/t.size));if(!Number.isFinite(n))throw Error(`Geometry has no countable attributes`);return n}(this.attributes,this.indices),!Number.isInteger(this.vertexCount)||this.vertexCount<0)throw Error(`Geometry vertexCount must be a non-negative integer`)}getVertexCount(){return this.vertexCount}getAttributes(){return this.indices?{indices:this.indices,...this.attributes}:this.attributes}};function xm(e){let t=vm(e)?{value:e}:{...e};if(!vm(t.value))throw Error(`Geometry attributes must contain a typed-array value`);if(t.size!==void 0&&(!Number.isInteger(t.size)||t.size<1))throw Error(`Geometry attribute size must be a positive integer`);if(t.size&&t.value.length%t.size!==0)throw Error(`Geometry attribute length must be divisible by its size`);return t}var Sm=class extends bm{bufferLayout;constructor(e){let t={},n=new Map;for(let[r,i]of Object.entries(e.attributes)){let e=Cm(r),a=n.get(e);a&&delete t[a],n.set(e,r),t[r]=i}let r=e.indices,i=r instanceof Uint8Array?new Uint16Array(r):r&&!ArrayBuffer.isView(r)&&r.value instanceof Uint8Array?{...r,value:new Uint16Array(r.value)}:r;super({...e,attributes:t,indices:i});for(let[e,n]of Object.entries(t))!ArrayBuffer.isView(n)&&Object.isExtensible(n)&&e!==`indices`&&(Object.assign(n,this.attributes[e]),this.attributes[e]=n);this.bufferLayout=e.bufferLayout||wm(this.attributes)}};function Cm(e){switch(e){case`POSITION`:return`positions`;case`NORMAL`:return`normals`;case`TEXCOORD_0`:return`texCoords`;case`TEXCOORD_1`:return`texCoords1`;case`COLOR_0`:return`colors`;default:return e}}function wm(e){let t=[];for(let[n,r]of Object.entries(e)){if(!r)continue;let{value:e,size:i,normalized:a}=r;if(i===void 0)throw Error(`Attribute ${n} is missing a size`);t.push({name:Cm(n),format:ot.getVertexFormatFromAttribute(e,i,a)})}return t}function Tm(e,t={}){let n=t.bufferName||`geometry`;if(function(e,t){if(e.bufferLayout?.length!==1)return!1;let n=e.bufferLayout[0];return n.name===t&&!!n.attributes?.length&&!!e.attributes[t]}(e,n))return e;let r=t.minAttributeAlignment||4,i=t.padThreeComponentVertexFormats?eh(r,4):r,a=function(e,t){let n=new Map,r=t||Object.keys(e.attributes);for(let t of r){let r=e.attributes[t];r&&n.set(Cm(t),[t,r])}return Array.from(n.values())}(e,t.attributes),o=[],s=0,c=1/0;for(let[e,n]of a){if(!n)continue;if(n.constant)throw Error(`Attribute ${e} is constant`);let{value:r,size:a,normalized:l}=n;if(!ArrayBuffer.isView(r))throw Error(`Attribute ${e} is missing typed array data`);if(a===void 0)throw Error(`Attribute ${e} is missing a size`);let u=ot.getVertexFormatFromAttribute(r,a,l),d=ot.getVertexFormatInfo(u),{byteLength:f}=d,p;if(t.padThreeComponentVertexFormats&&d.webglOnly){let e=it.getDataTypeInfo(d.type);u=ot.makeVertexFormat(e.signedType,4,e.normalized),f=e.byteLength*4,p=e.normalized?2**(e.byteLength*8-Number(e.signed))-1:1}s=eh(s,i),o.push({sourceName:e,attributeName:Cm(e),value:r,size:a,format:u,byteOffset:s,byteLength:f,wComponentValue:p}),s+=f;let m=r.length/a;if(!Number.isInteger(m))throw Error(`Attribute ${e} length is not divisible by size`);c=Math.min(c,m)}if(o.length===0||!Number.isFinite(c))throw Error(`Geometry ${e.id} has no interleavable attributes`);let l=eh(s,i),u=new ArrayBuffer(c*l);for(let e of o)Em(u,c,l,e);return new Sm({id:e.id,topology:e.topology||`triangle-list`,vertexCount:e.vertexCount,indices:e.indices,attributes:{[n]:{value:new Uint8Array(u),size:l,byteStride:l}},bufferLayout:[{name:n,stepMode:`vertex`,byteStride:l,attributes:o.map(e=>({attribute:e.attributeName,format:e.format,byteOffset:e.byteOffset}))}]})}function Em(e,t,n,r){let i=r.value.constructor,a=i.BYTES_PER_ELEMENT;if(r.byteOffset%a!==0||n%a!==0)throw Error(`Attribute ${r.sourceName} is not aligned to its component type`);let o=new i(e),s=r.value,c=r.byteOffset/a,l=n/a,{wComponentValue:u}=r;if(u!==void 0)for(let e=0;e<t;e++){let t=e*3,n=e*l+c;o[n]=s[t],o[n+1]=s[t+1],o[n+2]=s[t+2],o[n+3]=u}else for(let e=0;e<t;e++){let t=e*r.size,n=e*l+c;for(let e=0;e<r.size;e++)o[n+e]=s[t+e]}}function eh(e,t){return Math.ceil(e/t)*t}var th=1,nh=1,rh=class{time=0;channels=new Map;animations=new Map;playing=!1;lastEngineTime=-1;constructor(){}addChannel(e){let{delay:t=0,duration:n=1/0,rate:r=1,repeat:i=1}=e,a=th++,o={time:0,delay:t,duration:n,rate:r,repeat:i};return this._setChannelTime(o,this.time),this.channels.set(a,o),a}removeChannel(e){this.channels.delete(e);for(let[t,n]of this.animations)n.channel===e&&this.detachAnimation(t)}isFinished(e){let t=this.channels.get(e);return t!==void 0&&this.time>=t.delay+t.duration*t.repeat}getTime(e){if(e===void 0)return this.time;let t=this.channels.get(e);return t===void 0?-1:t.time}setTime(e){this.time=Math.max(0,e);let t=this.channels.values();for(let e of t)this._setChannelTime(e,this.time);let n=this.animations.values();for(let e of n){let{animation:t,channel:n}=e;t.setTime(this.getTime(n))}}play(){this.playing=!0}pause(){this.playing=!1,this.lastEngineTime=-1}reset(){this.setTime(0)}attachAnimation(e,t){let n=nh++;return this.animations.set(n,{animation:e,channel:t}),e.setTime(this.getTime(t)),n}detachAnimation(e){this.animations.delete(e)}update(e){this.playing&&(this.lastEngineTime===-1&&(this.lastEngineTime=e),this.setTime(this.time+(e-this.lastEngineTime)),this.lastEngineTime=e)}_setChannelTime(e,t){let n=t-e.delay;n>=e.duration*e.repeat?e.time=e.duration*e.rate:(e.time=Math.max(0,n)%e.duration,e.time*=e.rate)}},ih=0,ah=`Animation Loop`,oh={requestAnimationFrame:e=>function(e){let t=typeof window<`u`?window.requestAnimationFrame||window.webkitRequestAnimationFrame||window.mozRequestAnimationFrame:null;return t?t.call(window,e):setTimeout(()=>e(typeof performance<`u`?performance.now():Date.now()),1e3/60)}(e),cancelAnimationFrame:e=>function(e){let t=typeof window<`u`?window.cancelAnimationFrame||window.webkitCancelAnimationFrame||window.mozCancelAnimationFrame:null;t?t.call(window,e):clearTimeout(e)}(e)},sh=class e{static defaultAnimationLoopProps={device:null,mobileQuality:void 0,onAddHTML:()=>``,onInitialize:async()=>null,onRender:()=>{},onFinalize:()=>{},onError:e=>{console.error(e)},profileGPU:!1,stats:void 0,autoResizeViewport:!1,animationFrameProvider:oh};device=null;canvas=null;props;animationProps=null;timeline=null;stats;sharedStats;cpuTime;gpuTime;frameRate;display;gpuTimingQuerySet=null;_needsRedraw=`initialized`;_initialized=!1;_running=!1;_animationFrameId=null;_nextFramePromise=null;_resolveNextFrame=null;_cpuStartTime=0;_error=null;_lastFrameTime=0;constructor(t){if(this.props={...e.defaultAnimationLoopProps,...t},!(t=this.props).device)throw Error(`No device provided`);this.stats=t.stats||new oe({id:`animation-loop-${ih++}`}),this.sharedStats=om.stats.get(ah),this.frameRate=this.stats.get(`Frame Rate`),this.frameRate.setSampleSize(1),this.cpuTime=this.stats.get(`CPU Time`),this.gpuTime=this.stats.get(`GPU Time`),this.setProps({autoResizeViewport:t.autoResizeViewport,animationFrameProvider:t.animationFrameProvider}),this.start=this.start.bind(this),this.stop=this.stop.bind(this),this._onMousemove=this._onMousemove.bind(this),this._onMouseleave=this._onMouseleave.bind(this)}destroy(){this.stop(),this._setDisplay(null),this._stopEventHandling(),this.destroyGPUTiming()}delete(){this.destroy()}reportError(t){this._error=t,this.props.onError(t),this.props.onError===e.defaultAnimationLoopProps.onError&&typeof window<`u`&&typeof ErrorEvent<`u`&&window.dispatchEvent(new ErrorEvent(`error`,{error:t,message:t.message}))}setNeedsRedraw(e){return this._needsRedraw=this._needsRedraw||e,this}needsRedraw(){let e=this._needsRedraw;return this._needsRedraw=!1,e}setProps(e){if(`autoResizeViewport`in e&&(this.props.autoResizeViewport=e.autoResizeViewport||!1),`animationFrameProvider`in e){let t=e.animationFrameProvider||oh;if(t!==this.props.animationFrameProvider){let e=this._animationFrameId!==null;e&&this._cancelAnimationFrame(),this.props.animationFrameProvider=t,e&&this._requestAnimationFrame()}}return this}async start(){if(this._running)return this;this._running=!0;try{if(!this._initialized){if(this._initialized=!0,await this._initDevice(),this._initialize(),!this._running)return null;await this.props.onInitialize(this._getAnimationProps())}return this._running?(this._cancelAnimationFrame(),this._requestAnimationFrame(),this):null}catch(e){let t=e instanceof Error?e:Error(`Unknown error`);throw this.props.onError(t),t}}stop(){if(this._running){let e=this.animationProps;this._cancelAnimationFrame(),this._nextFramePromise=null,this._resolveNextFrame=null,this._running=!1,this._lastFrameTime=0,e&&this.props.onFinalize(e)}return this}redraw(e,t=null){return this.device?.isLost||this._error||(this._beginFrameTimers(e),this._setupFrame(),this.animationProps&&(this.animationProps.animationFrame=t),this._updateAnimationProps(),this._renderFrame(this._getAnimationProps()),this._clearNeedsRedraw(),this._resolveNextFrame&&=(this._resolveNextFrame(this),this._nextFramePromise=null,null),this._endFrameTimers()),this}attachTimeline(e){return this.timeline=e,this.timeline}detachTimeline(){this.timeline=null}waitForRender(){return this.setNeedsRedraw(`waitForRender`),this._nextFramePromise||=new Promise(e=>{this._resolveNextFrame=e}),this._nextFramePromise}async toDataURL(){if(this.setNeedsRedraw(`toDataURL`),await this.waitForRender(),this.canvas instanceof HTMLCanvasElement)return this.canvas.toDataURL();throw Error(`OffscreenCanvas`)}_initialize(){this._startEventHandling(),this._initializeAnimationProps(),this._updateAnimationProps(),this._resizeViewport(),this.initializeGPUTiming()}_setDisplay(e){this.display&&(this.display.destroy(),this.display.animationLoop=null),e&&(e.animationLoop=this),this.display=e}_requestAnimationFrame(){this._running&&(this._animationFrameId=this.props.animationFrameProvider.requestAnimationFrame(this._animationFrame.bind(this)))}_cancelAnimationFrame(){this._animationFrameId!==null&&(this.props.animationFrameProvider.cancelAnimationFrame(this._animationFrameId),this._animationFrameId=null)}_animationFrame(e,t){if(this._running)try{this.redraw(e,t??null),this._requestAnimationFrame()}catch(e){let t=e instanceof Error?e:Error(String(e));this.reportError(t),this.stop()}}_renderFrame(e){if(this.display){this.display._renderFrame(e);return}let t=this.props.onRender(this._getAnimationProps());this.device&&t!==!1&&this.device.submit()}_clearNeedsRedraw(){this._needsRedraw=!1}_setupFrame(){this._resizeViewport()}_initializeAnimationProps(){let e=this.device?.getDefaultCanvasContext();if(!this.device||!e)throw Error(`loop`);let t=e?.canvas,n=e.props.useDevicePixels;this.animationProps={animationLoop:this,device:this.device,canvasContext:e,canvas:t,useDevicePixels:n,timeline:this.timeline,needsRedraw:!1,width:1,height:1,aspect:1,time:0,startTime:Date.now(),engineTime:0,tick:0,tock:0,animationFrame:null,_mousePosition:null,mobileQuality:this.props.mobileQuality}}_getAnimationProps(){if(!this.animationProps)throw Error(`animationProps`);return this.animationProps}_updateAnimationProps(){if(!this.animationProps)return;let{width:e,height:t,aspect:n}=this._getSizeAndAspect();(e!==this.animationProps.width||t!==this.animationProps.height)&&this.setNeedsRedraw(`drawing buffer resized`),n!==this.animationProps.aspect&&this.setNeedsRedraw(`drawing buffer aspect changed`),this.animationProps.width=e,this.animationProps.height=t,this.animationProps.aspect=n,this.animationProps.needsRedraw=this._needsRedraw,this.animationProps.engineTime=Date.now()-this.animationProps.startTime,this.timeline&&this.timeline.update(this.animationProps.engineTime),this.animationProps.tick=Math.floor(this.animationProps.time/1e3*60),this.animationProps.tock++,this.animationProps.time=this.timeline?this.timeline.getTime():this.animationProps.engineTime}async _initDevice(){if(this.device=await this.props.device,!this.device)throw Error(`No device provided`);this.canvas=this.device.getDefaultCanvasContext().canvas||null}_createInfoDiv(){if(this.canvas&&this.props.onAddHTML){let e=document.createElement(`div`);document.body.appendChild(e),e.style.position=`relative`;let t=document.createElement(`div`);t.style.position=`absolute`,t.style.left=`10px`,t.style.bottom=`10px`,t.style.width=`300px`,t.style.background=`white`,this.canvas instanceof HTMLCanvasElement&&e.appendChild(this.canvas),e.appendChild(t);let n=this.props.onAddHTML(t);n&&(t.innerHTML=n)}}_getSizeAndAspect(){if(!this.device)return{width:1,height:1,aspect:1};let[e,t]=this.device.getDefaultCanvasContext().getDrawingBufferSize();return{width:e,height:t,aspect:e>0&&t>0?e/t:1}}_resizeViewport(){this.props.autoResizeViewport&&this.device.gl&&this.device.gl.viewport(0,0,this.device.gl.drawingBufferWidth,this.device.gl.drawingBufferHeight)}_beginFrameTimers(e){let t=e??(typeof performance<`u`?performance.now():Date.now());if(this._lastFrameTime){let e=t-this._lastFrameTime;e>0&&this.frameRate.addTime(e)}this._lastFrameTime=t,this._consumeEncodedGpuTime(),this.cpuTime.timeStart()}_endFrameTimers(){this._consumeEncodedGpuTime(),this.cpuTime.timeEnd(),this._updateSharedStats()}initializeGPUTiming(){let e=this.device;if(!this.props.profileGPU||!e?.features.has(`timestamp-query`))return;let t=e.commandEncoder;if(!t.getTimeProfilingQuerySet()){try{this.gpuTimingQuerySet=e.createQuerySet({type:`timestamp`,count:256}),e.commandEncoder=e.createCommandEncoder({id:t.props.id,timeProfilingQuerySet:this.gpuTimingQuerySet})}catch{this.gpuTimingQuerySet?.destroy(),this.gpuTimingQuerySet=null;return}t.destroy()}}destroyGPUTiming(){let e=this.device,t=this.gpuTimingQuerySet;if(e&&t){let n=e.commandEncoder;n.getTimeProfilingQuerySet()===t&&(e.commandEncoder=e.createCommandEncoder({id:n.props.id}),n.destroy()),t.destroy(),this.gpuTimingQuerySet=null}}_consumeEncodedGpuTime(){let e=this.device?.commandEncoder;if(!this.props.profileGPU||!e?.getTimeProfilingQuerySet())return;let t=e._gpuTimeMs;t!==void 0&&(this.gpuTime.addTime(t),e._gpuTimeMs=void 0)}_updateSharedStats(){if(this.stats!==this.sharedStats){for(let e of Object.keys(this.sharedStats.stats))this.stats.stats[e]||delete this.sharedStats.stats[e];this.stats.forEach(e=>{let t=this.sharedStats.get(e.name,e.type);t.sampleSize=e.sampleSize,t.time=e.time,t.count=e.count,t.samples=e.samples,t.lastTiming=e.lastTiming,t.lastSampleTime=e.lastSampleTime,t.lastSampleCount=e.lastSampleCount,t._count=e._count,t._time=e._time,t._samples=e._samples,t._startTime=e._startTime,t._timerPending=e._timerPending})}}_startEventHandling(){this.canvas&&(this.canvas.addEventListener(`mousemove`,this._onMousemove),this.canvas.addEventListener(`mouseleave`,this._onMouseleave))}_stopEventHandling(){this.canvas?.removeEventListener(`mousemove`,this._onMousemove),this.canvas?.removeEventListener(`mouseleave`,this._onMouseleave)}_onMousemove(e){e instanceof MouseEvent&&(this._getAnimationProps()._mousePosition=[e.offsetX,e.offsetY])}_onMouseleave(e){this._getAnimationProps()._mousePosition=null}},ch=class{isConstant=!0;format;value;byteLength;constructor({format:e,value:t}){let n=tn(e);if(n.fixedSizeList)throw Error(`GPUConstant cannot represent fixed-size-list storage columns`);let r=e===`unorm10-10-10-2`||e===`snorm10-10-10-2`?Uint32Array:et(tn(e).type);if(t.constructor!==r)throw Error(`GPUConstant format "${e}" requires ${r.name}, received ${t.constructor.name}`);if(t.byteLength!==n.byteLength)throw Error(`GPUConstant format "${e}" requires exactly ${n.byteLength} bytes, received ${t.byteLength}`);let i=t.constructor;this.format=e,this.value=new i(t),this.byteLength=this.value.byteLength}},lh={"+X":0,"-X":1,"+Y":2,"-Y":3,"+Z":4,"-Z":5};function uh(e){return e?Array.isArray(e)?e[0]??null:e:null}function dh(e){let{dimension:t,data:n}=e;if(!n)return null;switch(t){case`1d`:{let e=uh(n);if(!e)return null;let{width:t}=fh(e);return{width:t,height:1}}case`2d`:{if(ArrayBuffer.isView(n))return null;let e=uh(n);return e?fh(e):null}case`3d`:case`2d-array`:{if(!Array.isArray(n)||n.length===0)return null;let e=uh(n[0]);return e?fh(e):null}case`cube`:{let e=Object.keys(n)[0]??null;if(!e)return null;let t=uh(n[e]);return t?fh(t):null}case`cube-array`:{if(!Array.isArray(n)||n.length===0)return null;let e=n[0],t=Object.keys(e)[0]??null;if(!t)return null;let r=uh(e[t]);return r?fh(r):null}default:return null}}function fh(e){if(D(e))return O(e);if(typeof e==`object`&&`width`in e&&`height`in e)return{width:e.width,height:e.height};throw Error(`Unsupported mip-level data`)}function ph(e){return typeof e==`object`&&!!e&&`data`in e&&`width`in e&&`height`in e}function mh(e){return ArrayBuffer.isView(e)}function hh(e){let{textureFormat:t,format:n}=e;if(t&&n&&t!==n)throw Error(`Conflicting texture formats "${t}" and "${n}" provided for the same mip level`);return t??n}function gh(e){let t=lh[e];if(t===void 0)throw Error(`Invalid cube face: ${e}`);return t}function _h(e,t){return 6*e+gh(t)}function vh(e){throw Error(`setTexture1DData not supported in WebGL.`)}function yh(e,t,n,r){let i=Array.isArray(t)?t:[t],a=[];for(let t=0;t<i.length;t++){let o=i[t];if(D(o))a.push({type:`external-image`,image:o,z:e,mipLevel:t});else if(ph(o))a.push({type:`texture-data`,data:o,textureFormat:hh(o),z:e,mipLevel:t});else if(mh(o)&&n)a.push({type:`texture-data`,data:{data:o,width:Math.max(1,n.width>>t),height:Math.max(1,n.height>>t),...r?{format:r}:{}},textureFormat:r,z:e,mipLevel:t});else throw Error(`Unsupported 2D mip-level payload`)}return a}function bh(e){let t=[];for(let n=0;n<e.length;n++)t.push(...yh(n,e[n]));return t}function xh(e){let t=[];for(let n=0;n<e.length;n++)t.push(...yh(n,e[n]));return t}function Sh(e){let t=[];for(let[n,r]of Object.entries(e)){let e=gh(n);t.push(...yh(e,r))}return t}function Ch(e){let t=[];return e.forEach((e,n)=>{for(let[r,i]of Object.entries(e)){let e=_h(n,r);t.push(...yh(e,i))}}),t}var wh=class e extends at{[Ce]=!0;device;id;props;_texture=null;_sampler=null;_view=null;ready;isReady=!1;generation=0;updateTimestamp;loadController=new AbortController;resolveReady=()=>{};rejectReady;get texture(){if(!this._texture)throw Error(`Texture not initialized yet`);return this._texture}get sampler(){if(!this._sampler)throw Error(`Sampler not initialized yet`);return this._sampler}get view(){if(!this._view)throw Error(`View not initialized yet`);return this._view}get[Symbol.toStringTag](){return`DynamicTexture`}toString(){let e=this._texture?.width??this.props.width??`?`,t=this._texture?.height??this.props.height??`?`;return`DynamicTexture:"${this.id}":${e}x${t}px:(${this.isReady?`ready`:`loading...`})`}resolveTextureBinding(e){return this.isReady?this.texture:null}constructor(t,n){super(),this.device=t;let r=me(`dynamic-texture`);this.props={...e.defaultProps,id:r,...n,data:null},this.id=this.props.id,this.ready=new Promise((e,t)=>{this.resolveReady=e,this.rejectReady=t}),this.updateTimestamp=this.device.incrementTimestamp(),this._initializeOwner(n.owner),this.initAsync(n)}async initAsync(e){let t=e.signal?AbortSignal.any([e.signal,this.loadController.signal]):this.loadController.signal,n,r=new Promise((e,t)=>{n=t}),i=()=>n(t.reason);try{let{data:n}=e,a=typeof n==`function`?t.aborted?void 0:n(t):n;t.addEventListener(`abort`,i,{once:!0}),t.aborted&&i();let o=await Promise.race([r,ng(a)]);t.throwIfAborted();let s={dimension:e.dimension??`2d`,data:o??null},c=s.data?Th({...s,width:e.width,height:e.height,format:e.format}):[],l=`format`in e&&e.format!==void 0,u=`usage`in e&&e.usage!==void 0,d=this.props.width&&this.props.height?{width:this.props.width,height:this.props.height}:dh(s)||{width:this.props.width||1,height:this.props.height||1};if(!d||d.width<=0||d.height<=0)throw Error(`${this} size could not be determined or was zero`);let f=Eh(this.device,c,d,{format:l?e.format:void 0}),p=f.format??this.props.format,m={...this.props,owner:this,...d,format:p,mipLevels:1,data:void 0};this.device.isTextureFormatCompressed(p)&&!u&&(m.usage=C.SAMPLE|C.COPY_DST);let h=this.props.mipmaps&&!f.hasExplicitMipChain&&!this.device.isTextureFormatCompressed(p);if(this.device.type===`webgpu`&&h){let e=this.props.dimension===`3d`?C.SAMPLE|C.STORAGE|C.COPY_DST|C.COPY_SRC:C.SAMPLE|C.RENDER|C.COPY_DST|C.COPY_SRC;m.usage|=e}let g=this.device.getMipLevelCount(m.width,m.height),_=f.hasExplicitMipChain?f.mipLevels:this.props.mipLevels===`auto`?g:Math.max(1,Math.min(g,this.props.mipLevels??1)),v={...m,mipLevels:_};this._texture=this.device.createTexture(v),this._sampler=this.texture.sampler,this._view=this.texture.view,this._touchGeneration(),f.subresources.length&&this._setTextureSubresources(f.subresources),this.props.mipmaps&&!f.hasExplicitMipChain&&!h&&k.warn(`${this} skipping auto-generated mipmaps for compressed texture format`)(),h&&this.generateMipmaps(),this.isReady=!0,this.resolveReady(this.texture),k.info(1,`${this} created`)()}catch(e){let n=t.aborted?t.reason:e instanceof Error?e:Error(String(e));t.aborted&&this.ready.catch(()=>{}),this.rejectReady?.(n),this.rejectReady=void 0,this.destroy()}finally{t.removeEventListener(`abort`,i)}}onDestroy(){this.isReady||this.loadController.abort(),!this.isReady&&this.rejectReady&&(this.ready.catch(()=>{}),this.rejectReady(Error(`DynamicTexture destroyed before ready`))),this._texture&&(this._texture=null,this._sampler=null,this._view=null),this.isReady=!1}generateMipmaps(){this.device.type===`webgl`?(this.texture.generateMipmapsWebGL(),this._touch()):this.device.type===`webgpu`?(this.device.generateMipmapsWebGPU(this.texture),this._touch()):k.warn(`${this} mipmaps not supported on ${this.device.type}`)}setSampler(e={}){this._checkReady(),this.texture.setSampler(e),this._sampler=this.texture.sampler,this._touchGeneration()}async readBuffer(e={}){this.isReady||await this.ready;let t=e.width??this.texture.width,n=e.height??this.texture.height,r=e.depthOrArrayLayers??this.texture.depth,i=this.texture.computeMemoryLayout({width:t,height:n,depthOrArrayLayers:r}),a=this.device.createBuffer({byteLength:i.byteLength,usage:x.COPY_DST|x.MAP_READ});this.texture.readBuffer({...e,width:t,height:n,depthOrArrayLayers:r},a);let o=this.device.createFence();return await o.signaled,o.destroy(),a}async readAsync(e={}){this.isReady||await this.ready;let t=e.width??this.texture.width,n=e.height??this.texture.height,r=e.depthOrArrayLayers??this.texture.depth,i=this.texture.computeMemoryLayout({width:t,height:n,depthOrArrayLayers:r}),a=await this.readBuffer(e),o=await a.readAsync(0,i.byteLength);return a.destroy(),o.buffer instanceof ArrayBuffer?o.buffer:o.slice().buffer}resize(e){if(this._checkReady(),e.width===this.texture.width&&e.height===this.texture.height)return!1;let t=this.texture;return this._texture=t.clone({...e,owner:this}),this._sampler=this.texture.sampler,this._view=this.texture.view,this.destroyResourceIfOwned(t),this._touchGeneration(),k.info(`${this} resized`),!0}getCubeFaceIndex(e){let t=lh[e];if(t===void 0)throw Error(`Invalid cube face: ${e}`);return t}getCubeArrayFaceIndex(e,t){return 6*e+this.getCubeFaceIndex(t)}setTexture1DData(e){if(this._checkReady(),this.texture.props.dimension!==`1d`)throw Error(`${this} is not 1d`);let t=vh(e);this._setTextureSubresources(t)}setTexture2DData(e,t=0){if(this._checkReady(),this.texture.props.dimension!==`2d`)throw Error(`${this} is not 2d`);let n=yh(t,e);this._setTextureSubresources(n)}setTexture3DData(e){if(this.texture.props.dimension!==`3d`)throw Error(`${this} is not 3d`);let t=bh(e);this._setTextureSubresources(t)}setTextureArrayData(e){if(this.texture.props.dimension!==`2d-array`)throw Error(`${this} is not 2d-array`);let t=xh(e);this._setTextureSubresources(t)}setTextureCubeData(e){if(this.texture.props.dimension!==`cube`)throw Error(`${this} is not cube`);let t=Sh(e);this._setTextureSubresources(t)}setTextureCubeArrayData(e){if(this.texture.props.dimension!==`cube-array`)throw Error(`${this} is not cube-array`);let t=Ch(e);this._setTextureSubresources(t)}_setTextureSubresources(e){for(let t of e){let{z:e,mipLevel:n}=t;switch(t.type){case`external-image`:let{image:r,flipY:i}=t;this.texture.copyExternalImage({image:r,z:e,mipLevel:n,flipY:i});break;case`texture-data`:let{data:a,textureFormat:o}=t;if(o&&o!==this.texture.format)throw Error(`${this} mip level ${n} uses format "${o}" but texture format is "${this.texture.format}"`);this.texture.writeData(a.data,{x:0,y:0,z:e,width:a.width,height:a.height,depthOrArrayLayers:1,mipLevel:n});break;default:throw Error(`Unsupported 2D mip-level payload`)}}e.length>0&&this._touch()}_checkReady(){this.isReady||k.warn(`${this} Cannot perform this operation before ready`)}_touch(){this.updateTimestamp=this.device.incrementTimestamp()}_touchGeneration(){this.generation++,this._touch()}static defaultProps={...C.defaultProps,owner:void 0,signal:void 0,dimension:`2d`,data:null,mipmaps:!1}};function Th(e){if(!e.data)return[];let t=e.width&&e.height?{width:e.width,height:e.height}:void 0,n=`format`in e?e.format:void 0;switch(e.dimension){case`1d`:return vh(e.data);case`2d`:return yh(0,e.data,t,n);case`3d`:return bh(e.data);case`2d-array`:return xh(e.data);case`cube`:return Sh(e.data);case`cube-array`:return Ch(e.data);default:throw Error(`Unhandled dimension ${e.dimension}`)}}function Eh(e,t,n,r){if(t.length===0)return{subresources:t,mipLevels:1,format:r.format,hasExplicitMipChain:!1};let i=new Map;for(let e of t){let t=i.get(e.z)??[];t.push(e),i.set(e.z,t)}let a=t.some(e=>e.mipLevel>0),o=r.format,s=1/0,c=[];for(let[t,r]of i){let i=[...r].sort((e,t)=>e.mipLevel-t.mipLevel),a=i[0];if(!a||a.mipLevel!==0)throw Error(`DynamicTexture: slice ${t} is missing mip level 0`);let l=tg(e,a);if(l.width!==n.width||l.height!==n.height)throw Error(`DynamicTexture: slice ${t} base level dimensions ${l.width}x${l.height} do not match expected ${n.width}x${n.height}`);let u=eg(a);if(u){if(o&&o!==u)throw Error(`DynamicTexture: slice ${t} base level format "${u}" does not match texture format "${o}"`);o=u}let d=e.getMipLevelCount(l.width,l.height),f=0;for(let t=0;t<i.length;t++){let n=i[t];if(!n||n.mipLevel!==t||t>=d)break;let r=tg(e,n),a=Math.max(1,l.width>>t),s=Math.max(1,l.height>>t);if(r.width!==a||r.height!==s)break;let u=eg(n);if(u&&(o||=u,u!==o))break;f++,c.push(n)}s=Math.min(s,f)}let l=Number.isFinite(s)?Math.max(1,s):1;return{subresources:c.filter(e=>e.mipLevel<l),mipLevels:l,format:o,hasExplicitMipChain:a}}function eg(e){if(e.type===`texture-data`)return e.textureFormat??hh(e.data)}function tg(e,t){switch(t.type){case`external-image`:return e.getExternalImageSize(t.image);case`texture-data`:return{width:t.data.width,height:t.data.height};default:throw Error(`Unsupported texture subresource`)}}async function ng(e){if(e=await e,Array.isArray(e))return await Promise.all(e.map(ng));if(e&&typeof e==`object`&&e.constructor===Object){let t=e,n=await Promise.all(Object.values(t).map(ng)),r=Object.keys(t),i={};for(let e=0;e<r.length;e++)i[r[e]]=n[e];return i}return e}function rg(e){return typeof e==`object`&&!!e&&`resolveTextureBinding`in e&&typeof e.resolveTextureBinding==`function`}var ig=class extends at{device;buffer;byteOffset=0;constructor(e,t){super(t),this.device=e}prepare(e){if(!this.buffer||this.buffer.byteLength<e){let t=Math.max(1024,(this.buffer?.byteLength??0)*2,e),n=this.adopt(this.device.createBuffer({id:`batch-uniforms`,byteLength:t,usage:x.UNIFORM|x.COPY_DST}));this.buffer&&this.destroyResourceIfOwned(this.buffer),this.buffer=n}this.byteOffset=0}getAlignedByteLength(e){let t=this.device.limits.minUniformBufferOffsetAlignment||1;return Math.ceil(e/t)*t}write(e){A(this.buffer&&this.byteOffset+e.byteLength<=this.buffer.byteLength);let t={buffer:this.buffer,offset:this.byteOffset,size:e.byteLength};return this.buffer.write(e,t.offset),this.byteOffset+=this.getAlignedByteLength(e.byteLength),t}onDestroy(){this.buffer=void 0,this.byteOffset=0}},ag=`__debugFramebufferState`,og=8;function sg(e){let{framebuffer:t,targetWidth:n,targetHeight:r,topPx:i,leftPx:a,minimap:o}=e,s=o?Math.max(Math.floor(n/4),1):n,c=o?Math.max(Math.floor(r/4),1):r,l=Math.min(s/t.width,c/t.height),u=Math.max(Math.floor(t.width*l),1),d=Math.max(Math.floor(t.height*l),1),f=a,p=Math.max(r-i-d,0);return[f,p,f+u,p+d,d]}function cg(e,t){if(!e)return t;let n=Number.parseInt(e,10);return Number.isFinite(n)?n:t}function lg(e,t,n){if(e===t)return!0;if(!n||!e||!t)return!1;if(Array.isArray(e)){if(!Array.isArray(t)||e.length!==t.length)return!1;for(let r=0;r<e.length;r++)if(!lg(e[r],t[r],n-1))return!1;return!0}if(Array.isArray(t))return!1;if(typeof e==`object`&&typeof t==`object`){let r=Object.keys(e),i=Object.keys(t);if(r.length!==i.length)return!1;for(let i of r)if(!t.hasOwnProperty(i)||!lg(e[i],t[i],n-1))return!1;return!0}return!1}var ug=class{bufferLayouts;constructor(e){this.bufferLayouts=e}getBufferLayout(e){return this.bufferLayouts.find(t=>t.name===e)||null}getAttributeNamesForBuffer(e){return ie(e)}mergeBufferLayouts(e,t){let n=[...e];for(let e of t){let t=n.findIndex(t=>t.name===e.name);t<0?n.push(e):n[t]=e}return n}};function dg(e,t){let n=ee(e),r=t.slice();return r.sort((e,t)=>ne(ie(e).map(e=>n[e]))-ne(ie(t).map(e=>n[e]))),r}function fg(e,t){if(!e||!t.some(e=>e.bindingLayout?.length))return e;let n={...e,bindings:e.bindings.map(e=>({...e}))};`attributes`in(e||{})&&(n.attributes=e?.attributes||[]);for(let e of t)for(let t of e.bindingLayout||[])for(let e of _g(t.name)){let r=n.bindings.find(t=>t.name===e);r?.group===0&&(r.group=t.group),r&&t.visibility!==void 0&&(r.visibility=t.visibility),r?.type===`texture`&&t.sampleType!==void 0&&(r.sampleType=t.sampleType)}return n}function pg(e,t,n=[]){return e?t?{...e,attributes:e.attributes.length?function(e,t){let n=e.map(e=>({...e})),r=new Map(e.map(e=>[e.name,e])),i=new Map(e.map(e=>[e.location,e]));for(let e of t){let t=r.get(e.name);if(t){if(t.type!==e.type||t.location!==e.location)throw Error(`Shader attribute "${e.name}" conflicts with its inferred type or location`);continue}let a=i.get(e.location);if(a)throw Error(`Shader attributes "${a.name}" and "${e.name}" both use location ${e.location}`);n.push({...e})}return n}(e.attributes,t.attributes.filter(e=>n.includes(e.name))):t.attributes,bindings:function(e,t){let n=e.map(e=>({...e})),r=new Set(e.map(e=>e.name)),i=new Set(e.map(e=>`${e.group}:${e.location}`));for(let e of t){let t=`${e.group}:${e.location}`;!r.has(e.name)&&!i.has(t)&&n.push({...e})}return n}(e.bindings,t.bindings)}:e:t}function mg(e){return!(!e.uniformTypes||function(e){for(let t in e)return!1;return!0}(e.uniformTypes))}function hg(e){let t=[];for(let n of e){let e=ce(n),r=new Set([n.vs,n.fs].flatMap(e=>e?ve(e).filter(e=>e.isStd140).map(e=>e.blockName):[])),i=r.has(e)?e:r.size===1?r.values().next().value:void 0;mg(n)&&i&&t.push({name:i,uniformTypes:n.uniformTypes})}return t}function gg(e,t){let n=[],r=new Set;for(let i of[...e||[],...t||[]])r.has(i.name)||(r.add(i.name),n.push(i));return n}function _g(e){let t=new Set([e,`${e}Uniforms`]);return e.endsWith(`Uniforms`)||t.add(`${e}Sampler`),[...t]}function vg(e,t,n){for(let[r,i]of Object.entries(t)){if(!i)continue;if(!i.format)throw Error(`${e} GPUVector "${r}" requires a format`);let t=n.find(e=>e.name===r);if(!t)throw Error(`${e} GPUVector "${r}" requires a Model buffer layout`);let a=t.attributes??[];if(a.length>1)throw Error(`${e} GPUVector "${r}" does not support interleaved layouts`);let o=a[0],s=t.format??o?.format,c=bg(e,r,i.format),l=t.byteStride??c.byteLength;if(s!==i.format||l!==i.byteStride||i.rowByteLength!==c.byteLength)throw Error(`${e} GPUVector "${r}" must match its Model buffer layout`)}}function yg(e,t){let n=Object.entries(t).filter(e=>e[1]!==void 0);if(n.length===0)return[];let[r,i]=n[0];for(let[t,a]of n){if(!a.format)throw Error(`${e} GPUVector "${t}" requires a format`);if(bg(e,t,a.format),a.length!==i.length)throw Error(`${e} GPUVector "${t}" rows must match "${r}" rows`);if(a.data.length!==i.data.length)throw Error(`${e} GPUVector chunk counts must align`)}let a=0;return i.data.map((t,r)=>{let i={};for(let[a,o]of n){let n=o.data[r];if(!n||n.length!==t.length)throw Error(`${e} GPUVector chunk ${r} row counts must align`);if(n.format!==o.format||n.byteStride!==o.byteStride||n.rowByteLength!==o.rowByteLength)throw Error(`${e} GPUVector "${a}" chunk layout must be stable`);i[a]=n}let o={batchIndex:r,rowIndexOffset:a,rowCount:t.length,data:i};return a+=t.length,o})}function bg(e,t,n){if(n.includes(`<`))throw Error(`${e} GPUVector "${t}" requires a fixed-width scalar format`);return ot.getVertexFormatInfo(n)}function xg(e){let t;for(let n of Object.values(e)){if(!n||`isConstant`in n)continue;let e=0;for(let t of n.data)e+=t.length;if(A(e===n.length),t){A(n.length===t.length&&n.data.length===t.data.length);for(let e=0;e<n.data.length;e++)A(n.data[e].length===t.data[e].length)}else t=n}}function Sg(e,t,n,r,i,a){let o=t.inputs,s=n.inputs,c=t.sourceLayouts,l=n.sourceLayouts,u=t.layouts,d=n.layouts,f=n.stepMode,p=t.batchCount,m=n.batchCount,h=Array.from({length:p},(e,n)=>t.getBatch(n)),g=Array.from({length:m},(e,t)=>n.getBatch(t)),_=Cg(h),v=Cg(g),y=e.vertexCount,b=e.instanceCount,x=!0;try{let o=e.isInstanced&&n.vertexCount===void 0,s=o?p*m:Math.max(p,m);if(p===0||m===0)return!0;for(let c=0;c<s;c++){let s=o?Math.floor(c/m):Math.min(c,p-1),l=o?c%m:Math.min(c,m-1);t.setInputs(h[s],u,`vertex`),n.setInputs(g[l],d,f),r();let S=t.rowCount===void 0?n.vertexCount===void 0?0:v[l]:_[s];a===`vertex`&&e.setVertexCount(Math.max(0,Math.min(t.rowCount??n.vertexCount??y,y-S))),a===`instance`&&n.instanceCount!==void 0&&e.setInstanceCount(Math.max(0,Math.min(n.instanceCount,b-v[l]))),!e.indexBuffer&&e.vertexCount===0||e.isInstanced&&e.instanceCount===0||(x=i()&&x)}}finally{t.setInputs(o,c,`vertex`),n.setInputs(s,l,f),r(),e.setVertexCount(y),e.setInstanceCount(b)}return x}function Cg(e){let t=0;return e.map(e=>{let n=t;for(let n of Object.values(e))if(n&&`data`in n){t+=n.length;break}return n})}var wg=class{attributes={};attributeChunks={};bindings={};attributeSources;bindingSources;constructor(e){this.attributeSources=Object.entries(e.attributes??{}),this.bindingSources=Object.entries(e.bindings??{})}updateAttributes(e){let t;for(let[n,r]of this.attributeSources){let i=typeof r==`function`?r():r;A(!i.destroyed);let a=this.attributeChunks[n],o=this.attributes[n]!==i||a?.length!==i.data.length;for(let t=0;t<i.data.length;t++){let n=i.data[t];o||=a?.[t]!==n;let r=n.buffer instanceof x?n.buffer:n.buffer.buffer;A(!n.destroyed&&!r.destroyed&&r.device===e.device&&r.usage&x.VERTEX)}o&&(t??={...this.attributes},t[n]=i)}if(t){e.setAttributeVectors(t),this.attributes=t;for(let[e,n]of Object.entries(t))this.attributeChunks[e]=n.data.slice()}}updateBindings(e){for(let[t,n]of this.bindingSources){let r=typeof n==`function`?n():n;A(!r.destroyed),`data`in r&&A(r.data.length===1);let i=`data`in r?r.data[0]:r;if(A(!i.destroyed),this.bindings[t]!==i){let n=e.pipeline.shaderLayout.bindings?.find(e=>e.name===t);A(n),e.setBindings({[t]:Tg(e.device,i,n)}),this.bindings[t]=i}}}};function Tg(e,t,n){let{type:r}=n,i=r===`texture`||r===`storage`&&`format`in n;if(t instanceof C||t instanceof te){let n=t instanceof C?t:t.texture;return A(i),A(n.device===e&&!n.destroyed),A(n.props.usage&(r===`texture`?C.SAMPLE:C.STORAGE)),t instanceof C?t.view:t}let{buffer:a,byteOffset:o,length:s,byteStride:c,rowByteLength:l}=t,u=a instanceof x?a:a.buffer,d=s*c;A(!t.destroyed&&u.device===e&&!u.destroyed),A(c===l&&d>0&&d%4==0&&o>=0&&o+d<=u.byteLength);let f=r===`uniform`;A(!i&&(f||r===`storage`||r===`read-only-storage`));let p=f?e.limits.minUniformBufferOffsetAlignment:e.limits.minStorageBufferOffsetAlignment;return A(!p||o%p===0),A(u.usage&(f?x.UNIFORM:x.STORAGE)),a instanceof x&&o===0&&d===a.byteLength?a:{buffer:a,offset:o,size:d}}var Eg=class extends at{device;id;inputs={};sourceLayouts;stepMode=`vertex`;claimedNames=new Set;layouts=[];buffers={};byteOffsets={};constants={};rowCount;vertexCount;instanceCount;constantBuffers={};constructor(e,t,n){super(n),this.device=e,this.id=t}setInputs(e,t,n,r=!0){if(r)xg(e);else for(let t of Object.values(e))t&&!P(t)&&A(t.data.length===1);this.claimedNames.clear(),this.inputs=e,this.sourceLayouts=t,this.stepMode=n,this.rowCount=void 0,this.vertexCount=void 0,this.instanceCount=void 0;let i=t??Object.entries(e).flatMap(([e,t])=>t&&!P(t)&&t.bufferLayout?[{...t.bufferLayout,name:e}]:[]),a=Object.entries(e).flatMap(([e,t])=>{if(!t||i.some(t=>t.name===e||t.attributes?.some(t=>t.attribute===e)))return[];A(t.format);let r=t.format;return[{name:e,stepMode:n,byteStride:P(t)?0:t.byteStride,attributes:[{attribute:e,format:r,byteOffset:0}]}]}),o=[...i,...function(e,t){let n=[],r,i=0,a=[...t].sort((t,n)=>{let r=e[t.name],i=e[n.name];return(r&&!P(r)?r.data[0]?.byteOffset??0:0)-(i&&!P(i)?i.data[0]?.byteOffset??0:0)});for(let t of a){let a=e[t.name],o=t.attributes[0];if(P(a)){r||(r={...t,attributes:[]},n.push(r));let e=Math.min(4,a.byteLength);i=Math.ceil(i/e)*e,r.attributes.push({...o,byteOffset:i}),i+=a.byteLength;continue}let s=n.find(n=>{let r=e[n.name];if(!r||P(r)||!r.data.length||!a.data.length)return!1;let i=a.data[0].byteOffset-r.data[0].byteOffset;return n.stepMode===t.stepMode&&n.byteStride===t.byteStride&&i>=0&&i+a.rowByteLength<=a.byteStride&&a.data.every((e,t)=>{let n=r.data[t];return e.buffer===n.buffer&&e.byteStride===n.byteStride&&e.byteOffset-n.byteOffset===i})});if(s){let t=e[s.name];s.attributes.push({...o,byteOffset:a.data[0].byteOffset-t.data[0].byteOffset})}else n.push({...t,attributes:[...t.attributes]})}return n}(e,a)];for(let[t,i]of Object.entries(e))if(i){if(!P(i)&&!Array.isArray(i.data))throw TypeError(`Expected a GPU vector or constant for ${t}`);!P(i)&&r&&((o.find(e=>e.name===t||e.attributes?.some(e=>e.attribute===t))?.stepMode??n)===`instance`?(A(this.instanceCount===void 0||this.instanceCount===i.length),this.instanceCount=i.length):(A(this.vertexCount===void 0||this.vertexCount===i.length),this.vertexCount=i.length),this.rowCount=n===`instance`?this.instanceCount:this.vertexCount),this.claimedNames.add(t)}this.layouts=o.flatMap(t=>{let r=e[t.name],i=t.attributes??(t.format?[{attribute:t.name,format:t.format,byteOffset:0}]:[]),a=i.filter(t=>P(e[t.attribute])),o={...t,stepMode:t.stepMode??n};return this.device.type!==`webgpu`||r&&!P(r)&&r.bufferLayout||!a.length||a.length===i.length?[{...o,byteStride:a.length===i.length&&a.length?0:o.byteStride}]:[{...o,attributes:i.filter(t=>!P(e[t.attribute]))},{...o,name:`${t.name}-constants`,byteStride:0,attributes:a}]}),this.buffers={},this.byteOffsets={},this.constants={};let s=new Set;for(let t of this.layouts){this.claimedNames.add(t.name);let n=t.attributes??(t.format?[{attribute:t.name,format:t.format,byteOffset:0}]:[]);for(let e of n)this.claimedNames.add(e.attribute);let r=e[t.name];if(r&&!P(r)){let e=r.bufferLayout||!r.format?0:(n.find(e=>e.attribute===t.name)??n[0])?.byteOffset??0;this.bindVector(t.name,r,e)}let i=0;for(let r of n){let n=e[r.attribute]??(r.attribute===t.name?e[t.name]:void 0);n&&(A(n.format===void 0||n.format===r.format),P(n)?(this.constants[r.attribute]=e_(n),i=Math.max(i,(r.byteOffset??0)+n.byteLength)):this.buffers[t.name]||this.bindVector(t.name,n,r.byteOffset??0))}if(this.device.type===`webgpu`&&i&&!this.buffers[t.name]){let r=new Uint8Array(Math.ceil(i/4)*4);for(let t of n){let n=e[t.attribute];P(n)&&r.set(new Uint8Array(n.value.buffer,n.value.byteOffset,n.byteLength),t.byteOffset??0)}let a=this.constantBuffers[t.name];if(!a||a.byteLength<r.byteLength){let e=a;a=this.adopt(this.device.createBuffer({id:`${this.id}-${t.name}-constant`,byteLength:r.byteLength,usage:x.VERTEX|x.COPY_DST|x.COPY_SRC})),this.constantBuffers[t.name]=a,e&&this.destroyResourceIfOwned(e)}a.write(r),this.buffers[t.name]=a,s.add(t.name)}}for(let[e,t]of Object.entries(this.constantBuffers))s.has(e)||(this.destroyResourceIfOwned(t),delete this.constantBuffers[e])}get batchCount(){let e=Object.values(this.inputs).find(e=>e&&!P(e));return e&&!P(e)?e.data.length:1}getBatch(e){return Object.fromEntries(Object.entries(this.inputs).map(([t,n])=>{if(!n||P(n))return[t,n];let r=n.data[e];return[t,{...n,length:r?.length??0,data:r?[r]:[]}]}))}onDestroy(){this.constantBuffers={}}bindVector(e,t,n){let r=t.data[0];if(!r)return;let i=r.byteOffset-n;A(i>=0),this.buffers[e]=r.buffer,this.byteOffsets[e]=i}};function P(e){return!!(e&&`isConstant`in e&&e.isConstant)}function e_(e){let t=ot.getVertexFormatInfo(e.format);if(e.format===`snorm10-10-10-2`){let t=e.value[0];return new Float32Array([Math.max(-1,(t<<22>>22)/511),Math.max(-1,(t<<12>>22)/511),Math.max(-1,(t<<2>>22)/511),Math.max(-1,t>>30)])}if(e.format===`unorm10-10-10-2`){let t=e.value[0];return new Float32Array([(t&1023)/1023,(t>>>10&1023)/1023,(t>>>20&1023)/1023,(t>>>30)/3])}let n=Array.from(e.value);if(e.format===`unorm8x4-bgra`&&([n[0],n[2]]=[n[2],n[0]]),t.normalized){let r=e.value.BYTES_PER_ELEMENT*8,i=2**r-1;return new Float32Array(n.map(e=>t.signed?(e+2**(r-1))/i*2-1:e/i))}return t.integer?t.signed?new Int32Array(n):new Uint32Array(n):new Float32Array(n)}function t_(e){return(Array.isArray(e)?e.length===0||typeof e[0]==`number`:ArrayBuffer.isView(e)&&!(e instanceof DataView))||typeof e==`number`||typeof e==`boolean`}function n_(e,t={}){let n={bindings:{},uniforms:{}};return Object.keys(e).forEach(r=>{let i=e[r];Object.prototype.hasOwnProperty.call(t,r)||t_(i)?n.uniforms[r]=i:n.bindings[r]=i}),n}var r_=class{options={disableWarnings:!1};modules;moduleUniforms;moduleBindings;directBindings={};constructor(e,t){Object.assign(this.options,t);let n=de(Object.values(e).filter(l_));for(let t of n)e[t.name]=t;k.log(1,`Creating ShaderInputs with modules`,Object.keys(e))(),this.modules=e,this.moduleUniforms={},this.moduleBindings={};for(let[t,n]of Object.entries(e))n&&(this._addModule(n),n.name&&t!==n.name&&!this.options.disableWarnings&&k.warn(`Module name: ${t} vs ${n.name}`)())}destroy(){}setProps(e){e.bindings&&Object.assign(this.directBindings,e.bindings);for(let t of Object.keys(e)){if(t===`bindings`)continue;let n=t,r=e[n]||{},i=this.modules[n];if(!i)this.options.disableWarnings||k.warn(`Module ${t} not found`)();else{let e=this.moduleUniforms[n],t=this.moduleBindings[n],{uniforms:a,bindings:o}=n_(i.getUniforms?.(r,e)||r,i.uniformTypes);this.moduleUniforms[n]=i_(e,a,i.uniformTypes),this.moduleBindings[n]={...t,...o}}}}getModules(){return Object.values(this.modules)}addModules(e){let t=de(e);for(let e of t){let t=e.name;this.modules[t]||(this.modules[t]=e,this._addModule(e))}}getUniformValues(){return this.moduleUniforms}getBindingValues(){let e={};for(let t of Object.values(this.moduleBindings))Object.assign(e,t);return Object.assign(e,this.directBindings),e}getModuleBindingValues(e){let t=this.moduleBindings[e];return t?{...t}:{}}getDebugTable(){let e={};for(let[t,n]of Object.entries(this.moduleUniforms))for(let[r,i]of Object.entries(n))e[`${t}.${r}`]={type:this.modules[t].uniformTypes?.[r],value:String(i)};return e}_addModule(e){let t=e.name;this.moduleUniforms[t]=i_({},e.defaultUniforms||{},e.uniformTypes),this.moduleBindings[t]={}}};function i_(e={},t={},n={}){let r={...e};for(let[i,a]of Object.entries(t))a!==void 0&&(r[i]=a_(e[i],a,n[i]));return r}function a_(e,t,n){if(!n||typeof n==`string`)return o_(t);if(Array.isArray(n)){if(s_(t)||!Array.isArray(t))return o_(t);let r=Array.isArray(e)&&!s_(e)?[...e]:[],i=r.slice();for(let e=0;e<t.length;e++){let a=t[e];a!==void 0&&(i[e]=a_(r[e],a,n[0]))}return i}if(!c_(t))return o_(t);let r=c_(e)?e:{},i={...r};for(let[e,a]of Object.entries(t))a!==void 0&&(i[e]=a_(r[e],a,n[e]));return i}function o_(e){return ArrayBuffer.isView(e)?Array.prototype.slice.call(e):Array.isArray(e)?s_(e)?e.slice():e.map(e=>e===void 0?void 0:o_(e)):c_(e)?Object.fromEntries(Object.entries(e).map(([e,t])=>[e,t===void 0?void 0:o_(t)])):e}function s_(e){return ArrayBuffer.isView(e)||Array.isArray(e)&&(e.length===0||typeof e[0]==`number`)}function c_(e){return!!e&&typeof e==`object`&&!Array.isArray(e)&&!ArrayBuffer.isView(e)}function l_(e){return!!e?.dependencies}var u_=2,d_=1e4,f_=`render pipeline initialization failed`,p_=[`stencil8`,`depth16unorm`,`depth24plus`,`depth24plus-stencil8`,`depth32float`,`depth32float-stencil8`],m_=class e extends at{static async createAsync(e,t){let n=!ge.getAsyncCompilation(e),r=n?ge.beginAsyncCompilation(e):ge.getAsyncCompilation(e),i;try{i=new this(e,t)}finally{n&&ge.endAsyncCompilation(e,r)}try{return n?await Promise.all(r):await i._pipelineInitialization,i}catch(e){throw i.destroy(),e}}static defaultProps={...se.defaultProps,inferDrawCount:`no`,enforceMatchingVectorLengths:!0,geometry:null,attributeVectors:void 0,graphOutputs:void 0,source:void 0,sourceLanguage:void 0,vs:null,fs:null,id:`unnamed`,handle:void 0,userData:{},defines:{},modules:[],plugins:[],indexBuffer:null,indexCount:void 0,firstVertex:0,firstIndex:0,attributes:{},constantAttributes:{},bindings:{},uniforms:{},varyings:[],isInstanced:void 0,instanceCount:0,vertexCount:0,shaderInputs:void 0,pipelineFactory:void 0,shaderFactory:void 0,transformFeedback:void 0,shaderAssembler:void 0,debugShaders:void 0,disableWarnings:void 0};device;id;source;vs;fs;pipelineFactory;shaderFactory;userData={};parameters;_drawPipelineOverrides;topology;bufferLayout;isInstanced=void 0;instanceCount=0;vertexCount;indexCount;firstVertex;firstIndex;indexBuffer=null;bufferAttributes={};constantAttributes={};bindings={};vertexArray;transformFeedback=null;pipeline;shaderInputs;_uniformStore;_attributeInfos={};props;batchUniformBuffer;graphBindings;geometryVectorBindings;attributeVectorBindings;explicitBufferLayout=[];constructorDrawCounts;constructorDrawOffsets;drawingVectorBatches=!1;indexVector=null;currentAttributes={};currentAttributeByteOffsets={};_dynamicIndexBufferSource=null;_dynamicAttributeBufferSources={};_colorAttachmentFormats;_depthStencilAttachmentFormat;_pipelineNeedsUpdate=`newly created`;_pipelineRequest=0;_installedPipelineRequest=0;_needsRedraw=`initializing`;_drawBlockedReason=!1;_vertexCountSet=!1;_lastDrawTimestamp=-1;_bindingTable=[];_pipelineInitialization;get[Symbol.toStringTag](){return`Model`}toString(){return`Model(${this.id})`}constructor(t,n){super(),this.constructorDrawOffsets={firstVertex:n.firstVertex,firstIndex:n.firstIndex};let r=this.constructor.defaultProps;this.constructorDrawCounts={vertexCount:n.vertexCount??(r.vertexCount||void 0),instanceCount:n.instanceCount??(r.instanceCount||void 0)};let i=r.shaderAssembler,a=Object.hasOwn(n,`vertexCount`);this.props={...r,...n,shaderAssembler:n.shaderAssembler??(i&&h_(i,t.info.shadingLanguage)?i:t.info.shadingLanguage===`wgsl`?new b:new h)},this._vertexCountSet=a,n=this.props,this.id=n.id||_m(`model`),this.device=t,Object.assign(this.userData,n.userData),this.vertexCount=this.props.vertexCount,this.indexCount=this.props.indexCount,this.firstVertex=this.props.firstVertex,this.firstIndex=this.props.firstIndex,this.instanceCount=this.props.instanceCount,this.topology=this.props.topology,this.bufferLayout=this.props.bufferLayout,this.parameters=this.props.parameters,this._colorAttachmentFormats=this.props.colorAttachmentFormats,this.isInstanced=n.isInstanced??(n.instanceCount?!0:void 0),this.explicitBufferLayout=this.bufferLayout,this.geometryVectorBindings=new Eg(t,`${this.id}-geometry`,{owner:this}),this.attributeVectorBindings=new Eg(t,`${this.id}-attributes`,{owner:this});try{this._initializeProps(n);let e=Te(t),r=Eu(this.props.plugins,e.shaderLanguage),i=ed(this.props.modules,r.modules),a=Object.fromEntries(i.map(e=>[e.name,e])),o=n.shaderInputs||new r_(a,{disableWarnings:this.props.disableWarnings});n.shaderInputs&&r.modules.length>0&&o.addModules(r.modules),this.setShaderInputs(o);let s=gg(this.props.modules,o.getModules()),c={...r.defines,...this.props.defines};if(this.device.type===`webgl`&&(this.props._uniformBlockLayouts=hg(s)),this.props.shaderLayout=fg(this.props.shaderLayout,s)||null,this.device.type===`webgpu`&&this.props.source){let n=this.props.shaderAssembler;A(h_(n,`wgsl`));let i=this.props.debugShaders??t.props.debugShaders,{source:a,getUniforms:o,bindingTable:l,entryPoints:u={},shaderLayout:d}=n.assembleWGSLShader({platformInfo:e,...this.props,cacheWGSL:!t.props.debug&&(!i||i===`never`),modules:s,defines:c,pluginInjectionTargets:r.injectionTargets,pluginInjections:r.injections,pluginVertexInputs:r.vertexInputs,pluginInterStageVariables:r.interStageVariables});this.source=a,this.props.vertexEntryPoint=u.vertex||this.props.vertexEntryPoint,this.props.fragmentEntryPoint=u.fragment||this.props.fragmentEntryPoint,this._getModuleUniforms=o,this._bindingTable=l;let f=g_(d??t.getShaderLayout?.(this.source),r.vertexInputs),p=pg(this.props.shaderLayout,f,Object.keys(r.vertexInputs));this.props.shaderLayout=fg(p||null,s)||null}else{let t=this.props.shaderAssembler;A(h_(t,`glsl`));let{vs:n,fs:i,getUniforms:a}=t.assembleGLSLShaderPair({platformInfo:e,...this.props,modules:s,defines:c,pluginInjectionTargets:r.injectionTargets,pluginInjections:r.injections,pluginVertexInputs:r.vertexInputs,pluginInterStageVariables:r.interStageVariables});this.vs=n,this.fs=i,this._getModuleUniforms=a,this._bindingTable=[]}this.pipelineFactory=n.pipelineFactory||ge.getDefaultPipelineFactory(this.device),this.shaderFactory=n.shaderFactory||be.getDefaultShaderFactory(this.device);let l=ge.getAsyncCompilation(this.device);l?(this._pipelineInitialization=this._initializePipelineAsync(n),l.push(this._pipelineInitialization)):(this.pipeline=this._updatePipeline(),this._initializePipelineResources(n))}catch(t){try{e.prototype.destroy.call(this)}finally{throw t}}}_initializeProps(e){if(e.geometry&&this.setGeometry(e.geometry),e.attributeVectors&&this.setAttributeVectors(e.attributeVectors),e.graphOutputs){A(!e.graphOutputs.attributes||!e.attributeVectors);for(let t of Object.keys(e.graphOutputs.attributes??{}))A(!e.attributes?.[t]&&!e.constantAttributes?.[t]);for(let t of Object.keys(e.graphOutputs.bindings??{}))A(!e.bindings?.[t]);this.graphBindings=new wg(e.graphOutputs),this.graphBindings.updateAttributes(this)}}_usesManagedUniformBuffer(e){return!0}async _initializePipelineAsync(e){if(await this._updatePipelineAsync(),this.destroyed)throw Error(`Model destroyed during pipeline initialization`);this._initializePipelineResources(e)}_initializeAttributes(){this.applyVectorAttributes(),this.indexVector&&this.bindIndexVector()}_initializePipelineResources(e){this.vertexArray=this.adopt(this.device.createVertexArray({shaderLayout:this.pipeline.shaderLayout,bufferLayout:this.pipeline.bufferLayout})),this._initializeAttributes(),e.indexBuffer&&this.setIndexBuffer(e.indexBuffer),e.indexCount!==void 0&&this.setIndexCount(e.indexCount),this.constructorDrawOffsets.firstVertex!==void 0&&(this.firstVertex=this.constructorDrawOffsets.firstVertex),this.constructorDrawOffsets.firstIndex!==void 0&&(this.firstIndex=this.constructorDrawOffsets.firstIndex),e.isInstanced!==void 0&&(this.isInstanced=e.isInstanced),this.constructorDrawCounts.instanceCount!==void 0&&this.setInstanceCount(this.constructorDrawCounts.instanceCount),this.constructorDrawCounts.vertexCount!==void 0&&this.setVertexCount(this.constructorDrawCounts.vertexCount),e.attributes&&this.setAttributes(e.attributes),e.constantAttributes&&this.setConstantAttributes(e.constantAttributes),e.bindings&&this.applyBindings(e.bindings),this.graphBindings?.updateBindings(this),e.transformFeedback&&(this.transformFeedback=e.transformFeedback)}onBeforeDestroy(){this.pipeline&&(this.pipelineFactory.release(this.pipeline),this._releasePipelineShaders(this.pipeline.vs,this.pipeline.fs??null))}needsRedraw(){this._getBindingsUpdateTimestamp()>this._lastDrawTimestamp&&this.setNeedsRedraw(`contents of bound textures or buffers updated`);let e=this._needsRedraw;return this._needsRedraw=!1,e}setNeedsRedraw(e){this._needsRedraw||=e}getBindingDebugTable(){return this._bindingTable}predraw(e){this._syncDynamicBuffers(),this.updateShaderInputs(e),this.pipeline=this._updatePipeline()}draw(e,t){return t?this._withDrawParameters(e,t,()=>this._draw(e)):this._draw(e)}_withDrawParameters(e,{pipelineParameters:t,renderPassParameters:n},r){let i=this._drawPipelineOverrides,a=n&&e.getParameters();try{return t&&(this._drawPipelineOverrides=i?{...i,...t}:t),n&&e.setParameters(n),r()}finally{this._drawPipelineOverrides=i,a&&e.setParameters(a)}}drawCommand(e,t,n=0,r){return A(t.device===this.device&&!t.buffer.destroyed),A(t.type===`draw-indexed`==!!this.indexBuffer),this.drawIndirect(e,t.buffer,t.getCommandByteOffset(n),r)}drawIndirect(e,t,n=0,r){return A(this.device.type===`webgpu`&&(t.usage&x.INDIRECT)!==0),r?this._withDrawParameters(e,r,()=>this._draw(e,t,n)):this._draw(e,t,n)}_draw(e,t,n=0){if(this.graphBindings&&!this.drawingVectorBatches&&(this.graphBindings.updateAttributes(this),this.graphBindings.updateBindings(this)),this.indexVector?.length===0)return this._lastDrawTimestamp=this.device.timestamp,this._needsRedraw=!1,!0;if(!this.drawingVectorBatches&&(this.geometryVectorBindings.batchCount!==1||this.attributeVectorBindings.batchCount!==1))return t&&A(this.geometryVectorBindings.batchCount<=1&&this.attributeVectorBindings.batchCount<=1),this.drawVectorGroups(e);if(this._drawBlockedReason&&!this._pipelineNeedsUpdate)return k.info(u_,`>>> DRAWING ABORTED ${this.id}: ${this._drawBlockedReason}`)(),!1;let r=this._areBindingsLoading();if(r)return k.info(u_,`>>> DRAWING ABORTED ${this.id}: ${r} not loaded`)(),!1;this._syncAttachmentFormats(e);try{e.pushDebugGroup(`${this}.predraw(${e})`),this.device.type===`webgpu`?(this.updateShaderInputs(),this._syncDynamicBuffers(),this.pipeline=this._updatePipeline()):this.predraw(this.device.commandEncoder)}finally{e.popDebugGroup()}let i,a=this.pipeline.isErrored,o;try{e.pushDebugGroup(`${this}.draw(${e})`),this._logDrawCallStart(),this.pipeline=this._updatePipeline(),a=this.pipeline.isErrored;let r=this._drawPipelineOverrides?{...this._getDrawParameters(),...this._drawPipelineOverrides}:this._getDrawParameters();!a&&this.device.type===`webgpu`&&this._drawPipelineOverrides&&(o=this.pipelineFactory.createRenderPipeline({...this.pipeline.props,parameters:this._getPipelineParameters(r)}));let s=o??this.pipeline;if(s.isErrored)k.info(u_,`>>> DRAWING ABORTED ${this.id}: ${f_}`)(),i=!1;else{let a=this.vertexArray.getDrawValidationError();if(a)k.info(u_,`>>> DRAWING ABORTED ${this.id}: ${a}`)(),this._drawBlockedReason=a,i=!1;else{let a=this._getCurrentShaderLayout(),o=this._getBindings(a),c=this._getBindGroups(a,o),{indexBuffer:l}=this.vertexArray,u=l?this.indexCount??(this._vertexCountSet?this.vertexCount:l.byteLength/(l.indexType===`uint32`?4:2)):void 0;e.setPipeline(s),e.setBindings(c,{_bindGroupCacheKeys:this._getBindGroupCacheKeys()}),e.setVertexArray(this.vertexArray),t?(l?e.drawIndexedIndirect(t,n):e.drawIndirect(t,n),i=!0):i=this.isInstanced===!0&&this.instanceCount===0||e.draw({isInstanced:this.isInstanced,vertexCount:this.vertexCount,instanceCount:this.isInstanced?this.instanceCount:void 0,indexCount:u,firstVertex:this.firstVertex,firstIndex:this.firstIndex,transformFeedback:this.transformFeedback||void 0,uniforms:this.props.uniforms,parameters:r,topology:this.topology})}}}finally{e.popDebugGroup(),this._logDrawCallEnd(),o&&this.pipelineFactory.release(o)}return this._logFramebuffer(e),i?(this._lastDrawTimestamp=this.device.timestamp,this._needsRedraw=!1):a?(this._needsRedraw=f_,this._drawBlockedReason=f_):this._needsRedraw=this._drawBlockedReason?this._drawBlockedReason:`waiting for resource initialization`,i}setGeometry(e){e&&this.setTopology(e.topology),this.setGeometryVectors(e?.attributes??{},e?.bufferLayout),this.setIndexVector(e?.indices??null),e?.vertexCount!==void 0&&this.setVertexCount(e.vertexCount)}setGeometryVectors(e,t){t??=this.getExplicitVectorLayouts(e)??this.getExplicitVectorLayouts(e,this.geometryVectorBindings.sourceLayouts),this.validateVectorLengthPolicy(),this.props.enforceMatchingVectorLengths&&xg(e),this.props.enforceMatchingVectorLengths&&(!this.isInstanced||this.attributeVectorBindings.vertexCount!==void 0)&&xg([...Object.values(e),...Object.values(this.attributeVectorBindings.inputs)]),this.geometryVectorBindings.setInputs(e,t,`vertex`,this.props.enforceMatchingVectorLengths),this.claimVectorLayouts(this.geometryVectorBindings),this.syncVectorBindings();let n=this.geometryVectorBindings.rowCount;A(n===void 0||this.attributeVectorBindings.vertexCount===void 0||n===this.attributeVectorBindings.vertexCount),this.props.inferDrawCount===`vertex`&&this.setVertexCount(n??this.attributeVectorBindings.vertexCount??0)}setAttributeVectors(e,t){t??=this.getExplicitVectorLayouts(e)??this.getExplicitVectorLayouts(e,this.attributeVectorBindings.sourceLayouts),this.isInstanced===void 0&&(t?.some(e=>e.stepMode===`instance`)||Object.values(e).some(e=>e&&`data`in e&&e.bufferLayout?.stepMode===`instance`))&&(this.isInstanced=!0);let n=!this.isInstanced||Object.entries(e).some(([e,n])=>n&&`data`in n&&(t?.find(t=>t.name===e||t.attributes?.some(t=>t.attribute===e))?.stepMode??n.bufferLayout?.stepMode)===`vertex`);this.validateVectorLengthPolicy(),n&&this.props.enforceMatchingVectorLengths&&xg([...Object.values(this.geometryVectorBindings.inputs),...Object.values(e)]),this.attributeVectorBindings.setInputs(e,t,this.isInstanced?`instance`:`vertex`,this.props.enforceMatchingVectorLengths),this.claimVectorLayouts(this.attributeVectorBindings),this.syncVectorBindings(),this.props.inferDrawCount===`instance`&&this.attributeVectorBindings.instanceCount!==void 0&&this.setInstanceCount(this.attributeVectorBindings.instanceCount);let r=this.attributeVectorBindings.vertexCount;if(r!==void 0&&this.props.inferDrawCount===`vertex`){let e=this.geometryVectorBindings.rowCount;A(e===void 0||e===r),e===void 0&&this.setVertexCount(r)}}setGPUAttributes(e,t){this.setAttributeVectors(e,t)}setIndexVector(e){e&&(A(e.format===`uint8`||e.format===`uint16`||e.format===`uint32`),A(e.data.length<=1),A(e.byteStride===(e.format===`uint32`?4:e.format===`uint16`?2:1))),this.indexVector=e,this.vertexArray&&this.bindIndexVector()}bindIndexVector(){let e=this.indexVector,t=e?.data[0];if(t&&this.indexVector){let e=t.buffer instanceof ye?t.buffer.buffer:t.buffer;A(e.indexType===this.indexVector.format&&t.byteOffset%this.indexVector.byteStride===0)}this.indexVector=null,this.setIndexBuffer(t?.buffer??null),this.indexVector=e,this.indexCount=e?.length,this.setDrawOffsets({firstVertex:t?.byteOffset??0,firstIndex:t?t.byteOffset/this.indexVector.byteStride:0})}claimVectorLayouts(e){this.explicitBufferLayout=this.explicitBufferLayout.filter(t=>!e.claimedNames.has(t.name)&&!t.attributes?.some(t=>e.claimedNames.has(t.attribute)))}getExplicitVectorLayouts(e,t=this.explicitBufferLayout){let n=new Set(Object.keys(e)),r=t.filter(e=>n.has(e.name)||e.attributes?.some(e=>n.has(e.attribute)));return r.length?r:void 0}getVectorBufferLayout(){let e=[this.geometryVectorBindings,this.attributeVectorBindings];return[...this.explicitBufferLayout.filter(t=>!e.some(e=>e.claimedNames.has(t.name)||t.attributes?.some(t=>e.claimedNames.has(t.attribute)))),...this.geometryVectorBindings.layouts,...this.attributeVectorBindings.layouts]}syncVectorBindings(){let e=this.getVectorBufferLayout();this.vertexArray?(this.applyBufferLayout(e),this.applyVectorAttributes()):this.bufferLayout=e}applyVectorAttributes(){let e=new Set(this.bufferLayout.map(e=>e.name));for(let t of Object.keys(this.currentAttributes))e.has(t)||delete this.currentAttributes[t];this.setAttributes({...this.currentAttributes,...this.geometryVectorBindings.buffers,...this.attributeVectorBindings.buffers},{byteOffsets:{...this.currentAttributeByteOffsets,...this.geometryVectorBindings.byteOffsets,...this.attributeVectorBindings.byteOffsets},disableWarnings:!0}),this.device.type===`webgl`&&this.setConstantAttributes({...this.geometryVectorBindings.constants,...this.attributeVectorBindings.constants})}setGPUVectors(e,t){let n=yg(this.id,e);A(n.length<=1),vg(this.id,e,this.bufferLayout),n[0]&&this.setGPUData(n[0].data),this.setBatchDrawCount(n[0]?.rowCount??0,t?.count)}drawVectorGroups(t){let n=this.drawingVectorBatches,r=this._vertexCountSet;this.drawingVectorBatches=!0;try{let n=Sg(this,this.geometryVectorBindings,this.attributeVectorBindings,()=>this.syncVectorBindings(),()=>e.prototype.draw.call(this,t),this.props.inferDrawCount);return n&&(this._lastDrawTimestamp=this.device.timestamp,this._needsRedraw=!1),n}finally{this._vertexCountSet=r,this.drawingVectorBatches=n}}drawBatches(e,t,n){return n?this._withDrawParameters(e,n,()=>this.drawExplicitBatches(e,t)):this.drawExplicitBatches(e,t)}drawExplicitBatches(t,{vectors:n,onBatch:r}){let i=yg(this.id,n);vg(this.id,n,this.bufferLayout);for(let e of Object.keys(n))A(!n[e]||this.currentAttributes[e]);let a={...this.currentAttributes},o={...this.currentAttributeByteOffsets},s={...this.bindings},c=this.instanceCount,l=this.vertexCount,u=this.isInstanced,d=this._vertexCountSet,f=this.drawingVectorBatches,p=this.device.type===`webgpu`&&i.length?new mm(this.device,this.shaderInputs.modules):void 0;if(p&&this._uniformStore.uniformBuffers.size){this.batchUniformBuffer??=new ig(this.device,{owner:this});let e=0;for(let t of this._uniformStore.uniformBuffers.keys())e+=this.batchUniformBuffer.getAlignedByteLength(p.getUniformBufferData(t).byteLength);this.batchUniformBuffer.prepare(e*i.length)}this.drawingVectorBatches=!0;let m=!0;try{for(let n of i){this.setGPUData(n.data),this.setBatchDrawCount(n.rowCount),r?.(n);let i={};try{if(p){p.setUniforms(this.shaderInputs.getUniformValues());for(let[e,t]of this._uniformStore.uniformBuffers){let n=`${e}Uniforms`;this.bindings[n]===t&&(i[n]=t,this.applyBindings({[n]:this.batchUniformBuffer.write(p.getUniformBufferData(e))}))}}m=e.prototype.draw.call(this,t)&&m}finally{this.applyBindings(i)}}}finally{p?.destroy(),this.setAttributes(a,{byteOffsets:o});for(let e of Object.keys(this.bindings))e in s||delete this.bindings[e];this.applyBindings(s),this.setInstanceCount(c),this.setVertexCount(l),this.isInstanced=u,this._vertexCountSet=d,this.drawingVectorBatches=f}return m}setGPUData(e){this.setAttributes(Object.fromEntries(Object.entries(e).map(([e,t])=>[e,t.buffer])),{byteOffsets:Object.fromEntries(Object.entries(e).map(([e,t])=>{let n=this.bufferLayout.find(t=>t.name===e),r=t.byteOffset-(n?.attributes?.[0]?.byteOffset??0);return A(r>=0),[e,r]}))})}validateVectorLengthPolicy(){A(this.props.enforceMatchingVectorLengths!==!1||this.props.inferDrawCount===`no`)}setBatchDrawCount(e,t=this.props.inferDrawCount===`no`?`none`:this.props.inferDrawCount){t===`instance`?this.setInstanceCount(e):t===`vertex`&&this.setVertexCount(e)}setTopology(e){e!==this.topology&&(this.topology=e,this._setPipelineNeedsUpdate(`topology`))}setBufferLayout(e){this.explicitBufferLayout=e;let t=this.geometryVectorBindings,n=this.attributeVectorBindings,r=this.getExplicitVectorLayouts(t.inputs)??t.sourceLayouts,i=this.getExplicitVectorLayouts(n.inputs)??n.sourceLayouts;t.setInputs(t.inputs,r,`vertex`,this.props.enforceMatchingVectorLengths),n.setInputs(n.inputs,i,this.isInstanced?`instance`:`vertex`,this.props.enforceMatchingVectorLengths),this.props.enforceMatchingVectorLengths&&(!this.isInstanced||n.vertexCount!==void 0)&&xg([...Object.values(t.inputs),...Object.values(n.inputs)]),this.claimVectorLayouts(t),this.claimVectorLayouts(n),this.applyBufferLayout(this.getVectorBufferLayout())}applyBufferLayout(e){if(e=dg(this.pipeline.shaderLayout,e),lg(e,this.bufferLayout,-1))return;this.bufferLayout=e,this._setPipelineNeedsUpdate(`bufferLayout`),this.pipeline=this._updatePipeline();let t=this.vertexArray;this.vertexArray=this.adopt(this.device.createVertexArray({shaderLayout:this.pipeline.shaderLayout,bufferLayout:this.pipeline.bufferLayout})),this.destroyResourceIfOwned(t),this._dynamicAttributeBufferSources={},this.applyVectorAttributes(),this.indexBuffer&&this.vertexArray.setIndexBuffer(this.indexBuffer)}setParameters(e){lg(e,this.parameters,2)||(this.parameters=e,this.device.type===`webgl`?this.setNeedsRedraw(`parameters`):this._setPipelineNeedsUpdate(`parameters`))}setInstanceCount(e){this.instanceCount=e,this.isInstanced===void 0&&e>0&&(this.isInstanced=!0),this.setNeedsRedraw(`instanceCount`)}setVertexCount(e){this.vertexCount=e,this._vertexCountSet=!0,this.setNeedsRedraw(`vertexCount`)}setIndexCount(e){this.indexCount=e,this.setNeedsRedraw(`indexCount`)}setDrawOffsets({firstVertex:e,firstIndex:t}){this.firstVertex=e,this.firstIndex=t,this.setNeedsRedraw(`drawOffsets`)}setShaderInputs(e){let t=new mm(this.device,e.modules,{owner:this}),n={};try{for(let[r,i]of Object.entries(e.modules))mg(i)&&this._usesManagedUniformBuffer(r)&&(n[`${r}Uniforms`]=t.getManagedUniformBuffer(r))}catch(e){throw t.destroy(),e}let r=this._uniformStore;if(r?.owner===this){let e=new Set(Array.from(r.uniformBuffers.values()).filter(e=>e.owner===r));for(let[t,n]of Object.entries(this.bindings)){let r=Ee(n)?n.buffer:n;r instanceof x&&e.has(r)&&delete this.bindings[t]}}this.shaderInputs=e,this._uniformStore=t,Object.assign(this.bindings,n),r&&this.destroyResourceIfOwned(r),this.setNeedsRedraw(`shaderInputs`)}updateShaderInputs(e){this._uniformStore.setUniforms(this.shaderInputs.getUniformValues(),e),this.applyBindings(this._getShaderInputBindings()),this.setNeedsRedraw(`shaderInputs`)}_getShaderInputBindings(){return this.shaderInputs.getBindingValues()}setBindings(e){this.applyBindings(e)}applyBindings(e){Object.assign(this.bindings,e),this.setNeedsRedraw(`bindings`)}setTransformFeedback(e){this.transformFeedback=e,this.setNeedsRedraw(`transformFeedback`)}setIndexBuffer(e){this.indexVector&&(this.indexCount=void 0,this.firstVertex=0,this.firstIndex=0),this.indexVector=null;let t=e instanceof ye?e.buffer:e;this._dynamicIndexBufferSource=e instanceof ye?{source:e,generation:e.generation}:null,this.bindIndexBuffer(t),this.setNeedsRedraw(`indexBuffer`)}setAttributes(e,t){Object.assign(this.currentAttributes,e);for(let n of Object.keys(e))this.currentAttributeByteOffsets[n]=t?.byteOffsets?.[n]??0;this._drawBlockedReason=!1;let n=t?.disableWarnings??this.props.disableWarnings;e.indices&&k.warn(`Model:${this.id} setAttributes() - indexBuffer should be set using setIndexBuffer()`)(),this.bufferLayout=dg(this.pipeline.shaderLayout,this.bufferLayout);let r=new ug(this.bufferLayout);for(let[i,a]of Object.entries(e)){let e=a instanceof ye?a.buffer:a,o=r.getBufferLayout(i);if(!o){n||k.warn(`Model(${this.id}): Missing layout for buffer "${i}".`)();continue}let s=r.getAttributeNamesForBuffer(o),c=!1;for(let r of s){let o=this._attributeInfos[r];if(o){let r=this.device.type===`webgpu`?this.vertexArray.getBufferSlot(o.bufferName):o.location;if(r===null){n||k.warn(`Model(${this.id}): Missing vertex array slot for buffer "${o.bufferName}".`)();continue}let s=t?.byteOffsets?.[i]??0;this.vertexArray.setBuffer(r,e,s),a instanceof ye?this._dynamicAttributeBufferSources[r]={source:a,generation:a.generation,byteOffset:s}:delete this._dynamicAttributeBufferSources[r],c=!0}}!c&&!n&&k.warn(`Model(${this.id}): Ignoring buffer "${e.id}" for unknown attribute "${i}"`)()}this.setNeedsRedraw(`attributes`)}setConstantAttributes(e,t){for(let[n,r]of Object.entries(e)){let e=this._attributeInfos[n];e?this.vertexArray.setConstantWebGL(e.location,r):(t?.disableWarnings??this.props.disableWarnings)||k.warn(`Model "${this.id}: Ignoring constant supplied for unknown attribute "${n}"`)()}this.setNeedsRedraw(`constants`)}_areBindingsLoading(){for(let e of Object.values(this.bindings))if(rg(e)&&!e.isReady)return e.id;return!1}_getBindings(e=this._getCurrentShaderLayout()){let t={};for(let[n,r]of Object.entries(this.bindings)){let i=__(n,r,e);i&&(t[n]=i)}return t}_getBindGroups(e=this._getCurrentShaderLayout(),t=this._getBindings(e)){return e.bindings.length?T(e,t):{0:t}}_getBindGroupCacheKeys(){return{}}_getBindingsUpdateTimestamp(){let e=0;this._dynamicIndexBufferSource&&(e=Math.max(e,this._dynamicIndexBufferSource.source.updateTimestamp));for(let t of Object.values(this._dynamicAttributeBufferSources))e=Math.max(e,t.source.updateTimestamp);for(let t of Object.values(this.bindings))t instanceof te?e=Math.max(e,t.texture.updateTimestamp):t instanceof x||t instanceof C||t instanceof S||t instanceof ye?e=Math.max(e,t.updateTimestamp):rg(t)?e=t.isReady?Math.max(e,t.updateTimestamp):1/0:Ee(t)&&(e=Math.max(e,(t.buffer instanceof ye,t.buffer.updateTimestamp)));return e}_setPipelineNeedsUpdate(e){this._pipelineNeedsUpdate||=e,this._drawBlockedReason=!1,this.setNeedsRedraw(e)}_getDrawParameters(){return this.parameters}_updatePipeline(){let e=this._preparePipelineUpdate();if(e){let t;try{t=this.pipelineFactory.createRenderPipeline(e.props)}catch(t){throw this._releasePipelineShaders(e.vertexShader,e.fragmentShader),this._pipelineNeedsUpdate=`pipeline creation failed`,t}this._finishPipelineUpdate(t,e.request)}return this.pipeline}async _updatePipelineAsync(){let e=this._preparePipelineUpdate();if(e){let t;try{t=await this.pipelineFactory.createRenderPipelineAsync(e.props)}catch(t){if(this._releasePipelineShaders(e.vertexShader,e.fragmentShader),!this.destroyed&&e.request<this._installedPipelineRequest)return this.pipeline;throw this._pipelineNeedsUpdate=`asynchronous pipeline creation failed`,t}if(this.destroyed)throw this.pipelineFactory.release(t),this._releasePipelineShaders(e.vertexShader,e.fragmentShader),Error(`Model destroyed during pipeline initialization`);if(e.request<this._installedPipelineRequest)return this.pipelineFactory.release(t),this._releasePipelineShaders(e.vertexShader,e.fragmentShader),this.pipeline;this._finishPipelineUpdate(t,e.request)}return this.pipeline}bindIndexBuffer(e){this.usesWebGPUStripTopology()&&e?.indexType!==this.indexBuffer?.indexType&&this._setPipelineNeedsUpdate(`stripIndexFormat`),this.indexBuffer=e,this.vertexArray.setIndexBuffer(e)}usesWebGPUStripTopology(){return this.device.type===`webgpu`&&(this.topology===`line-strip`||this.topology===`triangle-strip`)}_getPipelineParameters(e=this._getDrawParameters()){let t=this.indexBuffer?.indexType;this.usesWebGPUStripTopology()&&(t===`uint16`||t===`uint32`)&&(e={...e,stripIndexFormat:t});let n=this._depthStencilAttachmentFormat;if(n===!1){let{clearDepth:t,depthBias:n,depthBiasClamp:r,depthBiasSlopeScale:i,depthCompare:a,depthFormat:o,depthWriteEnabled:s,stencilBack:c,stencilCompare:l,stencilDepthFailOperation:u,stencilFailOperation:d,stencilFront:f,stencilPassOperation:p,stencilReadMask:m,stencilWriteMask:h,...g}=e;return g}let r=n&&e.depthFormat&&n!==e.depthFormat;if(this.device.type===`webgpu`&&!this.topology.startsWith(`triangle`)&&(`depthBias`in e||`depthBiasSlopeScale`in e||`depthBiasClamp`in e)){let{depthBias:t,depthBiasSlopeScale:i,depthBiasClamp:a,...o}=e;return r&&(o.depthFormat=n),o}return r?{...e,depthFormat:n}:e}_preparePipelineUpdate(){if(!this._pipelineNeedsUpdate)return null;let e=++this._pipelineRequest;this.pipeline&&k.log(1,`GPUVectorModel ${this.id}: Recreating pipeline because "${this._pipelineNeedsUpdate}".`)(),this._pipelineNeedsUpdate=!1;let t=null,n=null;try{t=this.shaderFactory.createShader({id:`${this.id}-vertex`,stage:`vertex`,source:this.source||this.vs,debugShaders:this.props.debugShaders}),this.source?n=t:this.fs&&(n=this.shaderFactory.createShader({id:`${this.id}-fragment`,stage:`fragment`,source:this.fs,debugShaders:this.props.debugShaders}))}catch(e){throw this._releasePipelineShaders(t,n),this._pipelineNeedsUpdate=`shader creation failed`,e}return{request:e,props:{...this.props,bindings:void 0,bufferLayout:this.bufferLayout,colorAttachmentFormats:this._colorAttachmentFormats,depthStencilAttachmentFormat:this._depthStencilAttachmentFormat===!1?void 0:this._depthStencilAttachmentFormat??this.props.depthStencilAttachmentFormat,topology:this.topology,parameters:this._getPipelineParameters(),bindGroups:void 0,vs:t,fs:n},vertexShader:t,fragmentShader:n}}_finishPipelineUpdate(e,t){let n=this.pipeline;this.pipeline=e,this._installedPipelineRequest=t,n&&(this.pipelineFactory.release(n),this._releasePipelineShaders(n.vs,n.fs??null)),this._attributeInfos=ut(e.shaderLayout,this.bufferLayout)}_releasePipelineShaders(e,t){e&&this.shaderFactory.release(e),t&&t!==e&&this.shaderFactory.release(t)}_lastLogTime=0;_logOpen=!1;_logDrawCallStart(){let e=k.level>3?0:d_;k.level<2||Date.now()-this._lastLogTime<e||(this._lastLogTime=Date.now(),this._logOpen=!0,k.group(u_,`>>> DRAWING MODEL ${this.id}`,{collapsed:k.level<=2})())}_logDrawCallEnd(){if(this._logOpen){let e=function(e,t){let n={},r=`Values`;if(e.attributes.length===0&&!e.varyings?.length)return{"No attributes or varyings":{[r]:`N/A`}};for(let t of e.attributes)if(t){let e=`${t.location} ${t.name}: ${t.type}`;n[`in ${e}`]={[r]:t.stepMode||`vertex`}}for(let t of e.varyings||[]){let e=`${t.location} ${t.name}`;n[`out ${e}`]={[r]:JSON.stringify(t)}}return n}(this.pipeline.shaderLayout,this.id);k.table(u_,e)();let t=this.shaderInputs.getDebugTable();k.table(u_,t)();let n=this._getAttributeDebugTable();k.table(u_,this._attributeInfos)(),k.table(u_,n)(),k.groupEnd(u_)(),this._logOpen=!1}}_drawCount=0;_logFramebuffer(e){let t=this.device.props.debugFramebuffers;if(this._drawCount++,!t)return;let n=e.props.framebuffer;(function(e,t,n){var r;if(e.device.type!==`webgl`)return;let i=(r=e.device,r.userData[ag]||={flushing:!1,queuedFramebuffers:[]},r.userData[ag]);i.flushing||(function(e){let t=e.props.framebuffer;return!t||t.handle===null}(e)?function(e,t,n){if(n.queuedFramebuffers.length===0)return;let{gl:r}=e.device,i=r.getParameter(36010),a=r.getParameter(36006),[o,s]=e.device.getDefaultCanvasContext().getDrawingBufferSize(),c=cg(t.top,og),l=cg(t.left,og);n.flushing=!0;try{for(let e of n.queuedFramebuffers){let[n,i,a,u,d]=sg({framebuffer:e,targetWidth:o,targetHeight:s,topPx:c,leftPx:l,minimap:t.minimap});r.bindFramebuffer(36008,e.handle),r.bindFramebuffer(36009,null),r.blitFramebuffer(0,0,e.width,e.height,n,i,a,u,16384,9728),c+=d+og}}finally{r.bindFramebuffer(36008,i),r.bindFramebuffer(36009,a),n.flushing=!1}}(e,n,i):t&&function(e){return`colorAttachments`in e}(t)&&t.handle!==null&&(i.queuedFramebuffers.includes(t)||i.queuedFramebuffers.push(t)))})(e,n,{id:n?.id||`${this.id}-framebuffer`,minimap:!0})}_getAttributeDebugTable(){let e={};for(let[t,n]of Object.entries(this._attributeInfos)){let r=this.vertexArray.attributes[n.location];e[n.location]={name:t,type:n.shaderType,values:r?this._getBufferOrConstantValues(r,n.bufferDataType):`null`}}if(this.vertexArray.indexBuffer){let{indexBuffer:t}=this.vertexArray,n=t.indexType===`uint32`?new Uint32Array(t.debugData):new Uint16Array(t.debugData);e.indices={name:`indices`,type:t.indexType,values:n.toString()}}return e}_getBufferOrConstantValues(e,t){let n=it.getTypedArrayConstructor(t);return(e instanceof x?new n(e.debugData):e).toString()}_getCurrentShaderLayout(){return this.pipeline?.shaderLayout||this.props.shaderLayout||{bindings:[]}}_syncDynamicBuffers(){if(this._dynamicIndexBufferSource&&this._dynamicIndexBufferSource.generation!==this._dynamicIndexBufferSource.source.generation){let e=this._dynamicIndexBufferSource.source.buffer;this.bindIndexBuffer(e),this._dynamicIndexBufferSource.generation=this._dynamicIndexBufferSource.source.generation,this.setNeedsRedraw(`dynamic index buffer`)}for(let[e,t]of Object.entries(this._dynamicAttributeBufferSources))t.generation!==t.source.generation&&(this.vertexArray.setBuffer(Number(e),t.source.buffer,t.byteOffset),t.generation=t.source.generation,this.setNeedsRedraw(`dynamic attribute buffer`))}_syncAttachmentFormats(e){var t;if(this.device.type!==`webgpu`)return;let n=e.framebuffer||e.props.framebuffer,r=e.props,i=r.colorAttachmentFormats??n?.colorAttachments?.map(e=>{var t=e?.texture?.format;return t&&!v_(t)?t:null}),a=n?.depthStencilAttachment,o=r.depthStencilAttachmentFormat??(n?a?(t=a.props?.format??a.texture?.format)&&v_(t)?t:void 0:!1:void 0);lg(this._colorAttachmentFormats,i,1)&&this._depthStencilAttachmentFormat===o||(this._colorAttachmentFormats=i,this._depthStencilAttachmentFormat=o,this._setPipelineNeedsUpdate(`attachment formats`))}};function h_(e,t){return e.shaderLanguage!==void 0&&e.shaderLanguage!==t?!1:t===`glsl`?`assembleGLSLShaderPair`in e&&typeof e.assembleGLSLShaderPair==`function`:`assembleWGSLShader`in e&&typeof e.assembleWGSLShader==`function`}function g_(e,t){return!e||Object.keys(t).length===0?e:{...e,attributes:e.attributes.map(e=>{let n=e.name.startsWith(`_luma_`)?e.name.slice(6):null;return n&&t[n]?{...e,name:n}:e})}}function __(e,t,n){if(rg(t)){let r=function(e,t,n){let r=re(e,t,{ignoreWarnings:!0});return r?.type===`texture`||r?.type===`external-texture`?r:e.bindings.length===0&&n?.fallbackGroup!==void 0?{type:`texture`,name:t,group:n.fallbackGroup,location:0}:null}(n,e,{fallbackGroup:0});return r?t.resolveTextureBinding(r):null}return t instanceof ye?t.buffer:Ee(t)?pe(t):t}function v_(e){return p_.includes(e)}var y_=class extends at{id;userData={};topology;bufferLayout=[];vertexCount;indices;attributes;constructor(e,t=[...Object.values(e.attributes),...e.indices?[e.indices]:[]]){if(super(),this.id=e.id||_m(`geometry`),this.topology=e.topology,this.indices=e.indices||null,this.attributes=e.attributes,this.vertexCount=e.vertexCount,this.bufferLayout=e.bufferLayout||[],this.indices&&!(this.indices.usage&x.INDEX))throw Error(`Index buffer must have INDEX usage`);try{for(let e of t)this.adopt(e);e.owner!==void 0&&this.transferOwnershipTo(e.owner)}catch(e){for(let e of this.ownedResources)e.transferOwnershipTo(void 0);throw e}}getVertexCount(){return this.vertexCount}getAttributes(){return this.attributes}getIndexes(){return this.indices||null}_calculateVertexCount(e){return e.byteLength/12}};function b_(e,t,n){if(t instanceof y_)return t;let r=Tm(t),i=function(e,t){if(!t.indices)return;let n=t.indices.value;return e.createBuffer({usage:x.INDEX,data:n})}(e,r),a={};try{let t=x_(e,r);return a=t.attributes,new y_({owner:n?.owner,topology:r.topology||`triangle-list`,bufferLayout:t.bufferLayout,vertexCount:r.vertexCount,indices:i,attributes:a})}catch(e){i?.destroy();for(let e of Object.values(a))e.destroy();throw e}}function x_(e,t){let n={};try{for(let[r,i]of Object.entries(t.attributes)){let a=t.bufferLayout?.find(e=>e.name===r)?.name||Cm(r);i&&(n[a]=e.createBuffer({data:i.value,id:`${r}-buffer`}))}return{attributes:n,bufferLayout:t.bufferLayout||wm(t.attributes),vertexCount:t.vertexCount}}catch(e){for(let e of Object.values(n))e.destroy();throw e}}var S_=class extends at{attributes;indices;topology;vertexCount;bufferLayout;constructor(e){super(e),this.attributes=e.attributes,this.indices=e.indices??null,this.topology=e.topology??`triangle-list`,this.vertexCount=e.vertexCount,this.bufferLayout=e.bufferLayout}};function C_(e,t,n){let r=b_(e,t);try{let e=w_(r,n);return r.transferOwnershipTo(e),e}catch(e){throw r.destroy(),e}}function w_(e,t){let n={};for(let[t,r]of Object.entries(e.attributes)){let i=e.bufferLayout.find(e=>e.name===t),a=i?.format,o=i?.byteStride??(a?ot.getVertexFormatInfo(a).byteLength:0),s=e.indices&&o?Math.floor(r.byteLength/o):e.vertexCount;n[t]={name:t,format:a,length:s,byteStride:o,rowByteLength:o,bufferLayout:i,data:[{buffer:r,byteOffset:0,length:s,format:a,byteStride:o,rowByteLength:o}]}}if(e.indices){let e=Math.min(...Object.values(n).map(e=>e.length));for(let[t,r]of Object.entries(n))n[t]={...r,length:e,data:r.data.map(t=>({...t,length:e}))}}let r=e.indices,i=r?.indexType===`uint32`?4:r?.indexType===`uint8`?1:2,a=r?r.byteLength/i:0,o=r?{name:`indices`,format:r.indexType,length:a,byteStride:i,rowByteLength:i,data:[{buffer:r,byteOffset:0,length:a,format:r.indexType,byteStride:i,rowByteLength:i}]}:null;return new S_({owner:t?.owner,attributes:n,indices:o,topology:e.topology,vertexCount:e.vertexCount,bufferLayout:e.bufferLayout})}var T_=class e extends m_{static defaultProps={...m_.defaultProps,material:void 0};static createRenderExecutable(t,n,r){A(!r.graphOutputs);let i=new e(t,{...r,bufferLayout:[...r.bufferLayout??[],...n.bufferLayout]});return{prepare(e){n.apply(i,e),i.predraw(e.commandEncoder)},encode(e){let t=n.indirect;t?(A(t.type===`draw-indexed`==!!i.indexBuffer),i.drawIndirect(e.renderPass,e.getBuffer(t.buffer),t.byteOffset)):i.draw(e.renderPass)},destroy:()=>i.destroy()}}get sourceGeometry(){return this.sourceGeometryValue}constructor(e,t){let n=t.geometry===void 0?new.target.defaultProps.geometry:t.geometry;E_(n);let r=n&&!(n instanceof S_)?b_(e,n):null;try{let i=r?w_(r):n;super(e,{...t,geometry:i instanceof S_?i:null})}catch(e){throw r&&r.owner===void 0&&r.destroy(),e}let i=r??(n instanceof S_?n:null);i&&this.adopt(i),this._gpuGeometry=r,this.sourceGeometryValue=t.sourceGeometry??n,r&&this.setIndexCount(this.props.indexCount);try{t.bindings&&this.adoptTextureBindings(t.bindings)}catch(e){throw super.destroy(),e}}adoptTextureBindings(e){let t=[];try{for(let n of Object.values(e)){if(!(n instanceof C))continue;let e=n.owner;this.adopt(n),e===void 0&&t.push(n)}}catch(e){for(let e of t)e.transferOwnershipTo(void 0);throw e}}_initializeProps(e){this.material=e.material||null,this._gpuGeometry=null,this.sourceGeometryValue=null,e.geometry&&super.setGeometry(e.geometry),super._initializeProps({...e,geometry:null})}_initializeAttributes(){super._initializeAttributes(),this._gpuGeometry&&super.setIndexCount(this.indexCountOverride)}onBeforeDestroy(){try{super.onBeforeDestroy()}finally{this._gpuGeometry=null,this.sourceGeometryValue=null}}setGeometry(e){E_(e);let t=this.getOwnedGeometry(this._gpuGeometry??this.props.geometry),n=e&&!(e instanceof S_)?b_(this.device,e):null,r=n?w_(n):e;try{super.setGeometry(r instanceof S_?r:null)}catch(t){throw n&&n.owner===void 0&&n!==e&&n.destroy(),t}let i=n??(e instanceof S_?e:null);i&&this.adopt(i),this._gpuGeometry=n,this.props.geometry=r instanceof S_?r:null,t&&t!==this.getOwnedGeometry(i)&&t.destroy(),e instanceof S_||super.setIndexCount(this.indexCountOverride),this.sourceGeometryValue=e}getOwnedGeometry(e){for(let t=e;t;t=t.owner)if(t.owner===this)return t}setIndexCount(e){this.indexCountOverride=e,super.setIndexCount(e)}setMaterial(e){this.material=e,this.setNeedsRedraw(`material`)}_usesManagedUniformBuffer(e){return!this.material?.ownsModule(e)}updateShaderInputs(e){super.updateShaderInputs(e),this.material?.updateShaderInputs(e)}_getShaderInputBindings(){let e=super._getShaderInputBindings(),t=this.material;return t?Object.fromEntries(Object.entries(e).filter(([e])=>!t.ownsBinding(e))):e}_areBindingsLoading(){let e=super._areBindingsLoading();if(e)return e;for(let e of Object.values(this.material?.bindings||{}))if(rg(e)&&!e.isReady)return e.id;return!1}_getBindGroups(e=this._getCurrentShaderLayout(),t=this._getBindings(e)){let n=super._getBindGroups(e,t);for(let[t,r]of Object.entries(this.material?.getBindingsByGroup(e)||{})){let e=Number(t);n[e]={...n[e]||{},...r}}return n}_getBindGroupCacheKeys(){let e=this.material?.getBindGroupCacheKey(3);return e?{3:e}:{}}_getBindingsUpdateTimestamp(){return Math.max(super._getBindingsUpdateTimestamp(),this.material?.getBindingsUpdateTimestamp()||0)}};function E_(e){(e instanceof S_||e instanceof y_)&&A(!e.destroyed)}var e1=35980,t1=35981,n1=class e extends at{device;model;transformFeedback;outputVectorBindings={};outputBuffers={};static defaultProps={...m_.defaultProps,owner:void 0,inputVectors:void 0,outputVectors:void 0,feedbackBufferMode:`separate`,outputs:void 0,feedbackBuffers:void 0};static isSupported(e){return e?.info?.type===`webgl`}constructor(t,n=e.defaultProps){if(super(),!e.isSupported(t))throw Error(`BufferTransform not yet implemented on WebGPU`);this.device=t,this.outputBuffers=n.feedbackBuffers||{};let{owner:r,inputVectors:i,outputVectors:a,...o}=n;this.model=this.adopt(new m_(this.device,{id:n.id||`buffer-transform-model`,fs:n.fs||_(),topology:n.topology||`point-list`,varyings:n.outputs||n.varyings,...o,bufferMode:n.bufferMode||(n.feedbackBufferMode===`interleaved`?e1:t1)}));try{this.transformFeedback=this.adopt(this.device.createTransformFeedback({layout:this.model.pipeline.shaderLayout,buffers:n.feedbackBuffers})),this.model.setTransformFeedback(this.transformFeedback),i&&this.model.setGPUVectors(i,{count:`vertex`}),a&&this.setOutputVectors(a),this._initializeOwner(r)}catch(e){throw this.destroy(),e}}delete(){this.destroy()}run(e){let{inputVectors:t,outputVectors:n,inputBuffers:r,outputBuffers:i,...a}=e??{};r&&this.model.setAttributes(r),t&&this.model.setGPUVectors(t,{count:`vertex`}),i&&(this.outputBuffers=i),(i||n||Object.keys(this.outputVectorBindings).length>0)&&this.setOutputVectors(n??this.outputVectorBindings);let o=this.device.beginRenderPass({discard:!0,...a});try{this.model.draw(o)}finally{o.end()}}setOutputVectors(e){let t=yg(this.model.id,e);A(t.length===0||this.model.pipeline.props.bufferMode!==e1),A(t.length<=1),this.outputVectorBindings=e,this.transformFeedback.setBuffers({...this.outputBuffers,...Object.fromEntries(Object.entries(t[0]?.data??{}).map(([e,t])=>(A(t.byteStride===t.rowByteLength),[e,{buffer:t.buffer instanceof ye?t.buffer.buffer:t.buffer,byteOffset:t.byteOffset,byteLength:t.length*t.byteStride}])))})}getBuffer(e){return this.transformFeedback.getBuffer(e)}readAsync(e){let t=this.getBuffer(e);if(!t)throw Error(`BufferTransform#getBuffer`);if(t instanceof x)return t.readAsync();let{buffer:n,byteOffset:r=0,byteLength:i=n.byteLength}=t;return n.readAsync(r,i)}},r1=`struct VertexInputs {
  @location(0) clipSpacePositions: vec2<f32>,
  @location(1) texCoords: vec2<f32>,
  @location(2) coordinates: vec2<f32>
}

struct FragmentInputs {
  @builtin(position) Position : vec4<f32>,
  @location(0) position : vec2<f32>,
  @location(1) coordinate : vec2<f32>,
  @location(2) uv : vec2<f32>
};

@vertex
fn vertexMain(inputs: VertexInputs) -> FragmentInputs {
  var outputs: FragmentInputs;
  outputs.Position = vec4(inputs.clipSpacePositions, 0., 1.);
  outputs.position = inputs.clipSpacePositions;
  outputs.coordinate = inputs.coordinates;
  outputs.uv = inputs.texCoords;
  return outputs;
}
`,i1=`#version 300 es
in vec2 clipSpacePositions;
in vec2 texCoords;
in vec2 coordinates;

out vec2 position;
out vec2 coordinate;
out vec2 uv;

void main(void) {
  gl_Position = vec4(clipSpacePositions, 0., 1.);
  position = clipSpacePositions;
  coordinate = coordinates;
  uv = texCoords;
}
`,a1=[-1,-1,1,-1,-1,1,1,1],o1=[-1,-1,3,-1,-1,3],s1=class extends T_{constructor(e,t){let{geometryType:n=`quad`,...r}=t,i=n===`triangle`?o1:a1,a=i.map(e=>(e+1)/2),o=i.length/2;r.source&&=`${r1}
${r.source}`,super(e,{id:r.id||_m(`clip-space`),...r,vs:i1,vertexCount:o,geometry:new Sm({topology:n===`triangle`?`triangle-list`:`triangle-strip`,vertexCount:o,attributes:{clipSpacePositions:{size:2,value:new Float32Array(i)},texCoords:{size:2,value:new Float32Array(a)},coordinates:{size:2,value:new Float32Array(a)}}})})}},c1={name:`background`,uniformTypes:{scale:`vec2<f32>`,flipY:`i32`}},l1=`@group(0) @binding(auto) var backgroundTexture: texture_2d<f32>;
@group(0) @binding(auto) var backgroundTextureSampler: sampler;
struct backgroundUniforms {
  scale: vec2<f32>,
  flipY: i32,
};
@group(0) @binding(auto) var<uniform> background: backgroundUniforms;

fn billboardTexture_getTextureUV(uv: vec2<f32>) -> vec2<f32> {
  let scale: vec2<f32> = background.scale;
  var position: vec2<f32> = (uv - vec2<f32>(0.5, 0.5)) / scale + vec2<f32>(0.5, 0.5);
  if (background.flipY != 0) {
    position.y = 1.0 - position.y;
  }
  return position;
}

@fragment
fn fragmentMain(inputs: FragmentInputs) -> @location(0) vec4<f32> {
  let position: vec2<f32> = billboardTexture_getTextureUV(inputs.uv);
  return textureSample(backgroundTexture, backgroundTextureSampler, position);
}
`,u1=`#version 300 es
precision highp float;

uniform sampler2D backgroundTexture;

layout(std140) uniform backgroundUniforms {
  vec2 scale;
  int flipY;
} background;

in vec2 coordinate;
out vec4 fragColor;

vec2 billboardTexture_getTextureUV(vec2 coord) {
  vec2 position = (coord - 0.5) / background.scale + 0.5;
  if (background.flipY != 0) {
    position.y = 1.0 - position.y;
  }
  return position;
}

void main(void) {
  vec2 position = billboardTexture_getTextureUV(coordinate);
  fragColor = texture(backgroundTexture, position);
}
`,d1=class extends s1{backgroundTexture=null;flipY=!1;constructor(e,t){if(super(e,{...t,id:t.id||`background-texture-model`,source:l1,fs:u1,modules:[...t.modules||[],c1],parameters:{depthWriteEnabled:!1,...t.parameters||{},...t.blend?{blend:!0,blendColorOperation:`add`,blendAlphaOperation:`add`,blendColorSrcFactor:`one-minus-dst-alpha`,blendColorDstFactor:`one`,blendAlphaSrcFactor:`one-minus-dst-alpha`,blendAlphaDstFactor:`one`}:{}}}),!t.backgroundTexture)throw Error(`BackgroundTextureModel requires a backgroundTexture prop`);this.setProps(t)}setProps(e,t){let{backgroundTexture:n}=e;if(e.flipY!==void 0&&(this.flipY=e.flipY,this.backgroundTexture&&this.updateScale(this.backgroundTexture,t)),n){if(this.setBindings({backgroundTexture:n}),n.isReady){let e=n instanceof wh?n.texture:n;this.backgroundTexture=e,this.updateScale(e,t)}else n.ready.then(e=>{this.backgroundTexture=e,this.updateScale(e,t)})}}updateScale(e,t){if(!e){this.shaderInputs.setProps({background:{scale:[1,1],flipY:0}});return}let[n,r]=t??this.device.getCanvasContext().getDrawingBufferSize(),i=e.width,a=e.height,o=n/r,s=i/a,c=1,l=1;o>s?l=o/s:c=s/o,this.shaderInputs.setProps({background:{scale:[c,l],flipY:+!!this.flipY}})}},f1=class{id;current;next;constructor(e){this.id=e.id||`swap`,this.current=e.current,this.next=e.next}destroy(){this.current?.destroy(),this.next?.destroy()}swap(){let e=this.current;this.current=this.next,this.next=e}},p1=class extends f1{constructor(e,t){t={...t};let{width:n=1,height:r=1}=t,i=t.colorAttachments?.map(i=>typeof i==`string`?e.createTexture({id:`${t.id}-texture-0`,format:i,usage:C.SAMPLE|C.RENDER|C.COPY_SRC|C.COPY_DST,width:n,height:r}):i),a=e.createFramebuffer({...t,colorAttachments:i});i=t.colorAttachments?.map(i=>typeof i==`string`?e.createTexture({id:`${t.id}-texture-1`,format:i,usage:C.SAMPLE|C.RENDER|C.COPY_SRC|C.COPY_DST,width:n,height:r}):i);let o=e.createFramebuffer({...t,colorAttachments:i});super({current:a,next:o});for(let[e,n]of(t.colorAttachments||[]).entries())typeof n==`string`&&(a.colorAttachments[e].texture.transferOwnershipTo(a),o.colorAttachments[e].texture.transferOwnershipTo(o))}resize(e){if(e.width===this.current.width&&e.height===this.current.height)return!1;let{current:t,next:n}=this;return this.current=t.clone(e),t.destroy(),this.next=n.clone(e),n.destroy(),!0}},m1=2,h1=1e4,g1=class e{static async createAsync(t,n){let r=!ge.getAsyncCompilation(t),i=r?ge.beginAsyncCompilation(t):ge.getAsyncCompilation(t),a;try{a=new e(t,n)}finally{r&&ge.endAsyncCompilation(t,i)}try{return r?await Promise.all(i):await a._pipelineInitialization,a}catch(e){throw a.destroy(),e}}static defaultProps={...wt.defaultProps,id:`unnamed`,handle:void 0,userData:{},source:``,sourceLanguage:void 0,modules:[],defines:{},plugins:[],bindings:void 0,shaderInputs:void 0,pipelineFactory:void 0,shaderFactory:void 0,shaderAssembler:void 0,debugShaders:void 0};device;id;pipelineFactory;shaderFactory;userData={};bindings={};pipeline;source;shader;shaderInputs;_uniformStore;_pipelineNeedsUpdate=`newly created`;_getModuleUniforms;props;_destroyed=!1;_pipelineInitialization;constructor(t,n){if(t.type!==`webgpu`)throw Error(`Computation is only supported in WebGPU`);this.props={...e.defaultProps,...n,shaderAssembler:n.shaderAssembler??e.defaultProps.shaderAssembler??new b},n=this.props,this.id=n.id||_m(`model`),this.device=t,Object.assign(this.userData,n.userData);let r=Te(t),i=Eu(this.props.plugins,r.shaderLanguage);if(i.injectionTargets.length>0)throw Error(`Computation does not support ShaderPlugin render hooks`);if(Object.keys(i.vertexInputs).length>0||Object.keys(i.interStageVariables).length>0)throw Error(`Computation does not support ShaderPlugin vertex inputs or interStageVariables`);let a=ed(this.props.modules,i.modules),o=Object.fromEntries(a.map(e=>[e.name,e]));this.shaderInputs=n.shaderInputs||new r_(o),n.shaderInputs&&i.modules.length>0&&this.shaderInputs.addModules(i.modules),this.setShaderInputs(this.shaderInputs);let s=gg(this.props.modules,this.shaderInputs?.getModules()),c={...i.defines,...this.props.defines};this.props.shaderLayout=fg(this.props.shaderLayout,s)||null,this.pipelineFactory=n.pipelineFactory||ge.getDefaultPipelineFactory(this.device),this.shaderFactory=n.shaderFactory||be.getDefaultShaderFactory(this.device);let l=this.props.shaderAssembler;A(l instanceof b);let{source:u,getUniforms:d,entryPoints:f={},shaderLayout:p}=l.assembleWGSLShader({platformInfo:r,...this.props,modules:s,defines:c,shaderStage:`compute`,computeEntryPoint:this.props.entryPoint,scanVertexAttributes:!1,pluginInjections:i.injections});this.source=u,this.props.entryPoint=f.compute||this.props.entryPoint,this._getModuleUniforms=d;let m=p??t.getShaderLayout?.(this.source,{scanVertexAttributes:!1});this.props.shaderLayout=fg(this.props.shaderLayout||m||null,s)||null;let h=ge.getAsyncCompilation(this.device);h?(this._pipelineInitialization=this._updatePipelineAsync(),h.push(this._pipelineInitialization)):this.pipeline=this._updatePipeline(),n.bindings&&this.setBindings(n.bindings)}destroy(){this._destroyed||=(this.pipeline&&this.pipelineFactory.release(this.pipeline),this.shader&&this.shaderFactory.release(this.shader),this._uniformStore.destroy(),!0)}predraw(e){this.updateShaderInputs(e)}dispatch(e,t,n,r){try{this._logDrawCallStart(),this._setPipeline(e),e.dispatch(t,n,r)}finally{this._logDrawCallEnd()}}dispatchIndirect(e,t,n=0){try{this._logDrawCallStart(),this._setPipeline(e),e.dispatchIndirect(t,n)}finally{this._logDrawCallEnd()}}_setPipeline(e){this.pipeline=this._updatePipeline(),this.pipeline.setBindings(this.bindings),e.setPipeline(this.pipeline),e.setBindings({})}setVertexCount(e){}setInstanceCount(e){}setShaderInputs(e){this.shaderInputs=e,this._uniformStore=new mm(this.device,this.shaderInputs.modules);for(let[e,t]of Object.entries(this.shaderInputs.modules))if(mg(t)){let t=this._uniformStore.getManagedUniformBuffer(e);this.bindings[`${e}Uniforms`]=t}}setShaderModuleProps(e){let t=this._getModuleUniforms(e),n=Object.keys(t).filter(e=>!t_(t[e])),r={};for(let e of n)r[e]=t[e],delete t[e]}updateShaderInputs(e){this._uniformStore.setUniforms(this.shaderInputs.getUniformValues(),e)}setBindings(e){Object.assign(this.bindings,e)}_setPipelineNeedsUpdate(e){this._pipelineNeedsUpdate=this._pipelineNeedsUpdate||e}_updatePipeline(){let e=this._preparePipelineUpdate();return e&&(this.pipeline=this.pipelineFactory.createComputePipeline(e.props),this._finishPipelineUpdate(e.previousShader)),this.pipeline}async _updatePipelineAsync(){let e=this._preparePipelineUpdate();if(e){try{this.pipeline=await this.pipelineFactory.createComputePipelineAsync(e.props)}catch(t){throw this.shaderFactory.release(this.shader),this.shader=e.previousShader,this._pipelineNeedsUpdate=`asynchronous pipeline creation failed`,t}this._finishPipelineUpdate(e.previousShader)}return this.pipeline}_preparePipelineUpdate(){if(!this._pipelineNeedsUpdate)return null;let e=this.pipeline?this.shader:null;return this.pipeline&&k.log(1,`Model ${this.id}: Recreating pipeline because "${this._pipelineNeedsUpdate}".`)(),this._pipelineNeedsUpdate=!1,this.shader=this.shaderFactory.createShader({id:`${this.id}-fragment`,stage:`compute`,source:this.source,debugShaders:this.props.debugShaders}),{props:{...this.props,shader:this.shader},previousShader:e}}_finishPipelineUpdate(e){e&&this.shaderFactory.release(e)}_lastLogTime=0;_logOpen=!1;_logDrawCallStart(){let e=k.level>3?0:h1;k.level<2||Date.now()-this._lastLogTime<e||(this._lastLogTime=Date.now(),this._logOpen=!0,k.group(m1,`>>> DRAWING MODEL ${this.id}`,{collapsed:k.level<=2})())}_logDrawCallEnd(){if(this._logOpen){let e=this.shaderInputs.getDebugTable();k.table(m1,e)(),k.groupEnd(m1)(),this._logOpen=!1}}_drawCount=0;_getBufferOrConstantValues(e,t){let n=it.getTypedArrayConstructor(t);return(e instanceof x?new n(e.debugData):e).toString()}};function _1(e){return`@group(0) @binding(auto) var sourceTexture: texture_2d<f32>;
@group(0) @binding(auto) var sourceTextureSampler: sampler;

@fragment
fn fragmentMain(inputs: FragmentInputs) -> @location(0) vec4f {
  let texCoord = shaderPassRenderer_getTextureUV(inputs.coordinate);
  let texSize = vec2f(textureDimensions(sourceTexture));

  var fragColor = textureSample(sourceTexture, sourceTextureSampler, texCoord);
  fragColor = ${e}(fragColor, texSize, texCoord);
  return fragColor;
}
`}function v1(e){return`@group(0) @binding(auto) var sourceTexture: texture_2d<f32>;
@group(0) @binding(auto) var sourceTextureSampler: sampler;

@fragment
fn fragmentMain(inputs: FragmentInputs) -> @location(0) vec4f {
  let texCoord = shaderPassRenderer_getTextureUV(inputs.coordinate);
  let texSize = vec2f(textureDimensions(sourceTexture));
  return ${e}(sourceTexture, sourceTextureSampler, texSize, texCoord);
}
`}function y1(e){return`#version 300 es

uniform sampler2D sourceTexture;

in vec2 position;
in vec2 coordinate;
in vec2 uv;

out vec4 fragColor;

void main() {
  vec2 texCoord = shaderPassRenderer_getTextureUV(coordinate);
  ivec2 iTexSize = textureSize(sourceTexture, 0);
  vec2 texSize = vec2(float(iTexSize.x), float(iTexSize.y));

  fragColor = texture(sourceTexture, texCoord);
  fragColor = ${e}(fragColor, texSize, texCoord);
}
`}function b1(e){return`#version 300 es

uniform sampler2D sourceTexture;

in vec2 position;
in vec2 coordinate;
in vec2 uv;

out vec4 fragColor;

void main() {
  vec2 texCoord = shaderPassRenderer_getTextureUV(coordinate);
  ivec2 iTexSize = textureSize(sourceTexture, 0);
  vec2 texSize = vec2(float(iTexSize.x), float(iTexSize.y));

  fragColor = ${e}(sourceTexture, texSize, texCoord);
}
`}var x1={name:`textureTransform`,source:`
struct textureTransformUniforms {
  scale: vec2<f32>,
  flipY: i32,
};
@group(0) @binding(auto) var<uniform> textureTransform: textureTransformUniforms;

fn shaderPassRenderer_getTextureUV(uv: vec2f) -> vec2f {
  var position = (uv - vec2f(0.5, 0.5)) / textureTransform.scale + vec2f(0.5, 0.5);
  if (textureTransform.flipY != 0) {
    position.y = 1.0 - position.y;
  }
  return position;
}

fn shaderPassRenderer_getRenderTargetUV(textureUV: vec2f) -> vec2f {
  let unscaledCoord = (textureUV - vec2f(0.5, 0.5)) * textureTransform.scale + vec2f(0.5, 0.5);
  return select(vec2f(unscaledCoord.x, 1.0 - unscaledCoord.y), unscaledCoord, textureTransform.flipY != 0);
}
`,fs:`
layout(std140) uniform textureTransformUniforms {
  vec2 scale;
  int flipY;
} textureTransform;

vec2 shaderPassRenderer_getTextureUV(vec2 coord) {
  vec2 position = (coord - 0.5) / textureTransform.scale + 0.5;
  if (textureTransform.flipY != 0) {
    position.y = 1.0 - position.y;
  }
  return position;
}

vec2 shaderPassRenderer_getRenderTargetUV(vec2 textureUV) {
  vec2 unscaledCoord = (textureUV - 0.5) * textureTransform.scale + 0.5;
  return textureTransform.flipY != 0 ? unscaledCoord : vec2(unscaledCoord.x, 1.0 - unscaledCoord.y);
}
`,uniformTypes:{scale:`vec2<f32>`,flipY:`i32`}},S1=new Set([`original`,`previous`]),C1=class{device;shaderInputs;passRenderers;swapFramebuffers;textureModel;constructor(e,t){this.device=e;let n=t.shaderPasses.flatMap(e=>n0(e)?[...e.initialPasses?.fragment??[],...e.steps].map(e=>e.shaderPass):[e]);n.map(e=>le(e));let r=n.reduce((e,t)=>({...e,[t.name]:t}),{});this.shaderInputs=t.shaderInputs||new r_(r);let i=e.getCanvasContext().getDrawingBufferSize(),a=t.colorFormat??e.preferredColorFormat;this.swapFramebuffers=new p1(e,{colorAttachments:[a],width:i[0],height:i[1]}),this.textureModel=new d1(e,{backgroundTexture:this.swapFramebuffers.current.colorAttachments[0].texture,flipY:t.flipY??e.type===`webgpu`});let o=t.flipY??e.type===`webgpu`;this.passRenderers=t.shaderPasses.map((n,r)=>new w1(e,n,this.shaderInputs,o,a,t.occurrences?.[r]))}destroy(){for(let e of this.passRenderers)e.destroy();this.swapFramebuffers.destroy(),this.textureModel.destroy()}resize(e){e||=this.device.getCanvasContext().getDrawingBufferSize(),this.swapFramebuffers.resize({width:e[0],height:e[1]});for(let t of this.passRenderers)t.resize(e)}resetHistory(){for(let e of this.passRenderers)e.resetHistory()}renderToScreen(e){return this.encodeToScreen(this.device.commandEncoder,e)}encodeToScreen(e,t){let n=this.encodeToTexture(e,t);return n?(this.drawOutput(e,n,null),!0):!1}drawOutput(e,t,n){let r=n??this.device.getDefaultCanvasContext().getCurrentFramebuffer({depthStencilFormat:!1});if(!r)return;this.textureModel.setProps({backgroundTexture:t},[r.width,r.height]),this.textureModel.predraw(e);let i=e.beginRenderPass({id:`fullscreen-effect-executor-to-screen`,framebuffer:r,clearDepth:!1});try{this.textureModel.draw(i)}finally{i.end()}}renderToTexture(e){return this.encodeToTexture(this.device.commandEncoder,e)}encodeToTexture(e,t){if(e.device!==this.device)throw Error(`FullscreenEffectExecutor command encoder must belong to the renderer device`);let{sourceTexture:n}=t;if(n instanceof wh&&!n.isReady)return null;let r=n instanceof wh?n.texture:n;if(this.passRenderers.length===0)return r;t.resetHistory&&this.resetHistory();let i=function(e,t){return m0(e.current)===t?e.next:e.current}(this.swapFramebuffers,r);this.textureModel.setProps({backgroundTexture:r},[i.width,i.height]),this.textureModel.predraw(e);let a=e.beginRenderPass({id:`fullscreen-effect-executor-seed-source`,framebuffer:i,clearColor:[0,0,0,1],clearDepth:!1});this.textureModel.draw(a),a.end();let o=i,s=m0(i),c=!1;try{for(let n of this.passRenderers){n.initializeHistoryTargets(r,this.textureModel,e),n.runComputeOptimization({commandEncoder:e,originalTexture:r,previousTexture:s,runtimeUniforms:t.uniforms||{}});for(let i of n.subPassExecutions){let a=i.output||`previous`,c=a===`previous`?h0(this.swapFramebuffers,o):n.getOutputFramebuffer(a),l=m0(c),u=n.resolveBindings({execution:i,originalTexture:r,previousTexture:s,outputTexture:l,externalBindings:t.bindings||{}}),d=o0(this.shaderInputs,i,t.uniforms||{},n.occurrence?.uniforms);i.subPassRenderer.prepare({commandEncoder:e,bindings:u,textureScale:g0(u.sourceTexture||s,l),uniforms:d});let f=e.beginRenderPass({id:`fullscreen-effect-executor-run-pass`,framebuffer:c,clearColor:[0,0,0,1],clearDepth:1});i.subPassRenderer.draw(f),f.end(),a===`previous`?(s=l,o=c):n.markTargetWritten(a)}}c=!0}finally{for(let e of this.passRenderers)e.finishFrame(c)}return s}},w1=class{occurrence;device;shaderInputs;passDefinition;renderTargets;subPassExecutions;computeRenderer;constructor(e,t,n,r,i,a){if(this.occurrence=a,this.device=e,this.shaderInputs=n,this.passDefinition=t,n0(t)){(function(e,t){for(let n of Object.keys(t))if(S1.has(n))throw Error(`${e}: render target name "${n}" is reserved`)})(t.name,t.renderTargets||{}),this.renderTargets=function(e,t,n){let r=e.getCanvasContext().getDrawingBufferSize(),i={};for(let[a,o]of Object.entries(t)){let t=o.format?o:{...o,format:n};if(t.aliasFor){let e=i[t.aliasFor];if(!e)throw Error(`${a}: target alias references an unknown earlier target`);let o=p0(r,t.scale),s=t.format??n;if(t.lifetime===`history`||e.spec.lifetime===`history`||!s0(t,e.spec)||e.texture.width!==o[0]||e.texture.height!==o[1]||e.texture.format!==s||t.storage&&!e.spec.storage||!c0(t,e.spec))throw Error(`${a}: target alias must match a transient target's size, format, and sampler`);i[a]=e}else i[a]=l0(e,a,t,r)}return i}(e,t.renderTargets||{},i);let{compute:n,passes:a}=e0(e,t,{colorFormat:i});n&&(this.computeRenderer=new T1(e,n,Object.fromEntries(Object.entries(this.renderTargets).map(([e,t])=>[e,t.texture.format])))),this.subPassExecutions=this.createPassExecutions(a,r)}else i0(t,t.name),this.renderTargets={},this.subPassExecutions=this.createPassExecutions(t0(t,t.name),r)}destroy(){this.computeRenderer?.destroy();for(let e of this.subPassExecutions)e.subPassRenderer.destroy();{let e=this.renderTargets;for(let t of new Set(Object.values(e)))t.framebuffer.destroy(),t.texture.destroy(),t.historyFramebuffer?.destroy(),t.historyTexture?.destroy()}}resize(e){{let t=this.device,n=this.renderTargets;for(let r of new Set(Object.values(n))){let n=p0(e,r.spec.scale);if(r.texture.width===n[0]&&r.texture.height===n[1])continue;r.framebuffer.destroy(),r.texture.destroy(),r.historyFramebuffer?.destroy(),r.historyTexture?.destroy();let i=l0(t,r.name,r.spec,e);r.texture=i.texture,r.framebuffer=i.framebuffer,r.historyTexture=i.historyTexture,r.historyFramebuffer=i.historyFramebuffer,r.historyInitialized=!1,r.writtenThisFrame=!1}}}runComputeOptimization(e){if(!this.computeRenderer)return;let t=this.resolveInputTexture(this.computeRenderer.optimization.input,e.originalTexture,e.previousTexture),{optimization:n}=this.computeRenderer,r=Object.fromEntries(Object.entries(n.outputs).map(([e,t])=>[e,this.renderTargets[t].texture.view]));this.computeRenderer.prepare(e.commandEncoder,t.view,r,{...this.shaderInputs.getUniformValues()[n.uniformModule],...n.uniforms,...e.runtimeUniforms[n.uniformModule],...this.occurrence?.uniforms?.[n.uniformModule]});let i=this.renderTargets[Object.values(n.outputs)[0]].texture,a=e.commandEncoder.beginComputePass({id:n.name});this.computeRenderer.dispatch(a,i.width,i.height),a.end();for(let e of Object.values(n.outputs))this.markTargetWritten(e)}resetHistory(){for(let e of Object.values(this.renderTargets))e.historyInitialized=!1,e.writtenThisFrame=!1}initializeHistoryTargets(e,t,n){for(let r of Object.values(this.renderTargets)){if(r.spec.lifetime!==`history`||r.historyInitialized)continue;let i=f0(r),a=r.spec.initialize||{clearColor:[0,0,0,0]};if(a===`original`){t.setProps({backgroundTexture:e},[i.width,i.height]),t.predraw(n);let a=n.beginRenderPass({id:`${r.name}-initialize-history`,framebuffer:i,clearColor:[0,0,0,0],clearDepth:!1});t.draw(a),a.end()}else n.beginRenderPass({id:`${r.name}-clear-history`,framebuffer:i,clearColor:a.clearColor,clearDepth:!1}).end();r.historyInitialized=!0}}getOutputFramebuffer(e){return this.getRenderTarget(e).framebuffer}markTargetWritten(e){this.getRenderTarget(e).writtenThisFrame=!0}finishFrame(e){for(let t of Object.values(this.renderTargets)){if(e&&t.spec.lifetime===`history`&&t.writtenThisFrame){let e=d0(t),n=f0(t);t.historyTexture=t.texture,t.historyFramebuffer=t.framebuffer,t.texture=e,t.framebuffer=n,t.historyInitialized=!0}t.writtenThisFrame=!1}}getRenderTarget(e){let t=this.renderTargets[e];if(!t)throw Error(`${this.getOwnerName()}: unknown render target "${e}"`);return t}resolveBindings(e){let{execution:t,originalTexture:n,previousTexture:r,outputTexture:i,externalBindings:a}=e,o=t.inputs||{sourceTexture:`previous`},s=this.shaderInputs.getModuleBindingValues(t.shaderPass.name),c=Object.fromEntries(Object.entries({...a,...this.occurrence?.bindings}).filter(([e])=>t.shaderPass.bindingLayout?.some(t=>t.name===e))),l={...s,...c},u=t.output||`previous`;for(let[e,a]of Object.entries(o)){if(!a)continue;let o=this.resolveInputTexture(a,n,r),s=a in this.renderTargets?this.renderTargets[a]:null;if(u!==`previous`&&a===u&&s?.spec.lifetime!==`history`)throw Error(`${t.ownerName}: subpass cannot read and write render target "${u}" in the same draw`);if(o===i)throw Error(`${t.ownerName}: subpass cannot sample from the render target it is writing to`);l[e]=o}return`sourceTexture`in l||(l.sourceTexture=r),l}createPassExecutions(e,t){return e.map(({subPass:e,...n})=>(function(e,t,n,r){let i=t||{sourceTexture:`previous`};for(let t of Object.values(i))if(t&&t!==`original`&&t!==`previous`&&!(t in r))throw Error(`${e}: unknown input source "${t}"`);if(n&&n!==`previous`&&!(n in r))throw Error(`${e}: unknown output target "${n}"`)}(n.ownerName,n.inputs,n.output,this.renderTargets),{...n,subPassRenderer:new E1(this.device,n.shaderPass,e,t)}))}resolveInputTexture(e,t,n){switch(e){case`original`:return t;case`previous`:return n;default:{let t=this.getRenderTarget(e);return t.spec.lifetime===`history`&&!t.writtenThisFrame?d0(t):t.texture}}}getOwnerName(){return this.passDefinition.name}},T1=class{optimization;computation;parameterBuffer;constructor(e,t,n){this.optimization=t,this.parameterBuffer=e.createBuffer({id:`${t.name}-parameters`,byteLength:Math.max(Math.ceil(t.uniformNames.length/4)*16,16),usage:x.UNIFORM|x.COPY_DST});let r=Object.entries(t.outputs).map(([e,t],r)=>({name:e,type:`storage`,group:0,location:r+2,access:`write-only`,format:n[t]}));try{this.computation=new g1(e,{id:t.name,source:t.source,shaderLayout:{bindings:[{name:t.uniformBinding,type:`uniform`,group:0,location:0},{name:`sourceTexture`,type:`texture`,group:0,location:1,sampleType:`unfilterable-float`},...r]}})}catch(e){throw this.parameterBuffer.destroy(),e}}prepare(e,t,n,r){let i=new Float32Array(Math.max(Math.ceil(this.optimization.uniformNames.length/4)*4,4));for(let[e,t]of this.optimization.uniformNames.entries()){let n=r[t];i[e]=typeof n==`number`?n:0}this.parameterBuffer.device.writeBufferViaCommandEncoder(e,this.parameterBuffer,i),this.computation.setBindings({[this.optimization.uniformBinding]:this.parameterBuffer,sourceTexture:t,...n}),this.computation.predraw(e)}dispatch(e,t,n){this.computation.dispatch(e,Math.ceil(t/this.optimization.workgroupSize[0]),Math.ceil(n/this.optimization.workgroupSize[1]),1)}destroy(){this.computation.destroy(),this.parameterBuffer.destroy()}},E1=class{model;shaderPass;subPass;flipY;constructor(e,t,n,r){le(t),this.shaderPass=t,this.subPass=n,this.flipY=r;let i=function(e){let{shaderPass:t,action:n,shadingLanguage:r}=e;if(r===`glsl`?!t.fs:!t.source)throw Error(`${t.name}: fullscreen effect requires a ${r} fragment implementation`);switch(n){case`filter`:let e=`${t.name}_filterColor_ext`;return r===`wgsl`?_1(e):y1(e);case`sample`:let n=`${t.name}_sampleColor`;return r===`wgsl`?v1(n):b1(n);default:throw Error(`${t.name} no fragment shader generated for shader pass`)}}({shaderPass:t,action:n.action||n.filter&&`filter`||n.sampler&&`sample`||`filter`,shadingLanguage:e.info.shadingLanguage});this.model=new s1(e,{id:`${t.name}-subpass`,source:i,fs:i,modules:[x1,t],parameters:{depthWriteEnabled:!1}})}destroy(){this.model.destroy()}prepare(e){let{commandEncoder:t,bindings:n,textureScale:r,uniforms:i}=e;if(this.model.shaderInputs.setProps({textureTransform:{scale:r,flipY:+!!this.flipY}}),this.model.shaderInputs.setProps({[this.shaderPass.name]:this.shaderPass.uniforms||{}}),this.model.shaderInputs.setProps({[this.shaderPass.name]:i||{}}),this.model.setBindings(n||{}),e.replayUniforms)for(let e of this.model._uniformStore.uniformBlocks.values())e.setNeedsRedraw(`graph effect upload`);this.model.predraw(t)}draw(e){this.model.draw(e)}};function e0(e,t,n={}){let r=t.initialPasses?.fragment??[],i=n.allowCompute!==!1&&r0(e,t,n.colorFormat)?t.initialPasses?t.initialPasses.compute:t.compute:void 0;return{compute:i,passes:(t.initialPasses?[...i?[]:r,...t.steps]:i?t.steps.filter(e=>!t.compute.replacedPasses.includes(e.shaderPass.name)):t.steps).flatMap(e=>{let n=t.name+`/`+e.shaderPass.name;return i0(e.shaderPass,n),t0(e.shaderPass,n,e)})}}function t0(e,t,n){let r=e.passes??[];return r.map((i,a)=>({ownerName:t,shaderPass:e,subPass:i,inputs:(a===0?n?.inputs:void 0)??i.inputs,output:(a===r.length-1?n?.output:void 0)??i.output,uniforms:a0(n?.uniforms,i.uniforms)}))}function n0(e){return`steps`in e}function r0(e,t,n=e.preferredColorFormat){let r=t.initialPasses?t.initialPasses.compute:t.compute;if(!r||e.type!==`webgpu`)return!1;let i=Object.values(r.outputs);return i.length===0||i.length>e.limits.maxStorageTexturesPerShaderStage||r.workgroupSize[0]>e.limits.maxComputeWorkgroupSizeX||r.workgroupSize[1]>e.limits.maxComputeWorkgroupSizeY||r.workgroupSize[0]*r.workgroupSize[1]>e.limits.maxComputeInvocationsPerWorkgroup?!1:i.every(r=>{let i=t.renderTargets?.[r];if(!i?.storage)return!1;let a=i.format||n;return e.getTextureFormatCapabilities(a).store})}function i0(e,t){let n=e.renderTargets;if(n&&Object.keys(n).length>0)throw Error(`${t}: FullscreenEffectModule.renderTargets is not supported; use FullscreenEffectPlan.renderTargets instead`)}function a0(e,t){if(e||t)return{...e||{},...t||{}}}function o0(e,t,n,r){return a0(a0(e.getUniformValues()[t.shaderPass.name],t.uniforms),a0(n[t.shaderPass.name],r?.[t.shaderPass.name]))}function s0(e,t){let n=e.scale||[1,1],r=t.scale||[1,1];return n[0]===r[0]&&n[1]===r[1]}function c0(e,t){let n=e.sampler||{},r=t.sampler||{},i=Object.entries(n);return i.length===Object.keys(r).length&&i.every(([e,t])=>r[e]===t)}function l0(e,t,n,r){let i=p0(r,n.scale),{texture:a,framebuffer:o}=u0(e,t,n,i),s,c;if(n.lifetime===`history`){let r=u0(e,`${t}-history`,n,i);s=r.texture,c=r.framebuffer}return{name:t,spec:n,texture:a,framebuffer:o,historyTexture:s,historyFramebuffer:c,historyInitialized:!1,writtenThisFrame:!1}}function u0(e,t,n,r){let i=e.createTexture({id:`${t}-texture`,width:r[0],height:r[1],format:n.format||e.preferredColorFormat,usage:C.SAMPLE|C.RENDER|C.COPY_SRC|C.COPY_DST|(n.storage&&e.type===`webgpu`&&e.getTextureFormatCapabilities(n.format||e.preferredColorFormat).store?C.STORAGE:0),...n.sampler?{sampler:n.sampler}:{}});return{texture:i,framebuffer:e.createFramebuffer({id:`${t}-framebuffer`,width:r[0],height:r[1],colorAttachments:[i]})}}function d0(e){if(!e.historyTexture)throw Error(`${e.name}: transient render target has no history texture`);return e.historyTexture}function f0(e){if(!e.historyFramebuffer)throw Error(`${e.name}: transient render target has no history framebuffer`);return e.historyFramebuffer}function p0(e,t=[1,1]){return[Math.max(1,Math.round(e[0]*t[0])),Math.max(1,Math.round(e[1]*t[1]))]}function m0(e){let t=e.colorAttachments[0]?.texture;if(!t)throw Error(`FullscreenEffectExecutor: framebuffer is missing a color attachment texture`);return t}function h0(e,t){return t===e.current?e.next:e.current}function g0(e,t){let n=e.width/e.height,r=t.width/t.height;return r>n?[1,r/n]:[n/r,1]}function _0(e,t){if(`configure`in e)return e.configure(t);let{scaleResources:n,variants:r,optionDefaults:i,optionUniforms:a,optionInputs:o,historyClearOptions:s}=e,c=t,l=i,u=e=>c?.[e]??l[e],d=e=>{let t=u(e.option);if(!e.values)return t;let n=String(t);return Object.hasOwn(e.values,n)?e.values[n]:void 0},f=r&&String(u(r.option)),p=r&&f!==void 0&&Object.hasOwn(r.values,f)?r.values[f]:void 0,m={...e,...p},h={...m.resources};if(n){let t=d(n)??(n.fallback&&d(n.fallback))??n.defaultScale;if(typeof t!=`number`||!Number.isFinite(t)||t<=0&&!n.minimum)throw Error(e.name+`: resource scale must be a finite positive number`);for(let e of n.targets){let r=h[e];if(!r?.scale)continue;let i=n.factors?.[e]??1,a=Math.max(t,n.minimum??0)*i;h[e]={...r,scale:[a,a]}}}for(let e of Object.keys(s??{})){let t=s?.[e],n=h[e],r=n?.initialize;if(!t||!r||r===`original`)continue;let i=u(t.option);if(typeof i==`number`&&Number.isFinite(i)){let[,a,o,s]=r.clearColor;h[e]={...n,initialize:{clearColor:[Math.max(i,t.minimum??-1/0),a,o,s]}}}}let g=m.passes.map(e=>{let t=e.kind===`fullscreen`?e.shaderPass.name:e.module.name,n=a?.[t],r=o?.[t];if(!n&&!r)return e;let i={...e.uniforms},s={...e.inputs};for(let[e,t]of Object.entries(n??{})){let n=d(t);n!==void 0&&(i[e]=n)}for(let[e,t]of Object.entries(r??{})){let n=d(t);typeof n==`string`&&(s[e]=n)}return{...e,uniforms:i,...r?{inputs:s}:{}}});return{...m,resources:h,passes:g}}function v0(e){return{name:e.name,renderTargets:e.resources,initialPasses:e.initialPasses&&{...e.initialPasses,fragment:e.initialPasses.fragment.map(y0)},steps:e.passes.map(y0)}}function y0(e){if(e.kind===`fullscreen`)return e;let{kind:t,module:n,...r}=e;return{...r,shaderPass:{...n,passes:[{action:t}]}}}var b0=class{device;#e;constructor(e,{effects:t,...n}){this.device=e,this.#e=new C1(e,{...n,shaderPasses:t.map(e=>{if(!(`effect`in e))return v0(`optionDefaults`in e?_0(e):e);let{effect:t}=e;return`configure`in t&&t.configure||`optionDefaults`in t?v0(_0(t,e.options)):v0(t)}),occurrences:t.map(e=>`effect`in e?{bindings:{...e.bindings},uniforms:{...e.uniforms}}:void 0)})}destroy(){this.#e.destroy()}resize(e){this.#e.resize(e)}resetHistory(){this.#e.resetHistory()}setColorSampler(e){let{current:t,next:n}=this.#e.swapFramebuffers;t.colorAttachments[0].texture.setSampler(e),n.colorAttachments[0].texture.setSampler(e)}get shaderInputs(){return this.#e.shaderInputs}renderToTexture(e){return this.render(e)}renderToScreen(e){return this.render({...e,target:null})}encodeToTexture(e,t){return this.render({...t,commandEncoder:e})}encodeToScreen(e,t){return this.render({...t,commandEncoder:e,target:null})}render({target:e,commandEncoder:t=this.device.commandEncoder,...n}){if(e&&e.device!==this.device)throw Error(`EffectRenderer target must belong to the renderer device`);let r=this.#e.encodeToTexture(t,n);return e===void 0?r:r?(this.#e.drawOutput(t,r,e),!0):!1}},x0=`layout(std140) uniform layerUniforms {
  uniform float opacity;
} layer;
`,S0={name:`layer`,source:`struct LayerUniforms {
  opacity: f32,
};

@group(0) @binding(auto)
var<uniform> layer: LayerUniforms;
`,vs:x0,fs:x0,getUniforms:e=>({opacity:e.opacity**(1/2.2)}),uniformTypes:{opacity:`f32`}},C0={name:`color`,dependencies:[],source:`

@must_use
fn deckgl_premultiplied_alpha(fragColor: vec4<f32>) -> vec4<f32> {
    return vec4(fragColor.rgb * fragColor.a, fragColor.a); 
};
`,getUniforms:e=>({})},w0=`#define SMOOTH_EDGE_RADIUS 0.5`,T0={name:`geometry`,source:`const SMOOTH_EDGE_RADIUS: f32 = 0.5;

struct VertexGeometry {
  position: vec4<f32>,
  worldPosition: vec3<f32>,
  worldPositionAlt: vec3<f32>,
  normal: vec3<f32>,
  uv: vec2<f32>,
  pickingColor: vec3<f32>,
  // Offset in normalized device coordinates, multiplied by clip w when applied.
  screenSpaceOffset: vec3<f32>,
};

struct FragmentGeometry {
  uv: vec2<f32>,
};

var<private> fragmentGeometry: FragmentGeometry;

fn smoothedge(edge: f32, x: f32) -> f32 {
  return smoothstep(edge - SMOOTH_EDGE_RADIUS, edge + SMOOTH_EDGE_RADIUS, x);
}
`,vs:`${w0}

struct VertexGeometry {
  vec4 position;
  vec3 worldPosition;
  vec3 worldPositionAlt;
  vec3 normal;
  vec2 uv;
  vec3 pickingColor;
  // Offset in normalized device coordinates, multiplied by clip w when applied.
  vec3 screenSpaceOffset;
} geometry = VertexGeometry(
  vec4(0.0, 0.0, 1.0, 0.0),
  vec3(0.0),
  vec3(0.0),
  vec3(0.0),
  vec2(0.0),
  vec3(0.0),
  vec3(0.0)
);
`,fs:`${w0}

struct FragmentGeometry {
  vec2 uv;
};
FragmentGeometry geometry;

float smoothedge(float edge, float x) {
  return smoothstep(edge - SMOOTH_EDGE_RADIUS, edge + SMOOTH_EDGE_RADIUS, x);
}
`},E0={IDENTITY:0,GEODETIC:1,PROJECTED:2,GEOCENTRIC:3},F={IDENTITY:0,WEB_MERCATOR:1,GLOBE:2,CUSTOM_GEOSPATIAL:3,WEB_MERCATOR_AUTO_OFFSET:4,METER_OFFSETS:5,GLOBE_METER_OFFSETS:6,GEODETIC_OFFSETS:7};function I(e,t){if(!e)throw Error(t||`deck.gl: assertion failed.`)}var ev=class{constructor(e){let{compare:t,extract:n,required:r}=e;this._propsToCompare=t,this._propsToExtract=n||t,this._requiredProps=r}arePropsEqual(e,t){for(let n of this._propsToCompare)if(!(n in e)||!(n in t)||!f(e[n],t[n]))return!1;return!0}initializeProps(e,t){let n={},r={};for(let i of this._propsToExtract)(i in e||i in t)&&(n[i]=e[i],r[i]=t[i]);return this._checkRequiredProps(n),this._checkRequiredProps(r),{start:n,end:r}}getDuration(e,t){return t.transitionDuration}_checkRequiredProps(e){this._requiredProps&&this._requiredProps.forEach(t=>{let n=e[t];I(Number.isFinite(n)||Array.isArray(n),`${t} is required for transition`)})}};function tv(e,t){let n=sf([],t,e);return function(e,t,n){return e[0]=t[0]*n,e[1]=t[1]*n,e[2]=t[2]*n,e[3]=t[3]*n,e}(n,n,1/n[3]),n}function nv(e,t,n){return n*t+(1-n)*e}function rv(e,t,n){return e<t?t:e>n?n:e}var iv=Math.log2||function(e){return Math.log(e)*Math.LOG2E};function av(e,t){if(!e)throw Error(t||`@math.gl/geospatial/web-mercator: assertion failed.`)}var ov=Math.PI,sv=ov/4,cv=ov/180,lv=180/ov,uv=512,dv=4003e4,fv=85.051129,pv=1.5;function mv(e){return 2**e}function hv(e){let[t,n]=e;av(Number.isFinite(t)),av(Number.isFinite(n)&&n>=-90&&n<=90,`invalid latitude`);let r=t*cv,i=n*cv;return[uv*(r+ov)/(2*ov),uv*(ov+Math.log(Math.tan(sv+i*.5)))/(2*ov)]}function gv(e){let[t,n]=e,r=t/uv*(2*ov)-ov,i=2*(Math.atan(Math.exp(n/uv*(2*ov)-ov))-sv);return[r*lv,i*lv]}function _v(e){let t=Math.cos(e*cv);return uv/dv/t}function vv(e){let{latitude:t,longitude:n,highPrecision:r=!1}=e;av(Number.isFinite(t)&&Number.isFinite(n));let i=uv,a=Math.cos(t*cv),o=i/360,s=o/a,c=i/dv/a,l={unitsPerMeter:[c,c,c],metersPerUnit:[1/c,1/c,1/c],unitsPerDegree:[o,s,c],degreesPerUnit:[1/o,1/s,1/c]};if(r){let e=cv*Math.tan(t*cv)/a,n=o*e/2,r=i/dv*e,u=r/s*c;l.unitsPerDegree2=[0,n,r],l.unitsPerMeter2=[u,0,u]}return l}function yv(e,t){let[n,r,i]=e,[a,o,s]=t,{unitsPerMeter:c,unitsPerMeter2:l}=vv({longitude:n,latitude:r,highPrecision:!0}),u=hv(e);u[0]+=a*(c[0]+l[0]*o),u[1]+=o*(c[1]+l[1]*o);let d=gv(u),f=(i||0)+(s||0);return Number.isFinite(i)||Number.isFinite(s)?[d[0],d[1],f]:d}function bv(e){return 2*Math.atan(.5/e)*lv}function xv(e){return .5/Math.tan(.5*e*cv)}function Sv(e,t){let[n,r,i=0]=e;return av(Number.isFinite(n)&&Number.isFinite(r)&&Number.isFinite(i)),tv(t,[n,r,i,1])}function Cv(e,t,n=0){let[r,i,a]=e;if(av(Number.isFinite(r)&&Number.isFinite(i),`invalid pixel coordinate`),Number.isFinite(a))return tv(t,[r,i,a,1]);let o=tv(t,[r,i,0,1]),s=tv(t,[r,i,1,1]),c=o[2],l=s[2];return dd([],o,s,c===l?0:((n||0)-c)/(l-c))}function wv(e=0){return typeof e==`number`?{top:e,bottom:e,left:e,right:e}:(av(Number.isFinite(e.top)&&Number.isFinite(e.bottom)&&Number.isFinite(e.left)&&Number.isFinite(e.right)),e)}var Tv=Math.PI/180;function Ev(e,t=0){let{width:n,height:r,unproject:i}=e,a={targetZ:t},o=i([0,r],a),s=i([n,r],a),c,l;return(e.fovy?.5*e.fovy*Tv:Math.atan(.5/e.altitude))>(90-e.pitch)*Tv-.01?(c=ey(e,0,t),l=ey(e,n,t)):(c=i([0,0],a),l=i([n,0],a)),[o,s,l,c]}function ey(e,t,n){let{pixelUnprojectionMatrix:r}=e,i=tv(r,[t,0,1,1]),a=tv(r,[t,e.height,1,1]),o=gv(dd([],i,a,(n*e.distanceScales.unitsPerMeter[2]-i[2])/(a[2]-i[2])));return o.push(n),o}var ty=.01,ny=[`longitude`,`latitude`,`zoom`],ry={curve:1.414,speed:1.2};function iy(e,t,n){n=Object.assign({},ry,n);let r=n.curve,i=e.zoom,a=[e.longitude,e.latitude],o=mv(i),s=t.zoom,c=[t.longitude,t.latitude],l=mv(s-i),u=hv(a),d=pd([],hv(c),u),f=Math.max(e.width,e.height),p=f/l,m=function(e){let t=e[0],n=e[1];return Math.sqrt(t*t+n*n)}(d)*o,h=Math.max(m,ty),g=r*r,_=(p*p-f*f+g*g*h*h)/(2*f*g*h),v=(p*p-f*f-g*g*h*h)/(2*p*g*h),y=Math.log(Math.sqrt(_*_+1)-_),b=Math.log(Math.sqrt(v*v+1)-v);return{startZoom:i,startCenterXY:u,uDelta:d,w0:f,u1:m,S:(b-y)/r,rho:r,rho2:g,r0:y,r1:b}}var ay=Math.PI/180,oy=6370972,sy=[1,1,1],cy={proj:`geocent`,R:String(oy),datum:`none`},ly=a.create({semiMajorAxis:oy,semiMinorAxis:oy,eccentricitySquared:0,parameters:cy});function uy(e){return((t,n)=>{let r=e(Array.from(t));if(!n)return r;for(let e=0;e<r.length;e++)n[e]=r[e];return n})}var dy={signature:`+proj=geocent +R=${oy} +datum=none`,coordinateFrame:`geocentric`,projection:`geocent`,parameters:cy,ellipsoid:{semiMajorAxis:oy,semiMinorAxis:oy},axis:`enu`,xUnit:{name:`meters`,metersPerUnit:1},yUnit:{name:`meters`,metersPerUnit:1},zUnit:{name:`meters`,metersPerUnit:1},lossy:!1,renderingBounds:[[-6370972,-6370972,-6370972],[oy,oy,oy]],renderingScale:sy,getRenderingScale:()=>sy,converter:{WGS84:{from:uy(e=>{let t=ly.forward3D([e[0]*ay,e[1]*ay,e[2]??0]);return[e[0],e[1],e[2]]=t,e}),to:uy(e=>{let t=ly.inverse3D([e[0],e[1],e[2]]);return e[0]=t[0]/ay,e[1]=t[1]/ay,e[2]=t[2],e}),normalize:uy(e=>{let t=e[0];return e[0]=Math.abs(t)<=180?t:((t+180)%360+360)%360-180,e[1]=Math.max(-90,Math.min(90,e[1])),e})}}};1/(1-Math.exp(-5));var fy=512,py=vv({longitude:0,latitude:0}).metersPerUnit[0],my=py*fy/(2*Math.PI);function hy(e,t,n=!1){let r=vv({longitude:e,latitude:t,highPrecision:n});return{unitsPerMeter:r.unitsPerMeter,metersPerUnit:r.metersPerUnit,unitsPerWorldUnit:r.unitsPerDegree,unitsPerMeter2:r.unitsPerMeter2||[0,0,0],unitsPerWorldUnit2:r.unitsPerDegree2||[0,0,0]}}function gy(e){return((t,n)=>{let r=e(Array.from(t));if(!n)return r;for(let e=0;e<r.length;e++)n[e]=r[e];return n})}var _y=e=>{let[t,n]=gv([e[0],fy-e[1]]),{metersPerUnit:r}=vv({longitude:t,latitude:n});return[r[0],r[1],1]},vy={signature:`OSMTile512`,coordinateFrame:`projected`,projection:`merc`,parameters:{proj:`merc`},ellipsoid:{semiMajorAxis:my,semiMinorAxis:my},axis:`esu`,xUnit:{name:`tile units`,metersPerUnit:py},yUnit:{name:`tile units`,metersPerUnit:py},zUnit:{name:`meters`,metersPerUnit:1},lossy:!1,renderingBounds:[[0,0,0],[fy,fy,0]],renderingScale:_y,getRenderingScale:_y,converter:{WGS84:{from:gy(e=>{let[t,n]=hv(e);return e[0]=t,e[1]=fy-n,e}),to:gy(e=>{let[t,n]=gv([e[0],fy-e[1]]);return e[0]=t,e[1]=n,e}),normalize:gy(e=>{let t=e[0];return e[0]=Math.abs(t)<=180?t:((t+180)%360+360)%360-180,e[1]=Math.max(-fv,Math.min(fv,e[1])),e})}}},yy=((e,t)=>{if(!t)return Array.from(e);for(let n=0;n<e.length;n++)t[n]=e[n];return t}),by={signature:`WGS84`,projection:`longlat`,parameters:{proj:`longlat`,datum:`WGS84`},coordinateFrame:`geographic`,ellipsoid:{semiMajorAxis:6378137,semiMinorAxis:6356752.314245179},axis:`enu`,xUnit:{name:`degrees`,degreesPerUnit:1},yUnit:{name:`degrees`,degreesPerUnit:1},zUnit:{name:`meters`,metersPerUnit:1},lossy:!1,renderingBounds:[[-180,-90,0],[180,90,0]],renderingScale:()=>null,getRenderingScale:()=>null,converter:{WGS84:{from:yy,to:yy,normalize:yy}}},xy=new Map([[by.signature,by],[dy.signature,dy],[vy.signature,vy]]);function Sy(e,t){return e===t||(typeof e==`string`?e:JSON.stringify(e))===(typeof t==`string`?t:JSON.stringify(t))}function Cy(e){let t=e;switch(typeof e==`string`?e.toLowerCase():null){case`lnglat`:case`longlat`:case`wgs84`:case`epsg:4326`:case`epsg:4979`:case`lnglat-offsets`:return by;case`globe`:return dy;case`cartesian`:case`meter-offsets`:return null;case`epsg:4328`:t=`EPSG:4978`}let n=typeof t==`string`?t:JSON.stringify(t),r=xy.get(n);if(r)return r;let i=o.getCRS(t).then(e=>(xy.set(n,e),xy.set(e.signature,e),e),e=>{throw xy.get(n)===i&&xy.delete(n),e});return xy.set(n,i),i}function wy(e,t,n){if(!t)return!0;switch(e){case F.CUSTOM_GEOSPATIAL:return t.signature===n?.signature;case F.WEB_MERCATOR:case F.WEB_MERCATOR_AUTO_OFFSET:case F.GLOBE:case F.IDENTITY:return t.signature===`WGS84`;default:return!1}}function Ty(e,t){if(typeof(e??=`default`)!=`string`&&typeof e!=`object`)throw Error(`Invalid coordinateSystem: ${e}`);let n=e;if(e==="default"&&(n=t.isGeospatial?`WGS84`:`cartesian`),n===t.crs?.signature)return t.crs;let r=Cy(n);if(r instanceof Promise)throw Error(`Coordinate system not loaded: ${e}`);return r}function Ey(e,t,n=Ty(e,t)){switch(e){case`cartesian`:case`meter-offsets`:return{coordinateSystem:e,preprojected:!1}}let r=!wy(t.projectionMode,n,t.crs);if(r)return t.projectionMode===F.CUSTOM_GEOSPATIAL?{coordinateSystem:`cartesian`,preprojected:r}:{coordinateSystem:`lnglat`,preprojected:r};switch(e){case`default`:return{coordinateSystem:n?`lnglat`:`cartesian`,preprojected:r};case`lnglat-offsets`:return{coordinateSystem:e,preprojected:r}}return n?.signature===`WGS84`?{coordinateSystem:`lnglat`,preprojected:r}:{coordinateSystem:`cartesian`,preprojected:r}}function e2(e,t){if(e===t)return!0;if(Array.isArray(e)){let n=e.length;if(!t||t.length!==n)return!1;for(let r=0;r<n;r++)if(e[r]!==t[r])return!1;return!0}return!1}function t2(e){let t={},n;return r=>{for(let i in r)if(!e2(r[i],t[i])){n=e(r),t=r;break}return n}}var n2=[0,0,0,0],r2=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,0],i2=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],a2=[0,0,0],o2=t2(function({viewport:e,devicePixelRatio:t,coordinateSystem:n,coordinateOrigin:r}){let{projectionCenter:i,viewProjectionMatrix:a,originCommon:o,cameraPosCommon:s,shaderCoordinateOrigin:c,geospatialOrigin:l}=function(e,t,n){let{viewMatrixUncentered:r,projectionMatrix:i}=e,{viewMatrix:a,viewProjectionMatrix:o}=e,s=n2,c=n2,l=e.cameraPosition,{geospatialOrigin:u,shaderCoordinateOrigin:d,commonOrigin:f,offsetMode:p}=s2(e,t,n);return p&&(c=f||e.projectPosition(u||d),l=[l[0]-c[0],l[1]-c[1],l[2]-c[2]],c[3]=1,s=sf([],c,o),a=r||a,o=Cd([],i,a),o=Cd([],o,r2)),{viewMatrix:a,viewProjectionMatrix:o,projectionCenter:s,originCommon:c,cameraPosCommon:l,shaderCoordinateOrigin:d,geospatialOrigin:u}}(e,n,r),u=e.getDistanceScales(),d=[e.width*t,e.height*t],f=sf([],[0,0,-e.focalDistance,1],e.projectionMatrix)[3]||1,p={coordinateFrame:function(e,t){switch(e){case`lnglat`:case`lnglat-offsets`:return E0.GEODETIC;case`meter-offsets`:return E0.IDENTITY;case`cartesian`:switch(t.crs?.coordinateFrame){case`geographic`:return E0.GEODETIC;case`geocentric`:return E0.GEOCENTRIC;case`projected`:return E0.PROJECTED;default:return E0.IDENTITY}default:throw Error(`Invalid coordinateSystem: ${e}`)}}(n,e),projectionMode:function(e,t){switch(t){case`meter-offsets`:switch(e){case F.GLOBE:return F.GLOBE_METER_OFFSETS;case F.WEB_MERCATOR:case F.WEB_MERCATOR_AUTO_OFFSET:case F.CUSTOM_GEOSPATIAL:return F.METER_OFFSETS}break;case`lnglat-offsets`:switch(e){case F.WEB_MERCATOR:case F.WEB_MERCATOR_AUTO_OFFSET:return F.GEODETIC_OFFSETS}}return e}(e.projectionMode,n),coordinateOrigin:c,commonOrigin:o.slice(0,3),center:i,sizeScaleSize:1,sizeScaleTransform:[1,1,0,0],viewportSize:d,devicePixelRatio:t,focalDistance:f,commonUnitsPerMeter:u.unitsPerMeter,commonUnitsPerWorldUnit:u.unitsPerWorldUnit,commonUnitsPerWorldUnit2:u.unitsPerWorldUnit2,scale:e.scale,wrapLongitude:!1,viewProjectionMatrix:a,modelMatrix:i2,cameraPosition:s};if(l){let t=e.projectionMode===F.CUSTOM_GEOSPATIAL?e.crs.converter.WGS84.from(l):l,r=e.getDistanceScales(t);switch(n){case`meter-offsets`:p.commonUnitsPerWorldUnit=r.unitsPerMeter,p.commonUnitsPerWorldUnit2=r.unitsPerMeter2,e.projectionMode===F.CUSTOM_GEOSPATIAL&&(p.commonUnitsPerMeter=r.unitsPerMeter);break;case`lnglat`:case`lnglat-offsets`:p.commonUnitsPerMeter=r.unitsPerMeter,p.commonUnitsPerWorldUnit=r.unitsPerWorldUnit,p.commonUnitsPerWorldUnit2=r.unitsPerWorldUnit2;break;case`cartesian`:p.commonUnitsPerWorldUnit=[1,1,r.unitsPerMeter[2]],p.commonUnitsPerWorldUnit2=[0,0,r.unitsPerMeter2[2]]}}if(e.projectionMode===F.GLOBE&&n===`meter-offsets`){let e=r[0]*Math.PI/180,t=r[1]*Math.PI/180,n=Math.cos(t),i=((r[2]||0)/6370972+1)*256;p.commonOrigin=[Math.sin(e)*n*i,-Math.cos(e)*n*i,Math.sin(t)*i]}return p});function s2(e,t,n=a2,r){n.length<3&&(n=[n[0],n[1],0]);let i=n,a,o=Ey(t,e,r);t=o.coordinateSystem,o.preprojected&&(n=a2);let s,c=!0;switch(t){case`lnglat-offsets`:case`meter-offsets`:s=n;break;default:s=e.isGeospatial?[Math.fround(e.longitude),Math.fround(e.latitude),0]:null}switch(e.projectionMode){case F.WEB_MERCATOR:switch(t){case`lnglat`:s=[0,0,0],c=!1;break;case`cartesian`:c=!1,s=e.unprojectPosition([Math.fround(e.center[0]),Math.fround(e.center[1]),0])}break;case F.WEB_MERCATOR_AUTO_OFFSET:switch(t){case`lnglat`:i=s;break;case`cartesian`:i=[Math.fround(e.center[0]),Math.fround(e.center[1]),0],s=e.unprojectPosition(i),i[0]-=n[0],i[1]-=n[1],i[2]-=n[2]}break;case F.IDENTITY:i=e.position.map(Math.fround),i[2]=i[2]||0;break;case F.CUSTOM_GEOSPATIAL:{if(t===`meter-offsets`){i=a2,a=e.projectPosition(n);break}s=null;let r=e.distanceScales.unitsPerWorldUnit;i=e.center.map((e,t)=>Math.fround(e/r[t]-n[t])),a=i.map((e,t)=>(e+n[t])*r[t]);break}case F.GLOBE:c=!1,s=null;break;default:c=!1}return{geospatialOrigin:s,shaderCoordinateOrigin:i,commonOrigin:a,offsetMode:c}}function c2({viewport:e,devicePixelRatio:t=1,modelMatrix:n=null,coordinateSystem:r=`default`,coordinateOrigin:i=a2,autoWrapLongitude:a=!1,sourceCrs:o}){let s=Ey(r,e,o);if((r=s.coordinateSystem)===`lnglat-offsets`&&e.projectionMode===F.GLOBE&&(r=`lnglat`),!s.preprojected&&r===`lnglat`&&i.some(e=>e!==0)){let e=Array.from(n||i2);e[12]+=i[0],e[13]+=i[1],e[14]+=i[2]||0,n=e,i=a2}s.preprojected&&(i=a2,n=null,a=!1);let c=o2({viewport:e,devicePixelRatio:t,coordinateSystem:r,coordinateOrigin:i});return c.wrapLongitude=a,c.modelMatrix=n||i2,c}var L;{let e=L||={};e[e.Start=1]=`Start`,e[e.Move=2]=`Move`,e[e.End=4]=`End`,e[e.Cancel=8]=`Cancel`}var R;{let e=R||={};e[e.None=0]=`None`,e[e.Left=1]=`Left`,e[e.Right=2]=`Right`,e[e.Up=4]=`Up`,e[e.Down=8]=`Down`,e[e.Horizontal=3]=`Horizontal`,e[e.Vertical=12]=`Vertical`,e[e.All=15]=`All`}var z;{let e=z||={};e[e.Possible=1]=`Possible`,e[e.Began=2]=`Began`,e[e.Changed=4]=`Changed`,e[e.Ended=8]=`Ended`,e[e.Recognized=8]=`Recognized`,e[e.Cancelled=16]=`Cancelled`,e[e.Failed=32]=`Failed`}var l2=`auto`,u2=`manipulation`,d2=`none`,f2=`pan-x`,p2=`pan-y`,m2=class{constructor(e,t){this.actions=``,this.manager=e,this.set(t)}set(e){e===`compute`&&(e=this.compute()),this.manager.element&&(this.manager.element.style.touchAction=e,this.actions=e)}update(){this.set(this.manager.options.touchAction)}compute(){let e=[];for(let t of this.manager.recognizers)t.options.enable&&(e=e.concat(t.getTouchAction()));return function(e){if(e.includes(`none`))return d2;let t=e.includes(f2),n=e.includes(p2);return t&&n?d2:t||n?t?f2:p2:e.includes(`manipulation`)?u2:l2}(e.join(` `))}};function h2(e){return e.trim().split(/\s+/g)}function g2(e,t,n){if(e)for(let r of h2(t))e.addEventListener(r,n,!1)}function _2(e,t,n){if(e)for(let r of h2(t))e.removeEventListener(r,n,!1)}function v2(e){return(e.ownerDocument||e).defaultView}function y2(e){let t=e.length;if(t===1)return{x:Math.round(e[0].clientX),y:Math.round(e[0].clientY)};let n=0,r=0,i=0;for(;i<t;)n+=e[i].clientX,r+=e[i].clientY,i++;return{x:Math.round(n/t),y:Math.round(r/t)}}function b2(e){let t=[],n=0;for(;n<e.pointers.length;)t[n]={clientX:Math.round(e.pointers[n].clientX),clientY:Math.round(e.pointers[n].clientY)},n++;return{timeStamp:Date.now(),pointers:t,center:y2(t),deltaX:e.deltaX,deltaY:e.deltaY}}function x2(e,t){let n=t.x-e.x,r=t.y-e.y;return Math.sqrt(n*n+r*r)}function S2(e,t){let n=t.clientX-e.clientX,r=t.clientY-e.clientY;return Math.sqrt(n*n+r*r)}function C2(e,t){let n=t.clientX-e.clientX,r=t.clientY-e.clientY;return Math.atan2(r,n)*180/Math.PI}function w2(e,t){return e===t?R.None:Math.abs(e)>=Math.abs(t)?e<0?R.Left:R.Right:t<0?R.Up:R.Down}function T2(e,t,n){return{x:t/e||0,y:n/e||0}}function E2(e,t){return`pointerId`in e?e.pointerId:t}function e4(e,t){e.movementOrigin=new Map(t.map((e,t)=>[E2(e,t),{clientX:e.clientX,clientY:e.clientY}])),e.firstMovementTime=void 0}var t4=class{constructor(e){this.evEl=``,this.evWin=``,this.evTarget=``,this.domHandler=e=>{this.manager.options.enable&&this.handler(e)},this.manager=e,this.element=e.element,this.target=e.options.inputTarget||e.element}callback(e,t){{let n=this.manager,r=t.pointers.length,i=t.changedPointers.length,a=e&L.Start&&r-i===0,o=e&(L.End|L.Cancel)&&r-i===0;t.isFirst=!!a,t.isFinal=!!o,a&&(n.session={}),t.eventType=e;let s=function(e,t){let{session:n}=e,{pointers:r}=t,{length:i}=r;n.firstInput||=b2(t),i>1&&!n.firstMultiple?n.firstMultiple=b2(t):i===1&&(n.firstMultiple=!1);let{firstInput:a,firstMultiple:o}=n,s=o?o.center:a.center,c=t.center=y2(r);t.timeStamp=Date.now(),t.deltaTime=t.timeStamp-a.timeStamp,function(e,t){let n=t.pointers.map(E2);if(e.movementOrigin?.size===n.length&&n.every(t=>e.movementOrigin.has(t))||e4(e,t.pointers),t.distancePerPointer=t.pointers.map((t,r)=>S2(e.movementOrigin.get(n[r]),t)),t.eventType&L.Move&&t.distancePerPointer.some(e=>e>0)&&(e.firstMovementTime??=t.timeStamp),t.movementDeltaTime=e.firstMovementTime===void 0?0:t.timeStamp-e.firstMovementTime,t.eventType&(L.End|L.Cancel)){let r=t.changedPointers.map(e=>E2(e,t.pointers.indexOf(e)));e4(e,t.pointers.filter((e,t)=>!r.includes(n[t])))}}(n,t),t.angle=function(e,t){let n=t.x-e.x,r=t.y-e.y;return Math.atan2(r,n)*180/Math.PI}(s,c),t.distance=x2(s,c);let{deltaX:l,deltaY:u}=function(e,t){let n=t.center,r=e.offsetDelta,i=e.prevDelta,a=e.prevInput;return(t.eventType===L.Start||a?.eventType===L.End)&&(i=e.prevDelta={x:a?.deltaX||0,y:a?.deltaY||0},r=e.offsetDelta={x:n.x,y:n.y}),{deltaX:i.x+(n.x-r.x),deltaY:i.y+(n.y-r.y)}}(n,t);t.deltaX=l,t.deltaY=u,t.offsetDirection=w2(t.deltaX,t.deltaY);let d=T2(t.deltaTime,t.deltaX,t.deltaY);t.overallVelocityX=d.x,t.overallVelocityY=d.y,t.overallVelocity=Math.abs(d.x)>Math.abs(d.y)?d.x:d.y,t.scale=o?function(e,t){return S2(t[0],t[1])/S2(e[0],e[1])}(o.pointers,r):1,t.rotation=o?function(e,t){return C2(t[1],t[0])-C2(e[1],e[0])}(o.pointers,r):0,t.maxPointers=n.prevInput?t.pointers.length>n.prevInput.maxPointers?t.pointers.length:n.prevInput.maxPointers:t.pointers.length;let f=e.element;return function(e,t){let n=e;for(;n;){if(n===t)return!0;n=n.parentNode}return!1}(t.srcEvent.target,f)&&(f=t.srcEvent.target),t.target=f,function(e,t){let n=e.lastInterval||t,r=t.timeStamp-n.timeStamp,i,a,o,s;if(t.eventType!==L.Cancel&&(r>25||n.velocity===void 0)){let c=t.deltaX-n.deltaX,l=t.deltaY-n.deltaY,u=T2(r,c,l);a=u.x,o=u.y,i=Math.abs(u.x)>Math.abs(u.y)?u.x:u.y,s=w2(c,l),e.lastInterval=t}else i=n.velocity,a=n.velocityX,o=n.velocityY,s=n.direction;t.velocity=i,t.velocityX=a,t.velocityY=o,t.direction=s}(n,t),t}(n,t);n.emit(`hammer.input`,s),n.recognize(s),n.session.prevInput=s}}init(){g2(this.element,this.evEl,this.domHandler),g2(this.target,this.evTarget,this.domHandler),g2(v2(this.element),this.evWin,this.domHandler)}destroy(){_2(this.element,this.evEl,this.domHandler),_2(this.target,this.evTarget,this.domHandler),_2(v2(this.element),this.evWin,this.domHandler)}},n4={pointerdown:L.Start,pointermove:L.Move,pointerup:L.End,pointercancel:L.Cancel,pointerout:L.Cancel},r4=`pointerdown`,i4=`pointermove pointerup pointercancel`,a4=class extends t4{constructor(e){super(e),this.evEl=r4,this.evWin=i4,this.store=this.manager.session.pointerEvents=[],this.init()}handler(e){let{store:t}=this,n=!1,r=n4[e.type],i=e.pointerType,a=i===`touch`,o=t.findIndex(t=>t.pointerId===e.pointerId);r&L.Start&&(e.buttons||a)?o<0&&(t.push(e),o=t.length-1):r&(L.End|L.Cancel)&&(n=!0),o<0||(t[o]=e,this.callback(r,{pointers:t,changedPointers:[e],eventType:r,pointerType:i,srcEvent:e}),n&&t.splice(o,1))}},o4=[``,`webkit`,`Moz`,`MS`,`ms`,`o`];function s4(e,t){let n=t[0].toUpperCase()+t.slice(1);for(let r of o4){let i=r?r+n:t;if(i in e)return i}}var c4=1,l4=2,u4={touchAction:`compute`,enable:!0,inputTarget:null,cssProps:{userSelect:`none`,userDrag:`none`,touchCallout:`none`,tapHighlightColor:`rgba(0,0,0,0)`}},d4=class{constructor(e,t){this.options={...u4,...t,cssProps:{...u4.cssProps,...t.cssProps},inputTarget:t.inputTarget||e},this.handlers={},this.session={},this.recognizers=[],this.oldCssProps={},this.element=e,this.input=new a4(this),this.touchAction=new m2(this,this.options.touchAction),this.toggleCssProps(!0)}set(e){return Object.assign(this.options,e),e.touchAction&&this.touchAction.update(),e.inputTarget&&(this.input.destroy(),this.input.target=e.inputTarget,this.input.init()),this}stop(e){this.session.stopped=e?l4:c4}recognize(e){let{session:t}=this;if(t.stopped)return;this.session.prevented&&e.srcEvent.preventDefault();let n,{recognizers:r}=this,{curRecognizer:i}=t;(!i||i&&i.state&z.Recognized)&&(i=t.curRecognizer=null);let a=0;for(;a<r.length;)n=r[a],t.stopped!==l4&&(!i||n===i||n.canRecognizeWith(i))?n.recognize(e):n.reset(),!i&&n.state&(z.Began|z.Changed|z.Ended)&&(i=t.curRecognizer=n),a++}get(e){let{recognizers:t}=this;for(let n=0;n<t.length;n++)if(t[n].options.event===e)return t[n];return null}add(e){if(Array.isArray(e)){for(let t of e)this.add(t);return this}let t=this.get(e.options.event);return t&&this.remove(t),this.recognizers.push(e),e.manager=this,this.touchAction.update(),e}remove(e){if(Array.isArray(e)){for(let t of e)this.remove(t);return this}let t=typeof e==`string`?this.get(e):e;if(t){let{recognizers:e}=this,n=e.indexOf(t);n!==-1&&(e.splice(n,1),this.touchAction.update())}return this}on(e,t){if(!e||!t)return;let{handlers:n}=this;for(let r of h2(e))n[r]=n[r]||[],n[r].push(t)}off(e,t){if(!e)return;let{handlers:n}=this;for(let r of h2(e))t?n[r]&&n[r].splice(n[r].indexOf(t),1):delete n[r]}emit(e,t){let n=this.handlers[e]&&this.handlers[e].slice();if(!n||!n.length)return;t.type=e,t.preventDefault=function(){t.srcEvent.preventDefault()};let r=0;for(;r<n.length;)n[r](t),r++}destroy(){this.toggleCssProps(!1),this.handlers={},this.session={},this.input.destroy(),this.element=null}toggleCssProps(e){let{element:t}=this;if(t){for(let[n,r]of Object.entries(this.options.cssProps)){let i=s4(t.style,n);e?(this.oldCssProps[i]=t.style[i],t.style[i]=r):t.style[i]=this.oldCssProps[i]||``}e||(this.oldCssProps={})}}},f4=1;function p4(e){return e&z.Cancelled?`cancel`:e&z.Ended?`end`:e&z.Changed?`move`:e&z.Began?`start`:``}var m4=class{constructor(e){this.options=e,this.id=f4++,this.state=z.Possible,this.simultaneous={},this.requireFail=[]}set(e){return Object.assign(this.options,e),this.manager.touchAction.update(),this}recognizeWith(e){if(Array.isArray(e)){for(let t of e)this.recognizeWith(t);return this}let t;if(typeof e==`string`){if(!(t=this.manager.get(e)))throw Error(`Cannot find recognizer ${e}`)}else t=e;let{simultaneous:n}=this;return n[t.id]||(n[t.id]=t,t.recognizeWith(this)),this}dropRecognizeWith(e){if(Array.isArray(e)){for(let t of e)this.dropRecognizeWith(t);return this}let t;return(t=typeof e==`string`?this.manager.get(e):e)&&delete this.simultaneous[t.id],this}requireFailure(e){if(Array.isArray(e)){for(let t of e)this.requireFailure(t);return this}let t;if(typeof e==`string`){if(!(t=this.manager.get(e)))throw Error(`Cannot find recognizer ${e}`)}else t=e;let{requireFail:n}=this;return n.indexOf(t)===-1&&(n.push(t),t.requireFailure(this)),this}dropRequireFailure(e){if(Array.isArray(e)){for(let t of e)this.dropRequireFailure(t);return this}let t;if(t=typeof e==`string`?this.manager.get(e):e){let e=this.requireFail.indexOf(t);e>-1&&this.requireFail.splice(e,1)}return this}hasRequireFailures(){return!!this.requireFail.find(e=>e.options.enable)}canRecognizeWith(e){return!!this.simultaneous[e.id]}emit(e){if(!e)return;let{state:t}=this;t<z.Ended&&this.manager.emit(this.options.event+p4(t),e),this.manager.emit(this.options.event,e),e.additionalEvent&&this.manager.emit(e.additionalEvent,e),t>=z.Ended&&this.manager.emit(this.options.event+p4(t),e)}tryEmit(e){this.canEmit()?this.emit(e):this.state=z.Failed}canEmit(){let e=0;for(;e<this.requireFail.length;){if(!(this.requireFail[e].state&(z.Failed|z.Possible)))return!1;e++}return!0}recognize(e){let t={...e};this.options.enable?(this.state&(z.Recognized|z.Cancelled|z.Failed)&&(this.state=z.Possible),this.state=this.process(t),this.state&(z.Began|z.Changed|z.Ended|z.Cancelled)&&this.tryEmit(t)):(this.reset(),this.state=z.Failed)}getEventNames(){return[this.options.event]}reset(){}},h4=class extends m4{attrTest(e){let t=this.options.pointers;return t===0||e.pointers.length===t}coherentTest(e){let t=this.options.coherent;return!t?.length||t.some(t=>function(e,t){return(t.distance===void 0||e.distance>=t.distance)&&(t.distancePerPointer===void 0||e.distancePerPointer.length>0&&e.distancePerPointer.every(e=>e>=t.distancePerPointer))&&(t.movementDeltaTime===void 0||e.movementDeltaTime>=t.movementDeltaTime)&&(t.rotation===void 0||function(e){return Math.abs(((e+180)%360+360)%360-180)}(e.rotation)>=t.rotation)&&(t.scale===void 0||Math.abs(e.scale-1)>=t.scale)}(e,t))}process(e){let{state:t}=this,{eventType:n}=e,r=t&(z.Began|z.Changed),i=this.attrTest(e);return r&&(n&L.Cancel||!i)?t|z.Cancelled:r||i?n&L.End?t|z.Ended:t&z.Began?t|z.Changed:z.Began:z.Failed}},g4=[``,`start`,`move`,`end`,`cancel`],_4=class extends m4{constructor(e={}){super({enable:!0,event:`doubleclickdrag`,pointers:1,interval:500,time:350,threshold:28,dragThreshold:1,pixelsPerScale:120,...e}),this._tapStart=null,this._lastTap=null,this._drag=null,this._emittedStart=!1}getTouchAction(){return[u2]}getEventNames(){return g4.map(e=>this.options.event+e)}process(e){let{options:t}=this;return e.pointers.length===t.pointers?e.eventType&L.Start?this._handleStart(e):e.eventType&L.Move?this._handleMove(e):e.eventType&L.Cancel?this._handleEnd(e,!0):e.eventType&L.End?this._handleEnd(e,!1):z.Failed:(this.reset(),z.Failed)}reset(){this._tapStart=null,this._lastTap=null,this._drag=null,this._emittedStart=!1}emit(e){if(e){if(this.state===z.Began){if(!this._drag?.active||this._emittedStart)return;this._emittedStart=!0,this.manager.emit(`${this.options.event}start`,e),this.manager.emit(this.options.event,e)}else if(this.state===z.Changed){if(!this._emittedStart)return;this.manager.emit(`${this.options.event}move`,e),this.manager.emit(this.options.event,e)}else if(this.state===z.Ended){if(!this._emittedStart)return;this.manager.emit(this.options.event,e),this.manager.emit(`${this.options.event}end`,e),this._emittedStart=!1}else if(this.state===z.Cancelled){if(!this._emittedStart)return;this.manager.emit(this.options.event,e),this.manager.emit(`${this.options.event}cancel`,e),this._emittedStart=!1}}}_handleStart(e){let t=this._getPointerId(e);return this._lastTap&&this._isTapMatch(e,this._lastTap)?(this._tapStart=null,this._lastTap=null,this._drag={startCenter:e.center,pointerId:t,active:!1},this._emittedStart=!1,z.Began):(this._tapStart={center:e.center,timeStamp:e.timeStamp,pointerId:t},this._lastTap=null,this._drag=null,this._emittedStart=!1,z.Failed)}_handleMove(e){if(!this._drag||!this._isSamePointer(e,this._drag.pointerId))return z.Failed;let t=this._drag.startCenter.y-e.center.y;return!this._drag.active&&Math.abs(t)<this.options.dragThreshold?z.Began:(this._drag.active=!0,e.scale=2**(t/this.options.pixelsPerScale),this._emittedStart?z.Changed:z.Began)}_handleEnd(e,t){if(this._drag&&this._isSamePointer(e,this._drag.pointerId)){let{active:n,startCenter:r}=this._drag;return this._drag=null,this._tapStart=null,this._lastTap=null,n?(e.scale=2**((r.y-e.center.y)/this.options.pixelsPerScale),t?z.Cancelled:z.Ended):(this._emittedStart=!1,z.Failed)}return!this._tapStart||!this._isSamePointer(e,this._tapStart.pointerId)?t&&this.reset():(this._lastTap=this._isValidTap(e)?{center:e.center,timeStamp:e.timeStamp,pointerId:this._tapStart.pointerId}:null,this._tapStart=null),z.Failed}_isTapMatch(e,t){return e.timeStamp-t.timeStamp<=this.options.interval&&x2(e.center,t.center)<=this.options.threshold}_isValidTap(e){return e.deltaTime<=this.options.time&&e.distance<=this.options.threshold}_getPointerId(e){return`pointerId`in e.srcEvent?e.srcEvent.pointerId:null}_isSamePointer(e,t){return t===null||this._getPointerId(e)===t}},v4=class extends m4{constructor(e={}){super({enable:!0,event:`tap`,pointers:1,taps:1,interval:300,time:250,threshold:9,posThreshold:10,...e}),this.pTime=null,this.pCenter=null,this._timer=null,this._input=null,this.count=0}getTouchAction(){return[u2]}process(e){let{options:t}=this,n=e.pointers.length===t.pointers,r=e.distance<t.threshold,i=e.deltaTime<t.time;if(this.reset(),e.eventType&L.Start&&this.count===0)return this.failTimeout();if(r&&i&&n){if(e.eventType!==L.End)return this.failTimeout();let n=!this.pTime||e.timeStamp-this.pTime<t.interval,r=!this.pCenter||x2(this.pCenter,e.center)<t.posThreshold;if(this.pTime=e.timeStamp,this.pCenter=e.center,!r||!n?this.count=1:this.count+=1,this._input=e,this.count%t.taps===0)return this.hasRequireFailures()?(this._timer=setTimeout(()=>{this.state=z.Recognized,this.tryEmit(this._input)},t.interval),z.Began):z.Recognized}return z.Failed}failTimeout(){return this._timer=setTimeout(()=>{this.state=z.Failed},this.options.interval),z.Failed}reset(){clearTimeout(this._timer)}emit(e){this.state===z.Recognized&&(e.tapCount=this.count,this.manager.emit(this.options.event,e))}},y4=class extends h4{constructor(){super(...arguments),this.wheelSession=null,this.wheelSessionUnsubscribe=null,this.handleWheelSessionEvent=e=>{e.device===`trackpad`&&this.handleTrackpadEvent(e)}}set(e){let{wheelSession:t,...n}=e;return t&&t!==this.wheelSession&&(this.wheelSessionUnsubscribe?.(),this.wheelSessionUnsubscribe=null,this.wheelSession=t),super.set(n),this.updateWheelSessionSubscription(),this}getTrackpadInput(e,t={}){let{srcEvent:n}=e,r=t.deltaX??e.deltaX,i=t.deltaY??e.deltaY,a=w2(r,i),o=Math.sqrt(e.deltaX*e.deltaX+e.deltaY*e.deltaY),s=n;return{pointers:[s,s],changedPointers:[s,s],pointerType:`trackpad`,srcEvent:s,eventType:e.eventType,timeStamp:e.timeStamp,deltaTime:e.deltaTime,center:e.center,deltaX:r,deltaY:i,angle:Math.atan2(i,r)*180/Math.PI,distance:Math.sqrt(r*r+i*i),distancePerPointer:[o,o],movementDeltaTime:e.deltaTime,scale:1,rotation:0,direction:a,offsetDirection:a,velocity:e.velocity,velocityX:e.velocityX,velocityY:e.velocityY,overallVelocity:e.overallVelocity,overallVelocityX:e.overallVelocityX,overallVelocityY:e.overallVelocityY,maxPointers:2,target:n.target||this.manager.element,additionalEvent:``,...t}}updateWheelSessionSubscription(){let e=!!(this.wheelSession&&this.options.enable&&this.options.trackpad&&this.options.pointers===2);e&&!this.wheelSessionUnsubscribe?this.wheelSessionUnsubscribe=this.wheelSession.on(this.handleWheelSessionEvent):!e&&this.wheelSessionUnsubscribe&&(this.wheelSessionUnsubscribe(),this.wheelSessionUnsubscribe=null)}},b4=[``,`start`,`move`,`end`,`cancel`,`up`,`down`,`left`,`right`],x4=class extends y4{constructor(e={}){super({enable:!0,pointers:1,event:`pan`,threshold:10,direction:R.All,trackpad:!1,coherent:[],...e}),this.trackpadGesture=!1,this.pX=null,this.pY=null}getTouchAction(){let{options:{direction:e}}=this,t=[];return e&R.Horizontal&&t.push(p2),e&R.Vertical&&t.push(f2),t}getEventNames(){return b4.map(e=>this.options.event+e)}directionTest(e){let{options:t}=this,n=!0,{distance:r}=e,{direction:i}=e,a=e.deltaX,o=e.deltaY;return i&t.direction||(t.direction&R.Horizontal?(i=a===0?R.None:a<0?R.Left:R.Right,n=a!==this.pX,r=Math.abs(e.deltaX)):(i=o===0?R.None:o<0?R.Up:R.Down,n=o!==this.pY,r=Math.abs(e.deltaY))),e.direction=i,n&&r>t.threshold&&!!(i&t.direction)}attrTest(e){let t=!!(this.state&z.Began),n=!(this.options.coherent?.length&&e.eventType&(L.End|L.Cancel));return super.attrTest(e)&&(t||n&&this.coherentTest(e)&&this.directionTest(e))}emit(e){this.pX=e.deltaX,this.pY=e.deltaY;let t=R[e.direction].toLowerCase();t&&(e.additionalEvent=this.options.event+t),super.emit(e)}handleTrackpadEvent(e){e.isFirst&&(this.trackpadGesture=!e.srcEvent.ctrlKey,!this.trackpadGesture&&this.state&(z.Recognized|z.Cancelled|z.Failed)&&(this.state=z.Possible)),this.trackpadGesture&&(this.recognize(this.getTrackpadInput(e,{deltaX:-e.deltaX,deltaY:-e.deltaY,velocity:-e.velocity,velocityX:-e.velocityX,velocityY:-e.velocityY,overallVelocity:-e.overallVelocity,overallVelocityX:-e.overallVelocityX,overallVelocityY:-e.overallVelocityY})),e.isFinal&&(this.trackpadGesture=!1))}},S4=[``,`start`,`move`,`end`,`cancel`,`in`,`out`],C4=class extends y4{constructor(e={}){super({enable:!0,event:`pinch`,threshold:0,pointers:2,trackpad:!1,coherent:[],...e}),this.trackpadGesture=!1}getTouchAction(){return[d2]}getEventNames(){return S4.map(e=>this.options.event+e)}attrTest(e){let t=!!this.options.coherent?.length,n=!!(this.state&z.Began),r=!(t&&e.eventType&(L.End|L.Cancel));return super.attrTest(e)&&(n||r&&(t?this.coherentTest(e):Math.abs(e.scale-1)>this.options.threshold))}emit(e){if(e.scale!==1){let t=e.scale<1?`in`:`out`;e.additionalEvent=this.options.event+t}super.emit(e)}handleTrackpadEvent(e){e.isFirst&&(this.trackpadGesture=e.srcEvent.ctrlKey,!this.trackpadGesture&&this.state&(z.Recognized|z.Cancelled|z.Failed)&&(this.state=z.Possible)),this.trackpadGesture&&(this.recognize(this.getTrackpadInput(e,{deltaX:0,deltaY:0,velocity:0,velocityX:0,velocityY:0,overallVelocity:0,overallVelocityX:0,overallVelocityY:0,scale:Math.exp(-e.deltaY/100)})),e.isFinal&&(this.trackpadGesture=!1))}},w4=class{constructor(e,t,n){this.element=e,this.callback=t,this.options=n}listen(e,t){t?this.element.addEventListener(e,this.handleEvent,{passive:!1}):this.element.removeEventListener(e,this.handleEvent)}},T4=(typeof navigator<`u`&&navigator.userAgent?navigator.userAgent.toLowerCase():``).indexOf(`firefox`)!==-1,E4=40,e3=.25,t3=class extends w4{constructor(e,t,n){n.enable=n.enable??!1,super(e,t,n),this.handleEvent=e=>{if(!this.options.enable)return;let t=e.deltaY;globalThis.WheelEvent&&(T4&&e.deltaMode===globalThis.WheelEvent.DOM_DELTA_PIXEL&&(t/=globalThis.devicePixelRatio),e.deltaMode===globalThis.WheelEvent.DOM_DELTA_LINE&&(t*=E4)),e.shiftKey&&t&&(t*=e3),this.callback({type:`wheel`,center:{x:e.clientX,y:e.clientY},delta:-t,device:this.options.wheelSession?.device??`unknown`,srcEvent:e,pointerType:`mouse`,target:e.target})},n.enable&&(this.wheelSessionUnsubscribe=this.options.wheelSession?.on(()=>{}),this.listen(`wheel`,!0))}destroy(){this.listen(`wheel`,!1),this.wheelSessionUnsubscribe?.(),this.wheelSessionUnsubscribe=void 0}enableEventType(e,t){e===`wheel`&&this.options.enable!==t&&(this.options.enable=t,t&&!this.wheelSessionUnsubscribe&&(this.wheelSessionUnsubscribe=this.options.wheelSession?.on(()=>{})),this.listen(`wheel`,t),t||(this.wheelSessionUnsubscribe?.(),this.wheelSessionUnsubscribe=void 0))}},n3=4.000244140625,r3=40,i3=0,a3=1,o3=40,s3=40,c3=120,l3={classificationDelay:32,endDelay:80},u3=class{constructor(e,t={}){this.subscriptions=new Map,this.session=null,this.classificationTimer=null,this.endTimer=null,this.pressedControlKeys=new Set,this.listeningForControlKeys=!1,this.handleEvent=e=>{if(!this.hasSubscribers)return`unknown`;let t=function(e,t){let n=e.deltaX,r=e.deltaY;return e.deltaMode===a3&&(n*=r3,r*=r3),{event:e,timeStamp:e.timeStamp,deltaX:n,deltaY:r,isControlKeyDown:t}}(e,this.pressedControlKeys.size>0),n=this.session;if(n&&t.timeStamp-n.lastTimeStamp>=this.options.endDelay){if(this.end(),!this.hasSubscribers)return`unknown`;n=null}n?(this.scheduleEnd(),this.addSample(n,t)):(n=this.startPendingSession(t),this.scheduleEnd());let{device:r}=n;return r===`unknown`&&(r=d3(n.samples,!1))!==`unknown`&&this.begin(n,r),r},this.finishClassification=()=>{if(this.classificationTimer=null,!this.session||this.session.device!==`unknown`)return;let e=this.session,t=d3(e.samples,!0);this.begin(e,t===`unknown`?`mouse`:t)},this.end=()=>{if(!this.session)return;if(this.session.device===`unknown`){let e=this.session,t=d3(e.samples,!0);this.begin(e,t===`unknown`?`mouse`:t)}if(!this.session)return;let e=this.session;this.emit(L.End,e.lastEvent),this.reset()},this.handleKeyDown=e=>{e.key===`Control`&&this.pressedControlKeys.add(e.code||e.key)},this.handleKeyUp=e=>{e.key===`Control`&&(e.code?this.pressedControlKeys.delete(e.code):this.pressedControlKeys.clear())},this.handleWindowBlur=()=>{this.pressedControlKeys.clear()},this.element=e,this.options={...l3,...t},this.element?.addEventListener(`wheel`,this.handleEvent,{passive:!0})}get hasSubscribers(){return this.subscriptions.size>0}get device(){return this.session?.device??`unknown`}on(e){let t={listener:e};return this.subscriptions.set(e,t),this.updateControlKeyEventListeners(),()=>{this.subscriptions.get(e)===t&&this.off(e)}}off(e){this.subscriptions.delete(e),this.updateControlKeyEventListeners(),this.hasSubscribers||this.reset()}cancel(){let e=this.session;e&&e.device!==`unknown`&&this.emit(L.Cancel,e.lastEvent),this.reset()}destroy(){this.cancel(),this.subscriptions.clear(),this.updateControlKeyEventListeners(),this.element?.removeEventListener(`wheel`,this.handleEvent)}startPendingSession(e){let t={samples:[e],device:`unknown`,firstTimeStamp:e.timeStamp,lastTimeStamp:e.timeStamp,totalDeltaX:e.deltaX,totalDeltaY:e.deltaY,velocityX:0,velocityY:0,lastEvent:e.event};return this.session=t,this.classificationTimer=globalThis.setTimeout(this.finishClassification,this.options.classificationDelay),t}addSample(e,t){if(e.samples.push(t),e.lastTimeStamp=t.timeStamp,e.lastEvent=t.event,e.totalDeltaX+=t.deltaX,e.totalDeltaY+=t.deltaY,e.device!==`unknown`){let n=e.samples[e.samples.length-2],r=t.timeStamp-n.timeStamp;e.velocityX=r>0?t.deltaX/r:0,e.velocityY=r>0?t.deltaY/r:0,this.emit(L.Move,t.event,{velocityX:e.velocityX,velocityY:e.velocityY})}}begin(e,t){e.device=t,this.clearClassificationTimer(),this.emit(L.Start,e.samples[0].event);let n=e.lastTimeStamp-e.firstTimeStamp;e.velocityX=n>0?e.totalDeltaX/n:0,e.velocityY=n>0?e.totalDeltaY/n:0,this.emit(L.Move,e.lastEvent,{velocityX:e.velocityX,velocityY:e.velocityY})}scheduleEnd(){this.clearEndTimer(),this.endTimer=globalThis.setTimeout(this.end,this.options.endDelay)}emit(e,t,n){let r=this.session;if(!r||r.device===`unknown`)return;let i=e===L.Start,a=e===L.End||e===L.Cancel,o=i?r.firstTimeStamp:r.lastTimeStamp,s=i?0:Math.max(0,o-r.firstTimeStamp),c=i?0:r.totalDeltaX,l=i?0:r.totalDeltaY,u=s>0?c/s:0,d=s>0?l/s:0,f=i?0:n?.velocityX??r.velocityX,p=i?0:n?.velocityY??r.velocityY,m={eventType:e,device:r.device,srcEvent:t,timeStamp:o,center:{x:t.clientX,y:t.clientY},deltaX:c,deltaY:l,deltaTime:s,velocity:Math.abs(f)>Math.abs(p)?f:p,velocityX:f,velocityY:p,overallVelocity:Math.abs(u)>Math.abs(d)?u:d,overallVelocityX:u,overallVelocityY:d,isFirst:i,isFinal:a};for(let{listener:e}of[...this.subscriptions.values()])e(m)}reset(){this.clearClassificationTimer(),this.clearEndTimer(),this.session=null}clearClassificationTimer(){this.classificationTimer!==null&&(globalThis.clearTimeout(this.classificationTimer),this.classificationTimer=null)}clearEndTimer(){this.endTimer!==null&&(globalThis.clearTimeout(this.endTimer),this.endTimer=null)}updateControlKeyEventListeners(){let e=this.hasSubscribers,t=typeof window<`u`?window:globalThis.document?.defaultView;t&&e!==this.listeningForControlKeys&&(this.listeningForControlKeys=e,e?(t.addEventListener(`keydown`,this.handleKeyDown,!0),t.addEventListener(`keyup`,this.handleKeyUp,!0),t.addEventListener(`blur`,this.handleWindowBlur)):(t.removeEventListener(`keydown`,this.handleKeyDown,!0),t.removeEventListener(`keyup`,this.handleKeyUp,!0),t.removeEventListener(`blur`,this.handleWindowBlur),this.pressedControlKeys.clear()))}};function d3(e,t){return e.some(({event:e,isControlKeyDown:t})=>e.ctrlKey&&!t)?`trackpad`:e.some(({event:e})=>e.deltaMode!==i3)||e.some(f3)||e.every(({event:e})=>{let t=e.wheelDelta;return t!==void 0&&Math.abs(t)%40==0})?`mouse`:e.some(({deltaX:e})=>e!==0)||e.length>1&&function(e){for(let t=0;t<e.length;t++){let n=e[t];if(Math.abs(n.deltaX)>s3||Math.abs(n.deltaY)>s3||t>0&&n.timeStamp-e[t-1].timeStamp>o3)return!1}return!0}(e)?`trackpad`:t?`mouse`:`unknown`}function f3({event:e,deltaX:t,deltaY:n}){if(t!==0||n===0)return!1;let r=Math.abs(n/n3);if(Number.isInteger(r))return!0;let i=e.wheelDelta;return typeof i==`number`&&i!==0&&i%c3===0}var p3=[`mousedown`,`mousemove`,`mouseup`,`mouseover`,`mouseout`,`mouseenter`,`mouseleave`],m3=class extends w4{constructor(e,t,n){super(e,t,{enable:!0,...n}),this.handleEvent=e=>{this.handleOverEvent(e),this.handleOutEvent(e),this.handleEnterEvent(e),this.handleLeaveEvent(e),this.handleMoveEvent(e)},this.pressed=!1;let{enable:r=!1}=this.options;this.enableMoveEvent=r,this.enableLeaveEvent=r,this.enableEnterEvent=r,this.enableOutEvent=r,this.enableOverEvent=r,r&&p3.forEach(e=>this.listen(e,!0))}destroy(){p3.forEach(e=>this.listen(e,!1))}enableEventType(e,t){switch(e){case`pointermove`:this.enableMoveEvent!==t&&(this.enableMoveEvent=t,this.listen(`mousedown`,t),this.listen(`mousemove`,t),this.listen(`mouseup`,t));break;case`pointerover`:this.enableOverEvent!==t&&(this.enableOverEvent=t,this.listen(`mouseover`,t));break;case`pointerout`:this.enableOutEvent!==t&&(this.enableOutEvent=t,this.listen(`mouseout`,t));break;case`pointerenter`:this.enableEnterEvent!==t&&(this.enableEnterEvent=t,this.listen(`mouseenter`,t));break;case`pointerleave`:this.enableLeaveEvent!==t&&(this.enableLeaveEvent=t,this.listen(`mouseleave`,t))}}handleOverEvent(e){this.enableOverEvent&&e.type===`mouseover`&&this._emit(`pointerover`,e)}handleOutEvent(e){this.enableOutEvent&&e.type===`mouseout`&&this._emit(`pointerout`,e)}handleEnterEvent(e){this.enableEnterEvent&&e.type===`mouseenter`&&this._emit(`pointerenter`,e)}handleLeaveEvent(e){this.enableLeaveEvent&&e.type===`mouseleave`&&this._emit(`pointerleave`,e)}handleMoveEvent(e){if(this.enableMoveEvent)switch(e.type){case`mousedown`:e.button>=0&&(this.pressed=!0);break;case`mousemove`:e.buttons===0&&(this.pressed=!1),this.pressed||this._emit(`pointermove`,e);break;case`mouseup`:this.pressed=!1}}_emit(e,t){this.callback({type:e,center:{x:t.clientX,y:t.clientY},srcEvent:t,pointerType:`mouse`,target:t.target})}},h3=[`keydown`,`keyup`],g3=class extends w4{constructor(e,t,n){super(e,t,{enable:!0,tabIndex:0,...n}),this.handleEvent=e=>{let t=e.target||e.srcElement;t.tagName===`INPUT`&&t.type===`text`||t.tagName===`TEXTAREA`||(this.enableDownEvent&&e.type===`keydown`&&this.callback({type:`keydown`,srcEvent:e,key:e.key,target:e.target}),this.enableUpEvent&&e.type===`keyup`&&this.callback({type:`keyup`,srcEvent:e,key:e.key,target:e.target}))};let{enable:r=!1}=this.options;this.enableDownEvent=r,this.enableUpEvent=r,e.tabIndex=this.options.tabIndex,e.style.outline=`none`,r&&h3.forEach(e=>this.listen(e,!0))}destroy(){h3.forEach(e=>this.listen(e,!1))}enableEventType(e,t){e===`keydown`&&this.enableDownEvent!==t&&(this.enableDownEvent=t,this.listen(e,t)),e===`keyup`&&this.enableUpEvent!==t&&(this.enableUpEvent=t,this.listen(e,t))}},_3=class extends w4{constructor(e,t,n){n.enable=n.enable??!1,super(e,t,n),this.handleEvent=e=>{this.options.enable&&this.callback({type:`contextmenu`,center:{x:e.clientX,y:e.clientY},srcEvent:e,pointerType:`mouse`,target:e.target})},n.enable&&this.listen(`contextmenu`,!0)}destroy(){this.listen(`contextmenu`,!1)}enableEventType(e,t){e===`contextmenu`&&this.options.enable!==t&&(this.options.enable=t,this.listen(`contextmenu`,t))}},v3=2,y3={pointerdown:1,pointermove:v3,pointerup:4,mousedown:1,mousemove:v3,mouseup:4},b3=0,x3=1,S3=2,C3=1,w3=2,T3=4,E3={srcElement:`root`,priority:0},e6=class{constructor(e,t){this.handleEvent=e=>{if(this.isEmpty())return;let t=this._normalizeEvent(e),n=e.srcEvent.target;for(;n&&n!==t.rootElement;){if(this._emit(t,n),t.handled)return;n=n.parentNode}this._emit(t,`root`)},this.eventManager=e,this.recognizerName=t,this.handlers=[],this.handlersByElement=new Map,this._active=!1}isEmpty(){return!this._active}add(e,t,n,r=!1,i=!1){let{handlers:a,handlersByElement:o}=this,s={...E3,...n},c=o.get(s.srcElement);c||(c=[],o.set(s.srcElement,c));let l={type:e,handler:t,srcElement:s.srcElement,priority:s.priority};r&&(l.once=!0),i&&(l.passive=!0),a.push(l),this._active=this._active||!l.passive;let u=c.length-1;for(;u>=0&&!(c[u].priority>=l.priority);)u--;c.splice(u+1,0,l)}remove(e,t){let{handlers:n,handlersByElement:r}=this;for(let i=n.length-1;i>=0;i--){let a=n[i];if(a.type===e&&a.handler===t){n.splice(i,1);let e=r.get(a.srcElement);e.splice(e.indexOf(a),1),e.length===0&&r.delete(a.srcElement)}}this._active=n.some(e=>!e.passive)}_emit(e,t){let n=this.handlersByElement.get(t);if(n){let t=!1,r=()=>{e.handled=!0},i=()=>{e.handled=!0,t=!0},a=[];for(let o=0;o<n.length;o++){let{type:s,handler:c,once:l}=n[o];if(c({...e,type:s,stopPropagation:r,stopImmediatePropagation:i}),l&&a.push(n[o]),t)break}for(let e=0;e<a.length;e++){let{type:t,handler:n}=a[e];this.remove(t,n)}}}_normalizeEvent(e){let t=this.eventManager.getElement();return{...e,...function(e){let t=y3[e.srcEvent.type];if(!t)return null;let{buttons:n,button:r}=e.srcEvent,i=!1,a=!1,o=!1;return t===v3?(i=!!(n&C3),a=!!(n&T3),o=!!(n&w3)):(i=r===b3,a=r===x3,o=r===S3),{leftButton:i,middleButton:a,rightButton:o}}(e),...function(e,t){let n=e.center;if(!n)return null;let r=t.getBoundingClientRect(),i=r.width/t.offsetWidth||1,a=r.height/t.offsetHeight||1;return{center:n,offsetCenter:{x:(n.x-r.left-t.clientLeft)/i,y:(n.y-r.top-t.clientTop)/a}}}(e,t),preventDefault:()=>{e.srcEvent.preventDefault()},stopImmediatePropagation:null,stopPropagation:null,handled:!1,rootElement:t}}};function t6(e){if(`recognizer`in e)return e;let t,n=Array.isArray(e)?[...e]:[e];return t=typeof n[0]==`function`?new(n.shift())(n.shift()||{}):n.shift(),{recognizer:t,recognizeWith:typeof n[0]==`string`?[n[0]]:n[0],requireFailure:typeof n[1]==`string`?[n[1]]:n[1]}}var n6=class{constructor(e=null,t={}){if(this._onBasicInput=e=>{this.manager.emit(e.srcEvent.type,e)},this._onOtherEvent=e=>{this.manager.emit(e.type,e)},this.options={recognizers:[],events:{},touchAction:`compute`,tabIndex:0,cssProps:{},...t},this.events=new Map,this.element=e,this.wheelSession=new u3(e),e){this.manager=new d4(e,this.options);for(let e of this.options.recognizers){let{recognizer:t,recognizeWith:n,requireFailure:r}=t6(e);this.manager.add(t),n&&t.recognizeWith(n),r&&t.requireFailure(r)}this.manager.on(`hammer.input`,this._onBasicInput),this.wheelInput=new t3(e,this._onOtherEvent,{enable:!1,wheelSession:this.wheelSession}),this.moveInput=new m3(e,this._onOtherEvent,{enable:!1}),this.keyInput=new g3(e,this._onOtherEvent,{enable:!1,tabIndex:t.tabIndex}),this.contextmenuInput=new _3(e,this._onOtherEvent,{enable:!1}),this.on(this.options.events)}}getElement(){return this.element}destroy(){this.element?(this.wheelInput.destroy(),this.wheelSession.destroy(),this.moveInput.destroy(),this.keyInput.destroy(),this.contextmenuInput.destroy(),this.manager.destroy()):this.wheelSession.destroy()}on(e,t,n){this._addEventHandler(e,t,n,!1)}once(e,t,n){this._addEventHandler(e,t,n,!0)}watch(e,t,n){this._addEventHandler(e,t,n,!1,!0)}off(e,t){this._removeEventHandler(e,t)}emit(e){this.manager?.emit(e.type,e)}_toggleRecognizer(e,t){let{manager:n}=this;if(!n)return;let r=n.get(e);r&&(r.set({enable:t,wheelSession:this.wheelSession}),n.touchAction.update()),this.wheelInput?.enableEventType(e,t),this.moveInput?.enableEventType(e,t),this.keyInput?.enableEventType(e,t),this.contextmenuInput?.enableEventType(e,t)}_addEventHandler(e,t,n,r,i){if(typeof e!=`string`){n=t;for(let[t,a]of Object.entries(e))this._addEventHandler(t,a,n,r,i);return}let{manager:a,events:o}=this;if(!a)return;let s=o.get(e);if(!s){let t=this._getRecognizerName(e)||e;s=new e6(this,t),o.set(e,s),a&&a.on(e,s.handleEvent)}s.add(e,t,n,r,i),s.isEmpty()||this._toggleRecognizer(s.recognizerName,!0)}_removeEventHandler(e,t){if(typeof e!=`string`){for(let[t,n]of Object.entries(e))this._removeEventHandler(t,n);return}let{events:n}=this,r=n.get(e);if(r&&(r.remove(e,t),r.isEmpty())){let{recognizerName:e}=r,t=!1;for(let r of n.values())if(r.recognizerName===e&&!r.isEmpty()){t=!0;break}t||this._toggleRecognizer(e,!1)}}_getRecognizerName(e){return this.manager.recognizers.find(t=>t.getEventNames().includes(e))?.options.event}},r6={common:0,meters:1,pixels:2},i6={click:`onClick`,dblclick:`onClick`,panstart:`onDragStart`,panmove:`onDrag`,panend:`onDragEnd`},a6={multipan:[x4,{threshold:10,pointers:2,trackpad:!0}],pinch:[C4,{trackpad:!0},null,[`multipan`]],pan:[x4,{threshold:1},[`pinch`],[`multipan`]],dblclick:[v4,{event:`dblclick`,taps:2,enable:!1}],dblclickdrag:[_4,{event:`dblclickdrag`,enable:!1},[`dblclick`],null],click:[v4,{event:`click`},[`dblclickdrag`],[`dblclick`,`dblclickdrag`]]},o6=`${Object.entries(E0).map(([e,t])=>`const COORDINATE_SYSTEM_${e}: i32 = ${t};`).join(``)}
${Object.keys(F).map(e=>`const PROJECTION_MODE_${e}: i32 = ${F[e]};`).join(``)}
${Object.keys(r6).map(e=>`const UNIT_${e.toUpperCase()}: i32 = ${r6[e]};`).join(``)}

const TILE_SIZE: f32 = 512.0;
const PI: f32 = 3.1415926536;
const WORLD_SCALE: f32 = TILE_SIZE / (PI * 2.0);
const ZERO_64_LOW: vec3<f32> = vec3<f32>(0.0, 0.0, 0.0);
const EARTH_RADIUS: f32 = 6370972.0; // meters
const GLOBE_RADIUS: f32 = 256.0;

// -----------------------------------------------------------------------------
// Uniform block (converted from GLSL uniform block)
// -----------------------------------------------------------------------------
struct ProjectUniforms {
  wrapLongitude: i32,
  coordinateFrame: i32,
  commonUnitsPerMeter: vec3<f32>,
  projectionMode: i32,
  scale: f32,
  commonUnitsPerWorldUnit: vec3<f32>,
  commonUnitsPerWorldUnit2: vec3<f32>,
  center: vec4<f32>,
  modelMatrix: mat4x4<f32>,
  viewProjectionMatrix: mat4x4<f32>,
  viewportSize: vec2<f32>,
  devicePixelRatio: f32,
  focalDistance: f32,
  cameraPosition: vec3<f32>,
  coordinateOrigin: vec3<f32>,
  commonOrigin: vec3<f32>,
  sizeScaleSize: i32,
  sizeScaleTransform: vec4<f32>,
};

@group(0) @binding(auto)
var<uniform> project: ProjectUniforms;

#ifdef USE_EXTERNAL_PROJECTION
@group(0) @binding(auto)
var<storage, read> project_sizeScaleBuffer: array<vec4<f32>>;
#endif

// -----------------------------------------------------------------------------
// Geometry data shared across the project helpers.
// The active layer shader is responsible for populating this private module
// state before calling the project functions below.
// -----------------------------------------------------------------------------

alias Geometry = VertexGeometry;
// Start like the GLSL geometry module: w = 0 marks the position as not yet set, and a normal
// projected before a layer sets it (with a composed model matrix) is not rotated, rather than
// rotated by the orientation of a zero vector.
var<private> geometry: Geometry = Geometry(
  vec4<f32>(0.0, 0.0, 1.0, 0.0),
  vec3<f32>(0.0),
  vec3<f32>(0.0),
  vec3<f32>(0.0),
  vec2<f32>(0.0),
  vec3<f32>(0.0),
  vec3<f32>(0.0)
);


// -----------------------------------------------------------------------------
// Functions
// -----------------------------------------------------------------------------

// Returns an adjustment factor for commonUnitsPerMeter
fn _project_size_at_latitude(lat: f32) -> f32 {
  let y = clamp(lat, -89.9, 89.9);
  return 1.0 / cos(radians(y));
}

// Overloaded version: scales a value in meters at a given latitude.
fn _project_size_at_latitude_m(meters: f32, lat: f32) -> f32 {
  return meters * project.commonUnitsPerMeter.z * _project_size_at_latitude(lat);
}

// Computes a non-linear scale factor based on geometry.
// (Note: This function relies on "geometry" being provided.)
fn project_size() -> f32 {
  if (project.projectionMode == PROJECTION_MODE_WEB_MERCATOR &&
      project.coordinateFrame == COORDINATE_SYSTEM_GEODETIC) {
    if (geometry.position.w == 0.0) {
      return _project_size_at_latitude(geometry.worldPosition.y);
    }
    let y: f32 = geometry.position.y / TILE_SIZE * 2.0 - 1.0;
    let y2 = y * y;
    let y4 = y2 * y2;
    let y6 = y4 * y2;
    return 1.0 + 4.9348 * y2 + 4.0587 * y4 + 1.5642 * y6;
  }
  return 1.0;
}

#ifdef USE_EXTERNAL_PROJECTION
// Nearest-record Taylor reconstruction: x=scalar XY scale, yz=slopes per sampler
// unit, w=Z scale. x=0 marks invalid samples. One load preserves instance aspect ratio.
// Alternatives if discontinuities/accuracy become visible: blend four local Taylor
// estimates for continuity, or use four-fetch bicubic Hermite with a mixed derivative
// for higher accuracy (which would require moving Z scale out of w).
fn project_external_size_scale_at(mapPosition: vec2<f32>) -> vec3<f32> {
  if (project.sizeScaleSize <= 0) { return project.commonUnitsPerMeter; }
  let samplePosition = mapPosition * project.sizeScaleTransform.xy + project.sizeScaleTransform.zw;
  if (any(samplePosition < vec2<f32>(0.0)) || any(samplePosition > vec2<f32>(512.0))) {
    return project.commonUnitsPerMeter;
  }
  let dimensions = vec2<i32>(project.sizeScaleSize);
  let index = clamp(vec2<i32>(floor(samplePosition / 512.0 * vec2<f32>(dimensions))),
    vec2<i32>(0), dimensions - 1);
  let record = project_sizeScaleBuffer[u32(index.y * project.sizeScaleSize + index.x)];
  if (record.x <= 0.0) { return project.commonUnitsPerMeter; }
  let center = (vec2<f32>(index) + 0.5) * 512.0 / vec2<f32>(dimensions);
  var scale = record.x + dot(record.yz, samplePosition - center);
  // This bound rejects non-finite reconstructions without WGSL classification builtins.
  if (!(scale > 0.0 && scale <= 3.4028234663852886e38)) { scale = record.x; }
  return vec3<f32>(scale, scale, record.w * scale / record.x) * project.commonUnitsPerWorldUnit;
}

fn project_external_size_scale() -> vec3<f32> {
  return project_external_size_scale_at(select((project.modelMatrix * vec4<f32>(geometry.worldPosition, 1.0)).xy + project.commonOrigin.xy / project.commonUnitsPerWorldUnit.xy - project.coordinateOrigin.xy,
    (geometry.position.xy + project.commonOrigin.xy) / project.commonUnitsPerWorldUnit.xy, geometry.position.w != 0.0));
}

#endif

// Overloads to scale offsets (meters to world units)
fn project_size_float(meters: f32) -> f32 {
#ifdef USE_EXTERNAL_PROJECTION
  if (project.projectionMode == PROJECTION_MODE_CUSTOM_GEOSPATIAL) { return meters * project_external_size_scale().z; }
#endif
  return meters * project.commonUnitsPerMeter.z * project_size();
}

fn project_size_vec2(meters: vec2<f32>) -> vec2<f32> {
#ifdef USE_EXTERNAL_PROJECTION
  if (project.projectionMode == PROJECTION_MODE_CUSTOM_GEOSPATIAL) { return meters * project_external_size_scale().xy; }
#endif
  return meters * project.commonUnitsPerMeter.xy * project_size();
}

fn project_size_vec3(meters: vec3<f32>) -> vec3<f32> {
#ifdef USE_EXTERNAL_PROJECTION
  if (project.projectionMode == PROJECTION_MODE_CUSTOM_GEOSPATIAL) { return meters * project_external_size_scale(); }
#endif
  return meters * project.commonUnitsPerMeter * project_size();
}

fn project_size_vec4(meters: vec4<f32>) -> vec4<f32> {
#ifdef USE_EXTERNAL_PROJECTION
  if (project.projectionMode == PROJECTION_MODE_CUSTOM_GEOSPATIAL) {
    return vec4<f32>(meters.xyz * project_external_size_scale(), meters.w);
  }
#endif
  return vec4<f32>(meters.xyz * project.commonUnitsPerMeter, meters.w);
}

// Returns a rotation matrix aligning the z‑axis with the given up vector.
// On the globe, ux points east and uy north. Longitude 0 lies on -y and the north pole on +z.
// At a pole, ux is the limit of east along the longitude that up retains; it is +x only when up
// lies exactly on the polar axis.
fn project_get_orientation_matrix(up: vec3<f32>) -> mat3x3<f32> {
  let uz = normalize(up);
  // Tangent on XY plane
  let horizontalLength = length(uz.xy);
  var ux = vec3<f32>(1.0, 0.0, 0.0);
  if (horizontalLength > 0.0) {
    ux = vec3<f32>(-uz.y, uz.x, 0.0) / horizontalLength;
  }
  let uy = cross(uz, ux);
  return mat3x3<f32>(ux, uy, uz);
}

// Since WGSL does not support "out" parameters, we return a struct.
struct RotationResult {
  needsRotation: bool,
  transform: mat3x3<f32>,
};

fn project_needs_rotation(commonPosition: vec3<f32>) -> RotationResult {
  if (project.projectionMode == PROJECTION_MODE_GLOBE_METER_OFFSETS) {
    // Meter offsets lie in the tangent plane at the coordinate origin, as in project_position
    return RotationResult(true, project_get_orientation_matrix(project.commonOrigin));
  } else if (project.projectionMode == PROJECTION_MODE_GLOBE) {
    return RotationResult(true, project_get_orientation_matrix(commonPosition));
  } else {
    return RotationResult(false, mat3x3<f32>());  // identity alternative if needed
  };
}

// Projects a normal vector from the current coordinate system to world space.
fn project_normal(vector: vec3<f32>) -> vec3<f32> {
  let normal_modelspace = project.modelMatrix * vec4<f32>(vector, 0.0);
  var n = normalize(normal_modelspace.xyz * project.commonUnitsPerMeter);
  let rotResult = project_needs_rotation(geometry.position.xyz);
  if (rotResult.needsRotation) {
    n = rotResult.transform * n;
  }
  return n;
}

// Applies a scale offset based on y-offset (dy)
fn project_offset_(offset: vec4<f32>) -> vec4<f32> {
  let dy: f32 = offset.y;
  let commonUnitsPerWorldUnit = project.commonUnitsPerWorldUnit + project.commonUnitsPerWorldUnit2 * dy;
  return vec4<f32>(offset.xyz * commonUnitsPerWorldUnit, offset.w);
}

// Projects lng/lat coordinates to a unit tile [0,1]
fn project_mercator_(lnglat: vec2<f32>) -> vec2<f32> {
  var x = lnglat.x;
  if (project.wrapLongitude != 0) {
    x = ((x + 180.0) % 360.0) - 180.0;
  }
  let y = clamp(lnglat.y, -89.9, 89.9);
  return vec2<f32>(
    radians(x) + PI,
    PI + log(tan_fp32(PI * 0.25 + radians(y) * 0.5))
  ) * WORLD_SCALE;
}

// Projects lng/lat/z coordinates for a globe projection.
fn project_globe_(lnglatz: vec3<f32>) -> vec3<f32> {
  let lambda = radians(lnglatz.x);
  let phi = radians(lnglatz.y);
  // Preserve longitude at the poles despite GPU cosine rounding to zero or negative.
  var cosPhi = cos(phi);
  if (abs(lnglatz.y) == 90.0) { cosPhi = max(abs(cosPhi), 1e-7); }
  let D = (lnglatz.z / EARTH_RADIUS + 1.0) * GLOBE_RADIUS;
  return vec3<f32>(
    sin(lambda) * cosPhi,
    -cos(lambda) * cosPhi,
    sin(phi)
  ) * D;
}

// Mercator y of project_mercator_'s latitude clamp: log(tan(PI / 4 + radians(89.9) / 2))
const MAX_MERCATOR_Y: f32 = 7.0439589847;

// Inverse of project_globe_ followed by project_mercator_, without forming lat/lng:
// Mercator y = atanh(sin(lat)) = log((D + |z|) / |xy|), which stays accurate near the poles
fn project_globe_to_mercator_(spherePos: vec3<f32>) -> vec2<f32> {
  let D = length(spherePos);
  let h = max(length(spherePos.xy), 1e-20);
  let y = sign(spherePos.z) * min(log((D + abs(spherePos.z)) / h), MAX_MERCATOR_Y);
  let x = atan2(spherePos.x, -spherePos.y);
  return (vec2<f32>(x, y) + PI) * WORLD_SCALE;
}

// Flat common space (Mercator or cartesian) of a common position; identity except under GLOBE.
// WGSL has no function overloading: pass position.xyz for a vec4. See project.glsl.ts.
fn project_common_position_to_flat(commonPosition: vec3<f32>) -> vec2<f32> {
  if ((project.projectionMode == PROJECTION_MODE_GLOBE || project.projectionMode == PROJECTION_MODE_GLOBE_METER_OFFSETS)) {
    return project_globe_to_mercator_(commonPosition);
  }
  return commonPosition.xy;
}

// World copy of a flat x nearest to referenceX
fn project_wrap_flat_x_(x: f32, referenceX: f32) -> f32 {
  return x - TILE_SIZE * floor((x - referenceX) / TILE_SIZE + 0.5);
}

// Flat position in the world copy nearest to referenceX (e.g. a bounds centre); geospatial only
fn project_common_position_to_flat_wrapped(commonPosition: vec3<f32>, referenceX: f32) -> vec2<f32> {
  var flatPosition = project_common_position_to_flat(commonPosition);
  if (project.projectionMode != PROJECTION_MODE_IDENTITY) {
    flatPosition.x = project_wrap_flat_x_(flatPosition.x, referenceX);
  }
  return flatPosition;
}

// Flat position continuous across the antimeridian under GLOBE (seam moved opposite referenceX,
// e.g. the camera); identity for flat modes. For periodic patterns.
fn project_common_position_to_flat_continuous(commonPosition: vec3<f32>, referenceX: f32) -> vec2<f32> {
  var flatPosition = project_common_position_to_flat(commonPosition);
  if ((project.projectionMode == PROJECTION_MODE_GLOBE || project.projectionMode == PROJECTION_MODE_GLOBE_METER_OFFSETS)) {
    flatPosition.x = project_wrap_flat_x_(flatPosition.x, referenceX);
  }
  return flatPosition;
}

// Projects positions (with an optional 64-bit low part) from the input
// coordinate system to the common space.
fn project_position_vec4_f64(position: vec4<f32>, position64Low: vec3<f32>) -> vec4<f32> {
  var position_world = project.modelMatrix * position;

  // Work around for a Mac+NVIDIA bug:
  if (project.projectionMode == PROJECTION_MODE_WEB_MERCATOR) {
    if (project.coordinateFrame == COORDINATE_SYSTEM_GEODETIC) {
      return vec4<f32>(
        project_mercator_(position_world.xy),
        _project_size_at_latitude_m(position_world.z, position_world.y),
        position_world.w
      );
    }
    if (project.coordinateFrame == COORDINATE_SYSTEM_PROJECTED) {
      position_world = vec4f(position_world.xyz + project.coordinateOrigin, position_world.w);
    }
  }
  if ((project.projectionMode == PROJECTION_MODE_GLOBE || project.projectionMode == PROJECTION_MODE_GLOBE_METER_OFFSETS)) {
    if (project.coordinateFrame == COORDINATE_SYSTEM_GEOCENTRIC) {
      // Globe-centered Cartesian XYZ are meters, not longitude/latitude.
      let position_low = project.modelMatrix * vec4<f32>(position64Low, 0.0);
      return vec4<f32>(
        position_world.xyz * project.commonUnitsPerMeter + position_low.xyz * project.commonUnitsPerMeter,
        position_world.w
      );
    }
    if (project.coordinateFrame == COORDINATE_SYSTEM_GEODETIC) {
      return vec4<f32>(
        project_globe_(position_world.xyz),
        position_world.w
      );
    }
    if (project.projectionMode == PROJECTION_MODE_GLOBE_METER_OFFSETS) {
      let enuMatrix = project_get_orientation_matrix(project.commonOrigin);
      let offsetCommon = (enuMatrix * position_world.xyz) * project.commonUnitsPerMeter;
      return vec4<f32>(project.commonOrigin + offsetCommon, position_world.w);
    }
  }
  if (project.projectionMode == PROJECTION_MODE_WEB_MERCATOR_AUTO_OFFSET) {
    if (project.coordinateFrame == COORDINATE_SYSTEM_GEODETIC) {
      if (abs(position_world.y - project.coordinateOrigin.y) > 0.25) {
        return vec4<f32>(
          project_mercator_(position_world.xy) - project.commonOrigin.xy,
          project_size_float(position_world.z),
          position_world.w
        );
      }
    }
  }
  if (project.projectionMode == PROJECTION_MODE_IDENTITY ||
      project.projectionMode == PROJECTION_MODE_CUSTOM_GEOSPATIAL ||
      (project.projectionMode == PROJECTION_MODE_WEB_MERCATOR_AUTO_OFFSET &&
       (project.coordinateFrame == COORDINATE_SYSTEM_GEODETIC ||
        project.coordinateFrame == COORDINATE_SYSTEM_PROJECTED))) {
    position_world = vec4f(position_world.xyz - project.coordinateOrigin, position_world.w);
  }

  return project_offset_(position_world) +
         project_offset_(project.modelMatrix * vec4<f32>(position64Low, 0.0));
}

// Overloaded versions for different input types.
fn project_position_vec4_f32(position: vec4<f32>) -> vec4<f32> {
  return project_position_vec4_f64(position, ZERO_64_LOW);
}

fn project_position_vec3_f64(position: vec3<f32>, position64Low: vec3<f32>) -> vec3<f32> {
  let projected_position = project_position_vec4_f64(vec4<f32>(position, 1.0), position64Low);
  return projected_position.xyz;
}

fn project_position_vec3_f32(position: vec3<f32>) -> vec3<f32> {
  let projected_position = project_position_vec4_f64(vec4<f32>(position, 1.0), ZERO_64_LOW);
  return projected_position.xyz;
}

fn project_position_vec2_f32(position: vec2<f32>) -> vec2<f32> {
  let projected_position = project_position_vec4_f64(vec4<f32>(position, 0.0, 1.0), ZERO_64_LOW);
  return projected_position.xy;
}

// Transforms a common space position to clip space.
fn project_common_position_to_clipspace_with_projection(position: vec4<f32>, viewProjectionMatrix: mat4x4<f32>, center: vec4<f32>) -> vec4<f32> {
  var clipPosition = viewProjectionMatrix * position + center;
  // deck.gl projection matrices use WebGL's [-w, w] depth range; WebGPU clips z to [0, w].
  clipPosition.z = (clipPosition.z + clipPosition.w) * 0.5;
  return clipPosition;
}

// Uses the project viewProjectionMatrix and center.
fn project_common_position_to_clipspace(position: vec4<f32>) -> vec4<f32> {
  return project_common_position_to_clipspace_with_projection(position, project.viewProjectionMatrix, project.center);
}

// Returns a clip space offset corresponding to a given number of screen pixels.
fn project_pixel_size_to_clipspace(pixels: vec2<f32>) -> vec2<f32> {
  let offset = pixels / project.viewportSize * project.devicePixelRatio * 2.0;
  return offset * project.focalDistance;
}

fn project_meter_size_to_pixel(meters: f32) -> f32 {
  return project_size_float(meters) * project.scale;
}

fn project_unit_size_to_pixel(size: f32, unit: i32) -> f32 {
  if (unit == UNIT_METERS) {
    return project_meter_size_to_pixel(size);
  } else if (unit == UNIT_COMMON) {
    return size * project.scale;
  }
  // UNIT_PIXELS: no scaling applied.
  return size;
}

fn project_pixel_size_float(pixels: f32) -> f32 {
  return pixels / project.scale;
}

fn project_pixel_size_vec2(pixels: vec2<f32>) -> vec2<f32> {
  return pixels / project.scale;
}

// True when the globe hides commonPosition from the camera: the segment from the camera to the
// position passes through the sphere. Exact at any altitude. Always false for flat projections.
fn project_globe_is_occluded(commonPosition: vec3<f32>) -> bool {
  if (!(project.projectionMode == PROJECTION_MODE_GLOBE || project.projectionMode == PROJECTION_MODE_GLOBE_METER_OFFSETS)) {
    return false;
  }
  let eye = project.cameraPosition;
  let ray = commonPosition - eye;
  let rayLength2 = dot(ray, ray);
  if (rayLength2 == 0.0) {
    return false;
  }
  let t = clamp(-dot(eye, ray) / rayLength2, 0.0, 1.0);
  let closest = eye + ray * t;
  return t < 1.0 && dot(closest, closest) < GLOBE_RADIUS * GLOBE_RADIUS;
}

// Distance from eye along the unit direction to the first globe surface point, or fallback
fn project_globe_ray_distance_(eye: vec3<f32>, direction: vec3<f32>, fallback: f32) -> f32 {
  let b = dot(eye, direction);
  let discriminant = b * b - dot(eye, eye) + GLOBE_RADIUS * GLOBE_RADIUS;
  if (discriminant < 0.0) {
    return fallback;
  }
  let distance = -b - sqrt(discriminant);
  return select(fallback, distance, distance > 0.0);
}

// Screen-space radius, in pixels, that a billboard is assumed to cover around its anchor
const GLOBE_BILLBOARD_FOOTPRINT_PIXELS: f32 = 64.0;

// Clip-space position for a billboard anchored at commonPosition. Under GLOBE the billboard is
// moved toward the camera by the amount the globe surface rises within its footprint, so the
// curve of the globe does not clip a sprite whose anchor is visible. The shift is zero where the
// surface faces the camera and grows with the grazing angle, about 1.8 km at zoom 12 with pitch
// 60, so other 3D geometry that is in front of the anchor by less than the shift no longer hides
// the sprite. Pair with project_globe_is_occluded. Identity for flat projections.
fn project_globe_billboard_clipspace(clipPosition: vec4<f32>, commonPosition: vec3<f32>) -> vec4<f32> {
  if (!(project.projectionMode == PROJECTION_MODE_GLOBE || project.projectionMode == PROJECTION_MODE_GLOBE_METER_OFFSETS)) {
    return clipPosition;
  }
  let eye = project.cameraPosition;
  let ray = commonPosition - eye;
  let anchorDistance = length(ray);
  if (anchorDistance == 0.0) {
    return clipPosition;
  }
  let direction = ray / anchorDistance;
  // On screen, the surface is nearest toward the point of the globe below the camera
  let inward = -eye - dot(-eye, direction) * direction;
  let inwardLength = length(inward);
  if (inwardLength == 0.0) {
    return clipPosition;
  }
  // Ray through the inward edge of the footprint
  let footprint = project_pixel_size_float(GLOBE_BILLBOARD_FOOTPRINT_PIXELS);
  let edgeDirection = normalize(ray + inward / inwardLength * footprint);
  let surfaceDistance = project_globe_ray_distance_(eye, direction, anchorDistance);
  let edgeDistance = project_globe_ray_distance_(eye, edgeDirection, surfaceDistance);
  let shift = surfaceDistance - edgeDistance;
  if (shift <= 0.0) {
    return clipPosition;
  }
  let shiftedClip = project_common_position_to_clipspace(vec4<f32>(commonPosition - direction * shift, 1.0));
  return vec4<f32>(clipPosition.xy, shiftedClip.z / shiftedClip.w * clipPosition.w, clipPosition.w);
}
`,s6=`${Object.entries(E0).map(([e,t])=>`const int COORDINATE_SYSTEM_${e} = ${t};`).join(``)}
${Object.keys(F).map(e=>`const int PROJECTION_MODE_${e} = ${F[e]};`).join(``)}
${Object.keys(r6).map(e=>`const int UNIT_${e.toUpperCase()} = ${r6[e]};`).join(``)}
layout(std140) uniform projectUniforms {
bool wrapLongitude;
int coordinateFrame;
vec3 commonUnitsPerMeter;
int projectionMode;
float scale;
vec3 commonUnitsPerWorldUnit;
vec3 commonUnitsPerWorldUnit2;
vec4 center;
mat4 modelMatrix;
mat4 viewProjectionMatrix;
vec2 viewportSize;
float devicePixelRatio;
float focalDistance;
vec3 cameraPosition;
vec3 coordinateOrigin;
vec3 commonOrigin;
int sizeScaleSize;
vec4 sizeScaleTransform;
} project;
const float TILE_SIZE = 512.0;
const float PI = 3.1415926536;
const float WORLD_SCALE = TILE_SIZE / (PI * 2.0);
const vec3 ZERO_64_LOW = vec3(0.0);
const float EARTH_RADIUS = 6370972.0;
const float GLOBE_RADIUS = 256.0;
float project_size_at_latitude(float lat) {
float y = clamp(lat, -89.9, 89.9);
return 1.0 / cos(radians(y));
}
float project_size() {
if (project.projectionMode == PROJECTION_MODE_WEB_MERCATOR &&
project.coordinateFrame == COORDINATE_SYSTEM_GEODETIC) {
if (geometry.position.w == 0.0) {
return project_size_at_latitude(geometry.worldPosition.y);
}
float y = geometry.position.y / TILE_SIZE * 2.0 - 1.0;
float y2 = y * y;
float y4 = y2 * y2;
float y6 = y4 * y2;
return 1.0 + 4.9348 * y2 + 4.0587 * y4 + 1.5642 * y6;
}
return 1.0;
}
#ifdef USE_EXTERNAL_PROJECTION
uniform highp usampler2D project_sizeScaleTexture;
vec3 project_external_size_scale_at(vec2 mapPosition) {
if (project.sizeScaleSize <= 0) return project.commonUnitsPerMeter;
vec2 samplePosition = mapPosition * project.sizeScaleTransform.xy + project.sizeScaleTransform.zw;
if (any(lessThan(samplePosition, vec2(0.0))) || any(greaterThan(samplePosition, vec2(512.0)))) return project.commonUnitsPerMeter;
ivec2 dimensions = textureSize(project_sizeScaleTexture, 0);
ivec2 index = clamp(ivec2(floor(samplePosition / 512.0 * vec2(dimensions))), ivec2(0), dimensions - 1);
vec4 texel = uintBitsToFloat(texelFetch(project_sizeScaleTexture, index, 0));
if (texel.r <= 0.0) return project.commonUnitsPerMeter;
vec2 center = (vec2(index) + 0.5) * 512.0 / vec2(dimensions);
float scale = texel.r + dot(texel.gb, samplePosition - center);
if (!(scale > 0.0) || isinf(scale) || isnan(scale)) scale = texel.r;
return vec3(scale, scale, texel.a * scale / texel.r) * project.commonUnitsPerWorldUnit;
}
vec3 project_external_size_scale() {
return project_external_size_scale_at(geometry.position.w == 0.0
? (project.modelMatrix * vec4(geometry.worldPosition, 1.0)).xy + project.commonOrigin.xy / project.commonUnitsPerWorldUnit.xy - project.coordinateOrigin.xy : (geometry.position.xy + project.commonOrigin.xy) / project.commonUnitsPerWorldUnit.xy);
}
#endif
float project_size_at_latitude(float meters, float lat) {
return meters * project.commonUnitsPerMeter.z * project_size_at_latitude(lat);
}
float project_size(float meters) {
#ifdef USE_EXTERNAL_PROJECTION
if (project.projectionMode == PROJECTION_MODE_CUSTOM_GEOSPATIAL) return meters * project_external_size_scale().z;
#endif
return meters * project.commonUnitsPerMeter.z * project_size();
}
vec2 project_size(vec2 meters) {
#ifdef USE_EXTERNAL_PROJECTION
if (project.projectionMode == PROJECTION_MODE_CUSTOM_GEOSPATIAL) return meters * project_external_size_scale().xy;
#endif
return meters * project.commonUnitsPerMeter.xy * project_size();
}
vec3 project_size(vec3 meters) {
#ifdef USE_EXTERNAL_PROJECTION
if (project.projectionMode == PROJECTION_MODE_CUSTOM_GEOSPATIAL) return meters * project_external_size_scale();
#endif
return meters * project.commonUnitsPerMeter * project_size();
}
vec4 project_size(vec4 meters) {
#ifdef USE_EXTERNAL_PROJECTION
if (project.projectionMode == PROJECTION_MODE_CUSTOM_GEOSPATIAL) return vec4(meters.xyz * project_external_size_scale(), meters.w);
#endif
return vec4(meters.xyz * project.commonUnitsPerMeter, meters.w);
}
mat3 project_get_orientation_matrix(vec3 up) {
vec3 uz = normalize(up);
float horizontalLength = length(uz.xy);
vec3 ux = horizontalLength > 0.0 ? vec3(-uz.y, uz.x, 0.0) / horizontalLength : vec3(1.0, 0.0, 0.0);
vec3 uy = cross(uz, ux);
return mat3(ux, uy, uz);
}
bool project_needs_rotation(vec3 commonPosition, out mat3 transform) {
if (project.projectionMode == PROJECTION_MODE_GLOBE_METER_OFFSETS) {
transform = project_get_orientation_matrix(project.commonOrigin);
return true;
}
if (project.projectionMode == PROJECTION_MODE_GLOBE) {
transform = project_get_orientation_matrix(commonPosition);
return true;
}
return false;
}
vec3 project_normal(vec3 vector) {
vec4 normal_modelspace = project.modelMatrix * vec4(vector, 0.0);
vec3 n = normalize(normal_modelspace.xyz * project.commonUnitsPerMeter);
mat3 rotation;
if (project_needs_rotation(geometry.position.xyz, rotation)) {
n = rotation * n;
}
return n;
}
vec4 project_offset_(vec4 offset) {
float dy = offset.y;
vec3 commonUnitsPerWorldUnit = project.commonUnitsPerWorldUnit + project.commonUnitsPerWorldUnit2 * dy;
return vec4(offset.xyz * commonUnitsPerWorldUnit, offset.w);
}
vec2 project_mercator_(vec2 lnglat) {
float x = lnglat.x;
if (project.wrapLongitude) {
x = mod(x + 180., 360.0) - 180.;
}
float y = clamp(lnglat.y, -89.9, 89.9);
return vec2(
radians(x) + PI,
PI + log(tan_fp32(PI * 0.25 + radians(y) * 0.5))
) * WORLD_SCALE;
}
vec3 project_globe_(vec3 lnglatz) {
float lambda = radians(lnglatz.x);
float phi = radians(lnglatz.y);
float cosPhi = cos(phi);
if (abs(lnglatz.y) == 90.0) cosPhi = max(abs(cosPhi), 1e-7);
float D = (lnglatz.z / EARTH_RADIUS + 1.0) * GLOBE_RADIUS;
return vec3(
sin(lambda) * cosPhi,
-cos(lambda) * cosPhi,
sin(phi)
) * D;
}
const float MAX_MERCATOR_Y = 7.0439589847;
vec2 project_globe_to_mercator_(vec3 spherePos) {
float D = length(spherePos);
float h = max(length(spherePos.xy), 1e-20);
float y = sign(spherePos.z) * min(log((D + abs(spherePos.z)) / h), MAX_MERCATOR_Y);
float x = atan(spherePos.x, -spherePos.y);
return (vec2(x, y) + PI) * WORLD_SCALE;
}
vec2 project_common_position_to_flat(vec3 commonPosition) {
if ((project.projectionMode == PROJECTION_MODE_GLOBE || project.projectionMode == PROJECTION_MODE_GLOBE_METER_OFFSETS)) {
return project_globe_to_mercator_(commonPosition);
}
return commonPosition.xy;
}
vec2 project_common_position_to_flat(vec4 commonPosition) {
return project_common_position_to_flat(commonPosition.xyz);
}
float project_wrap_flat_x_(float x, float referenceX) {
return x - TILE_SIZE * floor((x - referenceX) / TILE_SIZE + 0.5);
}
vec2 project_common_position_to_flat_wrapped(vec3 commonPosition, float referenceX) {
vec2 flatPosition = project_common_position_to_flat(commonPosition);
if (project.projectionMode != PROJECTION_MODE_IDENTITY) {
flatPosition.x = project_wrap_flat_x_(flatPosition.x, referenceX);
}
return flatPosition;
}
vec2 project_common_position_to_flat_wrapped(vec4 commonPosition, float referenceX) {
return project_common_position_to_flat_wrapped(commonPosition.xyz, referenceX);
}
vec2 project_common_position_to_flat_continuous(vec3 commonPosition, float referenceX) {
vec2 flatPosition = project_common_position_to_flat(commonPosition);
if ((project.projectionMode == PROJECTION_MODE_GLOBE || project.projectionMode == PROJECTION_MODE_GLOBE_METER_OFFSETS)) {
flatPosition.x = project_wrap_flat_x_(flatPosition.x, referenceX);
}
return flatPosition;
}
vec2 project_common_position_to_flat_continuous(vec4 commonPosition, float referenceX) {
return project_common_position_to_flat_continuous(commonPosition.xyz, referenceX);
}
vec4 project_position(vec4 position, vec3 position64Low) {
vec4 position_world = project.modelMatrix * position;
if (project.projectionMode == PROJECTION_MODE_WEB_MERCATOR) {
if (project.coordinateFrame == COORDINATE_SYSTEM_GEODETIC) {
return vec4(
project_mercator_(position_world.xy),
project_size_at_latitude(position_world.z, position_world.y),
position_world.w
);
}
if (project.coordinateFrame == COORDINATE_SYSTEM_PROJECTED) {
position_world.xyz += project.coordinateOrigin;
}
}
if ((project.projectionMode == PROJECTION_MODE_GLOBE || project.projectionMode == PROJECTION_MODE_GLOBE_METER_OFFSETS)) {
if (project.coordinateFrame == COORDINATE_SYSTEM_GEOCENTRIC) {
vec4 position_low = project.modelMatrix * vec4(position64Low, 0.0);
return vec4(
position_world.xyz * project.commonUnitsPerMeter + position_low.xyz * project.commonUnitsPerMeter,
position_world.w
);
}
if (project.coordinateFrame == COORDINATE_SYSTEM_GEODETIC) {
return vec4(
project_globe_(position_world.xyz),
position_world.w
);
}
if (project.projectionMode == PROJECTION_MODE_GLOBE_METER_OFFSETS) {
mat3 enuMatrix = project_get_orientation_matrix(project.commonOrigin);
vec3 offsetCommon = (enuMatrix * position_world.xyz) * project.commonUnitsPerMeter;
return vec4(project.commonOrigin + offsetCommon, position_world.w);
}
}
if (project.projectionMode == PROJECTION_MODE_WEB_MERCATOR_AUTO_OFFSET) {
if (project.coordinateFrame == COORDINATE_SYSTEM_GEODETIC) {
if (abs(position_world.y - project.coordinateOrigin.y) > 0.25) {
return vec4(
project_mercator_(position_world.xy) - project.commonOrigin.xy,
project_size(position_world.z),
position_world.w
);
}
}
}
if (project.projectionMode == PROJECTION_MODE_IDENTITY ||
project.projectionMode == PROJECTION_MODE_CUSTOM_GEOSPATIAL ||
(project.projectionMode == PROJECTION_MODE_WEB_MERCATOR_AUTO_OFFSET &&
(project.coordinateFrame == COORDINATE_SYSTEM_GEODETIC ||
project.coordinateFrame == COORDINATE_SYSTEM_PROJECTED))) {
position_world.xyz -= project.coordinateOrigin;
}
return project_offset_(position_world) + project_offset_(project.modelMatrix * vec4(position64Low, 0.0));
}
vec4 project_position(vec4 position) {
return project_position(position, ZERO_64_LOW);
}
vec3 project_position(vec3 position, vec3 position64Low) {
vec4 projected_position = project_position(vec4(position, 1.0), position64Low);
return projected_position.xyz;
}
vec3 project_position(vec3 position) {
vec4 projected_position = project_position(vec4(position, 1.0), ZERO_64_LOW);
return projected_position.xyz;
}
vec2 project_position(vec2 position) {
vec4 projected_position = project_position(vec4(position, 0.0, 1.0), ZERO_64_LOW);
return projected_position.xy;
}
vec4 project_common_position_to_clipspace(vec4 position, mat4 viewProjectionMatrix, vec4 center) {
return viewProjectionMatrix * position + center;
}
vec4 project_common_position_to_clipspace(vec4 position) {
return project_common_position_to_clipspace(position, project.viewProjectionMatrix, project.center);
}
vec2 project_pixel_size_to_clipspace(vec2 pixels) {
vec2 offset = pixels / project.viewportSize * project.devicePixelRatio * 2.0;
return offset * project.focalDistance;
}
float project_size_to_pixel(float meters) {
return project_size(meters) * project.scale;
}
vec2 project_size_to_pixel(vec2 meters) {
return project_size(meters) * project.scale;
}
float project_size_to_pixel(float size, int unit) {
if (unit == UNIT_METERS) return project_size_to_pixel(size);
if (unit == UNIT_COMMON) return size * project.scale;
return size;
}
float project_pixel_size(float pixels) {
return pixels / project.scale;
}
vec2 project_pixel_size(vec2 pixels) {
return pixels / project.scale;
}
bool project_globe_is_occluded(vec3 commonPosition) {
if (!(project.projectionMode == PROJECTION_MODE_GLOBE || project.projectionMode == PROJECTION_MODE_GLOBE_METER_OFFSETS)) {
return false;
}
vec3 eye = project.cameraPosition;
vec3 ray = commonPosition - eye;
float rayLength2 = dot(ray, ray);
if (rayLength2 == 0.0) {
return false;
}
float t = clamp(-dot(eye, ray) / rayLength2, 0.0, 1.0);
vec3 closest = eye + ray * t;
return t < 1.0 && dot(closest, closest) < GLOBE_RADIUS * GLOBE_RADIUS;
}
float project_globe_ray_distance_(vec3 eye, vec3 direction, float fallback) {
float b = dot(eye, direction);
float discriminant = b * b - dot(eye, eye) + GLOBE_RADIUS * GLOBE_RADIUS;
if (discriminant < 0.0) {
return fallback;
}
float distance = -b - sqrt(discriminant);
return distance > 0.0 ? distance : fallback;
}
#define GLOBE_BILLBOARD_FOOTPRINT_PIXELS 64.0
vec4 project_globe_billboard_clipspace(vec4 clipPosition, vec3 commonPosition) {
if (!(project.projectionMode == PROJECTION_MODE_GLOBE || project.projectionMode == PROJECTION_MODE_GLOBE_METER_OFFSETS)) {
return clipPosition;
}
vec3 eye = project.cameraPosition;
vec3 ray = commonPosition - eye;
float anchorDistance = length(ray);
if (anchorDistance == 0.0) {
return clipPosition;
}
vec3 direction = ray / anchorDistance;
vec3 inward = -eye - dot(-eye, direction) * direction;
float inwardLength = length(inward);
if (inwardLength == 0.0) {
return clipPosition;
}
float footprint = project_pixel_size(GLOBE_BILLBOARD_FOOTPRINT_PIXELS);
vec3 edgeDirection = normalize(ray + inward / inwardLength * footprint);
float surfaceDistance = project_globe_ray_distance_(eye, direction, anchorDistance);
float edgeDistance = project_globe_ray_distance_(eye, edgeDirection, surfaceDistance);
float shift = surfaceDistance - edgeDistance;
if (shift <= 0.0) {
return clipPosition;
}
vec4 shiftedClip = project_common_position_to_clipspace(vec4(commonPosition - direction * shift, 1.0));
clipPosition.z = shiftedClip.z / shiftedClip.w * clipPosition.w;
return clipPosition;
}
`,c6={},l6={name:`project`,dependencies:[he,T0],source:o6,vs:s6,getUniforms:function(e=c6){return`viewport`in e?{...c2(e),sizeScaleTransform:e.sizeScaleTransform||e.viewport.sizeScaleTransform||[1,1,0,0],...e.sizeScale instanceof x?{project_sizeScaleBuffer:e.sizeScale,sizeScaleSize:Math.sqrt(e.sizeScale.byteLength/16)}:e.sizeScale?{project_sizeScaleTexture:e.sizeScale,sizeScaleSize:e.sizeScale.width}:{sizeScaleSize:0}}:{}},isCustomProjection:e=>e.projectionMode===F.CUSTOM_GEOSPATIAL,uniformTypes:{wrapLongitude:`i32`,coordinateFrame:`i32`,commonUnitsPerMeter:`vec3<f32>`,projectionMode:`i32`,scale:`f32`,commonUnitsPerWorldUnit:`vec3<f32>`,commonUnitsPerWorldUnit2:`vec3<f32>`,center:`vec4<f32>`,modelMatrix:`mat4x4<f32>`,viewProjectionMatrix:`mat4x4<f32>`,viewportSize:`vec2<f32>`,devicePixelRatio:`f32`,focalDistance:`f32`,cameraPosition:`vec3<f32>`,coordinateOrigin:`vec3<f32>`,commonOrigin:`vec3<f32>`,sizeScaleSize:`i32`,sizeScaleTransform:`vec4<f32>`}},u6={name:`project32`,dependencies:[l6],source:`// Define a structure to hold both the clip-space position and the common position.
struct ProjectResult {
  clipPosition: vec4<f32>,
  commonPosition: vec4<f32>,
};

// This function mimics the GLSL version with the 'out' parameter by returning both values.
fn project_position_to_clipspace_and_commonspace(
    position: vec3<f32>,
    position64Low: vec3<f32>,
    offset: vec3<f32>
) -> ProjectResult {
  // Compute the projected position.
  let projectedPosition: vec3<f32> = project_position_vec3_f64(position, position64Low);

  // Start with the provided offset.
  var finalOffset: vec3<f32> = offset;

  // Get whether a rotation is needed and the rotation matrix.
  let rotationResult = project_needs_rotation(projectedPosition);

  // If rotation is needed, update the offset.
  if (rotationResult.needsRotation) {
    finalOffset = rotationResult.transform * offset;
  }

  // Compute the common position.
  let commonPosition: vec4<f32> = vec4<f32>(projectedPosition + finalOffset, 1.0);

  // Convert to clip-space.
  let clipPosition: vec4<f32> = project_common_position_to_clipspace(commonPosition);

  return ProjectResult(clipPosition, commonPosition);
}

// A convenience overload that returns only the clip-space position.
fn project_position_to_clipspace(
    position: vec3<f32>,
    position64Low: vec3<f32>,
    offset: vec3<f32>
) -> vec4<f32> {
  return project_position_to_clipspace_and_commonspace(position, position64Low, offset).clipPosition;
}
`,vs:`vec4 project_position_to_clipspace(
  vec3 position, vec3 position64Low, vec3 offset, out vec4 commonPosition
) {
  vec3 projectedPosition = project_position(position, position64Low);
  mat3 rotation;
  if (project_needs_rotation(projectedPosition, rotation)) {
    // offset is specified as ENU
    // when in globe projection, rotate offset so that the ground alighs with the surface of the globe
    offset = rotation * offset;
  }
  commonPosition = vec4(projectedPosition + offset, 1.0);
  return project_common_position_to_clipspace(commonPosition);
}

vec4 project_position_to_clipspace(
  vec3 position, vec3 position64Low, vec3 offset
) {
  vec4 commonPosition;
  return project_position_to_clipspace(position, position64Low, offset, commonPosition);
}
`},d6=0xffffff;function f6(e){return e.replace(`  vec4 highlightColor;
} picking;`,`  vec4 highlightColor;
  float disabledPickingIndexCount;
  vec4 disabledPickingIndices0;
  vec4 disabledPickingIndices1;
  vec4 disabledPickingIndices2;
} picking;`)}function p6(e,t){return[e[t]||0,e[t+1]||0,e[t+2]||0,e[t+3]||0]}var m6=`vec3 picking_getPickingColorFromIndex(float objectIndex) {
  if (objectIndex < 0.0 || objectIndex >= ${d6}.0) {
    return vec3(0.0);
  }

  for (int i = 0; i < 10; i++) {
    if (float(i) >= picking.disabledPickingIndexCount) {
      break;
    }
    vec4 disabledIndices = i < 4
      ? picking.disabledPickingIndices0
      : (i < 8 ? picking.disabledPickingIndices1 : picking.disabledPickingIndices2);
    float disabledIndex = disabledIndices[i - (i / 4) * 4];
    if (disabledIndex == objectIndex) {
      return vec3(0.0);
    }
  }

  float encodedIndex = objectIndex + 1.0;
  return vec3(
    mod(encodedIndex, 256.0),
    mod(floor(encodedIndex / 256.0), 256.0),
    mod(floor(encodedIndex / 65536.0), 256.0)
  );
}

vec3 picking_getPickingColorFromIndex(uint objectIndex) {
  return picking_getPickingColorFromIndex(float(objectIndex));
}

vec3 picking_getPickingColorFromInstanceID() {
  return picking_getPickingColorFromIndex(float(gl_InstanceID));
}

void picking_setPickingColorFromInstanceID() {
  picking_setPickingColor(picking_getPickingColorFromInstanceID());
}
`,h6=`struct pickingUniforms {
  isActive: f32,
  isAttribute: f32,
  isHighlightActive: f32,
  useByteColors: f32,
  highlightedObjectColor: vec3<f32>,
  highlightColor: vec4<f32>,
  disabledPickingIndexCount: f32,
  disabledPickingIndices0: vec4<f32>,
  disabledPickingIndices1: vec4<f32>,
  disabledPickingIndices2: vec4<f32>,
};

@group(0) @binding(auto) var<uniform> picking: pickingUniforms;

fn picking_normalizeColor(color: vec3<f32>) -> vec3<f32> {
  return select(color, color / 255.0, picking.useByteColors > 0.5);
}

fn picking_normalizeColor4(color: vec4<f32>) -> vec4<f32> {
  return select(color, color / 255.0, picking.useByteColors > 0.5);
}

fn picking_isColorZero(color: vec3<f32>) -> bool {
  return dot(color, vec3<f32>(1.0)) < 0.00001;
}

fn picking_isColorValid(color: vec3<f32>) -> bool {
  return dot(color, vec3<f32>(1.0)) > 0.00001;
}

fn picking_getPickingColorFromIndex(objectIndex: u32) -> vec3<f32> {
  if (objectIndex >= ${d6}u) {
    return vec3<f32>(0.0);
  }

  for (var i = 0; i < 10; i = i + 1) {
    if (f32(i) >= picking.disabledPickingIndexCount) {
      break;
    }
    let disabledIndices = select(
      picking.disabledPickingIndices2,
      select(picking.disabledPickingIndices1, picking.disabledPickingIndices0, i < 4),
      i < 8
    );
    let disabledIndex = disabledIndices[i % 4];
    if (disabledIndex == f32(objectIndex)) {
      return vec3<f32>(0.0);
    }
  }

  let encodedIndex = objectIndex + 1u;
  return vec3<f32>(
    f32(encodedIndex % 256u),
    f32((encodedIndex / 256u) % 256u),
    f32((encodedIndex / 65536u) % 256u)
  ) / 255.0;
}

// Returns the fragment output of a picking pass: the picking color, or the rasterized depth in a
// depth pick. fragmentPosition is the @builtin(position) input of the fragment shader.
fn picking_getFragmentOutput(
  pickingColor: vec3<f32>,
  fragmentPosition: vec4<f32>
) -> vec4<f32> {
  if (picking.isAttribute > 0.5) {
    // Convert WebGPU's [0, 1] depth to the [-1, 1] range that Viewport.unproject expects.
    return vec4<f32>(fragmentPosition.z * 2.0 - 1.0, 0.0, 0.0, 1.0);
  }
  return vec4<f32>(pickingColor, 1.0);
}
`,g6={...ip,vs:`${f6(ip.vs)}
${m6}`,fs:f6(ip.fs),source:h6,uniformTypes:{...ip.uniformTypes,disabledPickingIndexCount:`f32`,disabledPickingIndices0:`vec4<f32>`,disabledPickingIndices1:`vec4<f32>`,disabledPickingIndices2:`vec4<f32>`},defaultUniforms:{...ip.defaultUniforms,useByteColors:!0,disabledPickingIndexCount:0,disabledPickingIndices0:[0,0,0,0],disabledPickingIndices1:[0,0,0,0],disabledPickingIndices2:[0,0,0,0]},getUniforms(e,t){let{highlightColor:n,normalizedHighlightColor:r,...i}=e,a=ip.getUniforms(i,t);if(n){let t=!r&&(e.useByteColors??!0);a.highlightColor=yf([n[0],n[1],n[2],n[3]??(t?255:1)],t)}if(e.disabledPickingIndices||e.isActive!==void 0){let t=e.disabledPickingIndices||[];a.disabledPickingIndexCount=t.length,a.disabledPickingIndices0=p6(t,0),a.disabledPickingIndices1=p6(t,4),a.disabledPickingIndices2=p6(t,8)}return a}},_6={name:`picking`,module:g6,injections:[{stage:`vertex`,target:`DECKGL_FILTER_GL_POSITION`,glsl:`
    // for picking depth values
    picking_setPickingAttribute(position.z / position.w);
  `},{stage:`vertex`,target:`DECKGL_FILTER_COLOR`,glsl:`
  picking_setPickingColor(geometry.pickingColor);
  `},{stage:`fragment`,target:`DECKGL_FILTER_COLOR`,order:99,glsl:`
  // use highlight color if this fragment belongs to the selected object.
  color = picking_filterHighlightColor(color);

  // use picking color if rendering to picking FBO.
  color = picking_filterPickingColor(color);
    `}]},v6=[T0],y6=[{name:`DECKGL_FILTER_SIZE`,stage:`vertex`,glsl:{parameters:`inout vec3 size, VertexGeometry geometry`},wgsl:{parameters:`size: ptr<function, vec3<f32>>, geometry: VertexGeometry`}},{name:`DECKGL_FILTER_GL_POSITION`,stage:`vertex`,glsl:{parameters:`inout vec4 position, VertexGeometry geometry`},wgsl:{parameters:`position: ptr<function, vec4<f32>>, geometry: VertexGeometry`}},{name:`DECKGL_FILTER_COLOR`,stage:`vertex`,glsl:{parameters:`inout vec4 color, VertexGeometry geometry`},wgsl:{parameters:`color: ptr<function, vec4<f32>>, geometry: VertexGeometry`}},{name:`DECKGL_FILTER_COLOR`,stage:`fragment`,glsl:{parameters:`inout vec4 color, FragmentGeometry geometry`},wgsl:{parameters:`color: ptr<function, vec4<f32>>, geometry: FragmentGeometry`}},{name:`DECKGL_FILTER_COLOR_BEFORE_LIGHTING`,stage:`fragment`,wgsl:{parameters:`color: ptr<function, vec4<f32>>, geometry: FragmentGeometry`}}];function b6(e){let t=e===`wgsl`?new b:new h;for(let e of v6)t.addDefaultModule(e);for(let e of y6)t.addShaderInjectionTarget(e);return t}var x6=b6(`glsl`),S6=b6(`wgsl`);m_.defaultProps.shaderAssembler=x6,T_.defaultProps.shaderAssembler=x6;var C6=Object.freeze({low:Object.freeze({cascadeCount:3,directionalMapSize:1024,spotMapSize:512,pointMapSize:256,blockerSampleCount:8,filterSampleCount:12,contactScale:.5,contactStepCount:12}),balanced:Object.freeze({cascadeCount:4,directionalMapSize:1536,spotMapSize:1024,pointMapSize:512,blockerSampleCount:16,filterSampleCount:24,contactScale:.75,contactStepCount:24}),cinematic:Object.freeze({cascadeCount:4,directionalMapSize:2048,spotMapSize:2048,pointMapSize:1024,blockerSampleCount:24,filterSampleCount:48,contactScale:1,contactStepCount:40})}),w6=4,T6=4,E6=4,eb=4,tb=6,nb=.1,rb=[1,0,0,0,0,1,0,0,0,0,.5,0,0,0,.5,1],ib=[1,0,0,0,0,1,0,0,0,1,0,0,0,0,0,1],ab={name:`shadow-map`,target:`shadowDepth`,pass:{clearDepth:1},prepare:(e,{view:t,prepareShadowCasters:n})=>{n?.(t)},draw:(e,{view:t,drawShadowCasters:n})=>{n({...t,renderPass:e})}},ob=class extends at{},sb=[{face:`+X`,direction:[1,0,0],up:[0,-1,0]},{face:`-X`,direction:[-1,0,0],up:[0,-1,0]},{face:`+Y`,direction:[0,1,0],up:[0,0,1]},{face:`-Y`,direction:[0,-1,0],up:[0,0,-1]},{face:`+Z`,direction:[0,0,1],up:[0,-1,0]},{face:`-Z`,direction:[0,0,-1],up:[0,-1,0]}],cb=0,lb=class extends at{device;props;inputProps;resources;constructor(e,{owner:t,...n}={}){if(super(),e.type!==`webgpu`&&e.type!==`webgl`)throw Error(`ShadowMapRenderer requires a WebGPU or WebGL2 device.`);this.device=e,this.inputProps={...n},this.props=fb(e,this.inputProps),this.resources=pb(e,this.props,this),this._initializeOwner(t)}setProps(e){this.assertNotDestroyed();let t={...this.inputProps,...e},n=fb(this.device,t),r=!function(e,t){return e.cascadeCount===t.cascadeCount&&e.directionalLightCapacity===t.directionalLightCapacity&&e.spotLightCapacity===t.spotLightCapacity&&e.pointLightCapacity===t.pointLightCapacity&&e.directionalMapSize===t.directionalMapSize&&e.spotMapSize===t.spotMapSize&&e.pointMapSize===t.pointMapSize}(this.props,n),i=this.resources;r&&(this.resources=pb(this.device,n,this)),this.inputProps=t,this.props=n,r&&i.scope.destroy()}render(e){this.assertNotDestroyed(),function(e){if(!(e.near>0&&e.far>e.near))throw Error(`ShadowCamera requires 0 < near < far.`)}(e.camera);let t=e.directionalLights||[],n=e.spotLights||[],r=e.pointLights||[];xb(`directional`,t.length,this.props.directionalLightCapacity),xb(`spot`,n.length,this.props.spotLightCapacity),xb(`point`,r.length,this.props.pointLightCapacity);let i=[],a=t.map(t=>function(e,t){let n=c8(e.shadowDistance??t.far,t.near,t.far);return{direction:e8(e.direction),shadowDistance:n,casterDistance:e.casterDistance??n,sourceAngularRadius:e.sourceAngularRadius??.00465,cascadeSplitLambda:e.cascadeSplitLambda??.5,cascadeBlendFraction:e.cascadeBlendFraction??.1,farFadeFraction:e.farFadeFraction??.1,normalBias:e.normalBias??.04,depthBias:e.depthBias??2,depthBiasSlopeScale:e.depthBiasSlopeScale??2,strength:c8(e.strength??1,0,1)}}(t,e.camera)),o=a.map((t,n)=>{let r=Cb(ub(e.camera.near,t.shadowDistance,this.props.cascadeCount,t.cascadeSplitLambda),t.shadowDistance),a=function(e,t,n,r,i){let a=new N(e.projectionMatrix).multiplyRight(e.viewMatrix).invert(),o=Tb(a,e.clipDepth===`zero-to-one`?0:-1),s=Tb(a,1),c=e8(t.direction),l=[],u=e.near;for(let a=0;a<r;a++){let r=n[a],d=(u-e.near)/(e.far-e.near),f=(r-e.near)/(e.far-e.near),p=[];for(let e=0;e<4;e++)p.push(a8(o[e],s[e],d)),p.push(a8(o[e],s[e],f));let m=o8(p),h=0;for(let e of p)h=Math.max(h,s8(m,e));h=Math.ceil(h*16)/16;let g=h*2/i,_=n8(c,-1),v=e8(i8(_,Math.abs(_[1])>.99?[0,0,1]:[0,1,0])),y=e8(i8(v,_)),b=r8(m,v),x=r8(m,y),S=t8(m,t8(n8(v,Math.round(b/g)*g-b),n8(y,Math.round(x/g)*g-x))),C=t8(S,n8(c,h+t.casterDistance)),w=new N().lookAt({eye:C,center:S,up:y}),T=new N(rb).multiplyRight(new N().ortho({left:-h,right:h,bottom:-h,top:h,near:.01,far:h*2+t.casterDistance}));l.push({camera:{viewMatrix:w,projectionMatrix:T,near:.01,far:h*2+t.casterDistance,clipDepth:`zero-to-one`},viewProjectionMatrix:new N(T).multiplyRight(w)}),u=r}return l}(e.camera,t,r,this.props.cascadeCount,this.props.directionalMapSize);return i.push(...a),a.forEach((r,i)=>{this.renderView({framebuffer:this.resources.directionalFramebuffers[n*this.props.cascadeCount+i],view:r,type:`directional`,lightIndex:n,cascadeIndex:i,mapSize:this.props.directionalMapSize,light:t,drawShadowCasters:e.drawShadowCasters,prepareShadowCasters:e.prepareShadowCasters})}),r}),s=n.map(e=>function(e){let t=e8(e.direction),n=Math.abs(t[1])>.99?[0,0,1]:[0,1,0],r=new N().lookAt({eye:e.position,center:t8(e.position,t),up:n}),i=new N(rb).multiplyRight(new N().perspective({fovy:e.outerConeAngle*2,aspect:1,near:e.nearPlane,far:e.range}));return{camera:{viewMatrix:r,projectionMatrix:i,near:e.nearPlane,far:e.range,clipDepth:`zero-to-one`},viewProjectionMatrix:new N(i).multiplyRight(r)}}(gb(e)));s.forEach((t,r)=>{this.renderView({framebuffer:this.resources.spotFramebuffers[r],view:t,type:`spot`,lightIndex:r,mapSize:this.props.spotMapSize,light:gb(n[r]),drawShadowCasters:e.drawShadowCasters,prepareShadowCasters:e.prepareShadowCasters})});let c=r.flatMap(e=>db(_b(e),this.device.type===`webgpu`));return r.forEach((t,n)=>{let r=_b(t);for(let t=0;t<tb;t++){let i=n*tb+t;this.renderView({framebuffer:this.resources.pointFramebuffers[i],view:c[i],type:`point`,lightIndex:n,pointFace:sb[t].face,mapSize:this.props.pointMapSize,light:r,drawShadowCasters:e.drawShadowCasters,prepareShadowCasters:e.prepareShadowCasters})}}),{quality:this.props.quality,cascadeCount:this.props.cascadeCount,cascadeSplits:o[0]??Cb([],e.camera.far),directionalCascadeSplits:o,blockerSampleCount:this.props.blockerSampleCount,filterSampleCount:this.props.filterSampleCount,directionalLights:a,spotLights:n.map(gb),pointLights:r.map(_b),directionalViewProjectionMatrices:wb(i.map(e=>e.viewProjectionMatrix),16),spotViewProjectionMatrices:wb(s.map(e=>e.viewProjectionMatrix),T6),pointViewProjectionMatrices:wb(c.map(e=>e.viewProjectionMatrix),24),directionalShadowTexture:this.resources.directionalTexture,spotShadowTexture:this.resources.spotTexture,pointShadowTexture:this.resources.pointTexture,comparisonSampler:this.resources.comparisonSampler,nonFilteringSampler:this.resources.nonFilteringSampler}}renderView(e){let t=Object.freeze({depthWriteEnabled:!0,depthCompare:`less-equal`,depthBias:e.light.depthBias,depthBiasSlopeScale:e.light.depthBiasSlopeScale,cullMode:`back`,frontFace:e.type===`point`&&this.device.type===`webgpu`?`cw`:`ccw`}),n={framebuffer:e.framebuffer,type:e.type,lightIndex:e.lightIndex,cascadeIndex:e.cascadeIndex,pointFace:e.pointFace,camera:e.view.camera,viewProjectionMatrix:e.view.viewProjectionMatrix,mapSize:e.mapSize,rasterParameters:t};(function(e,t){let{commandEncoder:n,frame:r}=t;e.prepare?.(n,r);let i=n.beginRenderPass({...e.pass,...e.getPassProps?.(r),id:t.id??e.name,framebuffer:t.framebuffers[e.target]});try{return e.draw(i,r)}finally{i.end()}})(ab,{commandEncoder:this.device.commandEncoder,id:l8(e.type+`-shadow-pass`),framebuffers:{shadowDepth:e.framebuffer},frame:{view:n,drawShadowCasters:e.drawShadowCasters,prepareShadowCasters:e.prepareShadowCasters}})}assertNotDestroyed(){if(this.destroyed)throw Error(`ShadowMapRenderer has been destroyed.`)}};function ub(e,t,n,r=.5){if(!(e>0&&t>e))throw Error(`Cascade split range requires 0 < near < far.`);if(!Number.isInteger(n)||n<1||n>eb)throw Error(`Cascade count must be an integer from 1 to ${eb}.`);let i=c8(r,0,1),a=[];for(let r=1;r<=n;r++){let o=r/n,s=e*(t/e)**+o,c=e+(t-e)*o;a.push(c*(1-i)+s*i)}return a}function db(e,t=!1){let n=new N(rb).multiplyRight(new N().perspective({fovy:p(90),aspect:1,near:e.nearPlane,far:e.range}));return t&&n.multiplyLeft(new N().scale([1,-1,1])),sb.map(t=>{let r=new N().lookAt({eye:e.position,center:t8(e.position,t.direction),up:t.up});return{camera:{viewMatrix:r,projectionMatrix:n,near:e.nearPlane,far:e.range,clipDepth:`zero-to-one`},viewProjectionMatrix:new N(n).multiplyRight(r)}})}function fb(e,t){let n=t.quality||`balanced`,r=C6[n];if(!r)throw Error(`Unknown shadow quality: ${String(n)}.`);let i={quality:n,directionalLightCapacity:t.directionalLightCapacity??1,spotLightCapacity:t.spotLightCapacity??1,pointLightCapacity:t.pointLightCapacity??1,directionalMapSize:t.directionalMapSize??r.directionalMapSize,spotMapSize:t.spotMapSize??r.spotMapSize,pointMapSize:t.pointMapSize??r.pointMapSize,cascadeCount:r.cascadeCount,blockerSampleCount:r.blockerSampleCount,filterSampleCount:r.filterSampleCount};yb(`directionalLightCapacity`,i.directionalLightCapacity,w6),yb(`spotLightCapacity`,i.spotLightCapacity,T6),yb(`pointLightCapacity`,i.pointLightCapacity,E6),bb(e,`directionalMapSize`,i.directionalMapSize),bb(e,`spotMapSize`,i.spotMapSize),bb(e,`pointMapSize`,i.pointMapSize);let a=Math.max(tb,i.pointLightCapacity*tb);if(a>e.limits.maxTextureArrayLayers)throw Error(`pointLightCapacity requires ${a} array layers, exceeding the device limit ${e.limits.maxTextureArrayLayers}.`);return i}function pb(e,t,n){let r=new ob({owner:n}),i=new ob({owner:r}),a=new ob({owner:r}),o=new ob({owner:r}),s=new ob({owner:r});try{let n=Math.max(1,t.directionalLightCapacity*t.cascadeCount),c=Math.max(1,t.spotLightCapacity),l=Math.max(tb,t.pointLightCapacity*tb),u=e.createSampler({owner:s,id:l8(`shadow-comparison-sampler`),type:`comparison-sampler`,compare:`less-equal`,minFilter:`linear`,magFilter:`linear`,addressModeU:`clamp-to-edge`,addressModeV:`clamp-to-edge`,addressModeW:`clamp-to-edge`}),d=e.createSampler({owner:s,id:l8(`shadow-depth-sampler`),minFilter:`nearest`,magFilter:`nearest`,addressModeU:`clamp-to-edge`,addressModeV:`clamp-to-edge`,addressModeW:`clamp-to-edge`}),f=mb(e,`directional-shadow-map`,`2d-array`,t.directionalMapSize,n,d,o),p=mb(e,`spot-shadow-map`,`2d-array`,t.spotMapSize,c,d,o),m=mb(e,`point-shadow-map`,e.type===`webgpu`?`cube-array`:`2d-array`,t.pointMapSize,l,d,o);return{scope:r,directionalTexture:f,spotTexture:p,pointTexture:m,comparisonSampler:u,nonFilteringSampler:d,directionalFramebuffers:hb(e,f,t.directionalMapSize,n,a,i),spotFramebuffers:hb(e,p,t.spotMapSize,c,a,i),pointFramebuffers:hb(e,m,t.pointMapSize,l,a,i)}}catch(e){throw r.destroy(),e}}function mb(e,t,n,r,i,a,o){return e.createTexture({owner:o,id:l8(t),dimension:n,format:`depth32float`,width:r,height:r,depth:i,sampler:a,usage:C.SAMPLE|C.RENDER})}function hb(e,t,n,r,i,a){return Array.from({length:r},(r,o)=>{let s=t.createView({id:l8(`shadow-layer-view`),format:t.format,dimension:`2d`,baseMipLevel:0,mipLevelCount:1,baseArrayLayer:o,arrayLayerCount:1});return i.adopt(s),e.createFramebuffer({owner:a,id:l8(`shadow-layer-framebuffer`),width:n,height:n,colorAttachments:[],depthStencilAttachment:s})})}function gb(e){if(Sb(`Spot shadow`,e.range),!(e.outerConeAngle>0&&e.outerConeAngle<Math.PI/2))throw Error(`Spot shadow outerConeAngle must be between 0 and PI / 2 radians.`);return{position:[...e.position],direction:e8(e.direction),range:e.range,outerConeAngle:e.outerConeAngle,nearPlane:vb(e.nearPlane,e.range),sourceRadius:e.sourceRadius??.2,normalBias:e.normalBias??.025,depthBias:e.depthBias??2,depthBiasSlopeScale:e.depthBiasSlopeScale??2,strength:c8(e.strength??1,0,1)}}function _b(e){return Sb(`Point shadow`,e.range),{position:[...e.position],range:e.range,nearPlane:vb(e.nearPlane,e.range),sourceRadius:e.sourceRadius??.2,normalBias:e.normalBias??.025,depthBias:e.depthBias??2,depthBiasSlopeScale:e.depthBiasSlopeScale??2,strength:c8(e.strength??1,0,1)}}function vb(e,t){let n=e??Math.max(nb,t/1e3);if(!(n>0&&n<t))throw Error(`Shadow nearPlane must be greater than zero and less than range.`);return n}function yb(e,t,n){if(!Number.isInteger(t)||t<0||t>n)throw Error(`${e} must be an integer from 0 to ${n}.`)}function bb(e,t,n){if(!Number.isInteger(n)||n<1||n>e.limits.maxTextureDimension2D)throw Error(`${t} must be a positive integer no greater than ${e.limits.maxTextureDimension2D}.`)}function xb(e,t,n){if(t>n)throw Error(`${e} shadow light count ${t} exceeds configured capacity ${n}.`)}function Sb(e,t){if(!(t>0&&Number.isFinite(t)))throw Error(`${e} range must be a finite positive number.`)}function Cb(e,t){let n=e.slice(0,eb);for(;n.length<eb;)n.push(n[n.length-1]??t);return n}function wb(e,t){let n=e.slice(0,t);for(;n.length<t;)n.push(ib);return n}function Tb(e,t){return[Eb(e,[-1,-1,t]),Eb(e,[1,-1,t]),Eb(e,[1,1,t]),Eb(e,[-1,1,t])]}function Eb(e,t){let n=t[0],r=t[1],i=t[2],a=e[3]*n+e[7]*r+e[11]*i+e[15];return[(e[0]*n+e[4]*r+e[8]*i+e[12])/a,(e[1]*n+e[5]*r+e[9]*i+e[13])/a,(e[2]*n+e[6]*r+e[10]*i+e[14])/a]}function e8(e){let t=Math.hypot(e[0],e[1],e[2]);if(!(t>0))throw Error(`Shadow light direction must be non-zero.`);return[e[0]/t,e[1]/t,e[2]/t]}function t8(e,t){return[e[0]+t[0],e[1]+t[1],e[2]+t[2]]}function n8(e,t){return[e[0]*t,e[1]*t,e[2]*t]}function r8(e,t){return e[0]*t[0]+e[1]*t[1]+e[2]*t[2]}function i8(e,t){return[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]]}function a8(e,t,n){return[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n]}function o8(e){let t=[0,0,0];for(let n of e)t[0]+=n[0],t[1]+=n[1],t[2]+=n[2];return n8(t,1/e.length)}function s8(e,t){return Math.hypot(e[0]-t[0],e[1]-t[1],e[2]-t[2])}function c8(e,t,n){return Math.max(t,Math.min(n,e))}function l8(e){return cb+=1,`${e}-${cb}`}var u8=[255,255,255],d8=1,f8=0,p8=class{constructor(e={}){this.type=`ambient`;let{color:t=u8}=e,{intensity:n=d8}=e;this.id=e.id||`ambient-${f8++}`,this.color=t,this.intensity=n}},m8=[255,255,255],h8=1,g8=[0,0,-1],_8=0,v8=class{constructor(e={}){this.type=`directional`;let{color:t=m8}=e,{intensity:n=h8}=e,{direction:r=g8}=e;this.id=e.id||`directional-${_8++}`,this.color=t,this.intensity=n,this.type=`directional`,this.direction=new xd(r).normalize().toArray(),this.castShadows=(e._shadow!==void 0&&M.deprecated(`_shadow`,`castShadows`)(),e.castShadows??e._shadow??!1)}get shadow(){return this.castShadows}set shadow(e){this.castShadows=e}getProjectedLight(e){return this}getProjectedDirection(e){return this.direction}},y8=new class{constructor(e={}){this._pool=[],this.opts={overAlloc:2,poolSize:100},this.setOptions(e)}setOptions(e){Object.assign(this.opts,e)}allocate(e,t,{size:n=1,type:r,padding:i=0,copy:a=!1,initialize:o=!1,maxCount:s}){let c=r||e&&e.constructor||Float32Array,l=t*n+i;if(ArrayBuffer.isView(e)){if(l<=e.length)return e;if(l*e.BYTES_PER_ELEMENT<=e.buffer.byteLength)return new c(e.buffer,0,l)}let u=1/0;s&&(u=s*n+i);let d=this._allocate(c,l,o,u);return e&&a?d.set(e):o||d.fill(0,0,4),this._release(e),d}release(e){this._release(e)}_allocate(e,t,n,r){let i=Math.max(Math.ceil(t*this.opts.overAlloc),1);i>r&&(i=r);let a=this._pool,o=e.BYTES_PER_ELEMENT*i,s=a.findIndex(e=>e.byteLength>=o);if(s>=0){let t=new e(a.splice(s,1)[0],0,i);return n&&t.fill(0),t}return new e(i)}_release(e){if(!ArrayBuffer.isView(e))return;let t=this._pool,{buffer:n}=e,{byteLength:r}=n,i=t.findIndex(e=>e.byteLength>=r);i<0?t.push(n):(i>0||t.length<this.opts.poolSize)&&t.splice(i,0,n),t.length>this.opts.poolSize&&t.shift()}};function b8(){return[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]}function x8(e,t){let n=e%t;return n<0?t+n:n}var S8=new xd;function C8(e,t,n,r){S8.set(e,t,n);let i=S8.len();return{distance:r/i,normal:new xd(-e/i,-t/i,-n/i)}}function w8(e){return e-Math.fround(e)}var T8;function E8(e,t){let{size:n=1,startIndex:r=0}=t,i=t.endIndex===void 0?e.length:t.endIndex,a=(i-r)/n;T8=y8.allocate(T8,a,{type:Float32Array,size:n*2});let o=r,s=0;for(;o<i;){for(let t=0;t<n;t++){let r=e[o++];T8[s+t]=r,T8[s+t+n]=w8(r)}s+=n*2}return T8.subarray(0,a*n*2)}function ex(e){let t=null,n=!1;for(let r of e)r&&(t?(n||=(t=[[t[0][0],t[0][1]],[t[1][0],t[1][1]]],!0),t[0][0]=Math.min(t[0][0],r[0][0]),t[0][1]=Math.min(t[0][1],r[0][1]),t[1][0]=Math.max(t[1][0],r[1][0]),t[1][1]=Math.max(t[1][1],r[1][1])):t=r);return t}var tx=Math.PI/180,nx=b8(),rx=[0,0,0];function ix(e={}){let t=e.unitsPerWorldUnit??[1,1,1],n=e.unitsPerMeter??t;return{unitsPerWorldUnit:t,unitsPerMeter:n,unitsPerWorldUnit2:e.unitsPerWorldUnit2??[0,0,0],unitsPerMeter2:e.unitsPerMeter2??[0,0,0],metersPerUnit:[1/n[0],1/n[1],1/n[2]]}}function ax({width:e,height:t,orthographic:n,fovyRadians:r,focalDistance:i,padding:a,near:o,far:s}){let c=e/t,l=n?new N().orthographic({fovy:r,aspect:c,focalDistance:i,near:o,far:s}):new N().perspective({fovy:r,aspect:c,near:o,far:s});if(a){let{left:n=0,right:r=0,top:i=0,bottom:o=0}=a,s=m((n+e-r)/2,0,e)-e/2,c=m((i+t-o)/2,0,t)-t/2;l[8]-=s*2/e,l[9]+=c*2/t}return l}var ox=class e{get projectionSignature(){return this.resolution||null}getSubdivisionStep(e){if(!this.resolution||!this.crs||e.signature===this.crs.signature)return 0;switch(this.projectionMode){case F.WEB_MERCATOR:case F.WEB_MERCATOR_AUTO_OFFSET:if(e.coordinateFrame===`geographic`)return 0}let t=e.ellipsoid?.semiMajorAxis??by.ellipsoid.semiMajorAxis,n=2*Math.PI*t/this.resolution;if(e.coordinateFrame===`geographic`)return n/(t*Math.PI/180);{let t=e.xUnit.metersPerUnit,r=e.yUnit.metersPerUnit;return I(typeof t==`number`&&t>0&&typeof r==`number`&&r>0),n/Math.max(t,r)}}getPreprojection(e){if(wy(this.projectionMode,e,this.crs))return{preproject:null,unpreproject:null,packedCrs:e};let t=this.projectionMode===F.CUSTOM_GEOSPATIAL,n=e.signature===`WGS84`,r=e.converter.WGS84,i=t?this.crs.converter.WGS84:null;return{preproject:e=>{let t=n?e:r.to(e),a=i?i.from(i.normalize(t)):t;return[a[0],a[1],a[2]??0]},unpreproject:e=>{let t=i?i.to(e):e,a=n?t:r.from(t);return[a[0],a[1],a[2]??0]},packedCrs:t?this.crs:by}}constructor(e={}){if(this._frustumPlanes={},this.resolution=e.resolution??0,!Number.isFinite(this.resolution)||this.resolution<0)throw Error(`resolution must be finite and non-negative`);this.crs=e.crs,e.targetToCommonMatrix&&(this.targetToCommonMatrix=new N(e.targetToCommonMatrix),this._commonToTargetMatrix=new N(this.targetToCommonMatrix).invert()),this._distanceScaleSampler=typeof e.distanceScales==`function`?e.distanceScales:void 0,this.id=e.id||this.constructor.displayName||`viewport`,this.x=e.x||0,this.y=e.y||0,this.width=e.width||1,this.height=e.height||1,this.zoom=e.zoom||0,this.padding=e.padding;let t=this.crs?[this.crs.xUnit,this.crs.yUnit,this.crs.zUnit].map(e=>e.metersPerUnit??1):void 0;this.distanceScales=ix({unitsPerWorldUnit:t,...this._distanceScaleSampler?this._distanceScaleSampler():e.distanceScales}),this.focalDistance=e.focalDistance||1,this.position=e.position||rx,this.modelMatrix=e.modelMatrix||null,this.isGeospatial=!!this.crs,this._initProps(e),this._initMatrices(e),this.equals=this.equals.bind(this),this.project=this.project.bind(this),this.unproject=this.unproject.bind(this),this.projectPosition=this.projectPosition.bind(this),this.unprojectPosition=this.unprojectPosition.bind(this),this.projectFlat=this.projectFlat.bind(this),this.unprojectFlat=this.unprojectFlat.bind(this)}get subViewports(){return null}get metersPerPixel(){return 1/this.distanceScales.unitsPerMeter[2]/this.scale}get projectionMode(){return F.IDENTITY}equals(t){return t instanceof e?this===t||t.width===this.width&&t.height===this.height&&t.scale===this.scale&&t.projectionMode===this.projectionMode&&t.resolution===this.resolution&&t.projectionSignature===this.projectionSignature&&t.crs?.signature===this.crs?.signature&&f(t.targetToCommonMatrix||nx,this.targetToCommonMatrix||nx)&&f(t.distanceScales.unitsPerMeter,this.distanceScales.unitsPerMeter)&&f(t.projectionMatrix,this.projectionMatrix)&&f(t.viewMatrix,this.viewMatrix):!1}project(e,{topLeft:t=!0}={}){let n=Sv(this.projectPosition(e),this.pixelProjectionMatrix),[r,i]=n,a=t?i:this.height-i;return e.length===2?[r,a]:[r,a,n[2]]}unproject(e,{topLeft:t=!0,targetZ:n}={}){let[r,i,a]=e,o=t?i:this.height-i,s=this.targetToCommonMatrix?this.targetToCommonMatrix.transformAsPoint([0,0,n||0])[2]:n&&n*this.distanceScales.unitsPerWorldUnit[2],c=Cv([r,o,a],this.pixelUnprojectionMatrix,s),[l,u,d]=this.unprojectPosition(c);return Number.isFinite(a)?[l,u,d]:Number.isFinite(n)?[l,u,n]:[l,u]}projectPosition(e,t={}){if(t.sourceCrs)return this._projectPositionFromCRS(e,t.sourceCrs);let n=this.distanceScales.unitsPerWorldUnit;if(this.crs){let t=this.crs.converter.WGS84.from(e);return this._projectTarget([t[0],t[1],t[2]||0])}let[r,i]=this.projectFlat(e);return[r,i,(e[2]||0)*n[2]]}unprojectPosition(e){let t=this.distanceScales.unitsPerWorldUnit;if(this.crs){let t=this.crs.converter.WGS84.to(this._unprojectCommon(e));return[t[0],t[1],t[2]||0]}let[n,r]=this.unprojectFlat(e);return[n,r,(e[2]||0)/t[2]]}projectFlat(e){if(!this.crs)return e;let t=this.crs.converter.WGS84.from(e),n=this._projectTarget([t[0],t[1],0]);return[n[0],n[1]]}unprojectFlat(e){if(!this.crs)return e;let t=this.crs.converter.WGS84.to(this._unprojectCommon([e[0],e[1],0]));return[t[0],t[1]]}getBounds(e={}){let t={targetZ:e.z||0},n=this.unproject([0,0],t),r=this.unproject([this.width,0],t),i=this.unproject([0,this.height],t),a=this.unproject([this.width,this.height],t);return[Math.min(n[0],r[0],i[0],a[0]),Math.min(n[1],r[1],i[1],a[1]),Math.max(n[0],r[0],i[0],a[0]),Math.max(n[1],r[1],i[1],a[1])]}getDistanceScales(e){if(!e)return this.distanceScales;if(this._distanceScaleSampler)return ix(this._distanceScaleSampler(e));if(!this.crs)return this.distanceScales;let t=this.crs.getRenderingScale(e);if(!t)return this.distanceScales;let n=this.targetToCommonMatrix,r=t.map((e,t)=>{let r=t*4;return(n?Math.hypot(n[r],n[r+1],n[r+2]):this.distanceScales.unitsPerWorldUnit[t])/e});return ix({...this.distanceScales,unitsPerMeter:r})}containsPixel({x:e,y:t,width:n=1,height:r=1}){return e<this.x+this.width&&this.x<e+n&&t<this.y+this.height&&this.y<t+r}getFrustumPlanes(){var e;return this._frustumPlanes.near||Object.assign(this._frustumPlanes,(e=this.viewProjectionMatrix,{left:C8(e[3]+e[0],e[7]+e[4],e[11]+e[8],e[15]+e[12]),right:C8(e[3]-e[0],e[7]-e[4],e[11]-e[8],e[15]-e[12]),bottom:C8(e[3]+e[1],e[7]+e[5],e[11]+e[9],e[15]+e[13]),top:C8(e[3]-e[1],e[7]-e[5],e[11]-e[9],e[15]-e[13]),near:C8(e[3]+e[2],e[7]+e[6],e[11]+e[10],e[15]+e[14]),far:C8(e[3]-e[2],e[7]-e[6],e[11]-e[10],e[15]-e[14])})),this._frustumPlanes}panByPosition(e,t,n){return null}_projectPositionFromCRS(e,t){let n=t.signature===by.signature?e:t.converter.WGS84.to(e);return this.projectPosition(n)}_projectTarget(e){return this.targetToCommonMatrix?this.targetToCommonMatrix.transformAsPoint(e,[]):e.map((e,t)=>e*this.distanceScales.unitsPerWorldUnit[t])}_unprojectCommon(e){let t=[e[0],e[1],e[2]||0];return this._commonToTargetMatrix?this._commonToTargetMatrix.transformAsPoint(t,[]):t.map((e,t)=>e/this.distanceScales.unitsPerWorldUnit[t])}_initProps(e){this.crs&&!e.distanceScales&&(this.distanceScales=this.getDistanceScales(this.crs.converter.WGS84.from(this.position)));let t=2**this.zoom;this.scale=t;let{position:n,modelMatrix:r}=e,i=rx;n&&(i=r?new N(r).transformAsVector(n,[]):n),this.center=this._getCenter(e,i)}_getCenter(e,t){return this.projectPosition(t)}_initMatrices(e){var t;let{viewMatrix:n=nx,projectionMatrix:r=null,orthographic:i=!1,fovyRadians:a,fovy:o=75,near:s=.1,far:c=1e3,padding:l=null,focalDistance:u=1}=e;this.viewMatrixUncentered=n,this.viewMatrix=new N().multiplyRight(n).translate(new xd(this.center).negate()),this.projectionMatrix=r||ax({width:this.width,height:this.height,orthographic:i,fovyRadians:a||o*tx,focalDistance:u,padding:l,near:s,far:c});let d=b8();Cd(d,d,this.projectionMatrix),Cd(d,d,this.viewMatrix),this.viewProjectionMatrix=d,this.viewMatrixInverse=Sd([],this.viewMatrix)||this.viewMatrix,this.cameraPosition=(t=this.viewMatrixInverse,[t[12],t[13],t[14]]);let f=b8(),p=b8();Td(f,f,[this.width/2,-this.height/2,1]),wd(f,f,[1,-1,0]),Cd(p,f,this.viewProjectionMatrix),this.pixelProjectionMatrix=p,this.pixelUnprojectionMatrix=Sd(b8(),this.pixelProjectionMatrix),this.pixelUnprojectionMatrix||M.warn(`Pixel project matrix not invertible`)()}};ox.displayName=`Viewport`;var sx=class e extends ox{constructor(t={}){let n=e._getViewportOptions(t);super(n),this.latitude=n.latitude??0,this.longitude=n.longitude??0,this.zoom=n.zoom??0,this.pitch=n.pitch??0,this.bearing=n.bearing??0,this.altitude=n.altitude??1.5,this.fovy=n.fovy??75,this.orthographic=n.orthographic??!1,this._subViewports=n.repeat?[]:null,Object.freeze(this)}static _getViewportOptions(e){let{latitude:t=0,longitude:n=0,zoom:r=0,pitch:i=0,bearing:a=0,nearZMultiplier:o=.1,farZMultiplier:s=1.01,minimumElevation:c=0,nearZ:l,farZ:u,orthographic:d=!1,projectionMatrix:f,worldOffset:p=0,position:h,padding:g}=e,{width:_,height:v,altitude:y=1.5}=e,b=2**r;_||=1,v||=1;let x,S=null;if(f)y=f[5]/2,x=bv(y);else{e.fovy?(x=e.fovy,y=xv(x)):x=bv(y);let n;if(g){let{top:e=0,bottom:t=0}=g;n=[0,m((e+v-t)/2,0,v)-v/2]}let r=h?.[2]||0,a=r-Math.min(0,Number.isFinite(c)?c:0,r);S=function(e){let{width:t,height:n,altitude:r,pitch:i=0,offset:a,center:o,scale:s,nearZMultiplier:c=1,farZMultiplier:l=1}=e,{fovy:u=bv(pv)}=e;r!==void 0&&(u=bv(r));let d=u*cv,f=i*cv,p=xv(u),m=p;o&&(m+=o[2]*s/Math.cos(f)/n);let h=d*(.5+(a?a[1]:0)/n),g=Math.sin(h)*m/Math.sin(rv(Math.PI/2-f-h,.01,Math.PI-.01)),_=Math.sin(f)*g+m,v=m*10,y=Math.min(_*l,v);return{fov:d,aspect:t/n,focalDistance:p,near:c,far:y}}({width:_,height:v,scale:b,center:a&&Number.isFinite(t)?[0,0,a*_v(t)]:void 0,offset:n,pitch:i,fovy:x,nearZMultiplier:o,farZMultiplier:s}),Number.isFinite(l)&&(S.near=l),Number.isFinite(u)&&(S.far=u)}let C=function(e){let{height:t,pitch:n,bearing:r,altitude:i,scale:a,center:o}=e,s=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1];wd(s,s,[0,0,-i]),Ed(s,s,-n*cv),ef(s,s,r*cv);let c=a/t;return Td(s,s,[c,c,c]),o&&wd(s,s,function(e,t){return e[0]=-t[0],e[1]=-t[1],e[2]=-t[2],e}([],o)),s}({height:v,pitch:i,bearing:a,scale:b,altitude:y});p&&(C=new N().translate([512*p,0,0]).multiplyLeft(C));let w=Number.isFinite(n)&&Number.isFinite(t);return{...e,crs:w?vy:void 0,distanceScales:w?hy(n,t):void 0,width:_,height:v,viewMatrix:C,longitude:n,latitude:t,zoom:r,...S,fovy:x,focalDistance:y,altitude:y,orthographic:d}}_getCenter(e,t){return this.crs?new xd(t).scale(this.distanceScales.unitsPerMeter).add(this.projectPosition([e.longitude??0,e.latitude??0,0])):super._getCenter(e,t)}get projectionMode(){return this.crs?this.zoom<12?F.WEB_MERCATOR:F.WEB_MERCATOR_AUTO_OFFSET:F.IDENTITY}projectFlat(e){if(!this.crs)return e;let t=hv(e);return t[1]=m(t[1],-318,830),t}unprojectFlat(e){return this.crs?gv(e):e}getDistanceScales(e){return e&&this.crs?hy(e[0],e[1],!0):this.distanceScales}get subViewports(){if(this._subViewports&&!this._subViewports.length){let t=this.getBounds(),n=Math.floor((t[0]+180)/360),r=Math.ceil((t[2]-180)/360);for(let t=n;t<=r;t++){let n=t?new e({...this,worldOffset:t}):this;this._subViewports.push(n)}}return this._subViewports}projectPosition(e,t={}){if(t.sourceCrs)return this._projectPositionFromCRS(e,t.sourceCrs);let[n,r]=this.projectFlat(e);return[n,r,(e[2]||0)*_v(e[1])]}unprojectPosition(e){let[t,n]=this.unprojectFlat(e);return[t,n,(e[2]||0)/_v(n)]}addMetersToLngLat(e,t){return yv(e,t)}panByPosition(e,t,n){let r=Cv(t,this.pixelUnprojectionMatrix),i=ud([],this.projectFlat(e),function(e,t){return e[0]=-t[0],e[1]=-t[1],e}([],r)),a=ud([],this.center,i),[o,s]=this.unprojectFlat(a);return{longitude:o,latitude:s}}panByPosition3D(e,t){let n=e[2]||0,r=pd([],e,this.unproject(t,{targetZ:n}));return{longitude:this.longitude+r[0],latitude:this.latitude+r[1]}}getBounds(e={}){let t=Ev(this,e.z||0);return[Math.min(t[0][0],t[1][0],t[2][0],t[3][0]),Math.min(t[0][1],t[1][1],t[2][1],t[3][1]),Math.max(t[0][0],t[1][0],t[2][0],t[3][0]),Math.max(t[0][1],t[1][1],t[2][1],t[3][1])]}fitBounds(t,n={}){let{width:r,height:i}=this,{longitude:a,latitude:o,zoom:s}=function(e){let{width:t,height:n,bounds:r,minExtent:i=0,maxZoom:a=24,offset:o=[0,0]}=e,[[s,c],[l,u]]=r,d=wv(e.padding),f=hv([s,rv(u,-fv,fv)]),p=hv([l,rv(c,-fv,fv)]),m=[Math.max(Math.abs(p[0]-f[0]),i),Math.max(Math.abs(p[1]-f[1]),i)],h=[t-d.left-d.right-Math.abs(o[0])*2,n-d.top-d.bottom-Math.abs(o[1])*2];av(h[0]>0&&h[1]>0);let g=h[0]/m[0],_=h[1]/m[1],v=Math.min(a,iv(Math.abs(Math.min(g,_))));av(Number.isFinite(v));let y=2**v,b=(d.left-d.right)/2+o[0],x=(d.top-d.bottom)/2+o[1],S=gv([(p[0]+f[0])/2-b/y,(p[1]+f[1])/2+x/y]);return{longitude:S[0],latitude:S[1],zoom:v}}({width:r,height:i,bounds:t,...n});return new e({width:r,height:i,longitude:a,latitude:o,zoom:s})}};sx.displayName=`WebMercatorViewport`;function cx(e,t,n=!1){let r=t.projectPosition(e);if(n&&t instanceof sx){let[n,i,a=0]=e;r[2]=a*t.getDistanceScales([n,i]).unitsPerMeter[2]}return r}function lx(e,{sourceCrs:t,viewport:n,modelMatrix:r,coordinateOrigin:i,coordinateSystem:a,offsetMode:o=!1}){let[s,c,l=0]=e;switch(r&&([s,c,l]=sf([],[s,c,l,1],r)),a){case`meter-offsets`:if(n.projectionMode===F.CUSTOM_GEOSPATIAL){let e=n.projectPosition(i),t=n.crs.converter.WGS84.from(i),{unitsPerMeter:r}=n.getDistanceScales(t);return[e[0]+s*r[0],e[1]+c*r[1],e[2]+l*r[2]]}return cx(yv(i,[s,c,l]),n,o);case`cartesian`:break;default:if(t){let e=[s+i[0],c+i[1],l+(i[2]||0)],{preproject:r}=n.getPreprojection(t),a=r?r(e):e;return n.projectionMode===F.CUSTOM_GEOSPATIAL?a.map((e,t)=>e*n.distanceScales.unitsPerWorldUnit[t]):cx(a,n,o)}}if(n.projectionMode===F.CUSTOM_GEOSPATIAL){let e=n.distanceScales.unitsPerWorldUnit;return[(s+i[0])*e[0],(c+i[1])*e[1],(l+i[2])*e[2]]}return n.isGeospatial?[s+i[0],c+i[1],l+i[2]]:n.projectPosition([s,c,l])}var ux=[255,255,255],dx=class{constructor(e,t={id:`pass`}){let{id:n}=t;this.id=n,this.device=e,this.props={...t}}setProps(e){Object.assign(this.props,e)}render(e){}cleanup(){}},fx={name:`viewportClear`,source:`struct ViewportClearUniforms {
  color: vec4<f32>,
};
@group(0) @binding(auto) var<uniform> viewportClear: ViewportClearUniforms;
`,uniformTypes:{color:`vec4<f32>`}},px=`@fragment
fn fragmentMain() -> @location(0) vec4<f32> {
  return viewportClear.color;
}
`,mx=class{constructor(e){this.model=new s1(e,{id:`viewport-clear`,geometryType:`triangle`,modules:[fx],source:px})}draw(e,{viewport:t,clearColor:n,clearDepth:r,clearStencil:i,colorMask:a=15}){let o=e.props.framebuffer?.depthStencilAttachment?.texture.format||``,s=i!==!1&&o.includes(`stencil`),c={blend:!1,colorMask:n?a:0,depthWriteEnabled:r!==!1,depthCompare:`always`,...s&&{stencilCompare:`always`,stencilPassOperation:`replace`}},l=r||0;e.setParameters({viewport:[...t,l,l],...s&&{stencilReference:i}}),this.model.shaderInputs.setProps({viewportClear:{color:n||[0,0,0,0]}}),this.model.draw(e,{pipelineParameters:c}),s&&e.setParameters({stencilReference:0})}destroy(){this.model.destroy()}},hx={colorMask:15,blendColorOperation:`add`,blendColorSrcFactor:`one`,blendColorDstFactor:`one-minus-src-alpha`,blendAlphaOperation:`add`,blendAlphaSrcFactor:`one`,blendAlphaDstFactor:`one-minus-src-alpha`},gx={depthWriteEnabled:!0,depthCompare:`less-equal`},_x=class extends dx{constructor(){super(...arguments),this._lastRenderIndex=-1,this._activatedLayers=new Set}render(e){this._render(e)}cleanup(){this._viewportClear?.destroy(),this._viewportClear=void 0}_render(e){if(this.device.type===`webgl`&&e.colorMask!==void 0){let t=e.colorMask;return this.device.withParametersWebGL({colorMask:[!!(t&1),!!(t&2),!!(t&4),!!(t&8)]},()=>this._renderLayers(e))}return this._renderLayers(e)}_renderLayers(e){this._activatedLayers.clear();let{canvasContext:t=this.device.canvasContext}=e,n=e.framebuffer??t.getCurrentFramebuffer();if(!n)return[];let[r,i]=t.getDrawingBufferSize(),a=e.clearCanvas??!0,o=e.clearColor??(a?[0,0,0,0]:!1),s=a?1:!1,c=a?0:!1,l={viewport:[0,0,r,i]};e.scissorRect&&(l.scissorRect=e.scissorRect);let{shaderModuleProps:u,viewports:d,views:f,onViewportActive:p,clearStack:m=!0}=e,h=e.pass||`unknown`,g=this.device.type===`webgpu`;m&&(this._lastRenderIndex=-1);let _=[];if(!d.length)return this.device.beginRenderPass({framebuffer:n,parameters:l,clearColor:o,clearDepth:s,clearStencil:c}).end(),this.device.submit(),_;try{for(let r of d){p?.(r);let i=this._getDrawLayerParams(r,e),a=f&&f[r.id],d=r.subViewports||[r],m=g?d.map(e=>[e]):[d];for(let r of m){let f=this.device.beginRenderPass({framebuffer:n,parameters:l,clearColor:o,clearDepth:s,clearStencil:c});try{for(let o of r){let r=this._drawLayersInViewport(f,{framebuffer:n,canvasContext:t,shaderModuleProps:u,viewport:o,view:o===d[0]?a:void 0,pass:h,layers:e.layers,isPicking:e.isPicking,normalizedColors:e.normalizedColors,colorMask:e.colorMask},i);_.push(r)}}finally{f.end(),g&&this.device.submit()}c=s=o=!1}}return _}finally{g||this.device.submit()}}_drawIntoPass(e,t,n){let{layers:r,shaderModuleProps:i={},canvasContext:a=this.device.canvasContext,framebuffer:o}=n;this._activatedLayers.clear(),this._lastRenderIndex=-1,n.onViewportActive?.(t);let s=this._getDrawLayerParams(t,n);this._drawLayersInViewport(e,{layers:r,shaderModuleProps:i,canvasContext:a,framebuffer:o,viewport:t,pass:n.pass||`unknown`,normalizedColors:n.normalizedColors},s,o?[0,0,o.width,o.height]:void 0)}_getDrawLayerParams(e,{layers:t,pass:n,isPicking:r=!1,layerFilter:i,onLayerEligible:a,cullRect:o,views:s,effects:c,canvasContext:l=this.device.canvasContext,colorMask:u,shaderModuleProps:d},f=!1){let p=[],m=vx(this._lastRenderIndex+1),h={layer:t[0],viewport:e,isPicking:r,renderPass:n,cullRect:o},g={};for(let o=0;o<t.length;o++){let _=t[o],v=this._shouldDrawLayer(_,h,i,g),y={shouldDrawLayer:v};v&&!f&&(y.shouldDrawLayer=!0,a&&n===`screen`&&!r&&_.isDrawable&&a(_,e),y.layerRenderIndex=m(_,v),y.shaderModuleProps=this._getShaderModuleProps(_,c,n,l,d),y.layerParameters={..._.context.device.type===`webgpu`?hx:null,...r&&gx,..._.context.deck?.props.parameters,...s?.[e.id]?.props.parameters,...this.getLayerParameters(_,o,e)},y.renderPassParameters=this.getLayerRenderPassParameters(_,e),u!==void 0&&(y.layerParameters.colorMask=u)),p[o]=y}return p}_drawLayersInViewport(e,{layers:t,shaderModuleProps:n,pass:r,framebuffer:i,canvasContext:a,viewport:o,view:s,isPicking:c,normalizedColors:l=!1,colorMask:u},d,f){let p=f??yx(this.device,{canvasContext:a,shaderModuleProps:n,framebuffer:i,viewport:o});if(s){let{clear:t,clearColor:n,clearDepth:r,clearStencil:a}=s.props;if(t){let t=[0,0,0,0],o=1,s=0;Array.isArray(n)&&!c?t=yf([n[0],n[1],n[2],n[3]??(l?1:255)],!l):n===!1&&(t=!1),r!==void 0&&(o=r),a!==void 0&&(s=a),this.device.type===`webgpu`?(this._viewportClear??=new mx(this.device),this._viewportClear.draw(e,{viewport:p,clearColor:t,clearDepth:o,clearStencil:s,colorMask:u})):this.device.beginRenderPass({framebuffer:i,parameters:{viewport:p,scissorRect:p},clearColor:t,clearDepth:o,clearStencil:s}).end()}}let m={totalCount:t.length,visibleCount:0,compositeCount:0,pickableCount:0};e.setParameters({viewport:p});for(let n=0;n<t.length;n++){let i=t[n],a=d[n],{shouldDrawLayer:s}=a;if(s&&i.props.pickable&&m.pickableCount++,i.isComposite&&m.compositeCount++,i.isDrawable&&a.shouldDrawLayer){let{layerRenderIndex:t,shaderModuleProps:n,layerParameters:s,renderPassParameters:c}=a;m.visibleCount++,this._lastRenderIndex=Math.max(this._lastRenderIndex,t),n.project&&(n.project.viewport=o),i.context.renderPass=e;try{i._drawLayer({renderPass:e,shaderModuleProps:n,uniforms:{layerIndex:t},parameters:s,pipelineParameters:s,renderPassParameters:c})}catch(e){i.raiseError(e,`drawing ${i} to ${r}`)}}}return m}shouldDrawLayer(e){return!0}getShaderModuleProps(e,t,n){return null}getLayerParameters(e,t,n){return e.props.parameters}getLayerRenderPassParameters(e,t){}_shouldDrawLayer(e,t,n,r){if(!e.internalState||!e.isCoordinateSystemLoaded||!(e.props.visible&&this.shouldDrawLayer(e)))return!1;t.layer=e;let i=e.parent;for(;i;){if(!i.isCoordinateSystemLoaded||!i.props.visible||!i.filterSubLayer(t))return!1;t.layer=i,i=i.parent}if(n){let e=t.layer.id;if(e in r||(r[e]=n(t)),!r[e])return!1}return!t.isPicking&&!this._activatedLayers.has(e)&&(this._activatedLayers.add(e),e.activateViewport(t.viewport)),!0}_getShaderModuleProps(e,t,n,r,i){let a=r.cssToDeviceRatio(),o=e.internalState?.propsInTransition||e.props,s={layer:o,picking:{isActive:!1},project:{viewport:e.context.viewport,sizeScale:e.context.layerManager.projectionScaleResources.get(e.context.viewport),devicePixelRatio:a,modelMatrix:o.modelMatrix,coordinateSystem:o.coordinateSystem,sourceCrs:e.internalState.sourceCrs,coordinateOrigin:o.coordinateOrigin,autoWrapLongitude:e.wrapLongitude}};if(t)for(let r of t)bx(s,r.getShaderModuleProps?.(e,s,n));for(let t of e.context.defaultShaderModules)t.name in s||(s[t.name]={});return bx(s,this.getShaderModuleProps(e,t,s),i)}};function vx(e=0,t={}){let n={},r=(i,a)=>{let o=i.props._offset,s=i.id,c=i.parent&&i.parent.id,l;if(c&&!(c in t)&&r(i.parent,!1),c in n){let e=n[c]=n[c]||vx(t[c],t);l=e(i,a),n[s]=e}else Number.isFinite(o)?(l=o+(t[c]||0),n[s]=null):l=e;return a&&l>=e&&(e=l+1),t[s]=l,l};return r}function yx(e,{canvasContext:t=e.canvasContext,shaderModuleProps:n,framebuffer:r,viewport:i}){let a=n?.project?.devicePixelRatio??t.cssToDeviceRatio(),[,o]=t.getDrawingBufferSize(),s=r?r.height:o,c=e.type===`webgpu`?i.y*a:s-(i.y+i.height)*a;return[i.x*a,c,i.width*a,i.height*a]}function bx(e,...t){for(let n of t)if(n)for(let t in n)e[t]?Object.assign(e[t],n[t]):e[t]=n[t];return e}var xx=class extends _x{constructor(){super(...arguments),this.rasterParameters={},this.casterLayers=new Set}draw(e,t,n,r){this.rasterParameters=e.rasterParameters,this._drawIntoPass(e.renderPass,t,{...n,pass:`shadow`,framebuffer:e.framebuffer,effects:void 0,shaderModuleProps:{shadow:r,deckShadowMap:{caster:1,matrix:e.viewProjectionMatrix,...Sx(t)}}})}resetCasterState(e){for(let t of this.casterLayers)t.setShaderModuleProps({shadow:e,deckShadowMap:{caster:0}});this.casterLayers.clear()}shouldDrawLayer(e){let t=e.props.shadowEnabled!==!1&&e.props.operation.includes(`draw`);return t&&this.casterLayers.add(e),t}getLayerParameters(e){return{...e.props.parameters,...this.rasterParameters,blend:!1,cullMode:`none`}}};function Sx(e){return{commonOrigin:e?.center??[0,0,0],unitsPerMeter:e?.getDistanceScales().unitsPerMeter[2]??1}}var Cx=`
layout(std140) uniform deckShadowMapUniforms {
  highp int caster;
  mat4 matrix;
  mat4 viewMatrix;
  vec4 color;
  vec3 commonOrigin;
  float unitsPerMeter;
} deckShadowMap;
`,wx={name:`deckShadowMap`,module:{name:`deckShadowMap`,source:`
struct DeckShadowMapUniforms {
  caster: i32,
  matrix: mat4x4f,
  viewMatrix: mat4x4f,
  color: vec4f,
  commonOrigin: vec3f,
  unitsPerMeter: f32,
};
@group(0) @binding(auto) var<uniform> deckShadowMap: DeckShadowMapUniforms;
`,vs:Cx,fs:Cx,dependencies:[l6,Sp],uniformTypes:{caster:`i32`,matrix:`mat4x4<f32>`,viewMatrix:`mat4x4<f32>`,color:`vec4<f32>`,commonOrigin:`vec3<f32>`,unitsPerMeter:`f32`}},interStageVariables:{deckShadowMap_position:{type:`vec4<f32>`},deckShadowMap_normal:{type:`vec3<f32>`}},injections:{"wgsl:vs:DECKGL_FILTER_GL_POSITION":`
if (geometry.position.w != 0.0 && deckShadowMap.unitsPerMeter > 0.0) {
  let layerOrigin = select(project.commonOrigin, vec3f(0.0),
    project.projectionMode == PROJECTION_MODE_GLOBE_METER_OFFSETS);
  let centeredPosition = geometry.position.xyz + (layerOrigin - deckShadowMap.commonOrigin);
  deckShadowMap_position = vec4f(centeredPosition / deckShadowMap.unitsPerMeter, 1.0);
  deckShadowMap_normal = geometry.normal;
}
if (deckShadowMap.caster != 0) {
  // Vertices without a common-space position must not cast in camera clip space.
  if (deckShadowMap_position.w > 0.0) {
    *position = deckShadowMap.matrix * deckShadowMap_position;
  } else {
    *position = vec4f(0.0, 0.0, 2.0, 1.0);
  }
}
`,"glsl:vs:DECKGL_FILTER_GL_POSITION":`
if (geometry.position.w != 0.0 && deckShadowMap.unitsPerMeter > 0.0) {
  vec3 layerOrigin = project.projectionMode == PROJECTION_MODE_GLOBE_METER_OFFSETS
    ? vec3(0.0) : project.commonOrigin;
  vec3 centeredPosition = geometry.position.xyz + (layerOrigin - deckShadowMap.commonOrigin);
  deckShadowMap_position = vec4(centeredPosition / deckShadowMap.unitsPerMeter, 1.0);
  deckShadowMap_normal = geometry.normal;
}
if (deckShadowMap.caster != 0) {
  // Vertices without a common-space position must not cast in camera clip space.
  if (deckShadowMap_position.w > 0.0) {
    position = deckShadowMap.matrix * deckShadowMap_position;
    // Shadow matrices output WebGPU's [0, 1] clip depth, which receivers compare against.
    // WebGL maps [-1, 1] to the depth buffer, so remap to store the same depth.
    position.z = position.z * 2.0 - position.w;
  } else {
    position = vec4(0.0, 0.0, 2.0, 1.0);
  }
}
`,"wgsl:fs:DECKGL_FILTER_COLOR":`
if (deckShadowMap.caster == 0 && deckShadowMap_position.w > 0.0 && shadow.directionalLightCount > 0) {
  let position = deckShadowMap_position;
  let viewDepth = -(deckShadowMap.viewMatrix * position).z;
  let normal = select(vec3f(0.0, 0.0, 1.0), deckShadowMap_normal,
    dot(deckShadowMap_normal, deckShadowMap_normal) > 0.0);
  var occlusion = 0.0;
  for (var slot = 0; slot < shadow.directionalLightCount; slot++) {
    occlusion += 1.0 - shadow_getDirectionalLightFactor(slot, position.xyz, normal, viewDepth);
  }
  occlusion /= f32(shadow.directionalLightCount);
  let shade = occlusion * deckShadowMap.color.a;
  let alpha = shade + (*color).a * (1.0 - shade);
  // alpha is 0 where nothing shades an invisible pixel
  (*color) = vec4f(mix((*color).rgb, deckShadowMap.color.rgb, shade / max(alpha, 1e-6)), alpha);
}
`,"glsl:fs:DECKGL_FILTER_COLOR":`
if (deckShadowMap.caster == 0 && deckShadowMap_position.w > 0.0 && shadow.directionalLightCount > 0) {
  vec4 position = deckShadowMap_position;
  float viewDepth = -(deckShadowMap.viewMatrix * position).z;
  vec3 normal = dot(deckShadowMap_normal, deckShadowMap_normal) > 0.0
    ? deckShadowMap_normal : vec3(0.0, 0.0, 1.0);
  float occlusion = 0.0;
  for (int slot = 0; slot < 4; slot++) {
    if (slot >= shadow.directionalLightCount) break;
    occlusion += 1.0 - shadow_getDirectionalLightFactor(slot, position.xyz, normal, viewDepth);
  }
  occlusion /= float(shadow.directionalLightCount);
  float shade = occlusion * deckShadowMap.color.a;
  float alpha = shade + color.a * (1.0 - shade);
  // alpha is 0 where nothing shades an invisible pixel
  color = vec4(mix(color.rgb, deckShadowMap.color.rgb, shade / max(alpha, 1e-6)), alpha);
}
`}},Tx={intensity:1},Ex=[{intensity:1,direction:[-1,3,-1]},{intensity:.9,direction:[1,-8,-2.5]}],e5=[0,0,0,200/255],t5=4,n5=class{constructor(e={}){this.id=`lighting-effect`,this.shadowColor=e5,this.shadow=!1,this.directionalLights=[],this.pointLights=[],this.setProps(e)}get useInPicking(){return this.shadow}setup(e){this.context=e;let{device:t,deck:n}=e;this.shadow&&!this.shadowRenderer&&(this.shadowRenderer=new lb(t,{directionalLightCapacity:this._getCastingLights().length,spotLightCapacity:0,pointLightCapacity:0,spotMapSize:1,pointMapSize:1}),this.emptyShadowRenderer=new lb(t,{directionalMapSize:1,directionalLightCapacity:0,spotLightCapacity:0,pointLightCapacity:0,spotMapSize:1,pointMapSize:1}),this.emptyShadowProps=this.emptyShadowRenderer.render({camera:{viewMatrix:new N,projectionMatrix:new N,near:.1,far:1},drawShadowCasters:()=>{}}),this.casterPass=new xx(t),n._addDefaultShaderPlugin(wx))}setProps(e){this.ambientLight=void 0,this.directionalLights=[],this.pointLights=[];for(let t in e){let n=e[t];switch(n.type){case`ambient`:this.ambientLight=n;break;case`directional`:this.directionalLights.push(n);break;case`point`:this.pointLights.push(n)}}this._applyDefaultLights(),this.shadow=this.directionalLights.some(e=>e.castShadows),this.shadowFrame=void 0,this.context&&(this.shadow||this.cleanup(this.context),this.setup(this.context)),this.props=e}preRender(e){if(!this.shadow&&this.context&&this.directionalLights.some(e=>e.castShadows)){this.shadow=!0,this.setup(this.context);return}if(!this.shadow||e.isPicking||!this.shadowRenderer)return;this.shadowFrame=void 0;let t=e.viewports[0];if(!t)return;let n=function(e){let{viewMatrix:t,projectionMatrix:n}=e,{unitsPerMeter:r,commonOrigin:i}=Sx(e),a=r*Math.hypot(t[8],t[9],t[10]),o=n[10],s=n[14],c=n[11]!==0,l=(c?s/(o-1):(s+1)/o)/a,u=(c?s/(o+1):(s-1)/o)/a;return l>0&&u>l&&Number.isFinite(u)?{viewMatrix:new N().scale(1/a).multiplyRight(t).translate(i).scale(r),projectionMatrix:new N(n).scale(a),near:l,far:u}:null}(t);if(!n)return;let{device:r}=this.shadowRenderer,i=this._getCastingLights();this.shadowRenderer.setProps({directionalLightCapacity:i.length});let a=2*t.getDistanceScales().metersPerUnit[2]/t.scale,o=i.map(e=>{let[n,r,i]=e.getProjectedDirection(t);return{direction:[-n,-r,-i],normalBias:a,farFadeFraction:0}}),s=this.shadowRenderer.render({camera:n,directionalLights:o,drawShadowCasters:n=>{this.casterPass.draw(n,t,e,this.emptyShadowProps),n.renderPass.end(),r.submit()}});this.casterPass.resetCasterState(this.emptyShadowProps),this.shadowFrame={shadow:s,camera:n,viewport:t}}getShaderModuleProps(e,t,n=`screen`){let r=this.shadow?this._getShadowModuleProps(n):{};if(n.startsWith(`picking`))return r;let i={enabled:!0,useByteColors:!1,lights:this._getLights(e)},a=e.props.material,o=a===!1||a===null?{unlit:!0}:a;return{...r,lighting:i,phongMaterial:o,gouraudMaterial:o}}cleanup(e){this.shadowRenderer&&(this.shadowRenderer.destroy(),this.emptyShadowRenderer?.destroy(),e.deck._removeDefaultShaderPlugin(wx)),this.shadowRenderer=void 0,this.emptyShadowRenderer=void 0,this.emptyShadowProps=void 0,this.casterPass=void 0,this.shadowFrame=void 0}_getShadowModuleProps(e){let t=e===`screen`||e.startsWith(`terrain-cover-`)&&!e.startsWith(`terrain-cover-picking-`)?this.shadowFrame:void 0;return{shadow:t?.shadow??this.emptyShadowProps,deckShadowMap:{caster:0,viewMatrix:t?.camera.viewMatrix,color:this.shadowColor,...Sx(t?.viewport)}}}_getCastingLights(){let e=this.directionalLights.filter(e=>e.castShadows);return e.length>t5&&(M.warn(`LightingEffect: only ${t5} lights can cast shadows`)(),e.length=t5),e}_applyDefaultLights(){let{ambientLight:e,pointLights:t,directionalLights:n}=this;!e&&t.length===0&&n.length===0&&(this.ambientLight=new p8(Tx),this.directionalLights.push(new v8(Ex[0]),new v8(Ex[1])))}_getLights(e){let t=[];this.ambientLight&&t.push(this.ambientLight);for(let n of this.pointLights)t.push(n.getProjectedLight({layer:e}));for(let n of this.directionalLights)t.push(n.getProjectedLight({layer:e}));let n=e.context?.normalizedColors;return t.map(e=>({...e,color:n&&Array.isArray(e.color)&&e.color!==u8&&e.color!==m8&&e.color!==ux?e.color:vf(e.color)}))}},r5=class{constructor(e,t={}){this.id=`${e.name}-pass`,this.props=t,this.definition=e}setup({device:e}){this.renderer=new b0(e,{effects:[this.definition]})}setProps(e){this.props=e}preRender(){}postRender({inputBuffer:e,swapBuffer:t,framebuffer:n,clearCanvas:r,depthTexture:i,viewports:a}){let o=this.renderer,{device:s}=o,c=e.colorAttachments[0].texture,l=s.commandEncoder;o.resize([e.width,e.height]);let u=this.props,d=i&&!u.bindings?.depthTexture,f=d?{...u.bindings,depthTexture:i}:u.bindings,p=d&&a?.length===1?function(e,t,n){let r=t.projectionMatrix;if(r[11]!==-1||t.subViewports?.some(({projectionMatrix:e})=>[10,11,14].some(t=>e[t]!==r[t])))return n;let i=r[14]/(r[10]-1),a=r[14]/(r[10]+1);if(!(i>0&&a>i&&Number.isFinite(a)))return n;let o={...n};for(let t of[...e.initialPasses?.fragment??[],...e.passes]){let e=t.kind===`fullscreen`?t.shaderPass:t.module;e.uniformTypes?.nearPlane&&e.uniformTypes?.farPlane&&e.bindingLayout?.some(e=>e.name===`depthTexture`)&&(o[e.name]={nearPlane:i,farPlane:a,...n?.[e.name]})}return o}(this.definition,a[0],u.uniforms):u.uniforms,m=()=>o.render({sourceTexture:c,commandEncoder:l,bindings:f,uniforms:p,resetHistory:u.resetHistory}),h=s.type===`webgl`?s.withParametersWebGL({blend:!1},m):m();if(!h)return e;this.outputModel??=new d1(s,{id:`${this.id}-output`,backgroundTexture:h,flipY:s.type===`webgpu`,parameters:{depthWriteEnabled:!1,depthCompare:`always`,blend:!0,blendColorOperation:`add`,blendColorSrcFactor:`one`,blendColorDstFactor:`one-minus-src-alpha`,blendAlphaOperation:`add`,blendAlphaSrcFactor:`one`,blendAlphaDstFactor:`one-minus-src-alpha`}}),this.outputModel.setProps({backgroundTexture:h}),this.outputModel.predraw(l);let g=n===void 0?t:n,_=l.beginRenderPass({framebuffer:g,parameters:{viewport:[0,0,e.width,e.height]},clearColor:n===void 0||r?[0,0,0,0]:!1,clearDepth:s.type!==`webgpu`&&1,clearStencil:!1});try{this.outputModel.draw(_)}finally{_.end()}return s.type===`webgpu`&&s.submit(),g}cleanup(){this.outputModel?.destroy(),this.outputModel=void 0,this.renderer?.destroy(),this.renderer=void 0}},i5={blendColorOperation:`add`,blendColorSrcFactor:`one`,blendColorDstFactor:`zero`,blendAlphaOperation:`add`,blendAlphaSrcFactor:`constant`,blendAlphaDstFactor:`zero`},a5=class extends _x{constructor(){super(...arguments),this._colorEncoderState=null}render(e){return`pickingFBO`in e?this._drawPickingBuffer(e):{decodePickingColor:null,stats:super._render(e)}}_drawPickingBuffer({layers:e,layerFilter:t,views:n,viewports:r,onViewportActive:i,pickingFBO:a,deviceRect:{x:o,y:s,width:c,height:l},cullRect:u,effects:d,pass:f=`picking`,pickZ:p,canvasContext:m,shaderModuleProps:h,clearColor:g}){this.pickZ=p;let _=this._resetColorEncoder(p),v=[o,this.device.type===`webgpu`?a.height-s-l:s,c,l],y=super._render({framebuffer:a,layers:e,layerFilter:t,views:n,viewports:r,onViewportActive:i,cullRect:u,effects:d?.filter(e=>e.useInPicking),pass:f,canvasContext:m,isPicking:!0,shaderModuleProps:h,clearColor:g??[0,0,0,0],colorMask:15,scissorRect:v});return this._colorEncoderState=null,{decodePickingColor:_&&o5.bind(null,_),stats:y}}shouldDrawLayer(e){let{pickable:t,operation:n}=e.props;return t&&n.includes(`draw`)||n.includes(`terrain`)}getShaderModuleProps(e,t,n){return{picking:{isActive:1,isAttribute:this.pickZ,disabledPickingIndices:e.internalState?.disabledPickingIndices},lighting:{enabled:!1}}}getLayerParameters(e,t,n){let r={...e.props.parameters},{pickable:i,operation:a}=e.props;return this._colorEncoderState?i&&a.includes(`draw`)?(Object.assign(r,i5),r.blend=!0,a.includes(`terrain`)&&e.state?._hasPickingCover&&(r.blendAlphaSrcFactor=`one`)):a.includes(`terrain`)&&(e.state?._hasPickingCover?r.blend=!1:Object.assign(r,i5,{blend:!0,blendAlphaSrcFactor:`zero`})):r.blend=!1,r}getLayerRenderPassParameters(e,t){let{pickable:n,operation:r}=e.props;if(this._colorEncoderState&&n&&r.includes(`draw`))return{blendConstant:function(e,t,n){let{byLayer:r,byAlpha:i}=e,a,o=r.get(t);return o?(o.viewports.push(n),a=o.a):(a=r.size+1)<=255?(o={a,layer:t,viewports:[n]},r.set(t,o),i[a]=o):(M.warn(`Too many pickable layers, only picking the first 255`)(),a=0),[0,0,0,a/255]}(this._colorEncoderState,e,t)}}_resetColorEncoder(e){return this._colorEncoderState=e?null:{byLayer:new Map,byAlpha:[]},this._colorEncoderState}};function o5(e,t){let n=e.byAlpha[t[3]];return n&&{pickedLayer:n.layer,pickedViewports:n.viewports,pickedObjectIndex:n.layer.decodePickingColor(t)}}var s5={NO_STATE:`Awaiting state`,MATCHED:`Matched. State transferred from previous layer`,INITIALIZED:`Initialized`,AWAITING_GC:`Discarded. Awaiting garbage collection`,AWAITING_FINALIZATION:`No longer matched. Awaiting garbage collection`,FINALIZED:`Finalized! Awaiting garbage collection`},c5=Symbol.for(`component`),l5=Symbol.for(`propTypes`),u5=Symbol.for(`deprecatedProps`),d5=Symbol.for(`asyncPropDefaults`),f5=Symbol.for(`asyncPropOriginal`),p5=Symbol.for(`asyncPropResolved`),m5=Symbol(`accessorQueries`),h5=Symbol(`rowAccessorColumns`);function g5(e,t=()=>!0){return Array.isArray(e)?_5(e,t,[]):t(e)?[e]:[]}function _5(e,t,n){let r=-1;for(;++r<e.length;){let i=e[r];Array.isArray(i)?_5(i,t,n):t(i)&&n.push(i)}return n}function v5({target:e,source:t,start:n=0,count:r=1}){let i=t.length,a=r*i,o=0;for(let r=n;o<i;o++)e[r++]=t[o];for(;o<a;)o<a-o?(e.copyWithin(n+o,n,n+o),o*=2):(e.copyWithin(n+o,n,n+a-o),o=a);return e}var y5=class{constructor(e,t,n){this._loadCount=0,this._subscribers=new Set,this.id=e,this.context=n,this.setData(t)}subscribe(e){this._subscribers.add(e)}unsubscribe(e){this._subscribers.delete(e)}inUse(){return this._subscribers.size>0}delete(){}getData(){return this.isLoaded?this._error?Promise.reject(this._error):this._content:this._loader.then(()=>this.getData())}setData(e,t){if(e===this._data&&!t)return;this._data=e;let n=++this._loadCount,r=e;typeof e==`string`&&(r=fu(e)),r instanceof Promise?(this.isLoaded=!1,this._loader=r.then(e=>{this._loadCount===n&&(this.isLoaded=!0,this._error=void 0,this._content=e)}).catch(e=>{this._loadCount===n&&(this.isLoaded=!0,this._error=e||!0)})):(this.isLoaded=!0,this._error=void 0,this._content=e);for(let e of this._subscribers)e.onChange(this.getData())}},b5=class{constructor(e){this.protocol=e.protocol||`resource://`,this._context={device:e.device,resourceManager:this},this._resources={},this._consumers={},this._pruneRequest=null}contains(e){return e.startsWith(this.protocol)?!0:e in this._resources}add({resourceId:e,data:t,forceUpdate:n=!1,persistent:r=!0}){let i=this._resources[e];i?i.setData(t,n):(i=new y5(e,t,this._context),this._resources[e]=i),i.persistent=r}remove(e){let t=this._resources[e];t&&(t.delete(),delete this._resources[e])}unsubscribe({consumerId:e,requestId:t}){let n=this._consumers[e];if(n){for(let e of t===void 0?Object.keys(n):[t]){let t=n[e];t&&(this._resources[t.resourceId]?.unsubscribe(t),delete n[e])}Object.keys(n).length||delete this._consumers[e],this.prune()}}subscribe({resourceId:e,onChange:t,consumerId:n,requestId:r=`default`}){let{_resources:i,protocol:a}=this;e.startsWith(a)&&(e=e.replace(a,``),i[e]||this.add({resourceId:e,data:null,persistent:!1}));let o=i[e];if(this._track(n,r,o,t),o)return o.getData()}prune(){this._pruneRequest||=setTimeout(()=>this._prune(),0)}finalize(){for(let e in this._resources)this._resources[e].delete()}_track(e,t,n,r){let i=this._consumers,a=i[e]=i[e]||{},o=a[t],s=o&&o.resourceId&&this._resources[o.resourceId];s&&(s.unsubscribe(o),this.prune()),n&&(o?(o.onChange=r,o.resourceId=n.id):o={onChange:r,resourceId:n.id},a[t]=o,n.subscribe(o))}_prune(){this._pruneRequest=null;for(let e of Object.keys(this._resources)){let t=this._resources[e];!t.persistent&&!t.inUse()&&(t.delete(),delete this._resources[e])}}},x5=class{constructor(e){this.resources=new Map,this.device=e}get(e){if(e.projectionMode!==F.CUSTOM_GEOSPATIAL)return;let t=this.resources.get(e.id);if(t?.signature===e.sizeScaleSignature)return t.resource;let n=performance.now(),r=e.getSizeScaleData(),i=performance.now(),a=this.create(r,64),o=performance.now();return M.log(3,`Size scale sampler [${e.id}] 64×64: generation ${(i-n).toFixed(2)} ms, ${this.device.type===`webgpu`?`buffer`:`texture`} creation/upload submission ${(o-i).toFixed(2)} ms, total ${(o-n).toFixed(2)} ms`)(),t?.resource.destroy(),this.resources.set(e.id,{signature:e.sizeScaleSignature,resource:a}),a}delete(e){this.resources.get(e)?.resource.destroy(),this.resources.delete(e)}destroy(){for(let{resource:e}of this.resources.values())e.destroy();this.resources.clear()}create(e,t){return this.device.type===`webgpu`?this.device.createBuffer({id:`project-size-scale`,data:e,usage:x.STORAGE|x.COPY_DST}):this.device.createTexture({id:`project-size-scale`,width:t,height:t,format:`rgba32uint`,data:new Uint32Array(e.buffer,e.byteOffset,e.length),sampler:{minFilter:`nearest`,magFilter:`nearest`,addressModeU:`clamp-to-edge`,addressModeV:`clamp-to-edge`}})}},S5=`layerManager.setLayers`,C5=`layerManager.activateViewport`,w5=class{constructor(e,t){this._coordinateSystems=new Map,this._lastRenderedLayers=[],this._viewports=new Map,this._layerFilter=null,this._needsRedraw=!1,this._mousePositionListeners=new Set,this._needsUpdate=!1,this._nextLayers=null,this._debug=!1,this._defaultShaderModulesChanged=!1,this.activateViewport=e=>{Cu(C5,this,e);let t=!this.context.viewport;if(this.context.viewport=e||null,e&&t){for(let t of this.layers){let n=t.internalState;n&&this.isViewportReady(t)&&(n.viewport=e,t.setChangeFlags({viewportChanged:!0}))}this.setNeedsUpdate(`viewport available`)}};let{deck:n,stats:r,viewport:i,timeline:a}=t||{};this.layers=[],this.resourceManager=new b5({device:e,protocol:`deck://`}),this.projectionScaleResources=new x5(e),this.context={mousePosition:null,userData:{},layerManager:this,device:e,deck:n,shaderAssembler:(e?.info?.shadingLanguage||`glsl`)===`wgsl`?S6:x6,defaultShaderModules:[S0],defaultShaderPlugins:[],renderPass:void 0,stats:r||new oe({id:`deck.gl`}),viewport:i||null,timeline:a||new rh,resourceManager:this.resourceManager,onError:void 0},Object.seal(this)}finalize(){this.projectionScaleResources.destroy(),this.resourceManager.finalize();for(let e of this.layers)this._finalizeLayer(e);this._coordinateSystems.clear()}needsRedraw(e={clearRedrawFlags:!1}){let t=this._needsRedraw;e.clearRedrawFlags&&(this._needsRedraw=!1);for(let n of this.layers){let r=n.getNeedsRedraw(e);t||=r}return t}needsUpdate(){return this._nextLayers&&this._nextLayers!==this._lastRenderedLayers?`layers changed`:this._defaultShaderModulesChanged?`shader modules changed`:this._needsUpdate}setMousePosition(e){this.context.mousePosition=e;for(let e of this._mousePositionListeners)e()}addMousePositionListener(e){this._mousePositionListeners.add(e)}removeMousePositionListener(e){this._mousePositionListeners.delete(e)}setNeedsRedraw(e){this._needsRedraw=this._needsRedraw||e}setNeedsUpdate(e){this._needsUpdate=this._needsUpdate||e}getLayers({layerIds:e}={}){return e?this.layers.filter(t=>e.find(e=>t.id.indexOf(e)===0)):this.layers}setProps(e){if(`layerFilter`in e&&e.layerFilter!==this._layerFilter&&(this._layerFilter=e.layerFilter,this.setNeedsUpdate(`layerFilter changed`)),`normalizedColors`in e&&e.normalizedColors!==this.context.normalizedColors){this.context.normalizedColors=e.normalizedColors;for(let e of this.layers)e.setNeedsUpdate();this.setNeedsUpdate(`normalizedColors changed`)}`sqlParser`in e&&e.sqlParser!==this.context.sqlParser&&(this.context.sqlParser=e.sqlParser,this.setNeedsUpdate(`SQL parser changed`)),`sqlFunctions`in e&&e.sqlFunctions!==this.context.sqlFunctions&&(this.context.sqlFunctions=e.sqlFunctions,this.setNeedsUpdate(`SQL functions changed`)),`debug`in e&&(this._debug=e.debug),`userData`in e&&(this.context.userData=e.userData),`layers`in e&&(this._nextLayers=e.layers),`onError`in e&&(this.context.onError=e.onError)}setLayers(e,t){if(Cu(S5,this,t,e),!this.context.viewport){this._nextLayers=e,this.setNeedsUpdate(t||`viewport pending`);return}this._nextLayers=null,this._lastRenderedLayers=e;let n=g5(e,Boolean);for(let e of n)e.context=this.context;this._updateLayers(this.layers,n)}updateLayers(){if(!this.context.viewport)return;let e=this.needsUpdate();e&&(this.setNeedsRedraw(`updating layers: ${e}`),this.setLayers(this._nextLayers||this._lastRenderedLayers,e)),this._nextLayers=null}getViewports(){return this.context.deck?.getViewports()||(this.context.viewport?[this.context.viewport]:[])}setViewports(e,t){this._viewports=new Map(t.map(e=>[e.id,null]));for(let t of e)this._viewports.set(t.id,t);this.context.viewport=e[0]||null;for(let e of this.layers){let t=e.internalState;if(!t?.viewport)continue;let n=this._viewports.get(t.viewport.id);n!==null&&n!==t.viewport&&(t.viewport=n,e.setChangeFlags({viewportChanged:!0}))}this.setNeedsUpdate(`viewports changed`)}isViewportReady(e){let t=e.internalState?.viewport;return!t||this._viewports.get(t.id)!==null}addDefaultShaderModule(e){let{defaultShaderModules:t}=this.context;t.find(t=>t.name===e.name)||(t.push(e),this._defaultShaderModulesChanged=!0)}removeDefaultShaderModule(e){let{defaultShaderModules:t}=this.context,n=t.findIndex(t=>t.name===e.name);n>=0&&(t.splice(n,1),this._defaultShaderModulesChanged=!0)}addDefaultShaderPlugin(e){this.context.defaultShaderPlugins.some(t=>t.name===e.name)||(this.context.defaultShaderPlugins.push(e),e.module&&this.addDefaultShaderModule(e.module),this._defaultShaderModulesChanged=!0)}removeDefaultShaderPlugin(e){let t=this.context.defaultShaderPlugins.findIndex(t=>t.name===e.name);t>=0&&(this.context.defaultShaderPlugins.splice(t,1),e.module&&this.removeDefaultShaderModule(e.module),this._defaultShaderModulesChanged=!0)}_handleError(e,t,n){n.raiseError(t,`${e} of ${n}`)}_updateLayers(e,t){let n={};for(let t of e)n[t.id]?M.warn(`Multiple old layers with same id ${t.id}`)():n[t.id]=t;if(this._defaultShaderModulesChanged){for(let t of e)t.setNeedsUpdate(),t.setChangeFlags({extensionsChanged:!0});this._defaultShaderModulesChanged=!1}let r=[];this._updateSublayersRecursively(t,n,r),this._finalizeOldLayers(n);let i=!1;for(let e of r)if(e.hasUniformTransition()){i=`Uniform transition in ${e}`;break}this._needsUpdate=i,this.layers=r}_updateSublayersRecursively(e,t,n){for(let r of e){r.context=this.context;let e=t[r.id];e===null&&M.warn(`Multiple new layers with same id ${r.id}`)(),t[r.id]=null;let i=null;try{this._debug&&e!==r&&r.validateProps(),e?.internalState&&this._transferLayerState(e,r);let t=r.internalState?void 0:this._getInitialViewport(r);this.isViewportReady(r)&&this._resolveLayerCrs(r,t)&&(r.internalState?this._updateLayer(r):this._initializeLayer(r,t)),n.push(r),i=r.internalState&&r.isComposite?r.getSubLayers():null}catch(e){this._handleError(`matching`,e,r)}i&&this._updateSublayersRecursively(i,t,n)}}_getInitialViewport(e){let t=this._viewports.size?this._viewports.values():[this.context.viewport];for(let n of t)if(n&&(!this._layerFilter||this._layerFilter({layer:e.root,viewport:n,isPicking:!1,renderPass:`screen`})))return n}_resolveLayerCrs(e,t){let n=e.internalState?.viewport||t||this.context.viewport,r=(e.props.coordinateSystem??`default`)==="default"?n.isGeospatial?`WGS84`:`cartesian`:e.props.coordinateSystem,i=this._coordinateSystems.get(e.id);if(!i||!Sy(i.coordinateSystem,r)){i={coordinateSystem:r,layer:e},this._coordinateSystems.set(e.id,i);let t=r===n.crs?.signature?n.crs:Cy(r);if(t instanceof Promise){i.pending=t;let n=i;t.then(t=>{this._coordinateSystems.get(e.id)===n&&(n.sourceCrs=t,n.pending=void 0,this.setNeedsUpdate(`source CRS loaded`))},t=>{this._coordinateSystems.get(e.id)===n&&(n.error=t,n.pending=void 0,n.layer.raiseError(t,`loading coordinateSystem`))})}else i.sourceCrs=t}return i.coordinateSystem=r,i.layer=e,e._setSourceCrs(i.pending||i.error?void 0:i.sourceCrs),!i.pending&&!i.error}_finalizeOldLayers(e){for(let t in e){let n=e[t];n&&this._finalizeLayer(n)}}_initializeLayer(e,t){try{e._initialize(t),e.lifecycle=s5.INITIALIZED}catch(t){this._handleError(`initialization`,t,e)}}_transferLayerState(e,t){t._transferState(e),t.lifecycle=s5.MATCHED,t!==e&&(e.lifecycle=s5.AWAITING_GC)}_updateLayer(e){try{e._update()}catch(t){this._handleError(`update`,t,e)}}_finalizeLayer(e){if(this._coordinateSystems.delete(e.id),!e.internalState)e.lifecycle=s5.FINALIZED;else{this._needsRedraw=this._needsRedraw||`finalized ${e}`,e.lifecycle=s5.AWAITING_FINALIZATION;try{e._finalize(),e.lifecycle=s5.FINALIZED}catch(t){this._handleError(`finalization`,t,e)}}}};function T5(e,t,n){let r=new Map;for(let t of e)r.has(t.id)||r.set(t.id,t);let i=new Set,a=t.map(e=>{let t=i.has(e.id);return i.add(e.id),{item:e,previous:r.get(e.id),duplicate:t}});return n&&E5(a,n),{matches:a,removed:e.filter(e=>!i.has(e.id))}}function E5(e,t){for(let{item:n,duplicate:r}of e)r&&M.warn(`Multiple ${t} with same id ${n.id}`)()}var e7=class{constructor(e){this._inProgress=!1,this._handle=null,this.time=0,this.settings={duration:0},this._timeline=e}get inProgress(){return this._inProgress}start(e){this.cancel(),this.settings=e,this._inProgress=!0,this.settings.onStart?.(this)}end(){this._inProgress&&(this._timeline.removeChannel(this._handle),this._handle=null,this._inProgress=!1,this.settings.onEnd?.(this))}cancel(){this._inProgress&&=(this.settings.onInterrupt?.(this),this._timeline.removeChannel(this._handle),this._handle=null,!1)}update(){if(!this._inProgress)return!1;if(this._handle===null){let{_timeline:e,settings:t}=this;this._handle=e.addChannel({delay:e.getTime(),duration:t.duration})}return this.time=this._timeline.getTime(this._handle),this._onUpdate(),this.settings.onUpdate?.(this),this._timeline.isFinished(this._handle)&&this.end(),!0}_onUpdate(){}},t7=()=>{},n7={mode:`preserve`},r7={mode:`hard`},i7={BREAK:1,SNAP_TO_END:2,IGNORE:3},a7=e=>e,o7=i7.BREAK,s7=class{constructor(e){this._onTransitionUpdate=e=>{let{time:t,settings:n}=e;this.propsInTransition=this._getInterpolatedViewState(n,t/n.duration),this.onViewStateChange({viewState:this.propsInTransition,oldViewState:this.props})},this.getControllerState=e.getControllerState,this.propsInTransition=null,this.transition=new e7(e.timeline),this.onViewStateChange=e.onViewStateChange||t7,this.onStateChange=e.onStateChange||t7}finalize(){this.transition.cancel()}getViewportInTransition(){return this.propsInTransition}getTransitionTarget(){let{transition:e}=this;if(!e.inProgress)return null;let t=e.settings,{duration:n}=t;return{viewState:this._getInterpolatedViewState(t,1),remainingTime:Math.max(0,n-e.time)}}processViewStateChange(e){let t=!1,n=this.props;if(this.props=e,!n||this._shouldIgnoreViewportChange(n,e))return!1;if(this._isTransitionEnabled(e)){let r=n;if(this.transition.inProgress){let{interruption:e,endProps:t}=this.transition.settings;r={...n,...e===i7.SNAP_TO_END?t:this.propsInTransition||n}}this._triggerTransition(r,e),t=!0}else this.transition.cancel();return t}updateTransition(){this.transition.update()}_isTransitionEnabled(e){let{transitionDuration:t,transitionInterpolator:n}=e;return(t>0||t===`auto`)&&!!n}_isUpdateDueToCurrentTransition(e){return this.transition.inProgress&&this.propsInTransition?this.transition.settings.interpolator.arePropsEqual(e,this.propsInTransition):!1}_shouldIgnoreViewportChange(e,t){return this.transition.inProgress?this.transition.settings.interruption===i7.IGNORE||this._isUpdateDueToCurrentTransition(t):!this._isTransitionEnabled(t)||t.transitionInterpolator.arePropsEqual(e,t)}_triggerTransition(e,t){let n=this.getControllerState(e,n7),r=this.getControllerState(t,r7).shortestPathFrom(n),i=t.transitionInterpolator,a=i.getDuration?i.getDuration(e,t):t.transitionDuration;if(a===0)return;let o=i.initializeProps(e,r);this.propsInTransition={};let s={duration:a,easing:t.transitionEasing||a7,interpolator:i,interruption:t.transitionInterruption||o7,startProps:o.start,endProps:o.end,onStart:t.onTransitionStart,onUpdate:this._onTransitionUpdate,onInterrupt:this._onTransitionEnd(t.onTransitionInterrupt),onEnd:this._onTransitionEnd(t.onTransitionEnd)};this.transition.start(s),this.onStateChange({inTransition:!0}),this.updateTransition()}_onTransitionEnd(e){return t=>{this.propsInTransition=null,this.onStateChange({inTransition:!1,isZooming:!1,isPanning:!1,isRotating:!1}),e?.(t)}}_getInterpolatedViewState(e,t){let{interpolator:n,startProps:r,endProps:i,easing:a}=e,o=n.interpolateProps(r,i,a(t));return this.getControllerState({...this.props,...o},n7).getViewportProps()}},c7=[`longitude`,`latitude`,`zoom`,`bearing`,`pitch`],l7=[`longitude`,`latitude`,`zoom`],u7=class extends ev{constructor(e={}){let t=Array.isArray(e)?e:e.transitionProps,n=Array.isArray(e)?{}:e;n.transitionProps=Array.isArray(t)?{compare:t,required:t}:t||{compare:c7,required:l7},super(n.transitionProps),this.opts=n}initializeProps(e,t){let n=super.initializeProps(e,t),{makeViewport:r,around:i}=this.opts;if(r&&i){let a=r(e),o=r(t),s=a.unproject(i);n.start.around=i,Object.assign(n.end,{around:o.project(s),aroundPosition:s,width:t.width,height:t.height})}return n}interpolateProps(e,t,n){let r={};for(let i of this._propsToExtract)r[i]=d(e[i]||0,t[i]||0,n);if(t.aroundPosition&&this.opts.makeViewport){let i=this.opts.makeViewport({...t,...r});Object.assign(r,i.panByPosition(t.aroundPosition,d(e.around,t.around,n)))}return r}},d7={transitionDuration:0},f7=300,p7=300,m7=e=>1-(1-e)*(1-e),h7=e=>e===1?1:1-2**(-10*e),g7={WHEEL:[`wheel`],PAN:[`panstart`,`panmove`,`panend`],PINCH:[`pinchstart`,`pinchmove`,`pinchend`],MULTI_PAN:[`multipanstart`,`multipanmove`,`multipanend`],DOUBLE_CLICK:[`dblclick`],DOUBLE_CLICK_DRAG:[`dblclickdragstart`,`dblclickdragmove`,`dblclickdragend`,`dblclickdragcancel`],KEYBOARD:[`keydown`]},_7=[`maxBounds`,`maxBoundsPadding`,`rubberBand`],v7={},y7=class{constructor(e){this.state={},this._events={},this._interactionState={isDragging:!1},this._customEvents=[],this._eventStartBlocked=null,this._panMove=!1,this._multiPanMode=null,this._multiPanStartCenter=null,this._doubleClickDragAnchor=null,this._suppressDoubleClickUntil=0,this.invertPan=!1,this.dragMode=`rotate`,this.inertia=0,this.scrollZoom=!0,this.dragPan=!0,this.dragRotate=!0,this.doubleClickZoom=!0,this.doubleClickDragZoom=!0,this.touchZoom=!0,this.touchRotate=!1,this.multiTouchDrag=null,this.trackpadGesture=!1,this.zoomAround=`pointer`,this.keyboard=!0,this.transitionManager=new s7({...e,getControllerState:(t,n)=>new this.ControllerState({...t,constraintContext:n,makeViewport:e.makeViewport}),onViewStateChange:this._onTransition.bind(this),onStateChange:this._setInteractionState.bind(this)}),this.handleEvent=this.handleEvent.bind(this),this.eventManager=e.eventManager,this.onViewStateChange=e.onViewStateChange||(()=>{}),this.onStateChange=e.onStateChange||(()=>{}),this.makeViewport=e.makeViewport,this.pickPosition=e.pickPosition}set events(e){this.toggleEvents(this._customEvents,!1),this.toggleEvents(e,!0),this._customEvents=e,this.props&&this.setProps(this.props)}finalize(){for(let e in this._events)this._events[e]&&this.eventManager?.off(e,this.handleEvent);this.transitionManager.finalize()}handleEvent(e){this._controllerState=void 0;let t=this._eventStartBlocked;switch(e.type){case`panstart`:return!t&&this._onPanStart(e);case`panmove`:return this._onPan(e);case`panend`:return this._onPanEnd(e);case`pinchstart`:return t||!this._isTrackpadGestureAllowed(e)?!1:this._onPinchStart(e);case`pinchmove`:return this._isTrackpadGestureAllowed(e)?this._onPinch(e):!1;case`pinchend`:return this._isTrackpadGestureAllowed(e)?this._onPinchEnd(e):!1;case`multipanstart`:return!t&&this._onMultiPanStart(e);case`multipanmove`:return this._onMultiPan(e);case`multipanend`:return this._onMultiPanEnd(e);case`dblclick`:return this._onDoubleClick(e);case`dblclickdragstart`:return!t&&this._onDoubleClickDragStart(e);case`dblclickdragmove`:return this._onDoubleClickDrag(e);case`dblclickdragend`:case`dblclickdragcancel`:return this._onDoubleClickDragEnd(e);case`wheel`:return this._onWheel(e);case`keydown`:return this._onKeyDown(e);default:return!1}}get controllerState(){return this._controllerState=this._controllerState||new this.ControllerState({makeViewport:this.makeViewport,...this.props,...this.state}),this._controllerState}getCenter(e){let{x:t,y:n}=this.props,{offsetCenter:r}=e;return[r.x-t,r.y-n]}getZoomPosition(e){if(this.zoomAround===`pointer`)return e;let t=this.makeViewport(this.controllerState.getViewportProps()),[n,r]=Sv(t.center,t.pixelProjectionMatrix);return[n,r]}isPointInBounds(e,t){let{width:n,height:r}=this.props;if(t&&t.handled)return!1;let i=e[0]>=0&&e[0]<=n&&e[1]>=0&&e[1]<=r;return i&&t&&t.stopPropagation(),i}isFunctionKeyPressed(e){let{srcEvent:t}=e;return!!(t.metaKey||t.altKey||t.ctrlKey||t.shiftKey)}isDragging(){return this._interactionState.isDragging||!1}blockEvents(e){let t=setTimeout(()=>{this._eventStartBlocked===t&&(this._eventStartBlocked=null)},e);this._eventStartBlocked=t}setProps(e){e.maxBoundsPadding===void 0&&(e.maxBoundsPadding=null),e.dragMode&&(this.dragMode=e.dragMode);let t=this.props;this.props=e,`transitionInterpolator`in e||(e.transitionInterpolator=this._getTransitionProps().transitionInterpolator),this.transitionManager.processViewStateChange(e);let{inertia:n}=e;this.inertia=Number.isFinite(n)?n:n===!0?f7:0;let{scrollZoom:r=!0,dragPan:i=!0,dragRotate:a=!0,doubleClickZoom:o=!0,doubleClickDragZoom:s=!1,touchZoom:c=!0,touchRotate:l=!1,multiTouchDrag:u=l?`rotate`:null,trackpadGesture:d=!1,zoomAround:f=`pointer`,keyboard:p=!0}=e,m=!!this.onViewStateChange;if(this.toggleEvents(g7.WHEEL,m&&r),this.toggleEvents(g7.PAN,m),this.toggleEvents(g7.PINCH,m&&(c||u===`rotate`)),this.toggleEvents(g7.MULTI_PAN,m&&!!u),this.toggleEvents(g7.DOUBLE_CLICK,m&&o),this.toggleEvents(g7.DOUBLE_CLICK_DRAG,m&&s),this.toggleEvents(g7.KEYBOARD,m&&p),this.scrollZoom=r,this.dragPan=i,this.dragRotate=a,this.doubleClickZoom=o,this.doubleClickDragZoom=s,this.touchZoom=c,this.touchRotate=u===`rotate`,this.multiTouchDrag=u,this.trackpadGesture=d,this.zoomAround=f,this.keyboard=p,(!t||t.height!==e.height||t.width!==e.width||t.maxBounds!==e.maxBounds||t.maxBoundsPadding!==e.maxBoundsPadding)&&e.maxBounds){let t=new this.ControllerState({...e,makeViewport:this.makeViewport}),n=t.getViewportProps();Object.keys(n).some(t=>!j(n[t],e[t],1))&&this.updateViewport(t)}}updateTransition(){this.transitionManager.updateTransition()}_getTransitionTarget(){return this.getTransitionTarget()}getTransitionTarget(){return this.transitionManager.getTransitionTarget()}toggleEvents(e,t){this.eventManager&&e.forEach(e=>{this._events[e]!==t&&(this._events[e]=t,t?this.eventManager.on(e,this.handleEvent):this.eventManager.off(e,this.handleEvent))})}updateViewport(e,t=null,n={}){let r={...e.getViewportProps(),...t},i=this.controllerState!==e;if(this.state=e.getState(),this._setInteractionState(n),i){let e=this.controllerState&&this.controllerState.getViewportProps();this.onViewStateChange&&this.onViewStateChange({viewState:r,interactionState:this._interactionState,oldViewState:e,viewId:this.props.id})}}_onTransition(e){this.onViewStateChange({...e,interactionState:this._interactionState,viewId:this.props.id})}_setInteractionState(e){Object.assign(this._interactionState,e),this.onStateChange(this._interactionState)}_getConstraintContext(e,t){return this.props.rubberBand?{mode:t===`update`?`elastic`:t===`end`?`rebound`:`hard`}:{mode:`hard`}}_getReboundTransition(e,t){if(e.mode!==`rebound`)return null;let n=t.getViewportProps();return Object.keys(n).some(e=>!j(this.props[e],n[e],1))?{...this._getTransitionProps(),transitionDuration:p7,transitionEasing:h7}:null}_onPanStart(e){let t=this.getCenter(e);if(!this.isPointInBounds(t,e))return!1;let n=this.isFunctionKeyPressed(e)||e.rightButton||!1;(this.invertPan||this.dragMode===`pan`)&&(n=!n);let r=n?`pan`:`rotate`,i=this._getConstraintContext(r,`start`),a=n?this.controllerState.panStart({pos:t},i):this.controllerState.rotateStart({pos:t},i);return this._panMove=n,this.updateViewport(a,d7,{isDragging:!0}),!0}_onPan(e){return this.isDragging()?this._panMove?this._onPanMove(e):this._onPanRotate(e):!1}_onPanEnd(e){return this.isDragging()?this._panMove?this._onPanMoveEnd(e):this._onPanRotateEnd(e):!1}_onPanMove(e){if(!this.dragPan)return!1;let t=this.getCenter(e),n=this.controllerState.pan({pos:t},this._getConstraintContext(`pan`,`update`));return this.updateViewport(n,d7,{isDragging:!0,isPanning:!0}),!0}_onPanMoveEnd(e){let{inertia:t}=this;if(this.dragPan&&t&&e.velocity){let n=this.getCenter(e),r=[n[0]+e.velocityX*t/2,n[1]+e.velocityY*t/2],i=this.controllerState.pan({pos:r}).panEnd();this.updateViewport(i,{...this._getTransitionProps(),transitionDuration:t,transitionEasing:m7},{isDragging:!1,isPanning:!0})}else{let e=this.controllerState,t=this._getConstraintContext(`pan`,`end`),n=e.panEnd(t),r=this._getReboundTransition(t,n);this.updateViewport(n,r,{isDragging:!1,isPanning:!!r})}return!0}_onPanRotate(e){if(!this.dragRotate)return!1;let t=this.getCenter(e),n=this.controllerState.rotate({pos:t},this._getConstraintContext(`rotate`,`update`));return this.updateViewport(n,d7,{isDragging:!0,isRotating:!0}),!0}_onPanRotateEnd(e){let{inertia:t}=this;if(this.dragRotate&&t&&e.velocity){let n=this.getCenter(e),r=[n[0]+e.velocityX*t/2,n[1]+e.velocityY*t/2],i=this.controllerState.rotate({pos:r}).rotateEnd();this.updateViewport(i,{...this._getTransitionProps(),transitionDuration:t,transitionEasing:m7},{isDragging:!1,isRotating:!0})}else{let e=this.controllerState,t=this._getConstraintContext(`rotate`,`end`),n=e.rotateEnd(t),r=this._getReboundTransition(t,n);this.updateViewport(n,r,{isDragging:!1,isRotating:!!r})}return!0}_onWheel(e){if(!this.scrollZoom||this.trackpadGesture&&e.device!==`mouse`)return!1;let t=this.getCenter(e);if(!this.isPointInBounds(t,e))return!1;e.srcEvent.preventDefault();let{speed:n=.01,smooth:r=!1}=this.scrollZoom===!0?{}:this.scrollZoom,{delta:i}=e,a=2/(1+Math.exp(-Math.abs(i*n)));i<0&&a!==0&&(a=1/a);let o=this.getZoomPosition(t),s=r?{...this._getTransitionProps({around:o}),transitionDuration:250}:d7,c=this.controllerState.zoom({pos:o,scale:a});return this.updateViewport(c,s,{isZooming:!0,isPanning:!0}),r||this._setInteractionState({isZooming:!1,isPanning:!1}),!0}_onMultiPanStart(e){let{multiTouchDrag:t}=this;if(!t||!this._isMultiPanEventAllowed(e,t))return!1;let n=e.offsetCenter;if(!this.isPointInBounds(this.getCenter(e),e))return!1;let r=e.pointerType===`trackpad`,i={x:n.x-(r?0:e.deltaX),y:n.y-(r?0:e.deltaY)},a={...e,offsetCenter:i},o=this.getCenter(a),s=t===`pan`?this.controllerState.panStart({pos:o},this._getConstraintContext(`pan`,`start`)):this.controllerState.rotateStart({pos:o},this._getConstraintContext(`rotate`,`start`));return this._multiPanMode=t,this._multiPanStartCenter=i,this.updateViewport(s,d7,{isDragging:!0}),!0}_onMultiPan(e){let{mode:t,event:n}=this._getMultiPanEvent(e);return!t||!n||!this.isDragging()?!1:t===`pan`?this._onPanMove(n):this._onPanRotate(n)}_onMultiPanEnd(e){let{mode:t,event:n}=this._getMultiPanEvent(e);if(!t||!n||!this.isDragging())return this._resetMultiPan(),!1;let r=t===`pan`?this._onPanMoveEnd(n):this._onPanRotateEnd(n);return this._resetMultiPan(),r}_isTrackpadGestureAllowed(e){return e.pointerType!==`trackpad`||this.trackpadGesture}_isMultiPanEventAllowed(e,t){return e.pointerType===`trackpad`?this.trackpadGesture&&(t===`pan`?this.dragPan:this.dragRotate):e.pointerType===`touch`&&(t===`pan`?this.dragPan:this.dragRotate)}_getMultiPanEvent(e){let t=this._multiPanMode,n=this._multiPanStartCenter;return!t||!n?{mode:null,event:null}:{mode:t,event:{...e,offsetCenter:{x:n.x+e.deltaX,y:n.y+e.deltaY}}}}_resetMultiPan(){this._multiPanMode=null,this._multiPanStartCenter=null}_onPinchStart(e){this._doubleClickDragAnchor=null;let t=this.getCenter(e);if(!this.isPointInBounds(t,e))return!1;let n=this.controllerState.zoomStart({pos:this.getZoomPosition(t)},this._getConstraintContext(`zoom`,`start`)).rotateStart({pos:t},this._getConstraintContext(`rotate`,`start`));return v7._startPinchRotation=e.rotation,v7._lastPinchEvent=e,this.updateViewport(n,d7,{isDragging:!0}),!0}_onPinch(e){if(!this.touchZoom&&!this.touchRotate||!this.isDragging())return!1;let t=this.controllerState;if(this.touchZoom){let{scale:n}=e,r=this.getCenter(e);t=t.zoom({pos:this.getZoomPosition(r),scale:n},this._getConstraintContext(`zoom`,`update`))}if(this.touchRotate){let{rotation:n}=e;t=t.rotate({deltaAngleX:v7._startPinchRotation-n},this._getConstraintContext(`rotate`,`update`))}return this.updateViewport(t,d7,{isDragging:!0,isPanning:this.touchZoom,isZooming:this.touchZoom,isRotating:this.touchRotate}),v7._lastPinchEvent=e,!0}_onPinchEnd(e){if(!this.isDragging())return!1;let{inertia:t}=this,{_lastPinchEvent:n}=v7;if(this.touchZoom&&t&&n&&e.scale!==n.scale){let r=this.getCenter(e),i=this.getZoomPosition(r),a=this.controllerState.rotateEnd(),o=Math.log2(e.scale),s=2**(o+(o-Math.log2(n.scale))/(e.deltaTime-n.deltaTime)*t/2);a=a.zoom({pos:i,scale:s}).zoomEnd(),this.updateViewport(a,{...this._getTransitionProps({around:i}),transitionDuration:t,transitionEasing:m7},{isDragging:!1,isPanning:this.touchZoom,isZooming:this.touchZoom,isRotating:!1}),this.blockEvents(t)}else{let e=this.controllerState,t=this._getConstraintContext(`zoom`,`end`),n=this._getConstraintContext(`rotate`,`end`),r=e.zoomEnd(t).rotateEnd(n),i=this._getReboundTransition(this.touchZoom?t:n,r);this.updateViewport(r,i,{isDragging:!1,isPanning:!!i&&this.touchZoom,isZooming:!!i&&this.touchZoom,isRotating:!!i&&this.touchRotate})}return v7._startPinchRotation=null,v7._lastPinchEvent=null,!0}_onDoubleClick(e){if(!this.doubleClickZoom||Date.now()<this._suppressDoubleClickUntil)return!1;let t=this.getCenter(e);if(!this.isPointInBounds(t,e))return!1;let n=this.isFunctionKeyPressed(e),r=this.getZoomPosition(t),i=this.controllerState.zoom({pos:r,scale:n?.5:2});return this.updateViewport(i,this._getTransitionProps({around:r}),{isZooming:!0,isPanning:!0}),this.blockEvents(100),!0}_onDoubleClickDragStart(e){if(!this.doubleClickDragZoom)return this._doubleClickDragAnchor=null,!1;let t=this.getCenter(e);if(!this.isPointInBounds(t,e))return this._doubleClickDragAnchor=null,!1;this._doubleClickDragAnchor=this.getZoomPosition(t);let n=this.controllerState.zoomStart({pos:this._doubleClickDragAnchor},this._getConstraintContext(`zoom`,`start`));return e.scale!==1&&(n=n.zoom({pos:this._doubleClickDragAnchor,scale:e.scale},this._getConstraintContext(`zoom`,`update`))),this.updateViewport(n,d7,{isDragging:!0,isPanning:!0,isZooming:!0}),!0}_onDoubleClickDrag(e){let t=this._doubleClickDragAnchor;if(!t)return!1;let n=this.controllerState.zoom({pos:t,scale:e.scale},this._getConstraintContext(`zoom`,`update`));return this.updateViewport(n,d7,{isDragging:!0,isPanning:!0,isZooming:!0}),!0}_onDoubleClickDragEnd(e){if(!this._doubleClickDragAnchor)return!1;this._doubleClickDragAnchor=null;let t=this.controllerState,n=this._getConstraintContext(`zoom`,`end`),r=t.zoomEnd(n),i=this._getReboundTransition(n,r);return this.updateViewport(r,i,{isDragging:!1,isPanning:!!i,isZooming:!!i}),this._suppressDoubleClickUntil=Date.now()+100,this.blockEvents(100),!0}_onKeyDown(e){if(!this.keyboard)return!1;let t=this.isFunctionKeyPressed(e),{zoomSpeed:n,moveSpeed:r,rotateSpeedX:i,rotateSpeedY:a}=this.keyboard===!0?{}:this.keyboard,{controllerState:o}=this,s,c={};switch(e.srcEvent.code){case`Minus`:s=t?o.zoomOut(n).zoomOut(n):o.zoomOut(n),c.isZooming=!0;break;case`Equal`:s=t?o.zoomIn(n).zoomIn(n):o.zoomIn(n),c.isZooming=!0;break;case`ArrowLeft`:t?(s=o.rotateLeft(i),c.isRotating=!0):(s=o.moveLeft(r),c.isPanning=!0);break;case`ArrowRight`:t?(s=o.rotateRight(i),c.isRotating=!0):(s=o.moveRight(r),c.isPanning=!0);break;case`ArrowUp`:t?(s=o.rotateUp(a),c.isRotating=!0):(s=o.moveUp(r),c.isPanning=!0);break;case`ArrowDown`:t?(s=o.rotateDown(a),c.isRotating=!0):(s=o.moveDown(r),c.isPanning=!0);break;default:return!1}return this.updateViewport(s,this._getTransitionProps(),c),!0}_getTransitionProps(e){let{transition:t}=this;return!t||!t.transitionInterpolator?d7:e?{...t,transitionInterpolator:new u7({...e,...t.transitionInterpolator.opts,makeViewport:this.controllerState.makeViewport})}:t}},b7=`default-canvas`,x7=class{constructor(e){this._failedViews=new WeakSet,this.views=[],this.width=100,this.height=100,this.viewState={},this.controllers={},this.timeline=e.timeline,this._viewports=[],this._viewportMap={},this._isUpdating=!1,this._needsRedraw=`First render`,this._needsUpdate=`Initialize`,this._eventManager=e.eventManager,this._eventManagers=e.eventManagers||{},this._viewEventManagers={},this._eventCallbacks={onViewStateChange:e.onViewStateChange,onInteractionStateChange:e.onInteractionStateChange,onViewRemoved:e.onViewRemoved,onError:e.onError},this._pickPosition=e.pickPosition,this._getCanvasContext=e.getCanvasContext,Object.seal(this),this.setProps(e)}finalize(){for(let e in this.controllers){let t=this.controllers[e];t&&t.finalize()}this.controllers={},this.views=[]}needsRedraw(e={clearRedrawFlags:!1}){let t=this._needsRedraw;return e.clearRedrawFlags&&(this._needsRedraw=!1),t}setNeedsUpdate(e){this._needsUpdate=this._needsUpdate||e,this._needsRedraw=this._needsRedraw||e}updateViewStates(){for(let e in this.controllers){let t=this.controllers[e];t&&t.updateTransition()}}getViewports(e){return e?this._viewports.filter(t=>{let n=!e.canvasId||this.getCanvasId(t.id)===e.canvasId,r=!(`x`in e)||t.containsPixel(e);return n&&r}):this._viewports}getViews(){let e={};return this.views.forEach(t=>{e[t.id]=t}),e}getView(e){return this.views.find(t=>t.id===e)}getViewState(e){let t=typeof e==`string`?this.getView(e):e,n=t&&this.viewState[t.getViewStateId()]||this.viewState;return t?t.filterViewState(n):n}getViewport(e){return this._viewportMap[e]}getTransitionTarget(e){let t=this.getView(e),n=t&&this.controllers[e]?._getTransitionTarget(),r=n&&t.makeViewport({viewState:n.viewState,...this._getCanvasDimensions(t)});return r?{...n,viewport:r}:null}getCanvasId(e){let t=typeof e==`string`?this.getView(e):e;return t?this._viewEventManagers[t.id]?.canvasId||this._getCanvasIdFromView(t):void 0}unproject(e,t){let n=this.getViewports(),r={x:e[0],y:e[1]};for(let i=n.length-1;i>=0;--i){let a=n[i];if(a.containsPixel(r)){let n=e.slice();return n[0]-=a.x,n[1]-=a.y,a.unproject(n,t)}}return null}setProps(e){e.views&&this._setViews(e.views),e.viewState&&this._setViewState(e.viewState),(`width`in e||`height`in e)&&this._setSize(e.width,e.height),`pickPosition`in e&&(this._pickPosition=e.pickPosition),`eventManagers`in e&&this._setEventManagers(e.eventManagers||{}),this.updateViewports()}updateViewports(){return this._isUpdating||!this._needsUpdate?!1:(this._update(),!0)}_update(){this._isUpdating=!0;try{this._needsUpdate&&(this._needsUpdate=!1,this._rebuildViewports()),this._needsUpdate&&(this._needsUpdate=!1,this._rebuildViewports())}finally{this._isUpdating=!1}}_hasViewState(e){let t=e.props.viewState;if(t&&typeof t==`object`&&!t.id||this.viewState[e.getViewStateId()])return!0;let n=Object.values(this.viewState);return n.length===0||n.some(e=>!e||typeof e!=`object`||Array.isArray(e))}_setSize(e,t){(e!==this.width||t!==this.height)&&(this.width=e,this.height=t,this.setNeedsUpdate(`Size changed`))}_setViews(e){e=g5(e,Boolean);let t=this.views,{matches:n,removed:r}=T5(t,e);if(e=n.map(({item:e,previous:t})=>t&&!this._failedViews.has(t)&&t.equals(e)?t:e),this._diffViews(e,t)){E5(n,`views`);for(let e of r)this._eventCallbacks.onViewRemoved?.(e.id);this.setNeedsUpdate(`views changed`)}this.views=e;for(let n of e){if(t.includes(n))continue;this._failedViews.delete(n);let e=e=>{this._failedViews.add(n),this.views.includes(n)&&(this._eventCallbacks.onError?this._eventCallbacks.onError(e):M.error(String(e))())};try{let t=n.initialize();t&&t.then(()=>{this.views.includes(n)&&this.setNeedsUpdate(`view initialized`)}).catch(e)}catch(t){e(t)}}}_setViewState(e){e?(j(e,this.viewState,3)||this.setNeedsUpdate(`viewState changed`),this.viewState=e):M.warn("missing `viewState` or `initialViewState`")()}_setEventManagers(e){this._eventManagers!==e&&(this._eventManagers=e,this.setNeedsUpdate(`eventManagers changed`))}_getCanvasIdFromView(e){return e.props.canvasId||this._getCanvasContext?.(e.id)?.id||`default-canvas`}_getCanvasDimensions(e){let[t,n]=(this._getCanvasContext?.(e.id))?.getCSSSize()||[this.width,this.height];return{width:t,height:n}}_getViewEventManager(e){let t=this.getCanvasId(e)||`default-canvas`;return{canvasId:t,eventManager:this._eventManagers[t]||this._eventManager}}_startViewportRebuild(){let e=this.controllers,t=this._viewEventManagers;return this._viewports=[],this.controllers={},this._viewEventManagers={},{oldControllers:e,oldViewEventManagers:t}}_getReusableController(e,t,n){return e&&(t?.canvasId!==n.canvasId||t?.eventManager!==n.eventManager)?(e.finalize(),null):e}_onControllerViewStateChange(e,t){let n=this.getViewState(e)||{},r=e=>{if(!e)return e;let t={...e};for(let e of _7)e in n||delete t[e];return t};this._eventCallbacks.onViewStateChange?.({...t,viewState:r(t.viewState),oldViewState:r(t.oldViewState)})}_createController(e,t){return new t.type({timeline:this.timeline,eventManager:this._getViewEventManager(e).eventManager,onViewStateChange:t=>this._onControllerViewStateChange(e.id,t),onStateChange:this._eventCallbacks.onInteractionStateChange,makeViewport:t=>this.getView(e.id)?.makeViewport({viewState:t,...this._getCanvasDimensions(e)}),pickPosition:(t,n)=>this._pickPosition?.(t,n,e.id)})}_updateController(e,t,n,r){let i=e.controller;if(i&&n){let a={...t,...i,id:e.id,x:n.x,y:n.y,width:n.width,height:n.height};return r&&r.constructor===i.type||(r=this._createController(e,a)),r&&r.setProps(a),r}return null}_rebuildViewports(){let{views:e}=this,{oldControllers:t,oldViewEventManagers:n}=this._startViewportRebuild(),{matches:r}=T5([],e),i=!1;for(let a=e.length;a--;){let o=e[a],{width:s,height:c}=this._getCanvasDimensions(o),l=this.getViewState(o),u=o.makeViewport({viewState:l,width:s,height:c});if(r[a].duplicate){u&&this._viewports.unshift(u);continue}let d=this._getViewEventManager(o);this._viewEventManagers[o.id]=d;let f=this._getReusableController(t[o.id],n[o.id],d),p=!!o.controller&&!!u;p&&!this._hasViewState(o)&&(p=!1),p&&!f&&(i=!0),(i||!p)&&f&&(f.finalize(),f=null),this.controllers[o.id]=p?this._updateController(o,l,u,f):null,u&&this._viewports.unshift(u)}for(let e in t){let n=t[e];n&&!this.controllers[e]&&n.finalize()}this._buildViewportMap()}_buildViewportMap(){this._viewportMap={},this._viewports.forEach(e=>{e.id&&(this._viewportMap[e.id]=this._viewportMap[e.id]||e)})}_diffViews(e,t){return e.length!==t.length||e.some((e,n)=>!e.equals(t[n])||e!==t[n]&&this._failedViews.has(t[n]))}},S7=/^(?:\d+\.?\d*|\.\d+)$/;function C7(e){switch(typeof e){case`number`:if(!Number.isFinite(e))throw Error(`Could not parse position string ${e}`);return{type:`literal`,value:e};case`string`:try{return new e9(E7(e)).parseExpression()}catch(t){let n=t instanceof Error?t.message:String(t);throw Error(`Could not parse position string ${e}: ${n}`)}default:throw Error(`Could not parse position string ${e}`)}}function w7(e,t){switch(e.type){case`literal`:return e.value;case`percentage`:return Math.round(e.value*t);case`binary`:let n=w7(e.left,t),r=w7(e.right,t);return e.operator===`+`?n+r:n-r;default:throw Error(`Unknown layout expression type`)}}function T7(e,t){return w7(e,t)}function E7(e){let t=[],n=0;for(;n<e.length;){let r=e[n];if(/\s/.test(r))n++;else if(r===`+`||r===`-`||r===`(`||r===`)`||r===`%`)t.push({type:`symbol`,value:r}),n++;else if(t9(r)||r===`.`){let i=n,a=r===`.`;for(n++;n<e.length;){let t=e[n];if(t9(t))n++;else if(t===`.`&&!a)a=!0,n++;else break}let o=e.slice(i,n);if(!S7.test(o))throw Error(`Invalid number token`);t.push({type:`number`,value:parseFloat(o)})}else if(n9(r)){let r=n;for(;n<e.length&&n9(e[n]);)n++;let i=e.slice(r,n).toLowerCase();t.push({type:`word`,value:i})}else throw Error(`Invalid token in position string`)}return t}var e9=class{constructor(e){this.index=0,this.tokens=e}parseExpression(){let e=this.parseBinaryExpression();if(this.index<this.tokens.length)throw Error(`Unexpected token at end of expression`);return e}parseBinaryExpression(){let e=this.parseFactor(),t=this.peek();for(;r9(t);){this.index++;let n=this.parseFactor();e={type:`binary`,operator:t.value,left:e,right:n},t=this.peek()}return e}parseFactor(){let e=this.peek();if(!e)throw Error(`Unexpected end of expression`);if(e.type===`symbol`&&e.value===`+`)return this.index++,this.parseFactor();if(e.type===`symbol`&&e.value===`-`)return this.index++,{type:`binary`,operator:`-`,left:{type:`literal`,value:0},right:this.parseFactor()};if(e.type===`symbol`&&e.value===`(`){this.index++;let e=this.parseBinaryExpression();if(!this.consumeSymbol(`)`))throw Error(`Missing closing parenthesis`);return e}if(e.type===`word`&&e.value===`calc`){if(this.index++,!this.consumeSymbol(`(`))throw Error(`Missing opening parenthesis after calc`);let e=this.parseBinaryExpression();if(!this.consumeSymbol(`)`))throw Error(`Missing closing parenthesis`);return e}if(e.type===`number`){this.index++;let t=e.value,n=this.peek();return n&&n.type===`symbol`&&n.value===`%`?(this.index++,{type:`percentage`,value:t/100}):(n&&n.type===`word`&&n.value===`px`&&this.index++,{type:`literal`,value:t})}throw Error(`Unexpected token in expression`)}consumeSymbol(e){let t=this.peek();return t&&t.type===`symbol`&&t.value===e?(this.index++,!0):!1}peek(){return this.tokens[this.index]||null}};function t9(e){return e>=`0`&&e<=`9`}function n9(e){return e>=`a`&&e<=`z`||e>=`A`&&e<=`Z`}function r9(e){return!(!e||e.type!==`symbol`||e.value!==`+`&&e.value!==`-`)}function i9(e,...t){let n=Object.assign(Object.create({id:e}),...t);return n.id===void 0&&delete n.id,n}function a9(e,t){e=e.slice();for(let n=0;n<t.length;n++){let r=t[n];Number.isFinite(r)&&(e[n]=r)}return e}var o9=class{constructor(e){let{id:t,x:n=0,y:r=0,width:i=`100%`,height:a=`100%`,padding:o=null}=e;this.id=t||this.constructor.displayName||`view`;let s=Object.prototype.hasOwnProperty.call(e,`id`)?e.id:void 0;this.props=i9(this.id,e,{id:s||void 0}),this._x=C7(n),this._y=C7(r),this._width=C7(i),this._height=C7(a),this._padding=o&&{left:C7(o.left||0),right:C7(o.right||0),top:C7(o.top||0),bottom:C7(o.bottom||0)},this.equals=this.equals.bind(this),Object.seal(this)}initialize(){}equals(e){return this===e||this.constructor===e.constructor&&j({...this.props,id:this.id},{...e.props,id:e.id},2)}clone(e){return new this.constructor({...this.props,...e})}makeViewport({width:e,height:t,viewState:n}){n=this.filterViewState(n);let r=this.getDimensions({width:e,height:t});return!r.height||!r.width?null:new(this.getViewportType(n))({...n,...this.props,id:this.id,...r})}getViewStateId(){let{viewState:e}=this.props;return typeof e==`string`?e:e?.id||this.id}filterViewState(e){return this.props.viewState&&typeof this.props.viewState==`object`?this.props.viewState.id?function(e,t){let n={...e};for(let e in t)e!==`id`&&(n[e]=Array.isArray(n[e])&&Array.isArray(t[e])?a9(n[e],t[e]):t[e]);return n}(e,this.props.viewState):this.props.viewState:e}getDimensions({width:e,height:t}){let n={x:T7(this._x,e),y:T7(this._y,t),width:T7(this._width,e),height:T7(this._height,t)};return this._padding&&(n.padding={left:T7(this._padding.left,e),top:T7(this._padding.top,t),right:T7(this._padding.right,e),bottom:T7(this._padding.bottom,t)}),n}get controller(){let e=this.props.controller;return e?e===!0?{type:this.ControllerType}:typeof e==`function`?{type:e}:{type:this.ControllerType,...e}:null}},s9=Symbol(`constraintAround`),c9=class{constructor(e,t,n,r){this.makeViewport=n,this._viewportProps=this.applyConstraints(e,r),this._state=t}getViewportProps(){return this._viewportProps}getState(){return this._state}};function l9(e,t,n){let r=e-t;return r&&Number.isFinite(r)?t+r*n/(n+Math.abs(r)):t}function u9(e,t,n){let r=T7(C7(n?.left??0),e),i=T7(C7(n?.right??0),e),a=T7(C7(n?.top??0),t),o=T7(C7(n?.bottom??0),t);return{x:r,y:a,width:e-r-i,height:t-a-o}}var d9=5,f9=1.2,p9=512,m9=[[-1/0,-90],[1/0,90]],h9=1;function g9([e,t]){if(Math.abs(t)>90&&(t=Math.sign(t)*90),Number.isFinite(e)){let[n,r]=hv([e,t]);return[n,m(r,0,p9)]}let[,n]=hv([0,t]);return[e,m(n,0,p9)]}var _9=class extends c9{constructor(e){let{width:t,height:n,latitude:r,longitude:i,zoom:a,bearing:o=0,pitch:s=0,altitude:c=1.5,position:l=[0,0,0],maxZoom:u=20,minZoom:d=0,maxPitch:f=60,minPitch:p=0,startPanLngLat:m,startZoomLngLat:h,startRotatePos:g,startRotateLngLat:_,startBearing:v,startPitch:y,startZoom:b,normalize:x=!0,rubberBand:S=!1}=e,{[s9]:C}=e;I(Number.isFinite(i)),I(Number.isFinite(r)),I(Number.isFinite(a));let w=e.maxBounds||(x?m9:null),T=e.maxBoundsPadding||null;super({width:t,height:n,latitude:r,longitude:i,zoom:a,bearing:o,pitch:s,altitude:c,maxZoom:u,minZoom:d,maxPitch:f,minPitch:p,normalize:x,position:l,maxBounds:w,maxBoundsPadding:T,rubberBand:S,[s9]:C},{startPanLngLat:m,startZoomLngLat:h,startRotatePos:g,startRotateLngLat:_,startBearing:v,startPitch:y,startZoom:b},e.makeViewport,e.constraintContext),this.getAltitude=e.getAltitude}panStart({pos:e},t){return this._getUpdatedState({startPanLngLat:this._unproject(e)},t)}pan({pos:e,startPos:t},n){let r=this.getState().startPanLngLat||this._unproject(t);if(!r)return this;let i=this.makeViewport(this.getViewportProps()).panByPosition(r,e);return this._getUpdatedState(i,n)}panEnd(e){return this._getUpdatedState({startPanLngLat:null},e)}rotateStart({pos:e}){let t=this.getAltitude?.(e);return this._getUpdatedState({startRotatePos:e,startRotateLngLat:t===void 0?void 0:this._unproject3D(e,t),startBearing:this.getViewportProps().bearing,startPitch:this.getViewportProps().pitch})}rotate({pos:e,deltaAngleX:t=0,deltaAngleY:n=0}){let{startRotatePos:r,startRotateLngLat:i,startBearing:a,startPitch:o}=this.getState(),s;if(!r||a===void 0||o===void 0)return this;if(s=e?this._getNewRotation(e,r,o,a):{bearing:a+t,pitch:o+n},i){let e=this.makeViewport({...this.getViewportProps(),...s}),t=`panByPosition3D`in e?`panByPosition3D`:`panByPosition`;return this._getUpdatedState({...s,...e[t](i,r)})}return this._getUpdatedState(s)}rotateEnd(){return this._getUpdatedState({startRotatePos:null,startRotateLngLat:null,startBearing:null,startPitch:null})}zoomStart({pos:e},t){return this._getUpdatedState({startZoomLngLat:this._unproject(e),startZoom:this.getViewportProps().zoom},t)}zoom({pos:e,startPos:t,scale:n},r){let{startZoom:i,startZoomLngLat:a}=this.getState();return(a||=(i=this.getViewportProps().zoom,this._unproject(t)||this._unproject(e)))?this._getUpdatedState({zoom:i+Math.log2(n),[s9]:{position:a,screenPosition:e}},r):this}zoomEnd(e){return this._getUpdatedState({startZoomLngLat:null,startZoom:null},e)}zoomIn(e=2,t){return this._zoomFromCenter(e,t)}zoomOut(e=2,t){return this._zoomFromCenter(1/e,t)}moveLeft(e=100,t){return this._panFromCenter([e,0],t)}moveRight(e=100,t){return this._panFromCenter([-e,0],t)}moveUp(e=100,t){return this._panFromCenter([0,e],t)}moveDown(e=100,t){return this._panFromCenter([0,-e],t)}rotateLeft(e=15){return this._getUpdatedState({bearing:this.getViewportProps().bearing-e})}rotateRight(e=15){return this._getUpdatedState({bearing:this.getViewportProps().bearing+e})}rotateUp(e=10){return this._getUpdatedState({pitch:this.getViewportProps().pitch+e})}rotateDown(e=10){return this._getUpdatedState({pitch:this.getViewportProps().pitch-e})}shortestPathFrom(e){let t=e.getViewportProps(),n={...this.getViewportProps()},{bearing:r,longitude:i}=n;return Math.abs(r-t.bearing)>180&&(n.bearing=r<0?r+360:r-360),Math.abs(i-t.longitude)>180&&(n.longitude=i<0?i+360:i-360),n}applyConstraints(e,t){let n=e[s9];delete e[s9];let{maxPitch:r,minPitch:i,pitch:a,bearing:o,normalize:s,maxBounds:c,rubberBand:l}=e;s&&(o<-180||o>180)&&(e.bearing=x8(o+180,360)-180),e.pitch=m(a,i,r);let u=this._constrainZoom(e.zoom,e),d=l&&t?.mode===`elastic`;if(e.zoom=t?.mode===`preserve`?e.zoom:d?l9(e.zoom,u,h9):u,n){let t=this.makeViewport(e);Object.assign(e,t.panByPosition(n.position,n.screenPosition))}if(s&&(e.longitude<-180||e.longitude>180)&&(e.longitude=x8(e.longitude+180,360)-180),c){let n=u9(e.width,e.height,e.maxBoundsPadding),r=function(e,t,n){let[r,i]=e.project(t);return r=Number.isFinite(r)?r:e.width/2,i=Number.isFinite(i)?i:e.height/2,{left:r-n.x,right:n.x+n.width-r,top:i-n.y,bottom:n.y+n.height-i}}(this.makeViewport({...e,bearing:0,pitch:0}),[e.longitude,e.latitude],n),i=g9(c[0]),a=g9(c[1]),o=2**e.zoom,s=[i[0]+r.left/o,i[1]+r.bottom/o],l=[a[0]-r.right/o,a[1]-r.top/o],u=g9([e.longitude,e.latitude]),f=[m(u[0],s[0],l[0]),m(u[1],s[1],l[1])],p=u.slice();if(n.width>=0&&(p[0]=t?.mode===`preserve`?u[0]:d?l9(u[0],f[0],n.width/2/o):f[0]),n.height>=0&&(p[1]=t?.mode===`preserve`?u[1]:d?l9(u[1],f[1],n.height/2/o):f[1]),p[0]!==u[0]||p[1]!==u[1]){let[t,n]=gv(p);p[0]!==u[0]&&(e.longitude=t),p[1]!==u[1]&&(e.latitude=n)}}return e}_constrainZoom(e,t){t||=this.getViewportProps();let{maxZoom:n,maxBounds:r}=t,i=r!==null&&t.width>0&&t.height>0,{minZoom:a}=t;if(i){let e=u9(t.width,t.height,t.maxBoundsPadding),i=g9(r[0]),o=g9(r[1]),s=o[0]-i[0],c=o[1]-i[1];e.width>0&&Number.isFinite(s)&&s>0&&(a=Math.max(a,Math.log2(e.width/s))),e.height>0&&Number.isFinite(c)&&c>0&&(a=Math.max(a,Math.log2(e.height/c))),a>n&&(a=n)}return m(e,a,n)}_zoomFromCenter(e,t){let{width:n,height:r}=this.getViewportProps();return this.zoom({pos:[n/2,r/2],scale:e},t)}_panFromCenter(e,t){let{width:n,height:r}=this.getViewportProps();return this.pan({startPos:[n/2,r/2],pos:[n/2+e[0],r/2+e[1]]},t)}_getUpdatedState(e,t){return new this.constructor({makeViewport:this.makeViewport,...this.getViewportProps(),...this.getState(),...e,constraintContext:t})}_unproject(e){let t=this.makeViewport(this.getViewportProps());return e&&t.unproject(e)}_unproject3D(e,t){return this.makeViewport(this.getViewportProps()).unproject(e,{targetZ:t})}_getNewRotation(e,t,n,r){let i=e[0]-t[0],a=e[1]-t[1],o=e[1],s=t[1],{width:c,height:l}=this.getViewportProps(),u=i/c,d=0;a>0?Math.abs(l-s)>d9&&(d=a/(s-l)*f9):a<0&&s>d9&&(d=1-o/s),d=m(d,-1,1);let{minPitch:f,maxPitch:p}=this.getViewportProps(),h=r+180*u,g=n;return d>0?g=n+d*(p-n):d<0&&(g=n-d*(f-n)),{pitch:g,bearing:h}}},v9=class extends y7{constructor(){super(...arguments),this.ControllerState=_9,this.transition={transitionDuration:300,transitionInterpolator:new u7({transitionProps:{compare:[`longitude`,`latitude`,`zoom`,`bearing`,`pitch`,`position`],required:[`longitude`,`latitude`,`zoom`]}})},this.dragMode=`pan`,this.rotationPivot=`center`,this._getAltitude=e=>{if(this.rotationPivot===`2d`)return 0;if(this.rotationPivot===`3d`&&this.pickPosition){let{x:t,y:n}=this.props,r=this.pickPosition(t+e[0],n+e[1]);if(r&&r.coordinate&&r.coordinate.length>=3)return r.coordinate[2]}}}setProps(e){`rotationPivot`in e&&(this.rotationPivot=e.rotationPivot||`center`),e.getAltitude=this._getAltitude,e.position=e.position||[0,0,0],e.maxBounds=e.maxBounds||(e.normalize===!1?null:m9),super.setProps(e)}updateViewport(e,t=null,n={}){let r=e.getState();n.isDragging&&r.startRotateLngLat?n={...n,rotationPivotPosition:r.startRotateLngLat}:n.isDragging===!1&&(n={...n,rotationPivotPosition:void 0}),super.updateViewport(e,t,n)}},y9=class extends o9{constructor(e={}){super(e)}getViewportType(){return sx}get ControllerType(){return v9}};y9.displayName=`MapView`;var b9=new n5,x9=class{constructor(e){this._resolvedEffects=[],this._defaultEffects=[],this.effects=[],this._context=e,this._needsRedraw=`Initial render`,this._setEffects([])}addDefaultEffect(e){let t=this._defaultEffects;if(!t.find(t=>t.id===e.id)){let n=t.findIndex(t=>function(e,t){return(e.order??1/0)-(t.order??1/0)}(t,e)>0);n<0?t.push(e):t.splice(n,0,e),e.setup(this._context),this._setEffects(this.effects)}}setProps(e){`effects`in e&&(j(e.effects,this.effects,1)||this._setEffects(e.effects))}needsRedraw(e={clearRedrawFlags:!1}){let t=this._needsRedraw;return e.clearRedrawFlags&&(this._needsRedraw=!1),t}getEffects(){return this._resolvedEffects}_setEffects(e){let t={};for(let e of this.effects)t[e.id]=e;let n=[];for(let r of e){let e=t[r.id],i=r;e&&e!==r?e instanceof r5&&r instanceof r5&&e.definition!==r.definition?(r.setup(this._context),e.cleanup()):e.setProps?(e.setProps(r.props),i=e):e.cleanup(this._context):e||r.setup(this._context),n.push(i),delete t[r.id]}for(let e in t)t[e].cleanup(this._context);this.effects=n,this._resolvedEffects=n.concat(this._defaultEffects),e.some(e=>e instanceof n5)||this._resolvedEffects.push(b9),this._needsRedraw=`effects changed`}finalize(){for(let e of this._resolvedEffects)e.cleanup(this._context);this.effects.length=0,this._resolvedEffects.length=0,this._defaultEffects.length=0}},S9=class extends _x{shouldDrawLayer(e){let{operation:t}=e.props;return t.includes(`draw`)||t.includes(`terrain`)}render(e){return this._render(e)}},C9=`deckRenderer.renderLayers`,w9=class{constructor(e,t={}){this.normalizedColors=!1,this.device=e,this.stats=t.stats,this.layerFilter=null,this.drawPickingColors=!1,this.drawLayersPass=new S9(e),this.pickLayersPass=new a5(e),this.renderCount=0,this._needsRedraw=`Initial render`,this.renderBuffers=[],this.lastPostProcessEffect=null}setProps(e){let t=e.normalizedColors??!1;this.normalizedColors!==t&&(this.normalizedColors=t,this._needsRedraw=`normalizedColors changed`),this.layerFilter!==e.layerFilter&&(this.layerFilter=e.layerFilter,this._needsRedraw=`layerFilter changed`),this.drawPickingColors!==e.drawPickingColors&&(this.drawPickingColors=e.drawPickingColors,this._needsRedraw=`drawPickingColors changed`)}renderLayers(e){let t=e.canvasContext??this.device.canvasContext,n=e.framebuffer??t?.getCurrentFramebuffer();if(!n)return;let r=this.drawPickingColors?this.pickLayersPass:this.drawLayersPass,i={layerFilter:this.layerFilter,isPicking:this.drawPickingColors,normalizedColors:this.normalizedColors,...e,framebuffer:n};if(!e.viewports.length){let e=r.render(i),t=`stats`in e?e.stats:e;this._updateStats(t);return}i.effects&&this._preRender(i.effects,i);let a=this.lastPostProcessEffect?this.renderBuffers[0]:i.framebuffer;this.lastPostProcessEffect&&(i.clearColor=[0,0,0,0],i.clearCanvas=!0);let o=r.render({...i,framebuffer:a}),s=`stats`in o?o.stats:o;i.effects&&(this.lastPostProcessEffect&&(i.clearCanvas=e.clearCanvas===void 0||e.clearCanvas),this._postRender(i.effects,i)),this.renderCount++,Cu(C9,this,s,e),this._updateStats(s)}needsRedraw(e={clearRedrawFlags:!1}){let t=this._needsRedraw;return e.clearRedrawFlags&&(this._needsRedraw=!1),t}finalize(){this.drawLayersPass.cleanup(),this.pickLayersPass.cleanup();let{renderBuffers:e}=this;for(let t of e)t.destroy();e.length=0}_updateStats(e){if(!this.stats)return;let t=0;for(let{visibleCount:n}of e)t+=n;this.stats.get(`Layers rendered`).addCount(t)}_preRender(e,t){this.lastPostProcessEffect=null,t.preRenderStats=t.preRenderStats||{};for(let n of e)t.preRenderStats[n.id]=n.preRender(t),n.postRender&&(this.lastPostProcessEffect=n.id);this.lastPostProcessEffect&&this._resizeRenderBuffers(t.canvasContext)}_resizeRenderBuffers(e=this.device.canvasContext){let{renderBuffers:t}=this,n=e.getDrawingBufferSize(),[r,i]=n;t.length===0&&[0,1].map(e=>{let n=this.device.createTexture({sampler:{minFilter:`linear`,magFilter:`linear`},width:r,height:i});t.push(this.device.createFramebuffer({id:`deck-renderbuffer-${e}`,colorAttachments:[n],...this.device.type===`webgpu`?{depthStencilAttachment:`depth24plus`}:{}}))});for(let e of t)e.resize(n)}_postRender(e,t){let{renderBuffers:n}=this,{framebuffer:r}=t,i={...t,inputBuffer:n[0],swapBuffer:n[1],depthTexture:n[0]?.depthStencilAttachment?.texture};for(let t of e)if(t.postRender){i.framebuffer=t.id===this.lastPostProcessEffect?r:void 0;let e=t.postRender(i);i.inputBuffer=e,i.swapBuffer=e===n[0]?n[1]:n[0]}}},T9={pickedColor:null,pickedObjectIndex:-1};function E9({pickedColors:e,decodePickingColor:t,deviceX:n,deviceY:r,deviceRadius:i,deviceRect:a}){let{x:o,y:s,width:c,height:l}=a,u=i*i,d=-1,f=0;for(let t=0;t<l;t++){let i=t+s-r,a=i*i;if(a>u)f+=4*c;else for(let t=0;t<c;t++){if(e[f+3]-1>=0){let e=t+o-n,r=e*e+a;r<=u&&(u=r,d=f)}f+=4}}if(d>=0){let n=e.slice(d,d+4),r=t(n);if(r){let e=Math.floor(d/4/c),t=d/4-e*c;return{...r,pickedColor:n,pickedX:o+t,pickedY:s+e}}M.error(`Picked non-existent layer. Is picking buffer corrupt?`)()}return T9}function eS({pickedColors:e,decodePickingColor:t}){let n=new Map;if(e){for(let r=0;r<e.length;r+=4)if(e[r+3]-1>=0){let i=e.slice(r,r+4),a=i.join(`,`);if(!n.has(a)){let e=t(i);e?n.set(a,{...e,pickedColor:i}):M.error(`Picked non-existent layer. Is picking buffer corrupt?`)()}}}return Array.from(n.values())}function tS({pickInfo:e,viewports:t,pixelRatio:n,x:r,y:i,z:a}){let o=t[0],s;if(t.length>1&&(o=function(e,t){for(let n=e.length-1;n>=0;n--){let r=e[n];if(r.containsPixel(t))return r}return e[0]}(e?.pickedViewports||t,{x:r,y:i})),o){let e=[r-o.x,i-o.y];a!==void 0&&(e[2]=a);try{(s=o.unproject(e)).every(Number.isFinite)||(s=null)}catch{s=null}}return{color:null,layer:null,viewport:o,index:-1,picked:!1,x:r,y:i,pixel:[r,i],coordinate:s,devicePixel:e&&`pickedX`in e?[e.pickedX,e.pickedY]:void 0,pixelRatio:n}}function nS(e){let{pickInfo:t,lastPickedInfo:n,mode:r,layers:i}=e,{pickedColor:a,pickedLayer:o,pickedObjectIndex:s}=t,c=o?[o]:[];if(r===`hover`){let e=n.index,t=n.layerId,r=o?o.props.id:null;if(r!==t||s!==e){if(r!==t){let e=i.find(e=>e.props.id===t);e&&c.unshift(e)}n.layerId=r,n.index=s,n.info=null}}let l=tS(e),u=new Map;return u.set(null,l),c.forEach(e=>{let t={...l};e===o&&(t.color=a,t.index=s,t.picked=!0),t=rS({layer:e,info:t,mode:r});let i=t.layer;e===o&&r===`hover`&&(n.info=t),u.set(i.id,t),r===`hover`&&i.updateAutoHighlight(t)}),u}function rS({layer:e,info:t,mode:n}){for(;e&&t;){let r=t.layer||null;t.sourceLayer=r,t.layer=e,t=e.getPickingInfo({info:t,mode:n,sourceLayer:r}),e=e.parent}return t}var iS=class{constructor(e,t={}){this._pickable=!0,this._hoverPickCount=0,this.device=e,this.stats=t.stats,this.pickLayersPass=new a5(e),this.lastPickedInfo={index:-1,layerId:null,info:null}}setProps(e){`layerFilter`in e&&(this.layerFilter=e.layerFilter),`_pickable`in e&&(this._pickable=e._pickable)}finalize(){this.pickLayersPass.cleanup(),this.pickingFBO&&this.pickingFBO.destroy(),this.depthFBO&&this.depthFBO.destroy()}pickObjectAsync(e){return this._pickClosestObjectAsync(e)}pickObjectsAsync(e){return this._pickVisibleObjectsAsync(e)}pickObject(e){return this._pickClosestObject(e)}pickObjects(e){return this._pickVisibleObjects(e)}getLastPickedObject({x:e,y:t,layers:n,viewports:r},i=this.lastPickedInfo.info){let a=i&&i.layer&&i.layer.id,o=i&&i.viewport&&i.viewport.id,s=a?n.find(e=>e.id===a):null,c=o&&r.find(e=>e.id===o)||r[0],l={x:e,y:t,viewport:c,coordinate:c&&c.unproject([e-c.x,t-c.y]),layer:s};return{...i,...l}}_resizeBuffer(e=this.device.getDefaultCanvasContext()){if(!this.pickingFBO){let e=this.device.createTexture({format:`rgba8unorm`,width:1,height:1,usage:C.RENDER_ATTACHMENT|C.COPY_SRC});if(this.pickingFBO=this.device.createFramebuffer({colorAttachments:[e],depthStencilAttachment:`depth16unorm`}),this.device.isTextureFormatRenderable(`rgba32float`)){let e=this.device.createTexture({format:`rgba32float`,width:1,height:1,usage:C.RENDER_ATTACHMENT|C.COPY_SRC}),t=this.device.createFramebuffer({colorAttachments:[e],depthStencilAttachment:`depth16unorm`});this.depthFBO=t}}let[t,n]=e.getDrawingBufferSize();this.pickingFBO?.resize({width:t,height:n}),this.depthFBO?.resize({width:t,height:n})}_getPickable(e){if(this._pickable===!1)return null;let t=e.filter(e=>this.pickLayersPass.shouldDrawLayer(e)&&!e.isComposite);return t.length?t:null}_getEmptyPickResult({layers:e,viewports:t,x:n,y:r,mode:i,pixelRatio:a}){let o=nS({pickInfo:{pickedColor:null,pickedObjectIndex:-1},lastPickedInfo:this.lastPickedInfo,mode:i,layers:e,viewports:t,x:n,y:r,pixelRatio:a});return{result:Array.from(o.values()).filter(e=>e.layer),emptyInfo:o.get(null)}}async _pickClosestObjectAsync({layers:e,views:t,viewports:n,x:r,y:i,radius:a=0,depth:o=1,mode:s=`query`,unproject3D:c,canvasContext:l=this.device.getDefaultCanvasContext(),onViewportActive:u,effects:d}){let f=l.cssToDeviceRatio(),p=s===`hover`?++this._hoverPickCount:0,m=this._getPickable(e);if(!m||n.length===0)return this._getEmptyPickResult({layers:e,viewports:n,x:r,y:i,mode:s,pixelRatio:f});this._resizeBuffer(l);let h=l.cssToDevicePixels([r,i],!0),g=[h.x+Math.floor(h.width/2),h.y+Math.floor(h.height/2)],_=Math.round(a*f),{width:v,height:y}=this.pickingFBO,b=this._getPickingRect({deviceX:g[0],deviceY:g[1],deviceRadius:_,deviceWidth:v,deviceHeight:y}),x={x:r-a,y:i-a,width:a*2+1,height:a*2+1},S,C=[],w=new Set,T=!1;for(let a=0;a<o;a++){let h;h=b?E9({...await this._drawAndSampleAsync({layers:m,views:t,viewports:n,onViewportActive:u,deviceRect:b,cullRect:x,effects:d,pass:`picking:${s}`,canvasContext:l}),deviceX:g[0],deviceY:g[1],deviceRadius:_,deviceRect:b}):{pickedColor:null,pickedObjectIndex:-1};let v,y=this._getDepthLayers(h,m,c);if(y.length>0){let{pickedColors:e}=await this._drawAndSampleAsync({layers:y,views:t,viewports:n,onViewportActive:u,deviceRect:{x:h.pickedX??g[0],y:h.pickedY??g[1],width:1,height:1},cullRect:x,effects:d,pass:`picking:${s}:z`,canvasContext:l},!0);e[3]&&(v=e[0])}if(h.pickedLayer&&a+1<o&&(w.add(h.pickedLayer),h.pickedLayer.disablePickingIndex(h.pickedObjectIndex)),s===`hover`&&p!==this._hoverPickCount){T=!0;break}S=nS({pickInfo:h,lastPickedInfo:this.lastPickedInfo,mode:s,layers:e,viewports:n,x:r,y:i,z:v,pixelRatio:f});for(let e of S.values())e.layer&&C.push(e);if(!h.pickedColor)break}for(let e of w)e.restorePickingColors();return T?{result:[],emptyInfo:tS({viewports:n,x:r,y:i,pixelRatio:f})}:{result:C,emptyInfo:S.get(null)}}_pickClosestObject({layers:e,views:t,viewports:n,x:r,y:i,radius:a=0,depth:o=1,mode:s=`query`,unproject3D:c,canvasContext:l=this.device.getDefaultCanvasContext(),onViewportActive:u,effects:d}){let f=l.cssToDeviceRatio();s===`hover`&&this._hoverPickCount++;let p=this._getPickable(e);if(!p||n.length===0)return this._getEmptyPickResult({layers:e,viewports:n,x:r,y:i,mode:s,pixelRatio:f});this._resizeBuffer(l);let m=l.cssToDevicePixels([r,i],!0),h=[m.x+Math.floor(m.width/2),m.y+Math.floor(m.height/2)],g=Math.round(a*f),{width:_,height:v}=this.pickingFBO,y=this._getPickingRect({deviceX:h[0],deviceY:h[1],deviceRadius:g,deviceWidth:_,deviceHeight:v}),b={x:r-a,y:i-a,width:a*2+1,height:a*2+1},x,S=[],C=new Set;for(let a=0;a<o;a++){let m;m=y?E9({...this._drawAndSample({layers:p,views:t,viewports:n,onViewportActive:u,deviceRect:y,cullRect:b,effects:d,pass:`picking:${s}`,canvasContext:l}),deviceX:h[0],deviceY:h[1],deviceRadius:g,deviceRect:y}):{pickedColor:null,pickedObjectIndex:-1};let _,v=this._getDepthLayers(m,p,c);if(v.length>0){let{pickedColors:e}=this._drawAndSample({layers:v,views:t,viewports:n,onViewportActive:u,deviceRect:{x:m.pickedX??h[0],y:m.pickedY??h[1],width:1,height:1},cullRect:b,effects:d,pass:`picking:${s}:z`,canvasContext:l},!0);e[3]&&(_=e[0])}m.pickedLayer&&a+1<o&&(C.add(m.pickedLayer),m.pickedLayer.disablePickingIndex(m.pickedObjectIndex)),x=nS({pickInfo:m,lastPickedInfo:this.lastPickedInfo,mode:s,layers:e,viewports:n,x:r,y:i,z:_,pixelRatio:f});for(let e of x.values())e.layer&&S.push(e);if(!m.pickedColor)break}for(let e of C)e.restorePickingColors();return{result:S,emptyInfo:x.get(null)}}async _pickVisibleObjectsAsync({layers:e,views:t,viewports:n,x:r,y:i,width:a=1,height:o=1,mode:s=`query`,maxObjects:c=null,canvasContext:l=this.device.getDefaultCanvasContext(),onViewportActive:u,effects:d}){let f=this._getPickable(e);if(!f||n.length===0)return[];this._resizeBuffer(l);let p=l.cssToDeviceRatio(),m=l.cssToDevicePixels([r,i],!0),h=m.x,g=m.y+m.height,_=l.cssToDevicePixels([r+a,i+o],!0),v=_.x+_.width,y=_.y,b={x:h,y,width:v-h,height:g-y},x=eS(await this._drawAndSampleAsync({layers:f,views:t,viewports:n,onViewportActive:u,deviceRect:b,cullRect:{x:r,y:i,width:a,height:o},effects:d,pass:`picking:${s}`,canvasContext:l})),S=new Map,C=[],w=Number.isFinite(c);for(let e=0;e<x.length&&!(w&&C.length>=c);e++){let t=x[e],n={color:t.pickedColor,layer:null,index:t.pickedObjectIndex,picked:!0,x:r,y:i,pixelRatio:p};n=rS({layer:t.pickedLayer,info:n,mode:s});let a=n.layer.id;S.has(a)||S.set(a,new Set);let o=S.get(a),c=n.object??n.index;o.has(c)||(o.add(c),C.push(n))}return C}_pickVisibleObjects({layers:e,views:t,viewports:n,x:r,y:i,width:a=1,height:o=1,mode:s=`query`,maxObjects:c=null,canvasContext:l=this.device.getDefaultCanvasContext(),onViewportActive:u,effects:d}){let f=this._getPickable(e);if(!f||n.length===0)return[];this._resizeBuffer(l);let p=l.cssToDeviceRatio(),m=l.cssToDevicePixels([r,i],!0),h=m.x,g=m.y+m.height,_=l.cssToDevicePixels([r+a,i+o],!0),v=_.x+_.width,y=_.y,b={x:h,y,width:v-h,height:g-y},x=eS(this._drawAndSample({layers:f,views:t,viewports:n,onViewportActive:u,deviceRect:b,cullRect:{x:r,y:i,width:a,height:o},effects:d,pass:`picking:${s}`,canvasContext:l})),S=new Map,C=[],w=Number.isFinite(c);for(let e=0;e<x.length&&!(w&&C.length>=c);e++){let t=x[e],n={color:t.pickedColor,layer:null,index:t.pickedObjectIndex,picked:!0,x:r,y:i,pixelRatio:p};n=rS({layer:t.pickedLayer,info:n,mode:s});let a=n.layer.id;S.has(a)||S.set(a,new Set);let o=S.get(a),c=n.object??n.index;o.has(c)||(o.add(c),C.push(n))}return C}async _drawAndSampleAsync({layers:e,views:t,viewports:n,onViewportActive:r,deviceRect:i,cullRect:a,effects:o,pass:s,canvasContext:c},l=!1){let u=l?this.depthFBO:this.pickingFBO,d={layers:e,layerFilter:this.layerFilter,views:t,viewports:n,onViewportActive:r,pickingFBO:u,deviceRect:i,cullRect:a,effects:o,pass:s,canvasContext:c,pickZ:l,preRenderStats:{},isPicking:!0};for(let e of o)e.useInPicking&&(d.preRenderStats[e.id]=e.preRender(d));let{decodePickingColor:f,stats:p}=this.pickLayersPass.render(d);this._updateStats(p);let{x:m,y:h,width:g,height:_}=i,v=u.colorAttachments[0]?.texture;if(!v)throw Error(`Picking framebuffer color attachment is missing`);let y=await this._readTextureDataAsync(v,{x:m,y:h,width:g,height:_},l?Float32Array:Uint8Array);if(!l){let e=!1;for(let t=3;t<y.length;t+=4)if(y[t]!==0){e=!0;break}!e&&y.length>0&&M.warn(`Async pick readback returned only zero alpha values`,{deviceRect:i,bytes:Array.from(y.subarray(0,Math.min(y.length,16)))})()}return{pickedColors:y,decodePickingColor:f}}async _readTextureDataAsync(e,t,n){let{width:r,height:i}=t,a=e.computeMemoryLayout(t),o=this.device.createBuffer({byteLength:a.byteLength,usage:x.COPY_DST|x.MAP_READ});try{let s=this.device.type===`webgpu`;e.readBuffer(s?{...t,y:e.height-t.y-i}:t,o);let c=await o.readAsync(0,a.byteLength),l=n.BYTES_PER_ELEMENT;if(a.bytesPerRow%l!==0)throw Error(`Texture readback row stride ${a.bytesPerRow} is not aligned to ${l}-byte elements.`);let u=new n(c.buffer,c.byteOffset,a.byteLength/l),d=r*4,f=a.bytesPerRow/l;if(f<d)throw Error(`Texture readback row stride ${f} is smaller than packed row length ${d}.`);let p=new n(r*i*4);for(let e=0;e<i;e++){let t=(s?i-1-e:e)*f;p.set(u.subarray(t,t+d),e*d)}return p}finally{o.destroy()}}_drawAndSample({layers:e,views:t,viewports:n,onViewportActive:r,deviceRect:i,cullRect:a,effects:o,pass:s,canvasContext:c},l=!1){let u=l?this.depthFBO:this.pickingFBO,d={layers:e,layerFilter:this.layerFilter,views:t,viewports:n,onViewportActive:r,pickingFBO:u,deviceRect:i,cullRect:a,effects:o,pass:s,canvasContext:c,pickZ:l,preRenderStats:{},isPicking:!0};for(let e of o)e.useInPicking&&(d.preRenderStats[e.id]=e.preRender(d));let{decodePickingColor:f,stats:p}=this.pickLayersPass.render(d);this._updateStats(p);let{x:m,y:h,width:g,height:_}=i,v=new(l?Float32Array:Uint8Array)(g*_*4);return this.device.readPixelsToArrayWebGL(u,{sourceX:m,sourceY:h,sourceWidth:g,sourceHeight:_,target:v}),{pickedColors:v,decodePickingColor:f}}_updateStats(e){if(!this.stats)return;let t=0;for(let{visibleCount:n}of e)t+=n;this.stats.get(`Layers picked`).addCount(t)}_getDepthLayers(e,t,n){if(!n||!this.depthFBO)return[];let{pickedLayer:r}=e,i=r?.state?.terrainDrawMode===`drape`;return r&&!i?[r]:t.filter(e=>e.props.operation.includes(`terrain`))}_getPickingRect({deviceX:e,deviceY:t,deviceRadius:n,deviceWidth:r,deviceHeight:i}){let a=Math.max(0,e-n),o=Math.max(0,t-n),s=Math.min(r,e+n+1)-a,c=Math.min(i,t+n+1)-o;return s<=0||c<=0?null:{x:a,y:o,width:s,height:c}}},aS={"top-left":{top:0,left:0},"top-right":{top:0,right:0},"bottom-left":{bottom:0,left:0},"bottom-right":{bottom:0,right:0},fill:{top:0,left:0,bottom:0,right:0}},oS=`top-left`,sS=`root`,cS=class{constructor({deck:e,parentElement:t}){this.defaultWidgets=[],this.widgets=[],this.resolvedWidgets=[],this.containers={},this.lastViewports={},this.deck=e,t?.classList.add(`deck-widget-container`),this.parentElement=t}getWidgets(){return this.resolvedWidgets}setProps(e){if(e.widgets&&!j(e.widgets,this.widgets,1)){let t=e.widgets.filter(Boolean);this._setWidgets(t)}}finalize(){for(let e of this.getWidgets())this._removeWidget(e);this.defaultWidgets.length=0,this.resolvedWidgets.length=0;for(let e in this.containers)this.containers[e].remove()}addDefault(e){this.defaultWidgets.find(t=>t.id===e.id)||(this._addWidget(e),this.defaultWidgets.push(e),this._setWidgets(this.widgets))}onRedraw({viewports:e,layers:t,renderedLayers:n}){let r=e.reduce((e,t)=>(e[t.id]=t,e),{});for(let i of this.getWidgets()){let{viewId:a}=i;if(a){let e=r[a];e&&(i.onViewportChange&&i.onViewportChange(e),i.onRedraw?.({viewports:[e],layers:t,renderedLayers:n}))}else{if(i.onViewportChange)for(let t of e)i.onViewportChange(t);i.onRedraw?.({viewports:e,layers:t,renderedLayers:n})}}this.lastViewports=r,this._updateContainers()}onHover(e,t){for(let n of this.getWidgets()){let{viewId:r}=n;r&&r!==e.viewport?.id||n.onHover?.(e,t)}}getCanvasBounds(e){let t=(this.deck?.getCanvas?.())?.getBoundingClientRect(),n=this.parentElement?.getBoundingClientRect(),r=this.deck?.getCanvasContext?.(e?.id);if(r&&n){r.updatePosition();let[e,t]=r.getPosition(),[i,a]=r.getCSSSize();return{x:e-n.left,y:t-n.top,width:i,height:a}}return{x:t&&n?t.left-n.left:0,y:t&&n?t.top-n.top:0,width:t?.width||this.deck?.width||0,height:t?.height||this.deck?.height||0}}onEvent(e,t){let n=i6[t.type];if(n)for(let r of this.getWidgets()){let{viewId:i}=r;i&&i!==e.viewport?.id||r[n]?.(e,t)}}_setWidgets(e){let t=this.defaultWidgets.length,{matches:n,removed:r}=T5(this.resolvedWidgets,[...this.defaultWidgets,...e],`widgets`);this.resolvedWidgets.length=0,n.forEach(({item:e,previous:n,duplicate:r},i)=>{if(i<t){this.resolvedWidgets.push(e);return}if(r)return;let a=e;n?lS(n)!==lS(a)||n.viewId!==a.viewId||n.placement!==a.placement?(this._removeWidget(n),this._addWidget(a)):a!==n&&(n.setProps(a.props),a=n):this._addWidget(a),this.resolvedWidgets.push(a)});for(let e of r)this._removeWidget(e);this.widgets=e}_addWidget(e){let{viewId:t=null,placement:n=oS}=e,r=e.props._container??t;e.widgetManager=this,e.deck=this.deck,e.rootElement=e._onAdd({deck:this.deck,viewId:t}),e.rootElement&&this._getContainer(r,n).append(e.rootElement),e.updateHTML()}_removeWidget(e){e.onRemove?.(),e.rootElement&&e.rootElement.remove(),e.rootElement=void 0,e.deck=void 0,e.widgetManager=void 0}_getContainer(e,t){if(e&&typeof e!=`string`)return e;let n=e||sS,r=this.containers[n];r||(r=document.createElement(`div`),r.style.pointerEvents=`none`,r.style.position=`absolute`,r.style.overflow=`hidden`,n===sS&&Object.assign(r.style,{left:`0`,top:`0`,width:`100%`,height:`100%`}),this.parentElement?.append(r),this.containers[n]=r);let i=r.querySelector(`.${t}`);return i||(i=globalThis.document.createElement(`div`),i.className=t,i.style.position=`absolute`,i.style.zIndex=`2`,Object.assign(i.style,aS[t]),r.append(i)),i}_updateContainers(){for(let e in this.containers){let t=this.containers[e];if(e===sS){t.style.minWidth=`${this.deck.width}px`,t.style.minHeight=`${this.deck.height}px`;continue}let n=this.lastViewports[e];if(n){let e=this._getContainerBounds(n);t.style.display=`block`,t.style.left=`${e.x}px`,t.style.top=`${e.y}px`,t.style.width=`${e.width}px`,t.style.height=`${e.height}px`}else t.style.display=`none`}}_getContainerBounds(e){let t=this.getCanvasBounds(e);return{x:t.x+e.x,y:t.y+e.y,width:e.width,height:e.height}}};function lS(e){return e.constructor.defaultProps?.id}function uS(e,t){t&&Object.entries(t).map(([t,n])=>{t.startsWith(`--`)?e.style.setProperty(t,n):e.style[t]=n})}var dS=class{constructor(e){this.viewId=null;let{id:t,...n}=this.constructor.defaultProps,r=e&&Object.prototype.hasOwnProperty.call(e,`id`)?e.id:void 0;this.props=i9(t,n,e,{id:r||void 0}),this.id=this.props.id}setProps(e){let t=this.props,n=this.rootElement;n&&t.className!==e.className&&(t.className&&n.classList.remove(t.className),e.className&&n.classList.add(e.className)),n&&!j(t.style,e.style,1)&&(function(e,t){t&&Object.keys(t).map(t=>{t.startsWith(`--`)?e.style.removeProperty(t):e.style[t]=``})}(n,t.style),uS(n,e.style)),Object.assign(this.props,e),this.props.id||delete this.props.id,this.updateHTML()}updateHTML(){this.rootElement&&this.onRenderHTML(this.rootElement)}get viewIds(){return this.viewId?[this.viewId]:this.deck?.getViews().map(e=>e.id)??[]}getViewState(e){return this.deck?.viewManager?.getViewState(e)||{}}setViewState(e,t){this.deck?._onViewStateChange({viewId:e,viewState:t,interactionState:{}})}onCreateRootElement(){let e=[`deck-widget`,this.className,this.props.className],t=document.createElement(`div`);return e.filter(e=>typeof e==`string`&&e.length>0).forEach(e=>t.classList.add(e)),uS(t,this.props.style),t}_onAdd(e){return this.onAdd(e)??this.onCreateRootElement()}onAdd(e){}onRemove(){}onViewportChange(e){}onRedraw(e){}onHover(e,t){}onClick(e,t){}onDrag(e,t){}onDragStart(e,t){}onDragEnd(e,t){}};dS.defaultProps={id:`widget`,style:{},_container:null,className:``};var fS={zIndex:`1`,position:`absolute`,pointerEvents:`none`,color:`#a0a7b4`,backgroundColor:`#29323c`,padding:`10px`,top:`0`,left:`0`,display:`none`},pS=class extends dS{constructor(e={}){super(e),this.placement=`fill`,this.className=`deck-tooltip`,this.isVisible=!1,this.lastViewports={},this.pickViewport=null,this.lastInfo=null,this.setProps(e)}onCreateRootElement(){let e=document.createElement(`div`);return e.className=this.className,Object.assign(e.style,fS),e}onRenderHTML(e){}onViewportChange(e){let t=this.lastViewports[e.id];this.lastViewports[e.id]=e;let n=this.lastInfo?.viewport?.id,r=!!(this.pickViewport&&e.equals(this.pickViewport));!t||e.equals(t)||n&&n!==e.id||r||(this.isVisible&&this.setTooltip(null),this.lastInfo=null),this.lastViewport=e}onHover(e){let{deck:t}=this,n=t&&t.props.getTooltip;if(!n){this.lastInfo=null;return}this.lastInfo=e;let r=e.viewport?.id;this.pickViewport=r&&(t?.getViewports?.().find(e=>e.id===r)||this.lastViewports[r])||null;let i=n(e),a=this.widgetManager?.getCanvasBounds(e.viewport),o=e.x+(a?.x||0),s=e.y+(a?.y||0);this.setTooltip(i,o,s)}refresh(){this.lastInfo&&(this.deck?.props.getTooltip&&this.isPickCurrent()?this.onHover(this.lastInfo):(this.setTooltip(null),this.lastInfo=null))}isPickCurrent(){let e=this.lastInfo?.viewport?.id,t=this.deck?.getViewports?.();if(!e||!t)return!0;let n=t.find(t=>t.id===e);return n?!this.pickViewport||n.equals(this.pickViewport):!1}setTooltip(e,t,n){let r=this.rootElement;if(r){if(typeof e==`string`)r.innerText=e;else if(e)e.element?(r.childNodes.length!==1||r.firstChild!==e.element)&&r.replaceChildren(e.element):(e.text&&(r.innerText=e.text),e.html&&(r.innerHTML=e.html)),e.className&&(r.className=e.className);else{this.isVisible=!1,r.style.display=`none`;return}this.isVisible=!0,r.style.display=`block`,r.style.transform=`translate(${t}px, ${n}px)`,e&&typeof e==`object`&&`style`in e&&Object.assign(r.style,e.style)}}};pS.defaultProps={...dS.defaultProps,id:`default-tooltip`};var mS=class{constructor(e){this.targets={},this.order=[],this.eventManagers={},this._eventRootToCanvasId=new WeakMap,this._createEventManager=e.createEventManager,this._getEventRoot=e.getEventRoot}finalize(){for(let e of Object.values(this.targets))e.eventManager.destroy(),e.presentationContext.destroy();this.targets={},this.order=[],this.eventManagers={},this._eventRootToCanvasId=new WeakMap}syncCanvasEntries(e){let t=this._normalizeCanvasList(e.canvases),n={},r=[],i=new Map;for(let{canvas:e}of t){let t=this._getEventRoot(e);i.set(t,(i.get(t)||0)+1)}for(let{id:a,canvas:o}of t){let t=this._getEventRoot(o),s=i.get(t)===1?t:o,c=this.targets[a];if(!c||c.device!==e.device||c.canvas!==o||c.eventRoot!==s){c?.eventManager.destroy(),c?.presentationContext.destroy();let t=e.device.createPresentationContext({id:a,canvas:o,useDevicePixels:e.useDevicePixels,autoResize:!0});c={id:a,device:e.device,canvas:o,eventRoot:s,presentationContext:t,eventManager:this._createEventManager(s)}}this._eventRootToCanvasId.set(s,a),this._eventRootToCanvasId.set(o,a),n[a]=c,r.push(a)}for(let[e,t]of Object.entries(this.targets))n[e]||(t.eventManager.destroy(),t.presentationContext.destroy());this.targets=n,this.order=r;let a=Object.fromEntries(Object.entries(n).map(([e,t])=>[e,t.eventManager]));this._haveSameEventManagers(a)||(this.eventManagers=a)}getCanvasIdFromEvent(e){return e?this._eventRootToCanvasId.get(e):void 0}getTarget(e){return this.targets[e||this.order[0]||`default-canvas`]||null}_normalizeCanvasList(e=[]){let t=new Set;return e.map((e,n)=>{let r,i;return typeof e==`string`?(r=document.getElementById(e),I(r,`Canvas with id ${e} not found`),i=e):(r=e,i=r.id||`deckgl-canvas-${n}`),I(!t.has(i),`Duplicate canvas id ${i}`),t.add(i),{id:i,canvas:r}})}_haveSameEventManagers(e){let t=Object.keys(e),n=Object.keys(this.eventManagers);return t.length===n.length&&t.every(t=>e[t]===this.eventManagers[t])}};function hS(e){try{return e.getDefaultCanvasContext().canvas}catch{return null}}var gS=new WeakMap;function _S({canvas:e,device:t,ownsCanvas:n}){t.then(t=>{if(!t)return;let r=!n&&t.type===`webgl`&&t.ownsHandle,i=()=>{if(r&&`isConnected`in e&&e.isConnected)return;let n=gS.get(e);n?(n.teardowns??=new Map).set(t,i):t.destroy()};r?setTimeout(i,0):i()})}function vS(e){let t=e.props.requiredFeatures?.filter(t=>!e.features.has(t));if(t?.length)throw e.destroy(),Error(`Missing required features: ${t.join(`, `)}`)}var yS=`core-features-and-limits`,bS={"texture-compression-bc5-webgl":`texture-compression-bc`,"snorm16-renderable-webgl":`chromium-experimental-snorm16-texture-formats`},xS=`maxTextureDimension1D.maxTextureDimension2D.maxTextureDimension3D.maxTextureArrayLayers.maxBindGroups.maxBindGroupsPlusVertexBuffers.maxBindingsPerBindGroup.maxDynamicUniformBuffersPerPipelineLayout.maxDynamicStorageBuffersPerPipelineLayout.maxSampledTexturesPerShaderStage.maxSamplersPerShaderStage.maxStorageBuffersPerShaderStage.maxStorageBuffersInVertexStage.maxStorageBuffersInFragmentStage.maxStorageTexturesPerShaderStage.maxStorageTexturesInVertexStage.maxStorageTexturesInFragmentStage.maxUniformBuffersPerShaderStage.maxUniformBufferBindingSize.maxStorageBufferBindingSize.minUniformBufferOffsetAlignment.minStorageBufferOffsetAlignment.maxVertexBuffers.maxBufferSize.maxVertexAttributes.maxVertexBufferArrayStride.maxInterStageShaderVariables.maxColorAttachments.maxColorAttachmentBytesPerSample.maxComputeWorkgroupStorageSize.maxComputeInvocationsPerWorkgroup.maxComputeWorkgroupSizeX.maxComputeWorkgroupSizeY.maxComputeWorkgroupSizeZ.maxComputeWorkgroupsPerDimension.maxImmediateSize`.split(`.`);function SS(e){let t=e.featureLevel??`core`;switch(t){case`core`:case`core-max`:case`compatibility`:case`compatibility-max`:case`best-available`:return t;default:throw Error(`Unsupported WebGPU feature level: ${t}`)}}function CS(e,{requestedFeatureLevel:t,requiredFeatures:n,optionalFeatures:r,debug:i}){if(t===`core-max`||t===`compatibility-max`){let n=Array.from(e);return t===`core-max`?n:n.filter(e=>e!==yS)}let a=new Set;t===`best-available`&&e.has(yS)&&a.add(yS);for(let t of[...n??[],...r??[]]){let n=bS[t]??t;e.has(n)&&a.add(n)}return i&&e.has(`timestamp-query`)&&a.add(`timestamp-query`),Array.from(a)}function wS(e,t){return(e===`compatibility`||e===`compatibility-max`||e===`best-available`)&&t.has(yS)?`core`:e===`best-available`||e===`compatibility-max`?`compatibility`:e}var TS=new class extends Ep{type=`webgpu`;isSupported(){return!!(typeof navigator<`u`&&navigator.gpu)}isDeviceHandle(e){return!!(typeof GPUDevice<`u`&&e instanceof GPUDevice||e?.queue)}async create(e){return await this._create(e,!0)}async _create(e,t){var n,r;if(typeof navigator>`u`||!navigator.gpu)throw Error(`navigator.gpu is unavailable. WebGPU requires a supported browser and a secure context.`);if(typeof navigator.gpu.requestAdapter!=`function`)throw Error(`navigator.gpu.requestAdapter is unavailable.`);let i=SS(e),a=(n=SS(e),r={featureLevel:n===`compatibility`||n===`compatibility-max`||n===`best-available`?`compatibility`:`core`},e.powerPreference&&e.powerPreference!=="default"&&(r.powerPreference=e.powerPreference),e.xrCompatible&&(r.xrCompatible=!0),r),o;try{o=await this.requestGPUAdapter(a)}catch(e){throw Error(`navigator.gpu.requestAdapter() failed`,{cause:e})}if(!o)throw Object.assign(Error(`navigator.gpu.requestAdapter() returned null. No matching WebGPU adapter is available.`),{code:t?wp:Tp});let s=await ES(o),c={},l=CS(o.features,{requestedFeatureLevel:i,requiredFeatures:e.requiredFeatures,optionalFeatures:e.optionalFeatures,debug:e.debug});l.length>0&&(c.requiredFeatures=l);let u={...i===`core-max`||i===`compatibility-max`?function(e){let t={};for(let n of xS){let r=e[n];typeof r==`number`&&(t[n]=r)}return t}(o.limits):{},...e.requiredLimits};Object.keys(u).length>0&&(c.requiredLimits=u);let{WebGPUDevice:d}=await Tt(async()=>{let{WebGPUDevice:e}=await import(`./webgpu-device-PKSt8KsN.js`);return{WebGPUDevice:e}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10]),import.meta.url),f;try{f=await o.requestDevice(c)}catch(e){throw Error(`GPUAdapter.requestDevice() failed`,{cause:e})}let p=await eC(f);if(p){if(f.destroy(),t&&p.reason!==`destroyed`)return k.warn(`WebGPU device was returned already lost; retrying with a fresh adapter`)(),await this._create(e,!1);let n=Error(`WebGPU device was returned already lost${p.message?`: ${p.message}`:``}`,{cause:p});throw p.reason===`destroyed`?n:Object.assign(n,{code:Tp})}k.groupCollapsed(1,`WebGPUDevice created`)();try{let t,n;try{let r=wS(i,f.features);n={...e,featureLevel:r},t=new d(n,f,o,s)}catch(e){f.destroy();let t=e instanceof Error&&e.message?` ${e.message}`:``;throw Error(`luma.gl could not initialize the WebGPU device created by the browser.${t}`,{cause:e})}vS(t);try{let e=d.getCanvasContextProps(n);e&&t.initializeCanvasContext(e)}catch(e){throw t.destroy(),Error(`WebGPU canvas initialization failed`,{cause:e})}return k.probe(1,`Device created. For more info, set chrome://flags/#enable-webgpu-developer-features`)(),k.table(1,t.info)(),t}finally{k.groupEnd(1)()}}async attach(e,t={}){let{WebGPUDevice:n}=await Tt(async()=>{let{WebGPUDevice:e}=await import(`./webgpu-device-PKSt8KsN.js`);return{WebGPUDevice:e}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10]),import.meta.url);if(e instanceof n)return e;if(!this.isDeviceHandle(e))throw Error(`Invalid GPUDevice`);let r=n.getDeviceFromHandle(e);if(r)return r;let i=await eC(e);if(i)throw Error(`WebGPU device is already lost`,{cause:i});let a=n.getDeviceFromHandle(e);if(a)return a;let o=e.adapterInfo||{},s=function(e,t){return e===`core`?`core`:wS(`compatibility`,t)}(t.featureLevel,e.features),c={...t,featureLevel:s,_handle:e},l=new n(c,e,null,o,!1),u=n.getCanvasContextProps(c);if(u)try{l.initializeCanvasContext(u)}catch(e){throw l.destroy(),Error(`WebGPU canvas initialization failed`,{cause:e})}return l}requestGPUAdapter(e){return navigator.gpu.requestAdapter(e)}};async function ES(e){try{return e.info||await e.requestAdapterInfo?.()||{}}catch(e){return k.warn(`WebGPU adapter metadata is unavailable`,e)(),{}}}async function eC(e){return await Promise.race([e.lost,Promise.resolve(null)])}var tC={WEBGL_depth_texture:{UNSIGNED_INT_24_8_WEBGL:34042},OES_element_index_uint:{},OES_texture_float:{},OES_texture_half_float:{HALF_FLOAT_OES:5131},EXT_color_buffer_float:{},OES_standard_derivatives:{FRAGMENT_SHADER_DERIVATIVE_HINT_OES:35723},EXT_frag_depth:{},EXT_blend_minmax:{MIN_EXT:32775,MAX_EXT:32776},EXT_shader_texture_lod:{}},nC=e=>({drawBuffersWEBGL(t){return e.drawBuffers(t)},COLOR_ATTACHMENT0_WEBGL:36064,COLOR_ATTACHMENT1_WEBGL:36065,COLOR_ATTACHMENT2_WEBGL:36066,COLOR_ATTACHMENT3_WEBGL:36067}),rC=e=>({VERTEX_ARRAY_BINDING_OES:34229,createVertexArrayOES(){return e.createVertexArray()},deleteVertexArrayOES(t){return e.deleteVertexArray(t)},isVertexArrayOES(t){return e.isVertexArray(t)},bindVertexArrayOES(t){return e.bindVertexArray(t)}}),iC=e=>({VERTEX_ATTRIB_ARRAY_DIVISOR_ANGLE:35070,drawArraysInstancedANGLE(...t){return e.drawArraysInstanced(...t)},drawElementsInstancedANGLE(...t){return e.drawElementsInstanced(...t)},vertexAttribDivisorANGLE(...t){return e.vertexAttribDivisor(...t)}});function aC(e=!0){let t=HTMLCanvasElement.prototype;!e&&t.originalGetContext?(t.getContext=t.originalGetContext,t.originalGetContext=void 0):(t.originalGetContext=t.getContext,t.getContext=function(e,t){if(e===`webgl`||e===`experimental-webgl`){let e=this.originalGetContext(`webgl2`,t);return e instanceof HTMLElement&&function(e){e.getExtension(`EXT_color_buffer_float`);let t={...tC,WEBGL_disjoint_timer_query:e.getExtension(`EXT_disjoint_timer_query_webgl2`),WEBGL_draw_buffers:nC(e),OES_vertex_array_object:rC(e),ANGLE_instanced_arrays:iC(e)},n=e.getExtension.bind(e);e.getExtension=function(e){return n(e)||(e in t?t[e]:null)};let r=e.getSupportedExtensions;e.getSupportedExtensions=function(){return(r.apply(e)||[])?.concat(Object.keys(t))}}(e),e}return this.originalGetContext(e,t)})}var oC=1,sC=new class extends Ep{type=`webgl`;enforceWebGL2(e){aC(e)}isSupported(){return typeof WebGL2RenderingContext<`u`}isDeviceHandle(e){return typeof WebGL2RenderingContext<`u`&&e instanceof WebGL2RenderingContext||(typeof WebGLRenderingContext<`u`&&e instanceof WebGLRenderingContext&&k.warn(`WebGL1 is not supported`,e)(),!1)}async attach(e,t={}){let{WebGLDevice:n}=await Tt(async()=>{let{WebGLDevice:e}=await import(`./webgl-device-B4MswH6c.js`);return{WebGLDevice:e}},__vite__mapDeps([11,3,2,4,5,1,8,6,12,13]),import.meta.url);if(e instanceof n)return e;let r=n.getDeviceFromContext(e);if(r)return r;if(!(typeof WebGL2RenderingContext<`u`&&e instanceof WebGL2RenderingContext||e&&typeof e.createVertexArray==`function`))throw Error(`Invalid WebGL2RenderingContext`);t=cC(t),await lC(t);let i=t.createCanvasContext===!0?{}:t.createCanvasContext;return new n({...t,_handle:e,createCanvasContext:{canvas:e.canvas,autoResize:!1,...i}})}async create(e={}){let{WebGLDevice:t}=await Tt(async()=>{let{WebGLDevice:e}=await import(`./webgl-device-B4MswH6c.js`);return{WebGLDevice:e}},__vite__mapDeps([11,3,2,4,5,1,8,6,12,13]),import.meta.url);e=cC(e),await lC(e);try{let n=new t(e);vS(n),k.groupCollapsed(oC,`WebGLDevice ${n.id} created`)();let r=`${n._reused?`Reusing`:`Created`} device with WebGL2 ${n.props.debug?`debug `:``}context: ${n.info.vendor}, ${n.info.renderer} for canvas: ${n.canvasContext.id}`;return k.probe(oC,r)(),k.table(oC,n.info)(),n}finally{k.groupEnd(oC)(),k.info(oC,`%cWebGL call tracing: luma.log.set('debug-webgl') `,`color: white; background: blue; padding: 2px 6px; border-radius: 3px;`)()}}};function cC(e){return{...e,debug:e.debug??ae.defaultProps.debug,debugWebGL:e.debugWebGL??ae.defaultProps.debugWebGL,debugSpectorJS:e.debugSpectorJS??!!k.get(`debug-spectorjs`)}}async function lC(e){let t=[];(e.debugWebGL||e.debug)&&t.push(ft()),e.debugSpectorJS&&t.push(dt(e));let n=await Promise.allSettled(t);for(let e of n)e.status===`rejected`&&k.error(`Failed to initialize debug libraries ${e.reason}`)()}var uC=TS?`best-available`:`webgl`;function dC(e,t=[]){return[...(TS?[sC,TS]:[sC]).filter(e=>!t.some(t=>t.type===e.type)),...t].map(t=>({type:t.type,get pageLoaded(){return t.pageLoaded},isSupported:()=>t.isSupported(),isDeviceHandle:e=>t.isDeviceHandle(e),attach:(e,n)=>t.attach(e,n),create:n=>t.create({...n,ownsHandle:n.ownsHandle??(e||t.type!==`webgl`),createCanvasContext:t.type===`webgpu`&&typeof n.createCanvasContext==`object`?{alphaMode:`premultiplied`,...n.createCanvasContext}:n.createCanvasContext})}))}var fC=`_createdByDeck`;function pC(){}var mC=e=>typeof e?.then==`function`;function hC({deviceProps:e,debug:t}={}){return{_reuseDevices:!0,...e,debug:e?.debug??t}}var gC={sqlFunctions:[],id:``,width:`100%`,height:`100%`,style:null,viewState:null,initialViewState:null,pickingRadius:0,pickAsync:`auto`,layerFilter:null,normalizedColors:!1,parameters:{},parent:null,device:null,deviceProps:{},canvas:null,_canvases:null,layers:[],effects:[],views:null,controller:null,useDevicePixels:!0,touchAction:`none`,eventRecognizerOptions:{},_framebuffer:null,_animate:!1,_pickable:!0,_typedArrayManagerProps:{},_customRender:null,widgets:[],onDeviceInitialized:pC,onResize:pC,onViewStateChange:pC,onInteractionStateChange:pC,onBeforeRender:pC,onAfterRender:pC,onLoad:pC,onError:e=>M.error(e.message,e.cause)(),onHover:null,onClick:null,onDragStart:null,onDrag:null,onDragEnd:null,_onMetrics:null,getCursor:({isDragging:e})=>e?`grabbing`:`grab`,getTooltip:null,debug:!1,drawPickingColors:!1};function _C(e){let t={...e};for(let e in t)t[e]===void 0&&Object.prototype.hasOwnProperty.call(gC,e)&&(t[e]=gC[e]);return t}var vC=class{constructor(e){this.width=0,this.height=0,this.userData={},this.device=null,this.canvas=null,this.viewManager=null,this.layerManager=null,this.effectManager=null,this.deckRenderer=null,this.deckPicker=null,this.eventManager=null,this.eventManagers={},this.widgetManager=null,this.tooltip=null,this.animationLoop=null,this._canvasContext=null,this._deviceResizeHandler=null,this.cursorState={isHovering:!1,isDragging:!1},this.stats=new oe({id:`deck.gl`}),this.metrics={fps:0,setPropsTime:0,layersCount:0,drawLayersCount:0,updateLayersCount:0,updateAttributesCount:0,updateAttributesTime:0,framesRedrawn:0,pickTime:0,pickCount:0,pickLayersCount:0,gpuTime:0,gpuTimePerFrame:0,cpuTime:0,cpuTimePerFrame:0,bufferMemory:0,textureMemory:0,renderbufferMemory:0,gpuMemory:0},this._metricsCounter=0,this._hoverPickSequence=0,this._pointerDownPickSequence=0,this._needsRedraw=`Initial render`,this._canvasManager=new mS({createEventManager:e=>this._createEventManager(e),getEventRoot:e=>this._getEventRoot(e)}),this._ownedCanvas=null,this._ownedCanvasNeedsSize=!1,this._createdDevice=null,this._usedCanvas=null,this._pickRequest={mode:`hover`,x:-1,y:-1,radius:0,canvasId:void 0,event:null,unproject3D:!1},this._lastPointerDownInfo=null,this._lastPointerDownInfoPromise=null,this._onPointerMove=e=>{let{_pickRequest:t}=this,n=this._getCanvasIdFromEvent(e);if(e.type===`pointerleave`)t.x=-1,t.y=-1,t.radius=0,t.canvasId=n;else if(e.leftButton||e.rightButton)return;else{let r=e.offsetCenter;if(!r)return;t.x=r.x,t.y=r.y,t.radius=this.props.pickingRadius,t.canvasId=n}this.layerManager?.setMousePosition({x:t.x,y:t.y}),t.event=e},this._onEvent=e=>{let t=i6[e.type],n=e.offsetCenter,r=this._getCanvasIdFromEvent(e);if(!t||!n||!this.layerManager)return;let i=this.layerManager.getLayers(),a=this._getInternalPickingMode();if(a){if(a===`sync`){let t=e.type===`click`&&this._shouldUnproject3D(i)?this._getFirstPickedInfo(this._pickPointSync(this._getPointPickOptions(n.x,n.y,{unproject3D:!0,canvasId:r},i))):this._getLastPointerDownPickingInfo(n.x,n.y,r,i);this._dispatchPickingEvent(t,e)}else(this._lastPointerDownInfoPromise||Promise.resolve(this._getLastPointerDownPickingInfo(n.x,n.y,r,i))).then(t=>{this._dispatchPickingEvent(t,e)}).catch(e=>this.props.onError?.(e))}},this._onPointerDown=e=>{let t=e.offsetCenter,n=this._getCanvasIdFromEvent(e);if(!t)return;let r=this._getInternalPickingMode();if(!r)return;let i=this.layerManager?.getLayers()||[],a=++this._pointerDownPickSequence;if(r===`sync`){let e=this._pickPointSync({x:t.x,y:t.y,canvasId:n,radius:this.props.pickingRadius}),r=this._getFirstPickedInfo(e);this._lastPointerDownInfo=r,this._lastPointerDownInfoPromise=Promise.resolve(r);return}let o=this._pickPointAsync(this._getPointPickOptions(t.x,t.y,{canvasId:n},i)).then(e=>this._getFirstPickedInfo(e)).then(e=>(a===this._pointerDownPickSequence&&(this._lastPointerDownInfo=e),e)).catch(e=>{this.props.onError?.(e);let r=this.deckPicker&&this.viewManager?this._getLastPointerDownPickingInfo(t.x,t.y,n,i):{};return a===this._pointerDownPickSequence&&(this._lastPointerDownInfo=r),r});this._lastPointerDownInfo=null,this._lastPointerDownInfoPromise=o};let t=e;this.props={...gC,..._C(e)},e=this.props,this._validateCanvasConfiguration(e),e.viewState&&e.initialViewState&&M.warn("View state tracking is disabled. Use either `initialViewState` for auto update or `viewState` for manual update.")(),this.viewState=this.props.initialViewState;let n=e.device??null;mC(n)?this._isMultiCanvasMode()&&(n=n.then(e=>(this._validateCanvasConfiguration({...this.props,device:e}),e))):n&&(this.device=n,this._setDeviceCanvasContext(n),this._useCanvas(hS(n))),n||=this._createDevice(e),this.animationLoop=this._createAnimationLoop(n,e),this.setProps(t),e._typedArrayManagerProps&&y8.setOptions(e._typedArrayManagerProps);let r=this.animationLoop;mC(n)?n.then(e=>{this.animationLoop===r&&(this._usedCanvas||this._useCanvas(hS(e)),r.start())},t=>{this.animationLoop===r&&e.onError?.(t)}):r.start()}finalize(){this._restoreDeviceResizeHandler(),this.animationLoop?.stop(),this.animationLoop?.destroy(),this.animationLoop=null,this._hoverPickSequence++,this._pointerDownPickSequence++,this._lastPointerDownInfo=null,this._lastPointerDownInfoPromise=null,this.layerManager?.finalize(),this.layerManager=null,this.viewManager?.finalize(),this.viewManager=null,this.effectManager?.finalize(),this.effectManager=null,this.deckRenderer?.finalize(),this.deckRenderer=null,this.deckPicker?.finalize(),this.deckPicker=null,Object.keys(this._canvasManager.targets).length||this.eventManager?.destroy(),this.eventManager=null,this.eventManagers={},this.widgetManager?.finalize(),this.widgetManager=null,this.tooltip=null,this._canvasManager.finalize(),this._isMultiCanvasMode()?this.canvas=null:this.canvas&&this.canvas===this._ownedCanvas&&(this.canvas.parentElement?.removeChild(this.canvas),this.canvas=null,this._ownedCanvas=null),this._canvasContext=null,this._useCanvas(null),this._createdDevice&&=(_S(this._createdDevice),null)}setProps(e){this.stats.get(`setProps Time`).timeStart(),(e=_C(e)).initialViewState&&!j(this.props.initialViewState,e.initialViewState,3)&&(this.viewState=e.initialViewState),I(!(`_canvases`in e)||Array.isArray(e._canvases)===this._isMultiCanvasMode());let t=`getTooltip`in e&&e.getTooltip!==this.props.getTooltip,{device:n}=this.props;e.device&&e.device!==n&&e.device!==this.device&&M.warn("Deck: `device` is fixed at construction. Create a new Deck to switch devices.")(),Object.assign(this.props,e),this.props.device=n,this._validateCanvasConfiguration(this.props),this._validateInternalPickingMode(),this.device&&this._isMultiCanvasMode()&&this._syncCanvasTargets(),this._setCanvasSize(this.props),this._canvasContext&&this.canvas&&!this.canvas.isConnected&&(`width`in e||`height`in e)&&this._updateCanvasSize();let r=Object.create(this.props);if(Object.assign(r,{views:this._getViews(),width:this.width,height:this.height,viewState:this._getViewState(),eventManagers:this.eventManagers}),this.animationLoop?.setProps(r),e.useDevicePixels!==void 0&&this._canvasContext?.setProps){this._canvasContext.setProps({useDevicePixels:e.useDevicePixels});for(let t of Object.values(this._canvasManager.targets))t.presentationContext.setProps({useDevicePixels:e.useDevicePixels})}this.layerManager&&(this.viewManager.setProps(r),this.layerManager.setViewports(this.getViewports(),this.viewManager.views),this.layerManager.setProps(r),this.effectManager.setProps(r),this.deckRenderer.setProps(r),this.deckPicker.setProps(r),this.widgetManager.setProps(r)),t&&this.tooltip?.refresh(),this.stats.get(`setProps Time`).timeEnd()}needsRedraw(e={clearRedrawFlags:!1}){if(!this.layerManager)return!1;if(this.props._animate)return`Deck._animate`;let t=this._needsRedraw;e.clearRedrawFlags&&(this._needsRedraw=!1);let n=this.viewManager.needsRedraw(e),r=this.layerManager.needsRedraw(e),i=this.effectManager.needsRedraw(e),a=this.deckRenderer.needsRedraw(e);return t=t||n||r||i||a}redraw(e){if(!this.layerManager)return;let t=this._ownedCanvas;if(this._ownedCanvasNeedsSize&&t&&this.canvas===t){let e=this._canvasContext;if(!e?.isInitialized||t.clientWidth<=0||t.clientHeight<=0)return;let[n,r]=e.getCSSSize();if(n<=0||r<=0)return;this._ownedCanvasNeedsSize=!1}let n=this.needsRedraw({clearRedrawFlags:!0});(n=e||n)&&(this.stats.get(`Redraw Count`).incrementCount(),this.props._customRender?this.props._customRender(n):this._drawLayers(n))}get isInitialized(){return this.viewManager!==null}getViews(){return this.viewManager?.views??[]}getView(e){return this.viewManager?.getView(e)}getViewports(e){return this.viewManager?.getViewports(e)??[]}getCanvas(){return this.canvas}getCanvasContext(e){let t=e?this.viewManager?.getView(e)?.props.canvasId:void 0;return this._getCanvasContext(t)}getEventManager(e){if(!e||!this.viewManager)return this.eventManager;let t=this.viewManager.getCanvasId(e)||`default-canvas`;return this.eventManagers[t]||this.eventManager}async pickObjectAsync(e){if(!this.deckPicker)return null;let t=(await this._pickAsync(`pickObjectAsync`,`pickObject Time`,e)).result;return t.length?t[0]:null}async pickObjectsAsync(e){return this.deckPicker?await this._pickAsync(`pickObjectsAsync`,`pickObjects Time`,e):[]}pickObject(e){if(!this.deckPicker)return null;let t=this._pick(`pickObject`,`pickObject Time`,e).result;return t.length?t[0]:null}pickMultipleObjects(e){return this.deckPicker?(e.depth=e.depth||10,this._pick(`pickObject`,`pickMultipleObjects Time`,e).result):[]}pickObjects(e){return this.deckPicker?this._pick(`pickObjects`,`pickObjects Time`,e):[]}_pickPositionForController(e,t,n){return this._getInternalPickingMode()===`sync`?this.pickObject({x:e,y:t,radius:0,unproject3D:!0,canvasId:n?this.viewManager?.getCanvasId(n):void 0}):null}_getTransitionTarget(e){return this.viewManager?.getTransitionTarget(e)??null}_addResources(e,t=!1){for(let n in e)this.layerManager.resourceManager.add({resourceId:n,data:e[n],forceUpdate:t})}_removeResources(e){for(let t of e)this.layerManager.resourceManager.remove(t)}_addDefaultEffect(e){this.effectManager.addDefaultEffect(e)}_addDefaultShaderModule(e){this.layerManager.addDefaultShaderModule(e)}_removeDefaultShaderModule(e){this.layerManager?.removeDefaultShaderModule(e)}_addDefaultShaderPlugin(e){this.layerManager.addDefaultShaderPlugin(e)}_removeDefaultShaderPlugin(e){this.layerManager?.removeDefaultShaderPlugin(e)}_resolveInternalPickingMode(){let{pickAsync:e}=this.props,t=this.device?.type||this.props.deviceProps?.type;if(e===`auto`)return t===`webgpu`?`async`:`sync`;if(e===`sync`&&t===`webgpu`)throw Error('`pickAsync: "sync"` is not supported when Deck is using a WebGPU device.');return e}_getInternalPickingMode(){try{return this._resolveInternalPickingMode()}catch(e){return this.props.onError?.(e),null}}_validateInternalPickingMode(){this._getInternalPickingMode()}_getFirstPickedInfo({result:e,emptyInfo:t}){return e[0]||t}_shouldUnproject3D(e=this.layerManager?.getLayers()||[]){return e.some(e=>e.props.pickable===`3d`)}_getPointPickOptions(e,t,n={},r=this.layerManager?.getLayers()||[]){return{x:e,y:t,canvasId:n.canvasId,radius:this.props.pickingRadius,unproject3D:this._shouldUnproject3D(r),...n}}_pickPointSync(e){return this._pick(`pickObject`,`pickObject Time`,e)}_pickPointAsync(e){return this._pickAsync(`pickObjectAsync`,`pickObject Time`,e)}_getLastPointerDownPickingInfo(e,t,n,r=this.layerManager?.getLayers()||[]){return this.deckPicker.getLastPickedObject({x:e,y:t,layers:r,viewports:this.getViewports({x:e,y:t,canvasId:n})},this._lastPointerDownInfo)}_applyHoverCallbacks({result:e,emptyInfo:t},n){if(!this.widgetManager)return;this.cursorState.isHovering=e.some(e=>e.picked);let r=t,i=!1;for(let t of e)r=t,i=t.layer?.onHover(t,n)||i;i||(this.props.onHover?.(r,n),this.widgetManager.onHover(r,n))}_dispatchPickingEvent(e,t){if(!this.layerManager||!this.widgetManager)return;let n=i6[t.type];if(!n)return;let{layer:r}=e,i=r&&(r[n]||r.props[n]),a=this.props[n],o=!1;i&&(o=i.call(r,e,t)),o||(a?.(e,t),this.widgetManager.onEvent(e,t))}_pickAsync(e,t,n){I(this.deckPicker);let{stats:r}=this,i=this._isMultiCanvasMode()?n.canvasId||this._getDefaultCanvasId():n.canvasId,a=this._getCanvasContext(i)||void 0;r.get(`Pick Count`).incrementCount(),r.get(t).timeStart(),this._resizeForCanvasTarget(i);let o=this.deckPicker[e]({layers:this.layerManager.getLayers(n),views:this.viewManager.getViews(),viewports:this.getViewports({...n,canvasId:i}),onViewportActive:this.layerManager.activateViewport,effects:this.effectManager.getEffects(),...n,canvasId:i,canvasContext:a});return r.get(t).timeEnd(),o}_pick(e,t,n){I(this.deckPicker);let{stats:r}=this,i=this._isMultiCanvasMode()?n.canvasId||this._getDefaultCanvasId():n.canvasId,a=this._getCanvasContext(i)||void 0;r.get(`Pick Count`).incrementCount(),r.get(t).timeStart(),this._resizeForCanvasTarget(i);let o=this.deckPicker[e]({layers:this.layerManager.getLayers(n),views:this.viewManager.getViews(),viewports:this.getViewports({...n,canvasId:i}),onViewportActive:this.layerManager.activateViewport,effects:this.effectManager.getEffects(),...n,canvasId:i,canvasContext:a});return r.get(t).timeEnd(),o}_createCanvas(e){let t=e.canvas;return typeof t==`string`&&(t=document.getElementById(t),I(t)),t?this._ownedCanvas=null:(t=document.createElement(`canvas`),t.id=e.id||`deckgl-overlay`,e.width&&typeof e.width==`number`&&(t.width=e.width),e.height&&typeof e.height==`number`&&(t.height=e.height),(e.parent||document.body).appendChild(t),this._ownedCanvas=t,this._ownedCanvasNeedsSize=typeof e.width!=`number`||typeof e.height!=`number`),Object.assign(t.style,e.style),t===this._ownedCanvas&&this._setCanvasSize(this.props,t),t}_isMultiCanvasMode(){return Array.isArray(this.props._canvases)}_getDefaultCanvasId(){return this._canvasManager.order[0]||`default-canvas`}_validateCanvasConfiguration(e){if(!Array.isArray(e._canvases))return;I(!e.canvas);let t=e.device;t&&!mC(t)&&I(!t.canvasContext||t.getDefaultCanvasContext().offscreenCanvas)}_createEventManager(e){let t=new n6(e,{touchAction:this.props.touchAction,recognizers:Object.keys(a6).map(e=>{let[t,n,r,i]=a6[e],a=this.props.eventRecognizerOptions?.[e];return{recognizer:new t({...n,...a,event:e}),recognizeWith:r,requireFailure:i}}),events:{pointerdown:this._onPointerDown,pointermove:this._onPointerMove,pointerleave:this._onPointerMove}});for(let e in i6)e===`dblclick`?t.watch(e,this._onEvent):t.on(e,this._onEvent);return t}_getEventRoot(e){return e.closest(`.deck-events-root`)||this.props.parent?.querySelector(`.deck-events-root`)||e}_syncCanvasTargets(){if(!this.device||!this._isMultiCanvasMode())return;this._canvasManager.syncCanvasEntries({device:this.device,canvases:this.props._canvases||[],useDevicePixels:this.props.useDevicePixels}),this.eventManagers=this._canvasManager.eventManagers;let e=this._getDefaultCanvasId();this.eventManager=this.eventManagers[e]||null,this.canvas=this._canvasManager.targets[e]?.canvas||null}_setCanvasContext(e){this._canvasContext=e,`style`in e.canvas&&(this.canvas=e.canvas)}_setDeviceCanvasContext(e){let t=e.getDefaultCanvasContext();this._setCanvasContext(t),this._setDeviceResizeHandler(e)}_setDeviceResizeHandler(e){if(this._deviceResizeHandler?.device===e)return;this._restoreDeviceResizeHandler();let t=e=>{this._isMultiCanvasMode()?this._updateMultiCanvasDimensions():e===this._canvasContext&&this._canvasContext&&this._onCanvasContextResize(this._canvasContext)};e.props.onResize=t,this._deviceResizeHandler={device:e,onResize:t}}_restoreDeviceResizeHandler(){let e=this._deviceResizeHandler;e&&e.device.props?.onResize===e.onResize&&(e.device.props.onResize=pC),this._deviceResizeHandler=null}_setCanvasSize(e,t=this.canvas){if(this._isMultiCanvasMode()||!t)return;let{width:n,height:r}=e;if(n||n===0){let e=Number.isFinite(n)?`${n}px`:n;t.style.width=e}if(r||r===0){let n=Number.isFinite(r)?`${r}px`:r;t.style.position=e.style?.position||`absolute`,t.style.height=n}}_getCanvasIdFromEvent(e){return this._canvasManager.getCanvasIdFromEvent(e?.rootElement)}_getCanvasContext(e){return this._canvasManager.getTarget(e)?.presentationContext||this._canvasContext}_resizeForCanvasTarget(e){let t=this._canvasManager.getTarget(e);if(!t||!this.device?.canvasContext)return;let[n,r]=t.presentationContext.getDrawingBufferSize();this.device.canvasContext.setDrawingBufferSize(n,r)}_createDeviceCanvas(e){if(this._isMultiCanvasMode()){let t=globalThis.OffscreenCanvas;if(!t)throw Error("`_canvases` requires OffscreenCanvas support.");return new t(typeof e.width==`number`&&Number.isFinite(e.width)?e.width:1,typeof e.height==`number`&&Number.isFinite(e.height)?e.height:1)}return this._createCanvas(e)}_updateCanvasSize(e=this._canvasContext){if(this._isMultiCanvasMode()){this._updateMultiCanvasDimensions();return}let{canvas:t}=this,[n,r]=e?e.getCSSSize():[t?.clientWidth??t?.width??0,t?.clientHeight??t?.height??0];t&&!t.isConnected&&(typeof this.props.width==`number`&&(n=this.props.width),typeof this.props.height==`number`&&(r=this.props.height)),(n!==this.width||r!==this.height)&&(this.width=n,this.height=r,this.viewManager?.setProps({width:n,height:r}),this.layerManager?.setViewports(this.getViewports(),this.viewManager.views),this.props.onResize({width:n,height:r},e||void 0))}_onCanvasContextResize(e){this._needsRedraw=`Canvas resized`,this._updateCanvasSize(e)}_updateMultiCanvasDimensions(){let[e,t]=this._getCanvasContext()?.getCSSSize()||[0,0];(e!==this.width||t!==this.height)&&(this.width=e,this.height=t,this.props.onResize({width:e,height:t})),this._needsRedraw=`Canvas resized`,this.viewManager?.setNeedsUpdate(`Canvas resized`),this.viewManager?.setProps({width:this.width,height:this.height})}_createAnimationLoop(e,t){let{onError:n}=t;return new sh({device:e,autoResizeViewport:!1,onInitialize:e=>this._setDevice(e.device),onRender:this._onRenderFrame.bind(this),onError:n})}_useCanvas(e){e!==this._usedCanvas&&(this._usedCanvas&&function(e){let t=gS.get(e);if(t&&--t.count===0){gS.delete(e);for(let e of t.teardowns?.values()??[])e()}}(this._usedCanvas),e&&function(e){let t=gS.get(e);t?t.count++:gS.set(e,{count:1})}(e),this._usedCanvas=e)}_createDevice(e){let t=this.props.deviceProps?.createCanvasContext,n=typeof t==`object`?t:void 0,r=hC(e),i=this._createDeviceCanvas(e),a=this._isMultiCanvasMode()||i===this._ownedCanvas,o=om.createDevice({...r,type:r.type??uC,adapters:dC(a,r.adapters),createCanvasContext:{...n,canvas:i,useDevicePixels:this.props.useDevicePixels,autoResize:!0},[fC]:!0});return this._useCanvas(i),this._createdDevice={canvas:i,device:o.then(e=>e.props[fC]?e:null,()=>null),ownsCanvas:a},o}_getViewState(){return this.props.viewState||this.viewState}_getViews(){let{views:e}=this.props,t=Array.isArray(e)?[...e]:e?[e]:[new y9({id:`default-view`})];return t.length&&this.props.controller&&(t[0]=t[0].clone({controller:this.props.controller})),t}_onContextLost(){let{onError:e}=this.props;this.animationLoop&&e&&e(Error(`WebGL context is lost`))}_pickAndCallback(){let{_pickRequest:e}=this;if(e.event){let t=e.event,n=this.layerManager?.getLayers()||[],r=this._getPointPickOptions(e.x,e.y,{canvasId:e.canvasId,radius:e.radius,mode:e.mode},n),i=this._getInternalPickingMode(),a=++this._hoverPickSequence;if(e.event=null,e.canvasId=void 0,!i)return;if(i===`sync`){this._applyHoverCallbacks(this._pickPointSync(r),t);return}this._pickPointAsync(r).then(({result:e,emptyInfo:n})=>{a===this._hoverPickSequence&&this._applyHoverCallbacks({result:e,emptyInfo:n},t)}).catch(e=>this.props.onError?.(e))}}_updateCursor(){let e=this.props.getCursor(this.cursorState);if(this._isMultiCanvasMode()){for(let t of Object.values(this._canvasManager.targets))t.canvas.style.cursor!==e&&(t.canvas.style.cursor=e);return}let t=this.props.parent||this.canvas;t&&t.style.cursor!==e&&(t.style.cursor=e)}_setDevice(e){if(this.device=e,this._validateInternalPickingMode(),!this.animationLoop)return;if(this._setDeviceCanvasContext(e),this._isMultiCanvasMode()?this._syncCanvasTargets():this.canvas&&!this.canvas.isConnected&&this.props.parent&&this.props.parent.insertBefore(this.canvas,this.props.parent.firstChild),this.device.type===`webgl`){let{gl:e}=this.device;this.device.setParametersWebGL({blend:!0,blendFunc:[770,771,1,771],polygonOffsetFill:!0,depthTest:!0,depthFunc:515})}this.props.onDeviceInitialized?.(this.device);let t=new rh;if(t.play(),this.animationLoop.attachTimeline(t),!this._isMultiCanvasMode()){let e=this.canvas&&this._getEventRoot(this.canvas);I(e),this.eventManager=this._createEventManager(e),this.eventManagers={[b7]:this.eventManager}}this.viewManager=new x7({timeline:t,eventManager:this.eventManager,eventManagers:this.eventManagers,getCanvasContext:this._isMultiCanvasMode()?this.getCanvasContext.bind(this):void 0,onViewStateChange:this._onViewStateChange.bind(this),onInteractionStateChange:this._onInteractionStateChange.bind(this),onViewRemoved:e=>this.layerManager?.projectionScaleResources.delete(e),onError:e=>this.props.onError?.(e),pickPosition:this._pickPositionForController.bind(this),views:this._getViews(),viewState:this._getViewState(),width:this.width,height:this.height});let n=this.viewManager.getViewports()[0];this.layerManager=new w5(this.device,{deck:this,stats:this.stats,viewport:n,timeline:t}),this.effectManager=new x9({deck:this,device:this.device}),this.deckRenderer=new w9(this.device,{stats:this.stats}),this.deckPicker=new iS(this.device,{stats:this.stats});let r=this.props.parent?.querySelector(`.deck-widgets-root`)||(this._isMultiCanvasMode()?this.props.parent||this.canvas?.parentElement:null)||this.canvas?.parentElement;this.widgetManager=new cS({deck:this,parentElement:r}),this.tooltip=new pS,this.widgetManager.addDefault(this.tooltip),this.setProps({}),this._updateCanvasSize(this._canvasContext),this.props.onLoad()}_drawLayers(e,t){let{device:n}=this.layerManager.context;this.props.onBeforeRender({device:n});let r=new Map,i={framebuffer:this.props._framebuffer,layers:this.layerManager.getLayers(),viewports:this.viewManager.getViewports(),onViewportActive:this.layerManager.activateViewport,views:this.viewManager.getViews(),pass:`screen`,effects:this.effectManager.getEffects(),...t,onLayerEligible:(e,t)=>{let n=r.get(t);n||(n=new Set,r.set(t,n)),n.add(e)}};if(this._isMultiCanvasMode()&&i.pass===`screen`&&!i.framebuffer&&this._canvasManager.order.length)for(let e of this._canvasManager.order){let t=i.viewports.filter(t=>this.viewManager.getCanvasId(t.id)===e),n=this._canvasManager.targets[e];this._resizeForCanvasTarget(e);let r=n.presentationContext.getCurrentFramebuffer();r&&(this.deckRenderer?.renderLayers({...i,canvasContext:n.presentationContext,framebuffer:r,viewports:t,clearCanvas:!t.length||i.clearCanvas}),n.presentationContext.present())}else this.deckRenderer?.renderLayers(i);i.pass===`screen`&&this.widgetManager.onRedraw({viewports:i.viewports,layers:i.layers,renderedLayers:r}),this.props.onAfterRender({device:n})}_onRenderFrame(){this._getFrameStats(),this._metricsCounter++%60==0&&(this._getMetrics(),this.stats.reset(),M.table(4,this.metrics)(),this.props._onMetrics&&this.props._onMetrics(this.metrics)),this._updateCursor(),this.viewManager.updateViewports()&&this.layerManager.setViewports(this.getViewports(),this.viewManager.views),this.layerManager.updateLayers(),this._pickAndCallback(),this.redraw(),this.viewManager&&this.viewManager.updateViewStates()}_onViewStateChange(e){let t=this.props.onViewStateChange(e)||e.viewState;this.viewState&&(this.viewState={...this.viewState,[e.viewId]:t},this.props.viewState||this.viewManager&&this.viewManager.setProps({viewState:this.viewState}))}_onInteractionStateChange(e){this.cursorState.isDragging=e.isDragging||!1,this.props.onInteractionStateChange(e)}_getFrameStats(){let{stats:e}=this;e.get(`frameRate`).timeEnd(),e.get(`frameRate`).timeStart();let t=this.animationLoop.stats;e.get(`GPU Time`).addTime(t.get(`GPU Time`).lastTiming),e.get(`CPU Time`).addTime(t.get(`CPU Time`).lastTiming)}_getMetrics(){let{metrics:e,stats:t}=this;e.fps=t.get(`frameRate`).getHz(),e.setPropsTime=t.get(`setProps Time`).time,e.updateAttributesTime=t.get(`Update Attributes`).time,e.framesRedrawn=t.get(`Redraw Count`).count,e.pickTime=t.get(`pickObject Time`).time+t.get(`pickMultipleObjects Time`).time+t.get(`pickObjects Time`).time,e.pickCount=t.get(`Pick Count`).count,e.layersCount=this.layerManager?.layers.length??0,e.drawLayersCount=t.get(`Layers rendered`).lastSampleCount,e.pickLayersCount=t.get(`Layers picked`).lastSampleCount,e.updateLayersCount=t.get(`Layer updates`).count,e.updateAttributesCount=t.get(`Attributes updated`).count,e.gpuTime=t.get(`GPU Time`).time,e.cpuTime=t.get(`CPU Time`).time,e.gpuTimePerFrame=t.get(`GPU Time`).getAverageTime(),e.cpuTimePerFrame=t.get(`CPU Time`).getAverageTime();let n=om.stats.get(`GPU Time and Memory`);e.bufferMemory=n.get(`Buffer Memory`).count,e.textureMemory=n.get(`Texture Memory`).count,e.renderbufferMemory=n.get(`Renderbuffer Memory`).count,e.gpuMemory=n.get(`GPU Memory`).count}};vC.defaultProps=gC,vC.VERSION=Tu;var yC=it.getDataType.bind(it);function bC(e,t,n){if(t.size>4)return null;let r=n===`webgpu`&&t.type===`uint8`?`unorm8`:t.type,i=t.size,a=!!(n!==`webgpu`&&i===3&&r&&[`uint8`,`sint8`,`unorm8`,`snorm8`,`uint16`,`sint16`,`unorm16`,`snorm16`].includes(r));return{attribute:e,format:i>1?`${r}x${i}${a?`-webgl`:``}`:t.type,byteOffset:t.offset||0}}function xC(e){return e.stride||e.size*e.bytesPerElement}function SC(e,t){let n=xC(e),r=t.vertexOffset===void 0?e.vertexOffset||0:t.vertexOffset,i=t.elementOffset||0,a=r*n+i*e.bytesPerElement+(e.offset||0);return{...t,offset:a,stride:n}}var CC=class{constructor(e,t,n){this._buffer=null,this.device=e,this.id=t.id||``,this.size=t.size||1;let r=t.logicalType||t.type,i=r===`float64`,{defaultValue:a}=t,o;a=Number.isFinite(a)?[a]:a||Array(this.size).fill(0),o=i?`float32`:!r&&t.isIndexed?`uint32`:r||`float32`;let s=function(e){switch(e){case`float64`:return Float64Array;case`uint8`:case`unorm8`:return Uint8ClampedArray;default:return rt(e)}}(r||o);this.doublePrecision=i,i&&t.fp64===!1&&(s=Float32Array),this.value=null,this.settings={...t,defaultType:s,defaultValue:a,logicalType:r,type:o,normalized:o.includes(`norm`),size:this.size,bytesPerElement:s.BYTES_PER_ELEMENT},this.state={...n,externalBuffer:null,bufferAccessor:this.settings,allocatedValue:null,numInstances:0,bounds:null,constant:!1}}get isConstant(){return this.state.constant}get buffer(){return this._buffer}get byteOffset(){let e=this.getAccessor();return e.vertexOffset?e.vertexOffset*xC(e):0}get numInstances(){return this.state.numInstances}set numInstances(e){this.state.numInstances=e}get isDoublePrecisionBuffer(){return this._shouldSplitDoublePrecisionValue(this.value)}get isSplitDoublePrecisionValue(){return!this.state.externalBuffer&&this._shouldSplitDoublePrecisionValue(this.value)}delete(){this._buffer&&=(this._buffer.delete(),null),y8.release(this.state.allocatedValue),this.state.allocatedValue=null}getBuffer(){return this.state.constant&&this.device.type!==`webgpu`?null:this.state.externalBuffer||this._buffer}getValue(e=this.id,t=null){let n={};if(this.state.constant){let r=this.value;if(this.device.type===`webgpu`&&this._buffer)n[e]=this._buffer;else if(t){let i=SC(this.getAccessor(),t),a=i.offset/r.BYTES_PER_ELEMENT,o=i.size||this.size;n[e]=r.subarray(a,a+o)}else n[e]=r}else n[e]=this.getBuffer();return this.doublePrecision&&(this.isDoublePrecisionBuffer?n[`${e}64Low`]=n[e]:n[`${e}64Low`]=new Float32Array(this.size)),n}_getBufferLayout(e=this.id,t=null){let n=this.getAccessor(),r=[],i={name:this.id,byteStride:this.device.type===`webgpu`&&this.state.constant?0:xC(n)};if(this.doublePrecision){let i=function(e,t){let n=SC(e,t);return{high:n,low:{...n,offset:n.offset+e.size*4}}}(n,t||{});r.push(bC(e,{...n,...i.high},this.device.type),bC(`${e}64Low`,{...n,...i.low},this.device.type))}else if(t){let i=SC(n,t);r.push(bC(e,{...n,...i},this.device.type))}else r.push(bC(e,n,this.device.type));return i.attributes=r.filter(Boolean),i}setAccessor(e){this.state.bufferAccessor=e}getAccessor(){return this.state.bufferAccessor}getBounds(){if(this.state.bounds)return this.state.bounds;let e=null;if(this.state.constant&&this.value){let t=Array.from(this.value);e=[t,t]}else{let{value:t,numInstances:n,size:r}=this,i=n*r;if(t&&i&&t.length>=i){let n=Array(r).fill(1/0),a=Array(r).fill(-1/0);for(let e=0;e<i;)for(let i=0;i<r;i++){let r=t[e++];r<n[i]&&(n[i]=r),r>a[i]&&(a[i]=r)}e=[n,a]}}return this.state.bounds=e,e}setData(e){let{state:t}=this,n;n=ArrayBuffer.isView(e)?{value:e}:e instanceof x?{buffer:e}:e;let r={...this.settings,...n};if(ArrayBuffer.isView(n.value)){if(!n.type){if(this.doublePrecision&&n.value instanceof Float64Array)r.type=`float32`;else{let e=yC(n.value);r.type=r.normalized?e.replace(`int`,`norm`):e}}r.bytesPerElement=n.value.BYTES_PER_ELEMENT,r.stride=xC(r)}if(t.bounds=null,n.constant){let e=n.value;if(e=this._normalizeValue(e,[],0),this.settings.normalized&&(e=this.normalizeConstant(e)),t.constant&&this._areValuesEqual(e,this.value))return!1;t.externalBuffer=null,t.constant=!0,this.value=ArrayBuffer.isView(e)?e:new Float32Array(e)}else if(n.buffer)t.externalBuffer=n.buffer,t.constant=!1,this.value=n.value||null;else if(n.value){this._checkExternalBuffer(n);let e=n.value,i=e;t.externalBuffer=null,t.constant=!1,this.value=e,this._shouldSplitDoublePrecisionValue(i)&&(i=E8(i,r),e instanceof Float32Array&&(r.stride=r.size*2*Float32Array.BYTES_PER_ELEMENT));let{buffer:a}=this,o=xC(r),s=(r.vertexOffset||0)*o;if(this.settings.isIndexed){let e=this.settings.defaultType;i.constructor!==e&&(i=new e(i))}let c=i.byteLength+s+o*2;(!a||a.byteLength<c)&&(a=this._createBuffer(c)),a.write(i,s)}return this.setAccessor(r),!0}updateSubBuffer(e={}){this.state.bounds=null;let t=this.value,{startOffset:n=0,endOffset:r}=e,i=this._shouldSplitDoublePrecisionValue(t);this.buffer.write(i?E8(t,{size:this.size,startIndex:n,endIndex:r}):t.subarray(n,r),n*(i?8:t.BYTES_PER_ELEMENT)+this.byteOffset)}allocate(e,t=!1){let{state:n}=this,r=n.allocatedValue,i=y8.allocate(r,e+1,{size:this.size,type:this.settings.defaultType,copy:t});this.value=i;let a=this._shouldSplitDoublePrecisionValue(i),o=a&&i instanceof Float32Array?{...this.settings,stride:this.size*2*Float32Array.BYTES_PER_ELEMENT}:this.settings;this.setAccessor(o);let{byteOffset:s}=this,{buffer:c}=this,l=i.byteLength*(a&&i instanceof Float32Array?2:1);return(!c||c.byteLength<l+s)&&(c=this._createBuffer(l+s),t&&r&&c.write(this._shouldSplitDoublePrecisionValue(r)?E8(r,this):r,s)),n.allocatedValue=i,n.constant=!1,n.externalBuffer=null,!0}_shouldSplitDoublePrecisionValue(e){return!!(this.doublePrecision&&(e instanceof Float64Array||this.device.type===`webgpu`&&e instanceof Float32Array))}_checkExternalBuffer(e){let{value:t}=e;if(!ArrayBuffer.isView(t))throw Error(`Attribute ${this.id} value is not TypedArray`);let n=this.settings.defaultType,r=!1;if(this.doublePrecision&&(r=t.BYTES_PER_ELEMENT<4),r)throw Error(`Attribute ${this.id} does not support ${t.constructor.name}`);!(t instanceof n)&&this.settings.normalized&&!(`normalized`in e)&&M.warn(`Attribute ${this.id} is normalized`)()}normalizeConstant(e){switch(this.settings.type){case`snorm8`:return new Float32Array(e).map(e=>(e+128)/255*2-1);case`snorm16`:return new Float32Array(e).map(e=>(e+32768)/65535*2-1);case`unorm8`:return new Float32Array(e).map(e=>e/255);case`unorm16`:return new Float32Array(e).map(e=>e/65535);default:return e}}_normalizeValue(e,t,n){let{defaultValue:r,size:i}=this.settings;if(Number.isFinite(e))return t[n]=e,t;if(!e){let e=i;for(;--e>=0;)t[n+e]=r[e];return t}switch(i){case 4:t[n+3]=Number.isFinite(e[3])?e[3]:r[3];case 3:t[n+2]=Number.isFinite(e[2])?e[2]:r[2];case 2:t[n+1]=Number.isFinite(e[1])?e[1]:r[1];case 1:t[n+0]=Number.isFinite(e[0])?e[0]:r[0];break;default:let a=i;for(;--a>=0;)t[n+a]=Number.isFinite(e[a])?e[a]:r[a]}return t}_areValuesEqual(e,t){if(!e||!t)return!1;let{size:n}=this;for(let r=0;r<n;r++)if(e[r]!==t[r])return!1;return!0}_createBuffer(e){this._buffer&&this._buffer.destroy();let{isIndexed:t,type:n}=this.settings,r=this.device.type===`webgpu`&&!t?x.VERTEX|x.STORAGE|x.COPY_DST|x.COPY_SRC:(t?x.INDEX:x.VERTEX)|x.COPY_DST;return this._buffer=this.device.createBuffer({...this._buffer?.props,id:this.id,usage:r,indexType:t?n:void 0,byteLength:e}),this._buffer}};function wC(e,t,n,r,i=0){for(let a=0;a<r;a++){let r=e[i+a];t[n+a]=Number.isFinite(r)?Math.round(Math.min(1,Math.max(0,r))*255):a===3?255:0}}var TC=[],EC=[];function ew(e,t=0,n=1/0){let r=TC,i={index:-1,data:e,target:[]};return e?typeof e[Symbol.iterator]==`function`?r=e:e.length>0&&(EC.length=e.length,r=EC):r=TC,(t>0||Number.isFinite(n))&&(r=(Array.isArray(r)?r:Array.from(r)).slice(t,n),i.index=t-1),{iterable:r,objectInfo:i}}function tw(e){return e&&e[Symbol.asyncIterator]}function nw(e,t){let{size:n,stride:r,offset:i,startIndices:a,nested:o}=t,s=e.BYTES_PER_ELEMENT,c=r?r/s:n,l=i?i/s:0,u=Math.floor((e.length-l)/c);return(t,{index:r,target:i})=>{if(!a){let t=r*c+l;for(let r=0;r<n;r++)i[r]=e[t+r];return i}let s=a[r],d=a[r+1]||u,f;if(o){f=Array(d-s);for(let t=s;t<d;t++){let r=t*c+l;i=Array(n);for(let t=0;t<n;t++)i[t]=e[r+t];f[t-s]=i}}else if(c===n)f=e.subarray(s*n+l,d*n+l);else{f=new e.constructor((d-s)*n);let t=0;for(let r=s;r<d;r++){let i=r*c+l;for(let r=0;r<n;r++)f[t++]=e[i+r]}}return f}}var rw=[],iw=[[0,1/0]],aw={interpolation:{duration:0,easing:e=>e},spring:{stiffness:.05,damping:.5}};function ow(e,t){if(!e)return null;Number.isFinite(e)&&(e={type:`interpolation`,duration:e});let n=e.type||`interpolation`;return{...aw[n],...t,...e,type:n}}var sw=[],cw=class extends CC{constructor(e,t){let n=t.semanticType===`color`?{...t,normalizedColorInput:!1,defaultValue:t.defaultValue??[0,0,0,255]}:t;super(e,n,{startIndices:null,constantValue:null,lastExternalBuffer:null,binaryValue:null,binaryAccessor:null,needsUpdate:!0,needsRedraw:!1,layoutChanged:!1,updateRanges:iw}),this.constant=!1,this.settings.update=t.update||(t.accessor?this._autoUpdater:void 0),Object.seal(this.settings),Object.seal(this.state),this._validateAttributeUpdaters()}get startIndices(){return this.state.startIndices}set startIndices(e){this.state.startIndices=e}needsUpdate(){return this.state.needsUpdate}needsRedraw({clearChangedFlags:e=!1}={}){let t=this.state.needsRedraw;return this.state.needsRedraw=t&&!e,t}layoutChanged(){return this.state.layoutChanged}setLayoutChanged(){this.state.layoutChanged=!0}setAccessor(e){var t;(t=this.state).layoutChanged||(t.layoutChanged=!function(e,t){return e.type===t.type&&e.size===t.size&&xC(e)===xC(t)&&(e.offset||0)===(t.offset||0)}(e,this.getAccessor())),super.setAccessor(e)}getUpdateTriggers(){let{accessor:e}=this.settings;return[this.id].concat(typeof e!=`function`&&e||[])}supportsTransition(){return!!this.settings.transition}getTransitionSetting(e){if(!e||!this.supportsTransition())return null;let{accessor:t}=this.settings,n=this.settings.transition;return ow(Array.isArray(t)?e[t.find(t=>e[t])]:e[t],n)}setNeedsUpdate(e=this.id,t){if(this.state.needsUpdate=this.state.needsUpdate||e,this.setNeedsRedraw(e),t){let{startRow:e=0,endRow:n=1/0}=t;this.state.updateRanges=function(e,t){if(e===iw||(t[0]<0&&(t[0]=0),t[0]>=t[1]))return e;let n=[],r=e.length,i=0;for(let a=0;a<r;a++){let r=e[a];r[1]<t[0]?(n.push(r),i=a+1):r[0]>t[1]?n.push(r):t=[Math.min(r[0],t[0]),Math.max(r[1],t[1])]}return n.splice(i,0,t),n}(this.state.updateRanges,[e,n])}else this.state.updateRanges=iw}clearNeedsUpdate(){this.state.needsUpdate=!1,this.state.updateRanges=rw}setNeedsRedraw(e=this.id){this.state.needsRedraw=this.state.needsRedraw||e}allocate(e){let{state:t,settings:n}=this;if(n.noAlloc)return!1;if(n.update){let n=this.isConstant;return super.allocate(e,t.updateRanges!==iw),t.layoutChanged||=n&&this.device.type===`webgpu`,!0}return!1}updateBuffer({numInstances:e,data:t,props:n,context:r}){if(!this.needsUpdate())return!1;let{state:{updateRanges:i},settings:{update:a,noAlloc:o,endPadding:s}}=this,c=!0;if(a){for(let[o,s]of i)a.call(r,this,{data:t,startRow:o,endRow:s,props:n,numInstances:e});if(this.value){if(this.constant||!this.buffer||this.buffer.byteLength<this.value.byteLength+this.byteOffset){if(this.constant){let e=this.value;this.value=null,this.setConstantValue(r,e)}else this.setData({value:this.value,constant:this.constant});this.constant=!1}else for(let[t,n]of i){let r=Number.isFinite(t)?this.getVertexOffset(t):0,i=Number.isFinite(n)?this.getVertexOffset(n):o||!Number.isFinite(e)?this.value.length:e*this.size;s&&i===e*this.size&&(i=Math.min(i+s,this.value.length)),super.updateSubBuffer({startOffset:r,endOffset:i})}}this._checkAttributeArray()}else c=!1;return this.clearNeedsUpdate(),this.setNeedsRedraw(),c}setConstantValue(e,t){if(t===void 0||typeof t==`function`)return!1;let n=this.settings.transform&&e?this.settings.transform.call(e,t):t;return this.settings.semanticType===`color`&&this.settings.normalizedColorInput&&Array.isArray(n)&&t!==this.settings.defaultValue&&(wC(n,sw,0,this.size),n=sw),this.setData({constant:!0,value:n}),!0}setData(e){var t,n;let r=this.isConstant;if(ArrayBuffer.isView(e)||e instanceof x||!e.constant){let n=super.setData(e);return this.state.constantValue=null,(t=this.state).layoutChanged||(t.layoutChanged=r&&this.device.type===`webgpu`),n}let i=this.settings.defaultType;this.state.constantValue=this._normalizeValue(e.value,new i(this.size),0);let a=super.setData(e);if(this.device.type===`webgpu`){let e=this.state.constantValue;this.doublePrecision&&(e instanceof Float32Array||e instanceof Float64Array)&&(e=E8(e,{size:this.size}),this.setAccessor({...this.getAccessor(),stride:this.size*2*Float32Array.BYTES_PER_ELEMENT}));let t=this._buffer;(!t||t.byteLength<e.byteLength)&&(t=this._createBuffer(e.byteLength)),t.write(e),(n=this.state).layoutChanged||(n.layoutChanged=!r),this.constant=!1}return a&&this.setNeedsRedraw(),this.clearNeedsUpdate(),a}getConstantValue(){return this.isConstant?this.state.constantValue:null}setExternalBuffer(e){let{state:t}=this;return e?(this.clearNeedsUpdate(),t.lastExternalBuffer===e||(t.lastExternalBuffer=e,this.setNeedsRedraw(),this.setData(e)),!0):(t.lastExternalBuffer=null,!1)}setBinaryValue(e,t=null){let{state:n,settings:r}=this;if(!e)return n.binaryValue=null,n.binaryAccessor=null,!1;if(r.noAlloc)return!1;if(e instanceof nn&&I(e.length>=this.numInstances,`GPUVector attribute is shorter than the draw count`),n.binaryValue===e&&!(r.transform&&this.needsUpdate()))return this.clearNeedsUpdate(),!0;if(n.binaryValue=e,this.setNeedsRedraw(),e instanceof nn){if(!e.format)throw Error(`GPUVector attributes require a format`);let t=tn(e.format),n=t.type;if(n===`float16`)throw Error(`GPUVector float16 attributes are not supported`);I(!t.vertexList&&!t.valueList,`GPUVector attributes require fixed-width values`);let r=function(e){let[t,...n]=e.data;if(!t||n.length>0)throw Error(`GPUVector "${e.name}" requires exactly one GPUData chunk`);return t}(e);I(r.buffer instanceof x,`GPUVector attributes require a concrete Buffer`),e={buffer:r.buffer,type:n,size:t.components,offset:r.byteOffset,stride:r.byteStride}}if(r.transform||t!==this.startIndices){ArrayBuffer.isView(e)&&(e={value:e});let i=e;I(ArrayBuffer.isView(i.value),`invalid ${r.accessor}`);let a=!!i.size&&i.size!==this.size;return n.binaryAccessor=nw(i.value,{size:i.size||this.size,stride:i.stride,offset:i.offset,startIndices:t,nested:a}),!1}return this.clearNeedsUpdate(),this.setData(e),!0}getVertexOffset(e){let{startIndices:t}=this;return(t?e<t.length?t[e]:this.numInstances:e)*this.size}getValue(){let e=this.settings.shaderAttributes,t=super.getValue();if(!e)return t;for(let n in e)Object.assign(t,super.getValue(n,e[n]));return t}getGPUVector(){if(!this.isConstant&&!this.getBuffer())return{};let e=this._getShaderBufferLayout(),t=this.getValue(),n={},r=this.getConstantValue();this.doublePrecision&&(r instanceof Float32Array||r instanceof Float64Array)&&(r=this.device.type===`webgpu`?E8(r,{size:this.size}):new Float32Array([...this.value,...new Float32Array(this.size)]));for(let i of e.attributes||[]){let a=i.attribute,o=t[a],s=tn(i.format);if(this.isConstant&&r){let e=et(s.type),t=(i.byteOffset||0)/r.BYTES_PER_ELEMENT;n[a]=new ch({format:i.format,value:new e(r.subarray(t,t+s.components))})}else o instanceof x?n[a]=new nn({type:`buffer`,name:a,buffer:o,format:i.format,length:this.numInstances,byteOffset:i.byteOffset||0,byteStride:e.byteStride,ownsBuffer:!1}):o&&(n[a]=new ch({format:i.format,value:new(et(s.type))(o).subarray(0,s.components)}))}return n}getBufferLayout(e){return this.state.layoutChanged=!1,this._getShaderBufferLayout(e)}_getShaderBufferLayout(e){let t=this.settings.shaderAttributes,n=super._getBufferLayout(),{stepMode:r}=this.settings;if(n.stepMode=r===`dynamic`?e?e.isInstanced?`instance`:`vertex`:`instance`:r??`vertex`,!t)return n;for(let e in t){let r=super._getBufferLayout(e,t[e]);n.attributes.push(...r.attributes)}return n}_autoUpdater(e,{data:t,startRow:n,endRow:r,props:i,numInstances:a}){let{settings:o,state:s,value:c,size:l,startIndices:u}=e,{accessor:d,transform:f}=o,p=o.semanticType===`color`&&o.normalizedColorInput&&!s.binaryAccessor,m=s.binaryAccessor||(typeof d==`function`?d:i[d]);I(typeof m==`function`,`accessor "${d}" is not a function`);let h=e.getVertexOffset(n),{iterable:g,objectInfo:_}=ew(t,n,r);for(let t of g){_.index++;let n=m(t,_);f&&(n=f.call(this,n));let r=p&&Array.isArray(n),i=u&&ArrayBuffer.isView(n?.[0]),o=r&&u&&n.length>4;if(!r||i||o||u&&Array.isArray(n[0])||(sw.length=l,wC(n,sw,0,l),n=sw),u){let t=(_.index<u.length-1?u[_.index+1]:a)-u[_.index];if(n&&(Array.isArray(n[0])||i)){let t=h;for(let i of n)r&&Array.isArray(i)?wC(i,c,t,l):e._normalizeValue(i,c,t),t+=l}else if(o)for(let e=0;e<n.length;e+=l)wC(n,c,h+e,l,e);else n&&n.length>l&&!(l===3&&n instanceof Uint8ClampedArray&&n.length===4)?c.set(n,h):(e._normalizeValue(n,_.target,0),v5({target:c,source:_.target,start:h,count:t}));h+=t*l}else e._normalizeValue(n,c,h),h+=l}}_validateAttributeUpdaters(){let{settings:e}=this;if(!(e.noAlloc||typeof e.update==`function`))throw Error(`Attribute ${this.id} missing update or accessor`)}_checkAttributeArray(){let{value:e}=this,t=Math.min(4,this.size);if(e&&e.length>=t){let n=!0;switch(t){case 4:n&&=Number.isFinite(e[3]);case 3:n&&=Number.isFinite(e[2]);case 2:n&&=Number.isFinite(e[1]);case 1:n&&=Number.isFinite(e[0]);break;default:n=!1}if(!n)throw Error(`Illegal attribute generated for ${this.id}`)}}},lw=class e{gpuDataEvaluators;format;length;id;_gpuVector;_ownsGPUDataEvaluators;_destroyed=!1;_evaluationScope;static fromGPUVector(t){if(t.bufferLayout)throw Error(`GPUVectorEvaluator.fromGPUVector() does not accept interleaved vector "${t.name}"`);if(t.data.length===0)throw Error(`GPUVectorEvaluator.fromGPUVector() requires GPUData for "${t.name}"`);let n=new e({id:t.name,gpuDataEvaluators:t.data.map(e=>we.fromGPUData(e,{id:t.name})),gpuVector:t,format:t.format});return n._ownsGPUDataEvaluators=!0,n}static fromGPUDataEvaluators(t,n={}){return new e({id:n.id,gpuDataEvaluators:t,format:n.format})}constructor({id:e,gpuDataEvaluators:t,gpuVector:n,format:r}){if(t.length===0)throw Error(`GPUVectorEvaluator requires at least one GPUData evaluator`);(function(e){let t=e[0];for(let n of e.slice(1))if(n.type!==t.type||n.size!==t.size||n.normalized!==t.normalized||n.format!==t.format||n.segmentedFormat!==t.segmentedFormat)throw Error(`GPUVectorEvaluator requires matching GPUData evaluator layouts`)})(t),this.id=e,this.gpuDataEvaluators=t,this.format=r??t[0].format,this.length=t.reduce((e,t)=>e+(t.startIndices?t.startIndices.length-1:t.length),0),this._gpuVector=n,this._ownsGPUDataEvaluators=!n}get evaluated(){return!!this._gpuVector}getInspection(){return Se(this.gpuDataEvaluators)}get gpuVector(){if(!this._gpuVector)throw Error(`${this} not evaluated`);return this._gpuVector}mapGPUData(t){return e.fromGPUDataEvaluators(this.gpuDataEvaluators.map((e,n)=>t(e,n)),{id:this.id,format:this.format})}async evaluate(e,t={}){if(this.assertScopeAccess(t.scope),this._destroyed)throw Error(`GPUVectorEvaluator ${this} already destroyed`);let n=t.scope,r;if(n){if(n.assertEvaluating(e),!this._evaluationScope){let e=this._gpuVector;this._evaluationScope=n,n.retain(t=>{this._evaluationScope=void 0,t||(this._gpuVector=e)})}r=[];for(let n of this.gpuDataEvaluators)r.push(await n.evaluate(e,t));if(this._gpuVector)return this._gpuVector}else{if(this._gpuVector)return this._gpuVector;r=await Promise.all(this.gpuDataEvaluators.map(n=>n.evaluate(e,t)))}let i=r[0],a=r.map(uw),o=t.format??this.format??i.format;return this._gpuVector=new nn({type:`data`,name:t.name??this.id??`vector`,format:o,data:a,stride:i.stride,byteStride:i.byteStride,rowByteLength:i.rowByteLength,bufferLayout:i.bufferLayout}),this._gpuVector}evaluateSync(e,t={}){if(t.scope)throw Error(`Use scope.evaluate() for deferred submission`);if(this.assertScopeAccess(),this._destroyed)throw Error(`GPUVectorEvaluator ${this} already destroyed`);if(this._gpuVector)return this._gpuVector;let n=this.gpuDataEvaluators.map(n=>n.evaluateSync(e,t)),r=n[0],i=n.map(uw),a=t.format??this.format??r.format;return this._gpuVector=new nn({type:`data`,name:t.name??this.id??`vector`,format:a,data:i,stride:r.stride,byteStride:r.byteStride,rowByteLength:r.rowByteLength,bufferLayout:r.bufferLayout}),this._gpuVector}invalidate(){if(this.assertScopeAccess(),this._destroyed)throw Error(`Cannot invalidate a destroyed evaluator`);this._gpuVector=void 0}[fe](){this.destroy()}destroy(){if(this.assertScopeAccess(),this._ownsGPUDataEvaluators)for(let e of this.gpuDataEvaluators)e.destroy();this._gpuVector=void 0,this._destroyed=!0}assertScopeAccess(e){if(this._evaluationScope&&this._evaluationScope!==e)throw Error(`Evaluator is retained by an unsubmitted scope`)}toString(){return this.id??this.constructor.name}};function uw(e){let[t,...n]=e.data;if(!t||n.length>0)throw Error(`GPUVectorEvaluator requires one GPUData chunk for "${e.name}"`);return t}function dw({elementWise:e,func:t,inputs:n,output:r,outputBuffer:i}){let a=Array.isArray(n)?n:Object.values(n);for(let e of a)if(!e.value)throw Error(`${e} does not have CPU value`);let o=r.length,s=r.size,c=new r.ValueType(o*s);for(let n=0;n<o;n++){let r=a.map(e=>fw(e,n));if(e)for(let e=0;e<s;e++)c[n*s+e]=t.apply(null,r.map(t=>t[e]));else t.call(null,c.subarray(n*s,n*s+s),...r)}let l=r.ValueType.BYTES_PER_ELEMENT,u=r.offset/l,d=r.stride/l,f=c;if(u!==0||d!==s){f=new r.ValueType(u+r.byteLength/l);for(let e=0;e<o;e++){let t=e*s,n=u+e*d,r=c.subarray(t,t+s);f.set(r,n),i.write(r,n*l)}}else i.write(c);return{success:!0,value:f}}function fw(e,t){let n=e.value,r=e.size,i=e.offset/e.ValueType.BYTES_PER_ELEMENT,a=e.stride/e.ValueType.BYTES_PER_ELEMENT,o=i+(e.isConstant?0:t)*a,s=n.slice(o,o+r);if(!e.normalized)return s;let c=new Float32Array(r);for(let t=0;t<r;t++)c[t]=pw(s[t],e.type);return c}function pw(e,t){switch(t){case`uint8`:return e/255;case`uint16`:return e/65535;case`uint32`:return e/0xffffffff;case`sint8`:return Math.max(e/127,-1);case`sint16`:return Math.max(e/32767,-1);case`sint32`:return Math.max(e/0x7fffffff,-1);case`float32`:return e;default:throw Error(`Unsupported normalized source type ${t}`)}}var mw=({inputs:e,output:t,target:n})=>{for(let t of Object.values(e.namedInputs))if(!t.value)throw Error(`${t} does not have CPU value`);let r=new t.ValueType(t.length*t.size);for(let n=0;n<t.length;n++){let i=Object.fromEntries(Object.entries(e.namedInputs).map(([e,t])=>[e,fw(t,n)]));for(let a=0;a<t.size;a++)r[n*t.size+a]=hw(e.expression,i,a)}return n.write(r),{success:!0,value:r}};function hw(e,t,n){switch(e.kind){case`input`:{let r=t[e.name];return n<r.length?r[n]:r.length===1?r[0]:0}case`literal`:return Array.isArray(e.value)?e.value[n]??0:e.value;case`call`:{gw(e.op,e.args.length);let r=e.args.map(e=>hw(e,t,n));switch(e.op){case`add`:return r[0]+r[1];case`subtract`:return r[0]-r[1];case`multiply`:return r[0]*r[1];case`divide`:return r[0]/r[1];case`pow`:return r[0]**+r[1];case`sqrt`:return Math.sqrt(r[0]);case`abs`:return Math.abs(r[0]);case`sin`:return Math.sin(r[0]);case`cos`:return Math.cos(r[0]);case`tan`:return Math.tan(r[0]);case`exp`:return Math.exp(r[0]);case`log`:return Math.log(r[0]);default:{let t=e.op;throw Error(`Unsupported arithmetic op ${t}`)}}}default:throw Error(`Unsupported expression node ${e.kind}`)}}function gw(e,t){let n=xe[e].arity;if(t!==n)throw Error(`Arithmetic op '${e}' expects ${n} args, got ${t}`)}var _w=({inputs:e,output:t,target:n})=>{let{sourceValues:r}=e;if(!r.value)throw Error(`${r} does not have CPU value`);let i=new t.ValueType(t.length*t.size);if(r.length===0)return{success:!1,error:Error(`${r} is empty`)};for(let e=0;e<r.size;e++){let n=fw(r,0)[e],a=e*t.size,o=a+1;i[a]=n,i[o]=n;for(let t=1;t<r.length;t++){let n=fw(r,t)[e];n<i[a]&&(i[a]=n),n>i[o]&&(i[o]=n)}}return n.write(i),{success:!0,value:i}},vw=({inputs:e,output:t,target:n})=>dw({func:(e,t)=>{let n=e.length/2,r=new Float64Array(t.buffer);for(let t=0;t<n;t++){let i=r[t];e[t]=Math.fround(i),e[t+n]=i-e[t]}return e},inputs:e,output:t,outputBuffer:n}),yw=async({inputs:e,output:t,target:n})=>{let{ids:r,sourceValues:i}=e,a=r.value,o=i.value;if(!a)throw Error(`${r} does not have CPU value`);if(!o)throw Error(`${i} does not have CPU value`);let s=new t.ValueType(t.length*t.size),c=Array(t.size).fill(0);for(let e=0;e<t.length;e++){let n=fw(r,e),a=Number(n[0]),o=bw(a,i.length)?fw(i,a):c;s.set(o,e*t.size)}return n.write(s),{success:!0,value:s}};function bw(e,t){return Number.isInteger(e)&&e>=0&&e<t}var xw=({inputs:e,output:t,target:n})=>dw({func:(e,...t)=>{let n=0;for(let r of t)e.set(r,n),n+=r.length},inputs:e,output:t,outputBuffer:n}),Sw=({inputs:e,output:t,target:n})=>{let{x:r,y:i}=e,a=new t.ValueType(t.length);for(let e=0;e<t.length;e++){let t=fw(r,e),n=fw(i,e),o=0;for(let e=0;e<r.size;e++)o+=t[e]*n[e];a[e]=o}return n.write(a),{success:!0,value:a}},Cw=({inputs:e,output:t,target:n})=>{let{x:r,y:i}=e,a=new t.ValueType(t.length);for(let e=0;e<t.length;e++){let t=fw(r,e),n=fw(i,e),o=1;for(let e=0;e<r.size;e++)if(t[e]!==n[e]){o=0;break}a[e]=o}return n.write(a),{success:!0,value:a}},ww=({inputs:e,output:t,target:n})=>{let{x:r}=e,i=new t.ValueType(t.length);for(let e=0;e<t.length;e++){let t=fw(r,e),n=0;for(let e=0;e<r.size;e++)n+=t[e]*t[e];i[e]=Math.sqrt(n)}return n.write(i),{success:!0,value:i}},Tw=async({inputs:e,output:t,target:n})=>{let{segments:r,vertexCount:i}=e,a=r.value;if(!a)throw Error(`${r} does not have CPU value`);{let e=r,t=i;if(e.length<1)throw Error(`segmentedMap segments must contain at least one segment start`);let n=0;for(let t=0;t<e.length;t++){let r=a[Ew(e,t)];if(t===0&&r!==0)throw Error(`segmentedMap segments must start at 0, got ${r}`);if(t>0&&r<n)throw Error(`segmentedMap segments must be non-decreasing, got ${r} after ${n}`);n=r}if(n>t)throw Error(`segmentedMap last segment start must be <= vertexCount, got ${n} > ${t}`)}let o=new t.ValueType(t.length*t.size),s=0;for(let e=0;e<i;e++){for(;s+1<r.length&&a[Ew(r,s+1)]<=e;)s++;let n=a[Ew(r,s)],i=e*t.size;o[i]=s,o[i+1]=e-n}return n.write(o),{success:!0,value:o}};function Ew(e,t){return e.offset/e.ValueType.BYTES_PER_ELEMENT+t*(e.stride/e.ValueType.BYTES_PER_ELEMENT)}var eT=async({inputs:e,output:t,target:n})=>{let{condition:r,whenTrue:i,whenFalse:a}=e,o=new t.ValueType(t.length*t.size);for(let e=0;e<t.length;e++){let n=fw(r,e),s=fw(i,e),c=fw(a,e);for(let l=0;l<t.size;l++){let u=tT(n,r.size,l);o[e*t.size+l]=u===0?tT(c,a.size,l):tT(s,i.size,l)}}return n.write(o),{success:!0,value:o}};function tT(e,t,n){return n<t?e[n]:t===1?e[0]:0}var nT=({inputs:e,output:t,target:n})=>{let r=new t.ValueType(t.length);for(let n=0;n<t.length;n++)r[n]=e.start+n*e.step;return n.write(r),{success:!0,value:r}},rT=({inputs:e,output:t,target:n})=>{let{columns:r}=e;return dw({func:(e,t)=>{for(let n=0;n<r.length;n++)e[n]=t[r[n]]},inputs:{x:e.x},output:t,outputBuffer:n})},iT=e({arithmetic:()=>mw,castData:()=>g,convertColors:()=>v,dot:()=>Sw,equalAll:()=>Cw,extent:()=>_w,fround:()=>vw,gather:()=>yw,interleave:()=>xw,length:()=>ww,segmentedMap:()=>Tw,select:()=>eT,sequence:()=>nT,swizzle:()=>rT}),aT={webgl:()=>Tt(()=>import(`./webgl-BJPWK7OM.js`),__vite__mapDeps([14,15,9,1,2,4,5,16,13,17,18,6]),import.meta.url),webgpu:()=>Tt(()=>import(`./webgpu-B4aqw_tA.js`),__vite__mapDeps([19,20,15,9,1,2,4,5,16,13,10]),import.meta.url)};function oT(e){return typeof e?.then==`function`}var sT=new class{_entries=new Map([[`cpu`,{registered:iT}]]);_defaultModuleLoaders;constructor(e={}){this._defaultModuleLoaders=e.defaultModuleLoaders??aT}add(e,t){let n=this._getEntry(e),r=n.registered;if(!oT(t)&&!oT(r)){let e={...r,...t};return n.registered=e,Promise.resolve(e)}let i=Promise.all([r||{},t]).then(([e,t])=>({...e,...t}));return n.registered=i,i.then(e=>{n.registered===i&&(n.registered=e)}).catch(t=>{k.error(`Failed to register ${e} backend: ${t}`)()}),i}async get(e,t){let n=this._getEntry(e),r=(await n.registered)?.[t];if(typeof r==`function`)return r;let i=this._defaultModuleLoaders[e];for(i&&!n.builtIn&&(n.loadingBuiltIn??=i().then(e=>{n.builtIn=e}).finally(()=>{n.loadingBuiltIn=void 0}),await n.loadingBuiltIn);oT(n.registered);)await n.registered;return this._getHandler(n,e,t)}getSync(e,t){return this._getHandler(this._entries.get(e),e,t)}clear(){this._entries.clear()}_getEntry(e){let t=this._entries.get(e);return t||(t={},this._entries.set(e,t)),t}_getHandler(e,t,n){let r=e?.registered;if(!r&&!e?.builtIn)throw Error(`${t} backend not registered`);if(oT(r))throw Error(`${t} backend is not loaded yet`);let i=r?.[n],a=i===void 0?e?.builtIn?.[n]:i;if(typeof a!=`function`)throw Error(`${t} backend does not implement ${n}`);return a}},cT=class{inputs;dependencies;constructor(e){this.inputs=e,this.dependencies=Array.from(e instanceof Array?e:Object.values(e)).filter(e=>e instanceof we)}async execute(e,t,n){n||await this._resolveDependencies(e);let r=await sT.get(this._getHandlerRegistry(e,n),this.name);if(n&&(e.type!==`webgpu`||!r.supportsEvaluationScope))throw Error(`${this.name} does not support deferred-submission evaluation`);return n&&await this._resolveDependencies(e,n),await this._executeWithHandler(r,t,n)}executeSync(e,t){this._resolveDependenciesSync(e);let n=this._executeWithHandler(sT.getSync(this._getHandlerRegistry(e),this.name),t);if(function(e){return typeof e?.then==`function`}(n))throw Error(`${this.name} returned a Promise in executeSync()`);return n}shouldExecuteOnCPU(){return this.output.length<=1&&Array.from(this.dependencies).every(e=>!!e.value)}_getHandlerRegistry(e,t){return!t&&this.shouldExecuteOnCPU()?`cpu`:e.type}async _resolveDependencies(e,t){for(let n of this.dependencies)await n.evaluate(e,{scope:t});if(this._getHandlerRegistry(e,t)===`cpu`||e.type===`null`)for(let e of this.dependencies)await e.ensureCPUValue()}_resolveDependenciesSync(e){for(let t of this.dependencies)t.evaluateSync(e);if(this._getHandlerRegistry(e)===`cpu`||e.type===`null`)for(let e of this.dependencies)e.ensureCPUValueSync()}_executeWithHandler(e,t,n){return e({scope:n,device:t.device,inputs:this.inputs,output:this.output,target:t})}};function lT(...e){let t=function(e){let t=0,n=0;for(let r of e){if(r[0]===`f`)return`float32`;let e=r.endsWith(`8`)?8:r.endsWith(`6`)?16:32;r[0]===`u`?t=Math.max(t,e):n=Math.max(n,e)}return t&&!n?`uint${t}`:n&&t<32?`sint${Math.max(n,t*2)}`:`float32`}(e.map(e=>e.type));return t[0]!==`f`&&e.some(e=>e.normalized)&&(t=`float32`),{isConstant:e.every(e=>e.isConstant),type:t,size:e.reduce((e,t)=>Math.max(e,t.size),0),length:e.reduce((e,t)=>Math.max(e,t.length),0)}}var uT=class extends cT{name=`interleave`;output;constructor(e){super(e);let{isConstant:t,type:n,length:r}=lT(...e);this.output=new we({isConstant:t,type:n,size:e.reduce((e,t)=>e+t.size,0),length:r,source:this})}toString(){return`_${this.inputs.join(`_`)}_`}};function dT(...e){if(e.length===0)throw Error(`interleave() requires at least one input`);return e.length===1?_e(e[0]):new uT(e.map(_e)).output}function fT(e,t,n){if(e instanceof we||e instanceof lw)t.add(e);else if(e&&typeof e==`object`&&!n.has(e)){if(n.add(e),Array.isArray(e))for(let r of e)fT(r,t,n);else if(function(e){let t=Object.getPrototypeOf(e);return t===Object.prototype||t===null}(e))for(let r of Object.values(e))fT(r,t,n)}}function pT(e,t){if(e instanceof lw){for(let n of e.gpuDataEvaluators)pT(n,t);return}let n=e.source;if(n){if(n instanceof we)t.has(n)||(t.add(n),pT(n,t));else for(let e of n.dependencies)t.has(e)||(t.add(e),pT(e,t))}}function mT(e){return e instanceof we?[e.buffer]:e.gpuVector.data.map(e=>e.buffer instanceof ye?e.buffer.buffer:e.buffer)}var hT=class{constructor(e,{id:t,isTransitionAttribute:n}){this.packedBuffers={},this.device=e,this.id=t,this.isTransitionAttribute=n,this.device.type===`webgpu`&&sT.add(`webgpu`,{interleave:y})}hasGroups(e){return this.device.type===`webgpu`&&Object.values(e).some(e=>!!e.settings.bufferGroup)}finalize(){for(let e of Object.values(this.packedBuffers))e.packed.destroy();this.packedBuffers={}}getBufferLayouts(e,t){let n=this._getPackedGroups(e,t,{requireValues:!1,excludeAttributes:{}});return this._getBufferLayouts(e,n,t)}getBindings(e,t,n,r){let i=this._getPackedGroups(e,n,{requireValues:!0,excludeAttributes:r}),a={},o=new Set;for(let e of i.values()){let n=!this.packedBuffers[e.id]||e.attributes.some(e=>!!t[e.id]);a[e.id]=this._getPackedBuffer(e,n);for(let t of e.attributes)o.add(t.id)}return{bufferLayouts:this._getBufferLayouts(e,i,n).filter(t=>!r[t.name]&&!e[t.name]?.settings.isIndexed),buffers:a,groupedAttributeIds:o}}_getPackedGroups(e,t,{requireValues:n,excludeAttributes:r}){let i=new Map;for(let t of Object.values(e)){let e=t.settings.bufferGroup;if(!e)continue;let n=i.get(e)||[];n.push(t),i.set(e,n)}let a=new Map;for(let[e,o]of i){let i=this._getPackedGroup(e,o,t,n,r);i&&a.set(e,i)}return a}_getPackedGroup(e,t,n,r,i){if(t.length<2)return null;let a=t.map(e=>e.getBufferLayout(n)),o=a[0].stepMode,s=Math.max(1,t[0].numInstances),c=r&&t.every(e=>e.isConstant);for(let e=0;e<t.length;e++){let n=t[e],c=n.getAccessor(),l=c.size*c.bytesPerElement;if(i[n.id]||n.settings.isIndexed||n.settings.noAlloc||n.doublePrecision||this.isTransitionAttribute(n.id)||a[e].stepMode!==o||n.numInstances!==t[0].numInstances||(c.offset||0)!==0||(c.vertexOffset||0)!==0||xC(c)!==l||r&&(n.isConstant?!n.getConstantValue()||n.getConstantValue().byteLength<l:!ArrayBuffer.isView(n.value)||n.value.byteLength<s*l))return null}let l={},u=[],d=0;for(let e=0;e<t.length;e++){let n=t[e];d=gT(d),l[n.id]=d;for(let t of a[e].attributes||[])u.push({...t,byteOffset:d+(t.byteOffset||0)});d+=xC(n.getAccessor())}return d=gT(d),{id:e,attributes:t,byteStride:d,byteOffsets:l,rowCount:s,layout:{name:e,byteStride:c?0:d,stepMode:o,attributes:u}}}_getBufferLayouts(e,t,n){let r=[],i=new Set,a=new Set;for(let e of t.values())for(let t of e.attributes)a.add(t.id);for(let o of Object.values(e)){let e=o.settings.bufferGroup,s=e&&t.get(e);s&&a.has(o.id)?i.has(s.id)||(r.push(s.layout),i.add(s.id)):r.push(o.getBufferLayout(n))}return r}_getPackedBuffer(e,t){let n=JSON.stringify({byteStride:e.layout.byteStride,attributes:e.layout.attributes}),r=this.packedBuffers[e.id];if(r&&r.layoutKey===n||(t=!0),t){r&&(r.packed.destroy(),delete this.packedBuffers[e.id]);let t=this._interleavePackedGroup(e);return this.packedBuffers[e.id]={packed:t,layoutKey:n},t.buffer}if(!r)throw Error(`Attribute buffer group ${e.id} has no packed buffer`);return r.packed.buffer}_interleavePackedGroup(e){let t=dT(...e.attributes.map(t=>this._getInterleaveInput(e,t)));return function(e,t){let n=function(e){let t=new Set;return fT(e,t,new Set),Array.from(t)}(t);for(let t of n)t.evaluateSync(e);return function(e){let t=new Set(e.flatMap(mT)),n=new Set;for(let t of e)pT(t,n);for(let e of n)e.evaluated&&!t.has(e.buffer)&&e.destroy()}(n),t}(this.device,t),t}_getInterleaveInput(e,t){let n=xC(t.getAccessor()),r=e.byteOffsets[t.id];if(_T(`${e.id}.${t.id} rowByteLength`,n),_T(`${e.id}.${t.id} groupByteOffset`,r),t.isConstant){let r=t.getConstantValue();if(!r)throw Error(`Attribute group ${e.id} is missing constant value ${t.id}`);return _T(`${e.id}.${t.id} constant byteOffset`,r.byteOffset),new we({id:t.id,type:`uint32`,size:n/4,isConstant:!0,value:new Uint32Array(r.buffer,r.byteOffset,n/Uint32Array.BYTES_PER_ELEMENT)})}let i=t.getBuffer(),a=t.byteOffset,o=t.getAccessor().stride||n;if(_T(`${e.id}.${t.id} byteOffset`,a),_T(`${e.id}.${t.id} stride`,o),!i)throw Error(`Attribute group ${e.id} cannot interleave missing buffer ${t.id}`);return new we({id:t.id,type:`uint32`,size:n/4,offset:a,stride:o,length:e.rowCount,buffer:i})}};function gT(e){return Math.ceil(e/4)*4}function _T(e,t){if(t%4!=0)throw Error(`Attribute buffer groups require 32-bit alignment: ${e}=${t}`)}function vT(e){let{source:t,target:n,start:r=0,size:i,getData:a}=e,o=e.end||n.length,s=t.length,c=o-r;if(s>c){n.set(t.subarray(0,c),r);return}if(n.set(t,r),!a)return;let l=s;for(;l<c;){let e=a(l,t);for(let t=0;t<i;t++)n[r+l]=e[t]||0,l++}}function yT({source:e,target:t,size:n,getData:r,sourceStartIndices:i,targetStartIndices:a}){if(!i||!a)return vT({source:e,target:t,size:n,getData:r}),t;let o=0,s=0,c=r&&((e,t)=>r(e+s,t)),l=Math.min(i.length,a.length);for(let r=1;r<l;r++){let l=i[r]*n,u=a[r]*n;vT({source:e.subarray(o,l),target:t,start:s,end:u,size:n,getData:c}),o=l,s=u}return s<t.length&&vT({source:[],target:t,start:s,size:n,getData:c}),t}function bT(e){switch(e){case 1:return`float`;case 2:return`vec2`;case 3:return`vec3`;case 4:return`vec4`;default:throw Error(`No defined attribute type for size "${e}"`)}}function xT(e){switch(e){case 1:return`float32`;case 2:return`float32x2`;case 3:return`float32x3`;case 4:return`float32x4`;default:throw Error(`invalid type size`)}}function ST(e){e.push(e.shift())}function CT({device:e,source:t,target:n}){return(!n||n.byteLength<t.byteLength)&&(n?.destroy(),n=e.createBuffer({byteLength:t.byteLength,usage:t.usage})),n}function wT({device:e,buffer:t,attribute:n,fromLength:r,toLength:i,fromStartIndices:a,getData:o=e=>e}){let s=n.isDoublePrecisionBuffer?2:1,c=n.size*s,l=n.byteOffset,u=n.settings.bytesPerElement<4?l/n.settings.bytesPerElement*4:l,d=n.startIndices,f=a&&d,p=n.isConstant;if(!f&&t&&r>=i)return t;let m=n.value instanceof Float64Array?Float32Array:n.value.constructor,h=p?n.value:new m(n.getBuffer().readSyncWebGL(l,i*m.BYTES_PER_ELEMENT).buffer);if(n.settings.normalized&&!p){let e=o;o=(t,r)=>n.normalizeConstant(e(t,r))}let g=p?(e,t)=>o(h,t):(e,t)=>o(h.subarray(e,e+c),t),_=t?new Float32Array(t.readSyncWebGL(u,r*4).buffer):new Float32Array,v=new Float32Array(i);return yT({source:_,target:v,sourceStartIndices:a,targetStartIndices:d,size:c,getData:g}),(!t||t.byteLength<v.byteLength+u)&&(t?.destroy(),t=e.createBuffer({byteLength:v.byteLength+u,usage:x.VERTEX|x.COPY_SRC|x.COPY_DST})),t.write(v,u),t}var TT=class{constructor({device:e,attribute:t,timeline:n}){this.buffers=[],this.currentLength=0,this.device=e,this.transition=new e7(n),this.attribute=t,this.attributeInTransition=function(e){let{device:t,settings:n,value:r}=e,i=new cw(t,n);return i.setData({value:r instanceof Float64Array?new Float64Array:new Float32Array,normalized:n.normalized}),i}(t),this.currentStartIndices=t.startIndices}get inProgress(){return this.transition.inProgress}start(e,t,n=1/0){this.settings=e,this.attributeInTransition.numInstances=this.attribute.numInstances,this.currentStartIndices=this.attribute.startIndices,this.currentLength=function(e,t){let{settings:n,value:r,size:i}=e,a=e.isDoublePrecisionBuffer?2:1,o=0,{shaderAttributes:s}=e.settings;if(s)for(let e of Object.values(s))o=Math.max(o,e.vertexOffset??0);return(n.noAlloc?r.length:(t+o)*i)*a}(this.attribute,t),this.transition.start({...e,duration:n})}update(){let e=this.transition.update();return e&&this.onUpdate(),e}setBuffer(e){let{stride:t}=this.attributeInTransition.getAccessor();this.attributeInTransition.setData({buffer:e,normalized:this.attribute.settings.normalized,value:this.attributeInTransition.value,stride:t})}cancel(){this.transition.cancel()}delete(){this.cancel();for(let e of this.buffers)e.destroy();this.buffers.length=0,this.attributeInTransition.delete()}},ET=class extends TT{constructor({device:e,attribute:t,timeline:n}){super({device:e,attribute:t,timeline:n}),this.type=`interpolation`,this.hasUpdated=!1,this.transform=function(e,t){let n=t.size,r=bT(n),i=xT(n),a=t.getBufferLayout();return rE(t)?new n1(e,{vs:nE,bufferLayout:[{name:`aFrom`,byteStride:8*n,attributes:[{attribute:`aFrom`,format:i,byteOffset:0},{attribute:`aFrom64Low`,format:i,byteOffset:4*n}]},{name:`aTo`,byteStride:8*n,attributes:[{attribute:`aTo`,format:i,byteOffset:0},{attribute:`aTo64Low`,format:i,byteOffset:4*n}]}],modules:[wf,eE],defines:{ATTRIBUTE_TYPE:r,ATTRIBUTE_SIZE:n},moduleSettings:{},varyings:[`vCurrent`,`vCurrent64Low`],feedbackBufferMode:`interleaved`,disableWarnings:!0}):new n1(e,{vs:tE,bufferLayout:[{name:`aFrom`,format:i},{name:`aTo`,format:a.attributes[0].format}],modules:[eE],defines:{ATTRIBUTE_TYPE:r},varyings:[`vCurrent`],disableWarnings:!0})}(e,t)}start(e,t){let n=this.currentLength,r=this.currentStartIndices;if(super.start(e,t,e.duration),e.duration<=0){this.transition.cancel();return}let{buffers:i,attribute:a}=this;this.hasUpdated&&ST(i),this.hasUpdated=!1,i[0]=wT({device:this.device,buffer:i[0],attribute:a,fromLength:n,toLength:this.currentLength,fromStartIndices:r,getData:e.enter}),i[1]=CT({device:this.device,source:i[0],target:i[1]}),this.setBuffer(i[1]);let{transform:o}=this,s=o.model,c=Math.floor(this.currentLength/a.size);rE(a)&&(c/=2),s.setVertexCount(c),a.isConstant?(s.setAttributes({aFrom:i[0]}),s.setConstantAttributes({aTo:a.value})):s.setAttributes({aFrom:i[0],aTo:a.getBuffer()}),o.transformFeedback.setBuffers({vCurrent:i[1]})}onUpdate(){let{duration:e,easing:t}=this.settings,{time:n}=this.transition,r=n/e;t&&(r=t(r));let{model:i}=this.transform,a={time:r};i.shaderInputs.setProps({interpolation:a}),this.transform.run({discard:!0}),this.hasUpdated=!0}delete(){super.delete(),this.transform.destroy()}},eE={name:`interpolation`,vs:`layout(std140) uniform interpolationUniforms {
  float time;
} interpolation;
`,uniformTypes:{time:`f32`}},tE=`#version 300 es
#define SHADER_NAME interpolation-transition-vertex-shader

in ATTRIBUTE_TYPE aFrom;
in ATTRIBUTE_TYPE aTo;
out ATTRIBUTE_TYPE vCurrent;

void main(void) {
  vCurrent = mix(aFrom, aTo, interpolation.time);
  gl_Position = vec4(0.0);
}
`,nE=`#version 300 es
#define SHADER_NAME interpolation-transition-vertex-shader

in ATTRIBUTE_TYPE aFrom;
in ATTRIBUTE_TYPE aFrom64Low;
in ATTRIBUTE_TYPE aTo;
in ATTRIBUTE_TYPE aTo64Low;
out ATTRIBUTE_TYPE vCurrent;
out ATTRIBUTE_TYPE vCurrent64Low;

vec2 mix_fp64(vec2 a, vec2 b, float x) {
  vec2 range = sub_fp64(b, a);
  return sum_fp64(a, mul_fp64(range, vec2(x, 0.0)));
}

void main(void) {
  for (int i=0; i<ATTRIBUTE_SIZE; i++) {
    vec2 value = mix_fp64(vec2(aFrom[i], aFrom64Low[i]), vec2(aTo[i], aTo64Low[i]), interpolation.time);
    vCurrent[i] = value.x;
    vCurrent64Low[i] = value.y;
  }
  gl_Position = vec4(0.0);
}
`;function rE(e){return e.isDoublePrecisionBuffer}var iE=class extends TT{constructor({device:e,attribute:t,timeline:n}){super({device:e,attribute:t,timeline:n}),this.type=`spring`,this.texture=e.createTexture({data:new Uint8Array(4),format:`rgba8unorm`,width:1,height:1}),this.framebuffer=function(e,t){return e.createFramebuffer({id:`spring-transition-is-transitioning-framebuffer`,width:1,height:1,colorAttachments:[t]})}(e,this.texture),this.transform=function(e,t){let n=bT(t.size),r=xT(t.size);return new n1(e,{vs:oE,fs:sE,bufferLayout:[{name:`aPrev`,format:r},{name:`aCur`,format:r},{name:`aTo`,format:t.getBufferLayout().attributes[0].format}],varyings:[`vNext`],modules:[aE],defines:{ATTRIBUTE_TYPE:n},parameters:{depthCompare:`always`,blendColorOperation:`max`,blendColorSrcFactor:`one`,blendColorDstFactor:`one`,blendAlphaOperation:`max`,blendAlphaSrcFactor:`one`,blendAlphaDstFactor:`one`}})}(e,t)}start(e,t){let n=this.currentLength,r=this.currentStartIndices;super.start(e,t);let{buffers:i,attribute:a}=this;for(let t=0;t<2;t++)i[t]=wT({device:this.device,buffer:i[t],attribute:a,fromLength:n,toLength:this.currentLength,fromStartIndices:r,getData:e.enter});i[2]=CT({device:this.device,source:i[0],target:i[2]}),this.setBuffer(i[1]);let{model:o}=this.transform;o.setVertexCount(Math.floor(this.currentLength/a.size)),a.isConstant?o.setConstantAttributes({aTo:a.value}):o.setAttributes({aTo:a.getBuffer()})}onUpdate(){let{buffers:e,transform:t,framebuffer:n,transition:r}=this,i=this.settings;t.model.setAttributes({aPrev:e[0],aCur:e[1]}),t.transformFeedback.setBuffers({vNext:e[2]});let a={stiffness:i.stiffness,damping:i.damping};t.model.shaderInputs.setProps({spring:a}),t.run({framebuffer:n,discard:!1,parameters:{viewport:[0,0,1,1]},clearColor:[0,0,0,0]}),ST(e),this.setBuffer(e[1]),this.device.readPixelsToArrayWebGL(n)[0]>0||r.end()}delete(){super.delete(),this.transform.destroy(),this.texture.destroy(),this.framebuffer.destroy()}},aE={name:`spring`,vs:`layout(std140) uniform springUniforms {
  float damping;
  float stiffness;
} spring;
`,uniformTypes:{damping:`f32`,stiffness:`f32`}},oE=`#version 300 es
#define SHADER_NAME spring-transition-vertex-shader

#define EPSILON 0.00001

in ATTRIBUTE_TYPE aPrev;
in ATTRIBUTE_TYPE aCur;
in ATTRIBUTE_TYPE aTo;
out ATTRIBUTE_TYPE vNext;
out float vIsTransitioningFlag;

ATTRIBUTE_TYPE getNextValue(ATTRIBUTE_TYPE cur, ATTRIBUTE_TYPE prev, ATTRIBUTE_TYPE dest) {
  ATTRIBUTE_TYPE velocity = cur - prev;
  ATTRIBUTE_TYPE delta = dest - cur;
  ATTRIBUTE_TYPE force = delta * spring.stiffness;
  ATTRIBUTE_TYPE resistance = velocity * spring.damping;
  return force - resistance + velocity + cur;
}

void main(void) {
  bool isTransitioning = length(aCur - aPrev) > EPSILON || length(aTo - aCur) > EPSILON;
  vIsTransitioningFlag = isTransitioning ? 1.0 : 0.0;

  vNext = getNextValue(aCur, aPrev, aTo);
  gl_Position = vec4(0, 0, 0, 1);
  gl_PointSize = 100.0;
}
`,sE=`#version 300 es
#define SHADER_NAME spring-transition-is-transitioning-fragment-shader

in float vIsTransitioningFlag;

out vec4 fragColor;

void main(void) {
  if (vIsTransitioningFlag == 0.0) {
    discard;
  }
  fragColor = vec4(1.0);
}`,cE={interpolation:ET,spring:iE},lE=class{constructor(e,{id:t,timeline:n}){if(!e)throw Error(`AttributeTransitionManager is constructed without device`);this.id=t,this.device=e,this.timeline=n,this.transitions={},this.needsRedraw=!1,this.numInstances=1}finalize(){for(let e in this.transitions)this._removeTransition(e)}update({attributes:e,transitions:t,numInstances:n}){if(this.device.type===`webgpu`)Object.values(e).some(e=>e.getTransitionSetting(t))&&M.warn(`Attribute transitions are not supported on WebGPU`)();else{this.numInstances=n||1;for(let n in e){let r=e[n],i=r.getTransitionSetting(t);i&&this._updateAttribute(n,r,i)}for(let n in this.transitions){let r=e[n];r&&r.getTransitionSetting(t)||(this._removeTransition(n),r&&(r.setNeedsRedraw(),r.setLayoutChanged()))}}}hasAttribute(e){let t=this.transitions[e];return t&&t.inProgress}getAttributes(){let e={};for(let t in this.transitions){let n=this.transitions[t];n.inProgress&&(e[t]=n.attributeInTransition)}return e}run(){if(this.numInstances===0)return!1;for(let e in this.transitions)this.transitions[e].update()&&(this.needsRedraw=!0);let e=this.needsRedraw;return this.needsRedraw=!1,e}_removeTransition(e){this.transitions[e].delete(),delete this.transitions[e]}_updateAttribute(e,t,n){let r=this.transitions[e],i=!r||r.type!==n.type;if(i){r&&this._removeTransition(e);let a=cE[n.type];a?this.transitions[e]=new a({attribute:t,timeline:this.timeline,device:this.device}):(M.error(`unsupported transition type '${n.type}'`)(),i=!1)}(i||t.needsRedraw())&&(this.needsRedraw=!0,this.transitions[e].start(n,this.numInstances))}},uE=`attributeManager.invalidate`,dE=`attributeManager.updateStart`,fE=`attributeManager.updateEnd`,pE=`attribute.updateStart`,mE=`attribute.allocate`,hE=`attribute.updateEnd`,gE=class{constructor(e,{id:t=`attribute-manager`,stats:n,timeline:r}={}){this.mergeBoundsMemoized=t2(ex),this.id=t,this.device=e,this.attributes={},this.updateTriggers={},this.needsRedraw=!0,this.userData={},this.stats=n,this.attributeTransitionManager=new lE(e,{id:`${t}-transitions`,timeline:r}),this.attributeBufferGroups=e.type===`webgpu`?new hT(e,{id:t,isTransitionAttribute:e=>this.attributeTransitionManager.hasAttribute(e)}):null,Object.seal(this)}finalize(){this.attributeBufferGroups?.finalize();for(let e in this.attributes)this.attributes[e].delete();this.attributeTransitionManager.finalize()}getNeedsRedraw(e={clearRedrawFlags:!1}){let t=this.needsRedraw;return this.needsRedraw=this.needsRedraw&&!e.clearRedrawFlags,t&&this.id}setNeedsRedraw(){this.needsRedraw=!0}add(e){this._add(e)}addInstanced(e){this._add(e,{stepMode:`instance`})}remove(e){for(let t of e)this.attributes[t]!==void 0&&(this.attributes[t].delete(),delete this.attributes[t])}invalidate(e,t){let n=this._invalidateTrigger(e,t);Cu(uE,this,e,n)}invalidateAll(e){for(let t in this.attributes)this.attributes[t].setNeedsUpdate(t,e);Cu(uE,this,`all`)}update({data:e,numInstances:t,startIndices:n=null,transitions:r,props:i={},buffers:a={},context:o={}}){let s=!1;Cu(dE,this),this.stats&&this.stats.get(`Update Attributes`).timeStart();for(let r in this.attributes){let c=this.attributes[r],l=c.settings.accessor;c.startIndices=n,c.numInstances=t,c.setExternalBuffer(a[r])||c.setBinaryValue(typeof l==`string`?a[l]:void 0,e.startIndices)||typeof l==`string`&&!a[l]&&c.setConstantValue(o,i[l])||c.needsUpdate()&&(s=!0,this._updateAttribute({attribute:c,numInstances:t,data:e,props:i,context:o})),this.needsRedraw=this.needsRedraw||c.needsRedraw()}s&&Cu(fE,this,t),this.stats&&(this.stats.get(`Update Attributes`).timeEnd(),s&&this.stats.get(`Attributes updated`).incrementCount()),this.attributeTransitionManager.update({attributes:this.attributes,numInstances:t,transitions:r})}updateTransition(){let{attributeTransitionManager:e}=this,t=e.run();return this.needsRedraw=this.needsRedraw||t,t}getAttributes(){return{...this.attributes,...this.attributeTransitionManager.getAttributes()}}getGPUVectors(e=this.getAttributes(),t){let n={};for(let t of Object.values(e))Object.assign(n,t.getGPUVector());if(t)for(let e of t.bufferLayouts){let r=t.buffers[e.name];r&&(n[e.name]=new nn({type:`interleaved`,name:e.name,buffer:r,length:t.length,byteStride:e.byteStride,attributes:e.attributes,ownsBuffer:!1}))}return n}getBounds(e){let t=e.map(e=>this.attributes[e]?.getBounds());return this.mergeBoundsMemoized(t)}getChangedAttributes(e={clearChangedFlags:!1}){let{attributes:t,attributeTransitionManager:n}=this,r={...n.getAttributes()};for(let i in t){let a=t[i];a.needsRedraw(e)&&!n.hasAttribute(i)&&(r[i]=a)}return r}getBufferLayouts(e){return this.hasBufferGroups()?this.attributeBufferGroups.getBufferLayouts(this.getAttributes(),e):Object.values(this.getAttributes()).map(t=>t.getBufferLayout(e))}hasBufferGroups(){return!!this.attributeBufferGroups?.hasGroups(this.attributes)}getBufferGroupBindings(e,t,n={}){return this.attributeBufferGroups?this.attributeBufferGroups.getBindings(this.getAttributes(),e,t,n):{bufferLayouts:this.getBufferLayouts(t),buffers:{},groupedAttributeIds:new Set}}_add(e,t){for(let n in e){let r=e[n],i={...r,id:n,size:r.isIndexed&&1||r.size||1,...t};this.attributes[n]=new cw(this.device,i)}this._mapUpdateTriggersToAttributes()}_mapUpdateTriggersToAttributes(){let e={};for(let t in this.attributes)this.attributes[t].getUpdateTriggers().forEach(n=>{e[n]||(e[n]=[]),e[n].push(t)});this.updateTriggers=e}_invalidateTrigger(e,t){let{attributes:n,updateTriggers:r}=this,i=r[e];return i&&i.forEach(e=>{let r=n[e];r&&r.setNeedsUpdate(r.id,t)}),i}_updateAttribute(e){let{attribute:t,numInstances:n}=e;Cu(pE,t),t.constant?t.setConstantValue(e.context,t.value):(t.allocate(n)&&Cu(mE,t,n),t.updateBuffer(e)&&(this.needsRedraw=!0,Cu(hE,t,n)))}};function _E(e){return!!(e&&Number.isInteger(e.length)&&Number.isInteger(e.type?.typeId)&&Array.isArray(e.data)&&typeof e.get==`function`)}function vE(e){return e.typeId===16}function yE(e){return e.typeId===2||e.typeId===3}function bE(e,t={}){let{semantic:n=`auto`,...r}=t;if(n===`position`&&(!vE(e)||![2,3].includes(e.listSize)))throw Error(`Arrow positions must be FixedSizeList[2] or FixedSizeList[3]`);if(n===`scalar`&&!yE(e))throw Error(`Arrow scalar input must be numeric`);let i=r.format;if(i||(n===`color`&&(i=`unorm8x4`),n===`scalar`&&(i=`float32`),n===`position`&&(i=vE(e)&&e.listSize===2?`float32x2`:`float32x3`)),!i){let t=vE(e)?e.listSize:1;i=t===1?`float32`:`float32x${t}`}let a=n===`color`||i===`unorm8x4`,o=i===`float32`?1:Number(/x([234])$/.exec(i)?.[1]);if(!o||(a?i!==`unorm8x4`:!i.startsWith(`float32`)))throw Error(`Unsupported Arrow output format: ${i}`);let s=vE(e),c=s?e.listSize:1;if(!yE(s?e.children[0].type:e))throw Error(`Arrow input must contain numeric values`);if(!a&&!r.transform&&c>o||a&&![3,4].includes(c))throw Error(`Arrow input width does not match the requested output format`);return i}function xE(e,t,n=!1){let r=n&&Et(e.data)?e.data:null,i={};for(let[n,a]of Object.entries(t)){if(a.prop===!1)continue;let t=e[n];if(t!=null){if(!(t instanceof nn))throw Error(`Experimental column prop ${n} requires a GPUVector; pass Arrow vectors to ${a.accessor??`an Arrow accessor`}`);i[n]=t;continue}let o=a.accessor&&e[a.accessor];if(a.arrowAccessor&&_E(o)){i[n]=o;continue}if(!a.semantic)continue;let s=r?.getChild(n);if(s){try{let e=bE(s.type,{semantic:a.semantic===`vector`?`numeric`:a.semantic});if(a.semantic===`vector`&&a.size&&e!==(a.size===1?`float32`:`float32x${a.size}`))continue}catch{continue}i[n]=s}}return i}var SE=class extends T_{setConstantAttributes(e,t){if(this.device.type===`webgl`){for(let[t,n]of Object.entries(e))if(n instanceof Int32Array||n instanceof Uint32Array){let r=this.pipeline?.shaderLayout.attributes.find(e=>e.name===t);r&&!tt(r.type).integer&&(e={...e,[t]:new Float32Array(n)})}}super.setConstantAttributes(e,t)}};SE.defaultProps={...T_.defaultProps,enforceMatchingVectorLengths:!1};var CE=class extends e7{get value(){return this._value}_onUpdate(){let{time:e,settings:{fromValue:t,toValue:n,duration:r,easing:i}}=this,a=i(e/r);this._value=d(t,n,a)}},wE=1e-5;function TE(e,t,n,r,i){let a=t-e;return(n-t)*i+-a*r+a+t}function EE(e,t){if(Array.isArray(e)){let n=0;for(let r=0;r<e.length;r++){let i=e[r]-t[r];n+=i*i}return Math.sqrt(n)}return Math.abs(e-t)}var eD={interpolation:CE,spring:class extends e7{get value(){return this._currValue}_onUpdate(){let{fromValue:e,toValue:t,damping:n,stiffness:r}=this.settings,{_prevValue:i=e,_currValue:a=e}=this,o=function(e,t,n,r,i){if(Array.isArray(n)){let a=[];for(let o=0;o<n.length;o++)a[o]=TE(e[o],t[o],n[o],r,i);return a}return TE(e,t,n,r,i)}(i,a,t,n,r),s=EE(o,t),c=EE(o,a);s<wE&&c<wE&&(o=t,this.end()),this._prevValue=a,this._currValue=o}}},tD=class{constructor(e){this.transitions=new Map,this.timeline=e}get active(){return this.transitions.size>0}add(e,t,n,r){let{transitions:i}=this;if(i.has(e)){let n=i.get(e),{value:r=n.settings.fromValue}=n;t=r,this.remove(e)}if(!(r=ow(r)))return;let a=eD[r.type];if(!a){M.error(`unsupported transition type '${r.type}'`)();return}let o=new a(this.timeline);o.start({...r,fromValue:t,toValue:n}),i.set(e,o)}remove(e){let{transitions:t}=this;t.has(e)&&(t.get(e).cancel(),t.delete(e))}update(){let e={};for(let[t,n]of this.transitions)n.update(),e[t]=n.value,n.inProgress||this.remove(t);return e}clear(){for(let e of this.transitions.keys())this.remove(e)}};function nD({newProps:e,oldProps:t,ignoreProps:n={},propTypes:r={},triggerName:i=`props`}){if(t===e)return!1;if(typeof e!=`object`||!e||typeof t!=`object`||!t)return`${i} changed shallowly`;for(let a of Object.keys(e))if(!(a in n)){if(!(a in t))return`${i}.${a} added`;let n=rD(e[a],t[a],r[a]);if(n)return`${i}.${a} ${n}`}for(let a of Object.keys(t))if(!(a in n)){if(!(a in e))return`${i}.${a} dropped`;if(!Object.hasOwnProperty.call(e,a)){let n=rD(e[a],t[a],r[a]);if(n)return`${i}.${a} ${n}`}}return!1}function rD(e,t,n){let r=n&&n.equal;return r&&!r(e,t,n)||!r&&(r=e&&t&&e.equals)&&!r.call(e,t)?`changed deeply`:!r&&t!==e?`changed shallowly`:null}function iD(e,t,n){let r=e.updateTriggers[n];r??={};let i=t.updateTriggers[n];return i??={},nD({oldProps:i,newProps:r,triggerName:n})}var aD=`count(): argument not an object`,oD=`count(): argument not a container`;function sD(e,t){if(!t)return e;let n={...e,...t};if(`defines`in t&&(n.defines={...e.defines,...t.defines}),`modules`in t&&(n.modules=(e.modules||[]).concat(t.modules),t.modules.some(e=>e.name===`project64`))){let e=n.modules.findIndex(e=>e.name===`project32`);e>=0&&n.modules.splice(e,1)}if(`plugins`in t&&(n.plugins=[...new Set([...e.plugins||[],...t.plugins||[]])]),`inject`in t){if(!e.inject)n.inject=t.inject;else{let r={...e.inject};for(let e in t.inject)r[e]=(r[e]||``)+t.inject[e];n.inject=r}}return n}function cD(e,t=!1){if(_E(e)){let n=e.type.typeId;if(t&&(n===2||n===3)){let t=n===3?255:1;return Uint8ClampedArray.from({length:e.length},(n,r)=>Number(e.get(r))*t)}return Array.from({length:e.length},(n,r)=>cD(e.get(r),t))}return e}var lD={minFilter:`linear`,mipmapFilter:`linear`,magFilter:`linear`,addressModeU:`clamp-to-edge`,addressModeV:`clamp-to-edge`},uD={},dD={boolean:{validate(e,t){return!0},equal(e,t,n){return!!e==!!t}},number:{validate(e,t){return Number.isFinite(e)&&(!(`max`in t)||e<=t.max)&&(!(`min`in t)||e>=t.min)}},color:{validate(e,t){return t.optional&&!e||mD(e)&&(e.length===3||e.length===4)},equal(e,t,n){return j(e,t,1)}},accessor:{validate(e,t){let n=hD(e);return!!t.arrow&&_E(e)||n===`function`||t.constantTypes?.some(e=>e===n)||n===hD(t.value)},equal(e,t,n){return n.arrow&&(_E(e)||_E(t))?e===t:typeof t==`function`||j(e,t,1)}},array:{validate(e,t){return t.optional&&!e||mD(e)},equal(e,t,n){let{compare:r}=n;return r?j(e,t,Number.isInteger(r)?r:+!!r):e===t}},object:{equal(e,t,n){if(n.ignore)return!0;let{compare:r}=n;return r?j(e,t,Number.isInteger(r)?r:+!!r):e===t}},function:{validate(e,t){return t.optional&&!e||typeof e==`function`},equal(e,t,n){return n.ignore!==!1||e===t}},data:{transform:(e,t,n)=>{if(!e)return e;let{dataTransform:r}=n.props;return r&&(e=r(e)),t.materializeIterator&&typeof e?.next==`function`&&e[Symbol.iterator]?.()===e?Array.from(e):r?e:typeof e.shape==`string`&&e.shape.endsWith(`-table`)&&Array.isArray(e.data)?e.data:e}},image:{transform:(e,t,n)=>{let r=n.context;return!r||!r.device?null:function(e,t,n,r){if(!n)return null;if(n instanceof C)return n;n.constructor&&n.constructor.name!==`Object`&&(n={data:n});let i=null;n.compressed&&(i={minFilter:`linear`,mipmapFilter:n.data.length>1?`nearest`:`linear`});let a=n.width??n.data?.width,o=n.height??n.data?.height,s=t.createTexture({...n,sampler:{...lD,...i,...r},mipLevels:t.getMipLevelCount(a,o)});return t.type===`webgl`?s.generateMipmapsWebGL():t.type===`webgpu`&&t.generateMipmapsWebGPU(s),uD[s.id]=e,s}(n.id,r.device,e,{...t.parameters,...n.props.textureParameters})},release:(e,t,n)=>{{let t=n.id;e&&e instanceof C&&uD[e.id]===t&&(e.destroy(),delete uD[e.id])}}}};function fD(e,t){switch(hD(t)){case`object`:return pD(e,t);case`array`:return pD(e,{type:`array`,value:t,compare:!1});case`boolean`:return pD(e,{type:`boolean`,value:t});case`number`:return pD(e,{type:`number`,value:t});case`function`:return pD(e,{type:`function`,value:t,ignore:!1});default:return{name:e,type:`unknown`,value:t}}}function pD(e,t){return`type`in t?{name:e,...dD[t.type],...t}:`value`in t?{name:e,type:hD(t.value),...t}:{name:e,type:`object`,value:t}}function mD(e){return Array.isArray(e)||ArrayBuffer.isView(e)}function hD(e){return mD(e)?`array`:e===null?`null`:typeof e}var gD=`_mergedDefaultProps`;function _D(e,t){if(!(e instanceof SD.constructor))return{};let n=gD;if(t)for(let e of t){let t=e.constructor;t&&(n+=`:${t.extensionName||t.name}`)}return bD(e,n)||(e[n]=function(e,t){if(!e.prototype)return null;let n=_D(Object.getPrototypeOf(e)),r=function(e){let t={},n={},r={};for(let[i,a]of Object.entries(e)){let e=a?.deprecatedFor;if(e)r[i]=Array.isArray(e)?e:[e];else{let e=fD(i,a);t[i]=e,n[i]=e.value}}return{propTypes:t,defaultProps:n,deprecatedProps:r}}(bD(e,`defaultProps`)||{}),i=Object.assign(Object.create(null),n,r.defaultProps),a=Object.assign(Object.create(null),n?.[l5],r.propTypes),o=Object.assign(Object.create(null),n?.[u5],r.deprecatedProps);for(let e of t){let t=_D(e.constructor);t&&(Object.assign(i,t),Object.assign(a,t[l5]),Object.assign(o,t[u5]))}return function(e,t){let n=function(e){let t=e.componentName;return t||M.warn(`${e.name}.componentName not specified`)(),t||e.name}(t);Object.defineProperties(e,{id:{writable:!0,value:n}})}(i,e),function(e,t){let n={},r={};for(let e in t){let i=t[e],{name:a,value:o}=i;i.async&&(n[a]=o,r[a]=vD(a))}e[d5]=n,e[f5]={},Object.defineProperties(e,r)}(i,a),function(e,t){for(let n in t)Object.defineProperty(e,n,{enumerable:!1,set(e){let r=`${this.id}: ${n}`;for(let r of t[n])yD(this,r)||(this[r]=e);M.deprecated(r,t[n].join(`/`))()}})}(i,o),i[l5]=a,i[u5]=o,t.length===0&&!yD(e,`_propTypes`)&&(e._propTypes=a),i}(e,t||[]))}function vD(e){return{enumerable:!0,set(t){typeof t==`string`||t instanceof Promise||tw(t)?this[f5][e]=t:this[p5][e]=t},get(){if(this[p5]){if(e in this[p5])return this[p5][e]||this[d5][e];if(e in this[f5]){let t=this[c5]&&this[c5].internalState;if(t&&t.hasAsyncProp(e))return t.getAsyncProp(e)||this[d5][e]}}return this[d5][e]}}}function yD(e,t){return Object.prototype.hasOwnProperty.call(e,t)}function bD(e,t){return yD(e,t)&&e[t]}var xD=0,SD=class{constructor(...e){this.props=this._originalProps=function(e,t){let n;for(let e=t.length-1;e>=0;e--){let r=t[e];`extensions`in r&&(n=r.extensions)}let r=_D(e.constructor,n),i=Object.create(r);i[c5]=e,i[f5]={},i[p5]={};for(let e=0;e<t.length;++e){let n=t[e];for(let e in n)i[e]=n[e]}i.query&&`data`in i[p5]&&(i[f5].data=i[p5].data,delete i[p5].data);let a=r[l5];for(let e of Object.keys(i)){let t=a[e],r=i[e],o=t?.type===`accessor`?n?.length&&t.arrowWithExtensions||t.arrow:!1,s=typeof o==`string`,c=o===`row-color`;if(t?.type===`accessor`&&t.arrow&&typeof r?.sql==`string`){let n=i[m5]??(i[m5]=Object.create(null)),a={sql:r.sql},o=(e,{index:t})=>cD(a.column?.get(t),c);n[e]=a,Object.defineProperty(i,e,{enumerable:!0,get:()=>a.column?s?o:a.column:t.value})}else s&&_E(r)&&((i[h5]??(i[h5]=Object.create(null)))[e]=r,i[e]=(e,{index:t})=>cD(r.get(t),c))}return Object.freeze(i),i}(this,e),this.id=this.props.id,this.count=xD++}clone(e){let t=this._originalProps,n={};for(let e in t[d5])e in t[p5]?n[e]=t[p5][e]:e in t[f5]&&(n[e]=t[f5][e]);let r=t[m5];for(let e in r)n[e]={sql:r[e].sql};return new this.constructor({...t,...t[h5],...n,...e})}};SD.componentName=`Component`,SD.defaultProps={};var CD=Object.freeze({}),wD=class{constructor(e){this.overrides=null,this.updateStartProps=null,this.component=e,this.asyncProps={},this.oldProps=null,this.oldAsyncProps=null}finalize(){for(let e in this.asyncProps){let t=this.asyncProps[e];t&&t.type&&t.type.release&&t.type.release(t.resolvedValue,t.type,this.component)}this.asyncProps={},this.overrides=null,this.component=null,this.resetOldProps()}setDerivedProps(e){let{component:t}=this;t&&!j(e,this.overrides,1)&&(this._freezeAsyncOldProps(),this.updateStartProps??=this.oldAsyncProps,this.overrides=e&&{...e},this._applyOverrides(t),this.onPropsUpdated?.(t),this.oldProps=t.props,this.oldAsyncProps=null)}_applyOverrides(e){let t=e._originalProps;e.props=this.overrides?Object.freeze(Object.create(Object.getPrototypeOf(t),{...Object.getOwnPropertyDescriptors(t),...Object.getOwnPropertyDescriptors(this.overrides)})):t}getOldProps(){return this.updateStartProps||this.getLastProps()}getLastProps(){return this.oldAsyncProps||this.oldProps||CD}resetOldProps(){this.updateStartProps=null,this.oldAsyncProps=null,this.oldProps=this.component?this.component.props:null}hasAsyncProp(e){return e in this.asyncProps}getAsyncProp(e){let t=this.asyncProps[e];return t&&t.resolvedValue}isAsyncPropLoading(e){if(e){let t=this.asyncProps[e];return!!(t&&t.pendingLoadCount>0&&t.pendingLoadCount!==t.resolvedLoadCount)}for(let e in this.asyncProps)if(this.isAsyncPropLoading(e))return!0;return!1}reloadAsyncProp(e,t){this._watchPromise(e,Promise.resolve(t))}setAsyncProps(e){this.component=e[c5]||this.component,this.overrides&&this.component&&this._applyOverrides(this.component);let t=e[p5]||{},n=e[f5]||e,r=e[d5]||{};for(let e in t){let n=t[e];this._createAsyncPropData(e,r[e]);let i=this._updateAsyncProp(e,n);t[e]=this.getAsyncProp(e),i&&this._onResolve(e,t[e])}for(let e in n){let t=n[e];this._createAsyncPropData(e,r[e]),this._updateAsyncProp(e,t)&&this._onResolve(e,this.getAsyncProp(e))}}_fetch(e,t){return null}_didAsyncRequestChange(e,t){return!1}_prepareAsyncInput(e,t){return t}_normalizeAsyncValue(e,t){return t}_createStreamProcessor(e,t){let n=[];return e=>(n=n.concat(e),{value:n})}_onProgress(e,t){}_onResolve(e,t){}_onError(e,t){}_updateAsyncProp(e,t){let n=this._didAsyncRequestChange(e,t);return!this._didAsyncInputValueChange(e,t)&&!n?!1:(t=typeof t==`string`?this._fetch(e,t):this._prepareAsyncInput(e,t))instanceof Promise?(this._watchPromise(e,t),!1):tw(t)?(this._resolveAsyncIterable(e,t),!1):(this._setPropValue(e,t),!0)}_freezeAsyncOldProps(){if(!this.oldAsyncProps&&this.oldProps){this.oldAsyncProps=Object.create(this.oldProps);for(let e in this.asyncProps)Object.defineProperty(this.oldAsyncProps,e,{enumerable:!0,value:this.oldProps[e]})}}_didAsyncInputValueChange(e,t){let n=this.asyncProps[e];return t===n.resolvedValue||t===n.lastValue?!1:(n.lastValue=t,!0)}_setPropValue(e,t){this._freezeAsyncOldProps();let n=this.asyncProps[e];n&&(t=this._postProcessValue(n,this._normalizeAsyncValue(e,t)),n.resolvedValue=t,n.pendingLoadCount++,n.resolvedLoadCount=n.pendingLoadCount)}_setAsyncPropValue(e,t,n){let r=this.asyncProps[e];r&&n>=r.resolvedLoadCount&&t!==void 0&&(this._freezeAsyncOldProps(),r.resolvedValue=t,r.resolvedLoadCount=n,this.component&&this.onPropsUpdated?.(this.component,e))}_watchPromise(e,t){let n=this.asyncProps[e];if(n){n.pendingLoadCount++;let r=n.pendingLoadCount;t.then(t=>{if(this.component&&r===n.pendingLoadCount){if(e===`data`&&tw(t))return this._resolveAsyncIterable(e,t,r);t=this._postProcessValue(n,this._normalizeAsyncValue(e,t)),this._setAsyncPropValue(e,t,r),this.component&&r===n.pendingLoadCount&&this._onResolve(e,t)}}).catch(t=>{this.component&&r===n.pendingLoadCount&&this._onError(e,t)})}}async _resolveAsyncIterable(e,t,n){if(e!==`data`){this._setPropValue(e,t);return}let r=this.asyncProps[e];if(!r||(n??=++r.pendingLoadCount)!==r.pendingLoadCount)return;let i=()=>!!(this.component&&n===r.pendingLoadCount),a=[],o=!1;try{let r=this._createStreamProcessor(e,i);for await(let s of t){if(!i())return;let t=r(s),c=t instanceof Promise?await t:t;if(!i())return;c&&(o=!0,a=c.value,this._setAsyncPropValue(e,a,n),i()&&this._onProgress(e,a))}i()&&!o&&this._setAsyncPropValue(e,a,n),i()&&this._onResolve(e,a)}catch(t){i()&&this._onError(e,t)}}_postProcessValue(e,t){let n=e.type;return n&&this.component&&(n.release&&n.release(e.resolvedValue,n,this.component),n.transform)?n.transform(t,n,this.component):t}_createAsyncPropData(e,t){if(!this.asyncProps[e]){let n=this.component&&this.component.props[l5];this.asyncProps[e]={type:n&&n[e],lastValue:null,resolvedValue:t,pendingLoadCount:0,resolvedLoadCount:0}}}},TD=class extends wD{constructor({attributeManager:e,layer:t}){super(t),this.hoverHighlightInfo=null,this.normalizedHighlightColor=!1,this.sourceCrs=null,this.packedCrs=null,this.preproject=null,this.unpreproject=null,this.preprojectionSignature=null,this.preprojectionChanged=!1,this.tessellationSignature=null,this.attributeManager=e,this.needsRedraw=!0,this.needsUpdate=!0,this.subLayers=null,this.usesPickingColorCache=!1,this.disabledPickingIndices=[]}get layer(){return this.component}refreshQueryParser(){let e=this.layer;e?.props.query&&this.dataRequest?.parser!==e.context.sqlParser?.parseQuery&&this.setAsyncProps(e.props)}_didAsyncRequestChange(e,t){if(e!==`data`)return!1;let n=this.layer,r=n?.props.query,i=typeof t==`string`,a=n?.props._dataLoadOptions??`auto`,o=n&&(r||i&&a!==`auto`)?{query:r,mode:i&&!r?a:void 0,parser:r?n.context.sqlParser?.parseQuery:void 0,fetch:i&&r?n.props.fetch:void 0,loaders:i?n.props.loaders:void 0,options:i?n.getLoadOptions():void 0}:void 0,s=!function(e,t){return Object.is(e,t)||mc(e,t,new WeakMap)}(this.dataRequest,o);return this.dataRequest=o,s}_normalizeAsyncValue(e,t){return e===`data`?en(t):t}_createStreamProcessor(e,t){if(e!==`data`)return super._createStreamProcessor(e,t);let n=[],r=0,i,a;return e=>{if(e?.batchType===`metadata`||e?.shape===`metadata`)return null;let{dataTransform:o,_dataLoadOptions:s=`auto`}=this.layer.props,c=en(e);if(Et(c)){if(i===`rows`)throw Error(`Cannot mix Arrow and row chunks`);i=`arrow`;let e=s===`snapshots`;return a?{value:a(c,e,o)}:Tt(async()=>{let{createArrowStreamProcessor:e}=await import(`./arrow-stream-processor-BP2cmVBb.js`);return{createArrowStreamProcessor:e}},__vite__mapDeps([21,22,23,24,25,26]),import.meta.url).then(({createArrowStreamProcessor:n})=>t()?(a=n(),{value:a(c,e,o)}):null)}if(s===`snapshots`)throw Error(`snapshots requires Arrow chunks`);if(i===`arrow`)throw Error(`Cannot mix Arrow and row chunks`);i=`rows`;let l=(e?.shape===`object-row-table`||e?.shape===`array-row-table`||e?.shape===`unknown`)&&Array.isArray(e.data)?e.data:e;return n=o?o(l,n):n.concat(l),Object.defineProperty(n,"__diff",{enumerable:!1,value:[{startRow:r,endRow:n.length}]}),r=n.length,{value:n}}}_onProgress(e,t){let n=this.layer;e===`data`&&n&&n.props.onDataProgress?.(t,{propName:e,layer:n})}_prepareAsyncInput(e,t){let n=e===`data`?this.dataRequest:void 0;if(!n?.query)return t;let{query:r,parser:i}=n;return Promise.resolve(t).then(async e=>{let{queryLayerData:t}=await Tt(async()=>{let{queryLayerData:e}=await import(`./data-query-D1JcNaIf.js`);return{queryLayerData:e}},__vite__mapDeps([27,28,29,30,31,32,33,34,35,36,37,38]),import.meta.url);return t(e,r,void 0,void 0,i)})}_fetch(e,t){let n=this.layer,r=e===`data`?this.dataRequest:void 0,i=n?.props.fetch;if(r?.query&&n){n.context.resourceManager?.unsubscribe({consumerId:n.id,requestId:e});let{fetch:a}=ak.defaultProps;if(i&&i!==a.value)return this._prepareAsyncInput(e,i(t,{propName:e,layer:n}));let{query:o}=r;return Tt(async()=>{let{queryLayerData:e}=await import(`./data-query-D1JcNaIf.js`);return{queryLayerData:e}},__vite__mapDeps([27,28,29,30,31,32,33,34,35,36,37,38]),import.meta.url).then(({queryLayerData:e})=>e(t,o,r.loaders,r.options,r.parser))}return i?i(t,{propName:e,layer:n}):super._fetch(e,t)}_onResolve(e,t){let n=this.layer;if(n){let r=n.props.onDataLoad;e===`data`&&r&&r(t,{propName:e,layer:n})}}_onError(e,t){let n=this.layer;n&&n.raiseError(t,`loading ${e} of ${this.layer}`)}},B=function(e,t,n,r){if(n===`a`&&!r)throw TypeError(`Private accessor was defined without a getter`);if(typeof t==`function`?e!==t||!r:!t.has(e))throw TypeError(`Cannot read private member from an object whose class did not declare it`);return n===`m`?r:n===`a`?r.call(e):r?r.value:t.get(e)},ED=function(e,t,n,r,i){if(r===`m`)throw TypeError(`Private method is not writable`);if(r===`a`&&!i)throw TypeError(`Private accessor was defined without a setter`);if(typeof t==`function`?e!==t||!i:!t.has(e))throw TypeError(`Cannot write private member to an object whose class did not declare it`);return r===`a`?i.call(e,n):i?i.value=n:t.set(e,n),n},V,eO,tO,nO,rO,iO,aO,oO,sO,cO,lO,uO,dO,fO,pO,mO,hO,gO=`layer.changeFlag`,_O=`layer.initialize`,vO=`layer.update`,yO=`layer.finalize`,bO=`layer.matched`,xO=2**24-1,SO=-100;function CO({layerIndex:e}){return[0,e*SO]}var wO=Object.freeze([]),TO=t2(({oldViewport:e,viewport:t})=>e.equals(t)),EO=new Uint8ClampedArray;function ek(e){return e.rowIndexes||e.pickingColors||e.instancePickingColors}function tk(e){return e.rowIndexes}function nk(e){return e.pickingColors||e.instancePickingColors}var rk=[0,0,128,128],ik={data:{type:`data`,value:wO,async:!0},dataComparator:{type:`function`,value:null,optional:!0},_dataDiff:{type:`function`,value:e=>e&&e.__diff,optional:!0},query:null,sqlFunctions:{type:`array`,value:[],compare:!0},dataTransform:{type:`function`,value:null,optional:!0},_dataLoadOptions:`auto`,onDataProgress:{type:`function`,value:null,optional:!0},onDataLoad:{type:`function`,value:null,optional:!0},onError:{type:`function`,value:null,optional:!0},fetch:{type:`function`,value:(e,{propName:t,layer:n,loaders:r,loadOptions:i,signal:a})=>{let{resourceManager:o}=n.context;if(i||=n.getLoadOptions(),r||=n._getLoadersForProp(t),a&&(i={...i,core:{...i?.core,fetch:{...i?.core?.fetch,signal:a}}}),t===`data`&&n.props._dataLoadOptions!==`auto`)return o.unsubscribe({consumerId:n.id,requestId:t}),pu(e,r,i);let s=o.contains(e);return!s&&!i&&(o.add({resourceId:e,data:fu(e,r),persistent:!1}),s=!0),s?o.subscribe({resourceId:e,onChange:e=>n.internalState?.reloadAsyncProp(t,e),consumerId:n.id,requestId:t}):fu(e,r,i)}},updateTriggers:{},visible:!0,pickable:!1,opacity:{type:`number`,min:0,max:1,value:1},operation:`draw`,onHover:{type:`function`,value:null,optional:!0},onClick:{type:`function`,value:null,optional:!0},onDragStart:{type:`function`,value:null,optional:!0},onDrag:{type:`function`,value:null,optional:!0},onDragEnd:{type:`function`,value:null,optional:!0},coordinateSystem:{type:`object`,value:`default`,validate:e=>typeof e==`string`||!!e&&typeof e==`object`,equal:Sy},coordinateOrigin:{type:`array`,value:[0,0,0],compare:!0},modelMatrix:{type:`array`,value:null,compare:!0,optional:!0},wrapLongitude:!1,positionFormat:`XYZ`,colorFormat:`RGBA`,parameters:{type:`object`,value:{},optional:!0,compare:2},loadOptions:{type:`object`,value:null,optional:!0,ignore:!0},transitions:null,extensions:[],loaders:{type:`array`,value:[],optional:!0,ignore:!0},autoDepthBias:!0,getPolygonOffset:{type:`function`,value:CO,optional:!0},highlightedObjectIndex:null,autoHighlight:!1,highlightColor:{type:`accessor`,value:rk}},ak=class extends SD{constructor(){super(...arguments),V.add(this),this.internalState=null,this.lifecycle=s5.NO_STATE,eO.set(this,void 0),tO.set(this,!1),this.parent=null}static get componentName(){return Object.prototype.hasOwnProperty.call(this,`layerName`)?this.layerName:``}get root(){let e=this;for(;e.parent;)e=e.parent;return e}toString(){return`${this.constructor.layerName||this.constructor.name}({id: '${this.props.id}'})`}project(e){I(this.internalState);let t=this.internalState.viewport||this.context.viewport,[n,r,i]=Sv(this.projectPosition(e,{autoOffset:!1}),t.pixelProjectionMatrix);return e.length===2?[n,r]:[n,r,i]}unproject(e){return I(this.internalState),(this.internalState.viewport||this.context.viewport).unproject(e)}projectPosition(e,t={}){I(this.internalState);let{viewport:n=this.internalState.viewport||this.context.viewport,sourceCrs:r=this.internalState.sourceCrs,coordinateSystem:i=t.sourceCrs?.signature??this.props.coordinateSystem,modelMatrix:a=this.props.modelMatrix,coordinateOrigin:o=this.props.coordinateOrigin,autoOffset:s}=t;return function(e,t){let{viewport:n,sourceCrs:r,coordinateSystem:i,coordinateOrigin:a}=t,o=t.autoOffset===!1?null:s2(n,i,a,r),s=lx(e,{...t,offsetMode:!!o?.offsetMode});return o?.offsetMode&&_d(s,s,o.commonOrigin||n.projectPosition(o.geospatialOrigin||o.shaderCoordinateOrigin)),s}(e,{viewport:n,sourceCrs:r,coordinateSystem:i,modelMatrix:a,coordinateOrigin:o,autoOffset:s})}get isComposite(){return!1}get isDrawable(){return!0}setState(e){this.setChangeFlags({stateChanged:!0}),Object.assign(this.state,e),this.setNeedsRedraw()}setNeedsRedraw(){this.internalState&&(this.internalState.needsRedraw=!0)}setNeedsUpdate(){this.internalState&&(this.context.layerManager.setNeedsUpdate(String(this)),this.internalState.needsUpdate=!0)}get isLoaded(){return this.internalState?!B(this,tO,`f`)&&!this.internalState.isAsyncPropLoading()&&!this.internalState.accessorQueries?.pending:!1}get isCoordinateSystemLoaded(){return!B(this,tO,`f`)}_setSourceCrs(e){ED(this,tO,e===void 0,`f`),e!==void 0&&(ED(this,eO,e,`f`),this.internalState&&(this.internalState.sourceCrs=e,B(this,V,`m`,nO).call(this,this.internalState.viewport||this.context.viewport)))}get wrapLongitude(){return this.props.wrapLongitude}getModels(){let e=this.state;return e&&(e.models||e.model&&[e.model])||[]}setShaderModuleProps(...e){for(let t of this.getModels())t.shaderInputs.setProps(...e)}getAttributeManager(){return this.internalState&&this.internalState.attributeManager}getCurrentLayer(){return this.internalState&&this.internalState.layer}_getLoadersForProp(e){return this.props.loaders??[]}getLoadOptions(){return this.props.loadOptions}usePositionTransforms(){return{transformSource:`projection`,transform:this.internalState?.preproject?ok:null}}getSubdivisionStep(){let e=this.internalState?.sourceCrs;if(!e)return 0;let t=this.context.viewport.getSubdivisionStep(e),{modelMatrix:n}=this.props;if(!t||!n)return t;let r=Math.max(Math.hypot(n[0],n[1],n[2]),Math.hypot(n[4],n[5],n[6]));return r>0?t/r:0}use64bitPositions(){let{coordinateSystem:e}=this.props;return!!this.internalState?.sourceCrs||this.context?.viewport?.projectionMode===F.CUSTOM_GEOSPATIAL||e==="default"||e===`lnglat`||e===`cartesian`}onHover(e,t){return this.props.onHover&&this.props.onHover(e,t)||!1}onClick(e,t){return this.props.onClick&&this.props.onClick(e,t)||!1}nullPickingColor(){return[0,0,0]}encodePickingColor(e,t=[]){return t[0]=e+1&255,t[1]=e+1>>8&255,t[2]=e+1>>8>>8&255,t}decodePickingColor(e){I(e instanceof Uint8Array);let[t,n,r]=e;return t+n*256+r*65536-1}getNumInstances(){return Number.isFinite(this.props.numInstances)?this.props.numInstances:this.state&&this.state.numInstances!==void 0?this.state.numInstances:function(e){if(!(typeof e==`object`&&e))throw Error(aD);if(Et(e))return e.numRows;if(typeof e.count==`function`)return e.count();if(Number.isFinite(e.size))return e.size;if(Number.isFinite(e.length))return e.length;if(typeof e==`object`&&e&&e.constructor===Object)return Object.keys(e).length;throw Error(oD)}(this.getColumnData())}getStartIndices(){return this.props.startIndices?this.props.startIndices:this.state&&this.state.startIndices?this.state.startIndices:null}getBounds(){return this.getAttributeManager()?.getBounds([`positions`,`instancePositions`])}_getResolvedColorScales(){return this.internalState?.accessorQueries?.scales}getShaders(e,t=this.props.extensions){(e=sD({defines:{USE_EXTERNAL_PROJECTION:this.context.viewport.projectionMode===F.CUSTOM_GEOSPATIAL}},e)).modules?.includes(g6)&&!e.plugins?.includes(_6)&&(e=sD(e,{plugins:[_6]})),e=sD(e,{disableWarnings:!0,modules:this.context.defaultShaderModules,plugins:this.context.defaultShaderPlugins});for(let n of t)e=sD(e,n.getShaders.call(this,n));return{...e,shaderAssembler:this.context.shaderAssembler}}shouldUpdateState(e){return e.changeFlags.propsOrDataChanged}updateState(e){let t=this.getAttributeManager(),{dataChanged:n}=e.changeFlags;if(n&&t){if(Array.isArray(n))for(let e of n)t.invalidateAll(e);else t.invalidateAll()}if(t){let{props:n}=e,r=this.internalState.hasPickingBuffer,i=Number.isInteger(n.highlightedObjectIndex)||!!n.pickable||n.extensions.some(e=>e.getNeedsPickingBuffer.call(this,e));if(r!==i){this.internalState.hasPickingBuffer=i;let e=ek(t.attributes);e&&(i&&e.constant&&(e.constant=!1,t.invalidate(e.id)),!e.value&&!i&&(e.constant=!0,e.value=tk(t.attributes)?[d6]:[0,0,0]))}}}finalizeState(e){for(let e of this.getModels())e.destroy();let t=this.getAttributeManager();t&&t.finalize(),this.context&&this.context.resourceManager.unsubscribe({consumerId:this.id}),this.internalState&&(this.internalState.uniformTransitions.clear(),this.internalState.finalize())}draw(e){for(let t of this.getModels())t.draw(e.renderPass,this.getModelDrawOptions(t,e))}getPickingInfo({info:e,mode:t,sourceLayer:n}){let{index:r}=e;if(r>=0){let t=this.getColumnData();Array.isArray(t)?e.object=t[r]:Et(t)&&(e.object=t.get(r))}return e}raiseError(e,t){t&&(e=Error(`${t}: ${e.message}`,{cause:e})),this.props.onError?.(e)||this.context?.onError?.(e,this)}getNeedsRedraw(e={clearRedrawFlags:!1}){return B(this,V,`m`,mO).call(this,e)}needsUpdate(){return this.internalState?this.internalState.needsUpdate||this.internalState.changeFlags.projectionChanged||this.hasUniformTransition()||this.shouldUpdateState(B(this,V,`m`,pO).call(this)):!1}hasUniformTransition(){return this.internalState?.uniformTransitions.active||!1}activateViewport(e){if(!this.internalState||!this.context.layerManager.isViewportReady(this))return;let t=this.internalState.viewport;if(this.internalState.viewport=e,B(this,tO,`f`))return;let n=B(this,V,`m`,nO).call(this,e);t&&TO({oldViewport:t,viewport:e})||(this.setChangeFlags({viewportChanged:!0,projectionChanged:n}),this.isComposite?this.needsUpdate()&&this.setNeedsUpdate():this._update())}disablePickingIndex(e){let t=this.props.data;if(!(`attributes`in t)||Et(t)){this._disablePickingIndex(e);return}let n=this.getAttributeManager()?.getAttributes()||{},r=tk(n),i=nk(n),a=r&&t.attributes&&t.attributes[r.id];if(a&&a.value){let n=a.value;for(let i=0;i<t.length;i++)n[r.getVertexOffset(i)]===e&&this._disablePickingIndex(i);return}let o=i&&t.attributes&&t.attributes[i.id];if(o&&o.value){let n=o.value,r=this.encodePickingColor(e);for(let e=0;e<t.length;e++){let t=i.getVertexOffset(e);n[t]===r[0]&&n[t+1]===r[1]&&n[t+2]===r[2]&&this._disablePickingIndex(e)}}else this._disablePickingIndex(e)}restorePickingColors(){let e=this.getAttributeManager()?.getAttributes()||{},t=ek(e);if(!t){this.internalState&&(this.internalState.disabledPickingIndices.length=0);return}let n=nk(e);this.internalState.usesPickingColorCache&&n&&n.value.buffer!==EO.buffer&&(n.value=EO.subarray(0,n.value.length)),t.updateSubBuffer({startOffset:0})}_initialize(e){I(!this.internalState);let t=this.context.viewport;this.context.viewport=e||t;try{Cu(_O,this);let t=this._getAttributeManager();this.internalState=new TD({attributeManager:t,layer:this}),this.internalState.viewport=e,B(this,V,`m`,dO).call(this),this.state={};let n=(this.props.coordinateSystem??`default`)==="default"?this.context.viewport.isGeospatial?`WGS84`:`cartesian`:this.props.coordinateSystem,r=B(this,eO,`f`)===void 0?Cy(n):B(this,eO,`f`);I(!(r instanceof Promise)),this.internalState.sourceCrs=r,B(this,V,`m`,nO).call(this,this.context.viewport),this.internalState.uniformTransitions=new tD(this.context.timeline),this.internalState.onPropsUpdated=e=>B(e,V,`m`,hO).call(e),this.internalState.setAsyncProps(this.props),this.initializeState(this.context);for(let e of this.props.extensions)e.initializeState.call(this,this.context,e);this.setChangeFlags({dataChanged:`init`,propsChanged:`init`,viewportChanged:!0,extensionsChanged:!0}),this._update()}finally{this.context.viewport=t}}_transferState(e){Cu(bO,this,this===e);let{state:t,internalState:n}=e;this===e?this.internalState?.refreshQueryParser():(this.internalState=n,this.state=t,this.internalState.setAsyncProps(this.props),B(this,V,`m`,iO).call(this),B(this,V,`m`,fO).call(this,this.props,this.internalState.getLastProps()))}_update(){if(!this.internalState||B(this,tO,`f`)||!this.context.layerManager.isViewportReady(this)||(B(this,V,`m`,nO).call(this,this.internalState?.viewport||this.context.viewport),B(this,V,`m`,iO).call(this),this.internalState.accessorQueries?.pending))return;let e=this.needsUpdate();if(Cu(vO,this,e),!e)return;this.context.stats.get(`Layer updates`).incrementCount();let t=this.props,n=this.context,r=this.internalState,i=n.viewport,a=B(this,V,`m`,oO).call(this);r.propsInTransition=a,n.viewport=r.viewport||i,this.props=a;try{let e=B(this,V,`m`,pO).call(this),t=this.getModels(),i=!Sy(e.props.coordinateSystem,e.oldProps.coordinateSystem);if(r.preprojectionChanged||this.internalState.preproject&&(i||!j(e.props.modelMatrix,e.oldProps.modelMatrix,1)||!j(e.props.coordinateOrigin,e.oldProps.coordinateOrigin,1))){let e=this.getAttributeManager();for(let[t,n]of Object.entries(e?.attributes||{}))n.settings.transformSource===`projection`&&(`transform`in n.settings&&(!n.settings.transform||n.settings.transform===ok)&&(n.settings.transform=this.usePositionTransforms().transform),e.invalidate(t))}if(n.device)this.updateState(e);else try{this.updateState(e)}catch{}for(let t of this.props.extensions)t.updateState.call(this,e,t);this.setNeedsRedraw(),this._updateAttributes();let a=this.getModels()[0]!==t[0];this._postUpdate(e,a)}finally{n.viewport=i,this.props=t,B(this,V,`m`,dO).call(this),r.needsUpdate=!1,r.preprojectionChanged=!1,r.resetOldProps()}}_finalize(){Cu(yO,this),this.finalizeState(this.context);for(let e of this.props.extensions)e.finalizeState.call(this,this.context,e)}_drawLayer({renderPass:e,shaderModuleProps:t=null,uniforms:n={},parameters:r={},pipelineParameters:i,renderPassParameters:a}){if(this.props[m5]&&!this.internalState?.propsInTransition)return;B(this,V,`m`,aO).call(this);let o=this.props,s=this.context;this.props=this.internalState.propsInTransition||o;try{t&&this.setShaderModuleProps(t);let o={renderPass:e,shaderModuleProps:t,uniforms:n,parameters:r,context:s,modelDrawOptions:{pipelineParameters:i??r},modelDepthDefaults:B(this,V,`m`,lO).call(this,n),renderPassParameters:a};B(this,V,`m`,uO).call(this,o)}finally{this.props=o}}getChangeFlags(){return this.internalState?.changeFlags}setChangeFlags(e){if(!this.internalState)return;let{changeFlags:t}=this.internalState;for(let n in e)if(e[n]){let r=!1;switch(n){case`dataChanged`:let i=e[n],a=t[n];i&&Array.isArray(a)&&(t.dataChanged=Array.isArray(i)?a.concat(i):i,r=!0);default:t[n]||(t[n]=e[n],r=!0)}r&&Cu(gO,this,n,e)}let n=!!(t.dataChanged||t.updateTriggersChanged||t.propsChanged||t.extensionsChanged);t.propsOrDataChanged=n,t.somethingChanged=n||t.viewportChanged||t.projectionChanged||t.stateChanged}validateProps(){{let e=this.props,t=e[l5];for(let n in t){let r=t[n],{validate:i}=r;if(i&&!i(e[n],r))throw Error(`Invalid prop ${n}: ${e[n]}`)}}}updateAutoHighlight(e){this.props.autoHighlight&&!Number.isInteger(this.props.highlightedObjectIndex)&&this._updateAutoHighlight(e)}resolveColumns(e,t=!1){let n=t?this.getColumnData():this.props.data;return xE(n===this.props.data?this.props:Object.create(this.props,{data:{value:n}}),e,t)}getColumnData(){let e=en(this.props.data);if(Array.isArray(e)&&e.length===0&&!this.internalState?.isAsyncPropLoading(`data`)){let e=this.props[h5];for(let[t,n]of Object.entries(e??{})){let e=this.props[l5][t];if(e?.type===`accessor`&&`arrowWithExtensions`in e&&e.arrowWithExtensions)return{length:n.length}}}return e}hasAccessorQuery(e){return!!this.props[m5]?.[e]}getAccessorQueryTable(){return this.internalState?.accessorQueries?.table}invalidateAttribute(e=`all`){let t=this.getAttributeManager();t&&(e===`all`?t.invalidateAll():t.invalidate(e))}updateAttributes(e){let t=!1;for(let n in e)e[n].layoutChanged()&&(t=!0);let n=this.getAttributeManager(),r=!!n?.hasBufferGroups();r&&n.getBufferGroupBindings(e);for(let n of this.getModels())this._setModelAttributes(n,e,t,r)}usesNormalizedColors(){return!this.parent&&!!this.context.normalizedColors}_updateAttributes(){let e=this.getAttributeManager();if(!e)return;let t=this.props,n=this.usesNormalizedColors();for(let t of Object.values(e.attributes)){let{settings:e}=t;e.semanticType===`color`&&e.normalizedColorInput!==n&&(e.normalizedColorInput=n,t.setNeedsUpdate())}let r=this.getNumInstances(),i=this.getStartIndices(),a=this.getColumnData();e.update({data:a,numInstances:r,startIndices:i,props:t,transitions:t.transitions,buffers:a.attributes,context:this});let o=e.getChangedAttributes({clearChangedFlags:!0});this.updateAttributes(o)}getUniformTransitionValue(e,t){return t}isUniformTransitionValue(e){return!Object.hasOwn(this.props,c5)&&Object.hasOwn(this.props,e)}calculateInstancePickingColors(e,{numInstances:t}){if(e.constant)return;let n=Math.floor(EO.length/4);this.internalState.usesPickingColorCache=!0;let r=t>0&&EO[0]===0;if(n<t||r){t>xO&&M.warn(`Layer has too many data objects. Picking might not be able to distinguish all objects.`)(),EO=y8.allocate(EO,t,{size:4,copy:!0,maxCount:Math.max(t,xO)});let e=Math.floor(EO.length/4),i=[0,0,0],a=r?0:n;for(let t=a;t<e;t++)this.encodePickingColor(t,i),EO[t*4+0]=i[0],EO[t*4+1]=i[1],EO[t*4+2]=i[2],EO[t*4+3]=0}e.value=EO.subarray(0,t*4)}_setModelAttributes(e,t,n=!1,r=!1){if(!Object.keys(t).length)return;let i=this.getAttributeManager(),a=r?{}:t;if(e instanceof SE&&i){B(this,V,`m`,sO).call(this,e,i,a);return}if(i?.hasBufferGroups()){B(this,V,`m`,cO).call(this,e,i,a);return}if(n){let n=this.getAttributeManager();e.setBufferLayout(n.getBufferLayouts(e)),t=n.getAttributes()}let o=e.userData?.excludeAttributes||{},s={},c={};for(let n in t){if(o[n])continue;let r=t[n].getValue();for(let i in r){let a=r[i];a instanceof x?t[n].settings.isIndexed?e.setIndexBuffer(a):s[i]=a:a&&(c[i]=a)}}e.setAttributes(s),e.setConstantAttributes(c)}_disablePickingIndex(e){let t=this.getAttributeManager()?.getAttributes()||{},n=tk(t);if(n){let t=n.getVertexOffset(e),r=n.getVertexOffset(e+1),i=new Uint32Array(r-t);i.fill(d6),n.buffer.write(i,t*i.BYTES_PER_ELEMENT);return}let r=nk(t);if(!r){this.internalState&&function(e,t){e.length===10?M.warn(`pickMultipleObjects can only exclude 10 previously picked objects for layers without picking buffers`)():e.push(t)}(this.internalState.disabledPickingIndices,e);return}let i=r.getVertexOffset(e),a=r.getVertexOffset(e+1);r.buffer.write(new Uint8Array(a-i),i)}getModelDrawOptions(e,t){let{modelDrawOptions:n,modelDepthDefaults:r}=t;if(!r)return n;let i=Object.fromEntries([...Object.entries(r).filter(([t])=>e.parameters[t]===void 0),...Object.entries(n?.pipelineParameters??{}).filter(([,e])=>e!==void 0)]);return{...n,pipelineParameters:i}}_updateAutoHighlight(e){let t={highlightedObjectColor:e.picked?e.color:null},{highlightColor:n}=this.props,r=this.internalState;if(r.hoverHighlightInfo=e.picked?{...e}:null,e.picked&&typeof n==`function`){let r=n(e);t.highlightColor=r,t.normalizedHighlightColor=this.usesNormalizedColors()&&Array.isArray(r)}this.setShaderModuleProps({picking:t}),this.setNeedsRedraw()}_getAttributeManager(){let e=this.context;return new gE(e.device,{id:this.props.id,stats:e.stats,timeline:e.timeline})}_postUpdate(e,t){let{props:n,oldProps:r,changeFlags:i}=e,a=this.state.model;a?.isInstanced&&a.setInstanceCount(this.getNumInstances());let{autoHighlight:o,highlightedObjectIndex:s,highlightColor:c}=n,l=this.internalState,u=this.usesNormalizedColors(),d=l.normalizedHighlightColor!==u;l.normalizedHighlightColor=u;let f=!!(i.dataChanged&&l.hoverHighlightInfo);if((t||!o||Number.isInteger(s)||f)&&(l.hoverHighlightInfo=null),t||r.autoHighlight!==o||r.highlightedObjectIndex!==s||r.highlightColor!==c||d||f){let e={},n=l.hoverHighlightInfo,i=typeof c==`function`?n&&c({...n,layer:n.layer?.id===this.id?this:n.layer,sourceLayer:n.sourceLayer?.id===this.id?this:n.sourceLayer}):Array.isArray(c)&&c;i&&(e.highlightColor=i,e.normalizedHighlightColor=u&&Array.isArray(i)&&(typeof c==`function`||i!==rk)),(t||r.autoHighlight!==o||s!==r.highlightedObjectIndex||f)&&(e.highlightedObjectColor=Number.isFinite(s)&&s>=0?this.encodePickingColor(s):null),this.setShaderModuleProps({picking:e})}}};eO=new WeakMap,tO=new WeakMap,V=new WeakSet,nO=function(e){let t=this.internalState,n=!wy(e.projectionMode,t.sourceCrs,e.crs),r=JSON.stringify([t.sourceCrs?.signature,n?e.projectionMode===F.CUSTOM_GEOSPATIAL?e.crs?.signature:`WGS84`:null]),i=t.preprojectionSignature!==r;i&&(Object.assign(t,e.getPreprojection(t.sourceCrs)),t.preprojectionSignature=r,t.preprojectionChanged=!0);let a=JSON.stringify([e.crs?.signature,e.projectionSignature]),o=t.tessellationSignature!==a;return t.tessellationSignature=a,Object.assign(this.state,{sourceCrs:t.sourceCrs,packedCrs:t.packedCrs,preproject:t.preproject,unpreproject:t.unpreproject}),(i||o)&&t.changeFlags&&this.setChangeFlags({projectionChanged:!0}),i||o},rO=function(){return Array.from(new Map([...this.context.sqlFunctions??[],...this.props.sqlFunctions??[]].map(e=>[e.name.toUpperCase(),e])).values())},iO=function(){let e=this.internalState,t=this.props[m5];if(!t){e.accessorQueries=void 0;return}let n=this.props.data;if(n==null||Array.isArray(n)&&n.length===0||e.isAsyncPropLoading(`data`)&&!Et(en(n))){e.accessorQueries=void 0;return}let r=this.context.sqlParser?.parseExpression,i=B(this,V,`m`,rO).call(this),a=Object.fromEntries(Object.entries(t).map(([e,t])=>[e,t.sql])),o=e.accessorQueries,s=e=>{let t=e.props[m5];return t&&e.props.data===n&&e.context.sqlParser?.parseExpression===r&&j(B(e,V,`m`,rO).call(e),i,1)&&Object.keys(t).length===Object.keys(a).length&&Object.entries(a).every(([e,n])=>t[e]?.sql===n)},c=(e,t)=>{for(let[n,r]of Object.entries(e.props[m5]))r.column=t?.[n]};if(o&&o.source===n&&o.parseExpression===r&&j(o.functions,i,1)&&j(o.expressions,a,1)){c(this,o.columns);return}let l={source:n,expressions:a,parseExpression:r,functions:i,scales:o?.scales,pending:!0};e.accessorQueries=l,c(this,void 0);let u=()=>{let t=e.layer;return e.accessorQueries===l&&t&&s(t)?t:null};Tt(async()=>{let{evaluateAccessorQueries:e}=await import(`./accessor-queries-BdrpqLkY.js`);return{evaluateAccessorQueries:e}},__vite__mapDeps([39,25,24,23,26,40,41,36,30,42,37,38,43]),import.meta.url).then(({evaluateAccessorQueries:e})=>e(n,a,r,o,i)).then(({table:e,scales:t})=>{let n=u();n&&(l.table=e,l.scales=Object.keys(t).length?t:void 0,l.pending=!1,l.columns=Object.fromEntries(Object.keys(a).map(t=>[t,e.getChild(t)])),c(n,l.columns),n.setChangeFlags({dataChanged:`SQL accessors resolved`}),n.setNeedsUpdate())},e=>{let t=u();t&&(l.scales=void 0,l.pending=!1,t.setNeedsUpdate(),t.raiseError(e,`evaluating SQL accessors`),t.setChangeFlags({dataChanged:`SQL accessor evaluation failed`}))})},aO=function(){let e=this.getAttributeManager();e&&e.updateTransition()},oO=function(){let{uniformTransitions:e}=this.internalState;if(e.active){let t=e.update(),n=Object.create(this.props);for(let e in t)Object.defineProperty(n,e,{value:t[e]});return n}return this.props},sO=function(e,t,n){let r=e.userData?.excludeAttributes||{},i=t.getBufferGroupBindings(n,e,r),a={...t.getAttributes()},o;for(let e in a)r[e]||i.groupedAttributeIds.has(e)?delete a[e]:a[e].settings.isIndexed&&(o=a[e].getBuffer(),delete a[e]);let s=t.getGPUVectors(a,{...i,length:this.getNumInstances()});e.setGPUAttributes(s,i.bufferLayouts),o!==void 0&&e.setIndexBuffer(o)},cO=function(e,t,n){let r=e.userData?.excludeAttributes||{},i=t.getBufferGroupBindings(n,e,r);e.setBufferLayout(i.bufferLayouts);let a={...i.buffers},o={},s=t.getAttributes();for(let t in s){if(r[t]||i.groupedAttributeIds.has(t))continue;let n=s[t],c=n.getValue();for(let t in c){let r=c[t];r instanceof x?n.settings.isIndexed?e.setIndexBuffer(r):a[t]=r:r&&(o[t]=r)}}e.setAttributes(a),e.setConstantAttributes(o)},lO=function(e){let{autoDepthBias:t,getPolygonOffset:n}=this.props,r=e.layerIndex??0,i=t&&n!==CO?n?.(e):void 0,a=Math.round(i?.[1]??r*SO)||0;return{depthWriteEnabled:!0,depthCompare:`less-equal`,...t&&n!==null&&{depthBias:a},...i&&{depthBiasSlopeScale:i[0]}}},uO=function(e){let{renderPass:t,renderPassParameters:n}=e,r=t.getParameters();try{n&&t.setParameters(n);for(let t of this.props.extensions)t.draw.call(this,e,t);this.draw(e)}finally{t.setParameters(r)}},dO=function(){this.internalState.changeFlags={dataChanged:!1,propsChanged:!1,updateTriggersChanged:!1,viewportChanged:!1,projectionChanged:!1,stateChanged:!1,extensionsChanged:!1,propsOrDataChanged:!1,somethingChanged:!1}},fO=function(e,t){let n={...function(e,t){let n=nD({newProps:e,oldProps:t,propTypes:e[l5],ignoreProps:{data:null,updateTriggers:null,extensions:null,transitions:null}}),r=function(e,t){if(t===null)return`oldProps is null, initial diff`;let n=!1,{dataComparator:r,_dataDiff:i}=e;r?r(e.data,t.data)||(n=`Data comparator detected a change`):e.data!==t.data&&(n=`A new data container was supplied`);let a=e[h5],o=t[h5];if(Object.keys(a??{}).some(e=>a[e]!==o?.[e])||Object.keys(o??{}).some(e=>!a?.[e]))return`An Arrow row accessor changed`;let s=e[m5],c=t[m5];return Object.keys(c??{}).some(t=>{let n=e[l5][t];return(typeof n?.arrow==`string`||e.extensions?.length>0&&n?.arrowWithExtensions)&&s?.[t]?.sql!==c[t].sql})?`An Arrow row accessor query changed`:(n&&i&&(n=i(e.data,t.data)||n),n)}(e,t),i=!1;return r||(i=function(e,t){if(t===null||`all`in e.updateTriggers&&iD(e,t,`all`))return{all:!0};let n={},r=!1;for(let i in e.updateTriggers)i!==`all`&&iD(e,t,i)&&(n[i]=!0,r=!0);return r?n:!1}(e,t)),{dataChanged:r,propsChanged:n,updateTriggersChanged:i,extensionsChanged:function(e,t){if(t===null)return!0;let n=t.extensions,{extensions:r}=e;if(r===n)return!1;if(!n||!r||r.length!==n.length)return!0;for(let e=0;e<r.length;e++)if(!r[e].equals(n[e]))return!0;return!1}(e,t),transitionsChanged:function(e,t){if(!e.transitions)return!1;let n={},r=e[l5],i=!1;for(let a in e.transitions){let o=r[a],s=o&&o.type;(s===`number`||s===`color`||s===`array`)&&rD(e[a],t[a],o)&&(n[a]=!0,i=!0)}return i?n:!1}(e,t)}}(e,t),projectionChanged:!Sy(e.coordinateSystem,t.coordinateSystem)};if(n.updateTriggersChanged)for(let e in n.updateTriggersChanged)n.updateTriggersChanged[e]&&this.invalidateAttribute(e);if(n.transitionsChanged)for(let r in n.transitionsChanged)this.internalState.uniformTransitions.add(r,this.getUniformTransitionValue(r,t[r]),this.getUniformTransitionValue(r,e[r]),e.transitions?.[r]);return this.setChangeFlags(n)},pO=function(){return{props:this.props,oldProps:this.internalState.getOldProps(),context:this.context,changeFlags:this.internalState.changeFlags}},mO=function(e){if(!this.internalState)return!1;let t=!1;t||=this.internalState.needsRedraw&&this.id;let n=this.getAttributeManager(),r=n?n.getNeedsRedraw(e):!1;if(t||=r)for(let e of this.props.extensions)e.onNeedsRedraw.call(this,e);return this.internalState.needsRedraw=this.internalState.needsRedraw&&!e.clearRedrawFlags,t},hO=function(){B(this,V,`m`,fO).call(this,this.props,this.internalState.getLastProps()),this.setNeedsUpdate()},ak.defaultProps=ik,ak.layerName=`Layer`;function ok(e){let t=[e[0],e[1],e[2]??0];this.props.modelMatrix&&gd(t,t,this.props.modelMatrix);for(let e=0;e<3;e++)t[e]+=this.props.coordinateOrigin[e];return this.internalState.preproject(t)}var sk=class{static get componentName(){return Object.prototype.hasOwnProperty.call(this,`extensionName`)?this.extensionName:``}constructor(e){e&&(this.opts=e)}equals(e){return this===e||this.constructor===e.constructor&&j(this.opts,e.opts,1)}getShaders(e){return null}getAggregationShaderProps(e,t){}getSubLayerProps(e){let{defaultProps:t}=e.constructor,n={updateTriggers:{}};for(let e in t)if(e in this.props){let r=t[e],i=this.props[e];n[e]=i,r&&r.type===`accessor`&&(n.updateTriggers[e]=this.props.updateTriggers[e],typeof i==`function`&&(n[e]=this.getSubLayerAccessor(i)))}return n}initializeState(e,t){}updateState(e,t){}onNeedsRedraw(e){}getNeedsPickingBuffer(e){return!1}draw(e,t){}finalizeState(e,t){}};sk.defaultProps={},sk.extensionName=`LayerExtension`;var ck={bearing:0,pitch:0,position:[0,0,0]},lk={speed:1.2,curve:1.414},uk=class extends ev{constructor(e={}){super({compare:[`longitude`,`latitude`,`zoom`,`bearing`,`pitch`,`position`],extract:[`width`,`height`,`longitude`,`latitude`,`zoom`,`bearing`,`pitch`,`position`],required:[`width`,`height`,`latitude`,`longitude`,`zoom`]}),this.opts={...lk,...e}}interpolateProps(e,t,n){let r=function(e,t,n,r){let{startZoom:i,startCenterXY:a,uDelta:o,w0:s,u1:c,S:l,rho:u,rho2:d,r0:f}=iy(e,t,r);if(c<ty){let r={longitude:0,latitude:0,zoom:0};for(let i of ny)r[i]=nv(e[i],t[i],n);return r}let p=n*l,m=Math.cosh(f)/Math.cosh(f+u*p),h=s*((Math.cosh(f)*Math.tanh(f+u*p)-Math.sinh(f))/d)/c,g=i+function(e){return iv(e)}(1/m),_=function(e,t,n){return e[0]=t[0]*n,e[1]=t[1]*n,e}([],o,h);ud(_,_,a);let v=gv(_);return{longitude:v[0],latitude:v[1],zoom:g}}(e,t,n,this.opts);for(let i in ck)r[i]=d(e[i]||ck[i],t[i]||ck[i],n);return r}getDuration(e,t){let{transitionDuration:n}=t;return n===`auto`&&(n=function(e,t,n){let r={...ry,...n},{screenSpeed:i,speed:a,maxDuration:o}=r,{S:s,rho:c}=iy(e,t,r),l=1e3*s,u;return u=Number.isFinite(i)?l/(i/c):l/a,Number.isFinite(o)&&u>o?0:u}(e,t,this.opts)),n}},dk=class{constructor(e){this.indexStarts=[0],this.vertexStarts=[0],this.vertexCount=0,this.instanceCount=0;let{attributes:t={}}=e;this.typedArrayManager=y8,this.attributes={},this._attributeDefs=t,this.opts=e,this.updateGeometry(e)}updateGeometry(e){Object.assign(this.opts,e);let{data:t,buffers:n={},getGeometry:r,geometryBuffer:i,positionFormat:a,dataChanged:o,normalize:s=!0}=this.opts;if(this.data=t,this.geometryAccessor=r,this.inputPositionSize=i&&i.size||(a===`XY`?2:3),this.positionSize=this.opts.transform?3:this.inputPositionSize,this.buffers=n,this.normalize=s,i&&(I(t.startIndices),this.geometryAccessor=this.getGeometryFromBuffer(i),!s&&!this.opts.transform&&(n.vertexPositions=i)),this.geometryBuffer=n.vertexPositions,Array.isArray(o))for(let e of o)this._rebuildGeometry(e);else this._rebuildGeometry()}updatePartialGeometry({startRow:e,endRow:t}){this._rebuildGeometry({startRow:e,endRow:t})}getGeometry(...e){let t=this.geometryAccessor?.(...e);return!t||!this.opts.transform?t??null:fk(this.prepareGeometry(t),this.inputPositionSize,this.opts.transform)}prepareGeometry(e){return e}getGeometryFromBuffer(e){let t=e.value||e;return ArrayBuffer.isView(t)?nw(t,{size:this.inputPositionSize,offset:e.offset,stride:e.stride,startIndices:this.data.startIndices}):null}_allocate(e,t){let{attributes:n,buffers:r,_attributeDefs:i,typedArrayManager:a}=this;for(let o in i)if(o in r)a.release(n[o]),n[o]=null;else{let r=i[o];r.copy=t,n[o]=a.allocate(n[o],e,r)}}_forEachGeometry(e,t,n){let{data:r}=this,{iterable:i,objectInfo:a}=ew(r,t,n);for(let t of i)a.index++,e(this.getGeometry(t,a),a.index)}_rebuildGeometry(e){if(!this.data)return;let{indexStarts:t,vertexStarts:n,instanceCount:r}=this,{data:i,geometryBuffer:a}=this,{startRow:o=0,endRow:s=1/0}=e||{},c={};if(e||(t=[0],n=[0]),this.normalize||!a)this._forEachGeometry((e,t)=>{let r=e&&this.normalizeGeometry(e);c[t]=r,n[t+1]=n[t]+(r?this.getGeometrySize(r):0)},o,s),r=n[n.length-1];else if(n=i.startIndices,r=n[i.length]||0,ArrayBuffer.isView(a))r||=a.length/this.positionSize;else if(a instanceof x){let e=this.positionSize*4;r||=a.byteLength/e}else if(a.buffer){let e=a.stride||this.positionSize*4;r||=a.buffer.byteLength/e}else if(a.value){let e=a.value,t=a.stride/e.BYTES_PER_ELEMENT||this.positionSize;r||=e.length/t}this._allocate(r,!!e),this.indexStarts=t,this.vertexStarts=n,this.instanceCount=r;let l={},u=(e,i)=>{l.vertexStart=n[i],l.indexStart=t[i];let a=n[i+1]??r;l.geometrySize=a-n[i],l.geometryIndex=i,this.updateGeometryAttributes(e,l)};if(this.normalize||!a)for(let e=o;e<Math.min(s,n.length-1);e++)u(c[e],e);else this._forEachGeometry((e,t)=>{u(e,t)},o,s);this.vertexCount=t[t.length-1]}};function fk(e,t,n){if(`positions`in e)return{...e,positions:fk(e.positions,t,n),...e.holeIndices&&{holeIndices:Array.from(e.holeIndices,e=>e/t*3)}};if(!e.length)return[];if(typeof e[0]!=`number`)return Array.from(e,e=>fk(e,t,n));let r=[];for(let i=0;i<e.length;i+=t){let a=n([e[i],e[i+1],t===3?e[i+2]:0]);r.push(a[0],a[1],a[2]??0)}return r}var pk=class{get length(){return this.prepared?.length??0}getBounds(){return this.prepared?.bounds??null}getPickingObject(e){return this.prepared?.rows.at(e)}get hasRowIndexes(){return!!this.prepared?.columns.rowIndexes}constructor(e,t,n,r=!1,i=!1){this.device=e,this.definitions=t,this.name=n,this.useRowIndexes=r,this.useTable=i,this.version=0,this.conversionRevision=0,this.loading=!1}getBufferLayouts(e=!1){let t={};for(let e of Object.values(this.definitions))t[e.attribute]=e.semantic===`color`?`unorm8x4`:e.size===1?`float32`:`float32x${e.size}`,e.semantic===`position`&&(t[`${e.attribute}64Low`]=`float32x3`);e&&(t.rowIndexes=`uint32`);let n=0,r=Object.entries(t).map(([e,t])=>{let r={attribute:e,format:t,byteOffset:n};return n+=tn(t).byteLength,r});return[{name:`${this.name}-initial`,stepMode:`instance`,byteStride:0,attributes:r}]}needsUpdate(e,t){return!this.request||e.data!==this.request.source||e._dataLoadOptions!==t._dataLoadOptions||!j(e.modelMatrix,t.modelMatrix,1)||e.colorFormat!==t.colorFormat||!j(e.coordinateOrigin,t.coordinateOrigin,1)||e.coordinateSystem!==t.coordinateSystem||Object.entries(this.definitions).some(([n,r])=>e[n]!==t[n]||e[r.accessor]!==t[r.accessor])}updateIfNeeded({props:e,oldProps:t,changeFlags:n},{dataLoading:r,changed:i,failed:a,positionOptions:o,prepareFallbacks:s,normalizedColors:c=!1}){if(!r&&(n.dataChanged||n.updateTriggersChanged||n.projectionChanged||this.request?.normalizedColors!==c||this.needsUpdate(e,t)))return this.update(e,i,a,o,s,!n.projectionChanged&&!n.updateTriggersChanged,c)}async update(e,t,n,r={},i,a=!0,o=!1){var s;let c=++this.version;a||this.conversionRevision++;let l=this.conversionRevision;this.loading=!0;let u=this.request,d={source:e.data,normalizedColors:o};this.request=d;let f=[];try{let n=this.getRows(e.data,u);if(d.rows=n,c!==this.version)return;if(r.requireRows&&!n.length){this.prepared?.destroy(),this.prepared={columns:{},length:0,source:e.data,rows:n,destroy(){}},this.loading=!1,t();return}let{ArrowConverter:p}=await Tt(async()=>{let{ArrowConverter:e}=await import(`./arrow-converter-DPqVqdmk.js`);return{ArrowConverter:e}},__vite__mapDeps([44,1,2,16,13,24,23]),import.meta.url),{appendArrowColumn:m}=await Tt(async()=>{let{appendArrowColumn:e}=await import(`./append-arrow-column-L7rm9DL9.js`);return{appendArrowColumn:e}},__vite__mapDeps([45,24,23,16,2,13]),import.meta.url),h=new p(this.device),g=this.prepared,_=g?.revision===l&&j(e.updateTriggers,g.props?.updateTriggers,2)&&a&&e._dataLoadOptions!==`snapshots`&&!r.transform&&!g?.transformed&&g?.fp64===r.fp64&&g?.props&&[`modelMatrix`,`coordinateOrigin`,`coordinateSystem`,`colorFormat`].every(t=>j(e[t],g.props[t],1)),v={},y=new Set,b={},x,S=!0;r={...r,onPosition:e=>{if(!e)S=!1;else{x??=[[1/0,1/0,1/0],[-1/0,-1/0,-1/0]];for(let t=0;t<3;t++){let n=e[t]??0;x[0][t]=Math.min(x[0][t],n),x[1][t]=Math.max(x[1][t],n)}}}};let C=xE(e,this.definitions,this.useTable),w,T;for(let[e,t]of Object.entries(this.definitions)){let n=C[e];if(!n)continue;if(n instanceof nn){let e=t.semantic===`color`?`unorm8x4`:t.size===1?`float32`:`float32x`+t.size;if(n.format!==e&&!(t.allowPackedXY&&n.format===`float32x2`))throw Error(`GPU column format must match the shader input`);if(t.semantic===`position`){if(r.transform)throw Error(`GPU positions cannot be CPU-preprojected`);S=!1}}let i=n instanceof nn?{vector:n,residualVector:void 0,destroy(){}}:await m(h,n,{name:e,semantic:t.semantic===`vector`?`numeric`:t.semantic,...t.semantic===`position`?{format:`float32x3`,transform:r.transform??void 0,fp64:r.fp64}:{}},e=>f.push(e),_?g?.arrow?.[e]:void 0);if(!(n instanceof nn)){v[e]=i;for(let e of i.resources)g?.resources?.has(e)&&y.add(e);i.bounds&&(r.onPosition(i.bounds[0]),r.onPosition(i.bounds[1]))}if(c!==this.version){for(let e of f)e.destroy();return}let a=i.vector.data.map(e=>e.length);if(T&&(a.length!==T.length||a.some((e,t)=>e!==T[t])))throw Error(`Arrow column chunk structures must match`);if(T??=a,w??=i.vector.length,i.vector.length!==w)throw Error(`Arrow column lengths must match`);b[t.attribute]=i.vector,t.semantic===`position`&&i.residualVector&&(b[`${t.attribute}64Low`]=i.residualVector)}if(w??=n.length,T??=[w],n.length&&n.length!==w)throw Error(`data rows must match Arrow column lengths`);let E=i?.(n,w,e=>f.push(e));for(let[t,i]of Object.entries(this.definitions))C[t]||(b[i.attribute]=await this.makeAccessorColumn(e,i.accessor,i.size,i.semantic===`color`,w,f,b,r,n,i.semantic===`position`?`${i.attribute}64Low`:void 0,i.defaultValue,E?.[i.accessor],i.attribute,o?i.defaultColor:void 0));this.useRowIndexes&&e.data?.attributes?.rowIndexes&&(b.rowIndexes=await this.makeAccessorColumn(e,`rowIndexes`,1,!1,w,f,b,r,n));for(let e of Object.values(this.definitions))e.semantic===`position`&&(b[s=`${e.attribute}64Low`]??(b[s]=new ch({format:`float32x3`,value:new Float32Array(3)})));if(this.device.type===`webgpu`){let e=Object.values(b),t=e.filter(e=>e instanceof nn).length+Number(e.some(e=>e instanceof ch));if(t>this.device.limits.maxVertexBuffers)throw Error(`${this.name} Arrow columns require ${t} vertex buffers; this device supports ${this.device.limits.maxVertexBuffers}`)}if(c!==this.version){for(let e of f)e.destroy();return}for(let e of y)g?.resources?.delete(e);this.prepared?.destroy();let D=new Set([...f,...y]);this.prepared={columns:b,arrow:v,resources:D,props:e,fp64:r.fp64,transformed:!!r.transform,revision:l,length:w,chunkLengths:T,bounds:w&&S?x:void 0,source:e.data,rows:n,destroy:()=>{for(let e of D)e.destroy();D.clear()}},this.loading=!1,t()}catch(e){for(let e of f)e.destroy();c===this.version&&(this.loading=!1,n(e),t())}}draw(e,t,n,r,i){let a=this.prepared;if(!a?.length)return;let o={},s={},c=[];for(let[e,t]of Object.entries(a.columns)){if(t instanceof ch){s[e]=t;continue}let n=0,r=(a.chunkLengths??[]).filter(e=>e>0).map(e=>{let r=0,i=t.data.find(e=>n<r+e.length||(r+=e.length,!1)),a=i.byteOffset+(n-r)*i.byteStride;return n+=e,{buffer:i.buffer instanceof ye?i.buffer.buffer:i.buffer,byteOffset:a,length:e,format:t.format,byteStride:i.byteStride,rowByteLength:i.rowByteLength}});o[e]={name:e,format:t.format,length:t.length,byteStride:t.byteStride,rowByteLength:t.rowByteLength,data:r},c.push({name:e,stepMode:`instance`,byteStride:t.byteStride,attributes:[{attribute:e,format:t.format,byteOffset:0}]})}e.setAttributeVectors({...o,...s},c),e.drawBatches(t,{vectors:o,onBatch:({rowIndexOffset:t,rowCount:r})=>{i!==void 0&&e.setInstanceCount(Math.max(0,Math.min(r,i-t))),n?.(t,r)}},r)}destroy(){this.version++,this.prepared?.destroy(),this.prepared=void 0,this.request=void 0}getRows(e,t){if(e&&Number.isFinite(e.length))return{length:e.length,at:t=>e[t]};if(e&&Number.isFinite(e.numRows)&&typeof e.get==`function`)return{length:e.numRows,at:t=>e.get(t)};let n=e?.[Symbol.iterator]?.();if(!n)return{length:0,at:()=>null};if(n===e){if(t&&t.source===e){if(t.rows)return t.rows;throw Error(`Replace a failed row iterator before retrying`)}if(this.prepared&&this.prepared.source===e)return this.prepared.rows}let r=Array.from({[Symbol.iterator]:()=>n});return{length:r.length,at:e=>r[e]}}async makeAccessorColumn(e,t,n,r,i,a,o,s,c,l,u=0,d,f,p){let m=!1,h=d??e.data?.attributes?.[t]??(f&&e.data?.attributes?.[f]);if(h){let o=ArrayBuffer.isView(h)?{value:h}:h instanceof x?{buffer:h}:h,c=o.value,u=o.size??(r?e.colorFormat?.length:void 0)??n,d=o.type??(c instanceof Float64Array?`float64`:c?it.getDataType(c):t===`rowIndexes`?`uint32`:r?`unorm8`:`float32`);!o.type&&(o.normalized??r)&&d!==`float64`&&(d=d.replace(`int`,`norm`));let f=d===`float64`?null:it.getDataTypeInfo(d);if(!o.constant&&u===n&&d!==`float64`&&(!f.integer||t===`rowIndexes`)&&!(l&&(s.transform||c))){let e=n===1?d:`${d}x${n}`,r=tn(e).byteLength,u=o.buffer??this.device.createBuffer({data:c,usage:x.VERTEX|x.COPY_SRC|x.COPY_DST});if(o.buffer||a.push(u),i&&(o.offset??0)+(i-1)*(o.stride??r)+r>u.byteLength)throw Error(`Binary attribute is shorter than the Arrow columns`);return l&&s.onPosition?.(null),new nn({type:`buffer`,name:t,buffer:u,ownsBuffer:!1,format:e,length:i,byteOffset:o.offset??0,rowByteLength:r,byteStride:o.stride??r})}let p=d===`float64`?Float64Array:it.getTypedArrayConstructor(d),g=c??await o.buffer.readAsync(),_=c??new p(g.buffer,g.byteOffset,g.byteLength/p.BYTES_PER_ELEMENT),v=(o.stride??u*_.BYTES_PER_ELEMENT)/_.BYTES_PER_ELEMENT,y=(o.offset??0)/_.BYTES_PER_ELEMENT,b=o.constant?1:i;if(b&&y+(b-1)*v+u>_.length)throw Error(`Binary attribute is shorter than the Arrow columns`);m=r;let S=e=>{if(!f?.normalized)return e;let t=f.byteLength*8;return f.signed?Math.max(-1,e/(2**(t-1)-1)):e/(2**t-1)},C=e=>u===1?S(_[y+e*v]):Array.from(_.subarray(y+e*v,y+e*v+u),S);e={...e,[t]:o.constant?C(0):(e,{index:t})=>C(t)}}let g=e[t],_=t===`rowIndexes`?`uint32`:r&&!m?`unorm8x4`:n===1?`float32`:`float32x${n}`,v=l&&s.fp64?new Float32Array(Math.max(1,i)*n):void 0,y=(t,i,a)=>{if(l&&s.onPosition?.(t),l&&s.transform&&(t=s.transform(t)),n===1){let e=Number.isFinite(t)?t:t?.[0];i[a]=Number.isFinite(e)?e:u}else if(p&&!m&&Array.isArray(t)&&(typeof g==`function`||t!==p))wC(t,i,a,e.colorFormat===`RGB`?3:n),e.colorFormat===`RGB`&&(i[a+3]=255);else for(let o=0;o<n;o++)i[a+o]=r&&!m&&o===3&&e.colorFormat===`RGB`?255:t?.[o]??(r&&o===3?m?1:255:0),v&&(v[a+o]=(t?.[o]??0)-i[a+o])};if(typeof g!=`function`){let e=t===`rowIndexes`?new Uint32Array(n):r&&!m?new Uint8ClampedArray(n):new Float32Array(n);return y(g,e,0),v&&(o[l]=new ch({format:`float32x3`,value:v.slice(0,n)})),new ch({format:_,value:e instanceof Uint8ClampedArray?new Uint8Array(e.buffer):e})}let b=t===`rowIndexes`?new Uint32Array(i*n):r&&!m?new Uint8ClampedArray(i*n):new Float32Array(i*n),{objectInfo:S}=ew(null);S.data=e.data;for(let e=0;e<i;e++)S.index=e,y(g(c.at(e)??null,S),b,e*n);let C=e=>{let n=this.device.createBuffer({data:e,usage:x.VERTEX|x.COPY_DST|x.COPY_SRC});return a.push(n),new nn({type:`buffer`,name:t,buffer:n,ownsBuffer:!1,format:_,length:i})};return v&&(o[l]=C(v)),C(b)}},mk={name:`pathShaderPlugin`,injectionTargets:[{name:`DECKGL_FILTER_PATH_COLOR_VERTEX`,stage:`vertex`,wgsl:{parameters:`color: ptr<function, vec4<f32>>, pathPosition: vec2<f32>, pathLength: f32`}},{name:`DECKGL_FILTER_PATH_COLOR`,stage:`fragment`,wgsl:{parameters:``}},{name:`DECKGL_PATH_STYLE_COORDINATES`,stage:`vertex`,wgsl:{parameters:`pathPosition: ptr<function, vec2<f32>>, pathLength: ptr<function, f32>, dashSegment: ptr<function, vec2<f32>>, halfWidth: f32`}},{name:`DECKGL_PATH_STYLE_COLOR`,stage:`fragment`,wgsl:{parameters:`color: ptr<function, vec4<f32>>, pathPosition: vec2<f32>, pathCoverage: f32`}}]},hk=function({vertexEntry:e=`@vertex
fn vertexMain(attributes: Attributes) -> Varyings`,vertexSetup:t=``,vertexOutput:n=`varyings.pathPickingColor = geometry.pickingColor;`,extraVaryings:r=`@location(10) @interpolate(flat) pathPickingColor: vec3<f32>,`,fragmentFilter:i=``,pickingFilter:a=`
    if (picking.isActive > 0.5) {
      if (!picking_isColorValid(varyings.pathPickingColor)) { discard; }
      var extensionColor = vec4<f32>(varyings.pathPickingColor, 1.0);
      DECKGL_FILTER_COLOR(&extensionColor, fragmentGeometry);
      return picking_getFragmentOutput(varyings.pathPickingColor, varyings.position);
    }
  `,colorFilter:o=`
    if (picking.isHighlightActive > 0.5) {
      let selected = picking_normalizeColor(picking.highlightedObjectColor);
      if (picking_isColorZero(abs(varyings.pathPickingColor - selected))) {
        let alpha = picking.highlightColor.a;
        let blendedAlpha = alpha + color.a * (1.0 - alpha);
        let ratio = alpha / max(blendedAlpha, 0.000001);
        color = vec4<f32>(mix(color.rgb, picking.highlightColor.rgb, ratio), blendedAlpha);
      }
    }
  `}={}){return`const EPSILON: f32 = 0.001;
const ZERO_OFFSET: vec3<f32> = vec3<f32>(0.0, 0.0, 0.0);

struct JoinResult {
  offset: vec3<f32>,
  cornerOffset: vec2<f32>,
  miterLength: f32,
  pathPosition: vec2<f32>,
  pathLength: f32,
#ifdef DASH_ENABLED
  dashSegment: vec2<f32>,
#endif
  jointType: f32,
};

struct Attributes {
  @location(0) positions: vec2<f32>,
  @location(1) instanceTypes: f32,
  @location(2) instanceLeftPositions: vec3<f32>,
  @location(3) instanceStartPositions: vec3<f32>,
  @location(4) instanceEndPositions: vec3<f32>,
  @location(5) instanceRightPositions: vec3<f32>,
  @location(6) instanceLeftPositions64Low: vec3<f32>,
  @location(7) instanceStartPositions64Low: vec3<f32>,
  @location(8) instanceEndPositions64Low: vec3<f32>,
  @location(9) instanceRightPositions64Low: vec3<f32>,
  @location(10) instanceStrokeWidths: f32,
  @location(11) instanceColors: vec4<f32>,
  @location(12) rowIndexes: u32,
};

struct Varyings {
  ${r}
  @builtin(position) position: vec4<f32>,
  @location(0) vColor: vec4<f32>,
  @location(1) vCornerOffset: vec2<f32>,
  @location(2) vMiterLength: f32,
  @location(3) vPathPosition: vec2<f32>,
  @location(4) vPathLength: f32,
  @location(5) vJointType: f32,
#ifdef DASH_ENABLED
  // [position along the source segment, complete source-segment length]
  @location(8) vDashSegment: vec2<f32>,
#endif
};

fn flipIfTrue(flag: bool) -> f32 {
  return select(1.0, -1.0, flag);
}

fn clipLine(position: vec4<f32>, refPosition: vec4<f32>) -> vec4<f32> {
  if (position.w < EPSILON) {
    let r = (EPSILON - refPosition.w) / (position.w - refPosition.w);
    return refPosition + (position - refPosition) * r;
  }
  return position;
}

#ifdef DASH_ENABLED
// Return the visible interval of the original segment before clipLine moves either endpoint.
fn getClippedPathRange(startW: f32, endW: f32) -> vec2<f32> {
  let startClipped = startW < EPSILON;
  let endClipped = endW < EPSILON;
  if (startClipped && endClipped) {
    return vec2<f32>(0.0, 0.0);
  }
  if (startClipped || endClipped) {
    let intersection = clamp((EPSILON - startW) / (endW - startW), 0.0, 1.0);
    if (startClipped) {
      return vec2<f32>(intersection, 1.0);
    }
    return vec2<f32>(0.0, intersection);
  }
  return vec2<f32>(0.0, 1.0);
}
#endif

fn getLineJoinOffset(
  prevPoint: vec3<f32>,
  currPoint: vec3<f32>,
  nextPoint: vec3<f32>,
  width: vec2<f32>,
#ifdef DASH_ENABLED
  sourcePathLength: f32,
  sourcePathRange: vec2<f32>,
#endif
#ifdef ANTIALIASING
  coverageScale: f32,
#endif
  positions: vec2<f32>,
  instanceTypes: f32
) -> JoinResult {
  let isEnd = positions.x > 0.0;
  let sideOfPath = positions.y;
  let isJoint = select(0.0, 1.0, sideOfPath == 0.0);

  var deltaA3 = currPoint - prevPoint;
  var deltaB3 = nextPoint - currPoint;

  let rotationResult = project_needs_rotation(currPoint);
  if (path.billboard == 0 && rotationResult.needsRotation) {
    deltaA3 = deltaA3 * rotationResult.transform;
    deltaB3 = deltaB3 * rotationResult.transform;
  }

  let deltaA = deltaA3.xy / width;
  let deltaB = deltaB3.xy / width;

  let lenA = length(deltaA);
  let lenB = length(deltaB);

  let dirA = select(vec2<f32>(0.0, 0.0), normalize(deltaA), lenA > 0.0);
  let dirB = select(vec2<f32>(0.0, 0.0), normalize(deltaB), lenB > 0.0);

  let perpA = vec2<f32>(-dirA.y, dirA.x);
  let perpB = vec2<f32>(-dirB.y, dirB.x);

  var tangent = dirA + dirB;
  tangent = select(perpA, normalize(tangent), length(tangent) > 0.0);
  let miterVec = vec2<f32>(-tangent.y, tangent.x);
  let dir = select(dirB, dirA, isEnd);
  let perp = select(perpB, perpA, isEnd);
  let pathLength = select(lenB, lenA, isEnd);
#ifdef DASH_ENABLED
  // Extrusion happens in the XY plane, so pathLength is a 2D length. For a path that also
  // moves in Z, the source-segment arclength is longer by this ratio. Keep that dash coordinate
  // separate from pathPosition so PathLayer's geometric cap and joint tests stay unchanged.
  // Billboard mode extrudes in clip space, where the perspective divide has already reduced
  // the segment to its screen projection, so its complete common-space length is supplied by
  // the caller.
  // Mirrors path-layer-vertex.glsl.ts.
  let currDelta3 = select(deltaB3, deltaA3, isEnd);
  let currLength2D = length(currDelta3.xy);
  // Do not clamp a valid denominator to EPSILON: high-zoom Web Mercator deltas are often
  // smaller than that in common space, and changing their scale corrupts even flat paths.
  let safeLength2D = select(1.0, currLength2D, currLength2D > 0.0);
  var dashArcLengthRatio = 1.0;
  var dashPositionOffset = 0.0;
  var dashSegmentLength = pathLength;
  if (path.billboard != 0) {
    // clipLine may shorten the visible screen-space segment. Preserve the corresponding interval
    // of the complete common-space arclength instead of compressing the full dash period into the
    // visible span. Keep dashSegmentLength complete so justification is stable as the camera clips it.
    let visiblePathLength = sourcePathLength * (sourcePathRange.y - sourcePathRange.x);
    dashArcLengthRatio = 0.0;
    if (pathLength > 0.0) {
      dashArcLengthRatio = visiblePathLength / pathLength;
    }
    dashPositionOffset = sourcePathLength * sourcePathRange.x;
    dashSegmentLength = sourcePathLength;
  } else if (currLength2D > 0.0) {
    dashArcLengthRatio = length(currDelta3) / safeLength2D;
    dashSegmentLength = pathLength * dashArcLengthRatio;
  }
#endif

  let sinHalfA = abs(dot(miterVec, perp));
  let cosHalfA = abs(dot(dirA, miterVec));
  let turnDirection = flipIfTrue(dirA.x * dirB.y >= dirA.y * dirB.x);
  let cornerPosition = sideOfPath * turnDirection;

  var miterSize = 1.0 / max(sinHalfA, EPSILON);
  miterSize = mix(
    min(miterSize, max(lenA, lenB) / max(cosHalfA, EPSILON)),
    miterSize,
    step(0.0, cornerPosition)
  );

  var offsetVec =
    mix(miterVec * miterSize, perp, step(0.5, cornerPosition)) *
    (sideOfPath + isJoint * turnDirection);

  let isStartCap = lenA == 0.0 || (!isEnd && (instanceTypes == 1.0 || instanceTypes == 3.0));
  let isEndCap = lenB == 0.0 || (isEnd && (instanceTypes == 2.0 || instanceTypes == 3.0));
  let isCap = isStartCap || isEndCap;

  var jointType = path.jointType;
  if (isCap) {
    offsetVec = mix(
      perp * sideOfPath,
      dir * path.capType * 4.0 * flipIfTrue(isStartCap),
      isJoint
    );
    jointType = path.capType;
  }

#ifdef ANTIALIASING
  let coverageOffsetVec = offsetVec * coverageScale;
  var miterLength = dot(coverageOffsetVec, miterVec * turnDirection);
#else
  var miterLength = dot(offsetVec, miterVec * turnDirection);
#endif
  miterLength = select(miterLength, isJoint, isCap);

#ifdef ANTIALIASING
  let offsetFromStartOfPath = coverageOffsetVec + deltaA * select(0.0, 1.0, isEnd);
#else
  let offsetFromStartOfPath = offsetVec + deltaA * select(0.0, 1.0, isEnd);
#endif
  let positionAlongPath = dot(offsetFromStartOfPath, dir);
  let pathPosition = vec2<f32>(dot(offsetFromStartOfPath, perp), positionAlongPath);
#ifdef DASH_ENABLED
  let dashSegment = vec2<f32>(
    dashPositionOffset + positionAlongPath * dashArcLengthRatio,
    dashSegmentLength
  );
#endif
  let isValid = step(f32(instanceTypes), 3.5);
#ifdef ANTIALIASING
  var offset = vec3<f32>(coverageOffsetVec * width * isValid, 0.0);
#else
  var offset = vec3<f32>(offsetVec * width * isValid, 0.0);
#endif

  if (path.billboard == 0 && rotationResult.needsRotation) {
    offset = rotationResult.transform * offset;
  }

#ifdef ANTIALIASING
  return JoinResult(
    offset, coverageOffsetVec, miterLength, pathPosition, pathLength,
#ifdef DASH_ENABLED
    dashSegment,
#endif
    jointType
  );
#else
  return JoinResult(
    offset, offsetVec, miterLength, pathPosition, pathLength,
#ifdef DASH_ENABLED
    dashSegment,
#endif
    jointType
  );
#endif
}

${e} {
  ${t}
  var varyings: Varyings;

  geometry.pickingColor = picking_getPickingColorFromIndex(attributes.rowIndexes);

  let isEnd = attributes.positions.x;

  let prevPosition = mix(attributes.instanceLeftPositions, attributes.instanceStartPositions, isEnd);
  let prevPosition64Low = mix(
    attributes.instanceLeftPositions64Low,
    attributes.instanceStartPositions64Low,
    isEnd
  );
  let currPosition = mix(attributes.instanceStartPositions, attributes.instanceEndPositions, isEnd);
  let currPosition64Low = mix(
    attributes.instanceStartPositions64Low,
    attributes.instanceEndPositions64Low,
    isEnd
  );
  let nextPosition = mix(attributes.instanceEndPositions, attributes.instanceRightPositions, isEnd);
  let nextPosition64Low = mix(
    attributes.instanceEndPositions64Low,
    attributes.instanceRightPositions64Low,
    isEnd
  );

  geometry.worldPosition = currPosition;

  var widthPixels =
    clamp(
      project_unit_size_to_pixel(attributes.instanceStrokeWidths * path.widthScale, path.widthUnits),
      path.widthMinPixels,
      path.widthMaxPixels
    ) / 2.0;
  var size = vec3<f32>(widthPixels, widthPixels, 0.0);
  DECKGL_FILTER_SIZE(&size, geometry);
  widthPixels = size.x;

  if (path.billboard != 0) {
#ifdef DASH_ENABLED
    let prevProjection = project_position_to_clipspace_and_commonspace(
      prevPosition, prevPosition64Low, ZERO_OFFSET
    );
    let nextProjection = project_position_to_clipspace_and_commonspace(
      nextPosition, nextPosition64Low, ZERO_OFFSET
    );
    let prevPositionCommon = prevProjection.commonPosition.xyz;
    let nextPositionCommon = nextProjection.commonPosition.xyz;
    var prevPositionScreen = prevProjection.clipPosition;
    var nextPositionScreen = nextProjection.clipPosition;
#else
    var prevPositionScreen = project_position_to_clipspace(
      prevPosition, prevPosition64Low, ZERO_OFFSET
    );
    var nextPositionScreen = project_position_to_clipspace(
      nextPosition, nextPosition64Low, ZERO_OFFSET
    );
#endif
    let currProjection = project_position_to_clipspace_and_commonspace(
      currPosition, currPosition64Low, ZERO_OFFSET
    );
    geometry.position = currProjection.commonPosition;
    var currPositionScreen = currProjection.clipPosition;
#ifdef DASH_ENABLED
    let currPositionCommon = currProjection.commonPosition.xyz;
    let sourcePathStartScreen = mix(currPositionScreen, prevPositionScreen, isEnd);
    let sourcePathEndScreen = mix(nextPositionScreen, currPositionScreen, isEnd);
    let billboardPathRange = getClippedPathRange(
      sourcePathStartScreen.w, sourcePathEndScreen.w
    );
#endif

    prevPositionScreen = clipLine(prevPositionScreen, currPositionScreen);
    nextPositionScreen = clipLine(nextPositionScreen, currPositionScreen);
    currPositionScreen = clipLine(currPositionScreen, mix(nextPositionScreen, prevPositionScreen, isEnd));

#ifdef ANTIALIASING
    let coverageScale = select(
      1.0,
      (widthPixels + 0.5 / project.devicePixelRatio) / max(widthPixels, 1e-6),
      widthPixels > 0.0
    );
#endif
#ifdef DASH_ENABLED
    let currentDeltaCommon = select(
      nextPositionCommon - currPositionCommon,
      currPositionCommon - prevPositionCommon,
      isEnd > 0.0
    );
    let billboardPathLength = select(
      0.0,
      length(currentDeltaCommon) * project.scale / (widthPixels * project.focalDistance),
      widthPixels > 0.0
    );
#endif
    let join = getLineJoinOffset(
      prevPositionScreen.xyz / prevPositionScreen.w,
      currPositionScreen.xyz / currPositionScreen.w,
      nextPositionScreen.xyz / nextPositionScreen.w,
      project_pixel_size_to_clipspace(vec2<f32>(widthPixels, widthPixels)),
#ifdef DASH_ENABLED
      billboardPathLength,
      billboardPathRange,
#endif
#ifdef ANTIALIASING
      coverageScale,
#endif
      attributes.positions,
      attributes.instanceTypes
    );
    geometry.uv = join.pathPosition;
    geometry.screenSpaceOffset = join.offset;
    varyings.position = vec4<f32>(
      currPositionScreen.xyz + join.offset * currPositionScreen.w,
      currPositionScreen.w
    );
    varyings.vCornerOffset = join.cornerOffset;
    varyings.vMiterLength = join.miterLength;
    varyings.vPathPosition = join.pathPosition;
    varyings.vPathLength = join.pathLength;
#ifdef DASH_ENABLED
    varyings.vDashSegment = join.dashSegment;
#endif
    varyings.vJointType = join.jointType;
  } else {
    let prevPositionCommon = project_position_vec3_f64(prevPosition, prevPosition64Low);
    let currPositionCommon = project_position_vec3_f64(currPosition, currPosition64Low);
    let nextPositionCommon = project_position_vec3_f64(nextPosition, nextPosition64Low);

    let width = vec2<f32>(
      project_pixel_size_float(widthPixels),
      project_pixel_size_float(widthPixels)
    );
#ifdef ANTIALIASING
    let coverageScale = select(
      1.0,
      (widthPixels + 0.5 / project.devicePixelRatio) / max(widthPixels, 1e-6),
      widthPixels > 0.0
    );
#endif
    let join = getLineJoinOffset(
      prevPositionCommon,
      currPositionCommon,
      nextPositionCommon,
      width,
#ifdef DASH_ENABLED
      1.0,
      vec2<f32>(0.0, 1.0),
#endif
#ifdef ANTIALIASING
      coverageScale,
#endif
      attributes.positions,
      attributes.instanceTypes
    );
    geometry.position = vec4<f32>(currPositionCommon + join.offset, 1.0);
    geometry.uv = join.pathPosition;
    varyings.position = project_common_position_to_clipspace(geometry.position);
    varyings.vCornerOffset = join.cornerOffset;
    varyings.vMiterLength = join.miterLength;
    varyings.vPathPosition = join.pathPosition;
    varyings.vPathLength = join.pathLength;
#ifdef DASH_ENABLED
    varyings.vDashSegment = join.dashSegment;
#endif
    varyings.vJointType = join.jointType;
  }

  var dashSegment = vec2<f32>(0.0);
#ifdef DASH_ENABLED
  dashSegment = varyings.vDashSegment;
#endif
  var pathPosition = varyings.vPathPosition;
  var pathLength = varyings.vPathLength;
  DECKGL_PATH_STYLE_COORDINATES(
    &pathPosition, &pathLength, &dashSegment,
    select(project_pixel_size_float(widthPixels), widthPixels, path.billboard != 0)
  );
#ifdef DASH_ENABLED
  varyings.vDashSegment = dashSegment;
#endif
  varyings.vPathPosition = pathPosition;
  varyings.vPathLength = pathLength;
  geometry.uv = pathPosition;

  varyings.vColor = vec4<f32>(
    attributes.instanceColors.rgb,
    attributes.instanceColors.a * layer.opacity
  );
#ifdef DASH_ENABLED
  // Camera clipping shortens the visible geometry, but trip time still follows the original segment.
  DECKGL_FILTER_PATH_COLOR_VERTEX(
    &varyings.vColor,
    vec2<f32>(varyings.vPathPosition.x, varyings.vDashSegment.x),
    varyings.vDashSegment.y
  );
#else
  DECKGL_FILTER_PATH_COLOR_VERTEX(&varyings.vColor, varyings.vPathPosition, varyings.vPathLength);
#endif
  DECKGL_FILTER_GL_POSITION(&varyings.position, geometry);
  ${n}
  return varyings;
}

@fragment
fn fragmentMain(varyings: Varyings) -> @location(0) vec4<f32> {
  geometry.uv = varyings.vPathPosition;
  fragmentGeometry.uv = geometry.uv;

#ifdef ANTIALIASING
  // Coordinates of the outer silhouette, in units of half-width: rounded joints and caps are
  // bounded by the corner offset, everywhere else by the edge of the stroke. Dividing by the
  // screen-space derivative converts the distance to the boundary into device pixels, which stays
  // correct under perspective foreshortening and under extensions that rescale the stroke.
  let isCorner = varyings.vPathPosition.y < 0.0 || varyings.vPathPosition.y > varyings.vPathLength;
  let isRound = varyings.vJointType > 0.5;

  // Distance to the silhouette in device pixels, from the derivative of the coordinate that
  // bounds it. Computed before the discards below: derivatives need uniform control flow and are
  // undefined after a discard in the quad. See dev-docs/RFCs/v9.4/analytic-antialiasing-rfc.md
  let bodyCoord = abs(varyings.vPathPosition.x);
  let cornerCoord = length(varyings.vCornerOffset);
  // Both evaluated so each derivative stays on one field across the corner/body boundary
  let bodyPixels = (1.0 - bodyCoord) / max(fwidth(bodyCoord), 1e-6);
  let cornerPixels = (1.0 - cornerCoord) / max(fwidth(cornerCoord), 1e-6);
#ifdef PATH_STYLE_OFFSET
  // Rounded corners still intersect the stroke-width envelope. Extensions may remap
  // vPathPosition.x independently of vCornerOffset, as PathStyleExtension does for offsets.
  let edgePixels = select(bodyPixels, min(cornerPixels, bodyPixels), isRound && isCorner);
#else
  let edgePixels = select(bodyPixels, cornerPixels, isRound && isCorner);
#endif

  // Fragments outside the coverage ramp must not write depth or picking colors.
  if (edgePixels <= -SMOOTH_EDGE_RADIUS) {
    discard;
  }

  if (isCorner) {
    if (!isRound && varyings.vMiterLength > path.miterLimit + 1.0) {
      discard;
    }
  }

  var color = varyings.vColor;

  // Feather one device pixel across the width only, before premultiplication. edgePixels is a
  // signed device-pixel distance and SMOOTH_EDGE_RADIUS is 0.5, so this ramps across one pixel.
  let pathCoverage = smoothedge(0.0, edgePixels);
  color.a *= pathCoverage;
#else
  if (
    varyings.vPathPosition.y < 0.0 ||
    varyings.vPathPosition.y > varyings.vPathLength
  ) {
    if (varyings.vJointType > 0.5 && length(varyings.vCornerOffset) > 1.0) {
      discard;
    }
    if (
      varyings.vJointType < 0.5 &&
      varyings.vMiterLength > path.miterLimit + 1.0
    ) {
      discard;
    }
  }
#endif

  // Fragment-layer injections that discard pixels must run after analytic coverage derivatives.
  // See TripsLayer, which rejects fragments outside of the active time window at this anchor.
  ${i}
  DECKGL_FILTER_PATH_COLOR();
#ifndef ANTIALIASING
  var color = varyings.vColor;
  let pathCoverage = 1.0;
#endif
  ${o}
  DECKGL_PATH_STYLE_COLOR(&color, varyings.vPathPosition, pathCoverage);
  ${a}
  DECKGL_FILTER_COLOR(&color, fragmentGeometry);
  return deckgl_premultiplied_alpha(color);
}
`}(),gk=`layout(std140) uniform pathUniforms {
  float widthScale;
  float widthMinPixels;
  float widthMaxPixels;
  float jointType;
  float capType;
  float miterLimit;
  bool billboard;
  highp int widthUnits;
} path;
`,_k={name:`path`,source:`struct PathUniforms {
  widthScale: f32,
  widthMinPixels: f32,
  widthMaxPixels: f32,
  jointType: f32,
  capType: f32,
  miterLimit: f32,
  billboard: i32,
  widthUnits: i32,
};

@group(0) @binding(auto)
var<uniform> path: PathUniforms;
`,vs:gk,fs:gk,uniformTypes:{widthScale:`f32`,widthMinPixels:`f32`,widthMaxPixels:`f32`,jointType:`f32`,capType:`f32`,miterLimit:`f32`,billboard:`i32`,widthUnits:`i32`}};async function vk(e){if(!e.ok)throw Error(`${e.status} ${await e.text()}`);return e.json()}var yk=!1,bk=null,xk=()=>{bk??=function(){let e=new Worker(new URL(new URL(`python-DYt7UWOM.js`,import.meta.url).href,``+import.meta.url),{type:`module`}),t=new Map;e.onmessage=({data:{id:e,answer:n,error:r}})=>{if(!e){yk=!0;return}let i=t.get(e);t.delete(e),r?i.reject(Error(r)):i.resolve(JSON.parse(n))},e.onerror=e=>{for(let n of t.values())n.reject(Error(e.message))},e.postMessage({folder:new URL(`python/`,document.baseURI).href});let n=0;return(r,i)=>new Promise((a,o)=>{t.set(++n,{resolve:a,reject:o}),e.postMessage({id:n,name:r,body:JSON.stringify(i)})})}()};function Sk(e,t){return xk(),bk(e,t)}var Ck=e=>fetch(e).then(e=>vk(e)),wk=e=>e===1?Ck(`data/traffic.json`):Sk(`traffic`,{intensity:e}),Tk=(e,t)=>Sk(e,t),Ek={title:[`مسیریاب تهران`,`Tehran Routes`],subtitle:[`بهینه‌سازی مسیر با الگوریتم‌های گراف`,`Route optimization with graph algorithms`],from:[`مبدأ`,`From`],to:[`مقصد`,`To`],swap:[`جابه‌جایی مبدأ و مقصد`,`Swap start and destination`],choose:[`مبدأ و مقصد را از فهرست‌ها انتخاب کنید یا روی نقشه بزنید.`,`Choose a start and a destination from the lists, or click them on the map.`],pick:[`انتخاب کنید…`,`Choose…`],preparing:[`پایتون در مرورگر شما آماده می‌شود. چند ثانیه صبر کنید…`,`Starting Python in your browser. This takes a few seconds…`],picked:[`نقطهٔ انتخابی`,`Picked point`],goal:[`هدف`,`Goal`],distance:[`کوتاه‌ترین`,`Shortest`],time:[`سریع‌ترین`,`Fastest`],fuel:[`کم‌مصرف‌ترین`,`Least fuel`],blend:[`ترکیبی`,`Blend`],wDistance:[`مسافت`,`Distance`],wTime:[`زمان`,`Time`],wFuel:[`سوخت`,`Fuel`],wTraffic:[`دوری از ترافیک`,`Avoid traffic`],tabRoute:[`مسیر`,`Route`],tabCompare:[`مقایسهٔ الگوریتم‌ها`,`Algorithms`],tabCritical:[`جاده‌های حیاتی`,`Critical roads`],sTime:[`زمان سفر`,`Travel time`],sDistance:[`مسافت`,`Distance`],sFuel:[`سوخت`,`Fuel`],sDelay:[`تأخیر ترافیک`,`Traffic delay`],sCost:[`هزینهٔ سوخت`,`Fuel cost`],price:[`قیمت هر لیتر بنزین (تومان)`,`Petrol price per litre (toman)`],min:[`دقیقه`,`min`],km:[`کیلومتر`,`km`],litre:[`لیتر`,`L`],toman:[`تومان`,`toman`],kmh:[`کیلومتر بر ساعت`,`km/h`],ms:[`میلی‌ثانیه`,`ms`],sec:[`ثانیه`,`s`],metre:[`متر`,`m`],best:[`مسیر بهینه`,`Best route`],alternative:[`جایگزین`,`Alternative`],noRoute:[`با جاده‌های بسته‌شده، هیچ مسیری به مقصد نیست.`,`No route reaches the destination with these roads closed.`],same:[`مبدأ و مقصد یکی است.`,`Start and destination are the same.`],failed:[`ارتباط با سرور پایتون برقرار نشد. مطمئن شوید run.py در حال اجراست.`,`Could not reach the Python server. Check that run.py is still running.`],failedMap:[`نقشه کامل بارگیری نشد. اتصال اینترنت را بررسی کنید و صفحه را دوباره باز کنید.`,`The map did not load completely. Check your connection and reload the page.`],failedHere:[`پایتون در مرورگر اجرا نشد. صفحه را دوباره باز کنید یا مرورگر را به‌روز کنید.`,`Python could not run in this browser. Reload the page, or update the browser.`],more:[`گزینه‌ها و جزئیات`,`Options and details`],less:[`نمایش نقشه`,`Show the map`],impact:[`نسبت به شبکهٔ دست‌نخورده`,`Compared with the untouched network`],unchanged:[`بدون تغییر`,`no change`],settled:[`رأس بررسی شد`,`vertices settled`],replay:[`پخش دوبارهٔ جست‌وجو`,`Replay search`],drive:[`شروع رانندگی`,`Start driving`],stop:[`پایان رانندگی`,`Stop driving`],steps:[`مسیر گام‌به‌گام`,`Directions`],unnamed:[`جادهٔ بی‌نام`,`Unnamed road`],setFrom:[`مبدأ از اینجا`,`Start here`],setTo:[`مقصد اینجا`,`Go here`],normal:[`عادی`,`Normal`],heavy:[`سنگین`,`Heavy`],jam:[`قفل`,`Jammed`],closed:[`بسته`,`Closed`],free:[`روان`,`Clear`],both:[`هر دو جهت`,`Both directions`],speedNow:[`سرعت`,`Speed`],edits:[`تغییرات شما`,`Your changes`],clear:[`حذف همه`,`Clear all`],algorithm:[`الگوریتم`,`Algorithm`],visited:[`رأس‌های بررسی‌شده`,`Vertices visited`],runtime:[`زمان اجرا`,`Runtime`],dijkstra:[`Dijkstra`,`Dijkstra`],bidirectional:[`Dijkstra دوطرفه`,`Two-way Dijkstra`],astar:[`⁦A*⁩`,`A*`],frozen:[`جست‌وجوی دوطرفه ترافیک را در لحظهٔ حرکت ثابت می‌گیرد، چون زمان رسیدن از پیش معلوم نیست.`,`Two-way search uses the traffic at departure, because the arrival time isn't known in advance.`],compareNote:[`هر سه الگوریتم دقیقاً یک هزینهٔ بهینه می‌دهند. تفاوت در تعداد رأس‌هایی است که بررسی می‌کنند. برای دیدن موج جست‌وجو روی هر کدام بزنید.`,`All three find the same optimal cost. They differ in how many vertices they visit. Click one to watch its search.`],criticalNote:[`اگر هر یک از این جاده‌ها بسته شود، سریع‌ترین سفر چقدر طولانی‌تر می‌شود؟`,`How much longer the fastest trip gets if one of these roads closes.`],noOther:[`بدون جایگزین`,`No alternative`],importance:[`اهمیت جاده‌ها در کل شهر`,`City-wide importance`],importanceNote:[`سهم هر جاده از سریع‌ترین سفرهای شهر (مرکزیت بینابینی یال).`,`Share of all fastest trips in the city that use each road (edge betweenness).`],clock:[`ساعت حرکت`,`Departure`],play:[`پخش شبانه‌روز`,`Play the day`],pause:[`توقف`,`Pause`],intensity:[`شدت ترافیک`,`Traffic level`],flat:[`نمای دوبعدی`,`2D view`],tilted:[`نمای سه‌بعدی`,`3D view`],angle:[`زاویهٔ دید`,`Tilt`],turn:[`چرخش`,`Turn`],north:[`رو به شمال`,`Face north`],angleHint:[`برای کج کردن و چرخاندن نما، دو انگشت را روی ترک‌پد بکشید یا با کلید راست ماوس بکشید. برای بزرگ‌نمایی، دو انگشت را باز کنید یا چرخ ماوس را بچرخانید.`,`To tilt and turn the view, swipe with two fingers on the trackpad or drag with the right mouse button. To zoom, pinch or use the mouse wheel.`],touchHint:[`برای کج کردن و چرخاندن نما، دو انگشت را با هم روی نقشه بکشید. برای بزرگ‌نمایی، آن‌ها را از هم باز کنید.`,`To tilt and turn the view, drag with two fingers together. To zoom, pinch.`],buildings:[`ساختمان‌ها`,`Buildings`],smooth:[`روان`,`Clear`],slow:[`سنگین`,`Slow`],surveyed:[`سرعت اندازه‌گیری‌شدهٔ رانندگان اسنپ در یک روز کاری`,`Speed of Snapp drivers, measured on one working day`],measured:[`سرعت از رانندگی‌های ضبط‌شده در این خیابان`,`Speed from recorded drives on this road`],estimated:[`سرعت برآوردشده از خیابان‌های اطراف`,`Speed estimated from the roads around it`],source:[`ترافیک زنده نیست: اندازه‌گیری و برآورد. بیشتر ارتفاع‌ها تقریبی‌اند.`,`Traffic is measured and estimated, not live. Most heights are approximate.`],arrival:[`رسیدن`,`Arrives`],left:[`مانده`,`Left`],road:[`جادهٔ فعلی`,`Current road`],rerouted:[`مسیر از تقاطع بعدی دوباره محاسبه شد.`,`Rerouted from the next intersection.`],kept:[`مسیر فعلی همچنان مناسب است.`,`Staying on the current route.`],arrived:[`به مقصد رسیدید.`,`You have arrived.`],hint:[`برای بستن جاده یا انتخاب نقطه، روی نقشه بزنید.`,`Click the map to close a road or pick a point.`]},eA=localStorage.getItem(`lang`)===`en`?`en`:`fa`,H=e=>Ek[e][eA===`fa`?0:1],U=(e,t=0)=>new Intl.NumberFormat(eA===`fa`?`fa-IR`:`en-US`,{minimumFractionDigits:t,maximumFractionDigits:t}).format(e),tA=(e,t=0)=>`⁦${e<0?`−`:`+`}${U(Math.abs(e),t)}⁩`,nA=(e,t=0)=>U(e*100,t)+(eA===`fa`?`٪`:`%`),rA=e=>{let t=Math.floor(e/60)%1440,n=e=>new Intl.NumberFormat(eA===`fa`?`fa-IR`:`en-US`,{minimumIntegerDigits:2}).format(e);return`${n(Math.floor(t/60))}:${n(t%60)}`},iA=e=>eA===`fa`?e.fa||e.en:e.en||e.fa;function aA(e){eA=e,localStorage.setItem(`lang`,e),document.documentElement.lang=e,document.documentElement.dir=e===`fa`?`rtl`:`ltr`,document.title=H(`title`);for(let e of document.querySelectorAll(`[data-t]`))e.textContent=H(e.dataset.t);for(let e of document.querySelectorAll(`[data-label]`))e.ariaLabel=e.title=H(e.dataset.label)}var oA=class{city;scene;box=document.getElementById(`labels`);labels=[];seen;streets;constructor(e,t){this.city=e,this.scene=t;let n=new Map,r=new Map;for(let t of e.edges)t.fa&&!t.link&&(n.set(t.fa,(n.get(t.fa)??0)+t.len),t.len>(r.get(t.fa)?.len??0)&&r.set(t.fa,t));this.streets=[...n].filter(([,e])=>e>2200).sort((e,t)=>t[1]-e[1]).map(([e])=>{let t=r.get(e);return{at:t.geom[t.geom.length>>1],fa:t.fa,en:t.en}}),t.onMove=()=>this.place()}rebuild(e,t){this.box.replaceChildren(),this.labels=[];let n=(e,t,n)=>{let r=document.createElement(`div`);r.className=`label ${t}`,r.textContent=e,this.box.append(r),this.labels.push({el:r,at:n,w:0,h:0})};e&&n(H(`from`),`end`,e),t&&n(H(`to`),`end b`,t);for(let e of this.city.landmarks)n(iA(e),`place`,[e.lon,e.lat]);for(let e of this.streets)(eA===`fa`||e.en)&&n(iA(e),`street`,e.at);for(let e of this.labels)[e.w,e.h]=[e.el.offsetWidth,e.el.offsetHeight];this.seen=null,this.place()}place(){let e=this.scene.viewport;if(!e||e===this.seen)return;this.seen=e;let t=[];for(let{el:n,at:r,w:i,h:a}of this.labels){let o=n.classList.contains(`end`),[s,c]=e.project([r[0],r[1],o?420:0]),l=s-i/2,u=c-a-(o?6:4),d=s<-50||c<0||s>e.width+50||c>e.height+30||s!==s,f=t.some(e=>l<e[2]+8&&l+i+8>e[0]&&u<e[3]+3&&u+a+3>e[1]),p=!d&&(o||!f);n.style.visibility=p?`visible`:`hidden`,p&&(n.style.transform=`translate(${l}px, ${u}px)`,t.push([l,u,l+i,u+a]))}}},sA=class{constructor(e){this.device=e,this.resources=[],this.attributes={},this.indices=null,this.vertexCount=0,this.version=0,this.loading=!1,this.bounds=null}async update(e,t,n,r){let i=++this.version;this.loading=!0;let a=[];try{if(e.imageMapping){let{createMappedBitmapMesh:n}=await Tt(async()=>{let{createMappedBitmapMesh:e}=await import(`./bitmap-layer-mapping-D2tIOeSJ.js`);return{createMappedBitmapMesh:e}},__vite__mapDeps([46,47,31,18,16,2,13,24,23,25]),import.meta.url);e=n({...e,bounds:e.bounds??[1,0,0,1]},t.resolution)}if(!e.positions||!e.texCoords)throw Error(`Bitmap positions require texCoords`);for(let t of[e.positions,e.texCoords,e.indices])if(t&&t.data.length>1)throw Error(`Bitmap meshes require single chunks`);let r=null,o={};for(let n of[`positions`,`texCoords`]){let i=e[n];if(i instanceof nn){if(!(n===`positions`?[`float32x2`,`float32x3`]:[`float32x2`]).includes(i.format))throw Error(`Invalid bitmap ${n} format`);if(n===`positions`&&t.transform)throw Error(`Bitmap GPU positions cannot be preprojected`);o[n]=i}else{let{ArrowConverter:e}=await Tt(async()=>{let{ArrowConverter:e}=await import(`./arrow-converter-DPqVqdmk.js`);return{ArrowConverter:e}},__vite__mapDeps([44,1,2,16,13,24,23]),import.meta.url),{DataType:s,makeVector:c}=await Tt(async()=>{let{DataType:e,makeVector:t}=await import(`./Arrow.dom-CAQH91vI.js`);return{DataType:e,makeVector:t}},__vite__mapDeps([48,24,23,22,25,26]),import.meta.url),l=new e(this.device);if(!s.isFixedSizeList(i.type)||!(n===`positions`?[2,3]:[2]).includes(i.type.listSize))throw Error(`Invalid bitmap ${n} format`);let u=await l.convert(c(i.data),{name:n,semantic:n===`positions`?`position`:`numeric`,format:n===`positions`?`float32x3`:`float32x2`,fp64:n===`positions`&&t.fp64,...n===`positions`&&{transform:e=>{r??=[[1/0,1/0,1/0],[-1/0,-1/0,-1/0]];for(let t=0;t<3;t++)r[0][t]=Math.min(r[0][t],e[t]??0),r[1][t]=Math.max(r[1][t],e[t]??0);return t.transform?t.transform(e):e}}});a.push(u),o[n]=u.vector,n===`positions`&&u.residualVector&&(o.positions64Low=u.residualVector)}}o.positions64Low??=new ch({format:`float32x3`,value:new Float32Array(3)});let s=o.positions.length;if(o.texCoords.length!==s)throw Error(`Bitmap position and texCoord lengths must match`);let c=null;if(e.indices instanceof nn)c=e.indices;else if(e.indices){let{DataType:t,makeVector:n}=await Tt(async()=>{let{DataType:e,makeVector:t}=await import(`./Arrow.dom-CAQH91vI.js`);return{DataType:e,makeVector:t}},__vite__mapDeps([48,24,23,22,25,26]),import.meta.url),r=e.indices;if(!t.isInt(r.type)||r.type.isSigned||![16,32].includes(r.type.bitWidth))throw Error(`Bitmap indices must be uint16 or uint32`);let i=n(r.data),o=r.type.bitWidth===16?new Uint16Array(i.length):new Uint32Array(i.length);for(let e=0;e<i.length;e++){let t=i.get(e);if(t===null||t>=s)throw Error(`Invalid bitmap index`);o[e]=t}let l=r.type.bitWidth===16?`uint16`:`uint32`,u=this.device.createBuffer({data:o,usage:x.INDEX|x.COPY_DST,indexType:l});a.push(u),c=new nn({type:`buffer`,name:`indices`,buffer:u,format:l,length:i.length,ownsBuffer:!1})}if(c&&(![`uint16`,`uint32`].includes(c.format)||c.byteStride!==(c.format===`uint16`?2:4)))throw Error(`Bitmap indices must be tightly packed uint16 or uint32`);if(c?.data[0]){let e=c.data[0],t=e.buffer instanceof ye?e.buffer.buffer:e.buffer;if(!(t.usage&x.INDEX)||t.indexType!==c.format||e.byteOffset%c.byteStride)throw Error(`Bitmap index buffer metadata must match its vector`)}if((c?.length??s)%3)throw Error(`Bitmap meshes require complete triangles`);if(i!==this.version){a.forEach(e=>e.destroy());return}let l=this.resources;this.resources=a,this.attributes=o,this.indices=c,this.vertexCount=s,this.bounds=s?r:null,this.loading=!1,n(),l.forEach(e=>e.destroy())}catch(e){a.forEach(e=>e.destroy()),i===this.version&&(this.loading=!1,r(e),i===this.version&&n())}}getVertexCount(){return this.vertexCount}bind(e){if(!this.attributes.positions)return;let t=[];for(let[e,n]of Object.entries(this.attributes))n instanceof nn&&t.push({name:e,stepMode:`vertex`,byteStride:n.byteStride,attributes:[{attribute:e,format:n.format,byteOffset:0}]});e.setGeometryVectors(this.attributes,t),e.setIndexVector(this.indices),e.setVertexCount(this.vertexCount)}destroy(){this.version++,this.resources.forEach(e=>e.destroy()),this.resources=[]}};function cA(e,t,n={}){return lA(e,n)!==t&&(function(e,t){let{start:n=0,end:r=e.length,size:i=2}=t,a=(r-n)/i,o=Math.floor(a/2);for(let t=0;t<o;++t){let r=n+t*i,o=n+(a-1-t)*i;for(let t=0;t<i;++t){let n=e[r+t];e[r+t]=e[o+t],e[o+t]=n}}}(e,n),!0)}function lA(e,t={}){var n=dA(e,t);return n>0?`clockwise`:n<0?`counter-clockwise`:`none`}var uA={x:0,y:1,z:2};function dA(e,t={}){let{start:n=0,end:r=e.length,plane:i=`xy`}=t,a=t.size||2,o=0,s=uA[i[0]],c=uA[i[1]];for(let t=n,i=r-a;t<r;t+=a)o+=(e[t+s]-e[i+s])*(e[t+c]+e[i+c]),i=t;return o/2}function fA(e,t){let n=t.length,r=e.length;if(r>0){let i=!0;for(let a=0;a<n;a++)if(e[r-n+a]!==t[a]){i=!1;break}if(i)return!1}for(let i=0;i<n;i++)e[r+i]=t[i];return!0}function pA(e,t){let n=t.length;for(let r=0;r<n;r++)e[r]=t[r]}function mA(e,t,n,r,i=[]){let a=r+t*n;for(let t=0;t<n;t++)i[t]=e[a+t];return i}function hA(e,t,n,r,i=[]){let a,o;if(n&8)a=(r[3]-e[1])/(t[1]-e[1]),o=3;else if(n&4)a=(r[1]-e[1])/(t[1]-e[1]),o=1;else if(n&2)a=(r[2]-e[0])/(t[0]-e[0]),o=2;else if(n&1)a=(r[0]-e[0])/(t[0]-e[0]),o=0;else return null;for(let n=0;n<e.length;n++)i[n]=(o&1)===n?r[o]:a*(t[n]-e[n])+e[n];return i}function gA(e,t){let n=0;return e[0]<t[0]?n|=1:e[0]>t[2]&&(n|=2),e[1]<t[1]?n|=4:e[1]>t[3]&&(n|=8),n}function _A(e,t){let{size:n=2,broken:r=!1,gridResolution:i=10,gridOffset:a=[0,0],startIndex:o=0,endIndex:s=e.length}=t||{},c=(s-o)/n,l=[],u=[l],d=mA(e,0,n,o),f,p,m=SA(d,i,a,[]),h=[];fA(l,d);for(let t=1;t<c;t++){for(f=mA(e,t,n,o,f),p=gA(f,m);p;){hA(d,f,p,m,h);let e=gA(h,m);e&&(hA(d,h,e,m,h),p=e),fA(l,h),pA(d,h),wA(m,i,p),r&&l.length>n&&(l=[],u.push(l),fA(l,d)),p=gA(f,m)}fA(l,f),pA(d,f)}return r?u:u[0]}var vA=0,yA=1;function bA(e,t=null,n){if(!e.length)return[];let{size:r=2,gridResolution:i=10,gridOffset:a=[0,0],edgeTypes:o=!1}=n||{},s=[],c=[{pos:e,types:o?Array(e.length/r).fill(yA):null,holes:t||[]}],l=[[],[]],u=[];for(;c.length;){let{pos:e,types:t,holes:n}=c.shift();TA(e,r,n[0]||e.length,l),u=SA(l[0],i,a,u),CA(u,l[0],i);let d=gA(l[1],u);if(d){let i=xA(e,t,r,0,n[0]||e.length,u,d),a={pos:i[0].pos,types:i[0].types,holes:[]},s={pos:i[1].pos,types:i[1].types,holes:[]};c.push(a,s);for(let c=0;c<n.length;c++)i=xA(e,t,r,n[c],n[c+1]||e.length,u,d),i[0]&&(a.holes.push(a.pos.length),a.pos=EA(a.pos,i[0].pos),o&&(a.types=EA(a.types,i[0].types))),i[1]&&(s.holes.push(s.pos.length),s.pos=EA(s.pos,i[1].pos),o&&(s.types=EA(s.types,i[1].types)))}else{let r={positions:e};o&&(r.edgeTypes=t),n.length&&(r.holeIndices=n),s.push(r)}}return s}function xA(e,t,n,r,i,a,o){let s=(i-r)/n,c=[],l=[],u=[],d=[],f=[],p,m,h,g=mA(e,s-1,n,r),_=Math.sign(o&8?g[1]-a[3]:g[0]-a[2]),v=t&&t[s-1],y=0,b=0;for(let i=0;i<s;i++)p=mA(e,i,n,r,p),m=Math.sign(o&8?p[1]-a[3]:p[0]-a[2]),h=t&&t[r/n+i],m&&_&&_!==m&&(hA(g,p,o,a,f),fA(c,f)&&u.push(v),fA(l,f)&&d.push(v)),m<=0?(fA(c,p)&&u.push(h),y-=m):u.length&&(u[u.length-1]=vA),m>=0?(fA(l,p)&&d.push(h),b+=m):d.length&&(d[d.length-1]=vA),pA(g,p),_=m,v=h;return[y?{pos:c,types:t&&u}:null,b?{pos:l,types:t&&d}:null]}function SA(e,t,n,r){let i=Math.floor((e[0]-n[0])/t)*t+n[0],a=Math.floor((e[1]-n[1])/t)*t+n[1];return r[0]=i,r[1]=a,r[2]=i+t,r[3]=a+t,r}function CA(e,t,n){for(let r=0;r<2;r++)t[r]<e[r]?(e[r+2]=e[r],e[r]-=n):t[r]>=e[r+2]&&(e[r]=e[r+2],e[r+2]+=n)}function wA(e,t,n){n&8?(e[1]+=t,e[3]+=t):n&4?(e[1]-=t,e[3]-=t):n&2?(e[0]+=t,e[2]+=t):n&1&&(e[0]-=t,e[2]-=t)}function TA(e,t,n,r){let i=1/0,a=-1/0,o=1/0,s=-1/0;for(let r=0;r<n;r+=t){let t=e[r],n=e[r+1];i=t<i?t:i,a=t>a?t:a,o=n<o?n:o,s=n>s?n:s}return r[0][0]=i,r[0][1]=o,r[1][0]=a,r[1][1]=s,r}function EA(e,t){for(let n=0;n<t.length;n++)e.push(t[n]);return e}var ej=85.051129;function tj(e,t=null,n){let{size:r=2,normalize:i=!0,edgeTypes:a=!1}=n||{};t||=[];let o=[],s=[],c=0,l=0;for(let i=0;i<=t.length;i++){let a=t[i]||e.length,u=l,d=nj(e,r,c,a);for(let t=d;t<a;t++)o[l++]=e[t];for(let t=c;t<d;t++)o[l++]=e[t];ij(o,r,u,l),rj(o,r,u,l,n?.maxLatitude),c=a,s[i]=l}s.pop();let u=bA(o,s,{size:r,gridResolution:360,gridOffset:[-180,-180],edgeTypes:a});if(i)for(let e of u)aj(e.positions,r);return u}function nj(e,t,n,r){let i=-1,a=-1;for(let o=n+1;o<r;o+=t){let t=Math.abs(e[o]);t>i&&(i=t,a=o-1)}return a}function rj(e,t,n,r,i=ej){let a=e[n],o=e[r-t];if(Math.abs(a-o)>180){let r=mA(e,0,t,n);r[0]+=Math.round((o-a)/360)*360,fA(e,r),r[1]=Math.sign(r[1])*i,fA(e,r),r[0]=a,fA(e,r)}}function ij(e,t,n,r){let i=e[0],a;for(let o=n;o<r;o+=t){a=e[o];let t=a-i;(t>180||t<-180)&&(a-=Math.round(t/360)*360),e[o]=i=a}}function aj(e,t){let n,r=e.length/t;for(let i=0;i<r&&((n=e[i*t])+180)%360==0;i++);let i=-Math.round(n/360)*360;if(i!==0)for(let n=0;n<r;n++)e[n*t]+=i}function oj(e,t){let{transform:n,tolerance:r,createEdgeSampler:i,size:a=2,targetSize:o=a,maxSegmentLength:s=1/0,maxDepth:c=16,maxVertices:l=65536}=t;if(typeof n!=`function`||i!==void 0&&typeof i!=`function`||!Number.isFinite(r)||r<=0||a!==2&&a!==3||o!==2&&o!==3||!(s>0)||!Number.isFinite(s)&&s!==1/0||!Number.isInteger(c)||c<0||c>30||!Number.isSafeInteger(l)||l<1||l>0xffffffff||!Number.isSafeInteger(e.length)||e.length<0||e.length%a!==0)throw RangeError(`Invalid polyline subdivision options or input length`);let u=e.length/a;if(u>l)throw RangeError(`Polyline exceeds maxVertices`);let d=[];for(let t=0;t<e.length;t++){let n=e[t];if(!Number.isFinite(n))throw RangeError(`Source positions must be finite`);d.push(n)}let f=[],p=[],m=[],h=[];function g(e,t){let r=n(e.slice());if(!r||r.length!==o)throw RangeError(`Transform must return a position with targetSize components`);let i=Array.from(r);if(!i.every(Number.isFinite))throw RangeError(`Transform returned nonfinite coordinates`);return{source:e,target:i,fraction:t}}function _(e,t){if(m.length>=l)throw RangeError(`Polyline subdivision exceeded maxVertices`);for(let t of e.source)f.push(t);for(let t of e.target)p.push(t);m.push(t),h.push(e.fraction)}function v(e,t){let n=e.sample(t);if(!n||n.length!==a)throw RangeError(`Invalid source-edge sample size`);let r=Array.from(n);if(!r.every(Number.isFinite))throw RangeError(`Nonfinite source-edge sample`);return r}function y(e,t,n,r){let i=e.fraction*(1-n)+t.fraction*n;return g(r?v(r,i):e.source.map((e,r)=>e*(1-n)+t.source[r]*n),i)}function b(e,t,n,i,a){let o=0,l;for(let n of[.25,.5,.75]){let r=y(e,t,n,a);n===.5&&(l=r);let i=r.target.map((r,i)=>r-(e.target[i]*(1-n)+t.target[i]*n));o=Math.max(o,Math.hypot(...i))}let u=a?a.length*(t.fraction-e.fraction):Math.hypot(...e.source.map((e,n)=>e-t.source[n]));if(o<=r&&u<=s)_(t,n);else{if(i>=c)throw RangeError(`Polyline subdivision exceeded maxDepth on input edge ${n}`);b(e,l,n,i+1,a),b(l,t,n,i+1,a)}}if(u){let e=g(d.slice(0,a),0);_(e,0);for(let t=1;t<u;t++){let n=g(d.slice(t*a,(t+1)*a),1),r={...e,fraction:0},o=i?.(r.source.slice(),n.source.slice(),t-1);if(i){if(!o||typeof o.sample!=`function`||!Number.isFinite(o.length)||o.length<0)throw RangeError(`Invalid source-edge sampler`);for(let e of[r,n])if(v(o,e.fraction).some((t,n)=>t!==e.source[n]))throw RangeError(`Source-edge sampler endpoints must match input`)}b(r,n,t-1,0,o),e=n}}return{sourcePositions:new Float64Array(f),positions:new Float64Array(p),segmentIndices:new Uint32Array(m),segmentFractions:new Float64Array(h)}}function sj(e){if(!e||e.coordinateFrame!==`projected`&&e.coordinateFrame!==`geocentric`)return null;let t=e.xUnit.metersPerUnit,n=e.yUnit.metersPerUnit,r=e.zUnit.metersPerUnit;return typeof t!=`number`||!Number.isFinite(t)||t<=0||typeof n!=`number`||!Number.isFinite(n)||n<=0||typeof r!=`number`||!Number.isFinite(r)||r<=0?null:[t,n,r]}var cj=`layout(std140) uniform bitmapUniforms {
  vec4 bounds;
  float coordinateConversion;
  float desaturate;
  vec3 tintColor;
  vec4 transparentColor;
} bitmap;
`,lj={name:`bitmap`,source:`
struct BitmapUniforms {
  bounds: vec4<f32>,
  coordinateConversion: f32,
  desaturate: f32,
  tintColor: vec3<f32>,
  transparentColor: vec4<f32>,
};

@group(0) @binding(auto) var<uniform> bitmap: BitmapUniforms;
@group(0) @binding(auto) var bitmapTexture: texture_2d<f32>;
@group(0) @binding(auto) var bitmapTextureSampler: sampler;
`,vs:cj,fs:cj,uniformTypes:{bounds:`vec4<f32>`,coordinateConversion:`f32`,desaturate:`f32`,tintColor:`vec3<f32>`,transparentColor:`vec4<f32>`}},uj=`struct Attributes {
  @location(0) positions: vec3<f32>,
  @location(1) positions64Low: vec3<f32>,
  @location(2) texCoords: vec2<f32>,
};

struct Varyings {
  @builtin(position) position: vec4<f32>,
  @location(0) vTexCoord: vec2<f32>,
  @location(1) vTexPos: vec2<f32>,
  @location(2) pickingColor: vec3<f32>,
};

// from degrees to Web Mercator
fn lnglat_to_mercator(lnglat: vec2<f32>) -> vec2<f32> {
  let x = lnglat.x;
  let y = clamp(lnglat.y, -89.9, 89.9);
  return vec2<f32>(
    radians(x) + PI,
    PI + log(tan(PI * 0.25 + radians(y) * 0.5))
  ) * WORLD_SCALE;
}

// from Web Mercator to degrees
fn mercator_to_lnglat(xy: vec2<f32>) -> vec2<f32> {
  let position = xy / WORLD_SCALE;
  return degrees(vec2<f32>(
    position.x - PI,
    atan(exp(position.y - PI)) * 2.0 - PI * 0.5
  ));
}

fn color_desaturate(colorValue: vec3<f32>) -> vec3<f32> {
  let luminance = (colorValue.r + colorValue.g + colorValue.b) * 0.333333333;
  return mix(colorValue, vec3<f32>(luminance), bitmap.desaturate);
}

fn color_tint(colorValue: vec3<f32>) -> vec3<f32> {
  return colorValue * bitmap.tintColor;
}

fn apply_opacity(colorValue: vec3<f32>, alpha: f32) -> vec4<f32> {
  if (bitmap.transparentColor.a == 0.0) {
    return vec4<f32>(colorValue, alpha);
  }
  let blendedAlpha = alpha + bitmap.transparentColor.a * (1.0 - alpha);
  let highLightRatio = alpha / blendedAlpha;
  let blendedRGB = mix(bitmap.transparentColor.rgb, colorValue, highLightRatio);
  return vec4<f32>(blendedRGB, blendedAlpha);
}

fn getUV(position: vec2<f32>) -> vec2<f32> {
  return vec2<f32>(
    (position.x - bitmap.bounds[0]) / (bitmap.bounds[2] - bitmap.bounds[0]),
    (position.y - bitmap.bounds[3]) / (bitmap.bounds[1] - bitmap.bounds[3])
  );
}

// Pack the top 12 bits of two normalized floats into three 8-bit values.
fn packUVsIntoRGB(uv: vec2<f32>) -> vec3<f32> {
  let uv8bit = floor(uv * 256.0);
  let uvFraction = fract(uv * 256.0);
  let uvFraction4bit = floor(uvFraction * 16.0);
  let fractions = uvFraction4bit.x + uvFraction4bit.y * 16.0;
  return vec3<f32>(uv8bit, fractions) / 255.0;
}

@vertex
fn vertexMain(attributes: Attributes) -> Varyings {
  var output: Varyings;
  geometry.worldPosition = attributes.positions;
  geometry.uv = attributes.texCoords;
  geometry.pickingColor = picking_getPickingColorFromIndex(0u);

  let projectedPosition = project_position_to_clipspace_and_commonspace(
    attributes.positions,
    attributes.positions64Low,
    vec3<f32>(0.0)
  );
  geometry.position = projectedPosition.commonPosition;
  output.position = projectedPosition.clipPosition;
  output.vTexCoord = attributes.texCoords;
  output.vTexPos = vec2<f32>(0.0);
  output.pickingColor = geometry.pickingColor;

  if (bitmap.coordinateConversion < -0.5) {
    output.vTexPos = geometry.position.xy + project.commonOrigin.xy;
  } else if (bitmap.coordinateConversion > 0.5) {
    output.vTexPos = geometry.worldPosition.xy;
  }

  DECKGL_FILTER_GL_POSITION(&output.position, geometry);

  return output;
}

@fragment
fn fragmentMain(input: Varyings) -> @location(0) vec4<f32> {
  var uv = input.vTexCoord;
  if (bitmap.coordinateConversion < -0.5) {
    uv = getUV(mercator_to_lnglat(input.vTexPos));
  } else if (bitmap.coordinateConversion > 0.5) {
    uv = getUV(lnglat_to_mercator(input.vTexPos));
  }

  let bitmapColor = textureSample(bitmapTexture, bitmapTextureSampler, uv);
  var fragColor = apply_opacity(
    color_tint(color_desaturate(bitmapColor.rgb)),
    bitmapColor.a * layer.opacity
  );

  geometry.uv = uv;

  fragmentGeometry.uv = geometry.uv;

  if (picking.isActive > 0.5) {
    var extensionColor = vec4<f32>(packUVsIntoRGB(uv), 1.0);
    DECKGL_FILTER_COLOR(&extensionColor, fragmentGeometry);
    // Color filters may discard, but must not alter the picking payload.
    return picking_getFragmentOutput(packUVsIntoRGB(uv), input.position);
  }

  if (picking.isHighlightActive > 0.5) {
    let highlightedObjectColor = picking_normalizeColor(picking.highlightedObjectColor);
    if (picking_isColorZero(abs(input.pickingColor - highlightedObjectColor))) {
      let highLightAlpha = picking.highlightColor.a;
      let blendedAlpha = highLightAlpha + fragColor.a * (1.0 - highLightAlpha);
      if (blendedAlpha > 0.0) {
        let highLightRatio = highLightAlpha / blendedAlpha;
        fragColor = vec4<f32>(
          mix(fragColor.rgb, picking.highlightColor.rgb, highLightRatio),
          blendedAlpha
        );
      } else {
        fragColor = vec4<f32>(fragColor.rgb, 0.0);
      }
    }
  }

  DECKGL_FILTER_COLOR(&fragColor, fragmentGeometry);
  return deckgl_premultiplied_alpha(fragColor);
}
`,dj=`#version 300 es
#define SHADER_NAME bitmap-layer-vertex-shader

in vec2 texCoords;
in vec3 positions;
in vec3 positions64Low;

out vec2 vTexCoord;
out vec2 vTexPos;

const vec3 pickingColor = vec3(1.0, 0.0, 0.0);

void main(void) {
  geometry.worldPosition = positions;
  geometry.uv = texCoords;
  geometry.pickingColor = pickingColor;

  gl_Position = project_position_to_clipspace(positions, positions64Low, vec3(0.0), geometry.position);
  DECKGL_FILTER_GL_POSITION(gl_Position, geometry);

  vTexCoord = texCoords;

  if (bitmap.coordinateConversion < -0.5) {
    vTexPos = geometry.position.xy + project.commonOrigin.xy;
  } else if (bitmap.coordinateConversion > 0.5) {
    vTexPos = geometry.worldPosition.xy;
  }

  vec4 color = vec4(0.0);
  DECKGL_FILTER_COLOR(color, geometry);
}
`,fj=`#version 300 es
#define SHADER_NAME bitmap-layer-fragment-shader

#ifdef GL_ES
precision highp float;
#endif

uniform sampler2D bitmapTexture;

in vec2 vTexCoord;
in vec2 vTexPos;

out vec4 fragColor;

/* projection utils */
const float TILE_SIZE = 512.0;
const float PI = 3.1415926536;
const float WORLD_SCALE = TILE_SIZE / PI / 2.0;

// from degrees to Web Mercator
vec2 lnglat_to_mercator(vec2 lnglat) {
  float x = lnglat.x;
  float y = clamp(lnglat.y, -89.9, 89.9);
  return vec2(
    radians(x) + PI,
    PI + log(tan(PI * 0.25 + radians(y) * 0.5))
  ) * WORLD_SCALE;
}

// from Web Mercator to degrees
vec2 mercator_to_lnglat(vec2 xy) {
  xy /= WORLD_SCALE;
  return degrees(vec2(
    xy.x - PI,
    atan(exp(xy.y - PI)) * 2.0 - PI * 0.5
  ));
}
/* End projection utils */

// apply desaturation
vec3 color_desaturate(vec3 color) {
  float luminance = (color.r + color.g + color.b) * 0.333333333;
  return mix(color, vec3(luminance), bitmap.desaturate);
}

// apply tint
vec3 color_tint(vec3 color) {
  return color * bitmap.tintColor;
}

// blend with background color
vec4 apply_opacity(vec3 color, float alpha) {
  if (bitmap.transparentColor.a == 0.0) {
    return vec4(color, alpha);
  }
  float blendedAlpha = alpha + bitmap.transparentColor.a * (1.0 - alpha);
  float highLightRatio = alpha / blendedAlpha;
  vec3 blendedRGB = mix(bitmap.transparentColor.rgb, color, highLightRatio);
  return vec4(blendedRGB, blendedAlpha);
}

vec2 getUV(vec2 pos) {
  return vec2(
    (pos.x - bitmap.bounds[0]) / (bitmap.bounds[2] - bitmap.bounds[0]),
    (pos.y - bitmap.bounds[3]) / (bitmap.bounds[1] - bitmap.bounds[3])
  );
}


vec3 packUVsIntoRGB(vec2 uv) {
  // Extract the top 8 bits. We want values to be truncated down so we can add a fraction
  vec2 uv8bit = floor(uv * 256.);

  // Calculate the normalized remainders of u and v parts that do not fit into 8 bits
  // Scale and clamp to 0-1 range
  vec2 uvFraction = fract(uv * 256.);
  vec2 uvFraction4bit = floor(uvFraction * 16.);

  // Remainder can be encoded in blue channel, encode as 4 bits for pixel coordinates
  float fractions = uvFraction4bit.x + uvFraction4bit.y * 16.;

  return vec3(uv8bit, fractions) / 255.;
}


void main(void) {
  vec2 uv = vTexCoord;
  if (bitmap.coordinateConversion < -0.5) {
    vec2 lnglat = mercator_to_lnglat(vTexPos);
    uv = getUV(lnglat);
  } else if (bitmap.coordinateConversion > 0.5) {
    vec2 commonPos = lnglat_to_mercator(vTexPos);
    uv = getUV(commonPos);
  }
  vec4 bitmapColor = texture(bitmapTexture, uv);

  fragColor = apply_opacity(color_tint(color_desaturate(bitmapColor.rgb)), bitmapColor.a * layer.opacity);

  geometry.uv = uv;
  DECKGL_FILTER_COLOR(fragColor, geometry);

  if (bool(picking.isActive) && !bool(picking.isAttribute)) {
    // Since instance information is not used, we can use picking color for pixel index
    fragColor.rgb = packUVsIntoRGB(uv);
  }
}
`,pj=[255,255,255],mj=[0,0,0,0],hj={imageMapping:{type:`object`,value:null,compare:-1},positions:{type:`object`,value:null,compare:!1},texCoords:{type:`object`,value:null,compare:!1},indices:{type:`object`,value:null,compare:!1},image:{type:`image`,value:null,async:!0},bounds:{type:`array`,value:[1,0,0,1],compare:!0},_imageCoordinateSystem:`default`,_projectionTolerance:{type:`number`,value:0,min:0},desaturate:{type:`number`,min:0,max:1,value:0},transparentColor:{type:`color`,value:mj},tintColor:{type:`color`,value:pj},textureParameters:{type:`object`,ignore:!0,value:null}},gj=class extends ak{getShaders(){return super.getShaders({vs:dj,fs:fj,source:uj,modules:[C0,u6,g6,lj]})}getNumInstances(){return this.state?.typedMesh?.getVertexCount()??super.getNumInstances()}get isLoaded(){return!this.state?.typedMesh?.loading&&super.isLoaded}getBounds(){if(!this.state?.typedMesh)return super.getBounds();if(this.state.typedMesh.bounds)return this.state.typedMesh.bounds;let{bounds:e}=this.props;return _j(e)?[[Math.min(e[0],e[2]),Math.min(e[1],e[3]),0],[Math.max(e[0],e[2]),Math.max(e[1],e[3]),0]]:[0,1].map(t=>[0,1,2].map(n=>Math[t?`max`:`min`](...e.map(e=>e[n]||0))))}finalizeState(e){super.finalizeState(e),this.state.typedMesh?.destroy()}initializeState(){this.initializeMeshAttributes()}initializeMeshAttributes(){this.getAttributeManager().add({indices:{size:1,isIndexed:!0,update:e=>e.value=this.state.mesh.indices,noAlloc:!0},positions:{size:3,type:`float64`,fp64:this.use64bitPositions(),...this.usePositionTransforms(),update:function(e){let{positions:t,projectedPositions:n}=this.state.mesh;if(n){e.value=n;return}let{transform:r}=e.settings;if(!r){e.value=t;return}let i=new Float64Array(t.length);for(let e=0;e<t.length;e+=3)i.set(r.call(this,t.subarray(e,e+3)),e);e.value=i},noAlloc:!0},texCoords:{size:2,update:e=>e.value=this.state.mesh.texCoords,noAlloc:!0}})}updateState(e){var t=this.props;if(t.positions||t.texCoords||t.indices||t.imageMapping){if(this.props._projectionTolerance)throw Error(`_projectionTolerance is not supported with bitmap mesh inputs`);this.updateMeshState(e);return}let{props:n,oldProps:r,changeFlags:i}=e,a=!!this.state.typedMesh;a&&(this.state.model?.destroy(),this.state.typedMesh.destroy(),this.state.typedMesh=void 0,this.initializeMeshAttributes());let o=this.getAttributeManager();(a||i.extensionsChanged)&&(this.state.model?.destroy(),this.state.model=this._getModel(),o.invalidateAll());let s=this.getSubdivisionStep();if(a||n.bounds!==r.bounds||i.projectionChanged||this.state.subdivisionStep!==s||n._projectionTolerance!==r._projectionTolerance||this.state.preproject&&(!j(n.modelMatrix,r.modelMatrix,1)||!j(n.coordinateOrigin,r.coordinateOrigin,1))){let e=this.state.mesh,t=this._createMesh();this.state.model.setVertexCount(t.vertexCount);for(let n in t)e&&e[n]!==t[n]&&o.invalidate(n);this.setState({mesh:t,subdivisionStep:s,...this._getCoordinateUniforms()})}else n._imageCoordinateSystem!==r._imageCoordinateSystem&&this.setState(this._getCoordinateUniforms())}updateMeshState({props:e,oldProps:t,changeFlags:n}){let r=!this.state.typedMesh,i=this.getSubdivisionStep();if(r&&(this.getAttributeManager().remove([`indices`,`positions`,`texCoords`]),this.state.typedMesh=new sA(this.context.device)),(r||n.extensionsChanged)&&(this.state.model?.destroy(),this.state.model=new SE(this.context.device,{...this.getShaders(),id:this.props.id,topology:`triangle-list`,isInstanced:!1,inferDrawCount:`no`,vertexCount:0}),this.state.typedMesh.bind(this.state.model),this.getAttributeManager().invalidateAll()),r||this.state.subdivisionStep!==i||n.projectionChanged||(this.state.preproject||e.imageMapping&&!e.imageMapping.positionCRS)&&(!j(e.modelMatrix,t.modelMatrix,1)||!j(e.coordinateOrigin,t.coordinateOrigin,1))||e.positions!==t.positions||e.texCoords!==t.texCoords||!j(e.imageMapping,t.imageMapping,-1)||e.imageMapping&&!e.positions&&!j(e.bounds,t.bounds,-1)||e.indices!==t.indices){this.setState({subdivisionStep:i});let{imageMapping:t}=e;this.state.typedMesh.update(t&&!t.positionCRS?{...e,imageMapping:{...t,positionCRS:this.getMappingPositionCRS()}}:e,{transform:this.usePositionTransforms().transform?.bind(this),fp64:this.use64bitPositions(),resolution:i},()=>{this.state.typedMesh.bind(this.state.model),this.getAttributeManager().invalidateAll(),this.setState({coordinateConversion:0,bounds:[0,0,0,0]}),this.setNeedsUpdate()},e=>this.raiseError(e,`preparing bitmap mesh`))}}getMappingPositionCRS(){let{coordinateSystem:e,coordinateOrigin:t,modelMatrix:n}=this.props,r=this.internalState?.sourceCrs;if(!(!r||n||t?.some(e=>e!==0)||typeof e==`string`&&e.toLowerCase().endsWith(`-offsets`)))return r.signature===`WGS84`?`EPSG:4326`:e===`globe`?r.signature:e}getPickingInfo(e){let{image:t}=this.props,n=e.info;if(!n.color||!t)return n.bitmap=null,n;let{width:r,height:i}=t;n.index=0;let a=function(e){let[t,n,r]=e,i=(r&240)/256;return[(t+(r&15)/16)/256,(n+i)/256]}(n.color);return n.bitmap={size:{width:r,height:i},uv:a,pixel:[Math.floor(a[0]*r),Math.floor(a[1]*i)]},n}disablePickingIndex(){this.setState({disablePicking:!0})}restorePickingColors(){this.setState({disablePicking:!1})}_updateAutoHighlight(e){super._updateAutoHighlight({...e,color:this.encodePickingColor(0)})}_createMesh(){let{bounds:e}=this.props,t=e;_j(e)&&(t=[[e[0],e[1]],[e[0],e[3]],[e[2],e[3]],[e[2],e[1]]]);let n=this.props._projectionTolerance,r=this.usePositionTransforms().transform?.bind(this);if(n&&!r)throw Error(`_projectionTolerance requires a preprojecting viewport`);let i=n?sj(this.state.packedCrs):null;if(n&&!i)throw Error(`_projectionTolerance requires projected coordinates with linear units`);return s(t,this.getSubdivisionStep(),n?{transform:r,tolerance:n,scale:i}:void 0)}_getModel(){let e=this.context.device.type===`webgpu`?this.getAttributeManager().getBufferLayouts({isInstanced:!1}).filter(e=>e.name!==`indices`):this.getAttributeManager().getBufferLayouts();return new SE(this.context.device,{...this.getShaders(),id:this.props.id,bufferLayout:e,topology:`triangle-list`,isInstanced:!1})}getUniformTransitionValue(e,t){return e===`tintColor`?this.decodeTintColor(t):e===`transparentColor`?this.decodeTransparentColor(t):super.getUniformTransitionValue(e,t)}decodeTintColor(e){return vf(e,!this.usesNormalizedColors()||e===pj)}decodeTransparentColor(e){return yf(e,!this.usesNormalizedColors()||e===mj)}draw(e){let{shaderModuleProps:t}=e,{model:n,coordinateConversion:r,bounds:i,disablePicking:a}=this.state,{image:o,desaturate:s,transparentColor:c,tintColor:l}=this.props;if(!(t.picking.isActive&&a)&&o&&n){let t={bitmapTexture:o,bounds:i,coordinateConversion:r,desaturate:s,tintColor:this.isUniformTransitionValue(`tintColor`)?l:this.decodeTintColor(l),transparentColor:this.isUniformTransitionValue(`transparentColor`)?c:this.decodeTransparentColor(c)};n.shaderInputs.setProps({bitmap:t}),n.draw(this.context.renderPass,this.getModelDrawOptions(n,e))}}_getCoordinateUniforms(){let{_imageCoordinateSystem:e}=this.props;if(!this.state.preproject&&e!=="default"){let{bounds:t}=this.props;if(!_j(t))throw Error(`_imageCoordinateSystem only supports rectangular bounds`);let n=this.context.viewport.isGeospatial&&this.context.viewport.crs?.signature!==`OSMTile512`?`lnglat`:`cartesian`;if((e=e===`lnglat`?`lnglat`:`cartesian`)==`lnglat`&&n===`cartesian`)return{coordinateConversion:-1,bounds:t};if(e===`cartesian`&&n===`lnglat`){let e=hv([t[0],t[1]]),n=hv([t[2],t[3]]);return{coordinateConversion:1,bounds:[e[0],e[1],n[0],n[1]]}}}return{coordinateConversion:0,bounds:[0,0,0,0]}}};gj.layerName=`BitmapLayer`,gj.defaultProps=hj;function _j(e){return Number.isFinite(e[0])}var vj=`layout(std140) uniform scatterplotUniforms {
  float radiusScale;
  float radiusMinPixels;
  float radiusMaxPixels;
  float lineWidthScale;
  float lineWidthMinPixels;
  float lineWidthMaxPixels;
  float stroked;
  float filled;
  bool antialiasing;
  bool billboard;
  highp int radiusUnits;
  highp int lineWidthUnits;
  highp uint rowIndexOffset;
} scatterplot;
`,yj={name:`scatterplot`,vs:vj,fs:vj,source:``,uniformTypes:{radiusScale:`f32`,radiusMinPixels:`f32`,radiusMaxPixels:`f32`,lineWidthScale:`f32`,lineWidthMinPixels:`f32`,lineWidthMaxPixels:`f32`,stroked:`f32`,filled:`f32`,antialiasing:`i32`,billboard:`i32`,radiusUnits:`i32`,lineWidthUnits:`i32`,rowIndexOffset:`u32`}},bj=`#version 300 es
#define SHADER_NAME scatterplot-layer-vertex-shader
in vec3 positions;
in vec3 instancePositions;
in vec3 instancePositions64Low;
in float instanceRadius;
in float instanceLineWidths;
in vec4 instanceFillColors;
in vec4 instanceLineColors;
#ifdef USE_ROW_INDEXES
in float rowIndexes;
#endif
in vec2 instancePixelOffset;
out vec4 vFillColor;
out vec4 vLineColor;
out vec2 unitPosition;
out float innerUnitRadius;
out float outerRadiusPixels;
void main(void) {
geometry.worldPosition = instancePositions;
outerRadiusPixels = clamp(
project_size_to_pixel(scatterplot.radiusScale * instanceRadius, scatterplot.radiusUnits),
scatterplot.radiusMinPixels, scatterplot.radiusMaxPixels
);
float lineWidthPixels = clamp(
project_size_to_pixel(scatterplot.lineWidthScale * instanceLineWidths, scatterplot.lineWidthUnits),
scatterplot.lineWidthMinPixels, scatterplot.lineWidthMaxPixels
);
outerRadiusPixels += scatterplot.stroked * lineWidthPixels / 2.0;
float edgePadding = scatterplot.antialiasing ? (outerRadiusPixels + SMOOTH_EDGE_RADIUS) / outerRadiusPixels : 1.0;
unitPosition = edgePadding * positions.xy;
geometry.uv = unitPosition;
#ifdef USE_ROW_INDEXES
geometry.pickingColor = picking_getPickingColorFromIndex(rowIndexes);
#else
geometry.pickingColor = picking_getPickingColorFromIndex(uint(gl_InstanceID) + scatterplot.rowIndexOffset);
#endif
innerUnitRadius = 1.0 - scatterplot.stroked * lineWidthPixels / outerRadiusPixels;
if (scatterplot.billboard) {
gl_Position = project_position_to_clipspace(instancePositions, instancePositions64Low, vec3(0.0), geometry.position);
gl_Position = project_globe_billboard_clipspace(gl_Position, geometry.position.xyz);
DECKGL_FILTER_GL_POSITION(gl_Position, geometry);
vec3 offset = edgePadding * positions * outerRadiusPixels;
offset.xy += instancePixelOffset;
DECKGL_FILTER_SIZE(offset, geometry);
gl_Position.xy += project_pixel_size_to_clipspace(offset.xy);
if (project_globe_is_occluded(geometry.position.xyz)) {
gl_Position = vec4(0.0, 0.0, 2.0, 1.0);
}
} else {
vec3 offset = edgePadding * positions * project_pixel_size(outerRadiusPixels);
offset.xy += project_pixel_size(instancePixelOffset);
DECKGL_FILTER_SIZE(offset, geometry);
gl_Position = project_position_to_clipspace(instancePositions, instancePositions64Low, offset, geometry.position);
DECKGL_FILTER_GL_POSITION(gl_Position, geometry);
}
vFillColor = vec4(instanceFillColors.rgb, instanceFillColors.a * layer.opacity);
DECKGL_FILTER_COLOR(vFillColor, geometry);
vLineColor = vec4(instanceLineColors.rgb, instanceLineColors.a * layer.opacity);
DECKGL_FILTER_COLOR(vLineColor, geometry);
}
`,xj=`#version 300 es
#define SHADER_NAME scatterplot-layer-fragment-shader
precision highp float;
in vec4 vFillColor;
in vec4 vLineColor;
in vec2 unitPosition;
in float innerUnitRadius;
in float outerRadiusPixels;
out vec4 fragColor;
void main(void) {
geometry.uv = unitPosition;
float distToCenter = length(unitPosition) * outerRadiusPixels;
float inCircle = scatterplot.antialiasing ?
smoothedge(distToCenter, outerRadiusPixels) :
step(distToCenter, outerRadiusPixels);
if (inCircle == 0.0) {
discard;
}
if (scatterplot.stroked > 0.5) {
float isLine = scatterplot.antialiasing ?
smoothedge(innerUnitRadius * outerRadiusPixels, distToCenter) :
step(innerUnitRadius * outerRadiusPixels, distToCenter);
if (scatterplot.filled > 0.5) {
fragColor = mix(vFillColor, vLineColor, isLine);
} else {
if (isLine == 0.0) {
discard;
}
fragColor = vec4(vLineColor.rgb, vLineColor.a * isLine);
}
} else if (scatterplot.filled < 0.5) {
discard;
} else {
fragColor = vFillColor;
}
fragColor.a *= inCircle;
DECKGL_FILTER_COLOR(fragColor, geometry);
}
`,Sj=`// Main shaders

struct ScatterplotUniforms {
  radiusScale: f32,
  radiusMinPixels: f32,
  radiusMaxPixels: f32,
  lineWidthScale: f32,
  lineWidthMinPixels: f32,
  lineWidthMaxPixels: f32,
  stroked: f32,
  filled: f32,
  antialiasing: i32,
  billboard: i32,
  radiusUnits: i32,
  lineWidthUnits: i32,
  rowIndexOffset: u32,
};

@group(0) @binding(0) var<uniform> scatterplot: ScatterplotUniforms;

struct Attributes {
  @builtin(instance_index) instanceIndex : u32,
  @builtin(vertex_index) vertexIndex : u32,
  @location(0) positions: vec3<f32>,
  @location(1) instancePositions: vec3<f32>,
  @location(2) instancePositions64Low: vec3<f32>,
  @location(3) instanceRadius: f32,
  @location(4) instanceLineWidths: f32,
  @location(5) instanceFillColors: vec4<f32>,
  @location(6) instanceLineColors: vec4<f32>,
  @location(7) instancePixelOffset: vec2<f32>,
  PICKING_COLOR_ATTRIBUTE
};

struct Varyings {
  @builtin(position) position: vec4<f32>,
  @location(0) vFillColor: vec4<f32>,
  @location(1) vLineColor: vec4<f32>,
  @location(2) unitPosition: vec2<f32>,
  @location(3) innerUnitRadius: f32,
  @location(4) outerRadiusPixels: f32,
  @location(5) pickingColor: vec3<f32>,
};

@vertex
fn vertexMain(attributes: Attributes) -> Varyings {
  var varyings: Varyings;

  // Draw an inline geometry constant array clip space triangle to verify that rendering works.
  // var positions = array<vec2<f32>, 3>(vec2(0.0, 0.5), vec2(-0.5, -0.5), vec2(0.5, -0.5));
  // if (attributes.instanceIndex == 0) {
  //   varyings.position = vec4<f32>(positions[attributes.vertexIndex], 0.0, 1.0);
  //   return varyings;
  // }

  geometry.worldPosition = attributes.instancePositions;

  // Multiply out radius and clamp to limits
  varyings.outerRadiusPixels = clamp(
    project_unit_size_to_pixel(scatterplot.radiusScale * attributes.instanceRadius, scatterplot.radiusUnits),
    scatterplot.radiusMinPixels, scatterplot.radiusMaxPixels
  );

  // Multiply out line width and clamp to limits
  let lineWidthPixels = clamp(
    project_unit_size_to_pixel(scatterplot.lineWidthScale * attributes.instanceLineWidths, scatterplot.lineWidthUnits),
    scatterplot.lineWidthMinPixels, scatterplot.lineWidthMaxPixels
  );

  // outer radius needs to offset by half stroke width
  varyings.outerRadiusPixels += scatterplot.stroked * lineWidthPixels / 2.0;
  // Expand geometry to accommodate edge smoothing
  // WGSL selects the second value when the condition is true, so keep the antialiased path second.
  let edgePadding = select(
    1.0,
    (varyings.outerRadiusPixels + SMOOTH_EDGE_RADIUS) / varyings.outerRadiusPixels,
    scatterplot.antialiasing != 0
  );

  // position on the containing square in [-1, 1] space
  varyings.unitPosition = edgePadding * attributes.positions.xy;
  geometry.uv = varyings.unitPosition;
  geometry.pickingColor = PICKING_COLOR_VALUE;

  varyings.innerUnitRadius = 1.0 - scatterplot.stroked * lineWidthPixels / varyings.outerRadiusPixels;

  if (scatterplot.billboard != 0) {
    let projectedPosition = project_position_to_clipspace_and_commonspace(
      attributes.instancePositions,
      attributes.instancePositions64Low,
      vec3<f32>(0.0)
    );
    geometry.position = projectedPosition.commonPosition;
    varyings.position = project_globe_billboard_clipspace(projectedPosition.clipPosition, geometry.position.xyz);
    // DECKGL_FILTER_GL_POSITION(varyings.position, geometry);
    var offset = edgePadding * attributes.positions * varyings.outerRadiusPixels;
    offset = vec3<f32>(offset.xy + attributes.instancePixelOffset, offset.z);
    DECKGL_FILTER_SIZE(&offset, geometry);
    let clipPixels = project_pixel_size_to_clipspace(offset.xy);
    varyings.position = vec4<f32>(varyings.position.x + clipPixels.x, varyings.position.y + clipPixels.y, varyings.position.z, varyings.position.w);
    geometry.position = vec4<f32>(
      geometry.position.xy + project_pixel_size_vec2(offset.xy),
      geometry.position.zw
    );
    // Hide points whose anchor is behind the globe; culling handles non-billboard points
    if (project_globe_is_occluded(projectedPosition.commonPosition.xyz)) {
      varyings.position = vec4<f32>(0.0, 0.0, 2.0, 1.0);
    }
  } else {
    var offset = edgePadding * attributes.positions * project_pixel_size_float(varyings.outerRadiusPixels);
    offset = vec3<f32>(offset.xy + project_pixel_size_vec2(attributes.instancePixelOffset), offset.z);
    DECKGL_FILTER_SIZE(&offset, geometry);
    let projectedPosition = project_position_to_clipspace_and_commonspace(
      attributes.instancePositions,
      attributes.instancePositions64Low,
      offset
    );
    geometry.position = projectedPosition.commonPosition;
    varyings.position = projectedPosition.clipPosition;
    // DECKGL_FILTER_GL_POSITION(varyings.position, geometry);
  }


  // Apply opacity to instance color, or return instance picking color
  varyings.vFillColor = vec4<f32>(attributes.instanceFillColors.rgb, attributes.instanceFillColors.a * layer.opacity);
  // DECKGL_FILTER_COLOR(varyings.vFillColor, geometry);
  varyings.vLineColor = vec4<f32>(attributes.instanceLineColors.rgb, attributes.instanceLineColors.a * layer.opacity);
  // DECKGL_FILTER_COLOR(varyings.vLineColor, geometry);
  varyings.pickingColor = geometry.pickingColor;

  DECKGL_FILTER_GL_POSITION(&varyings.position, geometry);

  return varyings;
}

@fragment
fn fragmentMain(varyings: Varyings) -> @location(0) vec4<f32> {
  fragmentGeometry.uv = varyings.unitPosition;

  let distToCenter = length(varyings.unitPosition) * varyings.outerRadiusPixels;
  let inCircle = select(
    step(distToCenter, varyings.outerRadiusPixels),
    smoothedge(distToCenter, varyings.outerRadiusPixels),
    scatterplot.antialiasing != 0
  );

  if (inCircle == 0.0) {
    discard;
  }

  var fragColor: vec4<f32>;

  if (scatterplot.stroked != 0) {
    let isLine = select(
      step(varyings.innerUnitRadius * varyings.outerRadiusPixels, distToCenter),
      smoothedge(varyings.innerUnitRadius * varyings.outerRadiusPixels, distToCenter),
      scatterplot.antialiasing != 0
    );

    if (scatterplot.filled > 0.5) {
      fragColor = mix(varyings.vFillColor, varyings.vLineColor, isLine);
    } else {
      if (isLine == 0.0) {
        discard;
      }
      fragColor = vec4<f32>(varyings.vLineColor.rgb, varyings.vLineColor.a * isLine);
    }
  } else if (scatterplot.filled < 0.5) {
    discard;
  } else {
    fragColor = varyings.vFillColor;
  }

  fragColor.a *= inCircle;


  if (picking.isActive > 0.5) {
    if (!picking_isColorValid(varyings.pickingColor)) {
      discard;
    }
    var extensionColor = fragColor;
    DECKGL_FILTER_COLOR(&extensionColor, fragmentGeometry);
    // Color filters may discard, but must not alter the picking payload.
    return picking_getFragmentOutput(varyings.pickingColor, varyings.position);
  }

  DECKGL_FILTER_COLOR(&fragColor, fragmentGeometry);

  if (picking.isHighlightActive > 0.5) {
    let highlightedObjectColor = picking_normalizeColor(picking.highlightedObjectColor);
    if (picking_isColorZero(abs(varyings.pickingColor - highlightedObjectColor))) {
      let highLightAlpha = picking.highlightColor.a;
      let blendedAlpha = highLightAlpha + fragColor.a * (1.0 - highLightAlpha);
      if (blendedAlpha > 0.0) {
        let highLightRatio = highLightAlpha / blendedAlpha;
        fragColor = vec4<f32>(
          mix(fragColor.rgb, picking.highlightColor.rgb, highLightRatio),
          blendedAlpha
        );
      } else {
        fragColor = vec4<f32>(fragColor.rgb, 0.0);
      }
    }
  }

  // Apply premultiplied alpha as required by transparent canvas
  fragColor = deckgl_premultiplied_alpha(fragColor);
  return fragColor;
  // return vec4<f32>(0, 0, 1, 1);
}
`;function Cj(e,t=!1){return(t?Sj.replace(`@location(0) positions: vec3<f32>,`,``).replace(`  var varyings: Varyings;`,`  var varyings: Varyings;
  let quadPositions = array<vec3<f32>, 4>(vec3<f32>(-1.0, -1.0, 0.0), vec3<f32>(1.0, -1.0, 0.0), vec3<f32>(-1.0, 1.0, 0.0), vec3<f32>(1.0, 1.0, 0.0));
  let quadPosition = quadPositions[attributes.vertexIndex];`).replaceAll(`attributes.positions`,`quadPosition`):Sj).replace(`PICKING_COLOR_ATTRIBUTE`,e?`@location(8) rowIndexes: u32,`:``).replace(`PICKING_COLOR_VALUE`,e?`picking_getPickingColorFromIndex(attributes.rowIndexes)`:`picking_getPickingColorFromIndex(attributes.instanceIndex + scatterplot.rowIndexOffset)`)}var wj=[0,0,0,255],Tj={positions:{attribute:`instancePositions`,accessor:`getPosition`,arrowAccessor:!0,semantic:`position`,size:3},radii:{attribute:`instanceRadius`,accessor:`getRadius`,arrowAccessor:!0,semantic:`scalar`,size:1,defaultValue:1},fillColors:{attribute:`instanceFillColors`,accessor:`getFillColor`,arrowAccessor:!0,semantic:`color`,defaultColor:wj,size:4},lineColors:{attribute:`instanceLineColors`,accessor:`getLineColor`,arrowAccessor:!0,semantic:`color`,defaultColor:wj,size:4},lineWidths:{attribute:`instanceLineWidths`,accessor:`getLineWidth`,arrowAccessor:!0,semantic:`scalar`,size:1,defaultValue:1},pixelOffsets:{attribute:`instancePixelOffset`,accessor:`getPixelOffset`,semantic:`vector`,size:2,prop:!1}};function Ej(e){return Object.keys(xE(e,Tj)).length>0}var eM=class extends pk{constructor(e){super(e,Tj,`Scatterplot`,!0)}},tM={size:1,type:`uint32`,noAlloc:!0},nM=e=>e.position,rM={radiusUnits:`meters`,radiusScale:{type:`number`,min:0,value:1},radiusMinPixels:{type:`number`,min:0,value:0},radiusMaxPixels:{type:`number`,min:0,value:2**53-1},lineWidthUnits:`meters`,lineWidthScale:{type:`number`,min:0,value:1},lineWidthMinPixels:{type:`number`,min:0,value:0},lineWidthMaxPixels:{type:`number`,min:0,value:2**53-1},stroked:!1,filled:!0,billboard:!1,antialiasing:!0,getPosition:{type:`accessor`,arrow:!0,arrowWithExtensions:`row`,constantTypes:[`array`],value:nM},getRadius:{type:`accessor`,arrow:!0,arrowWithExtensions:`row`,value:1},getFillColor:{type:`accessor`,arrow:!0,arrowWithExtensions:`row-color`,value:wj},getLineColor:{type:`accessor`,arrow:!0,arrowWithExtensions:`row-color`,value:wj},getLineWidth:{type:`accessor`,arrow:!0,arrowWithExtensions:`row`,value:1},getPixelOffset:{type:`accessor`,value:[0,0]},positions:{type:`object`,value:null,optional:!0},radii:{type:`object`,value:null,optional:!0},fillColors:{type:`object`,value:null,optional:!0},lineColors:{type:`object`,value:null,optional:!0},lineWidths:{type:`object`,value:null,optional:!0}},iM=class extends ak{getBounds(){return this.state?.columns?this.state.columns.getBounds():super.getBounds()}_getAttributeManager(){return Ej(this.props)?null:super._getAttributeManager()}getPickingInfo(e){let{info:t}=e;return!this.state.columns||t.index<0?super.getPickingInfo(e):(t.object=this.state.columns.getPickingObject(t.index),t)}getNumInstances(){return this.state?.columns&&!Number.isFinite(this.props.numInstances)?this.state.columns.length:super.getNumInstances()}get isLoaded(){return!this.state?.columns?.loading&&super.isLoaded}finalizeState(e){this.state.columns?.destroy(),super.finalizeState(e),this.state.geometry?.destroy()}getShaders(){let e=!!this.props.data?.attributes?.rowIndexes;return super.getShaders({vs:bj,fs:xj,source:Cj(e,this.context.device.type===`webgpu`&&Ej(this.props)),defines:e?{USE_ROW_INDEXES:!0}:{},modules:[u6,C0,g6,yj]})}initializeState(){if(Ej(this.props)){if(this.props.extensions.length)throw Error(`Scatterplot Arrow columns do not support extensions`)}else this.initializeAccessorAttributes()}initializeAccessorAttributes(){let e=this.props.data?.attributes?.rowIndexes?{rowIndexes:tM}:{};this.getAttributeManager().addInstanced({instancePositions:{size:3,type:`float64`,fp64:this.use64bitPositions(),transition:!0,accessor:`getPosition`,...this.usePositionTransforms()},instanceRadius:{size:1,transition:!0,accessor:`getRadius`,defaultValue:1,bufferGroup:`scatterplot-instance-data`},instanceFillColors:{size:this.props.colorFormat.length,transition:!0,type:`unorm8`,accessor:`getFillColor`,semanticType:`color`,defaultValue:wj,bufferGroup:`scatterplot-instance-data`},instanceLineColors:{size:this.props.colorFormat.length,transition:!0,type:`unorm8`,accessor:`getLineColor`,semanticType:`color`,defaultValue:wj,bufferGroup:`scatterplot-instance-data`},instanceLineWidths:{size:1,transition:!0,accessor:`getLineWidth`,defaultValue:1,bufferGroup:`scatterplot-instance-data`},instancePixelOffset:{size:2,transition:!0,accessor:`getPixelOffset`,bufferGroup:`scatterplot-instance-data`},...e})}updateState(e){if(Ej(this.props)){this.updateColumnState(e);return}this.restoreAccessorState(),super.updateState(e);let t=this.getAttributeManager(),n=!!this.props.data?.attributes?.rowIndexes,r=n!==!!t.attributes.rowIndexes;r&&(n?t.addInstanced({rowIndexes:tM}):t.remove([`rowIndexes`])),(e.changeFlags.extensionsChanged||r)&&(this.state.model?.destroy(),this.state.model=this._getModel(),t.invalidateAll())}restoreAccessorState(){if(this.state.columns){this.state.columns.destroy(),this.state.columns=void 0,this.internalState.attributeManager=super._getAttributeManager(),this.initializeAccessorAttributes();for(let e of this.props.extensions)e.initializeState.call(this,this.context,e);this.state.model?.destroy(),this.state.model=this._getModel()}}updateColumnState(e){if(this.props.extensions.length)throw Error(`Scatterplot Arrow columns do not support extensions`);let t=!this.state.columns;if(t){if(e.changeFlags.extensionsChanged)for(let t of e.oldProps.extensions??[])t.finalizeState.call(this,this.context,t);this.internalState.attributeManager?.finalize(),this.internalState.attributeManager=null,this.state.columns=new eM(this.context.device)}(t||e.changeFlags.extensionsChanged||!!e.props.data?.attributes?.rowIndexes!=!!e.oldProps.data?.attributes?.rowIndexes)&&(this.state.model?.destroy(),this.state.model=this._getModel()),this.state.columns.updateIfNeeded(e,{normalizedColors:this.usesNormalizedColors(),dataLoading:this.internalState.isAsyncPropLoading(`data`),changed:()=>{this.setState({}),this.setNeedsUpdate()},failed:e=>this.raiseError(e,`converting Arrow columns`),positionOptions:{transform:this.usePositionTransforms().transform?.bind(this),fp64:this.use64bitPositions(),requireRows:!this.props.positions&&this.props.getPosition===nM}})}draw(e){let{radiusUnits:t,radiusScale:n,radiusMinPixels:r,radiusMaxPixels:i,stroked:a,filled:o,billboard:s,antialiasing:c,lineWidthUnits:l,lineWidthScale:u,lineWidthMinPixels:d,lineWidthMaxPixels:f}=this.props,p={stroked:a,filled:o,billboard:s,antialiasing:c,radiusUnits:r6[t],radiusScale:n,radiusMinPixels:r,radiusMaxPixels:i,lineWidthUnits:r6[l],lineWidthScale:u,lineWidthMinPixels:d,lineWidthMaxPixels:f,rowIndexOffset:0},m=this.state.model;m&&(this.state.columns&&this.state.columns.hasRowIndexes!==!!this.props.data?.attributes?.rowIndexes||(m.shaderInputs.setProps({scatterplot:p}),this.state.columns?this.state.columns.draw(m,this.context.renderPass,e=>m.shaderInputs.setProps({scatterplot:{rowIndexOffset:e}}),this.getModelDrawOptions(m,e),this.getNumInstances()):m.draw(this.context.renderPass,this.getModelDrawOptions(m,e))))}_getModel(){let e=[-1,-1,0,1,-1,0,-1,1,0,1,1,0];this.state.geometry?.destroy(),this.state.geometry=void 0;let t=new Sm({topology:`triangle-strip`,attributes:{positions:{size:3,value:new Float32Array(e)}}}),n={...this.getShaders(),id:this.props.id,bufferLayout:this.state.columns?.getBufferLayouts(!!this.props.data?.attributes?.rowIndexes)??this.getAttributeManager().getBufferLayouts(),isInstanced:!0};if(this.state.columns){if(this.context.device.type===`webgpu`)return new m_(this.context.device,{...n,topology:`triangle-strip`,vertexCount:4,inferDrawCount:`instance`});let e=C_(this.context.device,t);return this.state.geometry=e,new m_(this.context.device,{...n,geometry:e,inferDrawCount:`instance`})}return new SE(this.context.device,{...n,geometry:t,enforceMatchingVectorLengths:!1,inferDrawCount:`no`})}};iM.defaultProps=rM,iM.layerName=`ScatterplotLayer`;var aM=[0,0,0,255],oM={positions:{attribute:`instancePositions`,accessor:`getPosition`,arrowAccessor:!0,semantic:`position`,allowPackedXY:!0,size:3},elevations:{attribute:`instanceElevations`,accessor:`getElevation`,arrowAccessor:!0,semantic:`scalar`,size:1,defaultValue:1e3},fillColors:{attribute:`instanceFillColors`,accessor:`getFillColor`,arrowAccessor:!0,semantic:`color`,defaultColor:aM,size:4},lineColors:{attribute:`instanceLineColors`,accessor:`getLineColor`,arrowAccessor:!0,semantic:`color`,defaultColor:aM,size:4},lineWidths:{attribute:`instanceStrokeWidths`,accessor:`getLineWidth`,arrowAccessor:!0,semantic:`scalar`,size:1,defaultValue:1}};function sM(e){return Object.keys(xE(e,oM)).length>0}var cM=class extends pk{constructor(e){super(e,oM,`Column`)}},lM=class extends Sm{constructor(e){let{indices:t,attributes:n}=function(e){let{radius:t,height:n=1,nradial:r=10}=e,{vertices:i}=e;i&&(M.assert(i.length>=r),i=i.flatMap(e=>[e[0],e[1]]),cA(i,`counter-clockwise`));let a=n>0,o=r+1,s=a?o*3+1:r,c=Math.PI*2/r,l=new Uint16Array(a?r*3*2:0),u=new Float32Array(s*3),d=new Float32Array(s*3),f=0;if(a){for(let e=0;e<o;e++){let a=e*c,o=e%r,s=Math.sin(a),l=Math.cos(a);for(let e=0;e<2;e++)u[f+0]=i?i[o*2]:l*t,u[f+1]=i?i[o*2+1]:s*t,u[f+2]=(.5-e)*n,d[f+0]=i?i[o*2]:l,d[f+1]=i?i[o*2+1]:s,f+=3}u[f+0]=u[f-3],u[f+1]=u[f-2],u[f+2]=u[f-1],f+=3}for(let e=+!a;e<o;e++){let a=Math.floor(e/2)*Math.sign(.5-e%2),o=a*c,s=(a+r)%r,l=Math.sin(o),p=Math.cos(o);u[f+0]=i?i[s*2]:p*t,u[f+1]=i?i[s*2+1]:l*t,u[f+2]=n/2,d[f+2]=1,f+=3}if(a){let e=0;for(let t=0;t<r;t++)l[e++]=t*2+0,l[e++]=t*2+2,l[e++]=t*2+0,l[e++]=t*2+1,l[e++]=t*2+1,l[e++]=t*2+3}return{indices:l,attributes:{POSITION:{size:3,value:u},NORMAL:{size:3,value:d}}}}(e);super({...e,topology:`line-list`,indices:t,attributes:n})}},uM=`layout(std140) uniform columnUniforms {
  float radius;
  float angle;
  vec2 offset;
  bool extruded;
  bool stroked;
  bool isStroke;
  float coverage;
  float elevationScale;
  float edgeDistance;
  float widthScale;
  float widthMinPixels;
  float widthMaxPixels;
  highp int radiusUnits;
  highp int widthUnits;
  highp uint rowIndexOffset;
} column;
`,dM={name:`column`,source:`struct ColumnUniforms {
  radius: f32,
  angle: f32,
  offset: vec2<f32>,
  extruded: i32,
  stroked: i32,
  isStroke: i32,
  coverage: f32,
  elevationScale: f32,
  edgeDistance: f32,
  widthScale: f32,
  widthMinPixels: f32,
  widthMaxPixels: f32,
  radiusUnits: i32,
  widthUnits: i32,
  rowIndexOffset: u32,
};

@group(0) @binding(auto) var<uniform> column: ColumnUniforms;
`,vs:uM,fs:uM,uniformTypes:{radius:`f32`,angle:`f32`,offset:`vec2<f32>`,extruded:`i32`,stroked:`i32`,isStroke:`i32`,coverage:`f32`,elevationScale:`f32`,edgeDistance:`f32`,widthScale:`f32`,widthMinPixels:`f32`,widthMaxPixels:`f32`,radiusUnits:`i32`,widthUnits:`i32`,rowIndexOffset:`u32`}},fM=`struct Attributes {
  @builtin(instance_index) instanceIndex: u32,
  @location(0) positions: vec3<f32>,
  @location(1) normals: vec3<f32>,
  @location(2) instancePositions: vec3<f32>,
  @location(3) instancePositions64Low: vec3<f32>,
  @location(4) instanceElevations: f32,
  @location(5) instanceFillColors: vec4<f32>,
  @location(6) instanceLineColors: vec4<f32>,
  @location(7) instanceStrokeWidths: f32,
};

fn getRotationMatrix(angle: f32) -> mat2x2<f32> {
  let s = sin(angle);
  let c = cos(angle);
  return mat2x2<f32>(
    vec2<f32>(c, s),
    vec2<f32>(-s, c)
  );
}

fn getOffset(
  positions: vec3<f32>,
  strokeOffsetRatio: f32,
  dotRadius: f32,
  rotationMatrix: mat2x2<f32>
) -> vec3<f32> {
  var offset = (rotationMatrix * positions.xy * strokeOffsetRatio + column.offset) * dotRadius;
  if (column.radiusUnits == UNIT_METERS) {
    offset = project_size_vec2(offset);
  } else if (column.radiusUnits == UNIT_PIXELS) {
    offset = project_pixel_size_vec2(offset);
  }
  return vec3<f32>(offset, 0.0);
}
`,pM=`  // Color filters may discard, but must not alter the picking payload.
  DECKGL_FILTER_COLOR(&fragColor, fragmentGeometry);

  if (picking.isActive > 0.5) {
    if (!picking_isColorValid(varyings.pickingColor)) {
      discard;
    }
    return picking_getFragmentOutput(varyings.pickingColor, varyings.position);
  }

  if (picking.isHighlightActive > 0.5) {
    let highlightedObjectColor = picking_normalizeColor(picking.highlightedObjectColor);
    if (picking_isColorZero(abs(varyings.pickingColor - highlightedObjectColor))) {
      let highlightAlpha = picking.highlightColor.a;
      let blendedAlpha = highlightAlpha + fragColor.a * (1.0 - highlightAlpha);
      if (blendedAlpha > 0.0) {
        let highlightRatio = highlightAlpha / blendedAlpha;
        fragColor = vec4<f32>(
          mix(fragColor.rgb, picking.highlightColor.rgb, highlightRatio),
          blendedAlpha
        );
      } else {
        fragColor = vec4<f32>(fragColor.rgb, 0.0);
      }
    }
  }

  return deckgl_premultiplied_alpha(fragColor);
`,mM=`${fM}

struct Varyings {
  @builtin(position) position: vec4<f32>,
  @location(0) color: vec4<f32>,
  @location(1) pickingColor: vec3<f32>,
};

@vertex
fn vertexMain(attributes: Attributes) -> Varyings {
  var varyings: Varyings;

  geometry.worldPosition = attributes.instancePositions;
  geometry.pickingColor = picking_getPickingColorFromIndex(attributes.instanceIndex + column.rowIndexOffset);
  varyings.pickingColor = geometry.pickingColor;

  let isStroke = column.isStroke != 0;
  let baseColor = select(attributes.instanceFillColors, attributes.instanceLineColors, isStroke);
  let rotationMatrix = getRotationMatrix(column.angle);

  var elevation = 0.0;
  var strokeOffsetRatio = 1.0;

  if (column.extruded != 0) {
    elevation =
      attributes.instanceElevations * (attributes.positions.z + 1.0) / 2.0 * column.elevationScale;
  } else if (column.stroked != 0) {
    let widthPixels = clamp(
      project_unit_size_to_pixel(attributes.instanceStrokeWidths * column.widthScale, column.widthUnits),
      column.widthMinPixels,
      column.widthMaxPixels
    ) / 2.0;
    let halfOffset =
      project_pixel_size_float(widthPixels) /
      project_size_float(column.edgeDistance * column.coverage * column.radius);
    if (isStroke) {
      strokeOffsetRatio -= sign(attributes.positions.z) * halfOffset;
    } else {
      strokeOffsetRatio -= halfOffset;
    }
  }

  let shouldRender = select(0.0, 1.0, baseColor.a > 0.0 && attributes.instanceElevations >= 0.0);
  let dotRadius = column.radius * column.coverage * shouldRender;
  let centroidPosition =
    vec3<f32>(
      attributes.instancePositions.xy,
      attributes.instancePositions.z + elevation
    );
  var offset = getOffset(attributes.positions, strokeOffsetRatio, dotRadius, rotationMatrix);
  DECKGL_FILTER_SIZE(&offset, geometry);
  let projected = project_position_to_clipspace_and_commonspace(
    centroidPosition,
    attributes.instancePositions64Low,
    offset
  );

  geometry.position = projected.commonPosition;
  geometry.normal = project_normal(vec3<f32>(rotationMatrix * attributes.normals.xy, attributes.normals.z));

  let lightColor = lighting_getLightColor2(
    baseColor.rgb,
    project.cameraPosition,
    geometry.position.xyz,
    geometry.normal
  );

  varyings.position = projected.clipPosition;
  varyings.color = vec4<f32>(
    select(baseColor.rgb, lightColor, column.extruded != 0 && !isStroke),
    baseColor.a * layer.opacity
  );

  DECKGL_FILTER_GL_POSITION(&varyings.position, geometry);

  return varyings;
}

@fragment
fn fragmentMain(varyings: Varyings) -> @location(0) vec4<f32> {
  geometry.uv = vec2<f32>(0.0);
  fragmentGeometry.uv = geometry.uv;
  var fragColor = varyings.color;

${pM}}
`,hM=`${fM}

struct Varyings {
  @builtin(position) position: vec4<f32>,
  @location(0) color: vec4<f32>,
  @location(1) cameraPosition: vec3<f32>,
  @location(2) positionCommonspace: vec4<f32>,
  @location(3) pickingColor: vec3<f32>,
};

@vertex
fn vertexMain(attributes: Attributes) -> Varyings {
  var varyings: Varyings;

  geometry.worldPosition = attributes.instancePositions;
  geometry.pickingColor = picking_getPickingColorFromIndex(attributes.instanceIndex + column.rowIndexOffset);
  varyings.pickingColor = geometry.pickingColor;

  let isStroke = column.isStroke != 0;
  let baseColor = select(attributes.instanceFillColors, attributes.instanceLineColors, isStroke);
  let rotationMatrix = getRotationMatrix(column.angle);

  var elevation = 0.0;
  var strokeOffsetRatio = 1.0;

  if (column.extruded != 0) {
    elevation =
      attributes.instanceElevations * (attributes.positions.z + 1.0) / 2.0 * column.elevationScale;
  } else if (column.stroked != 0) {
    let widthPixels = clamp(
      project_unit_size_to_pixel(attributes.instanceStrokeWidths * column.widthScale, column.widthUnits),
      column.widthMinPixels,
      column.widthMaxPixels
    ) / 2.0;
    let halfOffset =
      project_pixel_size_float(widthPixels) /
      project_size_float(column.edgeDistance * column.coverage * column.radius);
    if (isStroke) {
      strokeOffsetRatio -= sign(attributes.positions.z) * halfOffset;
    } else {
      strokeOffsetRatio -= halfOffset;
    }
  }

  let shouldRender = select(0.0, 1.0, baseColor.a > 0.0 && attributes.instanceElevations >= 0.0);
  let dotRadius = column.radius * column.coverage * shouldRender;
  let centroidPosition =
    vec3<f32>(
      attributes.instancePositions.xy,
      attributes.instancePositions.z + elevation
    );
  var offset = getOffset(attributes.positions, strokeOffsetRatio, dotRadius, rotationMatrix);
  DECKGL_FILTER_SIZE(&offset, geometry);
  let projected = project_position_to_clipspace_and_commonspace(
    centroidPosition,
    attributes.instancePositions64Low,
    offset
  );

  geometry.position = projected.commonPosition;
  geometry.normal = project_normal(vec3<f32>(rotationMatrix * attributes.normals.xy, attributes.normals.z));

  varyings.position = projected.clipPosition;
  varyings.color = vec4<f32>(baseColor.rgb, baseColor.a * layer.opacity);
  varyings.cameraPosition = project.cameraPosition;
  varyings.positionCommonspace = projected.commonPosition;

  DECKGL_FILTER_GL_POSITION(&varyings.position, geometry);

  return varyings;
}

@fragment
fn fragmentMain(varyings: Varyings) -> @location(0) vec4<f32> {
  geometry.uv = vec2<f32>(0.0);
  fragmentGeometry.uv = geometry.uv;

  var fragColor = varyings.color;
  if (column.extruded != 0 && column.isStroke == 0) {
    // WebGPU's screen-space Y axis reverses the derivative orientation used by GLSL flat shading.
    let normal = normalize(cross(dpdy(varyings.positionCommonspace.xyz), dpdx(varyings.positionCommonspace.xyz)));
    fragColor = vec4<f32>(
      lighting_getLightColor2(
        varyings.color.rgb,
        varyings.cameraPosition,
        varyings.positionCommonspace.xyz,
        normal
      ),
      varyings.color.a
    );
  }

${pM}}
`,gM=`#version 300 es
#define SHADER_NAME column-layer-vertex-shader
in vec3 positions;
in vec3 normals;
in vec3 instancePositions;
in float instanceElevations;
in vec3 instancePositions64Low;
in vec4 instanceFillColors;
in vec4 instanceLineColors;
in float instanceStrokeWidths;
out vec4 vColor;
#ifdef FLAT_SHADING
out vec3 cameraPosition;
out vec4 position_commonspace;
#endif
void main(void) {
geometry.worldPosition = instancePositions;
vec4 color = column.isStroke ? instanceLineColors : instanceFillColors;
mat2 rotationMatrix = mat2(cos(column.angle), sin(column.angle), -sin(column.angle), cos(column.angle));
float elevation = 0.0;
float strokeOffsetRatio = 1.0;
if (column.extruded) {
elevation = instanceElevations * (positions.z + 1.0) / 2.0 * column.elevationScale;
} else if (column.stroked) {
float widthPixels = clamp(
project_size_to_pixel(instanceStrokeWidths * column.widthScale, column.widthUnits),
column.widthMinPixels, column.widthMaxPixels) / 2.0;
float halfOffset = project_pixel_size(widthPixels) / project_size(column.edgeDistance * column.coverage * column.radius);
if (column.isStroke) {
strokeOffsetRatio -= sign(positions.z) * halfOffset;
} else {
strokeOffsetRatio -= halfOffset;
}
}
float shouldRender = float(color.a > 0.0 && instanceElevations >= 0.0);
float dotRadius = column.radius * column.coverage * shouldRender;
geometry.pickingColor = picking_getPickingColorFromIndex(uint(gl_InstanceID) + column.rowIndexOffset);
vec3 centroidPosition = vec3(instancePositions.xy, instancePositions.z + elevation);
vec3 centroidPosition64Low = instancePositions64Low;
vec2 offset = (rotationMatrix * positions.xy * strokeOffsetRatio + column.offset) * dotRadius;
if (column.radiusUnits == UNIT_METERS) {
offset = project_size(offset);
} else if (column.radiusUnits == UNIT_PIXELS) {
offset = project_pixel_size(offset);
}
vec3 pos = vec3(offset, 0.);
DECKGL_FILTER_SIZE(pos, geometry);
gl_Position = project_position_to_clipspace(centroidPosition, centroidPosition64Low, pos, geometry.position);
geometry.normal = project_normal(vec3(rotationMatrix * normals.xy, normals.z));
DECKGL_FILTER_GL_POSITION(gl_Position, geometry);
if (column.extruded && !column.isStroke) {
#ifdef FLAT_SHADING
cameraPosition = project.cameraPosition;
position_commonspace = geometry.position;
vColor = vec4(color.rgb, color.a * layer.opacity);
#else
vec3 lightColor = lighting_getLightColor(color.rgb, project.cameraPosition, geometry.position.xyz, geometry.normal);
vColor = vec4(lightColor, color.a * layer.opacity);
#endif
} else {
vColor = vec4(color.rgb, color.a * layer.opacity);
}
DECKGL_FILTER_COLOR(vColor, geometry);
}
`,_M=`#version 300 es
#define SHADER_NAME column-layer-fragment-shader
precision highp float;
out vec4 fragColor;
in vec4 vColor;
#ifdef FLAT_SHADING
in vec3 cameraPosition;
in vec4 position_commonspace;
#endif
void main(void) {
fragColor = vColor;
geometry.uv = vec2(0.);
#ifdef FLAT_SHADING
if (column.extruded && !column.isStroke && !bool(picking.isActive)) {
vec3 normal = normalize(cross(dFdx(position_commonspace.xyz), dFdy(position_commonspace.xyz)));
fragColor.rgb = lighting_getLightColor(vColor.rgb, cameraPosition, position_commonspace.xyz, normal);
}
#endif
DECKGL_FILTER_COLOR(fragColor, geometry);
}
`,vM=e=>e.position,yM={name:`geometry`,stepMode:`vertex`,byteStride:24,attributes:[{attribute:`positions`,format:`float32x3`,byteOffset:0},{attribute:`normals`,format:`float32x3`,byteOffset:12}]},bM={positions:{type:`object`,value:null,optional:!0},elevations:{type:`object`,value:null,optional:!0},fillColors:{type:`object`,value:null,optional:!0},lineColors:{type:`object`,value:null,optional:!0},lineWidths:{type:`object`,value:null,optional:!0},diskResolution:{type:`number`,min:4,value:20},vertices:null,radius:{type:`number`,min:0,value:1e3},angle:{type:`number`,value:0},offset:{type:`array`,value:[0,0]},coverage:{type:`number`,min:0,max:1,value:1},elevationScale:{type:`number`,min:0,value:1},radiusUnits:`meters`,lineWidthUnits:`meters`,lineWidthScale:1,lineWidthMinPixels:0,lineWidthMaxPixels:2**53-1,extruded:!0,wireframe:!1,filled:!0,stroked:!1,flatShading:!1,getPosition:{type:`accessor`,arrow:!0,constantTypes:[`array`],value:vM},getFillColor:{type:`accessor`,arrow:!0,value:aM},getLineColor:{type:`accessor`,arrow:!0,value:aM},getLineWidth:{type:`accessor`,arrow:!0,value:1},getElevation:{type:`accessor`,arrow:!0,value:1e3},material:!0},xM=class extends ak{getBounds(){return this.state?.columns?this.state.columns.getBounds():super.getBounds()}_getAttributeManager(){return sM(this.props)?null:super._getAttributeManager()}getNumInstances(){return this.state?.columns&&!Number.isFinite(this.props.numInstances)?this.state.columns.length:super.getNumInstances()}get isLoaded(){return!this.state?.columns?.loading&&super.isLoaded}finalizeState(e){super.finalizeState(e),this.state.columns?.destroy(),this.state.geometries?.forEach(e=>e.destroy())}getShaders(){let e={},{flatShading:t}=this.props;return t&&(e.FLAT_SHADING=1),super.getShaders({vs:gM,fs:_M,source:t?hM:mM,defines:e,modules:[u6,C0,t?vp:_p,g6,dM]})}initializeState(){if(sM(this.props)){if(this.props.extensions.length)throw Error(`Column Arrow columns do not support extensions`)}else this.getAttributeManager().addInstanced({instancePositions:{size:3,type:`float64`,fp64:this.use64bitPositions(),...this.usePositionTransforms(),transition:!0,accessor:`getPosition`},instanceElevations:{size:1,transition:!0,accessor:`getElevation`},instanceFillColors:{size:this.props.colorFormat.length,type:`unorm8`,transition:!0,accessor:`getFillColor`,semanticType:`color`,defaultValue:aM},instanceLineColors:{size:this.props.colorFormat.length,type:`unorm8`,transition:!0,accessor:`getLineColor`,semanticType:`color`,defaultValue:aM},instanceStrokeWidths:{size:1,accessor:`getLineWidth`,transition:!0}})}updateState(e){let t=sM(this.props),n=t!==!!this.state.columns;t?this.updateColumnState(e):(this.state.columns&&(this.state.columns.destroy(),this.state.columns=void 0,this.internalState.attributeManager=super._getAttributeManager(),this.initializeState()),super.updateState(e));let{props:r,oldProps:i,changeFlags:a}=e,o=n||a.extensionsChanged||r.flatShading!==i.flatShading;o&&(this.state.models?.forEach(e=>e.destroy()),this.state.geometries?.forEach(e=>e.destroy()),this.state.geometries=new Map,this.setState(this._getModels()),this.getAttributeManager()?.invalidateAll());let s=this.getNumInstances();this.state.fillModel.setInstanceCount(s),this.state.strokeModel.setInstanceCount(s),this.state.wireframeModel.setInstanceCount(s),(o||r.diskResolution!==i.diskResolution||r.vertices!==i.vertices||r.extruded!==i.extruded||r.stroked!==i.stroked)&&this._updateGeometry(r)}updateColumnState(e){if(this.props.extensions.length)throw Error(`Column Arrow columns do not support extensions`);this.state.columns||(this.internalState.attributeManager?.finalize(),this.internalState.attributeManager=null,this.state.columns=new cM(this.context.device)),this.state.columns.updateIfNeeded(e,{normalizedColors:this.usesNormalizedColors(),dataLoading:this.internalState.isAsyncPropLoading(`data`),changed:()=>{this.setState({}),this.setNeedsUpdate()},failed:e=>this.raiseError(e,`converting Arrow columns`),positionOptions:{transform:this.usePositionTransforms().transform?.bind(this),fp64:this.use64bitPositions(),requireRows:!this.props.positions&&this.props.getPosition===vM}})}getGeometry(e,t,n){let r=new lM({radius:1,height:n?2:0,vertices:t,nradial:e}),i=0;if(t)for(let n=0;n<e;n++){let r=t[n],a=Math.sqrt(r[0]*r[0]+r[1]*r[1]);i+=a/e}else i=1;return this.setState({edgeDistance:Math.cos(Math.PI/e)*i}),r}_getModels(){let e=this.getShaders(),t=[...this.state.columns?.getBufferLayouts()??this.getAttributeManager().getBufferLayouts(),yM],n=this.state.columns?m_:SE,r=new n(this.context.device,{...e,id:`${this.props.id}-fill`,bufferLayout:t,isInstanced:!0,inferDrawCount:this.state.columns?`instance`:`no`}),i=new n(this.context.device,{...e,id:`${this.props.id}-stroke`,bufferLayout:t,isInstanced:!0,inferDrawCount:this.state.columns?`instance`:`no`}),a=new n(this.context.device,{...e,id:`${this.props.id}-wireframe`,bufferLayout:t,isInstanced:!0,inferDrawCount:this.state.columns?`instance`:`no`});return{fillModel:r,strokeModel:i,wireframeModel:a,models:[a,r,i]}}_updateGeometry({diskResolution:e,vertices:t,extruded:n,stroked:r}){let i=this.getGeometry(e,t,n||r),a=i.attributes.POSITION,o=i.attributes.NORMAL;if(this._setFillGeometry(new Sm({topology:`triangle-strip`,attributes:{POSITION:a,NORMAL:o}})),!n&&r){let t=a.value.length/3;this._setStrokeGeometry(new Sm({topology:`triangle-strip`,vertexCount:t-e-1,attributes:{POSITION:a,NORMAL:o}}))}n&&this._setWireframeGeometry(i)}_setFillGeometry(e){let t=Tm(e,{attributes:[`POSITION`,`NORMAL`]}),n=this.state.fillModel;this.setModelGeometry(n,t)}_setStrokeGeometry(e){let t=Tm(e,{attributes:[`POSITION`,`NORMAL`]}),n=this.state.strokeModel;this.setModelGeometry(n,t)}_setWireframeGeometry(e){let t=Tm(e,{attributes:[`POSITION`,`NORMAL`]}),n=this.state.wireframeModel;this.setModelGeometry(n,t),n.setTopology(`line-list`)}setModelGeometry(e,t){if(!this.state.columns){e.setGeometry(t);return}let n=C_(this.context.device,t);e.setGeometry(n),this.state.geometries.get(e)?.destroy(),this.state.geometries.set(e,n)}drawModel(e,t){let n=t&&this.getModelDrawOptions(e,t);this.state.columns?this.state.columns.draw(e,this.context.renderPass,t=>e.shaderInputs.setProps({column:{rowIndexOffset:t}}),n,this.getNumInstances()):e.draw(this.context.renderPass,n)}draw(e){let{lineWidthUnits:t,lineWidthScale:n,lineWidthMinPixels:r,lineWidthMaxPixels:i,radiusUnits:a,elevationScale:o,extruded:s,filled:c,stroked:l,wireframe:u,offset:d,coverage:f,radius:p,angle:m}=this.props,h=this.state.fillModel,g=this.state.strokeModel,_=this.state.wireframeModel,{edgeDistance:v}=this.state,y={radius:p,angle:m/180*Math.PI,offset:d,extruded:s,stroked:l,coverage:f,elevationScale:o,edgeDistance:v,radiusUnits:r6[a],widthUnits:r6[t],widthScale:n,widthMinPixels:r,widthMaxPixels:i,rowIndexOffset:0};s&&u&&(_.shaderInputs.setProps({column:{...y,isStroke:!0}}),this.drawModel(_,e)),c&&(h.shaderInputs.setProps({column:{...y,isStroke:!1}}),this.drawModel(h,e)),!s&&l&&(g.shaderInputs.setProps({column:{...y,isStroke:!0}}),this.drawModel(g,e))}};xM.layerName=`ColumnLayer`,xM.defaultProps=bM;function SM(e,t,n,r){let i;if(Array.isArray(e[0])){let n=e.length*t;i=Array(n);for(let n=0;n<e.length;n++)for(let r=0;r<t;r++)i[n*t+r]=e[n][r]||0}else i=e;return n?_A(i,{size:t,gridResolution:n}):r?function(e,t){let{size:n=2,startIndex:r=0,endIndex:i=e.length,normalize:a=!0}=t||{},o=e.slice(r,i);ij(o,n,0,i-r);let s=_A(o,{size:n,broken:!0,gridResolution:360,gridOffset:[-180,-180]});if(a)for(let e of s)aj(e,n);return s}(i,{size:t}):i}var CM=1,wM=2,TM=4,EM=class extends dk{constructor(e){super({...e,attributes:{positions:{size:3,padding:18,type:e.fp64?Float64Array:Float32Array},segmentTypes:{size:1,type:e.isWebGPU?Float32Array:Uint8ClampedArray}}})}_rebuildGeometry(e){super._rebuildGeometry(e);let t=this.instanceCount*3;this.attributes.positions?.fill(0,t,t+18)}get(e){return this.attributes[e]}getPathSegmentIndices(e){let t=this.attributes.segmentTypes,n=this.vertexStarts[e],r=Math.min(this.vertexStarts[e+1]??this.instanceCount,this.instanceCount),i=[];for(let e=n;e<r-1;e++)(t[e]&TM)===0&&i.push(e);return i.length&&(t[n]&TM)!==0&&i.unshift(i.pop()),i}getGeometryFromBuffer(e){return this.normalize||this.opts.transform||this.opts.isWebGPU?super.getGeometryFromBuffer(e):null}prepareGeometry(e){let t=this.normalize?SM(e,this.inputPositionSize,this.opts.resolution,this.opts.wrapLongitude):e,{projectionTolerance:n,projectionToleranceScale:r,transform:i}=this.opts;if(!n)return t;if(!this.normalize||!i)throw Error(`Projection refinement requires normalized, preprojected paths`);let a=r||[1,1,1],o=e=>oj(e,{size:this.inputPositionSize,targetSize:3,transform:e=>i(Array.from(e)).map((e,t)=>e*a[t]),tolerance:n}).sourcePositions;return eN(t)?t.map(o):o(t)}normalizeGeometry(e){return this.normalize&&!this.opts.transform?SM(e,this.positionSize,this.opts.resolution,this.opts.wrapLongitude):e}getGeometrySize(e){if(eN(e)){let t=0;for(let n of e)t+=this.getGeometrySize(n);return t}let t=this.getPathLength(e);return t<2?0:this.isClosed(e)?t<3?0:t+2:t}updateGeometryAttributes(e,t){if(t.geometrySize!==0){if(e&&eN(e))for(let n of e){let e=this.getGeometrySize(n);t.geometrySize=e,this.updateGeometryAttributes(n,t),t.vertexStart+=e}else this._updateSegmentTypes(e,t),this._updatePositions(e,t)}}_updateSegmentTypes(e,t){let n=this.attributes.segmentTypes,r=e?this.isClosed(e):!1,{vertexStart:i,geometrySize:a}=t;n.fill(0,i,i+a),r?(n[i]=TM,n[i+a-2]=TM):(n[i]+=CM,n[i+a-2]+=wM),n[i+a-1]=TM}_updatePositions(e,t){let{positions:n}=this.attributes;if(!n||!e)return;let{vertexStart:r,geometrySize:i}=t,a=[,,,];for(let t=r,o=0;o<i;t++,o++)this.getPointOnPath(e,o,a),n[t*3]=a[0],n[t*3+1]=a[1],n[t*3+2]=a[2]}getPathLength(e){return e.length/this.positionSize}getPointOnPath(e,t,n=[]){let{positionSize:r}=this;t*r>=e.length&&(t+=1-e.length/r);let i=t*r;return n[0]=e[i],n[1]=e[i+1],n[2]=r===3&&e[i+2]||0,n}isClosed(e){if(!this.normalize)return!!this.opts.loop;let{positionSize:t}=this,n=e.length-t;return e[0]===e[n]&&e[1]===e[n+1]&&(t===2||e[2]===e[n+2])}};function eN(e){return Array.isArray(e[0])}var tN=`#version 300 es
#define SHADER_NAME path-layer-vertex-shader
in vec2 positions;
in float instanceTypes;
in vec3 instanceStartPositions;
in vec3 instanceEndPositions;
in vec3 instanceLeftPositions;
in vec3 instanceRightPositions;
in vec3 instanceLeftPositions64Low;
in vec3 instanceStartPositions64Low;
in vec3 instanceEndPositions64Low;
in vec3 instanceRightPositions64Low;
in float instanceStrokeWidths;
in vec4 instanceColors;
in float rowIndexes;
uniform float opacity;
out vec4 vColor;
out vec2 vCornerOffset;
out float vMiterLength;
out vec2 vPathPosition;
out float vPathLength;
out float vJointType;
#ifdef DASH_ENABLED
out vec2 vDashSegment;
#endif
const float EPSILON = 0.001;
const vec3 ZERO_OFFSET = vec3(0.0);
float flipIfTrue(bool flag) {
return -(float(flag) * 2. - 1.);
}
vec3 getLineJoinOffset(
vec3 prevPoint, vec3 currPoint, vec3 nextPoint,
vec2 width
#ifdef DASH_ENABLED
, float sourcePathLength, vec2 sourcePathRange
#endif
#ifdef ANTIALIASING
, float coverageScale
#endif
) {
bool isEnd = positions.x > 0.0;
float sideOfPath = positions.y;
float isJoint = float(sideOfPath == 0.0);
vec3 deltaA3 = (currPoint - prevPoint);
vec3 deltaB3 = (nextPoint - currPoint);
mat3 rotationMatrix;
bool needsRotation = !path.billboard && project_needs_rotation(currPoint, rotationMatrix);
if (needsRotation) {
deltaA3 = deltaA3 * rotationMatrix;
deltaB3 = deltaB3 * rotationMatrix;
}
vec2 deltaA = deltaA3.xy / width;
vec2 deltaB = deltaB3.xy / width;
float lenA = length(deltaA);
float lenB = length(deltaB);
vec2 dirA = lenA > 0. ? normalize(deltaA) : vec2(0.0, 0.0);
vec2 dirB = lenB > 0. ? normalize(deltaB) : vec2(0.0, 0.0);
vec2 perpA = vec2(-dirA.y, dirA.x);
vec2 perpB = vec2(-dirB.y, dirB.x);
vec2 tangent = dirA + dirB;
tangent = length(tangent) > 0. ? normalize(tangent) : perpA;
vec2 miterVec = vec2(-tangent.y, tangent.x);
vec2 dir = isEnd ? dirA : dirB;
vec2 perp = isEnd ? perpA : perpB;
float L = isEnd ? lenA : lenB;
#ifdef DASH_ENABLED
vec3 currDelta3 = isEnd ? deltaA3 : deltaB3;
float currLength2D = length(currDelta3.xy);
float dashArcLengthRatio = 1.0;
float dashPositionOffset = 0.0;
float dashSegmentLength = L;
if (path.billboard) {
float visiblePathLength = sourcePathLength * (sourcePathRange.y - sourcePathRange.x);
dashArcLengthRatio = L > 0.0 ? visiblePathLength / L : 0.0;
dashPositionOffset = sourcePathLength * sourcePathRange.x;
dashSegmentLength = sourcePathLength;
} else if (currLength2D > 0.0) {
dashArcLengthRatio = length(currDelta3) / currLength2D;
dashSegmentLength = L * dashArcLengthRatio;
}
#endif
float sinHalfA = abs(dot(miterVec, perp));
float cosHalfA = abs(dot(dirA, miterVec));
float turnDirection = flipIfTrue(dirA.x * dirB.y >= dirA.y * dirB.x);
float cornerPosition = sideOfPath * turnDirection;
float miterSize = 1.0 / max(sinHalfA, EPSILON);
miterSize = mix(
min(miterSize, max(lenA, lenB) / max(cosHalfA, EPSILON)),
miterSize,
step(0.0, cornerPosition)
);
vec2 offsetVec = mix(miterVec * miterSize, perp, step(0.5, cornerPosition))
* (sideOfPath + isJoint * turnDirection);
bool isStartCap = lenA == 0.0 || (!isEnd && (instanceTypes == 1.0 || instanceTypes == 3.0));
bool isEndCap = lenB == 0.0 || (isEnd && (instanceTypes == 2.0 || instanceTypes == 3.0));
bool isCap = isStartCap || isEndCap;
if (isCap) {
offsetVec = mix(perp * sideOfPath, dir * path.capType * 4.0 * flipIfTrue(isStartCap), isJoint);
vJointType = path.capType;
} else {
vJointType = path.jointType;
}
#ifdef ANTIALIASING
vec2 renderOffsetVec = offsetVec * coverageScale;
#else
vec2 renderOffsetVec = offsetVec;
#endif
vPathLength = L;
vCornerOffset = renderOffsetVec;
vMiterLength = dot(vCornerOffset, miterVec * turnDirection);
vMiterLength = isCap ? isJoint : vMiterLength;
vec2 offsetFromStartOfPath = renderOffsetVec + deltaA * float(isEnd);
float positionAlongPath = dot(offsetFromStartOfPath, dir);
vPathPosition = vec2(dot(offsetFromStartOfPath, perp), positionAlongPath);
#ifdef DASH_ENABLED
vDashSegment = vec2(
dashPositionOffset + positionAlongPath * dashArcLengthRatio,
dashSegmentLength
);
#endif
geometry.uv = vPathPosition;
float isValid = step(instanceTypes, 3.5);
vec3 offset = vec3(renderOffsetVec * width * isValid, 0.0);
if (needsRotation) {
offset = rotationMatrix * offset;
}
return offset;
}
void clipLine(inout vec4 position, vec4 refPosition) {
if (position.w < EPSILON) {
float r = (EPSILON - refPosition.w) / (position.w - refPosition.w);
position = refPosition + (position - refPosition) * r;
}
}
#ifdef DASH_ENABLED
vec2 getClippedPathRange(float startW, float endW) {
bool startClipped = startW < EPSILON;
bool endClipped = endW < EPSILON;
if (startClipped && endClipped) {
return vec2(0.0);
}
if (startClipped || endClipped) {
float intersection = clamp((EPSILON - startW) / (endW - startW), 0.0, 1.0);
return startClipped ? vec2(intersection, 1.0) : vec2(0.0, intersection);
}
return vec2(0.0, 1.0);
}
#endif
void main() {
geometry.pickingColor = picking_getPickingColorFromIndex(rowIndexes);
vColor = vec4(instanceColors.rgb, instanceColors.a * layer.opacity);
float isEnd = positions.x;
vec3 prevPosition = mix(instanceLeftPositions, instanceStartPositions, isEnd);
vec3 prevPosition64Low = mix(instanceLeftPositions64Low, instanceStartPositions64Low, isEnd);
vec3 currPosition = mix(instanceStartPositions, instanceEndPositions, isEnd);
vec3 currPosition64Low = mix(instanceStartPositions64Low, instanceEndPositions64Low, isEnd);
vec3 nextPosition = mix(instanceEndPositions, instanceRightPositions, isEnd);
vec3 nextPosition64Low = mix(instanceEndPositions64Low, instanceRightPositions64Low, isEnd);
geometry.worldPosition = currPosition;
vec2 widthPixels = vec2(clamp(
project_size_to_pixel(instanceStrokeWidths * path.widthScale, path.widthUnits),
path.widthMinPixels, path.widthMaxPixels) / 2.0);
vec3 width;
if (path.billboard) {
#ifdef DASH_ENABLED
vec4 prevPositionCommon;
vec4 nextPositionCommon;
vec4 prevPositionScreen = project_position_to_clipspace(
prevPosition, prevPosition64Low, ZERO_OFFSET, prevPositionCommon
);
#else
vec4 prevPositionScreen = project_position_to_clipspace(
prevPosition, prevPosition64Low, ZERO_OFFSET
);
#endif
vec4 currPositionScreen = project_position_to_clipspace(currPosition, currPosition64Low, ZERO_OFFSET, geometry.position);
#ifdef DASH_ENABLED
vec4 nextPositionScreen = project_position_to_clipspace(
nextPosition, nextPosition64Low, ZERO_OFFSET, nextPositionCommon
);
#else
vec4 nextPositionScreen = project_position_to_clipspace(
nextPosition, nextPosition64Low, ZERO_OFFSET
);
#endif
#ifdef DASH_ENABLED
vec4 sourcePathStartScreen = mix(currPositionScreen, prevPositionScreen, isEnd);
vec4 sourcePathEndScreen = mix(nextPositionScreen, currPositionScreen, isEnd);
vec2 billboardPathRange = getClippedPathRange(
sourcePathStartScreen.w, sourcePathEndScreen.w
);
#endif
clipLine(prevPositionScreen, currPositionScreen);
clipLine(nextPositionScreen, currPositionScreen);
clipLine(currPositionScreen, mix(nextPositionScreen, prevPositionScreen, isEnd));
width = vec3(widthPixels, 0.0);
DECKGL_FILTER_SIZE(width, geometry);
#ifdef ANTIALIASING
vec2 coveragePadding = vec2(0.5 / project.devicePixelRatio);
float coverageScale = length(width.xy) > 0.0
? length(width.xy + coveragePadding) / length(width.xy)
: 1.0;
#endif
#ifdef DASH_ENABLED
vec3 currentDeltaCommon = isEnd > 0.0
? geometry.position.xyz - prevPositionCommon.xyz
: nextPositionCommon.xyz - geometry.position.xyz;
float billboardPathLength = width.x > 0.0
? length(currentDeltaCommon) * project.scale / (width.x * project.focalDistance)
: 0.0;
#endif
vec3 offset = getLineJoinOffset(
prevPositionScreen.xyz / prevPositionScreen.w,
currPositionScreen.xyz / currPositionScreen.w,
nextPositionScreen.xyz / nextPositionScreen.w,
project_pixel_size_to_clipspace(width.xy)
#ifdef DASH_ENABLED
,
billboardPathLength, billboardPathRange
#endif
#ifdef ANTIALIASING
,
coverageScale
#endif
);
DECKGL_FILTER_GL_POSITION(currPositionScreen, geometry);
gl_Position = vec4(currPositionScreen.xyz + offset * currPositionScreen.w, currPositionScreen.w);
} else {
prevPosition = project_position(prevPosition, prevPosition64Low);
currPosition = project_position(currPosition, currPosition64Low);
nextPosition = project_position(nextPosition, nextPosition64Low);
width = vec3(project_pixel_size(widthPixels), 0.0);
DECKGL_FILTER_SIZE(width, geometry);
#ifdef ANTIALIASING
vec2 coveragePadding = project_pixel_size(vec2(0.5 / project.devicePixelRatio));
float coverageScale = length(width.xy) > 0.0
? length(width.xy + coveragePadding) / length(width.xy)
: 1.0;
#endif
vec3 offset = getLineJoinOffset(
prevPosition, currPosition, nextPosition, width.xy
#ifdef DASH_ENABLED
, 1.0, vec2(0.0, 1.0)
#endif
#ifdef ANTIALIASING
, coverageScale
#endif
);
geometry.position = vec4(currPosition + offset, 1.0);
gl_Position = project_common_position_to_clipspace(geometry.position);
DECKGL_FILTER_GL_POSITION(gl_Position, geometry);
}
DECKGL_FILTER_COLOR(vColor, geometry);
}
`,nN=`#version 300 es
#define SHADER_NAME path-layer-fragment-shader
precision highp float;
in vec4 vColor;
in vec2 vCornerOffset;
in float vMiterLength;
in vec2 vPathPosition;
in float vPathLength;
in float vJointType;
out vec4 fragColor;
void main(void) {
geometry.uv = vPathPosition;
#ifdef ANTIALIASING
bool isCorner = vPathPosition.y < 0.0 || vPathPosition.y > vPathLength;
bool isRound = vJointType > 0.5;
float bodyCoord = abs(vPathPosition.x);
float cornerCoord = length(vCornerOffset);
float bodyPixels = (1.0 - bodyCoord) / max(fwidth(bodyCoord), 1e-6);
float cornerPixels = (1.0 - cornerCoord) / max(fwidth(cornerCoord), 1e-6);
#ifdef PATH_STYLE_OFFSET
float edgePixels = isRound && isCorner ? min(cornerPixels, bodyPixels) : bodyPixels;
#else
float edgePixels = isRound && isCorner ? cornerPixels : bodyPixels;
#endif
if (edgePixels <= -SMOOTH_EDGE_RADIUS) {
discard;
}
if (isCorner) {
if (!isRound && vMiterLength > path.miterLimit + 1.0) {
discard;
}
}
fragColor = vColor;
fragColor.a *= smoothedge(0.0, edgePixels);
#else
if (vPathPosition.y < 0.0 || vPathPosition.y > vPathLength) {
if (vJointType > 0.5 && length(vCornerOffset) > 1.0) {
discard;
}
if (vJointType < 0.5 && vMiterLength > path.miterLimit + 1.0) {
discard;
}
}
fragColor = vColor;
#endif
DECKGL_FILTER_COLOR(fragColor, geometry);
}
`,rN=[0,0,0,255],iN={widthUnits:`meters`,widthScale:{type:`number`,min:0,value:1},widthMinPixels:{type:`number`,min:0,value:0},widthMaxPixels:{type:`number`,min:0,value:2**53-1},jointRounded:!1,capRounded:!1,miterLimit:{type:`number`,min:0,value:4},antialiasing:!1,billboard:!1,_pathType:null,_projectionTolerance:{type:`number`,value:0,min:0},_projectionNoCut:!1,getPath:{type:`accessor`,arrow:`row`,value:e=>e.path},getColor:{type:`accessor`,arrow:`row-color`,value:rN},getWidth:{type:`accessor`,arrow:`row`,value:1}},aN={enter:(e,t)=>t.length?t.subarray(t.length-e.length):e};function oN(e,t){return e===t||!!(e&&t&&e.length===t.length&&e.every((e,n)=>e===t[n]))}var sN=class extends ak{getShaders(){let{antialiasing:e}=this.props;return super.getShaders({vs:tN,fs:nN,source:hk,plugins:this.context.device.type===`webgpu`?[mk]:[],defines:e?{ANTIALIASING:1}:{},modules:[u6,C0,g6,_k]})}get wrapLongitude(){return!1}getBounds(){return this.context.device.type===`webgpu`?null:this.getAttributeManager()?.getBounds([`vertexPositions`])}getPathProjectionScale(e){let t=this.props.coordinateSystem;if(!this.getAttributeManager()?.getAttributes().instanceDashOffsets)return null;if(e instanceof sx&&e.zoom>=12&&t!==`meter-offsets`&&t!==`lnglat-offsets`){let n=l6.getUniforms({viewport:e,coordinateSystem:t,sourceCrs:this.internalState.sourceCrs,coordinateOrigin:this.props.coordinateOrigin,autoWrapLongitude:this.wrapLongitude});return[e.projectionMode,n.coordinateOrigin[1],n.commonOrigin[1],...n.commonUnitsPerWorldUnit,...n.commonUnitsPerWorldUnit2,n.commonUnitsPerMeter[2]]}let n=function(e){if(e.isGeospatial)return null;let{unitsPerMeter:t}=e.distanceScales;return[t[0],t[1],t[2]]}(e);return n?[e.projectionMode,...n]:[e.projectionMode]}shouldUpdateState(e){let{viewport:t}=this.context;return super.shouldUpdateState(e)||this.state?.subdivisionStep!==this.getSubdivisionStep()||!oN(this.state?.pathProjectionScale,this.getPathProjectionScale(t))}initializeState(){let e=this.context.device.type===`webgpu`;this.getAttributeManager().addInstanced({...e?{pathPositions:{...this.usePositionTransforms(),size:24,type:`float32`,transition:aN,accessor:`getPath`,update:this.calculateWebGPUPositions,shaderAttributes:{instanceLeftPositions:{size:3,elementOffset:0},instanceStartPositions:{size:3,elementOffset:3},instanceEndPositions:{size:3,elementOffset:6},instanceRightPositions:{size:3,elementOffset:9},instanceLeftPositions64Low:{size:3,elementOffset:12},instanceStartPositions64Low:{size:3,elementOffset:15},instanceEndPositions64Low:{size:3,elementOffset:18},instanceRightPositions64Low:{size:3,elementOffset:21}},noAlloc:!0}}:{vertexPositions:{...this.usePositionTransforms(),size:3,vertexOffset:1,endPadding:18,type:`float64`,fp64:this.use64bitPositions(),transition:aN,accessor:`getPath`,update:this.calculatePositions,noAlloc:!0,shaderAttributes:{instanceLeftPositions:{vertexOffset:0},instanceStartPositions:{vertexOffset:1},instanceEndPositions:{vertexOffset:2},instanceRightPositions:{vertexOffset:3}}}},instanceTypes:{size:1,type:e?`float32`:`uint8`,update:this.calculateSegmentTypes,noAlloc:!0},instanceStrokeWidths:{transform:null,size:1,accessor:`getWidth`,transition:aN,defaultValue:1,bufferGroup:`path-instance-data`},instanceColors:{transform:null,size:this.props.colorFormat.length,type:`unorm8`,accessor:`getColor`,semanticType:`color`,transition:aN,defaultValue:rN,bufferGroup:`path-instance-data`},rowIndexes:{size:1,type:`uint32`,accessor:(e,{index:t})=>e&&e.__source?e.__source.index:t,bufferGroup:`path-instance-data`}}),this.setState({pathTesselator:new EM({fp64:this.use64bitPositions(),isWebGPU:e}),subdivisionStep:this.getSubdivisionStep(),pathProjectionScale:this.getPathProjectionScale(this.context.viewport)})}updateState(e){super.updateState(e);let{props:t,oldProps:n,changeFlags:r}=e,i=this.getAttributeManager(),a=i.attributes;a.instanceStrokeWidths.settings.transform=t._projectionTolerance?cN:null,a.instanceColors.settings.transform=t._projectionTolerance?lN:null;let{viewport:o}=this.context,s=this.state.subdivisionStep!==this.getSubdivisionStep(),c=this.getPathProjectionScale(o),l=!oN(this.state.pathProjectionScale,c),u=r.updateTriggersChanged&&(r.updateTriggersChanged.all||r.updateTriggersChanged.getPath),d=r.projectionChanged||this.state.preproject&&(!j(t.modelMatrix,n.modelMatrix,1)||!j(t.coordinateOrigin,n.coordinateOrigin,1))||u||t._projectionTolerance!==n._projectionTolerance||t._projectionNoCut!==n._projectionNoCut||t._pathType!==n._pathType||t.positionFormat!==n.positionFormat||t.wrapLongitude!==n.wrapLongitude||s;if(r.dataChanged||d){let{pathTesselator:e}=this.state,n=t.data.attributes||{},a=sj(this.state.packedCrs);if(t._projectionTolerance&&(!a||!this.usePositionTransforms().transform||t._pathType||n.getPath&&!ArrayBuffer.isView(n.getPath.value??n.getPath)||Object.keys(n).some(e=>e!==`getPath`)))throw Error(`Projection refinement requires linear target units, normalized paths and per-object attributes`);e.updateGeometry({data:t.data,geometryBuffer:n.getPath,buffers:n,normalize:!t._pathType,loop:t._pathType===`loop`,getGeometry:t.getPath,transform:this.usePositionTransforms().transform?.bind(this),positionFormat:t.positionFormat,wrapLongitude:t.wrapLongitude&&!this.state.preproject&&this.state.sourceCrs?.signature===`WGS84`,resolution:t._projectionNoCut?0:this.getSubdivisionStep(),projectionTolerance:t._projectionTolerance,projectionToleranceScale:a??void 0,dataChanged:d?void 0:r.dataChanged}),this.setState({numInstances:e.instanceCount,startIndices:e.vertexStarts,subdivisionStep:this.getSubdivisionStep(),pathProjectionScale:c}),!r.dataChanged||d?i.invalidateAll():l&&i.invalidate(`instanceDashOffsets`)}else l&&(this.setState({pathProjectionScale:c}),i.invalidate(`instanceDashOffsets`));(r.extensionsChanged||t.antialiasing!==n.antialiasing)&&(this.state.model?.destroy(),this.state.model=this._getModel(),i.invalidateAll())}getPickingInfo(e){let t=super.getPickingInfo(e),{index:n}=t,r=this.props.data;return r[0]&&r[0].__source&&(t.object=r.find(e=>e.__source.index===n)),t}disablePickingIndex(e){let t=this.props.data;if(t[0]&&t[0].__source)for(let n=0;n<t.length;n++)t[n].__source.index===e&&this._disablePickingIndex(n);else super.disablePickingIndex(e)}draw(e){let{jointRounded:t,capRounded:n,billboard:r,miterLimit:i,widthUnits:a,widthScale:o,widthMinPixels:s,widthMaxPixels:c}=this.props,l=this.state.model,u={jointType:Number(t),capType:Number(n),billboard:r,widthUnits:r6[a],widthScale:o,miterLimit:i,widthMinPixels:s,widthMaxPixels:c};l.shaderInputs.setProps({path:u}),l.draw(this.context.renderPass,this.getModelDrawOptions(l,e))}_getModel(){let e=[0,1,2,1,4,2,1,3,4,3,5,4],t=[0,0,0,-1,0,1,1,-1,1,1,1,0];return new SE(this.context.device,{...this.getShaders(),id:this.props.id,bufferLayout:this.getAttributeManager().getBufferLayouts(),geometry:new Sm({topology:`triangle-list`,attributes:{indices:new Uint16Array(e),positions:{value:new Float32Array(t),size:2}}}),isInstanced:!0})}calculatePositions(e){let{pathTesselator:t}=this.state;e.startIndices=t.vertexStarts,e.value=t.get(`positions`)}calculateSegmentTypes(e){let{pathTesselator:t}=this.state;e.startIndices=t.vertexStarts,e.value=t.get(`segmentTypes`)}calculateWebGPUPositions(e){let{pathTesselator:t}=this.state,n=t.get(`positions`);if(!n){e.value=null;return}let r=t.instanceCount,i=new Float32Array(r*24),a=[-1,0,1,2];for(let e=0;e<r;e++){let t=e*24;for(let o=0;o<4;o++){let s=e+a[o],c=t+o*3;for(let e=0;e<3;e++){let t=s>=0&&s<r?n[s*3+e]:0,a=Math.fround(t);i[c+e]=a,i[c+e+12]=t-a}}}e.startIndices=t.vertexStarts,e.value=i}};sN.defaultProps=iN,sN.layerName=`PathLayer`;function cN(e){if(this.props._projectionTolerance&&typeof e!=`number`)throw Error(`Projection refinement requires per-object widths`);return e}function lN(e){if(this.props._projectionTolerance&&(typeof e?.[0]==`object`||e?.length>4))throw Error(`Projection refinement requires per-object colors`);return this.props._projectionTolerance&&this.props.colorFormat===`RGB`&&e?.length===4?e.slice(0,3):e}var uN=t(n(((e,t)=>{function n(e,t,n){n||=2;var i=t&&t.length,o=i?t[0]*n:e.length,s=r(e,0,o,n,!0),c=[];if(!s||s.next===s.prev)return c;var l,f,p,h,g,_,v;if(i&&(s=function(e,t,n,i){for(var a=[],o=0,s=t.length,c,l,f;o<s;o++)c=t[o]*i,l=o<s-1?t[o+1]*i:e.length,(f=r(e,c,l,i,!1))===f.next&&(f.steiner=!0),a.push(m(f));for(a.sort(u),o=0;o<a.length;o++)n=d(a[o],n);return n}(e,t,s,n)),e.length>80*n){l=p=e[0],f=h=e[1];for(var y=n;y<o;y+=n)g=e[y],_=e[y+1],g<l&&(l=g),_<f&&(f=_),g>p&&(p=g),_>h&&(h=_);v=Math.max(p-l,h-f),v=v===0?0:32767/v}return a(s,c,n,l,f,v,0),c}function r(e,t,n,r,i){var a,o;if(i===D(e,t,n,r)>0)for(a=t;a<n;a+=r)o=w(a,e[a],e[a+1],o);else for(a=n-r;a>=t;a-=r)o=w(a,e[a],e[a+1],o);return o&&v(o,o.next)&&(T(o),o=o.next),o}function i(e,t){if(!e)return e;t||=e;var n=e,r;do if(r=!1,!n.steiner&&(v(n,n.next)||_(n.prev,n,n.next)===0)){if(T(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function a(e,t,n,r,u,d,f){if(e){!f&&d&&function(e,t,n,r){var i=e;do i.z===0&&(i.z=p(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,function(e){var t,n,r,i,a,o,s,c,l=1;do{for(n=e,a=e=null,o=0;n;){for(o++,r=n,t=s=0;t<l&&(s++,r=r.nextZ);t++);for(c=l;s>0||c>0&&r;)s!==0&&(c===0||!r||n.z<=r.z)?(i=n,n=n.nextZ,s--):(i=r,r=r.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;n=r}a.nextZ=null,l*=2}while(o>1);return e}(i)}(e,r,u,d);for(var m=e,h,g;e.prev!==e.next;)if(h=e.prev,g=e.next,d?s(e,r,u,d):o(e))t.push(h.i/n|0),t.push(e.i/n|0),t.push(g.i/n|0),T(e),e=g.next,m=g.next;else if((e=g)===m){f?f===1?(e=c(i(e),t,n),a(e,t,n,r,u,d,2)):f===2&&l(e,t,n,r,u,d):a(i(e),t,n,r,u,d,1);break}}}function o(e){var t=e.prev,n=e.next;if(_(t,e,n)>=0)return!1;for(var r=t.x,i=e.x,a=n.x,o=t.y,s=e.y,c=n.y,l=r<i?r<a?r:a:i<a?i:a,u=o<s?o<c?o:c:s<c?s:c,d=r>i?r>a?r:a:i>a?i:a,f=o>s?o>c?o:c:s>c?s:c,p=n.next;p!==t;){if(p.x>=l&&p.x<=d&&p.y>=u&&p.y<=f&&h(r,o,i,s,a,c,p.x,p.y)&&_(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function s(e,t,n,r){var i=e.prev,a=e.next;if(_(i,e,a)>=0)return!1;for(var o=i.x,s=e.x,c=a.x,l=i.y,u=e.y,d=a.y,f=o<s?o<c?o:c:s<c?s:c,m=l<u?l<d?l:d:u<d?u:d,g=o>s?o>c?o:c:s>c?s:c,v=l>u?l>d?l:d:u>d?u:d,y=p(f,m,t,n,r),b=p(g,v,t,n,r),x=e.prevZ,S=e.nextZ;x&&x.z>=y&&S&&S.z<=b;){if(x.x>=f&&x.x<=g&&x.y>=m&&x.y<=v&&x!==i&&x!==a&&h(o,l,s,u,c,d,x.x,x.y)&&_(x.prev,x,x.next)>=0||(x=x.prevZ,S.x>=f&&S.x<=g&&S.y>=m&&S.y<=v&&S!==i&&S!==a&&h(o,l,s,u,c,d,S.x,S.y)&&_(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;x&&x.z>=y;){if(x.x>=f&&x.x<=g&&x.y>=m&&x.y<=v&&x!==i&&x!==a&&h(o,l,s,u,c,d,x.x,x.y)&&_(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;S&&S.z<=b;){if(S.x>=f&&S.x<=g&&S.y>=m&&S.y<=v&&S!==i&&S!==a&&h(o,l,s,u,c,d,S.x,S.y)&&_(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function c(e,t,n){var r=e;do{var a=r.prev,o=r.next.next;!v(a,o)&&y(a,r,r.next,o)&&S(a,o)&&S(o,a)&&(t.push(a.i/n|0),t.push(r.i/n|0),t.push(o.i/n|0),T(r),T(r.next),r=e=o),r=r.next}while(r!==e);return i(r)}function l(e,t,n,r,o,s){var c=e;do{for(var l=c.next.next;l!==c.prev;){if(c.i!==l.i&&g(c,l)){var u=C(c,l);c=i(c,c.next),u=i(u,u.next),a(c,t,n,r,o,s,0),a(u,t,n,r,o,s,0);return}l=l.next}c=c.next}while(c!==e)}function u(e,t){return e.x-t.x}function d(e,t){var n=function(e,t){var n=t,r=e.x,i=e.y,a=-1/0,o;do{if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){var s=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(s<=r&&s>a&&(a=s,o=n.x<n.next.x?n:n.next,s===r))return o}n=n.next}while(n!==t);if(!o)return null;var c=o,l=o.x,u=o.y,d=1/0,p;n=o;do r>=n.x&&n.x>=l&&r!==n.x&&h(i<u?r:a,i,l,u,i<u?a:r,i,n.x,n.y)&&(p=Math.abs(i-n.y)/(r-n.x),S(n,e)&&(p<d||p===d&&(n.x>o.x||n.x===o.x&&f(o,n)))&&(o=n,d=p)),n=n.next;while(n!==c);return o}(e,t);if(!n)return t;var r=C(n,e);return i(r,r.next),i(n,n.next)}function f(e,t){return _(e.prev,e,t.prev)<0&&_(t.next,e,e.next)<0}function p(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function m(e){var t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function h(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function g(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!function(e,t){var n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&y(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}(e,t)&&(S(e,t)&&S(t,e)&&function(e,t){var n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}(e,t)&&(_(e.prev,e,t.prev)||_(e,t.prev,t))||v(e,t)&&_(e.prev,e,e.next)>0&&_(t.prev,t,t.next)>0)}function _(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function v(e,t){return e.x===t.x&&e.y===t.y}function y(e,t,n,r){var i=x(_(e,t,n)),a=x(_(e,t,r)),o=x(_(n,r,e)),s=x(_(n,r,t));return!!(i!==a&&o!==s||i===0&&b(e,n,t)||a===0&&b(e,r,t)||o===0&&b(n,e,r)||s===0&&b(n,t,r))}function b(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function x(e){return e>0?1:e<0?-1:0}function S(e,t){return _(e.prev,e,e.next)<0?_(e,t,e.next)>=0&&_(e,e.prev,t)>=0:_(e,t,e.prev)<0||_(e,e.next,t)<0}function C(e,t){var n=new E(e.i,e.x,e.y),r=new E(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function w(e,t,n,r){var i=new E(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function T(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function E(e,t,n){this.i=e,this.x=t,this.y=n,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function D(e,t,n,r){for(var i=0,a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}t.exports=n,t.exports.default=n,n.deviation=function(e,t,n,r){var i=t&&t.length,a=i?t[0]*n:e.length,o=Math.abs(D(e,0,a,n));if(i)for(var s=0,c=t.length;s<c;s++){var l=t[s]*n,u=s<c-1?t[s+1]*n:e.length;o-=Math.abs(D(e,l,u,n))}var d=0;for(s=0;s<r.length;s+=3){var f=r[s]*n,p=r[s+1]*n,m=r[s+2]*n;d+=Math.abs((e[f]-e[m])*(e[p+1]-e[f+1])-(e[f]-e[p])*(e[m+1]-e[f+1]))}return o===0&&d===0?0:Math.abs((d-o)/o)},n.flatten=function(e){for(var t=e[0][0].length,n={vertices:[],holes:[],dimensions:t},r=0,i=0;i<e.length;i++){for(var a=0;a<e[i].length;a++)for(var o=0;o<t;o++)n.vertices.push(e[i][a][o]);i>0&&(r+=e[i-1].length,n.holes.push(r))}return n}}))(),1),dN=`clockwise`,fN=`counter-clockwise`,pN={isClosed:!0};function mN(e){return`positions`in e?e.positions:e}function hN(e){return`holeIndices`in e?e.holeIndices:null}function gN(e,t,n,r,i){let a=t,o=n.length;for(let t=0;t<o;t++)for(let i=0;i<r;i++)e[a++]=n[t][i]||0;if(!function(e){let t=e[0],n=e[e.length-1];return t[0]===n[0]&&t[1]===n[1]&&t[2]===n[2]}(n))for(let t=0;t<r;t++)e[a++]=n[0][t]||0;return pN.start=t,pN.end=a,pN.size=r,cA(e,i,pN),a}function _N(e,t,n,r,i=0,a,o){a||=n.length;let s=a-i;if(s<=0)return t;let c=t;for(let t=0;t<s;t++)e[c++]=n[i+t];if(!function(e,t,n,r){for(let i=0;i<t;i++)if(e[n+i]!==e[r-t+i])return!1;return!0}(n,r,i,a))for(let t=0;t<r;t++)e[c++]=n[i+t];return pN.start=t,pN.end=c,pN.size=r,cA(e,o,pN),c}function vN(e,t){var n;(function(e){if(e=e&&e.positions||e,!Array.isArray(e)&&!ArrayBuffer.isView(e))throw Error(`invalid polygon`)})(e);let r=[],i=[];if(`positions`in e){let{positions:n,holeIndices:a}=e;if(a){let e=0;for(let o=0;o<=a.length;o++)e=_N(r,e,n,t,a[o-1],a[o],o===0?dN:fN),i.push(e);return i.pop(),{positions:r,holeIndices:i}}e=n}if(!function(e){return Array.isArray(e[0])}(e))return _N(r,0,e,t,0,r.length,dN),r;if(!((n=e).length>=1&&n[0].length>=2&&Number.isFinite(n[0][0]))){let n=0;for(let[a,o]of e.entries())n=gN(r,n,o,t,a===0?dN:fN),i.push(n);return i.pop(),{positions:r,holeIndices:i}}return gN(r,0,e,t,dN),r}function yN(e,t,n){let r=e.length/3,i=0;for(let a=0;a<r;a++){let o=(a+1)%r;i+=e[a*3+t]*e[o*3+n],i-=e[o*3+t]*e[a*3+n]}return Math.abs(i/2)}function bN(e,t,n,r){let i=e.length/3;for(let a=0;a<i;a++){let i=a*3,o=e[i+0],s=e[i+1],c=e[i+2];e[i+t]=o,e[i+n]=s,e[i+r]=c}}var xN=class extends dk{constructor(e){let{fp64:t,IndexType:n=Uint32Array}=e;super({...e,attributes:{positions:{size:3,type:t?Float64Array:Float32Array},vertexValid:{type:Uint16Array,size:1},indices:{type:n,size:1}}})}get(e){let{attributes:t}=this;return e===`indices`?t.indices&&t.indices.subarray(0,this.vertexCount):t[e]}updateGeometry(e){super.updateGeometry(e);let t=this.buffers.indices;if(t)this.vertexCount=(t.value||t).length;else if(this.data&&!this.geometryAccessor)throw Error(`missing indices buffer`)}prepareGeometry(e){return this.preparePolygon(e,this.inputPositionSize)}normalizeGeometry(e){if(!this.opts.transform)return this.preparePolygon(e,this.positionSize);if(!this.normalize)return e;if(SN(e)){for(let t of e){let{positions:e,holeIndices:n,edgeTypes:r}=t,i=[...n||[],e.length],a=0;for(let t=0;t<i.length;t++){let n=i[t];if(cA(e,t===0?`clockwise`:`counter-clockwise`,{start:a,end:n,size:this.positionSize,isClosed:!0})&&r){let e=a/this.positionSize,t=n/this.positionSize-1,i=r.slice(e,t).reverse();for(let t=0;t<i.length;t++)r[e+t]=i[t]}a=n}}return e}return vN(e,this.positionSize)}preparePolygon(e,t){if(this.normalize){let n=vN(e,t);if(this.opts.resolution){let e=bA(mN(n),hN(n),{size:t,gridResolution:this.opts.resolution,edgeTypes:!0});return this.refinePolygons(e,t)}if(this.opts.wrapLongitude){let e=tj(mN(n),hN(n),{size:t,maxLatitude:86,edgeTypes:!0});return this.refinePolygons(e,t)}return this.opts.projectionTolerance?this.refinePolygons([n],t):n}return e}refinePolygons(e,t){let{projectionTolerance:n,projectionToleranceScale:r,transform:i}=this.opts;if(!n)return e;if(!i)throw Error(`Projection refinement requires preprojected polygons`);let a=r||[1,1,1];return e.map(e=>{let r=mN(e),o=hN(e),s=e.edgeTypes,c=[],l=[],u=[],d=0;for(let e of[...o||[],r.length]){d&&l.push(c.length);let o=Array.from(r.slice(d,e));o.length&&o.slice(0,t).some((e,n)=>e!==o[o.length-t+n])&&o.push(...o.slice(0,t));let f=oj(o,{size:t,targetSize:3,transform:e=>i(Array.from(e)).map((e,t)=>e*a[t]),tolerance:n});for(let e of f.sourcePositions)c.push(e);for(let e=0;e<f.segmentIndices.length;e++){let n=f.segmentIndices[e]+ +(f.segmentFractions[e]===1),r=d/t+n;u.push(s?s[r]:1)}u[u.length-1]=0,d=e}return{positions:c,holeIndices:l,edgeTypes:u}})}getGeometrySize(e){if(SN(e)){let t=0;for(let n of e)t+=this.getGeometrySize(n);return t}return mN(e).length/this.positionSize}getGeometryFromBuffer(e){return this.normalize||this.opts.transform||!this.buffers.indices?super.getGeometryFromBuffer(e):null}updateGeometryAttributes(e,t){if(e&&SN(e))for(let n of e){let e=this.getGeometrySize(n);t.geometrySize=e,this.updateGeometryAttributes(n,t),t.vertexStart+=e,t.indexStart=this.indexStarts[t.geometryIndex+1]}else this._updateIndices(e,t),this._updatePositions(e,t),this._updateVertexValid(e,t)}_updateIndices(e,{geometryIndex:t,vertexStart:n,indexStart:r}){let{attributes:i,indexStarts:a,typedArrayManager:o}=this,s=i.indices;if(!s||!e)return;let c=r,l=function(e,t,n,r,i){let a=hN(e);a&&=a.map(e=>e/t);let o=mN(e),s=r&&(t===3||i),c=t;if(s&&t===2){let e=[];for(let t=0;t<o.length;t+=2)e.push(o[t],o[t+1],0);o=e,c=3}if(n){let e=o.length;o=o.slice();let t=[];for(let r=0;r<e;r+=c){t[0]=o[r],t[1]=o[r+1],s&&(t[2]=o[r+2]??0);let e=n(t);o[r]=e[0],o[r+1]=e[1],s&&(o[r+2]=e[2])}}let l=i?o.slice():null;if(s){let e=yN(o,0,1),t=yN(o,0,2),r=yN(o,1,2);if(!e&&!t&&!r)return[];e>t&&e>r||(t>r?(n||(o=o.slice()),bN(o,0,2,1)):(n||(o=o.slice()),bN(o,2,0,1)))}let u=(0,uN.default)(o,a,c);if(l)for(let e=0;e<u.length;e+=3){let t=u[e]*c,n=u[e+1]*c,r=u[e+2]*c;l[t]*(l[n+1]*l[r+2]-l[n+2]*l[r+1])+l[t+1]*(l[n+2]*l[r]-l[n]*l[r+2])+l[t+2]*(l[n]*l[r+1]-l[n+1]*l[r])<0&&([u[e+1],u[e+2]]=[u[e+2],u[e+1]])}return u}(e,this.positionSize,this.opts.preproject,this.opts.full3d,this.opts.geocentric);s=o.allocate(s,r+l.length,{copy:!0});for(let e=0;e<l.length;e++)s[c++]=l[e]+n;a[t+1]=r+l.length,i.indices=s}_updatePositions(e,{vertexStart:t,geometrySize:n}){let{attributes:{positions:r},positionSize:i}=this;if(!r||!e)return;let a=mN(e);for(let e=t,o=0;o<n;e++,o++){let t=a[o*i],n=a[o*i+1],s=i>2?a[o*i+2]:0;r[e*3]=t,r[e*3+1]=n,r[e*3+2]=s}}_updateVertexValid(e,{vertexStart:t,geometrySize:n}){let{positionSize:r}=this,i=this.attributes.vertexValid,a=e&&hN(e);if(e&&e.edgeTypes?i.set(e.edgeTypes,t):i.fill(1,t,t+n),a)for(let e=0;e<a.length;e++)i[t+a[e]/r-1]=0;i[t+n-1]=0}};function SN(e){return Array.isArray(e)&&e.length>0&&!Number.isFinite(e[0])}var CN=`layout(std140) uniform solidPolygonUniforms {
  bool extruded;
  bool isWireframe;
  float elevationScale;
} solidPolygon;
`,wN={name:`solidPolygon`,source:`struct SolidPolygonUniforms {
  extruded: i32,
  isWireframe: i32,
  elevationScale: f32,
};

@group(0) @binding(auto) var<uniform> solidPolygon: SolidPolygonUniforms;
`,vs:CN,fs:CN,uniformTypes:{extruded:`i32`,isWireframe:`i32`,elevationScale:`f32`}},TN=`in vec4 fillColors;
in vec4 lineColors;
in float rowIndexes;
out vec4 vColor;
struct PolygonProps {
vec3 positions;
vec3 positions64Low;
vec3 normal;
float elevations;
};
vec3 project_offset_normal(vec3 vector) {
if (project.coordinateFrame == COORDINATE_SYSTEM_GEODETIC) {
return normalize(vector * project.commonUnitsPerWorldUnit);
}
return project_normal(vector);
}
void calculatePosition(PolygonProps props) {
vec3 pos = props.positions;
vec3 pos64Low = props.positions64Low;
vec3 normal = props.normal;
vec4 colors = solidPolygon.isWireframe ? lineColors : fillColors;
geometry.worldPosition = props.positions;
geometry.pickingColor = picking_getPickingColorFromIndex(rowIndexes);
if (solidPolygon.extruded) {
pos.z += props.elevations * solidPolygon.elevationScale;
}
gl_Position = project_position_to_clipspace(pos, pos64Low, vec3(0.), geometry.position);
if (solidPolygon.extruded) {
#ifdef IS_SIDE_VERTEX
normal = project_offset_normal(normal);
#else
normal = project_normal(normal);
#endif
geometry.normal = normal;
}
DECKGL_FILTER_GL_POSITION(gl_Position, geometry);
if (solidPolygon.extruded) {
vec3 lightColor = lighting_getLightColor(colors.rgb, project.cameraPosition, geometry.position.xyz, geometry.normal);
vColor = vec4(lightColor, colors.a * layer.opacity);
} else {
vColor = vec4(colors.rgb, colors.a * layer.opacity);
}
DECKGL_FILTER_COLOR(vColor, geometry);
}
`,EN=`#version 300 es
#define SHADER_NAME solid-polygon-layer-vertex-shader
in vec3 vertexPositions;
in vec3 vertexPositions64Low;
in float elevations;
${TN}
void main(void) {
PolygonProps props;
props.positions = vertexPositions;
props.positions64Low = vertexPositions64Low;
props.elevations = elevations;
props.normal = vec3(0.0, 0.0, 1.0);
calculatePosition(props);
}
`,eP=`#version 300 es
#define SHADER_NAME solid-polygon-layer-vertex-shader-side
#define IS_SIDE_VERTEX
in vec2 positions;
in vec3 vertexPositions;
in vec3 nextVertexPositions;
in vec3 vertexPositions64Low;
in vec3 nextVertexPositions64Low;
in float elevations;
in float instanceVertexValid;
${TN}
void main(void) {
if(instanceVertexValid < 0.5){
gl_Position = vec4(0.);
return;
}
PolygonProps props;
vec3 pos;
vec3 pos64Low;
vec3 nextPos;
vec3 nextPos64Low;
#if RING_WINDING_ORDER_CW == 1
pos = vertexPositions;
pos64Low = vertexPositions64Low;
nextPos = nextVertexPositions;
nextPos64Low = nextVertexPositions64Low;
#else
pos = nextVertexPositions;
pos64Low = nextVertexPositions64Low;
nextPos = vertexPositions;
nextPos64Low = vertexPositions64Low;
#endif
props.positions = mix(pos, nextPos, positions.x);
props.positions64Low = mix(pos64Low, nextPos64Low, positions.x);
props.normal = vec3(
pos.y - nextPos.y + (pos64Low.y - nextPos64Low.y),
nextPos.x - pos.x + (nextPos64Low.x - pos64Low.x),
0.0);
props.elevations = elevations * positions.y;
calculatePosition(props);
}
`,tP=`#version 300 es
#define SHADER_NAME solid-polygon-layer-fragment-shader
precision highp float;
in vec4 vColor;
out vec4 fragColor;
void main(void) {
fragColor = vColor;
geometry.uv = vec2(0.);
DECKGL_FILTER_COLOR(fragColor, geometry);
}
`;function nP(){return`fn project_offset_normal(vector: vec3<f32>) -> vec3<f32> {
  if (project.coordinateFrame == COORDINATE_SYSTEM_GEODETIC) {
    return normalize(vector * project.commonUnitsPerWorldUnit);
  }
  return project_normal(vector);
}

fn apply_polygon_color(
  colors: vec4<f32>,
  normal: vec3<f32>,
  position: vec4<f32>
) -> vec4<f32> {
  if (solidPolygon.extruded != 0) {
    let lightColor = lighting_getLightColor2(
      colors.rgb,
      project.cameraPosition,
      position.xyz,
      normal
    );
    return vec4<f32>(lightColor, colors.a * layer.opacity);
  }
  return vec4<f32>(colors.rgb, colors.a * layer.opacity);
}
`}function rP(){return`@fragment
fn fragmentMain(inp: Varyings) -> @location(0) vec4<f32> {
  geometry.uv = vec2<f32>(0.0, 0.0);
  fragmentGeometry.uv = geometry.uv;


  if (picking.isActive > 0.5) {
    if (!picking_isColorValid(inp.pickingColor)) {
      discard;
    }
    var extensionColor = vec4<f32>(inp.pickingColor, 1.0);
    DECKGL_FILTER_COLOR(&extensionColor, fragmentGeometry);
    // Color filters may discard, but must not alter the picking payload.
    return picking_getFragmentOutput(inp.pickingColor, inp.position);
  }

  var fragColor = inp.vColor;

  if (picking.isHighlightActive > 0.5) {
    let highlightedObjectColor = picking_normalizeColor(picking.highlightedObjectColor);
    if (picking_isColorZero(abs(inp.pickingColor - highlightedObjectColor))) {
      let highLightAlpha = picking.highlightColor.a;
      let blendedAlpha = highLightAlpha + fragColor.a * (1.0 - highLightAlpha);
      if (blendedAlpha > 0.0) {
        let highLightRatio = highLightAlpha / blendedAlpha;
        fragColor = vec4<f32>(
          mix(fragColor.rgb, picking.highlightColor.rgb, highLightRatio),
          blendedAlpha
        );
      } else {
        fragColor = vec4<f32>(fragColor.rgb, 0.0);
      }
    }
  }

  DECKGL_FILTER_COLOR(&fragColor, fragmentGeometry);
  return deckgl_premultiplied_alpha(fragColor);
}
`}var iP=[0,0,0,255],aP={filled:!0,extruded:!1,wireframe:!1,_normalize:!0,_windingOrder:`CW`,_full3d:!1,_projectionTolerance:{type:`number`,value:0,min:0},elevationScale:{type:`number`,min:0,value:1},getPolygon:{type:`accessor`,arrow:`row`,value:e=>e.polygon},getElevation:{type:`accessor`,arrow:`row`,value:1e3},getFillColor:{type:`accessor`,arrow:`row-color`,value:iP},getLineColor:{type:`accessor`,arrow:`row-color`,value:iP},material:!0},oP={enter:(e,t)=>t.length?t.subarray(t.length-e.length):e},sP=class extends ak{getShaders(e){let t=!this.props._normalize&&this.props._windingOrder===`CCW`?0:1;return super.getShaders({vs:e===`top`?EN:eP,fs:tP,source:function(e,t){return e===`top`?`${nP()}

struct Attributes {
  @location(0) vertexPositions: vec3<f32>,
  @location(1) vertexPositions64Low: vec3<f32>,
  @location(2) elevations: f32,
  @location(3) fillColors: vec4<f32>,
  @location(4) lineColors: vec4<f32>,
  @location(5) rowIndexes: u32,
};

struct Varyings {
  @builtin(position) position: vec4<f32>,
  @location(0) vColor: vec4<f32>,
  @location(1) pickingColor: vec3<f32>,
};

@vertex
fn vertexMain(attributes: Attributes) -> Varyings {
  var outp: Varyings;

  var pos = attributes.vertexPositions;
  if (solidPolygon.extruded != 0) {
    pos.z += attributes.elevations * solidPolygon.elevationScale;
  }

  geometry.worldPosition = attributes.vertexPositions;
  geometry.pickingColor = picking_getPickingColorFromIndex(attributes.rowIndexes);

  let projectedPosition = project_position_to_clipspace_and_commonspace(
    pos,
    attributes.vertexPositions64Low,
    vec3<f32>(0.0)
  );
  geometry.position = projectedPosition.commonPosition;
  outp.position = projectedPosition.clipPosition;

  let normal = project_normal(vec3<f32>(0.0, 0.0, 1.0));
  geometry.normal = normal;

  let colors = select(
    attributes.fillColors,
    attributes.lineColors,
    solidPolygon.isWireframe != 0
  );
  outp.vColor = apply_polygon_color(colors, normal, geometry.position);
  outp.pickingColor = geometry.pickingColor;


  DECKGL_FILTER_GL_POSITION(&outp.position, geometry);

  return outp;
}

${rP()}
`:function(e){return`const RING_WINDING_ORDER_CW: bool = ${e?`true`:`false`};

${nP()}

struct Attributes {
  @location(0) positions: vec2<f32>,
  @location(1) vertexPositions: vec3<f32>,
  @location(2) vertexPositions64Low: vec3<f32>,
  @location(3) nextVertexPositions: vec3<f32>,
  @location(4) nextVertexPositions64Low: vec3<f32>,
  @location(5) vertexValid: f32,
  @location(6) elevations: f32,
  @location(7) fillColors: vec4<f32>,
  @location(8) lineColors: vec4<f32>,
  @location(9) rowIndexes: u32,
};

struct Varyings {
  @builtin(position) position: vec4<f32>,
  @location(0) vColor: vec4<f32>,
  @location(1) pickingColor: vec3<f32>,
};

@vertex
fn vertexMain(attributes: Attributes) -> Varyings {
  var outp: Varyings;
  outp.position = vec4<f32>(0.0);
  outp.vColor = vec4<f32>(0.0);
  outp.pickingColor = picking_getPickingColorFromIndex(attributes.rowIndexes);

  if (attributes.vertexValid < 0.5) {
    DECKGL_FILTER_GL_POSITION(&outp.position, geometry);
    return outp;
  }

  let pos = select(attributes.nextVertexPositions, attributes.vertexPositions, RING_WINDING_ORDER_CW);
  let pos64Low = select(
    attributes.nextVertexPositions64Low,
    attributes.vertexPositions64Low,
    RING_WINDING_ORDER_CW
  );
  let nextPos = select(attributes.vertexPositions, attributes.nextVertexPositions, RING_WINDING_ORDER_CW);
  let nextPos64Low = select(
    attributes.vertexPositions64Low,
    attributes.nextVertexPositions64Low,
    RING_WINDING_ORDER_CW
  );

  let position = mix(pos, nextPos, attributes.positions.x);
  let position64Low = mix(pos64Low, nextPos64Low, attributes.positions.x);

  var worldPosition = position;
  if (solidPolygon.extruded != 0) {
    worldPosition.z += attributes.elevations * attributes.positions.y * solidPolygon.elevationScale;
  }

  geometry.worldPosition = position;
  geometry.pickingColor = picking_getPickingColorFromIndex(attributes.rowIndexes);

  let projectedPosition = project_position_to_clipspace_and_commonspace(
    worldPosition,
    position64Low,
    vec3<f32>(0.0)
  );
  geometry.position = projectedPosition.commonPosition;
  outp.position = projectedPosition.clipPosition;

  let normal = project_offset_normal(vec3<f32>(
    pos.y - nextPos.y + (pos64Low.y - nextPos64Low.y),
    nextPos.x - pos.x + (nextPos64Low.x - pos64Low.x),
    0.0
  ));
  geometry.normal = normal;

  let colors = select(
    attributes.fillColors,
    attributes.lineColors,
    solidPolygon.isWireframe != 0
  );
  outp.vColor = apply_polygon_color(colors, normal, geometry.position);
  outp.pickingColor = geometry.pickingColor;


  DECKGL_FILTER_GL_POSITION(&outp.position, geometry);

  return outp;
}

${rP()}
`}(t)}(e,!!t),defines:{RING_WINDING_ORDER_CW:t},modules:[u6,C0,_p,g6,wN]})}get wrapLongitude(){return!1}getBounds(){return this.getAttributeManager()?.getBounds([`vertexPositions`])}initializeState(){this.setState({numInstances:0,polygonTesselator:new xN({fp64:this.use64bitPositions(),IndexType:Uint32Array})});let e=this.getAttributeManager(),t=this.context.device.type===`webgpu`;e.add({indices:{size:1,isIndexed:!0,update:this.calculateIndices,noAlloc:!0},vertexPositions:{...this.usePositionTransforms(),size:3,type:`float64`,stepMode:`dynamic`,fp64:this.use64bitPositions(),transition:oP,accessor:`getPolygon`,update:this.calculatePositions,noAlloc:!0,shaderAttributes:{nextVertexPositions:{vertexOffset:1}}},[t?`vertexValid`:`instanceVertexValid`]:{size:1,type:t?`float32`:`uint16`,stepMode:`instance`,update:this.calculateVertexValid,noAlloc:!0},elevations:{transform:null,size:1,stepMode:`dynamic`,transition:oP,accessor:`getElevation`,bufferGroup:`solid-polygon-instance-data`},fillColors:{transform:null,size:this.props.colorFormat.length,type:`unorm8`,stepMode:`dynamic`,transition:oP,accessor:`getFillColor`,semanticType:`color`,defaultValue:iP,bufferGroup:`solid-polygon-instance-data`},lineColors:{transform:null,size:this.props.colorFormat.length,type:`unorm8`,stepMode:`dynamic`,transition:oP,accessor:`getLineColor`,semanticType:`color`,defaultValue:iP,bufferGroup:`solid-polygon-instance-data`},rowIndexes:{size:1,type:`uint32`,stepMode:`dynamic`,accessor:(e,{index:t})=>e&&e.__source?e.__source.index:t,bufferGroup:`solid-polygon-instance-data`}})}getPickingInfo(e){let t=super.getPickingInfo(e),{index:n}=t,r=this.props.data;return r[0]&&r[0].__source&&(t.object=r.find(e=>e.__source.index===n)),t}disablePickingIndex(e){let t=this.props.data;if(t[0]&&t[0].__source)for(let n=0;n<t.length;n++)t[n].__source.index===e&&this._disablePickingIndex(n);else super.disablePickingIndex(e)}draw(e){let{extruded:t,filled:n,wireframe:r,elevationScale:i}=this.props,{topModel:a,sideModel:o,wireframeModel:s,polygonTesselator:c}=this.state,l=Math.max(0,c.instanceCount-1),u={extruded:!!t,elevationScale:i,isWireframe:!1};s&&r&&(s.setInstanceCount(l),s.shaderInputs.setProps({solidPolygon:{...u,isWireframe:!0}}),s.draw(this.context.renderPass,this.getModelDrawOptions(s,e))),o&&n&&(o.setInstanceCount(l),o.shaderInputs.setProps({solidPolygon:u}),o.draw(this.context.renderPass,this.getModelDrawOptions(o,e))),a&&n&&(a.setVertexCount(c.vertexCount),a.shaderInputs.setProps({solidPolygon:u}),a.draw(this.context.renderPass,this.getModelDrawOptions(a,e)))}updateState(e){super.updateState(e),this.updateGeometry(e);let{props:t,oldProps:n,changeFlags:r}=e,i=this.getAttributeManager(),a=i.attributes;a.elevations.settings.transform=t._projectionTolerance?cP:null,a.fillColors.settings.transform=t._projectionTolerance?lP:null,a.lineColors.settings.transform=t._projectionTolerance?lP:null,(r.extensionsChanged||t.filled!==n.filled||t.extruded!==n.extruded)&&(this.state.models?.forEach(e=>e.destroy()),this.setState(this._getModels()),i.invalidateAll())}updateGeometry({props:e,oldProps:t,changeFlags:n}){let{viewport:r}=this.context,i=this.getSubdivisionStep(),a=!!(this.state.packedCrs&&r.crs?.coordinateFrame===`geocentric`),o=n.projectionChanged||this.state.subdivisionStep!==i||r.isGeospatial&&(!j(e.modelMatrix,t.modelMatrix,1)||!j(e.coordinateOrigin,t.coordinateOrigin,1)),s=e._projectionTolerance!==t._projectionTolerance||e._projectionTolerance>0&&e._normalize!==t._normalize;if(s||n.dataChanged||o||n.updateTriggersChanged&&(n.updateTriggersChanged.all||n.updateTriggersChanged.getPolygon)){let{polygonTesselator:t}=this.state,c=e.data.attributes||{},l=sj(this.state.packedCrs);if(e._projectionTolerance&&(!l||!this.usePositionTransforms().transform||!e._normalize||c.getPolygon&&!ArrayBuffer.isView(c.getPolygon.value??c.getPolygon)||Object.keys(c).some(e=>e!==`getPolygon`)))throw Error(`Projection refinement requires linear target units, normalized polygons and per-object attributes`);t.updateGeometry({data:e.data,normalize:e._normalize,geometryBuffer:c.getPolygon,buffers:c,getGeometry:e.getPolygon,transform:this.usePositionTransforms().transform?.bind(this),preproject:this.state.packedCrs?e=>this.state.preproject?r.projectPosition(e,{sourceCrs:this.state.packedCrs}):this.projectPosition(e,{viewport:r,autoOffset:!1}):void 0,positionFormat:e.positionFormat,wrapLongitude:e.wrapLongitude&&!this.state.preproject&&this.state.sourceCrs?.signature===`WGS84`,resolution:i,projectionTolerance:e._projectionTolerance,projectionToleranceScale:l??void 0,fp64:this.use64bitPositions(),dataChanged:o||s?void 0:n.dataChanged,full3d:e._full3d||a,geocentric:a}),this.setState({subdivisionStep:i,numInstances:t.instanceCount,startIndices:t.vertexStarts}),(!n.dataChanged||o||s)&&this.getAttributeManager().invalidateAll()}}_getModels(){let{id:e,filled:t,extruded:n}=this.props,r,i,a;if(t){let t=this.getShaders(`top`);t.defines={...t.defines,NON_INSTANCED_MODEL:1};let n=this.getAttributeManager().getBufferLayouts({isInstanced:!1});this.context.device.type===`webgpu`&&(n=n.filter(e=>e.name!==`indices`&&e.name!==`vertexValid`&&e.name!==`instanceVertexValid`&&e.name!==`nextVertexPositions`)),r=new SE(this.context.device,{...t,id:`${e}-top`,topology:`triangle-list`,bufferLayout:n,isIndexed:!0,isInstanced:!1,userData:{excludeAttributes:{vertexValid:!0,instanceVertexValid:!0,nextVertexPositions:!0}}})}if(n){let t=this.getAttributeManager().getBufferLayouts({isInstanced:!0});this.context.device.type===`webgpu`&&(t=t.filter(e=>e.name!==`indices`)),i=new SE(this.context.device,{...this.getShaders(`side`),id:`${e}-side`,bufferLayout:t,geometry:new Sm({topology:`triangle-strip`,attributes:{positions:{size:2,value:new Float32Array([1,0,0,0,1,1,0,1])}}}),isInstanced:!0,userData:{excludeAttributes:{indices:!0}}}),a=new SE(this.context.device,{...this.getShaders(`side`),id:`${e}-wireframe`,bufferLayout:t,geometry:new Sm({topology:`line-strip`,attributes:{positions:{size:2,value:new Float32Array([1,0,0,0,0,1,1,1])}}}),isInstanced:!0,userData:{excludeAttributes:{indices:!0}}})}return{models:[i,a,r].filter(Boolean),topModel:r,sideModel:i,wireframeModel:a}}calculateIndices(e){let{polygonTesselator:t}=this.state;e.startIndices=t.indexStarts,e.value=t.get(`indices`)}calculatePositions(e){let{polygonTesselator:t}=this.state;e.startIndices=t.vertexStarts,e.value=t.get(`positions`)}calculateVertexValid(e){let t=this.props.data.attributes?.instanceVertexValid?.value,n=this.context.device.type===`webgpu`&&t?t:this.state.polygonTesselator.get(`vertexValid`);e.value=this.context.device.type===`webgpu`&&n?Float32Array.from(n):n}};sP.defaultProps=aP,sP.layerName=`SolidPolygonLayer`;function cP(e){if(this.props._projectionTolerance&&typeof e!=`number`)throw Error(`Projection refinement requires per-object elevations`);return e}function lP(e){if(this.props._projectionTolerance&&(typeof e?.[0]==`object`||e?.length>4))throw Error(`Projection refinement requires per-object colors`);return this.props._projectionTolerance&&this.props.colorFormat===`RGB`&&e?.length===4?e.slice(0,3):e}var uP={dashAlignMode:`f32`,dashGapPickable:`i32`,dashUnits:`i32`},dP=`
struct PathStyleUniforms {
  dashAlignMode: f32,
  dashGapPickable: i32,
  dashUnits: i32,
};
@group(0) @binding(auto) var<uniform> pathStyle: PathStyleUniforms;

fn pathStyle_mod(value: f32, period: f32) -> f32 {
  return value - floor(value / period) * period;
}

fn pathStyle_dashIntegral(position: f32, solid: f32, period: f32) -> f32 {
  return floor(position / period) * solid + min(pathStyle_mod(position, period), solid);
}

fn pathStyle_fitPeriod(length: f32, period: f32) -> f32 {
  return max(length / max(round(length / period), 1.0), 0.0001);
}
`,fP=`
struct PathStyleUniforms {
  dashGapPickable: i32,
};
@group(0) @binding(auto) var<uniform> pathStyle: PathStyleUniforms;
const PATH_STYLE_PI = 3.141592653589793;
fn pathStyle_mod(value: f32, period: f32) -> f32 {
  return value - floor(value / period) * period;
}
`,pP=`
// Calculate position along rounded rectangle perimeter in stroke-width units
fn pathStyle_getPerimeterPosition(fragUV: vec2<f32>, dims: vec2<f32>, radii: vec4<f32>, lineWidth: f32) -> f32 {
  let width = dims.x;
  let height = dims.y;

  let maxRadius = min(width, height) * 0.5;
  let rBL = min(radii.w, maxRadius);
  let rTL = min(radii.z, maxRadius);
  let rTR = min(radii.x, maxRadius);
  let rBR = min(radii.y, maxRadius);

  let p = fragUV * dims;

  let leftLen = height - rBL - rTL;
  let topLen = width - rTL - rTR;
  let rightLen = height - rTR - rBR;
  let bottomLen = width - rBR - rBL;

  let arcBL = PATH_STYLE_PI * 0.5 * rBL;
  let arcTL = PATH_STYLE_PI * 0.5 * rTL;
  let arcTR = PATH_STYLE_PI * 0.5 * rTR;
  let arcBR = PATH_STYLE_PI * 0.5 * rBR;

  var pos = 0.0;

  let distLeft = p.x;
  let distRight = width - p.x;
  let distBottom = p.y;
  let distTop = height - p.y;
  let minDist = min(min(distLeft, distRight), min(distBottom, distTop));

  if (p.x < rBL && p.y < rBL) {
    let c = vec2<f32>(rBL, rBL);
    let d = p - c;
    let angle = atan2(-d.x, -d.y);
    pos = angle / (PATH_STYLE_PI * 0.5) * arcBL;
  } else if (p.x < rTL && p.y > height - rTL) {
    let c = vec2<f32>(rTL, height - rTL);
    let d = p - c;
    let angle = atan2(d.y, -d.x);
    pos = arcBL + leftLen + angle / (PATH_STYLE_PI * 0.5) * arcTL;
  } else if (p.x > width - rTR && p.y > height - rTR) {
    let c = vec2<f32>(width - rTR, height - rTR);
    let d = p - c;
    let angle = atan2(d.x, d.y);
    pos = arcBL + leftLen + arcTL + topLen + angle / (PATH_STYLE_PI * 0.5) * arcTR;
  } else if (p.x > width - rBR && p.y < rBR) {
    let c = vec2<f32>(width - rBR, rBR);
    let d = p - c;
    let angle = atan2(-d.y, d.x);
    pos = arcBL + leftLen + arcTL + topLen + arcTR + rightLen + angle / (PATH_STYLE_PI * 0.5) * arcBR;
  } else if (minDist == distLeft) {
    pos = arcBL + clamp(p.y - rBL, 0.0, leftLen);
  } else if (minDist == distTop) {
    pos = arcBL + leftLen + arcTL + clamp(p.x - rTL, 0.0, topLen);
  } else if (minDist == distRight) {
    pos = arcBL + leftLen + arcTL + topLen + arcTR + clamp(height - rTR - p.y, 0.0, rightLen);
  } else {
    pos = arcBL + leftLen + arcTL + topLen + arcTR + rightLen + arcBR + clamp(width - rBR - p.x, 0.0, bottomLen);
  }

  return pos / lineWidth;
}

// Simple rectangular perimeter calculation (no rounded corners)
fn pathStyle_getRectPerimeterPosition(fragUV: vec2<f32>, dims: vec2<f32>, lineWidth: f32) -> f32 {
  let width = dims.x;
  let height = dims.y;

  let distLeft = fragUV.x * width;
  let distRight = (1.0 - fragUV.x) * width;
  let distBottom = fragUV.y * height;
  let distTop = (1.0 - fragUV.y) * height;

  let minDist = min(min(distLeft, distRight), min(distBottom, distTop));

  var pos = 0.0;
  if (minDist == distLeft) {
    pos = fragUV.y * height;
  } else if (minDist == distTop) {
    pos = height + fragUV.x * width;
  } else if (minDist == distRight) {
    pos = height + width + (1.0 - fragUV.y) * height;
  } else {
    pos = 2.0 * height + width + (1.0 - fragUV.x) * width;
  }

  return pos / lineWidth;
}
`,mP={"glsl:vs:#main-end":`
#ifdef PATH_STYLE_OFFSET
float offsetWidth = abs(instanceOffsets * 2.0) + 1.0;
float offsetDir = sign(instanceOffsets);
vPathPosition.x = (vPathPosition.x + offsetDir) * offsetWidth - offsetDir;
vPathPosition.y *= offsetWidth;
vPathLength *= offsetWidth;
#ifdef DASH_ENABLED
vDashSegment *= offsetWidth;
#endif
#endif
#ifdef DASH_ENABLED
float strokeHalfWidth = width.x;
#ifdef PATH_STYLE_OFFSET
strokeHalfWidth /= offsetWidth;
#endif
float dashWidthPixels = path.billboard
? strokeHalfWidth * project.focalDistance
: strokeHalfWidth * project.scale;
float strokeHalfWidthPixels = path.billboard
? strokeHalfWidth
: strokeHalfWidth * project.scale;
float dashUnitPixels = strokeHalfWidthPixels;
if (pathStyle.dashUnits == 1) {
dashUnitPixels = 1.0;
} else if (pathStyle.dashUnits == 2) {
dashUnitPixels = project_size_to_pixel(1.0);
} else if (pathStyle.dashUnits == 3) {
dashUnitPixels = project.scale;
}
pathStyle_dashArray = instanceDashArrays * (dashUnitPixels / dashWidthPixels);
#ifdef DASH_MODE_PATH
vec2 dashOffsetAndLength = (instanceDashOffsets * project.scale) / dashWidthPixels;
pathStyle_dashPathLength = dashOffsetAndLength.y;
float dashUnitLength = pathStyle_dashArray.x + pathStyle_dashArray.y;
float dashPeriod = pathStyle.dashAlignMode == 0.0
? dashUnitLength
: pathStyle_dashPathLength / max(round(pathStyle_dashPathLength / max(dashUnitLength, 0.0001)), 1.0);
pathStyle_dashOffset = dashPeriod > 0.0 ? mod(dashOffsetAndLength.x, dashPeriod) : 0.0;
#else
pathStyle_dashOffset = 0.0;
pathStyle_dashPathLength = 0.0;
#endif
#endif
`,"glsl:fs:#main-end":`
#ifdef DASH_ENABLED
#ifdef ANTIALIASING
if (inRoundedDashGap) {
float pathCoverage = smoothedge(0.0, edgePixels);
float resolvedCapMultiplier =
min(pathCoverage, roundedDashResolvedCoverage) / max(pathCoverage, 1e-6);
dashCoverage = mix(
resolvedCapMultiplier,
roundedDashDutyCycle,
roundedDashSubPixelBlend
);
}
#endif
if (shouldDiscardDash) {
discard;
}
fragColor.a *= dashCoverage;
#endif
#ifdef PATH_STYLE_OFFSET
#ifndef ANTIALIASING
if (abs(vPathPosition.x) > 1.0) {
discard;
}
#endif
#endif
`},hP={"glsl:vs:#decl":`
layout(std140) uniform pathStyleUniforms {
float dashAlignMode;
bool dashGapPickable;
highp int dashUnits;
} pathStyle;
`,"glsl:fs:#decl":`
layout(std140) uniform pathStyleUniforms {
float dashAlignMode;
bool dashGapPickable;
highp int dashUnits;
} pathStyle;
in vec2 vDashSegment;
float dashPatternIntegral(float position, float solidLength, float unitLength) {
return floor(position / unitLength) * solidLength +
min(mod(position, unitLength), solidLength);
}
float dashPatternCoverage(
float position,
float solidLength,
float unitLength,
float filterWidth
) {
float halfFilter = 0.5 * filterWidth;
float reducedPosition = mod(position, unitLength);
return (dashPatternIntegral(reducedPosition + halfFilter, solidLength, unitLength) -
dashPatternIntegral(reducedPosition - halfFilter, solidLength, unitLength)) / filterWidth;
}
`,"glsl:fs:#main-start":`
float dashCoverage = 1.0;
bool shouldDiscardDash = false;
bool inRoundedDashGap = false;
float roundedDashResolvedCoverage = 1.0;
float roundedDashSubPixelBlend = 0.0;
float roundedDashDutyCycle = 1.0;
float solidLength = pathStyle_dashArray.x;
float gapLength = pathStyle_dashArray.y;
float unitLength = solidLength + gapLength;
if (unitLength > 0.0 && gapLength > 0.0) {
float offset;
if (pathStyle.dashAlignMode == 0.0) {
offset = pathStyle_dashOffset;
} else {
#ifdef DASH_MODE_PATH
unitLength = pathStyle_dashPathLength / max(round(pathStyle_dashPathLength / unitLength), 1.0);
#else
unitLength = vDashSegment.y / max(round(vDashSegment.y / unitLength), 1.0);
#endif
solidLength = min(solidLength, unitLength);
offset = solidLength / 2.0;
#ifdef DASH_MODE_PATH
offset += pathStyle_dashOffset;
#endif
}
float alongPath = vDashSegment.x + offset;
float unitOffset = mod(alongPath, unitLength);
float filterWidth = max(fwidth(alongPath), 0.0001);
if (bool(picking.isActive)) {
bool inGap = unitOffset > solidLength;
if (inGap && path.capType > 0.5) {
inGap = length(vec2(
min(unitOffset - solidLength, unitLength - unitOffset),
vPathPosition.x
)) > 1.0;
}
if (inGap && !pathStyle.dashGapPickable) {
shouldDiscardDash = true;
}
} else if (path.capType <= 0.5) {
float filterCenter = alongPath;
#ifndef DASH_MODE_PATH
if (pathStyle.dashAlignMode == 0.0 && vDashSegment.y > filterWidth) {
float halfFilter = 0.5 * filterWidth;
float segmentPosition = vDashSegment.x;
filterCenter += clamp(
clamp(segmentPosition, halfFilter, vDashSegment.y - halfFilter) - segmentPosition,
-halfFilter,
halfFilter
);
}
#endif
dashCoverage = dashPatternCoverage(filterCenter, solidLength, unitLength, filterWidth);
} else {
float distanceAlongGap = min(unitOffset - solidLength, unitLength - unitOffset);
float distanceToEnd = length(vec2(max(distanceAlongGap, 0.0), vPathPosition.x));
float capEdgePixels = (1.0 - distanceToEnd) / max(fwidth(distanceToEnd), 1e-6);
if (distanceAlongGap > 0.0) {
inRoundedDashGap = true;
roundedDashResolvedCoverage = smoothedge(0.0, capEdgePixels);
dashCoverage = roundedDashResolvedCoverage;
}
float subPixelBlend = smoothstep(unitLength, 2.0 * unitLength, filterWidth);
roundedDashSubPixelBlend = subPixelBlend;
float boundedSolidLength = min(solidLength, unitLength);
float effectiveGap = max(unitLength - boundedSolidLength, 0.0);
float capSpan = 2.0 * sqrt(max(1.0 - vPathPosition.x * vPathPosition.x, 0.0));
float roundedDutyCycle = clamp(
(boundedSolidLength + min(effectiveGap, capSpan)) / unitLength,
0.0,
1.0
);
roundedDashDutyCycle = roundedDutyCycle;
dashCoverage = mix(dashCoverage, roundedDutyCycle, subPixelBlend);
}
dashCoverage = clamp(dashCoverage, 0.0, 1.0);
shouldDiscardDash = shouldDiscardDash || dashCoverage <= 0.0;
}
`},gP={"glsl:vs:#main-end":`
pathStyle_dashArray = instanceDashArrays;
`,"glsl:fs:#decl":`
layout(std140) uniform pathStyleUniforms {
bool dashGapPickable;
} pathStyle;
#define PI 3.141592653589793
`,"glsl:fs:#main-start":`
bool inDashGap = false;
float dashUnitLength = pathStyle_dashArray.x + pathStyle_dashArray.y;
if (dashUnitLength > 0.0 && scatterplot.stroked > 0.5) {
float _distToCenter = length(unitPosition) * outerRadiusPixels;
float innerRadius = innerUnitRadius * outerRadiusPixels;
if (_distToCenter >= innerRadius) {
float strokeWidth = (1.0 - innerUnitRadius) * outerRadiusPixels;
float midStrokeRadius = (innerUnitRadius + 1.0) * 0.5 * outerRadiusPixels;
float angle = atan(unitPosition.y, unitPosition.x) + PI;
float circumference = 2.0 * PI * midStrokeRadius;
float posAlongStroke = (angle / (2.0 * PI)) * circumference / strokeWidth;
float unitOffset = mod(posAlongStroke, dashUnitLength);
if (unitOffset > pathStyle_dashArray.x) {
if (scatterplot.filled > 0.5) {
inDashGap = true;
} else {
if (!(pathStyle.dashGapPickable && bool(picking.isActive))) {
discard;
}
}
}
}
}
`,"glsl:fs:#main-end":`
if (inDashGap) {
float alphaFactor = fragColor.a / max(vLineColor.a, 0.001);
fragColor = vec4(vFillColor.rgb, vFillColor.a * alphaFactor);
fragColor = picking_filterPickingColor(fragColor);
fragColor = picking_filterHighlightColor(fragColor);
}
`},_P={"glsl:vs:#main-end":`
pathStyle_dashArray = instanceDashArrays;
`,"glsl:fs:#decl":`
layout(std140) uniform pathStyleUniforms {
bool dashGapPickable;
} pathStyle;
#define PI 3.141592653589793
float getPerimeterPosition(vec2 fragUV, vec2 dims, vec4 radii, float lineWidth) {
float width = dims.x;
float height = dims.y;
float maxRadius = min(width, height) * 0.5;
float rBL = min(radii.w, maxRadius);
float rTL = min(radii.z, maxRadius);
float rTR = min(radii.x, maxRadius);
float rBR = min(radii.y, maxRadius);
vec2 p = fragUV * dims;
float leftLen = height - rBL - rTL;
float topLen = width - rTL - rTR;
float rightLen = height - rTR - rBR;
float bottomLen = width - rBR - rBL;
float arcBL = PI * 0.5 * rBL;
float arcTL = PI * 0.5 * rTL;
float arcTR = PI * 0.5 * rTR;
float arcBR = PI * 0.5 * rBR;
float pos = 0.0;
float distLeft = p.x;
float distRight = width - p.x;
float distBottom = p.y;
float distTop = height - p.y;
float minDist = min(min(distLeft, distRight), min(distBottom, distTop));
if (p.x < rBL && p.y < rBL) {
vec2 c = vec2(rBL, rBL);
vec2 d = p - c;
float angle = atan(-d.x, -d.y);
pos = angle / (PI * 0.5) * arcBL;
} else if (p.x < rTL && p.y > height - rTL) {
vec2 c = vec2(rTL, height - rTL);
vec2 d = p - c;
float angle = atan(d.y, -d.x);
pos = arcBL + leftLen + angle / (PI * 0.5) * arcTL;
} else if (p.x > width - rTR && p.y > height - rTR) {
vec2 c = vec2(width - rTR, height - rTR);
vec2 d = p - c;
float angle = atan(d.x, d.y);
pos = arcBL + leftLen + arcTL + topLen + angle / (PI * 0.5) * arcTR;
} else if (p.x > width - rBR && p.y < rBR) {
vec2 c = vec2(width - rBR, rBR);
vec2 d = p - c;
float angle = atan(-d.y, d.x);
pos = arcBL + leftLen + arcTL + topLen + arcTR + rightLen + angle / (PI * 0.5) * arcBR;
} else if (minDist == distLeft) {
pos = arcBL + clamp(p.y - rBL, 0.0, leftLen);
} else if (minDist == distTop) {
pos = arcBL + leftLen + arcTL + clamp(p.x - rTL, 0.0, topLen);
} else if (minDist == distRight) {
pos = arcBL + leftLen + arcTL + topLen + arcTR + clamp(height - rTR - p.y, 0.0, rightLen);
} else {
pos = arcBL + leftLen + arcTL + topLen + arcTR + rightLen + arcBR + clamp(width - rBR - p.x, 0.0, bottomLen);
}
return pos / lineWidth;
}
float getRectPerimeterPosition(vec2 fragUV, vec2 dims, float lineWidth) {
float width = dims.x;
float height = dims.y;
float distLeft = fragUV.x * width;
float distRight = (1.0 - fragUV.x) * width;
float distBottom = fragUV.y * height;
float distTop = (1.0 - fragUV.y) * height;
float minDist = min(min(distLeft, distRight), min(distBottom, distTop));
float pos = 0.0;
if (minDist == distLeft) {
pos = fragUV.y * height;
} else if (minDist == distTop) {
pos = height + fragUV.x * width;
} else if (minDist == distRight) {
pos = height + width + (1.0 - fragUV.y) * height;
} else {
pos = 2.0 * height + width + (1.0 - fragUV.x) * width;
}
return pos / lineWidth;
}
`,"glsl:fs:#main-start":`
bool inDashGap = false;
float dashUnitLength = pathStyle_dashArray.x + pathStyle_dashArray.y;
if (dashUnitLength > 0.0 && textBackground.stroked) {
float distToEdge;
bool hasRoundedCorners = textBackground.borderRadius != vec4(0.0);
if (hasRoundedCorners) {
distToEdge = round_rect(uv, dimensions, textBackground.borderRadius);
} else {
distToEdge = rect(uv, dimensions);
}
if (distToEdge <= vLineWidth && distToEdge >= 0.0) {
float posAlongStroke;
if (hasRoundedCorners) {
posAlongStroke = getPerimeterPosition(uv, dimensions, textBackground.borderRadius, vLineWidth);
} else {
posAlongStroke = getRectPerimeterPosition(uv, dimensions, vLineWidth);
}
float unitOffset = mod(posAlongStroke, dashUnitLength);
if (unitOffset > pathStyle_dashArray.x) {
if (vFillColor.a > 0.0) {
inDashGap = true;
} else {
if (!(pathStyle.dashGapPickable && bool(picking.isActive))) {
discard;
}
}
}
}
}
`,"glsl:fs:#main-end":`
if (inDashGap) {
float alphaFactor = fragColor.a / max(vLineColor.a, 0.001);
fragColor = vec4(vFillColor.rgb, vFillColor.a * alphaFactor);
fragColor = picking_filterPickingColor(fragColor);
fragColor = picking_filterHighlightColor(fragColor);
}
`},vP={"glsl:vs:DECKGL_FILTER_SIZE":`
float offsetWidth = abs(instanceOffsets * 2.0) + 1.0;
size *= offsetWidth;
`},yP={getDashArray:{type:`accessor`,value:[0,0]},getOffset:{type:`accessor`,value:0},dashJustified:!1,dashGapPickable:!1,dashUnits:`widths`},bP={widths:0,pixels:1,meters:2,common:3},xP=[`instanceDashArrays`,`instanceDashOffsets`,`instanceOffsets`];function SP({props:e,oldProps:t,changeFlags:n}){return!j(e.modelMatrix,t.modelMatrix,2)||n.projectionChanged||!j(e.coordinateOrigin,t.coordinateOrigin,1)}function CP(e,t,n){let r=e.context.viewport;if(!(r instanceof sx)||r.zoom<12)return e.projectPosition(t,e.state.preproject?{sourceCrs:e.internalState.packedCrs,modelMatrix:null,coordinateOrigin:[0,0,0],autoOffset:!1}:{autoOffset:!1});let i=sf([],[t[0],t[1],t[2]||0,1],n.modelMatrix);switch(e.props.coordinateSystem){case`meter-offsets`:case`lnglat-offsets`:break;default:if(e.internalState.packedCrs?.signature===`WGS84`&&Math.abs(i[1]-n.coordinateOrigin[1])>.25){let e=i[0];n.wrapLongitude&&(e=((e+180)%360+360)%360-180);let t=r.projectPosition([e,i[1],0]);return[t[0]-n.commonOrigin[0],t[1]-n.commonOrigin[1],i[2]*n.commonUnitsPerMeter[2]]}_d(i,i,n.coordinateOrigin)}let a=i[1];return function(e,t,n){return e[0]=t[0]*n[0],e[1]=t[1]*n[1],e[2]=t[2]*n[2],e}([],i,function(e,t,n,r){return e[0]=t[0]+n[0]*r,e[1]=t[1]+n[1]*r,e[2]=t[2]+n[2]*r,e}([],n.commonUnitsPerWorldUnit,n.commonUnitsPerWorldUnit2,a))}var wP=class extends sk{constructor({dash:e=!1,offset:t=!1,dashMode:n,highPrecisionDash:r=!1}={}){let i=n??(r?`path`:`segment`);super({dash:e||r||n!==void 0,offset:t,dashMode:i,highPrecisionDash:i===`path`})}getLayerType(e){if(`pathTesselator`in e.state)return`path`;let t=e.constructor.layerName;return t===`ScatterplotLayer`?`scatterplot`:t===`TextBackgroundLayer`?`textBackground`:null}synchronizeAttributes(e){let t=e.getAttributeManager(),n=this.getLayerType(e);if(!t||!n)return!1;let r=t.getAttributes(),i=new Set;this.opts.dash&&i.add(`instanceDashArrays`),n===`path`&&this.opts.dash&&this.opts.dashMode===`path`&&i.add(`instanceDashOffsets`),n===`path`&&this.opts.offset&&i.add(`instanceOffsets`);let a=!1;for(let e of xP)r[e]&&!i.has(e)&&(t.remove([e]),a=!0);return i.has(`instanceDashArrays`)&&!r.instanceDashArrays&&(t.addInstanced({instanceDashArrays:{size:2,accessor:`getDashArray`}}),a=!0),i.has(`instanceDashOffsets`)&&!r.instanceDashOffsets&&(t.addInstanced({instanceDashOffsets:{size:2,accessor:[`getPath`],update:this.calculateDashMetrics}}),a=!0),i.has(`instanceOffsets`)&&!r.instanceOffsets&&(t.addInstanced({instanceOffsets:{size:1,accessor:`getOffset`}}),a=!0),a}isEnabled(e){return this.getLayerType(e)!==null}getShaders(e){let t=e.getLayerType(this);if(!t)return null;if(t===`scatterplot`||t===`textBackground`)return e.opts.dash?{plugins:[function(e,t){return{name:`pathStyle`,module:{name:`pathStyle`,source:e?fP+pP:fP,uniformTypes:{dashGapPickable:`i32`}},vertexInputs:{instanceDashArrays:`vec2<f32>`},interStageVariables:{pathStyle_dashArray:{type:`vec2<f32>`}},injections:{...t,"wgsl:vs:DECKGL_FILTER_GL_POSITION":`pathStyle_dashArray = instanceDashArrays;`,"wgsl:fs:#decl":`
var<private> pathStyle_inGap: bool;
var<private> pathStyle_fillColor: vec4<f32>;
var<private> pathStyle_lineAlpha: f32;
var<private> pathStyle_hasFill: bool;
`,"wgsl:fs:#main-start":e?`
pathStyle_inGap = false;
pathStyle_fillColor = varyings.vFillColor;
pathStyle_lineAlpha = varyings.vLineColor.a;
pathStyle_hasFill = varyings.vFillColor.a > 0.0;
let period = pathStyle_dashArray.x + pathStyle_dashArray.y;
if (period > 0.0 && textBackground.stroked != 0 && varyings.vLineWidth > 0.0) {
  let rounded = any(textBackground.borderRadius != vec4<f32>(0.0));
  var distance = rect(varyings.uv, varyings.dimensions);
  if (rounded) {
    distance = round_rect(varyings.uv, varyings.dimensions, textBackground.borderRadius);
  }
  if (distance >= 0.0 && distance <= varyings.vLineWidth) {
    var along = pathStyle_getRectPerimeterPosition(varyings.uv, varyings.dimensions, varyings.vLineWidth);
    if (rounded) {
      along = pathStyle_getPerimeterPosition(
        varyings.uv, varyings.dimensions, textBackground.borderRadius, varyings.vLineWidth
      );
    }
    pathStyle_inGap = pathStyle_mod(along, period) > pathStyle_dashArray.x;
  }
}
`:`
pathStyle_inGap = false;
pathStyle_fillColor = varyings.vFillColor;
pathStyle_lineAlpha = varyings.vLineColor.a;
pathStyle_hasFill = scatterplot.filled != 0;
let period = pathStyle_dashArray.x + pathStyle_dashArray.y;
let strokeWidth = 1.0 - varyings.innerUnitRadius;
if (period > 0.0 && scatterplot.stroked != 0 && strokeWidth > 0.0 &&
    length(varyings.unitPosition) >= varyings.innerUnitRadius) {
  let angle = atan2(varyings.unitPosition.y, varyings.unitPosition.x) + PATH_STYLE_PI;
  let along = angle * (1.0 + varyings.innerUnitRadius) * 0.5 / strokeWidth;
  pathStyle_inGap = pathStyle_mod(along, period) > pathStyle_dashArray.x;
}
`,"wgsl:fs:DECKGL_FILTER_COLOR":`
if (pathStyle_inGap) {
  if (pathStyle_hasFill) {
    let coverage = (*color).a / max(pathStyle_lineAlpha, 0.001);
    *color = vec4<f32>(pathStyle_fillColor.rgb, pathStyle_fillColor.a * coverage);
  } else if (!(pathStyle.dashGapPickable != 0 && picking.isActive > 0.5)) {
    discard;
  }
}
`}}}(t===`textBackground`,t===`scatterplot`?gP:_P)]}:null;let n={};e.opts.dash&&(n.DASH_ENABLED=!0,e.opts.dashMode===`path`&&(n.DASH_MODE_PATH=!0)),e.opts.offset&&(n.PATH_STYLE_OFFSET=!0);let{dash:r,offset:i,dashMode:a}=e.opts,o={...(r||i)&&mP,...r&&hP,...i&&vP};return{defines:n,plugins:[function(e,t,n,r){return{name:`pathStyle`,module:{name:`pathStyle`,...e&&{source:dP,uniformTypes:uP}},vertexInputs:{...t&&{instanceOffsets:`f32`},...e&&{instanceDashArrays:`vec2<f32>`},...e&&n&&{instanceDashOffsets:`vec2<f32>`}},interStageVariables:e?{pathStyle_dashArray:{type:`vec2<f32>`},pathStyle_dashOffset:{type:`f32`},pathStyle_dashPathLength:{type:`f32`}}:{},injections:{...r,...t&&{"wgsl:vs:DECKGL_FILTER_SIZE":`*size *= abs(instanceOffsets * 2.0) + 1.0;`},"wgsl:vs:DECKGL_PATH_STYLE_COORDINATES":`
var offsetWidth = 1.0;
#ifdef PATH_STYLE_OFFSET
  offsetWidth = abs(instanceOffsets * 2.0) + 1.0;
  let offsetDirection = sign(instanceOffsets);
  (*pathPosition).x = ((*pathPosition).x + offsetDirection) * offsetWidth - offsetDirection;
  (*pathPosition).y *= offsetWidth;
  *pathLength *= offsetWidth;
  #ifdef DASH_ENABLED
    *dashSegment *= offsetWidth;
  #endif
#endif
#ifdef DASH_ENABLED
  let strokeHalfWidth = halfWidth / offsetWidth;
  let dashWidthPixels = max(select(strokeHalfWidth * project.scale, strokeHalfWidth * project.focalDistance, path.billboard != 0), 0.0001);
  let strokeHalfWidthPixels = select(strokeHalfWidth * project.scale, strokeHalfWidth, path.billboard != 0);
  let dashUnitPixels = select(
    select(strokeHalfWidthPixels, 1.0, pathStyle.dashUnits == 1),
    select(project_unit_size_to_pixel(1.0, UNIT_METERS), project.scale, pathStyle.dashUnits == 3),
    pathStyle.dashUnits >= 2
  );
  pathStyle_dashArray = instanceDashArrays * (dashUnitPixels / dashWidthPixels);
  pathStyle_dashOffset = 0.0;
  pathStyle_dashPathLength = 0.0;
  #ifdef DASH_MODE_PATH
    let offsetAndLength = instanceDashOffsets * project.scale / dashWidthPixels;
    pathStyle_dashPathLength = offsetAndLength.y;
    let period = max(pathStyle_dashArray.x + pathStyle_dashArray.y, 0.0001);
    let fittedPeriod = pathStyle_fitPeriod(offsetAndLength.y, period);
    pathStyle_dashOffset = pathStyle_mod(offsetAndLength.x, select(period, fittedPeriod, pathStyle.dashAlignMode != 0.0));
  #endif
#endif
`,...e&&{"wgsl:fs:#decl":`
var<private> pathStyle_dashCoverage: f32;
var<private> pathStyle_discardDash: bool;
var<private> pathStyle_roundedGap: bool;
var<private> pathStyle_capCoverage: f32;
var<private> pathStyle_dutyCycle: f32;
var<private> pathStyle_subPixelBlend: f32;
`,"wgsl:fs:#main-start":`
let gap = pathStyle_dashArray.y;
let unitLength = max(pathStyle_dashArray.x + gap, 0.0001);
var fitLength = varyings.vDashSegment.y;
#ifdef DASH_MODE_PATH
  fitLength = pathStyle_dashPathLength;
#endif
let justified = pathStyle.dashAlignMode != 0.0;
let period = select(unitLength, pathStyle_fitPeriod(fitLength, unitLength), justified);
let solid = min(pathStyle_dashArray.x, period);
let along = varyings.vDashSegment.x + pathStyle_dashOffset + select(0.0, solid * 0.5, justified);
let phase = pathStyle_mod(along, period);
let filterWidth = max(fwidth(along), 0.0001);
let gapDistance = min(phase - solid, period - phase);
let transverse = varyings.vPathPosition.x;
let endDistance = length(vec2<f32>(max(gapDistance, 0.0), transverse));
let pathStyle_edgePixels = (1.0 - endDistance) / max(fwidth(endDistance), 1e-6);
pathStyle_capCoverage = smoothedge(0.0, pathStyle_edgePixels);
// Each segment restarts the pattern. Slide a footprint that reaches past a joint back inside
// the segment so it does not read this pattern's gap there and draw seams. Capping the slide at
// half a footprint keeps coverage continuous into join and cap fragments beyond the segment ends.
// Justified dashes end every segment on a half dash, so they keep the centered footprint.
var filterCenter = phase;
#ifndef DASH_MODE_PATH
  let segmentPosition = varyings.vDashSegment.x;
  let segmentLength = varyings.vDashSegment.y;
  if (!justified && segmentLength > filterWidth) {
    let halfFilter = 0.5 * filterWidth;
    filterCenter += clamp(
      clamp(segmentPosition, halfFilter, segmentLength - halfFilter) - segmentPosition,
      -halfFilter,
      halfFilter
    );
  }
#endif
let rectangularCoverage = (
  pathStyle_dashIntegral(filterCenter + 0.5 * filterWidth, solid, period) -
  pathStyle_dashIntegral(filterCenter - 0.5 * filterWidth, solid, period)
) / filterWidth;
let capSpan = 2.0 * sqrt(max(1.0 - transverse * transverse, 0.0));
pathStyle_dutyCycle = clamp((solid + min(period - solid, capSpan)) / period, 0.0, 1.0);
pathStyle_subPixelBlend = smoothstep(period, 2.0 * period, filterWidth);
let rounded = path.capType > 0.5;
pathStyle_roundedGap = gap > 0.0 && rounded && gapDistance > 0.0;
pathStyle_dashCoverage = 1.0;
pathStyle_discardDash = false;
if (gap > 0.0) {
  if (picking.isActive > 0.5) {
    let inGap = phase > solid && (!rounded || endDistance > 1.0);
    pathStyle_discardDash = inGap && pathStyle.dashGapPickable == 0;
  } else if (rounded) {
    pathStyle_dashCoverage = mix(
      select(1.0, pathStyle_capCoverage, pathStyle_roundedGap), pathStyle_dutyCycle, pathStyle_subPixelBlend
    );
  } else {
    pathStyle_dashCoverage = clamp(rectangularCoverage, 0.0, 1.0);
  }
}
`},"wgsl:fs:DECKGL_PATH_STYLE_COLOR":`
#ifdef DASH_ENABLED
  var coverage = pathStyle_dashCoverage;
  if (pathStyle_roundedGap && picking.isActive <= 0.5) {
    let resolved = min(pathCoverage, pathStyle_capCoverage) / max(pathCoverage, 1e-6);
    coverage = mix(resolved, pathStyle_dutyCycle, pathStyle_subPixelBlend);
  }
  if (pathStyle_discardDash || coverage <= 0.0) { discard; }
  (*color).a *= coverage;
#endif
#ifdef PATH_STYLE_OFFSET
  #ifndef ANTIALIASING
    if (abs(pathPosition.x) > 1.0) { discard; }
  #endif
#endif
`}}}(r,i,a===`path`,o)]}}initializeState(e,t){t.synchronizeAttributes(this)}updateState(e,t){if(t.isEnabled(this)){if(e.changeFlags.extensionsChanged){let e=t.synchronizeAttributes(this),n=this.getAttributeManager();if(n&&e){n.invalidateAll();for(let e of this.getModels())e.setBufferLayout(n.getBufferLayouts(e))}}if(t.opts.dash){let n=t.getLayerType(this);if(n===`path`&&t.opts.dashMode===`path`&&SP(e)&&this.getAttributeManager()?.invalidate(`instanceDashOffsets`),n===`scatterplot`||n===`textBackground`){let e={dashGapPickable:!!this.props.dashGapPickable};this.setShaderModuleProps({pathStyle:e})}else{let e={dashAlignMode:+!!this.props.dashJustified,dashGapPickable:!!this.props.dashGapPickable,dashUnits:bP[this.props.dashUnits??`widths`]};this.setShaderModuleProps({pathStyle:e})}}}}calculateDashMetrics(e,{startRow:t,endRow:n}){let r=this.state.pathTesselator,i=r?.vertexStarts,a=r?.instanceCount,o=r?.get(`positions`);if(!i||a===void 0||typeof r?.getPathSegmentIndices!=`function`)throw Error(`PathStyleExtension requires PathLayer tessellation data for path dashes.`);let s=this.props.data?.attributes?.getPath,c=ArrayBuffer.isView(s)?s:s?.value,l=ArrayBuffer.isView(c),u=o&&(!s||r.normalize||r.opts?.isWebGPU);if(s&&!l||!u&&!l)throw Error(`PathStyleExtension cannot calculate whole-path dash metrics from GPU-only getPath data; supply data.attributes.instanceDashOffsets.`);let d=e.value,f=e.size,p=Math.max(0,t),m=Math.min(n,i.length-1),h=3,g=3,_=0;if(!u){let e=c.BYTES_PER_ELEMENT;h=s?.size||(this.props.positionFormat===`XY`?2:3),g=s?.stride?s.stride/e:h,_=s?.offset?s.offset/e:0}let v=[,,,],y=l6.getUniforms({viewport:this.context.viewport,modelMatrix:this.props.modelMatrix,coordinateSystem:this.props.coordinateSystem,sourceCrs:this.internalState.sourceCrs,coordinateOrigin:this.props.coordinateOrigin,autoWrapLongitude:this.wrapLongitude}),b=e=>{if(u)v[0]=o[e*3],v[1]=o[e*3+1],v[2]=o[e*3+2];else{let t=_+e*g;v[0]=c[t],v[1]=c[t+1],v[2]=h===3?c[t+2]:0}return v};e.startIndices=i;for(let e=p;e<m;e++){let t=i[e],n=Math.min(i[e+1]??a,a);d.fill(0,t*f,n*f);let o=r.getPathSegmentIndices(e),s=0,c=-2,l=null;for(let e of o){let t=e*f;d[t]=s;let n=e===c+1&&l?l:CP(this,b(e),y),r=CP(this,b(e+1),y);s+=vd(n,r),c=e,l=r}if(f>1)for(let e=t;e<n;e++)d[e*f+1]=s}}getDashOffsets(e){let t=[0],n=this.props.positionFormat===`XY`?2:3,r=Array.isArray(e[0]),i=r?e.length:e.length/n,a,o;for(let s=0;s<i-1;s++)a=r?e[s]:e.slice(s*n,s*n+n),a=this.projectPosition(a,{autoOffset:!1}),s>0&&(t[s]=t[s-1]+vd(o,a)),o=a;return t[i-1]=0,t}};wP.defaultProps=yP,wP.extensionName=`PathStyleExtension`;var TP=`layout(std140) uniform tripsUniforms {
  bool fadeTrail;
  float trailLength;
  float currentTime;
} trips;
`,EP={name:`trips`,source:`struct TripsUniforms {
  fadeTrail: i32,
  trailLength: f32,
  currentTime: f32,
};

@group(0) @binding(auto)
var<uniform> trips: TripsUniforms;
`,vs:TP,fs:TP,uniformTypes:{fadeTrail:`i32`,trailLength:`f32`,currentTime:`f32`}};function eF(e,t=e.length,n=!1){let r=new Float32Array(t*2);if(e.length===0)return r;let i=t>e.length,a=n?e.length:Math.max(e.length-1,1);for(let n=0;n<t;n++){let t=i?n%a:Math.min(n,e.length-1),o=i?(t+1)%a:Math.min(t+1,e.length-1);r[n*2]=e[t],r[n*2+1]=e[o]}return r}var tF={name:`trips`,module:EP,vertexInputs:{instanceTimestamps:`vec2<f32>`},interStageVariables:{vTime:{type:`f32`}},injections:{"wgsl:vs:DECKGL_FILTER_PATH_COLOR_VERTEX":`
  var tripsPathProgress = 0.0;
  if (pathLength > 0.0) {
    tripsPathProgress = pathPosition.y / pathLength;
  }
  vTime = mix(instanceTimestamps.x, instanceTimestamps.y, tripsPathProgress);
  if (trips.fadeTrail != 0) {
    (*color).a *= 1.0 - (trips.currentTime - vTime) / trips.trailLength;
  }`,"wgsl:fs:DECKGL_FILTER_PATH_COLOR":`
  if (vTime > trips.currentTime ||
      (trips.fadeTrail != 0 && vTime < trips.currentTime - trips.trailLength)) {
    discard;
  }`}},nF={fadeTrail:!0,trailLength:{type:`number`,value:120,min:0},currentTime:{type:`number`,value:0,min:0},getTimestamps:{type:`accessor`,arrow:`row`,value:e=>e.timestamps}},rF={"glsl:vs:#decl":`in float instanceTimestamps;
in float instanceNextTimestamps;
out float vTime;
`,"glsl:vs:#main-end":`#ifdef DASH_ENABLED
// Camera clipping shortens the visible geometry, but trip time still follows the original segment.
float tripsPathProgress = vDashSegment.y > 0.0 ? vDashSegment.x / vDashSegment.y : 0.0;
#else
float tripsPathProgress = vPathLength > 0.0 ? vPathPosition.y / vPathLength : 0.0;
#endif
vTime = instanceTimestamps + (instanceNextTimestamps - instanceTimestamps) * tripsPathProgress;
`,"glsl:fs:#decl":`in float vTime;
`,"glsl:fs:DECKGL_FILTER_COLOR":`if(vTime > trips.currentTime || (trips.fadeTrail && (vTime < trips.currentTime - trips.trailLength))) {
  discard;
}
if(trips.fadeTrail) {
  color.a *= 1.0 - (trips.currentTime - vTime) / trips.trailLength;
}
`},iF=class extends sN{getShaders(){let e=super.getShaders(),t=this.context.device.type===`webgpu`?tF:{name:`trips`,module:EP,injections:rF};return e.plugins=[...e.plugins||[],t],e}initializeState(){super.initializeState(),this.getAttributeManager().addInstanced({...this.context.device.type===`webgpu`?{instanceTimestamps:{size:2,accessor:`getTimestamps`,update:this.calculateWebGPUTimestamps,bufferGroup:`path-instance-data`}}:{timestamps:{size:1,accessor:`getTimestamps`,shaderAttributes:{instanceTimestamps:{vertexOffset:0},instanceNextTimestamps:{vertexOffset:1}}}}})}calculateWebGPUTimestamps(e,{data:t,props:n}){let{pathTesselator:r}=this.state,{instanceCount:i,vertexStarts:a}=r,o=new Float32Array(i*2),{iterable:s,objectInfo:c}=ew(t);for(let e of s){c.index++;let t=a[c.index],r=a[c.index+1]??i;if(r<=t)continue;let s=n.getTimestamps?.(e,c)??[];o.set(eF(s,r-t,n._pathType===`loop`),t*2)}e.startIndices=a,e.value=o}draw(e){let{fadeTrail:t,trailLength:n,currentTime:r}=this.props,i={fadeTrail:t,trailLength:n,currentTime:r};this.state.model.shaderInputs.setProps({trips:i}),super.draw(e)}};iF.layerName=`TripsLayer`,iF.defaultProps=nF;var aF=.002,oF=4,sF=class{city;scenery;pieces=[];near=[];idle=!1;arrived=[];waiting;loading=0;seen;constructor(e,t){this.city=e,this.scenery=t,this.waiting=new Map(t.tiles.map(e=>[e,0]))}cell([e,t]){let[n,r,i,a]=this.city.box,[o,s]=this.scenery.grid,c=(e,t)=>Math.min(t-1,Math.max(0,Math.floor(e*t)));return`${c((e-n)/(i-n),o)}-${c((t-r)/(a-r),s)}`}look(e){if(e!==this.seen){this.seen=e;let[t,n,r,i]=this.city.box,[a,o]=this.scenery.grid,[s,c,l,u]=e.getBounds(),d=[],f=(r-t)/a,p=(i-n)/o;for(let r=0;r<a;r++)for(let i=0;i<o;i++){let a=t+r*f,o=n+i*p;if(a-aF>l||a+f+aF<s||o-aF>u||o+p+aF<c)continue;let m=(e,t,n)=>Math.max(0,e-n,n-e-t);d.push({id:`${r}-${i}`,far:Math.hypot(m(a,f,e.longitude)*.81,m(o,p,e.latitude))})}this.near=d.sort((e,t)=>e.far-t.far).map(e=>e.id)}let t=performance.now(),n=this.near.filter(e=>this.waiting.has(e));for(let e of n)this.loading<oF&&this.waiting.get(e)<=t&&this.load(e);this.idle=!n.length&&!this.loading&&!this.arrived.length}load(e){this.waiting.delete(e),this.loading++,Ck(`data/scenery/${e}.json`).then(e=>{this.arrived.push(e)},()=>{this.waiting.set(e,performance.now()+5e3)}).finally(()=>{this.loading--})}take(){let e=this.arrived.shift();return e&&this.pieces.push(e),!!e}},W=(e,t=255)=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16),t],cF=(e,t)=>[e[0],e[1],e[2],t],lF=(e,t,n)=>e.map((e,r)=>e+(t[r]-e)*n),uF=e=>`vec3(${e.slice(0,3).map(e=>(e/255).toFixed(4)).join(`, `)})`,dF=[[14,W(`#ffd0c4`)],[25,W(`#ff8266`)],[37,W(`#e88a34`)],[52,W(`#a99a3a`)],[70,W(`#3f8f68`)],[92,W(`#1a6880`)]],G={route:W(`#e2f4ff`),glow:W(`#46a8ff`),other:W(`#a9a6dc`),wave:W(`#9a6bff`),waveFront:W(`#e6d8ff`),closed:W(`#ff2850`),start:W(`#5adcff`),end:W(`#ff78c8`),car:W(`#ffd25a`),smooth:dF[5][1],slow:dF[3][1],stuck:dF[0][1],casing:W(`#04070f`),bridgeRim:W(`#5a6c94`),pier:W(`#3c4a68`),kerb:W(`#51658f`,200),streak:W(`#fff1dc`),heatLow:W(`#3a3029`),heatHigh:W(`#ffd488`),ground:W(`#0a1122`),grid:W(`#4a6aa8`),roadLight:W(`#33476f`),townLight:W(`#3a3040`),lane:W(`#5a6b94`),haze:W(`#0a1224`),building:W(`#2a3350`),landmark:W(`#465478`)},fF={park:{fill:W(`#0b2620`),edge:W(`#1f5a41`,130),texture:1},wood:{fill:W(`#0a231c`),edge:W(`#1a4d38`,110),texture:1},water:{fill:W(`#0f3a66`),edge:W(`#3f8fd0`,170),texture:2},residential:{fill:W(`#141521`)},commercial:{fill:W(`#1c1b2d`)},industrial:{fill:W(`#1a1a20`)},education:{fill:W(`#13203a`)},medical:{fill:W(`#211829`)},sports:{fill:W(`#0e262e`),edge:W(`#235560`,100)},religious:{fill:W(`#122833`)},cemetery:{fill:W(`#152422`)},military:{fill:W(`#171b20`),texture:3},barren:{fill:W(`#191714`)}},pF={fill:W(`#121829`)},mF=Array.from({length:101},(e,t)=>function(e){let t=dF.findIndex(([t])=>e<=t);if(t===0)return dF[0][1];if(t<0)return dF.at(-1)[1];let[n,r]=dF[t-1],[i,a]=dF[t];return lF(r,a,(e-n)/(i-n))}(t)),hF={motorway:3,trunk:3,primary:2,secondary:1,tertiary:0},gF=e=>hF[e.cls]??0,_F=e=>e.layer??0,vF=e=>!!e.z,yF=e=>e.lanes*3.3+(e.lanes===1?1.2:.8),bF=(e,t)=>{let n=e.data.flatMap((n,r)=>t(n,e.code[r]%2)?[r]:[]);return{data:n.map(t=>e.data[t]),code:n.map(t=>e.code[t])}};function xF(e){let t=0;return e.map((n,r)=>r?t+=Math.hypot((n[0]-e[r-1][0])*90300,(n[1]-e[r-1][1])*111200):0)}var SF=class{city;order=[];before=new Map;length;constructor(e){this.city=e,this.length=e.edges.map(e=>xF(e.geom).at(-1));let t=new Map,n=e.edges.filter(e=>gF(e)>=2&&!e.link);for(let e of n)t.set(e.u,[...t.get(e.u)??[],e]);let r=(e,t)=>Math.atan2((t[1]-e[1])*111200,(t[0]-e[0])*90300),i=new Map;for(let e of n){let n=r(e.geom.at(-2),e.geom.at(-1)),a=null,o=.8;for(let i of t.get(e.v)??[]){let t=Math.abs(Math.atan2(Math.sin(r(i.geom[0],i.geom[1])-n),Math.cos(r(i.geom[0],i.geom[1])-n)));i.id!==e.rev&&!this.before.has(i.id)&&t<o&&(a=i,o=t)}a&&(i.set(e.id,a.id),this.before.set(a.id,e.id))}let a=new Set,o=e=>{for(;e!==void 0&&!a.has(e);e=i.get(e))a.add(e),this.order.push(e)};for(let e of n)this.before.has(e.id)||o(e.id);for(let e of n)o(e.id)}times(e){let t=this.city.edges.map(()=>[0,0]),n=new Map;for(let r of this.order){let i=e[r]??100,a=Math.max(1,this.city.edges[r].free*i/360),o=n.get(this.before.get(r)??-1)??r*37.7%512;t[r]=[o%4096,i>0?a:0],n.set(r,o+this.length[r]/a)}return t}},CF=`layout(std140) uniform flowUniforms { float clock; float zoom; float streaks; float dim; float heat; } flow;
`,wF={name:`flow`,vs:CF,fs:CF,uniformTypes:{clock:`f32`,zoom:`f32`,streaks:`f32`,dim:`f32`,heat:`f32`}},TF=`
float farness(vec3 lngLat) { return project_common_position_to_clipspace(vec4(project_position(lngLat), 1.0)).w / project.focalDistance; }`,EF=class extends sk{static extensionName=`Surface`;static defaultProps={getRoad:{type:`accessor`,value:[0,0,0]},getMetres:{type:`accessor`,value:0},clock:0,zoom:13,streaks:0,dim:0,heat:0};initializeState(){this.getAttributeManager().addInstanced({instanceRoads:{size:3,accessor:`getRoad`},instanceMetres:{size:1,accessor:`getMetres`}})}draw(){let{clock:e,zoom:t,streaks:n,dim:r,heat:i}=this.props;this.setShaderModuleProps({flow:{clock:e,zoom:t,streaks:n,dim:r,heat:i}})}getShaders(){return{modules:[wF],inject:{"vs:#decl":`
in vec3 instanceRoads; in float instanceMetres;
flat out vec4 road; flat out float laneCount; flat out vec2 ends; flat out vec3 passing; out vec4 lane; out float far;
float meshScale = 1.0, middle = 0.0, halfWidth = 1.0;
${TF}
float part(float code, float unit, float count) { return mod(floor(code / unit), count); }`,"vs:DECKGL_FILTER_SIZE":`
  float surface = part(instanceRoads.x, 1.0, 2.0), rank = part(instanceRoads.x, 2.0, 4.0), level = part(instanceRoads.x, 16.0, 4.0);
  far = farness(geometry.worldPosition);
  float pixel = project_pixel_size(1.0) * max(far, 0.05);
  halfWidth = max(size.x, pixel * (0.38 + 0.2 * rank));
  float rim = surface > 0.5 ? 0.0 : clamp(halfWidth * 0.35, pixel * (0.5 + 0.2 * rank), pixel * 5.0) * (level > 1.5 ? 1.7 : 1.0);
  middle = part(instanceRoads.x, 64.0, 2.0) * -1.06;
  meshScale = 1.0 + rim / halfWidth + abs(middle);
  road = vec4(surface, rank, level, 1.0 + rim / halfWidth);
  laneCount = part(instanceRoads.x, 128.0, 8.0);
  size *= halfWidth * meshScale / size.x;`,"vs:#main-end":`
  float along = vPathPosition.y * meshScale * halfWidth / project.commonUnitsPerMeter.x; // metres from the start of this segment
  lane = vec4(vPathPosition.x * meshScale - middle, vPathPosition.y * meshScale, vPathLength * meshScale, instanceMetres + along);
  passing = vec3(instanceRoads.yz, halfWidth / project.commonUnitsPerMeter.x);
  ends = vec2(instanceTypes == 1.0 || instanceTypes == 3.0, instanceTypes == 2.0 || instanceTypes == 3.0);`,"fs:#decl":`
flat in vec4 road; flat in float laneCount; flat in vec2 ends; in vec4 lane; in float far;
flat in vec3 passing; // when streaks pass the start of the edge, their speed, half the road width in metres
float hash(float n) { return fract(sin(n * 12.9898) * 43758.5453); }
/** Streaks of one period; every second one fades in as the map zooms closer, so their spacing on screen stays even. */
float streak(float across, float metresPerPixel) {
  float closer = flow.zoom - 12.3, period = 64.0 / exp2(floor(closer));
  float turn = (flow.clock - passing.x - lane.w / passing.y) / period, number = floor(turn), x = fract(turn);
  float size = clamp(13.0 * metresPerPixel / (passing.y * period), 0.0, 0.32);
  float shape = smoothstep(0.0, size * 0.18, x) * (1.0 - smoothstep(size * 0.18, size, x));
  float extra = mod(number, 2.0) > 0.5 ? fract(closer) : 1.0;
  return shape * extra * (0.45 + 0.55 * hash(mod(number, 4096.0 / period))) * exp(-across * across * 3.5);
}`,"fs:DECKGL_FILTER_COLOR":`
  bool isCasing = road.x < 0.5, isBridge = road.z > 1.5, isTunnel = road.z < 0.5;
  float edge = road.w, across = abs(lane.x), beyond = lane.y < 0.0 ? -lane.y : max(0.0, lane.y - lane.z);
  float radial = across;
  if (beyond > 0.0 && ((lane.y < 0.0 && ends.x > 0.5) || (lane.y > lane.z && ends.y > 0.5))) {
    if (isCasing && isBridge) discard; // a round end would cut into the road that the bridge joins
    radial = length(vec2(across, beyond));
  }
  float soft = max(fwidth(lane.x), 1e-5), pixels = 1.0 / soft; // half the road width in pixels
  float cover = clamp((edge - radial) / soft + 0.5, 0.0, 1.0);
  if (cover <= 0.0 || (picking.isActive > 0.5 && isCasing)) discard;
  float haze = smoothstep(1.3, 4.5, far);
  if (isCasing) {
    color = vec4(${uF(G.casing)}, isTunnel ? 0.35 : 0.85);
    if (isBridge) color.rgb = mix(color.rgb, ${uF(G.bridgeRim)}, smoothstep(2.0, 5.0, pixels) * (1.0 - smoothstep(0.0, 1.3, abs((edge - across) / soft - 1.4))));
  } else {
    float near = smoothstep(3.0, 9.0, pixels), rank = road.y;
    vec3 paint = color.rgb;
    // far away: a rounded bead of light; close up: dark asphalt with glowing kerbs
    float bead = 0.86 + 0.26 * (1.0 - across * across) * step(1.5, rank);
    float kerb = 0.34 + 0.16 * across + 0.62 * smoothstep(0.74, 0.93, across);
    color.rgb = paint * mix(bead, kerb, near);
    float lanes = laneCount;
    if (lanes > 1.5 && near > 0.0) {
      float x = (lane.x * 0.5 + 0.5) * lanes, line = abs(x - round(x)) * 2.0 / lanes / soft;
      float inner = step(0.5, x) * step(x, lanes - 0.5), dash = smoothstep(0.0, 0.6, abs(mod(lane.w, 12.0) - 6.0) - 3.2);
      color.rgb = mix(color.rgb, paint * 0.95 + 0.06, near * inner * dash * (1.0 - smoothstep(0.4, 1.4, line)) * 0.75);
    }
    if (flow.streaks > 0.0 && passing.y > 0.0) {
      float light = streak(lane.x, passing.z / pixels) * flow.streaks;
      color.rgb = mix(color.rgb, mix(paint, ${uF(G.streak)}, 0.72), clamp(light * 1.25, 0.0, 1.0) * (1.0 - haze));
    }
    float quiet = (rank > 1.5 ? 0.0 : rank > 0.5 ? 0.2 : 0.38) * (1.0 - flow.heat);
    if (isTunnel) quiet = max(quiet, 0.55 + 0.25 * step(5.0, mod(lane.w, 14.0) - 4.0) * smoothstep(1.5, 4.0, pixels));
    color.rgb = mix(color.rgb, ${uF(G.ground)}, max(max(quiet, haze * 0.6), quiet + (1.0 - quiet) * flow.dim));
  }
  color.a *= cover * (1.0 - haze * 0.45);`}}}},eI=class extends sk{static extensionName=`Halo`;getShaders(){return{inject:{"vs:#decl":`out vec2 corner; out vec2 body; out float far; ${TF}`,"vs:#main-end":`corner = vCornerOffset; body = vec2(vPathPosition.y, vPathLength); far = farness(geometry.worldPosition);`,"fs:#decl":`in vec2 corner; in vec2 body; in float far;`,"fs:DECKGL_FILTER_COLOR":`
  float away = body.x < 0.0 || body.x > body.y ? length(corner) : abs(geometry.uv.x);
  float light = max(0.0, 1.0 - away);
  color.a *= light * light * (0.55 + 0.45 * light) * (1.0 - 0.7 * smoothstep(1.3, 4.5, far));
  color.rgb *= color.a;`}}}},tI=class extends sk{static extensionName=`Steady`;getShaders(){return{inject:{"vs:#decl":TF,"vs:DECKGL_FILTER_SIZE":`size *= max(1.0, project_pixel_size(path.widthMinPixels * 0.5) * farness(geometry.worldPosition) / size.x);`}}}},nI={depthCompare:`always`,depthWriteEnabled:!1,blend:!0,blendColorOperation:`max`,blendAlphaOperation:`max`,blendColorSrcFactor:`one`,blendColorDstFactor:`one`,blendAlphaSrcFactor:`one`,blendAlphaDstFactor:`one`},rI=.035,iI=([e,t,n,r])=>[e-rI*1.23,t-rI,n+rI*1.23,r+rI],aI=(e,t)=>`vec2(${e.toFixed(6)}, ${t.toFixed(6)})`,oI=e=>`(geometry.worldPosition.xy - ${aI((e[0]+e[2])/2,(e[1]+e[3])/2)}) * vec2(90300.0, 111200.0)`,sI=([e,t,n,r])=>`
  vec2 inner = ${aI((n-e)/2*90300,(r-t)/2*111200)} - abs(spot);
  color.a *= smoothstep(0.0, 800.0, min(inner.x, inner.y));`,cI=`
float grain(vec2 p) { return fract(sin(dot(floor(p), vec2(127.1, 311.7))) * 43758.5453); }
float cloud(vec2 p) {
  vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(grain(i), grain(i + vec2(1.0, 0.0)), f.x), mix(grain(i + vec2(0.0, 1.0)), grain(i + vec2(1.0, 1.0)), f.x), f.y);
}
/** Half a step of screen noise hides the bands that dark gradients get in 8-bit colour. */
float dither() { return (grain(gl_FragCoord.xy) - 0.5) / 255.0; }`,lI=class extends sk{box;static extensionName=`Sheet`;constructor(e){super({box:e}),this.box=e}getShaders({box:e}){let[t,n,r,i]=e;return{inject:{"vs:#decl":`out vec2 spot;`,"vs:#main-end":`spot = ${oI(e)};`,"fs:#decl":`in vec2 spot; ${cI}
float ruled(vec2 p, float size, float pixels) { // thin lines every \`size\` metres that vanish before they get too dense
  vec2 x = p / size, w = max(fwidth(x), 1e-6), d = abs(fract(x - 0.5) - 0.5) / w;
  vec2 line = (1.0 - smoothstep(pixels * 0.5, pixels * 0.5 + 1.0, d)) * (1.0 - smoothstep(0.03, 0.16, w));
  return max(line.x, line.y);
}
float crosses(vec2 p, float size, float arm) {
  vec2 d = abs(fract(p / size - 0.5) - 0.5) * size, w = max(fwidth(p), 1e-4);
  vec2 line = (1.0 - smoothstep(0.5, 1.5, d / w)) * step(d.yx, vec2(arm));
  return max(line.x, line.y) * (1.0 - smoothstep(0.02, 0.09, max(w.x, w.y) / size));
}`,"fs:DECKGL_FILTER_COLOR":`
  vec2 beyond = max(abs(spot) - ${aI((r-t)/2*90300,(i-n)/2*111200)} + 700.0, 0.0);
  float inside = 1.0 - smoothstep(0.0, 3300.0, length(beyond));
  color.rgb *= 0.82 + 0.36 * cloud(spot / 1900.0 + 7.0);
  color.rgb += ${uF(G.grid)} * (0.07 * ruled(spot, 1000.0, 0.6) + 0.04 * ruled(spot, 200.0, 0.4) + 0.22 * crosses(spot, 1000.0, 45.0));
  color.rgb += dither();
  color.a *= inside * inside;`}}}},uI=class extends sk{box;static extensionName=`Texture`;static defaultProps={getTexture:{type:`accessor`,value:0}};constructor(e){super({box:e}),this.box=e}initializeState(){this.getAttributeManager().add({textures:{size:1,accessor:`getTexture`}})}getShaders({box:e}){return{inject:{"vs:#decl":`in float textures; out vec2 spot; flat out float pattern;`,"vs:#main-end":`spot = ${oI(e)}; pattern = textures;`,"fs:#decl":`in vec2 spot; flat in float pattern; ${cI}`,"fs:DECKGL_FILTER_COLOR":`
  float blur = max(fwidth(spot.x), fwidth(spot.y)); // metres per pixel
  if (pattern > 2.5) {
    float line = abs(fract((spot.x + spot.y) / 34.0) - 0.5) * 34.0;
    color.rgb *= 1.0 + 0.3 * (1.0 - smoothstep(1.0, 1.0 + 2.0 * blur, line)) * (1.0 - smoothstep(4.0, 10.0, blur));
  } else if (pattern > 1.5) {
    float wave = sin(spot.y * 0.42 + 2.2 * cloud(spot / 23.0) + spot.x * 0.05);
    color.rgb *= 1.0 + 0.16 * smoothstep(0.55, 1.0, wave) * (1.0 - smoothstep(0.8, 3.0, blur)) + 0.18 * (cloud(spot / 140.0) - 0.5);
  } else if (pattern > 0.5) {
    vec2 cell = floor(spot / 9.0), jitter = vec2(grain(cell), grain(cell + 37.0));
    float tree = length(fract(spot / 9.0) - 0.3 - 0.4 * jitter) * 9.0, radius = 1.4 + 2.2 * grain(cell + 11.0);
    color.rgb *= 1.0 + 0.34 * (1.0 - smoothstep(radius - 1.0 - blur, radius + blur, tree)) * step(0.35, grain(cell + 5.0)) * (1.0 - smoothstep(1.5, 5.0, blur))
      + 0.24 * (cloud(spot / 90.0) - 0.5);
  }
  color.rgb += dither(); ${sI(e)}`}}}},dI=class extends sk{static extensionName=`Spill`;getShaders(){return{inject:{"fs:#decl":cI,"fs:DECKGL_FILTER_COLOR":`
  vec3 light = color.rgb * color.rgb;
  color = vec4(${uF(G.roadLight)} * (0.40 * light.r + 0.26 * light.g) + ${uF(G.townLight)} * 0.36 * light.b + dither(), 0.0);`}}}},fI={depthCompare:`always`,depthWriteEnabled:!1,blend:!0,blendColorOperation:`add`,blendAlphaOperation:`add`,blendColorSrcFactor:`one`,blendColorDstFactor:`one`,blendAlphaSrcFactor:`zero`,blendAlphaDstFactor:`one`},pI=class extends sk{box;static extensionName=`Fabric`;constructor(e){super({box:e}),this.box=e}getShaders({box:e}){return{inject:{"vs:#decl":`out float far; out float thin; out vec2 spot; ${TF}`,"vs:#main-end":`spot = ${oI(e)};`,"vs:DECKGL_FILTER_SIZE":`
  far = farness(geometry.worldPosition);
  float least = project_pixel_size(0.5) * max(far, 0.05); // half of one pixel
  thin = min(1.0, size.x / least);
  size *= max(1.0, least / size.x);`,"fs:#decl":`in float far; in float thin; in vec2 spot;`,"fs:DECKGL_FILTER_COLOR":`color.a *= (0.25 + 0.75 * thin) * (1.0 - smoothstep(1.1, 2.6, far)); ${sI(e)}`}}}};function mI(e,t=.7){let n=new Set([0,e.length-1]),r=(i,a)=>{let o=(e[a][0]-e[i][0])*90300,s=(e[a][1]-e[i][1])*111200,c=o*o+s*s,l=t,u=0;for(let t=i+1;t<a;t++){let n=(e[t][0]-e[i][0])*90300,r=(e[t][1]-e[i][1])*111200,a=c?Math.max(0,Math.min(1,(n*o+r*s)/c)):0,d=Math.hypot(n-a*o,r-a*s);d>l&&(l=d,u=t)}u&&(n.add(u),r(i,u),r(u,a))};return r(0,e.length-1),n.size<4?e:e.filter((e,t)=>n.has(t))}var hI=class extends sk{static extensionName=`Facade`;getShaders(){return{inject:{"vs:#decl":`out vec4 wall; flat out float wallSeed; out float far; ${TF}`,"vs:#main-end":`
  far = farness(geometry.worldPosition);
#ifdef IS_SIDE_VERTEX
  float wallLength = length((nextPos.xy - pos.xy) * vec2(90300.0, 111200.0));
  wall = vec4(positions.x * wallLength, props.elevations, 1.0, positions.y);
  wallSeed = fract(elevations * 7.31 + float(gl_InstanceID % 977) * 0.137);
#else
  wall = vec4(0.0);
  wallSeed = 0.0;
#endif`,"fs:#decl":`in vec4 wall; flat in float wallSeed; in float far;`,"fs:DECKGL_FILTER_COLOR":`
  if (wall.z > 0.5) {
    color.rgb *= 0.45 + 0.6 * wall.w;
    vec2 grid = wall.xy / vec2(3.4, 3.2);
    vec2 cell = floor(grid), inside = fract(grid);
    float lit = step(0.72, fract(sin(dot(cell, vec2(12.9898, 78.233)) + wallSeed * 43.7) * 43758.5453));
    float frame = step(0.22, inside.x) * step(inside.x, 0.78) * step(0.28, inside.y) * step(inside.y, 0.78);
    float near = 1.0 - smoothstep(0.25, 0.9, max(fwidth(grid.x), fwidth(grid.y)));
    float light = mix(0.075, lit * frame, near);
    vec3 warm = mix(vec3(1.0, 0.72, 0.36), vec3(0.72, 0.86, 1.0), step(0.8, fract(wallSeed * 5.7 + cell.y * 0.37)));
    color.rgb += warm * light * 0.62;
  } else {
    color.rgb = mix(vec3(dot(color.rgb, vec3(0.3, 0.6, 0.1))), color.rgb, 0.7) * 0.72; // calm roofs
  }
  color.rgb = mix(color.rgb, ${uF(G.haze)}, 0.8 * smoothstep(1.2, 4.0, far));`}}}},gI=90300,_I=111200,vI=51.39,yI=35.755,bI=([e,t])=>[(e-vI)*gI,(t-yI)*_I],K=([e,t],n)=>[e/gI+vI,t/_I+yI,n],xI=(e,t,n)=>[e[0]+t[0]*n,e[1]+t[1]*n],SI=(e,t)=>{let n=Math.hypot(t[0]-e[0],t[1]-e[1])||1;return[(t[0]-e[0])/n,(t[1]-e[1])/n]},CI=([e,t])=>[-t,e],wI=e=>e.geom.map((t,n)=>[t[0],t[1],e.z?.[n]??0]),TI=e=>e.rev===null?yF(e)/2:yF(e)*1.03,EI=e=>e.rev===null||e.id<e.rev,eL=1.3,tL=1,nL=12,rL=W(`#33415f`),iL=SI([0,0],[2,3]),aL=(e,t)=>lF(e,W(`#0b1122`),.42-.34*(t[0]*iL[0]+t[1]*iL[1]));function oL(e){let t=e.geom.map(bI),n=e.z??t.map(()=>0),r=[],i=e=>{let n=CI(SI(t[Math.max(0,e-1)],t[Math.max(1,e)])),r=CI(SI(t[Math.min(t.length-2,e)],t[Math.min(t.length-1,e+1)])),i=[n[0]+r[0],n[1]+r[1]],a=Math.hypot(...i)||1,o=Math.min(1.6,2/a);return[i[0]/a*o,i[1]/a*o]};for(let a=1;a<t.length;a++){let o=Math.max(1,Math.ceil(Math.hypot(t[a][0]-t[a-1][0],t[a][1]-t[a-1][1])/nL)),[s,c]=[i(a-1),i(a)],l=e=>[t[a-1][0]+(t[a][0]-t[a-1][0])*e,t[a-1][1]+(t[a][1]-t[a-1][1])*e],u=CI(SI(t[a-1],t[a])),d=e=>e===0?s:e===o?c:u;for(let t=0;t<o;t++)r.push({a:l(t/o),b:l((t+1)/o),za:n[a-1]+(n[a]-n[a-1])*t/o,zb:n[a-1]+(n[a]-n[a-1])*(t+1)/o,na:d(t),nb:d(t+1),half:TI(e),edge:e})}return r}var sL=(e,t,n,r)=>i=>{let a=i.geom.map(bI),o=(e,t,n)=>a.some(n=>n[e]>=t)&&a.some(t=>t[e]<=n);return o(0,e,n)&&o(1,t,r)?oL(i).filter(({a:[i,a]})=>i>e&&i<n&&a>t&&a<r):[]},cL=class{cells=new Map;constructor(e){for(let t of e){let e=this.key((t.a[0]+t.b[0])/2,(t.a[1]+t.b[1])/2),n=this.cells.get(e);n?n.push(t):this.cells.set(e,[t])}}key=(e,t)=>`${Math.floor(e/25)},${Math.floor(t/25)}`;covered([e,t],n,r){for(let i=-1;i<=1;i++)for(let a=-1;a<=1;a++)for(let o of this.cells.get(this.key(e+i*25,t+a*25))??[]){let i=o.b[0]-o.a[0],a=o.b[1]-o.a[1],s=i*i+a*a,c=s?Math.max(0,Math.min(1,((e-o.a[0])*i+(t-o.a[1])*a)/s)):0;if(Math.hypot(e-o.a[0]-c*i,t-o.a[1]-c*a)<o.half+n&&r(o,o.za+(o.zb-o.za)*c))return!0}return!1}};function lL(e,t){let n=[],r=[],i=t.filter(e=>EI(e)&&vF(e)).flatMap(oL);if(!i.length)return{quads:n,piers:r};let[a,o,s,c]=[1/0,1/0,-1/0,-1/0];for(let{a:[e,t]}of i)a=Math.min(a,e-60),s=Math.max(s,e+60),o=Math.min(o,t-60),c=Math.max(c,t+60);let l=new cL(e.edges.filter(EI).flatMap(sL(a,o,s,c))),u=e=>e>2.6?e-eL:0,d=0,f=null;for(let e of i){if(e.za<.3&&e.zb<.3)continue;let t=(t,n)=>[xI(e.a,e.na,t*(e.half+n)),xI(e.b,e.nb,t*(e.half+n))],[[i,a],[o,s]]=[t(1,.4),t(-1,.4)];n.push({p:[K(i,e.za-.3),K(a,e.zb-.3),K(s,e.zb-.3),K(o,e.za-.3)],color:G.casing});for(let t of[1,-1]){let[r,c]=t===1?[i,a]:[o,s],d=(e.za+e.zb)/2;if(l.covered([(r[0]+c[0])/2,(r[1]+c[1])/2],.3,(t,n)=>t.edge!==e.edge&&Math.abs(n-d)<1.6))continue;let f=[e.na[0]*t,e.na[1]*t],p=Math.min(tL,d);n.push({p:[K(r,u(e.za)),K(c,u(e.zb)),K(c,e.zb-.1),K(r,e.za-.1)],color:aL(rL,f)}),n.push({p:[K(r,e.za-.1),K(c,e.zb-.1),K(c,e.zb+p),K(r,e.za+p)],color:aL(G.bridgeRim,f)})}if(d=e.edge===f?d+Math.hypot(e.b[0]-e.a[0],e.b[1]-e.a[1]):15,f=e.edge,d>=28&&e.za>3.4){d=0;for(let t of e.half>6?[.55,-.55]:[0]){let n=xI(e.a,e.na,t*e.half);l.covered(n,1.2,(t,n)=>n<e.za-2)||r.push({at:K(n,0),height:e.za-eL,radius:e.half>6?.9:.7})}}}return{quads:n,piers:r}}var uL=cF(W(`#d8e2f4`),190),dL=1.5,fL=(e,t)=>[{startRow:t?.length??0,endRow:e.length}],pL=14.3,mL=matchMedia(`(max-width: 760px), (max-height: 520px)`),hL=matchMedia(`(max-width: 760px) and (min-height: 521px)`),gL=0;function _L(){let e=e=>document.getElementById(e).getBoundingClientRect();return hL.matches?(document.body.classList.contains(`open`)||(gL=innerHeight-e(`panel`).top),{side:0,top:e(`tools`).bottom,bottom:gL}):{side:innerWidth>1080?350:mL.matches?330:310,top:mL.matches?e(`tools`).bottom:0,bottom:90}}var vL=class extends v9{constructor(e){super(e),this.ControllerState=class extends this.ControllerState{_getNewRotation([e,t],[n,r],i,a){return{pitch:Math.max(0,Math.min(75,i+(r-t)*.28)),bearing:a+(e-n)*.32}}}}},yL=class{city;look={slotSpeeds:[],colorKey:``,closed:[],route:null,routeProgress:1,others:[],wave:[],waveTime:0,start:null,end:null,car:null,heat:null,buildings:!0,pulse:0};view;onMove=()=>{};onTurn=()=>{};scenery=null;tiles=null;deck;memo=new Map;rows;flow;spanned=new Set;worked=!1;shade;still=matchMedia(`(prefers-reduced-motion: reduce)`);dashes=[new wP({dash:!0})];clock=0;last=performance.now();changed=-1e4;dim=0;seenKey=``;constructor(e,t,n){this.city=e,this.view={minZoom:10.5,maxZoom:18,maxPitch:75,...t},this.rows=function(e){let t=e.flatMap(e=>[0,1].map(t=>({e,surface:t,group:Math.sign(_F(e))*Math.min(2,Math.abs(_F(e)))})));return t.sort((e,t)=>e.group-t.group||e.surface-t.surface||gF(e.e)+(e.e.link?0:.5)-gF(t.e)-(t.e.link?0:.5)),{data:t.map(e=>e.e),code:t.map(e=>e.surface+2*gF(e.e)+8*!!e.e.link+16*(Math.sign(e.group)+1)+64*(e.e.rev===null?0:1)+128*Math.min(7,e.e.lanes))}}(e.edges),this.flow=new SF(e),this.shade={sheet:[new lI(e.box)],texture:[new uI(e.box)],spill:[new dI],fabric:[new pI(e.box)],steady:[new tI],halo:[new eI],surface:[new EF],facade:[new hI]},function(){let e=e=>`rgb(${e.slice(0,3).map(Math.round).join(` `)})`,[t,n]=[dF[0][0],dF.at(-1)[0]],r=dF.map(([r,i])=>`${e(i)} ${(100*(r-t)/(n-t)).toFixed(0)}%`);document.documentElement.style.setProperty(`--ramp`,r.join(`, `)),document.documentElement.style.setProperty(`--closed`,e(G.closed))}(),this.deck=new vC({parent:document.getElementById(`map`),deviceProps:{type:`webgl`},views:this.framed(!1),viewState:this.view,controller:{type:vL,doubleClickZoom:!1,multiTouchDrag:`rotate`,trackpadGesture:!0},eventRecognizerOptions:{multipan:{threshold:8,coherent:[{distancePerPointer:8}]},pinch:{coherent:[{scale:.08},{rotation:8}]}},effects:[new n5({ambient:new p8({color:[215,222,255],intensity:1.3}),moon:new v8({color:[200,212,255],intensity:1.3,direction:[-2,-3,-2.2]})})],pickingRadius:9,onViewStateChange:({viewState:e,interactionState:t})=>{this.view=e,this.deck.setProps({viewState:this.view}),t.isRotating&&this.onTurn()},onAfterRender:()=>this.onMove(),onClick:e=>n(e,[`roads`,`raised`].includes(e.layer?.id??``)?e.object:null),getCursor:({isDragging:e,isHovering:t})=>e?`grabbing`:t?`pointer`:`grab`})}framed(e){let{side:t,top:n,bottom:r}=_L();return new y9({repeat:!1,padding:{[e?`right`:`left`]:t,top:n,bottom:r}})}frame(e){this.deck.setProps({views:this.framed(e)})}get viewport(){return this.deck.getViewports()[0]}fly(e,t=900){this.view={...this.view,...e,...t?{transitionDuration:t,transitionInterpolator:new uk}:{transitionDuration:0}},this.deck.setProps({viewState:this.view})}once(e,t,n){let r=this.memo.get(e);if(r&&r.key===t)return r.value;let i=n();return this.memo.set(e,{key:t,value:i}),i}later(e,t){let n=this.memo.get(e);return n?n.value:this.worked?null:(this.worked=!0,this.once(e,0,t))}joined(e,t,n){let r=this.memo.get(e);return this.once(e,t.length,()=>(r?.value??[]).concat(...t.slice(r?.key??0).map(n)))}show(e){this.scenery=e,this.tiles=new sF(this.city,e)}line(e,t=0){let n=[];for(let r of e)for(let[e,i,a]of wI(this.city.edges[r])){let r=n.at(-1);r&&r[0]===e&&r[1]===i||n.push([e,i,a+t])}return n}draw(){let{look:e,city:t,scenery:n,tiles:r}=this;r&&this.viewport&&r.look(this.viewport),this.worked=!!r?.take();let i={depthCompare:`always`,depthWriteEnabled:!1},a={widthUnits:`meters`,capRounded:!0,jointRounded:!0,parameters:i},o=e.heat,s=this.view.zoom,{rows:c,shade:l}=this,u=e=>o.get(e.id)??0,d=t=>o?(e=>lF(G.heatLow,G.heatHigh,e**.65))(u(t)):(e=>mF[Math.max(0,Math.min(100,Math.round(e)))])(e.slotSpeeds[t.id]??100),f=e=>yF(e)*(o?.65+1.9*Math.sqrt(u(e)):1),p=t=>cF(d(t),o?170*u(t):30+32*gF(t)*(.3+(t=>1-Math.min(100,e.slotSpeeds[t.id]??100)/100)(t))),m={getColor:[e.colorKey,o],getWidth:[o]},h=1+.9*Math.max(0,Math.min(1,(pL-s)/2)),g=performance.now(),_=Math.min(.1,(g-this.last)/1e3);this.last=g,this.seenKey!==e.colorKey&&(this.seenKey=e.colorKey,this.changed=g),this.clock=(this.clock+_*13*2**(13-s))%4096;let v=o||this.still.matches?0:Math.max(0,Math.min(1,(g-this.changed-350)/700)),y=e.wave.length?.4:e.route?.1:0;this.dim+=(y-this.dim)*Math.min(1,_*4);let b=this.once(`times`,e.colorKey,()=>this.flow.times(e.slotSpeeds)),x=this.once(`along`,t,()=>t.edges.map(e=>xF(e.geom))),S=this.once(`route`,e.route,()=>{if(!e.route)return[];let t=this.line(e.route,dL);return[{path:t,timestamps:t.map((e,n)=>n/Math.max(1,t.length-1))}]}),C=this.once(`others`,e.others,()=>e.others.map(e=>({path:this.line(e,dL/2)}))),w=this.once(`beams`,`${e.start}|${e.end}`,()=>[...e.start?[{at:e.start,color:G.start}]:[],...e.end?[{at:e.end,color:G.end}]:[]]),T=1-.68*Math.max(0,Math.min(1,(s-14.8)/2.4)),E={depthCompare:s>=pL?`less-equal`:`always`,depthWriteEnabled:!1},D={...a,parameters:E,widthScale:T,extensions:l.steady},ee={...D,parameters:i,opacity:.3},te={extensions:l.halo,parameters:nI},O={trailLength:10,fadeTrail:!1,currentTime:e.routeProgress},{bounds:ne,corners:re}=this.once(`paper`,t,()=>{let[e,n,r,i]=iI(t.box);return{bounds:[e,n,r,i],corners:[[[e,n],[r,n],[r,i],[e,i]]]}}),ie=r?.pieces??[],ae=(e,t,n)=>new sN({id:e,data:this.joined(e,ie,e=>e.lanes.filter(n)),_dataDiff:fL,getPath:e=>e,getColor:G.lane,getWidth:2.8,opacity:Math.min(1,(s-t)/2,(s-12)/2)*(.3-.07*Math.max(0,s-14.5)),extensions:l.fabric,...a,capRounded:!1}),oe=e=>xF(e).at(-1)>=80,k=s>=pL,se=Math.max(0,Math.min(1,(s-14.8)/1.2)),ce=this.once(`ground`,t,()=>bF(c,e=>!vF(e))),le=this.once(`high`,t,()=>bF(c,(e,t)=>vF(e)&&t===1)),ue=n&&this.later(`light`,()=>function(e,t){let[n,r,i,a]=iI(e.box),o=1024,s=Math.round(o*(a-r)*111200/((i-n)*90300)),c=Object.assign(document.createElement(`canvas`),{width:o,height:s}).getContext(`2d`,{willReadFrequently:!0}),l=e=>(e-n)/(i-n)*o,u=e=>(a-e)/(a-r)*s;c.globalCompositeOperation=`lighter`,c.lineCap=`round`;for(let[t,n,r]of[[e=>e>=2,`#f00`,3],[()=>!0,`#0f0`,2]]){c.strokeStyle=n,c.lineWidth=r,c.beginPath();for(let n of e.edges)t(gF(n))&&n.geom.forEach(([e,t],n)=>n?c.lineTo(l(e),u(t)):c.moveTo(l(e),u(t)));c.stroke()}let{town:d}=t,[f,p,m,h]=e.box,g=(m-f)/d.width,_=(h-p)/d.height;d.count.forEach((e,t)=>{if(!e)return;c.fillStyle=`rgb(0, 0, ${Math.round(255*(1-Math.exp(-.09*e)))})`;let n=f+t%d.width*g,r=p+Math.floor(t/d.width)*_;c.fillRect(l(n),u(r+_),l(n+g)-l(n),u(r)-u(r+_))});let v=c.getImageData(0,0,o,s),{data:y}=v;for(let[e,t]of[[0,9],[1,2],[2,11]]){let n=Float32Array.from({length:o*s},(t,n)=>y[4*n+e]),r=new Float32Array(o*s);for(let e=0;e<3;e++)for(let[e,i,a,c]of[[o,1,s,o],[s,o,o,1]]){for(let o=0;o<a;o++){let a=t=>o*c+Math.min(e-1,Math.max(0,t))*i,s=0;for(let e=-t;e<=t;e++)s+=n[a(e)];for(let l=0;l<e;l++)r[o*c+l*i]=s/(2*t+1),s+=n[a(l+t+1)]-n[a(l-t)]}[n,r]=[r,n]}let i=0;for(let e of n)i=Math.max(i,e);for(let t=0;t<n.length;t++)y[4*t+e]=255*Math.sqrt(n[t]/i)}for(let e=3;e<y.length;e+=4)y[e]=255;return v}(t,n)),de=k&&this.later(`junctions`,()=>function(e){let t=e.nodes.map(()=>[]),n=(e,t)=>(e.z?.at(t)??0)<.3;for(let r of e.edges)if(EI(r)){let e=r.geom.map(bI),i=r.rev===null?[r.id]:[r.id,r.rev],a=(e,t)=>{let n=SI(e,t);return{way:n,angle:Math.atan2(n[1],n[0]),half:TI(r),long:r.len,ids:i}};n(r,0)&&t[r.u].push(a(e[0],e[1])),n(r,-1)&&t[r.v].push(a(e.at(-1),e.at(-2)))}let r=[],i=[];return t.forEach((t,n)=>{if(t.length<3)return;t.sort((e,t)=>e.angle-t.angle);let a=bI([e.nodes[n].lon,e.nodes[n].lat]),o=(e,t)=>Math.abs(e.way[0]*t.way[1]-e.way[1]*t.way[0]);if(!t.some(e=>t.some(t=>o(e,t)>.55)))return;let s=t.map(e=>Math.min(e.long*.5,22,Math.max(2,...t.map(t=>o(e,t)>.35?(t.half+e.half*Math.abs(e.way[0]*t.way[0]+e.way[1]*t.way[1]))/o(e,t)+1.5:0)))),c=(e,n)=>xI(xI(a,t[e].way,s[e]),CI(t[e].way),n*t[e].half),l=[];t.forEach((e,n)=>{let r=(n+1)%t.length,a=t[r],o=c(n,1),s=c(r,-1);l.push(c(n,-1),o);let u=(a.angle-e.angle+2*Math.PI)%(2*Math.PI),d=e.way[0]*a.way[1]-e.way[1]*a.way[0],f=((s[0]-o[0])*a.way[1]-(s[1]-o[1])*a.way[0])/(d||1e-9),p=u>.35&&u<2.8&&f<0&&f>-40?xI(o,e.way,f):null,m=p?[0,.2,.4,.6,.8,1].map(e=>[0,1].map(t=>(1-e)**2*o[t]+2*e*(1-e)*p[t]+e*e*s[t])):[o,s];l.push(...m.slice(1,-1)),u>.35&&i.push(m.map(e=>K(e,0).slice(0,2)))}),r.push({p:l.map(e=>K(e,0).slice(0,2)),roads:t.flatMap(e=>e.ids)})}),{areas:r,kerbs:i}}(t)),fe=k&&n&&this.later(`furniture`,()=>function(e,t){let n=new Map;for(let t of e.edges)for(let e of t.geom)(!n.has(`${e}`)||TI(t)>TI(n.get(`${e}`)))&&n.set(`${e}`,t);let r=[],i=[],a=[],o=[],s=(e,t)=>{let r=n.get(`${e[0]},${e[1]}`),i=e[2]*Math.PI/180;r&&t(bI(e),[Math.cos(i),Math.sin(i)],TI(r),e[3],r)};for(let e of t.crossings)s(e,(e,t,n,i)=>{r.push([K(xI(e,CI(t),n-.3),i),K(xI(e,CI(t),.3-n),i)])});for(let e of t.signals)s(e,(e,t,n,r)=>{let s=xI(e,CI(t),-n-.9);i.push({at:K(s,r),height:5,radius:.13}),a.push({at:K(s,r+4.2),height:1.5,radius:.32}),[W(`#ff4a4a`),W(`#ffc04a`),W(`#4affa0`)].forEach((e,t)=>o.push({at:K(s,r+5.4-.45*t),color:e}))});let c=[],l=W(`#4d6a86`);for(let e of t.footbridges){let t=e.map(bI);for(let e=1;e<t.length;e++){let n=CI(SI(t[e-1],t[e])),[r,i]=[t[e-1],t[e]],[a,o,s,u]=[xI(r,n,1.3),xI(i,n,1.3),xI(r,n,-1.3),xI(i,n,-1.3)];c.push({p:[K(a,5.5),K(o,5.5),K(u,5.5),K(s,5.5)],color:lF(l,G.casing,.35)});for(let[e,t,r]of[[a,o,n],[s,u,[-n[0],-n[1]]]])c.push({p:[K(e,5),K(t,5),K(t,6.7),K(e,6.7)],color:aL(l,r)})}for(let e of[t[0],t.at(-1)])i.push({at:K(e,0),height:5.1,radius:.35})}return{zebras:r,poles:i,heads:a,lamps:o,walks:c}}(t,n)),pe=k&&r&&this.later(`spans`,()=>{let e=new Map;for(let n of t.edges)if(vF(n)){let t=r.cell(n.geom[n.geom.length>>1]);e.set(t,[...e.get(t)??[],n])}return e});if(pe)for(let e of r.near)pe.has(e)&&this.later(`bridges-${e}`,()=>lL(t,pe.get(e)))&&this.spanned.add(e);let me=[...this.spanned].map(e=>this.memo.get(`bridges-${e}`).value),he={depthCompare:`less-equal`,depthWriteEnabled:!1},ge=(t,n,r)=>new sN({id:t,data:n.data,getPath:wI,getWidth:f,getColor:d,widthScale:h,pickable:!0,autoHighlight:!0,highlightColor:[255,255,255,110],...a,parameters:r,extensions:l.surface,getRoad:(e,{index:t})=>[n.code[t],...b[e.id]],getMetres:e=>x[e.id],clock:this.clock,zoom:s,streaks:v,dim:o?0:this.dim,heat:+!!o,updateTriggers:{...m,getRoad:[e.colorKey]}}),_e=(e,t)=>new sP({id:e,data:t,_dataDiff:fL,getPolygon:e=>e.p,getFillColor:e=>e.color,_full3d:!0}),ve=(e,t,n)=>new xM({id:e,data:t,getPosition:e=>e.at,getElevation:e=>e.height,getFillColor:n,extruded:!0,diskResolution:8,radius:1,radiusUnits:`meters`}),ye=[new sP({id:`sheet`,data:re,getPolygon:e=>e,getFillColor:G.ground,extensions:l.sheet,parameters:i}),n&&new sP({id:`places`,data:n.places,getPolygon:e=>e.p,getFillColor:e=>(fF[e.kind]??pF).fill,parameters:i,extensions:l.texture,getTexture:e=>fF[e.kind]?.texture??0}),n&&new sN({id:`shores`,data:this.once(`shores`,n,()=>n.places.filter(e=>fF[e.kind]?.edge)),getPath:e=>e.p,getColor:e=>fF[e.kind].edge,getWidth:3,widthMinPixels:.8,extensions:l.fabric,...a}),ue&&new gj({id:`light`,image:ue,bounds:ne,extensions:l.spill,parameters:fI}),s>12&&ae(`lanes`,12,oe),s>13.4&&ae(`alleys`,13.4,e=>!oe(e)),new sN({id:`road-glow`,data:this.once(`glowing`,t,()=>t.edges.filter(e=>gF(e)>0)),getPath:wI,updateTriggers:m,getColor:p,getWidth:e=>f(e)*3+16*gF(e),widthScale:h,widthMinPixels:9,extensions:l.halo,...a,parameters:nI}),ge(`roads`,k?ce:c,i),...de?[new sP({id:`junctions`,data:de.areas,getPolygon:e=>e.p,getFillColor:e=>lF(G.casing,d(t.edges[e.roads[0]]),.3),opacity:se,updateTriggers:{getFillColor:[e.colorKey,o]},parameters:i}),new sN({id:`kerbs`,data:de.kerbs,getPath:e=>e,getColor:G.kerb,getWidth:.6,widthMinPixels:.8,opacity:se,parameters:i})]:[],k&&_e(`decks`,this.joined(`decks`,me,e=>e.quads)),k&&ve(`piers`,this.joined(`piers`,me,e=>e.piers),G.pier),k&&ge(`raised`,le,he),...n&&fe?[s>15&&new sN({id:`zebras`,data:fe.zebras,getPath:e=>e,getColor:uL,getWidth:3,opacity:se,parameters:he,extensions:this.dashes,getDashArray:[.17,.17],dashJustified:!0}),s>15&&new sP({id:`islands`,data:n.islands,extruded:!0,getPolygon:e=>e,getElevation:.3,getFillColor:G.pier}),s>15&&_e(`footbridges`,fe.walks),s>15.5&&ve(`poles`,fe.poles,G.pier),s>15.5&&ve(`heads`,fe.heads,G.casing),s>15.5&&new iM({id:`lamps`,data:fe.lamps,getPosition:e=>e.at,getFillColor:e=>e.color,getRadius:.2,radiusMinPixels:.9,billboard:!0,parameters:{depthCompare:`always`,depthWriteEnabled:!1}})]:[],e.buildings&&new sP({id:`buildings`,data:this.joined(`buildings`,ie,e=>e.buildings.map(e=>({...e,p:mI(e.p)}))),_dataDiff:fL,extruded:!0,getPolygon:e=>e.p,getElevation:e=>e.h,getFillColor:e=>e.real?G.landmark:G.building,extensions:l.facade,material:{ambient:.55,diffuse:.6,shininess:24,specularColor:[40,50,80]}}),new iF({id:`wave-trace`,data:e.wave,getPath:e=>e.path,getTimestamps:e=>e.timestamps,getColor:G.wave,getWidth:9,widthMinPixels:1.5,fadeTrail:!1,trailLength:1e6,currentTime:e.waveTime,...D}),new iF({id:`wave-glow`,data:e.wave,getPath:e=>e.path,getTimestamps:e=>e.timestamps,getColor:cF(G.wave,230),getWidth:120,widthMinPixels:28,trailLength:Math.max(12,e.wave.length*.14),currentTime:e.waveTime,...a,...te}),new iF({id:`wave-front`,data:e.wave,getPath:e=>e.path,getTimestamps:e=>e.timestamps,getColor:G.waveFront,getWidth:20,widthMinPixels:3,trailLength:Math.max(12,e.wave.length*.09),currentTime:e.waveTime,...D}),s>=pL&&new sN({id:`others-behind`,data:C,getPath:e=>e.path,getColor:cF(G.other,170),getWidth:12,widthMinPixels:3,...ee}),new sN({id:`others`,data:C,getPath:e=>e.path,getColor:cF(G.other,170),getWidth:12,widthMinPixels:3,...D}),new iF({id:`route-glow`,data:S,getPath:e=>e.path,getTimestamps:e=>e.timestamps,getColor:cF(G.glow,235),getWidth:130,widthMinPixels:36,...O,...a,widthScale:T,...te}),s>=pL&&new iF({id:`route-behind`,data:S,getPath:e=>e.path,getTimestamps:e=>e.timestamps,getColor:G.glow,getWidth:22,widthMinPixels:6,...O,...ee}),new iF({id:`route`,data:S,getPath:e=>e.path,getTimestamps:e=>e.timestamps,getColor:G.glow,getWidth:22,widthMinPixels:6,...O,...D}),new iF({id:`route-core`,data:S,getPath:e=>e.path,getTimestamps:e=>e.timestamps,getColor:G.route,getWidth:9,widthMinPixels:2.5,...O,...D}),e.routeProgress>=1&&e.pulse>0&&new iF({id:`route-pulse`,data:S,getPath:e=>e.path,getTimestamps:e=>e.timestamps,getColor:[255,255,255],getWidth:26,widthMinPixels:6,trailLength:.12,currentTime:e.pulse,...D}),new sN({id:`closed-glow`,data:e.closed,getPath:wI,getColor:cF(G.closed,230),getWidth:120,widthMinPixels:34,...a,widthScale:T,...te}),new sN({id:`closed`,data:e.closed,getPath:wI,getColor:G.closed,getWidth:20,widthMinPixels:5,...D}),new xM({id:`beams`,data:w,getPosition:e=>e.at,getFillColor:e=>cF(e.color,120),radius:9,diskResolution:24,getElevation:420,extruded:!0,material:!1,parameters:i}),new iM({id:`beam-feet`,data:w,getPosition:e=>e.at,getFillColor:e=>cF(e.color,70),getLineColor:e=>e.color,stroked:!0,getRadius:60,radiusScale:T,radiusMinPixels:9,lineWidthMinPixels:2,parameters:i}),e.car!==null&&new iM({id:`car`,data:[e.car,e.car],getPosition:e=>[e[0],e[1],e[2]+dL],getRadius:(e,{index:t})=>t?20:60,radiusScale:T,radiusMinPixels:7,getFillColor:(e,{index:t})=>t?[255,255,255]:cF(G.car,110),parameters:i})];this.deck.setProps({layers:ye})}},q=e=>document.getElementById(e);function J(e,t={},...n){let r=document.createElement(e);for(let[e,n]of Object.entries(t))e.includes(`-`)?r.setAttribute(e,n):r[e]=n;return r.append(...n.filter(e=>e!==null&&e!==!1)),r}var Y=await Ck(`data/city.json`).catch(e=>{throw aA(eA),Ez(`failedMap`,!0),e}),bL=matchMedia(`(prefers-reduced-motion: reduce)`).matches,xL=matchMedia(`(pointer: coarse)`),SL=e=>[Y.nodes[e].lon,Y.nodes[e].lat],CL=[`dijkstra`,`bidirectional`,`astar`],X={source:null,target:null,goal:`time`,blend:{distance:.3,time:.8,fuel:.4,traffic:.5},start:28800,intensity:1,edits:{},tab:`route`,selected:0,price:Number(localStorage.getItem(`price`))||0,algorithm:CL.find(e=>e===localStorage.getItem(`algorithm`))??`dijkstra`},wL=[];wL[32]=Y.morning;var TL=null,EL=null,eR=X.algorithm,tR=null,nR=!1,rR=[],iR=Y.landmarks.find(e=>e.en===`Enqelab Square`),aR={pitch:52,bearing:-18},oR={longitude:iR.lon,latitude:iR.lat,zoom:mL.matches?15:15.4},Z=new yL(Y,{...oR,...aR},(e,t)=>e.coordinate&&function(e,t,n,r){let i=function(e){let t=156543*Math.cos(e[1]*Math.PI/180)/2**(Z.view.zoom+1),n=null,r=Math.max(18,11*t);for(let t of Q.route??[]){let i=Y.edges[t].geom.map(([t,n])=>[(t-e[0])*90300,(n-e[1])*111200]);for(let e=1;e<i.length;e++){let[a,o]=i[e-1],s=i[e][0]-a,c=i[e][1]-o,l=Math.max(0,Math.min(1,-(a*s+o*c)/(s*s+c*c||1))),u=Math.hypot(a+l*s,o+l*c);u<r&&(r=u,n=Y.edges[t])}}return n}(n)??r,a=e=>Math.hypot((e.lon-n[0])*.81,e.lat-n[1]),o=i?[i.u,i.v].sort((e,t)=>a(Y.nodes[e])-a(Y.nodes[t]))[0]:Y.nodes.reduce((e,t)=>a(t)<a(e)?t:e).id,s=J(`input`,{type:`checkbox`,checked:!0}),c=e=>{for(let t of[i.id,s.checked?i.rev:null])t!==null&&(e?X.edits[t]=e:delete X.edits[t]);wz(),lz()},l=i&&Q.slotSpeeds[i.id]*i.free/100,u=q(`popover`);u.replaceChildren(...[J(`h2`,{},i?iA(i)||H(`unnamed`):iA(Y.nodes[o])||H(`picked`)),i&&J(`small`,{},`${H(`speedNow`)}: ${U(l)} / ${U(i.free)} ${H(`kmh`)} · ${U(i.len)} ${H(`metre`)}`),i&&J(`small`,{},i.survey?H(`surveyed`):i.drives?`${H(`measured`)}: ${U(i.drives)}`:H(`estimated`)),i&&J(`div`,{className:`four`},...[[null,`normal`],[`heavy`,`heavy`],[`jam`,`jam`],[`closed`,`closed`]].map(([e,t])=>J(`button`,{"aria-pressed":String((X.edits[i.id]??null)===e),onclick:()=>c(e)},H(t)))),i?.rev!=null&&J(`label`,{},s,` `,H(`both`)),!$&&J(`div`,{className:`row`},J(`button`,{onclick:()=>{wz(),cz(o,X.target)}},H(`setFrom`)),J(`button`,{onclick:()=>{wz(),cz(X.source,o)}},H(`setTo`)))].filter(e=>!!e)),u.hidden=!1,u.style.left=`${Math.max(10,Math.min(e+12,innerWidth-280))}px`,u.style.top=`${Math.max(10,Math.min(t+12,innerHeight-u.offsetHeight-10))}px`}(e.x,e.y,e.coordinate,t)),{look:Q}=Z,sR=new oA(Y,Z),cR=()=>X.source!==null&&X.target!==null,lR=()=>({source:X.source,target:X.target,goal:X.goal,blend:X.blend,start:X.start,intensity:X.intensity,edits:X.edits,algorithm:X.algorithm});function uR(e,t,n,r=0){let i=t=>(Math.min(...e.map(e=>e[t]))+Math.max(...e.map(e=>e[t])))/2,[a,o]=[innerWidth,innerHeight],s={longitude:i(0),latitude:i(1),zoom:15,pitch:t,bearing:n},c=_L(),l=mL.matches?40:60,u=mL.matches?30:80,d=Math.max(u,(a-c.side)/2-l),f=Math.max(u,(o-c.top-c.bottom)/2-l),p=()=>{let t=new sx({width:a,height:o,...s});return e.every(e=>[0,r].every(n=>{let[r,i]=t.project([...e,n]);return Math.abs(r-a/2)<=d&&Math.abs(i-o/2)<=f}))};for(;s.zoom>9&&!p();)s.zoom-=.1;return{...s,minZoom:Math.min(Z.view.minZoom??0,s.zoom)}}var dR=(e=900,t=!Z.view.pitch)=>Z.fly(uR([SL(X.source),SL(X.target)],t?0:aR.pitch,t?0:aR.bearing,420),e),fR=()=>{let{pitch:e=0,bearing:t=0}=Z.view;e&&!$&&(aR={pitch:e,bearing:t})},pR=``;function mR(){let e=Math.round(Z.view.pitch??0),t=Math.round(((Z.view.bearing??0)%360+540)%360-180),n=`${e} ${t} ${!!$}`;if(n===pR)return;pR=n;let r=q(`bearing`);r.value=String(t),r.disabled=q(`north`).disabled=!!$,q(`north`).firstElementChild.style.rotate=`${-t}deg`,q(`pitch`).value=String(e),q(`degrees`).textContent=`${U(e)}°`,q(`tilt`).textContent=H(e?`flat`:`tilted`)}var hR=null,gR=null,_R=!1,$=null,vR=performance.now();function yR(e){let t=Math.min(.5,(e-vR)/1e3);if(vR=e,hR){let t=Math.min(1,(e-hR.from)/hR.ms);if(Q.waveTime=t*hR.length,t===1){let{then:e}=hR;hR=null,e()}}if(gR!==null){let t=Math.min(1,(e-gR)/900);Q.routeProgress=1-(1-t)**3,t===1&&(gR=null)}Q.pulse=bL||$?0:e/2600%1*1.15,_R&&TR((X.start+t*3600*1.2)%86400),$&&function(e){let t=$;t.now=Math.min(t.now+e*t.rate,t.times.at(-1));let n=fz(t),r=Y.edges[t.edges[n]],i=Math.min(1,(t.now-t.times[n])/Math.max(1e-6,t.times[n+1]-t.times[n])),a=Math.cos(r.geom[0][1]*Math.PI/180),o=r.geom.slice(1).map((e,t)=>Math.hypot((e[0]-r.geom[t][0])*a,e[1]-r.geom[t][1])),s=i*o.reduce((e,t)=>e+t,0),c=0;for(;c<o.length-1&&s>o[c];)s-=o[c++];let[l,u]=[r.geom[c],r.geom[c+1]],d=Math.min(1,s/(o[c]||1)),[f,p]=[r.z?.[c]??0,r.z?.[c+1]??0];if(Q.car=[l[0]+(u[0]-l[0])*d,l[1]+(u[1]-l[1])*d,f+(p-f)*d],pz||=performance.now()+950,performance.now()>pz){let t=(Math.atan2((u[0]-l[0])*a,u[1]-l[1])*180/Math.PI-(Z.view.bearing??0)+540)%360-180;Z.fly({longitude:Q.car[0],latitude:Q.car[1],bearing:(Z.view.bearing??0)+t*Math.min(1,e*1.6)},0)}if(TR(t.now%86400),hz(),t.now>=t.times.at(-1)&&!t.busy){let e=r.v===X.target;dz(),Ez(e?`arrived`:`noRoute`,!e),Cz(),rz(!1)}}(t),Z.draw(),document.querySelector(`.legend`).style.visibility=Q.heat?`hidden`:``,mR(),requestAnimationFrame(yR)}function bR({order:e,via:t},n,r=!1){Q.wave=e.flatMap((e,n)=>{if(t[n]<0)return[];let r=Y.edges[t[n]],i=r.u===e?r.geom.toReversed():r.geom;return[{path:i,timestamps:i.map((e,t)=>n+t/(i.length-1)*8)}]}),Q.route=null;let i=()=>{n(),r||setTimeout(()=>{hR||(Q.wave=[])},700)};if(bL){Q.waveTime=1e5,hR=null,i();return}Q.waveTime=0;let a=e.length*1.12+20;hR={from:performance.now(),length:a,ms:Math.min(2800,Math.max(800,e.length*3)),then:i}}function xR(e,t){Q.route=e?.length?e:null,gR=t&&!bL?performance.now():null,Q.routeProgress=+(gR===null)}function SR(){let e=Math.floor(X.start/900)%96,t=wL[e];if(!t)return;let n={free:()=>100,heavy:e=>e/3,jam:e=>e/8,closed:()=>0};Q.slotSpeeds=t.map((e,t)=>X.edits[t]?n[X.edits[t]](e):e),Q.colorKey=`${e}|${X.intensity}|${JSON.stringify(X.edits)}`,Q.closed=Object.entries(X.edits).filter(([,e])=>e===`closed`).map(([e])=>Y.edges[+e])}async function CR(){wL=await wk(X.intensity);let e=wL.map(e=>100-e.reduce((e,t)=>e+t,0)/e.length).map((e,t)=>`${t+.5},${(40-e*.62).toFixed(1)}`).join(` L`);q(`curve`).innerHTML=`<path d="M0,40 L${e} L96,40Z" fill="#ff6a5a55" stroke="#ff8a70" stroke-width="1" vector-effect="non-scaling-stroke"/>`,SR()}var wR=-1;function TR(e){X.start=e,q(`time`).value=String(Math.floor(e/60)),q(`clock`).textContent=rA(e);let t=Math.floor(e/900);t!==wR&&(wR=t,SR(),$||nz())}var ER=0,ez=!1,tz=0,nz=()=>{clearTimeout(tz),(cR()||X.tab===`critical`&&nR)&&(tz=window.setTimeout(()=>rz(!1),_R?0:60))};async function rz(e){let t=++ER,n=X.tab;if(!cR()&&!(n===`critical`&&nR))TL=EL=tR=null,Q.heat=null,ez=!1,bz();else{yk||(ez=!0,bz());try{if(n===`compare`){let n=await Tk(`compare`,lR());if(t!==ER)return;EL=n,oz(eR,e)}else if(n===`critical`){if(nR){let e=await Tk(`importance`,{start:X.start,intensity:X.intensity,edits:X.edits});if(t!==ER)return;rR=e;let n=Math.max(...rR);Q.heat=new Map(rR.map((e,t)=>[t,e/n]))}else{let e=await Tk(`critical`,lR());if(t!==ER)return;tR=e;let n=Math.max(1,...tR.roads.map(e=>e.extra??0));Q.heat=new Map(tR.roads.map(e=>[e.edge,Math.max(.08,e.extra===null?1:e.extra/n)]))}}else{let n=await Tk(`route`,lR());if(t!==ER)return;TL=n,X.selected=0;let r=()=>{az(0,e)};e?(Q.others=[],bR(TL,r)):(Q.wave=[],hR=null,r())}ez=!1,bz()}catch(e){console.error(e),t===ER&&(ez=!1,bz()),Ez(`failedHere`,!0)}}}var iz=()=>TL?.route?[TL.route,...TL.alternatives??[]]:[];function az(e,t){X.selected=e,xR(iz()[e]?.edges??null,t),Q.others=iz().filter((t,n)=>n!==e).map(e=>e.edges)}function oz(e,t){eR=e;let n=EL[e];Q.others=[],t?bR(n,()=>xR(n.edges,!0),!0):xR(n.edges,!1)}function sz(e=!0){return dz(),Q.heat=null,Q.wave=[],Q.route=null,Q.others=[],hR=null,Q.start=X.source===null?null:SL(X.source),Q.end=X.target===null?null:SL(X.target),sR.rebuild(Q.start,Q.end),Cz(),rz(e)}function cz(e,t){X.source=e,X.target=t,sz(),cR()&&dR()}function lz(){SR(),$?mz():rz(!1),bz()}function uz(){xz(!1);let e=iz()[X.selected];e?.edges.length&&(_R=!1,Q.others=[],Q.wave=[],gR=hR=null,Q.routeProgress=1,$={edges:e.edges,times:e.times,now:e.times[0],rate:Math.max(12,e.time/40),total:e,busy:!1},Z.fly({zoom:15.4,pitch:60,longitude:Q.start[0],latitude:Q.start[1]}),Cz(),bz())}function dz(){$&&($=null,Q.car=null,pz=0)}var fz=e=>{let t=0;for(;t<e.times.length-2&&e.times[t+1]<=e.now;)t++;return t},pz=0;async function mz(){let e=$;e.busy=!0;let t=fz(e),n=e.edges.slice(0,t+1),r=Y.edges[e.edges[t]].v;try{let i=r===X.target?null:await Tk(`reroute`,{...lR(),source:r,start:e.times[t+1],current:e.edges.slice(t+1)});if($!==e||!i)return;i.found?(e.edges=[...n,...i.route.edges],e.times=[...e.times.slice(0,t+1),...i.route.times],Ez(i.switched?`rerouted`:`kept`)):(e.edges=n,e.times=e.times.slice(0,t+2),Ez(`noRoute`,!0)),Q.route=e.edges}catch(e){console.error(e),Ez(`failedHere`,!0)}finally{e.busy=!1}}function hz(){let e=$,t=document.getElementById(`hud`);if(!e||!t)return;let n=fz(e),r=e.times.at(-1),i=e.edges.slice(n+1).reduce((e,t)=>e+Y.edges[t].len,0)+Y.edges[e.edges[n]].len*(1-(e.now-e.times[n])/Math.max(1e-6,e.times[n+1]-e.times[n])),a=[rA(r),`${U((r-e.now)/60)} ${H(`min`)}`,`${U(i/1e3,1)} ${H(`km`)}`,iA(Y.edges[e.edges[n]])||H(`unnamed`)];t.querySelectorAll(`strong`).forEach((e,t)=>{e.textContent=a[t]})}var gz=(e,t,n=``,r=null)=>J(`div`,{},J(`span`,{},H(e)),J(`strong`,{},t,` `,J(`em`,{},n)),r);function _z(e,t,n,r){if(t===void 0)return null;let i=Number((e-t).toFixed(n))===0;return J(`em`,{className:i?``:e>t?`worse`:`better`},i?H(`unchanged`):`${tA(e-t,n)} ${H(r)}`)}function vz(){let e=Object.entries(X.edits);return e.length>0&&J(`div`,{className:`row`},J(`small`,{},`${H(`edits`)}: ${U(e.length)}`),J(`button`,{id:`clear`,onclick:()=>{X.edits={},lz()}},H(`clear`)))}var yz=()=>J(`div`,{className:`invite`},J(`p`,{},H(`choose`)),J(`small`,{},H(xL.matches?`touchHint`:`angleHint`)));function bz(){let e=ez?[J(`p`,{className:`invite`,role:`status`},H(`preparing`))]:X.tab===`route`?function(){if($)return[J(`div`,{className:`stats`,id:`hud`},gz(`arrival`,``),gz(`left`,``),gz(`sDistance`,``),gz(`road`,``)),J(`button`,{className:`stop`,onclick:()=>{sz(!1)}},H(`stop`)),vz()];if(!TL)return[yz(),vz()];let e=iz(),t=e[X.selected];if(!t)return[J(`p`,{className:`warn`,role:`alert`},H(`noRoute`)),vz()];if(!t.edges.length)return[J(`p`,{className:`warn`},H(`same`))];let n=TL.before;return[J(`div`,{className:`stats`},gz(`sTime`,U(t.time/60,1),H(`min`),_z(t.time/60,n&&n.time/60,1,`min`)),gz(`sDistance`,U(t.distance/1e3,1),H(`km`),_z(t.distance/1e3,n&&n.distance/1e3,1,`km`)),gz(`sFuel`,U(t.fuel,2),H(`litre`),_z(t.fuel,n?.fuel,2,`litre`)),X.price?gz(`sCost`,U(t.fuel*X.price),H(`toman`)):gz(`sDelay`,U(t.delay/60,1),H(`min`))),n&&J(`small`,{},H(`impact`)),vz(),J(`div`,{className:`row`},J(`button`,{className:`primary`,id:`drive`,onclick:uz},H(`drive`)),J(`button`,{onclick:()=>rz(!0)},H(`replay`))),J(`small`,{},`${H(TL.algorithm)}: ${U(TL.order.length)} ${H(`settled`)} · ${U(TL.ms,1)} ${H(`ms`)}`,TL.frozen&&J(`br`),TL.frozen&&H(`frozen`)),e.length>1&&J(`div`,{className:`runs`},...e.map((e,t)=>J(`button`,{className:`card`,"aria-pressed":String(t===X.selected),onclick:()=>{az(t,!0),bz()}},J(`span`,{},t?`${H(`alternative`)} ${U(t)}`:H(`best`)),J(`span`,{},`${U(e.time/60,1)} ${H(`min`)} · ${U(e.distance/1e3,1)} ${H(`km`)}`)))),function(e){let t=[];for(let n of e){let e=iA(Y.edges[n])||H(`unnamed`);t.at(-1)?.name===e?t.at(-1).metres+=Y.edges[n].len:t.push({name:e,metres:Y.edges[n].len})}return J(`details`,{},J(`summary`,{},H(`steps`)),J(`ol`,{},...t.map(e=>J(`li`,{},`${e.name} · ${e.metres<1e3?`${U(Math.round(e.metres/10)*10)} ${H(`metre`)}`:`${U(e.metres/1e3,1)} ${H(`km`)}`}`))))}(t.edges),J(`label`,{className:`price`},H(`price`),J(`input`,{type:`number`,min:0,value:X.price||``,onchange:e=>{X.price=Math.max(0,Number(e.target.value)),localStorage.setItem(`price`,String(X.price)),bz()}})),J(`small`,{},H(`hint`))]}():X.tab===`compare`?function(){if(!EL)return[yz(),vz()];let e=Math.max(...Object.values(EL).map(e=>e.visited));return[J(`p`,{className:`note`},H(`compareNote`)),EL.dijkstra.cost===null&&J(`p`,{className:`warn`,role:`alert`},H(`noRoute`)),J(`div`,{className:`runs`},...Object.entries(EL).map(([t,n])=>J(`button`,{className:`run`,"aria-pressed":String(t===eR),onclick:()=>{xz(!1),oz(t,!0),bz()}},J(`span`,{},J(`b`,{},H(t)),`${U(n.visited)} / ${U(Y.nodes.length)}`),J(`div`,{className:`meter`},J(`i`,{style:`width:${100*n.visited/e}%`})),J(`small`,{},`${H(`runtime`)}: ${U(n.ms,2)} ${H(`ms`)}`)))),vz()]}():function(){let e=J(`button`,{className:`whole-city`,"aria-pressed":String(nR),onclick:()=>{nR=!nR,rz(!1)}},H(`importance`)),t=(e,t)=>J(`button`,{className:`card`,onclick:()=>{let[t,n]=Y.edges[e].geom[Y.edges[e].geom.length>>1];xz(!1),Z.fly({longitude:t,latitude:n,zoom:15})}},J(`span`,{},iA(Y.edges[e])||H(`unnamed`)),J(`span`,{},t)),n=(e,t)=>{let n=new Set;return e.filter(e=>{let r=Y.edges[t(e)],i=r.fa||String(r.id);return!n.has(i)&&n.add(i)}).slice(0,7)};if(nR){let r=n(rR.map((e,t)=>[t,e]).sort((e,t)=>t[1]-e[1]).filter(([e])=>Y.edges[e].fa),e=>e[0]);return[e,J(`p`,{className:`note`},H(`importanceNote`)),J(`div`,{className:`runs`},...r.map(([e,n])=>t(e,nA(n,1))))]}if(!tR)return[e,yz(),vz()];if(!tR.found)return[e,J(`p`,{className:`warn`,role:`alert`},H(`noRoute`)),vz()];let r=n(tR.roads.toSorted((e,t)=>(t.extra??1/0)-(e.extra??1/0)),e=>e.edge);return[e,J(`p`,{className:`note`},H(`criticalNote`)),J(`div`,{className:`runs`},...r.map(e=>t(e.edge,e.extra===null?H(`noOther`):e.extra<60?`${tA(e.extra)} ${H(`sec`)}`:`${tA(e.extra/60,1)} ${H(`min`)}`))),vz()]}();q(`content`).replaceChildren(...e.filter(e=>!!e)),q(`content`).dataset.tab=X.tab,hz()}function xz(e){document.body.classList.toggle(`open`,e),q(`more`).ariaExpanded=String(e),q(`more`).textContent=`${e?`▾`:`▴`} ${H(e?`less`:`more`)}`,e||(q(`panel`).scrollTop=0)}function Sz(){let e=document.querySelector(`.level`);mL.matches?q(`options`).append(e):document.querySelector(`.legend`).before(e),Z.frame(eA===`fa`)}function Cz(){xz(document.body.classList.contains(`open`));for(let[e,t]of[[`from`,X.source],[`to`,X.target]]){let n=t===null||Y.landmarks.some(e=>e.node===t);q(e).replaceChildren(J(`option`,{value:``},H(`pick`)),...n?[]:[J(`option`,{value:String(t)},iA(Y.nodes[t])||H(`picked`))],...Y.landmarks.map(e=>J(`option`,{value:String(e.node)},iA(e)))),q(e).value=String(t??``)}q(`goals`).replaceChildren(...[`time`,`distance`,`fuel`,`blend`].map(e=>J(`button`,{"aria-pressed":String(e===X.goal),onclick:()=>{X.goal=e,sz()}},H(e)))),q(`algorithms`).replaceChildren(...CL.map(e=>J(`button`,{"aria-pressed":String(e===X.algorithm),style:`padding: 3px 6px; font-size: 12.5px; white-space: nowrap`,onclick:()=>function(e){X.algorithm=eR=e,localStorage.setItem(`algorithm`,e),X.tab===`critical`?Cz():sz()}(e)},H(e)))),q(`blend`).hidden=X.goal!==`blend`;let e={distance:`wDistance`,time:`wTime`,fuel:`wFuel`,traffic:`wTraffic`};q(`blend`).replaceChildren(...Object.keys(e).map(t=>J(`label`,{},H(e[t]),J(`input`,{type:`range`,min:0,max:1,step:.05,value:X.blend[t],oninput:e=>{X.blend[t]=Number(e.target.value),Object.values(X.blend).some(Boolean)||(X.blend[t]=.05),nz()}})))),q(`tabs`).replaceChildren(...[[`route`,`tabRoute`],[`compare`,`tabCompare`],[`critical`,`tabCritical`]].map(([e,t])=>J(`button`,{"aria-selected":String(e===X.tab),onclick:()=>{X.tab=e,q(`content`).replaceChildren(),sz()}},H(t)))),q(`lang`).textContent=eA===`fa`?`English`:`فارسی`,pR=``,mR(),q(`angle`).title=q(`turn`).title=H(xL.matches?`touchHint`:`angleHint`),q(`pitch`).ariaLabel=H(`angle`),q(`bearing`).ariaLabel=H(`turn`),q(`north`).title=q(`north`).ariaLabel=H(`north`),q(`play`).textContent=H(_R?`pause`:`play`),q(`level`).textContent=nA(X.intensity),q(`clock`).textContent=rA(X.start),q(`hours`).replaceChildren(...[0,6,12,18,24].map(e=>J(`span`,{},U(e))))}var wz=()=>{q(`popover`).hidden=!0},Tz=0;function Ez(e,t=!1){let n=q(`toast`);n.textContent=H(e),n.className=`show${t?` warn`:``}`,clearTimeout(Tz),Tz=window.setTimeout(()=>{n.className=``},t?6e3:3e3)}var eB=e=>{let{value:t}=e.target,n=t===``?null:+t;return n!==null&&Z.fly({longitude:SL(n)[0],latitude:SL(n)[1]}),n};q(`from`).onchange=e=>cz(eB(e),X.target),q(`to`).onchange=e=>cz(X.source,eB(e)),q(`more`).onclick=()=>xz(!document.body.classList.contains(`open`)),q(`swap`).onclick=()=>cz(X.target,X.source),q(`lang`).onclick=()=>{aA(eA===`fa`?`en`:`fa`),Z.frame(eA===`fa`),wz(),Cz(),bz(),sR.rebuild(Q.start,Q.end)};var tB=e=>{Q.buildings=e,q(`city`).ariaPressed=String(e)};q(`tilt`).onclick=()=>{let e=!!Z.view.pitch;if($)Z.fly({pitch:e?0:60},0);else if(e){let[e,t,n,r]=Y.box,{longitude:i,latitude:a,zoom:o}=Z.view;oR={longitude:i,latitude:a,zoom:o},Z.fly(uR([[e,t],[e,r],[n,t],[n,r]],0,0))}else cR()?dR(900,!1):Z.fly({...oR,...aR});tB(!e)},q(`bearing`).oninput=e=>{Z.fly({bearing:+e.target.value},0),fR()},q(`north`).onclick=()=>{aR.bearing=0,Z.fly({bearing:0},500)},q(`pitch`).oninput=e=>{let t=+e.target.value;!t!=!Z.view.pitch&&tB(t>0),Z.fly({pitch:t},0),fR()},Z.onTurn=fR,q(`map`).addEventListener(`wheel`,e=>e.preventDefault(),{passive:!1}),q(`city`).onclick=()=>tB(!Q.buildings),q(`play`).onclick=()=>{$||(_R=!_R,Cz())},q(`time`).oninput=e=>{$||TR(e.target.value*60)},q(`intensity`).oninput=e=>{X.intensity=+e.target.value,q(`level`).textContent=nA(X.intensity)},q(`intensity`).onchange=async()=>{await CR(),$?mz():rz(!1)},addEventListener(`keydown`,e=>{e.key===`Escape`&&wz()}),q(`intensity`).value=`1`,aA(eA),Cz(),Sz(),addEventListener(`resize`,Sz),q(`time`).value=String(X.start/60),SR(),sz(!1);var nB=!1,rB=setInterval(()=>{!nB&&(Z.tiles?.idle||performance.now()>8e3)&&(nB=!0,clearInterval(rB),CR().catch(e=>{console.error(e),Ez(`failedMap`,!0)}).finally(xk))},50);requestAnimationFrame(yR),Ck(`data/scenery/base.json`).then(e=>Z.show(e),e=>{console.error(e),Ez(`failedMap`,!0)}),document.fonts.ready.then(()=>sR.rebuild(Q.start,Q.end)),Object.assign(window,{app:{state:X,scene:Z,city:Y}});