const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./webgl-device-D8G5MGBt.js","./debug-hooks-YlaJN_5q.js","./log-C8vikIAm.js","./vertex-format-decoder-qorkbXN-.js","./buffer-BqM18cDE.js","./arrow-stream-processor-BP2cmVBb.js","./Arrow.dom-BrasgQXp.js","./rolldown-runtime-BLXQ4ufn.js","./vector-DrT2AJaM.js","./schema-Ck0wWxO2.js","./recordbatch-CS6IVRmK.js","./data-query-DAYrBxlH.js","./query-iokL_-F7.js","./logical-table-query-BsHbhvph.js","./columnar-predicate-JkrQH-Of.js","./spatial-reference-3xej312V.js","./resolve-query-source-CDfU7Oqi.js","./authentication-Cq8TugPi.js","./preload-helper-DVGy2Y_0.js","./parse-sql-statement-BZWZrGj1.js","./parse-sql-select-CbBARmpX.js","./loader-utils-DJbjLcvz.js","./sql-parser-DtAr73yY.js","./accessor-queries-BdrpqLkY.js","./compiler-CFIrEm_Z.js","./utf8-utils-DUpVLmAx.js","./typed-array-brand-BVHiqMDD.js","./deep-equal-B7rmLcjp.js","./arrow-converter-DHqBvW-T.js","./gpu-vector-CuFDtONq.js","./append-arrow-column-Dc-IeCHS.js","./bitmap-layer-mapping-mlygpP5e.js","./create-mesh-CVfFxZJv.js","./Arrow.dom-CAQH91vI.js","./Vazirmatn-Variable-font-face-DsFp2GzP.css"])))=>i.map(i=>d[i]);
import{r as e,t}from"./rolldown-runtime-BLXQ4ufn.js";import{r as n,t as r}from"./log-C8vikIAm.js";import{a as i,c as a,d as o,i as s,l as c,o as l,r as u,s as d,t as f,u as p}from"./create-mesh-CVfFxZJv.js";import{a as m,d as h,f as g,h as _,i as v,n as y,o as b,p as x,r as S,t as C,u as w}from"./vertex-format-decoder-qorkbXN-.js";import{n as T,r as E,t as D}from"./buffer-BqM18cDE.js";import{A as O,E as ee,O as k,T as te,_ as ne,a as re,b as ie,c as ae,f as oe,g as se,h as ce,j as le,k as ue,m as de,n as fe,o as pe,p as me,r as he,s as ge,u as _e,v as A,x as ve}from"./debug-hooks-YlaJN_5q.js";import{t as ye}from"./typed-array-brand-BVHiqMDD.js";import{n as be,r as xe,t as Se}from"./authentication-Cq8TugPi.js";import{c as Ce,l as we,o as Te,s as Ee,t as et,u as tt}from"./image-bundled-OwlKowSf.js";import{t as j}from"./deep-equal-B7rmLcjp.js";import{t as nt}from"./preload-helper-DVGy2Y_0.js";import{n as rt,t as it}from"./loader-utils-DJbjLcvz.js";import{n as at,t as ot}from"./gpu-vector-CuFDtONq.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var st=e=>typeof e==`function`,ct=e=>typeof e==`object`&&!!e,lt=e=>ct(e)&&e.constructor==={}.constructor,ut=e=>typeof SharedArrayBuffer<`u`&&e instanceof SharedArrayBuffer,dt=e=>ct(e)&&typeof e.byteLength==`number`&&typeof e.slice==`function`,ft=e=>ct(e)&&`then`in e&&st(e.then),pt=e=>!!e&&st(e[Symbol.iterator]),mt=e=>!!e&&st(e[Symbol.asyncIterator]),ht=e=>!!e&&st(e.next),gt=e=>typeof Response<`u`&&e instanceof Response||ct(e)&&st(e.arrayBuffer)&&st(e.text)&&st(e.json),_t=e=>typeof Blob<`u`&&e instanceof Blob,vt=e=>typeof ReadableStream<`u`&&e instanceof ReadableStream||ct(e)&&st(e.tee)&&st(e.cancel)&&st(e.getReader)||ct(e)&&st(e.read)&&st(e.pipe)&&(e=>typeof e==`boolean`)(e.readable);function yt(e,t){return bt(e||{},t)}function bt(e,t,n=0){if(n>3)return t;let r={...e};for(let[e,i]of Object.entries(t))r[e]=lt(i)?bt(r[e]||{},t[e],n+1):t[e];return r}var xt=`latest`,St=function(){let e=`5.0.11`;return globalThis._loadersgl_=globalThis._loadersgl_||{},globalThis._loadersgl_.version||=e,e}();function Ct(e,t){if(!e)throw Error(t||`loaders.gl assertion failed.`)}var wt={self:typeof self<`u`&&self,window:typeof window<`u`&&window,global:typeof global<`u`&&global,document:typeof document<`u`&&document};wt.self||wt.window||wt.global,wt.window||wt.self||wt.global,wt.global||wt.self||wt.window,wt.document;var Tt=typeof process!=`object`||String(process)!==`[object process]`||process.browser,Et=typeof window<`u`&&window.orientation!==void 0,en=typeof process<`u`&&process.version&&/v([0-9]*)/.exec(process.version);en&&parseFloat(en[1]);var tn=`latest`,nn=typeof __VERSION__>`u`?tn:__VERSION__;function rn(e,t){if(!e)throw Error(t||`loaders.gl assertion failed.`)}var an={self:typeof self<`u`&&self,window:typeof window<`u`&&window,global:typeof global<`u`&&global,document:typeof document<`u`&&document};an.self||an.window||an.global,an.window||an.self||an.global,an.global||an.self||an.window,an.document;var on=typeof process!=`object`||String(process)!==`[object process]`||process.browser,sn=typeof window<`u`&&window.orientation!==void 0,cn=typeof process<`u`&&process.version&&/v([0-9]*)/.exec(process.version);cn&&parseFloat(cn[1]);var ln=class{constructor(e,t){this.isRunning=!0,this.isCancelled=!1,this.failed=!1,this.postMessageMs=0,this.complete=()=>{},this.processStarted=!1,this._resolve=()=>{},this._reject=()=>{},this.name=e,this.workerThread=t,this.completion=new Promise(e=>{this.complete=e}),this.result=new Promise((e,t)=>{this._resolve=e,this._reject=t})}postMessage(e,t,n){if(!this.isRunning||this.isCancelled)return;let r=performance.now();(e===`process`||e===`process-in-batches`||e===`preload`)&&(this.processStarted=!0);try{this.workerThread.postMessage({source:`loaders.gl`,type:e,payload:t},n)}finally{this.postMessageMs+=performance.now()-r}}done(e){this.isRunning&&(this.isRunning=!1,this.executionMs=e?.executionMs,clearTimeout(this.cancellationTimer),this.complete(),this.isCancelled||this._resolve(e))}error(e){this.isRunning&&(this.isRunning=!1,this.failed=!0,this.sharedState?.snapshot.cancelled&&(this.isCancelled=!0),clearTimeout(this.cancellationTimer),this.complete(),this._reject(e))}cancel(e,t=1e3){if(!this.isRunning||this.isCancelled)return;if(!Number.isFinite(t)||t<0){this.abort(RangeError(`cancellationTimeout must be finite and nonnegative`));return}this.isCancelled=!0,this.sharedState?.cancel();let n=arguments.length?e:un(`Worker job "${this.name}" was cancelled`);if(!this.processStarted)this.error(n);else{this._reject(n);try{this.workerThread.postMessage({source:`loaders.gl`,type:`cancel`,payload:{}},[]),this.cancellationTimer=setTimeout(()=>this.abort(e),t)}catch(e){this.abort(e)}}}abort(e){this.isRunning&&(this.isCancelled=!0,this.sharedState?.cancel(),this.workerThread.destroy(),this.error(arguments.length?e:un(`Worker job "${this.name}" was aborted`)))}};function un(e){let t=Error(e);return t.name=`AbortError`,t}var dn=class{constructor(...e){let t=globalThis.process?.getBuiltinModule?.(`node:worker_threads`).Worker;if(t)return new t(...e)}terminate(){}};globalThis.process?.getBuiltinModule?.(`node:worker_threads`)?.parentPort;var fn=new Map;function pn(e){let t=new Blob([e],{type:`application/javascript`});return URL.createObjectURL(t)}function mn(e,t=!0,n){let r=n||new Set,i=new Set;function a(e){if(e&&typeof e==`object`&&!i.has(e)){if(i.add(e),hn(e))r.add(e);else if(ArrayBuffer.isView(e))hn(e.buffer)&&r.add(e.buffer);else if(t&&typeof MessageChannel<`u`&&e instanceof MessageChannel)a(e.port1),a(e.port2);else if(t&&e instanceof Map)for(let[t,n]of e)a(t),a(n);else if(t&&e instanceof Set)for(let t of e)a(t);else if(t)for(let t of Object.keys(e))a(e[t])}}return a(e),n===void 0?Array.from(r):[]}function hn(e){return e?e instanceof ArrayBuffer||typeof MessagePort<`u`&&e instanceof MessagePort||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof OffscreenCanvas<`u`&&e instanceof OffscreenCanvas:!1}function gn(e){let t=new Map;function n(e){if(typeof e==`function`||e instanceof RegExp)return{};if(!e||typeof e!=`object`)return e;if(t.has(e))return t.get(e);if(ArrayBuffer.isView(e)||e instanceof ArrayBuffer||typeof SharedArrayBuffer<`u`&&e instanceof SharedArrayBuffer||e instanceof Date||typeof WebAssembly<`u`&&e instanceof WebAssembly.Module||hn(e))return e;let r=e instanceof Map?new Map:e instanceof Set?new Set:Array.isArray(e)?[]:{};if(t.set(e,r),e instanceof Map)for(let[t,i]of e)r.set(n(t),n(i));else if(e instanceof Set)for(let t of e)r.add(n(t));else for(let t of Object.keys(e))Object.defineProperty(r,t,{value:n(e[t]),enumerable:!0,writable:!0,configurable:!0});return r}return e===null?{}:n(e)}var _n=()=>{},vn=class{static isSupported(){return typeof Worker<`u`&&on||dn!==void 0&&!on}constructor(e){this.terminated=!1,this.createdAt=performance.now(),this._loadableURL=``;let{name:t,source:n,url:r,getUrl:i,loadWorker:a}=e;rn(n||r||i||a),this.name=t,this.source=n,this.url=r,this.workerType=e.workerType??`classic`,this.getUrl=i,this.loadWorker=a,this.onMessage=_n,this.onError=e=>console.log(e);let o=performance.now();this.worker=on?this._createBrowserWorker():this._createNodeWorker(),this.creationTimeMs=performance.now()-o}destroy(){return this.onMessage=_n,this.onError=_n,this.terminated?this.termination??Promise.resolve():(this.terminated=!0,this.termination=Promise.resolve(this.worker.terminate()).then(()=>void 0).finally(()=>this.releaseModuleWorkerURL()),this.termination.catch(()=>void 0),this.termination)}unref(){!on&&typeof this.worker.unref==`function`&&this.worker.unref()}ref(){!on&&typeof this.worker.ref==`function`&&this.worker.ref()}get isRunning(){return!!this.onMessage}postMessage(e,t){t||=mn(e),this.worker.postMessage(e,t)}_getErrorFromErrorEvent(e){let t=`Failed to load `;return t+=`worker ${this.name} from ${this.url||`built-in worker factory`}. `,e.message&&(t+=`${e.message} in `),e.lineno&&(t+=`:${e.lineno}:${e.colno}`),Error(t)}_createBrowserWorker(){if(this.loadWorker)try{let e=this.loadWorker();if(e)return this._initializeBrowserWorker(e)}catch(e){if(!this.source&&!this.url&&!this.getUrl)throw e}let e=this.url||this.getUrl?.();this._loadableURL=function(e){var t;if(rn(e.source&&!e.url||!e.source&&e.url),e.url&&e.workerType===`module`){let t=globalThis.document?.baseURI??globalThis.location?.href;if(!t)return e.url;let n=new URL(e.url,t),r=globalThis.location?.origin;return/^https?:$/.test(n.protocol)&&n.origin!==r?pn(`import ${JSON.stringify(n.href)};`):e.url}let n=fn.get(e.source||e.url);return n||(e.url&&(n=(t=e.url).startsWith(`http`)?pn(function(e){return`try {
  importScripts('${e}');
} catch (error) {
  console.error(error);
  throw error;
}`}(t)):t,fn.set(e.url,n)),e.source&&(n=pn(e.source),fn.set(e.source,n))),rn(n),n}({source:this.source,url:e,workerType:this.workerType}),this.workerType===`module`&&e&&this._loadableURL!==e&&this._loadableURL.startsWith(`blob:`)&&(this.ownedModuleWorkerURL=this._loadableURL);try{let e=new Worker(this._loadableURL,{name:this.name,type:this.workerType});return this._initializeBrowserWorker(e)}catch(e){throw this.releaseModuleWorkerURL(),e}}releaseModuleWorkerURL(){this.ownedModuleWorkerURL&&=(URL.revokeObjectURL(this.ownedModuleWorkerURL),void 0)}_initializeBrowserWorker(e){return e.onmessage=e=>{e.data?e.data.type===`ready`?this.startupTimeMs=performance.now()-this.createdAt:this.onMessage(e.data):this.onError(Error(`No data received`))},e.onerror=e=>{let t=this.onError,n=this._getErrorFromErrorEvent(e);this.destroy(),t(n)},e.onmessageerror=()=>{let e=this.onError;this.destroy(),e(Error(`Worker message could not be deserialized`))},e}_createNodeWorker(){let e;if(this.url){let t=this.url.includes(`:/`)||this.url.startsWith(`/`)?this.url:`./${this.url}`;e=new dn(t.startsWith(`file:`)?new URL(t):t,{eval:!1,type:this.url.endsWith(`.ts`)||this.url.endsWith(`.mjs`)?`module`:`commonjs`})}else if(this.source)e=new dn(this.source,{eval:!0});else throw Error(`no worker`);return e.on(`message`,e=>{e?.type===`ready`?this.startupTimeMs=performance.now()-this.createdAt:this.onMessage(e)}),e.on(`error`,e=>{this.terminated=!0,this.onError(e)}),this.termination=new Promise(t=>e.on(`exit`,()=>t())),e.on(`exit`,e=>{this.terminated||(this.terminated=!0,this.onError(Error(`Worker ${this.name} exited unexpectedly (code ${e})`)))}),e}},yn=class{get stats(){return{...this.totals,queuedJobs:this.jobQueue.length,activeJobs:this.activeJobs.size,queuedBytes:this.queuedBytes+this.reservedBytes,inFlightBytes:this.inFlightBytes,pendingAdmissions:this.admissions.length,reservations:this.reservations.size}}reserve(e,t={}){let{signal:n}=t;return n?.aborted?Promise.reject(n.reason):this.isDestroyed?Promise.reject(Error(`Worker pool was destroyed`)):this.isClosing?Promise.reject(Error(`Worker pool is closing`)):!Number.isSafeInteger(e)||e<0||e>this.maxQueuedBytes||e>this.maxInFlightBytes?Promise.reject(RangeError(`Reservation exceeds worker byte budgets`)):this.maxQueuedJobs<1||this.admissions.length>=this.maxPendingAdmissions?Promise.reject(RangeError(`Worker admission queue is full`)):new Promise((t,r)=>{let i=()=>{let e=this.admissions.indexOf(a);e>=0&&this.admissions.splice(e,1),a.cleanup(),r(n?.reason),this._admit()},a={inputBytes:e,resolve:t,reject:r,cleanup:()=>n?.removeEventListener(`abort`,i)};this.admissions.push(a),n?.addEventListener(`abort`,i,{once:!0}),this._admit()})}_admit(){for(;!this.isDestroyed&&!this.isClosing&&this.admissions.length;){let e=this.admissions[0];if(e.inputBytes>this.maxQueuedBytes||e.inputBytes>this.maxInFlightBytes){this.admissions.shift(),e.cleanup(),e.reject(RangeError(`Reservation exceeds worker byte budgets`));continue}if(this.jobQueue.length+this.reservations.size>=this.maxQueuedJobs||e.inputBytes>this.maxQueuedBytes-this.queuedBytes-this.reservedBytes)return;this.admissions.shift(),e.cleanup();let t={inputBytes:e.inputBytes,release:()=>{this.reservations.delete(t)&&(this.reservedBytes-=t.inputBytes,this._admit())}};this.reservations.add(t),this.reservedBytes+=t.inputBytes,this.totals.peakQueuedBytes=Math.max(this.totals.peakQueuedBytes,this.queuedBytes+this.reservedBytes),e.resolve(t)}}static isSupported(){return vn.isSupported()}constructor(e){this.name=`unnamed`,this.maxConcurrency=1,this.maxMobileConcurrency=1,this.onDebug=()=>{},this.reuseWorkers=!0,this.props={},this.jobQueue=[],this.idleQueue=[],this.activeJobs=new Set,this.startingJobs=0,this.count=0,this.workers=new Set,this.queuedBytes=0,this.inFlightBytes=0,this.maxQueuedBytes=1/0,this.maxInFlightBytes=1/0,this.isDestroyed=!1,this.isClosing=!1,this.maxQueuedJobs=1/0,this.maxPendingAdmissions=128,this.priorityAgingMs=1e3,this.reservations=new Set,this.admissions=[],this.reservedBytes=0,this.totals={peakQueuedBytes:0,peakInFlightBytes:0,workersCreated:0,workerRestarts:0,completed:0,failed:0,cancelled:0},this.source=e.source,this.url=e.url,this.workerType=e.workerType,this.getUrl=e.getUrl,this.loadWorker=e.loadWorker,this.setProps(e)}close(e={}){if(this.closing)return this.closing;if(this.isDestroyed)return this.destroy();if(e.timeout!==void 0&&(!Number.isFinite(e.timeout)||e.timeout<0||e.timeout>0x7fffffff))return Promise.reject(RangeError(`Close timeout must be between 0 and 2147483647 ms`));this.isClosing=!0;let t=Error(`Worker pool is closing`);this.admissions.splice(0).forEach(e=>{e.cleanup(),e.reject(t)}),this.reservations.clear(),this.reservedBytes=0;let n,r=new Promise(e=>{this.onDrained=e}),i=e.timeout===void 0?r:Promise.race([r,new Promise(t=>{n=setTimeout(t,e.timeout)})]);return this.closing=i.then(async()=>{clearTimeout(n),await this.destroy()}),this._checkDrained(),this.closing}_checkDrained(){this.isClosing&&!this.jobQueue.length&&!this.activeJobs.size&&!this.startingJobs&&this.onDrained?.()}destroy(e=Error(`Worker pool was destroyed`)){if(this.destruction)return this.destruction;let t=[...this.workers];this.isDestroyed=!0,this.onDrained?.(),this.activeJobs.forEach(t=>t.abort(e)),this.admissions.splice(0).forEach(t=>{t.cleanup(),t.reject(e)}),this.reservations.clear(),this.reservedBytes=0;let n=this.jobQueue.splice(0);return this.queuedBytes=0,n.forEach(t=>{t.removeAbortListener(),t.onReject(e)}),this.idleQueue.splice(0).forEach(e=>{e.destroy(),this.count--}),this.isDestroyed=!0,this.destruction=Promise.all(t.map(e=>e.destroy())).then(()=>{this.workers.clear()}),this.destruction.catch(()=>void 0),this.destruction}setProps(e){for(let t of[`maxQueuedBytes`,`maxInFlightBytes`,`maxQueuedJobs`,`maxPendingAdmissions`]){let n=e[t];if(n!==void 0&&(!(n>=0)||n!==1/0&&!Number.isSafeInteger(n)))throw RangeError(`${t} must be a nonnegative safe integer or Infinity`)}if(e.priorityAgingMs!==void 0&&(!Number.isFinite(e.priorityAgingMs)||e.priorityAgingMs<=0))throw RangeError(`priorityAgingMs must be positive and finite`);this.maxQueuedJobs=e.maxQueuedJobs??this.maxQueuedJobs,this.maxPendingAdmissions=e.maxPendingAdmissions??this.maxPendingAdmissions,this.priorityAgingMs=e.priorityAgingMs??this.priorityAgingMs,this.maxQueuedBytes=e.maxQueuedBytes??this.maxQueuedBytes,this.maxInFlightBytes=e.maxInFlightBytes??this.maxInFlightBytes,this.props={...this.props,...e},e.name!==void 0&&(this.name=e.name),e.maxConcurrency!==void 0&&(this.maxConcurrency=e.maxConcurrency),e.maxMobileConcurrency!==void 0&&(this.maxMobileConcurrency=e.maxMobileConcurrency),e.reuseWorkers!==void 0&&(this.reuseWorkers=e.reuseWorkers),e.onDebug!==void 0&&(this.onDebug=e.onDebug);for(let e of[...this.jobQueue])e.inputBytes>this.maxInFlightBytes&&(this.jobQueue.splice(this.jobQueue.indexOf(e),1),this.queuedBytes-=e.inputBytes,e.removeAbortListener(),e.onReject(RangeError(`Worker job exceeds maxInFlightBytes`)));this._admit(),this._startQueuedJob(),this._checkDrained()}get requiresInputBytes(){return this.maxQueuedBytes!==1/0||this.maxInFlightBytes!==1/0}async startJob(e,t=(e,t,n)=>e.done(n),n=(e,t)=>e.error(t),r,i={}){if(i.cancellationMode!==void 0&&![`terminate`,`cooperative`].includes(i.cancellationMode))throw Error(`Invalid worker cancellation mode`);if(i.cancellationTimeout!==void 0&&(!Number.isFinite(i.cancellationTimeout)||i.cancellationTimeout<0))throw RangeError(`cancellationTimeout must be finite and nonnegative`);if(r?.aborted)throw r.reason;if(this.isDestroyed)return Promise.reject(Error(`Worker pool was destroyed`));if(this.isClosing)return Promise.reject(Error(`Worker pool is closing`));let{inputBytes:a=0,priority:o=0}=i;if(!Number.isSafeInteger(a)||a<0||!Number.isFinite(o))throw RangeError(`Invalid worker scheduling inputBytes or priority`);if(a>this.maxInFlightBytes)throw RangeError(`Worker job exceeds maxInFlightBytes`);let s=i.admission;if(s&&(!this.reservations.has(s)||s.inputBytes!==a))throw Error(`Invalid or consumed worker admission`);let c=!this.jobQueue.length&&this.activeJobs.size<this._getMaxConcurrency()&&this.inFlightBytes+a<=this.maxInFlightBytes;if(!s&&!c&&(this.jobQueue.length+this.reservations.size>=this.maxQueuedJobs||a>this.maxQueuedBytes-this.queuedBytes-this.reservedBytes))throw RangeError(`Worker queue exceeds maxQueuedBytes or maxQueuedJobs`);s&&(this.reservations.delete(s),this.reservedBytes-=s.inputBytes);let l=new Promise((s,l)=>{let u=()=>{let e=this.jobQueue.indexOf(d);e>=0&&(this.jobQueue.splice(e,1),this.queuedBytes-=d.inputBytes,this._admit(),this._startQueuedJob(),d.removeAbortListener(),l(r?.reason),this._checkDrained())},d={name:e,inputBytes:a,priority:o,queuedAt:performance.now(),sharedState:i.sharedState,cancellationMode:i.cancellationMode,cancellationTimeout:i.cancellationTimeout,onMessage:t,onError:n,onStart:s,onReject:l,signal:r,removeAbortListener:()=>r?.removeEventListener(`abort`,u)},f=this.jobQueue.findIndex(e=>e.priority<o);return this.jobQueue.splice(f<0?this.jobQueue.length:f,0,d),this.queuedBytes+=a,c||(this.totals.peakQueuedBytes=Math.max(this.totals.peakQueuedBytes,this.queuedBytes+this.reservedBytes)),r?.addEventListener(`abort`,u,{once:!0}),this});return this._startQueuedJob(),await l}async _startQueuedJob(){if(!this.jobQueue.length)return;let e=performance.now(),t;if(this.jobQueue.sort((t,n)=>n.priority+Math.floor((e-n.queuedAt)/this.priorityAgingMs)-(t.priority+Math.floor((e-t.queuedAt)/this.priorityAgingMs))),this.jobQueue[0].inputBytes>this.maxInFlightBytes-this.inFlightBytes)return;try{t=this._getAvailableWorker()}catch(e){let t=this.jobQueue.shift();t&&(this.queuedBytes-=t.inputBytes),this._admit(),t?.removeAbortListener(),t?.onReject(e),this._startQueuedJob(),this._checkDrained();return}if(!t)return;let n=this.jobQueue.shift();if(n){this.startingJobs++,this.queuedBytes-=n.inputBytes,this.inFlightBytes+=n.inputBytes,this.totals.peakInFlightBytes=Math.max(this.totals.peakInFlightBytes,this.inFlightBytes),this._admit();let e=performance.now();try{this.onDebug({message:`Starting job`,name:n.name,workerThread:t,backlog:this.jobQueue.length})}catch{}if(this.isDestroyed||t.terminated){this.startingJobs--,this.inFlightBytes-=n.inputBytes,n.removeAbortListener(),n.onReject(Error(`Worker pool was destroyed before job start`)),this.returnWorkerToQueue(t);return}let r=new ln(n.name,t);r.sharedState=n.sharedState,n.removeAbortListener();let i=()=>{n.cancellationMode===`cooperative`?r.cancel(n.signal?.reason,n.cancellationTimeout):r.abort(n.signal?.reason)};n.signal?.addEventListener(`abort`,i,{once:!0}),n.signal?.aborted&&i(),this.activeJobs.add(r),this.startingJobs--,t.ref(),t.onMessage=e=>{try{r.isRunning&&n.onMessage(r,e.type,e.payload)}catch(e){r.abort(e)}},t.onError=e=>{try{n.onError(r,e)}catch(e){r.abort(e)}},r.result.catch(()=>void 0),n.onStart(r),this._startQueuedJob();try{await r.completion}catch{}finally{n.signal?.removeEventListener(`abort`,i),this.activeJobs.delete(r),this.inFlightBytes-=n.inputBytes;let a=r.isCancelled?`cancelled`:r.failed?`failed`:`completed`;this.totals[a]++;let o={name:r.name,outcome:a,queueWaitMs:e-n.queuedAt,durationMs:performance.now()-e,workerCreationMs:t.creationTimeMs,workerStartupMs:t.startupTimeMs,postMessageMs:r.postMessageMs,executionMs:r.executionMs,inputBytes:n.inputBytes};try{this.props.onMetrics?.(o),this.props.performanceMarks&&typeof performance.measure==`function`&&performance.measure(`math.gl.worker:${r.name}`,{start:n.queuedAt,end:performance.now(),detail:o})}catch{}this._admit(),this.returnWorkerToQueue(t)}}else this.returnWorkerToQueue(t)}returnWorkerToQueue(e){e.terminated||this.isDestroyed||!this.reuseWorkers||this.count>this._getMaxConcurrency()?(e.terminated&&!this.isDestroyed&&this.totals.workerRestarts++,e.terminated||e.destroy(),e.destroy().then(()=>this.workers.delete(e)),this.count--):(e.unref(),this.idleQueue.push(e)),this.isDestroyed||this._startQueuedJob(),this._checkDrained()}_getAvailableWorker(){for(;this.idleQueue.length>0;){let e=this.idleQueue.shift();if(e&&(e.terminated||this.count>this._getMaxConcurrency()))e.terminated&&this.totals.workerRestarts++,e.destroy().then(()=>this.workers.delete(e)),this.count--;else if(e)return e}if(this.count<this._getMaxConcurrency()){this.count++;let e=`${this.name.toLowerCase()} (#${this.count} of ${this.maxConcurrency})`;try{let t=new vn({name:e,source:this.source,url:this.url,workerType:this.workerType,getUrl:this.getUrl,loadWorker:this.loadWorker});return this.totals.workersCreated++,this.workers.add(t),t}catch(e){throw this.count--,e}}return null}_getMaxConcurrency(){return sn?this.maxMobileConcurrency:this.maxConcurrency}},bn={maxQueuedJobs:1/0,maxPendingAdmissions:128,priorityAgingMs:1e3,onMetrics:()=>{},performanceMarks:!1,maxQueuedBytes:1/0,maxInFlightBytes:1/0,maxConcurrency:3,maxMobileConcurrency:1,reuseWorkers:!0,onDebug:()=>{}},xn=new WeakMap,Sn=1,Cn=class e{static isSupported(){return vn.isSupported()}static getWorkerFarm(t={}){return e._workerFarm=e._workerFarm||new e({}),e._workerFarm.setProps(t),e._workerFarm}constructor(e){this.workerPools=new Map,this.props={...bn},this.setProps(e),this.workerPools=new Map}destroy(e){let t=[...this.workerPools.values()];return this.workerPools.clear(),Promise.all(t.map(t=>t.destroy(e))).then(()=>void 0)}setProps(e){let t={};for(let n of Object.keys(bn))e[n]!==void 0&&(t[n]=e[n]);this.props={...this.props,...t};for(let e of this.workerPools.values())e.setProps(this._getWorkerPoolProps())}getWorkerPool(e){let{name:t,source:n,url:r,getUrl:i,loadWorker:a,workerType:o}=e,s=function(e){var t,n;let{name:r,source:i,url:a,urlKey:o,loadWorker:s,workerType:c}=e;return[r,i?`source:${i}`:``,a||o?`url:${a||o}`:``,s?`loadWorker:${t=s,(n=xn.get(t))||(n=Sn++,xn.set(t,n)),n}`:``,`type:${c||`classic`}`].filter(Boolean).join(`|`)}(e),c=this.workerPools.get(s);return c||((c=new yn({name:t,source:n,url:r,getUrl:i,loadWorker:a,workerType:o})).setProps(this._getWorkerPoolProps()),this.workerPools.set(s,c)),c}_getWorkerPoolProps(){return{maxQueuedJobs:this.props.maxQueuedJobs,maxPendingAdmissions:this.props.maxPendingAdmissions,priorityAgingMs:this.props.priorityAgingMs,onMetrics:this.props.onMetrics,performanceMarks:this.props.performanceMarks,maxQueuedBytes:this.props.maxQueuedBytes,maxInFlightBytes:this.props.maxInFlightBytes,maxConcurrency:this.props.maxConcurrency,maxMobileConcurrency:this.props.maxMobileConcurrency,reuseWorkers:this.props.reuseWorkers,onDebug:this.props.onDebug}}},wn=class{constructor(){this._values=[],this._settlers=[],this._closed=!1}[Symbol.asyncIterator](){return this}push(e){return this.enqueue(e)}enqueue(e){if(this._closed)throw Error(`Closed`);if(this._settlers.length>0){if(this._values.length>0)throw Error(`Illegal internal state`);let t=this._settlers.shift();e instanceof Error?t.reject(e):t.resolve({value:e})}else this._values.push(e)}close(){for(;this._settlers.length>0;)this._settlers.shift().resolve({done:!0});this._closed=!0}next(){if(this._values.length>0){let e=this._values.shift();return e instanceof Error?Promise.reject(e):Promise.resolve({done:!1,value:e})}if(this._closed){if(this._settlers.length>0)throw Error(`Illegal internal state`);return Promise.resolve({done:!0,value:void 0})}return new Promise((e,t)=>{this._settlers.push({resolve:e,reject:t})})}},Tn=new Set;function En(e){let t=e.version===nn?``:` (worker-utils@${nn})`;return`${e.name}@${e.version}${t}`}function er(e,t={}){let n=on?e.workerFile||`${e.id}-worker.js`:e.workerNode||`${e.id}-worker-node.js`,r=tr(e,t),i=t._workerType||t?.core?._workerType;if(!r&&i===`test`){if(on)r=`modules/${e.module}/dist/${n}`;else{let t=e.module===`tasks`&&e.workerNode?.startsWith(`worker-utils/`)?`worker-utils/workers`:`workers`,n=e.workerSourceNode||`${t}/${e.id}-worker-node.ts`;r=`modules/${e.module}/src/${n}`}}return r||null}function tr(e,t={}){return(t[e.id]||{}).workerUrl||(e.id===`compression`?t.workerUrl:null)||null}function nr(e,t={}){let n=er(e,t),r=typeof e.worker==`string`?e.worker:null,i=n||r||rr(e,!0);return rn(i),i}function rr(e,t=!1){let n=on?e.workerFile||`${e.id}-worker.js`:e.workerNode||`${e.id}-worker-node.js`,r=e.version;r===`latest`&&(r=tn);let i=r?`@${r}`:``,a=`https://unpkg.com/${e.packageName||`@loaders.gl/${e.module}`}${i}/dist/${n}`;return t&&function(e,t){if(e.version!==`latest`)return;let n=`${e.module}:${e.id}`;Tn.has(n)||(Tn.add(n),console.warn(`loaders.gl: ${e.name} loader worker version is "latest" because __VERSION__ was not injected. Fetching ${t} from CDN.`))}(e,a),a}function ir(){let e=typeof globalThis.crossOriginIsolated==`boolean`?globalThis.crossOriginIsolated:void 0,t={workers:vn.isSupported(),sharedMemory:!1,crossOriginIsolated:e};if(on&&e!==!0)t.sharedMemoryUnavailableReason=`cross-origin-isolation`;else if(typeof SharedArrayBuffer>`u`||typeof Atomics>`u`||typeof structuredClone!=`function`)t.sharedMemoryUnavailableReason=`unsupported`;else try{let e=new SharedArrayBuffer(4),n=structuredClone(e);Atomics.store(new Int32Array(e),0,17),t.sharedMemory=Atomics.load(new Int32Array(n),0)===17,t.sharedMemory||(t.sharedMemoryUnavailableReason=`blocked`)}catch{t.sharedMemoryUnavailableReason=`blocked`}return t}var ar=class{constructor(e){if(typeof SharedArrayBuffer>`u`||!(e instanceof SharedArrayBuffer)||e.byteLength!==16)throw Error(`Expected a 16-byte shared worker control buffer`);this.buffer=e,this.values=new Int32Array(e)}get snapshot(){return{cancelled:Atomics.load(this.values,0)!==0,completed:Atomics.load(this.values,1),total:Atomics.load(this.values,2),revision:Atomics.load(this.values,3)}}cancel(){Atomics.store(this.values,0,1),Atomics.add(this.values,3,1),Atomics.notify(this.values,0)}throwIfCancelled(){if(Atomics.load(this.values,0)!==0){let e=Error(`Shared worker task was cancelled`);throw e.name=`AbortError`,e}}setProgress(e,t=-1){if(!Number.isInteger(e)||e<0||e>0x7fffffff||!Number.isInteger(t)||t<-1||t>0x7fffffff)throw RangeError(`Shared progress requires nonnegative int32 counts (or total -1)`);Atomics.store(this.values,1,e),Atomics.store(this.values,2,t),Atomics.add(this.values,3,1)}};function or(e){if(e.sharedState===void 0&&e.cancellationMode===`cooperative`){let t=function(){if(!ir().sharedMemory)return null;let e=new ar(new SharedArrayBuffer(16));return e.setProgress(0),e}();return t?{...e,sharedState:t.buffer}:e}if(e.sharedState){if(!ir().sharedMemory)throw Error(`Shared worker memory is unavailable`);new ar(e.sharedState).throwIfCancelled()}return e}function sr(e){let t=new Set,n=0;function r(e){if(e&&typeof e==`object`&&!t.has(e)){if(t.add(e),ArrayBuffer.isView(e))r(e.buffer);else if(e instanceof ArrayBuffer||typeof SharedArrayBuffer<`u`&&e instanceof SharedArrayBuffer)n+=e.byteLength;else if(e instanceof Map)for(let[t,n]of e)r(t),r(n);else if(e instanceof Set)for(let t of e)r(t);else for(let t of Object.keys(e))r(e[t])}}return r(e),n}function cr(e){if(e!==void 0&&e!==`copy`&&e!==`transfer`)throw Error(`Invalid worker output ownership`)}async function lr(e,t,n={},r={},i={}){if(cr(n.outputOwnership),n.inputOwnership!==void 0&&![`copy`,`transfer`,`share`].includes(n.inputOwnership))throw Error(`Invalid worker input ownership`);n=or(n),fr(n.signal),yr(n,[t,vr(n),i]);let a=En(e),o=n.workerPool??Cn.getWorkerFarm(n).getWorkerPool(hr(e,n,a)),s=n.jobName||e.name,c=await o.startJob(s,gr.bind(null,r,n),void 0,n.signal,{inputBytes:sr([t,br(n),i]),priority:n.priority,admission:n.admission,sharedState:n.sharedState?new ar(n.sharedState):void 0,cancellationMode:n.cancellationMode,cancellationTimeout:n.cancellationTimeout});try{n.signal?.aborted&&!c.isCancelled&&c.abort(pr(n.signal));let e=gn(vr(n)),r=gn(i);return c.isRunning&&c.postMessage(`process`,{input:t,options:e,context:r},n.inputOwnership===`copy`||n.inputOwnership===`share`?[]:void 0),(await c.result).result}catch(e){throw c.isCancelled||c.abort(e),e}}function ur(e,t,n={},r={},i={}){if(cr(n.outputOwnership),n.inputOwnership!==void 0&&![`copy`,`transfer`,`share`].includes(n.inputOwnership))throw Error(`Invalid worker input ownership`);return dr(e,t,n,r,i)}async function*dr(e,t,n,r,i){n=or(n),fr(n.signal);let a=En(e),o=n.workerPool??Cn.getWorkerFarm(n).getWorkerPool(hr(e,n,a));yr(n,[vr(n),i]);let s=sr([br(n),i]),c=n.inputBytes??s;if(o.requiresInputBytes&&n.inputBytes===void 0)throw Error(`Byte-bounded batch sessions require inputBytes`);if(!Number.isSafeInteger(c)||c<s)throw RangeError(`Batch inputBytes must cover options and context buffers`);let l=new wn,u=function(e){return Symbol.asyncIterator in e?e[Symbol.asyncIterator]():(async function*(){yield*e})()}(t),d=!1,f=!1,p=!1,m=Promise.resolve(),h=Error(`Worker batch job failed`),g=()=>{!f&&!p&&(p=!0,function(e){try{Promise.resolve(e.return?.()).catch(()=>void 0)}catch{}}(u))},_=()=>{d||(d=!0,l.close())},v=e=>{d||(d=!0,l.enqueue(h),l.close())},y=await o.startJob(n.jobName||e.name,(e,t,i)=>{if(!(e.isCancelled&&t!==`done`&&t!==`error`))switch(t){case`progress`:_r(e,n,i);break;case`input-request`:m=m.then(async()=>{if(!e.isRunning)return;let t=await u.next();if(e.isRunning){if(t.done)f=!0,e.postMessage(`input-done`,{});else{if(yr(n,t.value),n.inputBytes!==void 0&&sr(t.value)+s>c)throw RangeError(`Worker batch exceeds reserved inputBytes`);e.postMessage(`input-batch`,{input:t.value},n.inputOwnership===`copy`||n.inputOwnership===`share`?[]:void 0)}}}).catch(t=>{e.isCancelled||e.abort(t)});break;case`output-batch`:l.push(i.result);break;case`done`:e.done(i),_();break;case`error`:{let t=Error(i.error||`Worker batch processing failed`);t.name=i.errorName||`Error`,e.error(t),v(t);break}case`process`:gr(r,n,e,t,i);break;default:{let n=Error(`Unexpected worker batch message: ${t}`);e.error(n),v(n)}}},void 0,n.signal,{inputBytes:c,priority:n.priority,admission:n.admission,sharedState:n.sharedState?new ar(n.sharedState):void 0,cancellationMode:n.cancellationMode,cancellationTimeout:n.cancellationTimeout}).catch(e=>{throw g(),e});y.result.catch(e=>{v(e),g()});try{let e=vr(n);y.isRunning&&y.postMessage(`process-in-batches`,{options:gn(e),context:gn(i)},n.inputOwnership===`copy`||n.inputOwnership===`share`?[]:void 0);try{for await(let e of l)yield e,y.isRunning&&y.postMessage(`output-ack`,{})}catch(e){throw e===h&&await y.result,e}await y.result}finally{y.isRunning&&!y.isCancelled&&y.abort(mr(`Worker batch iterator was closed`)),g()}}function fr(e){if(e?.aborted)throw pr(e)}function pr(e){return e?e.reason:mr(`Worker job was aborted`)}function mr(e){let t=Error(e);return t.name=`AbortError`,t}function hr(e,t,n){if(t.source)return{name:n,source:t.source,workerType:t.workerType};let r=er(e,t);return r?{name:n,url:r,workerType:t.workerType}:on&&e.loadWorker?{name:n,workerType:t.workerType,loadWorker:e.loadWorker,getUrl:()=>nr(e,t),urlKey:rr(e)}:{name:n,url:nr(e,t),workerType:t.workerType}}async function gr(e,t,n,r,i){if(!(n.isCancelled&&r!==`done`&&r!==`error`))switch(r){case`progress`:_r(n,t,i);break;case`done`:n.done(i);break;case`error`:let a=Error(i.error);a.name=i.errorName||`Error`,n.error(a);break;case`process`:let{id:o,input:s,options:c}=i;try{if(!e.process){n.postMessage(`error`,{id:o,error:`Worker not set up to process on main thread`});return}let r=await e.process(s,{...c,signal:t.signal,onProgress:t.onProgress},void 0,i.context||{});n.postMessage(`done`,{id:o,result:r})}catch(e){let t=e instanceof Error?e.message:`unknown error`;n.postMessage(`error`,{id:o,error:t})}break;default:console.warn(`process-on-worker: unknown message ${r}`)}}function _r(e,t,n){if(e.isRunning&&!e.isCancelled&&n.progress)try{t.onProgress?.(n.progress)}catch(t){e.abort(t)}}function vr(e){let{signal:t,onProgress:n,onMetrics:r,workerPool:i,admission:a,workerType:o,...s}=e;return s}function yr(e,t){if(e.inputOwnership===`share`&&mn(t).length)throw Error(`Share ownership requires SharedArrayBuffer storage; ordinary transferables are not allowed`)}function br(e){let{sharedState:t,...n}=vr(e);return n}var xr=new WeakMap,Sr=new WeakSet,Cr=class extends Error{},wr=class{constructor(e){this.options=e,this.nextId=1,this.pending=new Map,this.incoming=new Map}request(e,t,n,r=[]){if(this.failure)return Promise.reject(this.failure.reason);if(n?.aborted)return Promise.reject(n.reason);let i=this.nextId++;return new Promise((a,o)=>{let s=()=>{let e=this.pending.get(i);e&&(this.pending.delete(i),e.cleanup(),o(n?.reason),this.send({source:`math.gl/tasks`,kind:`cancel`,id:i}))};this.pending.set(i,{resolve:a,reject:o,cleanup:()=>n?.removeEventListener(`abort`,s)}),n?.addEventListener(`abort`,s,{once:!0}),this.send({source:`math.gl/tasks`,kind:`request`,id:i,operation:e,value:t},r)})}emit(e,t,n=[]){if(this.failure)throw this.failure.reason;this.send({source:`math.gl/tasks`,kind:`event`,id:0,operation:e,value:t},n)}receive(e){if(!(this.failure||e?.source!==`math.gl/tasks`)){if(e.kind===`failure`){let t=Error(e.error?.message??`Task channel failed`);this.close(t),this.options.onFailure?.(t)}else if(e.kind===`result`||e.kind===`error`){let t=this.pending.get(e.id);if(!t)return;if(this.pending.delete(e.id),t.cleanup(),e.kind===`result`)t.resolve(e.value);else{let n=new Cr(e.error?.message??`Task request failed`);n.name=e.error?.name??`Error`,t.reject(n)}}else if(e.kind===`cancel`)this.incoming.get(e.id)?.abort(new DOMException(`Task request cancelled`,`AbortError`));else if(e.kind===`event`)try{this.options.handleEvent?.(e.operation,e.value)}catch(e){this.fail(e)}else if(e.kind===`request`){if(this.incoming.has(e.id)){this.fail(Error(`Duplicate task request identifier`));return}let t=new AbortController;this.incoming.set(e.id,t),Promise.resolve().then(()=>(t.signal.throwIfAborted(),this.options.handleRequest(e.operation,e.value,t.signal))).then(n=>{!t.signal.aborted&&!this.failure&&this.send({source:`math.gl/tasks`,kind:`result`,id:e.id,value:n},this.options.getResultTransferList?.(n,e.value))}).catch(n=>{!t.signal.aborted&&!this.failure&&this.send({source:`math.gl/tasks`,kind:`error`,id:e.id,error:{name:n instanceof Error?n.name:`Error`,message:n instanceof Error?n.message:String(n)}})}).finally(()=>this.incoming.delete(e.id))}}}close(e=Error(`Task channel closed`)){if(!this.failure){this.failure={reason:e};for(let t of this.pending.values())t.cleanup(),t.reject(e);this.pending.clear();for(let t of this.incoming.values())t.abort(e);this.incoming.clear()}}send(e,t=[]){if(!this.failure)try{this.options.send(e,t)}catch(e){this.fail(e)}}fail(e){if(!this.failure){this.close(e);try{this.options.send({source:`math.gl/tasks`,kind:`failure`,id:0,error:{name:e instanceof Error?e.name:`Error`,message:e instanceof Error?e.message:String(e)}},[])}catch{}this.options.onFailure?.(e)}}};function Tr(e){if(!e||typeof e!=`object`||Object.getPrototypeOf(e)!==Object.prototype)throw TypeError(`Task payloads must be plain objects with named fields`)}function Er(e,t=`copy`){if(Tr(e),![`copy`,`transfer`,`share`].includes(t))throw TypeError(`Invalid input ownership`);let n=mn(e);if(t===`share`&&n.length)throw TypeError(`Share requires shared storage`);return structuredClone(e,{transfer:t===`transfer`?n:[]})}function ei(e,t={}){let n=t.signal??new AbortController().signal;return{state:e,signal:n,requestHost:async(e,r,i)=>{if(n.throwIfAborted(),!t.requestHost)throw Error(`No host request handler configured`);return t.requestHost(e,r,i)},emitHost:(e,r)=>{n.throwIfAborted(),t.emitHost?.(e,r)},throwIfAborted:()=>{n.throwIfAborted(),t.throwIfAborted?.()},reportProgress:e=>t.reportProgress?.({...e,phase:e.phase??`process`,unit:e.unit??`items`})}}var ti=class{constructor(e){this.task=e,this.initialized=!1}async initialize(e,t={}){if(this.initialized)throw Error(`Task is already initialized`);return Tr(e),await function(e,t){if(!e.preload)return Promise.resolve();let n=xr.get(e);return n||(n=Promise.resolve().then(()=>e.preload()).then(()=>{Sr.add(e)}),xr.set(e,n),n.catch(()=>xr.delete(e))),function(e,t){return t?new Promise((n,r)=>{let i=()=>{t.removeEventListener(`abort`,i),r(t.reason)};t.addEventListener(`abort`,i,{once:!0}),t.aborted&&i(),e.then(e=>{t.removeEventListener(`abort`,i),n(e)},e=>{t.removeEventListener(`abort`,i),r(e)})}):e}(n,t)}(this.task,t.signal),t.signal?.throwIfAborted(),this.state=await this.task.initialize?.(e,ei(void 0,t)),this.initialized=!0,{}}async destroy(){if(this.initialized){this.initialized=!1;let e=this.state;this.state=void 0,this.task.initialize&&await this.task.destroy?.(e)}return{}}async process(e,t,n={}){if(!this.initialized)throw Error(`Task is not initialized`);if(!this.task.process)throw Error(`Task has no atomic processor`);Tr(e);let r=await this.task.process(e,t,ei(this.state,n));return Tr(r),r}async*stream(e,t,n={}){if(!this.initialized)throw Error(`Task is not initialized`);if(!this.task.processInBatches)throw Error(`Task has no streaming processor`);for await(let r of this.task.processInBatches(e,t,ei(this.state,n)))Tr(r),yield r}};function ni(e){return{signal:e.signal,reportProgress:t=>e.onProgress?.(t)}}function ri(e,t,n={}){if(e.preload&&!Sr.has(e))throw Error(`Preload task on the main thread before runTaskSync`);if(`execution`in n)throw TypeError(`runTaskSync always runs on the calling thread`);if(!e.process)throw TypeError(`Task has no atomic processor`);for(let t of[e.initialize,e.process,e.destroy])if(t&&Object.prototype.toString.call(t)===`[object AsyncFunction]`)throw TypeError(`runTaskSync requires synchronous lifecycle hooks`);if(n.outputOwnership&&![`copy`,`transfer`].includes(n.outputOwnership))throw TypeError(`Invalid output ownership`);let r=ei(void 0,ni(n));r.throwIfAborted();let i=n.options??{};if(n.inputOwnership===`transfer`){let e=new Set(mn(i));if(mn(t).some(t=>e.has(t)))throw Error(`Transferred input aliases reusable options; use inputOwnership: copy`)}let a=Er(i),o=Er(n.initialization??{},n.initializationOwnership),s=!1,c,l=!1,u;try{let i=e.initialize?.(o,r);if(ii(i))throw Promise.resolve(i).then(t=>e.destroy?.(t)).catch(()=>{}),TypeError(`runTaskSync initialize returned a promise`);r.state=i,s=!0,r.throwIfAborted();let c=Er(t,n.inputOwnership),l=e.process(c,a,r);if(ii(l))throw s=!1,Promise.resolve(l).catch(()=>{}).then(()=>{if(e.initialize)return e.destroy?.(r.state)}).catch(()=>{}),TypeError(`runTaskSync process returned a promise`);Tr(l),r.throwIfAborted(),u=Er(l,n.outputOwnership??`transfer`)}catch(e){l=!0,c=e}finally{if(s&&e.initialize)try{let t=e.destroy?.(r.state);if(ii(t))throw Promise.resolve(t).catch(()=>{}),TypeError(`runTaskSync destroy returned a promise`)}catch(e){throw l?AggregateError([c,e],`Task processing and destruction failed`):e}}if(l)throw c;return u}function ii(e){return!(!e||typeof e!=`object`&&typeof e!=`function`||typeof e.then!=`function`)}var ai=class{constructor(e){if(this.maxConcurrency=e,this.pending=[],this.active=0,this.exclusive=!1,this.closed=!1,this.idleWaiters=new Set,!Number.isSafeInteger(e)||e<1)throw RangeError(`maxConcurrency must be a positive safe integer`)}run(e,t,n){return this.closed?Promise.reject(Error(`Task operation queue is closed`)):e!==`parallel`&&e!==`exclusive`?Promise.reject(TypeError(`Invalid operation mode`)):n?.aborted?Promise.reject(n.reason):new Promise((r,i)=>{let a=()=>{let e=this.pending.indexOf(o);e>=0&&(this.pending.splice(e,1),o.cancel(n?.reason),this.pump())},o={mode:e,cancel:e=>{n?.removeEventListener(`abort`,a),i(e)},start:()=>{n?.removeEventListener(`abort`,a),this.active++,e===`exclusive`&&(this.exclusive=!0),Promise.resolve().then(()=>(n?.throwIfAborted(),t())).then(r,i).finally(()=>{this.active--,e===`exclusive`&&(this.exclusive=!1),this.pump()})}};this.pending.push(o),n?.addEventListener(`abort`,a,{once:!0}),n?.aborted?a():this.pump()})}cancelPending(e){this.closed=!0;for(let t of this.pending.splice(0))t.cancel(e);this.pump()}close(){return this.closed=!0,this.whenIdle()}whenIdle(){return!this.active&&!this.pending.length?Promise.resolve():new Promise(e=>this.idleWaiters.add(e))}pump(){for(;!this.exclusive&&this.pending.length&&this.active<this.maxConcurrency;){let e=this.pending[0];if(e.mode===`exclusive`&&this.active||(this.pending.shift(),e.start(),e.mode===`exclusive`))break}if(!this.active&&!this.pending.length){for(let e of this.idleWaiters)e();this.idleWaiters.clear()}}},oi=class{constructor(e,t,n){this.thread=new vn({name:e,url:t.url?.toString(),loadWorker:t.create,workerType:`module`}),this.channel=new wr({...n,send:(e,t)=>this.thread.postMessage({source:`loaders.gl/tasks`,type:`task-channel`,payload:e},t)}),this.thread.onMessage=e=>{e?.type===`task-channel`&&this.channel.receive(e.payload)},this.thread.onError=e=>{this.channel.close(e),n.onFailure?.(e)}}async destroy(e){this.channel.close(e),await this.thread.destroy()}},si=class{constructor(e,t,n,r){this.task=e,this.release=t,this.initializationControls=n,this.lease=r,this.nextProgressId=1,this.progressCallbacks=new Map,this.callbackFailures=new Map,this.closed=!1,this.finalized=!1,this.streams=new Set,this.invalid=!1,this.controller=new AbortController;let i=n;this.runtime=new ti(e);let a=i.operationConcurrency??1,o=e.concurrency?.maxConcurrency??1;if(!Number.isSafeInteger(o)||o<1||!Number.isSafeInteger(a)||a<1||a>o)throw RangeError(`Task concurrency must be between 1 and the task maximum`);this.operationQueue=new ai(a),this.concurrent=a>1;let s=i.execution??`auto`;if(![`auto`,`main-thread`,`worker`].includes(s))throw TypeError(`Invalid execution mode`);if(s===`worker`&&!e.worker)throw Error(`Task has no worker`);if(s!==`main-thread`&&e.worker){let t=e.worker;if(!!t.url==!!t.create)throw Error(`Supply exactly one worker URL or factory`);if(this.concurrent||i.onRequest||i.onEvent){this.workerChannel=new oi(e.id,t,{handleRequest:async(e,t,n)=>{if(e===`task:next-input`){if(!this.channelInputs)throw Error(`No active task stream`);return this.channelInputs.next()}if(!i.onRequest)throw Error(`No host request handler configured`);if(e!==`task:host-request`)throw Error(`Unknown host request`);return i.onRequest(t.operation,t.payload,n)},getResultTransferList:(e,t)=>t.outputOwnership===`transfer`?mn(e):[],handleEvent:(e,t)=>{let{id:n}=t;try{e===`task:progress`?(this.progressCallbacks.get(t.id)??this.streamProgress)?.(t.progress):e===`task:host-event`&&i.onEvent?.(t.operation,t.payload)}catch(e){!this.progressCallbacks.has(n)&&this.streamProgressId!==n||this.callbackFailures.has(n)||this.callbackFailures.set(n,{reason:e})}},onFailure:e=>{this.invalid=!0,this.operationQueue.cancelPending(e),this.controller.abort(e)}});return}this.pool=r?.take()??new yn({name:e.id,url:t.url?.toString(),loadWorker:t.create,workerType:`module`,maxConcurrency:1,maxMobileConcurrency:1}),this.descriptor={id:e.id,name:e.id,module:`tasks`,version:`prototype`,options:{},worker:t.url?.toString()??!0,loadWorker:t.create,workerInBatches:t.capabilities.streaming}}}async initialize(e,t){try{Tr(e),await this.enqueue(()=>this.invoke(`initialize`,e,{},t))}catch(e){throw await this.terminate(e),e}}runTask(e,...t){if(this.invalid)return Promise.reject(Error(`Initialized task is invalid; initialize a new instance`));if(this.closed)return Promise.reject(Error(`Initialized task is closed`));let n=t[0]?.timeout;if(n!==void 0&&(!Number.isSafeInteger(n)||n<0||n>0xffffffff))return Promise.reject(RangeError(`Invalid task timeout`));let r=n===void 0?void 0:AbortSignal.timeout(n),i=r&&t[0]?.signal?AbortSignal.any([r,t[0].signal]):r??t[0]?.signal,a={...t[0],signal:i},o=this.task.concurrency?.getSchedulingMode?.(e)??`exclusive`;return this.operationQueue.run(o,async()=>{i?.throwIfAborted(),this.checkCapability(`atomic`);let n=()=>{this.concurrent&&(this.invalid=!0,this.operationQueue.cancelPending(i?.reason),this.controller.abort(i?.reason))};i?.addEventListener(`abort`,n,{once:!0});try{return await this.invoke(`process`,e,t[0]?.options??{},a)}finally{i?.removeEventListener(`abort`,n)}},i)}runTasks(e,...t){return this.serialStream(async function*(n){n.checkCapability(`atomic`);for await(let r of ui(e,n.controls(t[0]).signal))yield await n.invoke(`process`,r,t[0]?.options??{},t[0])},t[0]?.signal)}runTaskInBatches(e,...t){return this.serialStream(async function*(n){n.checkCapability(`streaming`);let r=n.controls(t[0]),i=Er(t[0]?.options??{});async function*a(){for await(let n of ui(e,r.signal))r.signal?.throwIfAborted(),di(n,t[0]?.options??{},r.inputOwnership),yield Er(n,r.inputOwnership)}let o=!1;try{if(n.workerChannel){n.channelInputs=a()[Symbol.asyncIterator](),n.streamProgress=r.onProgress;try{for(await n.invoke(`stream-open`,{},i,r);;){let e=await n.invoke(`stream-next`,{},{},r);if(e.done)break;yield e.value}}finally{try{n.invalid||await n.invoke(`stream-close`,{},{},r)}finally{await n.channelInputs.return?.(),n.channelInputs=void 0,n.streamProgress=void 0,n.streamProgressId!==void 0&&n.callbackFailures.delete(n.streamProgressId),n.streamProgressId=void 0}}}else if(n.pool)await n.invoke(`stream-options`,{},i,r),yield*ur(n.descriptor,a(),{...n.workerOptions(r),inputOwnership:`transfer`,workerInBatches:!0});else for await(let e of n.runtime.stream(a(),i,n.runtimeContext(r)))r.signal?.throwIfAborted(),yield Er(e,r.outputOwnership??`transfer`);o=!0}catch(e){throw n.workerChannel&&(n.invalid=!0,n.operationQueue.cancelPending(e),n.controller.abort(e),await n.workerChannel.destroy(e)),n.pool&&(n.invalid=!0,await n.pool.destroy(e)),e}finally{if(n.pool&&!o&&(n.invalid=!0),n.workerChannel&&!o&&!n.invalid){let e=Error(`Worker stream ended before completion`);n.invalid=!0,n.operationQueue.cancelPending(e),n.controller.abort(e),await n.workerChannel.destroy(e)}}},t[0]?.signal)}get state(){return this.invalid?`invalid`:this.finalized?`closed`:this.closed?`closing`:`ready`}close(){return this.closing||=(this.closed=!0,(async()=>{try{await this.operationQueue.close(),this.invalid?!this.pool&&!this.workerChannel&&await this.runtime.destroy():(await this.invoke(`destroy`,{},{}),this.pool&&this.lease&&!this.invalid&&!this.initializationControls.signal?.aborted&&this.lease.returnPool(this.pool)&&(this.pool=void 0))}finally{try{await this.pool?.destroy(),await this.workerChannel?.destroy()}finally{this.finalized=!0,this.release()}}})()),this.closing}async terminate(e=Error(`Task terminated`)){this.operationQueue.cancelPending(e),this.controller.abort(e),this.workerChannel&&(this.invalid=!0,await this.workerChannel.destroy(e)),this.pool&&(this.invalid=!0,await this.pool.destroy(e)),await Promise.allSettled([...this.streams].map(e=>e())),await this.close()}checkCapability(e){if(this.pool||this.workerChannel?!this.task.worker?.capabilities[e]:!(e===`atomic`?this.task.process:this.task.processInBatches))throw Error(`Task has no ${e} processor for this execution route`)}controls(e={}){if(e.outputOwnership&&![`copy`,`transfer`].includes(e.outputOwnership))throw TypeError(`Invalid output ownership`);return{...e,signal:e.signal?AbortSignal.any([e.signal,this.controller.signal]):this.controller.signal}}workerOptions(e){return{workerPool:this.pool,workerType:`module`,inputOwnership:e.inputOwnership??`copy`,outputOwnership:e.outputOwnership??`transfer`,signal:e.signal,onProgress:e.onProgress,cancellationMode:`terminate`}}async invoke(e,t,n,r={}){if(this.invalid)throw Error(`Initialized task is invalid; initialize a new instance`);let i=e===`destroy`?{}:this.controls(r);i.signal?.throwIfAborted(),Tr(t),di(t,n,i.inputOwnership);let a=Er(n);if(this.workerChannel){let n=this.nextProgressId++,r={input:Er(t,i.inputOwnership),options:a,outputOwnership:i.outputOwnership??`transfer`,progressId:n},o;e===`stream-open`&&(this.streamProgressId=n),this.progressCallbacks.set(n,i.onProgress);try{let t=await this.workerChannel.channel.request(e,r,i.signal,mn(r));if(o=this.callbackFailures.get(n)??(e.startsWith(`stream-`)&&this.streamProgressId!==void 0?this.callbackFailures.get(this.streamProgressId):void 0))throw o.reason;return t}catch(t){throw e===`process`&&!i.signal?.aborted&&(t instanceof Cr||o)||(this.invalid=!0,this.operationQueue.cancelPending(t),this.controller.abort(t),await this.workerChannel.destroy(t)),t}finally{this.progressCallbacks.delete(n),this.streamProgressId!==n&&this.callbackFailures.delete(n)}}if(this.pool)try{return await lr(this.descriptor,{operation:e,input:Er(t,i.inputOwnership),options:a},this.workerOptions({...i,inputOwnership:`transfer`}))}catch(e){throw this.invalid=!0,await this.pool.destroy(e),e}if(e===`destroy`)return this.runtime.destroy();let o=Er(t,i.inputOwnership),s=this.runtimeContext(i);if(e===`initialize`){let e=await this.runtime.initialize(o,s);return i.signal?.throwIfAborted(),e}let c=await this.runtime.process(o,a,s);return i.signal?.throwIfAborted(),Er(c,i.outputOwnership??`transfer`)}runtimeContext(e){return{...ni(e),requestHost:async(t,n,r={})=>{let i=e.signal??this.controller.signal;i.throwIfAborted();let a=this.initializationControls.onRequest;if(!a)throw Error(`No host request handler configured`);let o=await a(t,Er(n,r.inputOwnership),i);return i.throwIfAborted(),structuredClone(o,{transfer:r.outputOwnership===`transfer`?mn(o):[]})},emitHost:(e,t)=>this.initializationControls.onEvent?.(e,structuredClone(t))}}enqueue(e){return this.closed?Promise.reject(Error(`Initialized task is closed`)):this.operationQueue.run(`exclusive`,e)}serialStream(e,t){let n=new AbortController,r=AbortSignal.any([n.signal,this.controller.signal,t].filter(e=>!!e)),i=!1,a=this.acquireStream(e,r,()=>{i=!0}),o=()=>{i||n.abort(Error(`Stream returned before execution`))};return{[Symbol.asyncIterator](){return this},next:()=>a.next(),return:async()=>(o(),a.return(void 0)),throw:async e=>(o(),a.throw(e))}}async*acquireStream(e,t,n){if(this.closed)throw Error(`Initialized task is closed`);let r,i=new Promise(e=>{r=e}),a,o=new Promise(e=>{a=e}),s=this.operationQueue.run(`exclusive`,async()=>{r(),await o},t);if(await Promise.race([i,s]),t.aborted)throw a(),t.reason;n();let c=e(this)[Symbol.asyncIterator](),l,u=()=>l??=(async()=>{try{await c.return?.()}finally{this.streams.delete(u),a()}})();this.streams.add(u);try{for(;;){this.controller.signal.throwIfAborted();let e=await c.next();if(e.done)return;yield e.value}}finally{await u()}}},ci=class{constructor(e={}){if(this.idleWorkers=[],this.active=new Set,this.count=0,this.waiters=[],this.closed=!1,this.initializing=new Set,this.iterations=new Set,this.workerIdleTimeoutMs=e.workerIdleTimeoutMs??0,!Number.isSafeInteger(this.workerIdleTimeoutMs)||this.workerIdleTimeoutMs<0||this.workerIdleTimeoutMs>0x7fffffff)throw RangeError(`Invalid worker idle timeout`);if(this.maxConcurrency=e.maxConcurrency??1,!Number.isSafeInteger(this.maxConcurrency)||this.maxConcurrency<1)throw RangeError(`maxConcurrency must be a positive safe integer`)}runTaskSync(e,t,...n){if(this.closed)throw Error(`Task runner is closed`);if(this.count>=this.maxConcurrency)throw Error(`Task runner has no synchronous capacity`);this.count++;try{return ri(e,t,n[0])}finally{let e=this.waiters.shift();e?e.resolve():this.count--}}initializeTask(e,t,n={}){let r=this.open(e,t,n);return this.initializing.add(r),r.then(()=>this.initializing.delete(r),()=>this.initializing.delete(r)),r}async runTask(e,t,...n){let r=n[0]??{},i=await this.initializeTask(e,r.initialization??{},{...r,inputOwnership:r.initializationOwnership??`copy`});return li(i,()=>i.runTask(t,r))}async*runTasks(e,t,...n){let r=n[0]??{};if(this.closed)throw Error(`Task runner is closed`);if(r.initializationOwnership===`transfer`)throw TypeError(`runTasks initialization is a reusable template; use copy or share`);let i=r.concurrency??1;if(!Number.isSafeInteger(i)||i<1||i>this.maxConcurrency)throw RangeError(`concurrency must be between 1 and maxConcurrency`);let a=[],o=new Set,s=[],c=new AbortController;this.iterations.add(c);let l=r.signal?AbortSignal.any([r.signal,c.signal]):c.signal,u=ui(t,l)[Symbol.asyncIterator](),d=!1,f;try{for(;!d||s.length;){l.throwIfAborted(),!d&&!f&&s.length<i&&(f=u.next().then(e=>({kind:`input`,next:e})));let t=await Promise.race([...s.length?[s[0]]:[],...f?[f]:[]]);if(t.kind===`result`){if(s.shift(),o.delete(t.handle),t.failed)throw t.error;yield t.value;continue}if(f=void 0,t.next.done){d=!0;continue}let n=a.find(e=>!o.has(e));if(!n&&(a.length===0||this.count<this.maxConcurrency)&&(n=await this.initializeTask(e,Er(r.initialization??{},r.initializationOwnership),{...r,signal:l,inputOwnership:r.initializationOwnership??`copy`}),a.push(n)),!n){let e=await s.shift();if(o.delete(e.handle),e.failed)throw e.error;yield e.value,n=e.handle}o.add(n);let c=n;s.push(n.runTask(t.next.value,{...r,signal:l}).then(e=>({kind:`result`,handle:c,value:e}),e=>({kind:`result`,handle:c,failed:!0,error:e})))}}finally{this.iterations.delete(c),c.abort(Error(`Task iteration closed`));try{f&&await f.catch(()=>{}),d||await u.return?.()}finally{await Promise.all(s),await Promise.all(a.map(e=>e.close()))}}}async*runTaskInBatches(e,t,...n){let r=n[0]??{},i=await this.initializeTask(e,r.initialization??{},{...r,inputOwnership:r.initializationOwnership??`copy`});try{yield*i.runTaskInBatches(t,r)}finally{await i.close()}}close(){if(!this.closing){this.closed=!0;for(let e of this.waiters.splice(0))e.reject(Error(`Task runner is closed`));this.closing=(async()=>{let e=await Promise.allSettled(this.idleWorkers.splice(0).map(e=>(clearTimeout(e.timer),e.pool.destroy())));await Promise.allSettled(this.initializing);let t=await Promise.allSettled([...this.active].map(e=>e.close())),n=[...e,...t].find(e=>e.status===`rejected`);if(n?.status===`rejected`)throw n.reason})()}return this.closing}async terminate(e=Error(`Task runner terminated`)){for(let t of this.iterations)t.abort(e);let t=this.close();await Promise.allSettled([...this.active].map(t=>t.terminate(e))),await t}takeIdle(e){return clearTimeout(e.timer),this.idleWorkers.splice(this.idleWorkers.indexOf(e),1),e.pool}leaseWorker(e,t){let n=e.worker,r=this.workerIdleTimeoutMs&&n?.reuseVersion&&n.url&&t.execution!==`main-thread`&&!t.onRequest&&!t.onEvent&&(t.operationConcurrency??1)===1?JSON.stringify([e.id,n.url.toString(),n.reuseVersion]):null,i=this.idleWorkers.find(e=>e.key===r);if(!i&&this.idleWorkers.length+this.count>this.maxConcurrency&&this.takeIdle(this.idleWorkers[0]).destroy(),r)return{take:()=>i&&this.takeIdle(i),returnPool:e=>{if(this.closed)return!1;let t={key:r,pool:e,timer:setTimeout(()=>{this.takeIdle(t).destroy()},this.workerIdleTimeoutMs)};return t.timer.unref?.(),this.idleWorkers.push(t),!0}}}async open(e,t,n){if(this.closed)throw Error(`Task runner is closed`);n.signal?.throwIfAborted(),this.count>=this.maxConcurrency?await new Promise((e,t)=>{let r={resolve:()=>{a(),e()},reject:e=>{a(),t(e)}},i=()=>{this.waiters=this.waiters.filter(e=>e!==r),r.reject(n.signal?.reason)},a=()=>n.signal?.removeEventListener(`abort`,i);this.waiters.push(r),n.signal?.addEventListener(`abort`,i,{once:!0}),n.signal?.aborted&&i()}):this.count++;let r,i=!1,a=()=>{if(i)return;i=!0,r&&this.active.delete(r);let e=this.waiters.shift();e?e.resolve():this.count--};try{if(this.closed)throw Error(`Task runner is closed`);return r=new si(e,a,n,this.leaseWorker(e,n)),this.active.add(r),await r.initialize(t,n),r}catch(e){throw a(),e}}};async function li(e,t){let n;try{n=await t()}catch(t){try{await e.close()}catch(e){throw AggregateError([t,e],`Task processing and destruction failed`)}throw t}return await e.close(),n}async function*ui(e,t){let n=Symbol.asyncIterator in e?e[Symbol.asyncIterator]():e[Symbol.iterator](),r=!1,i=!1;try{for(;;){let e=await new Promise((e,r)=>{let a=()=>t?.removeEventListener(`abort`,o),o=()=>{a(),r(t?.reason)};if(t?.addEventListener(`abort`,o,{once:!0}),t?.aborted)o();else try{i=!0,Promise.resolve(n.next()).then(t=>{i=!1,a(),e(t)},e=>{i=!1,a(),r(e)})}catch(e){i=!1,a(),r(e)}});if(e.done){r=!0;return}yield e.value}}finally{if(!r){if(i)try{Promise.resolve(n.return?.()).catch(()=>{})}catch{}else await n.return?.()}}}function di(e,t,n){if(n===`transfer`){let n=new Set(mn(t));if(mn(e).some(e=>n.has(e)))throw Error(`Transferred input aliases reusable options; use inputOwnership: copy`)}}var fi=new Set;function pi(e,t={}){let n=Tt?e.workerFile||`${e.id}-worker.js`:e.workerNode||`${e.id}-worker-node.js`,r=mi(e,t),i=t._workerType||t?.core?._workerType;if(!r&&i===`test`){if(Tt)r=`modules/${e.module}/dist/${n}`;else{let t=e.module===`core`&&e.workerNode?.startsWith(`worker-utils/`)?`worker-utils/workers`:`workers`,n=e.workerSourceNode||`${t}/${e.id}-worker-node.ts`;r=`modules/${e.module}/src/${n}`}}return r||null}function mi(e,t={}){return(t[e.id]||{}).workerUrl||(e.id===`compression`?t.workerUrl:null)||null}function hi(e,t={}){let n=pi(e,t),r=typeof e.worker==`string`?e.worker:null,i=n||r||gi(e,!0);return Ct(i),i}function gi(e,t=!1){let n=Tt?e.workerFile||`${e.id}-worker.js`:e.workerNode||`${e.id}-worker-node.js`,r=e.version;r===`latest`&&(r=xt);let i=r?`@${r}`:``,a=`https://unpkg.com/@loaders.gl/${e.module}${i}/dist/${n}`;return t&&function(e,t){if(e.version!==`latest`)return;let n=`${e.module}:${e.id}`;fi.has(n)||(fi.add(n),Ce.warn(`loaders.gl: ${e.name} loader worker version is "latest" because __VERSION__ was not injected. Fetching ${t} from CDN.`)())}(e,a),a}function _i(e,t=!0,n){let r=n||new Set;if(e){if(vi(e))r.add(e);else if(vi(e.buffer))r.add(e.buffer);else if(!ArrayBuffer.isView(e)&&t&&typeof e==`object`)for(let n in e)_i(e[n],t,r)}return n===void 0?Array.from(r):[]}function vi(e){return e?e instanceof ArrayBuffer||typeof MessagePort<`u`&&e instanceof MessagePort||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof OffscreenCanvas<`u`&&e instanceof OffscreenCanvas:!1}function yi(e){if(e===null)return{};let t=Object.assign({},e);return Object.keys(t).forEach(n=>{e[n]!==null&&typeof e[n]==`object`&&!ArrayBuffer.isView(e[n])&&!(e[n]instanceof Array)?t[n]=yi(e[n]):typeof t[n]==`function`||t[n]instanceof RegExp?t[n]={}:t[n]=e[n]}),t}var bi=12e4,xi=new WeakMap,Si=new Set,Ci=new Map;function wi(e,t={}){return!!((Tt?typeof Worker<`u`:t._nodeWorkers)&&t.worker&&(e.worker||e.loadWorker||mi(e,t)))}function Ti(e,t={}){return wi(e,t)?t.workerInBatches===void 0?!(!e.workerInBatches||mi(e,t)):t.workerInBatches:!1}async function Ei(e,t,n={},r={},i={}){let a=new AbortController,o=n.signal?AbortSignal.any([n.signal,a.signal]):a.signal,s=ia(e,{...n,signal:o},r,i);s.catch(()=>{});try{let e=t instanceof Promise?await ea(t,o):t;return(await(await s).handle.runTask({value:e},{...na(n),options:ra(n)})).value}catch(e){throw a.abort(e),e}finally{await(await s.catch(()=>void 0))?.close()}}async function ea(e,t){let n;try{let r=new Promise((e,r)=>{n=()=>r(t.reason),t.addEventListener(`abort`,n,{once:!0}),t.aborted&&n()});return await Promise.race([e,r])}finally{t.removeEventListener(`abort`,n)}}async function*ta(e,t,n={},r={},i={}){let a=function(e,t){let n=Symbol.asyncIterator in e?e[Symbol.asyncIterator]():e[Symbol.iterator](),r=!1;return{[Symbol.asyncIterator](){return this},async next(){if(r)return{done:!0,value:void 0};let e=await n.next();return e.done||r?(r=!0,{done:!0,value:void 0}):{done:!1,value:{value:t?function(e){if(!ArrayBuffer.isView(e)||e.byteLength===e.buffer.byteLength)return e;let t=new Uint8Array(e.buffer,e.byteOffset,e.byteLength).slice();return e instanceof Uint8Array?t:new e.constructor(t.buffer)}(e.value):e.value}}},async return(){return r||(r=!0,await n.return?.()),{done:!0,value:void 0}}}}(t,(n.inputOwnership??`transfer`)===`transfer`),o;try{o=await ia(e,n,r,i);for await(let e of o.handle.runTaskInBatches(a,{...na(n),options:ra(n)}))yield e.value}finally{(a.return?.())?.catch(()=>{}),await o?.close()}}function na(e){return{execution:`worker`,signal:e.signal,inputOwnership:e.inputOwnership??`transfer`,outputOwnership:e.outputOwnership??`transfer`,onProgress:e.onProgress?t=>e.onProgress?.({...t,phase:t.phase??`process`,unit:t.unit??`items`}):void 0}}function ra(e){let{signal:t,onProgress:n,parserOptions:r,...i}=e;return yi(r??i)}async function ia(e,t,n,r){t.signal?.throwIfAborted();let i=function(e,t){if(t.source||t.core?.source)throw Error(`Inline legacy worker source is unsupported; use a TaskRunner worker URL or factory`);let n=!pi(e,t)&&Tt?e.loadWorker:void 0;return{id:`${e.module}:${e.id}`,initialize:e=>e,worker:{...n?{create:()=>n()??function(e){let t=new URL(e,globalThis.document?.baseURI??globalThis.location.href),n=t.href;if(/^https?:$/.test(t.protocol)&&t.origin!==globalThis.location.origin){let e=Ci.get(t.href);e||(e=URL.createObjectURL(new Blob([`import ${JSON.stringify(t.href)};`],{type:`application/javascript`})),Ci.set(t.href,e)),n=e}return new Worker(n,{type:`module`})}(hi(e,t))}:{url:hi(e,t)},...Tt&&!n&&!mi(e,t)&&e.workerReusable&&t.reuseWorkers!==!1&&t.core?.reuseWorkers!==!1?{reuseVersion:e.version}:{},capabilities:{atomic:!0,streaming:!0}}}}(e,t),a=xi.get(e);a||(a={runner:new ci({workerIdleTimeoutMs:bi,maxConcurrency:Et?t.maxMobileConcurrency??1:t.maxConcurrency??3}),requests:0},xi.set(e,a));let o=a,s=n.process?new MessageChannel:void 0,c=new AbortController,l=!1,u=()=>c.abort(t.signal?.reason);t.signal?.addEventListener(`abort`,u,{once:!0});let d=()=>{l=!0,t.signal?.removeEventListener(`abort`,u),c.abort(),s?.port1.close(),s?.port2.close()};s&&(s.port1.onmessage=async({data:e})=>{try{let t=await n.process(e.input,e.options,{signal:c.signal,throwIfAborted:()=>c.signal.throwIfAborted()},e.context);!l&&!c.signal.aborted&&s.port1.postMessage({identifier:e.identifier,value:t},_i(t))}catch(t){if(l||c.signal.aborted)return;s.port1.postMessage({identifier:e.identifier,error:{name:t instanceof Error?t.name:`Error`,message:t instanceof Error?t.message:String(t)}})}},s.port1.start()),clearTimeout(o.expiry),o.requests++,Si.add(o);let f=!1,p=()=>{f||(f=!0,o.requests--,o.requests||(e.workerReusable&&Tt&&Si.has(o)?o.expiry=setTimeout(()=>Si.delete(o),bi):Si.delete(o)))},m;try{m=await o.runner.initializeTask(i,{context:structuredClone(r),...s?{port:s.port2}:{}},{...na(t),inputOwnership:`transfer`})}catch(e){throw p(),d(),e}return{handle:m,async close(){try{d(),await m.close()}finally{p()}}}}function aa(e,t=St){Ct(e,`no worker provided`);let n=e.version;return!(!t||!n)}function oa(e,t){let n=t?.[e.id]?.workerUrl;if(t?.core?.worker===!1||!(e.worker||e.loadWorker||n)||t?.core?.credentials?.some(e=>e.type===`request`||`token`in e&&typeof e.token==`function`)||e.id===`shapefile`&&typeof t?.core?.fetch==`function`)return!1;let r=pa(t),i=r._nodeWorkers;return!Tt&&!i||e.id===`csv`&&(t?.csv?.shape??t?.core?.shape)!==`arrow`?!1:!!wi(e,r)}function sa(e,t,n,r,i=e){if(!oa(e,n))return!1;if(n?.core?.worker!==`auto`||!i.getWorkerEstimate)return!0;try{let e=i.getWorkerEstimate(t,n,r);return e===void 0||!Number.isFinite(e)||e<0||e>1||e>=(n.core?.workerThreshold??.1)}catch{return!0}}async function ca(e,t,n,r,i,a){let o=a||ua(n)||r?.signal,s=await Ei(e,t,{...pa(n,e),signal:o,onProgress:n?.onProgress||r?.reportProgress},{process:async(t,a,o,s)=>{if(!i)throw Error(`Worker not set up to parse on main thread`);let{_loaderIds:c,_loaderIsArray:l,...u}=s||{};return await da(i,t,a,r||s||o?.signal?{...r,...u,signal:o?.signal??r?.signal}:void 0,fa(e,c,l,r,n))}},ha(r));return function(e){return typeof e.deserializeWorkerResult==`function`}(e)?e.deserializeWorkerResult(s,n,r):s}async function*la(e,t,n,r,i,a){let o=a||ua(n)||r?.signal,s=ta(e,t,{...pa(n,e),signal:o,onProgress:n?.onProgress||r?.reportProgress},{process:async(t,a,o,s)=>{if(!i)throw Error(`Worker not set up to parse on main thread`);let{_loaderIds:c,_loaderIsArray:l,...u}=s||{};return await da(i,t,a,r||s||o?.signal?{...r,...u,signal:o?.signal??r?.signal}:void 0,fa(e,c,l,r,n))}},ha(r));for await(let t of s)yield e.deserializeWorkerBatch?e.deserializeWorkerBatch(t,n,r):t}function ua(e){if(e?.signal)return e.signal;let t=e?.parquet?.signal;if(typeof AbortSignal<`u`&&t instanceof AbortSignal)return t}function da(e,t,n,r,i){return!i&&e.length<=2?e(t,n):e(t,i,n,r)}function fa(e,t,n,r,i){if(!t)return;let a=new Map,o=new Set;for(let t of[e,...r?.loaders||[]])c(t);let s=t.map(e=>{let t=a.get(e);if(!t)throw Error(`Worker requested unknown loader "${e}". Declare it in loader.subloaders or pass it in context.loaders.`);return t});return n?s:s[0];function c(e){if(!o.has(e)){o.add(e),a.set(e.id,e);for(let[t,n]of Object.entries(e.subloaders||{})){let e=i?.core?.subloaders?.[t]||n;c(e),a.set(n.id,e)}}}}function pa(e={},t){var n;let r=t?.serializeWorkerOptions?.(e)||e,i={...r,signal:void 0,onProgress:void 0,...r.core?{core:{...r.core,authentications:void 0,log:(n=r.core.log)===null||n instanceof Te?null:void 0}}:{}},a=JSON.parse(JSON.stringify(i,(e,t)=>{if(typeof Headers<`u`&&t instanceof Headers)return Object.fromEntries(t.entries());if(!(typeof AbortSignal<`u`&&t instanceof AbortSignal))return typeof t==`bigint`?null:t}));return ma(i,a),a.core?.worker===`auto`&&(a.core.worker=!0),t&&(a._workerLoaderId=t.id),{...a,...a.core,parserOptions:a}}function ma(e,t){if(t&&typeof t==`object`)for(let n of Object.keys(t)){let r=e?.[n];typeof r==`bigint`?t[n]=r:ma(r,t[n])}}function ha(e){if(!e)return{};let{fetch:t,loaders:n,coreApi:r,signal:i,reportProgress:a,_parse:o,_parseSync:s,_parseInBatches:c,...l}=e;return JSON.parse(JSON.stringify(l))}function ga(...e){return function(e){let t=e.map(e=>e instanceof ArrayBuffer?new Uint8Array(e):e),n=t.reduce((e,t)=>e+t.byteLength,0),r=new Uint8Array(n),i=0;for(let e of t)r.set(e,i),i+=e.byteLength;return r.buffer}(e)}async function _a(e){let t=[];for await(let n of e)t.push(va(n));return ga(...t)}function va(e){if(e instanceof ArrayBuffer)return e;if(ArrayBuffer.isView(e)){let{buffer:t,byteOffset:n,byteLength:r}=e;return ya(t,n,r)}return ya(e)}function ya(e,t=0,n=e.byteLength-t){let r=new Uint8Array(e,t,n),i=new Uint8Array(r.length);return i.set(r),i.buffer}var ba=Symbol(`loaders.gl.authenticated-fetch`),xa=new WeakMap;function Sa(e,t){let n={...e,...t};if(e.headers||t?.headers){let r=new Headers(e.headers);new Headers(t?.headers).forEach((e,t)=>r.set(t,e)),n.headers=r}return n}async function Ca(e,t,n,r){let i=[],a=e.options.signal;for(let o of t){let t=wa(e.url);if(!t||!Ta(o.origins).includes(t))continue;a?.throwIfAborted();let s=await o.authenticate({url:e.url,options:{...e.options,headers:new Headers(e.options.headers)},reason:n,response:r?{status:r.status,headers:new Headers(r.headers)}:void 0});if(!s||typeof s.url!=`string`||!s.options||typeof s.options!=`object`)throw Error(`Authentication callback returned an invalid request.`);e={url:s.url,options:{...s.options,...a?{signal:a}:{}}},i.push(o)}return a?.throwIfAborted(),{...e,credentials:i}}function wa(e){try{let t=new URL(e);return!t.host||t.username||t.password?null:t.origin===`null`?`${t.protocol}//${t.host}`:t.origin}catch{return null}}function Ta(e){if(!e.length)throw Error(`Request authentication requires at least one exact origin.`);return e.map(e=>{let t=wa(e),n;try{n=new URL(e)}catch{throw Error(`Invalid request authentication origin.`)}if(!t||n.pathname&&n.pathname!==`/`||n.search||n.hash)throw Error(`Invalid request authentication origin.`);return t})}async function Ea(e,t,n,r=new Map,i=[]){let a=new URL(e),o=new Headers(t.headers),s=[],c=new Map(i.map(({credential:e,token:t})=>[e,t]));for(let t of n){if(!t.origins.includes(a.origin))continue;let n=r.get(t),i=c.get(t),l=t.type===`query-parameter`&&i!==void 0,u=t.type===`header`&&i!==void 0;if(t.type===`query-parameter`&&a.searchParams.has(t.name)&&!l||t.type===`header`&&o.has(t.name)&&!u)continue;let d=n??i??await to(t.token,{url:e.toString(),reason:`request`});d&&(t.type===`query-parameter`?a.searchParams.set(t.name,d):o.set(t.name,`${t.prefix||``}${d}`),s.push({credential:t,token:d}))}return{url:a.toString(),options:{...t,headers:o},credentials:s}}async function eo(e,t,n){let r=xa.get(e);if(r)return r;let i=e.token,a=Promise.resolve(i({url:t,reason:`refresh`,response:{status:n.status,headers:n.headers}})).finally(()=>xa.delete(e));return xa.set(e,a),a}async function to(e,t){return typeof e==`function`?e(t):e}function no(e){let t=(e.method||`GET`).toUpperCase();return[`GET`,`HEAD`,`OPTIONS`,`PUT`,`DELETE`].includes(t)?!(e.body&&typeof ReadableStream<`u`&&e.body instanceof ReadableStream):!1}var ro=``,io={};function ao(e){let t=e?e.lastIndexOf(`/`):-1;return t>=0?e.substr(t+1):e}function oo(e){let t=e?e.lastIndexOf(`/`):-1;return t>=0?e.substr(0,t):``}function so(e){return e&&typeof e==`object`&&e.isBuffer}function co(e){if(so(e)||e instanceof ArrayBuffer)return e;if(ut(e))return uo(e);if(ArrayBuffer.isView(e)){let t=e.buffer;return e.byteOffset===0&&e.byteLength===e.buffer.byteLength?t:t.slice(e.byteOffset,e.byteOffset+e.byteLength)}if(typeof e==`string`)return new TextEncoder().encode(e).buffer;if(e&&typeof e==`object`&&e._toArrayBuffer)return e._toArrayBuffer();throw Error(`toArrayBuffer`)}function lo(e){if(e instanceof ArrayBuffer)return e;if(ut(e))return uo(e);let{buffer:t,byteOffset:n,byteLength:r}=e;return t instanceof ArrayBuffer&&n===0&&r===t.byteLength?t:uo(t,n,r)}function uo(e,t=0,n=e.byteLength-t){let r=new Uint8Array(e,t,n),i=new Uint8Array(r.length);return i.set(r),i.buffer}function fo(e){return ArrayBuffer.isView(e)?e:new Uint8Array(e)}function po(e){if(!Number.isFinite(e)||e<0)throw RangeError(`core.batchMaxRowsPerSecond must be a finite nonnegative number`)}async function*mo(e,{batchMaxRowsPerSecond:t=0,getRowCount:n,signal:r}){if(po(t),r?.throwIfAborted(),t===0){yield*e;return}let i=0;for await(let a of e){r?.throwIfAborted();let e=n(a);if(e!==void 0&&e>0){let n=i-performance.now();for(;n>0;)await ho(Math.min(Math.ceil(n),2**31-1),r),n=i-performance.now();r?.throwIfAborted(),i=performance.now()+e/t*1e3}yield a,r?.throwIfAborted()}}function ho(e,t){return t?.throwIfAborted(),new Promise((n,r)=>{let i=setTimeout(()=>{t?.removeEventListener(`abort`,a),n()},e);function a(){clearTimeout(i),t?.removeEventListener(`abort`,a),r(t?.reason)}t?.addEventListener(`abort`,a,{once:!0})})}function go(e,t){let n=t?.searchParams;if(!n||Object.keys(n).length===0||/^(?:data|blob):/i.test(e))return e;let r=e.indexOf(`#`),i=r>=0?e.slice(r):``,a=r>=0?e.slice(0,r):e,o=a.indexOf(`?`),s=o>=0?a.slice(0,o):a,c=o>=0?a.slice(o+1):``,l=new URLSearchParams(c),u=new URLSearchParams;for(let[e,t]of Object.entries(n))l.has(e)||u.set(e,String(t));let d=u.toString();return`${s}${o>=0?`?${c}`:``}${d?`${o>=0?`&`:`?`}${d}`:``}${i}`}var _o=class extends Error{constructor(e,t){super(e),this.reason=t.reason,this.url=t.url,this.response=t.response}reason;url;response},vo=/^data:([-\w.]+\/[-\w.+]+)(;|,)/,yo=/^([-\w.]+\/[-\w.+]+)/;function bo(e,t){return e.toLowerCase()===t.toLowerCase()}function xo(e){let t=vo.exec(e);return t?t[1]:``}var So=/\?.*/;function Co(e){return e.replace(So,``)}function wo(e){return gt(e)?e.url:_t(e)?(`name`in e?e.name:``)||``:typeof e==`string`?e:``}function To(e){if(gt(e)){let t=e.headers.get(`content-type`)||``,n=Co(e.url);return function(e){let t=yo.exec(e);return t?t[1]:e}(t)||xo(n)}return _t(e)?e.type||``:typeof e==`string`?xo(e):``}async function Eo(e){var t;if(gt(e))return e;let n={},r=(t=e,gt(t)?t.headers[`content-length`]||-1:_t(t)?t.size:typeof t==`string`?t.length:t instanceof ArrayBuffer||ArrayBuffer.isView(t)?t.byteLength:-1);r>=0&&(n[`content-length`]=String(r));let i=wo(e),a=To(e);a&&(n[`content-type`]=a);let o=await ns(e);o&&(n[`x-first-bytes`]=o),typeof e==`string`&&(e=new TextEncoder().encode(e));let s=new Response(e,{headers:n});return Object.defineProperty(s,"url",{value:i}),s}async function es(e){if(!e.ok)throw await ts(e)}async function ts(e){let t=function(e){if(e.length<50)return e;let t=e.slice(e.length-15);return`${e.substr(0,32)}...${t}`}(e.url),n=`Failed to fetch resource (${e.status}) ${e.statusText}: ${t}`;n=n.length>100?`${n.slice(0,100)}...`:n;let r={reason:e.statusText,url:e.url,response:e};try{let t=e.headers.get(`Content-Type`);r.reason=!e.bodyUsed&&t?.includes(`application/json`)?await e.json():await e.text()}catch{}return new _o(n,r)}async function ns(e){if(typeof e==`string`)return`data:,${e.slice(0,5)}`;if(e instanceof Blob){let t=e.slice(0,5);return await new Promise(e=>{let n=new FileReader;n.onload=t=>e(t?.target?.result),n.readAsDataURL(t)})}return e instanceof ArrayBuffer?`data:base64,${function(e){let t=new Uint8Array(e),n=[];for(let e=0;e<t.length;e+=12288)n.push(btoa(String.fromCharCode(...t.subarray(e,e+12288))));return n.join(``)}(e.slice(0,5))}`:null}async function rs(e,t){if(typeof e==`string`){let n=function(e){for(let t in io)if(e.startsWith(t)){let n=io[t];e=e.replace(t,n)}return!e.startsWith(`http://`)&&!e.startsWith(`https://`)&&(e=`${ro}${e}`),e}(e);return function(e){return!(e.startsWith(`http:`)||e.startsWith(`https:`))&&!e.startsWith(`data:`)}(n)&&globalThis.loaders?.fetchNode?globalThis.loaders?.fetchNode(n,t):await fetch(n,t)}return await Eo(e)}var is={searchParams:void 0,core:{baseUrl:void 0,fetch:null,requestScheduler:void 0,rangeRequestScheduler:void 0,supportsSuffixRangeRequests:void 0,mimeType:void 0,fallbackMimeType:void 0,ignoreRegisteredLoaders:void 0,nothrow:!1,shape:void 0,log:Ce,useLocalLibraries:!1,subloaders:void 0,CDN:`https://unpkg.com/@loaders.gl`,worker:!0,workerThreshold:.1,workerInBatches:void 0,maxConcurrency:3,maxMobileConcurrency:1,reuseWorkers:we,_nodeWorkers:!1,_workerType:``,batchSize:`auto`,batchMaxRowsPerSecond:0,metadata:!1,transforms:[]}},as={baseUri:`core.baseUrl`,baseUrl:`core.baseUrl`,fetch:`core.fetch`,mimeType:`core.mimeType`,fallbackMimeType:`core.fallbackMimeType`,ignoreRegisteredLoaders:`core.ignoreRegisteredLoaders`,nothrow:`core.nothrow`,log:`core.log`,useLocalLibraries:`core.useLocalLibraries`,CDN:`core.CDN`,worker:`core.worker`,workerThreshold:`core.workerThreshold`,workerTransferBufferCopy:`core.workerTransferBufferCopy`,maxConcurrency:`core.maxConcurrency`,maxMobileConcurrency:`core.maxMobileConcurrency`,reuseWorkers:`core.reuseWorkers`,_nodeWorkers:`core._nodeWorkers`,_workerType:`core._workerType`,_worker:`core._workerType`,shape:`core.shape`,batchSize:`core.batchSize`,batchDebounceMs:`(removed; use core.batchMaxRowsPerSecond)`,metadata:`core.metadata`,transforms:`core.transforms`,throws:`nothrow`,dataType:`(no longer used)`,uri:`core.baseUrl`,method:`core.fetch.method`,headers:`core.fetch.headers`,body:`core.fetch.body`,mode:`core.fetch.mode`,credentials:`core.fetch.credentials`,cache:`core.fetch.cache`,redirect:`core.fetch.redirect`,referrer:`core.fetch.referrer`,referrerPolicy:`core.fetch.referrerPolicy`,integrity:`core.fetch.integrity`,keepalive:`core.fetch.keepalive`,signal:`core.fetch.signal`},os=Symbol.for(`apache-arrow/RecordBatch`);function ss(e){let t=Object.keys(e.options||{}).filter(t=>{let n=e.options?.[t];return t!==`core`&&n&&typeof n==`object`&&`shape`in n});return t.includes(e.id)?e.id:t.length===1?t[0]:void 0}async function*cs(e){for await(let t of e){let e=t?.batchType;if(e!==`metadata`&&e!==`partial-result`&&e!==`final-result`){if(us(t))yield t;else if(ls(t))yield*t.batches;else throw Error(`shape: "arrow" requires a native Arrow table or record batch`)}}}function ls(e){return!!(e&&typeof e==`object`&&`schema`in e&&`batches`in e&&Array.isArray(e.batches)&&`numRows`in e&&typeof e.numRows==`number`&&`getChildAt`in e&&typeof e.getChildAt==`function`)}function us(e){return!e||typeof e!=`object`?!1:e[os]===!0||typeof e.numRows==`number`&&Array.isArray(e.schema?.fields)&&Array.isArray(e.data?.children)&&typeof e.get==`function`&&typeof e.getChild==`function`}function ds(){globalThis.loaders=globalThis.loaders||{};let{loaders:e}=globalThis;return e._state||={},e._state}function fs(){var e,t;let n=ds();return n.globalOptions=n.globalOptions||{...is,core:{...is.core}},e=n.globalOptions,t={...e},e.core&&(t.core={...e.core}),t}function ps(e,t,n,r){n||=[],n=Array.isArray(n)?n:[n],function(e,t){hs(e,null,is,as,t);for(let n of t){let r=e&&e[n.id]||{},i=n.options&&n.options[n.id]||{},a=n.deprecatedOptions&&n.deprecatedOptions[n.id]||{};hs(r,n.id,i,a,t)}}(e,n),ms(e);let i=function(e,t,n){let r=e.options||{},i={...r};r.core&&(i.core={...r.core});let a=e.defaultShape&&ss(e);return a&&(i[a]={...r[a],shape:e.defaultShape}),_s(i,fs()),_s(i,t),function(e,t,n){let r=e.core?.shape;if(r===void 0)return;let i=ss(n);if(!i)return;let a=n.options?.[i];if(!lt(a)||!(`shape`in a))return;let o=fs()[i];if(lt(o)&&`shape`in o)return;let s=t[i];if(lt(s)&&`shape`in s)return;let c=e[i];e[i]={...lt(c)?c:{},shape:r}}(i,t,e),i.core?.log===null&&(i.core={...i.core,log:Ee(i)}),function(e,t){t&&e.core?.baseUrl===void 0&&(e.core||={},e.core.baseUrl=oo(Co(t)))}(i,n),i}(t,e,r);return ms(i),i}function ms(e){let t=e.core?.workerThreshold;if(t!==void 0&&(!Number.isFinite(t)||t<0||t>1))throw Error(`core.workerThreshold must be a finite number between 0 and 1`)}function hs(e,t,n,r,i){let a=t||`Top level`,o=t?`${t}.`:``;for(let s in e){let c=!t&&ct(e[s]),l=!t&&[`signal`,`onProgress`].includes(s),u=s===`workerUrl`&&t;if(!(s in n)&&!l&&!u){if(s in r)Ce.level>0&&Ce.warn(`${a} loader option '${o}${s}' no longer supported, use '${r[s]}'`)();else if(!c&&Ce.level>0){let e=gs(s,i);Ce.warn(`${a} loader option '${o}${s}' not recognized. ${e}`)()}}}}function gs(e,t){let n=e.toLowerCase(),r=``;for(let i of t)for(let t in i.options){if(e===t)return`Did you mean '${i.id}.${t}'?`;let a=t.toLowerCase();(n.startsWith(a)||a.startsWith(n))&&(r||=`Did you mean '${i.id}.${t}'?`)}return r}function _s(e,t){for(let n in t)n in t&&(e[n]=lt(t[n])&&lt(e[n])?{...e[n],...t[n]}:t[n])}function vs(e,t,n){if(Object.is(e,t))return!0;if(!e||!t||typeof e!=`object`||typeof t!=`object`)return!1;let r=Object.getPrototypeOf(e);if(r!==Object.getPrototypeOf(t))return!1;if(Array.isArray(e)){if(!Array.isArray(t)||e.length!==t.length)return!1}else if(r!==Object.prototype&&r!==null)return!1;let i=n.get(e);if(i?.has(t))return!0;i||(i=new WeakSet,n.set(e,i)),i.add(t);let a=ys(e),o=ys(t),s=e,c=t;return a.length===o.length&&a.every(e=>Object.prototype.propertyIsEnumerable.call(t,e)&&vs(s[e],c[e],n))}function ys(e){return Reflect.ownKeys(e).filter(t=>Object.prototype.propertyIsEnumerable.call(e,t))}function bs(e){return e?(Array.isArray(e)&&(e=e[0]),Array.isArray(e?.extensions)):!1}function xs(e){tt(e,`null loader`),tt(bs(e),`invalid loader`);let t;return Array.isArray(e)&&(t=e[1],e=e[0],e={...e,options:{...e.options,...t}}),(e?.parseTextSync||e?.parseText)&&(e.text=!0),e.text||(e.binary=!0),e}var Ss=()=>{let e=ds();return e.loaderRegistry=e.loaderRegistry||[],e.loaderRegistry};function Cs(){return Ss()}var ws=/\.([^.]+)$/;async function Ts(e,t=[],n,r,i=`parse`){if(!tc(e))return null;if(t&&!Array.isArray(t))return xs(t);let a=e instanceof Response&&function(e){let t=To(e);return!!(t&&(t.startsWith(`text/`)||t===`application/json`||t.endsWith(`+json`)))}(e)?await e.clone().text():null,o;async function s(t){rc(t);let s=a!==null&&ec(a,t,n,r,i)||ec(e,t,n,r,i);return!s&&_t(e)&&t.length?(o??=await e.slice(0,10).arrayBuffer(),ec(o,t,n,r,i)):s}let c=await s(t||[]);if(!c&&!n?.core?.ignoreRegisteredLoaders&&(c=await s(Cs())),!c&&!n?.core?.nothrow)throw Error(nc(e));return c}function Es(e,t=[],n,r,i=`parse`){if(!tc(e))return null;if(t&&!Array.isArray(t))return xs(t);let a=t||[];rc(a);let o=ec(e,a,n,r,i);if(!o&&!n?.core?.ignoreRegisteredLoaders&&(o=ec(e,Cs(),n,r,i)),!o&&!n?.core?.nothrow)throw Error(nc(e));return o}function ec(e,t,n,r,i=`parse`){let a=wo(e),o=To(e),s=Co(a)||r?.url,c=null,l=``,u=n?.core&&`type`in n.core?n.core.type:void 0;u&&u!==`auto`&&(c=function(e,t){for(let n of e)if((n.type??n.id)===t)return n;return null}(t,u),l=c?`match forced by supplied source type ${u}`:``),n?.core?.mimeType&&(c=ac(t,n?.core?.mimeType),l=`match forced by supplied MIME type ${n?.core?.mimeType}`),!c&&i===`source`&&(c=ic(t,s),l=c?`matched source url ${s}`:``);let d=i===`source`&&s?t.filter(e=>!e.testURL):t;return c||=function(e,t){let n=t&&ws.exec(t),r=n&&n[1];return r?function(e,t){t=t.toLowerCase();for(let n of e)for(let e of n.extensions)if(e.toLowerCase()===t)return n;return null}(e,r):null}(d,s),l||=c?`matched url ${s}`:``,!c&&i===`parse`&&(c=ic(t,s),l=c?`matched source url ${s}`:``),c||=ac(d,o),l||=c?`matched MIME type ${o}`:``,c||=function(e,t){if(!t)return null;for(let n of e)if(typeof t==`string`){if(oc(t,n))return n}else if(ArrayBuffer.isView(t)){if(sc(t.buffer,t.byteOffset,n))return n}else if(t instanceof ArrayBuffer&&sc(t,0,n))return n;return null}(d,e),l||=c?`matched initial data ${cc(e)}`:``,!c&&_t(e)&&(c=function(e,t){for(let n of e)if(n.testData&&n.testData?.(t))return n;return null}(t,e),l||=c?`matched source testData`:``),n?.core?.fallbackMimeType&&(c||=ac(d,n?.core?.fallbackMimeType),l||=c?`matched fallback MIME type ${o}`:``),l&&Ce.log(1,`selectLoader selected ${c?.name}: ${l}.`),c}function tc(e){return!(e instanceof Response&&e.status===204)}function nc(e){let t=wo(e),n=To(e),r=`No valid loader found (`;r+=t?`${ao(t)}, `:`no url provided, `,r+=`MIME type: ${n?`"${n}"`:`not provided`}, `;let i=e?cc(e):``;return r+=i?` first bytes: "${i}"`:`first bytes: not available`,r+=`)`}function rc(e){for(let t of e)xs(t)}function ic(e,t){if(!t)return null;for(let n of e)if(n.testURL?.(t))return n;return null}function ac(e,t){for(let n of e)if(n.mimeTypes?.some(e=>bo(t,e))||bo(t,`application/x.${n.id}`))return n;return null}function oc(e,t){return t.testText?t.testText(e):(Array.isArray(t.tests)?t.tests:[t.tests]).some(t=>e.startsWith(t))}function sc(e,t,n){return(Array.isArray(n.tests)?n.tests:[n.tests]).some(r=>function(e,t,n,r){if(dt(r))return function(e,t,n){if(n||=e.byteLength,e.byteLength<n||t.byteLength<n)return!1;let r=new Uint8Array(e),i=new Uint8Array(t);for(let e=0;e<r.length;++e)if(r[e]!==i[e])return!1;return!0}(r,e,r.byteLength);switch(typeof r){case`function`:return r(lo(e));case`string`:return r===lc(e,t,r.length);default:return!1}}(e,t,n,r))}function cc(e,t=5){return typeof e==`string`?e.slice(0,t):ArrayBuffer.isView(e)?lc(e.buffer,e.byteOffset,t):e instanceof ArrayBuffer?lc(e,0,t):``}function lc(e,t,n){if(e.byteLength<t+n)return``;let r=new DataView(e),i=``;for(let e=0;e<n;e++)i+=String.fromCharCode(r.getUint8(t+e));return i}var uc=262144;function*dc(e,t){let n=t?.chunkSize||uc,r=0,i=new TextEncoder;for(;r<e.length;){let t=Math.min(e.length-r,n),a=e.slice(r,r+t);r+=t,yield lo(i.encode(a))}}var fc=262144;function*pc(e,t={}){let{chunkSize:n=fc}=t,r=0;for(;r<e.byteLength;){let t=Math.min(e.byteLength-r,n),i=new ArrayBuffer(t),a=new Uint8Array(e,r,t);new Uint8Array(i).set(a),r+=t,yield i}}var mc=1048576;async function*hc(e,t){let n=t?.chunkSize||mc,r=0;for(;r<e.size;){let t=r+n,i=await e.slice(r,t).arrayBuffer();r=t,yield i}}function gc(e,t){return typeof e.getReader==`function`?_c(e,t):vc(e,t)}async function*_c(e,t){let n=t?.signal;n?.throwIfAborted();let r=e.getReader(),i=()=>{r.cancel(n?.reason).catch(()=>{})};n?.addEventListener(`abort`,i,{once:!0});let a,o=!1,s=!1,c=!1;try{for(;;){let e=a||r.read(),i;a=void 0;try{i=await e}catch(e){throw s=!0,n?.throwIfAborted(),e}n?.throwIfAborted();let{done:c,value:l}=i;if(c){o=!0;return}t?._streamReadAhead&&(a=r.read()).catch(()=>{}),yield co(l)}}catch(e){throw c=!0,e}finally{n?.removeEventListener(`abort`,i);let e=!1,t;if(!o&&!s)try{await r.cancel()}catch(n){e=!0,t=n}try{r.releaseLock()}catch(n){e||(e=!0,t=n)}if(!c&&e)throw t}}async function*vc(e,t){let n=t?.signal;n?.throwIfAborted();let r=()=>e.destroy();n?.addEventListener(`abort`,r,{once:!0});try{for await(let t of e)n?.throwIfAborted(),yield co(t);n?.throwIfAborted()}catch(e){throw n?.throwIfAborted(),e}finally{n?.removeEventListener(`abort`,r)}}function yc(e,t){if(typeof e==`string`)return dc(e,t);if(e instanceof ArrayBuffer)return pc(e,t);if(_t(e))return hc(e,t);if(vt(e))return gc(e,t);if(gt(e)){let n=e.body;if(!n)throw Error(`Readable stream not available on Response`);return gc(n,t)}throw Error(`makeIterator`)}var bc=`Cannot convert supplied data type`;function xc(e,t,n){if(t.text&&typeof e==`string`)return e;if(so(e)&&(e=e.buffer),dt(e)){let n=fo(e);return t.text&&!t.binary?new TextDecoder(`utf8`).decode(n):co(n)}throw Error(bc)}async function Sc(e,t,n){if(typeof e==`string`||dt(e))return xc(e,t,n);if(_t(e)&&(e=await Eo(e)),gt(e)){if(await es(e),n.signal&&e.body){let r=await wc(e,n.signal);return t.binary?r:new TextDecoder().decode(r)}return t.binary?await e.arrayBuffer():await e.text()}if(vt(e)&&(e=yc(e,n)),pt(e)||mt(e))return _a(e);throw Error(bc)}async function Cc(e,t){if(typeof e==`string`)return new TextEncoder().encode(e).buffer;if(dt(e))return co(fo(e));if(_t(e)&&(e=await Eo(e)),gt(e))return await es(e),t.signal&&e.body?await wc(e,t.signal):await e.arrayBuffer();if(vt(e)&&(e=yc(e,t)),pt(e)||mt(e))return _a(e);throw Error(bc)}async function wc(e,t){let n=await e.body;return n?await _a(yc(n,{signal:t})):await e.arrayBuffer()}async function Tc(e,t){if(ft(e)&&(e=await e),ht(e))return e;if(gt(e)){await es(e);let n=await e.body;if(!n)throw Error(bc);return yc(n,t)}return _t(e)||vt(e)?yc(e,t):mt(e)||pt(e)?e:function(e){if(ArrayBuffer.isView(e)||dt(e))return(function*(){yield co(e)})();if(ht(e))return e;if(pt(e))return e[Symbol.iterator]();throw Error(bc)}(e)}function Ec(e,t){let n=fs(),r=e||n,i=r.core?.fetch,a;a=typeof i==`function`?i:ct(i)?t?.fetch||rs:t?.fetch?t.fetch:rs;let o=r.signal||t?.signal,s=ct(i)?i:void 0;return function(e){let t=e.fetch||((e,t)=>fetch(e,t)),n=t[ba],r=new Map(n?.credentialResolutions),i=be(e.credentials.map(e=>r.get(e)||e),e.authentications);if(e.credentials.forEach((e,t)=>{r.set(e,i[t])}),!e.fetchOptions&&(!i.length||n?.credentials.length===i.length&&i.every((e,t)=>e===n.credentials[t])))return t;let a=n?.fetch||t,o=n?[...new Set([...i,...n.credentials])]:i,s=Sa(n?.fetchOptions||{},e.fetchOptions),c=o.filter(e=>e.type!==`request`),l=o.filter(e=>e.type===`request`);for(let e of l)Ta(e.origins);let u=async(e,t={})=>{if((t=Sa(s,t)).signal?.throwIfAborted(),!o.length)return a(e,t);let n=function(e){try{let t=new URL(e);return[`http:`,`https:`].includes(t.protocol)?t:null}catch{return null}}(e),r=n?await Ea(n,t,c):{url:e,options:t,credentials:[]},i=await Ca(r,l,`request`),u=await a(i.url,i.options),d=[];for(let n of r.credentials){let{credential:r}=n;typeof r.token==`function`&&(no(t)||r.canReplayRequest?.(e,t))&&(no(i.options)||r.canReplayRequest?.(i.url,i.options))&&(r.refreshStatusCodes.includes(u.status)||await r.shouldRefresh?.(u))&&d.push(n)}let f=no(t)&&no(i.options)&&i.credentials.some(e=>e.refreshStatusCodes?.includes(u.status));if(!d.length&&!f)return u;t.signal?.throwIfAborted();let p=new Map;if(await Promise.all(d.map(async({credential:t})=>{let n=await eo(t,e,u);n&&p.set(t,n)})),!p.size&&!f)return u;await u.body?.cancel().catch(()=>{}),t.signal?.throwIfAborted();let m=await Ca(n?await Ea(n,t,c,p,r.credentials):{url:e,options:t},l,`retry`,u);return a(m.url,m.options)};return Object.defineProperty(u,ba,{value:{fetch:a,credentials:o,credentialResolutions:r,fetchOptions:s}}),u}({fetch:a,credentials:r.core?.credentials||[],authentications:r.core?.authentications,fetchOptions:o?{...s,signal:o}:s})}var el=new Map,tl=new Map;async function nl(e,t,n){if(rl(e)||!e.preload&&e.createDataSourceSync)return e;let r=al(e,t),i=tl.get(e)?.get(r);if(i)return i;let a=el.get(e);a||(a=new Map,el.set(e,a));let o=a.get(r);return o||(o=il(e,t,n).then(t=>{let n=tl.get(e);return n||(n=new Map,tl.set(e,n)),n.set(r,t),t}).catch(t=>{throw a.delete(r),a.size===0&&el.delete(e),t}),a.set(r,o)),await o}function rl(e){return!!(e.parse||e.parseBlob||e.parseResponse||e.parseUrl||e.parseSync||e.parseInBatches||e.parseText||e.parseTextSync||e.parseFile||e.parseFileInBatches)}async function il(e,t,n){if(e.preload){let r=await e.preload(n||``,t);if(r&&(rl(r)||r.createDataSourceSync))return r;throw Error(`${e.id} loader preload() did not return a parser-bearing loader or a source factory`)}return await ol(function(e,t){if(t?.core?._workerType===`test`){let t=`modules/${e.module}/src/${e.id}-loader.ts`;return typeof window<`u`?`/${t}`:typeof process<`u`&&process.cwd?new URL(t,`file://${process.cwd()}/`).toString():t}throw Error(`${e.id} loader does not provide a parser implementation. Import a parser-bearing loader directly, or use preload() before parse/load.`)}(e,t),e.id)}function al(e,t){let n=t?.[e.id],r=e.options?.[e.id];return String(n?.backend||r?.backend||``)}async function ol(e,t){let n=await import(e);for(let e of Object.values(n))if(e&&typeof e==`object`&&e.id===t&&rl(e))return e;throw Error(`Could not find parser implementation for ${t} in ${e}`)}var sl=new WeakSet,cl=new WeakMap;async function ll(e,t,n,r){(n.signal||r.signal)?.throwIfAborted(),aa(e),n=yt(e.options,n);let i=await nl(e,n,r.url);if(i.parseFile){let e=i.prepareParseOutput?.(n),a=await i.parseFile(t,e?.options??n,r);return e?e.convert(a):a}if(i.parse){let a=t.bigsize>0n?Number(t.bigsize):t.size;if(!a)throw Error(`${e.id} loader - cannot fall back to parse without a file size`);return await Sl(await t.read(0n,a),i,n,r)}throw i.createDataSourceSync?Error(`${e.id} has no file parser. Use createDataSource() to open a source.`):Error(`${e.id} loader - no file parser found`)}async function ul(e,t,n,r){let i=Array.isArray(t)?t:void 0;!Array.isArray(t)&&!bs(t)&&(r=void 0,n=t,t=void 0),(n?.signal||r?.signal)?.throwIfAborted(),e=await e,((n||={}).signal||r?.signal)?.throwIfAborted();let a=wo(e),o=await Ts(e,t,n);if(!o)return[];let s=ps(n,o,i,a),c=!o.getAuthentications&&s.core?.credentials?.length?await nl(o,s,a||r?.url):o,l=await xe(c,a||``,s),u=function(e,t){let n=ss(e),r=n&&t[n];if(!r||typeof r!=`object`||!(`shape`in r)||r.shape!==`arrow`)return!1;if(t.core?.metadata)throw Error(`shape: "arrow" carries metadata in the Arrow schema and does not support core.metadata envelopes`);return!0}(o,l);r=bl({url:a,_parseInBatches:ul,_parse:Sl,loaders:i},l,r||null);let d=await dl(o,await nl(o,l,r.url),e,l,r);return u?cs(d):d}async function dl(e,t,n,r,i){let{batchMaxRowsPerSecond:a=0,batchSize:o}=r.core??{};if(po(a),o!==void 0&&o!==`auto`&&(!Number.isSafeInteger(o)||o<1))throw RangeError(`core.batchSize must be a positive integer or "auto"`);let s=a?{...r,core:{...r.core,batchMaxRowsPerSecond:0}}:r,c=t.parseInBatches?t.prepareParseBatchOutput?.(s):null,l=await pl(t,n,c?.options??s,i),u=c?fl(l,c.convert):l,d=a?mo(u,{batchMaxRowsPerSecond:a,getRowCount:e=>function(e,t){if(e&&typeof e==`object`){if(t===`geospatial`&&Array.isArray(e))return e.length;if((t!==`traces`||e.table===void 0||e.table===`spans`||e.table===`slices`)&&(e.batchType===void 0||e.batchType===`data`)&&e.shape!==`unknown`)return e.data?.numRows??e.numRows??e.header?.vertexCount??e.features?.length??e.length}}(e,t.module),signal:r.signal??i.signal}):u;if(!r?.core?.metadata)return d;let f={shape:`metadata`,batchType:`metadata`,metadata:{_loader:e,_context:i},data:[],bytesUsed:0};return async function*(e){yield f,yield*e}(d)}async function*fl(e,t){for await(let n of e)yield t(n)}async function pl(e,t,n,r){let i=await hl(await Tc(t,{...n,signal:n.signal??r.signal}),n?.core?.transforms||[]);return e.parseInBatches?function(e,t){let n=t?.parquet;return e.id===`parquet`&&typeof n?.keyRetriever==`function`?!1:!!(e.workerInBatches&&oa(e,t)&&Ti(e,pa(t)))}(e,n)?la(e,i,n,r,Sl):e.parseInBatches(i,n,r):ml(i,e,n,r)}async function*ml(e,t,n,r){let i=await Sl(await _a(e),t,{...n,core:{...n?.core,mimeType:t.mimeTypes[0]}},r);ls(i)?yield*i.batches:yield function(e,t){let n=function(e){if(!e||typeof e!=`object`||!(`shape`in e))return!1;switch(e.shape){case`array-row-table`:case`object-row-table`:return Array.isArray(e.data);case`geojson-table`:return Array.isArray(e.features);case`columnar-table`:return!!(e.data&&typeof e.data==`object`);default:return!1}}(e)?{...e,length:function(e){switch(e.shape){case`array-row-table`:case`object-row-table`:return e.data.length;case`geojson-table`:return e.features.length;case`columnar-table`:for(let t of Object.values(e.data))return t.length||0;return 0}}(e),batchType:`data`}:{shape:`unknown`,batchType:`data`,data:e,length:Array.isArray(e)?e.length:1};return n.mimeType=t.mimeTypes[0],n}(i,t)}async function hl(e,t=[]){let n=e;for await(let e of t)n=e(n);return n}async function gl(e,t,n,r){let i,a,o;if(!Array.isArray(t)&&!bs(t)?(i=[],a=t,r=void 0):(i=t,a=n),a||=fs(),typeof e==`string`||_t(e)){let t=await Ts(e,i,{...a,core:{...a?.core,nothrow:!0}}),n=typeof e==`string`&&t?.fetchBeforePreload,s=t&&(typeof e==`string`||t.createDataSourceSync)?nl(t,a,typeof e==`string`?e:void 0):null;if(n){let n=a,i=new AbortController,c=n.core?.fetch,l=n.signal||r?.signal||(typeof c==`object`?c?.signal:void 0),u=l?AbortSignal.any([l,i.signal]):i.signal;try{[,o]=await Promise.all([s,xe(t,e,n).then(t=>(u.throwIfAborted(),a=Se(t),Ec({...a,signal:u},r)(go(e,a))))])}catch(e){throw i.abort(e),e}}let c=await s;if(t&&c?.createDataSourceSync&&!rl(c))throw Error(`${t.id} creates sources. Use createDataSource() instead of load().`);if(!o&&t&&c&&typeof e==`string`){a=await xe(t.getAuthentications?t:c,e,a||{});let{parseUrl:n}=c;if(n)return n(go(e,a),ps(a,t,[t],e),r)}}a&&=Se(a);let s=Ec(a,r),c=e;return typeof e==`string`&&(c=o??await s(go(e,a))),_t(e)&&(c=await s(e)),typeof e==`string`&&(a?.core?.baseUrl||(a={...a,core:{...a?.core,baseUrl:e}})),await Sl(c,i,a,r)}function _l(e,t,n,r){let i;return!Array.isArray(t)&&!bs(t)?(r=void 0,n=t,i=void 0):i=t,Array.isArray(e)?e.map(e=>vl(e,i,n||{},r)):vl(e,i,n||{},r)}async function vl(e,t,n,r){if((n.signal??r?.signal)?.throwIfAborted(),typeof e==`string`){let i=await Ts(e,t,{...n,core:{...n.core,nothrow:!0}}),a=i&&!i.getAuthentications&&n.core?.credentials?.length?await nl(i,n,e):i;return n=await xe(a,e,n),await ul(await Ec(n,r)(go(e,n)),t,n,r)}return await ul(e,t,n,r)}var yl=Object.freeze({fetchFile:rs,parse:Sl,parseFile:async function(e,t,n,r){t&&!Array.isArray(t)&&!bs(t)&&(r=void 0,n=t,t=void 0),((n||={}).signal||r?.signal)?.throwIfAborted();let i=e.url||``,a=xl(t,r),o=await Ts(i,a,n);if(!o)return null;let s=ps(n,o,a,i),c=!o.getAuthentications&&s.core?.credentials?.length?await nl(o,s,i||r?.url):o,l=await xe(c,i,s);return r=bl({url:i,_parse:Sl,loaders:a},l,r||null),ll(o,e,l,r)},parseSync:function(e,t,n,r){!Array.isArray(t)&&!bs(t)&&(r=void 0,n=t,t=void 0),n||={};let i=xl(t,r),a=Es(e,i,n);if(!a)return null;let o=ps(n,a,i),s=wo(e),c=()=>{throw Error(`parseSync called parse (which is async`)};return r=bl({url:s,_parseSync:c,_parse:c,loaders:t},o,r||null),function(e,t,n,r){if(t=xc(t,e,n),e.parseTextSync&&typeof t==`string`)return e.parseTextSync(t,n);if(e.parseSync&&t instanceof ArrayBuffer)return e.parseSync(t,n,r);throw e.preload?Error(`${e.name} loader: 'parseSync' requires a parser-bearing loader. Import the loader implementation directly, or call preload(loader) before parseSync(). ${r.url||``}`):e.createDataSourceSync?Error(`${e.id} has no synchronous parser. Use createDataSource() to open a source.`):Error(`${e.name} loader: 'parseSync' not supported by this loader, use 'parse' instead. ${r.url||``}`)}(function(e,t){if(e.subloaders&&!sl.has(e)){let t=cl.get(e);if(t)return t;if(!rl(e))return null}if(rl(e)||!e.preload&&e.createDataSourceSync)return e;let n=al(e,t);return tl.get(e)?.get(n)||null}(a)||a,e,o,r)},parseInBatches:ul,load:gl,loadInBatches:_l});function bl(e,t,n){if(n)return{...n,signal:t.signal||n.signal,reportProgress:t.onProgress||n.reportProgress,coreApi:n.coreApi||e.coreApi||yl,_parse:n._parse||e._parse,fetch:Ec(t,n)};let r={...e,signal:t.signal||e.signal,reportProgress:t.onProgress||e.reportProgress,fetch:Ec(t,e),coreApi:e.coreApi||yl};if(r.url){let e=Co(r.url);r.baseUrl=e,r.queryString=function(e){let t=e.match(So);return t&&t[0]}(r.url),r.filename=ao(e),r.baseUrl=oo(e)}return Array.isArray(r.loaders)||(r.loaders=null),r}function xl(e,t){if(e&&!Array.isArray(e))return e;let n;if(e&&(n=Array.isArray(e)?e:[e]),t&&t.loaders){let e=Array.isArray(t.loaders)?t.loaders:[t.loaders];n=n?[...n,...e]:e}return n&&n.length?n:void 0}async function Sl(e,t,n,r){t&&!Array.isArray(t)&&!bs(t)&&(r=void 0,n=t,t=void 0),(n?.signal||r?.signal)?.throwIfAborted(),e=await e,((n||={}).signal||r?.signal)?.throwIfAborted();let i=wo(e),a=xl(t,r),o=await Ts(e,a,n);if(!o)return null;let s=ps(n,o,a,i),c=!o.getAuthentications&&s.core?.credentials?.length?await nl(o,s,i||r?.url):o,l=await xe(c,i||``,s);return r=bl({url:i,_parse:Sl,loaders:a},l,r||null),Cl(o,e,l,r)}async function Cl(e,t,n,r){if((n.signal||r.signal)?.throwIfAborted(),aa(e),!(n=yt(e.options,n)).signal&&r.signal&&(n={...n,signal:r.signal}),gt(t)){let{ok:e,redirected:n,status:i,statusText:a,type:o,url:s}=t;r.response={headers:Object.fromEntries(t.headers.entries()),ok:e,redirected:n,status:i,statusText:a,type:o,url:s}}let i=await nl(e,n,r.url);if(i.createDataSourceSync&&!rl(i))throw Error(`${e.id} creates sources. Use createDataSource() to open a source.`);let a=i.prepareParseOutput?.(n),o=a?.options??n,s;return i.parseResponse&&gt(t)&&(await es(t),(s=await i.parseResponse(t,o,r))!==void 0)||(sa(i,t,o,r,e)?s=await ca(i,gt(t)&&t.ok?Cc(t,o):await Cc(t,o),o,r,Sl):_t(t)&&i.parseBlob?s=await i.parseBlob(t,o,r):(t=await Sc(t,e,o),s=await wl(i,t,o,r))),a?a.convert(s):s}async function wl(e,t,n,r){if(e.parseText&&typeof t==`string`)return await e.parseText(t,n,r);if(e.parseTextSync&&typeof t==`string`)return e.parseTextSync(t,n,r);if(e.parse)return await e.parse(t,n,r);throw e.parseSync?Error(`${e.name} loader: 'parse' not available on parser-bearing sync loader. Add an async 'parse' function to this loader, or call preload(loader) before parseSync(). ${r.url||``}`):e.createDataSourceSync?Error(`${e.id} creates sources. Use createDataSource() to open a source.`):Error(`${e.id} loader - no parser found and worker is disabled`)}var M=new r({id:`deck`}),Tl={};function El(e){Tl=e}function N(e,t,n,r){M.level>0&&Tl[e]&&Tl[e].call(null,t,n,r)}var eu={dataType:null,batchType:null,id:`JSON`,name:`JSON`,module:``,version:``,options:{},extensions:[`json`,`geojson`],mimeTypes:[`application/json`,`application/geo+json`],testText:function(e){let t=e[0],n=e[e.length-1];return t===`{`&&n===`}`||t===`[`&&n===`]`},parseTextSync:JSON.parse},tu=function(){let e=`10.0.0`,t=globalThis.deck&&globalThis.deck.VERSION;if(t&&t!==e)throw Error(`deck.gl - multiple versions detected: ${t} vs ${e}`);return t||(M.log(1,`deck.gl ${e}`)(),globalThis.deck={...globalThis.deck,VERSION:e,version:e,log:M,_registerLoggers:El},function(e){let t=Ss();e=Array.isArray(e)?e:[e];for(let n of e){let e=xs(n);t.find(t=>e===t)||t.unshift(e)}}([eu,[et,{imagebitmap:{premultiplyAlpha:`none`}}]])),e}(),nu=`(?:var<\\s*(uniform|storage(?:\\s*,\\s*[A-Za-z_][A-Za-z0-9_]*)?)\\s*>|var)\\s+([A-Za-z_][A-Za-z0-9_]*)`,ru=[RegExp(`@binding\\(\\s*(auto|\\d+)\\s*\\)\\s*@group\\(\\s*(\\d+)\\s*\\)\\s*${nu}`,`g`),RegExp(`@group\\(\\s*(\\d+)\\s*\\)\\s*@binding\\(\\s*(auto|\\d+)\\s*\\)\\s*${nu}`,`g`)],iu=[RegExp(`@binding\\(\\s*(auto|\\d+)\\s*\\)\\s*@group\\(\\s*(\\d+)\\s*\\)\\s*${nu}`,`g`),RegExp(`@group\\(\\s*(\\d+)\\s*\\)\\s*@binding\\(\\s*(auto|\\d+)\\s*\\)\\s*${nu}`,`g`)],au=[RegExp(`@binding\\(\\s*(\\d+)\\s*\\)\\s*@group\\(\\s*(\\d+)\\s*\\)\\s*${nu}`,`g`),RegExp(`@group\\(\\s*(\\d+)\\s*\\)\\s*@binding\\(\\s*(\\d+)\\s*\\)\\s*${nu}`,`g`)],ou=[RegExp(`@binding\\(\\s*(auto)\\s*\\)\\s*@group\\(\\s*(\\d+)\\s*\\)\\s*${nu}`,`g`),RegExp(`@group\\(\\s*(\\d+)\\s*\\)\\s*@binding\\(\\s*(auto)\\s*\\)\\s*${nu}`,`g`),RegExp(`@binding\\(\\s*(auto)\\s*\\)\\s*@group\\(\\s*(\\d+)\\s*\\)(?:[\\s\\n\\r]*@[A-Za-z_][^\\n\\r]*)*[\\s\\n\\r]*${nu}`,`g`),RegExp(`@group\\(\\s*(\\d+)\\s*\\)\\s*@binding\\(\\s*(auto)\\s*\\)(?:[\\s\\n\\r]*@[A-Za-z_][^\\n\\r]*)*[\\s\\n\\r]*${nu}`,`g`)];function su(e){let t=/\/\/[^\r\n]*|\/\*|"/g,n=``,r=0;for(let i=t.exec(e);i;i=t.exec(e))if(i[0]===`"`)for(;t.lastIndex<e.length;){let n=e[t.lastIndex++];if(n===`"`)break;n===`\\`&&t.lastIndex++}else n+=e.slice(r,i.index),i[0]===`/*`?(t.lastIndex=cu(e,t.lastIndex),n+=e.slice(i.index,t.lastIndex).replace(/[^\r\n]+/g,e=>` `.repeat(e.length))):n+=` `.repeat(i[0].length),r=t.lastIndex;return r?n+e.slice(r):e}function cu(e,t){let n=/\/\*|\*\//g;n.lastIndex=t;let r=1;for(let t=n.exec(e);t;t=n.exec(e))if((r+=t[0]===`/*`?1:-1)===0)return n.lastIndex;return e.length}function lu(e,t){let n=su(e),r=[];for(let i of t){i.lastIndex=0;let a;for(a=i.exec(n);a;){let o=i===t[0],s=a.index,c=a[0].length;r.push({match:e.slice(s,s+c),index:s,length:c,bindingToken:a[o?1:2],groupToken:a[o?2:1],accessDeclaration:a[3]?.trim(),name:a[4]}),a=i.exec(n)}}return r.sort((e,t)=>e.index-t.index)}function uu(e,t,n){let r=lu(e,t);if(!r.length)return e;let i=``,a=0;for(let t of r)i+=e.slice(a,t.index),i+=n(t),a=t.index+t.length;return i+=e.slice(a)}function du(e){return/@binding\(\s*auto\s*\)/.test(su(e))}function fu(e,t={}){let n=pu(e),r=function(e){let t=[],n=0;for(let r of e){if(r.value===`}`&&n===0)return null;t.push(n),r.value===`{`?n++:r.value===`}`&&n--}return n===0?t:null}(n);if(!r)return null;let i=function(e,t){let n=new Map;for(let r=0;r<e.length;r++){if(t[r]!==0||e[r].value!==`alias`)continue;let i=e[r+1]?.value;if(!Eu(i)||e[r+2]?.value!==`=`||n.has(i))return null;let a=Cu(e,t,r+3,`;`);if(a<0||a===r+3)return null;n.set(i,Tu(e.slice(r+3,a))),r=a}return n}(n,r);if(!i)return null;let a=function(e,t,n){let r=[],i=new Set,a=new Set;for(let o=0;o<e.length;o++){if(t[o]!==0||e[o].value!==`var`)continue;let s=wu(e,t,o),c=e.slice(s,o),l=vu(c,`group`),u=vu(c,`binding`);if(l===null||u===null||l===void 0!=(u===void 0))return null;if(l===void 0||u===void 0)continue;let d=o+1,f=[];if(e[d]?.value===`<`){let t=xu(e,d,`<`,`>`);if(t<0)return null;let n=Su(e.slice(d+1,t),`,`);if(!n)return null;f=n.map(Tu),d=t+1}let p=e[d]?.value;if(!Eu(p)||e[d+1]?.value!==`:`)return null;let m=Cu(e,t,d+2,`;`);if(m<0||m===d+2)return null;let h=gu(Tu(e.slice(d+2,m)),n);if(!h)return null;let g=mu({name:p,group:l,location:u,addressSpace:f,resourceType:h}),_=`${l}:${u}`;if(!g||i.has(_)||a.has(p))return null;r.push(g),i.add(_),a.add(p),o=m}return function(e){for(let t of e){if(t.type!==`sampler`||t.samplerType||!t.name.endsWith(`Sampler`))continue;let n=t.name.slice(0,-7);e.find(e=>e.type===`texture`&&e.name===n&&e.group===t.group)?.sampleType===`depth`&&(t.samplerType=`non-filtering`)}}(r),r.sort((e,t)=>e.group-t.group||e.location-t.location||e.name.localeCompare(t.name))}(n,r,i);if(!a)return null;if(t.scanVertexAttributes===!1)return{attributes:[],bindings:a};let o=function(e,t){let n=new Map;for(let r=0;r<e.length;r++){if(t[r]!==0||e[r].value!==`struct`)continue;let i=e[r+1]?.value,a=r+2;if(!Eu(i)||n.has(i)||e[a]?.value!==`{`)return null;let o=xu(e,a,`{`,`}`);if(o<0)return null;n.set(i,e.slice(a+1,o)),r=o}return n}(n,r);if(!o)return null;let s=function(e,t,n,r,i){let a=function(e,t){let n=[],r=new Set;for(let i=0;i<e.length;i++){if(t[i]!==0||e[i].value!==`fn`)continue;let a=e[i+1]?.value,o=i+2;if(!Eu(a)||r.has(a)||e[o]?.value!==`(`)return null;let s=xu(e,o,`(`,`)`);if(s<0)return null;let c=wu(e,t,i);n.push({name:a,vertex:yu(e.slice(c,i),`vertex`),parameters:e.slice(o+1,s)}),r.add(a),i=s}return n}(e,t);if(!a)return null;let o=a.filter(e=>e.vertex),s=i?o.find(e=>e.name===i):o.length===1?o[0]:void 0;if(!s)return o.length===0&&!i?[]:null;let c=Su(s.parameters,`,`);if(!c)return null;let l=[],u=new Set,d=new Set,f=new Set;for(let e of c)if(e.length>0&&!hu({declaration:e,aliases:n,structures:r,attributes:l,attributeLocations:u,attributeNames:d,visitedStructures:f}))return null;return l.sort((e,t)=>e.location-t.location||e.name.localeCompare(t.name))}(n,r,i,o,t.vertexEntryPoint);return s?{attributes:s,bindings:a}:null}function pu(e){let t=su(e),n=/[A-Za-z_][A-Za-z0-9_]*|(?:0[xX][0-9A-Fa-f]+|\d+)|[@(){}<>\[\]:,;=]/g,r=[],i=n.exec(t);for(;i;)r.push({value:i[0],index:i.index}),i=n.exec(t);return r}function mu(e){let{name:t,group:n,location:r,addressSpace:i,resourceType:a}=e,o={name:t,group:n,location:r};if(i[0]===`uniform`&&i.length===1)return{...o,type:`uniform`};if(i[0]===`storage`&&i.length<=2){let e=i[1]||`read`;return e===`read`?{...o,type:`read-only-storage`}:e===`read_write`?{...o,type:`storage`}:null}return i.length>0?null:a===`sampler`||a===`sampler_comparison`?{...o,type:`sampler`,...a===`sampler_comparison`?{samplerType:`comparison`}:{}}:a===`texture_external`?{...o,type:`external-texture`}:function(e,t){let n=/^texture_storage_(1d|2d|2d_array|3d)<([A-Za-z0-9_]+),(read|write|read_write)>$/.exec(t);if(!n)return null;let r={read:`read-only`,write:`write-only`,read_write:`read-write`}[n[3]];return{...e,type:`storage`,format:n[2],access:r,viewDimension:bu(n[1])}}(o,a)||function(e,t){let n=/^texture_(multisampled_)?(1d|2d|2d_array|cube|cube_array|3d)<(f32|i32|u32)>$/.exec(t);if(n){if(n[1]&&n[2]!==`2d`)return null;let t={f32:`float`,i32:`sint`,u32:`uint`}[n[3]];return{...e,type:`texture`,viewDimension:bu(n[2]),sampleType:t,multisampled:!!n[1]}}let r=/^texture_depth_(multisampled_)?(2d|2d_array|cube|cube_array)$/.exec(t);return!r||r[1]&&r[2]!==`2d`?null:{...e,type:`texture`,viewDimension:bu(r[2]),sampleType:`depth`,multisampled:!!r[1]}}(o,a)}function hu(e){let{declaration:t,aliases:n,structures:r,attributes:i,attributeLocations:a,attributeNames:o,visitedStructures:s}=e,c=function(e,t){let n=Su(e,t);return n&&n.length===2?n[0].length:-1}(t,`:`);if(c<1||c===t.length-1)return!1;let l=function(e){for(let t=e.length-1;t>=0;t--)if(Eu(e[t].value))return e[t].value;return null}(t.slice(0,c)),u=vu(t.slice(0,c),`location`),d=yu(t.slice(0,c),`builtin`),f=gu(Tu(t.slice(c+1)),n);if(!l||u===null||!f||u!==void 0&&d)return!1;if(u!==void 0){let e=function(e){return/^(?:i32|u32|f32|f16|vec[234]<(?:i32|u32|f32|f16)>)$/.test(e)?e:null}(f);return!e||a.has(u)||o.has(l)?!1:(i.push({name:l,location:u,type:e}),a.add(u),o.add(l),!0)}if(d)return!0;let p=r.get(f);if(!p||s.has(f))return!1;let m=Su(p,`,`);if(!m)return!1;s.add(f);for(let t of m)if(t.length>0&&!hu({...e,declaration:t}))return!1;return s.delete(f),!0}function gu(e,t,n=new Set){let r=pu(e),i=``;for(let e of r){let r=t.get(e.value);if(!r){i+=_u(e.value);continue}if(n.has(e.value))return null;let a=new Set(n);a.add(e.value);let o=gu(r,t,a);if(!o)return null;i+=o}return i}function _u(e){let t=/^(vec[234]|mat[234]x[234])([fiuh])$/.exec(e);if(!t)return e;let n={f:`f32`,i:`i32`,u:`u32`,h:`f16`}[t[2]];return`${t[1]}<${n}>`}function vu(e,t){let n;for(let r=0;r<e.length;r++)if(e[r].value===`@`&&e[r+1]?.value===t){if(n!==void 0||e[r+2]?.value!==`(`||!/^\d+$/.test(e[r+3]?.value||``)||e[r+4]?.value!==`)`)return null;n=Number(e[r+3].value)}return n}function yu(e,t){return e.some((n,r)=>n.value===`@`&&e[r+1]?.value===t)}function bu(e){return e.replace(`_`,`-`)}function xu(e,t,n,r){let i=0;for(let a=t;a<e.length;a++)if(e[a].value===n)i++;else if(e[a].value===r&&--i===0)return a;return-1}function Su(e,t){let n=[],r=0,i={"(":0,"<":0,"[":0,"{":0},a=Object.keys(i),o={")":`(`,">":`<`,"]":`[`,"}":`{`};for(let s=0;s<e.length;s++){let c=e[s].value;if(c===t&&a.every(e=>i[e]===0))n.push(e.slice(r,s)),r=s+1;else if(c in i)i[c]++;else if(c in o){let e=o[c];if(i[e]--,i[e]<0)return null}}return a.every(e=>i[e]===0)?(n.push(e.slice(r)),n):null}function Cu(e,t,n,r){for(let i=n;i<e.length;i++)if(t[i]===0&&e[i].value===r)return i;return-1}function wu(e,t,n){for(let r=n-1;r>=0;r--)if(e[r].value===`;`&&t[r]===0||e[r].value===`}`&&t[r]===1)return r+1;return 0}function Tu(e){return e.map(e=>e.value).join(``)}function Eu(e){return!!(e&&/^[A-Za-z_][A-Za-z0-9_]*$/.test(e))}function ed(e,t){if(!e){let e=Error(t||`shaders: assertion failed.`);throw Error.captureStackTrace?.(e,ed),e}}var td={number:{type:`number`,validate(e,t){return Number.isFinite(e)&&typeof t==`object`&&(t.max===void 0||e<=t.max)&&(t.min===void 0||e>=t.min)}},array:{type:`array`,validate(e,t){return Array.isArray(e)||ArrayBuffer.isView(e)}}};function nd(e){let t=rd(e);if(t!==`object`)return{value:e,...td[t],type:t};if(typeof e==`object`)return e?e.type===void 0?e.value===void 0?{type:`object`,value:e}:(t=rd(e.value),{...e,...td[t],type:t}):{...e,...td[e.type],type:e.type}:{type:`object`,value:null};throw Error(`props`)}function rd(e){return Array.isArray(e)||ArrayBuffer.isView(e)?`array`:typeof e}function id(e){e.map(e=>ad(e))}function ad(e){var t;if(e.instance)return;id(e.dependencies||[]);let{propTypes:n={},deprecations:r=[]}=e,i={parsedDeprecations:((t=r).forEach(e=>{e.regex=e.type===`function`?RegExp(`\\b${e.old}\\(`):RegExp(`${e.type} ${e.old};`)}),t),normalizedInjections:{vertex:{},fragment:{}}};n&&(i.propValidators=function(e){let t={};for(let[n,r]of Object.entries(e))t[n]=nd(r);return t}(n)),e.instance=i;let a={};n&&(a=Object.entries(n).reduce((e,[t,n])=>{let r=n?.value;return r&&(e[t]=r),e},{})),e.defaultUniforms={...e.defaultUniforms,...a}}function od(e,t,n){e.deprecations?.forEach(e=>{e.regex?.test(t)&&(e.deprecated?n.deprecated(e.old,e.new)():n.removed(e.old,e.new)())})}function sd(e){let t=new Set,n=new Set,r=[],i=new Map;function a(e,o){if(n.has(e)){let t=[...o,e.name].join(` -> `);throw Error(`Shader module dependency cycle detected: ${t}`)}if(t.has(e))return;(function(e){let t=i.get(e.name);if(t&&t!==e)throw Error(`Shader module name collision: Multiple different module objects share the name "${e.name}". Each module object must have a unique name.`);i.set(e.name,e)})(e),n.add(e);let s=[...o,e.name];if(e.dependencies)for(let t of e.dependencies)a(t,s);n.delete(e),t.add(e),r.push(e)}for(let t of e)a(t,[]);let o=new Set;for(let e of r)e.implements!==void 0&&(ed(!o.has(e.implements)),o.add(e.implements));return id(r),r}var cd={vertex:`#ifdef MODULE_LOGDEPTH
  logdepth_adjustPosition(gl_Position);
#endif
`,fragment:`#ifdef MODULE_MATERIAL
  fragColor = material_filterColor(fragColor);
#endif

#ifdef MODULE_LIGHTING
  fragColor = lighting_filterColor(fragColor);
#endif

#ifdef MODULE_FOG
  fragColor = fog_filterColor(fragColor);
#endif

#ifdef MODULE_PICKING
  fragColor = picking_filterHighlightColor(fragColor);
  fragColor = picking_filterPickingColor(fragColor);
#endif

#ifdef MODULE_LOGDEPTH
  logdepth_setFragDepth();
#endif
`},ld=/void\s+main\s*\([^)]*\)\s*\{\n?/,ud=/}\n?[^{}]*$/,dd=[],fd=`__LUMA_INJECT_DECLARATIONS__`;function pd(e,t,n){let r={};for(let i of e){let e=i[t];if(e===void 0)continue;if(i.stage!==`vertex`&&i.stage!==`fragment`||i.target.includes(`:`))throw Error(`Shader injection targets require an explicit stage and unqualified target`);let a=`${i.stage===`vertex`?`vs`:`fs`}:${i.target}`;if(!/^(vs|fs):(?:#(?:decl|main-start|main-end)|[A-Za-z_][A-Za-z0-9_]*)$/.test(a))throw Error(`Shader injection target "${a}" must be a named shader injection target`);r[a]||=[],r[a].push({injection:e,order:i.order??0,...n?{pluginName:n}:{}})}return r}function md(e,t,n,r=!1,i=`glsl`,a={}){let o=t===`vertex`;for(let t in n){let r=n[t];r.sort((e,t)=>e.order-t.order),dd.length=r.length;for(let e=0,t=r.length;e<t;++e)dd[e]=r[e].injection;let s=`${dd.join(`
`)}
`;switch(t){case`vs:#decl`:(i===`wgsl`||o)&&(e=e.replace(fd,s));break;case`vs:#main-start`:(i===`wgsl`||o)&&(e=i===`wgsl`?hd(e,`vertex`,s,`start`,a.vertex):e.replace(ld,e=>e+s));break;case`vs:#main-end`:(i===`wgsl`||o)&&(e=i===`wgsl`?hd(e,`vertex`,s,`end`,a.vertex):e.replace(ud,e=>s+e));break;case`fs:#decl`:i!==`wgsl`&&o||(e=e.replace(fd,s));break;case`fs:#main-start`:i!==`wgsl`&&o||(e=i===`wgsl`?hd(e,`fragment`,s,`start`,a.fragment):e.replace(ld,e=>e+s));break;case`fs:#main-end`:i!==`wgsl`&&o||(e=i===`wgsl`?hd(e,`fragment`,s,`end`,a.fragment):e.replace(ud,e=>s+e));break;default:e=e.replace(t,e=>e+s)}}return e=e.replace(fd,``),r&&(e=e.replace(/\}\s*$/,e=>e+cd[t])),e}function hd(e,t,n,r,i){let a=function(e,t,n){let r=t===`vertex`?`@vertex`:`@fragment`,i=e.indexOf(r);if(i<0)return null;let a=n?e.search(RegExp(`\\bfn\\s+${n.replace(/[.*+?^${}()|[\]\\]/g,`\\$&`)}\\s*\\(`)):e.indexOf(`fn`,i);if(a<0)return null;let o=e.indexOf(`{`,a);if(o<0)return null;let s=0;for(let t=o;t<e.length;t++){let n=e[t];if(n===`{`)s++;else if(n===`}`&&--s===0)return{openBraceIndex:o,closeBraceIndex:t}}return null}(e,t,i);if(!a)return e;if(r===`start`){let t=a.openBraceIndex+1;return`${e.slice(0,t)}
${n}${e.slice(t)}`}return`${e.slice(0,a.closeBraceIndex)}${n}${e.slice(a.closeBraceIndex)}`}function gd(e=[],t){let n={modules:[],injectionTargets:[],defines:{},injections:{},vertexInputs:{},interStageVariables:{}};for(let r of e)vd(n,r,t);let{vertexInputs:r,interStageVariables:i}=n;for(let e of Object.keys(i))if(r[e])throw Error(`ShaderPlugin name "${e}" cannot be both a vertex input and a varying`);return n}function _d(e=[],t=[],n={}){let r=[...e],i=new Map;for(let e of r){let t=i.get(e.name);t&&t!==e&&n.onConflict?.(e.name,t,e),t||i.set(e.name,e)}for(let e of t){let t=i.get(e.name);t&&t!==e&&n.onConflict?.(e.name,t,e),t||(r.push(e),i.set(e.name,e))}return r}function vd(e,t,n){t.module&&e.modules.push(t.module),t.defines&&Object.assign(e.defines,t.defines);for(let[n,r]of Object.entries(t.vertexInputs||{})){yd(n,`vertex input`);let t=e.vertexInputs[n];if(t&&t!==r)throw Error(`ShaderPlugin vertex input "${n}" has conflicting types "${t}" and "${r}"`);e.vertexInputs[n]=r}for(let[n,r]of Object.entries(t.interStageVariables||{})){yd(n,`varying`);let t=bd(n,r),i=e.interStageVariables[n];if(i&&(i.type!==t.type||i.interpolation!==t.interpolation))throw Error(`ShaderPlugin varying "${n}" has conflicting declarations "${i.type}/${i.interpolation}" and "${t.type}/${t.interpolation}"`);e.interStageVariables[n]=t}for(let r of t.injectionTargets||[]){let t=r[n];if(!t)continue;let i=`${r.stage===`vertex`?`vs`:`fs`}:${r.name}`;if(!/^(vs|fs):[A-Za-z_][A-Za-z0-9_]*$/.test(i))throw Error(`Invalid ShaderPlugin injection target ${i}`);let a=e.injectionTargets.find(e=>e.stage===r.stage&&e.name===r.name),o=a?.[n];if(o&&(o.parameters!==t.parameters||(o.returnType||`void`)!==(t.returnType||`void`)||o.header!==t.header||o.footer!==t.footer))throw Error(`Conflicting ShaderPlugin injection target ${i}`);a||e.injectionTargets.push({name:r.name,stage:r.stage,[n]:t})}let r=pd(Array.isArray(t.injections)?t.injections:Object.entries(t.injections||{}).flatMap(([e,t])=>{let r=function(e,t){let n=/^(glsl|wgsl):([\s\S]+)$/.exec(e);return n?n[1]===t?n[2]:void 0:e}(e,n);if(r===void 0)return[];let[i,...a]=r.split(`:`);if(i!==`vs`&&i!==`fs`)throw Error(`Invalid ShaderPlugin injection ${e}`);return[{stage:i===`vs`?`vertex`:`fragment`,target:a.join(`:`),[n]:t}]}),n,t.name);for(let[t,n]of Object.entries(r))e.injections[t]||=[],e.injections[t].push(...n)}function yd(e,t){if(!/^[A-Za-z_][A-Za-z0-9_]*$/.test(e)||e.startsWith(`_luma_`))throw Error(`ShaderPlugin ${t} "${e}" must be a valid non-reserved identifier`)}function bd(e,t){let{primitiveType:n}=_.getAttributeShaderTypeInfo(t.type),r=n===`i32`||n===`u32`,i=t.interpolation||(r?`flat`:`smooth`);if(r&&i===`smooth`)throw Error(`ShaderPlugin integer varying "${e}" must use flat interpolation`);return{type:t.type,interpolation:i}}var xd=/^(?:uniform\s+)?(?:(?:lowp|mediump|highp)\s+)?[A-Za-z0-9_]+(?:<[^>]+>)?\s+([A-Za-z0-9_]+)(?:\s*\[[^\]]+\])?\s*;/,Sd=/((?:layout\s*\([^)]*\)\s*)*)uniform\s+([A-Za-z_][A-Za-z0-9_]*)\s*\{([\s\S]*?)\}\s*([A-Za-z_][A-Za-z0-9_]*)?\s*;/g;function Cd(e){return`${e.name}Uniforms`}function wd(e,t,n={}){let r=function(e,t){let n=Object.keys(e.uniformTypes||{});if(!n.length)return null;let r=function(e,t){let n=t===`wgsl`?e.source:t===`vertex`?e.vs:e.fs;if(!n)return null;let r=Cd(e);return function(e,t,n){let r=Ed(e),i=t===`wgsl`?function(e,t){let n=RegExp(`\\bstruct\\s+${t}\\b`,`m`).exec(e);if(!n)return null;let r=e.indexOf(`{`,n.index);if(r<0)return null;let i=0;for(let t=r;t<e.length;t++){let n=e[t];if(n===`{`)i++;else if(n===`}`&&--i===0)return e.slice(r+1,t)}return null}(r,n):function(e,t){return Td(e).find(e=>e.blockName===t)?.body||null}(r,n);if(!i)return null;let a=[],o=t===`wgsl`?i.split(/;|,(?=\s*[A-Za-z0-9_]+\s*:)/):i.replace(/^\s*#.*$/gm,``).split(`;`);for(let e of o){let n=e.replace(/\s+/g,` `).trim(),r=t===`wgsl`?n.match(/^([A-Za-z0-9_]+)\s*:/):`${n};`.match(xd);r&&a.push(r[1])}return a}(n,t===`wgsl`?`wgsl`:`glsl`,r)}(e,t);return r?{moduleName:e.name,uniformBlockName:Cd(e),stage:t,expectedUniformNames:n,actualUniformNames:r,matches:function(e,t){if(e.length!==t.length)return!1;for(let n=0;n<e.length;n++)if(e[n]!==t[n])return!1;return!0}(n,r)}:null}(e,t);if(!r||r.matches)return r;let i=function(e){let{expectedUniformNames:t,actualUniformNames:n}=e,r=t.filter(e=>!n.includes(e)),i=n.filter(e=>!t.includes(e)),a=[`Expected ${t.length} fields, found ${n.length}.`],o=function(e,t){let n=Math.min(e.length,t.length);for(let r=0;r<n;r++)if(e[r]!==t[r])return`First mismatch at field ${r+1}: expected ${e[r]}, found ${t[r]}.`;return e.length>t.length?`Shader block ends after field ${t.length}; expected next field ${e[t.length]}.`:t.length>e.length?`Shader block has extra field ${t.length}: ${t[e.length]}.`:null}(t,n);return o&&a.push(o),r.length&&a.push(`Missing from shader block (${r.length}): ${tf(r)}.`),i.length&&a.push(`Unexpected in shader block (${i.length}): ${tf(i)}.`),t.length<=12&&n.length<=12&&(r.length||i.length)&&(a.push(`Expected: ${t.join(`, `)}.`),a.push(`Actual: ${n.join(`, `)}.`)),`${e.moduleName}: ${e.stage} shader uniform block ${e.uniformBlockName} does not match module.uniformTypes. ${a.join(` `)}`}(r);return n.log?.error?.(i,r)(),n.throwOnError!==!1&&ed(!1,i),r}function Td(e){let t=[],n=Ed(e);for(let e of n.matchAll(Sd)){let n=e[1]?.trim()||null;t.push({blockName:e[2],body:e[3],instanceName:e[4]||null,layoutQualifier:n,hasLayoutQualifier:!!n,isStd140:!!(n&&/\blayout\s*\([^)]*\bstd140\b[^)]*\)/.exec(n))})}return t}function Ed(e){return e.replace(/\/\*[\s\S]*?\*\//g,``).replace(/\/\/.*$/gm,``)}function ef(e){return e.replace(/\s+/g,` `).trim()}function tf(e,t=8){if(e.length<=t)return e.join(`, `);let n=e.length-t;return`${e.slice(0,t).join(`, `)}, ... (${n} more)`}var nf=[RegExp(`@binding\\(\\s*(\\d+)\\s*\\)\\s*@group\\(\\s*(\\d+)\\s*\\)\\s*${nu}\\s*:\\s*([^;]+);`,`g`),RegExp(`@group\\(\\s*(\\d+)\\s*\\)\\s*@binding\\(\\s*(\\d+)\\s*\\)\\s*${nu}\\s*:\\s*([^;]+);`,`g`)];function rf(e,t=[]){let n=su(e),r=new Map;for(let e of t)r.set(of(e.name,e.group,e.location),e.moduleName);let i=[];for(let e of nf){e.lastIndex=0;let t;for(t=e.exec(n);t;){let a=e===nf[0],o=Number(t[a?1:2]),s=Number(t[a?2:1]),c=t[3]?.trim(),l=t[4],u=t[5].trim(),d=r.get(of(l,s,o));i.push(af({name:l,group:s,binding:o,owner:d?`module`:`application`,moduleName:d,accessDeclaration:c,resourceType:u})),t=e.exec(n)}}return i.sort((e,t)=>e.group===t.group?e.binding===t.binding?e.name.localeCompare(t.name):e.binding-t.binding:e.group-t.group)}function af(e){let t={name:e.name,group:e.group,binding:e.binding,owner:e.owner,kind:`unknown`,moduleName:e.moduleName,resourceType:e.resourceType};if(e.accessDeclaration){let n=e.accessDeclaration.split(`,`).map(e=>e.trim());if(n[0]===`uniform`)return{...t,kind:`uniform`,access:`uniform`};if(n[0]===`storage`){let e=n[1]||`read_write`;return{...t,kind:e===`read`?`read-only-storage`:`storage`,access:e}}}return e.resourceType===`sampler`||e.resourceType===`sampler_comparison`?{...t,kind:`sampler`,samplerKind:e.resourceType===`sampler_comparison`?`comparison`:`filtering`}:e.resourceType.startsWith(`texture_storage_`)?{...t,kind:`storage-texture`,access:function(e){return/,\s*([A-Za-z_][A-Za-z0-9_]*)\s*>$/.exec(e)?.[1]}(e.resourceType),viewDimension:sf(e.resourceType)}:e.resourceType.startsWith(`texture_`)?{...t,kind:`texture`,viewDimension:sf(e.resourceType),sampleType:function(e){if(e.startsWith(`texture_depth_`))return`depth`;if(e.includes(`<i32>`))return`sint`;if(e.includes(`<u32>`))return`uint`;if(e.includes(`<f32>`))return`float`}(e.resourceType),multisampled:e.resourceType.startsWith(`texture_multisampled_`)}:t}function of(e,t,n){return`${t}:${n}:${e}`}function sf(e){if(e.includes(`cube_array`))return`cube-array`;if(e.includes(`2d_array`))return`2d-array`;if(e.includes(`cube`))return`cube`;if(e.includes(`3d`))return`3d`;if(e.includes(`2d`))return`2d`;if(e.includes(`1d`))return`1d`}function cf(e,t=``){let n=new Map,r=Object.values(e).flatMap(e=>Object.entries(e).map(([e,t])=>`${e.slice(3)}
${t.signature}
${t.header||``}
${t.footer||``}`)),i=new Set(su(`${t}
${r.join(`
`)}`).match(/[_\p{XID_Start}][\p{XID_Continue}]*/gu));for(let t of Object.keys(e.vertex)){let r=t.slice(3);e.fragment[`fs:${r}`]&&n.set(r,{vertex:uf(`_luma_vertex_target_${r}`,i),fragment:uf(`_luma_fragment_target_${r}`,i)})}return n}function lf(e,t,n=cf(t)){if(!n.size)return e;let r=su(e),i=new Map,a=/((?:@\w+(?:\([^)]*\))?\s*)*)\bfn\s+([_\p{XID_Start}][\p{XID_Continue}]*)\s*\(/gu;for(let e=a.exec(r);e;e=a.exec(r)){let t=r.indexOf(`{`,a.lastIndex),n=t+1,o=1;for(;n<r.length&&o;n++)r[n]===`{`&&o++,r[n]===`}`&&o--;ed(t>=0&&o===0);let s=e[2],c=e.index+e[0].lastIndexOf(s),l=Array.from(r.slice(t+1,n-1).matchAll(/([_\p{XID_Start}][\p{XID_Continue}]*)\s*\(/gu),e=>e[1]);i.set(s,{name:s,start:e.index,end:n,nameStart:c,bodyStart:t,calls:l,stages:new Set,entryStage:/@vertex\b/.test(e[1])?`vertex`:/@fragment\b/.test(e[1])?`fragment`:void 0}),a.lastIndex=n}function o(e,t){let r=i.get(e);if(r&&!r.stages.has(t)){r.stages.add(t);for(let e of r.calls)o(n.get(e)?.[t]||e,t)}}for(let e of i.values())e.entryStage&&o(e.name,e.entryStage);for(let e of[`vertex`,`fragment`])for(let r of Object.keys(t[e])){let t=r.slice(3);o(n.get(t)?.[e]||t,e)}let s=new Set,c=!0;for(;c;){c=!1;for(let e of i.values())!s.has(e.name)&&e.calls.some(e=>n.has(e)||s.has(e))&&(s.add(e.name),c=!0)}let l=new Map,u=new Set(r.match(/[_\p{XID_Start}][\p{XID_Continue}]*/gu));for(let e of s)i.get(e)?.stages.size===2&&l.set(e,{vertex:uf(`_luma_vertex_helper_${e}`,u),fragment:uf(`_luma_fragment_helper_${e}`,u)});function d(e,t){return n.get(e)?.[t]||l.get(e)?.[t]||e}for(let t of[...i.values()].reverse()){if(!s.has(t.name))continue;if(!t.stages.size)throw Error(`Cannot infer WGSL target stage in ${t.name}`);let n=[],i=t.start;for(let a of t.stages){let o=e.slice(i,t.end),s=[...r.slice(t.bodyStart+1,t.end-1).matchAll(/([_\p{XID_Start}][\p{XID_Continue}]*)\s*\(/gu)];for(let e of s.reverse()){let n=t.bodyStart+1+e.index-i,r=d(e[1],a);o=o.slice(0,n)+r+o.slice(n+e[1].length)}let c=t.nameStart-i;o=o.slice(0,c)+d(t.name,a)+o.slice(c+t.name.length),n.push(o)}e=e.slice(0,i)+n.join(`
`)+e.slice(t.end)}return e}function uf(e,t){let n=e,r=0;for(;t.has(n);)n=`${e}_${++r}`;return t.add(n),n}var df=`

${fd}
`;function ff(e){return function(t){let n={};for(let r of e){let e=r.getUniforms?.(t,n);Object.assign(n,e)}return n}}function pf(e,t,n,r){for(let i in e){let a=/^(v|f)s:(#)?([\w-]+)$/.exec(i);if(a){let o=a[2],s=a[3],c=o?s===`decl`?n:r:t;c[i]=c[i]||[],c[i].push(...e[i])}else r[i]=r[i]||[],r[i].push(...e[i])}}function mf(e,t,n){let r;switch(t){case`vertex`:r=e.vs||``;break;case`fragment`:r=e.fs||``;break;case`wgsl`:r=e.source||``;break;default:ed(!1)}if(!e.name)throw Error(`Shader module must have a name`);wd(e,t,{log:n});let i=e.name.toUpperCase().replace(/[^0-9a-z]/gi,`_`),a=`// ----- MODULE ${e.name} ---------------

`;return t!==`wgsl`&&(a+=`#define MODULE_${i}
`),a+=`${r}
`}var hf=`([a-zA-Z_][a-zA-Z0-9_]*)`,gf=/^\s*\#\s*if\s+(.+?)\s*(?:\/\/.*)?$/,_f=RegExp(`^\\s*\\#\\s*ifdef\\s*${hf}\\s*$`),vf=RegExp(`^\\s*\\#\\s*ifndef\\s*${hf}\\s*(?:\\/\\/.*)?$`),yf=/^\s*\#\s*else\s*(?:\/\/.*)?$/,bf=/^\s*\#\s*endif\s*$/,xf=RegExp(`^\\s*\\#\\s*ifdef\\s*${hf}\\s*(?:\\/\\/.*)?$`),Sf=/^\s*\#\s*endif\s*(?:\/\/.*)?$/;function Cf(e,t){let n=e.split(`
`),r=[],i=[],a=!0;for(let e of n){let n=e.match(gf),o=e.match(xf)||e.match(_f),s=e.match(vf),c=e.match(yf),l=e.match(Sf)||e.match(bf);if(n){let e=wf(n[1],t?.defines||{}),r=a&&e;i.push({parentActive:a,branchTaken:e,active:r}),a=r}else if(o||s){let e=(o||s)?.[1],n=!!t?.defines?.[e],r=o?n:!n,c=a&&r;i.push({parentActive:a,branchTaken:r,active:c}),a=c}else if(c){let e=i[i.length-1];if(!e)throw Error(`Encountered #else without matching #if, #ifdef or #ifndef`);e.active=e.parentActive&&!e.branchTaken,e.branchTaken=!0,a=e.active}else l?(i.pop(),a=!i.length||i[i.length-1].active):a&&r.push(e)}if(i.length>0)throw Error(`Unterminated conditional block in shader source`);return r.join(`
`)}function wf(e,t){let n=e.trim();if(/^[+-]?\d+(?:\.\d+)?$/.test(n))return Number(n)!==0;if(n===`true`)return!0;if(n===`false`)return!1;let r=`(?:[A-Za-z_][A-Za-z0-9_]*|[+-]?\\d+(?:\\.\\d+)?)`,i=n.match(RegExp(`^(${r})\\s*(==|!=|<=|>=|<|>)\\s*(${r})$`));if(i){let e=e=>/^[A-Za-z_]/.test(e)?Number(t[e]??0):Number(e),n=e(i[1]),r=e(i[3]);switch(i[2]){case`==`:return n===r;case`!=`:return n!==r;case`<=`:return n<=r;case`>=`:return n>=r;case`<`:return n<r;case`>`:return n>r}}let a=n.match(RegExp(`^!\\s*${hf}$`));if(a)return!t[a[1]];let o=n.match(RegExp(`^${hf}$`));if(o)return!!t[o[1]];let s=n.match(RegExp(`^defined\\s*\\(\\s*${hf}\\s*\\)$`));if(s)return t[s[1]]!==void 0;let c=n.match(RegExp(`^!\\s*defined\\s*\\(\\s*${hf}\\s*\\)$`));if(c)return t[c[1]]===void 0;throw Error(`Unsupported #if expression "${e}"`)}function Tf(e){let{primitiveType:t,components:n}=_.getAttributeShaderTypeInfo(e),r=t===`i32`?`int`:t===`u32`?`uint`:`float`;return n===1?r:`${r===`int`?`i`:r===`uint`?`u`:``}vec${n}`}function Ef(e,t){let n=sp(t);if(RegExp(`\\b(?:in|attribute)\\s+(?:(?:lowp|mediump|highp)\\s+)?[A-Za-z_][A-Za-z0-9_]*\\s+${n}\\s*(?:\\[|;)`).test(e))throw Error(`ShaderPlugin vertex input "${t}" conflicts with an existing GLSL input`)}function ep(e){let t=[],n=/@location\s*\(\s*(\d+)\s*\)/g,r=n.exec(e);for(;r;)t.push(Number(r[1])),r=n.exec(e);return t}function tp(e){let t=[],n=/(?:^|,)\s*(?:@[A-Za-z_][\w]*(?:\([^)]*\))?\s*)*([A-Za-z_][\w]*)\s*:/gm,r=n.exec(e);for(;r;)t.push(r[1]),r=n.exec(e);return t}function np(e,t){let n=RegExp(`\\bstruct\\s+${sp(t)}\\s*\\{`,`g`).exec(e);if(!n)return null;let r=e.indexOf(`{`,n.index),i=ap(e,r,`{`,`}`);return i<0?null:e.slice(r+1,i)}function rp(e,t){let n=sp(t),r=RegExp(`\\b(?:var(?:<[^>]+>)?|let|const)\\s+${n}\\b`,`g`),i=r.exec(e);for(;i;){if(op(e,i.index)===0)return!0;i=r.exec(e)}return!1}function ip(e){let t=0;for(;e.has(t);)t++;return t}function ap(e,t,n,r){let i=0,a=0,o=!1;for(let s=t;s<e.length;s++){let t=e[s],c=e[s+1];if(o)t===`
`&&(o=!1);else if(a>0)t===`/`&&c===`*`?(a++,s++):t===`*`&&c===`/`&&(a--,s++);else if(t===`/`&&c===`/`)o=!0,s++;else if(t===`/`&&c===`*`)a=1,s++;else if(t===n&&i++,t===r&&--i===0)return s}return-1}function op(e,t){let n=0,r=0,i=!1;for(let a=0;a<t;a++){let t=e[a],o=e[a+1];i?t===`
`&&(i=!1):r>0?t===`/`&&o===`*`?(r++,a++):t===`*`&&o===`/`&&(r--,a++):t===`/`&&o===`/`?(i=!0,a++):t===`/`&&o===`*`?(r=1,a++):t===`{`?n++:t===`}`&&n--}return n}function sp(e){return e.replace(/[.*+?^${}()|[\]\\]/g,`\\$&`)}function cp(e,t,n){let r=RegExp(`\\bfn\\s+${Cp(t)}\\s*\\(`,`g`).exec(e);if(!r)throw Error(`ShaderPlugin interStageVariables require WGSL ${n} entry point "${t}"`);let i=e.indexOf(`(`,r.index),a=xp(e,i,`(`,`)`),o=e.indexOf(`{`,a),s=xp(e,o,`{`,`}`);if(a<0||o<0||s<0)throw Error(`Unable to parse WGSL ${n} entry point "${t}"`);return{openParenthesis:i,closeParenthesis:a,openBrace:o,closeBrace:s,parameters:e.slice(i+1,a)}}function lp(e,t){let n=up(e,t);if(!n)throw Error(`Unable to find WGSL stage I/O struct "${t}"`);return n}function up(e,t){let n=RegExp(`\\bstruct\\s+${Cp(t)}\\s*\\{`,`g`).exec(e);if(!n)return null;let r=e.indexOf(`{`,n.index),i=xp(e,r,`{`,`}`);return i<0?null:{openBrace:r,closeBrace:i,body:e.slice(r+1,i)}}function dp(e,t,n){let r=0,i=0;for(let a=t;a<n;a++){let t=fp(e,a,n);if(t!==a){a=t-1;continue}let o=e[a];if(o===`(`&&r++,o===`)`&&r--,o===`[`&&i++,o===`]`&&i--,o===`;`&&r===0&&i===0)return a}return-1}function fp(e,t,n){let r=t;if(e[r]===`/`&&e[r+1]===`/`){let t=e.indexOf(`
`,r+2);return t<0||t>n?n:t+1}if(e[r]===`/`&&e[r+1]===`*`){let t=1;for(r+=2;r<n&&t>0;)e[r]===`/`&&e[r+1]===`*`?(t++,r+=2):e[r]===`*`&&e[r+1]===`/`?(t--,r+=2):r++}return r}function pp(e,t){let n=[],r=0,i=0,a=0;for(let o=0;o<e.length;o++){let s=e[o];s===`(`&&i++,s===`)`&&i--,s===`<`&&a++,s===`>`&&a--,s===t&&i===0&&a===0&&(n.push(e.slice(r,o)),r=o+1)}return n.push(e.slice(r)),n}function mp(e){let t=[],n=/@location\s*\(\s*(\d+)\s*\)/g,r=n.exec(e);for(;r;)t.push(Number(r[1])),r=n.exec(e);return t}function hp(e){let t=[],n=/(?:^|,)\s*(?:@[A-Za-z_][\w]*(?:\([^)]*\))?\s*)*([A-Za-z_][\w]*)\s*:/gm,r=n.exec(e);for(;r;)t.push(r[1]),r=n.exec(e);return t}function gp(e,t){let n=RegExp(`\\b(?:var(?:<[^>]+>)?|let|const)\\s+${Cp(t)}\\b`,`g`),r=n.exec(e);for(;r;){if(Sp(e,r.index)===0)return!0;r=n.exec(e)}return!1}function _p(e){let t=0;for(;e.has(t);)t++;return t}function vp(e){let{primitiveType:t,components:n}=_.getAttributeShaderTypeInfo(e),r=t===`u32`?`0u`:t===`i32`?`0`:`0.0`;return n===1?r:`${Tf(e)}(${r})`}function yp(e){let{primitiveType:t,components:n}=_.getAttributeShaderTypeInfo(e),r=`${t}(0)`;return n===1?r:`${e}(${r})`}function bp(e,t){if(RegExp(`\\b(?:flat\\s+|smooth\\s+)?(?:in|out|varying)\\s+(?:(?:lowp|mediump|highp)\\s+)?[A-Za-z_][A-Za-z0-9_]*\\s+${Cp(t)}\\s*(?:\\[|;)`).test(e))throw Error(`ShaderPlugin varying "${t}" conflicts with existing GLSL stage I/O`)}function xp(e,t,n,r){let i=0,a=0,o=!1;for(let s=t;s<e.length;s++){let t=e[s],c=e[s+1];if(o)t===`
`&&(o=!1);else if(a>0)t===`/`&&c===`*`?(a++,s++):t===`*`&&c===`/`&&(a--,s++);else if(t===`/`&&c===`/`)o=!0,s++;else if(t===`/`&&c===`*`)a=1,s++;else if(t===n&&i++,t===r&&--i===0)return s}return-1}function Sp(e,t){let n=0;for(let r=0;r<t;r++){let i=fp(e,r,t);i===r?(e[r]===`{`&&n++,e[r]===`}`&&n--):r=i-1}return n}function Cp(e){return e.replace(/[.*+?^${}()|[\]\\]/g,`\\$&`)}function wp(e,t,n=`glsl`){let r=``;for(let i in e){let a=e[i],o=a.returnType||`void`,s=n===`wgsl`?`fn`:o,c=n===`wgsl`&&o!==`void`?` -> ${o}`:``;if(r+=`${s} ${a.signature}${c} {
`,a.header&&(r+=`  ${a.header}`),t[i]){let e=t[i];e.sort((e,t)=>e.order-t.order);for(let t of e)r+=`  ${t.injection}
`}a.footer&&(r+=`  ${a.footer}`),r+=`}
`}return r}function Tp(e,t=[],n=`glsl`){let r={vertex:{},fragment:{}};for(let t of e){let e=t[n];if(e){let n=t.stage===`vertex`?`vs`:`fs`;r[t.stage][`${n}:${t.name}`]={...e,signature:`${t.name}(${e.parameters})`}}}for(let e of t){let t=Tp([e],[],n);for(let e of[`vertex`,`fragment`])for(let[n,i]of Object.entries(t[e])){let t=r[e][n];if(t&&(t.signature!==i.signature||(t.returnType||`void`)!==(i.returnType||`void`)))throw Error(`Conflicting ShaderPlugin injection target ${n}`);r[e][n]=t||i}}return r}function Ep(e,t){return!!(t.startsWith(`vs:`)?e.vertex:e.fragment)[t]}function em(e,t,n){let r=n===`vertex`?`vs:`:n===`fragment`?`fs:`:null;for(let n in t)if((!r||n.startsWith(r))&&!Ep(e,n)){let e=[...new Set(t[n].map(e=>e.pluginName).filter(Boolean))];throw Error(`Unknown shader injection target ${n}${e.length?` (plugins: ${e.join(`, `)})`:``}`)}}function tm(e,t,n=cf(e)){return[`vertex`,`fragment`].map(r=>wp(Object.fromEntries(Object.entries(e[r]).map(([e,t])=>{let i=e.slice(3),a=n.get(i)?.[r]||i;return[e,{...t,signature:a+t.signature.slice(i.length)}]})),t,`wgsl`)).join(``)}function nm(e,t){let{module:n,context:r,bindingAssignments:i,relocationState:a}=t,{match:o,bindingToken:s,groupToken:c,name:l}=e,u=Number(c);if(s===`auto`){let e=function(e,t,n){let r=t.get(e)||new Set,i=n??(e===0?100:r.size>0?Math.max(...r)+1:0);for(;r.has(i);)i++;return i}(u,r.usedBindingsByGroup,a.nextHintedBindingLocation??void 0);return im(n.name,u,e,l),am(r.usedBindingsByGroup,u,e,`module "${n.name}" binding "${l}"`),i.push({moduleName:n.name,name:l,group:u,location:e}),a.nextHintedBindingLocation!==null&&(a.nextHintedBindingLocation=e+1),o.replace(/@binding\(\s*auto\s*\)/,`@binding(${e})`)}let d=Number(s);return i.push({moduleName:n.name,name:l,group:u,location:d}),o}function rm(e,t,n){if(e===0&&t>=100)throw Error(`Application binding "${n}" in group 0 uses reserved binding ${t}. Application-owned explicit group-0 bindings must stay below 100.`)}function im(e,t,n,r){if(t===0&&n<100)throw Error(`Module "${e}" binding "${r}" in group 0 uses reserved application binding ${n}. Module-owned explicit group-0 bindings must be 100 or higher.`)}function am(e,t,n,r){let i=e.get(t)||new Set;if(i.has(n))throw Error(`Duplicate WGSL binding assignment for ${r}: group ${t}, binding ${n}.`);i.add(n),e.set(t,i)}function om(e,t){let n=t.get(e)||new Set,r=0;for(;n.has(r);)r++;return r}function sm(e,t=`unnamed`){let n=/#define[^\S\r\n]*SHADER_NAME[^\S\r\n]*([A-Za-z0-9_-]+)\s*/.exec(e);return n?n[1]:t}var cm=[[/^(#version[ \t]+(100|300[ \t]+es))?[ \t]*\n/,`#version 300 es
`],[/\btexture(2D|2DProj|Cube)Lod(EXT)?\(/g,`textureLod(`],[/\btexture(2D|2DProj|Cube)(EXT)?\(/g,`texture(`]],lm=[...cm,[fm(`attribute`),`in $1`],[fm(`varying`),`out $1`]],um=[...cm,[fm(`varying`),`in $1`]];function dm(e,t){for(let[n,r]of t)e=e.replace(n,r);return e}function fm(e){return RegExp(`\\b${e}[ \\t]+(\\w+[ \\t]+\\w+(\\[\\w+\\])?;)`,`g`)}var pm=`precision highp float;
`;function mm(e,t){let{source:n,stage:r,language:i=`glsl`,modules:a,defines:o={},injectionTargets:s=[],inject:c={},pluginInjections:l={},pluginVertexInputs:u={},pluginInterStageVariables:d={},prologue:f=!0,log:p}=t;ed(typeof n==`string`,`shader source must be a string`);let m=i===`glsl`?function(e,t){return{name:sm(e,t),language:`glsl`,version:function(e){let t=100,n=e.match(/[^\s]+/g);if(n&&n.length>=2&&n[0]===`#version`){let e=parseInt(n[1],10);Number.isFinite(e)&&(t=e)}if(t!==100&&t!==300)throw Error(`Invalid GLSL version ${t}`);return t}(e)}}(n).version:-1,h=e.shaderLanguageVersion,g=m===100?`#version 100`:`#version 300 es`,_=n.split(`
`).slice(1).join(`
`),v={};a.forEach(e=>{Object.assign(v,e.defines)}),Object.assign(v,o);let y=``;i===`glsl`&&(y=f?`${g}

// ----- PROLOGUE -------------------------
#define SHADER_TYPE_${r.toUpperCase()}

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
${r===`fragment`?pm:``}

// ----- APPLICATION DEFINES -------------------------

${hm(v)}

`:`${g}
`);let b=Tp(s,t.pluginInjectionTargets,`glsl`),x={},S={},C={};pf(l,x,S,C),pf(Array.isArray(c)?pd(c,`glsl`):{},x,S,C);let w=Array.isArray(c)?{}:c;for(let e in w){let t=typeof w[e]==`string`?{injection:w[e],order:0}:w[e],n=/^(v|f)s:(#)?([\w-]+)$/.exec(e);if(n){let r=n[2],i=n[3];r?i===`decl`?S[e]=[...S[e]||[],t]:C[e]=[...C[e]||[],t]:x[e]=[...x[e]||[],t]}else C[e]=[...C[e]||[],t]}if(r===`vertex`){let e=function(e,t){let n=[];for(let[r,i]of Object.entries(t))Ef(e,r),n.push(`in ${Tf(i)} ${r};`);return n.join(`
`)}(_,u);e&&(y+=`${e}
`)}let T=function(e,t,n){let r=[],i=[];for(let[a,o]of Object.entries(n)){bp(e,a);let n=o.interpolation===`flat`?`flat `:``,s=t===`vertex`?`out`:`in`;r.push(`${n}${s} ${Tf(o.type)} ${a};`),t===`vertex`&&i.push(`${a} = ${vp(o.type)};`)}return{declarations:r.join(`
`),initialization:i.join(`
`)}}(_,r,d);T.declarations&&(y+=`${T.declarations}
`),T.initialization&&(C[`vs:#main-start`]=C[`vs:#main-start`]||[],C[`vs:#main-start`].push({injection:T.initialization,order:-(2**53-1)}));for(let e of a){p&&od(e,_,p);let t=mf(e,r,p);y+=t}return em(b,x,r),y+=`// ----- MAIN SHADER SOURCE -------------------------`,y+=df,y=md(y,r,S),y+=wp(b[r],x),y+=_,y=md(y,r,C),i===`glsl`&&m!==h&&(y=function(e,t){if(Number(e.match(/^#version[ \t]+(\d+)/m)?.[1]||100)!==300)throw Error(`luma.gl v9 only supports GLSL 3.00 shader sources`);switch(t){case`vertex`:return e=dm(e,lm);case`fragment`:return e=dm(e,um);default:throw Error(t)}}(y,r)),i===`glsl`&&function(e,t,n,r){let i=Td(e).filter(e=>!e.isStd140),a=new Set;for(let e of i){if(a.has(e.blockName))continue;a.add(e.blockName);let r=e.hasLayoutQualifier?`declares ${ef(e.layoutQualifier)} instead of layout(std140)`:`does not declare layout(std140)`,i=`${t} shader uniform block ${e.blockName} ${r}. luma.gl host-side shader block packing assumes explicit layout(std140) for GLSL uniform blocks. Add \`layout(std140)\` to the block declaration.`;n?.warn?.(i,e)()}return i}(y,r,p),y.trim()}function hm(e={}){let t=``;for(let n in e){let r=e[n];(r||Number.isFinite(r))&&(t+=`#define ${n.toUpperCase()} ${e[n]}
`)}return t}var gm=class{_shaderTranspilers=new Map;_injectionTargets=[];_defaultModules=[];addShaderTranspiler(e){this._shaderTranspilers.set(e.sourceLanguage,e)}removeShaderTranspiler(e){this._shaderTranspilers.delete(e)}_transpileShader(e,t,n,r){let i=e.sourceLanguage||this.shaderLanguage;if(i===this.shaderLanguage)return ed(!sd(t).some(e=>e.sourceLanguage&&e.sourceLanguage!==this.shaderLanguage)),{code:n||``,modules:t};let a=this._shaderTranspilers.get(i);ed(a);let o=sd(t);ed(!o.some(e=>e.sourceLanguage&&e.sourceLanguage!==i&&e.sourceLanguage!==this.shaderLanguage));let s=o.filter(e=>e.sourceLanguage===i).map(e=>e.source||``).join(`
`),c={vertex:e.vertexEntryPoint,fragment:e.fragmentEntryPoint,compute:e.computeEntryPoint},l=n==null?{code:``}:a.transpile({source:[s,n].filter(Boolean).join(`
`),target:this.shaderLanguage,stage:r,entryPoints:c,platformInfo:e.platformInfo}),u=o.map(e=>({...e,dependencies:void 0,...e.sourceLanguage===i?{source:void 0,vs:void 0,fs:void 0}:{}}));return{...l,modules:u}}addDefaultModule(e){this._defaultModules.find(t=>t.name===(typeof e==`string`?e:e.name))||this._defaultModules.push(e)}removeDefaultModule(e){let t=typeof e==`string`?e:e.name;this._defaultModules=this._defaultModules.filter(e=>e.name!==t)}addShaderInjectionTarget(e){this._injectionTargets.push(e)}resetShaderInjectionTargets(){this._injectionTargets.length=0}_getModuleList(e=[]){let t=Array(this._defaultModules.length+e.length),n={},r=0;for(let e=0,i=this._defaultModules.length;e<i;++e){let i=this._defaultModules[e],a=i.name;t[r++]=i,n[a]=!0}for(let i=0,a=e.length;i<a;++i){let a=e[i],o=a.name;n[o]||(t[r++]=a,n[o]=!0)}return t.length=r,id(t),t}},_m=class extends gm{shaderLanguage=`glsl`;assembleGLSLShaderPair(e){let t=this._getModuleList(e.modules),n=[...this._injectionTargets,...e.injectionTargets||[]],r=this._transpileShader(e,t,e.vs,`vertex`),i=this._transpileShader(e,t,e.fs,`fragment`);return{...function(e){let{vs:t,fs:n}=e,r=sd(e.modules||[]);return{vs:mm(e.platformInfo,{...e,source:t,stage:`vertex`,modules:r}),fs:mm(e.platformInfo,{...e,source:n,stage:`fragment`,modules:r}),getUniforms:ff(r)}}({...e,vs:r.code,fs:e.fs==null?void 0:i.code,modules:r.modules,injectionTargets:n}),modules:t}}},vm=class{byteLimit;entries=new Map;bytes=0;constructor(e=8388608){this.byteLimit=e}get(e){let t=this.entries.get(e);if(t)return this.entries.delete(e),this.entries.set(e,t),structuredClone(t.output)}put(e,t){let n=2*(e.length+JSON.stringify(t).length);if(!(n>this.byteLimit||this.entries.has(e))){this.entries.set(e,{output:structuredClone(t),bytes:n}),this.bytes+=n;for(let[e,t]of this.entries){if(this.bytes<=this.byteLimit)break;this.entries.delete(e),this.bytes-=t.bytes}}}},ym=class e extends gm{_cache=new vm;shaderLanguage=`wgsl`;assembleWGSLShader(t){let n=this._getModuleList(t.modules),r=[...this._injectionTargets,...t.injectionTargets||[]],i=this._transpileShader(t,n,t.source,t.shaderStage??(t.computeEntryPoint?`compute`:void 0)),a={vertex:i.entryPoints?.vertex??t.vertexEntryPoint,fragment:i.entryPoints?.fragment??t.fragmentEntryPoint,compute:i.entryPoints?.compute??t.computeEntryPoint},o=e.getShaderPreprocessorDefines(t,n),s=t.cacheWGSL!==!1&&t.platformInfo.shaderLanguage===`wgsl`&&!t.shaderStage&&!a.compute?sd(i.modules||[]):void 0,c=s&&!s.some(e=>e.deprecations?.length)?function(e){let t=!0,n=JSON.stringify(e,(e,n)=>(typeof n==`number`&&!Number.isFinite(n)&&(t=!1),n));return t?n:``}([i.code,s.map(e=>[e.name,e.source,e.firstBindingSlot,e.uniformTypes]),o,r,t.pluginInjectionTargets,t.inject,t.pluginInjections,t.pluginVertexInputs,t.pluginInterStageVariables,a,t.scanVertexAttributes]):``,l=c&&this._cache.get(c);if(l&&s)return{...l,modules:n,entryPoints:a,getUniforms:ff(s)};let u=t.platformInfo.shaderLanguage===`wgsl`&&i.code?Cf(i.code,{defines:o}):i.code,{source:d,getUniforms:f,bindingAssignments:p}=function(e){let t=sd(e.modules||[]),{source:n,bindingAssignments:r}=function(e,t){let{source:n,stage:r,modules:i,defines:a={},injectionTargets:o=[],inject:s={},pluginInjections:c={},pluginVertexInputs:l={},pluginInterStageVariables:u={},vertexEntryPoint:d=`vertexMain`,fragmentEntryPoint:f=`fragmentMain`,log:p}=t;ed(typeof n==`string`,`shader source must be a string`);let m=function(e,t,n){let r=Object.entries(n);if(r.length===0)return{source:e,declarations:``,initialization:``};let i=function(e,t){let n=RegExp(`\\bfn\\s+${sp(t)}\\s*\\(`,`g`).exec(e);if(!n)throw Error(`ShaderPlugin vertex inputs require WGSL vertex entry point "${t}"`);let r=e.indexOf(`(`,n.index),i=ap(e,r,`(`,`)`);if(i<0)throw Error(`Unable to parse WGSL vertex entry point "${t}" parameters`);return{openParenthesis:r,closeParenthesis:i}}(e,t),a=e.slice(i.openParenthesis+1,i.closeParenthesis),o=function(e,t){let n=ep(t),r=new Set(tp(t)),i=function(e){let t=[],n=/:\s*([A-Za-z_][\w]*)\b/g,r=n.exec(e);for(;r;)t.push(r[1]),r=n.exec(e);return t}(t);for(let t of i){let i=np(e,t);if(i!==null){n.push(...ep(i));for(let e of tp(i))r.add(e)}}return{locations:n,names:r}}(e,a),s=new Set(o.locations),c=[],l=[],u=[];for(let[t,n]of r){if(o.names.has(t)||rp(e,t))throw Error(`ShaderPlugin vertex input "${t}" conflicts with an existing WGSL shader input or variable`);let r=ip(s);s.add(r);let i=`_luma_${t}`;c.push(`@location(${r}) ${i}: ${n}`),l.push(`var<private> ${t}: ${n};`),u.push(`${t} = ${i};`)}let d=a.trim()?`,
  `:`
  `,f=a.trim()?``:`
`,p=`${a}${d}${c.join(`,
  `)}${f}`;return{source:e.slice(0,i.openParenthesis+1)+p+e.slice(i.closeParenthesis),declarations:l.join(`
`),initialization:u.join(`
`)}}(Cf(n,{defines:a}),d,l),h=function(e,t,n,r){let i=Object.entries(r);if(i.length===0)return{source:e,declarations:``,vertexInitialization:``,fragmentInitialization:``};let a=e,o=cp(a,t,`vertex`),s=function(e,t){let n=e.slice(t.closeParenthesis+1,t.openBrace),r=/->\s*([A-Za-z_][\w]*)\s*$/.exec(n.trim());if(!r||up(e,r[1])===null)throw Error(`ShaderPlugin interStageVariables require the WGSL vertex entry point to return a named struct`);return r[1]}(a,o),c=cp(a,n,`fragment`),l=function(e,t){let n=[];for(let r of pp(su(t.parameters),`,`)){let t=/(?:@[A-Za-z_][\w]*(?:\([^)]*\))?\s*)*([A-Za-z_][\w]*)\s*:\s*([A-Za-z_][\w]*)\s*$/.exec(r.trim());t&&up(e,t[2])&&n.push({name:t[1],type:t[2]})}if(n.length>1)throw Error(`ShaderPlugin interStageVariables require exactly one named WGSL fragment input struct; found ${n.length}`);return n[0]||null}(a,c),u=lp(a,s),d=l?lp(a,l.type):null,f=new Set([...hp(o.parameters),...hp(u.body),...hp(c.parameters),...hp(d?.body||``)]),p=new Set([...mp(u.body),...mp(d?.body||``),...mp(c.parameters)]),m=[],h=[],g=[],_=[],v=[];for(let[e,t]of i){if(f.has(e)||gp(a,e))throw Error(`ShaderPlugin varying "${e}" conflicts with existing WGSL stage I/O or a module variable`);let n=_p(p);p.add(n);let r=t.interpolation===`flat`?` @interpolate(flat)`:``;if(m.push(`  @location(${n})${r} ${e}: ${t.type},`),g.push(`var<private> ${e}: ${t.type};`),_.push(`${e} = ${yp(t.type)};`),l)v.push(`${e} = ${l.name}.${e};`);else{let i=`_luma_${e}`;if(f.has(i))throw Error(`ShaderPlugin varying "${e}" conflicts with a generated fragment parameter`);h.push(`@location(${n})${r} ${i}: ${t.type}`),v.push(`${e} = ${i};`)}}(function(e,t,n,r){let i=RegExp(`\\b${Cp(t)}\\s*\\(`,`g`),a=i.exec(e);for(;a;){if(a.index<n||a.index>r)throw Error(`ShaderPlugin varying output struct "${t}" is constructed outside the selected vertex entry point`);a=i.exec(e)}})(a,s,o.openBrace,o.closeBrace),a=function(e,t,n,r){let i=RegExp(`\\b${Cp(t)}\\s*\\(`,`g`),a=[],o=i.exec(e);for(;o;){if(o.index>n.openBrace&&o.index<n.closeBrace){let r=e.indexOf(`(`,o.index),i=xp(e,r,`(`,`)`);if(i<0||i>n.closeBrace)throw Error(`Unable to parse WGSL output constructor "${t}"`);a.push({openParenthesis:r,closeParenthesis:i})}o=i.exec(e)}for(let t of a.sort((e,t)=>t.closeParenthesis-e.closeParenthesis)){let n=e.slice(t.openParenthesis+1,t.closeParenthesis).trim()?`, `:``;e=e.slice(0,t.closeParenthesis)+n+r.join(`, `)+e.slice(t.closeParenthesis)}return e}(a,s,o,i.map(([e])=>e)),o=cp(a,t,`vertex`),a=function(e,t,n){let r=function(e,t,n){let r=[],i=t;for(;i<n;)if(i=fp(e,i,n),e.slice(i,i+6)===`return`&&!/[A-Za-z0-9_]/.test(e[i+6]||``)){let t=i+6,a=dp(e,t,n);if(a<0)throw Error(`Unable to parse WGSL return statement in selected vertex entry point`);r.push({start:i,expressionStart:t,semicolon:a}),i=a+1}else i++;return r}(e,t.openBrace+1,t.closeBrace);for(let t=r.length-1;t>=0;t--){let i=r[t],a=e.slice(i.expressionStart,i.semicolon).trim();if(!a)throw Error(`ShaderPlugin varying vertex entry point cannot use an empty return`);let o=`_luma_vertexOutput${t}`,s=`{
var ${o} = ${a};
${n.map(e=>`${o}.${e} = ${e};`).join(`
`)}
return ${o};
}`;e=e.slice(0,i.start)+s+e.slice(i.semicolon+1)}return e}(a,o,i.map(([e])=>e));let y=(!l||s===l.type?[s]:[s,l.type]).map(e=>lp(a,e).closeBrace).sort((e,t)=>t-e);for(let e of y)a=a.slice(0,e)+`${m.join(`
`)}
`+a.slice(e);if(c=cp(a,n,`fragment`),h.length){let e=c.parameters,t=su(e).trimEnd();if(t.trim()&&!t.endsWith(`,`)){let n=t.length;e=`${e.slice(0,n)},${e.slice(n)}`}a=a.slice(0,c.openParenthesis+1)+e+`
  `+h.join(`,
  `)+`
`+a.slice(c.closeParenthesis)}return{source:a,declarations:g.join(`
`),vertexInitialization:_.join(`
`),fragmentInitialization:v.join(`
`)}}(m.source,d,f,u),g=h.source,_=``,v=Tp(o,t.pluginInjectionTargets,`wgsl`),y={},b={},x={};pf(c,y,b,x),pf(Array.isArray(s)?pd(s,`wgsl`):{},y,b,x);let S=Array.isArray(s)?{}:s;for(let e in S){let t=typeof S[e]==`string`?{injection:S[e],order:0}:S[e],n=/^(v|f)s:(#)?([\w-]+)$/.exec(e);if(n){let r=n[2],i=n[3];r?i===`decl`?b[e]=[...b[e]||[],t]:x[e]=[...x[e]||[],t]:y[e]=[...y[e]||[],t]}else x[e]=[...x[e]||[],t]}(function(e,t,n,r){e&&(n[`vs:#decl`]=n[`vs:#decl`]||[],n[`vs:#decl`].push({injection:e,order:-(2**53-1)})),t&&(r[`vs:#main-start`]=r[`vs:#main-start`]||[],r[`vs:#main-start`].push({injection:t,order:-(2**53-1)}))})(m.declarations,m.initialization,b,x),function(e,t,n){e.declarations&&(t[`vs:#decl`]=t[`vs:#decl`]||[],t[`vs:#decl`].push({injection:e.declarations,order:-(2**53-1)})),e.vertexInitialization&&(n[`vs:#main-start`]=n[`vs:#main-start`]||[],n[`vs:#main-start`].push({injection:e.vertexInitialization,order:-(2**53-1)})),e.fragmentInitialization&&(n[`fs:#main-start`]=n[`fs:#main-start`]||[],n[`fs:#main-start`].push({injection:e.fragmentInitialization,order:-(2**53-1)}))}(h,b,x),em(v,y);let C=i.map(e=>({module:e,source:Cf(mf(e,`wgsl`,p),{defines:a})})),w=function(e){let t=lu(e,iu),n=new Map;for(let e of t){if(e.bindingToken===`auto`)continue;let t=Number(e.bindingToken),r=Number(e.groupToken);rm(r,t,e.name),am(n,r,t,`application binding "${e.name}"`)}let r={sawSupportedBindingDeclaration:t.length>0},i=uu(e,iu,e=>function(e,t,n){let{match:r,bindingToken:i,groupToken:a,name:o}=e,s=Number(a);if(i===`auto`){let e=om(s,t);return rm(s,e,o),am(t,s,e,`application binding "${o}"`),r.replace(/@binding\(\s*auto\s*\)/,`@binding(${e})`)}return n.sawSupportedBindingDeclaration=!0,r}(e,n,r));if(du(e)&&!r.sawSupportedBindingDeclaration)throw Error(`Unsupported @binding(auto) declaration form in application WGSL. Use adjacent "@group(N)" and "@binding(auto)" decorators followed by a bindable "var" declaration.`);return{source:i}}(g),T=function(e){let t=new Map;for(let n of lu(e,au)){let e=Number(n.bindingToken),r=Number(n.groupToken);rm(r,e,n.name),am(t,r,e,`application binding "${n.name}"`)}return t}(w.source);for(let{module:e,source:t}of C)for(let n of lu(t,ru)){let t=Number(n.groupToken);if(n.bindingToken===`auto`)continue;let r=Number(n.bindingToken);im(e.name,t,r,n.name),am(T,t,r,`module "${e.name}" binding "${n.name}"`)}let E=[],D=C.map(({module:e,source:t})=>{let n=function(e,t,n){let r=[],i={sawSupportedBindingDeclaration:lu(e,ru).length>0,nextHintedBindingLocation:typeof t.firstBindingSlot==`number`?t.firstBindingSlot:null},a=uu(e,ru,e=>nm(e,{module:t,context:n,bindingAssignments:r,relocationState:i}));if(du(e)&&!i.sawSupportedBindingDeclaration)throw Error(`Unsupported @binding(auto) declaration form in module "${t.name}". Use adjacent "@group(N)" and "@binding(auto)" decorators followed by a bindable "var" declaration.`);return{source:a,bindingAssignments:r}}(t,e,{usedBindingsByGroup:T});return E.push(...n.bindingAssignments),{module:e,source:n.source}});for(let{module:e,source:t}of D)p&&od(e,g,p),_+=t;_+=df,_=md(_,r,function(e){let t=[...e[`vs:#decl`]||[],...e[`fs:#decl`]||[]];return t.length?{"vs:#decl":t}:{}}(b),!1,`wgsl`,{vertex:d,fragment:f});let O=cf(v,[_,w.source,...Object.values(y).flat().map(e=>e.injection),...Object.values(x).flat().map(e=>e.injection)].join(`
`));return _+=tm(v,y,O),_+=function(e){if(e.length===0)return``;let t=`// ----- MODULE WGSL BINDING ASSIGNMENTS ---------------
`;for(let n of e)t+=`// ${n.moduleName}.${n.name} -> @group(${n.group}) @binding(${n.location})
`;return t+=`
`}(E),_+=w.source,_=md(_,r,x,!1,`wgsl`,{vertex:d,fragment:f}),_=lf(_,v,O),function(e){let t=function(e,t){return lu(e,t===ru||t===iu?ou:t).find(e=>e.bindingToken===`auto`)}(e,ru);if(!t)return;let n=function(e,t){let n=/^\/\/ ----- MODULE ([^\n]+) ---------------$/gm,r,i;for(i=n.exec(e);i&&i.index<=t;)r=i[1],i=n.exec(e);return r}(e,t.index);throw n?Error(`Unresolved @binding(auto) for module "${n}" binding "${t.name}" remained in assembled WGSL source.`):function(e,t){let n=e.indexOf(df);return n>=0?t>n:!0}(e,t.index)?Error(`Unresolved @binding(auto) for application binding "${t.name}" remained in assembled WGSL source.`):Error(`Unresolved @binding(auto) remained in assembled WGSL source near "${t.match.replace(/\s+/g,` `).trim()}".`)}(_),{source:_,bindingAssignments:E}}(e.platformInfo,{...e,source:e.source,stage:`vertex`,modules:t});return{source:n,getUniforms:ff(t),bindingAssignments:r}}({...t,source:u,vertexEntryPoint:a.vertex,fragmentEntryPoint:a.fragment,defines:o,modules:i.modules,injectionTargets:r}),m=t.platformInfo.shaderLanguage===`wgsl`?Cf(d,{defines:o}):d,h={source:m,bindingAssignments:p,bindingTable:rf(m,p),shaderLayout:fu(m,{vertexEntryPoint:a.vertex,scanVertexAttributes:t.scanVertexAttributes})};return c&&this._cache.put(c,h),{...h,entryPoints:a,getUniforms:f,modules:n}}static getShaderPreprocessorDefines(t,n){return{...e.getPlatformPreprocessorDefines(t.platformInfo),...n.reduce((e,t)=>(Object.assign(e,t.defines),e),{}),...t.defines}}static getPlatformPreprocessorDefines(e){let t=e.limits||{};return{LUMA_SUPPORTS_VERTEX_STORAGE_BUFFERS:e.type===`webgpu`&&(t.maxStorageBuffersInVertexStage||0)>0,LUMA_FP32_TAN_PRECISION_WORKAROUND:e.type===`webgpu`&&e.gpu.toLowerCase()!==`nvidia`&&e.gpu.toLowerCase()!==`amd`,LUMA_FP64_INTEGER_ARITHMETIC:e.type===`webgpu`&&e.gpu.toLowerCase()===`apple`}}},bm=`#version 300 es
out vec4 transform_output;
void main() {
  transform_output = vec4(0);
}`,xm=class extends Array{clone(){return new this.constructor().copy(this)}fromArray(e,t=0){for(let n=0;n<this.ELEMENTS;++n)this[n]=e[n+t];return this.check()}toArray(e=[],t=0){for(let n=0;n<this.ELEMENTS;++n)e[t+n]=this[n];return e}toObject(e){return e}from(e){return Array.isArray(e)?this.copy(e):this.fromObject(e)}to(e){return e===this?this:c(e)?this.toArray(e):this.toObject(e)}toTarget(e){return e?this.to(e):this}toString(){return this.formatString(l)}formatString(e){let t=``;for(let n=0;n<this.ELEMENTS;++n)t+=(n>0?`, `:``)+a(this[n],e);return`${e.printTypes?this.constructor.name:``}[${t}]`}equals(e){if(!e||this.length!==e.length)return!1;for(let t=0;t<this.ELEMENTS;++t)if(!d(this[t],e[t]))return!1;return!0}exactEquals(e){if(!e||this.length!==e.length)return!1;for(let t=0;t<this.ELEMENTS;++t)if(this[t]!==e[t])return!1;return!0}negate(){for(let e=0;e<this.ELEMENTS;++e)this[e]=-this[e];return this.check()}lerp(e,t,n){if(n===void 0)return this.lerp(this,e,t);for(let r=0;r<this.ELEMENTS;++r){let i=e[r],a=typeof t==`number`?t:t[r];this[r]=i+n*(a-i)}return this.check()}min(e){for(let t=0;t<this.ELEMENTS;++t)this[t]=Math.min(e[t],this[t]);return this.check()}max(e){for(let t=0;t<this.ELEMENTS;++t)this[t]=Math.max(e[t],this[t]);return this.check()}clamp(e,t){for(let n=0;n<this.ELEMENTS;++n)this[n]=Math.min(Math.max(this[n],e[n]),t[n]);return this.check()}add(...e){for(let t of e)for(let e=0;e<this.ELEMENTS;++e)this[e]+=t[e];return this.check()}subtract(...e){for(let t of e)for(let e=0;e<this.ELEMENTS;++e)this[e]-=t[e];return this.check()}scale(e){if(typeof e==`number`)for(let t=0;t<this.ELEMENTS;++t)this[t]*=e;else for(let t=0;t<this.ELEMENTS&&t<e.length;++t)this[t]*=e[t];return this.check()}multiplyByScalar(e){for(let t=0;t<this.ELEMENTS;++t)this[t]*=e;return this.check()}check(){if(l.debug&&!this.validate())throw Error(`math.gl: ${this.constructor.name} some fields set to invalid numbers'`);return this}validate(){let e=this.length===this.ELEMENTS;for(let t=0;t<this.ELEMENTS;++t)e&&=Number.isFinite(this[t]);return e}};function Sm(e){if(!Number.isFinite(e))throw Error(`Invalid number ${JSON.stringify(e)}`);return e}function Cm(e,t,n=``){if(l.debug&&!function(e,t){if(e.length!==t)return!1;for(let t=0;t<e.length;++t)if(!Number.isFinite(e[t]))return!1;return!0}(e,t))throw Error(`math.gl: ${n} some fields set to invalid numbers'`);return e}var wm=class extends xm{toString(){let e=`[`;if(l.printRowMajor){e+=`row-major:`;for(let t=0;t<this.RANK;++t)for(let n=0;n<this.RANK;++n)e+=` ${this[n*this.RANK+t]}`}else{e+=`column-major:`;for(let t=0;t<this.ELEMENTS;++t)e+=` ${this[t]}`}return e+=`]`}getElementIndex(e,t){return t*this.RANK+e}getElement(e,t){return this[t*this.RANK+e]}setElement(e,t,n){return this[t*this.RANK+e]=Sm(n),this}getColumn(e,t=Array(this.RANK).fill(-0)){let n=e*this.RANK;for(let e=0;e<this.RANK;++e)t[e]=this[n+e];return t}setColumn(e,t){let n=e*this.RANK;for(let e=0;e<this.RANK;++e)this[n+e]=t[e];return this}};function Tm(e,t){if(!e)throw Error(`math.gl assertion ${t}`)}var Em=class extends xm{get x(){return this[0]}set x(e){this[0]=Sm(e)}get y(){return this[1]}set y(e){this[1]=Sm(e)}len(){return Math.sqrt(this.lengthSquared())}magnitude(){return this.len()}lengthSquared(){let e=0;for(let t=0;t<this.ELEMENTS;++t)e+=this[t]*this[t];return e}magnitudeSquared(){return this.lengthSquared()}distance(e){return Math.sqrt(this.distanceSquared(e))}distanceSquared(e){let t=0;for(let n=0;n<this.ELEMENTS;++n){let r=this[n]-e[n];t+=r*r}return Sm(t)}dot(e){let t=0;for(let n=0;n<this.ELEMENTS;++n)t+=this[n]*e[n];return Sm(t)}normalize(){let e=this.magnitude();if(e!==0)for(let t=0;t<this.ELEMENTS;++t)this[t]/=e;return this.check()}multiply(...e){for(let t of e)for(let e=0;e<this.ELEMENTS;++e)this[e]*=t[e];return this.check()}divide(...e){for(let t of e)for(let e=0;e<this.ELEMENTS;++e)this[e]/=t[e];return this.check()}lengthSq(){return this.lengthSquared()}distanceTo(e){return this.distance(e)}distanceToSquared(e){return this.distanceSquared(e)}getComponent(e){return Tm(e>=0&&e<this.ELEMENTS,`index is out of range`),Sm(this[e])}setComponent(e,t){return Tm(e>=0&&e<this.ELEMENTS,`index is out of range`),this[e]=t,this.check()}addVectors(e,t){return this.copy(e).add(t)}subVectors(e,t){return this.copy(e).subtract(t)}multiplyVectors(e,t){return this.copy(e).multiply(t)}addScaledVector(e,t){for(let n=0;n<this.ELEMENTS;++n)this[n]+=e[n]*t;return this.check()}};function eh(e,t,n){return e[0]=t[0]+n[0],e[1]=t[1]+n[1],e}function th(e,t,n,r){let i=t[0],a=t[1];return e[0]=i+r*(n[0]-i),e[1]=a+r*(n[1]-a),e}function nh(e,t,n){let r=t[0],i=t[1];return e[0]=n[0]*r+n[4]*i+n[12],e[1]=n[1]*r+n[5]*i+n[13],e}var rh=function(e,t,n){return e[0]=t[0]-n[0],e[1]=t[1]-n[1],e};function ih(e,t,n){let r=t[0],i=t[1],a=n[3]*r+n[7]*i||1;return e[0]=(n[0]*r+n[4]*i)/a,e[1]=(n[1]*r+n[5]*i)/a,e}function ah(e,t,n){let r=t[0],i=t[1],a=t[2],o=n[3]*r+n[7]*i+n[11]*a||1;return e[0]=(n[0]*r+n[4]*i+n[8]*a)/o,e[1]=(n[1]*r+n[5]*i+n[9]*a)/o,e[2]=(n[2]*r+n[6]*i+n[10]*a)/o,e}function oh(e,t,n){let r=t[0],i=t[1],a=t[2],o=n[3]*r+n[7]*i+n[11]*a+n[15];return o||=1,e[0]=(n[0]*r+n[4]*i+n[8]*a+n[12])/o,e[1]=(n[1]*r+n[5]*i+n[9]*a+n[13])/o,e[2]=(n[2]*r+n[6]*i+n[10]*a+n[14])/o,e}var sh=function(e,t,n){return e[0]=t[0]-n[0],e[1]=t[1]-n[1],e[2]=t[2]-n[2],e},ch=function(e,t){let n=t[0]-e[0],r=t[1]-e[1],i=t[2]-e[2];return Math.sqrt(n*n+r*r+i*i)},lh=[0,0,0],uh,dh=class e extends Em{static get ZERO(){return uh||(uh=new e(0,0,0),Object.freeze(uh)),uh}constructor(e=0,t=0,n=0){super(-0,-0,-0),arguments.length===1&&c(e)?this.copy(e):(l.debug&&(Sm(e),Sm(t),Sm(n)),this[0]=e,this[1]=t,this[2]=n)}set(e,t,n){return this[0]=e,this[1]=t,this[2]=n,this.check()}copy(e){return this[0]=e[0],this[1]=e[1],this[2]=e[2],this.check()}fromObject(e){return l.debug&&(Sm(e.x),Sm(e.y),Sm(e.z)),this[0]=e.x,this[1]=e.y,this[2]=e.z,this.check()}toObject(e){return e.x=this[0],e.y=this[1],e.z=this[2],e}get ELEMENTS(){return 3}get z(){return this[2]}set z(e){this[2]=Sm(e)}angle(e){return function(e,t){let n=e[0],r=e[1],i=e[2],a=t[0],o=t[1],s=t[2],c=Math.sqrt((n*n+r*r+i*i)*(a*a+o*o+s*s)),l=c&&(e[0]*t[0]+e[1]*t[1]+e[2]*t[2])/c;return Math.acos(Math.min(Math.max(l,-1),1))}(this,e)}cross(e){return function(e,t,n){let r=t[0],i=t[1],a=t[2],o=n[0],s=n[1],c=n[2];return e[0]=i*c-a*s,e[1]=a*o-r*c,e[2]=r*s-i*o,e}(this,this,e),this.check()}rotateX({radians:e,origin:t=lh}){return function(e,t,n,r){let i=[],a=[];return i[0]=t[0]-n[0],i[1]=t[1]-n[1],i[2]=t[2]-n[2],a[0]=i[0],a[1]=i[1]*Math.cos(r)-i[2]*Math.sin(r),a[2]=i[1]*Math.sin(r)+i[2]*Math.cos(r),e[0]=a[0]+n[0],e[1]=a[1]+n[1],e[2]=a[2]+n[2],e}(this,this,t,e),this.check()}rotateY({radians:e,origin:t=lh}){return function(e,t,n,r){let i=[],a=[];return i[0]=t[0]-n[0],i[1]=t[1]-n[1],i[2]=t[2]-n[2],a[0]=i[2]*Math.sin(r)+i[0]*Math.cos(r),a[1]=i[1],a[2]=i[2]*Math.cos(r)-i[0]*Math.sin(r),e[0]=a[0]+n[0],e[1]=a[1]+n[1],e[2]=a[2]+n[2],e}(this,this,t,e),this.check()}rotateZ({radians:e,origin:t=lh}){return function(e,t,n,r){let i=[],a=[];return i[0]=t[0]-n[0],i[1]=t[1]-n[1],i[2]=t[2]-n[2],a[0]=i[0]*Math.cos(r)-i[1]*Math.sin(r),a[1]=i[0]*Math.sin(r)+i[1]*Math.cos(r),a[2]=i[2],e[0]=a[0]+n[0],e[1]=a[1]+n[1],e[2]=a[2]+n[2],e}(this,this,t,e),this.check()}transform(e){return this.transformAsPoint(e)}transformAsPoint(e){return oh(this,this,e),this.check()}transformAsVector(e){return ah(this,this,e),this.check()}transformByMatrix3(e){return function(e,t,n){let r=t[0],i=t[1],a=t[2];return e[0]=r*n[0]+i*n[3]+a*n[6],e[1]=r*n[1]+i*n[4]+a*n[7],e[2]=r*n[2]+i*n[5]+a*n[8],e}(this,this,e),this.check()}transformByMatrix2(e){return function(e,t,n){let r=t[0],i=t[1];return e[0]=n[0]*r+n[2]*i,e[1]=n[1]*r+n[3]*i,e[2]=t[2],e}(this,this,e),this.check()}transformByQuaternion(e){return function(e,t,n){let r=n[0],i=n[1],a=n[2],o=n[3],s=t[0],c=t[1],l=t[2],u=i*l-a*c,d=a*s-r*l,f=r*c-i*s,p=i*f-a*d,m=a*u-r*f,h=r*d-i*u,g=o*2;return u*=g,d*=g,f*=g,p*=2,m*=2,h*=2,e[0]=s+u+p,e[1]=c+d+m,e[2]=l+f+h,e}(this,this,e),this.check()}};function fh(e,t){let n=t[0],r=t[1],i=t[2],a=t[3],o=t[4],s=t[5],c=t[6],l=t[7],u=t[8],d=t[9],f=t[10],p=t[11],m=t[12],h=t[13],g=t[14],_=t[15],v=n*s-r*o,y=n*c-i*o,b=n*l-a*o,x=r*c-i*s,S=r*l-a*s,C=i*l-a*c,w=u*h-d*m,T=u*g-f*m,E=u*_-p*m,D=d*g-f*h,O=d*_-p*h,ee=f*_-p*g,k=v*ee-y*O+b*D+x*E-S*T+C*w;return k?(k=1/k,e[0]=(s*ee-c*O+l*D)*k,e[1]=(i*O-r*ee-a*D)*k,e[2]=(h*C-g*S+_*x)*k,e[3]=(f*S-d*C-p*x)*k,e[4]=(c*E-o*ee-l*T)*k,e[5]=(n*ee-i*E+a*T)*k,e[6]=(g*b-m*C-_*y)*k,e[7]=(u*C-f*b+p*y)*k,e[8]=(o*O-s*E+l*w)*k,e[9]=(r*E-n*O-a*w)*k,e[10]=(m*S-h*b+_*v)*k,e[11]=(d*b-u*S-p*v)*k,e[12]=(s*T-o*D-c*w)*k,e[13]=(n*D-r*T+i*w)*k,e[14]=(h*y-m*x-g*v)*k,e[15]=(u*x-d*y+f*v)*k,e):null}function ph(e,t,n){let r=t[0],i=t[1],a=t[2],o=t[3],s=t[4],c=t[5],l=t[6],u=t[7],d=t[8],f=t[9],p=t[10],m=t[11],h=t[12],g=t[13],_=t[14],v=t[15],y=n[0],b=n[1],x=n[2],S=n[3];return e[0]=y*r+b*s+x*d+S*h,e[1]=y*i+b*c+x*f+S*g,e[2]=y*a+b*l+x*p+S*_,e[3]=y*o+b*u+x*m+S*v,y=n[4],b=n[5],x=n[6],S=n[7],e[4]=y*r+b*s+x*d+S*h,e[5]=y*i+b*c+x*f+S*g,e[6]=y*a+b*l+x*p+S*_,e[7]=y*o+b*u+x*m+S*v,y=n[8],b=n[9],x=n[10],S=n[11],e[8]=y*r+b*s+x*d+S*h,e[9]=y*i+b*c+x*f+S*g,e[10]=y*a+b*l+x*p+S*_,e[11]=y*o+b*u+x*m+S*v,y=n[12],b=n[13],x=n[14],S=n[15],e[12]=y*r+b*s+x*d+S*h,e[13]=y*i+b*c+x*f+S*g,e[14]=y*a+b*l+x*p+S*_,e[15]=y*o+b*u+x*m+S*v,e}function mh(e,t,n){let r=n[0],i=n[1],a=n[2],o,s,c,l,u,d,f,p,m,h,g,_;return t===e?(e[12]=t[0]*r+t[4]*i+t[8]*a+t[12],e[13]=t[1]*r+t[5]*i+t[9]*a+t[13],e[14]=t[2]*r+t[6]*i+t[10]*a+t[14],e[15]=t[3]*r+t[7]*i+t[11]*a+t[15]):(o=t[0],s=t[1],c=t[2],l=t[3],u=t[4],d=t[5],f=t[6],p=t[7],m=t[8],h=t[9],g=t[10],_=t[11],e[0]=o,e[1]=s,e[2]=c,e[3]=l,e[4]=u,e[5]=d,e[6]=f,e[7]=p,e[8]=m,e[9]=h,e[10]=g,e[11]=_,e[12]=o*r+u*i+m*a+t[12],e[13]=s*r+d*i+h*a+t[13],e[14]=c*r+f*i+g*a+t[14],e[15]=l*r+p*i+_*a+t[15]),e}function hh(e,t,n){let r=n[0],i=n[1],a=n[2];return e[0]=t[0]*r,e[1]=t[1]*r,e[2]=t[2]*r,e[3]=t[3]*r,e[4]=t[4]*i,e[5]=t[5]*i,e[6]=t[6]*i,e[7]=t[7]*i,e[8]=t[8]*a,e[9]=t[9]*a,e[10]=t[10]*a,e[11]=t[11]*a,e[12]=t[12],e[13]=t[13],e[14]=t[14],e[15]=t[15],e}function gh(e,t,n){let r=Math.sin(n),i=Math.cos(n),a=t[4],o=t[5],s=t[6],c=t[7],l=t[8],u=t[9],d=t[10],f=t[11];return t!==e&&(e[0]=t[0],e[1]=t[1],e[2]=t[2],e[3]=t[3],e[12]=t[12],e[13]=t[13],e[14]=t[14],e[15]=t[15]),e[4]=a*i+l*r,e[5]=o*i+u*r,e[6]=s*i+d*r,e[7]=c*i+f*r,e[8]=l*i-a*r,e[9]=u*i-o*r,e[10]=d*i-s*r,e[11]=f*i-c*r,e}function _h(e,t,n){let r=Math.sin(n),i=Math.cos(n),a=t[0],o=t[1],s=t[2],c=t[3],l=t[4],u=t[5],d=t[6],f=t[7];return t!==e&&(e[8]=t[8],e[9]=t[9],e[10]=t[10],e[11]=t[11],e[12]=t[12],e[13]=t[13],e[14]=t[14],e[15]=t[15]),e[0]=a*i+l*r,e[1]=o*i+u*r,e[2]=s*i+d*r,e[3]=c*i+f*r,e[4]=l*i-a*r,e[5]=u*i-o*r,e[6]=d*i-s*r,e[7]=f*i-c*r,e}var vh=function(e,t,n,r,i){let a=1/Math.tan(t/2);if(e[0]=a/n,e[1]=0,e[2]=0,e[3]=0,e[4]=0,e[5]=a,e[6]=0,e[7]=0,e[8]=0,e[9]=0,e[11]=-1,e[12]=0,e[13]=0,e[15]=0,i!=null&&i!==1/0){let t=1/(r-i);e[10]=(i+r)*t,e[14]=2*i*r*t}else e[10]=-1,e[14]=-2*r;return e},yh=function(e,t,n,r,i,a,o){let s=1/(t-n),c=1/(r-i),l=1/(a-o);return e[0]=-2*s,e[1]=0,e[2]=0,e[3]=0,e[4]=0,e[5]=-2*c,e[6]=0,e[7]=0,e[8]=0,e[9]=0,e[10]=2*l,e[11]=0,e[12]=(t+n)*s,e[13]=(i+r)*c,e[14]=(o+a)*l,e[15]=1,e};function bh(e,t,n,r){let i=t*t+n*n+r*r;if(i===0||i===1/0){let e=Math.max(Math.abs(t),Math.abs(n),Math.abs(r));!e||e===1/0?i=0:(t/=e,n/=e,r/=e,i=t*t+n*n+r*r)}return i>0?(i=1/Math.sqrt(i),e[0]=t*i,e[1]=n*i,e[2]=r*i):(e[0]=0,e[1]=0,e[2]=0),e}var xh=[0,0,0];function Sh(e){if(e.length!==16||Array.from(e).some(e=>!Number.isFinite(e))||e[3]!==0||e[7]!==0||e[11]!==0||e[15]!==1)throw RangeError(`Expected a finite affine matrix`);let t=[Math.hypot(e[0],e[1],e[2]),Math.hypot(e[4],e[5],e[6]),Math.hypot(e[8],e[9],e[10])];if(t.some(e=>e===0||!Number.isFinite(e)))throw RangeError(`Singular transform`);let n=Array.from({length:9},(n,r)=>e[Math.floor(r/3)*4+r%3]/t[Math.floor(r/3)]);for(let[e,t]of[[0,3],[0,6],[3,6]])if(Math.abs(n[e]*n[t]+n[e+1]*n[t+1]+n[e+2]*n[t+2])>1e-7)throw RangeError(`Sheared transforms do not have a TRS decomposition`);if(n[0]*(n[4]*n[8]-n[5]*n[7])-n[3]*(n[1]*n[8]-n[2]*n[7])+n[6]*(n[1]*n[5]-n[2]*n[4])<0){t[0]=-t[0];for(let e=0;e<3;e++)n[e]=-n[e]}return{rotation:n,scale:t,translation:[e[12],e[13],e[14]]}}function Ch(e,t,n){let r=t[0],i=t[1],a=t[2],o=t[3];return e[0]=n[0]*r+n[4]*i+n[8]*a+n[12]*o,e[1]=n[1]*r+n[5]*i+n[9]*a+n[13]*o,e[2]=n[2]*r+n[6]*i+n[10]*a+n[14]*o,e[3]=n[3]*r+n[7]*i+n[11]*a+n[15]*o,e}var wh=45*Math.PI/180,Th=1,Eh=.1,eg=500,tg=Object.freeze([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]),P=class extends wm{static get IDENTITY(){return rg||(rg=new P,Object.freeze(rg)),rg}static get ZERO(){return ng||(ng=new P([0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]),Object.freeze(ng)),ng}get ELEMENTS(){return 16}get RANK(){return 4}constructor(e){super(-0,-0,-0,-0,-0,-0,-0,-0,-0,-0,-0,-0,-0,-0,-0,-0),arguments.length===1&&Array.isArray(e)?this.copy(e):this.identity()}copy(e){return this[0]=e[0],this[1]=e[1],this[2]=e[2],this[3]=e[3],this[4]=e[4],this[5]=e[5],this[6]=e[6],this[7]=e[7],this[8]=e[8],this[9]=e[9],this[10]=e[10],this[11]=e[11],this[12]=e[12],this[13]=e[13],this[14]=e[14],this[15]=e[15],this.check()}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){return this[0]=e,this[1]=t,this[2]=n,this[3]=r,this[4]=i,this[5]=a,this[6]=o,this[7]=s,this[8]=c,this[9]=l,this[10]=u,this[11]=d,this[12]=f,this[13]=p,this[14]=m,this[15]=h,this.check()}setRowMajor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){return this[0]=e,this[1]=i,this[2]=c,this[3]=f,this[4]=t,this[5]=a,this[6]=l,this[7]=p,this[8]=n,this[9]=o,this[10]=u,this[11]=m,this[12]=r,this[13]=s,this[14]=d,this[15]=h,this.check()}toRowMajor(e){return e[0]=this[0],e[1]=this[4],e[2]=this[8],e[3]=this[12],e[4]=this[1],e[5]=this[5],e[6]=this[9],e[7]=this[13],e[8]=this[2],e[9]=this[6],e[10]=this[10],e[11]=this[14],e[12]=this[3],e[13]=this[7],e[14]=this[11],e[15]=this[15],e}identity(){return this.copy(tg)}fromObject(e){return this.check()}fromQuaternion(e){return function(e,t){let n=t[0],r=t[1],i=t[2],a=t[3],o=n+n,s=r+r,c=i+i,l=n*o,u=r*o,d=r*s,f=i*o,p=i*s,m=i*c,h=a*o,g=a*s,_=a*c;return e[0]=1-d-m,e[1]=u+_,e[2]=f-g,e[3]=0,e[4]=u-_,e[5]=1-l-m,e[6]=p+h,e[7]=0,e[8]=f+g,e[9]=p-h,e[10]=1-l-d,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,e}(this,e),this.check()}fromMatrix3(e){return this.set(e[0],e[1],e[2],0,e[3],e[4],e[5],0,e[6],e[7],e[8],0,0,0,0,1)}frustum(e){let{left:t,right:n,bottom:r,top:i,near:a=Eh,far:o=eg}=e;return o===1/0?function(e,t,n,r,i,a){let o=2*a/(n-t),s=2*a/(i-r),c=(n+t)/(n-t),l=(i+r)/(i-r),u=-2*a;return e[0]=o,e[1]=0,e[2]=0,e[3]=0,e[4]=0,e[5]=s,e[6]=0,e[7]=0,e[8]=c,e[9]=l,e[10]=-1,e[11]=-1,e[12]=0,e[13]=0,e[14]=u,e[15]=0,e}(this,t,n,r,i,a):function(e,t,n,r,i,a,o){let s=1/(n-t),c=1/(i-r),l=1/(a-o);return e[0]=a*2*s,e[1]=0,e[2]=0,e[3]=0,e[4]=0,e[5]=a*2*c,e[6]=0,e[7]=0,e[8]=(n+t)*s,e[9]=(i+r)*c,e[10]=(o+a)*l,e[11]=-1,e[12]=0,e[13]=0,e[14]=o*a*2*l,e[15]=0,e}(this,t,n,r,i,a,o),this.check()}lookAt(e){let{eye:t,center:n=[0,0,0],up:r=[0,1,0]}=e;return function(e,t,n,r){var i;let a,o,s,c,l,u,d,f,p,m,h=t[0],g=t[1],_=t[2],v=r[0],y=r[1],b=r[2],x=n[0],S=n[1],C=n[2];if(Math.abs(h-x)<1e-6&&Math.abs(g-S)<1e-6&&Math.abs(_-C)<1e-6)return i=e,i[0]=1,i[1]=0,i[2]=0,i[3]=0,i[4]=0,i[5]=1,i[6]=0,i[7]=0,i[8]=0,i[9]=0,i[10]=1,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,i;f=h-x,p=g-S,m=_-C;let w=f,T=p,E=m;return a=1/Math.sqrt(f*f+p*p+m*m),f*=a,p*=a,m*=a,[o,s,c]=function(e,t,n,r,i,a,o,s,c,l){if(!i&&!a&&!o||!t&&!n&&!r)return bh(e,0,0,0);if((n*o-r*a!==0||r*i-t*o!==0||t*a-n*i!==0)&&(bh(e,n*l-r*c,r*s-t*l,t*c-n*s),e[0]||e[1]||e[2]))return e;let u=Math.abs(s),d=Math.abs(c),f=Math.abs(l),p=u>=d&&u>=f?Math.sign(t)*Math.sign(s):d>=f?Math.sign(n)*Math.sign(c):Math.sign(r)*Math.sign(l);return f<=u&&f<=d?bh(e,p*c,-p*s,0):u<=d?bh(e,0,p*l,-p*c):bh(e,-p*l,0,p*s)}(xh,v,y,b,w,T,E,f,p,m),l=p*c-m*s,u=m*o-f*c,d=f*s-p*o,(a=Math.sqrt(l*l+u*u+d*d))?(a=1/a,l*=a,u*=a,d*=a):d=u=l=0,e[0]=o,e[1]=l,e[2]=f,e[3]=0,e[4]=s,e[5]=u,e[6]=p,e[7]=0,e[8]=c,e[9]=d,e[10]=m,e[11]=0,e[12]=-(o*h+s*g+c*_),e[13]=-(l*h+u*g+d*_),e[14]=-(f*h+p*g+m*_),e[15]=1,e}(this,t,n,r),this.check()}ortho(e){let{left:t,right:n,bottom:r,top:i,near:a=Eh,far:o=eg}=e;return yh(this,t,n,r,i,a,o),this.check()}orthographic(e){let{fovy:t=wh,aspect:n=Th,focalDistance:r=1,near:i=Eh,far:a=eg}=e;ig(t);let o=t/2,s=r*Math.tan(o),c=s*n;return this.ortho({left:-c,right:c,bottom:-s,top:s,near:i,far:a})}perspective(e){let{fovy:t=45*Math.PI/180,aspect:n=1,near:r=.1,far:i=500}=e;return ig(t),vh(this,t,n,r,i),this.check()}determinant(){return function(e){let t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=n*s-r*o,b=l*m-u*p,x=l*h-d*p,S=u*h-d*m,C=t*S-n*x+r*b,w=a*S-o*x+s*b,T=l*y-u*v+d*_,E=p*y-m*v+h*_;return c*C-i*w+g*T-f*E}(this)}getScale(e=[-0,-0,-0]){return e[0]=Math.sqrt(this[0]*this[0]+this[1]*this[1]+this[2]*this[2]),e[1]=Math.sqrt(this[4]*this[4]+this[5]*this[5]+this[6]*this[6]),e[2]=Math.sqrt(this[8]*this[8]+this[9]*this[9]+this[10]*this[10]),e}getTranslation(e=[-0,-0,-0]){return e[0]=this[12],e[1]=this[13],e[2]=this[14],e}getRotation(e,t){let{rotation:n,scale:r}=Sh(this);if(e||=Array(16),t)for(let e=0;e<3;e++)t[e]=r[e];for(let t=0;t<16;t++)e[t]=0;for(let t=0;t<9;t++)e[Math.floor(t/3)*4+t%3]=n[t];return e[15]=1,e}getRotationMatrix3(e,t){let{rotation:n,scale:r}=Sh(this);if(e||=Array(9),t)for(let e=0;e<3;e++)t[e]=r[e];for(let t=0;t<9;t++)e[t]=n[t];return e}transpose(){return function(e,t){if(e===t){let n=t[1],r=t[2],i=t[3],a=t[6],o=t[7],s=t[11];e[1]=t[4],e[2]=t[8],e[3]=t[12],e[4]=n,e[6]=t[9],e[7]=t[13],e[8]=r,e[9]=a,e[11]=t[14],e[12]=i,e[13]=o,e[14]=s}else e[0]=t[0],e[1]=t[4],e[2]=t[8],e[3]=t[12],e[4]=t[1],e[5]=t[5],e[6]=t[9],e[7]=t[13],e[8]=t[2],e[9]=t[6],e[10]=t[10],e[11]=t[14],e[12]=t[3],e[13]=t[7],e[14]=t[11],e[15]=t[15];return e}(this,this),this.check()}invert(){return fh(this,this),this.check()}multiplyLeft(e){return ph(this,e,this),this.check()}multiplyRight(e){return ph(this,this,e),this.check()}rotateX(e){return gh(this,this,e),this.check()}rotateY(e){return function(e,t,n){let r=Math.sin(n),i=Math.cos(n),a=t[0],o=t[1],s=t[2],c=t[3],l=t[8],u=t[9],d=t[10],f=t[11];return t!==e&&(e[4]=t[4],e[5]=t[5],e[6]=t[6],e[7]=t[7],e[12]=t[12],e[13]=t[13],e[14]=t[14],e[15]=t[15]),e[0]=a*i-l*r,e[1]=o*i-u*r,e[2]=s*i-d*r,e[3]=c*i-f*r,e[8]=a*r+l*i,e[9]=o*r+u*i,e[10]=s*r+d*i,e[11]=c*r+f*i,e}(this,this,e),this.check()}rotateZ(e){return _h(this,this,e),this.check()}rotateXYZ(e){return this.rotateX(e[0]).rotateY(e[1]).rotateZ(e[2])}rotateAxis(e,t){return function(e,t,n,r){let i=r[0],a=r[1],o=r[2],s=Math.sqrt(i*i+a*a+o*o),c,l,u,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,ee,k,te;return s<1e-6?null:(s=1/s,i*=s,a*=s,o*=s,l=Math.sin(n),c=Math.cos(n),u=1-c,d=t[0],f=t[1],p=t[2],m=t[3],h=t[4],g=t[5],_=t[6],v=t[7],y=t[8],b=t[9],x=t[10],S=t[11],C=i*i*u+c,w=a*i*u+o*l,T=o*i*u-a*l,E=i*a*u-o*l,D=a*a*u+c,O=o*a*u+i*l,ee=i*o*u+a*l,k=a*o*u-i*l,te=o*o*u+c,e[0]=d*C+h*w+y*T,e[1]=f*C+g*w+b*T,e[2]=p*C+_*w+x*T,e[3]=m*C+v*w+S*T,e[4]=d*E+h*D+y*O,e[5]=f*E+g*D+b*O,e[6]=p*E+_*D+x*O,e[7]=m*E+v*D+S*O,e[8]=d*ee+h*k+y*te,e[9]=f*ee+g*k+b*te,e[10]=p*ee+_*k+x*te,e[11]=m*ee+v*k+S*te,t!==e&&(e[12]=t[12],e[13]=t[13],e[14]=t[14],e[15]=t[15]),e)}(this,this,e,t),this.check()}scale(e){return hh(this,this,Array.isArray(e)?e:[e,e,e]),this.check()}translate(e){return mh(this,this,e),this.check()}transform(e,t){return e.length===4?(t=Ch(t||[-0,-0,-0,-0],e,this),Cm(t,4),t):this.transformAsPoint(e,t)}transformAsPoint(e,t){let{length:n}=e,r;switch(n){case 2:r=nh(t||[-0,-0],e,this);break;case 3:r=oh(t||[-0,-0,-0],e,this);break;default:throw Error(`Illegal vector`)}return Cm(r,e.length),r}transformAsVector(e,t){let n;switch(e.length){case 2:n=ih(t||[-0,-0],e,this);break;case 3:n=ah(t||[-0,-0,-0],e,this);break;default:throw Error(`Illegal vector`)}return Cm(n,e.length),n}makeRotationX(e){return this.identity().rotateX(e)}makeTranslation(e,t,n){return this.identity().translate([e,t,n])}},ng,rg;function ig(e){if(e>Math.PI*2)throw Error(`expected radians`)}function ag(e,t=[],n=0){let r=Math.fround(e),i=e-r;return t[n]=r,t[n+1]=i,t}function og(e,t=!0){return e??t}function sg(e=[0,0,0],t=!0){if(ug(e)&&e.length===3)return e;let n=lg(e,t)?255:1;return[e[0]/n,e[1]/n,e[2]/n]}function cg(e,t=!0){let n=Number.isFinite(e[3]);if(ug(e)&&e.length===4&&n)return e;let r=lg(e,t)?255:1;return[e[0]/r,e[1]/r,e[2]/r,n?e[3]/r:1]}function lg(e,t){return Array.isArray(e)?t:`BYTES_PER_ELEMENT`in e&&e.BYTES_PER_ELEMENT===1}function ug(e){let t=Object.prototype.toString.call(e);return ArrayBuffer.isView(e)&&(t===`[object Float16Array]`||t===`[object Float32Array]`||t===`[object Float64Array]`)}var dg={name:`fp32`,source:`#ifdef LUMA_FP32_TAN_PRECISION_WORKAROUND
const FP32_TWO_PI: f32 = 6.2831854820251465;
const FP32_PI_2: f32 = 1.5707963705062866;
const FP32_PI_16: f32 = 0.1963495463132858;

const FP32_SIN_TABLE_0: f32 = 0.19509032368659973;
const FP32_SIN_TABLE_1: f32 = 0.3826834261417389;
const FP32_SIN_TABLE_2: f32 = 0.5555702447891235;
const FP32_SIN_TABLE_3: f32 = 0.7071067690849304;

const FP32_COS_TABLE_0: f32 = 0.9807852506637573;
const FP32_COS_TABLE_1: f32 = 0.9238795042037964;
const FP32_COS_TABLE_2: f32 = 0.8314695954322815;
const FP32_COS_TABLE_3: f32 = 0.7071067690849304;

const FP32_INVERSE_FACTORIAL_3: f32 = 1.666666716337204e-01;
const FP32_INVERSE_FACTORIAL_5: f32 = 8.333333767950535e-03;
const FP32_INVERSE_FACTORIAL_7: f32 = 1.9841270113829523e-04;
const FP32_INVERSE_FACTORIAL_9: f32 = 2.75573188446287533e-06;
const FP32_OVERFLOW: f32 = 3.402823466e+38;

fn sin_taylor_fp32(a: f32) -> f32 {
  if (a == 0.0) {
    return 0.0;
  }

  let x = -a * a;
  var sum = a;
  var term = a;

  term = term * x;
  sum = sum + term * FP32_INVERSE_FACTORIAL_3;
  term = term * x;
  sum = sum + term * FP32_INVERSE_FACTORIAL_5;
  term = term * x;
  sum = sum + term * FP32_INVERSE_FACTORIAL_7;
  term = term * x;
  sum = sum + term * FP32_INVERSE_FACTORIAL_9;

  return sum;
}

fn tan_taylor_fp32(a: f32) -> f32 {
  if (a == 0.0) {
    return 0.0;
  }

  let z = floor(a / FP32_TWO_PI);
  let reduced = a - FP32_TWO_PI * z;

  var quadrantValue = floor(reduced / FP32_PI_2 + 0.5);
  let quadrant = i32(quadrantValue);
  if (quadrant < -2 || quadrant > 2) {
    return FP32_OVERFLOW;
  }

  var angle = reduced - FP32_PI_2 * quadrantValue;
  quadrantValue = floor(angle / FP32_PI_16 + 0.5);
  let tableIndex = i32(quadrantValue);
  let absoluteTableIndex = abs(tableIndex);
  if (absoluteTableIndex > 4) {
    return FP32_OVERFLOW;
  }

  angle = angle - FP32_PI_16 * quadrantValue;
  let sinAngle = sin_taylor_fp32(angle);
  let cosAngle = sqrt(1.0 - sinAngle * sinAngle);

  var tableCos = 0.0;
  var tableSin = 0.0;
  if (absoluteTableIndex == 1) {
    tableCos = FP32_COS_TABLE_0;
    tableSin = FP32_SIN_TABLE_0;
  } else if (absoluteTableIndex == 2) {
    tableCos = FP32_COS_TABLE_1;
    tableSin = FP32_SIN_TABLE_1;
  } else if (absoluteTableIndex == 3) {
    tableCos = FP32_COS_TABLE_2;
    tableSin = FP32_SIN_TABLE_2;
  } else if (absoluteTableIndex == 4) {
    tableCos = FP32_COS_TABLE_3;
    tableSin = FP32_SIN_TABLE_3;
  }

  var sinReduced = sinAngle;
  var cosReduced = cosAngle;
  if (tableIndex > 0) {
    sinReduced = tableCos * sinAngle + tableSin * cosAngle;
    cosReduced = tableCos * cosAngle - tableSin * sinAngle;
  } else if (tableIndex < 0) {
    sinReduced = tableCos * sinAngle - tableSin * cosAngle;
    cosReduced = tableCos * cosAngle + tableSin * sinAngle;
  }

  var sinValue = 0.0;
  var cosValue = 0.0;
  if (quadrant == 0) {
    sinValue = sinReduced;
    cosValue = cosReduced;
  } else if (quadrant == 1) {
    sinValue = cosReduced;
    cosValue = -sinReduced;
  } else if (quadrant == -1) {
    sinValue = -cosReduced;
    cosValue = sinReduced;
  } else {
    sinValue = -sinReduced;
    cosValue = -cosReduced;
  }

  return sinValue / cosValue;
}

fn tan_fp32(a: f32) -> f32 {
  return tan_taylor_fp32(a);
}
#else
fn tan_fp32(a: f32) -> f32 {
  return tan(a);
}
#endif
`,vs:`#ifdef LUMA_FP32_TAN_PRECISION_WORKAROUND

// All these functions are for substituting tan() function from Intel GPU only
const float TWO_PI = 6.2831854820251465;
const float PI_2 = 1.5707963705062866;
const float PI_16 = 0.1963495463132858;

const float SIN_TABLE_0 = 0.19509032368659973;
const float SIN_TABLE_1 = 0.3826834261417389;
const float SIN_TABLE_2 = 0.5555702447891235;
const float SIN_TABLE_3 = 0.7071067690849304;

const float COS_TABLE_0 = 0.9807852506637573;
const float COS_TABLE_1 = 0.9238795042037964;
const float COS_TABLE_2 = 0.8314695954322815;
const float COS_TABLE_3 = 0.7071067690849304;

const float INVERSE_FACTORIAL_3 = 1.666666716337204e-01; // 1/3!
const float INVERSE_FACTORIAL_5 = 8.333333767950535e-03; // 1/5!
const float INVERSE_FACTORIAL_7 = 1.9841270113829523e-04; // 1/7!
const float INVERSE_FACTORIAL_9 = 2.75573188446287533e-06; // 1/9!

float sin_taylor_fp32(float a) {
  float r, s, t, x;

  if (a == 0.0) {
    return 0.0;
  }

  x = -a * a;
  s = a;
  r = a;

  r = r * x;
  t = r * INVERSE_FACTORIAL_3;
  s = s + t;

  r = r * x;
  t = r * INVERSE_FACTORIAL_5;
  s = s + t;

  r = r * x;
  t = r * INVERSE_FACTORIAL_7;
  s = s + t;

  r = r * x;
  t = r * INVERSE_FACTORIAL_9;
  s = s + t;

  return s;
}

void sincos_taylor_fp32(float a, out float sin_t, out float cos_t) {
  if (a == 0.0) {
    sin_t = 0.0;
    cos_t = 1.0;
  }
  sin_t = sin_taylor_fp32(a);
  cos_t = sqrt(1.0 - sin_t * sin_t);
}

float tan_taylor_fp32(float a) {
    float sin_a;
    float cos_a;

    if (a == 0.0) {
        return 0.0;
    }

    // 2pi range reduction
    float z = floor(a / TWO_PI);
    float r = a - TWO_PI * z;

    float t;
    float q = floor(r / PI_2 + 0.5);
    int j = int(q);

    if (j < -2 || j > 2) {
        return 1.0 / 0.0;
    }

    t = r - PI_2 * q;

    q = floor(t / PI_16 + 0.5);
    int k = int(q);
    int abs_k = int(abs(float(k)));

    if (abs_k > 4) {
        return 1.0 / 0.0;
    } else {
        t = t - PI_16 * q;
    }

    float u = 0.0;
    float v = 0.0;

    float sin_t, cos_t;
    float s, c;
    sincos_taylor_fp32(t, sin_t, cos_t);

    if (k == 0) {
        s = sin_t;
        c = cos_t;
    } else {
        if (abs(float(abs_k) - 1.0) < 0.5) {
            u = COS_TABLE_0;
            v = SIN_TABLE_0;
        } else if (abs(float(abs_k) - 2.0) < 0.5) {
            u = COS_TABLE_1;
            v = SIN_TABLE_1;
        } else if (abs(float(abs_k) - 3.0) < 0.5) {
            u = COS_TABLE_2;
            v = SIN_TABLE_2;
        } else if (abs(float(abs_k) - 4.0) < 0.5) {
            u = COS_TABLE_3;
            v = SIN_TABLE_3;
        }
        if (k > 0) {
            s = u * sin_t + v * cos_t;
            c = u * cos_t - v * sin_t;
        } else {
            s = u * sin_t - v * cos_t;
            c = u * cos_t + v * sin_t;
        }
    }

    if (j == 0) {
        sin_a = s;
        cos_a = c;
    } else if (j == 1) {
        sin_a = c;
        cos_a = -s;
    } else if (j == -1) {
        sin_a = -c;
        cos_a = s;
    } else {
        sin_a = -s;
        cos_a = -c;
    }
    return sin_a / cos_a;
}
#endif

float tan_fp32(float a) {
#ifdef LUMA_FP32_TAN_PRECISION_WORKAROUND
  return tan_taylor_fp32(a);
#else
  return tan(a);
#endif
}
`},fg=`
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
`,pg=`struct Fp64F32Bits {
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

`,mg={name:`fp64arithmetic`,source:`struct Fp64ArithmeticUniforms {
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
${pg}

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
${pg}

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
`,fs:fg,vs:fg,defaultUniforms:{ONE:1,SPLIT:4097},uniformTypes:{ONE:`f32`,SPLIT:`f32`},fp64ify:ag,fp64LowPart:function(e){return e-Math.fround(e)},fp64ifyMatrix4:function(e){let t=new Float32Array(32);for(let n=0;n<4;++n)for(let r=0;r<4;++r){let i=n*4+r;ag(e[r*4+n],t,i*2)}return t}},hg={useByteColors:`f32`},gg={useByteColors:!0};4/Uint32Array.BYTES_PER_ELEMENT,vg(`colors`);var _g=vg(`floatColors`);yg(`colors`);function vg(e){return`layout(std140) uniform ${e}Uniforms {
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
`}function yg(e){return`struct ${e}Uniforms {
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
`}var bg={name:`floatColors`,props:{},uniforms:{},vs:_g,fs:_g,source:yg(`floatColors`),uniformTypes:hg,defaultUniforms:gg},xg={props:{},uniforms:{},name:`picking`,uniformTypes:{isActive:`f32`,isAttribute:`f32`,isHighlightActive:`f32`,useByteColors:`f32`,highlightedObjectColor:`vec3<f32>`,highlightColor:`vec4<f32>`},defaultUniforms:{isActive:!1,isAttribute:!1,isHighlightActive:!1,useByteColors:!0,highlightedObjectColor:[0,0,0],highlightColor:[0,1,1,1]},vs:`layout(std140) uniform pickingUniforms {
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
`,getUniforms:function(e={},t){let n={},r=og(e.useByteColors,!0);return e.highlightedObjectColor===void 0||(e.highlightedObjectColor===null?n.isHighlightActive=!1:(n.isHighlightActive=!0,n.highlightedObjectColor=e.highlightedObjectColor.slice(0,3))),e.highlightColor&&(n.highlightColor=cg(e.highlightColor,r)),e.isActive!==void 0&&(n.isActive=!!e.isActive,n.isAttribute=!!e.isAttribute),e.useByteColors!==void 0&&(n.useByteColors=!!e.useByteColors),n}},Sg={color:`vec3<f32>`,position:`vec3<f32>`,halfAxisX:`vec3<f32>`,halfAxisY:`vec3<f32>`,normal:`vec3<f32>`,disk:`i32`};function Cg(e,t=!1){return Array.from({length:4},(n,r)=>{let i=e[r];if(!i)return{color:[0,0,0],position:[0,0,0],halfAxisX:[0,0,0],halfAxisY:[0,0,0],normal:[0,0,-1],disk:0};let a=sg(i.color||(t?[255,255,255]:[1,1,1]),t);return{position:i.position,halfAxisX:i.halfAxisX,halfAxisY:i.halfAxisY,normal:i.normal,disk:+(i.type===`disk`),color:a.map(e=>e*(i.intensity??1e3))}})}var wg=`precision highp int;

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
`,Tg={props:{},uniforms:{},name:`lighting`,defines:{},uniformTypes:{enabled:`i32`,directionalLightCount:`i32`,pointLightCount:`i32`,spotLightCount:`i32`,ambientColor:`vec3<f32>`,lights:[{color:`vec3<f32>`,position:`vec3<f32>`,direction:`vec3<f32>`,attenuation:`vec3<f32>`,coneCos:`vec2<f32>`},5],areaLightCount:`i32`,areaLights:[Sg,4]},defaultUniforms:t_(),bindingLayout:[{name:`lighting`,group:2}],firstBindingSlot:0,source:`// #if (defined(SHADER_TYPE_FRAGMENT) && defined(LIGHTING_FRAGMENT)) || (defined(SHADER_TYPE_VERTEX) && defined(LIGHTING_VERTEX))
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
`,vs:wg,fs:wg,getUniforms:function(e,t={}){e&&={...e};let n=(e?.lights||[]).filter(e=>e.type===`rect`||e.type===`disk`);if(!e)return t_();e.lights&&(e={...e,...function(e){let t={pointLights:[],spotLights:[],directionalLights:[]};for(let n of e||[])switch(n.type){case`ambient`:t.ambientLight=n;break;case`directional`:t.directionalLights?.push(n);break;case`point`:t.pointLights?.push(n);break;case`spot`:t.spotLights?.push(n)}return t}(e.lights),lights:void 0});let{useByteColors:r,ambientLight:i,pointLights:a,spotLights:o,directionalLights:s}=e||{};if(!(i||a&&a.length>0||o&&o.length>0||s&&s.length>0)&&n.length===0)return{...t_(),enabled:0};let c={...t_(),...Eg({useByteColors:r,ambientLight:i,pointLights:a,spotLights:o,directionalLights:s})};return c.areaLightCount=Math.min(n.length,4),c.areaLights=Cg(n,og(e.useByteColors,!0)),e.enabled!==void 0&&(c.enabled=+!!e.enabled),c}};function Eg({useByteColors:e,ambientLight:t,pointLights:n=[],spotLights:r=[],directionalLights:i=[]}){let a=n_(),o=0,s=0,c=0,l=0;for(let t of n){if(o>=5)break;a[o]={...a[o],color:e_(t,e),position:t.position,attenuation:t.attenuation||[1,0,0]},o++,s++}for(let t of r){if(o>=5)break;a[o]={...a[o],color:e_(t,e),position:t.position,direction:t.direction,attenuation:t.attenuation||[1,0,0],coneCos:r_(t)},o++,c++}for(let t of i){if(o>=5)break;a[o]={...a[o],color:e_(t,e),direction:t.direction},o++,l++}return n.length+r.length+i.length>5&&console.warn(`MAX_LIGHTS exceeded, truncating to 5`),{ambientColor:e_(t,e),directionalLightCount:l,pointLightCount:s,spotLightCount:c,lights:a}}function e_(e={},t){let{color:n=[0,0,0],intensity:r=1}=e;return sg(n,og(t,!0)).map(e=>e*r)}function t_(){return{enabled:1,directionalLightCount:0,pointLightCount:0,spotLightCount:0,ambientColor:[.1,.1,.1],lights:n_(),areaLightCount:0,areaLights:Cg([])}}function n_(){return Array.from({length:5},()=>({color:[1,1,1],position:[1,1,2],direction:[1,1,1],attenuation:[1,0,0],coneCos:[1,0]}))}function r_(e){let t=e.innerConeAngle??0,n=e.outerConeAngle??Math.PI/4;return[Math.cos(t),Math.cos(n)]}var i_=`layout(std140) uniform phongMaterialUniforms {
  uniform bool unlit;
  uniform float ambient;
  uniform float diffuse;
  uniform float shininess;
  uniform vec3  specularColor;
} material;
`,a_=`layout(std140) uniform phongMaterialUniforms {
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
`,o_=`struct phongMaterialUniforms {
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
`,s_={props:{},name:`gouraudMaterial`,bindingLayout:[{name:`gouraudMaterial`,group:3}],vs:a_.replace(`phongMaterial`,`gouraudMaterial`),fs:i_.replace(`phongMaterial`,`gouraudMaterial`),source:o_.replaceAll(`phongMaterial`,`gouraudMaterial`),defines:{LIGHTING_VERTEX:!0},dependencies:[Tg,bg],uniformTypes:{unlit:`i32`,ambient:`f32`,diffuse:`f32`,shininess:`f32`,specularColor:`vec3<f32>`},defaultUniforms:{unlit:!1,ambient:.35,diffuse:.6,shininess:32,specularColor:[38.25,38.25,38.25]},getUniforms(e){return{...s_.defaultUniforms,...e}}},c_={name:`phongMaterial`,firstBindingSlot:0,bindingLayout:[{name:`phongMaterial`,group:3}],dependencies:[Tg,bg],source:o_,vs:i_,fs:a_,defines:{LIGHTING_FRAGMENT:!0},uniformTypes:{unlit:`i32`,ambient:`f32`,diffuse:`f32`,shininess:`f32`,specularColor:`vec3<f32>`},defaultUniforms:{unlit:!1,ambient:.35,diffuse:.6,shininess:32,specularColor:[38.25,38.25,38.25]},getUniforms(e){return{...c_.defaultUniforms,...e}}},l_=4,u_=4,d_=4,f_={name:`shadow`,source:`const SHADOW_PI: f32 = 3.141592653589793;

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
`,props:{},uniforms:{},bindings:{},uniformTypes:{directionalLightCount:`i32`,spotLightCount:`i32`,pointLightCount:`i32`,cascadeCount:`i32`,blockerSampleCount:`i32`,filterSampleCount:`i32`,directionalCascadeSplits:[`vec4<f32>`,l_],directionalViewProjectionMatrices:[`mat4x4<f32>`,16],spotViewProjectionMatrices:[`mat4x4<f32>`,u_],pointViewProjectionMatrices:[`mat4x4<f32>`,24],directionalLights:[{direction:`vec3<f32>`,strength:`f32`,normalBias:`f32`,sourceAngularRadius:`f32`,cascadeBlendFraction:`f32`,farFadeFraction:`f32`,shadowDistance:`f32`},l_],spotLights:[{position:`vec3<f32>`,range:`f32`,direction:`vec3<f32>`,outerConeCos:`f32`,sourceRadius:`f32`,normalBias:`f32`,strength:`f32`,nearPlane:`f32`},u_],pointLights:[{position:`vec3<f32>`,range:`f32`,sourceRadius:`f32`,normalBias:`f32`,strength:`f32`,nearPlane:`f32`},d_]},bindingLayout:[{name:`shadow`,group:2},{name:`directionalShadowTexture`,group:2},{name:`spotShadowTexture`,group:2},{name:`pointShadowTexture`,group:2},{name:`shadowComparisonSampler`,group:2}],getUniforms(e){return!e.directionalLights||!e.spotLights||!e.pointLights||!e.cascadeSplits||!e.directionalViewProjectionMatrices||!e.spotViewProjectionMatrices||!e.pointViewProjectionMatrices||!e.directionalShadowTexture||!e.spotShadowTexture||!e.pointShadowTexture||!e.nonFilteringSampler||!e.comparisonSampler?{}:{directionalLightCount:e.directionalLights.length,spotLightCount:e.spotLights.length,pointLightCount:e.pointLights.length,cascadeCount:e.cascadeCount,blockerSampleCount:e.blockerSampleCount,filterSampleCount:e.filterSampleCount,directionalCascadeSplits:p_(e.directionalCascadeSplits??[e.cascadeSplits],l_,[0,0,0,0]),directionalViewProjectionMatrices:e.directionalViewProjectionMatrices,spotViewProjectionMatrices:e.spotViewProjectionMatrices,pointViewProjectionMatrices:e.pointViewProjectionMatrices,directionalLights:function(e){return p_(e.map(e=>({direction:e.direction,strength:e.strength??1,normalBias:e.normalBias??.04,sourceAngularRadius:e.sourceAngularRadius??.00465,cascadeBlendFraction:e.cascadeBlendFraction??.1,farFadeFraction:e.farFadeFraction??.1,shadowDistance:e.shadowDistance??1})),l_,{direction:[0,1,0],strength:0,normalBias:0,sourceAngularRadius:0,cascadeBlendFraction:0,farFadeFraction:0,shadowDistance:1})}(e.directionalLights),spotLights:function(e){return p_(e.map(e=>({position:e.position,range:e.range,direction:e.direction,outerConeCos:Math.cos(e.outerConeAngle),sourceRadius:e.sourceRadius??.2,normalBias:e.normalBias??.025,strength:e.strength??1,nearPlane:e.nearPlane??.1})),u_,{position:[0,0,0],range:1,direction:[0,-1,0],outerConeCos:1,sourceRadius:0,normalBias:0,strength:0,nearPlane:.1})}(e.spotLights),pointLights:function(e){return p_(e.map(e=>({position:e.position,range:e.range,sourceRadius:e.sourceRadius??.2,normalBias:e.normalBias??.025,strength:e.strength??1,nearPlane:e.nearPlane??.1})),d_,{position:[0,0,0],range:1,sourceRadius:0,normalBias:0,strength:0,nearPlane:.1})}(e.pointLights),directionalShadowTexture:e.directionalShadowTexture,spotShadowTexture:e.spotShadowTexture,pointShadowTexture:e.pointShadowTexture,...e.directionalShadowTexture.device.type===`webgpu`?{shadowComparisonSampler:e.comparisonSampler}:{}}}};function p_(e,t,n){let r=e.slice(0,t);for(;r.length<t;)r.push(n);return r}var m_=class{get pageLoaded(){return __||=g_()||typeof window>`u`?Promise.resolve():new Promise(e=>window.addEventListener(`load`,()=>e()))}},h_=n()&&typeof document<`u`,g_=()=>h_&&document.readyState===`complete`,__=null,v_=`set luma.log.level=1 (or higher) to trace rendering`,y_="No matching device found. Ensure `@luma.gl/core/webgl` and/or `@luma.gl/core/webgpu` modules are imported.";function b_(e){typeof alert<`u`&&alert(e instanceof Error?e.message:String(e))}var x_=new class e{static defaultProps={...ue,type:`best-available`,adapters:void 0,waitForPageLoad:!0};stats=k;log=O;VERSION=`10.0.7`;spector;preregisteredAdapters=new Map;constructor(){if(globalThis.luma){if(globalThis.luma.VERSION!==this.VERSION)throw O.error(`Found luma.gl ${globalThis.luma.VERSION} while initialzing ${this.VERSION}`)(),O.error(`'yarn why @luma.gl/core' can help identify the source of the conflict`)(),Error(`luma.gl - multiple versions detected: see console log`);O.error(`This version of luma.gl has already been initialized`)()}O.log(1,`${this.VERSION} - ${v_}`)(),globalThis.luma=this}async createDevice(t={}){let n={...e.defaultProps,...t};try{let e=this.selectAdapter(n.type,n.adapters);if(!e)throw Error(y_);return n.waitForPageLoad&&await e.pageLoaded,await e.create(n).catch(t=>{if(n.type===`best-available`&&e.type===`webgpu`&&(t?.code===`LUMA_WEBGPU_ADAPTER_UNAVAILABLE`||t?.code===`LUMA_WEBGPU_STARTUP_LOSS`&&!Object.keys(n.requiredLimits??{}).length)){let e=this.selectAdapter(`webgl`,n.adapters);if(e?.isSupported())return e.create(n)}throw t})}catch(e){throw n.debug&&b_(e),e}}async attachDevice(e,t){let n=this._getTypeFromHandle(e,t.adapters),r=n&&this.selectAdapter(n,t.adapters);if(!r)throw Error(y_);return await r?.attach?.(e,t)}registerAdapters(e){for(let t of e)this.preregisteredAdapters.set(t.type,t)}getSupportedAdapters(e=[]){let t=this._getAdapterMap(e);return Array.from(t).map(([,e])=>e).filter(e=>e.isSupported?.()).map(e=>e.type)}getBestAvailableAdapterType(e=[]){let t=[`webgpu`,`webgl`,`null`],n=this._getAdapterMap(e);for(let e of t)if(n.get(e)?.isSupported?.())return e;return null}selectAdapter(e,t=[]){let n=e;e===`best-available`&&(n=this.getBestAvailableAdapterType(t));let r=this._getAdapterMap(t);return n&&r.get(n)||null}enforceWebGL2(e=!0,t=[]){let n=this._getAdapterMap(t).get(`webgl`);n||O.warn(`enforceWebGL2: webgl adapter not found`)(),n?.enforceWebGL2?.(e)}setDefaultDeviceProps(t){Object.assign(e.defaultProps,t)}_getAdapterMap(e=[]){let t=new Map(this.preregisteredAdapters);for(let n of e)t.set(n.type,n);return t}_getTypeFromHandle(e,t=[]){return e instanceof WebGL2RenderingContext?`webgl`:typeof GPUDevice<`u`&&e instanceof GPUDevice||e?.queue?`webgpu`:e===null?`null`:(e instanceof WebGLRenderingContext?O.warn(`WebGL1 is not supported`,e)():O.warn(`Unknown handle type`,e)(),null)}},S_=class e extends T{width;height;setSampler(e){return ie(this,e),this}updateTimestamp;get[Symbol.toStringTag](){return`ExternalTexture`}constructor(t,n){super(t,n,e.defaultProps);let r=this.props.source?t.getExternalImageSize(this.props.source):null;this.width=this.props.width||r?.width||0,this.height=this.props.height||r?.height||0,this.updateTimestamp=t.incrementTimestamp()}static defaultProps={...T.defaultProps,source:void 0,width:0,height:0,colorSpace:`srgb`,sampler:{}}},C_=class e extends T{get[Symbol.toStringTag](){return`ComputePipeline`}hash=``;shaderLayout;constructor(t,n){super(t,n,e.defaultProps),this.shaderLayout=n.shaderLayout}static defaultProps={...T.defaultProps,shader:void 0,entryPoint:void 0,constants:{},shaderLayout:void 0}},w_=`cullMode frontFace unclippedDepth depthWriteEnabled depthCompare depthBias depthBiasSlopeScale depthBiasClamp stencilReadMask stencilWriteMask stencilCompare stencilPassOperation stencilFailOperation stencilDepthFailOperation`.split(` `),T_=[`colorMask`,...`blend blendColorOperation blendColorSrcFactor blendColorDstFactor blendAlphaOperation blendAlphaSrcFactor blendAlphaDstFactor`.split(` `)],E_=[`sampleCount`,`sampleMask`,`sampleAlphaToCoverageEnabled`],e1=`clearDepth provokingVertex polygonMode polygonOffsetLine clipDistance0 clipDistance1 clipDistance2 clipDistance3 clipDistance4 clipDistance5 clipDistance6 clipDistance7`.split(` `),t1=w_.concat(E_,T_,e1),n1=Object.create(null);for(let[e,t]of t1.entries())n1[t]=e;var r1=n1.clearDepth,i1=n1.sampleCount,a1=n1.colorMask,o1=n1.blend;function s1(e,t,n){if(!e)return`//`;let r=0,i=0;for(let a in e){let o=n1[a];if(o!==void 0){if(t){if(o>=i1&&o<a1)continue}else if(o>=r1||!n&&o>=a1||e.blend===!1&&o>=o1)continue;o<32?r|=1<<o:i|=1<<o-32}}return`${c1(e,r,0)+c1(e,i,32)}/${l1(e.stencilFront)}/${l1(e.stencilBack)}`}function c1(e,t,n){let r=``;for(;t;t&=t-1){let i=n+31-Math.clz32(t&-t),a=e[t1[i]];a!==void 0&&(r+=typeof a==`string`?`${i}=${a.length}:${a};`:`${i}=${a};`)}return r}function l1(e){return e?`${e.compare}:${e.failOp}:${e.depthFailOp}:${e.passOp}`:``}var u1=new WeakMap,d1=class e{static defaultProps={...de.defaultProps};static getDefaultPipelineFactory(t){let n=t.getModuleData(`@luma.gl/core`);return n.defaultPipelineFactory||=new e(t),n.defaultPipelineFactory}static beginAsyncCompilation(e){if(u1.has(e))throw Error(`An asynchronous pipeline compilation scope is already active`);let t=[];return u1.set(e,t),t}static getAsyncCompilation(e){return u1.get(e)}static endAsyncCompilation(e,t){if(u1.get(e)!==t)throw Error(`The asynchronous pipeline compilation scope is not active`);u1.delete(e)}device;_hashCounter=1;_hashes=Object.create(null);_renderPipelineCache={};_computePipelineCache={};_pendingRenderPipelineCache={};_pendingComputePipelineCache={};_sharedRenderPipelineCache={};get[Symbol.toStringTag](){return`PipelineFactory`}toString(){return`PipelineFactory(${this.device.id})`}constructor(e){this.device=e}createRenderPipeline(e){if(!this.device.props._cachePipelines)return this.device.createRenderPipeline(e);let t=this._renderPipelineCache,n=this._hashRenderPipeline(e),r=t[n]?.resource;return r?(t[n].useCount++,this.device.props.debugFactories&&O.log(3,`${this}: ${t[n].resource} reused, count=${t[n].useCount}, (id=${e.id})`)()):(r=this.device.createRenderPipeline(this._getCachedRenderPipelineProps(e)),r.hash=n,t[n]={resource:r,useCount:1},this.device.props.debugFactories&&O.log(3,`${this}: ${r} created, count=${t[n].useCount}`)()),r}async createRenderPipelineAsync(e){if(!this.device.props._cachePipelines)return await this.device.createRenderPipelineAsync(e);let t=this._hashRenderPipeline(e);return await this._createPipelineAsync(this._renderPipelineCache,this._pendingRenderPipelineCache,t,()=>this.device.createRenderPipelineAsync(this._getCachedRenderPipelineProps(e)))}createComputePipeline(e){if(!this.device.props._cachePipelines)return this.device.createComputePipeline(e);let t={...C_.defaultProps,...e},n=this._computePipelineCache,r=this._hashComputePipeline(t),i=n[r]?.resource;return i?(n[r].useCount++,this.device.props.debugFactories&&O.log(3,`${this}: ${n[r].resource} reused, count=${n[r].useCount}, (id=${e.id})`)()):(i=this.device.createComputePipeline({...t,id:t.id?`${t.id}-cached`:void 0}),i.hash=r,n[r]={resource:i,useCount:1},this.device.props.debugFactories&&O.log(3,`${this}: ${i} created, count=${n[r].useCount}`)()),i}async createComputePipelineAsync(e){if(!this.device.props._cachePipelines)return await this.device.createComputePipelineAsync(e);let t={...C_.defaultProps,...e},n=this._hashComputePipeline(t);return await this._createPipelineAsync(this._computePipelineCache,this._pendingComputePipelineCache,n,()=>this.device.createComputePipelineAsync({...t,id:t.id?`${t.id}-cached`:void 0}))}release(e){if(!this.device.props._cachePipelines){e.destroy();return}let t=this._getCache(e),n=e.hash;t[n].useCount--,t[n].useCount===0?(this._destroyPipeline(e),this.device.props.debugFactories&&O.log(3,`${this}: ${e} released and destroyed`)()):t[n].useCount<0?(O.error(`${this}: ${e} released, useCount < 0, resetting`)(),t[n].useCount=0):this.device.props.debugFactories&&O.log(3,`${this}: ${e} released, count=${t[n].useCount}`)()}createSharedRenderPipeline(e){let t=this._hashSharedRenderPipeline(e),n=this._sharedRenderPipelineCache[t];return n||(n={resource:this.device._createSharedRenderPipelineWebGL(e),useCount:0},this._sharedRenderPipelineCache[t]=n),n.useCount++,n.resource}releaseSharedRenderPipeline(e){if(!e.sharedRenderPipeline)return;let t=this._hashSharedRenderPipeline(e.sharedRenderPipeline.props),n=this._sharedRenderPipelineCache[t];n&&(n.useCount--,n.useCount===0&&(n.resource.destroy(),delete this._sharedRenderPipelineCache[t]))}async _createPipelineAsync(e,t,n,r){let i=e[n];if(i)return i.useCount++,i.resource;let a=t[n];if(a)return a.useCount++,await a.promise;let o={promise:void 0,useCount:1};return o.promise=r().then(r=>{delete t[n];let i=e[n];return i?(i.useCount+=o.useCount,r.destroy(),r instanceof de&&this.releaseSharedRenderPipeline(r),i.resource):(r.hash=n,e[n]={resource:r,useCount:o.useCount},r)}).catch(e=>{throw delete t[n],e}),t[n]=o,await o.promise}_destroyPipeline(e){let t=this._getCache(e);return this.device.props._destroyPipelines?(delete t[e.hash],e.destroy(),e instanceof de&&this.releaseSharedRenderPipeline(e),!0):!1}_getCache(e){let t;if(e instanceof C_&&(t=this._computePipelineCache),e instanceof de&&(t=this._renderPipelineCache),!t)throw Error(`${this}`);if(!t[e.hash])throw Error(`${this}: ${e} matched incorrect entry`);return t}_hashComputePipeline(e){return`${this._getHash(e.shader.source)}/${this._getHash(JSON.stringify([e.shaderLayout,e.entryPoint??`main`,e.constants]))}`}_getCachedRenderPipelineProps(e){let t=Object.hasOwn(e,`id`)?e.id:de.defaultProps.id,n=this.device.type===`webgl`&&this.device.props._sharePipelines?this.createSharedRenderPipeline(e):void 0;return{...e,id:t?`${t}-cached`:E(`unnamed-cached`),_sharedRenderPipeline:n}}_hashRenderPipeline(e){let t=e.vs?this._getHash(e.vs.source):0,n=e.fs?this._getHash(e.fs.source):0,r=this._getHash(JSON.stringify(e.shaderLayout??null)),i=this._getHash(JSON.stringify(e.bufferLayout)??`[]`),a=e.topology??de.defaultProps.topology;if(this.device.type===`webgl`){let o=this._getWebGLVaryingHash(e),s=this._getHash(JSON.stringify(e._uniformBlockLayouts)??`[]`);return`webgl/R/${t}/${n}V${o}T${a}P${this._getHash(s1(e.parameters,!0,!0))}SL${r}UBL${s}BL${i}`}let o=(e.vertexEntryPoint??de.defaultProps.vertexEntryPoint)||`main`,s=(e.fragmentEntryPoint??de.defaultProps.fragmentEntryPoint)||`main`,c=this._getHash(`${o.length}:${o}${s}`),l=e.colorAttachmentFormats,u=!!(e.fs&&(l?l[0]:this.device.preferredColorFormat)),d=this._getHash(s1(e.parameters,!1,u));return`webgpu/R/${t}/${n}T${a}I${a===`line-strip`||a===`triangle-strip`?e.parameters?.stripIndexFormat??``:``}EP${c}P${d}SL${r}BL${i}A${this._getWebGPUAttachmentHash(e)}`}_hashSharedRenderPipeline(e){return`webgl/S/${e.vs?this._getHash(e.vs.source):0}/${e.fs?this._getHash(e.fs.source):0}V${this._getWebGLVaryingHash(e)}`}_getHash(e){return this._hashes[e]===void 0&&(this._hashes[e]=this._hashCounter++),this._hashes[e]}_getWebGLVaryingHash(e){return this._getHash(`${JSON.stringify(e.varyings)??`[]`}/${e.bufferMode??``}`)}_getWebGPUAttachmentHash(e){let t=e.colorAttachmentFormats?JSON.stringify(e.colorAttachmentFormats):`["${this.device.preferredColorFormat}"]`,n=ce(this.device,e);return this._getHash(`${t}/${n??``}`)}},f1=class e{static defaultProps={...se.defaultProps};static getDefaultShaderFactory(t){let n=t.getModuleData(`@luma.gl/core`);return n.defaultShaderFactory||=new e(t),n.defaultShaderFactory}device;_cache={};get[Symbol.toStringTag](){return`ShaderFactory`}toString(){return`${this[Symbol.toStringTag]}(${this.device.id})`}constructor(e){this.device=e}createShader(e){if(!this.device.props._cacheShaders)return this.device.createShader(e);let t=this._hashShader(e),n=this._cache[t];if(n)n.useCount++,this.device.props.debugFactories&&O.log(3,`${this}: Reusing shader ${n.resource.id} count=${n.useCount}`)();else{let r=this.device.createShader({...e,id:e.id?`${e.id}-cached`:void 0});this._cache[t]=n={resource:r,useCount:1},this.device.props.debugFactories&&O.log(3,`${this}: Created new shader ${r.id}`)()}return n.resource}release(e){if(!this.device.props._cacheShaders){e.destroy();return}let t=this._hashShader(e),n=this._cache[t];if(n){if(n.useCount--,n.useCount===0)this.device.props._destroyShaders&&(delete this._cache[t],n.resource.destroy(),this.device.props.debugFactories&&O.log(3,`${this}: Releasing shader ${e.id}, destroyed`)());else if(n.useCount<0)throw Error(`ShaderFactory: Shader ${e.id} released too many times`);else this.device.props.debugFactories&&O.log(3,`${this}: Releasing shader ${e.id} count=${n.useCount}`)()}}_hashShader(e){return`${e.stage}:${e.source}`}};function p1(e){return Array.isArray(e)?e.length===0||typeof e[0]==`number`:ArrayBuffer.isView(e)&&!(e instanceof DataView)}var m1=class{layout;constructor(e){this.layout=e}has(e){return!!this.layout.fields[e]}get(e){let t=this.layout.fields[e];return t?{offset:t.offset,size:t.size}:void 0}getFlatUniformValues(e){let t={};for(let[n,r]of Object.entries(e)){let e=this.layout.uniformTypes[n];e?this._flattenCompositeValue(t,n,e,r):this.layout.fields[n]&&(t[n]=r)}return t}getData(e){let t=_e(this.layout.byteLength);new Uint8Array(t,0,this.layout.byteLength).fill(0);let n={i32:new Int32Array(t),u32:new Uint32Array(t),f32:new Float32Array(t),f16:new Uint16Array(t)},r=this.getFlatUniformValues(e);for(let[e,t]of Object.entries(r))this._writeLeafValue(n,e,t);return new Uint8Array(t,0,this.layout.byteLength)}_flattenCompositeValue(e,t,n,r){if(r!==void 0){if(typeof n==`string`||this.layout.fields[t])e[t]=r;else if(Array.isArray(n)){let i=n[0],a=n[1];if(Array.isArray(i))throw Error(`Nested arrays are not supported for ${t}`);if(typeof i==`string`&&p1(r)){this._flattenPackedArray(e,t,i,a,r);return}if(!Array.isArray(r)){O.warn(`Unsupported uniform array value for ${t}:`,r)();return}for(let n=0;n<Math.min(r.length,a);n++){let a=r[n];a!==void 0&&this._flattenCompositeValue(e,`${t}[${n}]`,i,a)}}else if(h(n)&&function(e){return!!e&&typeof e==`object`&&!Array.isArray(e)&&!ArrayBuffer.isView(e)}(r))for(let[i,a]of Object.entries(r)){if(a===void 0)continue;let r=`${t}.${i}`;this._flattenCompositeValue(e,r,n[i],a)}else O.warn(`Unsupported uniform value for ${t}:`,r)()}}_flattenPackedArray(e,t,n,r,i){let a=w(n,this.layout.layout).components;for(let n=0;n<r;n++){let r=n*a;if(r>=i.length)break;a===1?e[`${t}[${n}]`]=Number(i[r]):e[`${t}[${n}]`]=h1(i,r,r+a)}}_writeLeafValue(e,t,n){let r=this.layout.fields[t];if(!r){O.warn(`Uniform ${t} not found in layout`)();return}let{type:i,components:a,columns:o,rows:s,offset:c,columnStride:l}=r,u=e[i];if(a===1){u[c]=Number(n);return}if(o===1){for(let e=0;e<a;e++)u[c+e]=Number(n[e]??0);return}let d=0;for(let e=0;e<o;e++){let t=c+e*l;for(let e=0;e<s;e++)u[t+e]=Number(n[d++]??0)}}};function h1(e,t,n){return Array.prototype.slice.call(e,t,n)}var g1=128;function _1(e,t,n=16){if(e===t)return!0;if(!p1(e)||!p1(t)||e.length!==t.length)return!1;let r=Math.min(n,g1);if(e.length>r)return!1;for(let n=0;n<e.length;++n)if(t[n]!==e[n])return!1;return!0}var v1=class{name;uniforms={};modifiedUniforms={};modified=!0;bindingLayout={};needsRedraw=`initialized`;constructor(e){if(this.name=e?.name||`unnamed`,e?.name&&e?.shaderLayout){let t=e?.shaderLayout.bindings?.find(t=>t.type===`uniform`&&t.name===e?.name);if(!t)throw Error(e?.name);for(let e of t.uniforms||[])this.bindingLayout[e.name]=e}}setUniforms(e){for(let[t,n]of Object.entries(e))this._setUniform(t,n)&&!this.needsRedraw&&this.setNeedsRedraw(`${this.name}.${t}=${n}`)}setNeedsRedraw(e){this.needsRedraw=this.needsRedraw||e}getAllUniforms(){return this.modifiedUniforms={},this.needsRedraw=!1,this.uniforms||{}}_setUniform(e,t){return!_1(this.uniforms[e],t)&&(this.uniforms[e]=p1(t)?t.slice():t,this.modifiedUniforms[e]=!0,this.modified=!0,!0)}},y1=1024,b1=class extends m{device;uniformBlocks=new Map;shaderBlockLayouts=new Map;shaderBlockWriters=new Map;uniformBuffers=new Map;constructor(e,t,n={}){super(),this.device=e;for(let[n,r]of Object.entries(t)){let t=n,i=g(r.uniformTypes??{},{layout:r.layout??x1(e)}),a=new m1(i);this.shaderBlockLayouts.set(t,i),this.shaderBlockWriters.set(t,a);let o=new v1({name:n});o.setUniforms(a.getFlatUniformValues(r.defaultUniforms||{})),this.uniformBlocks.set(t,o)}this._initializeOwner(n.owner)}setUniforms(e,t){for(let[t,n]of Object.entries(e)){let e=t,r=this.shaderBlockWriters.get(e)?.getFlatUniformValues(n||{});this.uniformBlocks.get(e)?.setUniforms(r||{})}this.updateUniformBuffers(t)}getUniformBufferByteLength(e){let t=this.shaderBlockLayouts.get(e)?.byteLength||0;return Math.max(t,y1)}getUniformBufferData(e){let t=this.uniformBlocks.get(e)?.getAllUniforms()||{};return this.shaderBlockWriters.get(e)?.getData(t)||new Uint8Array}createUniformBuffer(e,t){t&&this.setUniforms(t);let n=this.getUniformBufferByteLength(e),r=this.device.createBuffer({usage:D.UNIFORM|D.COPY_DST,byteLength:n}),i=this.getUniformBufferData(e);return r.write(i),r}getManagedUniformBuffer(e){if(!this.uniformBuffers.get(e)){let t=this.getUniformBufferByteLength(e),n=this.device.createBuffer({usage:D.UNIFORM|D.COPY_DST,byteLength:t})._initializeOwner(this);this.uniformBuffers.set(e,n)}return this.uniformBuffers.get(e)}updateUniformBuffers(e){let t=!1;for(let n of this.uniformBlocks.keys()){let r=this.updateUniformBuffer(n,e);t||=r}return t&&O.log(3,`UniformStore.updateUniformBuffers(): ${t}`)(),t}updateUniformBuffer(e,t){let n=this.uniformBlocks.get(e),r=this.uniformBuffers.get(e),i=!1;if(r&&n?.needsRedraw){i||=n.needsRedraw;let a=this.getUniformBufferData(e);if((r=this.uniformBuffers.get(e))&&(t?this.device.writeBufferViaCommandEncoder(t,r,a):r.write(a)),O.level>=4){let t=this.uniformBlocks.get(e)?.getAllUniforms();O.log(4,`Writing to uniform buffer ${String(e)}`,a,t)()}}return i}};function x1(e){return e.type===`webgpu`?`wgsl-uniform`:`std140`}var S1={};function C1(e=`id`){return S1[e]=S1[e]||1,`${e}-${S1[e]++}`}function w1(e){let t=ye(e);return t!==void 0&&t!==`BigInt64Array`&&t!==`BigUint64Array`}var T1=0,E1=class{constructor(e){this.userData={},this.id=e.id||`geometry-${++T1}`,this.topology=e.topology,this.attributes={};let t=e.indices?e0(e.indices):void 0;for(let[n,r]of Object.entries(e.attributes||{})){let e=e0(r);if((n===`POSITION`||n===`positions`)&&(e.size||=3),n===`indices`){if(t)throw Error(`Geometry has multiple index attributes`);t=e}else this.attributes[n]=e}if(t){if(!(t.value instanceof Uint16Array||t.value instanceof Uint32Array))throw Error(`Geometry indices must be a Uint16Array or Uint32Array`);t.size=1,this.indices=t,function(e,t){let n=-1;for(let t of e.value)n=Math.max(n,Number(t));for(let[e,r]of Object.entries(t))if(!r.constant&&r.size){let t=r.value.length/r.size;if(n>=t)throw Error(`Geometry index ${n} exceeds ${e} vertex count ${t}`)}}(t,this.attributes)}if(this.vertexCount=e.vertexCount??function(e,t){if(t)return t.value.length;let n=1/0;for(let t of Object.values(e))!t.constant&&t.size&&(n=Math.min(n,t.value.length/t.size));if(!Number.isFinite(n))throw Error(`Geometry has no countable attributes`);return n}(this.attributes,this.indices),!Number.isInteger(this.vertexCount)||this.vertexCount<0)throw Error(`Geometry vertexCount must be a non-negative integer`)}getVertexCount(){return this.vertexCount}getAttributes(){return this.indices?{indices:this.indices,...this.attributes}:this.attributes}};function e0(e){let t=w1(e)?{value:e}:{...e};if(!w1(t.value))throw Error(`Geometry attributes must contain a typed-array value`);if(t.size!==void 0&&(!Number.isInteger(t.size)||t.size<1))throw Error(`Geometry attribute size must be a positive integer`);if(t.size&&t.value.length%t.size!==0)throw Error(`Geometry attribute length must be divisible by its size`);return t}var t0=class extends E1{bufferLayout;constructor(e){let t={},n=new Map;for(let[r,i]of Object.entries(e.attributes)){let e=n0(r),a=n.get(e);a&&delete t[a],n.set(e,r),t[r]=i}let r=e.indices,i=r instanceof Uint8Array?new Uint16Array(r):r&&!ArrayBuffer.isView(r)&&r.value instanceof Uint8Array?{...r,value:new Uint16Array(r.value)}:r;super({...e,attributes:t,indices:i});for(let[e,n]of Object.entries(t))!ArrayBuffer.isView(n)&&Object.isExtensible(n)&&e!==`indices`&&(Object.assign(n,this.attributes[e]),this.attributes[e]=n);this.bufferLayout=e.bufferLayout||r0(this.attributes)}};function n0(e){switch(e){case`POSITION`:return`positions`;case`NORMAL`:return`normals`;case`TEXCOORD_0`:return`texCoords`;case`TEXCOORD_1`:return`texCoords1`;case`COLOR_0`:return`colors`;default:return e}}function r0(e){let t=[];for(let[n,r]of Object.entries(e)){if(!r)continue;let{value:e,size:i,normalized:a}=r;if(i===void 0)throw Error(`Attribute ${n} is missing a size`);t.push({name:n0(n),format:C.getVertexFormatFromAttribute(e,i,a)})}return t}function i0(e,t={}){let n=t.bufferName||`geometry`;if(function(e,t){if(e.bufferLayout?.length!==1)return!1;let n=e.bufferLayout[0];return n.name===t&&!!n.attributes?.length&&!!e.attributes[t]}(e,n))return e;let r=t.minAttributeAlignment||4,i=t.padThreeComponentVertexFormats?o0(r,4):r,a=function(e,t){let n=new Map,r=t||Object.keys(e.attributes);for(let t of r){let r=e.attributes[t];r&&n.set(n0(t),[t,r])}return Array.from(n.values())}(e,t.attributes),o=[],s=0,c=1/0;for(let[e,n]of a){if(!n)continue;if(n.constant)throw Error(`Attribute ${e} is constant`);let{value:r,size:a,normalized:l}=n;if(!ArrayBuffer.isView(r))throw Error(`Attribute ${e} is missing typed array data`);if(a===void 0)throw Error(`Attribute ${e} is missing a size`);let u=C.getVertexFormatFromAttribute(r,a,l),d=C.getVertexFormatInfo(u),{byteLength:f}=d,p;if(t.padThreeComponentVertexFormats&&d.webglOnly){let e=y.getDataTypeInfo(d.type);u=C.makeVertexFormat(e.signedType,4,e.normalized),f=e.byteLength*4,p=e.normalized?2**(e.byteLength*8-Number(e.signed))-1:1}s=o0(s,i),o.push({sourceName:e,attributeName:n0(e),value:r,size:a,format:u,byteOffset:s,byteLength:f,wComponentValue:p}),s+=f;let m=r.length/a;if(!Number.isInteger(m))throw Error(`Attribute ${e} length is not divisible by size`);c=Math.min(c,m)}if(o.length===0||!Number.isFinite(c))throw Error(`Geometry ${e.id} has no interleavable attributes`);let l=o0(s,i),u=new ArrayBuffer(c*l);for(let e of o)a0(u,c,l,e);return new t0({id:e.id,topology:e.topology||`triangle-list`,vertexCount:e.vertexCount,indices:e.indices,attributes:{[n]:{value:new Uint8Array(u),size:l,byteStride:l}},bufferLayout:[{name:n,stepMode:`vertex`,byteStride:l,attributes:o.map(e=>({attribute:e.attributeName,format:e.format,byteOffset:e.byteOffset}))}]})}function a0(e,t,n,r){let i=r.value.constructor,a=i.BYTES_PER_ELEMENT;if(r.byteOffset%a!==0||n%a!==0)throw Error(`Attribute ${r.sourceName} is not aligned to its component type`);let o=new i(e),s=r.value,c=r.byteOffset/a,l=n/a,{wComponentValue:u}=r;if(u!==void 0)for(let e=0;e<t;e++){let t=e*3,n=e*l+c;o[n]=s[t],o[n+1]=s[t+1],o[n+2]=s[t+2],o[n+3]=u}else for(let e=0;e<t;e++){let t=e*r.size,n=e*l+c;for(let e=0;e<r.size;e++)o[n+e]=s[t+e]}}function o0(e,t){return Math.ceil(e/t)*t}var s0=1,c0=1,l0=class{time=0;channels=new Map;animations=new Map;playing=!1;lastEngineTime=-1;constructor(){}addChannel(e){let{delay:t=0,duration:n=1/0,rate:r=1,repeat:i=1}=e,a=s0++,o={time:0,delay:t,duration:n,rate:r,repeat:i};return this._setChannelTime(o,this.time),this.channels.set(a,o),a}removeChannel(e){this.channels.delete(e);for(let[t,n]of this.animations)n.channel===e&&this.detachAnimation(t)}isFinished(e){let t=this.channels.get(e);return t!==void 0&&this.time>=t.delay+t.duration*t.repeat}getTime(e){if(e===void 0)return this.time;let t=this.channels.get(e);return t===void 0?-1:t.time}setTime(e){this.time=Math.max(0,e);let t=this.channels.values();for(let e of t)this._setChannelTime(e,this.time);let n=this.animations.values();for(let e of n){let{animation:t,channel:n}=e;t.setTime(this.getTime(n))}}play(){this.playing=!0}pause(){this.playing=!1,this.lastEngineTime=-1}reset(){this.setTime(0)}attachAnimation(e,t){let n=c0++;return this.animations.set(n,{animation:e,channel:t}),e.setTime(this.getTime(t)),n}detachAnimation(e){this.animations.delete(e)}update(e){this.playing&&(this.lastEngineTime===-1&&(this.lastEngineTime=e),this.setTime(this.time+(e-this.lastEngineTime)),this.lastEngineTime=e)}_setChannelTime(e,t){let n=t-e.delay;n>=e.duration*e.repeat?e.time=e.duration*e.rate:(e.time=Math.max(0,n)%e.duration,e.time*=e.rate)}},u0=0,d0=`Animation Loop`,f0={requestAnimationFrame:e=>function(e){let t=typeof window<`u`?window.requestAnimationFrame||window.webkitRequestAnimationFrame||window.mozRequestAnimationFrame:null;return t?t.call(window,e):setTimeout(()=>e(typeof performance<`u`?performance.now():Date.now()),1e3/60)}(e),cancelAnimationFrame:e=>function(e){let t=typeof window<`u`?window.cancelAnimationFrame||window.webkitCancelAnimationFrame||window.mozCancelAnimationFrame:null;t?t.call(window,e):clearTimeout(e)}(e)},p0=class e{static defaultAnimationLoopProps={device:null,mobileQuality:void 0,onAddHTML:()=>``,onInitialize:async()=>null,onRender:()=>{},onFinalize:()=>{},onError:e=>{console.error(e)},profileGPU:!1,stats:void 0,autoResizeViewport:!1,animationFrameProvider:f0};device=null;canvas=null;props;animationProps=null;timeline=null;stats;sharedStats;cpuTime;gpuTime;frameRate;display;gpuTimingQuerySet=null;_needsRedraw=`initialized`;_initialized=!1;_running=!1;_animationFrameId=null;_nextFramePromise=null;_resolveNextFrame=null;_cpuStartTime=0;_error=null;_lastFrameTime=0;constructor(t){if(this.props={...e.defaultAnimationLoopProps,...t},!(t=this.props).device)throw Error(`No device provided`);this.stats=t.stats||new le({id:`animation-loop-${u0++}`}),this.sharedStats=x_.stats.get(d0),this.frameRate=this.stats.get(`Frame Rate`),this.frameRate.setSampleSize(1),this.cpuTime=this.stats.get(`CPU Time`),this.gpuTime=this.stats.get(`GPU Time`),this.setProps({autoResizeViewport:t.autoResizeViewport,animationFrameProvider:t.animationFrameProvider}),this.start=this.start.bind(this),this.stop=this.stop.bind(this),this._onMousemove=this._onMousemove.bind(this),this._onMouseleave=this._onMouseleave.bind(this)}destroy(){this.stop(),this._setDisplay(null),this._stopEventHandling(),this.destroyGPUTiming()}delete(){this.destroy()}reportError(t){this._error=t,this.props.onError(t),this.props.onError===e.defaultAnimationLoopProps.onError&&typeof window<`u`&&typeof ErrorEvent<`u`&&window.dispatchEvent(new ErrorEvent(`error`,{error:t,message:t.message}))}setNeedsRedraw(e){return this._needsRedraw=this._needsRedraw||e,this}needsRedraw(){let e=this._needsRedraw;return this._needsRedraw=!1,e}setProps(e){if(`autoResizeViewport`in e&&(this.props.autoResizeViewport=e.autoResizeViewport||!1),`animationFrameProvider`in e){let t=e.animationFrameProvider||f0;if(t!==this.props.animationFrameProvider){let e=this._animationFrameId!==null;e&&this._cancelAnimationFrame(),this.props.animationFrameProvider=t,e&&this._requestAnimationFrame()}}return this}async start(){if(this._running)return this;this._running=!0;try{if(!this._initialized){if(this._initialized=!0,await this._initDevice(),this._initialize(),!this._running)return null;await this.props.onInitialize(this._getAnimationProps())}return this._running?(this._cancelAnimationFrame(),this._requestAnimationFrame(),this):null}catch(e){let t=e instanceof Error?e:Error(`Unknown error`);throw this.props.onError(t),t}}stop(){if(this._running){let e=this.animationProps;this._cancelAnimationFrame(),this._nextFramePromise=null,this._resolveNextFrame=null,this._running=!1,this._lastFrameTime=0,e&&this.props.onFinalize(e)}return this}redraw(e,t=null){return this.device?.isLost||this._error||(this._beginFrameTimers(e),this._setupFrame(),this.animationProps&&(this.animationProps.animationFrame=t),this._updateAnimationProps(),this._renderFrame(this._getAnimationProps()),this._clearNeedsRedraw(),this._resolveNextFrame&&=(this._resolveNextFrame(this),this._nextFramePromise=null,null),this._endFrameTimers()),this}attachTimeline(e){return this.timeline=e,this.timeline}detachTimeline(){this.timeline=null}waitForRender(){return this.setNeedsRedraw(`waitForRender`),this._nextFramePromise||=new Promise(e=>{this._resolveNextFrame=e}),this._nextFramePromise}async toDataURL(){if(this.setNeedsRedraw(`toDataURL`),await this.waitForRender(),this.canvas instanceof HTMLCanvasElement)return this.canvas.toDataURL();throw Error(`OffscreenCanvas`)}_initialize(){this._startEventHandling(),this._initializeAnimationProps(),this._updateAnimationProps(),this._resizeViewport(),this.initializeGPUTiming()}_setDisplay(e){this.display&&(this.display.destroy(),this.display.animationLoop=null),e&&(e.animationLoop=this),this.display=e}_requestAnimationFrame(){this._running&&(this._animationFrameId=this.props.animationFrameProvider.requestAnimationFrame(this._animationFrame.bind(this)))}_cancelAnimationFrame(){this._animationFrameId!==null&&(this.props.animationFrameProvider.cancelAnimationFrame(this._animationFrameId),this._animationFrameId=null)}_animationFrame(e,t){if(this._running)try{this.redraw(e,t??null),this._requestAnimationFrame()}catch(e){let t=e instanceof Error?e:Error(String(e));this.reportError(t),this.stop()}}_renderFrame(e){if(this.display){this.display._renderFrame(e);return}let t=this.props.onRender(this._getAnimationProps());this.device&&t!==!1&&this.device.submit()}_clearNeedsRedraw(){this._needsRedraw=!1}_setupFrame(){this._resizeViewport()}_initializeAnimationProps(){let e=this.device?.getDefaultCanvasContext();if(!this.device||!e)throw Error(`loop`);let t=e?.canvas,n=e.props.useDevicePixels;this.animationProps={animationLoop:this,device:this.device,canvasContext:e,canvas:t,useDevicePixels:n,timeline:this.timeline,needsRedraw:!1,width:1,height:1,aspect:1,time:0,startTime:Date.now(),engineTime:0,tick:0,tock:0,animationFrame:null,_mousePosition:null,mobileQuality:this.props.mobileQuality}}_getAnimationProps(){if(!this.animationProps)throw Error(`animationProps`);return this.animationProps}_updateAnimationProps(){if(!this.animationProps)return;let{width:e,height:t,aspect:n}=this._getSizeAndAspect();(e!==this.animationProps.width||t!==this.animationProps.height)&&this.setNeedsRedraw(`drawing buffer resized`),n!==this.animationProps.aspect&&this.setNeedsRedraw(`drawing buffer aspect changed`),this.animationProps.width=e,this.animationProps.height=t,this.animationProps.aspect=n,this.animationProps.needsRedraw=this._needsRedraw,this.animationProps.engineTime=Date.now()-this.animationProps.startTime,this.timeline&&this.timeline.update(this.animationProps.engineTime),this.animationProps.tick=Math.floor(this.animationProps.time/1e3*60),this.animationProps.tock++,this.animationProps.time=this.timeline?this.timeline.getTime():this.animationProps.engineTime}async _initDevice(){if(this.device=await this.props.device,!this.device)throw Error(`No device provided`);this.canvas=this.device.getDefaultCanvasContext().canvas||null}_createInfoDiv(){if(this.canvas&&this.props.onAddHTML){let e=document.createElement(`div`);document.body.appendChild(e),e.style.position=`relative`;let t=document.createElement(`div`);t.style.position=`absolute`,t.style.left=`10px`,t.style.bottom=`10px`,t.style.width=`300px`,t.style.background=`white`,this.canvas instanceof HTMLCanvasElement&&e.appendChild(this.canvas),e.appendChild(t);let n=this.props.onAddHTML(t);n&&(t.innerHTML=n)}}_getSizeAndAspect(){if(!this.device)return{width:1,height:1,aspect:1};let[e,t]=this.device.getDefaultCanvasContext().getDrawingBufferSize();return{width:e,height:t,aspect:e>0&&t>0?e/t:1}}_resizeViewport(){this.props.autoResizeViewport&&this.device.gl&&this.device.gl.viewport(0,0,this.device.gl.drawingBufferWidth,this.device.gl.drawingBufferHeight)}_beginFrameTimers(e){let t=e??(typeof performance<`u`?performance.now():Date.now());if(this._lastFrameTime){let e=t-this._lastFrameTime;e>0&&this.frameRate.addTime(e)}this._lastFrameTime=t,this._consumeEncodedGpuTime(),this.cpuTime.timeStart()}_endFrameTimers(){this._consumeEncodedGpuTime(),this.cpuTime.timeEnd(),this._updateSharedStats()}initializeGPUTiming(){let e=this.device;if(!this.props.profileGPU||!e?.features.has(`timestamp-query`))return;let t=e.commandEncoder;if(!t.getTimeProfilingQuerySet()){try{this.gpuTimingQuerySet=e.createQuerySet({type:`timestamp`,count:256}),e.commandEncoder=e.createCommandEncoder({id:t.props.id,timeProfilingQuerySet:this.gpuTimingQuerySet})}catch{this.gpuTimingQuerySet?.destroy(),this.gpuTimingQuerySet=null;return}t.destroy()}}destroyGPUTiming(){let e=this.device,t=this.gpuTimingQuerySet;if(e&&t){let n=e.commandEncoder;n.getTimeProfilingQuerySet()===t&&(e.commandEncoder=e.createCommandEncoder({id:n.props.id}),n.destroy()),t.destroy(),this.gpuTimingQuerySet=null}}_consumeEncodedGpuTime(){let e=this.device?.commandEncoder;if(!this.props.profileGPU||!e?.getTimeProfilingQuerySet())return;let t=e._gpuTimeMs;t!==void 0&&(this.gpuTime.addTime(t),e._gpuTimeMs=void 0)}_updateSharedStats(){if(this.stats!==this.sharedStats){for(let e of Object.keys(this.sharedStats.stats))this.stats.stats[e]||delete this.sharedStats.stats[e];this.stats.forEach(e=>{let t=this.sharedStats.get(e.name,e.type);t.sampleSize=e.sampleSize,t.time=e.time,t.count=e.count,t.samples=e.samples,t.lastTiming=e.lastTiming,t.lastSampleTime=e.lastSampleTime,t.lastSampleCount=e.lastSampleCount,t._count=e._count,t._time=e._time,t._samples=e._samples,t._startTime=e._startTime,t._timerPending=e._timerPending})}}_startEventHandling(){this.canvas&&(this.canvas.addEventListener(`mousemove`,this._onMousemove),this.canvas.addEventListener(`mouseleave`,this._onMouseleave))}_stopEventHandling(){this.canvas?.removeEventListener(`mousemove`,this._onMousemove),this.canvas?.removeEventListener(`mouseleave`,this._onMouseleave)}_onMousemove(e){e instanceof MouseEvent&&(this._getAnimationProps()._mousePosition=[e.offsetX,e.offsetY])}_onMouseleave(e){this._getAnimationProps()._mousePosition=null}},m0=class{isConstant=!0;format;value;byteLength;constructor({format:e,value:t}){let n=at(e);if(n.fixedSizeList)throw Error(`GPUConstant cannot represent fixed-size-list storage columns`);let r=e===`unorm10-10-10-2`||e===`snorm10-10-10-2`?Uint32Array:v(at(e).type);if(t.constructor!==r)throw Error(`GPUConstant format "${e}" requires ${r.name}, received ${t.constructor.name}`);if(t.byteLength!==n.byteLength)throw Error(`GPUConstant format "${e}" requires exactly ${n.byteLength} bytes, received ${t.byteLength}`);let i=t.constructor;this.format=e,this.value=new i(t),this.byteLength=this.value.byteLength}},h0=Symbol(),g0=Symbol(),_0={};function v0(e=`id`){return _0[e]=_0[e]||1,`${e}-${_0[e]++}`}var y0=D.DEBUG_DATA_MAX_LENGTH,b0=class extends m{[h0]=!0;device;id;ready;usage;props;isReady=!0;generation=0;updateTimestamp;debugData=new ArrayBuffer(0);_debugDataEnabled;_maxDebugDataByteLength;_buffer;get buffer(){return this._buffer}get byteLength(){return this._buffer.byteLength}get[Symbol.toStringTag](){return`DynamicBuffer`}toString(){return`DynamicBuffer:"${this.id}":${this.byteLength}B`}toJSON(){return this.toString()}constructor(e,t){super();let{debugData:n=!1,buffer:r,owner:i,...a}=t;if(r&&r.device!==e)throw Error(`DynamicBuffer adopted buffers must belong to the supplied device`);if(r&&(a.byteLength!==void 0||a.data!==void 0))throw Error(`DynamicBuffer cannot combine an adopted buffer with byteLength or data`);let o=t.id||r?.id||v0(`dynamic-buffer`),s={...a,id:o,usage:a.usage??r?.usage,indexType:a.indexType??r?.indexType};(s.usage||0)&D.INDEX&&!s.indexType&&(a.data instanceof Uint32Array?s.indexType=`uint32`:a.data instanceof Uint16Array?s.indexType=`uint16`:a.data instanceof Uint8Array&&(s.indexType=`uint8`)),delete s.data,delete s.byteOffset,this.device=e,this.id=o,this.props=s,this.usage=s.usage||0,this._debugDataEnabled=!!n,this._maxDebugDataByteLength=typeof n==`object`&&n.maxByteLength!==void 0?n.maxByteLength:y0,this._buffer=r??this.device.createBuffer({...a,id:o}),this.ready=Promise.resolve(this._buffer),this.updateTimestamp=this._buffer.updateTimestamp,this._resetDebugData(this._buffer.byteLength),a.data&&this._writeDebugData(a.data,a.byteOffset||0);try{this.adopt(this._buffer),i!==void 0&&this.transferOwnershipTo(i)}catch(e){throw r?.owner===this&&r.transferOwnershipTo(void 0),this.destroy(),e}}write(e,t=0){this._buffer.write(e,t),this._touch(),this._writeDebugData(e,t)}async mapAndWriteAsync(e,t=0,n=this.byteLength-t){let r=null;await this._buffer.mapAndWriteAsync(async(t,i)=>{await e(t,i),r=new Uint8Array(t.slice(0,n))},t,n),this._touch(),r&&this._writeDebugData(r,t)}async readAsync(e=0,t=this.byteLength-e){let n=await this._buffer.readAsync(e,t);return this._writeDebugData(n,e)&&this._touch(),n}async mapAndReadAsync(e,t=0,n=this.byteLength-t){let r=null,i=await this._buffer.mapAndReadAsync(async(t,n)=>(r=new Uint8Array(t.slice(0)),await e(t,n)),t,n);return r&&this._writeDebugData(r,t)&&this._touch(),i}resize(e){b(!this.destroyed);let{byteLength:t,preserveData:n=!1}=e;if(t===this.byteLength)return!1;let r=Math.min(e.copyByteLength??Math.min(this.byteLength,t),this.byteLength,t),i=this._buffer,a=this.debugData.slice(0),{data:o,byteOffset:s,...c}=this.props,l=this.device.createBuffer({...c,byteLength:t});try{this.takeOwnershipOf(l),n&&r>0&&this._copyBufferContents(i,l,r)}catch(e){throw l.destroy(),e}return this._buffer=l,this._resetDebugData(t),n&&a.byteLength>0&&this._writeDebugData(a,0),this.destroyResourceIfOwned(i),this.generation++,this._touch(),!0}ensureSize(e,t){return e<=this.byteLength?!1:this.resize({byteLength:e,preserveData:t?.preserveData})}getBinding(e){return e?.offset===void 0&&e?.size===void 0?this._buffer:{buffer:this._buffer,offset:e?.offset,size:e?.size}}onDestroy(){this.debugData=new ArrayBuffer(0)}_copyBufferContents(e,t,n){let r=this.device.type===`webgpu`?Math.ceil(n/4)*4:n,i=this.device.createCommandEncoder();i.copyBufferToBuffer({sourceBuffer:e,destinationBuffer:t,size:r}),this.device.submit(i.finish())}_touch(){this.updateTimestamp=this.device.incrementTimestamp()}_resetDebugData(e){this.debugData=this._debugDataEnabled?new ArrayBuffer(Math.min(e,this._maxDebugDataByteLength)):new ArrayBuffer(0)}_writeDebugData(e,t){if(!this._debugDataEnabled||this.debugData.byteLength===0||t>=this.debugData.byteLength)return!1;let n=ArrayBuffer.isView(e)?new Uint8Array(e.buffer,e.byteOffset,e.byteLength):new Uint8Array(e),r=new Uint8Array(this.debugData),i=Math.min(n.byteLength,r.byteLength-t);return r.set(n.subarray(0,i),t),i>0}};function x0(e){return typeof e==`object`&&!!e&&`buffer`in e}function S0(e){return{type:e.type,shaderLanguage:e.info.shadingLanguage,shaderLanguageVersion:e.info.shadingLanguageVersion,gpu:e.info.gpu,limits:e.limits,features:e.features}}var C0={"+X":0,"-X":1,"+Y":2,"-Y":3,"+Z":4,"-Z":5};function w0(e){return e?Array.isArray(e)?e[0]??null:e:null}function T0(e){let{dimension:t,data:n}=e;if(!n)return null;switch(t){case`1d`:{let e=w0(n);if(!e)return null;let{width:t}=E0(e);return{width:t,height:1}}case`2d`:{if(ArrayBuffer.isView(n))return null;let e=w0(n);return e?E0(e):null}case`3d`:case`2d-array`:{if(!Array.isArray(n)||n.length===0)return null;let e=w0(n[0]);return e?E0(e):null}case`cube`:{let e=Object.keys(n)[0]??null;if(!e)return null;let t=w0(n[e]);return t?E0(t):null}case`cube-array`:{if(!Array.isArray(n)||n.length===0)return null;let e=n[0],t=Object.keys(e)[0]??null;if(!t)return null;let r=w0(e[t]);return r?E0(r):null}default:return null}}function E0(e){if(ee(e))return te(e);if(typeof e==`object`&&`width`in e&&`height`in e)return{width:e.width,height:e.height};throw Error(`Unsupported mip-level data`)}function ev(e){return typeof e==`object`&&!!e&&`data`in e&&`width`in e&&`height`in e}function tv(e){return ArrayBuffer.isView(e)}function nv(e){let{textureFormat:t,format:n}=e;if(t&&n&&t!==n)throw Error(`Conflicting texture formats "${t}" and "${n}" provided for the same mip level`);return t??n}function rv(e){let t=C0[e];if(t===void 0)throw Error(`Invalid cube face: ${e}`);return t}function iv(e,t){return 6*e+rv(t)}function av(e){throw Error(`setTexture1DData not supported in WebGL.`)}function ov(e,t,n,r){let i=Array.isArray(t)?t:[t],a=[];for(let t=0;t<i.length;t++){let o=i[t];if(ee(o))a.push({type:`external-image`,image:o,z:e,mipLevel:t});else if(ev(o))a.push({type:`texture-data`,data:o,textureFormat:nv(o),z:e,mipLevel:t});else if(tv(o)&&n)a.push({type:`texture-data`,data:{data:o,width:Math.max(1,n.width>>t),height:Math.max(1,n.height>>t),...r?{format:r}:{}},textureFormat:r,z:e,mipLevel:t});else throw Error(`Unsupported 2D mip-level payload`)}return a}function sv(e){let t=[];for(let n=0;n<e.length;n++)t.push(...ov(n,e[n]));return t}function cv(e){let t=[];for(let n=0;n<e.length;n++)t.push(...ov(n,e[n]));return t}function lv(e){let t=[];for(let[n,r]of Object.entries(e)){let e=rv(n);t.push(...ov(e,r))}return t}function uv(e){let t=[];return e.forEach((e,n)=>{for(let[r,i]of Object.entries(e)){let e=iv(n,r);t.push(...ov(e,i))}}),t}var dv=class e extends m{[g0]=!0;device;id;props;_texture=null;_sampler=null;_view=null;ready;isReady=!1;generation=0;updateTimestamp;loadController=new AbortController;resolveReady=()=>{};rejectReady;get texture(){if(!this._texture)throw Error(`Texture not initialized yet`);return this._texture}get sampler(){if(!this._sampler)throw Error(`Sampler not initialized yet`);return this._sampler}get view(){if(!this._view)throw Error(`View not initialized yet`);return this._view}get[Symbol.toStringTag](){return`DynamicTexture`}toString(){let e=this._texture?.width??this.props.width??`?`,t=this._texture?.height??this.props.height??`?`;return`DynamicTexture:"${this.id}":${e}x${t}px:(${this.isReady?`ready`:`loading...`})`}resolveTextureBinding(e){return this.isReady?this.texture:null}constructor(t,n){super(),this.device=t;let r=v0(`dynamic-texture`);this.props={...e.defaultProps,id:r,...n,data:null},this.id=this.props.id,this.ready=new Promise((e,t)=>{this.resolveReady=e,this.rejectReady=t}),this.updateTimestamp=this.device.incrementTimestamp(),this._initializeOwner(n.owner),this.initAsync(n)}async initAsync(e){let t=e.signal?AbortSignal.any([e.signal,this.loadController.signal]):this.loadController.signal,n,r=new Promise((e,t)=>{n=t}),i=()=>n(t.reason);try{let{data:n}=e,a=typeof n==`function`?t.aborted?void 0:n(t):n;t.addEventListener(`abort`,i,{once:!0}),t.aborted&&i();let o=await Promise.race([r,gv(a)]);t.throwIfAborted();let s={dimension:e.dimension??`2d`,data:o??null},c=s.data?fv({...s,width:e.width,height:e.height,format:e.format}):[],l=`format`in e&&e.format!==void 0,u=`usage`in e&&e.usage!==void 0,d=this.props.width&&this.props.height?{width:this.props.width,height:this.props.height}:T0(s)||{width:this.props.width||1,height:this.props.height||1};if(!d||d.width<=0||d.height<=0)throw Error(`${this} size could not be determined or was zero`);let f=pv(this.device,c,d,{format:l?e.format:void 0}),p=f.format??this.props.format,m={...this.props,owner:this,...d,format:p,mipLevels:1,data:void 0};this.device.isTextureFormatCompressed(p)&&!u&&(m.usage=A.SAMPLE|A.COPY_DST);let h=this.props.mipmaps&&!f.hasExplicitMipChain&&!this.device.isTextureFormatCompressed(p);if(this.device.type===`webgpu`&&h){let e=this.props.dimension===`3d`?A.SAMPLE|A.STORAGE|A.COPY_DST|A.COPY_SRC:A.SAMPLE|A.RENDER|A.COPY_DST|A.COPY_SRC;m.usage|=e}let g=this.device.getMipLevelCount(m.width,m.height),_=f.hasExplicitMipChain?f.mipLevels:this.props.mipLevels===`auto`?g:Math.max(1,Math.min(g,this.props.mipLevels??1)),v={...m,mipLevels:_};this._texture=this.device.createTexture(v),this._sampler=this.texture.sampler,this._view=this.texture.view,this._touchGeneration(),f.subresources.length&&this._setTextureSubresources(f.subresources),this.props.mipmaps&&!f.hasExplicitMipChain&&!h&&O.warn(`${this} skipping auto-generated mipmaps for compressed texture format`)(),h&&this.generateMipmaps(),this.isReady=!0,this.resolveReady(this.texture),O.info(1,`${this} created`)()}catch(e){let n=t.aborted?t.reason:e instanceof Error?e:Error(String(e));t.aborted&&this.ready.catch(()=>{}),this.rejectReady?.(n),this.rejectReady=void 0,this.destroy()}finally{t.removeEventListener(`abort`,i)}}onDestroy(){this.isReady||this.loadController.abort(),!this.isReady&&this.rejectReady&&(this.ready.catch(()=>{}),this.rejectReady(Error(`DynamicTexture destroyed before ready`))),this._texture&&(this._texture=null,this._sampler=null,this._view=null),this.isReady=!1}generateMipmaps(){this.device.type===`webgl`?(this.texture.generateMipmapsWebGL(),this._touch()):this.device.type===`webgpu`?(this.device.generateMipmapsWebGPU(this.texture),this._touch()):O.warn(`${this} mipmaps not supported on ${this.device.type}`)}setSampler(e={}){this._checkReady(),this.texture.setSampler(e),this._sampler=this.texture.sampler,this._touchGeneration()}async readBuffer(e={}){this.isReady||await this.ready;let t=e.width??this.texture.width,n=e.height??this.texture.height,r=e.depthOrArrayLayers??this.texture.depth,i=this.texture.computeMemoryLayout({width:t,height:n,depthOrArrayLayers:r}),a=this.device.createBuffer({byteLength:i.byteLength,usage:D.COPY_DST|D.MAP_READ});this.texture.readBuffer({...e,width:t,height:n,depthOrArrayLayers:r},a);let o=this.device.createFence();return await o.signaled,o.destroy(),a}async readAsync(e={}){this.isReady||await this.ready;let t=e.width??this.texture.width,n=e.height??this.texture.height,r=e.depthOrArrayLayers??this.texture.depth,i=this.texture.computeMemoryLayout({width:t,height:n,depthOrArrayLayers:r}),a=await this.readBuffer(e),o=await a.readAsync(0,i.byteLength);return a.destroy(),o.buffer instanceof ArrayBuffer?o.buffer:o.slice().buffer}resize(e){if(this._checkReady(),e.width===this.texture.width&&e.height===this.texture.height)return!1;let t=this.texture;return this._texture=t.clone({...e,owner:this}),this._sampler=this.texture.sampler,this._view=this.texture.view,this.destroyResourceIfOwned(t),this._touchGeneration(),O.info(`${this} resized`),!0}getCubeFaceIndex(e){let t=C0[e];if(t===void 0)throw Error(`Invalid cube face: ${e}`);return t}getCubeArrayFaceIndex(e,t){return 6*e+this.getCubeFaceIndex(t)}setTexture1DData(e){if(this._checkReady(),this.texture.props.dimension!==`1d`)throw Error(`${this} is not 1d`);let t=av(e);this._setTextureSubresources(t)}setTexture2DData(e,t=0){if(this._checkReady(),this.texture.props.dimension!==`2d`)throw Error(`${this} is not 2d`);let n=ov(t,e);this._setTextureSubresources(n)}setTexture3DData(e){if(this.texture.props.dimension!==`3d`)throw Error(`${this} is not 3d`);let t=sv(e);this._setTextureSubresources(t)}setTextureArrayData(e){if(this.texture.props.dimension!==`2d-array`)throw Error(`${this} is not 2d-array`);let t=cv(e);this._setTextureSubresources(t)}setTextureCubeData(e){if(this.texture.props.dimension!==`cube`)throw Error(`${this} is not cube`);let t=lv(e);this._setTextureSubresources(t)}setTextureCubeArrayData(e){if(this.texture.props.dimension!==`cube-array`)throw Error(`${this} is not cube-array`);let t=uv(e);this._setTextureSubresources(t)}_setTextureSubresources(e){for(let t of e){let{z:e,mipLevel:n}=t;switch(t.type){case`external-image`:let{image:r,flipY:i}=t;this.texture.copyExternalImage({image:r,z:e,mipLevel:n,flipY:i});break;case`texture-data`:let{data:a,textureFormat:o}=t;if(o&&o!==this.texture.format)throw Error(`${this} mip level ${n} uses format "${o}" but texture format is "${this.texture.format}"`);this.texture.writeData(a.data,{x:0,y:0,z:e,width:a.width,height:a.height,depthOrArrayLayers:1,mipLevel:n});break;default:throw Error(`Unsupported 2D mip-level payload`)}}e.length>0&&this._touch()}_checkReady(){this.isReady||O.warn(`${this} Cannot perform this operation before ready`)}_touch(){this.updateTimestamp=this.device.incrementTimestamp()}_touchGeneration(){this.generation++,this._touch()}static defaultProps={...A.defaultProps,owner:void 0,signal:void 0,dimension:`2d`,data:null,mipmaps:!1}};function fv(e){if(!e.data)return[];let t=e.width&&e.height?{width:e.width,height:e.height}:void 0,n=`format`in e?e.format:void 0;switch(e.dimension){case`1d`:return av(e.data);case`2d`:return ov(0,e.data,t,n);case`3d`:return sv(e.data);case`2d-array`:return cv(e.data);case`cube`:return lv(e.data);case`cube-array`:return uv(e.data);default:throw Error(`Unhandled dimension ${e.dimension}`)}}function pv(e,t,n,r){if(t.length===0)return{subresources:t,mipLevels:1,format:r.format,hasExplicitMipChain:!1};let i=new Map;for(let e of t){let t=i.get(e.z)??[];t.push(e),i.set(e.z,t)}let a=t.some(e=>e.mipLevel>0),o=r.format,s=1/0,c=[];for(let[t,r]of i){let i=[...r].sort((e,t)=>e.mipLevel-t.mipLevel),a=i[0];if(!a||a.mipLevel!==0)throw Error(`DynamicTexture: slice ${t} is missing mip level 0`);let l=hv(e,a);if(l.width!==n.width||l.height!==n.height)throw Error(`DynamicTexture: slice ${t} base level dimensions ${l.width}x${l.height} do not match expected ${n.width}x${n.height}`);let u=mv(a);if(u){if(o&&o!==u)throw Error(`DynamicTexture: slice ${t} base level format "${u}" does not match texture format "${o}"`);o=u}let d=e.getMipLevelCount(l.width,l.height),f=0;for(let t=0;t<i.length;t++){let n=i[t];if(!n||n.mipLevel!==t||t>=d)break;let r=hv(e,n),a=Math.max(1,l.width>>t),s=Math.max(1,l.height>>t);if(r.width!==a||r.height!==s)break;let u=mv(n);if(u&&(o||=u,u!==o))break;f++,c.push(n)}s=Math.min(s,f)}let l=Number.isFinite(s)?Math.max(1,s):1;return{subresources:c.filter(e=>e.mipLevel<l),mipLevels:l,format:o,hasExplicitMipChain:a}}function mv(e){if(e.type===`texture-data`)return e.textureFormat??nv(e.data)}function hv(e,t){switch(t.type){case`external-image`:return e.getExternalImageSize(t.image);case`texture-data`:return{width:t.data.width,height:t.data.height};default:throw Error(`Unsupported texture subresource`)}}async function gv(e){if(e=await e,Array.isArray(e))return await Promise.all(e.map(gv));if(e&&typeof e==`object`&&e.constructor===Object){let t=e,n=await Promise.all(Object.values(t).map(gv)),r=Object.keys(t),i={};for(let e=0;e<r.length;e++)i[r[e]]=n[e];return i}return e}function _v(e){return typeof e==`object`&&!!e&&`resolveTextureBinding`in e&&typeof e.resolveTextureBinding==`function`}var vv=class extends m{device;buffer;byteOffset=0;constructor(e,t){super(t),this.device=e}prepare(e){if(!this.buffer||this.buffer.byteLength<e){let t=Math.max(1024,(this.buffer?.byteLength??0)*2,e),n=this.adopt(this.device.createBuffer({id:`batch-uniforms`,byteLength:t,usage:D.UNIFORM|D.COPY_DST}));this.buffer&&this.destroyResourceIfOwned(this.buffer),this.buffer=n}this.byteOffset=0}getAlignedByteLength(e){let t=this.device.limits.minUniformBufferOffsetAlignment||1;return Math.ceil(e/t)*t}write(e){b(this.buffer&&this.byteOffset+e.byteLength<=this.buffer.byteLength);let t={buffer:this.buffer,offset:this.byteOffset,size:e.byteLength};return this.buffer.write(e,t.offset),this.byteOffset+=this.getAlignedByteLength(e.byteLength),t}onDestroy(){this.buffer=void 0,this.byteOffset=0}},yv=`__debugFramebufferState`,bv=8;function xv(e){let{framebuffer:t,targetWidth:n,targetHeight:r,topPx:i,leftPx:a,minimap:o}=e,s=o?Math.max(Math.floor(n/4),1):n,c=o?Math.max(Math.floor(r/4),1):r,l=Math.min(s/t.width,c/t.height),u=Math.max(Math.floor(t.width*l),1),d=Math.max(Math.floor(t.height*l),1),f=a,p=Math.max(r-i-d,0);return[f,p,f+u,p+d,d]}function Sv(e,t){if(!e)return t;let n=Number.parseInt(e,10);return Number.isFinite(n)?n:t}function Cv(e,t,n){if(e===t)return!0;if(!n||!e||!t)return!1;if(Array.isArray(e)){if(!Array.isArray(t)||e.length!==t.length)return!1;for(let r=0;r<e.length;r++)if(!Cv(e[r],t[r],n-1))return!1;return!0}if(Array.isArray(t))return!1;if(typeof e==`object`&&typeof t==`object`){let r=Object.keys(e),i=Object.keys(t);if(r.length!==i.length)return!1;for(let i of r)if(!t.hasOwnProperty(i)||!Cv(e[i],t[i],n-1))return!1;return!0}return!1}var wv=class{bufferLayouts;constructor(e){this.bufferLayouts=e}getBufferLayout(e){return this.bufferLayouts.find(t=>t.name===e)||null}getAttributeNamesForBuffer(e){return pe(e)}mergeBufferLayouts(e,t){let n=[...e];for(let e of t){let t=n.findIndex(t=>t.name===e.name);t<0?n.push(e):n[t]=e}return n}};function Tv(e,t){let n=ae(e),r=t.slice();return r.sort((e,t)=>ge(pe(e).map(e=>n[e]))-ge(pe(t).map(e=>n[e]))),r}function Ev(e,t){if(!e||!t.some(e=>e.bindingLayout?.length))return e;let n={...e,bindings:e.bindings.map(e=>({...e}))};`attributes`in(e||{})&&(n.attributes=e?.attributes||[]);for(let e of t)for(let t of e.bindingLayout||[])for(let e of iy(t.name)){let r=n.bindings.find(t=>t.name===e);r?.group===0&&(r.group=t.group),r&&t.visibility!==void 0&&(r.visibility=t.visibility),r?.type===`texture`&&t.sampleType!==void 0&&(r.sampleType=t.sampleType)}return n}function ey(e,t,n=[]){return e?t?{...e,attributes:e.attributes.length?function(e,t){let n=e.map(e=>({...e})),r=new Map(e.map(e=>[e.name,e])),i=new Map(e.map(e=>[e.location,e]));for(let e of t){let t=r.get(e.name);if(t){if(t.type!==e.type||t.location!==e.location)throw Error(`Shader attribute "${e.name}" conflicts with its inferred type or location`);continue}let a=i.get(e.location);if(a)throw Error(`Shader attributes "${a.name}" and "${e.name}" both use location ${e.location}`);n.push({...e})}return n}(e.attributes,t.attributes.filter(e=>n.includes(e.name))):t.attributes,bindings:function(e,t){let n=e.map(e=>({...e})),r=new Set(e.map(e=>e.name)),i=new Set(e.map(e=>`${e.group}:${e.location}`));for(let e of t){let t=`${e.group}:${e.location}`;!r.has(e.name)&&!i.has(t)&&n.push({...e})}return n}(e.bindings,t.bindings)}:e:t}function ty(e){return!(!e.uniformTypes||function(e){for(let t in e)return!1;return!0}(e.uniformTypes))}function ny(e){let t=[];for(let n of e){let e=Cd(n),r=new Set([n.vs,n.fs].flatMap(e=>e?Td(e).filter(e=>e.isStd140).map(e=>e.blockName):[])),i=r.has(e)?e:r.size===1?r.values().next().value:void 0;ty(n)&&i&&t.push({name:i,uniformTypes:n.uniformTypes})}return t}function ry(e,t){let n=[],r=new Set;for(let i of[...e||[],...t||[]])r.has(i.name)||(r.add(i.name),n.push(i));return n}function iy(e){let t=new Set([e,`${e}Uniforms`]);return e.endsWith(`Uniforms`)||t.add(`${e}Sampler`),[...t]}function ay(e,t,n){for(let[r,i]of Object.entries(t)){if(!i)continue;if(!i.format)throw Error(`${e} GPUVector "${r}" requires a format`);let t=n.find(e=>e.name===r);if(!t)throw Error(`${e} GPUVector "${r}" requires a Model buffer layout`);let a=t.attributes??[];if(a.length>1)throw Error(`${e} GPUVector "${r}" does not support interleaved layouts`);let o=a[0],s=t.format??o?.format,c=sy(e,r,i.format),l=t.byteStride??c.byteLength;if(s!==i.format||l!==i.byteStride||i.rowByteLength!==c.byteLength)throw Error(`${e} GPUVector "${r}" must match its Model buffer layout`)}}function oy(e,t){let n=Object.entries(t).filter(e=>e[1]!==void 0);if(n.length===0)return[];let[r,i]=n[0];for(let[t,a]of n){if(!a.format)throw Error(`${e} GPUVector "${t}" requires a format`);if(sy(e,t,a.format),a.length!==i.length)throw Error(`${e} GPUVector "${t}" rows must match "${r}" rows`);if(a.data.length!==i.data.length)throw Error(`${e} GPUVector chunk counts must align`)}let a=0;return i.data.map((t,r)=>{let i={};for(let[a,o]of n){let n=o.data[r];if(!n||n.length!==t.length)throw Error(`${e} GPUVector chunk ${r} row counts must align`);if(n.format!==o.format||n.byteStride!==o.byteStride||n.rowByteLength!==o.rowByteLength)throw Error(`${e} GPUVector "${a}" chunk layout must be stable`);i[a]=n}let o={batchIndex:r,rowIndexOffset:a,rowCount:t.length,data:i};return a+=t.length,o})}function sy(e,t,n){if(n.includes(`<`))throw Error(`${e} GPUVector "${t}" requires a fixed-width scalar format`);return C.getVertexFormatInfo(n)}function cy(e){let t;for(let n of Object.values(e)){if(!n||`isConstant`in n)continue;let e=0;for(let t of n.data)e+=t.length;if(b(e===n.length),t){b(n.length===t.length&&n.data.length===t.data.length);for(let e=0;e<n.data.length;e++)b(n.data[e].length===t.data[e].length)}else t=n}}function ly(e,t,n,r,i,a){let o=t.inputs,s=n.inputs,c=t.sourceLayouts,l=n.sourceLayouts,u=t.layouts,d=n.layouts,f=n.stepMode,p=t.batchCount,m=n.batchCount,h=Array.from({length:p},(e,n)=>t.getBatch(n)),g=Array.from({length:m},(e,t)=>n.getBatch(t)),_=uy(h),v=uy(g),y=e.vertexCount,b=e.instanceCount,x=!0;try{let o=e.isInstanced&&n.vertexCount===void 0,s=o?p*m:Math.max(p,m);if(p===0||m===0)return!0;for(let c=0;c<s;c++){let s=o?Math.floor(c/m):Math.min(c,p-1),l=o?c%m:Math.min(c,m-1);t.setInputs(h[s],u,`vertex`),n.setInputs(g[l],d,f),r();let S=t.rowCount===void 0?n.vertexCount===void 0?0:v[l]:_[s];a===`vertex`&&e.setVertexCount(Math.max(0,Math.min(t.rowCount??n.vertexCount??y,y-S))),a===`instance`&&n.instanceCount!==void 0&&e.setInstanceCount(Math.max(0,Math.min(n.instanceCount,b-v[l]))),!e.indexBuffer&&e.vertexCount===0||e.isInstanced&&e.instanceCount===0||(x=i()&&x)}}finally{t.setInputs(o,c,`vertex`),n.setInputs(s,l,f),r(),e.setVertexCount(y),e.setInstanceCount(b)}return x}function uy(e){let t=0;return e.map(e=>{let n=t;for(let n of Object.values(e))if(n&&`data`in n){t+=n.length;break}return n})}var dy=class{attributes={};attributeChunks={};bindings={};attributeSources;bindingSources;constructor(e){this.attributeSources=Object.entries(e.attributes??{}),this.bindingSources=Object.entries(e.bindings??{})}updateAttributes(e){let t;for(let[n,r]of this.attributeSources){let i=typeof r==`function`?r():r;b(!i.destroyed);let a=this.attributeChunks[n],o=this.attributes[n]!==i||a?.length!==i.data.length;for(let t=0;t<i.data.length;t++){let n=i.data[t];o||=a?.[t]!==n;let r=n.buffer instanceof D?n.buffer:n.buffer.buffer;b(!n.destroyed&&!r.destroyed&&r.device===e.device&&r.usage&D.VERTEX)}o&&(t??={...this.attributes},t[n]=i)}if(t){e.setAttributeVectors(t),this.attributes=t;for(let[e,n]of Object.entries(t))this.attributeChunks[e]=n.data.slice()}}updateBindings(e){for(let[t,n]of this.bindingSources){let r=typeof n==`function`?n():n;b(!r.destroyed),`data`in r&&b(r.data.length===1);let i=`data`in r?r.data[0]:r;if(b(!i.destroyed),this.bindings[t]!==i){let n=e.pipeline.shaderLayout.bindings?.find(e=>e.name===t);b(n),e.setBindings({[t]:fy(e.device,i,n)}),this.bindings[t]=i}}}};function fy(e,t,n){let{type:r}=n,i=r===`texture`||r===`storage`&&`format`in n;if(t instanceof A||t instanceof ne){let n=t instanceof A?t:t.texture;return b(i),b(n.device===e&&!n.destroyed),b(n.props.usage&(r===`texture`?A.SAMPLE:A.STORAGE)),t instanceof A?t.view:t}let{buffer:a,byteOffset:o,length:s,byteStride:c,rowByteLength:l}=t,u=a instanceof D?a:a.buffer,d=s*c;b(!t.destroyed&&u.device===e&&!u.destroyed),b(c===l&&d>0&&d%4==0&&o>=0&&o+d<=u.byteLength);let f=r===`uniform`;b(!i&&(f||r===`storage`||r===`read-only-storage`));let p=f?e.limits.minUniformBufferOffsetAlignment:e.limits.minStorageBufferOffsetAlignment;return b(!p||o%p===0),b(u.usage&(f?D.UNIFORM:D.STORAGE)),a instanceof D&&o===0&&d===a.byteLength?a:{buffer:a,offset:o,size:d}}var py=class extends m{device;id;inputs={};sourceLayouts;stepMode=`vertex`;claimedNames=new Set;layouts=[];buffers={};byteOffsets={};constants={};rowCount;vertexCount;instanceCount;constantBuffers={};constructor(e,t,n){super(n),this.device=e,this.id=t}setInputs(e,t,n,r=!0){if(r)cy(e);else for(let t of Object.values(e))t&&!F(t)&&b(t.data.length===1);this.claimedNames.clear(),this.inputs=e,this.sourceLayouts=t,this.stepMode=n,this.rowCount=void 0,this.vertexCount=void 0,this.instanceCount=void 0;let i=t??Object.entries(e).flatMap(([e,t])=>t&&!F(t)&&t.bufferLayout?[{...t.bufferLayout,name:e}]:[]),a=Object.entries(e).flatMap(([e,t])=>{if(!t||i.some(t=>t.name===e||t.attributes?.some(t=>t.attribute===e)))return[];b(t.format);let r=t.format;return[{name:e,stepMode:n,byteStride:F(t)?0:t.byteStride,attributes:[{attribute:e,format:r,byteOffset:0}]}]}),o=[...i,...function(e,t){let n=[],r,i=0,a=[...t].sort((t,n)=>{let r=e[t.name],i=e[n.name];return(r&&!F(r)?r.data[0]?.byteOffset??0:0)-(i&&!F(i)?i.data[0]?.byteOffset??0:0)});for(let t of a){let a=e[t.name],o=t.attributes[0];if(F(a)){r||(r={...t,attributes:[]},n.push(r));let e=Math.min(4,a.byteLength);i=Math.ceil(i/e)*e,r.attributes.push({...o,byteOffset:i}),i+=a.byteLength;continue}let s=n.find(n=>{let r=e[n.name];if(!r||F(r)||!r.data.length||!a.data.length)return!1;let i=a.data[0].byteOffset-r.data[0].byteOffset;return n.stepMode===t.stepMode&&n.byteStride===t.byteStride&&i>=0&&i+a.rowByteLength<=a.byteStride&&a.data.every((e,t)=>{let n=r.data[t];return e.buffer===n.buffer&&e.byteStride===n.byteStride&&e.byteOffset-n.byteOffset===i})});if(s){let t=e[s.name];s.attributes.push({...o,byteOffset:a.data[0].byteOffset-t.data[0].byteOffset})}else n.push({...t,attributes:[...t.attributes]})}return n}(e,a)];for(let[t,i]of Object.entries(e))if(i){if(!F(i)&&!Array.isArray(i.data))throw TypeError(`Expected a GPU vector or constant for ${t}`);!F(i)&&r&&((o.find(e=>e.name===t||e.attributes?.some(e=>e.attribute===t))?.stepMode??n)===`instance`?(b(this.instanceCount===void 0||this.instanceCount===i.length),this.instanceCount=i.length):(b(this.vertexCount===void 0||this.vertexCount===i.length),this.vertexCount=i.length),this.rowCount=n===`instance`?this.instanceCount:this.vertexCount),this.claimedNames.add(t)}this.layouts=o.flatMap(t=>{let r=e[t.name],i=t.attributes??(t.format?[{attribute:t.name,format:t.format,byteOffset:0}]:[]),a=i.filter(t=>F(e[t.attribute])),o={...t,stepMode:t.stepMode??n};return this.device.type!==`webgpu`||r&&!F(r)&&r.bufferLayout||!a.length||a.length===i.length?[{...o,byteStride:a.length===i.length&&a.length?0:o.byteStride}]:[{...o,attributes:i.filter(t=>!F(e[t.attribute]))},{...o,name:`${t.name}-constants`,byteStride:0,attributes:a}]}),this.buffers={},this.byteOffsets={},this.constants={};let s=new Set;for(let t of this.layouts){this.claimedNames.add(t.name);let n=t.attributes??(t.format?[{attribute:t.name,format:t.format,byteOffset:0}]:[]);for(let e of n)this.claimedNames.add(e.attribute);let r=e[t.name];if(r&&!F(r)){let e=r.bufferLayout||!r.format?0:(n.find(e=>e.attribute===t.name)??n[0])?.byteOffset??0;this.bindVector(t.name,r,e)}let i=0;for(let r of n){let n=e[r.attribute]??(r.attribute===t.name?e[t.name]:void 0);n&&(b(n.format===void 0||n.format===r.format),F(n)?(this.constants[r.attribute]=my(n),i=Math.max(i,(r.byteOffset??0)+n.byteLength)):this.buffers[t.name]||this.bindVector(t.name,n,r.byteOffset??0))}if(this.device.type===`webgpu`&&i&&!this.buffers[t.name]){let r=new Uint8Array(Math.ceil(i/4)*4);for(let t of n){let n=e[t.attribute];F(n)&&r.set(new Uint8Array(n.value.buffer,n.value.byteOffset,n.byteLength),t.byteOffset??0)}let a=this.constantBuffers[t.name];if(!a||a.byteLength<r.byteLength){let e=a;a=this.adopt(this.device.createBuffer({id:`${this.id}-${t.name}-constant`,byteLength:r.byteLength,usage:D.VERTEX|D.COPY_DST|D.COPY_SRC})),this.constantBuffers[t.name]=a,e&&this.destroyResourceIfOwned(e)}a.write(r),this.buffers[t.name]=a,s.add(t.name)}}for(let[e,t]of Object.entries(this.constantBuffers))s.has(e)||(this.destroyResourceIfOwned(t),delete this.constantBuffers[e])}get batchCount(){let e=Object.values(this.inputs).find(e=>e&&!F(e));return e&&!F(e)?e.data.length:1}getBatch(e){return Object.fromEntries(Object.entries(this.inputs).map(([t,n])=>{if(!n||F(n))return[t,n];let r=n.data[e];return[t,{...n,length:r?.length??0,data:r?[r]:[]}]}))}onDestroy(){this.constantBuffers={}}bindVector(e,t,n){let r=t.data[0];if(!r)return;let i=r.byteOffset-n;b(i>=0),this.buffers[e]=r.buffer,this.byteOffsets[e]=i}};function F(e){return!!(e&&`isConstant`in e&&e.isConstant)}function my(e){let t=C.getVertexFormatInfo(e.format);if(e.format===`snorm10-10-10-2`){let t=e.value[0];return new Float32Array([Math.max(-1,(t<<22>>22)/511),Math.max(-1,(t<<12>>22)/511),Math.max(-1,(t<<2>>22)/511),Math.max(-1,t>>30)])}if(e.format===`unorm10-10-10-2`){let t=e.value[0];return new Float32Array([(t&1023)/1023,(t>>>10&1023)/1023,(t>>>20&1023)/1023,(t>>>30)/3])}let n=Array.from(e.value);if(e.format===`unorm8x4-bgra`&&([n[0],n[2]]=[n[2],n[0]]),t.normalized){let r=e.value.BYTES_PER_ELEMENT*8,i=2**r-1;return new Float32Array(n.map(e=>t.signed?(e+2**(r-1))/i*2-1:e/i))}return t.integer?t.signed?new Int32Array(n):new Uint32Array(n):new Float32Array(n)}function hy(e){return(Array.isArray(e)?e.length===0||typeof e[0]==`number`:ArrayBuffer.isView(e)&&!(e instanceof DataView))||typeof e==`number`||typeof e==`boolean`}function gy(e,t={}){let n={bindings:{},uniforms:{}};return Object.keys(e).forEach(r=>{let i=e[r];Object.prototype.hasOwnProperty.call(t,r)||hy(i)?n.uniforms[r]=i:n.bindings[r]=i}),n}var _y=class{options={disableWarnings:!1};modules;moduleUniforms;moduleBindings;directBindings={};constructor(e,t){Object.assign(this.options,t);let n=sd(Object.values(e).filter(Cy));for(let t of n)e[t.name]=t;O.log(1,`Creating ShaderInputs with modules`,Object.keys(e))(),this.modules=e,this.moduleUniforms={},this.moduleBindings={};for(let[t,n]of Object.entries(e))n&&(this._addModule(n),n.name&&t!==n.name&&!this.options.disableWarnings&&O.warn(`Module name: ${t} vs ${n.name}`)())}destroy(){}setProps(e){e.bindings&&Object.assign(this.directBindings,e.bindings);for(let t of Object.keys(e)){if(t===`bindings`)continue;let n=t,r=e[n]||{},i=this.modules[n];if(!i)this.options.disableWarnings||O.warn(`Module ${t} not found`)();else{let e=this.moduleUniforms[n],t=this.moduleBindings[n],{uniforms:a,bindings:o}=gy(i.getUniforms?.(r,e)||r,i.uniformTypes);this.moduleUniforms[n]=vy(e,a,i.uniformTypes),this.moduleBindings[n]={...t,...o}}}}getModules(){return Object.values(this.modules)}addModules(e){let t=sd(e);for(let e of t){let t=e.name;this.modules[t]||(this.modules[t]=e,this._addModule(e))}}getUniformValues(){return this.moduleUniforms}getBindingValues(){let e={};for(let t of Object.values(this.moduleBindings))Object.assign(e,t);return Object.assign(e,this.directBindings),e}getModuleBindingValues(e){let t=this.moduleBindings[e];return t?{...t}:{}}getDebugTable(){let e={};for(let[t,n]of Object.entries(this.moduleUniforms))for(let[r,i]of Object.entries(n))e[`${t}.${r}`]={type:this.modules[t].uniformTypes?.[r],value:String(i)};return e}_addModule(e){let t=e.name;this.moduleUniforms[t]=vy({},e.defaultUniforms||{},e.uniformTypes),this.moduleBindings[t]={}}};function vy(e={},t={},n={}){let r={...e};for(let[i,a]of Object.entries(t))a!==void 0&&(r[i]=yy(e[i],a,n[i]));return r}function yy(e,t,n){if(!n||typeof n==`string`)return by(t);if(Array.isArray(n)){if(xy(t)||!Array.isArray(t))return by(t);let r=Array.isArray(e)&&!xy(e)?[...e]:[],i=r.slice();for(let e=0;e<t.length;e++){let a=t[e];a!==void 0&&(i[e]=yy(r[e],a,n[0]))}return i}if(!Sy(t))return by(t);let r=Sy(e)?e:{},i={...r};for(let[e,a]of Object.entries(t))a!==void 0&&(i[e]=yy(r[e],a,n[e]));return i}function by(e){return ArrayBuffer.isView(e)?Array.prototype.slice.call(e):Array.isArray(e)?xy(e)?e.slice():e.map(e=>e===void 0?void 0:by(e)):Sy(e)?Object.fromEntries(Object.entries(e).map(([e,t])=>[e,t===void 0?void 0:by(t)])):e}function xy(e){return ArrayBuffer.isView(e)||Array.isArray(e)&&(e.length===0||typeof e[0]==`number`)}function Sy(e){return!!e&&typeof e==`object`&&!Array.isArray(e)&&!ArrayBuffer.isView(e)}function Cy(e){return!!e?.dependencies}var wy=2,Ty=1e4,Ey=`render pipeline initialization failed`,e2=[`stencil8`,`depth16unorm`,`depth24plus`,`depth24plus-stencil8`,`depth32float`,`depth32float-stencil8`],t2=class e extends m{static async createAsync(e,t){let n=!d1.getAsyncCompilation(e),r=n?d1.beginAsyncCompilation(e):d1.getAsyncCompilation(e),i;try{i=new this(e,t)}finally{n&&d1.endAsyncCompilation(e,r)}try{return n?await Promise.all(r):await i._pipelineInitialization,i}catch(e){throw i.destroy(),e}}static defaultProps={...de.defaultProps,inferDrawCount:`no`,enforceMatchingVectorLengths:!0,geometry:null,attributeVectors:void 0,graphOutputs:void 0,source:void 0,sourceLanguage:void 0,vs:null,fs:null,id:`unnamed`,handle:void 0,userData:{},defines:{},modules:[],plugins:[],indexBuffer:null,indexCount:void 0,firstVertex:0,firstIndex:0,attributes:{},constantAttributes:{},bindings:{},uniforms:{},varyings:[],isInstanced:void 0,instanceCount:0,vertexCount:0,shaderInputs:void 0,pipelineFactory:void 0,shaderFactory:void 0,transformFeedback:void 0,shaderAssembler:void 0,debugShaders:void 0,disableWarnings:void 0};device;id;source;vs;fs;pipelineFactory;shaderFactory;userData={};parameters;_drawPipelineOverrides;topology;bufferLayout;isInstanced=void 0;instanceCount=0;vertexCount;indexCount;firstVertex;firstIndex;indexBuffer=null;bufferAttributes={};constantAttributes={};bindings={};vertexArray;transformFeedback=null;pipeline;shaderInputs;_uniformStore;_attributeInfos={};props;batchUniformBuffer;graphBindings;geometryVectorBindings;attributeVectorBindings;explicitBufferLayout=[];constructorDrawCounts;constructorDrawOffsets;drawingVectorBatches=!1;indexVector=null;currentAttributes={};currentAttributeByteOffsets={};_dynamicIndexBufferSource=null;_dynamicAttributeBufferSources={};_colorAttachmentFormats;_depthStencilAttachmentFormat;_pipelineNeedsUpdate=`newly created`;_pipelineRequest=0;_installedPipelineRequest=0;_needsRedraw=`initializing`;_drawBlockedReason=!1;_vertexCountSet=!1;_lastDrawTimestamp=-1;_bindingTable=[];_pipelineInitialization;get[Symbol.toStringTag](){return`Model`}toString(){return`Model(${this.id})`}constructor(t,n){super(),this.constructorDrawOffsets={firstVertex:n.firstVertex,firstIndex:n.firstIndex};let r=this.constructor.defaultProps;this.constructorDrawCounts={vertexCount:n.vertexCount??(r.vertexCount||void 0),instanceCount:n.instanceCount??(r.instanceCount||void 0)};let i=r.shaderAssembler,a=Object.hasOwn(n,`vertexCount`);this.props={...r,...n,shaderAssembler:n.shaderAssembler??(i&&n2(i,t.info.shadingLanguage)?i:t.info.shadingLanguage===`wgsl`?new ym:new _m)},this._vertexCountSet=a,n=this.props,this.id=n.id||C1(`model`),this.device=t,Object.assign(this.userData,n.userData),this.vertexCount=this.props.vertexCount,this.indexCount=this.props.indexCount,this.firstVertex=this.props.firstVertex,this.firstIndex=this.props.firstIndex,this.instanceCount=this.props.instanceCount,this.topology=this.props.topology,this.bufferLayout=this.props.bufferLayout,this.parameters=this.props.parameters,this._colorAttachmentFormats=this.props.colorAttachmentFormats,this.isInstanced=n.isInstanced??(n.instanceCount?!0:void 0),this.explicitBufferLayout=this.bufferLayout,this.geometryVectorBindings=new py(t,`${this.id}-geometry`,{owner:this}),this.attributeVectorBindings=new py(t,`${this.id}-attributes`,{owner:this});try{this._initializeProps(n);let e=S0(t),r=gd(this.props.plugins,e.shaderLanguage),i=_d(this.props.modules,r.modules),a=Object.fromEntries(i.map(e=>[e.name,e])),o=n.shaderInputs||new _y(a,{disableWarnings:this.props.disableWarnings});n.shaderInputs&&r.modules.length>0&&o.addModules(r.modules),this.setShaderInputs(o);let s=ry(this.props.modules,o.getModules()),c={...r.defines,...this.props.defines};if(this.device.type===`webgl`&&(this.props._uniformBlockLayouts=ny(s)),this.props.shaderLayout=Ev(this.props.shaderLayout,s)||null,this.device.type===`webgpu`&&this.props.source){let n=this.props.shaderAssembler;b(n2(n,`wgsl`));let i=this.props.debugShaders??t.props.debugShaders,{source:a,getUniforms:o,bindingTable:l,entryPoints:u={},shaderLayout:d}=n.assembleWGSLShader({platformInfo:e,...this.props,cacheWGSL:!t.props.debug&&(!i||i===`never`),modules:s,defines:c,pluginInjectionTargets:r.injectionTargets,pluginInjections:r.injections,pluginVertexInputs:r.vertexInputs,pluginInterStageVariables:r.interStageVariables});this.source=a,this.props.vertexEntryPoint=u.vertex||this.props.vertexEntryPoint,this.props.fragmentEntryPoint=u.fragment||this.props.fragmentEntryPoint,this._getModuleUniforms=o,this._bindingTable=l;let f=r2(d??t.getShaderLayout?.(this.source),r.vertexInputs),p=ey(this.props.shaderLayout,f,Object.keys(r.vertexInputs));this.props.shaderLayout=Ev(p||null,s)||null}else{let t=this.props.shaderAssembler;b(n2(t,`glsl`));let{vs:n,fs:i,getUniforms:a}=t.assembleGLSLShaderPair({platformInfo:e,...this.props,modules:s,defines:c,pluginInjectionTargets:r.injectionTargets,pluginInjections:r.injections,pluginVertexInputs:r.vertexInputs,pluginInterStageVariables:r.interStageVariables});this.vs=n,this.fs=i,this._getModuleUniforms=a,this._bindingTable=[]}this.pipelineFactory=n.pipelineFactory||d1.getDefaultPipelineFactory(this.device),this.shaderFactory=n.shaderFactory||f1.getDefaultShaderFactory(this.device);let l=d1.getAsyncCompilation(this.device);l?(this._pipelineInitialization=this._initializePipelineAsync(n),l.push(this._pipelineInitialization)):(this.pipeline=this._updatePipeline(),this._initializePipelineResources(n))}catch(t){try{e.prototype.destroy.call(this)}finally{throw t}}}_initializeProps(e){if(e.geometry&&this.setGeometry(e.geometry),e.attributeVectors&&this.setAttributeVectors(e.attributeVectors),e.graphOutputs){b(!e.graphOutputs.attributes||!e.attributeVectors);for(let t of Object.keys(e.graphOutputs.attributes??{}))b(!e.attributes?.[t]&&!e.constantAttributes?.[t]);for(let t of Object.keys(e.graphOutputs.bindings??{}))b(!e.bindings?.[t]);this.graphBindings=new dy(e.graphOutputs),this.graphBindings.updateAttributes(this)}}_usesManagedUniformBuffer(e){return!0}async _initializePipelineAsync(e){if(await this._updatePipelineAsync(),this.destroyed)throw Error(`Model destroyed during pipeline initialization`);this._initializePipelineResources(e)}_initializeAttributes(){this.applyVectorAttributes(),this.indexVector&&this.bindIndexVector()}_initializePipelineResources(e){this.vertexArray=this.adopt(this.device.createVertexArray({shaderLayout:this.pipeline.shaderLayout,bufferLayout:this.pipeline.bufferLayout})),this._initializeAttributes(),e.indexBuffer&&this.setIndexBuffer(e.indexBuffer),e.indexCount!==void 0&&this.setIndexCount(e.indexCount),this.constructorDrawOffsets.firstVertex!==void 0&&(this.firstVertex=this.constructorDrawOffsets.firstVertex),this.constructorDrawOffsets.firstIndex!==void 0&&(this.firstIndex=this.constructorDrawOffsets.firstIndex),e.isInstanced!==void 0&&(this.isInstanced=e.isInstanced),this.constructorDrawCounts.instanceCount!==void 0&&this.setInstanceCount(this.constructorDrawCounts.instanceCount),this.constructorDrawCounts.vertexCount!==void 0&&this.setVertexCount(this.constructorDrawCounts.vertexCount),e.attributes&&this.setAttributes(e.attributes),e.constantAttributes&&this.setConstantAttributes(e.constantAttributes),e.bindings&&this.applyBindings(e.bindings),this.graphBindings?.updateBindings(this),e.transformFeedback&&(this.transformFeedback=e.transformFeedback)}onBeforeDestroy(){this.pipeline&&(this.pipelineFactory.release(this.pipeline),this._releasePipelineShaders(this.pipeline.vs,this.pipeline.fs??null))}needsRedraw(){this._getBindingsUpdateTimestamp()>this._lastDrawTimestamp&&this.setNeedsRedraw(`contents of bound textures or buffers updated`);let e=this._needsRedraw;return this._needsRedraw=!1,e}setNeedsRedraw(e){this._needsRedraw||=e}getBindingDebugTable(){return this._bindingTable}predraw(e){this._syncDynamicBuffers(),this.updateShaderInputs(e),this.pipeline=this._updatePipeline()}draw(e,t){return t?this._withDrawParameters(e,t,()=>this._draw(e)):this._draw(e)}_withDrawParameters(e,{pipelineParameters:t,renderPassParameters:n},r){let i=this._drawPipelineOverrides,a=n&&e.getParameters();try{return t&&(this._drawPipelineOverrides=i?{...i,...t}:t),n&&e.setParameters(n),r()}finally{this._drawPipelineOverrides=i,a&&e.setParameters(a)}}drawCommand(e,t,n=0,r){return b(t.device===this.device&&!t.buffer.destroyed),b(t.type===`draw-indexed`==!!this.indexBuffer),this.drawIndirect(e,t.buffer,t.getCommandByteOffset(n),r)}drawIndirect(e,t,n=0,r){return b(this.device.type===`webgpu`&&(t.usage&D.INDIRECT)!==0),r?this._withDrawParameters(e,r,()=>this._draw(e,t,n)):this._draw(e,t,n)}_draw(e,t,n=0){if(this.graphBindings&&!this.drawingVectorBatches&&(this.graphBindings.updateAttributes(this),this.graphBindings.updateBindings(this)),this.indexVector?.length===0)return this._lastDrawTimestamp=this.device.timestamp,this._needsRedraw=!1,!0;if(!this.drawingVectorBatches&&(this.geometryVectorBindings.batchCount!==1||this.attributeVectorBindings.batchCount!==1))return t&&b(this.geometryVectorBindings.batchCount<=1&&this.attributeVectorBindings.batchCount<=1),this.drawVectorGroups(e);if(this._drawBlockedReason&&!this._pipelineNeedsUpdate)return O.info(wy,`>>> DRAWING ABORTED ${this.id}: ${this._drawBlockedReason}`)(),!1;let r=this._areBindingsLoading();if(r)return O.info(wy,`>>> DRAWING ABORTED ${this.id}: ${r} not loaded`)(),!1;this._syncAttachmentFormats(e);try{e.pushDebugGroup(`${this}.predraw(${e})`),this.device.type===`webgpu`?(this.updateShaderInputs(),this._syncDynamicBuffers(),this.pipeline=this._updatePipeline()):this.predraw(this.device.commandEncoder)}finally{e.popDebugGroup()}let i,a=this.pipeline.isErrored,o;try{e.pushDebugGroup(`${this}.draw(${e})`),this._logDrawCallStart(),this.pipeline=this._updatePipeline(),a=this.pipeline.isErrored;let r=this._drawPipelineOverrides?{...this._getDrawParameters(),...this._drawPipelineOverrides}:this._getDrawParameters();!a&&this.device.type===`webgpu`&&this._drawPipelineOverrides&&(o=this.pipelineFactory.createRenderPipeline({...this.pipeline.props,parameters:this._getPipelineParameters(r)}));let s=o??this.pipeline;if(s.isErrored)O.info(wy,`>>> DRAWING ABORTED ${this.id}: ${Ey}`)(),i=!1;else{let a=this.vertexArray.getDrawValidationError();if(a)O.info(wy,`>>> DRAWING ABORTED ${this.id}: ${a}`)(),this._drawBlockedReason=a,i=!1;else{let a=this._getCurrentShaderLayout(),o=this._getBindings(a),c=this._getBindGroups(a,o),{indexBuffer:l}=this.vertexArray,u=l?this.indexCount??(this._vertexCountSet?this.vertexCount:l.byteLength/(l.indexType===`uint32`?4:2)):void 0;e.setPipeline(s),e.setBindings(c,{_bindGroupCacheKeys:this._getBindGroupCacheKeys()}),e.setVertexArray(this.vertexArray),t?(l?e.drawIndexedIndirect(t,n):e.drawIndirect(t,n),i=!0):i=this.isInstanced===!0&&this.instanceCount===0||e.draw({isInstanced:this.isInstanced,vertexCount:this.vertexCount,instanceCount:this.isInstanced?this.instanceCount:void 0,indexCount:u,firstVertex:this.firstVertex,firstIndex:this.firstIndex,transformFeedback:this.transformFeedback||void 0,uniforms:this.props.uniforms,parameters:r,topology:this.topology})}}}finally{e.popDebugGroup(),this._logDrawCallEnd(),o&&this.pipelineFactory.release(o)}return this._logFramebuffer(e),i?(this._lastDrawTimestamp=this.device.timestamp,this._needsRedraw=!1):a?(this._needsRedraw=Ey,this._drawBlockedReason=Ey):this._needsRedraw=this._drawBlockedReason?this._drawBlockedReason:`waiting for resource initialization`,i}setGeometry(e){e&&this.setTopology(e.topology),this.setGeometryVectors(e?.attributes??{},e?.bufferLayout),this.setIndexVector(e?.indices??null),e?.vertexCount!==void 0&&this.setVertexCount(e.vertexCount)}setGeometryVectors(e,t){t??=this.getExplicitVectorLayouts(e)??this.getExplicitVectorLayouts(e,this.geometryVectorBindings.sourceLayouts),this.validateVectorLengthPolicy(),this.props.enforceMatchingVectorLengths&&cy(e),this.props.enforceMatchingVectorLengths&&(!this.isInstanced||this.attributeVectorBindings.vertexCount!==void 0)&&cy([...Object.values(e),...Object.values(this.attributeVectorBindings.inputs)]),this.geometryVectorBindings.setInputs(e,t,`vertex`,this.props.enforceMatchingVectorLengths),this.claimVectorLayouts(this.geometryVectorBindings),this.syncVectorBindings();let n=this.geometryVectorBindings.rowCount;b(n===void 0||this.attributeVectorBindings.vertexCount===void 0||n===this.attributeVectorBindings.vertexCount),this.props.inferDrawCount===`vertex`&&this.setVertexCount(n??this.attributeVectorBindings.vertexCount??0)}setAttributeVectors(e,t){t??=this.getExplicitVectorLayouts(e)??this.getExplicitVectorLayouts(e,this.attributeVectorBindings.sourceLayouts),this.isInstanced===void 0&&(t?.some(e=>e.stepMode===`instance`)||Object.values(e).some(e=>e&&`data`in e&&e.bufferLayout?.stepMode===`instance`))&&(this.isInstanced=!0);let n=!this.isInstanced||Object.entries(e).some(([e,n])=>n&&`data`in n&&(t?.find(t=>t.name===e||t.attributes?.some(t=>t.attribute===e))?.stepMode??n.bufferLayout?.stepMode)===`vertex`);this.validateVectorLengthPolicy(),n&&this.props.enforceMatchingVectorLengths&&cy([...Object.values(this.geometryVectorBindings.inputs),...Object.values(e)]),this.attributeVectorBindings.setInputs(e,t,this.isInstanced?`instance`:`vertex`,this.props.enforceMatchingVectorLengths),this.claimVectorLayouts(this.attributeVectorBindings),this.syncVectorBindings(),this.props.inferDrawCount===`instance`&&this.attributeVectorBindings.instanceCount!==void 0&&this.setInstanceCount(this.attributeVectorBindings.instanceCount);let r=this.attributeVectorBindings.vertexCount;if(r!==void 0&&this.props.inferDrawCount===`vertex`){let e=this.geometryVectorBindings.rowCount;b(e===void 0||e===r),e===void 0&&this.setVertexCount(r)}}setGPUAttributes(e,t){this.setAttributeVectors(e,t)}setIndexVector(e){e&&(b(e.format===`uint8`||e.format===`uint16`||e.format===`uint32`),b(e.data.length<=1),b(e.byteStride===(e.format===`uint32`?4:e.format===`uint16`?2:1))),this.indexVector=e,this.vertexArray&&this.bindIndexVector()}bindIndexVector(){let e=this.indexVector,t=e?.data[0];if(t&&this.indexVector){let e=t.buffer instanceof b0?t.buffer.buffer:t.buffer;b(e.indexType===this.indexVector.format&&t.byteOffset%this.indexVector.byteStride===0)}this.indexVector=null,this.setIndexBuffer(t?.buffer??null),this.indexVector=e,this.indexCount=e?.length,this.setDrawOffsets({firstVertex:t?.byteOffset??0,firstIndex:t?t.byteOffset/this.indexVector.byteStride:0})}claimVectorLayouts(e){this.explicitBufferLayout=this.explicitBufferLayout.filter(t=>!e.claimedNames.has(t.name)&&!t.attributes?.some(t=>e.claimedNames.has(t.attribute)))}getExplicitVectorLayouts(e,t=this.explicitBufferLayout){let n=new Set(Object.keys(e)),r=t.filter(e=>n.has(e.name)||e.attributes?.some(e=>n.has(e.attribute)));return r.length?r:void 0}getVectorBufferLayout(){let e=[this.geometryVectorBindings,this.attributeVectorBindings];return[...this.explicitBufferLayout.filter(t=>!e.some(e=>e.claimedNames.has(t.name)||t.attributes?.some(t=>e.claimedNames.has(t.attribute)))),...this.geometryVectorBindings.layouts,...this.attributeVectorBindings.layouts]}syncVectorBindings(){let e=this.getVectorBufferLayout();this.vertexArray?(this.applyBufferLayout(e),this.applyVectorAttributes()):this.bufferLayout=e}applyVectorAttributes(){let e=new Set(this.bufferLayout.map(e=>e.name));for(let t of Object.keys(this.currentAttributes))e.has(t)||delete this.currentAttributes[t];this.setAttributes({...this.currentAttributes,...this.geometryVectorBindings.buffers,...this.attributeVectorBindings.buffers},{byteOffsets:{...this.currentAttributeByteOffsets,...this.geometryVectorBindings.byteOffsets,...this.attributeVectorBindings.byteOffsets},disableWarnings:!0}),this.device.type===`webgl`&&this.setConstantAttributes({...this.geometryVectorBindings.constants,...this.attributeVectorBindings.constants})}setGPUVectors(e,t){let n=oy(this.id,e);b(n.length<=1),ay(this.id,e,this.bufferLayout),n[0]&&this.setGPUData(n[0].data),this.setBatchDrawCount(n[0]?.rowCount??0,t?.count)}drawVectorGroups(t){let n=this.drawingVectorBatches,r=this._vertexCountSet;this.drawingVectorBatches=!0;try{let n=ly(this,this.geometryVectorBindings,this.attributeVectorBindings,()=>this.syncVectorBindings(),()=>e.prototype.draw.call(this,t),this.props.inferDrawCount);return n&&(this._lastDrawTimestamp=this.device.timestamp,this._needsRedraw=!1),n}finally{this._vertexCountSet=r,this.drawingVectorBatches=n}}drawBatches(e,t,n){return n?this._withDrawParameters(e,n,()=>this.drawExplicitBatches(e,t)):this.drawExplicitBatches(e,t)}drawExplicitBatches(t,{vectors:n,onBatch:r}){let i=oy(this.id,n);ay(this.id,n,this.bufferLayout);for(let e of Object.keys(n))b(!n[e]||this.currentAttributes[e]);let a={...this.currentAttributes},o={...this.currentAttributeByteOffsets},s={...this.bindings},c=this.instanceCount,l=this.vertexCount,u=this.isInstanced,d=this._vertexCountSet,f=this.drawingVectorBatches,p=this.device.type===`webgpu`&&i.length?new b1(this.device,this.shaderInputs.modules):void 0;if(p&&this._uniformStore.uniformBuffers.size){this.batchUniformBuffer??=new vv(this.device,{owner:this});let e=0;for(let t of this._uniformStore.uniformBuffers.keys())e+=this.batchUniformBuffer.getAlignedByteLength(p.getUniformBufferData(t).byteLength);this.batchUniformBuffer.prepare(e*i.length)}this.drawingVectorBatches=!0;let m=!0;try{for(let n of i){this.setGPUData(n.data),this.setBatchDrawCount(n.rowCount),r?.(n);let i={};try{if(p){p.setUniforms(this.shaderInputs.getUniformValues());for(let[e,t]of this._uniformStore.uniformBuffers){let n=`${e}Uniforms`;this.bindings[n]===t&&(i[n]=t,this.applyBindings({[n]:this.batchUniformBuffer.write(p.getUniformBufferData(e))}))}}m=e.prototype.draw.call(this,t)&&m}finally{this.applyBindings(i)}}}finally{p?.destroy(),this.setAttributes(a,{byteOffsets:o});for(let e of Object.keys(this.bindings))e in s||delete this.bindings[e];this.applyBindings(s),this.setInstanceCount(c),this.setVertexCount(l),this.isInstanced=u,this._vertexCountSet=d,this.drawingVectorBatches=f}return m}setGPUData(e){this.setAttributes(Object.fromEntries(Object.entries(e).map(([e,t])=>[e,t.buffer])),{byteOffsets:Object.fromEntries(Object.entries(e).map(([e,t])=>{let n=this.bufferLayout.find(t=>t.name===e),r=t.byteOffset-(n?.attributes?.[0]?.byteOffset??0);return b(r>=0),[e,r]}))})}validateVectorLengthPolicy(){b(this.props.enforceMatchingVectorLengths!==!1||this.props.inferDrawCount===`no`)}setBatchDrawCount(e,t=this.props.inferDrawCount===`no`?`none`:this.props.inferDrawCount){t===`instance`?this.setInstanceCount(e):t===`vertex`&&this.setVertexCount(e)}setTopology(e){e!==this.topology&&(this.topology=e,this._setPipelineNeedsUpdate(`topology`))}setBufferLayout(e){this.explicitBufferLayout=e;let t=this.geometryVectorBindings,n=this.attributeVectorBindings,r=this.getExplicitVectorLayouts(t.inputs)??t.sourceLayouts,i=this.getExplicitVectorLayouts(n.inputs)??n.sourceLayouts;t.setInputs(t.inputs,r,`vertex`,this.props.enforceMatchingVectorLengths),n.setInputs(n.inputs,i,this.isInstanced?`instance`:`vertex`,this.props.enforceMatchingVectorLengths),this.props.enforceMatchingVectorLengths&&(!this.isInstanced||n.vertexCount!==void 0)&&cy([...Object.values(t.inputs),...Object.values(n.inputs)]),this.claimVectorLayouts(t),this.claimVectorLayouts(n),this.applyBufferLayout(this.getVectorBufferLayout())}applyBufferLayout(e){if(e=Tv(this.pipeline.shaderLayout,e),Cv(e,this.bufferLayout,-1))return;this.bufferLayout=e,this._setPipelineNeedsUpdate(`bufferLayout`),this.pipeline=this._updatePipeline();let t=this.vertexArray;this.vertexArray=this.adopt(this.device.createVertexArray({shaderLayout:this.pipeline.shaderLayout,bufferLayout:this.pipeline.bufferLayout})),this.destroyResourceIfOwned(t),this._dynamicAttributeBufferSources={},this.applyVectorAttributes(),this.indexBuffer&&this.vertexArray.setIndexBuffer(this.indexBuffer)}setParameters(e){Cv(e,this.parameters,2)||(this.parameters=e,this.device.type===`webgl`?this.setNeedsRedraw(`parameters`):this._setPipelineNeedsUpdate(`parameters`))}setInstanceCount(e){this.instanceCount=e,this.isInstanced===void 0&&e>0&&(this.isInstanced=!0),this.setNeedsRedraw(`instanceCount`)}setVertexCount(e){this.vertexCount=e,this._vertexCountSet=!0,this.setNeedsRedraw(`vertexCount`)}setIndexCount(e){this.indexCount=e,this.setNeedsRedraw(`indexCount`)}setDrawOffsets({firstVertex:e,firstIndex:t}){this.firstVertex=e,this.firstIndex=t,this.setNeedsRedraw(`drawOffsets`)}setShaderInputs(e){let t=new b1(this.device,e.modules,{owner:this}),n={};try{for(let[r,i]of Object.entries(e.modules))ty(i)&&this._usesManagedUniformBuffer(r)&&(n[`${r}Uniforms`]=t.getManagedUniformBuffer(r))}catch(e){throw t.destroy(),e}let r=this._uniformStore;if(r?.owner===this){let e=new Set(Array.from(r.uniformBuffers.values()).filter(e=>e.owner===r));for(let[t,n]of Object.entries(this.bindings)){let r=x0(n)?n.buffer:n;r instanceof D&&e.has(r)&&delete this.bindings[t]}}this.shaderInputs=e,this._uniformStore=t,Object.assign(this.bindings,n),r&&this.destroyResourceIfOwned(r),this.setNeedsRedraw(`shaderInputs`)}updateShaderInputs(e){this._uniformStore.setUniforms(this.shaderInputs.getUniformValues(),e),this.applyBindings(this._getShaderInputBindings()),this.setNeedsRedraw(`shaderInputs`)}_getShaderInputBindings(){return this.shaderInputs.getBindingValues()}setBindings(e){this.applyBindings(e)}applyBindings(e){Object.assign(this.bindings,e),this.setNeedsRedraw(`bindings`)}setTransformFeedback(e){this.transformFeedback=e,this.setNeedsRedraw(`transformFeedback`)}setIndexBuffer(e){this.indexVector&&(this.indexCount=void 0,this.firstVertex=0,this.firstIndex=0),this.indexVector=null;let t=e instanceof b0?e.buffer:e;this._dynamicIndexBufferSource=e instanceof b0?{source:e,generation:e.generation}:null,this.bindIndexBuffer(t),this.setNeedsRedraw(`indexBuffer`)}setAttributes(e,t){Object.assign(this.currentAttributes,e);for(let n of Object.keys(e))this.currentAttributeByteOffsets[n]=t?.byteOffsets?.[n]??0;this._drawBlockedReason=!1;let n=t?.disableWarnings??this.props.disableWarnings;e.indices&&O.warn(`Model:${this.id} setAttributes() - indexBuffer should be set using setIndexBuffer()`)(),this.bufferLayout=Tv(this.pipeline.shaderLayout,this.bufferLayout);let r=new wv(this.bufferLayout);for(let[i,a]of Object.entries(e)){let e=a instanceof b0?a.buffer:a,o=r.getBufferLayout(i);if(!o){n||O.warn(`Model(${this.id}): Missing layout for buffer "${i}".`)();continue}let s=r.getAttributeNamesForBuffer(o),c=!1;for(let r of s){let o=this._attributeInfos[r];if(o){let r=this.device.type===`webgpu`?this.vertexArray.getBufferSlot(o.bufferName):o.location;if(r===null){n||O.warn(`Model(${this.id}): Missing vertex array slot for buffer "${o.bufferName}".`)();continue}let s=t?.byteOffsets?.[i]??0;this.vertexArray.setBuffer(r,e,s),a instanceof b0?this._dynamicAttributeBufferSources[r]={source:a,generation:a.generation,byteOffset:s}:delete this._dynamicAttributeBufferSources[r],c=!0}}!c&&!n&&O.warn(`Model(${this.id}): Ignoring buffer "${e.id}" for unknown attribute "${i}"`)()}this.setNeedsRedraw(`attributes`)}setConstantAttributes(e,t){for(let[n,r]of Object.entries(e)){let e=this._attributeInfos[n];e?this.vertexArray.setConstantWebGL(e.location,r):(t?.disableWarnings??this.props.disableWarnings)||O.warn(`Model "${this.id}: Ignoring constant supplied for unknown attribute "${n}"`)()}this.setNeedsRedraw(`constants`)}_areBindingsLoading(){for(let e of Object.values(this.bindings))if(_v(e)&&!e.isReady)return e.id;return!1}_getBindings(e=this._getCurrentShaderLayout()){let t={};for(let[n,r]of Object.entries(this.bindings)){let i=i2(n,r,e);i&&(t[n]=i)}return t}_getBindGroups(e=this._getCurrentShaderLayout(),t=this._getBindings(e)){return e.bindings.length?me(e,t):{0:t}}_getBindGroupCacheKeys(){return{}}_getBindingsUpdateTimestamp(){let e=0;this._dynamicIndexBufferSource&&(e=Math.max(e,this._dynamicIndexBufferSource.source.updateTimestamp));for(let t of Object.values(this._dynamicAttributeBufferSources))e=Math.max(e,t.source.updateTimestamp);for(let t of Object.values(this.bindings))t instanceof ne?e=Math.max(e,t.texture.updateTimestamp):t instanceof D||t instanceof A||t instanceof S_||t instanceof b0?e=Math.max(e,t.updateTimestamp):_v(t)?e=t.isReady?Math.max(e,t.updateTimestamp):1/0:x0(t)&&(e=Math.max(e,(t.buffer instanceof b0,t.buffer.updateTimestamp)));return e}_setPipelineNeedsUpdate(e){this._pipelineNeedsUpdate||=e,this._drawBlockedReason=!1,this.setNeedsRedraw(e)}_getDrawParameters(){return this.parameters}_updatePipeline(){let e=this._preparePipelineUpdate();if(e){let t;try{t=this.pipelineFactory.createRenderPipeline(e.props)}catch(t){throw this._releasePipelineShaders(e.vertexShader,e.fragmentShader),this._pipelineNeedsUpdate=`pipeline creation failed`,t}this._finishPipelineUpdate(t,e.request)}return this.pipeline}async _updatePipelineAsync(){let e=this._preparePipelineUpdate();if(e){let t;try{t=await this.pipelineFactory.createRenderPipelineAsync(e.props)}catch(t){if(this._releasePipelineShaders(e.vertexShader,e.fragmentShader),!this.destroyed&&e.request<this._installedPipelineRequest)return this.pipeline;throw this._pipelineNeedsUpdate=`asynchronous pipeline creation failed`,t}if(this.destroyed)throw this.pipelineFactory.release(t),this._releasePipelineShaders(e.vertexShader,e.fragmentShader),Error(`Model destroyed during pipeline initialization`);if(e.request<this._installedPipelineRequest)return this.pipelineFactory.release(t),this._releasePipelineShaders(e.vertexShader,e.fragmentShader),this.pipeline;this._finishPipelineUpdate(t,e.request)}return this.pipeline}bindIndexBuffer(e){this.usesWebGPUStripTopology()&&e?.indexType!==this.indexBuffer?.indexType&&this._setPipelineNeedsUpdate(`stripIndexFormat`),this.indexBuffer=e,this.vertexArray.setIndexBuffer(e)}usesWebGPUStripTopology(){return this.device.type===`webgpu`&&(this.topology===`line-strip`||this.topology===`triangle-strip`)}_getPipelineParameters(e=this._getDrawParameters()){let t=this.indexBuffer?.indexType;this.usesWebGPUStripTopology()&&(t===`uint16`||t===`uint32`)&&(e={...e,stripIndexFormat:t});let n=this._depthStencilAttachmentFormat;if(n===!1){let{clearDepth:t,depthBias:n,depthBiasClamp:r,depthBiasSlopeScale:i,depthCompare:a,depthFormat:o,depthWriteEnabled:s,stencilBack:c,stencilCompare:l,stencilDepthFailOperation:u,stencilFailOperation:d,stencilFront:f,stencilPassOperation:p,stencilReadMask:m,stencilWriteMask:h,...g}=e;return g}let r=n&&e.depthFormat&&n!==e.depthFormat;if(this.device.type===`webgpu`&&!this.topology.startsWith(`triangle`)&&(`depthBias`in e||`depthBiasSlopeScale`in e||`depthBiasClamp`in e)){let{depthBias:t,depthBiasSlopeScale:i,depthBiasClamp:a,...o}=e;return r&&(o.depthFormat=n),o}return r?{...e,depthFormat:n}:e}_preparePipelineUpdate(){if(!this._pipelineNeedsUpdate)return null;let e=++this._pipelineRequest;this.pipeline&&O.log(1,`GPUVectorModel ${this.id}: Recreating pipeline because "${this._pipelineNeedsUpdate}".`)(),this._pipelineNeedsUpdate=!1;let t=null,n=null;try{t=this.shaderFactory.createShader({id:`${this.id}-vertex`,stage:`vertex`,source:this.source||this.vs,debugShaders:this.props.debugShaders}),this.source?n=t:this.fs&&(n=this.shaderFactory.createShader({id:`${this.id}-fragment`,stage:`fragment`,source:this.fs,debugShaders:this.props.debugShaders}))}catch(e){throw this._releasePipelineShaders(t,n),this._pipelineNeedsUpdate=`shader creation failed`,e}return{request:e,props:{...this.props,bindings:void 0,bufferLayout:this.bufferLayout,colorAttachmentFormats:this._colorAttachmentFormats,depthStencilAttachmentFormat:this._depthStencilAttachmentFormat===!1?void 0:this._depthStencilAttachmentFormat??this.props.depthStencilAttachmentFormat,topology:this.topology,parameters:this._getPipelineParameters(),bindGroups:void 0,vs:t,fs:n},vertexShader:t,fragmentShader:n}}_finishPipelineUpdate(e,t){let n=this.pipeline;this.pipeline=e,this._installedPipelineRequest=t,n&&(this.pipelineFactory.release(n),this._releasePipelineShaders(n.vs,n.fs??null)),this._attributeInfos=re(e.shaderLayout,this.bufferLayout)}_releasePipelineShaders(e,t){e&&this.shaderFactory.release(e),t&&t!==e&&this.shaderFactory.release(t)}_lastLogTime=0;_logOpen=!1;_logDrawCallStart(){let e=O.level>3?0:Ty;O.level<2||Date.now()-this._lastLogTime<e||(this._lastLogTime=Date.now(),this._logOpen=!0,O.group(wy,`>>> DRAWING MODEL ${this.id}`,{collapsed:O.level<=2})())}_logDrawCallEnd(){if(this._logOpen){let e=function(e,t){let n={},r=`Values`;if(e.attributes.length===0&&!e.varyings?.length)return{"No attributes or varyings":{[r]:`N/A`}};for(let t of e.attributes)if(t){let e=`${t.location} ${t.name}: ${t.type}`;n[`in ${e}`]={[r]:t.stepMode||`vertex`}}for(let t of e.varyings||[]){let e=`${t.location} ${t.name}`;n[`out ${e}`]={[r]:JSON.stringify(t)}}return n}(this.pipeline.shaderLayout,this.id);O.table(wy,e)();let t=this.shaderInputs.getDebugTable();O.table(wy,t)();let n=this._getAttributeDebugTable();O.table(wy,this._attributeInfos)(),O.table(wy,n)(),O.groupEnd(wy)(),this._logOpen=!1}}_drawCount=0;_logFramebuffer(e){let t=this.device.props.debugFramebuffers;if(this._drawCount++,!t)return;let n=e.props.framebuffer;(function(e,t,n){var r;if(e.device.type!==`webgl`)return;let i=(r=e.device,r.userData[yv]||={flushing:!1,queuedFramebuffers:[]},r.userData[yv]);i.flushing||(function(e){let t=e.props.framebuffer;return!t||t.handle===null}(e)?function(e,t,n){if(n.queuedFramebuffers.length===0)return;let{gl:r}=e.device,i=r.getParameter(36010),a=r.getParameter(36006),[o,s]=e.device.getDefaultCanvasContext().getDrawingBufferSize(),c=Sv(t.top,bv),l=Sv(t.left,bv);n.flushing=!0;try{for(let e of n.queuedFramebuffers){let[n,i,a,u,d]=xv({framebuffer:e,targetWidth:o,targetHeight:s,topPx:c,leftPx:l,minimap:t.minimap});r.bindFramebuffer(36008,e.handle),r.bindFramebuffer(36009,null),r.blitFramebuffer(0,0,e.width,e.height,n,i,a,u,16384,9728),c+=d+bv}}finally{r.bindFramebuffer(36008,i),r.bindFramebuffer(36009,a),n.flushing=!1}}(e,n,i):t&&function(e){return`colorAttachments`in e}(t)&&t.handle!==null&&(i.queuedFramebuffers.includes(t)||i.queuedFramebuffers.push(t)))})(e,n,{id:n?.id||`${this.id}-framebuffer`,minimap:!0})}_getAttributeDebugTable(){let e={};for(let[t,n]of Object.entries(this._attributeInfos)){let r=this.vertexArray.attributes[n.location];e[n.location]={name:t,type:n.shaderType,values:r?this._getBufferOrConstantValues(r,n.bufferDataType):`null`}}if(this.vertexArray.indexBuffer){let{indexBuffer:t}=this.vertexArray,n=t.indexType===`uint32`?new Uint32Array(t.debugData):new Uint16Array(t.debugData);e.indices={name:`indices`,type:t.indexType,values:n.toString()}}return e}_getBufferOrConstantValues(e,t){let n=y.getTypedArrayConstructor(t);return(e instanceof D?new n(e.debugData):e).toString()}_getCurrentShaderLayout(){return this.pipeline?.shaderLayout||this.props.shaderLayout||{bindings:[]}}_syncDynamicBuffers(){if(this._dynamicIndexBufferSource&&this._dynamicIndexBufferSource.generation!==this._dynamicIndexBufferSource.source.generation){let e=this._dynamicIndexBufferSource.source.buffer;this.bindIndexBuffer(e),this._dynamicIndexBufferSource.generation=this._dynamicIndexBufferSource.source.generation,this.setNeedsRedraw(`dynamic index buffer`)}for(let[e,t]of Object.entries(this._dynamicAttributeBufferSources))t.generation!==t.source.generation&&(this.vertexArray.setBuffer(Number(e),t.source.buffer,t.byteOffset),t.generation=t.source.generation,this.setNeedsRedraw(`dynamic attribute buffer`))}_syncAttachmentFormats(e){var t;if(this.device.type!==`webgpu`)return;let n=e.framebuffer||e.props.framebuffer,r=e.props,i=r.colorAttachmentFormats??n?.colorAttachments?.map(e=>{var t=e?.texture?.format;return t&&!a2(t)?t:null}),a=n?.depthStencilAttachment,o=r.depthStencilAttachmentFormat??(n?a?(t=a.props?.format??a.texture?.format)&&a2(t)?t:void 0:!1:void 0);Cv(this._colorAttachmentFormats,i,1)&&this._depthStencilAttachmentFormat===o||(this._colorAttachmentFormats=i,this._depthStencilAttachmentFormat=o,this._setPipelineNeedsUpdate(`attachment formats`))}};function n2(e,t){return e.shaderLanguage!==void 0&&e.shaderLanguage!==t?!1:t===`glsl`?`assembleGLSLShaderPair`in e&&typeof e.assembleGLSLShaderPair==`function`:`assembleWGSLShader`in e&&typeof e.assembleWGSLShader==`function`}function r2(e,t){return!e||Object.keys(t).length===0?e:{...e,attributes:e.attributes.map(e=>{let n=e.name.startsWith(`_luma_`)?e.name.slice(6):null;return n&&t[n]?{...e,name:n}:e})}}function i2(e,t,n){var r;if(_v(t)){let r=function(e,t,n){let r=oe(e,t,{ignoreWarnings:!0});return r?.type===`texture`||r?.type===`external-texture`?r:e.bindings.length===0&&n?.fallbackGroup!==void 0?{type:`texture`,name:t,group:n.fallbackGroup,location:0}:null}(n,e,{fallbackGroup:0});return r?t.resolveTextureBinding(r):null}return t instanceof b0?t.buffer:x0(t)?{buffer:(r=t.buffer)instanceof b0?r.buffer:r,offset:t.offset,size:t.size}:t}function a2(e){return e2.includes(e)}var o2=class extends m{id;userData={};topology;bufferLayout=[];vertexCount;indices;attributes;constructor(e,t=[...Object.values(e.attributes),...e.indices?[e.indices]:[]]){if(super(),this.id=e.id||C1(`geometry`),this.topology=e.topology,this.indices=e.indices||null,this.attributes=e.attributes,this.vertexCount=e.vertexCount,this.bufferLayout=e.bufferLayout||[],this.indices&&!(this.indices.usage&D.INDEX))throw Error(`Index buffer must have INDEX usage`);try{for(let e of t)this.adopt(e);e.owner!==void 0&&this.transferOwnershipTo(e.owner)}catch(e){for(let e of this.ownedResources)e.transferOwnershipTo(void 0);throw e}}getVertexCount(){return this.vertexCount}getAttributes(){return this.attributes}getIndexes(){return this.indices||null}_calculateVertexCount(e){return e.byteLength/12}};function s2(e,t,n){if(t instanceof o2)return t;let r=i0(t),i=function(e,t){if(!t.indices)return;let n=t.indices.value;return e.createBuffer({usage:D.INDEX,data:n})}(e,r),a={};try{let t=c2(e,r);return a=t.attributes,new o2({owner:n?.owner,topology:r.topology||`triangle-list`,bufferLayout:t.bufferLayout,vertexCount:r.vertexCount,indices:i,attributes:a})}catch(e){i?.destroy();for(let e of Object.values(a))e.destroy();throw e}}function c2(e,t){let n={};try{for(let[r,i]of Object.entries(t.attributes)){let a=t.bufferLayout?.find(e=>e.name===r)?.name||n0(r);i&&(n[a]=e.createBuffer({data:i.value,id:`${r}-buffer`}))}return{attributes:n,bufferLayout:t.bufferLayout||r0(t.attributes),vertexCount:t.vertexCount}}catch(e){for(let e of Object.values(n))e.destroy();throw e}}var l2=class extends m{attributes;indices;topology;vertexCount;bufferLayout;constructor(e){super(e),this.attributes=e.attributes,this.indices=e.indices??null,this.topology=e.topology??`triangle-list`,this.vertexCount=e.vertexCount,this.bufferLayout=e.bufferLayout}};function u2(e,t,n){let r=s2(e,t);try{let e=d2(r,n);return r.transferOwnershipTo(e),e}catch(e){throw r.destroy(),e}}function d2(e,t){let n={};for(let[t,r]of Object.entries(e.attributes)){let i=e.bufferLayout.find(e=>e.name===t),a=i?.format,o=i?.byteStride??(a?C.getVertexFormatInfo(a).byteLength:0),s=e.indices&&o?Math.floor(r.byteLength/o):e.vertexCount;n[t]={name:t,format:a,length:s,byteStride:o,rowByteLength:o,bufferLayout:i,data:[{buffer:r,byteOffset:0,length:s,format:a,byteStride:o,rowByteLength:o}]}}if(e.indices){let e=Math.min(...Object.values(n).map(e=>e.length));for(let[t,r]of Object.entries(n))n[t]={...r,length:e,data:r.data.map(t=>({...t,length:e}))}}let r=e.indices,i=r?.indexType===`uint32`?4:r?.indexType===`uint8`?1:2,a=r?r.byteLength/i:0,o=r?{name:`indices`,format:r.indexType,length:a,byteStride:i,rowByteLength:i,data:[{buffer:r,byteOffset:0,length:a,format:r.indexType,byteStride:i,rowByteLength:i}]}:null;return new l2({owner:t?.owner,attributes:n,indices:o,topology:e.topology,vertexCount:e.vertexCount,bufferLayout:e.bufferLayout})}var f2=class e extends t2{static defaultProps={...t2.defaultProps,material:void 0};static createRenderExecutable(t,n,r){b(!r.graphOutputs);let i=new e(t,{...r,bufferLayout:[...r.bufferLayout??[],...n.bufferLayout]});return{prepare(e){n.apply(i,e),i.predraw(e.commandEncoder)},encode(e){let t=n.indirect;t?(b(t.type===`draw-indexed`==!!i.indexBuffer),i.drawIndirect(e.renderPass,e.getBuffer(t.buffer),t.byteOffset)):i.draw(e.renderPass)},destroy:()=>i.destroy()}}get sourceGeometry(){return this.sourceGeometryValue}constructor(e,t){let n=t.geometry===void 0?new.target.defaultProps.geometry:t.geometry;p2(n);let r=n&&!(n instanceof l2)?s2(e,n):null;try{let i=r?d2(r):n;super(e,{...t,geometry:i instanceof l2?i:null})}catch(e){throw r&&r.owner===void 0&&r.destroy(),e}let i=r??(n instanceof l2?n:null);i&&this.adopt(i),this._gpuGeometry=r,this.sourceGeometryValue=t.sourceGeometry??n,r&&this.setIndexCount(this.props.indexCount);try{t.bindings&&this.adoptTextureBindings(t.bindings)}catch(e){throw super.destroy(),e}}adoptTextureBindings(e){let t=[];try{for(let n of Object.values(e)){if(!(n instanceof A))continue;let e=n.owner;this.adopt(n),e===void 0&&t.push(n)}}catch(e){for(let e of t)e.transferOwnershipTo(void 0);throw e}}_initializeProps(e){this.material=e.material||null,this._gpuGeometry=null,this.sourceGeometryValue=null,e.geometry&&super.setGeometry(e.geometry),super._initializeProps({...e,geometry:null})}_initializeAttributes(){super._initializeAttributes(),this._gpuGeometry&&super.setIndexCount(this.indexCountOverride)}onBeforeDestroy(){try{super.onBeforeDestroy()}finally{this._gpuGeometry=null,this.sourceGeometryValue=null}}setGeometry(e){p2(e);let t=this.getOwnedGeometry(this._gpuGeometry??this.props.geometry),n=e&&!(e instanceof l2)?s2(this.device,e):null,r=n?d2(n):e;try{super.setGeometry(r instanceof l2?r:null)}catch(t){throw n&&n.owner===void 0&&n!==e&&n.destroy(),t}let i=n??(e instanceof l2?e:null);i&&this.adopt(i),this._gpuGeometry=n,this.props.geometry=r instanceof l2?r:null,t&&t!==this.getOwnedGeometry(i)&&t.destroy(),e instanceof l2||super.setIndexCount(this.indexCountOverride),this.sourceGeometryValue=e}getOwnedGeometry(e){for(let t=e;t;t=t.owner)if(t.owner===this)return t}setIndexCount(e){this.indexCountOverride=e,super.setIndexCount(e)}setMaterial(e){this.material=e,this.setNeedsRedraw(`material`)}_usesManagedUniformBuffer(e){return!this.material?.ownsModule(e)}updateShaderInputs(e){super.updateShaderInputs(e),this.material?.updateShaderInputs(e)}_getShaderInputBindings(){let e=super._getShaderInputBindings(),t=this.material;return t?Object.fromEntries(Object.entries(e).filter(([e])=>!t.ownsBinding(e))):e}_areBindingsLoading(){let e=super._areBindingsLoading();if(e)return e;for(let e of Object.values(this.material?.bindings||{}))if(_v(e)&&!e.isReady)return e.id;return!1}_getBindGroups(e=this._getCurrentShaderLayout(),t=this._getBindings(e)){let n=super._getBindGroups(e,t);for(let[t,r]of Object.entries(this.material?.getBindingsByGroup(e)||{})){let e=Number(t);n[e]={...n[e]||{},...r}}return n}_getBindGroupCacheKeys(){let e=this.material?.getBindGroupCacheKey(3);return e?{3:e}:{}}_getBindingsUpdateTimestamp(){return Math.max(super._getBindingsUpdateTimestamp(),this.material?.getBindingsUpdateTimestamp()||0)}};function p2(e){(e instanceof l2||e instanceof o2)&&b(!e.destroyed)}var m2=35980,h2=35981,g2=class e extends m{device;model;transformFeedback;outputVectorBindings={};outputBuffers={};static defaultProps={...t2.defaultProps,owner:void 0,inputVectors:void 0,outputVectors:void 0,feedbackBufferMode:`separate`,outputs:void 0,feedbackBuffers:void 0};static isSupported(e){return e?.info?.type===`webgl`}constructor(t,n=e.defaultProps){if(super(),!e.isSupported(t))throw Error(`BufferTransform not yet implemented on WebGPU`);this.device=t,this.outputBuffers=n.feedbackBuffers||{};let{owner:r,inputVectors:i,outputVectors:a,...o}=n;this.model=this.adopt(new t2(this.device,{id:n.id||`buffer-transform-model`,fs:n.fs||function(e){let{input:t,inputChannels:n,output:r}={};if(!t)return bm;if(!n)throw Error(`inputChannels`);return`#version 300 es
in ${function(e){switch(e){case 1:return`float`;case 2:return`vec2`;case 3:return`vec3`;case 4:return`vec4`;default:throw Error(`invalid channels: ${e}`)}}(n)} ${t};
out vec4 ${r};
void main() {
  ${r} = ${function(e,t){switch(t){case 1:return`vec4(${e}, 0.0, 0.0, 1.0)`;case 2:return`vec4(${e}, 0.0, 1.0)`;case 3:return`vec4(${e}, 1.0)`;case 4:return e;default:throw Error(`invalid channels: ${t}`)}}(t,n)};
}`}(),topology:n.topology||`point-list`,varyings:n.outputs||n.varyings,...o,bufferMode:n.bufferMode||(n.feedbackBufferMode===`interleaved`?m2:h2)}));try{this.transformFeedback=this.adopt(this.device.createTransformFeedback({layout:this.model.pipeline.shaderLayout,buffers:n.feedbackBuffers})),this.model.setTransformFeedback(this.transformFeedback),i&&this.model.setGPUVectors(i,{count:`vertex`}),a&&this.setOutputVectors(a),this._initializeOwner(r)}catch(e){throw this.destroy(),e}}delete(){this.destroy()}run(e){let{inputVectors:t,outputVectors:n,inputBuffers:r,outputBuffers:i,...a}=e??{};r&&this.model.setAttributes(r),t&&this.model.setGPUVectors(t,{count:`vertex`}),i&&(this.outputBuffers=i),(i||n||Object.keys(this.outputVectorBindings).length>0)&&this.setOutputVectors(n??this.outputVectorBindings);let o=this.device.beginRenderPass({discard:!0,...a});try{this.model.draw(o)}finally{o.end()}}setOutputVectors(e){let t=oy(this.model.id,e);b(t.length===0||this.model.pipeline.props.bufferMode!==m2),b(t.length<=1),this.outputVectorBindings=e,this.transformFeedback.setBuffers({...this.outputBuffers,...Object.fromEntries(Object.entries(t[0]?.data??{}).map(([e,t])=>(b(t.byteStride===t.rowByteLength),[e,{buffer:t.buffer instanceof b0?t.buffer.buffer:t.buffer,byteOffset:t.byteOffset,byteLength:t.length*t.byteStride}])))})}getBuffer(e){return this.transformFeedback.getBuffer(e)}readAsync(e){let t=this.getBuffer(e);if(!t)throw Error(`BufferTransform#getBuffer`);if(t instanceof D)return t.readAsync();let{buffer:n,byteOffset:r=0,byteLength:i=n.byteLength}=t;return n.readAsync(r,i)}},_2=`struct VertexInputs {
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
`,v2=`#version 300 es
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
`,y2=[-1,-1,1,-1,-1,1,1,1],b2=[-1,-1,3,-1,-1,3],x2=class extends f2{constructor(e,t){let{geometryType:n=`quad`,...r}=t,i=n===`triangle`?b2:y2,a=i.map(e=>(e+1)/2),o=i.length/2;r.source&&=`${_2}
${r.source}`,super(e,{id:r.id||C1(`clip-space`),...r,vs:v2,vertexCount:o,geometry:new t0({topology:n===`triangle`?`triangle-list`:`triangle-strip`,vertexCount:o,attributes:{clipSpacePositions:{size:2,value:new Float32Array(i)},texCoords:{size:2,value:new Float32Array(a)},coordinates:{size:2,value:new Float32Array(a)}}})})}},S2={name:`background`,uniformTypes:{scale:`vec2<f32>`,flipY:`i32`}},C2=`@group(0) @binding(auto) var backgroundTexture: texture_2d<f32>;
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
`,w2=`#version 300 es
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
`,T2=class extends x2{backgroundTexture=null;flipY=!1;constructor(e,t){if(super(e,{...t,id:t.id||`background-texture-model`,source:C2,fs:w2,modules:[...t.modules||[],S2],parameters:{depthWriteEnabled:!1,...t.parameters||{},...t.blend?{blend:!0,blendColorOperation:`add`,blendAlphaOperation:`add`,blendColorSrcFactor:`one-minus-dst-alpha`,blendColorDstFactor:`one`,blendAlphaSrcFactor:`one-minus-dst-alpha`,blendAlphaDstFactor:`one`}:{}}}),!t.backgroundTexture)throw Error(`BackgroundTextureModel requires a backgroundTexture prop`);this.setProps(t)}setProps(e,t){let{backgroundTexture:n}=e;if(e.flipY!==void 0&&(this.flipY=e.flipY,this.backgroundTexture&&this.updateScale(this.backgroundTexture,t)),n){if(this.setBindings({backgroundTexture:n}),n.isReady){let e=n instanceof dv?n.texture:n;this.backgroundTexture=e,this.updateScale(e,t)}else n.ready.then(e=>{this.backgroundTexture=e,this.updateScale(e,t)})}}updateScale(e,t){if(!e){this.shaderInputs.setProps({background:{scale:[1,1],flipY:0}});return}let[n,r]=t??this.device.getCanvasContext().getDrawingBufferSize(),i=e.width,a=e.height,o=n/r,s=i/a,c=1,l=1;o>s?l=o/s:c=s/o,this.shaderInputs.setProps({background:{scale:[c,l],flipY:+!!this.flipY}})}},E2=class{id;current;next;constructor(e){this.id=e.id||`swap`,this.current=e.current,this.next=e.next}destroy(){this.current?.destroy(),this.next?.destroy()}swap(){let e=this.current;this.current=this.next,this.next=e}},e4=class extends E2{constructor(e,t){t={...t};let{width:n=1,height:r=1}=t,i=t.colorAttachments?.map(i=>typeof i==`string`?e.createTexture({id:`${t.id}-texture-0`,format:i,usage:A.SAMPLE|A.RENDER|A.COPY_SRC|A.COPY_DST,width:n,height:r}):i),a=e.createFramebuffer({...t,colorAttachments:i});i=t.colorAttachments?.map(i=>typeof i==`string`?e.createTexture({id:`${t.id}-texture-1`,format:i,usage:A.SAMPLE|A.RENDER|A.COPY_SRC|A.COPY_DST,width:n,height:r}):i);let o=e.createFramebuffer({...t,colorAttachments:i});super({current:a,next:o});for(let[e,n]of(t.colorAttachments||[]).entries())typeof n==`string`&&(a.colorAttachments[e].texture.transferOwnershipTo(a),o.colorAttachments[e].texture.transferOwnershipTo(o))}resize(e){if(e.width===this.current.width&&e.height===this.current.height)return!1;let{current:t,next:n}=this;return this.current=t.clone(e),t.destroy(),this.next=n.clone(e),n.destroy(),!0}},t4=2,n4=1e4,r4=class e{static async createAsync(t,n){let r=!d1.getAsyncCompilation(t),i=r?d1.beginAsyncCompilation(t):d1.getAsyncCompilation(t),a;try{a=new e(t,n)}finally{r&&d1.endAsyncCompilation(t,i)}try{return r?await Promise.all(i):await a._pipelineInitialization,a}catch(e){throw a.destroy(),e}}static defaultProps={...C_.defaultProps,id:`unnamed`,handle:void 0,userData:{},source:``,sourceLanguage:void 0,modules:[],defines:{},plugins:[],bindings:void 0,shaderInputs:void 0,pipelineFactory:void 0,shaderFactory:void 0,shaderAssembler:void 0,debugShaders:void 0};device;id;pipelineFactory;shaderFactory;userData={};bindings={};pipeline;source;shader;shaderInputs;_uniformStore;_pipelineNeedsUpdate=`newly created`;_getModuleUniforms;props;_destroyed=!1;_pipelineInitialization;constructor(t,n){if(t.type!==`webgpu`)throw Error(`Computation is only supported in WebGPU`);this.props={...e.defaultProps,...n,shaderAssembler:n.shaderAssembler??e.defaultProps.shaderAssembler??new ym},n=this.props,this.id=n.id||C1(`model`),this.device=t,Object.assign(this.userData,n.userData);let r=S0(t),i=gd(this.props.plugins,r.shaderLanguage);if(i.injectionTargets.length>0)throw Error(`Computation does not support ShaderPlugin render hooks`);if(Object.keys(i.vertexInputs).length>0||Object.keys(i.interStageVariables).length>0)throw Error(`Computation does not support ShaderPlugin vertex inputs or interStageVariables`);let a=_d(this.props.modules,i.modules),o=Object.fromEntries(a.map(e=>[e.name,e]));this.shaderInputs=n.shaderInputs||new _y(o),n.shaderInputs&&i.modules.length>0&&this.shaderInputs.addModules(i.modules),this.setShaderInputs(this.shaderInputs);let s=ry(this.props.modules,this.shaderInputs?.getModules()),c={...i.defines,...this.props.defines};this.props.shaderLayout=Ev(this.props.shaderLayout,s)||null,this.pipelineFactory=n.pipelineFactory||d1.getDefaultPipelineFactory(this.device),this.shaderFactory=n.shaderFactory||f1.getDefaultShaderFactory(this.device);let l=this.props.shaderAssembler;b(l instanceof ym);let{source:u,getUniforms:d,entryPoints:f={},shaderLayout:p}=l.assembleWGSLShader({platformInfo:r,...this.props,modules:s,defines:c,shaderStage:`compute`,computeEntryPoint:this.props.entryPoint,scanVertexAttributes:!1,pluginInjections:i.injections});this.source=u,this.props.entryPoint=f.compute||this.props.entryPoint,this._getModuleUniforms=d;let m=p??t.getShaderLayout?.(this.source,{scanVertexAttributes:!1});this.props.shaderLayout=Ev(this.props.shaderLayout||m||null,s)||null;let h=d1.getAsyncCompilation(this.device);h?(this._pipelineInitialization=this._updatePipelineAsync(),h.push(this._pipelineInitialization)):this.pipeline=this._updatePipeline(),n.bindings&&this.setBindings(n.bindings)}destroy(){this._destroyed||=(this.pipeline&&this.pipelineFactory.release(this.pipeline),this.shader&&this.shaderFactory.release(this.shader),this._uniformStore.destroy(),!0)}predraw(e){this.updateShaderInputs(e)}dispatch(e,t,n,r){try{this._logDrawCallStart(),this._setPipeline(e),e.dispatch(t,n,r)}finally{this._logDrawCallEnd()}}dispatchIndirect(e,t,n=0){try{this._logDrawCallStart(),this._setPipeline(e),e.dispatchIndirect(t,n)}finally{this._logDrawCallEnd()}}_setPipeline(e){this.pipeline=this._updatePipeline(),this.pipeline.setBindings(this.bindings),e.setPipeline(this.pipeline),e.setBindings({})}setVertexCount(e){}setInstanceCount(e){}setShaderInputs(e){this.shaderInputs=e,this._uniformStore=new b1(this.device,this.shaderInputs.modules);for(let[e,t]of Object.entries(this.shaderInputs.modules))if(ty(t)){let t=this._uniformStore.getManagedUniformBuffer(e);this.bindings[`${e}Uniforms`]=t}}setShaderModuleProps(e){let t=this._getModuleUniforms(e),n=Object.keys(t).filter(e=>!hy(t[e])),r={};for(let e of n)r[e]=t[e],delete t[e]}updateShaderInputs(e){this._uniformStore.setUniforms(this.shaderInputs.getUniformValues(),e)}setBindings(e){Object.assign(this.bindings,e)}_setPipelineNeedsUpdate(e){this._pipelineNeedsUpdate=this._pipelineNeedsUpdate||e}_updatePipeline(){let e=this._preparePipelineUpdate();return e&&(this.pipeline=this.pipelineFactory.createComputePipeline(e.props),this._finishPipelineUpdate(e.previousShader)),this.pipeline}async _updatePipelineAsync(){let e=this._preparePipelineUpdate();if(e){try{this.pipeline=await this.pipelineFactory.createComputePipelineAsync(e.props)}catch(t){throw this.shaderFactory.release(this.shader),this.shader=e.previousShader,this._pipelineNeedsUpdate=`asynchronous pipeline creation failed`,t}this._finishPipelineUpdate(e.previousShader)}return this.pipeline}_preparePipelineUpdate(){if(!this._pipelineNeedsUpdate)return null;let e=this.pipeline?this.shader:null;return this.pipeline&&O.log(1,`Model ${this.id}: Recreating pipeline because "${this._pipelineNeedsUpdate}".`)(),this._pipelineNeedsUpdate=!1,this.shader=this.shaderFactory.createShader({id:`${this.id}-fragment`,stage:`compute`,source:this.source,debugShaders:this.props.debugShaders}),{props:{...this.props,shader:this.shader},previousShader:e}}_finishPipelineUpdate(e){e&&this.shaderFactory.release(e)}_lastLogTime=0;_logOpen=!1;_logDrawCallStart(){let e=O.level>3?0:n4;O.level<2||Date.now()-this._lastLogTime<e||(this._lastLogTime=Date.now(),this._logOpen=!0,O.group(t4,`>>> DRAWING MODEL ${this.id}`,{collapsed:O.level<=2})())}_logDrawCallEnd(){if(this._logOpen){let e=this.shaderInputs.getDebugTable();O.table(t4,e)(),O.groupEnd(t4)(),this._logOpen=!1}}_drawCount=0;_getBufferOrConstantValues(e,t){let n=y.getTypedArrayConstructor(t);return(e instanceof D?new n(e.debugData):e).toString()}};function i4(e){return`@group(0) @binding(auto) var sourceTexture: texture_2d<f32>;
@group(0) @binding(auto) var sourceTextureSampler: sampler;

@fragment
fn fragmentMain(inputs: FragmentInputs) -> @location(0) vec4f {
  let texCoord = shaderPassRenderer_getTextureUV(inputs.coordinate);
  let texSize = vec2f(textureDimensions(sourceTexture));

  var fragColor = textureSample(sourceTexture, sourceTextureSampler, texCoord);
  fragColor = ${e}(fragColor, texSize, texCoord);
  return fragColor;
}
`}function a4(e){return`@group(0) @binding(auto) var sourceTexture: texture_2d<f32>;
@group(0) @binding(auto) var sourceTextureSampler: sampler;

@fragment
fn fragmentMain(inputs: FragmentInputs) -> @location(0) vec4f {
  let texCoord = shaderPassRenderer_getTextureUV(inputs.coordinate);
  let texSize = vec2f(textureDimensions(sourceTexture));
  return ${e}(sourceTexture, sourceTextureSampler, texSize, texCoord);
}
`}function o4(e){return`#version 300 es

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
`}function s4(e){return`#version 300 es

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
`}var c4={name:`textureTransform`,source:`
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
`,uniformTypes:{scale:`vec2<f32>`,flipY:`i32`}},l4=new Set([`original`,`previous`]),u4=class{device;shaderInputs;passRenderers;swapFramebuffers;textureModel;constructor(e,t){this.device=e;let n=t.shaderPasses.flatMap(e=>g4(e)?[...e.initialPasses?.fragment??[],...e.steps].map(e=>e.shaderPass):[e]);n.map(e=>ad(e));let r=n.reduce((e,t)=>({...e,[t.name]:t}),{});this.shaderInputs=t.shaderInputs||new _y(r);let i=e.getCanvasContext().getDrawingBufferSize(),a=t.colorFormat??e.preferredColorFormat;this.swapFramebuffers=new e4(e,{colorAttachments:[a],width:i[0],height:i[1]}),this.textureModel=new T2(e,{backgroundTexture:this.swapFramebuffers.current.colorAttachments[0].texture,flipY:t.flipY??e.type===`webgpu`});let o=t.flipY??e.type===`webgpu`;this.passRenderers=t.shaderPasses.map((n,r)=>new d4(e,n,this.shaderInputs,o,a,t.occurrences?.[r]))}destroy(){for(let e of this.passRenderers)e.destroy();this.swapFramebuffers.destroy(),this.textureModel.destroy()}resize(e){e||=this.device.getCanvasContext().getDrawingBufferSize(),this.swapFramebuffers.resize({width:e[0],height:e[1]});for(let t of this.passRenderers)t.resize(e)}resetHistory(){for(let e of this.passRenderers)e.resetHistory()}renderToScreen(e){return this.encodeToScreen(this.device.commandEncoder,e)}encodeToScreen(e,t){let n=this.encodeToTexture(e,t);return n?(this.drawOutput(e,n,null),!0):!1}drawOutput(e,t,n){let r=n??this.device.getDefaultCanvasContext().getCurrentFramebuffer({depthStencilFormat:!1});if(!r)return;this.textureModel.setProps({backgroundTexture:t},[r.width,r.height]),this.textureModel.predraw(e);let i=e.beginRenderPass({id:`fullscreen-effect-executor-to-screen`,framebuffer:r,clearDepth:!1});try{this.textureModel.draw(i)}finally{i.end()}}renderToTexture(e){return this.encodeToTexture(this.device.commandEncoder,e)}encodeToTexture(e,t){if(e.device!==this.device)throw Error(`FullscreenEffectExecutor command encoder must belong to the renderer device`);let{sourceTexture:n}=t;if(n instanceof dv&&!n.isReady)return null;let r=n instanceof dv?n.texture:n;if(this.passRenderers.length===0)return r;t.resetHistory&&this.resetHistory();let i=function(e,t){return t3(e.current)===t?e.next:e.current}(this.swapFramebuffers,r);this.textureModel.setProps({backgroundTexture:r},[i.width,i.height]),this.textureModel.predraw(e);let a=e.beginRenderPass({id:`fullscreen-effect-executor-seed-source`,framebuffer:i,clearColor:[0,0,0,1],clearDepth:!1});this.textureModel.draw(a),a.end();let o=i,s=t3(i),c=!1;try{for(let n of this.passRenderers){n.initializeHistoryTargets(r,this.textureModel,e),n.runComputeOptimization({commandEncoder:e,originalTexture:r,previousTexture:s,runtimeUniforms:t.uniforms||{}});for(let i of n.subPassExecutions){let a=i.output||`previous`,c=a===`previous`?n3(this.swapFramebuffers,o):n.getOutputFramebuffer(a),l=t3(c),u=n.resolveBindings({execution:i,originalTexture:r,previousTexture:s,outputTexture:l,externalBindings:t.bindings||{}}),d=b4(this.shaderInputs,i,t.uniforms||{},n.occurrence?.uniforms);i.subPassRenderer.prepare({commandEncoder:e,bindings:u,textureScale:r3(u.sourceTexture||s,l),uniforms:d});let f=e.beginRenderPass({id:`fullscreen-effect-executor-run-pass`,framebuffer:c,clearColor:[0,0,0,1],clearDepth:1});i.subPassRenderer.draw(f),f.end(),a===`previous`?(s=l,o=c):n.markTargetWritten(a)}}c=!0}finally{for(let e of this.passRenderers)e.finishFrame(c)}return s}},d4=class{occurrence;device;shaderInputs;passDefinition;renderTargets;subPassExecutions;computeRenderer;constructor(e,t,n,r,i,a){if(this.occurrence=a,this.device=e,this.shaderInputs=n,this.passDefinition=t,g4(t)){(function(e,t){for(let n of Object.keys(t))if(l4.has(n))throw Error(`${e}: render target name "${n}" is reserved`)})(t.name,t.renderTargets||{}),this.renderTargets=function(e,t,n){let r=e.getCanvasContext().getDrawingBufferSize(),i={};for(let[a,o]of Object.entries(t)){let t=o.format?o:{...o,format:n};if(t.aliasFor){let e=i[t.aliasFor];if(!e)throw Error(`${a}: target alias references an unknown earlier target`);let o=e3(r,t.scale),s=t.format??n;if(t.lifetime===`history`||e.spec.lifetime===`history`||!x4(t,e.spec)||e.texture.width!==o[0]||e.texture.height!==o[1]||e.texture.format!==s||t.storage&&!e.spec.storage||!S4(t,e.spec))throw Error(`${a}: target alias must match a transient target's size, format, and sampler`);i[a]=e}else i[a]=C4(e,a,t,r)}return i}(e,t.renderTargets||{},i);let{compute:n,passes:a}=m4(e,t,{colorFormat:i});n&&(this.computeRenderer=new f4(e,n,Object.fromEntries(Object.entries(this.renderTargets).map(([e,t])=>[e,t.texture.format])))),this.subPassExecutions=this.createPassExecutions(a,r)}else v4(t,t.name),this.renderTargets={},this.subPassExecutions=this.createPassExecutions(h4(t,t.name),r)}destroy(){this.computeRenderer?.destroy();for(let e of this.subPassExecutions)e.subPassRenderer.destroy();{let e=this.renderTargets;for(let t of new Set(Object.values(e)))t.framebuffer.destroy(),t.texture.destroy(),t.historyFramebuffer?.destroy(),t.historyTexture?.destroy()}}resize(e){{let t=this.device,n=this.renderTargets;for(let r of new Set(Object.values(n))){let n=e3(e,r.spec.scale);if(r.texture.width===n[0]&&r.texture.height===n[1])continue;r.framebuffer.destroy(),r.texture.destroy(),r.historyFramebuffer?.destroy(),r.historyTexture?.destroy();let i=C4(t,r.name,r.spec,e);r.texture=i.texture,r.framebuffer=i.framebuffer,r.historyTexture=i.historyTexture,r.historyFramebuffer=i.historyFramebuffer,r.historyInitialized=!1,r.writtenThisFrame=!1}}}runComputeOptimization(e){if(!this.computeRenderer)return;let t=this.resolveInputTexture(this.computeRenderer.optimization.input,e.originalTexture,e.previousTexture),{optimization:n}=this.computeRenderer,r=Object.fromEntries(Object.entries(n.outputs).map(([e,t])=>[e,this.renderTargets[t].texture.view]));this.computeRenderer.prepare(e.commandEncoder,t.view,r,{...this.shaderInputs.getUniformValues()[n.uniformModule],...n.uniforms,...e.runtimeUniforms[n.uniformModule],...this.occurrence?.uniforms?.[n.uniformModule]});let i=this.renderTargets[Object.values(n.outputs)[0]].texture,a=e.commandEncoder.beginComputePass({id:n.name});this.computeRenderer.dispatch(a,i.width,i.height),a.end();for(let e of Object.values(n.outputs))this.markTargetWritten(e)}resetHistory(){for(let e of Object.values(this.renderTargets))e.historyInitialized=!1,e.writtenThisFrame=!1}initializeHistoryTargets(e,t,n){for(let r of Object.values(this.renderTargets)){if(r.spec.lifetime!==`history`||r.historyInitialized)continue;let i=E4(r),a=r.spec.initialize||{clearColor:[0,0,0,0]};if(a===`original`){t.setProps({backgroundTexture:e},[i.width,i.height]),t.predraw(n);let a=n.beginRenderPass({id:`${r.name}-initialize-history`,framebuffer:i,clearColor:[0,0,0,0],clearDepth:!1});t.draw(a),a.end()}else n.beginRenderPass({id:`${r.name}-clear-history`,framebuffer:i,clearColor:a.clearColor,clearDepth:!1}).end();r.historyInitialized=!0}}getOutputFramebuffer(e){return this.getRenderTarget(e).framebuffer}markTargetWritten(e){this.getRenderTarget(e).writtenThisFrame=!0}finishFrame(e){for(let t of Object.values(this.renderTargets)){if(e&&t.spec.lifetime===`history`&&t.writtenThisFrame){let e=T4(t),n=E4(t);t.historyTexture=t.texture,t.historyFramebuffer=t.framebuffer,t.texture=e,t.framebuffer=n,t.historyInitialized=!0}t.writtenThisFrame=!1}}getRenderTarget(e){let t=this.renderTargets[e];if(!t)throw Error(`${this.getOwnerName()}: unknown render target "${e}"`);return t}resolveBindings(e){let{execution:t,originalTexture:n,previousTexture:r,outputTexture:i,externalBindings:a}=e,o=t.inputs||{sourceTexture:`previous`},s=this.shaderInputs.getModuleBindingValues(t.shaderPass.name),c=Object.fromEntries(Object.entries({...a,...this.occurrence?.bindings}).filter(([e])=>t.shaderPass.bindingLayout?.some(t=>t.name===e))),l={...s,...c},u=t.output||`previous`;for(let[e,a]of Object.entries(o)){if(!a)continue;let o=this.resolveInputTexture(a,n,r),s=a in this.renderTargets?this.renderTargets[a]:null;if(u!==`previous`&&a===u&&s?.spec.lifetime!==`history`)throw Error(`${t.ownerName}: subpass cannot read and write render target "${u}" in the same draw`);if(o===i)throw Error(`${t.ownerName}: subpass cannot sample from the render target it is writing to`);l[e]=o}return`sourceTexture`in l||(l.sourceTexture=r),l}createPassExecutions(e,t){return e.map(({subPass:e,...n})=>(function(e,t,n,r){let i=t||{sourceTexture:`previous`};for(let t of Object.values(i))if(t&&t!==`original`&&t!==`previous`&&!(t in r))throw Error(`${e}: unknown input source "${t}"`);if(n&&n!==`previous`&&!(n in r))throw Error(`${e}: unknown output target "${n}"`)}(n.ownerName,n.inputs,n.output,this.renderTargets),{...n,subPassRenderer:new p4(this.device,n.shaderPass,e,t)}))}resolveInputTexture(e,t,n){switch(e){case`original`:return t;case`previous`:return n;default:{let t=this.getRenderTarget(e);return t.spec.lifetime===`history`&&!t.writtenThisFrame?T4(t):t.texture}}}getOwnerName(){return this.passDefinition.name}},f4=class{optimization;computation;parameterBuffer;constructor(e,t,n){this.optimization=t,this.parameterBuffer=e.createBuffer({id:`${t.name}-parameters`,byteLength:Math.max(Math.ceil(t.uniformNames.length/4)*16,16),usage:D.UNIFORM|D.COPY_DST});let r=Object.entries(t.outputs).map(([e,t],r)=>({name:e,type:`storage`,group:0,location:r+2,access:`write-only`,format:n[t]}));try{this.computation=new r4(e,{id:t.name,source:t.source,shaderLayout:{bindings:[{name:t.uniformBinding,type:`uniform`,group:0,location:0},{name:`sourceTexture`,type:`texture`,group:0,location:1,sampleType:`unfilterable-float`},...r]}})}catch(e){throw this.parameterBuffer.destroy(),e}}prepare(e,t,n,r){let i=new Float32Array(Math.max(Math.ceil(this.optimization.uniformNames.length/4)*4,4));for(let[e,t]of this.optimization.uniformNames.entries()){let n=r[t];i[e]=typeof n==`number`?n:0}this.parameterBuffer.device.writeBufferViaCommandEncoder(e,this.parameterBuffer,i),this.computation.setBindings({[this.optimization.uniformBinding]:this.parameterBuffer,sourceTexture:t,...n}),this.computation.predraw(e)}dispatch(e,t,n){this.computation.dispatch(e,Math.ceil(t/this.optimization.workgroupSize[0]),Math.ceil(n/this.optimization.workgroupSize[1]),1)}destroy(){this.computation.destroy(),this.parameterBuffer.destroy()}},p4=class{model;shaderPass;subPass;flipY;constructor(e,t,n,r){ad(t),this.shaderPass=t,this.subPass=n,this.flipY=r;let i=function(e){let{shaderPass:t,action:n,shadingLanguage:r}=e;if(r===`glsl`?!t.fs:!t.source)throw Error(`${t.name}: fullscreen effect requires a ${r} fragment implementation`);switch(n){case`filter`:let e=`${t.name}_filterColor_ext`;return r===`wgsl`?i4(e):o4(e);case`sample`:let n=`${t.name}_sampleColor`;return r===`wgsl`?a4(n):s4(n);default:throw Error(`${t.name} no fragment shader generated for shader pass`)}}({shaderPass:t,action:n.action||n.filter&&`filter`||n.sampler&&`sample`||`filter`,shadingLanguage:e.info.shadingLanguage});this.model=new x2(e,{id:`${t.name}-subpass`,source:i,fs:i,modules:[c4,t],parameters:{depthWriteEnabled:!1}})}destroy(){this.model.destroy()}prepare(e){let{commandEncoder:t,bindings:n,textureScale:r,uniforms:i}=e;if(this.model.shaderInputs.setProps({textureTransform:{scale:r,flipY:+!!this.flipY}}),this.model.shaderInputs.setProps({[this.shaderPass.name]:this.shaderPass.uniforms||{}}),this.model.shaderInputs.setProps({[this.shaderPass.name]:i||{}}),this.model.setBindings(n||{}),e.replayUniforms)for(let e of this.model._uniformStore.uniformBlocks.values())e.setNeedsRedraw(`graph effect upload`);this.model.predraw(t)}draw(e){this.model.draw(e)}};function m4(e,t,n={}){let r=t.initialPasses?.fragment??[],i=n.allowCompute!==!1&&_4(e,t,n.colorFormat)?t.initialPasses?t.initialPasses.compute:t.compute:void 0;return{compute:i,passes:(t.initialPasses?[...i?[]:r,...t.steps]:i?t.steps.filter(e=>!t.compute.replacedPasses.includes(e.shaderPass.name)):t.steps).flatMap(e=>{let n=t.name+`/`+e.shaderPass.name;return v4(e.shaderPass,n),h4(e.shaderPass,n,e)})}}function h4(e,t,n){let r=e.passes??[];return r.map((i,a)=>({ownerName:t,shaderPass:e,subPass:i,inputs:(a===0?n?.inputs:void 0)??i.inputs,output:(a===r.length-1?n?.output:void 0)??i.output,uniforms:y4(n?.uniforms,i.uniforms)}))}function g4(e){return`steps`in e}function _4(e,t,n=e.preferredColorFormat){let r=t.initialPasses?t.initialPasses.compute:t.compute;if(!r||e.type!==`webgpu`)return!1;let i=Object.values(r.outputs);return i.length===0||i.length>e.limits.maxStorageTexturesPerShaderStage||r.workgroupSize[0]>e.limits.maxComputeWorkgroupSizeX||r.workgroupSize[1]>e.limits.maxComputeWorkgroupSizeY||r.workgroupSize[0]*r.workgroupSize[1]>e.limits.maxComputeInvocationsPerWorkgroup?!1:i.every(r=>{let i=t.renderTargets?.[r];if(!i?.storage)return!1;let a=i.format||n;return e.getTextureFormatCapabilities(a).store})}function v4(e,t){let n=e.renderTargets;if(n&&Object.keys(n).length>0)throw Error(`${t}: FullscreenEffectModule.renderTargets is not supported; use FullscreenEffectPlan.renderTargets instead`)}function y4(e,t){if(e||t)return{...e||{},...t||{}}}function b4(e,t,n,r){return y4(y4(e.getUniformValues()[t.shaderPass.name],t.uniforms),y4(n[t.shaderPass.name],r?.[t.shaderPass.name]))}function x4(e,t){let n=e.scale||[1,1],r=t.scale||[1,1];return n[0]===r[0]&&n[1]===r[1]}function S4(e,t){let n=e.sampler||{},r=t.sampler||{},i=Object.entries(n);return i.length===Object.keys(r).length&&i.every(([e,t])=>r[e]===t)}function C4(e,t,n,r){let i=e3(r,n.scale),{texture:a,framebuffer:o}=w4(e,t,n,i),s,c;if(n.lifetime===`history`){let r=w4(e,`${t}-history`,n,i);s=r.texture,c=r.framebuffer}return{name:t,spec:n,texture:a,framebuffer:o,historyTexture:s,historyFramebuffer:c,historyInitialized:!1,writtenThisFrame:!1}}function w4(e,t,n,r){let i=e.createTexture({id:`${t}-texture`,width:r[0],height:r[1],format:n.format||e.preferredColorFormat,usage:A.SAMPLE|A.RENDER|A.COPY_SRC|A.COPY_DST|(n.storage&&e.type===`webgpu`&&e.getTextureFormatCapabilities(n.format||e.preferredColorFormat).store?A.STORAGE:0),...n.sampler?{sampler:n.sampler}:{}});return{texture:i,framebuffer:e.createFramebuffer({id:`${t}-framebuffer`,width:r[0],height:r[1],colorAttachments:[i]})}}function T4(e){if(!e.historyTexture)throw Error(`${e.name}: transient render target has no history texture`);return e.historyTexture}function E4(e){if(!e.historyFramebuffer)throw Error(`${e.name}: transient render target has no history framebuffer`);return e.historyFramebuffer}function e3(e,t=[1,1]){return[Math.max(1,Math.round(e[0]*t[0])),Math.max(1,Math.round(e[1]*t[1]))]}function t3(e){let t=e.colorAttachments[0]?.texture;if(!t)throw Error(`FullscreenEffectExecutor: framebuffer is missing a color attachment texture`);return t}function n3(e,t){return t===e.current?e.next:e.current}function r3(e,t){let n=e.width/e.height,r=t.width/t.height;return r>n?[1,r/n]:[n/r,1]}function i3(e,t){if(`configure`in e)return e.configure(t);let{scaleResources:n,variants:r,optionDefaults:i,optionUniforms:a,optionInputs:o,historyClearOptions:s}=e,c=t,l=i,u=e=>c?.[e]??l[e],d=e=>{let t=u(e.option);if(!e.values)return t;let n=String(t);return Object.hasOwn(e.values,n)?e.values[n]:void 0},f=r&&String(u(r.option)),p=r&&f!==void 0&&Object.hasOwn(r.values,f)?r.values[f]:void 0,m={...e,...p},h={...m.resources};if(n){let t=d(n)??(n.fallback&&d(n.fallback))??n.defaultScale;if(typeof t!=`number`||!Number.isFinite(t)||t<=0&&!n.minimum)throw Error(e.name+`: resource scale must be a finite positive number`);for(let e of n.targets){let r=h[e];if(!r?.scale)continue;let i=n.factors?.[e]??1,a=Math.max(t,n.minimum??0)*i;h[e]={...r,scale:[a,a]}}}for(let e of Object.keys(s??{})){let t=s?.[e],n=h[e],r=n?.initialize;if(!t||!r||r===`original`)continue;let i=u(t.option);if(typeof i==`number`&&Number.isFinite(i)){let[,a,o,s]=r.clearColor;h[e]={...n,initialize:{clearColor:[Math.max(i,t.minimum??-1/0),a,o,s]}}}}let g=m.passes.map(e=>{let t=e.kind===`fullscreen`?e.shaderPass.name:e.module.name,n=a?.[t],r=o?.[t];if(!n&&!r)return e;let i={...e.uniforms},s={...e.inputs};for(let[e,t]of Object.entries(n??{})){let n=d(t);n!==void 0&&(i[e]=n)}for(let[e,t]of Object.entries(r??{})){let n=d(t);typeof n==`string`&&(s[e]=n)}return{...e,uniforms:i,...r?{inputs:s}:{}}});return{...m,resources:h,passes:g}}function a3(e){return{name:e.name,renderTargets:e.resources,initialPasses:e.initialPasses&&{...e.initialPasses,fragment:e.initialPasses.fragment.map(o3)},steps:e.passes.map(o3)}}function o3(e){if(e.kind===`fullscreen`)return e;let{kind:t,module:n,...r}=e;return{...r,shaderPass:{...n,passes:[{action:t}]}}}var s3=class{device;#e;constructor(e,{effects:t,...n}){this.device=e,this.#e=new u4(e,{...n,shaderPasses:t.map(e=>{if(!(`effect`in e))return a3(`optionDefaults`in e?i3(e):e);let{effect:t}=e;return`configure`in t&&t.configure||`optionDefaults`in t?a3(i3(t,e.options)):a3(t)}),occurrences:t.map(e=>`effect`in e?{bindings:{...e.bindings},uniforms:{...e.uniforms}}:void 0)})}destroy(){this.#e.destroy()}resize(e){this.#e.resize(e)}resetHistory(){this.#e.resetHistory()}setColorSampler(e){let{current:t,next:n}=this.#e.swapFramebuffers;t.colorAttachments[0].texture.setSampler(e),n.colorAttachments[0].texture.setSampler(e)}get shaderInputs(){return this.#e.shaderInputs}renderToTexture(e){return this.render(e)}renderToScreen(e){return this.render({...e,target:null})}encodeToTexture(e,t){return this.render({...t,commandEncoder:e})}encodeToScreen(e,t){return this.render({...t,commandEncoder:e,target:null})}render({target:e,commandEncoder:t=this.device.commandEncoder,...n}){if(e&&e.device!==this.device)throw Error(`EffectRenderer target must belong to the renderer device`);let r=this.#e.encodeToTexture(t,n);return e===void 0?r:r?(this.#e.drawOutput(t,r,e),!0):!1}},c3=`layout(std140) uniform layerUniforms {
  uniform float opacity;
} layer;
`,l3={name:`layer`,source:null,vs:c3,fs:c3,getUniforms:e=>({opacity:e.opacity**(1/2.2)}),uniformTypes:{opacity:`f32`}},u3={name:`color`,dependencies:[],source:null,getUniforms:e=>({})},d3=`#define SMOOTH_EDGE_RADIUS 0.5`,f3={name:`geometry`,source:null,vs:`${d3}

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
`,fs:`${d3}

struct FragmentGeometry {
  vec2 uv;
};
FragmentGeometry geometry;

float smoothedge(float edge, float x) {
  return smoothstep(edge - SMOOTH_EDGE_RADIUS, edge + SMOOTH_EDGE_RADIUS, x);
}
`},p3={IDENTITY:0,GEODETIC:1,PROJECTED:2,GEOCENTRIC:3},I={IDENTITY:0,WEB_MERCATOR:1,GLOBE:2,CUSTOM_GEOSPATIAL:3,WEB_MERCATOR_AUTO_OFFSET:4,METER_OFFSETS:5,GLOBE_METER_OFFSETS:6,GEODETIC_OFFSETS:7};function L(e,t){if(!e)throw Error(t||`deck.gl: assertion failed.`)}var m3=class{constructor(e){let{compare:t,extract:n,required:r}=e;this._propsToCompare=t,this._propsToExtract=n||t,this._requiredProps=r}arePropsEqual(e,t){for(let n of this._propsToCompare)if(!(n in e)||!(n in t)||!d(e[n],t[n]))return!1;return!0}initializeProps(e,t){let n={},r={};for(let i of this._propsToExtract)(i in e||i in t)&&(n[i]=e[i],r[i]=t[i]);return this._checkRequiredProps(n),this._checkRequiredProps(r),{start:n,end:r}}getDuration(e,t){return t.transitionDuration}_checkRequiredProps(e){this._requiredProps&&this._requiredProps.forEach(t=>{let n=e[t];L(Number.isFinite(n)||Array.isArray(n),`${t} is required for transition`)})}};function h3(e,t){let n=Ch([],t,e);return function(e,t,n){return e[0]=t[0]*n,e[1]=t[1]*n,e[2]=t[2]*n,e[3]=t[3]*n,e}(n,n,1/n[3]),n}function g3(e,t,n){return n*t+(1-n)*e}function _3(e,t,n){return e<t?t:e>n?n:e}var v3=Math.log2||function(e){return Math.log(e)*Math.LOG2E};function y3(e,t){if(!e)throw Error(t||`@math.gl/geospatial/web-mercator: assertion failed.`)}var b3=Math.PI,x3=b3/4,S3=b3/180,C3=180/b3,w3=512,T3=4003e4,E3=85.051129,e6=1.5;function t6(e){return 2**e}function n6(e){let[t,n]=e;y3(Number.isFinite(t)),y3(Number.isFinite(n)&&n>=-90&&n<=90,`invalid latitude`);let r=t*S3,i=n*S3;return[w3*(r+b3)/(2*b3),w3*(b3+Math.log(Math.tan(x3+i*.5)))/(2*b3)]}function r6(e){let[t,n]=e,r=t/w3*(2*b3)-b3,i=2*(Math.atan(Math.exp(n/w3*(2*b3)-b3))-x3);return[r*C3,i*C3]}function i6(e){let t=Math.cos(e*S3);return w3/T3/t}function a6(e){let{latitude:t,longitude:n,highPrecision:r=!1}=e;y3(Number.isFinite(t)&&Number.isFinite(n));let i=w3,a=Math.cos(t*S3),o=i/360,s=o/a,c=i/T3/a,l={unitsPerMeter:[c,c,c],metersPerUnit:[1/c,1/c,1/c],unitsPerDegree:[o,s,c],degreesPerUnit:[1/o,1/s,1/c]};if(r){let e=S3*Math.tan(t*S3)/a,n=o*e/2,r=i/T3*e,u=r/s*c;l.unitsPerDegree2=[0,n,r],l.unitsPerMeter2=[u,0,u]}return l}function o6(e,t){let[n,r,i]=e,[a,o,s]=t,{unitsPerMeter:c,unitsPerMeter2:l}=a6({longitude:n,latitude:r,highPrecision:!0}),u=n6(e);u[0]+=a*(c[0]+l[0]*o),u[1]+=o*(c[1]+l[1]*o);let d=r6(u),f=(i||0)+(s||0);return Number.isFinite(i)||Number.isFinite(s)?[d[0],d[1],f]:d}function s6(e){return 2*Math.atan(.5/e)*C3}function c6(e){return .5/Math.tan(.5*e*S3)}function l6(e,t){let[n,r,i=0]=e;return y3(Number.isFinite(n)&&Number.isFinite(r)&&Number.isFinite(i)),h3(t,[n,r,i,1])}function u6(e,t,n=0){let[r,i,a]=e;if(y3(Number.isFinite(r)&&Number.isFinite(i),`invalid pixel coordinate`),Number.isFinite(a))return h3(t,[r,i,a,1]);let o=h3(t,[r,i,0,1]),s=h3(t,[r,i,1,1]),c=o[2],l=s[2];return th([],o,s,c===l?0:((n||0)-c)/(l-c))}function d6(e=0){return typeof e==`number`?{top:e,bottom:e,left:e,right:e}:(y3(Number.isFinite(e.top)&&Number.isFinite(e.bottom)&&Number.isFinite(e.left)&&Number.isFinite(e.right)),e)}var f6=Math.PI/180;function p6(e,t=0){let{width:n,height:r,unproject:i}=e,a={targetZ:t},o=i([0,r],a),s=i([n,r],a),c,l;return(e.fovy?.5*e.fovy*f6:Math.atan(.5/e.altitude))>(90-e.pitch)*f6-.01?(c=m6(e,0,t),l=m6(e,n,t)):(c=i([0,0],a),l=i([n,0],a)),[o,s,l,c]}function m6(e,t,n){let{pixelUnprojectionMatrix:r}=e,i=h3(r,[t,0,1,1]),a=h3(r,[t,e.height,1,1]),o=r6(th([],i,a,(n*e.distanceScales.unitsPerMeter[2]-i[2])/(a[2]-i[2])));return o.push(n),o}var h6=.01,g6=[`longitude`,`latitude`,`zoom`],_6={curve:1.414,speed:1.2};function v6(e,t,n){n=Object.assign({},_6,n);let r=n.curve,i=e.zoom,a=[e.longitude,e.latitude],o=t6(i),s=t.zoom,c=[t.longitude,t.latitude],l=t6(s-i),u=n6(a),d=rh([],n6(c),u),f=Math.max(e.width,e.height),p=f/l,m=function(e){let t=e[0],n=e[1];return Math.sqrt(t*t+n*n)}(d)*o,h=Math.max(m,h6),g=r*r,_=(p*p-f*f+g*g*h*h)/(2*f*g*h),v=(p*p-f*f-g*g*h*h)/(2*p*g*h),y=Math.log(Math.sqrt(_*_+1)-_),b=Math.log(Math.sqrt(v*v+1)-v);return{startZoom:i,startCenterXY:u,uDelta:d,w0:f,u1:m,S:(b-y)/r,rho:r,rho2:g,r0:y,r1:b}}var y6=Math.PI/180,b6=6370972,x6=[1,1,1],S6={proj:`geocent`,R:String(b6),datum:`none`},C6=s.create({semiMajorAxis:b6,semiMinorAxis:b6,eccentricitySquared:0,parameters:S6});function w6(e){return((t,n)=>{let r=e(Array.from(t));if(!n)return r;for(let e=0;e<r.length;e++)n[e]=r[e];return n})}var T6={signature:`+proj=geocent +R=${b6} +datum=none`,coordinateFrame:`geocentric`,projection:`geocent`,parameters:S6,ellipsoid:{semiMajorAxis:b6,semiMinorAxis:b6},axis:`enu`,xUnit:{name:`meters`,metersPerUnit:1},yUnit:{name:`meters`,metersPerUnit:1},zUnit:{name:`meters`,metersPerUnit:1},lossy:!1,renderingBounds:[[-6370972,-6370972,-6370972],[b6,b6,b6]],renderingScale:x6,getRenderingScale:()=>x6,converter:{WGS84:{from:w6(e=>{let t=C6.forward3D([e[0]*y6,e[1]*y6,e[2]??0]);return[e[0],e[1],e[2]]=t,e}),to:w6(e=>{let t=C6.inverse3D([e[0],e[1],e[2]]);return e[0]=t[0]/y6,e[1]=t[1]/y6,e[2]=t[2],e}),normalize:w6(e=>{let t=e[0];return e[0]=Math.abs(t)<=180?t:((t+180)%360+360)%360-180,e[1]=Math.max(-90,Math.min(90,e[1])),e})}}};1/(1-Math.exp(-5));var E6=512,eb=a6({longitude:0,latitude:0}).metersPerUnit[0],tb=eb*E6/(2*Math.PI);function nb(e,t,n=!1){let r=a6({longitude:e,latitude:t,highPrecision:n});return{unitsPerMeter:r.unitsPerMeter,metersPerUnit:r.metersPerUnit,unitsPerWorldUnit:r.unitsPerDegree,unitsPerMeter2:r.unitsPerMeter2||[0,0,0],unitsPerWorldUnit2:r.unitsPerDegree2||[0,0,0]}}function rb(e){return((t,n)=>{let r=e(Array.from(t));if(!n)return r;for(let e=0;e<r.length;e++)n[e]=r[e];return n})}var ib=e=>{let[t,n]=r6([e[0],E6-e[1]]),{metersPerUnit:r}=a6({longitude:t,latitude:n});return[r[0],r[1],1]},ab={signature:`OSMTile512`,coordinateFrame:`projected`,projection:`merc`,parameters:{proj:`merc`},ellipsoid:{semiMajorAxis:tb,semiMinorAxis:tb},axis:`esu`,xUnit:{name:`tile units`,metersPerUnit:eb},yUnit:{name:`tile units`,metersPerUnit:eb},zUnit:{name:`meters`,metersPerUnit:1},lossy:!1,renderingBounds:[[0,0,0],[E6,E6,0]],renderingScale:ib,getRenderingScale:ib,converter:{WGS84:{from:rb(e=>{let[t,n]=n6(e);return e[0]=t,e[1]=E6-n,e}),to:rb(e=>{let[t,n]=r6([e[0],E6-e[1]]);return e[0]=t,e[1]=n,e}),normalize:rb(e=>{let t=e[0];return e[0]=Math.abs(t)<=180?t:((t+180)%360+360)%360-180,e[1]=Math.max(-E3,Math.min(E3,e[1])),e})}}},ob=((e,t)=>{if(!t)return Array.from(e);for(let n=0;n<e.length;n++)t[n]=e[n];return t}),sb={signature:`WGS84`,projection:`longlat`,parameters:{proj:`longlat`,datum:`WGS84`},coordinateFrame:`geographic`,ellipsoid:{semiMajorAxis:6378137,semiMinorAxis:6356752.314245179},axis:`enu`,xUnit:{name:`degrees`,degreesPerUnit:1},yUnit:{name:`degrees`,degreesPerUnit:1},zUnit:{name:`meters`,metersPerUnit:1},lossy:!1,renderingBounds:[[-180,-90,0],[180,90,0]],renderingScale:()=>null,getRenderingScale:()=>null,converter:{WGS84:{from:ob,to:ob,normalize:ob}}},cb=new Map([[sb.signature,sb],[T6.signature,T6],[ab.signature,ab]]);function lb(e,t){return e===t||(typeof e==`string`?e:JSON.stringify(e))===(typeof t==`string`?t:JSON.stringify(t))}function ub(e){let t=e;switch(typeof e==`string`?e.toLowerCase():null){case`lnglat`:case`longlat`:case`wgs84`:case`epsg:4326`:case`epsg:4979`:case`lnglat-offsets`:return sb;case`globe`:return T6;case`cartesian`:case`meter-offsets`:return null;case`epsg:4328`:t=`EPSG:4978`}let n=typeof t==`string`?t:JSON.stringify(t),r=cb.get(n);if(r)return r;let i=u.getCRS(t).then(e=>(cb.set(n,e),cb.set(e.signature,e),e),e=>{throw cb.get(n)===i&&cb.delete(n),e});return cb.set(n,i),i}function db(e,t,n){if(!t)return!0;switch(e){case I.CUSTOM_GEOSPATIAL:return t.signature===n?.signature;case I.WEB_MERCATOR:case I.WEB_MERCATOR_AUTO_OFFSET:case I.GLOBE:case I.IDENTITY:return t.signature===`WGS84`;default:return!1}}function fb(e,t){if(typeof(e??=`default`)!=`string`&&typeof e!=`object`)throw Error(`Invalid coordinateSystem: ${e}`);let n=e;if(e==="default"&&(n=t.isGeospatial?`WGS84`:`cartesian`),n===t.crs?.signature)return t.crs;let r=ub(n);if(r instanceof Promise)throw Error(`Coordinate system not loaded: ${e}`);return r}function pb(e,t,n=fb(e,t)){switch(e){case`cartesian`:case`meter-offsets`:return{coordinateSystem:e,preprojected:!1}}let r=!db(t.projectionMode,n,t.crs);if(r)return t.projectionMode===I.CUSTOM_GEOSPATIAL?{coordinateSystem:`cartesian`,preprojected:r}:{coordinateSystem:`lnglat`,preprojected:r};switch(e){case`default`:return{coordinateSystem:n?`lnglat`:`cartesian`,preprojected:r};case`lnglat-offsets`:return{coordinateSystem:e,preprojected:r}}return n?.signature===`WGS84`?{coordinateSystem:`lnglat`,preprojected:r}:{coordinateSystem:`cartesian`,preprojected:r}}function mb(e,t){if(e===t)return!0;if(Array.isArray(e)){let n=e.length;if(!t||t.length!==n)return!1;for(let r=0;r<n;r++)if(e[r]!==t[r])return!1;return!0}return!1}function hb(e){let t={},n;return r=>{for(let i in r)if(!mb(r[i],t[i])){n=e(r),t=r;break}return n}}var gb=[0,0,0,0],_b=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,0],vb=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],yb=[0,0,0],bb=hb(function({viewport:e,devicePixelRatio:t,coordinateSystem:n,coordinateOrigin:r}){let{projectionCenter:i,viewProjectionMatrix:a,originCommon:o,cameraPosCommon:s,shaderCoordinateOrigin:c,geospatialOrigin:l}=function(e,t,n){let{viewMatrixUncentered:r,projectionMatrix:i}=e,{viewMatrix:a,viewProjectionMatrix:o}=e,s=gb,c=gb,l=e.cameraPosition,{geospatialOrigin:u,shaderCoordinateOrigin:d,commonOrigin:f,offsetMode:p}=xb(e,t,n);return p&&(c=f||e.projectPosition(u||d),l=[l[0]-c[0],l[1]-c[1],l[2]-c[2]],c[3]=1,s=Ch([],c,o),a=r||a,o=ph([],i,a),o=ph([],o,_b)),{viewMatrix:a,viewProjectionMatrix:o,projectionCenter:s,originCommon:c,cameraPosCommon:l,shaderCoordinateOrigin:d,geospatialOrigin:u}}(e,n,r),u=e.getDistanceScales(),d=[e.width*t,e.height*t],f=Ch([],[0,0,-e.focalDistance,1],e.projectionMatrix)[3]||1,p={coordinateFrame:function(e,t){switch(e){case`lnglat`:case`lnglat-offsets`:return p3.GEODETIC;case`meter-offsets`:return p3.IDENTITY;case`cartesian`:switch(t.crs?.coordinateFrame){case`geographic`:return p3.GEODETIC;case`geocentric`:return p3.GEOCENTRIC;case`projected`:return p3.PROJECTED;default:return p3.IDENTITY}default:throw Error(`Invalid coordinateSystem: ${e}`)}}(n,e),projectionMode:function(e,t){switch(t){case`meter-offsets`:switch(e){case I.GLOBE:return I.GLOBE_METER_OFFSETS;case I.WEB_MERCATOR:case I.WEB_MERCATOR_AUTO_OFFSET:case I.CUSTOM_GEOSPATIAL:return I.METER_OFFSETS}break;case`lnglat-offsets`:switch(e){case I.WEB_MERCATOR:case I.WEB_MERCATOR_AUTO_OFFSET:return I.GEODETIC_OFFSETS}}return e}(e.projectionMode,n),coordinateOrigin:c,commonOrigin:o.slice(0,3),center:i,sizeScaleSize:1,sizeScaleTransform:[1,1,0,0],viewportSize:d,devicePixelRatio:t,focalDistance:f,commonUnitsPerMeter:u.unitsPerMeter,commonUnitsPerWorldUnit:u.unitsPerWorldUnit,commonUnitsPerWorldUnit2:u.unitsPerWorldUnit2,scale:e.scale,wrapLongitude:!1,viewProjectionMatrix:a,modelMatrix:vb,cameraPosition:s};if(l){let t=e.projectionMode===I.CUSTOM_GEOSPATIAL?e.crs.converter.WGS84.from(l):l,r=e.getDistanceScales(t);switch(n){case`meter-offsets`:p.commonUnitsPerWorldUnit=r.unitsPerMeter,p.commonUnitsPerWorldUnit2=r.unitsPerMeter2,e.projectionMode===I.CUSTOM_GEOSPATIAL&&(p.commonUnitsPerMeter=r.unitsPerMeter);break;case`lnglat`:case`lnglat-offsets`:p.commonUnitsPerMeter=r.unitsPerMeter,p.commonUnitsPerWorldUnit=r.unitsPerWorldUnit,p.commonUnitsPerWorldUnit2=r.unitsPerWorldUnit2;break;case`cartesian`:p.commonUnitsPerWorldUnit=[1,1,r.unitsPerMeter[2]],p.commonUnitsPerWorldUnit2=[0,0,r.unitsPerMeter2[2]]}}if(e.projectionMode===I.GLOBE&&n===`meter-offsets`){let e=r[0]*Math.PI/180,t=r[1]*Math.PI/180,n=Math.cos(t),i=((r[2]||0)/6370972+1)*256;p.commonOrigin=[Math.sin(e)*n*i,-Math.cos(e)*n*i,Math.sin(t)*i]}return p});function xb(e,t,n=yb,r){n.length<3&&(n=[n[0],n[1],0]);let i=n,a,o=pb(t,e,r);t=o.coordinateSystem,o.preprojected&&(n=yb);let s,c=!0;switch(t){case`lnglat-offsets`:case`meter-offsets`:s=n;break;default:s=e.isGeospatial?[Math.fround(e.longitude),Math.fround(e.latitude),0]:null}switch(e.projectionMode){case I.WEB_MERCATOR:switch(t){case`lnglat`:s=[0,0,0],c=!1;break;case`cartesian`:c=!1,s=e.unprojectPosition([Math.fround(e.center[0]),Math.fround(e.center[1]),0])}break;case I.WEB_MERCATOR_AUTO_OFFSET:switch(t){case`lnglat`:i=s;break;case`cartesian`:i=[Math.fround(e.center[0]),Math.fround(e.center[1]),0],s=e.unprojectPosition(i),i[0]-=n[0],i[1]-=n[1],i[2]-=n[2]}break;case I.IDENTITY:i=e.position.map(Math.fround),i[2]=i[2]||0;break;case I.CUSTOM_GEOSPATIAL:{if(t===`meter-offsets`){i=yb,a=e.projectPosition(n);break}s=null;let r=e.distanceScales.unitsPerWorldUnit;i=e.center.map((e,t)=>Math.fround(e/r[t]-n[t])),a=i.map((e,t)=>(e+n[t])*r[t]);break}case I.GLOBE:c=!1,s=null;break;default:c=!1}return{geospatialOrigin:s,shaderCoordinateOrigin:i,commonOrigin:a,offsetMode:c}}function Sb({viewport:e,devicePixelRatio:t=1,modelMatrix:n=null,coordinateSystem:r=`default`,coordinateOrigin:i=yb,autoWrapLongitude:a=!1,sourceCrs:o}){let s=pb(r,e,o);if((r=s.coordinateSystem)===`lnglat-offsets`&&e.projectionMode===I.GLOBE&&(r=`lnglat`),!s.preprojected&&r===`lnglat`&&i.some(e=>e!==0)){let e=Array.from(n||vb);e[12]+=i[0],e[13]+=i[1],e[14]+=i[2]||0,n=e,i=yb}s.preprojected&&(i=yb,n=null,a=!1);let c=bb({viewport:e,devicePixelRatio:t,coordinateSystem:r,coordinateOrigin:i});return c.wrapLongitude=a,c.modelMatrix=n||vb,c}var R;{let e=R||={};e[e.Start=1]=`Start`,e[e.Move=2]=`Move`,e[e.End=4]=`End`,e[e.Cancel=8]=`Cancel`}var z;{let e=z||={};e[e.None=0]=`None`,e[e.Left=1]=`Left`,e[e.Right=2]=`Right`,e[e.Up=4]=`Up`,e[e.Down=8]=`Down`,e[e.Horizontal=3]=`Horizontal`,e[e.Vertical=12]=`Vertical`,e[e.All=15]=`All`}var B;{let e=B||={};e[e.Possible=1]=`Possible`,e[e.Began=2]=`Began`,e[e.Changed=4]=`Changed`,e[e.Ended=8]=`Ended`,e[e.Recognized=8]=`Recognized`,e[e.Cancelled=16]=`Cancelled`,e[e.Failed=32]=`Failed`}var Cb=`auto`,wb=`manipulation`,Tb=`none`,Eb=`pan-x`,e8=`pan-y`,t8=class{constructor(e,t){this.actions=``,this.manager=e,this.set(t)}set(e){e===`compute`&&(e=this.compute()),this.manager.element&&(this.manager.element.style.touchAction=e,this.actions=e)}update(){this.set(this.manager.options.touchAction)}compute(){let e=[];for(let t of this.manager.recognizers)t.options.enable&&(e=e.concat(t.getTouchAction()));return function(e){if(e.includes(`none`))return Tb;let t=e.includes(Eb),n=e.includes(e8);return t&&n?Tb:t||n?t?Eb:e8:e.includes(`manipulation`)?wb:Cb}(e.join(` `))}};function n8(e){return e.trim().split(/\s+/g)}function r8(e,t,n){if(e)for(let r of n8(t))e.addEventListener(r,n,!1)}function i8(e,t,n){if(e)for(let r of n8(t))e.removeEventListener(r,n,!1)}function a8(e){return(e.ownerDocument||e).defaultView}function o8(e){let t=e.length;if(t===1)return{x:Math.round(e[0].clientX),y:Math.round(e[0].clientY)};let n=0,r=0,i=0;for(;i<t;)n+=e[i].clientX,r+=e[i].clientY,i++;return{x:Math.round(n/t),y:Math.round(r/t)}}function s8(e){let t=[],n=0;for(;n<e.pointers.length;)t[n]={clientX:Math.round(e.pointers[n].clientX),clientY:Math.round(e.pointers[n].clientY)},n++;return{timeStamp:Date.now(),pointers:t,center:o8(t),deltaX:e.deltaX,deltaY:e.deltaY}}function c8(e,t){let n=t.x-e.x,r=t.y-e.y;return Math.sqrt(n*n+r*r)}function l8(e,t){let n=t.clientX-e.clientX,r=t.clientY-e.clientY;return Math.sqrt(n*n+r*r)}function u8(e,t){let n=t.clientX-e.clientX,r=t.clientY-e.clientY;return Math.atan2(r,n)*180/Math.PI}function d8(e,t){return e===t?z.None:Math.abs(e)>=Math.abs(t)?e<0?z.Left:z.Right:t<0?z.Up:z.Down}function f8(e,t,n){return{x:t/e||0,y:n/e||0}}function p8(e,t){return`pointerId`in e?e.pointerId:t}function m8(e,t){e.movementOrigin=new Map(t.map((e,t)=>[p8(e,t),{clientX:e.clientX,clientY:e.clientY}])),e.firstMovementTime=void 0}var h8=class{constructor(e){this.evEl=``,this.evWin=``,this.evTarget=``,this.domHandler=e=>{this.manager.options.enable&&this.handler(e)},this.manager=e,this.element=e.element,this.target=e.options.inputTarget||e.element}callback(e,t){{let n=this.manager,r=t.pointers.length,i=t.changedPointers.length,a=e&R.Start&&r-i===0,o=e&(R.End|R.Cancel)&&r-i===0;t.isFirst=!!a,t.isFinal=!!o,a&&(n.session={}),t.eventType=e;let s=function(e,t){let{session:n}=e,{pointers:r}=t,{length:i}=r;n.firstInput||=s8(t),i>1&&!n.firstMultiple?n.firstMultiple=s8(t):i===1&&(n.firstMultiple=!1);let{firstInput:a,firstMultiple:o}=n,s=o?o.center:a.center,c=t.center=o8(r);t.timeStamp=Date.now(),t.deltaTime=t.timeStamp-a.timeStamp,function(e,t){let n=t.pointers.map(p8);if(e.movementOrigin?.size===n.length&&n.every(t=>e.movementOrigin.has(t))||m8(e,t.pointers),t.distancePerPointer=t.pointers.map((t,r)=>l8(e.movementOrigin.get(n[r]),t)),t.eventType&R.Move&&t.distancePerPointer.some(e=>e>0)&&(e.firstMovementTime??=t.timeStamp),t.movementDeltaTime=e.firstMovementTime===void 0?0:t.timeStamp-e.firstMovementTime,t.eventType&(R.End|R.Cancel)){let r=t.changedPointers.map(e=>p8(e,t.pointers.indexOf(e)));m8(e,t.pointers.filter((e,t)=>!r.includes(n[t])))}}(n,t),t.angle=function(e,t){let n=t.x-e.x,r=t.y-e.y;return Math.atan2(r,n)*180/Math.PI}(s,c),t.distance=c8(s,c);let{deltaX:l,deltaY:u}=function(e,t){let n=t.center,r=e.offsetDelta,i=e.prevDelta,a=e.prevInput;return(t.eventType===R.Start||a?.eventType===R.End)&&(i=e.prevDelta={x:a?.deltaX||0,y:a?.deltaY||0},r=e.offsetDelta={x:n.x,y:n.y}),{deltaX:i.x+(n.x-r.x),deltaY:i.y+(n.y-r.y)}}(n,t);t.deltaX=l,t.deltaY=u,t.offsetDirection=d8(t.deltaX,t.deltaY);let d=f8(t.deltaTime,t.deltaX,t.deltaY);t.overallVelocityX=d.x,t.overallVelocityY=d.y,t.overallVelocity=Math.abs(d.x)>Math.abs(d.y)?d.x:d.y,t.scale=o?function(e,t){return l8(t[0],t[1])/l8(e[0],e[1])}(o.pointers,r):1,t.rotation=o?function(e,t){return u8(t[1],t[0])-u8(e[1],e[0])}(o.pointers,r):0,t.maxPointers=n.prevInput?t.pointers.length>n.prevInput.maxPointers?t.pointers.length:n.prevInput.maxPointers:t.pointers.length;let f=e.element;return function(e,t){let n=e;for(;n;){if(n===t)return!0;n=n.parentNode}return!1}(t.srcEvent.target,f)&&(f=t.srcEvent.target),t.target=f,function(e,t){let n=e.lastInterval||t,r=t.timeStamp-n.timeStamp,i,a,o,s;if(t.eventType!==R.Cancel&&(r>25||n.velocity===void 0)){let c=t.deltaX-n.deltaX,l=t.deltaY-n.deltaY,u=f8(r,c,l);a=u.x,o=u.y,i=Math.abs(u.x)>Math.abs(u.y)?u.x:u.y,s=d8(c,l),e.lastInterval=t}else i=n.velocity,a=n.velocityX,o=n.velocityY,s=n.direction;t.velocity=i,t.velocityX=a,t.velocityY=o,t.direction=s}(n,t),t}(n,t);n.emit(`hammer.input`,s),n.recognize(s),n.session.prevInput=s}}init(){r8(this.element,this.evEl,this.domHandler),r8(this.target,this.evTarget,this.domHandler),r8(a8(this.element),this.evWin,this.domHandler)}destroy(){i8(this.element,this.evEl,this.domHandler),i8(this.target,this.evTarget,this.domHandler),i8(a8(this.element),this.evWin,this.domHandler)}},g8={pointerdown:R.Start,pointermove:R.Move,pointerup:R.End,pointercancel:R.Cancel,pointerout:R.Cancel},_8=`pointerdown`,v8=`pointermove pointerup pointercancel`,y8=class extends h8{constructor(e){super(e),this.evEl=_8,this.evWin=v8,this.store=this.manager.session.pointerEvents=[],this.init()}handler(e){let{store:t}=this,n=!1,r=g8[e.type],i=e.pointerType,a=i===`touch`,o=t.findIndex(t=>t.pointerId===e.pointerId);r&R.Start&&(e.buttons||a)?o<0&&(t.push(e),o=t.length-1):r&(R.End|R.Cancel)&&(n=!0),o<0||(t[o]=e,this.callback(r,{pointers:t,changedPointers:[e],eventType:r,pointerType:i,srcEvent:e}),n&&t.splice(o,1))}},b8=[``,`webkit`,`Moz`,`MS`,`ms`,`o`];function x8(e,t){let n=t[0].toUpperCase()+t.slice(1);for(let r of b8){let i=r?r+n:t;if(i in e)return i}}var S8=1,C8=2,w8={touchAction:`compute`,enable:!0,inputTarget:null,cssProps:{userSelect:`none`,userDrag:`none`,touchCallout:`none`,tapHighlightColor:`rgba(0,0,0,0)`}},T8=class{constructor(e,t){this.options={...w8,...t,cssProps:{...w8.cssProps,...t.cssProps},inputTarget:t.inputTarget||e},this.handlers={},this.session={},this.recognizers=[],this.oldCssProps={},this.element=e,this.input=new y8(this),this.touchAction=new t8(this,this.options.touchAction),this.toggleCssProps(!0)}set(e){return Object.assign(this.options,e),e.touchAction&&this.touchAction.update(),e.inputTarget&&(this.input.destroy(),this.input.target=e.inputTarget,this.input.init()),this}stop(e){this.session.stopped=e?C8:S8}recognize(e){let{session:t}=this;if(t.stopped)return;this.session.prevented&&e.srcEvent.preventDefault();let n,{recognizers:r}=this,{curRecognizer:i}=t;(!i||i&&i.state&B.Recognized)&&(i=t.curRecognizer=null);let a=0;for(;a<r.length;)n=r[a],t.stopped!==C8&&(!i||n===i||n.canRecognizeWith(i))?n.recognize(e):n.reset(),!i&&n.state&(B.Began|B.Changed|B.Ended)&&(i=t.curRecognizer=n),a++}get(e){let{recognizers:t}=this;for(let n=0;n<t.length;n++)if(t[n].options.event===e)return t[n];return null}add(e){if(Array.isArray(e)){for(let t of e)this.add(t);return this}let t=this.get(e.options.event);return t&&this.remove(t),this.recognizers.push(e),e.manager=this,this.touchAction.update(),e}remove(e){if(Array.isArray(e)){for(let t of e)this.remove(t);return this}let t=typeof e==`string`?this.get(e):e;if(t){let{recognizers:e}=this,n=e.indexOf(t);n!==-1&&(e.splice(n,1),this.touchAction.update())}return this}on(e,t){if(!e||!t)return;let{handlers:n}=this;for(let r of n8(e))n[r]=n[r]||[],n[r].push(t)}off(e,t){if(!e)return;let{handlers:n}=this;for(let r of n8(e))t?n[r]&&n[r].splice(n[r].indexOf(t),1):delete n[r]}emit(e,t){let n=this.handlers[e]&&this.handlers[e].slice();if(!n||!n.length)return;t.type=e,t.preventDefault=function(){t.srcEvent.preventDefault()};let r=0;for(;r<n.length;)n[r](t),r++}destroy(){this.toggleCssProps(!1),this.handlers={},this.session={},this.input.destroy(),this.element=null}toggleCssProps(e){let{element:t}=this;if(t){for(let[n,r]of Object.entries(this.options.cssProps)){let i=x8(t.style,n);e?(this.oldCssProps[i]=t.style[i],t.style[i]=r):t.style[i]=this.oldCssProps[i]||``}e||(this.oldCssProps={})}}},E8=1;function ex(e){return e&B.Cancelled?`cancel`:e&B.Ended?`end`:e&B.Changed?`move`:e&B.Began?`start`:``}var tx=class{constructor(e){this.options=e,this.id=E8++,this.state=B.Possible,this.simultaneous={},this.requireFail=[]}set(e){return Object.assign(this.options,e),this.manager.touchAction.update(),this}recognizeWith(e){if(Array.isArray(e)){for(let t of e)this.recognizeWith(t);return this}let t;if(typeof e==`string`){if(!(t=this.manager.get(e)))throw Error(`Cannot find recognizer ${e}`)}else t=e;let{simultaneous:n}=this;return n[t.id]||(n[t.id]=t,t.recognizeWith(this)),this}dropRecognizeWith(e){if(Array.isArray(e)){for(let t of e)this.dropRecognizeWith(t);return this}let t;return(t=typeof e==`string`?this.manager.get(e):e)&&delete this.simultaneous[t.id],this}requireFailure(e){if(Array.isArray(e)){for(let t of e)this.requireFailure(t);return this}let t;if(typeof e==`string`){if(!(t=this.manager.get(e)))throw Error(`Cannot find recognizer ${e}`)}else t=e;let{requireFail:n}=this;return n.indexOf(t)===-1&&(n.push(t),t.requireFailure(this)),this}dropRequireFailure(e){if(Array.isArray(e)){for(let t of e)this.dropRequireFailure(t);return this}let t;if(t=typeof e==`string`?this.manager.get(e):e){let e=this.requireFail.indexOf(t);e>-1&&this.requireFail.splice(e,1)}return this}hasRequireFailures(){return!!this.requireFail.find(e=>e.options.enable)}canRecognizeWith(e){return!!this.simultaneous[e.id]}emit(e){if(!e)return;let{state:t}=this;t<B.Ended&&this.manager.emit(this.options.event+ex(t),e),this.manager.emit(this.options.event,e),e.additionalEvent&&this.manager.emit(e.additionalEvent,e),t>=B.Ended&&this.manager.emit(this.options.event+ex(t),e)}tryEmit(e){this.canEmit()?this.emit(e):this.state=B.Failed}canEmit(){let e=0;for(;e<this.requireFail.length;){if(!(this.requireFail[e].state&(B.Failed|B.Possible)))return!1;e++}return!0}recognize(e){let t={...e};this.options.enable?(this.state&(B.Recognized|B.Cancelled|B.Failed)&&(this.state=B.Possible),this.state=this.process(t),this.state&(B.Began|B.Changed|B.Ended|B.Cancelled)&&this.tryEmit(t)):(this.reset(),this.state=B.Failed)}getEventNames(){return[this.options.event]}reset(){}},nx=class extends tx{attrTest(e){let t=this.options.pointers;return t===0||e.pointers.length===t}coherentTest(e){let t=this.options.coherent;return!t?.length||t.some(t=>function(e,t){return(t.distance===void 0||e.distance>=t.distance)&&(t.distancePerPointer===void 0||e.distancePerPointer.length>0&&e.distancePerPointer.every(e=>e>=t.distancePerPointer))&&(t.movementDeltaTime===void 0||e.movementDeltaTime>=t.movementDeltaTime)&&(t.rotation===void 0||function(e){return Math.abs(((e+180)%360+360)%360-180)}(e.rotation)>=t.rotation)&&(t.scale===void 0||Math.abs(e.scale-1)>=t.scale)}(e,t))}process(e){let{state:t}=this,{eventType:n}=e,r=t&(B.Began|B.Changed),i=this.attrTest(e);return r&&(n&R.Cancel||!i)?t|B.Cancelled:r||i?n&R.End?t|B.Ended:t&B.Began?t|B.Changed:B.Began:B.Failed}},rx=[``,`start`,`move`,`end`,`cancel`],ix=class extends tx{constructor(e={}){super({enable:!0,event:`doubleclickdrag`,pointers:1,interval:500,time:350,threshold:28,dragThreshold:1,pixelsPerScale:120,...e}),this._tapStart=null,this._lastTap=null,this._drag=null,this._emittedStart=!1}getTouchAction(){return[wb]}getEventNames(){return rx.map(e=>this.options.event+e)}process(e){let{options:t}=this;return e.pointers.length===t.pointers?e.eventType&R.Start?this._handleStart(e):e.eventType&R.Move?this._handleMove(e):e.eventType&R.Cancel?this._handleEnd(e,!0):e.eventType&R.End?this._handleEnd(e,!1):B.Failed:(this.reset(),B.Failed)}reset(){this._tapStart=null,this._lastTap=null,this._drag=null,this._emittedStart=!1}emit(e){if(e){if(this.state===B.Began){if(!this._drag?.active||this._emittedStart)return;this._emittedStart=!0,this.manager.emit(`${this.options.event}start`,e),this.manager.emit(this.options.event,e)}else if(this.state===B.Changed){if(!this._emittedStart)return;this.manager.emit(`${this.options.event}move`,e),this.manager.emit(this.options.event,e)}else if(this.state===B.Ended){if(!this._emittedStart)return;this.manager.emit(this.options.event,e),this.manager.emit(`${this.options.event}end`,e),this._emittedStart=!1}else if(this.state===B.Cancelled){if(!this._emittedStart)return;this.manager.emit(this.options.event,e),this.manager.emit(`${this.options.event}cancel`,e),this._emittedStart=!1}}}_handleStart(e){let t=this._getPointerId(e);return this._lastTap&&this._isTapMatch(e,this._lastTap)?(this._tapStart=null,this._lastTap=null,this._drag={startCenter:e.center,pointerId:t,active:!1},this._emittedStart=!1,B.Began):(this._tapStart={center:e.center,timeStamp:e.timeStamp,pointerId:t},this._lastTap=null,this._drag=null,this._emittedStart=!1,B.Failed)}_handleMove(e){if(!this._drag||!this._isSamePointer(e,this._drag.pointerId))return B.Failed;let t=this._drag.startCenter.y-e.center.y;return!this._drag.active&&Math.abs(t)<this.options.dragThreshold?B.Began:(this._drag.active=!0,e.scale=2**(t/this.options.pixelsPerScale),this._emittedStart?B.Changed:B.Began)}_handleEnd(e,t){if(this._drag&&this._isSamePointer(e,this._drag.pointerId)){let{active:n,startCenter:r}=this._drag;return this._drag=null,this._tapStart=null,this._lastTap=null,n?(e.scale=2**((r.y-e.center.y)/this.options.pixelsPerScale),t?B.Cancelled:B.Ended):(this._emittedStart=!1,B.Failed)}return!this._tapStart||!this._isSamePointer(e,this._tapStart.pointerId)?t&&this.reset():(this._lastTap=this._isValidTap(e)?{center:e.center,timeStamp:e.timeStamp,pointerId:this._tapStart.pointerId}:null,this._tapStart=null),B.Failed}_isTapMatch(e,t){return e.timeStamp-t.timeStamp<=this.options.interval&&c8(e.center,t.center)<=this.options.threshold}_isValidTap(e){return e.deltaTime<=this.options.time&&e.distance<=this.options.threshold}_getPointerId(e){return`pointerId`in e.srcEvent?e.srcEvent.pointerId:null}_isSamePointer(e,t){return t===null||this._getPointerId(e)===t}},ax=class extends tx{constructor(e={}){super({enable:!0,event:`tap`,pointers:1,taps:1,interval:300,time:250,threshold:9,posThreshold:10,...e}),this.pTime=null,this.pCenter=null,this._timer=null,this._input=null,this.count=0}getTouchAction(){return[wb]}process(e){let{options:t}=this,n=e.pointers.length===t.pointers,r=e.distance<t.threshold,i=e.deltaTime<t.time;if(this.reset(),e.eventType&R.Start&&this.count===0)return this.failTimeout();if(r&&i&&n){if(e.eventType!==R.End)return this.failTimeout();let n=!this.pTime||e.timeStamp-this.pTime<t.interval,r=!this.pCenter||c8(this.pCenter,e.center)<t.posThreshold;if(this.pTime=e.timeStamp,this.pCenter=e.center,!r||!n?this.count=1:this.count+=1,this._input=e,this.count%t.taps===0)return this.hasRequireFailures()?(this._timer=setTimeout(()=>{this.state=B.Recognized,this.tryEmit(this._input)},t.interval),B.Began):B.Recognized}return B.Failed}failTimeout(){return this._timer=setTimeout(()=>{this.state=B.Failed},this.options.interval),B.Failed}reset(){clearTimeout(this._timer)}emit(e){this.state===B.Recognized&&(e.tapCount=this.count,this.manager.emit(this.options.event,e))}},ox=class extends nx{constructor(){super(...arguments),this.wheelSession=null,this.wheelSessionUnsubscribe=null,this.handleWheelSessionEvent=e=>{e.device===`trackpad`&&this.handleTrackpadEvent(e)}}set(e){let{wheelSession:t,...n}=e;return t&&t!==this.wheelSession&&(this.wheelSessionUnsubscribe?.(),this.wheelSessionUnsubscribe=null,this.wheelSession=t),super.set(n),this.updateWheelSessionSubscription(),this}getTrackpadInput(e,t={}){let{srcEvent:n}=e,r=t.deltaX??e.deltaX,i=t.deltaY??e.deltaY,a=d8(r,i),o=Math.sqrt(e.deltaX*e.deltaX+e.deltaY*e.deltaY),s=n;return{pointers:[s,s],changedPointers:[s,s],pointerType:`trackpad`,srcEvent:s,eventType:e.eventType,timeStamp:e.timeStamp,deltaTime:e.deltaTime,center:e.center,deltaX:r,deltaY:i,angle:Math.atan2(i,r)*180/Math.PI,distance:Math.sqrt(r*r+i*i),distancePerPointer:[o,o],movementDeltaTime:e.deltaTime,scale:1,rotation:0,direction:a,offsetDirection:a,velocity:e.velocity,velocityX:e.velocityX,velocityY:e.velocityY,overallVelocity:e.overallVelocity,overallVelocityX:e.overallVelocityX,overallVelocityY:e.overallVelocityY,maxPointers:2,target:n.target||this.manager.element,additionalEvent:``,...t}}updateWheelSessionSubscription(){let e=!!(this.wheelSession&&this.options.enable&&this.options.trackpad&&this.options.pointers===2);e&&!this.wheelSessionUnsubscribe?this.wheelSessionUnsubscribe=this.wheelSession.on(this.handleWheelSessionEvent):!e&&this.wheelSessionUnsubscribe&&(this.wheelSessionUnsubscribe(),this.wheelSessionUnsubscribe=null)}},sx=[``,`start`,`move`,`end`,`cancel`,`up`,`down`,`left`,`right`],cx=class extends ox{constructor(e={}){super({enable:!0,pointers:1,event:`pan`,threshold:10,direction:z.All,trackpad:!1,coherent:[],...e}),this.trackpadGesture=!1,this.pX=null,this.pY=null}getTouchAction(){let{options:{direction:e}}=this,t=[];return e&z.Horizontal&&t.push(e8),e&z.Vertical&&t.push(Eb),t}getEventNames(){return sx.map(e=>this.options.event+e)}directionTest(e){let{options:t}=this,n=!0,{distance:r}=e,{direction:i}=e,a=e.deltaX,o=e.deltaY;return i&t.direction||(t.direction&z.Horizontal?(i=a===0?z.None:a<0?z.Left:z.Right,n=a!==this.pX,r=Math.abs(e.deltaX)):(i=o===0?z.None:o<0?z.Up:z.Down,n=o!==this.pY,r=Math.abs(e.deltaY))),e.direction=i,n&&r>t.threshold&&!!(i&t.direction)}attrTest(e){let t=!!(this.state&B.Began),n=!(this.options.coherent?.length&&e.eventType&(R.End|R.Cancel));return super.attrTest(e)&&(t||n&&this.coherentTest(e)&&this.directionTest(e))}emit(e){this.pX=e.deltaX,this.pY=e.deltaY;let t=z[e.direction].toLowerCase();t&&(e.additionalEvent=this.options.event+t),super.emit(e)}handleTrackpadEvent(e){e.isFirst&&(this.trackpadGesture=!e.srcEvent.ctrlKey,!this.trackpadGesture&&this.state&(B.Recognized|B.Cancelled|B.Failed)&&(this.state=B.Possible)),this.trackpadGesture&&(this.recognize(this.getTrackpadInput(e,{deltaX:-e.deltaX,deltaY:-e.deltaY,velocity:-e.velocity,velocityX:-e.velocityX,velocityY:-e.velocityY,overallVelocity:-e.overallVelocity,overallVelocityX:-e.overallVelocityX,overallVelocityY:-e.overallVelocityY})),e.isFinal&&(this.trackpadGesture=!1))}},lx=[``,`start`,`move`,`end`,`cancel`,`in`,`out`],ux=class extends ox{constructor(e={}){super({enable:!0,event:`pinch`,threshold:0,pointers:2,trackpad:!1,coherent:[],...e}),this.trackpadGesture=!1}getTouchAction(){return[Tb]}getEventNames(){return lx.map(e=>this.options.event+e)}attrTest(e){let t=!!this.options.coherent?.length,n=!!(this.state&B.Began),r=!(t&&e.eventType&(R.End|R.Cancel));return super.attrTest(e)&&(n||r&&(t?this.coherentTest(e):Math.abs(e.scale-1)>this.options.threshold))}emit(e){if(e.scale!==1){let t=e.scale<1?`in`:`out`;e.additionalEvent=this.options.event+t}super.emit(e)}handleTrackpadEvent(e){e.isFirst&&(this.trackpadGesture=e.srcEvent.ctrlKey,!this.trackpadGesture&&this.state&(B.Recognized|B.Cancelled|B.Failed)&&(this.state=B.Possible)),this.trackpadGesture&&(this.recognize(this.getTrackpadInput(e,{deltaX:0,deltaY:0,velocity:0,velocityX:0,velocityY:0,overallVelocity:0,overallVelocityX:0,overallVelocityY:0,scale:Math.exp(-e.deltaY/100)})),e.isFinal&&(this.trackpadGesture=!1))}},dx=class{constructor(e,t,n){this.element=e,this.callback=t,this.options=n}listen(e,t){t?this.element.addEventListener(e,this.handleEvent,{passive:!1}):this.element.removeEventListener(e,this.handleEvent)}},fx=(typeof navigator<`u`&&navigator.userAgent?navigator.userAgent.toLowerCase():``).indexOf(`firefox`)!==-1,px=40,mx=.25,hx=class extends dx{constructor(e,t,n){n.enable=n.enable??!1,super(e,t,n),this.handleEvent=e=>{if(!this.options.enable)return;let t=e.deltaY;globalThis.WheelEvent&&(fx&&e.deltaMode===globalThis.WheelEvent.DOM_DELTA_PIXEL&&(t/=globalThis.devicePixelRatio),e.deltaMode===globalThis.WheelEvent.DOM_DELTA_LINE&&(t*=px)),e.shiftKey&&t&&(t*=mx),this.callback({type:`wheel`,center:{x:e.clientX,y:e.clientY},delta:-t,device:this.options.wheelSession?.device??`unknown`,srcEvent:e,pointerType:`mouse`,target:e.target})},n.enable&&(this.wheelSessionUnsubscribe=this.options.wheelSession?.on(()=>{}),this.listen(`wheel`,!0))}destroy(){this.listen(`wheel`,!1),this.wheelSessionUnsubscribe?.(),this.wheelSessionUnsubscribe=void 0}enableEventType(e,t){e===`wheel`&&this.options.enable!==t&&(this.options.enable=t,t&&!this.wheelSessionUnsubscribe&&(this.wheelSessionUnsubscribe=this.options.wheelSession?.on(()=>{})),this.listen(`wheel`,t),t||(this.wheelSessionUnsubscribe?.(),this.wheelSessionUnsubscribe=void 0))}},gx=4.000244140625,_x=40,vx=0,yx=1,bx=40,xx=40,Sx=120,Cx={classificationDelay:32,endDelay:80},wx=class{constructor(e,t={}){this.subscriptions=new Map,this.session=null,this.classificationTimer=null,this.endTimer=null,this.pressedControlKeys=new Set,this.listeningForControlKeys=!1,this.handleEvent=e=>{if(!this.hasSubscribers)return`unknown`;let t=function(e,t){let n=e.deltaX,r=e.deltaY;return e.deltaMode===yx&&(n*=_x,r*=_x),{event:e,timeStamp:e.timeStamp,deltaX:n,deltaY:r,isControlKeyDown:t}}(e,this.pressedControlKeys.size>0),n=this.session;if(n&&t.timeStamp-n.lastTimeStamp>=this.options.endDelay){if(this.end(),!this.hasSubscribers)return`unknown`;n=null}n?(this.scheduleEnd(),this.addSample(n,t)):(n=this.startPendingSession(t),this.scheduleEnd());let{device:r}=n;return r===`unknown`&&(r=Tx(n.samples,!1))!==`unknown`&&this.begin(n,r),r},this.finishClassification=()=>{if(this.classificationTimer=null,!this.session||this.session.device!==`unknown`)return;let e=this.session,t=Tx(e.samples,!0);this.begin(e,t===`unknown`?`mouse`:t)},this.end=()=>{if(!this.session)return;if(this.session.device===`unknown`){let e=this.session,t=Tx(e.samples,!0);this.begin(e,t===`unknown`?`mouse`:t)}if(!this.session)return;let e=this.session;this.emit(R.End,e.lastEvent),this.reset()},this.handleKeyDown=e=>{e.key===`Control`&&this.pressedControlKeys.add(e.code||e.key)},this.handleKeyUp=e=>{e.key===`Control`&&(e.code?this.pressedControlKeys.delete(e.code):this.pressedControlKeys.clear())},this.handleWindowBlur=()=>{this.pressedControlKeys.clear()},this.element=e,this.options={...Cx,...t},this.element?.addEventListener(`wheel`,this.handleEvent,{passive:!0})}get hasSubscribers(){return this.subscriptions.size>0}get device(){return this.session?.device??`unknown`}on(e){let t={listener:e};return this.subscriptions.set(e,t),this.updateControlKeyEventListeners(),()=>{this.subscriptions.get(e)===t&&this.off(e)}}off(e){this.subscriptions.delete(e),this.updateControlKeyEventListeners(),this.hasSubscribers||this.reset()}cancel(){let e=this.session;e&&e.device!==`unknown`&&this.emit(R.Cancel,e.lastEvent),this.reset()}destroy(){this.cancel(),this.subscriptions.clear(),this.updateControlKeyEventListeners(),this.element?.removeEventListener(`wheel`,this.handleEvent)}startPendingSession(e){let t={samples:[e],device:`unknown`,firstTimeStamp:e.timeStamp,lastTimeStamp:e.timeStamp,totalDeltaX:e.deltaX,totalDeltaY:e.deltaY,velocityX:0,velocityY:0,lastEvent:e.event};return this.session=t,this.classificationTimer=globalThis.setTimeout(this.finishClassification,this.options.classificationDelay),t}addSample(e,t){if(e.samples.push(t),e.lastTimeStamp=t.timeStamp,e.lastEvent=t.event,e.totalDeltaX+=t.deltaX,e.totalDeltaY+=t.deltaY,e.device!==`unknown`){let n=e.samples[e.samples.length-2],r=t.timeStamp-n.timeStamp;e.velocityX=r>0?t.deltaX/r:0,e.velocityY=r>0?t.deltaY/r:0,this.emit(R.Move,t.event,{velocityX:e.velocityX,velocityY:e.velocityY})}}begin(e,t){e.device=t,this.clearClassificationTimer(),this.emit(R.Start,e.samples[0].event);let n=e.lastTimeStamp-e.firstTimeStamp;e.velocityX=n>0?e.totalDeltaX/n:0,e.velocityY=n>0?e.totalDeltaY/n:0,this.emit(R.Move,e.lastEvent,{velocityX:e.velocityX,velocityY:e.velocityY})}scheduleEnd(){this.clearEndTimer(),this.endTimer=globalThis.setTimeout(this.end,this.options.endDelay)}emit(e,t,n){let r=this.session;if(!r||r.device===`unknown`)return;let i=e===R.Start,a=e===R.End||e===R.Cancel,o=i?r.firstTimeStamp:r.lastTimeStamp,s=i?0:Math.max(0,o-r.firstTimeStamp),c=i?0:r.totalDeltaX,l=i?0:r.totalDeltaY,u=s>0?c/s:0,d=s>0?l/s:0,f=i?0:n?.velocityX??r.velocityX,p=i?0:n?.velocityY??r.velocityY,m={eventType:e,device:r.device,srcEvent:t,timeStamp:o,center:{x:t.clientX,y:t.clientY},deltaX:c,deltaY:l,deltaTime:s,velocity:Math.abs(f)>Math.abs(p)?f:p,velocityX:f,velocityY:p,overallVelocity:Math.abs(u)>Math.abs(d)?u:d,overallVelocityX:u,overallVelocityY:d,isFirst:i,isFinal:a};for(let{listener:e}of[...this.subscriptions.values()])e(m)}reset(){this.clearClassificationTimer(),this.clearEndTimer(),this.session=null}clearClassificationTimer(){this.classificationTimer!==null&&(globalThis.clearTimeout(this.classificationTimer),this.classificationTimer=null)}clearEndTimer(){this.endTimer!==null&&(globalThis.clearTimeout(this.endTimer),this.endTimer=null)}updateControlKeyEventListeners(){let e=this.hasSubscribers,t=typeof window<`u`?window:globalThis.document?.defaultView;t&&e!==this.listeningForControlKeys&&(this.listeningForControlKeys=e,e?(t.addEventListener(`keydown`,this.handleKeyDown,!0),t.addEventListener(`keyup`,this.handleKeyUp,!0),t.addEventListener(`blur`,this.handleWindowBlur)):(t.removeEventListener(`keydown`,this.handleKeyDown,!0),t.removeEventListener(`keyup`,this.handleKeyUp,!0),t.removeEventListener(`blur`,this.handleWindowBlur),this.pressedControlKeys.clear()))}};function Tx(e,t){return e.some(({event:e,isControlKeyDown:t})=>e.ctrlKey&&!t)?`trackpad`:e.some(({event:e})=>e.deltaMode!==vx)||e.some(Ex)||e.every(({event:e})=>{let t=e.wheelDelta;return t!==void 0&&Math.abs(t)%40==0})?`mouse`:e.some(({deltaX:e})=>e!==0)||e.length>1&&function(e){for(let t=0;t<e.length;t++){let n=e[t];if(Math.abs(n.deltaX)>xx||Math.abs(n.deltaY)>xx||t>0&&n.timeStamp-e[t-1].timeStamp>bx)return!1}return!0}(e)?`trackpad`:t?`mouse`:`unknown`}function Ex({event:e,deltaX:t,deltaY:n}){if(t!==0||n===0)return!1;let r=Math.abs(n/gx);if(Number.isInteger(r))return!0;let i=e.wheelDelta;return typeof i==`number`&&i!==0&&i%Sx===0}var e5=[`mousedown`,`mousemove`,`mouseup`,`mouseover`,`mouseout`,`mouseenter`,`mouseleave`],t5=class extends dx{constructor(e,t,n){super(e,t,{enable:!0,...n}),this.handleEvent=e=>{this.handleOverEvent(e),this.handleOutEvent(e),this.handleEnterEvent(e),this.handleLeaveEvent(e),this.handleMoveEvent(e)},this.pressed=!1;let{enable:r=!1}=this.options;this.enableMoveEvent=r,this.enableLeaveEvent=r,this.enableEnterEvent=r,this.enableOutEvent=r,this.enableOverEvent=r,r&&e5.forEach(e=>this.listen(e,!0))}destroy(){e5.forEach(e=>this.listen(e,!1))}enableEventType(e,t){switch(e){case`pointermove`:this.enableMoveEvent!==t&&(this.enableMoveEvent=t,this.listen(`mousedown`,t),this.listen(`mousemove`,t),this.listen(`mouseup`,t));break;case`pointerover`:this.enableOverEvent!==t&&(this.enableOverEvent=t,this.listen(`mouseover`,t));break;case`pointerout`:this.enableOutEvent!==t&&(this.enableOutEvent=t,this.listen(`mouseout`,t));break;case`pointerenter`:this.enableEnterEvent!==t&&(this.enableEnterEvent=t,this.listen(`mouseenter`,t));break;case`pointerleave`:this.enableLeaveEvent!==t&&(this.enableLeaveEvent=t,this.listen(`mouseleave`,t))}}handleOverEvent(e){this.enableOverEvent&&e.type===`mouseover`&&this._emit(`pointerover`,e)}handleOutEvent(e){this.enableOutEvent&&e.type===`mouseout`&&this._emit(`pointerout`,e)}handleEnterEvent(e){this.enableEnterEvent&&e.type===`mouseenter`&&this._emit(`pointerenter`,e)}handleLeaveEvent(e){this.enableLeaveEvent&&e.type===`mouseleave`&&this._emit(`pointerleave`,e)}handleMoveEvent(e){if(this.enableMoveEvent)switch(e.type){case`mousedown`:e.button>=0&&(this.pressed=!0);break;case`mousemove`:e.buttons===0&&(this.pressed=!1),this.pressed||this._emit(`pointermove`,e);break;case`mouseup`:this.pressed=!1}}_emit(e,t){this.callback({type:e,center:{x:t.clientX,y:t.clientY},srcEvent:t,pointerType:`mouse`,target:t.target})}},n5=[`keydown`,`keyup`],r5=class extends dx{constructor(e,t,n){super(e,t,{enable:!0,tabIndex:0,...n}),this.handleEvent=e=>{let t=e.target||e.srcElement;t.tagName===`INPUT`&&t.type===`text`||t.tagName===`TEXTAREA`||(this.enableDownEvent&&e.type===`keydown`&&this.callback({type:`keydown`,srcEvent:e,key:e.key,target:e.target}),this.enableUpEvent&&e.type===`keyup`&&this.callback({type:`keyup`,srcEvent:e,key:e.key,target:e.target}))};let{enable:r=!1}=this.options;this.enableDownEvent=r,this.enableUpEvent=r,e.tabIndex=this.options.tabIndex,e.style.outline=`none`,r&&n5.forEach(e=>this.listen(e,!0))}destroy(){n5.forEach(e=>this.listen(e,!1))}enableEventType(e,t){e===`keydown`&&this.enableDownEvent!==t&&(this.enableDownEvent=t,this.listen(e,t)),e===`keyup`&&this.enableUpEvent!==t&&(this.enableUpEvent=t,this.listen(e,t))}},i5=class extends dx{constructor(e,t,n){n.enable=n.enable??!1,super(e,t,n),this.handleEvent=e=>{this.options.enable&&this.callback({type:`contextmenu`,center:{x:e.clientX,y:e.clientY},srcEvent:e,pointerType:`mouse`,target:e.target})},n.enable&&this.listen(`contextmenu`,!0)}destroy(){this.listen(`contextmenu`,!1)}enableEventType(e,t){e===`contextmenu`&&this.options.enable!==t&&(this.options.enable=t,this.listen(`contextmenu`,t))}},a5=2,o5={pointerdown:1,pointermove:a5,pointerup:4,mousedown:1,mousemove:a5,mouseup:4},s5=0,c5=1,l5=2,u5=1,d5=2,f5=4,p5={srcElement:`root`,priority:0},m5=class{constructor(e,t){this.handleEvent=e=>{if(this.isEmpty())return;let t=this._normalizeEvent(e),n=e.srcEvent.target;for(;n&&n!==t.rootElement;){if(this._emit(t,n),t.handled)return;n=n.parentNode}this._emit(t,`root`)},this.eventManager=e,this.recognizerName=t,this.handlers=[],this.handlersByElement=new Map,this._active=!1}isEmpty(){return!this._active}add(e,t,n,r=!1,i=!1){let{handlers:a,handlersByElement:o}=this,s={...p5,...n},c=o.get(s.srcElement);c||(c=[],o.set(s.srcElement,c));let l={type:e,handler:t,srcElement:s.srcElement,priority:s.priority};r&&(l.once=!0),i&&(l.passive=!0),a.push(l),this._active=this._active||!l.passive;let u=c.length-1;for(;u>=0&&!(c[u].priority>=l.priority);)u--;c.splice(u+1,0,l)}remove(e,t){let{handlers:n,handlersByElement:r}=this;for(let i=n.length-1;i>=0;i--){let a=n[i];if(a.type===e&&a.handler===t){n.splice(i,1);let e=r.get(a.srcElement);e.splice(e.indexOf(a),1),e.length===0&&r.delete(a.srcElement)}}this._active=n.some(e=>!e.passive)}_emit(e,t){let n=this.handlersByElement.get(t);if(n){let t=!1,r=()=>{e.handled=!0},i=()=>{e.handled=!0,t=!0},a=[];for(let o=0;o<n.length;o++){let{type:s,handler:c,once:l}=n[o];if(c({...e,type:s,stopPropagation:r,stopImmediatePropagation:i}),l&&a.push(n[o]),t)break}for(let e=0;e<a.length;e++){let{type:t,handler:n}=a[e];this.remove(t,n)}}}_normalizeEvent(e){let t=this.eventManager.getElement();return{...e,...function(e){let t=o5[e.srcEvent.type];if(!t)return null;let{buttons:n,button:r}=e.srcEvent,i=!1,a=!1,o=!1;return t===a5?(i=!!(n&u5),a=!!(n&f5),o=!!(n&d5)):(i=r===s5,a=r===c5,o=r===l5),{leftButton:i,middleButton:a,rightButton:o}}(e),...function(e,t){let n=e.center;if(!n)return null;let r=t.getBoundingClientRect(),i=r.width/t.offsetWidth||1,a=r.height/t.offsetHeight||1;return{center:n,offsetCenter:{x:(n.x-r.left-t.clientLeft)/i,y:(n.y-r.top-t.clientTop)/a}}}(e,t),preventDefault:()=>{e.srcEvent.preventDefault()},stopImmediatePropagation:null,stopPropagation:null,handled:!1,rootElement:t}}};function h5(e){if(`recognizer`in e)return e;let t,n=Array.isArray(e)?[...e]:[e];return t=typeof n[0]==`function`?new(n.shift())(n.shift()||{}):n.shift(),{recognizer:t,recognizeWith:typeof n[0]==`string`?[n[0]]:n[0],requireFailure:typeof n[1]==`string`?[n[1]]:n[1]}}var g5=class{constructor(e=null,t={}){if(this._onBasicInput=e=>{this.manager.emit(e.srcEvent.type,e)},this._onOtherEvent=e=>{this.manager.emit(e.type,e)},this.options={recognizers:[],events:{},touchAction:`compute`,tabIndex:0,cssProps:{},...t},this.events=new Map,this.element=e,this.wheelSession=new wx(e),e){this.manager=new T8(e,this.options);for(let e of this.options.recognizers){let{recognizer:t,recognizeWith:n,requireFailure:r}=h5(e);this.manager.add(t),n&&t.recognizeWith(n),r&&t.requireFailure(r)}this.manager.on(`hammer.input`,this._onBasicInput),this.wheelInput=new hx(e,this._onOtherEvent,{enable:!1,wheelSession:this.wheelSession}),this.moveInput=new t5(e,this._onOtherEvent,{enable:!1}),this.keyInput=new r5(e,this._onOtherEvent,{enable:!1,tabIndex:t.tabIndex}),this.contextmenuInput=new i5(e,this._onOtherEvent,{enable:!1}),this.on(this.options.events)}}getElement(){return this.element}destroy(){this.element?(this.wheelInput.destroy(),this.wheelSession.destroy(),this.moveInput.destroy(),this.keyInput.destroy(),this.contextmenuInput.destroy(),this.manager.destroy()):this.wheelSession.destroy()}on(e,t,n){this._addEventHandler(e,t,n,!1)}once(e,t,n){this._addEventHandler(e,t,n,!0)}watch(e,t,n){this._addEventHandler(e,t,n,!1,!0)}off(e,t){this._removeEventHandler(e,t)}emit(e){this.manager?.emit(e.type,e)}_toggleRecognizer(e,t){let{manager:n}=this;if(!n)return;let r=n.get(e);r&&(r.set({enable:t,wheelSession:this.wheelSession}),n.touchAction.update()),this.wheelInput?.enableEventType(e,t),this.moveInput?.enableEventType(e,t),this.keyInput?.enableEventType(e,t),this.contextmenuInput?.enableEventType(e,t)}_addEventHandler(e,t,n,r,i){if(typeof e!=`string`){n=t;for(let[t,a]of Object.entries(e))this._addEventHandler(t,a,n,r,i);return}let{manager:a,events:o}=this;if(!a)return;let s=o.get(e);if(!s){let t=this._getRecognizerName(e)||e;s=new m5(this,t),o.set(e,s),a&&a.on(e,s.handleEvent)}s.add(e,t,n,r,i),s.isEmpty()||this._toggleRecognizer(s.recognizerName,!0)}_removeEventHandler(e,t){if(typeof e!=`string`){for(let[t,n]of Object.entries(e))this._removeEventHandler(t,n);return}let{events:n}=this,r=n.get(e);if(r&&(r.remove(e,t),r.isEmpty())){let{recognizerName:e}=r,t=!1;for(let r of n.values())if(r.recognizerName===e&&!r.isEmpty()){t=!0;break}t||this._toggleRecognizer(e,!1)}}_getRecognizerName(e){return this.manager.recognizers.find(t=>t.getEventNames().includes(e))?.options.event}},_5={common:0,meters:1,pixels:2},v5={click:`onClick`,dblclick:`onClick`,panstart:`onDragStart`,panmove:`onDrag`,panend:`onDragEnd`},y5={multipan:[cx,{threshold:10,pointers:2,trackpad:!0}],pinch:[ux,{trackpad:!0},null,[`multipan`]],pan:[cx,{threshold:1},[`pinch`],[`multipan`]],dblclick:[ax,{event:`dblclick`,taps:2,enable:!1}],dblclickdrag:[ix,{event:`dblclickdrag`,enable:!1},[`dblclick`],null],click:[ax,{event:`click`},[`dblclickdrag`],[`dblclick`,`dblclickdrag`]]},b5=`${Object.entries(p3).map(([e,t])=>`const int COORDINATE_SYSTEM_${e} = ${t};`).join(``)}
${Object.keys(I).map(e=>`const int PROJECTION_MODE_${e} = ${I[e]};`).join(``)}
${Object.keys(_5).map(e=>`const int UNIT_${e.toUpperCase()} = ${_5[e]};`).join(``)}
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
`,x5={},S5={name:`project`,dependencies:[dg,f3],source:null,vs:b5,getUniforms:function(e=x5){return`viewport`in e?{...Sb(e),sizeScaleTransform:e.sizeScaleTransform||e.viewport.sizeScaleTransform||[1,1,0,0],...e.sizeScale instanceof D?{project_sizeScaleBuffer:e.sizeScale,sizeScaleSize:Math.sqrt(e.sizeScale.byteLength/16)}:e.sizeScale?{project_sizeScaleTexture:e.sizeScale,sizeScaleSize:e.sizeScale.width}:{sizeScaleSize:0}}:{}},isCustomProjection:e=>e.projectionMode===I.CUSTOM_GEOSPATIAL,uniformTypes:{wrapLongitude:`i32`,coordinateFrame:`i32`,commonUnitsPerMeter:`vec3<f32>`,projectionMode:`i32`,scale:`f32`,commonUnitsPerWorldUnit:`vec3<f32>`,commonUnitsPerWorldUnit2:`vec3<f32>`,center:`vec4<f32>`,modelMatrix:`mat4x4<f32>`,viewProjectionMatrix:`mat4x4<f32>`,viewportSize:`vec2<f32>`,devicePixelRatio:`f32`,focalDistance:`f32`,cameraPosition:`vec3<f32>`,coordinateOrigin:`vec3<f32>`,commonOrigin:`vec3<f32>`,sizeScaleSize:`i32`,sizeScaleTransform:`vec4<f32>`}},C5={name:`project32`,dependencies:[S5],source:null,vs:`vec4 project_position_to_clipspace(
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
`},w5=0xffffff;function T5(e){return e.replace(`  vec4 highlightColor;
} picking;`,`  vec4 highlightColor;
  float disabledPickingIndexCount;
  vec4 disabledPickingIndices0;
  vec4 disabledPickingIndices1;
  vec4 disabledPickingIndices2;
} picking;`)}function E5(e,t){return[e[t]||0,e[t+1]||0,e[t+2]||0,e[t+3]||0]}var e7=`vec3 picking_getPickingColorFromIndex(float objectIndex) {
  if (objectIndex < 0.0 || objectIndex >= ${w5}.0) {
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
`,t7={...xg,vs:`${T5(xg.vs)}
${e7}`,fs:T5(xg.fs),source:null,uniformTypes:{...xg.uniformTypes,disabledPickingIndexCount:`f32`,disabledPickingIndices0:`vec4<f32>`,disabledPickingIndices1:`vec4<f32>`,disabledPickingIndices2:`vec4<f32>`},defaultUniforms:{...xg.defaultUniforms,useByteColors:!0,disabledPickingIndexCount:0,disabledPickingIndices0:[0,0,0,0],disabledPickingIndices1:[0,0,0,0],disabledPickingIndices2:[0,0,0,0]},getUniforms(e,t){let{highlightColor:n,normalizedHighlightColor:r,...i}=e,a=xg.getUniforms(i,t);if(n){let t=!r&&(e.useByteColors??!0);a.highlightColor=cg([n[0],n[1],n[2],n[3]??(t?255:1)],t)}if(e.disabledPickingIndices||e.isActive!==void 0){let t=e.disabledPickingIndices||[];a.disabledPickingIndexCount=t.length,a.disabledPickingIndices0=E5(t,0),a.disabledPickingIndices1=E5(t,4),a.disabledPickingIndices2=E5(t,8)}return a}},n7={name:`picking`,module:t7,injections:[{stage:`vertex`,target:`DECKGL_FILTER_GL_POSITION`,glsl:`
    // for picking depth values
    picking_setPickingAttribute(position.z / position.w);
  `},{stage:`vertex`,target:`DECKGL_FILTER_COLOR`,glsl:`
  picking_setPickingColor(geometry.pickingColor);
  `},{stage:`fragment`,target:`DECKGL_FILTER_COLOR`,order:99,glsl:`
  // use highlight color if this fragment belongs to the selected object.
  color = picking_filterHighlightColor(color);

  // use picking color if rendering to picking FBO.
  color = picking_filterPickingColor(color);
    `}]},r7=[f3],i7=[{name:`DECKGL_FILTER_SIZE`,stage:`vertex`,glsl:{parameters:`inout vec3 size, VertexGeometry geometry`},wgsl:{parameters:`size: ptr<function, vec3<f32>>, geometry: VertexGeometry`}},{name:`DECKGL_FILTER_GL_POSITION`,stage:`vertex`,glsl:{parameters:`inout vec4 position, VertexGeometry geometry`},wgsl:{parameters:`position: ptr<function, vec4<f32>>, geometry: VertexGeometry`}},{name:`DECKGL_FILTER_COLOR`,stage:`vertex`,glsl:{parameters:`inout vec4 color, VertexGeometry geometry`},wgsl:{parameters:`color: ptr<function, vec4<f32>>, geometry: VertexGeometry`}},{name:`DECKGL_FILTER_COLOR`,stage:`fragment`,glsl:{parameters:`inout vec4 color, FragmentGeometry geometry`},wgsl:{parameters:`color: ptr<function, vec4<f32>>, geometry: FragmentGeometry`}},{name:`DECKGL_FILTER_COLOR_BEFORE_LIGHTING`,stage:`fragment`,wgsl:{parameters:`color: ptr<function, vec4<f32>>, geometry: FragmentGeometry`}}];function a7(e){let t=e===`wgsl`?new ym:new _m;for(let e of r7)t.addDefaultModule(e);for(let e of i7)t.addShaderInjectionTarget(e);return t}var o7=a7(`glsl`),s7=a7(`wgsl`);t2.defaultProps.shaderAssembler=o7,f2.defaultProps.shaderAssembler=o7;var c7=Object.freeze({low:Object.freeze({cascadeCount:3,directionalMapSize:1024,spotMapSize:512,pointMapSize:256,blockerSampleCount:8,filterSampleCount:12,contactScale:.5,contactStepCount:12}),balanced:Object.freeze({cascadeCount:4,directionalMapSize:1536,spotMapSize:1024,pointMapSize:512,blockerSampleCount:16,filterSampleCount:24,contactScale:.75,contactStepCount:24}),cinematic:Object.freeze({cascadeCount:4,directionalMapSize:2048,spotMapSize:2048,pointMapSize:1024,blockerSampleCount:24,filterSampleCount:48,contactScale:1,contactStepCount:40})}),l7=4,u7=4,d7=4,f7=4,p7=6,m7=.1,h7=[1,0,0,0,0,1,0,0,0,0,.5,0,0,0,.5,1],g7=[1,0,0,0,0,1,0,0,0,1,0,0,0,0,0,1],_7={name:`shadow-map`,target:`shadowDepth`,pass:{clearDepth:1},prepare:(e,{view:t,prepareShadowCasters:n})=>{n?.(t)},draw:(e,{view:t,drawShadowCasters:n})=>{n({...t,renderPass:e})}},v7=class extends m{},y7=[{face:`+X`,direction:[1,0,0],up:[0,-1,0]},{face:`-X`,direction:[-1,0,0],up:[0,-1,0]},{face:`+Y`,direction:[0,1,0],up:[0,0,1]},{face:`-Y`,direction:[0,-1,0],up:[0,0,-1]},{face:`+Z`,direction:[0,0,1],up:[0,-1,0]},{face:`-Z`,direction:[0,0,-1],up:[0,-1,0]}],b7=0,x7=class extends m{device;props;inputProps;resources;constructor(e,{owner:t,...n}={}){if(super(),e.type!==`webgpu`&&e.type!==`webgl`)throw Error(`ShadowMapRenderer requires a WebGPU or WebGL2 device.`);this.device=e,this.inputProps={...n},this.props=w7(e,this.inputProps),this.resources=T7(e,this.props,this),this._initializeOwner(t)}setProps(e){this.assertNotDestroyed();let t={...this.inputProps,...e},n=w7(this.device,t),r=!function(e,t){return e.cascadeCount===t.cascadeCount&&e.directionalLightCapacity===t.directionalLightCapacity&&e.spotLightCapacity===t.spotLightCapacity&&e.pointLightCapacity===t.pointLightCapacity&&e.directionalMapSize===t.directionalMapSize&&e.spotMapSize===t.spotMapSize&&e.pointMapSize===t.pointMapSize}(this.props,n),i=this.resources;r&&(this.resources=T7(this.device,n,this)),this.inputProps=t,this.props=n,r&&i.scope.destroy()}render(e){this.assertNotDestroyed(),function(e){if(!(e.near>0&&e.far>e.near))throw Error(`ShadowCamera requires 0 < near < far.`)}(e.camera);let t=e.directionalLights||[],n=e.spotLights||[],r=e.pointLights||[];o9(`directional`,t.length,this.props.directionalLightCapacity),o9(`spot`,n.length,this.props.spotLightCapacity),o9(`point`,r.length,this.props.pointLightCapacity);let i=[],a=t.map(t=>function(e,t){let n=b9(e.shadowDistance??t.far,t.near,t.far);return{direction:f9(e.direction),shadowDistance:n,casterDistance:e.casterDistance??n,sourceAngularRadius:e.sourceAngularRadius??.00465,cascadeSplitLambda:e.cascadeSplitLambda??.5,cascadeBlendFraction:e.cascadeBlendFraction??.1,farFadeFraction:e.farFadeFraction??.1,normalBias:e.normalBias??.04,depthBias:e.depthBias??2,depthBiasSlopeScale:e.depthBiasSlopeScale??2,strength:b9(e.strength??1,0,1)}}(t,e.camera)),o=a.map((t,n)=>{let r=c9(S7(e.camera.near,t.shadowDistance,this.props.cascadeCount,t.cascadeSplitLambda),t.shadowDistance),a=function(e,t,n,r,i){let a=new P(e.projectionMatrix).multiplyRight(e.viewMatrix).invert(),o=u9(a,e.clipDepth===`zero-to-one`?0:-1),s=u9(a,1),c=f9(t.direction),l=[],u=e.near;for(let a=0;a<r;a++){let r=n[a],d=(u-e.near)/(e.far-e.near),f=(r-e.near)/(e.far-e.near),p=[];for(let e=0;e<4;e++)p.push(_9(o[e],s[e],d)),p.push(_9(o[e],s[e],f));let m=v9(p),h=0;for(let e of p)h=Math.max(h,y9(m,e));h=Math.ceil(h*16)/16;let g=h*2/i,_=m9(c,-1),v=f9(g9(_,Math.abs(_[1])>.99?[0,0,1]:[0,1,0])),y=f9(g9(v,_)),b=h9(m,v),x=h9(m,y),S=p9(m,p9(m9(v,Math.round(b/g)*g-b),m9(y,Math.round(x/g)*g-x))),C=p9(S,m9(c,h+t.casterDistance)),w=new P().lookAt({eye:C,center:S,up:y}),T=new P(h7).multiplyRight(new P().ortho({left:-h,right:h,bottom:-h,top:h,near:.01,far:h*2+t.casterDistance}));l.push({camera:{viewMatrix:w,projectionMatrix:T,near:.01,far:h*2+t.casterDistance,clipDepth:`zero-to-one`},viewProjectionMatrix:new P(T).multiplyRight(w)}),u=r}return l}(e.camera,t,r,this.props.cascadeCount,this.props.directionalMapSize);return i.push(...a),a.forEach((r,i)=>{this.renderView({framebuffer:this.resources.directionalFramebuffers[n*this.props.cascadeCount+i],view:r,type:`directional`,lightIndex:n,cascadeIndex:i,mapSize:this.props.directionalMapSize,light:t,drawShadowCasters:e.drawShadowCasters,prepareShadowCasters:e.prepareShadowCasters})}),r}),s=n.map(e=>function(e){let t=f9(e.direction),n=Math.abs(t[1])>.99?[0,0,1]:[0,1,0],r=new P().lookAt({eye:e.position,center:p9(e.position,t),up:n}),i=new P(h7).multiplyRight(new P().perspective({fovy:e.outerConeAngle*2,aspect:1,near:e.nearPlane,far:e.range}));return{camera:{viewMatrix:r,projectionMatrix:i,near:e.nearPlane,far:e.range,clipDepth:`zero-to-one`},viewProjectionMatrix:new P(i).multiplyRight(r)}}(t9(e)));s.forEach((t,r)=>{this.renderView({framebuffer:this.resources.spotFramebuffers[r],view:t,type:`spot`,lightIndex:r,mapSize:this.props.spotMapSize,light:t9(n[r]),drawShadowCasters:e.drawShadowCasters,prepareShadowCasters:e.prepareShadowCasters})});let c=r.flatMap(e=>C7(n9(e),this.device.type===`webgpu`));return r.forEach((t,n)=>{let r=n9(t);for(let t=0;t<p7;t++){let i=n*p7+t;this.renderView({framebuffer:this.resources.pointFramebuffers[i],view:c[i],type:`point`,lightIndex:n,pointFace:y7[t].face,mapSize:this.props.pointMapSize,light:r,drawShadowCasters:e.drawShadowCasters,prepareShadowCasters:e.prepareShadowCasters})}}),{quality:this.props.quality,cascadeCount:this.props.cascadeCount,cascadeSplits:o[0]??c9([],e.camera.far),directionalCascadeSplits:o,blockerSampleCount:this.props.blockerSampleCount,filterSampleCount:this.props.filterSampleCount,directionalLights:a,spotLights:n.map(t9),pointLights:r.map(n9),directionalViewProjectionMatrices:l9(i.map(e=>e.viewProjectionMatrix),16),spotViewProjectionMatrices:l9(s.map(e=>e.viewProjectionMatrix),u7),pointViewProjectionMatrices:l9(c.map(e=>e.viewProjectionMatrix),24),directionalShadowTexture:this.resources.directionalTexture,spotShadowTexture:this.resources.spotTexture,pointShadowTexture:this.resources.pointTexture,comparisonSampler:this.resources.comparisonSampler,nonFilteringSampler:this.resources.nonFilteringSampler}}renderView(e){let t=Object.freeze({depthWriteEnabled:!0,depthCompare:`less-equal`,depthBias:e.light.depthBias,depthBiasSlopeScale:e.light.depthBiasSlopeScale,cullMode:`back`,frontFace:e.type===`point`&&this.device.type===`webgpu`?`cw`:`ccw`}),n={framebuffer:e.framebuffer,type:e.type,lightIndex:e.lightIndex,cascadeIndex:e.cascadeIndex,pointFace:e.pointFace,camera:e.view.camera,viewProjectionMatrix:e.view.viewProjectionMatrix,mapSize:e.mapSize,rasterParameters:t};(function(e,t){let{commandEncoder:n,frame:r}=t;e.prepare?.(n,r);let i=n.beginRenderPass({...e.pass,...e.getPassProps?.(r),id:t.id??e.name,framebuffer:t.framebuffers[e.target]});try{return e.draw(i,r)}finally{i.end()}})(_7,{commandEncoder:this.device.commandEncoder,id:x9(e.type+`-shadow-pass`),framebuffers:{shadowDepth:e.framebuffer},frame:{view:n,drawShadowCasters:e.drawShadowCasters,prepareShadowCasters:e.prepareShadowCasters}})}assertNotDestroyed(){if(this.destroyed)throw Error(`ShadowMapRenderer has been destroyed.`)}};function S7(e,t,n,r=.5){if(!(e>0&&t>e))throw Error(`Cascade split range requires 0 < near < far.`);if(!Number.isInteger(n)||n<1||n>f7)throw Error(`Cascade count must be an integer from 1 to ${f7}.`);let i=b9(r,0,1),a=[];for(let r=1;r<=n;r++){let o=r/n,s=e*(t/e)**+o,c=e+(t-e)*o;a.push(c*(1-i)+s*i)}return a}function C7(e,t=!1){let n=new P(h7).multiplyRight(new P().perspective({fovy:o(90),aspect:1,near:e.nearPlane,far:e.range}));return t&&n.multiplyLeft(new P().scale([1,-1,1])),y7.map(t=>{let r=new P().lookAt({eye:e.position,center:p9(e.position,t.direction),up:t.up});return{camera:{viewMatrix:r,projectionMatrix:n,near:e.nearPlane,far:e.range,clipDepth:`zero-to-one`},viewProjectionMatrix:new P(n).multiplyRight(r)}})}function w7(e,t){let n=t.quality||`balanced`,r=c7[n];if(!r)throw Error(`Unknown shadow quality: ${String(n)}.`);let i={quality:n,directionalLightCapacity:t.directionalLightCapacity??1,spotLightCapacity:t.spotLightCapacity??1,pointLightCapacity:t.pointLightCapacity??1,directionalMapSize:t.directionalMapSize??r.directionalMapSize,spotMapSize:t.spotMapSize??r.spotMapSize,pointMapSize:t.pointMapSize??r.pointMapSize,cascadeCount:r.cascadeCount,blockerSampleCount:r.blockerSampleCount,filterSampleCount:r.filterSampleCount};i9(`directionalLightCapacity`,i.directionalLightCapacity,l7),i9(`spotLightCapacity`,i.spotLightCapacity,u7),i9(`pointLightCapacity`,i.pointLightCapacity,d7),a9(e,`directionalMapSize`,i.directionalMapSize),a9(e,`spotMapSize`,i.spotMapSize),a9(e,`pointMapSize`,i.pointMapSize);let a=Math.max(p7,i.pointLightCapacity*p7);if(a>e.limits.maxTextureArrayLayers)throw Error(`pointLightCapacity requires ${a} array layers, exceeding the device limit ${e.limits.maxTextureArrayLayers}.`);return i}function T7(e,t,n){let r=new v7({owner:n}),i=new v7({owner:r}),a=new v7({owner:r}),o=new v7({owner:r}),s=new v7({owner:r});try{let n=Math.max(1,t.directionalLightCapacity*t.cascadeCount),c=Math.max(1,t.spotLightCapacity),l=Math.max(p7,t.pointLightCapacity*p7),u=e.createSampler({owner:s,id:x9(`shadow-comparison-sampler`),type:`comparison-sampler`,compare:`less-equal`,minFilter:`linear`,magFilter:`linear`,addressModeU:`clamp-to-edge`,addressModeV:`clamp-to-edge`,addressModeW:`clamp-to-edge`}),d=e.createSampler({owner:s,id:x9(`shadow-depth-sampler`),minFilter:`nearest`,magFilter:`nearest`,addressModeU:`clamp-to-edge`,addressModeV:`clamp-to-edge`,addressModeW:`clamp-to-edge`}),f=E7(e,`directional-shadow-map`,`2d-array`,t.directionalMapSize,n,d,o),p=E7(e,`spot-shadow-map`,`2d-array`,t.spotMapSize,c,d,o),m=E7(e,`point-shadow-map`,e.type===`webgpu`?`cube-array`:`2d-array`,t.pointMapSize,l,d,o);return{scope:r,directionalTexture:f,spotTexture:p,pointTexture:m,comparisonSampler:u,nonFilteringSampler:d,directionalFramebuffers:e9(e,f,t.directionalMapSize,n,a,i),spotFramebuffers:e9(e,p,t.spotMapSize,c,a,i),pointFramebuffers:e9(e,m,t.pointMapSize,l,a,i)}}catch(e){throw r.destroy(),e}}function E7(e,t,n,r,i,a,o){return e.createTexture({owner:o,id:x9(t),dimension:n,format:`depth32float`,width:r,height:r,depth:i,sampler:a,usage:A.SAMPLE|A.RENDER})}function e9(e,t,n,r,i,a){return Array.from({length:r},(r,o)=>{let s=t.createView({id:x9(`shadow-layer-view`),format:t.format,dimension:`2d`,baseMipLevel:0,mipLevelCount:1,baseArrayLayer:o,arrayLayerCount:1});return i.adopt(s),e.createFramebuffer({owner:a,id:x9(`shadow-layer-framebuffer`),width:n,height:n,colorAttachments:[],depthStencilAttachment:s})})}function t9(e){if(s9(`Spot shadow`,e.range),!(e.outerConeAngle>0&&e.outerConeAngle<Math.PI/2))throw Error(`Spot shadow outerConeAngle must be between 0 and PI / 2 radians.`);return{position:[...e.position],direction:f9(e.direction),range:e.range,outerConeAngle:e.outerConeAngle,nearPlane:r9(e.nearPlane,e.range),sourceRadius:e.sourceRadius??.2,normalBias:e.normalBias??.025,depthBias:e.depthBias??2,depthBiasSlopeScale:e.depthBiasSlopeScale??2,strength:b9(e.strength??1,0,1)}}function n9(e){return s9(`Point shadow`,e.range),{position:[...e.position],range:e.range,nearPlane:r9(e.nearPlane,e.range),sourceRadius:e.sourceRadius??.2,normalBias:e.normalBias??.025,depthBias:e.depthBias??2,depthBiasSlopeScale:e.depthBiasSlopeScale??2,strength:b9(e.strength??1,0,1)}}function r9(e,t){let n=e??Math.max(m7,t/1e3);if(!(n>0&&n<t))throw Error(`Shadow nearPlane must be greater than zero and less than range.`);return n}function i9(e,t,n){if(!Number.isInteger(t)||t<0||t>n)throw Error(`${e} must be an integer from 0 to ${n}.`)}function a9(e,t,n){if(!Number.isInteger(n)||n<1||n>e.limits.maxTextureDimension2D)throw Error(`${t} must be a positive integer no greater than ${e.limits.maxTextureDimension2D}.`)}function o9(e,t,n){if(t>n)throw Error(`${e} shadow light count ${t} exceeds configured capacity ${n}.`)}function s9(e,t){if(!(t>0&&Number.isFinite(t)))throw Error(`${e} range must be a finite positive number.`)}function c9(e,t){let n=e.slice(0,f7);for(;n.length<f7;)n.push(n[n.length-1]??t);return n}function l9(e,t){let n=e.slice(0,t);for(;n.length<t;)n.push(g7);return n}function u9(e,t){return[d9(e,[-1,-1,t]),d9(e,[1,-1,t]),d9(e,[1,1,t]),d9(e,[-1,1,t])]}function d9(e,t){let n=t[0],r=t[1],i=t[2],a=e[3]*n+e[7]*r+e[11]*i+e[15];return[(e[0]*n+e[4]*r+e[8]*i+e[12])/a,(e[1]*n+e[5]*r+e[9]*i+e[13])/a,(e[2]*n+e[6]*r+e[10]*i+e[14])/a]}function f9(e){let t=Math.hypot(e[0],e[1],e[2]);if(!(t>0))throw Error(`Shadow light direction must be non-zero.`);return[e[0]/t,e[1]/t,e[2]/t]}function p9(e,t){return[e[0]+t[0],e[1]+t[1],e[2]+t[2]]}function m9(e,t){return[e[0]*t,e[1]*t,e[2]*t]}function h9(e,t){return e[0]*t[0]+e[1]*t[1]+e[2]*t[2]}function g9(e,t){return[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]]}function _9(e,t,n){return[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n]}function v9(e){let t=[0,0,0];for(let n of e)t[0]+=n[0],t[1]+=n[1],t[2]+=n[2];return m9(t,1/e.length)}function y9(e,t){return Math.hypot(e[0]-t[0],e[1]-t[1],e[2]-t[2])}function b9(e,t,n){return Math.max(t,Math.min(n,e))}function x9(e){return b7+=1,`${e}-${b7}`}var S9=[255,255,255],C9=1,w9=0,T9=class{constructor(e={}){this.type=`ambient`;let{color:t=S9}=e,{intensity:n=C9}=e;this.id=e.id||`ambient-${w9++}`,this.color=t,this.intensity=n}},E9=[255,255,255],eS=1,tS=[0,0,-1],nS=0,rS=class{constructor(e={}){this.type=`directional`;let{color:t=E9}=e,{intensity:n=eS}=e,{direction:r=tS}=e;this.id=e.id||`directional-${nS++}`,this.color=t,this.intensity=n,this.type=`directional`,this.direction=new dh(r).normalize().toArray(),this.castShadows=(e._shadow!==void 0&&M.deprecated(`_shadow`,`castShadows`)(),e.castShadows??e._shadow??!1)}get shadow(){return this.castShadows}set shadow(e){this.castShadows=e}getProjectedLight(e){return this}getProjectedDirection(e){return this.direction}},iS=new class{constructor(e={}){this._pool=[],this.opts={overAlloc:2,poolSize:100},this.setOptions(e)}setOptions(e){Object.assign(this.opts,e)}allocate(e,t,{size:n=1,type:r,padding:i=0,copy:a=!1,initialize:o=!1,maxCount:s}){let c=r||e&&e.constructor||Float32Array,l=t*n+i;if(ArrayBuffer.isView(e)){if(l<=e.length)return e;if(l*e.BYTES_PER_ELEMENT<=e.buffer.byteLength)return new c(e.buffer,0,l)}let u=1/0;s&&(u=s*n+i);let d=this._allocate(c,l,o,u);return e&&a?d.set(e):o||d.fill(0,0,4),this._release(e),d}release(e){this._release(e)}_allocate(e,t,n,r){let i=Math.max(Math.ceil(t*this.opts.overAlloc),1);i>r&&(i=r);let a=this._pool,o=e.BYTES_PER_ELEMENT*i,s=a.findIndex(e=>e.byteLength>=o);if(s>=0){let t=new e(a.splice(s,1)[0],0,i);return n&&t.fill(0),t}return new e(i)}_release(e){if(!ArrayBuffer.isView(e))return;let t=this._pool,{buffer:n}=e,{byteLength:r}=n,i=t.findIndex(e=>e.byteLength>=r);i<0?t.push(n):(i>0||t.length<this.opts.poolSize)&&t.splice(i,0,n),t.length>this.opts.poolSize&&t.shift()}};function aS(){return[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]}function oS(e,t){let n=e%t;return n<0?t+n:n}var sS=new dh;function cS(e,t,n,r){sS.set(e,t,n);let i=sS.len();return{distance:r/i,normal:new dh(-e/i,-t/i,-n/i)}}function lS(e){return e-Math.fround(e)}var uS;function dS(e,t){let{size:n=1,startIndex:r=0}=t,i=t.endIndex===void 0?e.length:t.endIndex,a=(i-r)/n;uS=iS.allocate(uS,a,{type:Float32Array,size:n*2});let o=r,s=0;for(;o<i;){for(let t=0;t<n;t++){let r=e[o++];uS[s+t]=r,uS[s+t+n]=lS(r)}s+=n*2}return uS.subarray(0,a*n*2)}function fS(e){let t=null,n=!1;for(let r of e)r&&(t?(n||=(t=[[t[0][0],t[0][1]],[t[1][0],t[1][1]]],!0),t[0][0]=Math.min(t[0][0],r[0][0]),t[0][1]=Math.min(t[0][1],r[0][1]),t[1][0]=Math.max(t[1][0],r[1][0]),t[1][1]=Math.max(t[1][1],r[1][1])):t=r);return t}var pS=Math.PI/180,mS=aS(),hS=[0,0,0];function gS(e={}){let t=e.unitsPerWorldUnit??[1,1,1],n=e.unitsPerMeter??t;return{unitsPerWorldUnit:t,unitsPerMeter:n,unitsPerWorldUnit2:e.unitsPerWorldUnit2??[0,0,0],unitsPerMeter2:e.unitsPerMeter2??[0,0,0],metersPerUnit:[1/n[0],1/n[1],1/n[2]]}}function _S({width:e,height:t,orthographic:n,fovyRadians:r,focalDistance:a,padding:o,near:s,far:c}){let l=e/t,u=n?new P().orthographic({fovy:r,aspect:l,focalDistance:a,near:s,far:c}):new P().perspective({fovy:r,aspect:l,near:s,far:c});if(o){let{left:n=0,right:r=0,top:a=0,bottom:s=0}=o,c=i((n+e-r)/2,0,e)-e/2,l=i((a+t-s)/2,0,t)-t/2;u[8]-=c*2/e,u[9]+=l*2/t}return u}var vS=class e{get projectionSignature(){return this.resolution||null}getSubdivisionStep(e){if(!this.resolution||!this.crs||e.signature===this.crs.signature)return 0;switch(this.projectionMode){case I.WEB_MERCATOR:case I.WEB_MERCATOR_AUTO_OFFSET:if(e.coordinateFrame===`geographic`)return 0}let t=e.ellipsoid?.semiMajorAxis??sb.ellipsoid.semiMajorAxis,n=2*Math.PI*t/this.resolution;if(e.coordinateFrame===`geographic`)return n/(t*Math.PI/180);{let t=e.xUnit.metersPerUnit,r=e.yUnit.metersPerUnit;return L(typeof t==`number`&&t>0&&typeof r==`number`&&r>0),n/Math.max(t,r)}}getPreprojection(e){if(db(this.projectionMode,e,this.crs))return{preproject:null,unpreproject:null,packedCrs:e};let t=this.projectionMode===I.CUSTOM_GEOSPATIAL,n=e.signature===`WGS84`,r=e.converter.WGS84,i=t?this.crs.converter.WGS84:null;return{preproject:e=>{let t=n?e:r.to(e),a=i?i.from(i.normalize(t)):t;return[a[0],a[1],a[2]??0]},unpreproject:e=>{let t=i?i.to(e):e,a=n?t:r.from(t);return[a[0],a[1],a[2]??0]},packedCrs:t?this.crs:sb}}constructor(e={}){if(this._frustumPlanes={},this.resolution=e.resolution??0,!Number.isFinite(this.resolution)||this.resolution<0)throw Error(`resolution must be finite and non-negative`);this.crs=e.crs,e.targetToCommonMatrix&&(this.targetToCommonMatrix=new P(e.targetToCommonMatrix),this._commonToTargetMatrix=new P(this.targetToCommonMatrix).invert()),this._distanceScaleSampler=typeof e.distanceScales==`function`?e.distanceScales:void 0,this.id=e.id||this.constructor.displayName||`viewport`,this.x=e.x||0,this.y=e.y||0,this.width=e.width||1,this.height=e.height||1,this.zoom=e.zoom||0,this.padding=e.padding;let t=this.crs?[this.crs.xUnit,this.crs.yUnit,this.crs.zUnit].map(e=>e.metersPerUnit??1):void 0;this.distanceScales=gS({unitsPerWorldUnit:t,...this._distanceScaleSampler?this._distanceScaleSampler():e.distanceScales}),this.focalDistance=e.focalDistance||1,this.position=e.position||hS,this.modelMatrix=e.modelMatrix||null,this.isGeospatial=!!this.crs,this._initProps(e),this._initMatrices(e),this.equals=this.equals.bind(this),this.project=this.project.bind(this),this.unproject=this.unproject.bind(this),this.projectPosition=this.projectPosition.bind(this),this.unprojectPosition=this.unprojectPosition.bind(this),this.projectFlat=this.projectFlat.bind(this),this.unprojectFlat=this.unprojectFlat.bind(this)}get subViewports(){return null}get metersPerPixel(){return 1/this.distanceScales.unitsPerMeter[2]/this.scale}get projectionMode(){return I.IDENTITY}equals(t){return t instanceof e?this===t||t.width===this.width&&t.height===this.height&&t.scale===this.scale&&t.projectionMode===this.projectionMode&&t.resolution===this.resolution&&t.projectionSignature===this.projectionSignature&&t.crs?.signature===this.crs?.signature&&d(t.targetToCommonMatrix||mS,this.targetToCommonMatrix||mS)&&d(t.distanceScales.unitsPerMeter,this.distanceScales.unitsPerMeter)&&d(t.projectionMatrix,this.projectionMatrix)&&d(t.viewMatrix,this.viewMatrix):!1}project(e,{topLeft:t=!0}={}){let n=l6(this.projectPosition(e),this.pixelProjectionMatrix),[r,i]=n,a=t?i:this.height-i;return e.length===2?[r,a]:[r,a,n[2]]}unproject(e,{topLeft:t=!0,targetZ:n}={}){let[r,i,a]=e,o=t?i:this.height-i,s=this.targetToCommonMatrix?this.targetToCommonMatrix.transformAsPoint([0,0,n||0])[2]:n&&n*this.distanceScales.unitsPerWorldUnit[2],c=u6([r,o,a],this.pixelUnprojectionMatrix,s),[l,u,d]=this.unprojectPosition(c);return Number.isFinite(a)?[l,u,d]:Number.isFinite(n)?[l,u,n]:[l,u]}projectPosition(e,t={}){if(t.sourceCrs)return this._projectPositionFromCRS(e,t.sourceCrs);let n=this.distanceScales.unitsPerWorldUnit;if(this.crs){let t=this.crs.converter.WGS84.from(e);return this._projectTarget([t[0],t[1],t[2]||0])}let[r,i]=this.projectFlat(e);return[r,i,(e[2]||0)*n[2]]}unprojectPosition(e){let t=this.distanceScales.unitsPerWorldUnit;if(this.crs){let t=this.crs.converter.WGS84.to(this._unprojectCommon(e));return[t[0],t[1],t[2]||0]}let[n,r]=this.unprojectFlat(e);return[n,r,(e[2]||0)/t[2]]}projectFlat(e){if(!this.crs)return e;let t=this.crs.converter.WGS84.from(e),n=this._projectTarget([t[0],t[1],0]);return[n[0],n[1]]}unprojectFlat(e){if(!this.crs)return e;let t=this.crs.converter.WGS84.to(this._unprojectCommon([e[0],e[1],0]));return[t[0],t[1]]}getBounds(e={}){let t={targetZ:e.z||0},n=this.unproject([0,0],t),r=this.unproject([this.width,0],t),i=this.unproject([0,this.height],t),a=this.unproject([this.width,this.height],t);return[Math.min(n[0],r[0],i[0],a[0]),Math.min(n[1],r[1],i[1],a[1]),Math.max(n[0],r[0],i[0],a[0]),Math.max(n[1],r[1],i[1],a[1])]}getDistanceScales(e){if(!e)return this.distanceScales;if(this._distanceScaleSampler)return gS(this._distanceScaleSampler(e));if(!this.crs)return this.distanceScales;let t=this.crs.getRenderingScale(e);if(!t)return this.distanceScales;let n=this.targetToCommonMatrix,r=t.map((e,t)=>{let r=t*4;return(n?Math.hypot(n[r],n[r+1],n[r+2]):this.distanceScales.unitsPerWorldUnit[t])/e});return gS({...this.distanceScales,unitsPerMeter:r})}containsPixel({x:e,y:t,width:n=1,height:r=1}){return e<this.x+this.width&&this.x<e+n&&t<this.y+this.height&&this.y<t+r}getFrustumPlanes(){var e;return this._frustumPlanes.near||Object.assign(this._frustumPlanes,(e=this.viewProjectionMatrix,{left:cS(e[3]+e[0],e[7]+e[4],e[11]+e[8],e[15]+e[12]),right:cS(e[3]-e[0],e[7]-e[4],e[11]-e[8],e[15]-e[12]),bottom:cS(e[3]+e[1],e[7]+e[5],e[11]+e[9],e[15]+e[13]),top:cS(e[3]-e[1],e[7]-e[5],e[11]-e[9],e[15]-e[13]),near:cS(e[3]+e[2],e[7]+e[6],e[11]+e[10],e[15]+e[14]),far:cS(e[3]-e[2],e[7]-e[6],e[11]-e[10],e[15]-e[14])})),this._frustumPlanes}panByPosition(e,t,n){return null}_projectPositionFromCRS(e,t){let n=t.signature===sb.signature?e:t.converter.WGS84.to(e);return this.projectPosition(n)}_projectTarget(e){return this.targetToCommonMatrix?this.targetToCommonMatrix.transformAsPoint(e,[]):e.map((e,t)=>e*this.distanceScales.unitsPerWorldUnit[t])}_unprojectCommon(e){let t=[e[0],e[1],e[2]||0];return this._commonToTargetMatrix?this._commonToTargetMatrix.transformAsPoint(t,[]):t.map((e,t)=>e/this.distanceScales.unitsPerWorldUnit[t])}_initProps(e){this.crs&&!e.distanceScales&&(this.distanceScales=this.getDistanceScales(this.crs.converter.WGS84.from(this.position)));let t=2**this.zoom;this.scale=t;let{position:n,modelMatrix:r}=e,i=hS;n&&(i=r?new P(r).transformAsVector(n,[]):n),this.center=this._getCenter(e,i)}_getCenter(e,t){return this.projectPosition(t)}_initMatrices(e){var t;let{viewMatrix:n=mS,projectionMatrix:r=null,orthographic:i=!1,fovyRadians:a,fovy:o=75,near:s=.1,far:c=1e3,padding:l=null,focalDistance:u=1}=e;this.viewMatrixUncentered=n,this.viewMatrix=new P().multiplyRight(n).translate(new dh(this.center).negate()),this.projectionMatrix=r||_S({width:this.width,height:this.height,orthographic:i,fovyRadians:a||o*pS,focalDistance:u,padding:l,near:s,far:c});let d=aS();ph(d,d,this.projectionMatrix),ph(d,d,this.viewMatrix),this.viewProjectionMatrix=d,this.viewMatrixInverse=fh([],this.viewMatrix)||this.viewMatrix,this.cameraPosition=(t=this.viewMatrixInverse,[t[12],t[13],t[14]]);let f=aS(),p=aS();hh(f,f,[this.width/2,-this.height/2,1]),mh(f,f,[1,-1,0]),ph(p,f,this.viewProjectionMatrix),this.pixelProjectionMatrix=p,this.pixelUnprojectionMatrix=fh(aS(),this.pixelProjectionMatrix),this.pixelUnprojectionMatrix||M.warn(`Pixel project matrix not invertible`)()}};vS.displayName=`Viewport`;var yS=class e extends vS{constructor(t={}){let n=e._getViewportOptions(t);super(n),this.latitude=n.latitude??0,this.longitude=n.longitude??0,this.zoom=n.zoom??0,this.pitch=n.pitch??0,this.bearing=n.bearing??0,this.altitude=n.altitude??1.5,this.fovy=n.fovy??75,this.orthographic=n.orthographic??!1,this._subViewports=n.repeat?[]:null,Object.freeze(this)}static _getViewportOptions(e){let{latitude:t=0,longitude:n=0,zoom:r=0,pitch:a=0,bearing:o=0,nearZMultiplier:s=.1,farZMultiplier:c=1.01,minimumElevation:l=0,nearZ:u,farZ:d,orthographic:f=!1,projectionMatrix:p,worldOffset:m=0,position:h,padding:g}=e,{width:_,height:v,altitude:y=1.5}=e,b=2**r;_||=1,v||=1;let x,S=null;if(p)y=p[5]/2,x=s6(y);else{e.fovy?(x=e.fovy,y=c6(x)):x=s6(y);let n;if(g){let{top:e=0,bottom:t=0}=g;n=[0,i((e+v-t)/2,0,v)-v/2]}let r=h?.[2]||0,o=r-Math.min(0,Number.isFinite(l)?l:0,r);S=function(e){let{width:t,height:n,altitude:r,pitch:i=0,offset:a,center:o,scale:s,nearZMultiplier:c=1,farZMultiplier:l=1}=e,{fovy:u=s6(e6)}=e;r!==void 0&&(u=s6(r));let d=u*S3,f=i*S3,p=c6(u),m=p;o&&(m+=o[2]*s/Math.cos(f)/n);let h=d*(.5+(a?a[1]:0)/n),g=Math.sin(h)*m/Math.sin(_3(Math.PI/2-f-h,.01,Math.PI-.01)),_=Math.sin(f)*g+m,v=m*10,y=Math.min(_*l,v);return{fov:d,aspect:t/n,focalDistance:p,near:c,far:y}}({width:_,height:v,scale:b,center:o&&Number.isFinite(t)?[0,0,o*i6(t)]:void 0,offset:n,pitch:a,fovy:x,nearZMultiplier:s,farZMultiplier:c}),Number.isFinite(u)&&(S.near=u),Number.isFinite(d)&&(S.far=d)}let C=function(e){let{height:t,pitch:n,bearing:r,altitude:i,scale:a,center:o}=e,s=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1];mh(s,s,[0,0,-i]),gh(s,s,-n*S3),_h(s,s,r*S3);let c=a/t;return hh(s,s,[c,c,c]),o&&mh(s,s,function(e,t){return e[0]=-t[0],e[1]=-t[1],e[2]=-t[2],e}([],o)),s}({height:v,pitch:a,bearing:o,scale:b,altitude:y});m&&(C=new P().translate([512*m,0,0]).multiplyLeft(C));let w=Number.isFinite(n)&&Number.isFinite(t);return{...e,crs:w?ab:void 0,distanceScales:w?nb(n,t):void 0,width:_,height:v,viewMatrix:C,longitude:n,latitude:t,zoom:r,...S,fovy:x,focalDistance:y,altitude:y,orthographic:f}}_getCenter(e,t){return this.crs?new dh(t).scale(this.distanceScales.unitsPerMeter).add(this.projectPosition([e.longitude??0,e.latitude??0,0])):super._getCenter(e,t)}get projectionMode(){return this.crs?this.zoom<12?I.WEB_MERCATOR:I.WEB_MERCATOR_AUTO_OFFSET:I.IDENTITY}projectFlat(e){if(!this.crs)return e;let t=n6(e);return t[1]=i(t[1],-318,830),t}unprojectFlat(e){return this.crs?r6(e):e}getDistanceScales(e){return e&&this.crs?nb(e[0],e[1],!0):this.distanceScales}get subViewports(){if(this._subViewports&&!this._subViewports.length){let t=this.getBounds(),n=Math.floor((t[0]+180)/360),r=Math.ceil((t[2]-180)/360);for(let t=n;t<=r;t++){let n=t?new e({...this,worldOffset:t}):this;this._subViewports.push(n)}}return this._subViewports}projectPosition(e,t={}){if(t.sourceCrs)return this._projectPositionFromCRS(e,t.sourceCrs);let[n,r]=this.projectFlat(e);return[n,r,(e[2]||0)*i6(e[1])]}unprojectPosition(e){let[t,n]=this.unprojectFlat(e);return[t,n,(e[2]||0)/i6(n)]}addMetersToLngLat(e,t){return o6(e,t)}panByPosition(e,t,n){let r=u6(t,this.pixelUnprojectionMatrix),i=eh([],this.projectFlat(e),function(e,t){return e[0]=-t[0],e[1]=-t[1],e}([],r)),a=eh([],this.center,i),[o,s]=this.unprojectFlat(a);return{longitude:o,latitude:s}}panByPosition3D(e,t){let n=e[2]||0,r=rh([],e,this.unproject(t,{targetZ:n}));return{longitude:this.longitude+r[0],latitude:this.latitude+r[1]}}getBounds(e={}){let t=p6(this,e.z||0);return[Math.min(t[0][0],t[1][0],t[2][0],t[3][0]),Math.min(t[0][1],t[1][1],t[2][1],t[3][1]),Math.max(t[0][0],t[1][0],t[2][0],t[3][0]),Math.max(t[0][1],t[1][1],t[2][1],t[3][1])]}fitBounds(t,n={}){let{width:r,height:i}=this,{longitude:a,latitude:o,zoom:s}=function(e){let{width:t,height:n,bounds:r,minExtent:i=0,maxZoom:a=24,offset:o=[0,0]}=e,[[s,c],[l,u]]=r,d=d6(e.padding),f=n6([s,_3(u,-E3,E3)]),p=n6([l,_3(c,-E3,E3)]),m=[Math.max(Math.abs(p[0]-f[0]),i),Math.max(Math.abs(p[1]-f[1]),i)],h=[t-d.left-d.right-Math.abs(o[0])*2,n-d.top-d.bottom-Math.abs(o[1])*2];y3(h[0]>0&&h[1]>0);let g=h[0]/m[0],_=h[1]/m[1],v=Math.min(a,v3(Math.abs(Math.min(g,_))));y3(Number.isFinite(v));let y=2**v,b=(d.left-d.right)/2+o[0],x=(d.top-d.bottom)/2+o[1],S=r6([(p[0]+f[0])/2-b/y,(p[1]+f[1])/2+x/y]);return{longitude:S[0],latitude:S[1],zoom:v}}({width:r,height:i,bounds:t,...n});return new e({width:r,height:i,longitude:a,latitude:o,zoom:s})}};yS.displayName=`WebMercatorViewport`;function bS(e,t,n=!1){let r=t.projectPosition(e);if(n&&t instanceof yS){let[n,i,a=0]=e;r[2]=a*t.getDistanceScales([n,i]).unitsPerMeter[2]}return r}function xS(e,{sourceCrs:t,viewport:n,modelMatrix:r,coordinateOrigin:i,coordinateSystem:a,offsetMode:o=!1}){let[s,c,l=0]=e;switch(r&&([s,c,l]=Ch([],[s,c,l,1],r)),a){case`meter-offsets`:if(n.projectionMode===I.CUSTOM_GEOSPATIAL){let e=n.projectPosition(i),t=n.crs.converter.WGS84.from(i),{unitsPerMeter:r}=n.getDistanceScales(t);return[e[0]+s*r[0],e[1]+c*r[1],e[2]+l*r[2]]}return bS(o6(i,[s,c,l]),n,o);case`cartesian`:break;default:if(t){let e=[s+i[0],c+i[1],l+(i[2]||0)],{preproject:r}=n.getPreprojection(t),a=r?r(e):e;return n.projectionMode===I.CUSTOM_GEOSPATIAL?a.map((e,t)=>e*n.distanceScales.unitsPerWorldUnit[t]):bS(a,n,o)}}if(n.projectionMode===I.CUSTOM_GEOSPATIAL){let e=n.distanceScales.unitsPerWorldUnit;return[(s+i[0])*e[0],(c+i[1])*e[1],(l+i[2])*e[2]]}return n.isGeospatial?[s+i[0],c+i[1],l+i[2]]:n.projectPosition([s,c,l])}var SS=[255,255,255],CS=class{constructor(e,t={id:`pass`}){let{id:n}=t;this.id=n,this.device=e,this.props={...t}}setProps(e){Object.assign(this.props,e)}render(e){}cleanup(){}},wS={depthWriteEnabled:!0,depthCompare:`less-equal`},TS=class extends CS{constructor(){super(...arguments),this._lastRenderIndex=-1,this._activatedLayers=new Set}render(e){this._render(e)}cleanup(){this._viewportClear?.destroy(),this._viewportClear=void 0}_render(e){if(this.device.type===`webgl`&&e.colorMask!==void 0){let t=e.colorMask;return this.device.withParametersWebGL({colorMask:[!!(t&1),!!(t&2),!!(t&4),!!(t&8)]},()=>this._renderLayers(e))}return this._renderLayers(e)}_renderLayers(e){this._activatedLayers.clear();let{canvasContext:t=this.device.canvasContext}=e,n=e.framebuffer??t.getCurrentFramebuffer();if(!n)return[];let[r,i]=t.getDrawingBufferSize(),a=e.clearCanvas??!0,o=e.clearColor??(a?[0,0,0,0]:!1),s=a?1:!1,c=a?0:!1,l={viewport:[0,0,r,i]};e.scissorRect&&(l.scissorRect=e.scissorRect);let{shaderModuleProps:u,viewports:d,views:f,onViewportActive:p,clearStack:m=!0}=e,h=e.pass||`unknown`;m&&(this._lastRenderIndex=-1);let g=[];if(!d.length)return this.device.beginRenderPass({framebuffer:n,parameters:l,clearColor:o,clearDepth:s,clearStencil:c}).end(),this.device.submit(),g;try{for(let r of d){p?.(r);let i=this._getDrawLayerParams(r,e),a=f&&f[r.id],d=r.subViewports||[r],m=[d];for(let r of m){let f=this.device.beginRenderPass({framebuffer:n,parameters:l,clearColor:o,clearDepth:s,clearStencil:c});try{for(let o of r){let r=this._drawLayersInViewport(f,{framebuffer:n,canvasContext:t,shaderModuleProps:u,viewport:o,view:o===d[0]?a:void 0,pass:h,layers:e.layers,isPicking:e.isPicking,normalizedColors:e.normalizedColors,colorMask:e.colorMask},i);g.push(r)}}finally{f.end()}c=s=o=!1}}return g}finally{this.device.submit()}}_drawIntoPass(e,t,n){let{layers:r,shaderModuleProps:i={},canvasContext:a=this.device.canvasContext,framebuffer:o}=n;this._activatedLayers.clear(),this._lastRenderIndex=-1,n.onViewportActive?.(t);let s=this._getDrawLayerParams(t,n);this._drawLayersInViewport(e,{layers:r,shaderModuleProps:i,canvasContext:a,framebuffer:o,viewport:t,pass:n.pass||`unknown`,normalizedColors:n.normalizedColors},s,o?[0,0,o.width,o.height]:void 0)}_getDrawLayerParams(e,{layers:t,pass:n,isPicking:r=!1,layerFilter:i,onLayerEligible:a,cullRect:o,views:s,effects:c,canvasContext:l=this.device.canvasContext,colorMask:u,shaderModuleProps:d},f=!1){let p=[],m=ES(this._lastRenderIndex+1),h={layer:t[0],viewport:e,isPicking:r,renderPass:n,cullRect:o},g={};for(let o=0;o<t.length;o++){let _=t[o],v=this._shouldDrawLayer(_,h,i,g),y={shouldDrawLayer:v};v&&!f&&(y.shouldDrawLayer=!0,a&&n===`screen`&&!r&&_.isDrawable&&a(_,e),y.layerRenderIndex=m(_,v),y.shaderModuleProps=this._getShaderModuleProps(_,c,n,l,d),y.layerParameters={...r&&wS,..._.context.deck?.props.parameters,...s?.[e.id]?.props.parameters,...this.getLayerParameters(_,o,e)},y.renderPassParameters=this.getLayerRenderPassParameters(_,e),u!==void 0&&(y.layerParameters.colorMask=u)),p[o]=y}return p}_drawLayersInViewport(e,{layers:t,shaderModuleProps:n,pass:r,framebuffer:i,canvasContext:a,viewport:o,view:s,isPicking:c,normalizedColors:l=!1,colorMask:u},d,f){let p=f??eC(this.device,{canvasContext:a,shaderModuleProps:n,framebuffer:i,viewport:o});if(s){let{clear:e,clearColor:t,clearDepth:n,clearStencil:r}=s.props;if(e){let e=[0,0,0,0],a=1,o=0;Array.isArray(t)&&!c?e=cg([t[0],t[1],t[2],t[3]??(l?1:255)],!l):t===!1&&(e=!1),n!==void 0&&(a=n),r!==void 0&&(o=r),this.device.beginRenderPass({framebuffer:i,parameters:{viewport:p,scissorRect:p},clearColor:e,clearDepth:a,clearStencil:o}).end()}}let m={totalCount:t.length,visibleCount:0,compositeCount:0,pickableCount:0};e.setParameters({viewport:p});for(let n=0;n<t.length;n++){let i=t[n],a=d[n],{shouldDrawLayer:s}=a;if(s&&i.props.pickable&&m.pickableCount++,i.isComposite&&m.compositeCount++,i.isDrawable&&a.shouldDrawLayer){let{layerRenderIndex:t,shaderModuleProps:n,layerParameters:s,renderPassParameters:c}=a;m.visibleCount++,this._lastRenderIndex=Math.max(this._lastRenderIndex,t),n.project&&(n.project.viewport=o),i.context.renderPass=e;try{i._drawLayer({renderPass:e,shaderModuleProps:n,uniforms:{layerIndex:t},parameters:s,pipelineParameters:s,renderPassParameters:c})}catch(e){i.raiseError(e,`drawing ${i} to ${r}`)}}}return m}shouldDrawLayer(e){return!0}getShaderModuleProps(e,t,n){return null}getLayerParameters(e,t,n){return e.props.parameters}getLayerRenderPassParameters(e,t){}_shouldDrawLayer(e,t,n,r){if(!e.internalState||!e.isCoordinateSystemLoaded||!(e.props.visible&&this.shouldDrawLayer(e)))return!1;t.layer=e;let i=e.parent;for(;i;){if(!i.isCoordinateSystemLoaded||!i.props.visible||!i.filterSubLayer(t))return!1;t.layer=i,i=i.parent}if(n){let e=t.layer.id;if(e in r||(r[e]=n(t)),!r[e])return!1}return!t.isPicking&&!this._activatedLayers.has(e)&&(this._activatedLayers.add(e),e.activateViewport(t.viewport)),!0}_getShaderModuleProps(e,t,n,r,i){let a=r.cssToDeviceRatio(),o=e.internalState?.propsInTransition||e.props,s={layer:o,picking:{isActive:!1},project:{viewport:e.context.viewport,sizeScale:e.context.layerManager.projectionScaleResources.get(e.context.viewport),devicePixelRatio:a,modelMatrix:o.modelMatrix,coordinateSystem:o.coordinateSystem,sourceCrs:e.internalState.sourceCrs,coordinateOrigin:o.coordinateOrigin,autoWrapLongitude:e.wrapLongitude}};if(t)for(let r of t)tC(s,r.getShaderModuleProps?.(e,s,n));for(let t of e.context.defaultShaderModules)t.name in s||(s[t.name]={});return tC(s,this.getShaderModuleProps(e,t,s),i)}};function ES(e=0,t={}){let n={},r=(i,a)=>{let o=i.props._offset,s=i.id,c=i.parent&&i.parent.id,l;if(c&&!(c in t)&&r(i.parent,!1),c in n){let e=n[c]=n[c]||ES(t[c],t);l=e(i,a),n[s]=e}else Number.isFinite(o)?(l=o+(t[c]||0),n[s]=null):l=e;return a&&l>=e&&(e=l+1),t[s]=l,l};return r}function eC(e,{canvasContext:t=e.canvasContext,shaderModuleProps:n,framebuffer:r,viewport:i}){let a=n?.project?.devicePixelRatio??t.cssToDeviceRatio(),[,o]=t.getDrawingBufferSize(),s=(r?r.height:o)-(i.y+i.height)*a;return[i.x*a,s,i.width*a,i.height*a]}function tC(e,...t){for(let n of t)if(n)for(let t in n)e[t]?Object.assign(e[t],n[t]):e[t]=n[t];return e}var nC=class extends TS{constructor(){super(...arguments),this.rasterParameters={},this.casterLayers=new Set}draw(e,t,n,r){this.rasterParameters=e.rasterParameters,this._drawIntoPass(e.renderPass,t,{...n,pass:`shadow`,framebuffer:e.framebuffer,effects:void 0,shaderModuleProps:{shadow:r,deckShadowMap:{caster:1,matrix:e.viewProjectionMatrix,...rC(t)}}})}resetCasterState(e){for(let t of this.casterLayers)t.setShaderModuleProps({shadow:e,deckShadowMap:{caster:0}});this.casterLayers.clear()}shouldDrawLayer(e){let t=e.props.shadowEnabled!==!1&&e.props.operation.includes(`draw`);return t&&this.casterLayers.add(e),t}getLayerParameters(e){return{...e.props.parameters,...this.rasterParameters,blend:!1,cullMode:`none`}}};function rC(e){return{commonOrigin:e?.center??[0,0,0],unitsPerMeter:e?.getDistanceScales().unitsPerMeter[2]??1}}var iC=`
layout(std140) uniform deckShadowMapUniforms {
  highp int caster;
  mat4 matrix;
  mat4 viewMatrix;
  vec4 color;
  vec3 commonOrigin;
  float unitsPerMeter;
} deckShadowMap;
`,aC={name:`deckShadowMap`,module:{name:`deckShadowMap`,source:null,vs:iC,fs:iC,dependencies:[S5,f_],uniformTypes:{caster:`i32`,matrix:`mat4x4<f32>`,viewMatrix:`mat4x4<f32>`,color:`vec4<f32>`,commonOrigin:`vec3<f32>`,unitsPerMeter:`f32`}},interStageVariables:{deckShadowMap_position:{type:`vec4<f32>`},deckShadowMap_normal:{type:`vec3<f32>`}},injections:{"wgsl:vs:DECKGL_FILTER_GL_POSITION":null,"glsl:vs:DECKGL_FILTER_GL_POSITION":`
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
`,"wgsl:fs:DECKGL_FILTER_COLOR":null,"glsl:fs:DECKGL_FILTER_COLOR":`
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
`}},oC={intensity:1},sC=[{intensity:1,direction:[-1,3,-1]},{intensity:.9,direction:[1,-8,-2.5]}],cC=[0,0,0,200/255],lC=4,uC=class{constructor(e={}){this.id=`lighting-effect`,this.shadowColor=cC,this.shadow=!1,this.directionalLights=[],this.pointLights=[],this.setProps(e)}get useInPicking(){return this.shadow}setup(e){this.context=e;let{device:t,deck:n}=e;this.shadow&&!this.shadowRenderer&&(this.shadowRenderer=new x7(t,{directionalLightCapacity:this._getCastingLights().length,spotLightCapacity:0,pointLightCapacity:0,spotMapSize:1,pointMapSize:1}),this.emptyShadowRenderer=new x7(t,{directionalMapSize:1,directionalLightCapacity:0,spotLightCapacity:0,pointLightCapacity:0,spotMapSize:1,pointMapSize:1}),this.emptyShadowProps=this.emptyShadowRenderer.render({camera:{viewMatrix:new P,projectionMatrix:new P,near:.1,far:1},drawShadowCasters:()=>{}}),this.casterPass=new nC(t),n._addDefaultShaderPlugin(aC))}setProps(e){this.ambientLight=void 0,this.directionalLights=[],this.pointLights=[];for(let t in e){let n=e[t];switch(n.type){case`ambient`:this.ambientLight=n;break;case`directional`:this.directionalLights.push(n);break;case`point`:this.pointLights.push(n)}}this._applyDefaultLights(),this.shadow=this.directionalLights.some(e=>e.castShadows),this.shadowFrame=void 0,this.context&&(this.shadow||this.cleanup(this.context),this.setup(this.context)),this.props=e}preRender(e){if(!this.shadow&&this.context&&this.directionalLights.some(e=>e.castShadows)){this.shadow=!0,this.setup(this.context);return}if(!this.shadow||e.isPicking||!this.shadowRenderer)return;this.shadowFrame=void 0;let t=e.viewports[0];if(!t)return;let n=function(e){let{viewMatrix:t,projectionMatrix:n}=e,{unitsPerMeter:r,commonOrigin:i}=rC(e),a=r*Math.hypot(t[8],t[9],t[10]),o=n[10],s=n[14],c=n[11]!==0,l=(c?s/(o-1):(s+1)/o)/a,u=(c?s/(o+1):(s-1)/o)/a;return l>0&&u>l&&Number.isFinite(u)?{viewMatrix:new P().scale(1/a).multiplyRight(t).translate(i).scale(r),projectionMatrix:new P(n).scale(a),near:l,far:u}:null}(t);if(!n)return;let{device:r}=this.shadowRenderer,i=this._getCastingLights();this.shadowRenderer.setProps({directionalLightCapacity:i.length});let a=2*t.getDistanceScales().metersPerUnit[2]/t.scale,o=i.map(e=>{let[n,r,i]=e.getProjectedDirection(t);return{direction:[-n,-r,-i],normalBias:a,farFadeFraction:0}}),s=this.shadowRenderer.render({camera:n,directionalLights:o,drawShadowCasters:n=>{this.casterPass.draw(n,t,e,this.emptyShadowProps),n.renderPass.end(),r.submit()}});this.casterPass.resetCasterState(this.emptyShadowProps),this.shadowFrame={shadow:s,camera:n,viewport:t}}getShaderModuleProps(e,t,n=`screen`){let r=this.shadow?this._getShadowModuleProps(n):{};if(n.startsWith(`picking`))return r;let i={enabled:!0,useByteColors:!1,lights:this._getLights(e)},a=e.props.material,o=a===!1||a===null?{unlit:!0}:a;return{...r,lighting:i,phongMaterial:o,gouraudMaterial:o}}cleanup(e){this.shadowRenderer&&(this.shadowRenderer.destroy(),this.emptyShadowRenderer?.destroy(),e.deck._removeDefaultShaderPlugin(aC)),this.shadowRenderer=void 0,this.emptyShadowRenderer=void 0,this.emptyShadowProps=void 0,this.casterPass=void 0,this.shadowFrame=void 0}_getShadowModuleProps(e){let t=e===`screen`||e.startsWith(`terrain-cover-`)&&!e.startsWith(`terrain-cover-picking-`)?this.shadowFrame:void 0;return{shadow:t?.shadow??this.emptyShadowProps,deckShadowMap:{caster:0,viewMatrix:t?.camera.viewMatrix,color:this.shadowColor,...rC(t?.viewport)}}}_getCastingLights(){let e=this.directionalLights.filter(e=>e.castShadows);return e.length>lC&&(M.warn(`LightingEffect: only ${lC} lights can cast shadows`)(),e.length=lC),e}_applyDefaultLights(){let{ambientLight:e,pointLights:t,directionalLights:n}=this;!e&&t.length===0&&n.length===0&&(this.ambientLight=new T9(oC),this.directionalLights.push(new rS(sC[0]),new rS(sC[1])))}_getLights(e){let t=[];this.ambientLight&&t.push(this.ambientLight);for(let n of this.pointLights)t.push(n.getProjectedLight({layer:e}));for(let n of this.directionalLights)t.push(n.getProjectedLight({layer:e}));let n=e.context?.normalizedColors;return t.map(e=>({...e,color:n&&Array.isArray(e.color)&&e.color!==S9&&e.color!==E9&&e.color!==SS?e.color:sg(e.color)}))}},dC=class{constructor(e,t={}){this.id=`${e.name}-pass`,this.props=t,this.definition=e}setup({device:e}){this.renderer=new s3(e,{effects:[this.definition]})}setProps(e){this.props=e}preRender(){}postRender({inputBuffer:e,swapBuffer:t,framebuffer:n,clearCanvas:r,depthTexture:i,viewports:a}){let o=this.renderer,{device:s}=o,c=e.colorAttachments[0].texture,l=s.commandEncoder;o.resize([e.width,e.height]);let u=this.props,d=i&&!u.bindings?.depthTexture,f=d?{...u.bindings,depthTexture:i}:u.bindings,p=d&&a?.length===1?function(e,t,n){let r=t.projectionMatrix;if(r[11]!==-1||t.subViewports?.some(({projectionMatrix:e})=>[10,11,14].some(t=>e[t]!==r[t])))return n;let i=r[14]/(r[10]-1),a=r[14]/(r[10]+1);if(!(i>0&&a>i&&Number.isFinite(a)))return n;let o={...n};for(let t of[...e.initialPasses?.fragment??[],...e.passes]){let e=t.kind===`fullscreen`?t.shaderPass:t.module;e.uniformTypes?.nearPlane&&e.uniformTypes?.farPlane&&e.bindingLayout?.some(e=>e.name===`depthTexture`)&&(o[e.name]={nearPlane:i,farPlane:a,...n?.[e.name]})}return o}(this.definition,a[0],u.uniforms):u.uniforms,m=()=>o.render({sourceTexture:c,commandEncoder:l,bindings:f,uniforms:p,resetHistory:u.resetHistory}),h=s.type===`webgl`?s.withParametersWebGL({blend:!1},m):m();if(!h)return e;this.outputModel??=new T2(s,{id:`${this.id}-output`,backgroundTexture:h,flipY:!1,parameters:{depthWriteEnabled:!1,depthCompare:`always`,blend:!0,blendColorOperation:`add`,blendColorSrcFactor:`one`,blendColorDstFactor:`one-minus-src-alpha`,blendAlphaOperation:`add`,blendAlphaSrcFactor:`one`,blendAlphaDstFactor:`one-minus-src-alpha`}}),this.outputModel.setProps({backgroundTexture:h}),this.outputModel.predraw(l);let g=n===void 0?t:n,_=l.beginRenderPass({framebuffer:g,parameters:{viewport:[0,0,e.width,e.height]},clearColor:n===void 0||r?[0,0,0,0]:!1,clearDepth:1,clearStencil:!1});try{this.outputModel.draw(_)}finally{_.end()}return g}cleanup(){this.outputModel?.destroy(),this.outputModel=void 0,this.renderer?.destroy(),this.renderer=void 0}},fC={blendColorOperation:`add`,blendColorSrcFactor:`one`,blendColorDstFactor:`zero`,blendAlphaOperation:`add`,blendAlphaSrcFactor:`constant`,blendAlphaDstFactor:`zero`},pC=class extends TS{constructor(){super(...arguments),this._colorEncoderState=null}render(e){return`pickingFBO`in e?this._drawPickingBuffer(e):{decodePickingColor:null,stats:super._render(e)}}_drawPickingBuffer({layers:e,layerFilter:t,views:n,viewports:r,onViewportActive:i,pickingFBO:a,deviceRect:{x:o,y:s,width:c,height:l},cullRect:u,effects:d,pass:f=`picking`,pickZ:p,canvasContext:m,shaderModuleProps:h,clearColor:g}){this.pickZ=p;let _=this._resetColorEncoder(p),v=[o,s,c,l],y=super._render({framebuffer:a,layers:e,layerFilter:t,views:n,viewports:r,onViewportActive:i,cullRect:u,effects:d?.filter(e=>e.useInPicking),pass:f,canvasContext:m,isPicking:!0,shaderModuleProps:h,clearColor:g??[0,0,0,0],colorMask:15,scissorRect:v});return this._colorEncoderState=null,{decodePickingColor:_&&mC.bind(null,_),stats:y}}shouldDrawLayer(e){let{pickable:t,operation:n}=e.props;return t&&n.includes(`draw`)||n.includes(`terrain`)}getShaderModuleProps(e,t,n){return{picking:{isActive:1,isAttribute:this.pickZ,disabledPickingIndices:e.internalState?.disabledPickingIndices},lighting:{enabled:!1}}}getLayerParameters(e,t,n){let r={...e.props.parameters},{pickable:i,operation:a}=e.props;return this._colorEncoderState?i&&a.includes(`draw`)?(Object.assign(r,fC),r.blend=!0,a.includes(`terrain`)&&e.state?._hasPickingCover&&(r.blendAlphaSrcFactor=`one`)):a.includes(`terrain`)&&(e.state?._hasPickingCover?r.blend=!1:Object.assign(r,fC,{blend:!0,blendAlphaSrcFactor:`zero`})):r.blend=!1,r}getLayerRenderPassParameters(e,t){let{pickable:n,operation:r}=e.props;if(this._colorEncoderState&&n&&r.includes(`draw`))return{blendConstant:function(e,t,n){let{byLayer:r,byAlpha:i}=e,a,o=r.get(t);return o?(o.viewports.push(n),a=o.a):(a=r.size+1)<=255?(o={a,layer:t,viewports:[n]},r.set(t,o),i[a]=o):(M.warn(`Too many pickable layers, only picking the first 255`)(),a=0),[0,0,0,a/255]}(this._colorEncoderState,e,t)}}_resetColorEncoder(e){return this._colorEncoderState=e?null:{byLayer:new Map,byAlpha:[]},this._colorEncoderState}};function mC(e,t){let n=e.byAlpha[t[3]];return n&&{pickedLayer:n.layer,pickedViewports:n.viewports,pickedObjectIndex:n.layer.decodePickingColor(t)}}var hC={NO_STATE:`Awaiting state`,MATCHED:`Matched. State transferred from previous layer`,INITIALIZED:`Initialized`,AWAITING_GC:`Discarded. Awaiting garbage collection`,AWAITING_FINALIZATION:`No longer matched. Awaiting garbage collection`,FINALIZED:`Finalized! Awaiting garbage collection`},gC=Symbol.for(`component`),_C=Symbol.for(`propTypes`),vC=Symbol.for(`deprecatedProps`),yC=Symbol.for(`asyncPropDefaults`),bC=Symbol.for(`asyncPropOriginal`),xC=Symbol.for(`asyncPropResolved`),SC=Symbol(`accessorQueries`),CC=Symbol(`rowAccessorColumns`);function wC(e,t=()=>!0){return Array.isArray(e)?TC(e,t,[]):t(e)?[e]:[]}function TC(e,t,n){let r=-1;for(;++r<e.length;){let i=e[r];Array.isArray(i)?TC(i,t,n):t(i)&&n.push(i)}return n}function EC({target:e,source:t,start:n=0,count:r=1}){let i=t.length,a=r*i,o=0;for(let r=n;o<i;o++)e[r++]=t[o];for(;o<a;)o<a-o?(e.copyWithin(n+o,n,n+o),o*=2):(e.copyWithin(n+o,n,n+a-o),o=a);return e}var ew=class{constructor(e,t,n){this._loadCount=0,this._subscribers=new Set,this.id=e,this.context=n,this.setData(t)}subscribe(e){this._subscribers.add(e)}unsubscribe(e){this._subscribers.delete(e)}inUse(){return this._subscribers.size>0}delete(){}getData(){return this.isLoaded?this._error?Promise.reject(this._error):this._content:this._loader.then(()=>this.getData())}setData(e,t){if(e===this._data&&!t)return;this._data=e;let n=++this._loadCount,r=e;typeof e==`string`&&(r=gl(e)),r instanceof Promise?(this.isLoaded=!1,this._loader=r.then(e=>{this._loadCount===n&&(this.isLoaded=!0,this._error=void 0,this._content=e)}).catch(e=>{this._loadCount===n&&(this.isLoaded=!0,this._error=e||!0)})):(this.isLoaded=!0,this._error=void 0,this._content=e);for(let e of this._subscribers)e.onChange(this.getData())}},tw=class{constructor(e){this.protocol=e.protocol||`resource://`,this._context={device:e.device,resourceManager:this},this._resources={},this._consumers={},this._pruneRequest=null}contains(e){return e.startsWith(this.protocol)?!0:e in this._resources}add({resourceId:e,data:t,forceUpdate:n=!1,persistent:r=!0}){let i=this._resources[e];i?i.setData(t,n):(i=new ew(e,t,this._context),this._resources[e]=i),i.persistent=r}remove(e){let t=this._resources[e];t&&(t.delete(),delete this._resources[e])}unsubscribe({consumerId:e,requestId:t}){let n=this._consumers[e];if(n){for(let e of t===void 0?Object.keys(n):[t]){let t=n[e];t&&(this._resources[t.resourceId]?.unsubscribe(t),delete n[e])}Object.keys(n).length||delete this._consumers[e],this.prune()}}subscribe({resourceId:e,onChange:t,consumerId:n,requestId:r=`default`}){let{_resources:i,protocol:a}=this;e.startsWith(a)&&(e=e.replace(a,``),i[e]||this.add({resourceId:e,data:null,persistent:!1}));let o=i[e];if(this._track(n,r,o,t),o)return o.getData()}prune(){this._pruneRequest||=setTimeout(()=>this._prune(),0)}finalize(){for(let e in this._resources)this._resources[e].delete()}_track(e,t,n,r){let i=this._consumers,a=i[e]=i[e]||{},o=a[t],s=o&&o.resourceId&&this._resources[o.resourceId];s&&(s.unsubscribe(o),this.prune()),n&&(o?(o.onChange=r,o.resourceId=n.id):o={onChange:r,resourceId:n.id},a[t]=o,n.subscribe(o))}_prune(){this._pruneRequest=null;for(let e of Object.keys(this._resources)){let t=this._resources[e];!t.persistent&&!t.inUse()&&(t.delete(),delete this._resources[e])}}},nw=class{constructor(e){this.resources=new Map,this.device=e}get(e){if(e.projectionMode!==I.CUSTOM_GEOSPATIAL)return;let t=this.resources.get(e.id);if(t?.signature===e.sizeScaleSignature)return t.resource;let n=performance.now(),r=e.getSizeScaleData(),i=performance.now(),a=this.create(r,64),o=performance.now();return M.log(3,`Size scale sampler [${e.id}] 64×64: generation ${(i-n).toFixed(2)} ms, texture creation/upload submission ${(o-i).toFixed(2)} ms, total ${(o-n).toFixed(2)} ms`)(),t?.resource.destroy(),this.resources.set(e.id,{signature:e.sizeScaleSignature,resource:a}),a}delete(e){this.resources.get(e)?.resource.destroy(),this.resources.delete(e)}destroy(){for(let{resource:e}of this.resources.values())e.destroy();this.resources.clear()}create(e,t){return this.device.createTexture({id:`project-size-scale`,width:t,height:t,format:`rgba32uint`,data:new Uint32Array(e.buffer,e.byteOffset,e.length),sampler:{minFilter:`nearest`,magFilter:`nearest`,addressModeU:`clamp-to-edge`,addressModeV:`clamp-to-edge`}})}},rw=`layerManager.setLayers`,iw=`layerManager.activateViewport`,aw=class{constructor(e,t){this._coordinateSystems=new Map,this._lastRenderedLayers=[],this._viewports=new Map,this._layerFilter=null,this._needsRedraw=!1,this._mousePositionListeners=new Set,this._needsUpdate=!1,this._nextLayers=null,this._debug=!1,this._defaultShaderModulesChanged=!1,this.activateViewport=e=>{N(iw,this,e);let t=!this.context.viewport;if(this.context.viewport=e||null,e&&t){for(let t of this.layers){let n=t.internalState;n&&this.isViewportReady(t)&&(n.viewport=e,t.setChangeFlags({viewportChanged:!0}))}this.setNeedsUpdate(`viewport available`)}};let{deck:n,stats:r,viewport:i,timeline:a}=t||{};this.layers=[],this.resourceManager=new tw({device:e,protocol:`deck://`}),this.projectionScaleResources=new nw(e),this.context={mousePosition:null,userData:{},layerManager:this,device:e,deck:n,shaderAssembler:(e?.info?.shadingLanguage||`glsl`)===`wgsl`?s7:o7,defaultShaderModules:[l3],defaultShaderPlugins:[],renderPass:void 0,stats:r||new le({id:`deck.gl`}),viewport:i||null,timeline:a||new l0,resourceManager:this.resourceManager,onError:void 0},Object.seal(this)}finalize(){this.projectionScaleResources.destroy(),this.resourceManager.finalize();for(let e of this.layers)this._finalizeLayer(e);this._coordinateSystems.clear()}needsRedraw(e={clearRedrawFlags:!1}){let t=this._needsRedraw;e.clearRedrawFlags&&(this._needsRedraw=!1);for(let n of this.layers){let r=n.getNeedsRedraw(e);t||=r}return t}needsUpdate(){return this._nextLayers&&this._nextLayers!==this._lastRenderedLayers?`layers changed`:this._defaultShaderModulesChanged?`shader modules changed`:this._needsUpdate}setMousePosition(e){this.context.mousePosition=e;for(let e of this._mousePositionListeners)e()}addMousePositionListener(e){this._mousePositionListeners.add(e)}removeMousePositionListener(e){this._mousePositionListeners.delete(e)}setNeedsRedraw(e){this._needsRedraw=this._needsRedraw||e}setNeedsUpdate(e){this._needsUpdate=this._needsUpdate||e}getLayers({layerIds:e}={}){return e?this.layers.filter(t=>e.find(e=>t.id.indexOf(e)===0)):this.layers}setProps(e){if(`layerFilter`in e&&e.layerFilter!==this._layerFilter&&(this._layerFilter=e.layerFilter,this.setNeedsUpdate(`layerFilter changed`)),`normalizedColors`in e&&e.normalizedColors!==this.context.normalizedColors){this.context.normalizedColors=e.normalizedColors;for(let e of this.layers)e.setNeedsUpdate();this.setNeedsUpdate(`normalizedColors changed`)}`sqlParser`in e&&e.sqlParser!==this.context.sqlParser&&(this.context.sqlParser=e.sqlParser,this.setNeedsUpdate(`SQL parser changed`)),`sqlFunctions`in e&&e.sqlFunctions!==this.context.sqlFunctions&&(this.context.sqlFunctions=e.sqlFunctions,this.setNeedsUpdate(`SQL functions changed`)),`debug`in e&&(this._debug=e.debug),`userData`in e&&(this.context.userData=e.userData),`layers`in e&&(this._nextLayers=e.layers),`onError`in e&&(this.context.onError=e.onError)}setLayers(e,t){if(N(rw,this,t,e),!this.context.viewport){this._nextLayers=e,this.setNeedsUpdate(t||`viewport pending`);return}this._nextLayers=null,this._lastRenderedLayers=e;let n=wC(e,Boolean);for(let e of n)e.context=this.context;this._updateLayers(this.layers,n)}updateLayers(){if(!this.context.viewport)return;let e=this.needsUpdate();e&&(this.setNeedsRedraw(`updating layers: ${e}`),this.setLayers(this._nextLayers||this._lastRenderedLayers,e)),this._nextLayers=null}getViewports(){return this.context.deck?.getViewports()||(this.context.viewport?[this.context.viewport]:[])}setViewports(e,t){this._viewports=new Map(t.map(e=>[e.id,null]));for(let t of e)this._viewports.set(t.id,t);this.context.viewport=e[0]||null;for(let e of this.layers){let t=e.internalState;if(!t?.viewport)continue;let n=this._viewports.get(t.viewport.id);n!==null&&n!==t.viewport&&(t.viewport=n,e.setChangeFlags({viewportChanged:!0}))}this.setNeedsUpdate(`viewports changed`)}isViewportReady(e){let t=e.internalState?.viewport;return!t||this._viewports.get(t.id)!==null}addDefaultShaderModule(e){let{defaultShaderModules:t}=this.context;t.find(t=>t.name===e.name)||(t.push(e),this._defaultShaderModulesChanged=!0)}removeDefaultShaderModule(e){let{defaultShaderModules:t}=this.context,n=t.findIndex(t=>t.name===e.name);n>=0&&(t.splice(n,1),this._defaultShaderModulesChanged=!0)}addDefaultShaderPlugin(e){this.context.defaultShaderPlugins.some(t=>t.name===e.name)||(this.context.defaultShaderPlugins.push(e),e.module&&this.addDefaultShaderModule(e.module),this._defaultShaderModulesChanged=!0)}removeDefaultShaderPlugin(e){let t=this.context.defaultShaderPlugins.findIndex(t=>t.name===e.name);t>=0&&(this.context.defaultShaderPlugins.splice(t,1),e.module&&this.removeDefaultShaderModule(e.module),this._defaultShaderModulesChanged=!0)}_handleError(e,t,n){n.raiseError(t,`${e} of ${n}`)}_updateLayers(e,t){let n={};for(let t of e)n[t.id]?M.warn(`Multiple old layers with same id ${t.id}`)():n[t.id]=t;if(this._defaultShaderModulesChanged){for(let t of e)t.setNeedsUpdate(),t.setChangeFlags({extensionsChanged:!0});this._defaultShaderModulesChanged=!1}let r=[];this._updateSublayersRecursively(t,n,r),this._finalizeOldLayers(n);let i=!1;for(let e of r)if(e.hasUniformTransition()){i=`Uniform transition in ${e}`;break}this._needsUpdate=i,this.layers=r}_updateSublayersRecursively(e,t,n){for(let r of e){r.context=this.context;let e=t[r.id];e===null&&M.warn(`Multiple new layers with same id ${r.id}`)(),t[r.id]=null;let i=null;try{this._debug&&e!==r&&r.validateProps(),e?.internalState&&this._transferLayerState(e,r);let t=r.internalState?void 0:this._getInitialViewport(r);this.isViewportReady(r)&&this._resolveLayerCrs(r,t)&&(r.internalState?this._updateLayer(r):this._initializeLayer(r,t)),n.push(r),i=r.internalState&&r.isComposite?r.getSubLayers():null}catch(e){this._handleError(`matching`,e,r)}i&&this._updateSublayersRecursively(i,t,n)}}_getInitialViewport(e){let t=this._viewports.size?this._viewports.values():[this.context.viewport];for(let n of t)if(n&&(!this._layerFilter||this._layerFilter({layer:e.root,viewport:n,isPicking:!1,renderPass:`screen`})))return n}_resolveLayerCrs(e,t){let n=e.internalState?.viewport||t||this.context.viewport,r=(e.props.coordinateSystem??`default`)==="default"?n.isGeospatial?`WGS84`:`cartesian`:e.props.coordinateSystem,i=this._coordinateSystems.get(e.id);if(!i||!lb(i.coordinateSystem,r)){i={coordinateSystem:r,layer:e},this._coordinateSystems.set(e.id,i);let t=r===n.crs?.signature?n.crs:ub(r);if(t instanceof Promise){i.pending=t;let n=i;t.then(t=>{this._coordinateSystems.get(e.id)===n&&(n.sourceCrs=t,n.pending=void 0,this.setNeedsUpdate(`source CRS loaded`))},t=>{this._coordinateSystems.get(e.id)===n&&(n.error=t,n.pending=void 0,n.layer.raiseError(t,`loading coordinateSystem`))})}else i.sourceCrs=t}return i.coordinateSystem=r,i.layer=e,e._setSourceCrs(i.pending||i.error?void 0:i.sourceCrs),!i.pending&&!i.error}_finalizeOldLayers(e){for(let t in e){let n=e[t];n&&this._finalizeLayer(n)}}_initializeLayer(e,t){try{e._initialize(t),e.lifecycle=hC.INITIALIZED}catch(t){this._handleError(`initialization`,t,e)}}_transferLayerState(e,t){t._transferState(e),t.lifecycle=hC.MATCHED,t!==e&&(e.lifecycle=hC.AWAITING_GC)}_updateLayer(e){try{e._update()}catch(t){this._handleError(`update`,t,e)}}_finalizeLayer(e){if(this._coordinateSystems.delete(e.id),!e.internalState)e.lifecycle=hC.FINALIZED;else{this._needsRedraw=this._needsRedraw||`finalized ${e}`,e.lifecycle=hC.AWAITING_FINALIZATION;try{e._finalize(),e.lifecycle=hC.FINALIZED}catch(t){this._handleError(`finalization`,t,e)}}}};function ow(e,t,n){let r=new Map;for(let t of e)r.has(t.id)||r.set(t.id,t);let i=new Set,a=t.map(e=>{let t=i.has(e.id);return i.add(e.id),{item:e,previous:r.get(e.id),duplicate:t}});return n&&sw(a,n),{matches:a,removed:e.filter(e=>!i.has(e.id))}}function sw(e,t){for(let{item:n,duplicate:r}of e)r&&M.warn(`Multiple ${t} with same id ${n.id}`)()}var cw=class{constructor(e){this._inProgress=!1,this._handle=null,this.time=0,this.settings={duration:0},this._timeline=e}get inProgress(){return this._inProgress}start(e){this.cancel(),this.settings=e,this._inProgress=!0,this.settings.onStart?.(this)}end(){this._inProgress&&(this._timeline.removeChannel(this._handle),this._handle=null,this._inProgress=!1,this.settings.onEnd?.(this))}cancel(){this._inProgress&&=(this.settings.onInterrupt?.(this),this._timeline.removeChannel(this._handle),this._handle=null,!1)}update(){if(!this._inProgress)return!1;if(this._handle===null){let{_timeline:e,settings:t}=this;this._handle=e.addChannel({delay:e.getTime(),duration:t.duration})}return this.time=this._timeline.getTime(this._handle),this._onUpdate(),this.settings.onUpdate?.(this),this._timeline.isFinished(this._handle)&&this.end(),!0}_onUpdate(){}},lw=()=>{},uw={mode:`preserve`},dw={mode:`hard`},fw={BREAK:1,SNAP_TO_END:2,IGNORE:3},pw=e=>e,mw=fw.BREAK,hw=class{constructor(e){this._onTransitionUpdate=e=>{let{time:t,settings:n}=e;this.propsInTransition=this._getInterpolatedViewState(n,t/n.duration),this.onViewStateChange({viewState:this.propsInTransition,oldViewState:this.props})},this.getControllerState=e.getControllerState,this.propsInTransition=null,this.transition=new cw(e.timeline),this.onViewStateChange=e.onViewStateChange||lw,this.onStateChange=e.onStateChange||lw}finalize(){this.transition.cancel()}getViewportInTransition(){return this.propsInTransition}getTransitionTarget(){let{transition:e}=this;if(!e.inProgress)return null;let t=e.settings,{duration:n}=t;return{viewState:this._getInterpolatedViewState(t,1),remainingTime:Math.max(0,n-e.time)}}processViewStateChange(e){let t=!1,n=this.props;if(this.props=e,!n||this._shouldIgnoreViewportChange(n,e))return!1;if(this._isTransitionEnabled(e)){let r=n;if(this.transition.inProgress){let{interruption:e,endProps:t}=this.transition.settings;r={...n,...e===fw.SNAP_TO_END?t:this.propsInTransition||n}}this._triggerTransition(r,e),t=!0}else this.transition.cancel();return t}updateTransition(){this.transition.update()}_isTransitionEnabled(e){let{transitionDuration:t,transitionInterpolator:n}=e;return(t>0||t===`auto`)&&!!n}_isUpdateDueToCurrentTransition(e){return this.transition.inProgress&&this.propsInTransition?this.transition.settings.interpolator.arePropsEqual(e,this.propsInTransition):!1}_shouldIgnoreViewportChange(e,t){return this.transition.inProgress?this.transition.settings.interruption===fw.IGNORE||this._isUpdateDueToCurrentTransition(t):!this._isTransitionEnabled(t)||t.transitionInterpolator.arePropsEqual(e,t)}_triggerTransition(e,t){let n=this.getControllerState(e,uw),r=this.getControllerState(t,dw).shortestPathFrom(n),i=t.transitionInterpolator,a=i.getDuration?i.getDuration(e,t):t.transitionDuration;if(a===0)return;let o=i.initializeProps(e,r);this.propsInTransition={};let s={duration:a,easing:t.transitionEasing||pw,interpolator:i,interruption:t.transitionInterruption||mw,startProps:o.start,endProps:o.end,onStart:t.onTransitionStart,onUpdate:this._onTransitionUpdate,onInterrupt:this._onTransitionEnd(t.onTransitionInterrupt),onEnd:this._onTransitionEnd(t.onTransitionEnd)};this.transition.start(s),this.onStateChange({inTransition:!0}),this.updateTransition()}_onTransitionEnd(e){return t=>{this.propsInTransition=null,this.onStateChange({inTransition:!1,isZooming:!1,isPanning:!1,isRotating:!1}),e?.(t)}}_getInterpolatedViewState(e,t){let{interpolator:n,startProps:r,endProps:i,easing:a}=e,o=n.interpolateProps(r,i,a(t));return this.getControllerState({...this.props,...o},uw).getViewportProps()}},gw=[`longitude`,`latitude`,`zoom`,`bearing`,`pitch`],_w=[`longitude`,`latitude`,`zoom`],vw=class extends m3{constructor(e={}){let t=Array.isArray(e)?e:e.transitionProps,n=Array.isArray(e)?{}:e;n.transitionProps=Array.isArray(t)?{compare:t,required:t}:t||{compare:gw,required:_w},super(n.transitionProps),this.opts=n}initializeProps(e,t){let n=super.initializeProps(e,t),{makeViewport:r,around:i}=this.opts;if(r&&i){let a=r(e),o=r(t),s=a.unproject(i);n.start.around=i,Object.assign(n.end,{around:o.project(s),aroundPosition:s,width:t.width,height:t.height})}return n}interpolateProps(e,t,n){let r={};for(let i of this._propsToExtract)r[i]=p(e[i]||0,t[i]||0,n);if(t.aroundPosition&&this.opts.makeViewport){let i=this.opts.makeViewport({...t,...r});Object.assign(r,i.panByPosition(t.aroundPosition,p(e.around,t.around,n)))}return r}},yw={transitionDuration:0},bw=300,xw=300,Sw=e=>1-(1-e)*(1-e),Cw=e=>e===1?1:1-2**(-10*e),ww={WHEEL:[`wheel`],PAN:[`panstart`,`panmove`,`panend`],PINCH:[`pinchstart`,`pinchmove`,`pinchend`],MULTI_PAN:[`multipanstart`,`multipanmove`,`multipanend`],DOUBLE_CLICK:[`dblclick`],DOUBLE_CLICK_DRAG:[`dblclickdragstart`,`dblclickdragmove`,`dblclickdragend`,`dblclickdragcancel`],KEYBOARD:[`keydown`]},Tw=[`maxBounds`,`maxBoundsPadding`,`rubberBand`],Ew={},eT=class{constructor(e){this.state={},this._events={},this._interactionState={isDragging:!1},this._customEvents=[],this._eventStartBlocked=null,this._panMove=!1,this._multiPanMode=null,this._multiPanStartCenter=null,this._doubleClickDragAnchor=null,this._suppressDoubleClickUntil=0,this.invertPan=!1,this.dragMode=`rotate`,this.inertia=0,this.scrollZoom=!0,this.dragPan=!0,this.dragRotate=!0,this.doubleClickZoom=!0,this.doubleClickDragZoom=!0,this.touchZoom=!0,this.touchRotate=!1,this.multiTouchDrag=null,this.trackpadGesture=!1,this.zoomAround=`pointer`,this.keyboard=!0,this.transitionManager=new hw({...e,getControllerState:(t,n)=>new this.ControllerState({...t,constraintContext:n,makeViewport:e.makeViewport}),onViewStateChange:this._onTransition.bind(this),onStateChange:this._setInteractionState.bind(this)}),this.handleEvent=this.handleEvent.bind(this),this.eventManager=e.eventManager,this.onViewStateChange=e.onViewStateChange||(()=>{}),this.onStateChange=e.onStateChange||(()=>{}),this.makeViewport=e.makeViewport,this.pickPosition=e.pickPosition}set events(e){this.toggleEvents(this._customEvents,!1),this.toggleEvents(e,!0),this._customEvents=e,this.props&&this.setProps(this.props)}finalize(){for(let e in this._events)this._events[e]&&this.eventManager?.off(e,this.handleEvent);this.transitionManager.finalize()}handleEvent(e){this._controllerState=void 0;let t=this._eventStartBlocked;switch(e.type){case`panstart`:return!t&&this._onPanStart(e);case`panmove`:return this._onPan(e);case`panend`:return this._onPanEnd(e);case`pinchstart`:return t||!this._isTrackpadGestureAllowed(e)?!1:this._onPinchStart(e);case`pinchmove`:return this._isTrackpadGestureAllowed(e)?this._onPinch(e):!1;case`pinchend`:return this._isTrackpadGestureAllowed(e)?this._onPinchEnd(e):!1;case`multipanstart`:return!t&&this._onMultiPanStart(e);case`multipanmove`:return this._onMultiPan(e);case`multipanend`:return this._onMultiPanEnd(e);case`dblclick`:return this._onDoubleClick(e);case`dblclickdragstart`:return!t&&this._onDoubleClickDragStart(e);case`dblclickdragmove`:return this._onDoubleClickDrag(e);case`dblclickdragend`:case`dblclickdragcancel`:return this._onDoubleClickDragEnd(e);case`wheel`:return this._onWheel(e);case`keydown`:return this._onKeyDown(e);default:return!1}}get controllerState(){return this._controllerState=this._controllerState||new this.ControllerState({makeViewport:this.makeViewport,...this.props,...this.state}),this._controllerState}getCenter(e){let{x:t,y:n}=this.props,{offsetCenter:r}=e;return[r.x-t,r.y-n]}getZoomPosition(e){if(this.zoomAround===`pointer`)return e;let t=this.makeViewport(this.controllerState.getViewportProps()),[n,r]=l6(t.center,t.pixelProjectionMatrix);return[n,r]}isPointInBounds(e,t){let{width:n,height:r}=this.props;if(t&&t.handled)return!1;let i=e[0]>=0&&e[0]<=n&&e[1]>=0&&e[1]<=r;return i&&t&&t.stopPropagation(),i}isFunctionKeyPressed(e){let{srcEvent:t}=e;return!!(t.metaKey||t.altKey||t.ctrlKey||t.shiftKey)}isDragging(){return this._interactionState.isDragging||!1}blockEvents(e){let t=setTimeout(()=>{this._eventStartBlocked===t&&(this._eventStartBlocked=null)},e);this._eventStartBlocked=t}setProps(e){e.maxBoundsPadding===void 0&&(e.maxBoundsPadding=null),e.dragMode&&(this.dragMode=e.dragMode);let t=this.props;this.props=e,`transitionInterpolator`in e||(e.transitionInterpolator=this._getTransitionProps().transitionInterpolator),this.transitionManager.processViewStateChange(e);let{inertia:n}=e;this.inertia=Number.isFinite(n)?n:n===!0?bw:0;let{scrollZoom:r=!0,dragPan:i=!0,dragRotate:a=!0,doubleClickZoom:o=!0,doubleClickDragZoom:s=!1,touchZoom:c=!0,touchRotate:l=!1,multiTouchDrag:u=l?`rotate`:null,trackpadGesture:d=!1,zoomAround:f=`pointer`,keyboard:p=!0}=e,m=!!this.onViewStateChange;if(this.toggleEvents(ww.WHEEL,m&&r),this.toggleEvents(ww.PAN,m),this.toggleEvents(ww.PINCH,m&&(c||u===`rotate`)),this.toggleEvents(ww.MULTI_PAN,m&&!!u),this.toggleEvents(ww.DOUBLE_CLICK,m&&o),this.toggleEvents(ww.DOUBLE_CLICK_DRAG,m&&s),this.toggleEvents(ww.KEYBOARD,m&&p),this.scrollZoom=r,this.dragPan=i,this.dragRotate=a,this.doubleClickZoom=o,this.doubleClickDragZoom=s,this.touchZoom=c,this.touchRotate=u===`rotate`,this.multiTouchDrag=u,this.trackpadGesture=d,this.zoomAround=f,this.keyboard=p,(!t||t.height!==e.height||t.width!==e.width||t.maxBounds!==e.maxBounds||t.maxBoundsPadding!==e.maxBoundsPadding)&&e.maxBounds){let t=new this.ControllerState({...e,makeViewport:this.makeViewport}),n=t.getViewportProps();Object.keys(n).some(t=>!j(n[t],e[t],1))&&this.updateViewport(t)}}updateTransition(){this.transitionManager.updateTransition()}_getTransitionTarget(){return this.getTransitionTarget()}getTransitionTarget(){return this.transitionManager.getTransitionTarget()}toggleEvents(e,t){this.eventManager&&e.forEach(e=>{this._events[e]!==t&&(this._events[e]=t,t?this.eventManager.on(e,this.handleEvent):this.eventManager.off(e,this.handleEvent))})}updateViewport(e,t=null,n={}){let r={...e.getViewportProps(),...t},i=this.controllerState!==e;if(this.state=e.getState(),this._setInteractionState(n),i){let e=this.controllerState&&this.controllerState.getViewportProps();this.onViewStateChange&&this.onViewStateChange({viewState:r,interactionState:this._interactionState,oldViewState:e,viewId:this.props.id})}}_onTransition(e){this.onViewStateChange({...e,interactionState:this._interactionState,viewId:this.props.id})}_setInteractionState(e){Object.assign(this._interactionState,e),this.onStateChange(this._interactionState)}_getConstraintContext(e,t){return this.props.rubberBand?{mode:t===`update`?`elastic`:t===`end`?`rebound`:`hard`}:{mode:`hard`}}_getReboundTransition(e,t){if(e.mode!==`rebound`)return null;let n=t.getViewportProps();return Object.keys(n).some(e=>!j(this.props[e],n[e],1))?{...this._getTransitionProps(),transitionDuration:xw,transitionEasing:Cw}:null}_onPanStart(e){let t=this.getCenter(e);if(!this.isPointInBounds(t,e))return!1;let n=this.isFunctionKeyPressed(e)||e.rightButton||!1;(this.invertPan||this.dragMode===`pan`)&&(n=!n);let r=n?`pan`:`rotate`,i=this._getConstraintContext(r,`start`),a=n?this.controllerState.panStart({pos:t},i):this.controllerState.rotateStart({pos:t},i);return this._panMove=n,this.updateViewport(a,yw,{isDragging:!0}),!0}_onPan(e){return this.isDragging()?this._panMove?this._onPanMove(e):this._onPanRotate(e):!1}_onPanEnd(e){return this.isDragging()?this._panMove?this._onPanMoveEnd(e):this._onPanRotateEnd(e):!1}_onPanMove(e){if(!this.dragPan)return!1;let t=this.getCenter(e),n=this.controllerState.pan({pos:t},this._getConstraintContext(`pan`,`update`));return this.updateViewport(n,yw,{isDragging:!0,isPanning:!0}),!0}_onPanMoveEnd(e){let{inertia:t}=this;if(this.dragPan&&t&&e.velocity){let n=this.getCenter(e),r=[n[0]+e.velocityX*t/2,n[1]+e.velocityY*t/2],i=this.controllerState.pan({pos:r}).panEnd();this.updateViewport(i,{...this._getTransitionProps(),transitionDuration:t,transitionEasing:Sw},{isDragging:!1,isPanning:!0})}else{let e=this.controllerState,t=this._getConstraintContext(`pan`,`end`),n=e.panEnd(t),r=this._getReboundTransition(t,n);this.updateViewport(n,r,{isDragging:!1,isPanning:!!r})}return!0}_onPanRotate(e){if(!this.dragRotate)return!1;let t=this.getCenter(e),n=this.controllerState.rotate({pos:t},this._getConstraintContext(`rotate`,`update`));return this.updateViewport(n,yw,{isDragging:!0,isRotating:!0}),!0}_onPanRotateEnd(e){let{inertia:t}=this;if(this.dragRotate&&t&&e.velocity){let n=this.getCenter(e),r=[n[0]+e.velocityX*t/2,n[1]+e.velocityY*t/2],i=this.controllerState.rotate({pos:r}).rotateEnd();this.updateViewport(i,{...this._getTransitionProps(),transitionDuration:t,transitionEasing:Sw},{isDragging:!1,isRotating:!0})}else{let e=this.controllerState,t=this._getConstraintContext(`rotate`,`end`),n=e.rotateEnd(t),r=this._getReboundTransition(t,n);this.updateViewport(n,r,{isDragging:!1,isRotating:!!r})}return!0}_onWheel(e){if(!this.scrollZoom||this.trackpadGesture&&e.device!==`mouse`)return!1;let t=this.getCenter(e);if(!this.isPointInBounds(t,e))return!1;e.srcEvent.preventDefault();let{speed:n=.01,smooth:r=!1}=this.scrollZoom===!0?{}:this.scrollZoom,{delta:i}=e,a=2/(1+Math.exp(-Math.abs(i*n)));i<0&&a!==0&&(a=1/a);let o=this.getZoomPosition(t),s=r?{...this._getTransitionProps({around:o}),transitionDuration:250}:yw,c=this.controllerState.zoom({pos:o,scale:a});return this.updateViewport(c,s,{isZooming:!0,isPanning:!0}),r||this._setInteractionState({isZooming:!1,isPanning:!1}),!0}_onMultiPanStart(e){let{multiTouchDrag:t}=this;if(!t||!this._isMultiPanEventAllowed(e,t))return!1;let n=e.offsetCenter;if(!this.isPointInBounds(this.getCenter(e),e))return!1;let r=e.pointerType===`trackpad`,i={x:n.x-(r?0:e.deltaX),y:n.y-(r?0:e.deltaY)},a={...e,offsetCenter:i},o=this.getCenter(a),s=t===`pan`?this.controllerState.panStart({pos:o},this._getConstraintContext(`pan`,`start`)):this.controllerState.rotateStart({pos:o},this._getConstraintContext(`rotate`,`start`));return this._multiPanMode=t,this._multiPanStartCenter=i,this.updateViewport(s,yw,{isDragging:!0}),!0}_onMultiPan(e){let{mode:t,event:n}=this._getMultiPanEvent(e);return!t||!n||!this.isDragging()?!1:t===`pan`?this._onPanMove(n):this._onPanRotate(n)}_onMultiPanEnd(e){let{mode:t,event:n}=this._getMultiPanEvent(e);if(!t||!n||!this.isDragging())return this._resetMultiPan(),!1;let r=t===`pan`?this._onPanMoveEnd(n):this._onPanRotateEnd(n);return this._resetMultiPan(),r}_isTrackpadGestureAllowed(e){return e.pointerType!==`trackpad`||this.trackpadGesture}_isMultiPanEventAllowed(e,t){return e.pointerType===`trackpad`?this.trackpadGesture&&(t===`pan`?this.dragPan:this.dragRotate):e.pointerType===`touch`&&(t===`pan`?this.dragPan:this.dragRotate)}_getMultiPanEvent(e){let t=this._multiPanMode,n=this._multiPanStartCenter;return!t||!n?{mode:null,event:null}:{mode:t,event:{...e,offsetCenter:{x:n.x+e.deltaX,y:n.y+e.deltaY}}}}_resetMultiPan(){this._multiPanMode=null,this._multiPanStartCenter=null}_onPinchStart(e){this._doubleClickDragAnchor=null;let t=this.getCenter(e);if(!this.isPointInBounds(t,e))return!1;let n=this.controllerState.zoomStart({pos:this.getZoomPosition(t)},this._getConstraintContext(`zoom`,`start`)).rotateStart({pos:t},this._getConstraintContext(`rotate`,`start`));return Ew._startPinchRotation=e.rotation,Ew._lastPinchEvent=e,this.updateViewport(n,yw,{isDragging:!0}),!0}_onPinch(e){if(!this.touchZoom&&!this.touchRotate||!this.isDragging())return!1;let t=this.controllerState;if(this.touchZoom){let{scale:n}=e,r=this.getCenter(e);t=t.zoom({pos:this.getZoomPosition(r),scale:n},this._getConstraintContext(`zoom`,`update`))}if(this.touchRotate){let{rotation:n}=e;t=t.rotate({deltaAngleX:Ew._startPinchRotation-n},this._getConstraintContext(`rotate`,`update`))}return this.updateViewport(t,yw,{isDragging:!0,isPanning:this.touchZoom,isZooming:this.touchZoom,isRotating:this.touchRotate}),Ew._lastPinchEvent=e,!0}_onPinchEnd(e){if(!this.isDragging())return!1;let{inertia:t}=this,{_lastPinchEvent:n}=Ew;if(this.touchZoom&&t&&n&&e.scale!==n.scale){let r=this.getCenter(e),i=this.getZoomPosition(r),a=this.controllerState.rotateEnd(),o=Math.log2(e.scale),s=2**(o+(o-Math.log2(n.scale))/(e.deltaTime-n.deltaTime)*t/2);a=a.zoom({pos:i,scale:s}).zoomEnd(),this.updateViewport(a,{...this._getTransitionProps({around:i}),transitionDuration:t,transitionEasing:Sw},{isDragging:!1,isPanning:this.touchZoom,isZooming:this.touchZoom,isRotating:!1}),this.blockEvents(t)}else{let e=this.controllerState,t=this._getConstraintContext(`zoom`,`end`),n=this._getConstraintContext(`rotate`,`end`),r=e.zoomEnd(t).rotateEnd(n),i=this._getReboundTransition(this.touchZoom?t:n,r);this.updateViewport(r,i,{isDragging:!1,isPanning:!!i&&this.touchZoom,isZooming:!!i&&this.touchZoom,isRotating:!!i&&this.touchRotate})}return Ew._startPinchRotation=null,Ew._lastPinchEvent=null,!0}_onDoubleClick(e){if(!this.doubleClickZoom||Date.now()<this._suppressDoubleClickUntil)return!1;let t=this.getCenter(e);if(!this.isPointInBounds(t,e))return!1;let n=this.isFunctionKeyPressed(e),r=this.getZoomPosition(t),i=this.controllerState.zoom({pos:r,scale:n?.5:2});return this.updateViewport(i,this._getTransitionProps({around:r}),{isZooming:!0,isPanning:!0}),this.blockEvents(100),!0}_onDoubleClickDragStart(e){if(!this.doubleClickDragZoom)return this._doubleClickDragAnchor=null,!1;let t=this.getCenter(e);if(!this.isPointInBounds(t,e))return this._doubleClickDragAnchor=null,!1;this._doubleClickDragAnchor=this.getZoomPosition(t);let n=this.controllerState.zoomStart({pos:this._doubleClickDragAnchor},this._getConstraintContext(`zoom`,`start`));return e.scale!==1&&(n=n.zoom({pos:this._doubleClickDragAnchor,scale:e.scale},this._getConstraintContext(`zoom`,`update`))),this.updateViewport(n,yw,{isDragging:!0,isPanning:!0,isZooming:!0}),!0}_onDoubleClickDrag(e){let t=this._doubleClickDragAnchor;if(!t)return!1;let n=this.controllerState.zoom({pos:t,scale:e.scale},this._getConstraintContext(`zoom`,`update`));return this.updateViewport(n,yw,{isDragging:!0,isPanning:!0,isZooming:!0}),!0}_onDoubleClickDragEnd(e){if(!this._doubleClickDragAnchor)return!1;this._doubleClickDragAnchor=null;let t=this.controllerState,n=this._getConstraintContext(`zoom`,`end`),r=t.zoomEnd(n),i=this._getReboundTransition(n,r);return this.updateViewport(r,i,{isDragging:!1,isPanning:!!i,isZooming:!!i}),this._suppressDoubleClickUntil=Date.now()+100,this.blockEvents(100),!0}_onKeyDown(e){if(!this.keyboard)return!1;let t=this.isFunctionKeyPressed(e),{zoomSpeed:n,moveSpeed:r,rotateSpeedX:i,rotateSpeedY:a}=this.keyboard===!0?{}:this.keyboard,{controllerState:o}=this,s,c={};switch(e.srcEvent.code){case`Minus`:s=t?o.zoomOut(n).zoomOut(n):o.zoomOut(n),c.isZooming=!0;break;case`Equal`:s=t?o.zoomIn(n).zoomIn(n):o.zoomIn(n),c.isZooming=!0;break;case`ArrowLeft`:t?(s=o.rotateLeft(i),c.isRotating=!0):(s=o.moveLeft(r),c.isPanning=!0);break;case`ArrowRight`:t?(s=o.rotateRight(i),c.isRotating=!0):(s=o.moveRight(r),c.isPanning=!0);break;case`ArrowUp`:t?(s=o.rotateUp(a),c.isRotating=!0):(s=o.moveUp(r),c.isPanning=!0);break;case`ArrowDown`:t?(s=o.rotateDown(a),c.isRotating=!0):(s=o.moveDown(r),c.isPanning=!0);break;default:return!1}return this.updateViewport(s,this._getTransitionProps(),c),!0}_getTransitionProps(e){let{transition:t}=this;return!t||!t.transitionInterpolator?yw:e?{...t,transitionInterpolator:new vw({...e,...t.transitionInterpolator.opts,makeViewport:this.controllerState.makeViewport})}:t}},tT=`default-canvas`,nT=class{constructor(e){this._failedViews=new WeakSet,this.views=[],this.width=100,this.height=100,this.viewState={},this.controllers={},this.timeline=e.timeline,this._viewports=[],this._viewportMap={},this._isUpdating=!1,this._needsRedraw=`First render`,this._needsUpdate=`Initialize`,this._eventManager=e.eventManager,this._eventManagers=e.eventManagers||{},this._viewEventManagers={},this._eventCallbacks={onViewStateChange:e.onViewStateChange,onInteractionStateChange:e.onInteractionStateChange,onViewRemoved:e.onViewRemoved,onError:e.onError},this._pickPosition=e.pickPosition,this._getCanvasContext=e.getCanvasContext,Object.seal(this),this.setProps(e)}finalize(){for(let e in this.controllers){let t=this.controllers[e];t&&t.finalize()}this.controllers={},this.views=[]}needsRedraw(e={clearRedrawFlags:!1}){let t=this._needsRedraw;return e.clearRedrawFlags&&(this._needsRedraw=!1),t}setNeedsUpdate(e){this._needsUpdate=this._needsUpdate||e,this._needsRedraw=this._needsRedraw||e}updateViewStates(){for(let e in this.controllers){let t=this.controllers[e];t&&t.updateTransition()}}getViewports(e){return e?this._viewports.filter(t=>{let n=!e.canvasId||this.getCanvasId(t.id)===e.canvasId,r=!(`x`in e)||t.containsPixel(e);return n&&r}):this._viewports}getViews(){let e={};return this.views.forEach(t=>{e[t.id]=t}),e}getView(e){return this.views.find(t=>t.id===e)}getViewState(e){let t=typeof e==`string`?this.getView(e):e,n=t&&this.viewState[t.getViewStateId()]||this.viewState;return t?t.filterViewState(n):n}getViewport(e){return this._viewportMap[e]}getTransitionTarget(e){let t=this.getView(e),n=t&&this.controllers[e]?._getTransitionTarget(),r=n&&t.makeViewport({viewState:n.viewState,...this._getCanvasDimensions(t)});return r?{...n,viewport:r}:null}getCanvasId(e){let t=typeof e==`string`?this.getView(e):e;return t?this._viewEventManagers[t.id]?.canvasId||this._getCanvasIdFromView(t):void 0}unproject(e,t){let n=this.getViewports(),r={x:e[0],y:e[1]};for(let i=n.length-1;i>=0;--i){let a=n[i];if(a.containsPixel(r)){let n=e.slice();return n[0]-=a.x,n[1]-=a.y,a.unproject(n,t)}}return null}setProps(e){e.views&&this._setViews(e.views),e.viewState&&this._setViewState(e.viewState),(`width`in e||`height`in e)&&this._setSize(e.width,e.height),`pickPosition`in e&&(this._pickPosition=e.pickPosition),`eventManagers`in e&&this._setEventManagers(e.eventManagers||{}),this.updateViewports()}updateViewports(){return this._isUpdating||!this._needsUpdate?!1:(this._update(),!0)}_update(){this._isUpdating=!0;try{this._needsUpdate&&(this._needsUpdate=!1,this._rebuildViewports()),this._needsUpdate&&(this._needsUpdate=!1,this._rebuildViewports())}finally{this._isUpdating=!1}}_hasViewState(e){let t=e.props.viewState;if(t&&typeof t==`object`&&!t.id||this.viewState[e.getViewStateId()])return!0;let n=Object.values(this.viewState);return n.length===0||n.some(e=>!e||typeof e!=`object`||Array.isArray(e))}_setSize(e,t){(e!==this.width||t!==this.height)&&(this.width=e,this.height=t,this.setNeedsUpdate(`Size changed`))}_setViews(e){e=wC(e,Boolean);let t=this.views,{matches:n,removed:r}=ow(t,e);if(e=n.map(({item:e,previous:t})=>t&&!this._failedViews.has(t)&&t.equals(e)?t:e),this._diffViews(e,t)){sw(n,`views`);for(let e of r)this._eventCallbacks.onViewRemoved?.(e.id);this.setNeedsUpdate(`views changed`)}this.views=e;for(let n of e){if(t.includes(n))continue;this._failedViews.delete(n);let e=e=>{this._failedViews.add(n),this.views.includes(n)&&(this._eventCallbacks.onError?this._eventCallbacks.onError(e):M.error(String(e))())};try{let t=n.initialize();t&&t.then(()=>{this.views.includes(n)&&this.setNeedsUpdate(`view initialized`)}).catch(e)}catch(t){e(t)}}}_setViewState(e){e?(j(e,this.viewState,3)||this.setNeedsUpdate(`viewState changed`),this.viewState=e):M.warn("missing `viewState` or `initialViewState`")()}_setEventManagers(e){this._eventManagers!==e&&(this._eventManagers=e,this.setNeedsUpdate(`eventManagers changed`))}_getCanvasIdFromView(e){return e.props.canvasId||this._getCanvasContext?.(e.id)?.id||`default-canvas`}_getCanvasDimensions(e){let[t,n]=(this._getCanvasContext?.(e.id))?.getCSSSize()||[this.width,this.height];return{width:t,height:n}}_getViewEventManager(e){let t=this.getCanvasId(e)||`default-canvas`;return{canvasId:t,eventManager:this._eventManagers[t]||this._eventManager}}_startViewportRebuild(){let e=this.controllers,t=this._viewEventManagers;return this._viewports=[],this.controllers={},this._viewEventManagers={},{oldControllers:e,oldViewEventManagers:t}}_getReusableController(e,t,n){return e&&(t?.canvasId!==n.canvasId||t?.eventManager!==n.eventManager)?(e.finalize(),null):e}_onControllerViewStateChange(e,t){let n=this.getViewState(e)||{},r=e=>{if(!e)return e;let t={...e};for(let e of Tw)e in n||delete t[e];return t};this._eventCallbacks.onViewStateChange?.({...t,viewState:r(t.viewState),oldViewState:r(t.oldViewState)})}_createController(e,t){return new t.type({timeline:this.timeline,eventManager:this._getViewEventManager(e).eventManager,onViewStateChange:t=>this._onControllerViewStateChange(e.id,t),onStateChange:this._eventCallbacks.onInteractionStateChange,makeViewport:t=>this.getView(e.id)?.makeViewport({viewState:t,...this._getCanvasDimensions(e)}),pickPosition:(t,n)=>this._pickPosition?.(t,n,e.id)})}_updateController(e,t,n,r){let i=e.controller;if(i&&n){let a={...t,...i,id:e.id,x:n.x,y:n.y,width:n.width,height:n.height};return r&&r.constructor===i.type||(r=this._createController(e,a)),r&&r.setProps(a),r}return null}_rebuildViewports(){let{views:e}=this,{oldControllers:t,oldViewEventManagers:n}=this._startViewportRebuild(),{matches:r}=ow([],e),i=!1;for(let a=e.length;a--;){let o=e[a],{width:s,height:c}=this._getCanvasDimensions(o),l=this.getViewState(o),u=o.makeViewport({viewState:l,width:s,height:c});if(r[a].duplicate){u&&this._viewports.unshift(u);continue}let d=this._getViewEventManager(o);this._viewEventManagers[o.id]=d;let f=this._getReusableController(t[o.id],n[o.id],d),p=!!o.controller&&!!u;p&&!this._hasViewState(o)&&(p=!1),p&&!f&&(i=!0),(i||!p)&&f&&(f.finalize(),f=null),this.controllers[o.id]=p?this._updateController(o,l,u,f):null,u&&this._viewports.unshift(u)}for(let e in t){let n=t[e];n&&!this.controllers[e]&&n.finalize()}this._buildViewportMap()}_buildViewportMap(){this._viewportMap={},this._viewports.forEach(e=>{e.id&&(this._viewportMap[e.id]=this._viewportMap[e.id]||e)})}_diffViews(e,t){return e.length!==t.length||e.some((e,n)=>!e.equals(t[n])||e!==t[n]&&this._failedViews.has(t[n]))}},rT=/^(?:\d+\.?\d*|\.\d+)$/;function iT(e){switch(typeof e){case`number`:if(!Number.isFinite(e))throw Error(`Could not parse position string ${e}`);return{type:`literal`,value:e};case`string`:try{return new cT(sT(e)).parseExpression()}catch(t){let n=t instanceof Error?t.message:String(t);throw Error(`Could not parse position string ${e}: ${n}`)}default:throw Error(`Could not parse position string ${e}`)}}function aT(e,t){switch(e.type){case`literal`:return e.value;case`percentage`:return Math.round(e.value*t);case`binary`:let n=aT(e.left,t),r=aT(e.right,t);return e.operator===`+`?n+r:n-r;default:throw Error(`Unknown layout expression type`)}}function oT(e,t){return aT(e,t)}function sT(e){let t=[],n=0;for(;n<e.length;){let r=e[n];if(/\s/.test(r))n++;else if(r===`+`||r===`-`||r===`(`||r===`)`||r===`%`)t.push({type:`symbol`,value:r}),n++;else if(lT(r)||r===`.`){let i=n,a=r===`.`;for(n++;n<e.length;){let t=e[n];if(lT(t))n++;else if(t===`.`&&!a)a=!0,n++;else break}let o=e.slice(i,n);if(!rT.test(o))throw Error(`Invalid number token`);t.push({type:`number`,value:parseFloat(o)})}else if(uT(r)){let r=n;for(;n<e.length&&uT(e[n]);)n++;let i=e.slice(r,n).toLowerCase();t.push({type:`word`,value:i})}else throw Error(`Invalid token in position string`)}return t}var cT=class{constructor(e){this.index=0,this.tokens=e}parseExpression(){let e=this.parseBinaryExpression();if(this.index<this.tokens.length)throw Error(`Unexpected token at end of expression`);return e}parseBinaryExpression(){let e=this.parseFactor(),t=this.peek();for(;dT(t);){this.index++;let n=this.parseFactor();e={type:`binary`,operator:t.value,left:e,right:n},t=this.peek()}return e}parseFactor(){let e=this.peek();if(!e)throw Error(`Unexpected end of expression`);if(e.type===`symbol`&&e.value===`+`)return this.index++,this.parseFactor();if(e.type===`symbol`&&e.value===`-`)return this.index++,{type:`binary`,operator:`-`,left:{type:`literal`,value:0},right:this.parseFactor()};if(e.type===`symbol`&&e.value===`(`){this.index++;let e=this.parseBinaryExpression();if(!this.consumeSymbol(`)`))throw Error(`Missing closing parenthesis`);return e}if(e.type===`word`&&e.value===`calc`){if(this.index++,!this.consumeSymbol(`(`))throw Error(`Missing opening parenthesis after calc`);let e=this.parseBinaryExpression();if(!this.consumeSymbol(`)`))throw Error(`Missing closing parenthesis`);return e}if(e.type===`number`){this.index++;let t=e.value,n=this.peek();return n&&n.type===`symbol`&&n.value===`%`?(this.index++,{type:`percentage`,value:t/100}):(n&&n.type===`word`&&n.value===`px`&&this.index++,{type:`literal`,value:t})}throw Error(`Unexpected token in expression`)}consumeSymbol(e){let t=this.peek();return t&&t.type===`symbol`&&t.value===e?(this.index++,!0):!1}peek(){return this.tokens[this.index]||null}};function lT(e){return e>=`0`&&e<=`9`}function uT(e){return e>=`a`&&e<=`z`||e>=`A`&&e<=`Z`}function dT(e){return!(!e||e.type!==`symbol`||e.value!==`+`&&e.value!==`-`)}function fT(e,...t){let n=Object.assign(Object.create({id:e}),...t);return n.id===void 0&&delete n.id,n}function pT(e,t){e=e.slice();for(let n=0;n<t.length;n++){let r=t[n];Number.isFinite(r)&&(e[n]=r)}return e}var mT=class{constructor(e){let{id:t,x:n=0,y:r=0,width:i=`100%`,height:a=`100%`,padding:o=null}=e;this.id=t||this.constructor.displayName||`view`;let s=Object.prototype.hasOwnProperty.call(e,`id`)?e.id:void 0;this.props=fT(this.id,e,{id:s||void 0}),this._x=iT(n),this._y=iT(r),this._width=iT(i),this._height=iT(a),this._padding=o&&{left:iT(o.left||0),right:iT(o.right||0),top:iT(o.top||0),bottom:iT(o.bottom||0)},this.equals=this.equals.bind(this),Object.seal(this)}initialize(){}equals(e){return this===e||this.constructor===e.constructor&&j({...this.props,id:this.id},{...e.props,id:e.id},2)}clone(e){return new this.constructor({...this.props,...e})}makeViewport({width:e,height:t,viewState:n}){n=this.filterViewState(n);let r=this.getDimensions({width:e,height:t});return!r.height||!r.width?null:new(this.getViewportType(n))({...n,...this.props,id:this.id,...r})}getViewStateId(){let{viewState:e}=this.props;return typeof e==`string`?e:e?.id||this.id}filterViewState(e){return this.props.viewState&&typeof this.props.viewState==`object`?this.props.viewState.id?function(e,t){let n={...e};for(let e in t)e!==`id`&&(n[e]=Array.isArray(n[e])&&Array.isArray(t[e])?pT(n[e],t[e]):t[e]);return n}(e,this.props.viewState):this.props.viewState:e}getDimensions({width:e,height:t}){let n={x:oT(this._x,e),y:oT(this._y,t),width:oT(this._width,e),height:oT(this._height,t)};return this._padding&&(n.padding={left:oT(this._padding.left,e),top:oT(this._padding.top,t),right:oT(this._padding.right,e),bottom:oT(this._padding.bottom,t)}),n}get controller(){let e=this.props.controller;return e?e===!0?{type:this.ControllerType}:typeof e==`function`?{type:e}:{type:this.ControllerType,...e}:null}},hT=Symbol(`constraintAround`),gT=class{constructor(e,t,n,r){this.makeViewport=n,this._viewportProps=this.applyConstraints(e,r),this._state=t}getViewportProps(){return this._viewportProps}getState(){return this._state}};function _T(e,t,n){let r=e-t;return r&&Number.isFinite(r)?t+r*n/(n+Math.abs(r)):t}function vT(e,t,n){let r=oT(iT(n?.left??0),e),i=oT(iT(n?.right??0),e),a=oT(iT(n?.top??0),t),o=oT(iT(n?.bottom??0),t);return{x:r,y:a,width:e-r-i,height:t-a-o}}var yT=5,bT=1.2,xT=512,ST=[[-1/0,-90],[1/0,90]],CT=1;function wT([e,t]){if(Math.abs(t)>90&&(t=Math.sign(t)*90),Number.isFinite(e)){let[n,r]=n6([e,t]);return[n,i(r,0,xT)]}let[,n]=n6([0,t]);return[e,i(n,0,xT)]}var TT=class extends gT{constructor(e){let{width:t,height:n,latitude:r,longitude:i,zoom:a,bearing:o=0,pitch:s=0,altitude:c=1.5,position:l=[0,0,0],maxZoom:u=20,minZoom:d=0,maxPitch:f=60,minPitch:p=0,startPanLngLat:m,startZoomLngLat:h,startRotatePos:g,startRotateLngLat:_,startBearing:v,startPitch:y,startZoom:b,normalize:x=!0,rubberBand:S=!1}=e,{[hT]:C}=e;L(Number.isFinite(i)),L(Number.isFinite(r)),L(Number.isFinite(a));let w=e.maxBounds||(x?ST:null),T=e.maxBoundsPadding||null;super({width:t,height:n,latitude:r,longitude:i,zoom:a,bearing:o,pitch:s,altitude:c,maxZoom:u,minZoom:d,maxPitch:f,minPitch:p,normalize:x,position:l,maxBounds:w,maxBoundsPadding:T,rubberBand:S,[hT]:C},{startPanLngLat:m,startZoomLngLat:h,startRotatePos:g,startRotateLngLat:_,startBearing:v,startPitch:y,startZoom:b},e.makeViewport,e.constraintContext),this.getAltitude=e.getAltitude}panStart({pos:e},t){return this._getUpdatedState({startPanLngLat:this._unproject(e)},t)}pan({pos:e,startPos:t},n){let r=this.getState().startPanLngLat||this._unproject(t);if(!r)return this;let i=this.makeViewport(this.getViewportProps()).panByPosition(r,e);return this._getUpdatedState(i,n)}panEnd(e){return this._getUpdatedState({startPanLngLat:null},e)}rotateStart({pos:e}){let t=this.getAltitude?.(e);return this._getUpdatedState({startRotatePos:e,startRotateLngLat:t===void 0?void 0:this._unproject3D(e,t),startBearing:this.getViewportProps().bearing,startPitch:this.getViewportProps().pitch})}rotate({pos:e,deltaAngleX:t=0,deltaAngleY:n=0}){let{startRotatePos:r,startRotateLngLat:i,startBearing:a,startPitch:o}=this.getState(),s;if(!r||a===void 0||o===void 0)return this;if(s=e?this._getNewRotation(e,r,o,a):{bearing:a+t,pitch:o+n},i){let e=this.makeViewport({...this.getViewportProps(),...s}),t=`panByPosition3D`in e?`panByPosition3D`:`panByPosition`;return this._getUpdatedState({...s,...e[t](i,r)})}return this._getUpdatedState(s)}rotateEnd(){return this._getUpdatedState({startRotatePos:null,startRotateLngLat:null,startBearing:null,startPitch:null})}zoomStart({pos:e},t){return this._getUpdatedState({startZoomLngLat:this._unproject(e),startZoom:this.getViewportProps().zoom},t)}zoom({pos:e,startPos:t,scale:n},r){let{startZoom:i,startZoomLngLat:a}=this.getState();return(a||=(i=this.getViewportProps().zoom,this._unproject(t)||this._unproject(e)))?this._getUpdatedState({zoom:i+Math.log2(n),[hT]:{position:a,screenPosition:e}},r):this}zoomEnd(e){return this._getUpdatedState({startZoomLngLat:null,startZoom:null},e)}zoomIn(e=2,t){return this._zoomFromCenter(e,t)}zoomOut(e=2,t){return this._zoomFromCenter(1/e,t)}moveLeft(e=100,t){return this._panFromCenter([e,0],t)}moveRight(e=100,t){return this._panFromCenter([-e,0],t)}moveUp(e=100,t){return this._panFromCenter([0,e],t)}moveDown(e=100,t){return this._panFromCenter([0,-e],t)}rotateLeft(e=15){return this._getUpdatedState({bearing:this.getViewportProps().bearing-e})}rotateRight(e=15){return this._getUpdatedState({bearing:this.getViewportProps().bearing+e})}rotateUp(e=10){return this._getUpdatedState({pitch:this.getViewportProps().pitch+e})}rotateDown(e=10){return this._getUpdatedState({pitch:this.getViewportProps().pitch-e})}shortestPathFrom(e){let t=e.getViewportProps(),n={...this.getViewportProps()},{bearing:r,longitude:i}=n;return Math.abs(r-t.bearing)>180&&(n.bearing=r<0?r+360:r-360),Math.abs(i-t.longitude)>180&&(n.longitude=i<0?i+360:i-360),n}applyConstraints(e,t){let n=e[hT];delete e[hT];let{maxPitch:r,minPitch:a,pitch:o,bearing:s,normalize:c,maxBounds:l,rubberBand:u}=e;c&&(s<-180||s>180)&&(e.bearing=oS(s+180,360)-180),e.pitch=i(o,a,r);let d=this._constrainZoom(e.zoom,e),f=u&&t?.mode===`elastic`;if(e.zoom=t?.mode===`preserve`?e.zoom:f?_T(e.zoom,d,CT):d,n){let t=this.makeViewport(e);Object.assign(e,t.panByPosition(n.position,n.screenPosition))}if(c&&(e.longitude<-180||e.longitude>180)&&(e.longitude=oS(e.longitude+180,360)-180),l){let n=vT(e.width,e.height,e.maxBoundsPadding),r=function(e,t,n){let[r,i]=e.project(t);return r=Number.isFinite(r)?r:e.width/2,i=Number.isFinite(i)?i:e.height/2,{left:r-n.x,right:n.x+n.width-r,top:i-n.y,bottom:n.y+n.height-i}}(this.makeViewport({...e,bearing:0,pitch:0}),[e.longitude,e.latitude],n),a=wT(l[0]),o=wT(l[1]),s=2**e.zoom,c=[a[0]+r.left/s,a[1]+r.bottom/s],u=[o[0]-r.right/s,o[1]-r.top/s],d=wT([e.longitude,e.latitude]),p=[i(d[0],c[0],u[0]),i(d[1],c[1],u[1])],m=d.slice();if(n.width>=0&&(m[0]=t?.mode===`preserve`?d[0]:f?_T(d[0],p[0],n.width/2/s):p[0]),n.height>=0&&(m[1]=t?.mode===`preserve`?d[1]:f?_T(d[1],p[1],n.height/2/s):p[1]),m[0]!==d[0]||m[1]!==d[1]){let[t,n]=r6(m);m[0]!==d[0]&&(e.longitude=t),m[1]!==d[1]&&(e.latitude=n)}}return e}_constrainZoom(e,t){t||=this.getViewportProps();let{maxZoom:n,maxBounds:r}=t,a=r!==null&&t.width>0&&t.height>0,{minZoom:o}=t;if(a){let e=vT(t.width,t.height,t.maxBoundsPadding),i=wT(r[0]),a=wT(r[1]),s=a[0]-i[0],c=a[1]-i[1];e.width>0&&Number.isFinite(s)&&s>0&&(o=Math.max(o,Math.log2(e.width/s))),e.height>0&&Number.isFinite(c)&&c>0&&(o=Math.max(o,Math.log2(e.height/c))),o>n&&(o=n)}return i(e,o,n)}_zoomFromCenter(e,t){let{width:n,height:r}=this.getViewportProps();return this.zoom({pos:[n/2,r/2],scale:e},t)}_panFromCenter(e,t){let{width:n,height:r}=this.getViewportProps();return this.pan({startPos:[n/2,r/2],pos:[n/2+e[0],r/2+e[1]]},t)}_getUpdatedState(e,t){return new this.constructor({makeViewport:this.makeViewport,...this.getViewportProps(),...this.getState(),...e,constraintContext:t})}_unproject(e){let t=this.makeViewport(this.getViewportProps());return e&&t.unproject(e)}_unproject3D(e,t){return this.makeViewport(this.getViewportProps()).unproject(e,{targetZ:t})}_getNewRotation(e,t,n,r){let a=e[0]-t[0],o=e[1]-t[1],s=e[1],c=t[1],{width:l,height:u}=this.getViewportProps(),d=a/l,f=0;o>0?Math.abs(u-c)>yT&&(f=o/(c-u)*bT):o<0&&c>yT&&(f=1-s/c),f=i(f,-1,1);let{minPitch:p,maxPitch:m}=this.getViewportProps(),h=r+180*d,g=n;return f>0?g=n+f*(m-n):f<0&&(g=n-f*(p-n)),{pitch:g,bearing:h}}},ET=class extends eT{constructor(){super(...arguments),this.ControllerState=TT,this.transition={transitionDuration:300,transitionInterpolator:new vw({transitionProps:{compare:[`longitude`,`latitude`,`zoom`,`bearing`,`pitch`,`position`],required:[`longitude`,`latitude`,`zoom`]}})},this.dragMode=`pan`,this.rotationPivot=`center`,this._getAltitude=e=>{if(this.rotationPivot===`2d`)return 0;if(this.rotationPivot===`3d`&&this.pickPosition){let{x:t,y:n}=this.props,r=this.pickPosition(t+e[0],n+e[1]);if(r&&r.coordinate&&r.coordinate.length>=3)return r.coordinate[2]}}}setProps(e){`rotationPivot`in e&&(this.rotationPivot=e.rotationPivot||`center`),e.getAltitude=this._getAltitude,e.position=e.position||[0,0,0],e.maxBounds=e.maxBounds||(e.normalize===!1?null:ST),super.setProps(e)}updateViewport(e,t=null,n={}){let r=e.getState();n.isDragging&&r.startRotateLngLat?n={...n,rotationPivotPosition:r.startRotateLngLat}:n.isDragging===!1&&(n={...n,rotationPivotPosition:void 0}),super.updateViewport(e,t,n)}},eE=class extends mT{constructor(e={}){super(e)}getViewportType(){return yS}get ControllerType(){return ET}};eE.displayName=`MapView`;var tE=new uC,nE=class{constructor(e){this._resolvedEffects=[],this._defaultEffects=[],this.effects=[],this._context=e,this._needsRedraw=`Initial render`,this._setEffects([])}addDefaultEffect(e){let t=this._defaultEffects;if(!t.find(t=>t.id===e.id)){let n=t.findIndex(t=>function(e,t){return(e.order??1/0)-(t.order??1/0)}(t,e)>0);n<0?t.push(e):t.splice(n,0,e),e.setup(this._context),this._setEffects(this.effects)}}setProps(e){`effects`in e&&(j(e.effects,this.effects,1)||this._setEffects(e.effects))}needsRedraw(e={clearRedrawFlags:!1}){let t=this._needsRedraw;return e.clearRedrawFlags&&(this._needsRedraw=!1),t}getEffects(){return this._resolvedEffects}_setEffects(e){let t={};for(let e of this.effects)t[e.id]=e;let n=[];for(let r of e){let e=t[r.id],i=r;e&&e!==r?e instanceof dC&&r instanceof dC&&e.definition!==r.definition?(r.setup(this._context),e.cleanup()):e.setProps?(e.setProps(r.props),i=e):e.cleanup(this._context):e||r.setup(this._context),n.push(i),delete t[r.id]}for(let e in t)t[e].cleanup(this._context);this.effects=n,this._resolvedEffects=n.concat(this._defaultEffects),e.some(e=>e instanceof uC)||this._resolvedEffects.push(tE),this._needsRedraw=`effects changed`}finalize(){for(let e of this._resolvedEffects)e.cleanup(this._context);this.effects.length=0,this._resolvedEffects.length=0,this._defaultEffects.length=0}},rE=class extends TS{shouldDrawLayer(e){let{operation:t}=e.props;return t.includes(`draw`)||t.includes(`terrain`)}render(e){return this._render(e)}},iE=`deckRenderer.renderLayers`,aE=class{constructor(e,t={}){this.normalizedColors=!1,this.device=e,this.stats=t.stats,this.layerFilter=null,this.drawPickingColors=!1,this.drawLayersPass=new rE(e),this.pickLayersPass=new pC(e),this.renderCount=0,this._needsRedraw=`Initial render`,this.renderBuffers=[],this.lastPostProcessEffect=null}setProps(e){let t=e.normalizedColors??!1;this.normalizedColors!==t&&(this.normalizedColors=t,this._needsRedraw=`normalizedColors changed`),this.layerFilter!==e.layerFilter&&(this.layerFilter=e.layerFilter,this._needsRedraw=`layerFilter changed`),this.drawPickingColors!==e.drawPickingColors&&(this.drawPickingColors=e.drawPickingColors,this._needsRedraw=`drawPickingColors changed`)}renderLayers(e){let t=e.canvasContext??this.device.canvasContext,n=e.framebuffer??t?.getCurrentFramebuffer();if(!n)return;let r=this.drawPickingColors?this.pickLayersPass:this.drawLayersPass,i={layerFilter:this.layerFilter,isPicking:this.drawPickingColors,normalizedColors:this.normalizedColors,...e,framebuffer:n};if(!e.viewports.length){let e=r.render(i),t=`stats`in e?e.stats:e;this._updateStats(t);return}i.effects&&this._preRender(i.effects,i);let a=this.lastPostProcessEffect?this.renderBuffers[0]:i.framebuffer;this.lastPostProcessEffect&&(i.clearColor=[0,0,0,0],i.clearCanvas=!0);let o=r.render({...i,framebuffer:a}),s=`stats`in o?o.stats:o;i.effects&&(this.lastPostProcessEffect&&(i.clearCanvas=e.clearCanvas===void 0||e.clearCanvas),this._postRender(i.effects,i)),this.renderCount++,N(iE,this,s,e),this._updateStats(s)}needsRedraw(e={clearRedrawFlags:!1}){let t=this._needsRedraw;return e.clearRedrawFlags&&(this._needsRedraw=!1),t}finalize(){this.drawLayersPass.cleanup(),this.pickLayersPass.cleanup();let{renderBuffers:e}=this;for(let t of e)t.destroy();e.length=0}_updateStats(e){if(!this.stats)return;let t=0;for(let{visibleCount:n}of e)t+=n;this.stats.get(`Layers rendered`).addCount(t)}_preRender(e,t){this.lastPostProcessEffect=null,t.preRenderStats=t.preRenderStats||{};for(let n of e)t.preRenderStats[n.id]=n.preRender(t),n.postRender&&(this.lastPostProcessEffect=n.id);this.lastPostProcessEffect&&this._resizeRenderBuffers(t.canvasContext)}_resizeRenderBuffers(e=this.device.canvasContext){let{renderBuffers:t}=this,n=e.getDrawingBufferSize(),[r,i]=n;t.length===0&&[0,1].map(e=>{let n=this.device.createTexture({sampler:{minFilter:`linear`,magFilter:`linear`},width:r,height:i});t.push(this.device.createFramebuffer({id:`deck-renderbuffer-${e}`,colorAttachments:[n]}))});for(let e of t)e.resize(n)}_postRender(e,t){let{renderBuffers:n}=this,{framebuffer:r}=t,i={...t,inputBuffer:n[0],swapBuffer:n[1],depthTexture:n[0]?.depthStencilAttachment?.texture};for(let t of e)if(t.postRender){i.framebuffer=t.id===this.lastPostProcessEffect?r:void 0;let e=t.postRender(i);i.inputBuffer=e,i.swapBuffer=e===n[0]?n[1]:n[0]}}},oE={pickedColor:null,pickedObjectIndex:-1};function sE({pickedColors:e,decodePickingColor:t,deviceX:n,deviceY:r,deviceRadius:i,deviceRect:a}){let{x:o,y:s,width:c,height:l}=a,u=i*i,d=-1,f=0;for(let t=0;t<l;t++){let i=t+s-r,a=i*i;if(a>u)f+=4*c;else for(let t=0;t<c;t++){if(e[f+3]-1>=0){let e=t+o-n,r=e*e+a;r<=u&&(u=r,d=f)}f+=4}}if(d>=0){let n=e.slice(d,d+4),r=t(n);if(r){let e=Math.floor(d/4/c),t=d/4-e*c;return{...r,pickedColor:n,pickedX:o+t,pickedY:s+e}}M.error(`Picked non-existent layer. Is picking buffer corrupt?`)()}return oE}function cE({pickedColors:e,decodePickingColor:t}){let n=new Map;if(e){for(let r=0;r<e.length;r+=4)if(e[r+3]-1>=0){let i=e.slice(r,r+4),a=i.join(`,`);if(!n.has(a)){let e=t(i);e?n.set(a,{...e,pickedColor:i}):M.error(`Picked non-existent layer. Is picking buffer corrupt?`)()}}}return Array.from(n.values())}function lE({pickInfo:e,viewports:t,pixelRatio:n,x:r,y:i,z:a}){let o=t[0],s;if(t.length>1&&(o=function(e,t){for(let n=e.length-1;n>=0;n--){let r=e[n];if(r.containsPixel(t))return r}return e[0]}(e?.pickedViewports||t,{x:r,y:i})),o){let e=[r-o.x,i-o.y];a!==void 0&&(e[2]=a);try{(s=o.unproject(e)).every(Number.isFinite)||(s=null)}catch{s=null}}return{color:null,layer:null,viewport:o,index:-1,picked:!1,x:r,y:i,pixel:[r,i],coordinate:s,devicePixel:e&&`pickedX`in e?[e.pickedX,e.pickedY]:void 0,pixelRatio:n}}function uE(e){let{pickInfo:t,lastPickedInfo:n,mode:r,layers:i}=e,{pickedColor:a,pickedLayer:o,pickedObjectIndex:s}=t,c=o?[o]:[];if(r===`hover`){let e=n.index,t=n.layerId,r=o?o.props.id:null;if(r!==t||s!==e){if(r!==t){let e=i.find(e=>e.props.id===t);e&&c.unshift(e)}n.layerId=r,n.index=s,n.info=null}}let l=lE(e),u=new Map;return u.set(null,l),c.forEach(e=>{let t={...l};e===o&&(t.color=a,t.index=s,t.picked=!0),t=dE({layer:e,info:t,mode:r});let i=t.layer;e===o&&r===`hover`&&(n.info=t),u.set(i.id,t),r===`hover`&&i.updateAutoHighlight(t)}),u}function dE({layer:e,info:t,mode:n}){for(;e&&t;){let r=t.layer||null;t.sourceLayer=r,t.layer=e,t=e.getPickingInfo({info:t,mode:n,sourceLayer:r}),e=e.parent}return t}var fE=class{constructor(e,t={}){this._pickable=!0,this._hoverPickCount=0,this.device=e,this.stats=t.stats,this.pickLayersPass=new pC(e),this.lastPickedInfo={index:-1,layerId:null,info:null}}setProps(e){`layerFilter`in e&&(this.layerFilter=e.layerFilter),`_pickable`in e&&(this._pickable=e._pickable)}finalize(){this.pickLayersPass.cleanup(),this.pickingFBO&&this.pickingFBO.destroy(),this.depthFBO&&this.depthFBO.destroy()}pickObjectAsync(e){return this._pickClosestObjectAsync(e)}pickObjectsAsync(e){return this._pickVisibleObjectsAsync(e)}pickObject(e){return this._pickClosestObject(e)}pickObjects(e){return this._pickVisibleObjects(e)}getLastPickedObject({x:e,y:t,layers:n,viewports:r},i=this.lastPickedInfo.info){let a=i&&i.layer&&i.layer.id,o=i&&i.viewport&&i.viewport.id,s=a?n.find(e=>e.id===a):null,c=o&&r.find(e=>e.id===o)||r[0],l={x:e,y:t,viewport:c,coordinate:c&&c.unproject([e-c.x,t-c.y]),layer:s};return{...i,...l}}_resizeBuffer(e=this.device.getDefaultCanvasContext()){if(!this.pickingFBO){let e=this.device.createTexture({format:`rgba8unorm`,width:1,height:1,usage:A.RENDER_ATTACHMENT|A.COPY_SRC});if(this.pickingFBO=this.device.createFramebuffer({colorAttachments:[e],depthStencilAttachment:`depth16unorm`}),this.device.isTextureFormatRenderable(`rgba32float`)){let e=this.device.createTexture({format:`rgba32float`,width:1,height:1,usage:A.RENDER_ATTACHMENT|A.COPY_SRC}),t=this.device.createFramebuffer({colorAttachments:[e],depthStencilAttachment:`depth16unorm`});this.depthFBO=t}}let[t,n]=e.getDrawingBufferSize();this.pickingFBO?.resize({width:t,height:n}),this.depthFBO?.resize({width:t,height:n})}_getPickable(e){if(this._pickable===!1)return null;let t=e.filter(e=>this.pickLayersPass.shouldDrawLayer(e)&&!e.isComposite);return t.length?t:null}_getEmptyPickResult({layers:e,viewports:t,x:n,y:r,mode:i,pixelRatio:a}){let o=uE({pickInfo:{pickedColor:null,pickedObjectIndex:-1},lastPickedInfo:this.lastPickedInfo,mode:i,layers:e,viewports:t,x:n,y:r,pixelRatio:a});return{result:Array.from(o.values()).filter(e=>e.layer),emptyInfo:o.get(null)}}async _pickClosestObjectAsync({layers:e,views:t,viewports:n,x:r,y:i,radius:a=0,depth:o=1,mode:s=`query`,unproject3D:c,canvasContext:l=this.device.getDefaultCanvasContext(),onViewportActive:u,effects:d}){let f=l.cssToDeviceRatio(),p=s===`hover`?++this._hoverPickCount:0,m=this._getPickable(e);if(!m||n.length===0)return this._getEmptyPickResult({layers:e,viewports:n,x:r,y:i,mode:s,pixelRatio:f});this._resizeBuffer(l);let h=l.cssToDevicePixels([r,i],!0),g=[h.x+Math.floor(h.width/2),h.y+Math.floor(h.height/2)],_=Math.round(a*f),{width:v,height:y}=this.pickingFBO,b=this._getPickingRect({deviceX:g[0],deviceY:g[1],deviceRadius:_,deviceWidth:v,deviceHeight:y}),x={x:r-a,y:i-a,width:a*2+1,height:a*2+1},S,C=[],w=new Set,T=!1;for(let a=0;a<o;a++){let h;h=b?sE({...await this._drawAndSampleAsync({layers:m,views:t,viewports:n,onViewportActive:u,deviceRect:b,cullRect:x,effects:d,pass:`picking:${s}`,canvasContext:l}),deviceX:g[0],deviceY:g[1],deviceRadius:_,deviceRect:b}):{pickedColor:null,pickedObjectIndex:-1};let v,y=this._getDepthLayers(h,m,c);if(y.length>0){let{pickedColors:e}=await this._drawAndSampleAsync({layers:y,views:t,viewports:n,onViewportActive:u,deviceRect:{x:h.pickedX??g[0],y:h.pickedY??g[1],width:1,height:1},cullRect:x,effects:d,pass:`picking:${s}:z`,canvasContext:l},!0);e[3]&&(v=e[0])}if(h.pickedLayer&&a+1<o&&(w.add(h.pickedLayer),h.pickedLayer.disablePickingIndex(h.pickedObjectIndex)),s===`hover`&&p!==this._hoverPickCount){T=!0;break}S=uE({pickInfo:h,lastPickedInfo:this.lastPickedInfo,mode:s,layers:e,viewports:n,x:r,y:i,z:v,pixelRatio:f});for(let e of S.values())e.layer&&C.push(e);if(!h.pickedColor)break}for(let e of w)e.restorePickingColors();return T?{result:[],emptyInfo:lE({viewports:n,x:r,y:i,pixelRatio:f})}:{result:C,emptyInfo:S.get(null)}}_pickClosestObject({layers:e,views:t,viewports:n,x:r,y:i,radius:a=0,depth:o=1,mode:s=`query`,unproject3D:c,canvasContext:l=this.device.getDefaultCanvasContext(),onViewportActive:u,effects:d}){let f=l.cssToDeviceRatio();s===`hover`&&this._hoverPickCount++;let p=this._getPickable(e);if(!p||n.length===0)return this._getEmptyPickResult({layers:e,viewports:n,x:r,y:i,mode:s,pixelRatio:f});this._resizeBuffer(l);let m=l.cssToDevicePixels([r,i],!0),h=[m.x+Math.floor(m.width/2),m.y+Math.floor(m.height/2)],g=Math.round(a*f),{width:_,height:v}=this.pickingFBO,y=this._getPickingRect({deviceX:h[0],deviceY:h[1],deviceRadius:g,deviceWidth:_,deviceHeight:v}),b={x:r-a,y:i-a,width:a*2+1,height:a*2+1},x,S=[],C=new Set;for(let a=0;a<o;a++){let m;m=y?sE({...this._drawAndSample({layers:p,views:t,viewports:n,onViewportActive:u,deviceRect:y,cullRect:b,effects:d,pass:`picking:${s}`,canvasContext:l}),deviceX:h[0],deviceY:h[1],deviceRadius:g,deviceRect:y}):{pickedColor:null,pickedObjectIndex:-1};let _,v=this._getDepthLayers(m,p,c);if(v.length>0){let{pickedColors:e}=this._drawAndSample({layers:v,views:t,viewports:n,onViewportActive:u,deviceRect:{x:m.pickedX??h[0],y:m.pickedY??h[1],width:1,height:1},cullRect:b,effects:d,pass:`picking:${s}:z`,canvasContext:l},!0);e[3]&&(_=e[0])}m.pickedLayer&&a+1<o&&(C.add(m.pickedLayer),m.pickedLayer.disablePickingIndex(m.pickedObjectIndex)),x=uE({pickInfo:m,lastPickedInfo:this.lastPickedInfo,mode:s,layers:e,viewports:n,x:r,y:i,z:_,pixelRatio:f});for(let e of x.values())e.layer&&S.push(e);if(!m.pickedColor)break}for(let e of C)e.restorePickingColors();return{result:S,emptyInfo:x.get(null)}}async _pickVisibleObjectsAsync({layers:e,views:t,viewports:n,x:r,y:i,width:a=1,height:o=1,mode:s=`query`,maxObjects:c=null,canvasContext:l=this.device.getDefaultCanvasContext(),onViewportActive:u,effects:d}){let f=this._getPickable(e);if(!f||n.length===0)return[];this._resizeBuffer(l);let p=l.cssToDeviceRatio(),m=l.cssToDevicePixels([r,i],!0),h=m.x,g=m.y+m.height,_=l.cssToDevicePixels([r+a,i+o],!0),v=_.x+_.width,y=_.y,b={x:h,y,width:v-h,height:g-y},x=cE(await this._drawAndSampleAsync({layers:f,views:t,viewports:n,onViewportActive:u,deviceRect:b,cullRect:{x:r,y:i,width:a,height:o},effects:d,pass:`picking:${s}`,canvasContext:l})),S=new Map,C=[],w=Number.isFinite(c);for(let e=0;e<x.length&&!(w&&C.length>=c);e++){let t=x[e],n={color:t.pickedColor,layer:null,index:t.pickedObjectIndex,picked:!0,x:r,y:i,pixelRatio:p};n=dE({layer:t.pickedLayer,info:n,mode:s});let a=n.layer.id;S.has(a)||S.set(a,new Set);let o=S.get(a),c=n.object??n.index;o.has(c)||(o.add(c),C.push(n))}return C}_pickVisibleObjects({layers:e,views:t,viewports:n,x:r,y:i,width:a=1,height:o=1,mode:s=`query`,maxObjects:c=null,canvasContext:l=this.device.getDefaultCanvasContext(),onViewportActive:u,effects:d}){let f=this._getPickable(e);if(!f||n.length===0)return[];this._resizeBuffer(l);let p=l.cssToDeviceRatio(),m=l.cssToDevicePixels([r,i],!0),h=m.x,g=m.y+m.height,_=l.cssToDevicePixels([r+a,i+o],!0),v=_.x+_.width,y=_.y,b={x:h,y,width:v-h,height:g-y},x=cE(this._drawAndSample({layers:f,views:t,viewports:n,onViewportActive:u,deviceRect:b,cullRect:{x:r,y:i,width:a,height:o},effects:d,pass:`picking:${s}`,canvasContext:l})),S=new Map,C=[],w=Number.isFinite(c);for(let e=0;e<x.length&&!(w&&C.length>=c);e++){let t=x[e],n={color:t.pickedColor,layer:null,index:t.pickedObjectIndex,picked:!0,x:r,y:i,pixelRatio:p};n=dE({layer:t.pickedLayer,info:n,mode:s});let a=n.layer.id;S.has(a)||S.set(a,new Set);let o=S.get(a),c=n.object??n.index;o.has(c)||(o.add(c),C.push(n))}return C}async _drawAndSampleAsync({layers:e,views:t,viewports:n,onViewportActive:r,deviceRect:i,cullRect:a,effects:o,pass:s,canvasContext:c},l=!1){let u=l?this.depthFBO:this.pickingFBO,d={layers:e,layerFilter:this.layerFilter,views:t,viewports:n,onViewportActive:r,pickingFBO:u,deviceRect:i,cullRect:a,effects:o,pass:s,canvasContext:c,pickZ:l,preRenderStats:{},isPicking:!0};for(let e of o)e.useInPicking&&(d.preRenderStats[e.id]=e.preRender(d));let{decodePickingColor:f,stats:p}=this.pickLayersPass.render(d);this._updateStats(p);let{x:m,y:h,width:g,height:_}=i,v=u.colorAttachments[0]?.texture;if(!v)throw Error(`Picking framebuffer color attachment is missing`);let y=await this._readTextureDataAsync(v,{x:m,y:h,width:g,height:_},l?Float32Array:Uint8Array);if(!l){let e=!1;for(let t=3;t<y.length;t+=4)if(y[t]!==0){e=!0;break}!e&&y.length>0&&M.warn(`Async pick readback returned only zero alpha values`,{deviceRect:i,bytes:Array.from(y.subarray(0,Math.min(y.length,16)))})()}return{pickedColors:y,decodePickingColor:f}}async _readTextureDataAsync(e,t,n){let{width:r,height:i}=t,a=e.computeMemoryLayout(t),o=this.device.createBuffer({byteLength:a.byteLength,usage:D.COPY_DST|D.MAP_READ});try{e.readBuffer(t,o);let s=await o.readAsync(0,a.byteLength),c=n.BYTES_PER_ELEMENT;if(a.bytesPerRow%c!==0)throw Error(`Texture readback row stride ${a.bytesPerRow} is not aligned to ${c}-byte elements.`);let l=new n(s.buffer,s.byteOffset,a.byteLength/c),u=r*4,d=a.bytesPerRow/c;if(d<u)throw Error(`Texture readback row stride ${d} is smaller than packed row length ${u}.`);let f=new n(r*i*4);for(let e=0;e<i;e++){let t=e*d;f.set(l.subarray(t,t+u),e*u)}return f}finally{o.destroy()}}_drawAndSample({layers:e,views:t,viewports:n,onViewportActive:r,deviceRect:i,cullRect:a,effects:o,pass:s,canvasContext:c},l=!1){let u=l?this.depthFBO:this.pickingFBO,d={layers:e,layerFilter:this.layerFilter,views:t,viewports:n,onViewportActive:r,pickingFBO:u,deviceRect:i,cullRect:a,effects:o,pass:s,canvasContext:c,pickZ:l,preRenderStats:{},isPicking:!0};for(let e of o)e.useInPicking&&(d.preRenderStats[e.id]=e.preRender(d));let{decodePickingColor:f,stats:p}=this.pickLayersPass.render(d);this._updateStats(p);let{x:m,y:h,width:g,height:_}=i,v=new(l?Float32Array:Uint8Array)(g*_*4);return this.device.readPixelsToArrayWebGL(u,{sourceX:m,sourceY:h,sourceWidth:g,sourceHeight:_,target:v}),{pickedColors:v,decodePickingColor:f}}_updateStats(e){if(!this.stats)return;let t=0;for(let{visibleCount:n}of e)t+=n;this.stats.get(`Layers picked`).addCount(t)}_getDepthLayers(e,t,n){if(!n||!this.depthFBO)return[];let{pickedLayer:r}=e,i=r?.state?.terrainDrawMode===`drape`;return r&&!i?[r]:t.filter(e=>e.props.operation.includes(`terrain`))}_getPickingRect({deviceX:e,deviceY:t,deviceRadius:n,deviceWidth:r,deviceHeight:i}){let a=Math.max(0,e-n),o=Math.max(0,t-n),s=Math.min(r,e+n+1)-a,c=Math.min(i,t+n+1)-o;return s<=0||c<=0?null:{x:a,y:o,width:s,height:c}}},pE={"top-left":{top:0,left:0},"top-right":{top:0,right:0},"bottom-left":{bottom:0,left:0},"bottom-right":{bottom:0,right:0},fill:{top:0,left:0,bottom:0,right:0}},mE=`top-left`,hE=`root`,gE=class{constructor({deck:e,parentElement:t}){this.defaultWidgets=[],this.widgets=[],this.resolvedWidgets=[],this.containers={},this.lastViewports={},this.deck=e,t?.classList.add(`deck-widget-container`),this.parentElement=t}getWidgets(){return this.resolvedWidgets}setProps(e){if(e.widgets&&!j(e.widgets,this.widgets,1)){let t=e.widgets.filter(Boolean);this._setWidgets(t)}}finalize(){for(let e of this.getWidgets())this._removeWidget(e);this.defaultWidgets.length=0,this.resolvedWidgets.length=0;for(let e in this.containers)this.containers[e].remove()}addDefault(e){this.defaultWidgets.find(t=>t.id===e.id)||(this._addWidget(e),this.defaultWidgets.push(e),this._setWidgets(this.widgets))}onRedraw({viewports:e,layers:t,renderedLayers:n}){let r=e.reduce((e,t)=>(e[t.id]=t,e),{});for(let i of this.getWidgets()){let{viewId:a}=i;if(a){let e=r[a];e&&(i.onViewportChange&&i.onViewportChange(e),i.onRedraw?.({viewports:[e],layers:t,renderedLayers:n}))}else{if(i.onViewportChange)for(let t of e)i.onViewportChange(t);i.onRedraw?.({viewports:e,layers:t,renderedLayers:n})}}this.lastViewports=r,this._updateContainers()}onHover(e,t){for(let n of this.getWidgets()){let{viewId:r}=n;r&&r!==e.viewport?.id||n.onHover?.(e,t)}}getCanvasBounds(e){let t=(this.deck?.getCanvas?.())?.getBoundingClientRect(),n=this.parentElement?.getBoundingClientRect(),r=this.deck?.getCanvasContext?.(e?.id);if(r&&n){r.updatePosition();let[e,t]=r.getPosition(),[i,a]=r.getCSSSize();return{x:e-n.left,y:t-n.top,width:i,height:a}}return{x:t&&n?t.left-n.left:0,y:t&&n?t.top-n.top:0,width:t?.width||this.deck?.width||0,height:t?.height||this.deck?.height||0}}onEvent(e,t){let n=v5[t.type];if(n)for(let r of this.getWidgets()){let{viewId:i}=r;i&&i!==e.viewport?.id||r[n]?.(e,t)}}_setWidgets(e){let t=this.defaultWidgets.length,{matches:n,removed:r}=ow(this.resolvedWidgets,[...this.defaultWidgets,...e],`widgets`);this.resolvedWidgets.length=0,n.forEach(({item:e,previous:n,duplicate:r},i)=>{if(i<t){this.resolvedWidgets.push(e);return}if(r)return;let a=e;n?_E(n)!==_E(a)||n.viewId!==a.viewId||n.placement!==a.placement?(this._removeWidget(n),this._addWidget(a)):a!==n&&(n.setProps(a.props),a=n):this._addWidget(a),this.resolvedWidgets.push(a)});for(let e of r)this._removeWidget(e);this.widgets=e}_addWidget(e){let{viewId:t=null,placement:n=mE}=e,r=e.props._container??t;e.widgetManager=this,e.deck=this.deck,e.rootElement=e._onAdd({deck:this.deck,viewId:t}),e.rootElement&&this._getContainer(r,n).append(e.rootElement),e.updateHTML()}_removeWidget(e){e.onRemove?.(),e.rootElement&&e.rootElement.remove(),e.rootElement=void 0,e.deck=void 0,e.widgetManager=void 0}_getContainer(e,t){if(e&&typeof e!=`string`)return e;let n=e||hE,r=this.containers[n];r||(r=document.createElement(`div`),r.style.pointerEvents=`none`,r.style.position=`absolute`,r.style.overflow=`hidden`,n===hE&&Object.assign(r.style,{left:`0`,top:`0`,width:`100%`,height:`100%`}),this.parentElement?.append(r),this.containers[n]=r);let i=r.querySelector(`.${t}`);return i||(i=globalThis.document.createElement(`div`),i.className=t,i.style.position=`absolute`,i.style.zIndex=`2`,Object.assign(i.style,pE[t]),r.append(i)),i}_updateContainers(){for(let e in this.containers){let t=this.containers[e];if(e===hE){t.style.minWidth=`${this.deck.width}px`,t.style.minHeight=`${this.deck.height}px`;continue}let n=this.lastViewports[e];if(n){let e=this._getContainerBounds(n);t.style.display=`block`,t.style.left=`${e.x}px`,t.style.top=`${e.y}px`,t.style.width=`${e.width}px`,t.style.height=`${e.height}px`}else t.style.display=`none`}}_getContainerBounds(e){let t=this.getCanvasBounds(e);return{x:t.x+e.x,y:t.y+e.y,width:e.width,height:e.height}}};function _E(e){return e.constructor.defaultProps?.id}function vE(e,t){t&&Object.entries(t).map(([t,n])=>{t.startsWith(`--`)?e.style.setProperty(t,n):e.style[t]=n})}var yE=class{constructor(e){this.viewId=null;let{id:t,...n}=this.constructor.defaultProps,r=e&&Object.prototype.hasOwnProperty.call(e,`id`)?e.id:void 0;this.props=fT(t,n,e,{id:r||void 0}),this.id=this.props.id}setProps(e){let t=this.props,n=this.rootElement;n&&t.className!==e.className&&(t.className&&n.classList.remove(t.className),e.className&&n.classList.add(e.className)),n&&!j(t.style,e.style,1)&&(function(e,t){t&&Object.keys(t).map(t=>{t.startsWith(`--`)?e.style.removeProperty(t):e.style[t]=``})}(n,t.style),vE(n,e.style)),Object.assign(this.props,e),this.props.id||delete this.props.id,this.updateHTML()}updateHTML(){this.rootElement&&this.onRenderHTML(this.rootElement)}get viewIds(){return this.viewId?[this.viewId]:this.deck?.getViews().map(e=>e.id)??[]}getViewState(e){return this.deck?.viewManager?.getViewState(e)||{}}setViewState(e,t){this.deck?._onViewStateChange({viewId:e,viewState:t,interactionState:{}})}onCreateRootElement(){let e=[`deck-widget`,this.className,this.props.className],t=document.createElement(`div`);return e.filter(e=>typeof e==`string`&&e.length>0).forEach(e=>t.classList.add(e)),vE(t,this.props.style),t}_onAdd(e){return this.onAdd(e)??this.onCreateRootElement()}onAdd(e){}onRemove(){}onViewportChange(e){}onRedraw(e){}onHover(e,t){}onClick(e,t){}onDrag(e,t){}onDragStart(e,t){}onDragEnd(e,t){}};yE.defaultProps={id:`widget`,style:{},_container:null,className:``};var bE={zIndex:`1`,position:`absolute`,pointerEvents:`none`,color:`#a0a7b4`,backgroundColor:`#29323c`,padding:`10px`,top:`0`,left:`0`,display:`none`},xE=class extends yE{constructor(e={}){super(e),this.placement=`fill`,this.className=`deck-tooltip`,this.isVisible=!1,this.lastViewports={},this.pickViewport=null,this.lastInfo=null,this.setProps(e)}onCreateRootElement(){let e=document.createElement(`div`);return e.className=this.className,Object.assign(e.style,bE),e}onRenderHTML(e){}onViewportChange(e){let t=this.lastViewports[e.id];this.lastViewports[e.id]=e;let n=this.lastInfo?.viewport?.id,r=!!(this.pickViewport&&e.equals(this.pickViewport));!t||e.equals(t)||n&&n!==e.id||r||(this.isVisible&&this.setTooltip(null),this.lastInfo=null),this.lastViewport=e}onHover(e){let{deck:t}=this,n=t&&t.props.getTooltip;if(!n){this.lastInfo=null;return}this.lastInfo=e;let r=e.viewport?.id;this.pickViewport=r&&(t?.getViewports?.().find(e=>e.id===r)||this.lastViewports[r])||null;let i=n(e),a=this.widgetManager?.getCanvasBounds(e.viewport),o=e.x+(a?.x||0),s=e.y+(a?.y||0);this.setTooltip(i,o,s)}refresh(){this.lastInfo&&(this.deck?.props.getTooltip&&this.isPickCurrent()?this.onHover(this.lastInfo):(this.setTooltip(null),this.lastInfo=null))}isPickCurrent(){let e=this.lastInfo?.viewport?.id,t=this.deck?.getViewports?.();if(!e||!t)return!0;let n=t.find(t=>t.id===e);return n?!this.pickViewport||n.equals(this.pickViewport):!1}setTooltip(e,t,n){let r=this.rootElement;if(r){if(typeof e==`string`)r.innerText=e;else if(e)e.element?(r.childNodes.length!==1||r.firstChild!==e.element)&&r.replaceChildren(e.element):(e.text&&(r.innerText=e.text),e.html&&(r.innerHTML=e.html)),e.className&&(r.className=e.className);else{this.isVisible=!1,r.style.display=`none`;return}this.isVisible=!0,r.style.display=`block`,r.style.transform=`translate(${t}px, ${n}px)`,e&&typeof e==`object`&&`style`in e&&Object.assign(r.style,e.style)}}};xE.defaultProps={...yE.defaultProps,id:`default-tooltip`};var SE=class{constructor(e){this.targets={},this.order=[],this.eventManagers={},this._eventRootToCanvasId=new WeakMap,this._createEventManager=e.createEventManager,this._getEventRoot=e.getEventRoot}finalize(){for(let e of Object.values(this.targets))e.eventManager.destroy(),e.presentationContext.destroy();this.targets={},this.order=[],this.eventManagers={},this._eventRootToCanvasId=new WeakMap}syncCanvasEntries(e){let t=this._normalizeCanvasList(e.canvases),n={},r=[],i=new Map;for(let{canvas:e}of t){let t=this._getEventRoot(e);i.set(t,(i.get(t)||0)+1)}for(let{id:a,canvas:o}of t){let t=this._getEventRoot(o),s=i.get(t)===1?t:o,c=this.targets[a];if(!c||c.device!==e.device||c.canvas!==o||c.eventRoot!==s){c?.eventManager.destroy(),c?.presentationContext.destroy();let t=e.device.createPresentationContext({id:a,canvas:o,useDevicePixels:e.useDevicePixels,autoResize:!0});c={id:a,device:e.device,canvas:o,eventRoot:s,presentationContext:t,eventManager:this._createEventManager(s)}}this._eventRootToCanvasId.set(s,a),this._eventRootToCanvasId.set(o,a),n[a]=c,r.push(a)}for(let[e,t]of Object.entries(this.targets))n[e]||(t.eventManager.destroy(),t.presentationContext.destroy());this.targets=n,this.order=r;let a=Object.fromEntries(Object.entries(n).map(([e,t])=>[e,t.eventManager]));this._haveSameEventManagers(a)||(this.eventManagers=a)}getCanvasIdFromEvent(e){return e?this._eventRootToCanvasId.get(e):void 0}getTarget(e){return this.targets[e||this.order[0]||`default-canvas`]||null}_normalizeCanvasList(e=[]){let t=new Set;return e.map((e,n)=>{let r,i;return typeof e==`string`?(r=document.getElementById(e),L(r,`Canvas with id ${e} not found`),i=e):(r=e,i=r.id||`deckgl-canvas-${n}`),L(!t.has(i),`Duplicate canvas id ${i}`),t.add(i),{id:i,canvas:r}})}_haveSameEventManagers(e){let t=Object.keys(e),n=Object.keys(this.eventManagers);return t.length===n.length&&t.every(t=>e[t]===this.eventManagers[t])}};function CE(e){try{return e.getDefaultCanvasContext().canvas}catch{return null}}var wE=new WeakMap;function TE({canvas:e,device:t,ownsCanvas:n}){t.then(t=>{if(!t)return;let r=!n&&t.type===`webgl`&&t.ownsHandle,i=()=>{if(r&&`isConnected`in e&&e.isConnected)return;let n=wE.get(e);n?(n.teardowns??=new Map).set(t,i):t.destroy()};r?setTimeout(i,0):i()})}function EE(e){let t=e.props.requiredFeatures?.filter(t=>!e.features.has(t));if(t?.length)throw e.destroy(),Error(`Missing required features: ${t.join(`, `)}`)}var eD={WEBGL_depth_texture:{UNSIGNED_INT_24_8_WEBGL:34042},OES_element_index_uint:{},OES_texture_float:{},OES_texture_half_float:{HALF_FLOAT_OES:5131},EXT_color_buffer_float:{},OES_standard_derivatives:{FRAGMENT_SHADER_DERIVATIVE_HINT_OES:35723},EXT_frag_depth:{},EXT_blend_minmax:{MIN_EXT:32775,MAX_EXT:32776},EXT_shader_texture_lod:{}},tD=e=>({drawBuffersWEBGL(t){return e.drawBuffers(t)},COLOR_ATTACHMENT0_WEBGL:36064,COLOR_ATTACHMENT1_WEBGL:36065,COLOR_ATTACHMENT2_WEBGL:36066,COLOR_ATTACHMENT3_WEBGL:36067}),nD=e=>({VERTEX_ARRAY_BINDING_OES:34229,createVertexArrayOES(){return e.createVertexArray()},deleteVertexArrayOES(t){return e.deleteVertexArray(t)},isVertexArrayOES(t){return e.isVertexArray(t)},bindVertexArrayOES(t){return e.bindVertexArray(t)}}),rD=e=>({VERTEX_ATTRIB_ARRAY_DIVISOR_ANGLE:35070,drawArraysInstancedANGLE(...t){return e.drawArraysInstanced(...t)},drawElementsInstancedANGLE(...t){return e.drawElementsInstanced(...t)},vertexAttribDivisorANGLE(...t){return e.vertexAttribDivisor(...t)}});function iD(e=!0){let t=HTMLCanvasElement.prototype;!e&&t.originalGetContext?(t.getContext=t.originalGetContext,t.originalGetContext=void 0):(t.originalGetContext=t.getContext,t.getContext=function(e,t){if(e===`webgl`||e===`experimental-webgl`){let e=this.originalGetContext(`webgl2`,t);return e instanceof HTMLElement&&function(e){e.getExtension(`EXT_color_buffer_float`);let t={...eD,WEBGL_disjoint_timer_query:e.getExtension(`EXT_disjoint_timer_query_webgl2`),WEBGL_draw_buffers:tD(e),OES_vertex_array_object:nD(e),ANGLE_instanced_arrays:rD(e)},n=e.getExtension.bind(e);e.getExtension=function(e){return n(e)||(e in t?t[e]:null)};let r=e.getSupportedExtensions;e.getSupportedExtensions=function(){return(r.apply(e)||[])?.concat(Object.keys(t))}}(e),e}return this.originalGetContext(e,t)})}var aD=1,oD=new class extends m_{type=`webgl`;enforceWebGL2(e){iD(e)}isSupported(){return typeof WebGL2RenderingContext<`u`}isDeviceHandle(e){return typeof WebGL2RenderingContext<`u`&&e instanceof WebGL2RenderingContext||(typeof WebGLRenderingContext<`u`&&e instanceof WebGLRenderingContext&&O.warn(`WebGL1 is not supported`,e)(),!1)}async attach(e,t={}){let{WebGLDevice:n}=await nt(async()=>{let{WebGLDevice:e}=await import(`./webgl-device-D8G5MGBt.js`);return{WebGLDevice:e}},__vite__mapDeps([0,1,2,3,4]),import.meta.url);if(e instanceof n)return e;let r=n.getDeviceFromContext(e);if(r)return r;if(!(typeof WebGL2RenderingContext<`u`&&e instanceof WebGL2RenderingContext||e&&typeof e.createVertexArray==`function`))throw Error(`Invalid WebGL2RenderingContext`);t=sD(t),await cD(t);let i=t.createCanvasContext===!0?{}:t.createCanvasContext;return new n({...t,_handle:e,createCanvasContext:{canvas:e.canvas,autoResize:!1,...i}})}async create(e={}){let{WebGLDevice:t}=await nt(async()=>{let{WebGLDevice:e}=await import(`./webgl-device-D8G5MGBt.js`);return{WebGLDevice:e}},__vite__mapDeps([0,1,2,3,4]),import.meta.url);e=sD(e),await cD(e);try{let n=new t(e);EE(n),O.groupCollapsed(aD,`WebGLDevice ${n.id} created`)();let r=`${n._reused?`Reusing`:`Created`} device with WebGL2 ${n.props.debug?`debug `:``}context: ${n.info.vendor}, ${n.info.renderer} for canvas: ${n.canvasContext.id}`;return O.probe(aD,r)(),O.table(aD,n.info)(),n}finally{O.groupEnd(aD)(),O.info(aD,`%cWebGL call tracing: luma.log.set('debug-webgl') `,`color: white; background: blue; padding: 2px 6px; border-radius: 3px;`)()}}};function sD(e){return{...e,debug:e.debug??ve.defaultProps.debug,debugWebGL:e.debugWebGL??ve.defaultProps.debugWebGL,debugSpectorJS:e.debugSpectorJS??!!O.get(`debug-spectorjs`)}}async function cD(e){let t=[];(e.debugWebGL||e.debug)&&t.push(he()),e.debugSpectorJS&&t.push(fe(e));let n=await Promise.allSettled(t);for(let e of n)e.status===`rejected`&&O.error(`Failed to initialize debug libraries ${e.reason}`)()}var lD=`webgl`;function uD(e,t=[]){return[...[oD].filter(e=>!t.some(t=>t.type===e.type)),...t].map(t=>({type:t.type,get pageLoaded(){return t.pageLoaded},isSupported:()=>t.isSupported(),isDeviceHandle:e=>t.isDeviceHandle(e),attach:(e,n)=>t.attach(e,n),create:n=>t.create({...n,ownsHandle:n.ownsHandle??(e||t.type!==`webgl`),createCanvasContext:t.type===`webgpu`&&typeof n.createCanvasContext==`object`?{alphaMode:`premultiplied`,...n.createCanvasContext}:n.createCanvasContext})}))}var dD=`_createdByDeck`;function fD(){}var pD=e=>typeof e?.then==`function`;function mD({deviceProps:e,debug:t}={}){return{_reuseDevices:!0,...e,debug:e?.debug??t}}var hD={sqlFunctions:[],id:``,width:`100%`,height:`100%`,style:null,viewState:null,initialViewState:null,pickingRadius:0,pickAsync:`auto`,layerFilter:null,normalizedColors:!1,parameters:{},parent:null,device:null,deviceProps:{},canvas:null,_canvases:null,layers:[],effects:[],views:null,controller:null,useDevicePixels:!0,touchAction:`none`,eventRecognizerOptions:{},_framebuffer:null,_animate:!1,_pickable:!0,_typedArrayManagerProps:{},_customRender:null,widgets:[],onDeviceInitialized:fD,onResize:fD,onViewStateChange:fD,onInteractionStateChange:fD,onBeforeRender:fD,onAfterRender:fD,onLoad:fD,onError:e=>M.error(e.message,e.cause)(),onHover:null,onClick:null,onDragStart:null,onDrag:null,onDragEnd:null,_onMetrics:null,getCursor:({isDragging:e})=>e?`grabbing`:`grab`,getTooltip:null,debug:!1,drawPickingColors:!1};function gD(e){let t={...e};for(let e in t)t[e]===void 0&&Object.prototype.hasOwnProperty.call(hD,e)&&(t[e]=hD[e]);return t}var _D=class{constructor(e){this.width=0,this.height=0,this.userData={},this.device=null,this.canvas=null,this.viewManager=null,this.layerManager=null,this.effectManager=null,this.deckRenderer=null,this.deckPicker=null,this.eventManager=null,this.eventManagers={},this.widgetManager=null,this.tooltip=null,this.animationLoop=null,this._canvasContext=null,this._deviceResizeHandler=null,this.cursorState={isHovering:!1,isDragging:!1},this.stats=new le({id:`deck.gl`}),this.metrics={fps:0,setPropsTime:0,layersCount:0,drawLayersCount:0,updateLayersCount:0,updateAttributesCount:0,updateAttributesTime:0,framesRedrawn:0,pickTime:0,pickCount:0,pickLayersCount:0,gpuTime:0,gpuTimePerFrame:0,cpuTime:0,cpuTimePerFrame:0,bufferMemory:0,textureMemory:0,renderbufferMemory:0,gpuMemory:0},this._metricsCounter=0,this._hoverPickSequence=0,this._pointerDownPickSequence=0,this._needsRedraw=`Initial render`,this._canvasManager=new SE({createEventManager:e=>this._createEventManager(e),getEventRoot:e=>this._getEventRoot(e)}),this._ownedCanvas=null,this._ownedCanvasNeedsSize=!1,this._createdDevice=null,this._usedCanvas=null,this._pickRequest={mode:`hover`,x:-1,y:-1,radius:0,canvasId:void 0,event:null,unproject3D:!1},this._lastPointerDownInfo=null,this._lastPointerDownInfoPromise=null,this._onPointerMove=e=>{let{_pickRequest:t}=this,n=this._getCanvasIdFromEvent(e);if(e.type===`pointerleave`)t.x=-1,t.y=-1,t.radius=0,t.canvasId=n;else if(e.leftButton||e.rightButton)return;else{let r=e.offsetCenter;if(!r)return;t.x=r.x,t.y=r.y,t.radius=this.props.pickingRadius,t.canvasId=n}this.layerManager?.setMousePosition({x:t.x,y:t.y}),t.event=e},this._onEvent=e=>{let t=v5[e.type],n=e.offsetCenter,r=this._getCanvasIdFromEvent(e);if(!t||!n||!this.layerManager)return;let i=this.layerManager.getLayers(),a=this._getInternalPickingMode();if(a){if(a===`sync`){let t=e.type===`click`&&this._shouldUnproject3D(i)?this._getFirstPickedInfo(this._pickPointSync(this._getPointPickOptions(n.x,n.y,{unproject3D:!0,canvasId:r},i))):this._getLastPointerDownPickingInfo(n.x,n.y,r,i);this._dispatchPickingEvent(t,e)}else(this._lastPointerDownInfoPromise||Promise.resolve(this._getLastPointerDownPickingInfo(n.x,n.y,r,i))).then(t=>{this._dispatchPickingEvent(t,e)}).catch(e=>this.props.onError?.(e))}},this._onPointerDown=e=>{let t=e.offsetCenter,n=this._getCanvasIdFromEvent(e);if(!t)return;let r=this._getInternalPickingMode();if(!r)return;let i=this.layerManager?.getLayers()||[],a=++this._pointerDownPickSequence;if(r===`sync`){let e=this._pickPointSync({x:t.x,y:t.y,canvasId:n,radius:this.props.pickingRadius}),r=this._getFirstPickedInfo(e);this._lastPointerDownInfo=r,this._lastPointerDownInfoPromise=Promise.resolve(r);return}let o=this._pickPointAsync(this._getPointPickOptions(t.x,t.y,{canvasId:n},i)).then(e=>this._getFirstPickedInfo(e)).then(e=>(a===this._pointerDownPickSequence&&(this._lastPointerDownInfo=e),e)).catch(e=>{this.props.onError?.(e);let r=this.deckPicker&&this.viewManager?this._getLastPointerDownPickingInfo(t.x,t.y,n,i):{};return a===this._pointerDownPickSequence&&(this._lastPointerDownInfo=r),r});this._lastPointerDownInfo=null,this._lastPointerDownInfoPromise=o};let t=e;this.props={...hD,...gD(e)},e=this.props,this._validateCanvasConfiguration(e),e.viewState&&e.initialViewState&&M.warn("View state tracking is disabled. Use either `initialViewState` for auto update or `viewState` for manual update.")(),this.viewState=this.props.initialViewState;let n=e.device??null;pD(n)?this._isMultiCanvasMode()&&(n=n.then(e=>(this._validateCanvasConfiguration({...this.props,device:e}),e))):n&&(this.device=n,this._setDeviceCanvasContext(n),this._useCanvas(CE(n))),n||=this._createDevice(e),this.animationLoop=this._createAnimationLoop(n,e),this.setProps(t),e._typedArrayManagerProps&&iS.setOptions(e._typedArrayManagerProps);let r=this.animationLoop;pD(n)?n.then(e=>{this.animationLoop===r&&(this._usedCanvas||this._useCanvas(CE(e)),r.start())},t=>{this.animationLoop===r&&e.onError?.(t)}):r.start()}finalize(){this._restoreDeviceResizeHandler(),this.animationLoop?.stop(),this.animationLoop?.destroy(),this.animationLoop=null,this._hoverPickSequence++,this._pointerDownPickSequence++,this._lastPointerDownInfo=null,this._lastPointerDownInfoPromise=null,this.layerManager?.finalize(),this.layerManager=null,this.viewManager?.finalize(),this.viewManager=null,this.effectManager?.finalize(),this.effectManager=null,this.deckRenderer?.finalize(),this.deckRenderer=null,this.deckPicker?.finalize(),this.deckPicker=null,Object.keys(this._canvasManager.targets).length||this.eventManager?.destroy(),this.eventManager=null,this.eventManagers={},this.widgetManager?.finalize(),this.widgetManager=null,this.tooltip=null,this._canvasManager.finalize(),this._isMultiCanvasMode()?this.canvas=null:this.canvas&&this.canvas===this._ownedCanvas&&(this.canvas.parentElement?.removeChild(this.canvas),this.canvas=null,this._ownedCanvas=null),this._canvasContext=null,this._useCanvas(null),this._createdDevice&&=(TE(this._createdDevice),null)}setProps(e){this.stats.get(`setProps Time`).timeStart(),(e=gD(e)).initialViewState&&!j(this.props.initialViewState,e.initialViewState,3)&&(this.viewState=e.initialViewState),L(!(`_canvases`in e)||Array.isArray(e._canvases)===this._isMultiCanvasMode());let t=`getTooltip`in e&&e.getTooltip!==this.props.getTooltip,{device:n}=this.props;e.device&&e.device!==n&&e.device!==this.device&&M.warn("Deck: `device` is fixed at construction. Create a new Deck to switch devices.")(),Object.assign(this.props,e),this.props.device=n,this._validateCanvasConfiguration(this.props),this._validateInternalPickingMode(),this.device&&this._isMultiCanvasMode()&&this._syncCanvasTargets(),this._setCanvasSize(this.props),this._canvasContext&&this.canvas&&!this.canvas.isConnected&&(`width`in e||`height`in e)&&this._updateCanvasSize();let r=Object.create(this.props);if(Object.assign(r,{views:this._getViews(),width:this.width,height:this.height,viewState:this._getViewState(),eventManagers:this.eventManagers}),this.animationLoop?.setProps(r),e.useDevicePixels!==void 0&&this._canvasContext?.setProps){this._canvasContext.setProps({useDevicePixels:e.useDevicePixels});for(let t of Object.values(this._canvasManager.targets))t.presentationContext.setProps({useDevicePixels:e.useDevicePixels})}this.layerManager&&(this.viewManager.setProps(r),this.layerManager.setViewports(this.getViewports(),this.viewManager.views),this.layerManager.setProps(r),this.effectManager.setProps(r),this.deckRenderer.setProps(r),this.deckPicker.setProps(r),this.widgetManager.setProps(r)),t&&this.tooltip?.refresh(),this.stats.get(`setProps Time`).timeEnd()}needsRedraw(e={clearRedrawFlags:!1}){if(!this.layerManager)return!1;if(this.props._animate)return`Deck._animate`;let t=this._needsRedraw;e.clearRedrawFlags&&(this._needsRedraw=!1);let n=this.viewManager.needsRedraw(e),r=this.layerManager.needsRedraw(e),i=this.effectManager.needsRedraw(e),a=this.deckRenderer.needsRedraw(e);return t=t||n||r||i||a}redraw(e){if(!this.layerManager)return;let t=this._ownedCanvas;if(this._ownedCanvasNeedsSize&&t&&this.canvas===t){let e=this._canvasContext;if(!e?.isInitialized||t.clientWidth<=0||t.clientHeight<=0)return;let[n,r]=e.getCSSSize();if(n<=0||r<=0)return;this._ownedCanvasNeedsSize=!1}let n=this.needsRedraw({clearRedrawFlags:!0});(n=e||n)&&(this.stats.get(`Redraw Count`).incrementCount(),this.props._customRender?this.props._customRender(n):this._drawLayers(n))}get isInitialized(){return this.viewManager!==null}getViews(){return this.viewManager?.views??[]}getView(e){return this.viewManager?.getView(e)}getViewports(e){return this.viewManager?.getViewports(e)??[]}getCanvas(){return this.canvas}getCanvasContext(e){let t=e?this.viewManager?.getView(e)?.props.canvasId:void 0;return this._getCanvasContext(t)}getEventManager(e){if(!e||!this.viewManager)return this.eventManager;let t=this.viewManager.getCanvasId(e)||`default-canvas`;return this.eventManagers[t]||this.eventManager}async pickObjectAsync(e){if(!this.deckPicker)return null;let t=(await this._pickAsync(`pickObjectAsync`,`pickObject Time`,e)).result;return t.length?t[0]:null}async pickObjectsAsync(e){return this.deckPicker?await this._pickAsync(`pickObjectsAsync`,`pickObjects Time`,e):[]}pickObject(e){if(!this.deckPicker)return null;let t=this._pick(`pickObject`,`pickObject Time`,e).result;return t.length?t[0]:null}pickMultipleObjects(e){return this.deckPicker?(e.depth=e.depth||10,this._pick(`pickObject`,`pickMultipleObjects Time`,e).result):[]}pickObjects(e){return this.deckPicker?this._pick(`pickObjects`,`pickObjects Time`,e):[]}_pickPositionForController(e,t,n){return this._getInternalPickingMode()===`sync`?this.pickObject({x:e,y:t,radius:0,unproject3D:!0,canvasId:n?this.viewManager?.getCanvasId(n):void 0}):null}_getTransitionTarget(e){return this.viewManager?.getTransitionTarget(e)??null}_addResources(e,t=!1){for(let n in e)this.layerManager.resourceManager.add({resourceId:n,data:e[n],forceUpdate:t})}_removeResources(e){for(let t of e)this.layerManager.resourceManager.remove(t)}_addDefaultEffect(e){this.effectManager.addDefaultEffect(e)}_addDefaultShaderModule(e){this.layerManager.addDefaultShaderModule(e)}_removeDefaultShaderModule(e){this.layerManager?.removeDefaultShaderModule(e)}_addDefaultShaderPlugin(e){this.layerManager.addDefaultShaderPlugin(e)}_removeDefaultShaderPlugin(e){this.layerManager?.removeDefaultShaderPlugin(e)}_resolveInternalPickingMode(){let{pickAsync:e}=this.props,t=this.device?.type||this.props.deviceProps?.type;if(e===`auto`)return t===`webgpu`?`async`:`sync`;if(e===`sync`&&t===`webgpu`)throw Error('`pickAsync: "sync"` is not supported when Deck is using a WebGPU device.');return e}_getInternalPickingMode(){try{return this._resolveInternalPickingMode()}catch(e){return this.props.onError?.(e),null}}_validateInternalPickingMode(){this._getInternalPickingMode()}_getFirstPickedInfo({result:e,emptyInfo:t}){return e[0]||t}_shouldUnproject3D(e=this.layerManager?.getLayers()||[]){return e.some(e=>e.props.pickable===`3d`)}_getPointPickOptions(e,t,n={},r=this.layerManager?.getLayers()||[]){return{x:e,y:t,canvasId:n.canvasId,radius:this.props.pickingRadius,unproject3D:this._shouldUnproject3D(r),...n}}_pickPointSync(e){return this._pick(`pickObject`,`pickObject Time`,e)}_pickPointAsync(e){return this._pickAsync(`pickObjectAsync`,`pickObject Time`,e)}_getLastPointerDownPickingInfo(e,t,n,r=this.layerManager?.getLayers()||[]){return this.deckPicker.getLastPickedObject({x:e,y:t,layers:r,viewports:this.getViewports({x:e,y:t,canvasId:n})},this._lastPointerDownInfo)}_applyHoverCallbacks({result:e,emptyInfo:t},n){if(!this.widgetManager)return;this.cursorState.isHovering=e.some(e=>e.picked);let r=t,i=!1;for(let t of e)r=t,i=t.layer?.onHover(t,n)||i;i||(this.props.onHover?.(r,n),this.widgetManager.onHover(r,n))}_dispatchPickingEvent(e,t){if(!this.layerManager||!this.widgetManager)return;let n=v5[t.type];if(!n)return;let{layer:r}=e,i=r&&(r[n]||r.props[n]),a=this.props[n],o=!1;i&&(o=i.call(r,e,t)),o||(a?.(e,t),this.widgetManager.onEvent(e,t))}_pickAsync(e,t,n){L(this.deckPicker);let{stats:r}=this,i=this._isMultiCanvasMode()?n.canvasId||this._getDefaultCanvasId():n.canvasId,a=this._getCanvasContext(i)||void 0;r.get(`Pick Count`).incrementCount(),r.get(t).timeStart(),this._resizeForCanvasTarget(i);let o=this.deckPicker[e]({layers:this.layerManager.getLayers(n),views:this.viewManager.getViews(),viewports:this.getViewports({...n,canvasId:i}),onViewportActive:this.layerManager.activateViewport,effects:this.effectManager.getEffects(),...n,canvasId:i,canvasContext:a});return r.get(t).timeEnd(),o}_pick(e,t,n){L(this.deckPicker);let{stats:r}=this,i=this._isMultiCanvasMode()?n.canvasId||this._getDefaultCanvasId():n.canvasId,a=this._getCanvasContext(i)||void 0;r.get(`Pick Count`).incrementCount(),r.get(t).timeStart(),this._resizeForCanvasTarget(i);let o=this.deckPicker[e]({layers:this.layerManager.getLayers(n),views:this.viewManager.getViews(),viewports:this.getViewports({...n,canvasId:i}),onViewportActive:this.layerManager.activateViewport,effects:this.effectManager.getEffects(),...n,canvasId:i,canvasContext:a});return r.get(t).timeEnd(),o}_createCanvas(e){let t=e.canvas;return typeof t==`string`&&(t=document.getElementById(t),L(t)),t?this._ownedCanvas=null:(t=document.createElement(`canvas`),t.id=e.id||`deckgl-overlay`,e.width&&typeof e.width==`number`&&(t.width=e.width),e.height&&typeof e.height==`number`&&(t.height=e.height),(e.parent||document.body).appendChild(t),this._ownedCanvas=t,this._ownedCanvasNeedsSize=typeof e.width!=`number`||typeof e.height!=`number`),Object.assign(t.style,e.style),t===this._ownedCanvas&&this._setCanvasSize(this.props,t),t}_isMultiCanvasMode(){return Array.isArray(this.props._canvases)}_getDefaultCanvasId(){return this._canvasManager.order[0]||`default-canvas`}_validateCanvasConfiguration(e){if(!Array.isArray(e._canvases))return;L(!e.canvas);let t=e.device;t&&!pD(t)&&L(!t.canvasContext||t.getDefaultCanvasContext().offscreenCanvas)}_createEventManager(e){let t=new g5(e,{touchAction:this.props.touchAction,recognizers:Object.keys(y5).map(e=>{let[t,n,r,i]=y5[e],a=this.props.eventRecognizerOptions?.[e];return{recognizer:new t({...n,...a,event:e}),recognizeWith:r,requireFailure:i}}),events:{pointerdown:this._onPointerDown,pointermove:this._onPointerMove,pointerleave:this._onPointerMove}});for(let e in v5)e===`dblclick`?t.watch(e,this._onEvent):t.on(e,this._onEvent);return t}_getEventRoot(e){return e.closest(`.deck-events-root`)||this.props.parent?.querySelector(`.deck-events-root`)||e}_syncCanvasTargets(){if(!this.device||!this._isMultiCanvasMode())return;this._canvasManager.syncCanvasEntries({device:this.device,canvases:this.props._canvases||[],useDevicePixels:this.props.useDevicePixels}),this.eventManagers=this._canvasManager.eventManagers;let e=this._getDefaultCanvasId();this.eventManager=this.eventManagers[e]||null,this.canvas=this._canvasManager.targets[e]?.canvas||null}_setCanvasContext(e){this._canvasContext=e,`style`in e.canvas&&(this.canvas=e.canvas)}_setDeviceCanvasContext(e){let t=e.getDefaultCanvasContext();this._setCanvasContext(t),this._setDeviceResizeHandler(e)}_setDeviceResizeHandler(e){if(this._deviceResizeHandler?.device===e)return;this._restoreDeviceResizeHandler();let t=e=>{this._isMultiCanvasMode()?this._updateMultiCanvasDimensions():e===this._canvasContext&&this._canvasContext&&this._onCanvasContextResize(this._canvasContext)};e.props.onResize=t,this._deviceResizeHandler={device:e,onResize:t}}_restoreDeviceResizeHandler(){let e=this._deviceResizeHandler;e&&e.device.props?.onResize===e.onResize&&(e.device.props.onResize=fD),this._deviceResizeHandler=null}_setCanvasSize(e,t=this.canvas){if(this._isMultiCanvasMode()||!t)return;let{width:n,height:r}=e;if(n||n===0){let e=Number.isFinite(n)?`${n}px`:n;t.style.width=e}if(r||r===0){let n=Number.isFinite(r)?`${r}px`:r;t.style.position=e.style?.position||`absolute`,t.style.height=n}}_getCanvasIdFromEvent(e){return this._canvasManager.getCanvasIdFromEvent(e?.rootElement)}_getCanvasContext(e){return this._canvasManager.getTarget(e)?.presentationContext||this._canvasContext}_resizeForCanvasTarget(e){let t=this._canvasManager.getTarget(e);if(!t||!this.device?.canvasContext)return;let[n,r]=t.presentationContext.getDrawingBufferSize();this.device.canvasContext.setDrawingBufferSize(n,r)}_createDeviceCanvas(e){if(this._isMultiCanvasMode()){let t=globalThis.OffscreenCanvas;if(!t)throw Error("`_canvases` requires OffscreenCanvas support.");return new t(typeof e.width==`number`&&Number.isFinite(e.width)?e.width:1,typeof e.height==`number`&&Number.isFinite(e.height)?e.height:1)}return this._createCanvas(e)}_updateCanvasSize(e=this._canvasContext){if(this._isMultiCanvasMode()){this._updateMultiCanvasDimensions();return}let{canvas:t}=this,[n,r]=e?e.getCSSSize():[t?.clientWidth??t?.width??0,t?.clientHeight??t?.height??0];t&&!t.isConnected&&(typeof this.props.width==`number`&&(n=this.props.width),typeof this.props.height==`number`&&(r=this.props.height)),(n!==this.width||r!==this.height)&&(this.width=n,this.height=r,this.viewManager?.setProps({width:n,height:r}),this.layerManager?.setViewports(this.getViewports(),this.viewManager.views),this.props.onResize({width:n,height:r},e||void 0))}_onCanvasContextResize(e){this._needsRedraw=`Canvas resized`,this._updateCanvasSize(e)}_updateMultiCanvasDimensions(){let[e,t]=this._getCanvasContext()?.getCSSSize()||[0,0];(e!==this.width||t!==this.height)&&(this.width=e,this.height=t,this.props.onResize({width:e,height:t})),this._needsRedraw=`Canvas resized`,this.viewManager?.setNeedsUpdate(`Canvas resized`),this.viewManager?.setProps({width:this.width,height:this.height})}_createAnimationLoop(e,t){let{onError:n}=t;return new p0({device:e,autoResizeViewport:!1,onInitialize:e=>this._setDevice(e.device),onRender:this._onRenderFrame.bind(this),onError:n})}_useCanvas(e){e!==this._usedCanvas&&(this._usedCanvas&&function(e){let t=wE.get(e);if(t&&--t.count===0){wE.delete(e);for(let e of t.teardowns?.values()??[])e()}}(this._usedCanvas),e&&function(e){let t=wE.get(e);t?t.count++:wE.set(e,{count:1})}(e),this._usedCanvas=e)}_createDevice(e){let t=this.props.deviceProps?.createCanvasContext,n=typeof t==`object`?t:void 0,r=mD(e),i=this._createDeviceCanvas(e),a=this._isMultiCanvasMode()||i===this._ownedCanvas,o=x_.createDevice({...r,type:r.type??lD,adapters:uD(a,r.adapters),createCanvasContext:{...n,canvas:i,useDevicePixels:this.props.useDevicePixels,autoResize:!0},[dD]:!0});return this._useCanvas(i),this._createdDevice={canvas:i,device:o.then(e=>e.props[dD]?e:null,()=>null),ownsCanvas:a},o}_getViewState(){return this.props.viewState||this.viewState}_getViews(){let{views:e}=this.props,t=Array.isArray(e)?[...e]:e?[e]:[new eE({id:`default-view`})];return t.length&&this.props.controller&&(t[0]=t[0].clone({controller:this.props.controller})),t}_onContextLost(){let{onError:e}=this.props;this.animationLoop&&e&&e(Error(`WebGL context is lost`))}_pickAndCallback(){let{_pickRequest:e}=this;if(e.event){let t=e.event,n=this.layerManager?.getLayers()||[],r=this._getPointPickOptions(e.x,e.y,{canvasId:e.canvasId,radius:e.radius,mode:e.mode},n),i=this._getInternalPickingMode(),a=++this._hoverPickSequence;if(e.event=null,e.canvasId=void 0,!i)return;if(i===`sync`){this._applyHoverCallbacks(this._pickPointSync(r),t);return}this._pickPointAsync(r).then(({result:e,emptyInfo:n})=>{a===this._hoverPickSequence&&this._applyHoverCallbacks({result:e,emptyInfo:n},t)}).catch(e=>this.props.onError?.(e))}}_updateCursor(){let e=this.props.getCursor(this.cursorState);if(this._isMultiCanvasMode()){for(let t of Object.values(this._canvasManager.targets))t.canvas.style.cursor!==e&&(t.canvas.style.cursor=e);return}let t=this.props.parent||this.canvas;t&&t.style.cursor!==e&&(t.style.cursor=e)}_setDevice(e){if(this.device=e,this._validateInternalPickingMode(),!this.animationLoop)return;if(this._setDeviceCanvasContext(e),this._isMultiCanvasMode()?this._syncCanvasTargets():this.canvas&&!this.canvas.isConnected&&this.props.parent&&this.props.parent.insertBefore(this.canvas,this.props.parent.firstChild),this.device.type===`webgl`){let{gl:e}=this.device;this.device.setParametersWebGL({blend:!0,blendFunc:[770,771,1,771],polygonOffsetFill:!0,depthTest:!0,depthFunc:515})}this.props.onDeviceInitialized?.(this.device);let t=new l0;if(t.play(),this.animationLoop.attachTimeline(t),!this._isMultiCanvasMode()){let e=this.canvas&&this._getEventRoot(this.canvas);L(e),this.eventManager=this._createEventManager(e),this.eventManagers={[tT]:this.eventManager}}this.viewManager=new nT({timeline:t,eventManager:this.eventManager,eventManagers:this.eventManagers,getCanvasContext:this._isMultiCanvasMode()?this.getCanvasContext.bind(this):void 0,onViewStateChange:this._onViewStateChange.bind(this),onInteractionStateChange:this._onInteractionStateChange.bind(this),onViewRemoved:e=>this.layerManager?.projectionScaleResources.delete(e),onError:e=>this.props.onError?.(e),pickPosition:this._pickPositionForController.bind(this),views:this._getViews(),viewState:this._getViewState(),width:this.width,height:this.height});let n=this.viewManager.getViewports()[0];this.layerManager=new aw(this.device,{deck:this,stats:this.stats,viewport:n,timeline:t}),this.effectManager=new nE({deck:this,device:this.device}),this.deckRenderer=new aE(this.device,{stats:this.stats}),this.deckPicker=new fE(this.device,{stats:this.stats});let r=this.props.parent?.querySelector(`.deck-widgets-root`)||(this._isMultiCanvasMode()?this.props.parent||this.canvas?.parentElement:null)||this.canvas?.parentElement;this.widgetManager=new gE({deck:this,parentElement:r}),this.tooltip=new xE,this.widgetManager.addDefault(this.tooltip),this.setProps({}),this._updateCanvasSize(this._canvasContext),this.props.onLoad()}_drawLayers(e,t){let{device:n}=this.layerManager.context;this.props.onBeforeRender({device:n});let r=new Map,i={framebuffer:this.props._framebuffer,layers:this.layerManager.getLayers(),viewports:this.viewManager.getViewports(),onViewportActive:this.layerManager.activateViewport,views:this.viewManager.getViews(),pass:`screen`,effects:this.effectManager.getEffects(),...t,onLayerEligible:(e,t)=>{let n=r.get(t);n||(n=new Set,r.set(t,n)),n.add(e)}};if(this._isMultiCanvasMode()&&i.pass===`screen`&&!i.framebuffer&&this._canvasManager.order.length)for(let e of this._canvasManager.order){let t=i.viewports.filter(t=>this.viewManager.getCanvasId(t.id)===e),n=this._canvasManager.targets[e];this._resizeForCanvasTarget(e);let r=n.presentationContext.getCurrentFramebuffer();r&&(this.deckRenderer?.renderLayers({...i,canvasContext:n.presentationContext,framebuffer:r,viewports:t,clearCanvas:!t.length||i.clearCanvas}),n.presentationContext.present())}else this.deckRenderer?.renderLayers(i);i.pass===`screen`&&this.widgetManager.onRedraw({viewports:i.viewports,layers:i.layers,renderedLayers:r}),this.props.onAfterRender({device:n})}_onRenderFrame(){this._getFrameStats(),this._metricsCounter++%60==0&&(this._getMetrics(),this.stats.reset(),M.table(4,this.metrics)(),this.props._onMetrics&&this.props._onMetrics(this.metrics)),this._updateCursor(),this.viewManager.updateViewports()&&this.layerManager.setViewports(this.getViewports(),this.viewManager.views),this.layerManager.updateLayers(),this._pickAndCallback(),this.redraw(),this.viewManager&&this.viewManager.updateViewStates()}_onViewStateChange(e){let t=this.props.onViewStateChange(e)||e.viewState;this.viewState&&(this.viewState={...this.viewState,[e.viewId]:t},this.props.viewState||this.viewManager&&this.viewManager.setProps({viewState:this.viewState}))}_onInteractionStateChange(e){this.cursorState.isDragging=e.isDragging||!1,this.props.onInteractionStateChange(e)}_getFrameStats(){let{stats:e}=this;e.get(`frameRate`).timeEnd(),e.get(`frameRate`).timeStart();let t=this.animationLoop.stats;e.get(`GPU Time`).addTime(t.get(`GPU Time`).lastTiming),e.get(`CPU Time`).addTime(t.get(`CPU Time`).lastTiming)}_getMetrics(){let{metrics:e,stats:t}=this;e.fps=t.get(`frameRate`).getHz(),e.setPropsTime=t.get(`setProps Time`).time,e.updateAttributesTime=t.get(`Update Attributes`).time,e.framesRedrawn=t.get(`Redraw Count`).count,e.pickTime=t.get(`pickObject Time`).time+t.get(`pickMultipleObjects Time`).time+t.get(`pickObjects Time`).time,e.pickCount=t.get(`Pick Count`).count,e.layersCount=this.layerManager?.layers.length??0,e.drawLayersCount=t.get(`Layers rendered`).lastSampleCount,e.pickLayersCount=t.get(`Layers picked`).lastSampleCount,e.updateLayersCount=t.get(`Layer updates`).count,e.updateAttributesCount=t.get(`Attributes updated`).count,e.gpuTime=t.get(`GPU Time`).time,e.cpuTime=t.get(`CPU Time`).time,e.gpuTimePerFrame=t.get(`GPU Time`).getAverageTime(),e.cpuTimePerFrame=t.get(`CPU Time`).getAverageTime();let n=x_.stats.get(`GPU Time and Memory`);e.bufferMemory=n.get(`Buffer Memory`).count,e.textureMemory=n.get(`Texture Memory`).count,e.renderbufferMemory=n.get(`Renderbuffer Memory`).count,e.gpuMemory=n.get(`GPU Memory`).count}};_D.defaultProps=hD,_D.VERSION=tu;var vD=y.getDataType.bind(y);function yD(e,t,n){if(t.size>4)return null;let r=n===`webgpu`&&t.type===`uint8`?`unorm8`:t.type,i=t.size,a=!!(n!==`webgpu`&&i===3&&r&&[`uint8`,`sint8`,`unorm8`,`snorm8`,`uint16`,`sint16`,`unorm16`,`snorm16`].includes(r));return{attribute:e,format:i>1?`${r}x${i}${a?`-webgl`:``}`:t.type,byteOffset:t.offset||0}}function bD(e){return e.stride||e.size*e.bytesPerElement}function xD(e,t){let n=bD(e),r=t.vertexOffset===void 0?e.vertexOffset||0:t.vertexOffset,i=t.elementOffset||0,a=r*n+i*e.bytesPerElement+(e.offset||0);return{...t,offset:a,stride:n}}var SD=class{constructor(e,t,n){this._buffer=null,this.device=e,this.id=t.id||``,this.size=t.size||1;let r=t.logicalType||t.type,i=r===`float64`,{defaultValue:a}=t,o;a=Number.isFinite(a)?[a]:a||Array(this.size).fill(0),o=i?`float32`:!r&&t.isIndexed?`uint32`:r||`float32`;let s=function(e){switch(e){case`float64`:return Float64Array;case`uint8`:case`unorm8`:return Uint8ClampedArray;default:return S(e)}}(r||o);this.doublePrecision=i,i&&t.fp64===!1&&(s=Float32Array),this.value=null,this.settings={...t,defaultType:s,defaultValue:a,logicalType:r,type:o,normalized:o.includes(`norm`),size:this.size,bytesPerElement:s.BYTES_PER_ELEMENT},this.state={...n,externalBuffer:null,bufferAccessor:this.settings,allocatedValue:null,numInstances:0,bounds:null,constant:!1}}get isConstant(){return this.state.constant}get buffer(){return this._buffer}get byteOffset(){let e=this.getAccessor();return e.vertexOffset?e.vertexOffset*bD(e):0}get numInstances(){return this.state.numInstances}set numInstances(e){this.state.numInstances=e}get isDoublePrecisionBuffer(){return this._shouldSplitDoublePrecisionValue(this.value)}get isSplitDoublePrecisionValue(){return!this.state.externalBuffer&&this._shouldSplitDoublePrecisionValue(this.value)}delete(){this._buffer&&=(this._buffer.delete(),null),iS.release(this.state.allocatedValue),this.state.allocatedValue=null}getBuffer(){return this.state.constant&&this.device.type!==`webgpu`?null:this.state.externalBuffer||this._buffer}getValue(e=this.id,t=null){let n={};if(this.state.constant){let r=this.value;if(t){let i=xD(this.getAccessor(),t),a=i.offset/r.BYTES_PER_ELEMENT,o=i.size||this.size;n[e]=r.subarray(a,a+o)}else n[e]=r}else n[e]=this.getBuffer();return this.doublePrecision&&(this.isDoublePrecisionBuffer?n[`${e}64Low`]=n[e]:n[`${e}64Low`]=new Float32Array(this.size)),n}_getBufferLayout(e=this.id,t=null){let n=this.getAccessor(),r=[],i={name:this.id,byteStride:bD(n)};if(this.doublePrecision){let i=function(e,t){let n=xD(e,t);return{high:n,low:{...n,offset:n.offset+e.size*4}}}(n,t||{});r.push(yD(e,{...n,...i.high},this.device.type),yD(`${e}64Low`,{...n,...i.low},this.device.type))}else if(t){let i=xD(n,t);r.push(yD(e,{...n,...i},this.device.type))}else r.push(yD(e,n,this.device.type));return i.attributes=r.filter(Boolean),i}setAccessor(e){this.state.bufferAccessor=e}getAccessor(){return this.state.bufferAccessor}getBounds(){if(this.state.bounds)return this.state.bounds;let e=null;if(this.state.constant&&this.value){let t=Array.from(this.value);e=[t,t]}else{let{value:t,numInstances:n,size:r}=this,i=n*r;if(t&&i&&t.length>=i){let n=Array(r).fill(1/0),a=Array(r).fill(-1/0);for(let e=0;e<i;)for(let i=0;i<r;i++){let r=t[e++];r<n[i]&&(n[i]=r),r>a[i]&&(a[i]=r)}e=[n,a]}}return this.state.bounds=e,e}setData(e){let{state:t}=this,n;n=ArrayBuffer.isView(e)?{value:e}:e instanceof D?{buffer:e}:e;let r={...this.settings,...n};if(ArrayBuffer.isView(n.value)){if(!n.type){if(this.doublePrecision&&n.value instanceof Float64Array)r.type=`float32`;else{let e=vD(n.value);r.type=r.normalized?e.replace(`int`,`norm`):e}}r.bytesPerElement=n.value.BYTES_PER_ELEMENT,r.stride=bD(r)}if(t.bounds=null,n.constant){let e=n.value;if(e=this._normalizeValue(e,[],0),this.settings.normalized&&(e=this.normalizeConstant(e)),t.constant&&this._areValuesEqual(e,this.value))return!1;t.externalBuffer=null,t.constant=!0,this.value=ArrayBuffer.isView(e)?e:new Float32Array(e)}else if(n.buffer)t.externalBuffer=n.buffer,t.constant=!1,this.value=n.value||null;else if(n.value){this._checkExternalBuffer(n);let e=n.value,i=e;t.externalBuffer=null,t.constant=!1,this.value=e,this._shouldSplitDoublePrecisionValue(i)&&(i=dS(i,r),e instanceof Float32Array&&(r.stride=r.size*2*Float32Array.BYTES_PER_ELEMENT));let{buffer:a}=this,o=bD(r),s=(r.vertexOffset||0)*o;if(this.settings.isIndexed){let e=this.settings.defaultType;i.constructor!==e&&(i=new e(i))}let c=i.byteLength+s+o*2;(!a||a.byteLength<c)&&(a=this._createBuffer(c)),a.write(i,s)}return this.setAccessor(r),!0}updateSubBuffer(e={}){this.state.bounds=null;let t=this.value,{startOffset:n=0,endOffset:r}=e,i=this._shouldSplitDoublePrecisionValue(t);this.buffer.write(i?dS(t,{size:this.size,startIndex:n,endIndex:r}):t.subarray(n,r),n*(i?8:t.BYTES_PER_ELEMENT)+this.byteOffset)}allocate(e,t=!1){let{state:n}=this,r=n.allocatedValue,i=iS.allocate(r,e+1,{size:this.size,type:this.settings.defaultType,copy:t});this.value=i;let a=this._shouldSplitDoublePrecisionValue(i),o=a&&i instanceof Float32Array?{...this.settings,stride:this.size*2*Float32Array.BYTES_PER_ELEMENT}:this.settings;this.setAccessor(o);let{byteOffset:s}=this,{buffer:c}=this,l=i.byteLength*(a&&i instanceof Float32Array?2:1);return(!c||c.byteLength<l+s)&&(c=this._createBuffer(l+s),t&&r&&c.write(this._shouldSplitDoublePrecisionValue(r)?dS(r,this):r,s)),n.allocatedValue=i,n.constant=!1,n.externalBuffer=null,!0}_shouldSplitDoublePrecisionValue(e){return!!(this.doublePrecision&&e instanceof Float64Array)}_checkExternalBuffer(e){let{value:t}=e;if(!ArrayBuffer.isView(t))throw Error(`Attribute ${this.id} value is not TypedArray`);let n=this.settings.defaultType,r=!1;if(this.doublePrecision&&(r=t.BYTES_PER_ELEMENT<4),r)throw Error(`Attribute ${this.id} does not support ${t.constructor.name}`);!(t instanceof n)&&this.settings.normalized&&!(`normalized`in e)&&M.warn(`Attribute ${this.id} is normalized`)()}normalizeConstant(e){switch(this.settings.type){case`snorm8`:return new Float32Array(e).map(e=>(e+128)/255*2-1);case`snorm16`:return new Float32Array(e).map(e=>(e+32768)/65535*2-1);case`unorm8`:return new Float32Array(e).map(e=>e/255);case`unorm16`:return new Float32Array(e).map(e=>e/65535);default:return e}}_normalizeValue(e,t,n){let{defaultValue:r,size:i}=this.settings;if(Number.isFinite(e))return t[n]=e,t;if(!e){let e=i;for(;--e>=0;)t[n+e]=r[e];return t}switch(i){case 4:t[n+3]=Number.isFinite(e[3])?e[3]:r[3];case 3:t[n+2]=Number.isFinite(e[2])?e[2]:r[2];case 2:t[n+1]=Number.isFinite(e[1])?e[1]:r[1];case 1:t[n+0]=Number.isFinite(e[0])?e[0]:r[0];break;default:let a=i;for(;--a>=0;)t[n+a]=Number.isFinite(e[a])?e[a]:r[a]}return t}_areValuesEqual(e,t){if(!e||!t)return!1;let{size:n}=this;for(let r=0;r<n;r++)if(e[r]!==t[r])return!1;return!0}_createBuffer(e){this._buffer&&this._buffer.destroy();let{isIndexed:t,type:n}=this.settings,r=(t?D.INDEX:D.VERTEX)|D.COPY_DST;return this._buffer=this.device.createBuffer({...this._buffer?.props,id:this.id,usage:r,indexType:t?n:void 0,byteLength:e}),this._buffer}};function CD(e,t,n,r,i=0){for(let a=0;a<r;a++){let r=e[i+a];t[n+a]=Number.isFinite(r)?Math.round(Math.min(1,Math.max(0,r))*255):a===3?255:0}}var wD=[],TD=[];function ED(e,t=0,n=1/0){let r=wD,i={index:-1,data:e,target:[]};return e?typeof e[Symbol.iterator]==`function`?r=e:e.length>0&&(TD.length=e.length,r=TD):r=wD,(t>0||Number.isFinite(n))&&(r=(Array.isArray(r)?r:Array.from(r)).slice(t,n),i.index=t-1),{iterable:r,objectInfo:i}}function eO(e){return e&&e[Symbol.asyncIterator]}function tO(e,t){let{size:n,stride:r,offset:i,startIndices:a,nested:o}=t,s=e.BYTES_PER_ELEMENT,c=r?r/s:n,l=i?i/s:0,u=Math.floor((e.length-l)/c);return(t,{index:r,target:i})=>{if(!a){let t=r*c+l;for(let r=0;r<n;r++)i[r]=e[t+r];return i}let s=a[r],d=a[r+1]||u,f;if(o){f=Array(d-s);for(let t=s;t<d;t++){let r=t*c+l;i=Array(n);for(let t=0;t<n;t++)i[t]=e[r+t];f[t-s]=i}}else if(c===n)f=e.subarray(s*n+l,d*n+l);else{f=new e.constructor((d-s)*n);let t=0;for(let r=s;r<d;r++){let i=r*c+l;for(let r=0;r<n;r++)f[t++]=e[i+r]}}return f}}var nO=[],rO=[[0,1/0]],iO={interpolation:{duration:0,easing:e=>e},spring:{stiffness:.05,damping:.5}};function aO(e,t){if(!e)return null;Number.isFinite(e)&&(e={type:`interpolation`,duration:e});let n=e.type||`interpolation`;return{...iO[n],...t,...e,type:n}}var oO=[],sO=class extends SD{constructor(e,t){let n=t.semanticType===`color`?{...t,normalizedColorInput:!1,defaultValue:t.defaultValue??[0,0,0,255]}:t;super(e,n,{startIndices:null,constantValue:null,lastExternalBuffer:null,binaryValue:null,binaryAccessor:null,needsUpdate:!0,needsRedraw:!1,layoutChanged:!1,updateRanges:rO}),this.constant=!1,this.settings.update=t.update||(t.accessor?this._autoUpdater:void 0),Object.seal(this.settings),Object.seal(this.state),this._validateAttributeUpdaters()}get startIndices(){return this.state.startIndices}set startIndices(e){this.state.startIndices=e}needsUpdate(){return this.state.needsUpdate}needsRedraw({clearChangedFlags:e=!1}={}){let t=this.state.needsRedraw;return this.state.needsRedraw=t&&!e,t}layoutChanged(){return this.state.layoutChanged}setLayoutChanged(){this.state.layoutChanged=!0}setAccessor(e){var t;(t=this.state).layoutChanged||(t.layoutChanged=!function(e,t){return e.type===t.type&&e.size===t.size&&bD(e)===bD(t)&&(e.offset||0)===(t.offset||0)}(e,this.getAccessor())),super.setAccessor(e)}getUpdateTriggers(){let{accessor:e}=this.settings;return[this.id].concat(typeof e!=`function`&&e||[])}supportsTransition(){return!!this.settings.transition}getTransitionSetting(e){if(!e||!this.supportsTransition())return null;let{accessor:t}=this.settings,n=this.settings.transition;return aO(Array.isArray(t)?e[t.find(t=>e[t])]:e[t],n)}setNeedsUpdate(e=this.id,t){if(this.state.needsUpdate=this.state.needsUpdate||e,this.setNeedsRedraw(e),t){let{startRow:e=0,endRow:n=1/0}=t;this.state.updateRanges=function(e,t){if(e===rO||(t[0]<0&&(t[0]=0),t[0]>=t[1]))return e;let n=[],r=e.length,i=0;for(let a=0;a<r;a++){let r=e[a];r[1]<t[0]?(n.push(r),i=a+1):r[0]>t[1]?n.push(r):t=[Math.min(r[0],t[0]),Math.max(r[1],t[1])]}return n.splice(i,0,t),n}(this.state.updateRanges,[e,n])}else this.state.updateRanges=rO}clearNeedsUpdate(){this.state.needsUpdate=!1,this.state.updateRanges=nO}setNeedsRedraw(e=this.id){this.state.needsRedraw=this.state.needsRedraw||e}allocate(e){let{state:t,settings:n}=this;if(n.noAlloc)return!1;if(n.update){let n=this.isConstant;return super.allocate(e,t.updateRanges!==rO),t.layoutChanged||=n&&!1,!0}return!1}updateBuffer({numInstances:e,data:t,props:n,context:r}){if(!this.needsUpdate())return!1;let{state:{updateRanges:i},settings:{update:a,noAlloc:o,endPadding:s}}=this,c=!0;if(a){for(let[o,s]of i)a.call(r,this,{data:t,startRow:o,endRow:s,props:n,numInstances:e});if(this.value){if(this.constant||!this.buffer||this.buffer.byteLength<this.value.byteLength+this.byteOffset){if(this.constant){let e=this.value;this.value=null,this.setConstantValue(r,e)}else this.setData({value:this.value,constant:this.constant});this.constant=!1}else for(let[t,n]of i){let r=Number.isFinite(t)?this.getVertexOffset(t):0,i=Number.isFinite(n)?this.getVertexOffset(n):o||!Number.isFinite(e)?this.value.length:e*this.size;s&&i===e*this.size&&(i=Math.min(i+s,this.value.length)),super.updateSubBuffer({startOffset:r,endOffset:i})}}this._checkAttributeArray()}else c=!1;return this.clearNeedsUpdate(),this.setNeedsRedraw(),c}setConstantValue(e,t){if(t===void 0||typeof t==`function`)return!1;let n=this.settings.transform&&e?this.settings.transform.call(e,t):t;return this.settings.semanticType===`color`&&this.settings.normalizedColorInput&&Array.isArray(n)&&t!==this.settings.defaultValue&&(CD(n,oO,0,this.size),n=oO),this.setData({constant:!0,value:n}),!0}setData(e){var t;let n=this.isConstant;if(ArrayBuffer.isView(e)||e instanceof D||!e.constant){let r=super.setData(e);return this.state.constantValue=null,(t=this.state).layoutChanged||(t.layoutChanged=n&&!1),r}let r=this.settings.defaultType;this.state.constantValue=this._normalizeValue(e.value,new r(this.size),0);let i=super.setData(e);return i&&this.setNeedsRedraw(),this.clearNeedsUpdate(),i}getConstantValue(){return this.isConstant?this.state.constantValue:null}setExternalBuffer(e){let{state:t}=this;return e?(this.clearNeedsUpdate(),t.lastExternalBuffer===e||(t.lastExternalBuffer=e,this.setNeedsRedraw(),this.setData(e)),!0):(t.lastExternalBuffer=null,!1)}setBinaryValue(e,t=null){let{state:n,settings:r}=this;if(!e)return n.binaryValue=null,n.binaryAccessor=null,!1;if(r.noAlloc)return!1;if(e instanceof ot&&L(e.length>=this.numInstances,`GPUVector attribute is shorter than the draw count`),n.binaryValue===e&&!(r.transform&&this.needsUpdate()))return this.clearNeedsUpdate(),!0;if(n.binaryValue=e,this.setNeedsRedraw(),e instanceof ot){if(!e.format)throw Error(`GPUVector attributes require a format`);let t=at(e.format),n=t.type;if(n===`float16`)throw Error(`GPUVector float16 attributes are not supported`);L(!t.vertexList&&!t.valueList,`GPUVector attributes require fixed-width values`);let r=function(e){let[t,...n]=e.data;if(!t||n.length>0)throw Error(`GPUVector "${e.name}" requires exactly one GPUData chunk`);return t}(e);L(r.buffer instanceof D,`GPUVector attributes require a concrete Buffer`),e={buffer:r.buffer,type:n,size:t.components,offset:r.byteOffset,stride:r.byteStride}}if(r.transform||t!==this.startIndices){ArrayBuffer.isView(e)&&(e={value:e});let i=e;L(ArrayBuffer.isView(i.value),`invalid ${r.accessor}`);let a=!!i.size&&i.size!==this.size;return n.binaryAccessor=tO(i.value,{size:i.size||this.size,stride:i.stride,offset:i.offset,startIndices:t,nested:a}),!1}return this.clearNeedsUpdate(),this.setData(e),!0}getVertexOffset(e){let{startIndices:t}=this;return(t?e<t.length?t[e]:this.numInstances:e)*this.size}getValue(){let e=this.settings.shaderAttributes,t=super.getValue();if(!e)return t;for(let n in e)Object.assign(t,super.getValue(n,e[n]));return t}getGPUVector(){if(!this.isConstant&&!this.getBuffer())return{};let e=this._getShaderBufferLayout(),t=this.getValue(),n={},r=this.getConstantValue();this.doublePrecision&&(r instanceof Float32Array||r instanceof Float64Array)&&(r=new Float32Array([...this.value,...new Float32Array(this.size)]));for(let i of e.attributes||[]){let a=i.attribute,o=t[a],s=at(i.format);if(this.isConstant&&r){let e=v(s.type),t=(i.byteOffset||0)/r.BYTES_PER_ELEMENT;n[a]=new m0({format:i.format,value:new e(r.subarray(t,t+s.components))})}else o instanceof D?n[a]=new ot({type:`buffer`,name:a,buffer:o,format:i.format,length:this.numInstances,byteOffset:i.byteOffset||0,byteStride:e.byteStride,ownsBuffer:!1}):o&&(n[a]=new m0({format:i.format,value:new(v(s.type))(o).subarray(0,s.components)}))}return n}getBufferLayout(e){return this.state.layoutChanged=!1,this._getShaderBufferLayout(e)}_getShaderBufferLayout(e){let t=this.settings.shaderAttributes,n=super._getBufferLayout(),{stepMode:r}=this.settings;if(n.stepMode=r===`dynamic`?e?e.isInstanced?`instance`:`vertex`:`instance`:r??`vertex`,!t)return n;for(let e in t){let r=super._getBufferLayout(e,t[e]);n.attributes.push(...r.attributes)}return n}_autoUpdater(e,{data:t,startRow:n,endRow:r,props:i,numInstances:a}){let{settings:o,state:s,value:c,size:l,startIndices:u}=e,{accessor:d,transform:f}=o,p=o.semanticType===`color`&&o.normalizedColorInput&&!s.binaryAccessor,m=s.binaryAccessor||(typeof d==`function`?d:i[d]);L(typeof m==`function`,`accessor "${d}" is not a function`);let h=e.getVertexOffset(n),{iterable:g,objectInfo:_}=ED(t,n,r);for(let t of g){_.index++;let n=m(t,_);f&&(n=f.call(this,n));let r=p&&Array.isArray(n),i=u&&ArrayBuffer.isView(n?.[0]),o=r&&u&&n.length>4;if(!r||i||o||u&&Array.isArray(n[0])||(oO.length=l,CD(n,oO,0,l),n=oO),u){let t=(_.index<u.length-1?u[_.index+1]:a)-u[_.index];if(n&&(Array.isArray(n[0])||i)){let t=h;for(let i of n)r&&Array.isArray(i)?CD(i,c,t,l):e._normalizeValue(i,c,t),t+=l}else if(o)for(let e=0;e<n.length;e+=l)CD(n,c,h+e,l,e);else n&&n.length>l&&!(l===3&&n instanceof Uint8ClampedArray&&n.length===4)?c.set(n,h):(e._normalizeValue(n,_.target,0),EC({target:c,source:_.target,start:h,count:t}));h+=t*l}else e._normalizeValue(n,c,h),h+=l}}_validateAttributeUpdaters(){let{settings:e}=this;if(!(e.noAlloc||typeof e.update==`function`))throw Error(`Attribute ${this.id} missing update or accessor`)}_checkAttributeArray(){let{value:e}=this,t=Math.min(4,this.size);if(e&&e.length>=t){let n=!0;switch(t){case 4:n&&=Number.isFinite(e[3]);case 3:n&&=Number.isFinite(e[2]);case 2:n&&=Number.isFinite(e[1]);case 1:n&&=Number.isFinite(e[0]);break;default:n=!1}if(!n)throw Error(`Illegal attribute generated for ${this.id}`)}}};function cO(e){let{source:t,target:n,start:r=0,size:i,getData:a}=e,o=e.end||n.length,s=t.length,c=o-r;if(s>c){n.set(t.subarray(0,c),r);return}if(n.set(t,r),!a)return;let l=s;for(;l<c;){let e=a(l,t);for(let t=0;t<i;t++)n[r+l]=e[t]||0,l++}}function lO({source:e,target:t,size:n,getData:r,sourceStartIndices:i,targetStartIndices:a}){if(!i||!a)return cO({source:e,target:t,size:n,getData:r}),t;let o=0,s=0,c=r&&((e,t)=>r(e+s,t)),l=Math.min(i.length,a.length);for(let r=1;r<l;r++){let l=i[r]*n,u=a[r]*n;cO({source:e.subarray(o,l),target:t,start:s,end:u,size:n,getData:c}),o=l,s=u}return s<t.length&&cO({source:[],target:t,start:s,size:n,getData:c}),t}function uO(e){switch(e){case 1:return`float`;case 2:return`vec2`;case 3:return`vec3`;case 4:return`vec4`;default:throw Error(`No defined attribute type for size "${e}"`)}}function dO(e){switch(e){case 1:return`float32`;case 2:return`float32x2`;case 3:return`float32x3`;case 4:return`float32x4`;default:throw Error(`invalid type size`)}}function fO(e){e.push(e.shift())}function pO({device:e,source:t,target:n}){return(!n||n.byteLength<t.byteLength)&&(n?.destroy(),n=e.createBuffer({byteLength:t.byteLength,usage:t.usage})),n}function mO({device:e,buffer:t,attribute:n,fromLength:r,toLength:i,fromStartIndices:a,getData:o=e=>e}){let s=n.isDoublePrecisionBuffer?2:1,c=n.size*s,l=n.byteOffset,u=n.settings.bytesPerElement<4?l/n.settings.bytesPerElement*4:l,d=n.startIndices,f=a&&d,p=n.isConstant;if(!f&&t&&r>=i)return t;let m=n.value instanceof Float64Array?Float32Array:n.value.constructor,h=p?n.value:new m(n.getBuffer().readSyncWebGL(l,i*m.BYTES_PER_ELEMENT).buffer);if(n.settings.normalized&&!p){let e=o;o=(t,r)=>n.normalizeConstant(e(t,r))}let g=p?(e,t)=>o(h,t):(e,t)=>o(h.subarray(e,e+c),t),_=t?new Float32Array(t.readSyncWebGL(u,r*4).buffer):new Float32Array,v=new Float32Array(i);return lO({source:_,target:v,sourceStartIndices:a,targetStartIndices:d,size:c,getData:g}),(!t||t.byteLength<v.byteLength+u)&&(t?.destroy(),t=e.createBuffer({byteLength:v.byteLength+u,usage:D.VERTEX|D.COPY_SRC|D.COPY_DST})),t.write(v,u),t}var hO=class{constructor({device:e,attribute:t,timeline:n}){this.buffers=[],this.currentLength=0,this.device=e,this.transition=new cw(n),this.attribute=t,this.attributeInTransition=function(e){let{device:t,settings:n,value:r}=e,i=new sO(t,n);return i.setData({value:r instanceof Float64Array?new Float64Array:new Float32Array,normalized:n.normalized}),i}(t),this.currentStartIndices=t.startIndices}get inProgress(){return this.transition.inProgress}start(e,t,n=1/0){this.settings=e,this.attributeInTransition.numInstances=this.attribute.numInstances,this.currentStartIndices=this.attribute.startIndices,this.currentLength=function(e,t){let{settings:n,value:r,size:i}=e,a=e.isDoublePrecisionBuffer?2:1,o=0,{shaderAttributes:s}=e.settings;if(s)for(let e of Object.values(s))o=Math.max(o,e.vertexOffset??0);return(n.noAlloc?r.length:(t+o)*i)*a}(this.attribute,t),this.transition.start({...e,duration:n})}update(){let e=this.transition.update();return e&&this.onUpdate(),e}setBuffer(e){let{stride:t}=this.attributeInTransition.getAccessor();this.attributeInTransition.setData({buffer:e,normalized:this.attribute.settings.normalized,value:this.attributeInTransition.value,stride:t})}cancel(){this.transition.cancel()}delete(){this.cancel();for(let e of this.buffers)e.destroy();this.buffers.length=0,this.attributeInTransition.delete()}},gO=class extends hO{constructor({device:e,attribute:t,timeline:n}){super({device:e,attribute:t,timeline:n}),this.type=`interpolation`,this.hasUpdated=!1,this.transform=function(e,t){let n=t.size,r=uO(n),i=dO(n),a=t.getBufferLayout();return bO(t)?new g2(e,{vs:yO,bufferLayout:[{name:`aFrom`,byteStride:8*n,attributes:[{attribute:`aFrom`,format:i,byteOffset:0},{attribute:`aFrom64Low`,format:i,byteOffset:4*n}]},{name:`aTo`,byteStride:8*n,attributes:[{attribute:`aTo`,format:i,byteOffset:0},{attribute:`aTo64Low`,format:i,byteOffset:4*n}]}],modules:[mg,_O],defines:{ATTRIBUTE_TYPE:r,ATTRIBUTE_SIZE:n},moduleSettings:{},varyings:[`vCurrent`,`vCurrent64Low`],feedbackBufferMode:`interleaved`,disableWarnings:!0}):new g2(e,{vs:vO,bufferLayout:[{name:`aFrom`,format:i},{name:`aTo`,format:a.attributes[0].format}],modules:[_O],defines:{ATTRIBUTE_TYPE:r},varyings:[`vCurrent`],disableWarnings:!0})}(e,t)}start(e,t){let n=this.currentLength,r=this.currentStartIndices;if(super.start(e,t,e.duration),e.duration<=0){this.transition.cancel();return}let{buffers:i,attribute:a}=this;this.hasUpdated&&fO(i),this.hasUpdated=!1,i[0]=mO({device:this.device,buffer:i[0],attribute:a,fromLength:n,toLength:this.currentLength,fromStartIndices:r,getData:e.enter}),i[1]=pO({device:this.device,source:i[0],target:i[1]}),this.setBuffer(i[1]);let{transform:o}=this,s=o.model,c=Math.floor(this.currentLength/a.size);bO(a)&&(c/=2),s.setVertexCount(c),a.isConstant?(s.setAttributes({aFrom:i[0]}),s.setConstantAttributes({aTo:a.value})):s.setAttributes({aFrom:i[0],aTo:a.getBuffer()}),o.transformFeedback.setBuffers({vCurrent:i[1]})}onUpdate(){let{duration:e,easing:t}=this.settings,{time:n}=this.transition,r=n/e;t&&(r=t(r));let{model:i}=this.transform,a={time:r};i.shaderInputs.setProps({interpolation:a}),this.transform.run({discard:!0}),this.hasUpdated=!0}delete(){super.delete(),this.transform.destroy()}},_O={name:`interpolation`,vs:`layout(std140) uniform interpolationUniforms {
  float time;
} interpolation;
`,uniformTypes:{time:`f32`}},vO=`#version 300 es
#define SHADER_NAME interpolation-transition-vertex-shader

in ATTRIBUTE_TYPE aFrom;
in ATTRIBUTE_TYPE aTo;
out ATTRIBUTE_TYPE vCurrent;

void main(void) {
  vCurrent = mix(aFrom, aTo, interpolation.time);
  gl_Position = vec4(0.0);
}
`,yO=`#version 300 es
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
`;function bO(e){return e.isDoublePrecisionBuffer}var xO=class extends hO{constructor({device:e,attribute:t,timeline:n}){super({device:e,attribute:t,timeline:n}),this.type=`spring`,this.texture=e.createTexture({data:new Uint8Array(4),format:`rgba8unorm`,width:1,height:1}),this.framebuffer=function(e,t){return e.createFramebuffer({id:`spring-transition-is-transitioning-framebuffer`,width:1,height:1,colorAttachments:[t]})}(e,this.texture),this.transform=function(e,t){let n=uO(t.size),r=dO(t.size);return new g2(e,{vs:CO,fs:wO,bufferLayout:[{name:`aPrev`,format:r},{name:`aCur`,format:r},{name:`aTo`,format:t.getBufferLayout().attributes[0].format}],varyings:[`vNext`],modules:[SO],defines:{ATTRIBUTE_TYPE:n},parameters:{depthCompare:`always`,blendColorOperation:`max`,blendColorSrcFactor:`one`,blendColorDstFactor:`one`,blendAlphaOperation:`max`,blendAlphaSrcFactor:`one`,blendAlphaDstFactor:`one`}})}(e,t)}start(e,t){let n=this.currentLength,r=this.currentStartIndices;super.start(e,t);let{buffers:i,attribute:a}=this;for(let t=0;t<2;t++)i[t]=mO({device:this.device,buffer:i[t],attribute:a,fromLength:n,toLength:this.currentLength,fromStartIndices:r,getData:e.enter});i[2]=pO({device:this.device,source:i[0],target:i[2]}),this.setBuffer(i[1]);let{model:o}=this.transform;o.setVertexCount(Math.floor(this.currentLength/a.size)),a.isConstant?o.setConstantAttributes({aTo:a.value}):o.setAttributes({aTo:a.getBuffer()})}onUpdate(){let{buffers:e,transform:t,framebuffer:n,transition:r}=this,i=this.settings;t.model.setAttributes({aPrev:e[0],aCur:e[1]}),t.transformFeedback.setBuffers({vNext:e[2]});let a={stiffness:i.stiffness,damping:i.damping};t.model.shaderInputs.setProps({spring:a}),t.run({framebuffer:n,discard:!1,parameters:{viewport:[0,0,1,1]},clearColor:[0,0,0,0]}),fO(e),this.setBuffer(e[1]),this.device.readPixelsToArrayWebGL(n)[0]>0||r.end()}delete(){super.delete(),this.transform.destroy(),this.texture.destroy(),this.framebuffer.destroy()}},SO={name:`spring`,vs:`layout(std140) uniform springUniforms {
  float damping;
  float stiffness;
} spring;
`,uniformTypes:{damping:`f32`,stiffness:`f32`}},CO=`#version 300 es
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
`,wO=`#version 300 es
#define SHADER_NAME spring-transition-is-transitioning-fragment-shader

in float vIsTransitioningFlag;

out vec4 fragColor;

void main(void) {
  if (vIsTransitioningFlag == 0.0) {
    discard;
  }
  fragColor = vec4(1.0);
}`,TO={interpolation:gO,spring:xO},EO=class{constructor(e,{id:t,timeline:n}){if(!e)throw Error(`AttributeTransitionManager is constructed without device`);this.id=t,this.device=e,this.timeline=n,this.transitions={},this.needsRedraw=!1,this.numInstances=1}finalize(){for(let e in this.transitions)this._removeTransition(e)}update({attributes:e,transitions:t,numInstances:n}){this.numInstances=n||1;for(let n in e){let r=e[n],i=r.getTransitionSetting(t);i&&this._updateAttribute(n,r,i)}for(let n in this.transitions){let r=e[n];r&&r.getTransitionSetting(t)||(this._removeTransition(n),r&&(r.setNeedsRedraw(),r.setLayoutChanged()))}}hasAttribute(e){let t=this.transitions[e];return t&&t.inProgress}getAttributes(){let e={};for(let t in this.transitions){let n=this.transitions[t];n.inProgress&&(e[t]=n.attributeInTransition)}return e}run(){if(this.numInstances===0)return!1;for(let e in this.transitions)this.transitions[e].update()&&(this.needsRedraw=!0);let e=this.needsRedraw;return this.needsRedraw=!1,e}_removeTransition(e){this.transitions[e].delete(),delete this.transitions[e]}_updateAttribute(e,t,n){let r=this.transitions[e],i=!r||r.type!==n.type;if(i){r&&this._removeTransition(e);let a=TO[n.type];a?this.transitions[e]=new a({attribute:t,timeline:this.timeline,device:this.device}):(M.error(`unsupported transition type '${n.type}'`)(),i=!1)}(i||t.needsRedraw())&&(this.needsRedraw=!0,this.transitions[e].start(n,this.numInstances))}},ek=`attributeManager.invalidate`,tk=`attributeManager.updateStart`,nk=`attributeManager.updateEnd`,rk=`attribute.updateStart`,ik=`attribute.allocate`,ak=`attribute.updateEnd`,ok=class{constructor(e,{id:t=`attribute-manager`,stats:n,timeline:r}={}){this.mergeBoundsMemoized=hb(fS),this.id=t,this.device=e,this.attributes={},this.updateTriggers={},this.needsRedraw=!0,this.userData={},this.stats=n,this.attributeTransitionManager=new EO(e,{id:`${t}-transitions`,timeline:r}),this.attributeBufferGroups=null,Object.seal(this)}finalize(){this.attributeBufferGroups?.finalize();for(let e in this.attributes)this.attributes[e].delete();this.attributeTransitionManager.finalize()}getNeedsRedraw(e={clearRedrawFlags:!1}){let t=this.needsRedraw;return this.needsRedraw=this.needsRedraw&&!e.clearRedrawFlags,t&&this.id}setNeedsRedraw(){this.needsRedraw=!0}add(e){this._add(e)}addInstanced(e){this._add(e,{stepMode:`instance`})}remove(e){for(let t of e)this.attributes[t]!==void 0&&(this.attributes[t].delete(),delete this.attributes[t])}invalidate(e,t){let n=this._invalidateTrigger(e,t);N(ek,this,e,n)}invalidateAll(e){for(let t in this.attributes)this.attributes[t].setNeedsUpdate(t,e);N(ek,this,`all`)}update({data:e,numInstances:t,startIndices:n=null,transitions:r,props:i={},buffers:a={},context:o={}}){let s=!1;N(tk,this),this.stats&&this.stats.get(`Update Attributes`).timeStart();for(let r in this.attributes){let c=this.attributes[r],l=c.settings.accessor;c.startIndices=n,c.numInstances=t,c.setExternalBuffer(a[r])||c.setBinaryValue(typeof l==`string`?a[l]:void 0,e.startIndices)||typeof l==`string`&&!a[l]&&c.setConstantValue(o,i[l])||c.needsUpdate()&&(s=!0,this._updateAttribute({attribute:c,numInstances:t,data:e,props:i,context:o})),this.needsRedraw=this.needsRedraw||c.needsRedraw()}s&&N(nk,this,t),this.stats&&(this.stats.get(`Update Attributes`).timeEnd(),s&&this.stats.get(`Attributes updated`).incrementCount()),this.attributeTransitionManager.update({attributes:this.attributes,numInstances:t,transitions:r})}updateTransition(){let{attributeTransitionManager:e}=this,t=e.run();return this.needsRedraw=this.needsRedraw||t,t}getAttributes(){return{...this.attributes,...this.attributeTransitionManager.getAttributes()}}getGPUVectors(e=this.getAttributes(),t){let n={};for(let t of Object.values(e))Object.assign(n,t.getGPUVector());if(t)for(let e of t.bufferLayouts){let r=t.buffers[e.name];r&&(n[e.name]=new ot({type:`interleaved`,name:e.name,buffer:r,length:t.length,byteStride:e.byteStride,attributes:e.attributes,ownsBuffer:!1}))}return n}getBounds(e){let t=e.map(e=>this.attributes[e]?.getBounds());return this.mergeBoundsMemoized(t)}getChangedAttributes(e={clearChangedFlags:!1}){let{attributes:t,attributeTransitionManager:n}=this,r={...n.getAttributes()};for(let i in t){let a=t[i];a.needsRedraw(e)&&!n.hasAttribute(i)&&(r[i]=a)}return r}getBufferLayouts(e){return this.hasBufferGroups()?this.attributeBufferGroups.getBufferLayouts(this.getAttributes(),e):Object.values(this.getAttributes()).map(t=>t.getBufferLayout(e))}hasBufferGroups(){return!!this.attributeBufferGroups?.hasGroups(this.attributes)}getBufferGroupBindings(e,t,n={}){return this.attributeBufferGroups?this.attributeBufferGroups.getBindings(this.getAttributes(),e,t,n):{bufferLayouts:this.getBufferLayouts(t),buffers:{},groupedAttributeIds:new Set}}_add(e,t){for(let n in e){let r=e[n],i={...r,id:n,size:r.isIndexed&&1||r.size||1,...t};this.attributes[n]=new sO(this.device,i)}this._mapUpdateTriggersToAttributes()}_mapUpdateTriggersToAttributes(){let e={};for(let t in this.attributes)this.attributes[t].getUpdateTriggers().forEach(n=>{e[n]||(e[n]=[]),e[n].push(t)});this.updateTriggers=e}_invalidateTrigger(e,t){let{attributes:n,updateTriggers:r}=this,i=r[e];return i&&i.forEach(e=>{let r=n[e];r&&r.setNeedsUpdate(r.id,t)}),i}_updateAttribute(e){let{attribute:t,numInstances:n}=e;N(rk,t),t.constant?t.setConstantValue(e.context,t.value):(t.allocate(n)&&N(ik,t,n),t.updateBuffer(e)&&(this.needsRedraw=!0,N(ak,t,n)))}};function sk(e){return!!(e&&Number.isInteger(e.length)&&Number.isInteger(e.type?.typeId)&&Array.isArray(e.data)&&typeof e.get==`function`)}function ck(e){return e.typeId===16}function lk(e){return e.typeId===2||e.typeId===3}function uk(e,t={}){let{semantic:n=`auto`,...r}=t;if(n===`position`&&(!ck(e)||![2,3].includes(e.listSize)))throw Error(`Arrow positions must be FixedSizeList[2] or FixedSizeList[3]`);if(n===`scalar`&&!lk(e))throw Error(`Arrow scalar input must be numeric`);let i=r.format;if(i||(n===`color`&&(i=`unorm8x4`),n===`scalar`&&(i=`float32`),n===`position`&&(i=ck(e)&&e.listSize===2?`float32x2`:`float32x3`)),!i){let t=ck(e)?e.listSize:1;i=t===1?`float32`:`float32x${t}`}let a=n===`color`||i===`unorm8x4`,o=i===`float32`?1:Number(/x([234])$/.exec(i)?.[1]);if(!o||(a?i!==`unorm8x4`:!i.startsWith(`float32`)))throw Error(`Unsupported Arrow output format: ${i}`);let s=ck(e),c=s?e.listSize:1;if(!lk(s?e.children[0].type:e))throw Error(`Arrow input must contain numeric values`);if(!a&&!r.transform&&c>o||a&&![3,4].includes(c))throw Error(`Arrow input width does not match the requested output format`);return i}function dk(e,t,n=!1){let r=n&&rt(e.data)?e.data:null,i={};for(let[n,a]of Object.entries(t)){if(a.prop===!1)continue;let t=e[n];if(t!=null){if(!(t instanceof ot))throw Error(`Experimental column prop ${n} requires a GPUVector; pass Arrow vectors to ${a.accessor??`an Arrow accessor`}`);i[n]=t;continue}let o=a.accessor&&e[a.accessor];if(a.arrowAccessor&&sk(o)){i[n]=o;continue}if(!a.semantic)continue;let s=r?.getChild(n);if(s){try{let e=uk(s.type,{semantic:a.semantic===`vector`?`numeric`:a.semantic});if(a.semantic===`vector`&&a.size&&e!==(a.size===1?`float32`:`float32x${a.size}`))continue}catch{continue}i[n]=s}}return i}var fk=class extends f2{setConstantAttributes(e,t){if(this.device.type===`webgl`){for(let[t,n]of Object.entries(e))if(n instanceof Int32Array||n instanceof Uint32Array){let r=this.pipeline?.shaderLayout.attributes.find(e=>e.name===t);r&&!x(r.type).integer&&(e={...e,[t]:new Float32Array(n)})}}super.setConstantAttributes(e,t)}};fk.defaultProps={...f2.defaultProps,enforceMatchingVectorLengths:!1};var pk=class extends cw{get value(){return this._value}_onUpdate(){let{time:e,settings:{fromValue:t,toValue:n,duration:r,easing:i}}=this,a=i(e/r);this._value=p(t,n,a)}},mk=1e-5;function hk(e,t,n,r,i){let a=t-e;return(n-t)*i+-a*r+a+t}function gk(e,t){if(Array.isArray(e)){let n=0;for(let r=0;r<e.length;r++){let i=e[r]-t[r];n+=i*i}return Math.sqrt(n)}return Math.abs(e-t)}var _k={interpolation:pk,spring:class extends cw{get value(){return this._currValue}_onUpdate(){let{fromValue:e,toValue:t,damping:n,stiffness:r}=this.settings,{_prevValue:i=e,_currValue:a=e}=this,o=function(e,t,n,r,i){if(Array.isArray(n)){let a=[];for(let o=0;o<n.length;o++)a[o]=hk(e[o],t[o],n[o],r,i);return a}return hk(e,t,n,r,i)}(i,a,t,n,r),s=gk(o,t),c=gk(o,a);s<mk&&c<mk&&(o=t,this.end()),this._prevValue=a,this._currValue=o}}},vk=class{constructor(e){this.transitions=new Map,this.timeline=e}get active(){return this.transitions.size>0}add(e,t,n,r){let{transitions:i}=this;if(i.has(e)){let n=i.get(e),{value:r=n.settings.fromValue}=n;t=r,this.remove(e)}if(!(r=aO(r)))return;let a=_k[r.type];if(!a){M.error(`unsupported transition type '${r.type}'`)();return}let o=new a(this.timeline);o.start({...r,fromValue:t,toValue:n}),i.set(e,o)}remove(e){let{transitions:t}=this;t.has(e)&&(t.get(e).cancel(),t.delete(e))}update(){let e={};for(let[t,n]of this.transitions)n.update(),e[t]=n.value,n.inProgress||this.remove(t);return e}clear(){for(let e of this.transitions.keys())this.remove(e)}};function yk({newProps:e,oldProps:t,ignoreProps:n={},propTypes:r={},triggerName:i=`props`}){if(t===e)return!1;if(typeof e!=`object`||!e||typeof t!=`object`||!t)return`${i} changed shallowly`;for(let a of Object.keys(e))if(!(a in n)){if(!(a in t))return`${i}.${a} added`;let n=bk(e[a],t[a],r[a]);if(n)return`${i}.${a} ${n}`}for(let a of Object.keys(t))if(!(a in n)){if(!(a in e))return`${i}.${a} dropped`;if(!Object.hasOwnProperty.call(e,a)){let n=bk(e[a],t[a],r[a]);if(n)return`${i}.${a} ${n}`}}return!1}function bk(e,t,n){let r=n&&n.equal;return r&&!r(e,t,n)||!r&&(r=e&&t&&e.equals)&&!r.call(e,t)?`changed deeply`:!r&&t!==e?`changed shallowly`:null}function xk(e,t,n){let r=e.updateTriggers[n];r??={};let i=t.updateTriggers[n];return i??={},yk({oldProps:i,newProps:r,triggerName:n})}var Sk=`count(): argument not an object`,Ck=`count(): argument not a container`;function wk(e,t){if(!t)return e;let n={...e,...t};if(`defines`in t&&(n.defines={...e.defines,...t.defines}),`modules`in t&&(n.modules=(e.modules||[]).concat(t.modules),t.modules.some(e=>e.name===`project64`))){let e=n.modules.findIndex(e=>e.name===`project32`);e>=0&&n.modules.splice(e,1)}if(`plugins`in t&&(n.plugins=[...new Set([...e.plugins||[],...t.plugins||[]])]),`inject`in t){if(!e.inject)n.inject=t.inject;else{let r={...e.inject};for(let e in t.inject)r[e]=(r[e]||``)+t.inject[e];n.inject=r}}return n}function Tk(e,t=!1){if(sk(e)){let n=e.type.typeId;if(t&&(n===2||n===3)){let t=n===3?255:1;return Uint8ClampedArray.from({length:e.length},(n,r)=>Number(e.get(r))*t)}return Array.from({length:e.length},(n,r)=>Tk(e.get(r),t))}return e}var Ek={minFilter:`linear`,mipmapFilter:`linear`,magFilter:`linear`,addressModeU:`clamp-to-edge`,addressModeV:`clamp-to-edge`},eA={},tA={boolean:{validate(e,t){return!0},equal(e,t,n){return!!e==!!t}},number:{validate(e,t){return Number.isFinite(e)&&(!(`max`in t)||e<=t.max)&&(!(`min`in t)||e>=t.min)}},color:{validate(e,t){return t.optional&&!e||iA(e)&&(e.length===3||e.length===4)},equal(e,t,n){return j(e,t,1)}},accessor:{validate(e,t){let n=aA(e);return!!t.arrow&&sk(e)||n===`function`||t.constantTypes?.some(e=>e===n)||n===aA(t.value)},equal(e,t,n){return n.arrow&&(sk(e)||sk(t))?e===t:typeof t==`function`||j(e,t,1)}},array:{validate(e,t){return t.optional&&!e||iA(e)},equal(e,t,n){let{compare:r}=n;return r?j(e,t,Number.isInteger(r)?r:+!!r):e===t}},object:{equal(e,t,n){if(n.ignore)return!0;let{compare:r}=n;return r?j(e,t,Number.isInteger(r)?r:+!!r):e===t}},function:{validate(e,t){return t.optional&&!e||typeof e==`function`},equal(e,t,n){return n.ignore!==!1||e===t}},data:{transform:(e,t,n)=>{if(!e)return e;let{dataTransform:r}=n.props;return r&&(e=r(e)),t.materializeIterator&&typeof e?.next==`function`&&e[Symbol.iterator]?.()===e?Array.from(e):r?e:typeof e.shape==`string`&&e.shape.endsWith(`-table`)&&Array.isArray(e.data)?e.data:e}},image:{transform:(e,t,n)=>{let r=n.context;return!r||!r.device?null:function(e,t,n,r){if(!n)return null;if(n instanceof A)return n;n.constructor&&n.constructor.name!==`Object`&&(n={data:n});let i=null;n.compressed&&(i={minFilter:`linear`,mipmapFilter:n.data.length>1?`nearest`:`linear`});let a=n.width??n.data?.width,o=n.height??n.data?.height,s=t.createTexture({...n,sampler:{...Ek,...i,...r},mipLevels:t.getMipLevelCount(a,o)});return t.type===`webgl`&&s.generateMipmapsWebGL(),eA[s.id]=e,s}(n.id,r.device,e,{...t.parameters,...n.props.textureParameters})},release:(e,t,n)=>{{let t=n.id;e&&e instanceof A&&eA[e.id]===t&&(e.destroy(),delete eA[e.id])}}}};function nA(e,t){switch(aA(t)){case`object`:return rA(e,t);case`array`:return rA(e,{type:`array`,value:t,compare:!1});case`boolean`:return rA(e,{type:`boolean`,value:t});case`number`:return rA(e,{type:`number`,value:t});case`function`:return rA(e,{type:`function`,value:t,ignore:!1});default:return{name:e,type:`unknown`,value:t}}}function rA(e,t){return`type`in t?{name:e,...tA[t.type],...t}:`value`in t?{name:e,type:aA(t.value),...t}:{name:e,type:`object`,value:t}}function iA(e){return Array.isArray(e)||ArrayBuffer.isView(e)}function aA(e){return iA(e)?`array`:e===null?`null`:typeof e}var oA=`_mergedDefaultProps`;function sA(e,t){if(!(e instanceof fA.constructor))return{};let n=oA;if(t)for(let e of t){let t=e.constructor;t&&(n+=`:${t.extensionName||t.name}`)}return uA(e,n)||(e[n]=function(e,t){if(!e.prototype)return null;let n=sA(Object.getPrototypeOf(e)),r=function(e){let t={},n={},r={};for(let[i,a]of Object.entries(e)){let e=a?.deprecatedFor;if(e)r[i]=Array.isArray(e)?e:[e];else{let e=nA(i,a);t[i]=e,n[i]=e.value}}return{propTypes:t,defaultProps:n,deprecatedProps:r}}(uA(e,`defaultProps`)||{}),i=Object.assign(Object.create(null),n,r.defaultProps),a=Object.assign(Object.create(null),n?.[_C],r.propTypes),o=Object.assign(Object.create(null),n?.[vC],r.deprecatedProps);for(let e of t){let t=sA(e.constructor);t&&(Object.assign(i,t),Object.assign(a,t[_C]),Object.assign(o,t[vC]))}return function(e,t){let n=function(e){let t=e.componentName;return t||M.warn(`${e.name}.componentName not specified`)(),t||e.name}(t);Object.defineProperties(e,{id:{writable:!0,value:n}})}(i,e),function(e,t){let n={},r={};for(let e in t){let i=t[e],{name:a,value:o}=i;i.async&&(n[a]=o,r[a]=cA(a))}e[yC]=n,e[bC]={},Object.defineProperties(e,r)}(i,a),function(e,t){for(let n in t)Object.defineProperty(e,n,{enumerable:!1,set(e){let r=`${this.id}: ${n}`;for(let r of t[n])lA(this,r)||(this[r]=e);M.deprecated(r,t[n].join(`/`))()}})}(i,o),i[_C]=a,i[vC]=o,t.length===0&&!lA(e,`_propTypes`)&&(e._propTypes=a),i}(e,t||[]))}function cA(e){return{enumerable:!0,set(t){typeof t==`string`||t instanceof Promise||eO(t)?this[bC][e]=t:this[xC][e]=t},get(){if(this[xC]){if(e in this[xC])return this[xC][e]||this[yC][e];if(e in this[bC]){let t=this[gC]&&this[gC].internalState;if(t&&t.hasAsyncProp(e))return t.getAsyncProp(e)||this[yC][e]}}return this[yC][e]}}}function lA(e,t){return Object.prototype.hasOwnProperty.call(e,t)}function uA(e,t){return lA(e,t)&&e[t]}var dA=0,fA=class{constructor(...e){this.props=this._originalProps=function(e,t){let n;for(let e=t.length-1;e>=0;e--){let r=t[e];`extensions`in r&&(n=r.extensions)}let r=sA(e.constructor,n),i=Object.create(r);i[gC]=e,i[bC]={},i[xC]={};for(let e=0;e<t.length;++e){let n=t[e];for(let e in n)i[e]=n[e]}i.query&&`data`in i[xC]&&(i[bC].data=i[xC].data,delete i[xC].data);let a=r[_C];for(let e of Object.keys(i)){let t=a[e],r=i[e],o=t?.type===`accessor`?n?.length&&t.arrowWithExtensions||t.arrow:!1,s=typeof o==`string`,c=o===`row-color`;if(t?.type===`accessor`&&t.arrow&&typeof r?.sql==`string`){let n=i[SC]??(i[SC]=Object.create(null)),a={sql:r.sql},o=(e,{index:t})=>Tk(a.column?.get(t),c);n[e]=a,Object.defineProperty(i,e,{enumerable:!0,get:()=>a.column?s?o:a.column:t.value})}else s&&sk(r)&&((i[CC]??(i[CC]=Object.create(null)))[e]=r,i[e]=(e,{index:t})=>Tk(r.get(t),c))}return Object.freeze(i),i}(this,e),this.id=this.props.id,this.count=dA++}clone(e){let t=this._originalProps,n={};for(let e in t[yC])e in t[xC]?n[e]=t[xC][e]:e in t[bC]&&(n[e]=t[bC][e]);let r=t[SC];for(let e in r)n[e]={sql:r[e].sql};return new this.constructor({...t,...t[CC],...n,...e})}};fA.componentName=`Component`,fA.defaultProps={};var pA=Object.freeze({}),mA=class{constructor(e){this.overrides=null,this.updateStartProps=null,this.component=e,this.asyncProps={},this.oldProps=null,this.oldAsyncProps=null}finalize(){for(let e in this.asyncProps){let t=this.asyncProps[e];t&&t.type&&t.type.release&&t.type.release(t.resolvedValue,t.type,this.component)}this.asyncProps={},this.overrides=null,this.component=null,this.resetOldProps()}setDerivedProps(e){let{component:t}=this;t&&!j(e,this.overrides,1)&&(this._freezeAsyncOldProps(),this.updateStartProps??=this.oldAsyncProps,this.overrides=e&&{...e},this._applyOverrides(t),this.onPropsUpdated?.(t),this.oldProps=t.props,this.oldAsyncProps=null)}_applyOverrides(e){let t=e._originalProps;e.props=this.overrides?Object.freeze(Object.create(Object.getPrototypeOf(t),{...Object.getOwnPropertyDescriptors(t),...Object.getOwnPropertyDescriptors(this.overrides)})):t}getOldProps(){return this.updateStartProps||this.getLastProps()}getLastProps(){return this.oldAsyncProps||this.oldProps||pA}resetOldProps(){this.updateStartProps=null,this.oldAsyncProps=null,this.oldProps=this.component?this.component.props:null}hasAsyncProp(e){return e in this.asyncProps}getAsyncProp(e){let t=this.asyncProps[e];return t&&t.resolvedValue}isAsyncPropLoading(e){if(e){let t=this.asyncProps[e];return!!(t&&t.pendingLoadCount>0&&t.pendingLoadCount!==t.resolvedLoadCount)}for(let e in this.asyncProps)if(this.isAsyncPropLoading(e))return!0;return!1}reloadAsyncProp(e,t){this._watchPromise(e,Promise.resolve(t))}setAsyncProps(e){this.component=e[gC]||this.component,this.overrides&&this.component&&this._applyOverrides(this.component);let t=e[xC]||{},n=e[bC]||e,r=e[yC]||{};for(let e in t){let n=t[e];this._createAsyncPropData(e,r[e]);let i=this._updateAsyncProp(e,n);t[e]=this.getAsyncProp(e),i&&this._onResolve(e,t[e])}for(let e in n){let t=n[e];this._createAsyncPropData(e,r[e]),this._updateAsyncProp(e,t)&&this._onResolve(e,this.getAsyncProp(e))}}_fetch(e,t){return null}_didAsyncRequestChange(e,t){return!1}_prepareAsyncInput(e,t){return t}_normalizeAsyncValue(e,t){return t}_createStreamProcessor(e,t){let n=[];return e=>(n=n.concat(e),{value:n})}_onProgress(e,t){}_onResolve(e,t){}_onError(e,t){}_updateAsyncProp(e,t){let n=this._didAsyncRequestChange(e,t);return!this._didAsyncInputValueChange(e,t)&&!n?!1:(t=typeof t==`string`?this._fetch(e,t):this._prepareAsyncInput(e,t))instanceof Promise?(this._watchPromise(e,t),!1):eO(t)?(this._resolveAsyncIterable(e,t),!1):(this._setPropValue(e,t),!0)}_freezeAsyncOldProps(){if(!this.oldAsyncProps&&this.oldProps){this.oldAsyncProps=Object.create(this.oldProps);for(let e in this.asyncProps)Object.defineProperty(this.oldAsyncProps,e,{enumerable:!0,value:this.oldProps[e]})}}_didAsyncInputValueChange(e,t){let n=this.asyncProps[e];return t===n.resolvedValue||t===n.lastValue?!1:(n.lastValue=t,!0)}_setPropValue(e,t){this._freezeAsyncOldProps();let n=this.asyncProps[e];n&&(t=this._postProcessValue(n,this._normalizeAsyncValue(e,t)),n.resolvedValue=t,n.pendingLoadCount++,n.resolvedLoadCount=n.pendingLoadCount)}_setAsyncPropValue(e,t,n){let r=this.asyncProps[e];r&&n>=r.resolvedLoadCount&&t!==void 0&&(this._freezeAsyncOldProps(),r.resolvedValue=t,r.resolvedLoadCount=n,this.component&&this.onPropsUpdated?.(this.component,e))}_watchPromise(e,t){let n=this.asyncProps[e];if(n){n.pendingLoadCount++;let r=n.pendingLoadCount;t.then(t=>{if(this.component&&r===n.pendingLoadCount){if(e===`data`&&eO(t))return this._resolveAsyncIterable(e,t,r);t=this._postProcessValue(n,this._normalizeAsyncValue(e,t)),this._setAsyncPropValue(e,t,r),this.component&&r===n.pendingLoadCount&&this._onResolve(e,t)}}).catch(t=>{this.component&&r===n.pendingLoadCount&&this._onError(e,t)})}}async _resolveAsyncIterable(e,t,n){if(e!==`data`){this._setPropValue(e,t);return}let r=this.asyncProps[e];if(!r||(n??=++r.pendingLoadCount)!==r.pendingLoadCount)return;let i=()=>!!(this.component&&n===r.pendingLoadCount),a=[],o=!1;try{let r=this._createStreamProcessor(e,i);for await(let s of t){if(!i())return;let t=r(s),c=t instanceof Promise?await t:t;if(!i())return;c&&(o=!0,a=c.value,this._setAsyncPropValue(e,a,n),i()&&this._onProgress(e,a))}i()&&!o&&this._setAsyncPropValue(e,a,n),i()&&this._onResolve(e,a)}catch(t){i()&&this._onError(e,t)}}_postProcessValue(e,t){let n=e.type;return n&&this.component&&(n.release&&n.release(e.resolvedValue,n,this.component),n.transform)?n.transform(t,n,this.component):t}_createAsyncPropData(e,t){if(!this.asyncProps[e]){let n=this.component&&this.component.props[_C];this.asyncProps[e]={type:n&&n[e],lastValue:null,resolvedValue:t,pendingLoadCount:0,resolvedLoadCount:0}}}},hA=class extends mA{constructor({attributeManager:e,layer:t}){super(t),this.hoverHighlightInfo=null,this.normalizedHighlightColor=!1,this.sourceCrs=null,this.packedCrs=null,this.preproject=null,this.unpreproject=null,this.preprojectionSignature=null,this.preprojectionChanged=!1,this.tessellationSignature=null,this.attributeManager=e,this.needsRedraw=!0,this.needsUpdate=!0,this.subLayers=null,this.usesPickingColorCache=!1,this.disabledPickingIndices=[]}get layer(){return this.component}refreshQueryParser(){let e=this.layer;e?.props.query&&this.dataRequest?.parser!==e.context.sqlParser?.parseQuery&&this.setAsyncProps(e.props)}_didAsyncRequestChange(e,t){if(e!==`data`)return!1;let n=this.layer,r=n?.props.query,i=typeof t==`string`,a=n?.props._dataLoadOptions??`auto`,o=n&&(r||i&&a!==`auto`)?{query:r,mode:i&&!r?a:void 0,parser:r?n.context.sqlParser?.parseQuery:void 0,fetch:i&&r?n.props.fetch:void 0,loaders:i?n.props.loaders:void 0,options:i?n.getLoadOptions():void 0}:void 0,s=!function(e,t){return Object.is(e,t)||vs(e,t,new WeakMap)}(this.dataRequest,o);return this.dataRequest=o,s}_normalizeAsyncValue(e,t){return e===`data`?it(t):t}_createStreamProcessor(e,t){if(e!==`data`)return super._createStreamProcessor(e,t);let n=[],r=0,i,a;return e=>{if(e?.batchType===`metadata`||e?.shape===`metadata`)return null;let{dataTransform:o,_dataLoadOptions:s=`auto`}=this.layer.props,c=it(e);if(rt(c)){if(i===`rows`)throw Error(`Cannot mix Arrow and row chunks`);i=`arrow`;let e=s===`snapshots`;return a?{value:a(c,e,o)}:nt(async()=>{let{createArrowStreamProcessor:e}=await import(`./arrow-stream-processor-BP2cmVBb.js`);return{createArrowStreamProcessor:e}},__vite__mapDeps([5,6,7,8,9,10]),import.meta.url).then(({createArrowStreamProcessor:n})=>t()?(a=n(),{value:a(c,e,o)}):null)}if(s===`snapshots`)throw Error(`snapshots requires Arrow chunks`);if(i===`arrow`)throw Error(`Cannot mix Arrow and row chunks`);i=`rows`;let l=(e?.shape===`object-row-table`||e?.shape===`array-row-table`||e?.shape===`unknown`)&&Array.isArray(e.data)?e.data:e;return n=o?o(l,n):n.concat(l),Object.defineProperty(n,"__diff",{enumerable:!1,value:[{startRow:r,endRow:n.length}]}),r=n.length,{value:n}}}_onProgress(e,t){let n=this.layer;e===`data`&&n&&n.props.onDataProgress?.(t,{propName:e,layer:n})}_prepareAsyncInput(e,t){let n=e===`data`?this.dataRequest:void 0;if(!n?.query)return t;let{query:r,parser:i}=n;return Promise.resolve(t).then(async e=>{let{queryLayerData:t}=await nt(async()=>{let{queryLayerData:e}=await import(`./data-query-DAYrBxlH.js`);return{queryLayerData:e}},__vite__mapDeps([11,12,13,14,15,16,17,18,19,20,21,22]),import.meta.url);return t(e,r,void 0,void 0,i)})}_fetch(e,t){let n=this.layer,r=e===`data`?this.dataRequest:void 0,i=n?.props.fetch;if(r?.query&&n){n.context.resourceManager?.unsubscribe({consumerId:n.id,requestId:e});let{fetch:a}=Sj.defaultProps;if(i&&i!==a.value)return this._prepareAsyncInput(e,i(t,{propName:e,layer:n}));let{query:o}=r;return nt(async()=>{let{queryLayerData:e}=await import(`./data-query-DAYrBxlH.js`);return{queryLayerData:e}},__vite__mapDeps([11,12,13,14,15,16,17,18,19,20,21,22]),import.meta.url).then(({queryLayerData:e})=>e(t,o,r.loaders,r.options,r.parser))}return i?i(t,{propName:e,layer:n}):super._fetch(e,t)}_onResolve(e,t){let n=this.layer;if(n){let r=n.props.onDataLoad;e===`data`&&r&&r(t,{propName:e,layer:n})}}_onError(e,t){let n=this.layer;n&&n.raiseError(t,`loading ${e} of ${this.layer}`)}},V=function(e,t,n,r){if(n===`a`&&!r)throw TypeError(`Private accessor was defined without a getter`);if(typeof t==`function`?e!==t||!r:!t.has(e))throw TypeError(`Cannot read private member from an object whose class did not declare it`);return n===`m`?r:n===`a`?r.call(e):r?r.value:t.get(e)},gA=function(e,t,n,r,i){if(r===`m`)throw TypeError(`Private method is not writable`);if(r===`a`&&!i)throw TypeError(`Private accessor was defined without a setter`);if(typeof t==`function`?e!==t||!i:!t.has(e))throw TypeError(`Cannot write private member to an object whose class did not declare it`);return r===`a`?i.call(e,n):i?i.value=n:t.set(e,n),n},H,_A,vA,yA,bA,xA,SA,CA,wA,TA,EA,ej,tj,nj,rj,ij,aj,oj=`layer.changeFlag`,sj=`layer.initialize`,cj=`layer.update`,lj=`layer.finalize`,uj=`layer.matched`,dj=2**24-1,fj=-100;function pj({layerIndex:e}){return[0,e*fj]}var mj=Object.freeze([]),hj=hb(({oldViewport:e,viewport:t})=>e.equals(t)),gj=new Uint8ClampedArray;function _j(e){return e.rowIndexes||e.pickingColors||e.instancePickingColors}function vj(e){return e.rowIndexes}function yj(e){return e.pickingColors||e.instancePickingColors}var bj=[0,0,128,128],xj={data:{type:`data`,value:mj,async:!0},dataComparator:{type:`function`,value:null,optional:!0},_dataDiff:{type:`function`,value:e=>e&&e.__diff,optional:!0},query:null,sqlFunctions:{type:`array`,value:[],compare:!0},dataTransform:{type:`function`,value:null,optional:!0},_dataLoadOptions:`auto`,onDataProgress:{type:`function`,value:null,optional:!0},onDataLoad:{type:`function`,value:null,optional:!0},onError:{type:`function`,value:null,optional:!0},fetch:{type:`function`,value:(e,{propName:t,layer:n,loaders:r,loadOptions:i,signal:a})=>{let{resourceManager:o}=n.context;if(i||=n.getLoadOptions(),r||=n._getLoadersForProp(t),a&&(i={...i,core:{...i?.core,fetch:{...i?.core?.fetch,signal:a}}}),t===`data`&&n.props._dataLoadOptions!==`auto`)return o.unsubscribe({consumerId:n.id,requestId:t}),_l(e,r,i);let s=o.contains(e);return!s&&!i&&(o.add({resourceId:e,data:gl(e,r),persistent:!1}),s=!0),s?o.subscribe({resourceId:e,onChange:e=>n.internalState?.reloadAsyncProp(t,e),consumerId:n.id,requestId:t}):gl(e,r,i)}},updateTriggers:{},visible:!0,pickable:!1,opacity:{type:`number`,min:0,max:1,value:1},operation:`draw`,onHover:{type:`function`,value:null,optional:!0},onClick:{type:`function`,value:null,optional:!0},onDragStart:{type:`function`,value:null,optional:!0},onDrag:{type:`function`,value:null,optional:!0},onDragEnd:{type:`function`,value:null,optional:!0},coordinateSystem:{type:`object`,value:`default`,validate:e=>typeof e==`string`||!!e&&typeof e==`object`,equal:lb},coordinateOrigin:{type:`array`,value:[0,0,0],compare:!0},modelMatrix:{type:`array`,value:null,compare:!0,optional:!0},wrapLongitude:!1,positionFormat:`XYZ`,colorFormat:`RGBA`,parameters:{type:`object`,value:{},optional:!0,compare:2},loadOptions:{type:`object`,value:null,optional:!0,ignore:!0},transitions:null,extensions:[],loaders:{type:`array`,value:[],optional:!0,ignore:!0},autoDepthBias:!0,getPolygonOffset:{type:`function`,value:pj,optional:!0},highlightedObjectIndex:null,autoHighlight:!1,highlightColor:{type:`accessor`,value:bj}},Sj=class extends fA{constructor(){super(...arguments),H.add(this),this.internalState=null,this.lifecycle=hC.NO_STATE,_A.set(this,void 0),vA.set(this,!1),this.parent=null}static get componentName(){return Object.prototype.hasOwnProperty.call(this,`layerName`)?this.layerName:``}get root(){let e=this;for(;e.parent;)e=e.parent;return e}toString(){return`${this.constructor.layerName||this.constructor.name}({id: '${this.props.id}'})`}project(e){L(this.internalState);let t=this.internalState.viewport||this.context.viewport,[n,r,i]=l6(this.projectPosition(e,{autoOffset:!1}),t.pixelProjectionMatrix);return e.length===2?[n,r]:[n,r,i]}unproject(e){return L(this.internalState),(this.internalState.viewport||this.context.viewport).unproject(e)}projectPosition(e,t={}){L(this.internalState);let{viewport:n=this.internalState.viewport||this.context.viewport,sourceCrs:r=this.internalState.sourceCrs,coordinateSystem:i=t.sourceCrs?.signature??this.props.coordinateSystem,modelMatrix:a=this.props.modelMatrix,coordinateOrigin:o=this.props.coordinateOrigin,autoOffset:s}=t;return function(e,t){let{viewport:n,sourceCrs:r,coordinateSystem:i,coordinateOrigin:a}=t,o=t.autoOffset===!1?null:xb(n,i,a,r),s=xS(e,{...t,offsetMode:!!o?.offsetMode});return o?.offsetMode&&sh(s,s,o.commonOrigin||n.projectPosition(o.geospatialOrigin||o.shaderCoordinateOrigin)),s}(e,{viewport:n,sourceCrs:r,coordinateSystem:i,modelMatrix:a,coordinateOrigin:o,autoOffset:s})}get isComposite(){return!1}get isDrawable(){return!0}setState(e){this.setChangeFlags({stateChanged:!0}),Object.assign(this.state,e),this.setNeedsRedraw()}setNeedsRedraw(){this.internalState&&(this.internalState.needsRedraw=!0)}setNeedsUpdate(){this.internalState&&(this.context.layerManager.setNeedsUpdate(String(this)),this.internalState.needsUpdate=!0)}get isLoaded(){return this.internalState?!V(this,vA,`f`)&&!this.internalState.isAsyncPropLoading()&&!this.internalState.accessorQueries?.pending:!1}get isCoordinateSystemLoaded(){return!V(this,vA,`f`)}_setSourceCrs(e){gA(this,vA,e===void 0,`f`),e!==void 0&&(gA(this,_A,e,`f`),this.internalState&&(this.internalState.sourceCrs=e,V(this,H,`m`,yA).call(this,this.internalState.viewport||this.context.viewport)))}get wrapLongitude(){return this.props.wrapLongitude}getModels(){let e=this.state;return e&&(e.models||e.model&&[e.model])||[]}setShaderModuleProps(...e){for(let t of this.getModels())t.shaderInputs.setProps(...e)}getAttributeManager(){return this.internalState&&this.internalState.attributeManager}getCurrentLayer(){return this.internalState&&this.internalState.layer}_getLoadersForProp(e){return this.props.loaders??[]}getLoadOptions(){return this.props.loadOptions}usePositionTransforms(){return{transformSource:`projection`,transform:this.internalState?.preproject?Cj:null}}getSubdivisionStep(){let e=this.internalState?.sourceCrs;if(!e)return 0;let t=this.context.viewport.getSubdivisionStep(e),{modelMatrix:n}=this.props;if(!t||!n)return t;let r=Math.max(Math.hypot(n[0],n[1],n[2]),Math.hypot(n[4],n[5],n[6]));return r>0?t/r:0}use64bitPositions(){let{coordinateSystem:e}=this.props;return!!this.internalState?.sourceCrs||this.context?.viewport?.projectionMode===I.CUSTOM_GEOSPATIAL||e==="default"||e===`lnglat`||e===`cartesian`}onHover(e,t){return this.props.onHover&&this.props.onHover(e,t)||!1}onClick(e,t){return this.props.onClick&&this.props.onClick(e,t)||!1}nullPickingColor(){return[0,0,0]}encodePickingColor(e,t=[]){return t[0]=e+1&255,t[1]=e+1>>8&255,t[2]=e+1>>8>>8&255,t}decodePickingColor(e){L(e instanceof Uint8Array);let[t,n,r]=e;return t+n*256+r*65536-1}getNumInstances(){return Number.isFinite(this.props.numInstances)?this.props.numInstances:this.state&&this.state.numInstances!==void 0?this.state.numInstances:function(e){if(!(typeof e==`object`&&e))throw Error(Sk);if(rt(e))return e.numRows;if(typeof e.count==`function`)return e.count();if(Number.isFinite(e.size))return e.size;if(Number.isFinite(e.length))return e.length;if(typeof e==`object`&&e&&e.constructor===Object)return Object.keys(e).length;throw Error(Ck)}(this.getColumnData())}getStartIndices(){return this.props.startIndices?this.props.startIndices:this.state&&this.state.startIndices?this.state.startIndices:null}getBounds(){return this.getAttributeManager()?.getBounds([`positions`,`instancePositions`])}_getResolvedColorScales(){return this.internalState?.accessorQueries?.scales}getShaders(e,t=this.props.extensions){(e=wk({defines:{USE_EXTERNAL_PROJECTION:this.context.viewport.projectionMode===I.CUSTOM_GEOSPATIAL}},e)).modules?.includes(t7)&&!e.plugins?.includes(n7)&&(e=wk(e,{plugins:[n7]})),e=wk(e,{disableWarnings:!0,modules:this.context.defaultShaderModules,plugins:this.context.defaultShaderPlugins});for(let n of t)e=wk(e,n.getShaders.call(this,n));return{...e,shaderAssembler:this.context.shaderAssembler}}shouldUpdateState(e){return e.changeFlags.propsOrDataChanged}updateState(e){let t=this.getAttributeManager(),{dataChanged:n}=e.changeFlags;if(n&&t){if(Array.isArray(n))for(let e of n)t.invalidateAll(e);else t.invalidateAll()}if(t){let{props:n}=e,r=this.internalState.hasPickingBuffer,i=Number.isInteger(n.highlightedObjectIndex)||!!n.pickable||n.extensions.some(e=>e.getNeedsPickingBuffer.call(this,e));if(r!==i){this.internalState.hasPickingBuffer=i;let e=_j(t.attributes);e&&(i&&e.constant&&(e.constant=!1,t.invalidate(e.id)),!e.value&&!i&&(e.constant=!0,e.value=vj(t.attributes)?[w5]:[0,0,0]))}}}finalizeState(e){for(let e of this.getModels())e.destroy();let t=this.getAttributeManager();t&&t.finalize(),this.context&&this.context.resourceManager.unsubscribe({consumerId:this.id}),this.internalState&&(this.internalState.uniformTransitions.clear(),this.internalState.finalize())}draw(e){for(let t of this.getModels())t.draw(e.renderPass,this.getModelDrawOptions(t,e))}getPickingInfo({info:e,mode:t,sourceLayer:n}){let{index:r}=e;if(r>=0){let t=this.getColumnData();Array.isArray(t)?e.object=t[r]:rt(t)&&(e.object=t.get(r))}return e}raiseError(e,t){t&&(e=Error(`${t}: ${e.message}`,{cause:e})),this.props.onError?.(e)||this.context?.onError?.(e,this)}getNeedsRedraw(e={clearRedrawFlags:!1}){return V(this,H,`m`,ij).call(this,e)}needsUpdate(){return this.internalState?this.internalState.needsUpdate||this.internalState.changeFlags.projectionChanged||this.hasUniformTransition()||this.shouldUpdateState(V(this,H,`m`,rj).call(this)):!1}hasUniformTransition(){return this.internalState?.uniformTransitions.active||!1}activateViewport(e){if(!this.internalState||!this.context.layerManager.isViewportReady(this))return;let t=this.internalState.viewport;if(this.internalState.viewport=e,V(this,vA,`f`))return;let n=V(this,H,`m`,yA).call(this,e);t&&hj({oldViewport:t,viewport:e})||(this.setChangeFlags({viewportChanged:!0,projectionChanged:n}),this.isComposite?this.needsUpdate()&&this.setNeedsUpdate():this._update())}disablePickingIndex(e){let t=this.props.data;if(!(`attributes`in t)||rt(t)){this._disablePickingIndex(e);return}let n=this.getAttributeManager()?.getAttributes()||{},r=vj(n),i=yj(n),a=r&&t.attributes&&t.attributes[r.id];if(a&&a.value){let n=a.value;for(let i=0;i<t.length;i++)n[r.getVertexOffset(i)]===e&&this._disablePickingIndex(i);return}let o=i&&t.attributes&&t.attributes[i.id];if(o&&o.value){let n=o.value,r=this.encodePickingColor(e);for(let e=0;e<t.length;e++){let t=i.getVertexOffset(e);n[t]===r[0]&&n[t+1]===r[1]&&n[t+2]===r[2]&&this._disablePickingIndex(e)}}else this._disablePickingIndex(e)}restorePickingColors(){let e=this.getAttributeManager()?.getAttributes()||{},t=_j(e);if(!t){this.internalState&&(this.internalState.disabledPickingIndices.length=0);return}let n=yj(e);this.internalState.usesPickingColorCache&&n&&n.value.buffer!==gj.buffer&&(n.value=gj.subarray(0,n.value.length)),t.updateSubBuffer({startOffset:0})}_initialize(e){L(!this.internalState);let t=this.context.viewport;this.context.viewport=e||t;try{N(sj,this);let t=this._getAttributeManager();this.internalState=new hA({attributeManager:t,layer:this}),this.internalState.viewport=e,V(this,H,`m`,tj).call(this),this.state={};let n=(this.props.coordinateSystem??`default`)==="default"?this.context.viewport.isGeospatial?`WGS84`:`cartesian`:this.props.coordinateSystem,r=V(this,_A,`f`)===void 0?ub(n):V(this,_A,`f`);L(!(r instanceof Promise)),this.internalState.sourceCrs=r,V(this,H,`m`,yA).call(this,this.context.viewport),this.internalState.uniformTransitions=new vk(this.context.timeline),this.internalState.onPropsUpdated=e=>V(e,H,`m`,aj).call(e),this.internalState.setAsyncProps(this.props),this.initializeState(this.context);for(let e of this.props.extensions)e.initializeState.call(this,this.context,e);this.setChangeFlags({dataChanged:`init`,propsChanged:`init`,viewportChanged:!0,extensionsChanged:!0}),this._update()}finally{this.context.viewport=t}}_transferState(e){N(uj,this,this===e);let{state:t,internalState:n}=e;this===e?this.internalState?.refreshQueryParser():(this.internalState=n,this.state=t,this.internalState.setAsyncProps(this.props),V(this,H,`m`,xA).call(this),V(this,H,`m`,nj).call(this,this.props,this.internalState.getLastProps()))}_update(){if(!this.internalState||V(this,vA,`f`)||!this.context.layerManager.isViewportReady(this)||(V(this,H,`m`,yA).call(this,this.internalState?.viewport||this.context.viewport),V(this,H,`m`,xA).call(this),this.internalState.accessorQueries?.pending))return;let e=this.needsUpdate();if(N(cj,this,e),!e)return;this.context.stats.get(`Layer updates`).incrementCount();let t=this.props,n=this.context,r=this.internalState,i=n.viewport,a=V(this,H,`m`,CA).call(this);r.propsInTransition=a,n.viewport=r.viewport||i,this.props=a;try{let e=V(this,H,`m`,rj).call(this),t=this.getModels(),i=!lb(e.props.coordinateSystem,e.oldProps.coordinateSystem);if(r.preprojectionChanged||this.internalState.preproject&&(i||!j(e.props.modelMatrix,e.oldProps.modelMatrix,1)||!j(e.props.coordinateOrigin,e.oldProps.coordinateOrigin,1))){let e=this.getAttributeManager();for(let[t,n]of Object.entries(e?.attributes||{}))n.settings.transformSource===`projection`&&(`transform`in n.settings&&(!n.settings.transform||n.settings.transform===Cj)&&(n.settings.transform=this.usePositionTransforms().transform),e.invalidate(t))}if(n.device)this.updateState(e);else try{this.updateState(e)}catch{}for(let t of this.props.extensions)t.updateState.call(this,e,t);this.setNeedsRedraw(),this._updateAttributes();let a=this.getModels()[0]!==t[0];this._postUpdate(e,a)}finally{n.viewport=i,this.props=t,V(this,H,`m`,tj).call(this),r.needsUpdate=!1,r.preprojectionChanged=!1,r.resetOldProps()}}_finalize(){N(lj,this),this.finalizeState(this.context);for(let e of this.props.extensions)e.finalizeState.call(this,this.context,e)}_drawLayer({renderPass:e,shaderModuleProps:t=null,uniforms:n={},parameters:r={},pipelineParameters:i,renderPassParameters:a}){if(this.props[SC]&&!this.internalState?.propsInTransition)return;V(this,H,`m`,SA).call(this);let o=this.props,s=this.context;this.props=this.internalState.propsInTransition||o;try{t&&this.setShaderModuleProps(t);let o={renderPass:e,shaderModuleProps:t,uniforms:n,parameters:r,context:s,modelDrawOptions:{pipelineParameters:i??r},modelDepthDefaults:V(this,H,`m`,EA).call(this,n),renderPassParameters:a};V(this,H,`m`,ej).call(this,o)}finally{this.props=o}}getChangeFlags(){return this.internalState?.changeFlags}setChangeFlags(e){if(!this.internalState)return;let{changeFlags:t}=this.internalState;for(let n in e)if(e[n]){let r=!1;switch(n){case`dataChanged`:let i=e[n],a=t[n];i&&Array.isArray(a)&&(t.dataChanged=Array.isArray(i)?a.concat(i):i,r=!0);default:t[n]||(t[n]=e[n],r=!0)}r&&N(oj,this,n,e)}let n=!!(t.dataChanged||t.updateTriggersChanged||t.propsChanged||t.extensionsChanged);t.propsOrDataChanged=n,t.somethingChanged=n||t.viewportChanged||t.projectionChanged||t.stateChanged}validateProps(){{let e=this.props,t=e[_C];for(let n in t){let r=t[n],{validate:i}=r;if(i&&!i(e[n],r))throw Error(`Invalid prop ${n}: ${e[n]}`)}}}updateAutoHighlight(e){this.props.autoHighlight&&!Number.isInteger(this.props.highlightedObjectIndex)&&this._updateAutoHighlight(e)}resolveColumns(e,t=!1){let n=t?this.getColumnData():this.props.data;return dk(n===this.props.data?this.props:Object.create(this.props,{data:{value:n}}),e,t)}getColumnData(){let e=it(this.props.data);if(Array.isArray(e)&&e.length===0&&!this.internalState?.isAsyncPropLoading(`data`)){let e=this.props[CC];for(let[t,n]of Object.entries(e??{})){let e=this.props[_C][t];if(e?.type===`accessor`&&`arrowWithExtensions`in e&&e.arrowWithExtensions)return{length:n.length}}}return e}hasAccessorQuery(e){return!!this.props[SC]?.[e]}getAccessorQueryTable(){return this.internalState?.accessorQueries?.table}invalidateAttribute(e=`all`){let t=this.getAttributeManager();t&&(e===`all`?t.invalidateAll():t.invalidate(e))}updateAttributes(e){let t=!1;for(let n in e)e[n].layoutChanged()&&(t=!0);let n=this.getAttributeManager(),r=!!n?.hasBufferGroups();r&&n.getBufferGroupBindings(e);for(let n of this.getModels())this._setModelAttributes(n,e,t,r)}usesNormalizedColors(){return!this.parent&&!!this.context.normalizedColors}_updateAttributes(){let e=this.getAttributeManager();if(!e)return;let t=this.props,n=this.usesNormalizedColors();for(let t of Object.values(e.attributes)){let{settings:e}=t;e.semanticType===`color`&&e.normalizedColorInput!==n&&(e.normalizedColorInput=n,t.setNeedsUpdate())}let r=this.getNumInstances(),i=this.getStartIndices(),a=this.getColumnData();e.update({data:a,numInstances:r,startIndices:i,props:t,transitions:t.transitions,buffers:a.attributes,context:this});let o=e.getChangedAttributes({clearChangedFlags:!0});this.updateAttributes(o)}getUniformTransitionValue(e,t){return t}isUniformTransitionValue(e){return!Object.hasOwn(this.props,gC)&&Object.hasOwn(this.props,e)}calculateInstancePickingColors(e,{numInstances:t}){if(e.constant)return;let n=Math.floor(gj.length/4);this.internalState.usesPickingColorCache=!0;let r=t>0&&gj[0]===0;if(n<t||r){t>dj&&M.warn(`Layer has too many data objects. Picking might not be able to distinguish all objects.`)(),gj=iS.allocate(gj,t,{size:4,copy:!0,maxCount:Math.max(t,dj)});let e=Math.floor(gj.length/4),i=[0,0,0],a=r?0:n;for(let t=a;t<e;t++)this.encodePickingColor(t,i),gj[t*4+0]=i[0],gj[t*4+1]=i[1],gj[t*4+2]=i[2],gj[t*4+3]=0}e.value=gj.subarray(0,t*4)}_setModelAttributes(e,t,n=!1,r=!1){if(!Object.keys(t).length)return;let i=this.getAttributeManager(),a=r?{}:t;if(e instanceof fk&&i){V(this,H,`m`,wA).call(this,e,i,a);return}if(i?.hasBufferGroups()){V(this,H,`m`,TA).call(this,e,i,a);return}if(n){let n=this.getAttributeManager();e.setBufferLayout(n.getBufferLayouts(e)),t=n.getAttributes()}let o=e.userData?.excludeAttributes||{},s={},c={};for(let n in t){if(o[n])continue;let r=t[n].getValue();for(let i in r){let a=r[i];a instanceof D?t[n].settings.isIndexed?e.setIndexBuffer(a):s[i]=a:a&&(c[i]=a)}}e.setAttributes(s),e.setConstantAttributes(c)}_disablePickingIndex(e){let t=this.getAttributeManager()?.getAttributes()||{},n=vj(t);if(n){let t=n.getVertexOffset(e),r=n.getVertexOffset(e+1),i=new Uint32Array(r-t);i.fill(w5),n.buffer.write(i,t*i.BYTES_PER_ELEMENT);return}let r=yj(t);if(!r){this.internalState&&function(e,t){e.length===10?M.warn(`pickMultipleObjects can only exclude 10 previously picked objects for layers without picking buffers`)():e.push(t)}(this.internalState.disabledPickingIndices,e);return}let i=r.getVertexOffset(e),a=r.getVertexOffset(e+1);r.buffer.write(new Uint8Array(a-i),i)}getModelDrawOptions(e,t){let{modelDrawOptions:n,modelDepthDefaults:r}=t;if(!r)return n;let i=Object.fromEntries([...Object.entries(r).filter(([t])=>e.parameters[t]===void 0),...Object.entries(n?.pipelineParameters??{}).filter(([,e])=>e!==void 0)]);return{...n,pipelineParameters:i}}_updateAutoHighlight(e){let t={highlightedObjectColor:e.picked?e.color:null},{highlightColor:n}=this.props,r=this.internalState;if(r.hoverHighlightInfo=e.picked?{...e}:null,e.picked&&typeof n==`function`){let r=n(e);t.highlightColor=r,t.normalizedHighlightColor=this.usesNormalizedColors()&&Array.isArray(r)}this.setShaderModuleProps({picking:t}),this.setNeedsRedraw()}_getAttributeManager(){let e=this.context;return new ok(e.device,{id:this.props.id,stats:e.stats,timeline:e.timeline})}_postUpdate(e,t){let{props:n,oldProps:r,changeFlags:i}=e,a=this.state.model;a?.isInstanced&&a.setInstanceCount(this.getNumInstances());let{autoHighlight:o,highlightedObjectIndex:s,highlightColor:c}=n,l=this.internalState,u=this.usesNormalizedColors(),d=l.normalizedHighlightColor!==u;l.normalizedHighlightColor=u;let f=!!(i.dataChanged&&l.hoverHighlightInfo);if((t||!o||Number.isInteger(s)||f)&&(l.hoverHighlightInfo=null),t||r.autoHighlight!==o||r.highlightedObjectIndex!==s||r.highlightColor!==c||d||f){let e={},n=l.hoverHighlightInfo,i=typeof c==`function`?n&&c({...n,layer:n.layer?.id===this.id?this:n.layer,sourceLayer:n.sourceLayer?.id===this.id?this:n.sourceLayer}):Array.isArray(c)&&c;i&&(e.highlightColor=i,e.normalizedHighlightColor=u&&Array.isArray(i)&&(typeof c==`function`||i!==bj)),(t||r.autoHighlight!==o||s!==r.highlightedObjectIndex||f)&&(e.highlightedObjectColor=Number.isFinite(s)&&s>=0?this.encodePickingColor(s):null),this.setShaderModuleProps({picking:e})}}};_A=new WeakMap,vA=new WeakMap,H=new WeakSet,yA=function(e){let t=this.internalState,n=!db(e.projectionMode,t.sourceCrs,e.crs),r=JSON.stringify([t.sourceCrs?.signature,n?e.projectionMode===I.CUSTOM_GEOSPATIAL?e.crs?.signature:`WGS84`:null]),i=t.preprojectionSignature!==r;i&&(Object.assign(t,e.getPreprojection(t.sourceCrs)),t.preprojectionSignature=r,t.preprojectionChanged=!0);let a=JSON.stringify([e.crs?.signature,e.projectionSignature]),o=t.tessellationSignature!==a;return t.tessellationSignature=a,Object.assign(this.state,{sourceCrs:t.sourceCrs,packedCrs:t.packedCrs,preproject:t.preproject,unpreproject:t.unpreproject}),(i||o)&&t.changeFlags&&this.setChangeFlags({projectionChanged:!0}),i||o},bA=function(){return Array.from(new Map([...this.context.sqlFunctions??[],...this.props.sqlFunctions??[]].map(e=>[e.name.toUpperCase(),e])).values())},xA=function(){let e=this.internalState,t=this.props[SC];if(!t){e.accessorQueries=void 0;return}let n=this.props.data;if(n==null||Array.isArray(n)&&n.length===0||e.isAsyncPropLoading(`data`)&&!rt(it(n))){e.accessorQueries=void 0;return}let r=this.context.sqlParser?.parseExpression,i=V(this,H,`m`,bA).call(this),a=Object.fromEntries(Object.entries(t).map(([e,t])=>[e,t.sql])),o=e.accessorQueries,s=e=>{let t=e.props[SC];return t&&e.props.data===n&&e.context.sqlParser?.parseExpression===r&&j(V(e,H,`m`,bA).call(e),i,1)&&Object.keys(t).length===Object.keys(a).length&&Object.entries(a).every(([e,n])=>t[e]?.sql===n)},c=(e,t)=>{for(let[n,r]of Object.entries(e.props[SC]))r.column=t?.[n]};if(o&&o.source===n&&o.parseExpression===r&&j(o.functions,i,1)&&j(o.expressions,a,1)){c(this,o.columns);return}let l={source:n,expressions:a,parseExpression:r,functions:i,scales:o?.scales,pending:!0};e.accessorQueries=l,c(this,void 0);let u=()=>{let t=e.layer;return e.accessorQueries===l&&t&&s(t)?t:null};nt(async()=>{let{evaluateAccessorQueries:e}=await import(`./accessor-queries-BdrpqLkY.js`);return{evaluateAccessorQueries:e}},__vite__mapDeps([23,9,8,7,10,24,25,20,14,26,21,22,27]),import.meta.url).then(({evaluateAccessorQueries:e})=>e(n,a,r,o,i)).then(({table:e,scales:t})=>{let n=u();n&&(l.table=e,l.scales=Object.keys(t).length?t:void 0,l.pending=!1,l.columns=Object.fromEntries(Object.keys(a).map(t=>[t,e.getChild(t)])),c(n,l.columns),n.setChangeFlags({dataChanged:`SQL accessors resolved`}),n.setNeedsUpdate())},e=>{let t=u();t&&(l.scales=void 0,l.pending=!1,t.setNeedsUpdate(),t.raiseError(e,`evaluating SQL accessors`),t.setChangeFlags({dataChanged:`SQL accessor evaluation failed`}))})},SA=function(){let e=this.getAttributeManager();e&&e.updateTransition()},CA=function(){let{uniformTransitions:e}=this.internalState;if(e.active){let t=e.update(),n=Object.create(this.props);for(let e in t)Object.defineProperty(n,e,{value:t[e]});return n}return this.props},wA=function(e,t,n){let r=e.userData?.excludeAttributes||{},i=t.getBufferGroupBindings(n,e,r),a={...t.getAttributes()},o;for(let e in a)r[e]||i.groupedAttributeIds.has(e)?delete a[e]:a[e].settings.isIndexed&&(o=a[e].getBuffer(),delete a[e]);let s=t.getGPUVectors(a,{...i,length:this.getNumInstances()});e.setGPUAttributes(s,i.bufferLayouts),o!==void 0&&e.setIndexBuffer(o)},TA=function(e,t,n){let r=e.userData?.excludeAttributes||{},i=t.getBufferGroupBindings(n,e,r);e.setBufferLayout(i.bufferLayouts);let a={...i.buffers},o={},s=t.getAttributes();for(let t in s){if(r[t]||i.groupedAttributeIds.has(t))continue;let n=s[t],c=n.getValue();for(let t in c){let r=c[t];r instanceof D?n.settings.isIndexed?e.setIndexBuffer(r):a[t]=r:r&&(o[t]=r)}}e.setAttributes(a),e.setConstantAttributes(o)},EA=function(e){let{autoDepthBias:t,getPolygonOffset:n}=this.props,r=e.layerIndex??0,i=t&&n!==pj?n?.(e):void 0,a=Math.round(i?.[1]??r*fj)||0;return{depthWriteEnabled:!0,depthCompare:`less-equal`,...t&&n!==null&&{depthBias:a},...i&&{depthBiasSlopeScale:i[0]}}},ej=function(e){let{renderPass:t,renderPassParameters:n}=e,r=t.getParameters();try{n&&t.setParameters(n);for(let t of this.props.extensions)t.draw.call(this,e,t);this.draw(e)}finally{t.setParameters(r)}},tj=function(){this.internalState.changeFlags={dataChanged:!1,propsChanged:!1,updateTriggersChanged:!1,viewportChanged:!1,projectionChanged:!1,stateChanged:!1,extensionsChanged:!1,propsOrDataChanged:!1,somethingChanged:!1}},nj=function(e,t){let n={...function(e,t){let n=yk({newProps:e,oldProps:t,propTypes:e[_C],ignoreProps:{data:null,updateTriggers:null,extensions:null,transitions:null}}),r=function(e,t){if(t===null)return`oldProps is null, initial diff`;let n=!1,{dataComparator:r,_dataDiff:i}=e;r?r(e.data,t.data)||(n=`Data comparator detected a change`):e.data!==t.data&&(n=`A new data container was supplied`);let a=e[CC],o=t[CC];if(Object.keys(a??{}).some(e=>a[e]!==o?.[e])||Object.keys(o??{}).some(e=>!a?.[e]))return`An Arrow row accessor changed`;let s=e[SC],c=t[SC];return Object.keys(c??{}).some(t=>{let n=e[_C][t];return(typeof n?.arrow==`string`||e.extensions?.length>0&&n?.arrowWithExtensions)&&s?.[t]?.sql!==c[t].sql})?`An Arrow row accessor query changed`:(n&&i&&(n=i(e.data,t.data)||n),n)}(e,t),i=!1;return r||(i=function(e,t){if(t===null||`all`in e.updateTriggers&&xk(e,t,`all`))return{all:!0};let n={},r=!1;for(let i in e.updateTriggers)i!==`all`&&xk(e,t,i)&&(n[i]=!0,r=!0);return r?n:!1}(e,t)),{dataChanged:r,propsChanged:n,updateTriggersChanged:i,extensionsChanged:function(e,t){if(t===null)return!0;let n=t.extensions,{extensions:r}=e;if(r===n)return!1;if(!n||!r||r.length!==n.length)return!0;for(let e=0;e<r.length;e++)if(!r[e].equals(n[e]))return!0;return!1}(e,t),transitionsChanged:function(e,t){if(!e.transitions)return!1;let n={},r=e[_C],i=!1;for(let a in e.transitions){let o=r[a],s=o&&o.type;(s===`number`||s===`color`||s===`array`)&&bk(e[a],t[a],o)&&(n[a]=!0,i=!0)}return i?n:!1}(e,t)}}(e,t),projectionChanged:!lb(e.coordinateSystem,t.coordinateSystem)};if(n.updateTriggersChanged)for(let e in n.updateTriggersChanged)n.updateTriggersChanged[e]&&this.invalidateAttribute(e);if(n.transitionsChanged)for(let r in n.transitionsChanged)this.internalState.uniformTransitions.add(r,this.getUniformTransitionValue(r,t[r]),this.getUniformTransitionValue(r,e[r]),e.transitions?.[r]);return this.setChangeFlags(n)},rj=function(){return{props:this.props,oldProps:this.internalState.getOldProps(),context:this.context,changeFlags:this.internalState.changeFlags}},ij=function(e){if(!this.internalState)return!1;let t=!1;t||=this.internalState.needsRedraw&&this.id;let n=this.getAttributeManager(),r=n?n.getNeedsRedraw(e):!1;if(t||=r)for(let e of this.props.extensions)e.onNeedsRedraw.call(this,e);return this.internalState.needsRedraw=this.internalState.needsRedraw&&!e.clearRedrawFlags,t},aj=function(){V(this,H,`m`,nj).call(this,this.props,this.internalState.getLastProps()),this.setNeedsUpdate()},Sj.defaultProps=xj,Sj.layerName=`Layer`;function Cj(e){let t=[e[0],e[1],e[2]??0];this.props.modelMatrix&&oh(t,t,this.props.modelMatrix);for(let e=0;e<3;e++)t[e]+=this.props.coordinateOrigin[e];return this.internalState.preproject(t)}var wj=class{static get componentName(){return Object.prototype.hasOwnProperty.call(this,`extensionName`)?this.extensionName:``}constructor(e){e&&(this.opts=e)}equals(e){return this===e||this.constructor===e.constructor&&j(this.opts,e.opts,1)}getShaders(e){return null}getAggregationShaderProps(e,t){}getSubLayerProps(e){let{defaultProps:t}=e.constructor,n={updateTriggers:{}};for(let e in t)if(e in this.props){let r=t[e],i=this.props[e];n[e]=i,r&&r.type===`accessor`&&(n.updateTriggers[e]=this.props.updateTriggers[e],typeof i==`function`&&(n[e]=this.getSubLayerAccessor(i)))}return n}initializeState(e,t){}updateState(e,t){}onNeedsRedraw(e){}getNeedsPickingBuffer(e){return!1}draw(e,t){}finalizeState(e,t){}};wj.defaultProps={},wj.extensionName=`LayerExtension`;var Tj={bearing:0,pitch:0,position:[0,0,0]},Ej={speed:1.2,curve:1.414},eM=class extends m3{constructor(e={}){super({compare:[`longitude`,`latitude`,`zoom`,`bearing`,`pitch`,`position`],extract:[`width`,`height`,`longitude`,`latitude`,`zoom`,`bearing`,`pitch`,`position`],required:[`width`,`height`,`latitude`,`longitude`,`zoom`]}),this.opts={...Ej,...e}}interpolateProps(e,t,n){let r=function(e,t,n,r){let{startZoom:i,startCenterXY:a,uDelta:o,w0:s,u1:c,S:l,rho:u,rho2:d,r0:f}=v6(e,t,r);if(c<h6){let r={longitude:0,latitude:0,zoom:0};for(let i of g6)r[i]=g3(e[i],t[i],n);return r}let p=n*l,m=Math.cosh(f)/Math.cosh(f+u*p),h=s*((Math.cosh(f)*Math.tanh(f+u*p)-Math.sinh(f))/d)/c,g=i+function(e){return v3(e)}(1/m),_=function(e,t,n){return e[0]=t[0]*n,e[1]=t[1]*n,e}([],o,h);eh(_,_,a);let v=r6(_);return{longitude:v[0],latitude:v[1],zoom:g}}(e,t,n,this.opts);for(let i in Tj)r[i]=p(e[i]||Tj[i],t[i]||Tj[i],n);return r}getDuration(e,t){let{transitionDuration:n}=t;return n===`auto`&&(n=function(e,t,n){let r={..._6,...n},{screenSpeed:i,speed:a,maxDuration:o}=r,{S:s,rho:c}=v6(e,t,r),l=1e3*s,u;return u=Number.isFinite(i)?l/(i/c):l/a,Number.isFinite(o)&&u>o?0:u}(e,t,this.opts)),n}},tM=class{constructor(e){this.indexStarts=[0],this.vertexStarts=[0],this.vertexCount=0,this.instanceCount=0;let{attributes:t={}}=e;this.typedArrayManager=iS,this.attributes={},this._attributeDefs=t,this.opts=e,this.updateGeometry(e)}updateGeometry(e){Object.assign(this.opts,e);let{data:t,buffers:n={},getGeometry:r,geometryBuffer:i,positionFormat:a,dataChanged:o,normalize:s=!0}=this.opts;if(this.data=t,this.geometryAccessor=r,this.inputPositionSize=i&&i.size||(a===`XY`?2:3),this.positionSize=this.opts.transform?3:this.inputPositionSize,this.buffers=n,this.normalize=s,i&&(L(t.startIndices),this.geometryAccessor=this.getGeometryFromBuffer(i),!s&&!this.opts.transform&&(n.vertexPositions=i)),this.geometryBuffer=n.vertexPositions,Array.isArray(o))for(let e of o)this._rebuildGeometry(e);else this._rebuildGeometry()}updatePartialGeometry({startRow:e,endRow:t}){this._rebuildGeometry({startRow:e,endRow:t})}getGeometry(...e){let t=this.geometryAccessor?.(...e);return!t||!this.opts.transform?t??null:nM(this.prepareGeometry(t),this.inputPositionSize,this.opts.transform)}prepareGeometry(e){return e}getGeometryFromBuffer(e){let t=e.value||e;return ArrayBuffer.isView(t)?tO(t,{size:this.inputPositionSize,offset:e.offset,stride:e.stride,startIndices:this.data.startIndices}):null}_allocate(e,t){let{attributes:n,buffers:r,_attributeDefs:i,typedArrayManager:a}=this;for(let o in i)if(o in r)a.release(n[o]),n[o]=null;else{let r=i[o];r.copy=t,n[o]=a.allocate(n[o],e,r)}}_forEachGeometry(e,t,n){let{data:r}=this,{iterable:i,objectInfo:a}=ED(r,t,n);for(let t of i)a.index++,e(this.getGeometry(t,a),a.index)}_rebuildGeometry(e){if(!this.data)return;let{indexStarts:t,vertexStarts:n,instanceCount:r}=this,{data:i,geometryBuffer:a}=this,{startRow:o=0,endRow:s=1/0}=e||{},c={};if(e||(t=[0],n=[0]),this.normalize||!a)this._forEachGeometry((e,t)=>{let r=e&&this.normalizeGeometry(e);c[t]=r,n[t+1]=n[t]+(r?this.getGeometrySize(r):0)},o,s),r=n[n.length-1];else if(n=i.startIndices,r=n[i.length]||0,ArrayBuffer.isView(a))r||=a.length/this.positionSize;else if(a instanceof D){let e=this.positionSize*4;r||=a.byteLength/e}else if(a.buffer){let e=a.stride||this.positionSize*4;r||=a.buffer.byteLength/e}else if(a.value){let e=a.value,t=a.stride/e.BYTES_PER_ELEMENT||this.positionSize;r||=e.length/t}this._allocate(r,!!e),this.indexStarts=t,this.vertexStarts=n,this.instanceCount=r;let l={},u=(e,i)=>{l.vertexStart=n[i],l.indexStart=t[i];let a=n[i+1]??r;l.geometrySize=a-n[i],l.geometryIndex=i,this.updateGeometryAttributes(e,l)};if(this.normalize||!a)for(let e=o;e<Math.min(s,n.length-1);e++)u(c[e],e);else this._forEachGeometry((e,t)=>{u(e,t)},o,s);this.vertexCount=t[t.length-1]}};function nM(e,t,n){if(`positions`in e)return{...e,positions:nM(e.positions,t,n),...e.holeIndices&&{holeIndices:Array.from(e.holeIndices,e=>e/t*3)}};if(!e.length)return[];if(typeof e[0]!=`number`)return Array.from(e,e=>nM(e,t,n));let r=[];for(let i=0;i<e.length;i+=t){let a=n([e[i],e[i+1],t===3?e[i+2]:0]);r.push(a[0],a[1],a[2]??0)}return r}var rM=class{get length(){return this.prepared?.length??0}getBounds(){return this.prepared?.bounds??null}getPickingObject(e){return this.prepared?.rows.at(e)}get hasRowIndexes(){return!!this.prepared?.columns.rowIndexes}constructor(e,t,n,r=!1,i=!1){this.device=e,this.definitions=t,this.name=n,this.useRowIndexes=r,this.useTable=i,this.version=0,this.conversionRevision=0,this.loading=!1}getBufferLayouts(e=!1){let t={};for(let e of Object.values(this.definitions))t[e.attribute]=e.semantic===`color`?`unorm8x4`:e.size===1?`float32`:`float32x${e.size}`,e.semantic===`position`&&(t[`${e.attribute}64Low`]=`float32x3`);e&&(t.rowIndexes=`uint32`);let n=0,r=Object.entries(t).map(([e,t])=>{let r={attribute:e,format:t,byteOffset:n};return n+=at(t).byteLength,r});return[{name:`${this.name}-initial`,stepMode:`instance`,byteStride:0,attributes:r}]}needsUpdate(e,t){return!this.request||e.data!==this.request.source||e._dataLoadOptions!==t._dataLoadOptions||!j(e.modelMatrix,t.modelMatrix,1)||e.colorFormat!==t.colorFormat||!j(e.coordinateOrigin,t.coordinateOrigin,1)||e.coordinateSystem!==t.coordinateSystem||Object.entries(this.definitions).some(([n,r])=>e[n]!==t[n]||e[r.accessor]!==t[r.accessor])}updateIfNeeded({props:e,oldProps:t,changeFlags:n},{dataLoading:r,changed:i,failed:a,positionOptions:o,prepareFallbacks:s,normalizedColors:c=!1}){if(!r&&(n.dataChanged||n.updateTriggersChanged||n.projectionChanged||this.request?.normalizedColors!==c||this.needsUpdate(e,t)))return this.update(e,i,a,o,s,!n.projectionChanged&&!n.updateTriggersChanged,c)}async update(e,t,n,r={},i,a=!0,o=!1){var s;let c=++this.version;a||this.conversionRevision++;let l=this.conversionRevision;this.loading=!0;let u=this.request,d={source:e.data,normalizedColors:o};this.request=d;let f=[];try{let n=this.getRows(e.data,u);if(d.rows=n,c!==this.version)return;if(r.requireRows&&!n.length){this.prepared?.destroy(),this.prepared={columns:{},length:0,source:e.data,rows:n,destroy(){}},this.loading=!1,t();return}let{ArrowConverter:p}=await nt(async()=>{let{ArrowConverter:e}=await import(`./arrow-converter-DHqBvW-T.js`);return{ArrowConverter:e}},__vite__mapDeps([28,4,3,29,8,7]),import.meta.url),{appendArrowColumn:m}=await nt(async()=>{let{appendArrowColumn:e}=await import(`./append-arrow-column-Dc-IeCHS.js`);return{appendArrowColumn:e}},__vite__mapDeps([30,8,7,29,3]),import.meta.url),h=new p(this.device),g=this.prepared,_=g?.revision===l&&j(e.updateTriggers,g.props?.updateTriggers,2)&&a&&e._dataLoadOptions!==`snapshots`&&!r.transform&&!g?.transformed&&g?.fp64===r.fp64&&g?.props&&[`modelMatrix`,`coordinateOrigin`,`coordinateSystem`,`colorFormat`].every(t=>j(e[t],g.props[t],1)),v={},y=new Set,b={},x,S=!0;r={...r,onPosition:e=>{if(!e)S=!1;else{x??=[[1/0,1/0,1/0],[-1/0,-1/0,-1/0]];for(let t=0;t<3;t++){let n=e[t]??0;x[0][t]=Math.min(x[0][t],n),x[1][t]=Math.max(x[1][t],n)}}}};let C=dk(e,this.definitions,this.useTable),w,T;for(let[e,t]of Object.entries(this.definitions)){let n=C[e];if(!n)continue;if(n instanceof ot){let e=t.semantic===`color`?`unorm8x4`:t.size===1?`float32`:`float32x`+t.size;if(n.format!==e&&!(t.allowPackedXY&&n.format===`float32x2`))throw Error(`GPU column format must match the shader input`);if(t.semantic===`position`){if(r.transform)throw Error(`GPU positions cannot be CPU-preprojected`);S=!1}}let i=n instanceof ot?{vector:n,residualVector:void 0,destroy(){}}:await m(h,n,{name:e,semantic:t.semantic===`vector`?`numeric`:t.semantic,...t.semantic===`position`?{format:`float32x3`,transform:r.transform??void 0,fp64:r.fp64}:{}},e=>f.push(e),_?g?.arrow?.[e]:void 0);if(!(n instanceof ot)){v[e]=i;for(let e of i.resources)g?.resources?.has(e)&&y.add(e);i.bounds&&(r.onPosition(i.bounds[0]),r.onPosition(i.bounds[1]))}if(c!==this.version){for(let e of f)e.destroy();return}let a=i.vector.data.map(e=>e.length);if(T&&(a.length!==T.length||a.some((e,t)=>e!==T[t])))throw Error(`Arrow column chunk structures must match`);if(T??=a,w??=i.vector.length,i.vector.length!==w)throw Error(`Arrow column lengths must match`);b[t.attribute]=i.vector,t.semantic===`position`&&i.residualVector&&(b[`${t.attribute}64Low`]=i.residualVector)}if(w??=n.length,T??=[w],n.length&&n.length!==w)throw Error(`data rows must match Arrow column lengths`);let E=i?.(n,w,e=>f.push(e));for(let[t,i]of Object.entries(this.definitions))C[t]||(b[i.attribute]=await this.makeAccessorColumn(e,i.accessor,i.size,i.semantic===`color`,w,f,b,r,n,i.semantic===`position`?`${i.attribute}64Low`:void 0,i.defaultValue,E?.[i.accessor],i.attribute,o?i.defaultColor:void 0));this.useRowIndexes&&e.data?.attributes?.rowIndexes&&(b.rowIndexes=await this.makeAccessorColumn(e,`rowIndexes`,1,!1,w,f,b,r,n));for(let e of Object.values(this.definitions))e.semantic===`position`&&(b[s=`${e.attribute}64Low`]??(b[s]=new m0({format:`float32x3`,value:new Float32Array(3)})));if(c!==this.version){for(let e of f)e.destroy();return}for(let e of y)g?.resources?.delete(e);this.prepared?.destroy();let D=new Set([...f,...y]);this.prepared={columns:b,arrow:v,resources:D,props:e,fp64:r.fp64,transformed:!!r.transform,revision:l,length:w,chunkLengths:T,bounds:w&&S?x:void 0,source:e.data,rows:n,destroy:()=>{for(let e of D)e.destroy();D.clear()}},this.loading=!1,t()}catch(e){for(let e of f)e.destroy();c===this.version&&(this.loading=!1,n(e),t())}}draw(e,t,n,r,i){let a=this.prepared;if(!a?.length)return;let o={},s={},c=[];for(let[e,t]of Object.entries(a.columns)){if(t instanceof m0){s[e]=t;continue}let n=0,r=(a.chunkLengths??[]).filter(e=>e>0).map(e=>{let r=0,i=t.data.find(e=>n<r+e.length||(r+=e.length,!1)),a=i.byteOffset+(n-r)*i.byteStride;return n+=e,{buffer:i.buffer instanceof b0?i.buffer.buffer:i.buffer,byteOffset:a,length:e,format:t.format,byteStride:i.byteStride,rowByteLength:i.rowByteLength}});o[e]={name:e,format:t.format,length:t.length,byteStride:t.byteStride,rowByteLength:t.rowByteLength,data:r},c.push({name:e,stepMode:`instance`,byteStride:t.byteStride,attributes:[{attribute:e,format:t.format,byteOffset:0}]})}e.setAttributeVectors({...o,...s},c),e.drawBatches(t,{vectors:o,onBatch:({rowIndexOffset:t,rowCount:r})=>{i!==void 0&&e.setInstanceCount(Math.max(0,Math.min(r,i-t))),n?.(t,r)}},r)}destroy(){this.version++,this.prepared?.destroy(),this.prepared=void 0,this.request=void 0}getRows(e,t){if(e&&Number.isFinite(e.length))return{length:e.length,at:t=>e[t]};if(e&&Number.isFinite(e.numRows)&&typeof e.get==`function`)return{length:e.numRows,at:t=>e.get(t)};let n=e?.[Symbol.iterator]?.();if(!n)return{length:0,at:()=>null};if(n===e){if(t&&t.source===e){if(t.rows)return t.rows;throw Error(`Replace a failed row iterator before retrying`)}if(this.prepared&&this.prepared.source===e)return this.prepared.rows}let r=Array.from({[Symbol.iterator]:()=>n});return{length:r.length,at:e=>r[e]}}async makeAccessorColumn(e,t,n,r,i,a,o,s,c,l,u=0,d,f,p){let m=!1,h=d??e.data?.attributes?.[t]??(f&&e.data?.attributes?.[f]);if(h){let o=ArrayBuffer.isView(h)?{value:h}:h instanceof D?{buffer:h}:h,c=o.value,u=o.size??(r?e.colorFormat?.length:void 0)??n,d=o.type??(c instanceof Float64Array?`float64`:c?y.getDataType(c):t===`rowIndexes`?`uint32`:r?`unorm8`:`float32`);!o.type&&(o.normalized??r)&&d!==`float64`&&(d=d.replace(`int`,`norm`));let f=d===`float64`?null:y.getDataTypeInfo(d);if(!o.constant&&u===n&&d!==`float64`&&(!f.integer||t===`rowIndexes`)&&!(l&&(s.transform||c))){let e=n===1?d:`${d}x${n}`,r=at(e).byteLength,u=o.buffer??this.device.createBuffer({data:c,usage:D.VERTEX|D.COPY_SRC|D.COPY_DST});if(o.buffer||a.push(u),i&&(o.offset??0)+(i-1)*(o.stride??r)+r>u.byteLength)throw Error(`Binary attribute is shorter than the Arrow columns`);return l&&s.onPosition?.(null),new ot({type:`buffer`,name:t,buffer:u,ownsBuffer:!1,format:e,length:i,byteOffset:o.offset??0,rowByteLength:r,byteStride:o.stride??r})}let p=d===`float64`?Float64Array:y.getTypedArrayConstructor(d),g=c??await o.buffer.readAsync(),_=c??new p(g.buffer,g.byteOffset,g.byteLength/p.BYTES_PER_ELEMENT),v=(o.stride??u*_.BYTES_PER_ELEMENT)/_.BYTES_PER_ELEMENT,b=(o.offset??0)/_.BYTES_PER_ELEMENT,x=o.constant?1:i;if(x&&b+(x-1)*v+u>_.length)throw Error(`Binary attribute is shorter than the Arrow columns`);m=r;let S=e=>{if(!f?.normalized)return e;let t=f.byteLength*8;return f.signed?Math.max(-1,e/(2**(t-1)-1)):e/(2**t-1)},C=e=>u===1?S(_[b+e*v]):Array.from(_.subarray(b+e*v,b+e*v+u),S);e={...e,[t]:o.constant?C(0):(e,{index:t})=>C(t)}}let g=e[t],_=t===`rowIndexes`?`uint32`:r&&!m?`unorm8x4`:n===1?`float32`:`float32x${n}`,v=l&&s.fp64?new Float32Array(Math.max(1,i)*n):void 0,b=(t,i,a)=>{if(l&&s.onPosition?.(t),l&&s.transform&&(t=s.transform(t)),n===1){let e=Number.isFinite(t)?t:t?.[0];i[a]=Number.isFinite(e)?e:u}else if(p&&!m&&Array.isArray(t)&&(typeof g==`function`||t!==p))CD(t,i,a,e.colorFormat===`RGB`?3:n),e.colorFormat===`RGB`&&(i[a+3]=255);else for(let o=0;o<n;o++)i[a+o]=r&&!m&&o===3&&e.colorFormat===`RGB`?255:t?.[o]??(r&&o===3?m?1:255:0),v&&(v[a+o]=(t?.[o]??0)-i[a+o])};if(typeof g!=`function`){let e=t===`rowIndexes`?new Uint32Array(n):r&&!m?new Uint8ClampedArray(n):new Float32Array(n);return b(g,e,0),v&&(o[l]=new m0({format:`float32x3`,value:v.slice(0,n)})),new m0({format:_,value:e instanceof Uint8ClampedArray?new Uint8Array(e.buffer):e})}let x=t===`rowIndexes`?new Uint32Array(i*n):r&&!m?new Uint8ClampedArray(i*n):new Float32Array(i*n),{objectInfo:S}=ED(null);S.data=e.data;for(let e=0;e<i;e++)S.index=e,b(g(c.at(e)??null,S),x,e*n);let C=e=>{let n=this.device.createBuffer({data:e,usage:D.VERTEX|D.COPY_DST|D.COPY_SRC});return a.push(n),new ot({type:`buffer`,name:t,buffer:n,ownsBuffer:!1,format:_,length:i})};return v&&(o[l]=C(v)),C(x)}},iM=`layout(std140) uniform pathUniforms {
  float widthScale;
  float widthMinPixels;
  float widthMaxPixels;
  float jointType;
  float capType;
  float miterLimit;
  bool billboard;
  highp int widthUnits;
} path;
`,aM={name:`path`,source:null,vs:iM,fs:iM,uniformTypes:{widthScale:`f32`,widthMinPixels:`f32`,widthMaxPixels:`f32`,jointType:`f32`,capType:`f32`,miterLimit:`f32`,billboard:`i32`,widthUnits:`i32`}},oM=!1,sM=null,cM=()=>{sM??=function(){let e=new Worker(new URL(new URL(`python-B-m6Rlph.js`,import.meta.url).href,``+import.meta.url),{type:`module`}),t=new Map;e.onmessage=({data:{id:e,answer:n,error:r}})=>{if(!e){oM=!0;return}let i=t.get(e);t.delete(e),r?i.reject(Error(r)):i.resolve(JSON.parse(n))},e.onerror=e=>{for(let n of t.values())n.reject(Error(e.message))},e.postMessage({site:new URL(`.`,document.baseURI).href});let n=0;return(r,i)=>new Promise((a,o)=>{t.set(++n,{resolve:a,reject:o}),e.postMessage({id:n,name:r,body:JSON.stringify(i)})})}()};async function lM(e,t){return cM(),sM(e,t)}var uM={title:[`مسیریاب تهران`,`Tehran Routes`],subtitle:[`بهینه‌سازی مسیر با الگوریتم‌های گراف`,`Route optimization with graph algorithms`],from:[`مبدأ`,`From`],to:[`مقصد`,`To`],swap:[`جابه‌جایی مبدأ و مقصد`,`Swap start and destination`],choose:[`مبدأ و مقصد را از فهرست‌ها انتخاب کنید یا روی نقشه بزنید.`,`Choose a start and a destination from the lists, or click them on the map.`],pick:[`انتخاب کنید…`,`Choose…`],preparing:[`پایتون در مرورگر شما آماده می‌شود. چند ثانیه صبر کنید…`,`Starting Python in your browser. This takes a few seconds…`],picked:[`نقطهٔ انتخابی`,`Picked point`],close:[`بستن پنجره`,`Close`],goal:[`هدف`,`Goal`],distance:[`کوتاه‌ترین`,`Shortest`],time:[`سریع‌ترین`,`Fastest`],fuel:[`کم‌مصرف‌ترین`,`Least fuel`],blend:[`ترکیبی`,`Blend`],wDistance:[`مسافت`,`Distance`],wTime:[`زمان`,`Time`],wFuel:[`سوخت`,`Fuel`],wTraffic:[`دوری از ترافیک`,`Avoid traffic`],tabRoute:[`مسیر`,`Route`],tabCompare:[`مقایسهٔ الگوریتم‌ها`,`Algorithms`],tabCritical:[`جاده‌های حیاتی`,`Critical roads`],sTime:[`زمان سفر`,`Travel time`],sDistance:[`مسافت`,`Distance`],sFuel:[`سوخت`,`Fuel`],sDelay:[`تأخیر ترافیک`,`Traffic delay`],sCost:[`هزینهٔ سوخت`,`Fuel cost`],price:[`قیمت هر لیتر بنزین (تومان)`,`Petrol price per litre (toman)`],min:[`دقیقه`,`min`],km:[`کیلومتر`,`km`],litre:[`لیتر`,`L`],toman:[`تومان`,`toman`],kmh:[`کیلومتر بر ساعت`,`km/h`],ms:[`میلی‌ثانیه`,`ms`],sec:[`ثانیه`,`s`],metre:[`متر`,`m`],best:[`مسیر بهینه`,`Best route`],alternative:[`جایگزین`,`Alternative`],noRoute:[`با جاده‌های بسته‌شده، هیچ مسیری به مقصد نیست.`,`No route reaches the destination with these roads closed.`],same:[`مبدأ و مقصد یکی است.`,`Start and destination are the same.`],failed:[`ارتباط با سرور پایتون برقرار نشد. مطمئن شوید run.py در حال اجراست.`,`Could not reach the Python server. Check that run.py is still running.`],failedMap:[`نقشه کامل بارگیری نشد. اتصال اینترنت را بررسی کنید و صفحه را دوباره باز کنید.`,`The map did not load completely. Check your connection and reload the page.`],failedHere:[`پایتون در مرورگر اجرا نشد. صفحه را دوباره باز کنید یا مرورگر را به‌روز کنید.`,`Python could not run in this browser. Reload the page, or update the browser.`],more:[`گزینه‌ها و جزئیات`,`Options and details`],less:[`نمایش نقشه`,`Show the map`],hideMenu:[`پنهان کردن منو`,`Hide menu`],showMenu:[`نمایش منو`,`Show menu`],impact:[`نسبت به شبکهٔ دست‌نخورده`,`Compared with the untouched network`],unchanged:[`بدون تغییر`,`no change`],settled:[`رأس بررسی شد`,`vertices settled`],replay:[`پخش دوبارهٔ جست‌وجو`,`Replay search`],drive:[`شروع رانندگی`,`Start driving`],stop:[`پایان رانندگی`,`Stop driving`],steps:[`مسیر گام‌به‌گام`,`Directions`],unnamed:[`جادهٔ بی‌نام`,`Unnamed road`],unnamedStreet:[`کوچهٔ بی‌نام`,`Unnamed street`],district:[`منطقهٔ`,`District`],setFrom:[`مبدأ از اینجا`,`Start here`],setTo:[`مقصد اینجا`,`Go here`],normal:[`عادی`,`Normal`],heavy:[`سنگین`,`Heavy`],jam:[`قفل`,`Jammed`],closed:[`بسته`,`Closed`],free:[`روان`,`Clear`],both:[`هر دو جهت`,`Both directions`],speedNow:[`سرعت`,`Speed`],edits:[`تغییرات شما`,`Your changes`],clear:[`حذف همه`,`Clear all`],algorithm:[`الگوریتم`,`Algorithm`],visited:[`رأس‌های بررسی‌شده`,`Vertices visited`],runtime:[`زمان اجرا`,`Runtime`],dijkstra:[`Dijkstra`,`Dijkstra`],bidirectional:[`Dijkstra دوطرفه`,`Two-way Dijkstra`],astar:[`⁦A*⁩`,`A*`],frozen:[`جست‌وجوی دوطرفه ترافیک را در لحظهٔ حرکت ثابت می‌گیرد، چون زمان رسیدن از پیش معلوم نیست.`,`Two-way search uses the traffic at departure, because the arrival time isn't known in advance.`],compareNote:[`هر سه الگوریتم دقیقاً یک هزینهٔ بهینه می‌دهند. تفاوت در تعداد رأس‌هایی است که بررسی می‌کنند. برای دیدن موج جست‌وجو روی هر کدام بزنید.`,`All three find the same optimal cost. They differ in how many vertices they visit. Click one to watch its search.`],criticalNote:[`اگر هر یک از این جاده‌ها بسته شود، سریع‌ترین سفر چقدر طولانی‌تر می‌شود؟`,`How much longer the fastest trip gets if one of these roads closes.`],noOther:[`بدون جایگزین`,`No alternative`],importance:[`اهمیت جاده‌ها در کل شهر`,`City-wide importance`],importanceNote:[`سهم هر جاده از سریع‌ترین سفرهای شهر (مرکزیت بینابینی یال).`,`Share of all fastest trips in the city that use each road (edge betweenness).`],importanceGuess:[`چون ترافیک یا جاده‌ها را تغییر داده‌اید، این بار از نمونه‌ای از سفرها برآورد شده است.`,`You changed the traffic or closed roads, so this is estimated from a sample of trips.`],clock:[`ساعت حرکت`,`Departure`],play:[`پخش شبانه‌روز`,`Play the day`],pause:[`توقف`,`Pause`],intensity:[`شدت ترافیک`,`Traffic level`],flat:[`نمای دوبعدی`,`2D view`],tilted:[`نمای سه‌بعدی`,`3D view`],angle:[`زاویهٔ دید`,`Tilt`],turn:[`چرخش`,`Turn`],north:[`رو به شمال`,`Face north`],angleHint:[`برای کج کردن و چرخاندن نما، دو انگشت را روی ترک‌پد بکشید یا با کلید راست ماوس بکشید. برای بزرگ‌نمایی، دو انگشت را باز کنید یا چرخ ماوس را بچرخانید.`,`To tilt and turn the view, swipe with two fingers on the trackpad or drag with the right mouse button. To zoom, pinch or use the mouse wheel.`],touchHint:[`برای کج کردن و چرخاندن نما، دو انگشت را با هم روی نقشه بکشید. برای بزرگ‌نمایی، آن‌ها را از هم باز کنید.`,`To tilt and turn the view, drag with two fingers together. To zoom, pinch.`],buildings:[`ساختمان‌ها`,`Buildings`],smooth:[`روان`,`Clear`],slow:[`سنگین`,`Slow`],surveyed:[`سرعت اندازه‌گیری‌شدهٔ رانندگان اسنپ در یک روز کاری`,`Speed of Snapp drivers, measured on one working day`],measured:[`سرعت از رانندگی‌های ضبط‌شده در این خیابان`,`Speed from recorded drives on this road`],assumed:[`خیابان کوچک است و داده‌ای ندارد. فرض: به اندازهٔ میانگین جاده‌های اصلی کند می‌شود.`,`A small street without data. Assumed to slow down as much as the average main road.`],estimated:[`سرعت برآوردشده از خیابان‌های اطراف`,`Speed estimated from the roads around it`],source:[`ترافیک زنده نیست: اندازه‌گیری و برآورد. ساختمان‌ها در همهٔ منطقه‌ها کامل ثبت نشده‌اند.`,`Traffic is measured and estimated, not live. Buildings are not mapped completely in every district.`],arrival:[`رسیدن`,`Arrives`],left:[`مانده`,`Left`],road:[`جادهٔ فعلی`,`Current road`],rerouted:[`مسیر از تقاطع بعدی دوباره محاسبه شد.`,`Rerouted from the next intersection.`],kept:[`مسیر فعلی همچنان مناسب است.`,`Staying on the current route.`],arrived:[`به مقصد رسیدید.`,`You have arrived.`],hint:[`برای بستن جاده یا انتخاب نقطه، روی نقشه بزنید.`,`Click the map to close a road or pick a point.`]},dM=localStorage.getItem(`lang`)===`en`?`en`:`fa`,U=e=>uM[e][dM===`fa`?0:1],W=(e,t=0)=>new Intl.NumberFormat(dM===`fa`?`fa-IR`:`en-US`,{minimumFractionDigits:t,maximumFractionDigits:t}).format(e),fM=(e,t=0)=>`⁦${e<0?`−`:`+`}${W(Math.abs(e),t)}⁩`,pM=(e,t=0)=>W(e*100,t)+(dM===`fa`?`٪`:`%`),mM=e=>{let t=Math.floor(e/60)%1440,n=e=>new Intl.NumberFormat(dM===`fa`?`fa-IR`:`en-US`,{minimumIntegerDigits:2}).format(e);return`${n(Math.floor(t/60))}:${n(t%60)}`},hM=e=>dM===`fa`?e.fa||e.en:e.en||e.fa;function gM(e){dM=e,localStorage.setItem(`lang`,e),document.documentElement.lang=e,document.documentElement.dir=e===`fa`?`rtl`:`ltr`,document.title=U(`title`);for(let e of document.querySelectorAll(`[data-t]`))e.textContent=U(e.dataset.t);for(let e of document.querySelectorAll(`[data-label]`))e.ariaLabel=e.title=U(e.dataset.label)}var _M=class{constructor(e){this.device=e,this.resources=[],this.attributes={},this.indices=null,this.vertexCount=0,this.version=0,this.loading=!1,this.bounds=null}async update(e,t,n,r){let i=++this.version;this.loading=!0;let a=[];try{if(e.imageMapping){let{createMappedBitmapMesh:n}=await nt(async()=>{let{createMappedBitmapMesh:e}=await import(`./bitmap-layer-mapping-mlygpP5e.js`);return{createMappedBitmapMesh:e}},__vite__mapDeps([31,32,15,29,3,8,7,9]),import.meta.url);e=n({...e,bounds:e.bounds??[1,0,0,1]},t.resolution)}if(!e.positions||!e.texCoords)throw Error(`Bitmap positions require texCoords`);for(let t of[e.positions,e.texCoords,e.indices])if(t&&t.data.length>1)throw Error(`Bitmap meshes require single chunks`);let r=null,o={};for(let n of[`positions`,`texCoords`]){let i=e[n];if(i instanceof ot){if(!(n===`positions`?[`float32x2`,`float32x3`]:[`float32x2`]).includes(i.format))throw Error(`Invalid bitmap ${n} format`);if(n===`positions`&&t.transform)throw Error(`Bitmap GPU positions cannot be preprojected`);o[n]=i}else{let{ArrowConverter:e}=await nt(async()=>{let{ArrowConverter:e}=await import(`./arrow-converter-DHqBvW-T.js`);return{ArrowConverter:e}},__vite__mapDeps([28,4,3,29,8,7]),import.meta.url),{DataType:s,makeVector:c}=await nt(async()=>{let{DataType:e,makeVector:t}=await import(`./Arrow.dom-CAQH91vI.js`);return{DataType:e,makeVector:t}},__vite__mapDeps([33,8,7,6,9,10]),import.meta.url),l=new e(this.device);if(!s.isFixedSizeList(i.type)||!(n===`positions`?[2,3]:[2]).includes(i.type.listSize))throw Error(`Invalid bitmap ${n} format`);let u=await l.convert(c(i.data),{name:n,semantic:n===`positions`?`position`:`numeric`,format:n===`positions`?`float32x3`:`float32x2`,fp64:n===`positions`&&t.fp64,...n===`positions`&&{transform:e=>{r??=[[1/0,1/0,1/0],[-1/0,-1/0,-1/0]];for(let t=0;t<3;t++)r[0][t]=Math.min(r[0][t],e[t]??0),r[1][t]=Math.max(r[1][t],e[t]??0);return t.transform?t.transform(e):e}}});a.push(u),o[n]=u.vector,n===`positions`&&u.residualVector&&(o.positions64Low=u.residualVector)}}o.positions64Low??=new m0({format:`float32x3`,value:new Float32Array(3)});let s=o.positions.length;if(o.texCoords.length!==s)throw Error(`Bitmap position and texCoord lengths must match`);let c=null;if(e.indices instanceof ot)c=e.indices;else if(e.indices){let{DataType:t,makeVector:n}=await nt(async()=>{let{DataType:e,makeVector:t}=await import(`./Arrow.dom-CAQH91vI.js`);return{DataType:e,makeVector:t}},__vite__mapDeps([33,8,7,6,9,10]),import.meta.url),r=e.indices;if(!t.isInt(r.type)||r.type.isSigned||![16,32].includes(r.type.bitWidth))throw Error(`Bitmap indices must be uint16 or uint32`);let i=n(r.data),o=r.type.bitWidth===16?new Uint16Array(i.length):new Uint32Array(i.length);for(let e=0;e<i.length;e++){let t=i.get(e);if(t===null||t>=s)throw Error(`Invalid bitmap index`);o[e]=t}let l=r.type.bitWidth===16?`uint16`:`uint32`,u=this.device.createBuffer({data:o,usage:D.INDEX|D.COPY_DST,indexType:l});a.push(u),c=new ot({type:`buffer`,name:`indices`,buffer:u,format:l,length:i.length,ownsBuffer:!1})}if(c&&(![`uint16`,`uint32`].includes(c.format)||c.byteStride!==(c.format===`uint16`?2:4)))throw Error(`Bitmap indices must be tightly packed uint16 or uint32`);if(c?.data[0]){let e=c.data[0],t=e.buffer instanceof b0?e.buffer.buffer:e.buffer;if(!(t.usage&D.INDEX)||t.indexType!==c.format||e.byteOffset%c.byteStride)throw Error(`Bitmap index buffer metadata must match its vector`)}if((c?.length??s)%3)throw Error(`Bitmap meshes require complete triangles`);if(i!==this.version){a.forEach(e=>e.destroy());return}let l=this.resources;this.resources=a,this.attributes=o,this.indices=c,this.vertexCount=s,this.bounds=s?r:null,this.loading=!1,n(),l.forEach(e=>e.destroy())}catch(e){a.forEach(e=>e.destroy()),i===this.version&&(this.loading=!1,r(e),i===this.version&&n())}}getVertexCount(){return this.vertexCount}bind(e){if(!this.attributes.positions)return;let t=[];for(let[e,n]of Object.entries(this.attributes))n instanceof ot&&t.push({name:e,stepMode:`vertex`,byteStride:n.byteStride,attributes:[{attribute:e,format:n.format,byteOffset:0}]});e.setGeometryVectors(this.attributes,t),e.setIndexVector(this.indices),e.setVertexCount(this.vertexCount)}destroy(){this.version++,this.resources.forEach(e=>e.destroy()),this.resources=[]}};function vM(e,t,n={}){return yM(e,n)!==t&&(function(e,t){let{start:n=0,end:r=e.length,size:i=2}=t,a=(r-n)/i,o=Math.floor(a/2);for(let t=0;t<o;++t){let r=n+t*i,o=n+(a-1-t)*i;for(let t=0;t<i;++t){let n=e[r+t];e[r+t]=e[o+t],e[o+t]=n}}}(e,n),!0)}function yM(e,t={}){var n=xM(e,t);return n>0?`clockwise`:n<0?`counter-clockwise`:`none`}var bM={x:0,y:1,z:2};function xM(e,t={}){let{start:n=0,end:r=e.length,plane:i=`xy`}=t,a=t.size||2,o=0,s=bM[i[0]],c=bM[i[1]];for(let t=n,i=r-a;t<r;t+=a)o+=(e[t+s]-e[i+s])*(e[t+c]+e[i+c]),i=t;return o/2}function SM(e,t){let n=t.length,r=e.length;if(r>0){let i=!0;for(let a=0;a<n;a++)if(e[r-n+a]!==t[a]){i=!1;break}if(i)return!1}for(let i=0;i<n;i++)e[r+i]=t[i];return!0}function CM(e,t){let n=t.length;for(let r=0;r<n;r++)e[r]=t[r]}function wM(e,t,n,r,i=[]){let a=r+t*n;for(let t=0;t<n;t++)i[t]=e[a+t];return i}function TM(e,t,n,r,i=[]){let a,o;if(n&8)a=(r[3]-e[1])/(t[1]-e[1]),o=3;else if(n&4)a=(r[1]-e[1])/(t[1]-e[1]),o=1;else if(n&2)a=(r[2]-e[0])/(t[0]-e[0]),o=2;else if(n&1)a=(r[0]-e[0])/(t[0]-e[0]),o=0;else return null;for(let n=0;n<e.length;n++)i[n]=(o&1)===n?r[o]:a*(t[n]-e[n])+e[n];return i}function EM(e,t){let n=0;return e[0]<t[0]?n|=1:e[0]>t[2]&&(n|=2),e[1]<t[1]?n|=4:e[1]>t[3]&&(n|=8),n}function eN(e,t){let{size:n=2,broken:r=!1,gridResolution:i=10,gridOffset:a=[0,0],startIndex:o=0,endIndex:s=e.length}=t||{},c=(s-o)/n,l=[],u=[l],d=wM(e,0,n,o),f,p,m=aN(d,i,a,[]),h=[];SM(l,d);for(let t=1;t<c;t++){for(f=wM(e,t,n,o,f),p=EM(f,m);p;){TM(d,f,p,m,h);let e=EM(h,m);e&&(TM(d,h,e,m,h),p=e),SM(l,h),CM(d,h),sN(m,i,p),r&&l.length>n&&(l=[],u.push(l),SM(l,d)),p=EM(f,m)}SM(l,f),CM(d,f)}return r?u:u[0]}var tN=0,nN=1;function rN(e,t=null,n){if(!e.length)return[];let{size:r=2,gridResolution:i=10,gridOffset:a=[0,0],edgeTypes:o=!1}=n||{},s=[],c=[{pos:e,types:o?Array(e.length/r).fill(nN):null,holes:t||[]}],l=[[],[]],u=[];for(;c.length;){let{pos:e,types:t,holes:n}=c.shift();cN(e,r,n[0]||e.length,l),u=aN(l[0],i,a,u),oN(u,l[0],i);let d=EM(l[1],u);if(d){let i=iN(e,t,r,0,n[0]||e.length,u,d),a={pos:i[0].pos,types:i[0].types,holes:[]},s={pos:i[1].pos,types:i[1].types,holes:[]};c.push(a,s);for(let c=0;c<n.length;c++)i=iN(e,t,r,n[c],n[c+1]||e.length,u,d),i[0]&&(a.holes.push(a.pos.length),a.pos=lN(a.pos,i[0].pos),o&&(a.types=lN(a.types,i[0].types))),i[1]&&(s.holes.push(s.pos.length),s.pos=lN(s.pos,i[1].pos),o&&(s.types=lN(s.types,i[1].types)))}else{let r={positions:e};o&&(r.edgeTypes=t),n.length&&(r.holeIndices=n),s.push(r)}}return s}function iN(e,t,n,r,i,a,o){let s=(i-r)/n,c=[],l=[],u=[],d=[],f=[],p,m,h,g=wM(e,s-1,n,r),_=Math.sign(o&8?g[1]-a[3]:g[0]-a[2]),v=t&&t[s-1],y=0,b=0;for(let i=0;i<s;i++)p=wM(e,i,n,r,p),m=Math.sign(o&8?p[1]-a[3]:p[0]-a[2]),h=t&&t[r/n+i],m&&_&&_!==m&&(TM(g,p,o,a,f),SM(c,f)&&u.push(v),SM(l,f)&&d.push(v)),m<=0?(SM(c,p)&&u.push(h),y-=m):u.length&&(u[u.length-1]=tN),m>=0?(SM(l,p)&&d.push(h),b+=m):d.length&&(d[d.length-1]=tN),CM(g,p),_=m,v=h;return[y?{pos:c,types:t&&u}:null,b?{pos:l,types:t&&d}:null]}function aN(e,t,n,r){let i=Math.floor((e[0]-n[0])/t)*t+n[0],a=Math.floor((e[1]-n[1])/t)*t+n[1];return r[0]=i,r[1]=a,r[2]=i+t,r[3]=a+t,r}function oN(e,t,n){for(let r=0;r<2;r++)t[r]<e[r]?(e[r+2]=e[r],e[r]-=n):t[r]>=e[r+2]&&(e[r]=e[r+2],e[r+2]+=n)}function sN(e,t,n){n&8?(e[1]+=t,e[3]+=t):n&4?(e[1]-=t,e[3]-=t):n&2?(e[0]+=t,e[2]+=t):n&1&&(e[0]-=t,e[2]-=t)}function cN(e,t,n,r){let i=1/0,a=-1/0,o=1/0,s=-1/0;for(let r=0;r<n;r+=t){let t=e[r],n=e[r+1];i=t<i?t:i,a=t>a?t:a,o=n<o?n:o,s=n>s?n:s}return r[0][0]=i,r[0][1]=o,r[1][0]=a,r[1][1]=s,r}function lN(e,t){for(let n=0;n<t.length;n++)e.push(t[n]);return e}var uN=85.051129;function dN(e,t=null,n){let{size:r=2,normalize:i=!0,edgeTypes:a=!1}=n||{};t||=[];let o=[],s=[],c=0,l=0;for(let i=0;i<=t.length;i++){let a=t[i]||e.length,u=l,d=fN(e,r,c,a);for(let t=d;t<a;t++)o[l++]=e[t];for(let t=c;t<d;t++)o[l++]=e[t];mN(o,r,u,l),pN(o,r,u,l,n?.maxLatitude),c=a,s[i]=l}s.pop();let u=rN(o,s,{size:r,gridResolution:360,gridOffset:[-180,-180],edgeTypes:a});if(i)for(let e of u)hN(e.positions,r);return u}function fN(e,t,n,r){let i=-1,a=-1;for(let o=n+1;o<r;o+=t){let t=Math.abs(e[o]);t>i&&(i=t,a=o-1)}return a}function pN(e,t,n,r,i=uN){let a=e[n],o=e[r-t];if(Math.abs(a-o)>180){let r=wM(e,0,t,n);r[0]+=Math.round((o-a)/360)*360,SM(e,r),r[1]=Math.sign(r[1])*i,SM(e,r),r[0]=a,SM(e,r)}}function mN(e,t,n,r){let i=e[0],a;for(let o=n;o<r;o+=t){a=e[o];let t=a-i;(t>180||t<-180)&&(a-=Math.round(t/360)*360),e[o]=i=a}}function hN(e,t){let n,r=e.length/t;for(let i=0;i<r&&((n=e[i*t])+180)%360==0;i++);let i=-Math.round(n/360)*360;if(i!==0)for(let n=0;n<r;n++)e[n*t]+=i}function gN(e,t){let{transform:n,tolerance:r,createEdgeSampler:i,size:a=2,targetSize:o=a,maxSegmentLength:s=1/0,maxDepth:c=16,maxVertices:l=65536}=t;if(typeof n!=`function`||i!==void 0&&typeof i!=`function`||!Number.isFinite(r)||r<=0||a!==2&&a!==3||o!==2&&o!==3||!(s>0)||!Number.isFinite(s)&&s!==1/0||!Number.isInteger(c)||c<0||c>30||!Number.isSafeInteger(l)||l<1||l>0xffffffff||!Number.isSafeInteger(e.length)||e.length<0||e.length%a!==0)throw RangeError(`Invalid polyline subdivision options or input length`);let u=e.length/a;if(u>l)throw RangeError(`Polyline exceeds maxVertices`);let d=[];for(let t=0;t<e.length;t++){let n=e[t];if(!Number.isFinite(n))throw RangeError(`Source positions must be finite`);d.push(n)}let f=[],p=[],m=[],h=[];function g(e,t){let r=n(e.slice());if(!r||r.length!==o)throw RangeError(`Transform must return a position with targetSize components`);let i=Array.from(r);if(!i.every(Number.isFinite))throw RangeError(`Transform returned nonfinite coordinates`);return{source:e,target:i,fraction:t}}function _(e,t){if(m.length>=l)throw RangeError(`Polyline subdivision exceeded maxVertices`);for(let t of e.source)f.push(t);for(let t of e.target)p.push(t);m.push(t),h.push(e.fraction)}function v(e,t){let n=e.sample(t);if(!n||n.length!==a)throw RangeError(`Invalid source-edge sample size`);let r=Array.from(n);if(!r.every(Number.isFinite))throw RangeError(`Nonfinite source-edge sample`);return r}function y(e,t,n,r){let i=e.fraction*(1-n)+t.fraction*n;return g(r?v(r,i):e.source.map((e,r)=>e*(1-n)+t.source[r]*n),i)}function b(e,t,n,i,a){let o=0,l;for(let n of[.25,.5,.75]){let r=y(e,t,n,a);n===.5&&(l=r);let i=r.target.map((r,i)=>r-(e.target[i]*(1-n)+t.target[i]*n));o=Math.max(o,Math.hypot(...i))}let u=a?a.length*(t.fraction-e.fraction):Math.hypot(...e.source.map((e,n)=>e-t.source[n]));if(o<=r&&u<=s)_(t,n);else{if(i>=c)throw RangeError(`Polyline subdivision exceeded maxDepth on input edge ${n}`);b(e,l,n,i+1,a),b(l,t,n,i+1,a)}}if(u){let e=g(d.slice(0,a),0);_(e,0);for(let t=1;t<u;t++){let n=g(d.slice(t*a,(t+1)*a),1),r={...e,fraction:0},o=i?.(r.source.slice(),n.source.slice(),t-1);if(i){if(!o||typeof o.sample!=`function`||!Number.isFinite(o.length)||o.length<0)throw RangeError(`Invalid source-edge sampler`);for(let e of[r,n])if(v(o,e.fraction).some((t,n)=>t!==e.source[n]))throw RangeError(`Source-edge sampler endpoints must match input`)}b(r,n,t-1,0,o),e=n}}return{sourcePositions:new Float64Array(f),positions:new Float64Array(p),segmentIndices:new Uint32Array(m),segmentFractions:new Float64Array(h)}}function _N(e){if(!e||e.coordinateFrame!==`projected`&&e.coordinateFrame!==`geocentric`)return null;let t=e.xUnit.metersPerUnit,n=e.yUnit.metersPerUnit,r=e.zUnit.metersPerUnit;return typeof t!=`number`||!Number.isFinite(t)||t<=0||typeof n!=`number`||!Number.isFinite(n)||n<=0||typeof r!=`number`||!Number.isFinite(r)||r<=0?null:[t,n,r]}var vN=`layout(std140) uniform bitmapUniforms {
  vec4 bounds;
  float coordinateConversion;
  float desaturate;
  vec3 tintColor;
  vec4 transparentColor;
} bitmap;
`,yN={name:`bitmap`,source:null,vs:vN,fs:vN,uniformTypes:{bounds:`vec4<f32>`,coordinateConversion:`f32`,desaturate:`f32`,tintColor:`vec3<f32>`,transparentColor:`vec4<f32>`}},bN=`#version 300 es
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
`,xN=`#version 300 es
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
`,SN=[255,255,255],CN=[0,0,0,0],wN={imageMapping:{type:`object`,value:null,compare:-1},positions:{type:`object`,value:null,compare:!1},texCoords:{type:`object`,value:null,compare:!1},indices:{type:`object`,value:null,compare:!1},image:{type:`image`,value:null,async:!0},bounds:{type:`array`,value:[1,0,0,1],compare:!0},_imageCoordinateSystem:`default`,_projectionTolerance:{type:`number`,value:0,min:0},desaturate:{type:`number`,min:0,max:1,value:0},transparentColor:{type:`color`,value:CN},tintColor:{type:`color`,value:SN},textureParameters:{type:`object`,ignore:!0,value:null}},TN=class extends Sj{getShaders(){return super.getShaders({vs:bN,fs:xN,source:null,modules:[u3,C5,t7,yN]})}getNumInstances(){return this.state?.typedMesh?.getVertexCount()??super.getNumInstances()}get isLoaded(){return!this.state?.typedMesh?.loading&&super.isLoaded}getBounds(){if(!this.state?.typedMesh)return super.getBounds();if(this.state.typedMesh.bounds)return this.state.typedMesh.bounds;let{bounds:e}=this.props;return EN(e)?[[Math.min(e[0],e[2]),Math.min(e[1],e[3]),0],[Math.max(e[0],e[2]),Math.max(e[1],e[3]),0]]:[0,1].map(t=>[0,1,2].map(n=>Math[t?`max`:`min`](...e.map(e=>e[n]||0))))}finalizeState(e){super.finalizeState(e),this.state.typedMesh?.destroy()}initializeState(){this.initializeMeshAttributes()}initializeMeshAttributes(){this.getAttributeManager().add({indices:{size:1,isIndexed:!0,update:e=>e.value=this.state.mesh.indices,noAlloc:!0},positions:{size:3,type:`float64`,fp64:this.use64bitPositions(),...this.usePositionTransforms(),update:function(e){let{positions:t,projectedPositions:n}=this.state.mesh;if(n){e.value=n;return}let{transform:r}=e.settings;if(!r){e.value=t;return}let i=new Float64Array(t.length);for(let e=0;e<t.length;e+=3)i.set(r.call(this,t.subarray(e,e+3)),e);e.value=i},noAlloc:!0},texCoords:{size:2,update:e=>e.value=this.state.mesh.texCoords,noAlloc:!0}})}updateState(e){var t=this.props;if(t.positions||t.texCoords||t.indices||t.imageMapping){if(this.props._projectionTolerance)throw Error(`_projectionTolerance is not supported with bitmap mesh inputs`);this.updateMeshState(e);return}let{props:n,oldProps:r,changeFlags:i}=e,a=!!this.state.typedMesh;a&&(this.state.model?.destroy(),this.state.typedMesh.destroy(),this.state.typedMesh=void 0,this.initializeMeshAttributes());let o=this.getAttributeManager();(a||i.extensionsChanged)&&(this.state.model?.destroy(),this.state.model=this._getModel(),o.invalidateAll());let s=this.getSubdivisionStep();if(a||n.bounds!==r.bounds||i.projectionChanged||this.state.subdivisionStep!==s||n._projectionTolerance!==r._projectionTolerance||this.state.preproject&&(!j(n.modelMatrix,r.modelMatrix,1)||!j(n.coordinateOrigin,r.coordinateOrigin,1))){let e=this.state.mesh,t=this._createMesh();this.state.model.setVertexCount(t.vertexCount);for(let n in t)e&&e[n]!==t[n]&&o.invalidate(n);this.setState({mesh:t,subdivisionStep:s,...this._getCoordinateUniforms()})}else n._imageCoordinateSystem!==r._imageCoordinateSystem&&this.setState(this._getCoordinateUniforms())}updateMeshState({props:e,oldProps:t,changeFlags:n}){let r=!this.state.typedMesh,i=this.getSubdivisionStep();if(r&&(this.getAttributeManager().remove([`indices`,`positions`,`texCoords`]),this.state.typedMesh=new _M(this.context.device)),(r||n.extensionsChanged)&&(this.state.model?.destroy(),this.state.model=new fk(this.context.device,{...this.getShaders(),id:this.props.id,topology:`triangle-list`,isInstanced:!1,inferDrawCount:`no`,vertexCount:0}),this.state.typedMesh.bind(this.state.model),this.getAttributeManager().invalidateAll()),r||this.state.subdivisionStep!==i||n.projectionChanged||(this.state.preproject||e.imageMapping&&!e.imageMapping.positionCRS)&&(!j(e.modelMatrix,t.modelMatrix,1)||!j(e.coordinateOrigin,t.coordinateOrigin,1))||e.positions!==t.positions||e.texCoords!==t.texCoords||!j(e.imageMapping,t.imageMapping,-1)||e.imageMapping&&!e.positions&&!j(e.bounds,t.bounds,-1)||e.indices!==t.indices){this.setState({subdivisionStep:i});let{imageMapping:t}=e;this.state.typedMesh.update(t&&!t.positionCRS?{...e,imageMapping:{...t,positionCRS:this.getMappingPositionCRS()}}:e,{transform:this.usePositionTransforms().transform?.bind(this),fp64:this.use64bitPositions(),resolution:i},()=>{this.state.typedMesh.bind(this.state.model),this.getAttributeManager().invalidateAll(),this.setState({coordinateConversion:0,bounds:[0,0,0,0]}),this.setNeedsUpdate()},e=>this.raiseError(e,`preparing bitmap mesh`))}}getMappingPositionCRS(){let{coordinateSystem:e,coordinateOrigin:t,modelMatrix:n}=this.props,r=this.internalState?.sourceCrs;if(!(!r||n||t?.some(e=>e!==0)||typeof e==`string`&&e.toLowerCase().endsWith(`-offsets`)))return r.signature===`WGS84`?`EPSG:4326`:e===`globe`?r.signature:e}getPickingInfo(e){let{image:t}=this.props,n=e.info;if(!n.color||!t)return n.bitmap=null,n;let{width:r,height:i}=t;n.index=0;let a=function(e){let[t,n,r]=e,i=(r&240)/256;return[(t+(r&15)/16)/256,(n+i)/256]}(n.color);return n.bitmap={size:{width:r,height:i},uv:a,pixel:[Math.floor(a[0]*r),Math.floor(a[1]*i)]},n}disablePickingIndex(){this.setState({disablePicking:!0})}restorePickingColors(){this.setState({disablePicking:!1})}_updateAutoHighlight(e){super._updateAutoHighlight({...e,color:this.encodePickingColor(0)})}_createMesh(){let{bounds:e}=this.props,t=e;EN(e)&&(t=[[e[0],e[1]],[e[0],e[3]],[e[2],e[3]],[e[2],e[1]]]);let n=this.props._projectionTolerance,r=this.usePositionTransforms().transform?.bind(this);if(n&&!r)throw Error(`_projectionTolerance requires a preprojecting viewport`);let i=n?_N(this.state.packedCrs):null;if(n&&!i)throw Error(`_projectionTolerance requires projected coordinates with linear units`);return f(t,this.getSubdivisionStep(),n?{transform:r,tolerance:n,scale:i}:void 0)}_getModel(){let e=this.getAttributeManager().getBufferLayouts();return new fk(this.context.device,{...this.getShaders(),id:this.props.id,bufferLayout:e,topology:`triangle-list`,isInstanced:!1})}getUniformTransitionValue(e,t){return e===`tintColor`?this.decodeTintColor(t):e===`transparentColor`?this.decodeTransparentColor(t):super.getUniformTransitionValue(e,t)}decodeTintColor(e){return sg(e,!this.usesNormalizedColors()||e===SN)}decodeTransparentColor(e){return cg(e,!this.usesNormalizedColors()||e===CN)}draw(e){let{shaderModuleProps:t}=e,{model:n,coordinateConversion:r,bounds:i,disablePicking:a}=this.state,{image:o,desaturate:s,transparentColor:c,tintColor:l}=this.props;if(!(t.picking.isActive&&a)&&o&&n){let t={bitmapTexture:o,bounds:i,coordinateConversion:r,desaturate:s,tintColor:this.isUniformTransitionValue(`tintColor`)?l:this.decodeTintColor(l),transparentColor:this.isUniformTransitionValue(`transparentColor`)?c:this.decodeTransparentColor(c)};n.shaderInputs.setProps({bitmap:t}),n.draw(this.context.renderPass,this.getModelDrawOptions(n,e))}}_getCoordinateUniforms(){let{_imageCoordinateSystem:e}=this.props;if(!this.state.preproject&&e!=="default"){let{bounds:t}=this.props;if(!EN(t))throw Error(`_imageCoordinateSystem only supports rectangular bounds`);let n=this.context.viewport.isGeospatial&&this.context.viewport.crs?.signature!==`OSMTile512`?`lnglat`:`cartesian`;if((e=e===`lnglat`?`lnglat`:`cartesian`)==`lnglat`&&n===`cartesian`)return{coordinateConversion:-1,bounds:t};if(e===`cartesian`&&n===`lnglat`){let e=n6([t[0],t[1]]),n=n6([t[2],t[3]]);return{coordinateConversion:1,bounds:[e[0],e[1],n[0],n[1]]}}}return{coordinateConversion:0,bounds:[0,0,0,0]}}};TN.layerName=`BitmapLayer`,TN.defaultProps=wN;function EN(e){return Number.isFinite(e[0])}var eP=`layout(std140) uniform scatterplotUniforms {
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
`,tP={name:`scatterplot`,vs:eP,fs:eP,source:``,uniformTypes:{radiusScale:`f32`,radiusMinPixels:`f32`,radiusMaxPixels:`f32`,lineWidthScale:`f32`,lineWidthMinPixels:`f32`,lineWidthMaxPixels:`f32`,stroked:`f32`,filled:`f32`,antialiasing:`i32`,billboard:`i32`,radiusUnits:`i32`,lineWidthUnits:`i32`,rowIndexOffset:`u32`}},nP=`#version 300 es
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
`,rP=`#version 300 es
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
`,iP=[0,0,0,255],aP={positions:{attribute:`instancePositions`,accessor:`getPosition`,arrowAccessor:!0,semantic:`position`,size:3},radii:{attribute:`instanceRadius`,accessor:`getRadius`,arrowAccessor:!0,semantic:`scalar`,size:1,defaultValue:1},fillColors:{attribute:`instanceFillColors`,accessor:`getFillColor`,arrowAccessor:!0,semantic:`color`,defaultColor:iP,size:4},lineColors:{attribute:`instanceLineColors`,accessor:`getLineColor`,arrowAccessor:!0,semantic:`color`,defaultColor:iP,size:4},lineWidths:{attribute:`instanceLineWidths`,accessor:`getLineWidth`,arrowAccessor:!0,semantic:`scalar`,size:1,defaultValue:1},pixelOffsets:{attribute:`instancePixelOffset`,accessor:`getPixelOffset`,semantic:`vector`,size:2,prop:!1}};function oP(e){return Object.keys(dk(e,aP)).length>0}var sP=class extends rM{constructor(e){super(e,aP,`Scatterplot`,!0)}},cP={size:1,type:`uint32`,noAlloc:!0},lP=e=>e.position,uP={radiusUnits:`meters`,radiusScale:{type:`number`,min:0,value:1},radiusMinPixels:{type:`number`,min:0,value:0},radiusMaxPixels:{type:`number`,min:0,value:2**53-1},lineWidthUnits:`meters`,lineWidthScale:{type:`number`,min:0,value:1},lineWidthMinPixels:{type:`number`,min:0,value:0},lineWidthMaxPixels:{type:`number`,min:0,value:2**53-1},stroked:!1,filled:!0,billboard:!1,antialiasing:!0,getPosition:{type:`accessor`,arrow:!0,arrowWithExtensions:`row`,constantTypes:[`array`],value:lP},getRadius:{type:`accessor`,arrow:!0,arrowWithExtensions:`row`,value:1},getFillColor:{type:`accessor`,arrow:!0,arrowWithExtensions:`row-color`,value:iP},getLineColor:{type:`accessor`,arrow:!0,arrowWithExtensions:`row-color`,value:iP},getLineWidth:{type:`accessor`,arrow:!0,arrowWithExtensions:`row`,value:1},getPixelOffset:{type:`accessor`,value:[0,0]},positions:{type:`object`,value:null,optional:!0},radii:{type:`object`,value:null,optional:!0},fillColors:{type:`object`,value:null,optional:!0},lineColors:{type:`object`,value:null,optional:!0},lineWidths:{type:`object`,value:null,optional:!0}},dP=class extends Sj{getBounds(){return this.state?.columns?this.state.columns.getBounds():super.getBounds()}_getAttributeManager(){return oP(this.props)?null:super._getAttributeManager()}getPickingInfo(e){let{info:t}=e;return!this.state.columns||t.index<0?super.getPickingInfo(e):(t.object=this.state.columns.getPickingObject(t.index),t)}getNumInstances(){return this.state?.columns&&!Number.isFinite(this.props.numInstances)?this.state.columns.length:super.getNumInstances()}get isLoaded(){return!this.state?.columns?.loading&&super.isLoaded}finalizeState(e){this.state.columns?.destroy(),super.finalizeState(e),this.state.geometry?.destroy()}getShaders(){let e=!!this.props.data?.attributes?.rowIndexes;return super.getShaders({vs:nP,fs:rP,source:null,defines:e?{USE_ROW_INDEXES:!0}:{},modules:[C5,u3,t7,tP]})}initializeState(){if(oP(this.props)){if(this.props.extensions.length)throw Error(`Scatterplot Arrow columns do not support extensions`)}else this.initializeAccessorAttributes()}initializeAccessorAttributes(){let e=this.props.data?.attributes?.rowIndexes?{rowIndexes:cP}:{};this.getAttributeManager().addInstanced({instancePositions:{size:3,type:`float64`,fp64:this.use64bitPositions(),transition:!0,accessor:`getPosition`,...this.usePositionTransforms()},instanceRadius:{size:1,transition:!0,accessor:`getRadius`,defaultValue:1,bufferGroup:`scatterplot-instance-data`},instanceFillColors:{size:this.props.colorFormat.length,transition:!0,type:`unorm8`,accessor:`getFillColor`,semanticType:`color`,defaultValue:iP,bufferGroup:`scatterplot-instance-data`},instanceLineColors:{size:this.props.colorFormat.length,transition:!0,type:`unorm8`,accessor:`getLineColor`,semanticType:`color`,defaultValue:iP,bufferGroup:`scatterplot-instance-data`},instanceLineWidths:{size:1,transition:!0,accessor:`getLineWidth`,defaultValue:1,bufferGroup:`scatterplot-instance-data`},instancePixelOffset:{size:2,transition:!0,accessor:`getPixelOffset`,bufferGroup:`scatterplot-instance-data`},...e})}updateState(e){if(oP(this.props)){this.updateColumnState(e);return}this.restoreAccessorState(),super.updateState(e);let t=this.getAttributeManager(),n=!!this.props.data?.attributes?.rowIndexes,r=n!==!!t.attributes.rowIndexes;r&&(n?t.addInstanced({rowIndexes:cP}):t.remove([`rowIndexes`])),(e.changeFlags.extensionsChanged||r)&&(this.state.model?.destroy(),this.state.model=this._getModel(),t.invalidateAll())}restoreAccessorState(){if(this.state.columns){this.state.columns.destroy(),this.state.columns=void 0,this.internalState.attributeManager=super._getAttributeManager(),this.initializeAccessorAttributes();for(let e of this.props.extensions)e.initializeState.call(this,this.context,e);this.state.model?.destroy(),this.state.model=this._getModel()}}updateColumnState(e){if(this.props.extensions.length)throw Error(`Scatterplot Arrow columns do not support extensions`);let t=!this.state.columns;if(t){if(e.changeFlags.extensionsChanged)for(let t of e.oldProps.extensions??[])t.finalizeState.call(this,this.context,t);this.internalState.attributeManager?.finalize(),this.internalState.attributeManager=null,this.state.columns=new sP(this.context.device)}(t||e.changeFlags.extensionsChanged||!!e.props.data?.attributes?.rowIndexes!=!!e.oldProps.data?.attributes?.rowIndexes)&&(this.state.model?.destroy(),this.state.model=this._getModel()),this.state.columns.updateIfNeeded(e,{normalizedColors:this.usesNormalizedColors(),dataLoading:this.internalState.isAsyncPropLoading(`data`),changed:()=>{this.setState({}),this.setNeedsUpdate()},failed:e=>this.raiseError(e,`converting Arrow columns`),positionOptions:{transform:this.usePositionTransforms().transform?.bind(this),fp64:this.use64bitPositions(),requireRows:!this.props.positions&&this.props.getPosition===lP}})}draw(e){let{radiusUnits:t,radiusScale:n,radiusMinPixels:r,radiusMaxPixels:i,stroked:a,filled:o,billboard:s,antialiasing:c,lineWidthUnits:l,lineWidthScale:u,lineWidthMinPixels:d,lineWidthMaxPixels:f}=this.props,p={stroked:a,filled:o,billboard:s,antialiasing:c,radiusUnits:_5[t],radiusScale:n,radiusMinPixels:r,radiusMaxPixels:i,lineWidthUnits:_5[l],lineWidthScale:u,lineWidthMinPixels:d,lineWidthMaxPixels:f,rowIndexOffset:0},m=this.state.model;m&&(this.state.columns&&this.state.columns.hasRowIndexes!==!!this.props.data?.attributes?.rowIndexes||(m.shaderInputs.setProps({scatterplot:p}),this.state.columns?this.state.columns.draw(m,this.context.renderPass,e=>m.shaderInputs.setProps({scatterplot:{rowIndexOffset:e}}),this.getModelDrawOptions(m,e),this.getNumInstances()):m.draw(this.context.renderPass,this.getModelDrawOptions(m,e))))}_getModel(){let e=[-1,-1,0,1,-1,0,-1,1,0,1,1,0];this.state.geometry?.destroy(),this.state.geometry=void 0;let t=new t0({topology:`triangle-strip`,attributes:{positions:{size:3,value:new Float32Array(e)}}}),n={...this.getShaders(),id:this.props.id,bufferLayout:this.state.columns?.getBufferLayouts(!!this.props.data?.attributes?.rowIndexes)??this.getAttributeManager().getBufferLayouts(),isInstanced:!0};if(this.state.columns){let e=u2(this.context.device,t);return this.state.geometry=e,new t2(this.context.device,{...n,geometry:e,inferDrawCount:`instance`})}return new fk(this.context.device,{...n,geometry:t,enforceMatchingVectorLengths:!1,inferDrawCount:`no`})}};dP.defaultProps=uP,dP.layerName=`ScatterplotLayer`;var fP=[0,0,0,255],pP={positions:{attribute:`instancePositions`,accessor:`getPosition`,arrowAccessor:!0,semantic:`position`,allowPackedXY:!0,size:3},elevations:{attribute:`instanceElevations`,accessor:`getElevation`,arrowAccessor:!0,semantic:`scalar`,size:1,defaultValue:1e3},fillColors:{attribute:`instanceFillColors`,accessor:`getFillColor`,arrowAccessor:!0,semantic:`color`,defaultColor:fP,size:4},lineColors:{attribute:`instanceLineColors`,accessor:`getLineColor`,arrowAccessor:!0,semantic:`color`,defaultColor:fP,size:4},lineWidths:{attribute:`instanceStrokeWidths`,accessor:`getLineWidth`,arrowAccessor:!0,semantic:`scalar`,size:1,defaultValue:1}};function mP(e){return Object.keys(dk(e,pP)).length>0}var hP=class extends rM{constructor(e){super(e,pP,`Column`)}},gP=class extends t0{constructor(e){let{indices:t,attributes:n}=function(e){let{radius:t,height:n=1,nradial:r=10}=e,{vertices:i}=e;i&&(M.assert(i.length>=r),i=i.flatMap(e=>[e[0],e[1]]),vM(i,`counter-clockwise`));let a=n>0,o=r+1,s=a?o*3+1:r,c=Math.PI*2/r,l=new Uint16Array(a?r*3*2:0),u=new Float32Array(s*3),d=new Float32Array(s*3),f=0;if(a){for(let e=0;e<o;e++){let a=e*c,o=e%r,s=Math.sin(a),l=Math.cos(a);for(let e=0;e<2;e++)u[f+0]=i?i[o*2]:l*t,u[f+1]=i?i[o*2+1]:s*t,u[f+2]=(.5-e)*n,d[f+0]=i?i[o*2]:l,d[f+1]=i?i[o*2+1]:s,f+=3}u[f+0]=u[f-3],u[f+1]=u[f-2],u[f+2]=u[f-1],f+=3}for(let e=+!a;e<o;e++){let a=Math.floor(e/2)*Math.sign(.5-e%2),o=a*c,s=(a+r)%r,l=Math.sin(o),p=Math.cos(o);u[f+0]=i?i[s*2]:p*t,u[f+1]=i?i[s*2+1]:l*t,u[f+2]=n/2,d[f+2]=1,f+=3}if(a){let e=0;for(let t=0;t<r;t++)l[e++]=t*2+0,l[e++]=t*2+2,l[e++]=t*2+0,l[e++]=t*2+1,l[e++]=t*2+1,l[e++]=t*2+3}return{indices:l,attributes:{POSITION:{size:3,value:u},NORMAL:{size:3,value:d}}}}(e);super({...e,topology:`line-list`,indices:t,attributes:n})}},_P=`layout(std140) uniform columnUniforms {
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
`,vP={name:`column`,source:null,vs:_P,fs:_P,uniformTypes:{radius:`f32`,angle:`f32`,offset:`vec2<f32>`,extruded:`i32`,stroked:`i32`,isStroke:`i32`,coverage:`f32`,elevationScale:`f32`,edgeDistance:`f32`,widthScale:`f32`,widthMinPixels:`f32`,widthMaxPixels:`f32`,radiusUnits:`i32`,widthUnits:`i32`,rowIndexOffset:`u32`}},yP=`#version 300 es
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
`,bP=`#version 300 es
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
`,xP=e=>e.position,SP={name:`geometry`,stepMode:`vertex`,byteStride:24,attributes:[{attribute:`positions`,format:`float32x3`,byteOffset:0},{attribute:`normals`,format:`float32x3`,byteOffset:12}]},CP={positions:{type:`object`,value:null,optional:!0},elevations:{type:`object`,value:null,optional:!0},fillColors:{type:`object`,value:null,optional:!0},lineColors:{type:`object`,value:null,optional:!0},lineWidths:{type:`object`,value:null,optional:!0},diskResolution:{type:`number`,min:4,value:20},vertices:null,radius:{type:`number`,min:0,value:1e3},angle:{type:`number`,value:0},offset:{type:`array`,value:[0,0]},coverage:{type:`number`,min:0,max:1,value:1},elevationScale:{type:`number`,min:0,value:1},radiusUnits:`meters`,lineWidthUnits:`meters`,lineWidthScale:1,lineWidthMinPixels:0,lineWidthMaxPixels:2**53-1,extruded:!0,wireframe:!1,filled:!0,stroked:!1,flatShading:!1,getPosition:{type:`accessor`,arrow:!0,constantTypes:[`array`],value:xP},getFillColor:{type:`accessor`,arrow:!0,value:fP},getLineColor:{type:`accessor`,arrow:!0,value:fP},getLineWidth:{type:`accessor`,arrow:!0,value:1},getElevation:{type:`accessor`,arrow:!0,value:1e3},material:!0},wP=class extends Sj{getBounds(){return this.state?.columns?this.state.columns.getBounds():super.getBounds()}_getAttributeManager(){return mP(this.props)?null:super._getAttributeManager()}getNumInstances(){return this.state?.columns&&!Number.isFinite(this.props.numInstances)?this.state.columns.length:super.getNumInstances()}get isLoaded(){return!this.state?.columns?.loading&&super.isLoaded}finalizeState(e){super.finalizeState(e),this.state.columns?.destroy(),this.state.geometries?.forEach(e=>e.destroy())}getShaders(){let e={},{flatShading:t}=this.props;return t&&(e.FLAT_SHADING=1),super.getShaders({vs:yP,fs:bP,source:null,defines:e,modules:[C5,u3,t?c_:s_,t7,vP]})}initializeState(){if(mP(this.props)){if(this.props.extensions.length)throw Error(`Column Arrow columns do not support extensions`)}else this.getAttributeManager().addInstanced({instancePositions:{size:3,type:`float64`,fp64:this.use64bitPositions(),...this.usePositionTransforms(),transition:!0,accessor:`getPosition`},instanceElevations:{size:1,transition:!0,accessor:`getElevation`},instanceFillColors:{size:this.props.colorFormat.length,type:`unorm8`,transition:!0,accessor:`getFillColor`,semanticType:`color`,defaultValue:fP},instanceLineColors:{size:this.props.colorFormat.length,type:`unorm8`,transition:!0,accessor:`getLineColor`,semanticType:`color`,defaultValue:fP},instanceStrokeWidths:{size:1,accessor:`getLineWidth`,transition:!0}})}updateState(e){let t=mP(this.props),n=t!==!!this.state.columns;t?this.updateColumnState(e):(this.state.columns&&(this.state.columns.destroy(),this.state.columns=void 0,this.internalState.attributeManager=super._getAttributeManager(),this.initializeState()),super.updateState(e));let{props:r,oldProps:i,changeFlags:a}=e,o=n||a.extensionsChanged||r.flatShading!==i.flatShading;o&&(this.state.models?.forEach(e=>e.destroy()),this.state.geometries?.forEach(e=>e.destroy()),this.state.geometries=new Map,this.setState(this._getModels()),this.getAttributeManager()?.invalidateAll());let s=this.getNumInstances();this.state.fillModel.setInstanceCount(s),this.state.strokeModel.setInstanceCount(s),this.state.wireframeModel.setInstanceCount(s),(o||r.diskResolution!==i.diskResolution||r.vertices!==i.vertices||r.extruded!==i.extruded||r.stroked!==i.stroked)&&this._updateGeometry(r)}updateColumnState(e){if(this.props.extensions.length)throw Error(`Column Arrow columns do not support extensions`);this.state.columns||(this.internalState.attributeManager?.finalize(),this.internalState.attributeManager=null,this.state.columns=new hP(this.context.device)),this.state.columns.updateIfNeeded(e,{normalizedColors:this.usesNormalizedColors(),dataLoading:this.internalState.isAsyncPropLoading(`data`),changed:()=>{this.setState({}),this.setNeedsUpdate()},failed:e=>this.raiseError(e,`converting Arrow columns`),positionOptions:{transform:this.usePositionTransforms().transform?.bind(this),fp64:this.use64bitPositions(),requireRows:!this.props.positions&&this.props.getPosition===xP}})}getGeometry(e,t,n){let r=new gP({radius:1,height:n?2:0,vertices:t,nradial:e}),i=0;if(t)for(let n=0;n<e;n++){let r=t[n],a=Math.sqrt(r[0]*r[0]+r[1]*r[1]);i+=a/e}else i=1;return this.setState({edgeDistance:Math.cos(Math.PI/e)*i}),r}_getModels(){let e=this.getShaders(),t=[...this.state.columns?.getBufferLayouts()??this.getAttributeManager().getBufferLayouts(),SP],n=this.state.columns?t2:fk,r=new n(this.context.device,{...e,id:`${this.props.id}-fill`,bufferLayout:t,isInstanced:!0,inferDrawCount:this.state.columns?`instance`:`no`}),i=new n(this.context.device,{...e,id:`${this.props.id}-stroke`,bufferLayout:t,isInstanced:!0,inferDrawCount:this.state.columns?`instance`:`no`}),a=new n(this.context.device,{...e,id:`${this.props.id}-wireframe`,bufferLayout:t,isInstanced:!0,inferDrawCount:this.state.columns?`instance`:`no`});return{fillModel:r,strokeModel:i,wireframeModel:a,models:[a,r,i]}}_updateGeometry({diskResolution:e,vertices:t,extruded:n,stroked:r}){let i=this.getGeometry(e,t,n||r),a=i.attributes.POSITION,o=i.attributes.NORMAL;if(this._setFillGeometry(new t0({topology:`triangle-strip`,attributes:{POSITION:a,NORMAL:o}})),!n&&r){let t=a.value.length/3;this._setStrokeGeometry(new t0({topology:`triangle-strip`,vertexCount:t-e-1,attributes:{POSITION:a,NORMAL:o}}))}n&&this._setWireframeGeometry(i)}_setFillGeometry(e){let t=i0(e,{attributes:[`POSITION`,`NORMAL`]}),n=this.state.fillModel;this.setModelGeometry(n,t)}_setStrokeGeometry(e){let t=i0(e,{attributes:[`POSITION`,`NORMAL`]}),n=this.state.strokeModel;this.setModelGeometry(n,t)}_setWireframeGeometry(e){let t=i0(e,{attributes:[`POSITION`,`NORMAL`]}),n=this.state.wireframeModel;this.setModelGeometry(n,t),n.setTopology(`line-list`)}setModelGeometry(e,t){if(!this.state.columns){e.setGeometry(t);return}let n=u2(this.context.device,t);e.setGeometry(n),this.state.geometries.get(e)?.destroy(),this.state.geometries.set(e,n)}drawModel(e,t){let n=t&&this.getModelDrawOptions(e,t);this.state.columns?this.state.columns.draw(e,this.context.renderPass,t=>e.shaderInputs.setProps({column:{rowIndexOffset:t}}),n,this.getNumInstances()):e.draw(this.context.renderPass,n)}draw(e){let{lineWidthUnits:t,lineWidthScale:n,lineWidthMinPixels:r,lineWidthMaxPixels:i,radiusUnits:a,elevationScale:o,extruded:s,filled:c,stroked:l,wireframe:u,offset:d,coverage:f,radius:p,angle:m}=this.props,h=this.state.fillModel,g=this.state.strokeModel,_=this.state.wireframeModel,{edgeDistance:v}=this.state,y={radius:p,angle:m/180*Math.PI,offset:d,extruded:s,stroked:l,coverage:f,elevationScale:o,edgeDistance:v,radiusUnits:_5[a],widthUnits:_5[t],widthScale:n,widthMinPixels:r,widthMaxPixels:i,rowIndexOffset:0};s&&u&&(_.shaderInputs.setProps({column:{...y,isStroke:!0}}),this.drawModel(_,e)),c&&(h.shaderInputs.setProps({column:{...y,isStroke:!1}}),this.drawModel(h,e)),!s&&l&&(g.shaderInputs.setProps({column:{...y,isStroke:!0}}),this.drawModel(g,e))}};wP.layerName=`ColumnLayer`,wP.defaultProps=CP;function TP(e,t,n,r){let i;if(Array.isArray(e[0])){let n=e.length*t;i=Array(n);for(let n=0;n<e.length;n++)for(let r=0;r<t;r++)i[n*t+r]=e[n][r]||0}else i=e;return n?eN(i,{size:t,gridResolution:n}):r?function(e,t){let{size:n=2,startIndex:r=0,endIndex:i=e.length,normalize:a=!0}=t||{},o=e.slice(r,i);mN(o,n,0,i-r);let s=eN(o,{size:n,broken:!0,gridResolution:360,gridOffset:[-180,-180]});if(a)for(let e of s)hN(e,n);return s}(i,{size:t}):i}var EP=1,eF=2,tF=4,nF=class extends tM{constructor(e){super({...e,attributes:{positions:{size:3,padding:18,type:e.fp64?Float64Array:Float32Array},segmentTypes:{size:1,type:e.isWebGPU?Float32Array:Uint8ClampedArray}}})}_rebuildGeometry(e){super._rebuildGeometry(e);let t=this.instanceCount*3;this.attributes.positions?.fill(0,t,t+18)}get(e){return this.attributes[e]}getPathSegmentIndices(e){let t=this.attributes.segmentTypes,n=this.vertexStarts[e],r=Math.min(this.vertexStarts[e+1]??this.instanceCount,this.instanceCount),i=[];for(let e=n;e<r-1;e++)(t[e]&tF)===0&&i.push(e);return i.length&&(t[n]&tF)!==0&&i.unshift(i.pop()),i}getGeometryFromBuffer(e){return this.normalize||this.opts.transform||this.opts.isWebGPU?super.getGeometryFromBuffer(e):null}prepareGeometry(e){let t=this.normalize?TP(e,this.inputPositionSize,this.opts.resolution,this.opts.wrapLongitude):e,{projectionTolerance:n,projectionToleranceScale:r,transform:i}=this.opts;if(!n)return t;if(!this.normalize||!i)throw Error(`Projection refinement requires normalized, preprojected paths`);let a=r||[1,1,1],o=e=>gN(e,{size:this.inputPositionSize,targetSize:3,transform:e=>i(Array.from(e)).map((e,t)=>e*a[t]),tolerance:n}).sourcePositions;return rF(t)?t.map(o):o(t)}normalizeGeometry(e){return this.normalize&&!this.opts.transform?TP(e,this.positionSize,this.opts.resolution,this.opts.wrapLongitude):e}getGeometrySize(e){if(rF(e)){let t=0;for(let n of e)t+=this.getGeometrySize(n);return t}let t=this.getPathLength(e);return t<2?0:this.isClosed(e)?t<3?0:t+2:t}updateGeometryAttributes(e,t){if(t.geometrySize!==0){if(e&&rF(e))for(let n of e){let e=this.getGeometrySize(n);t.geometrySize=e,this.updateGeometryAttributes(n,t),t.vertexStart+=e}else this._updateSegmentTypes(e,t),this._updatePositions(e,t)}}_updateSegmentTypes(e,t){let n=this.attributes.segmentTypes,r=e?this.isClosed(e):!1,{vertexStart:i,geometrySize:a}=t;n.fill(0,i,i+a),r?(n[i]=tF,n[i+a-2]=tF):(n[i]+=EP,n[i+a-2]+=eF),n[i+a-1]=tF}_updatePositions(e,t){let{positions:n}=this.attributes;if(!n||!e)return;let{vertexStart:r,geometrySize:i}=t,a=[,,,];for(let t=r,o=0;o<i;t++,o++)this.getPointOnPath(e,o,a),n[t*3]=a[0],n[t*3+1]=a[1],n[t*3+2]=a[2]}getPathLength(e){return e.length/this.positionSize}getPointOnPath(e,t,n=[]){let{positionSize:r}=this;t*r>=e.length&&(t+=1-e.length/r);let i=t*r;return n[0]=e[i],n[1]=e[i+1],n[2]=r===3&&e[i+2]||0,n}isClosed(e){if(!this.normalize)return!!this.opts.loop;let{positionSize:t}=this,n=e.length-t;return e[0]===e[n]&&e[1]===e[n+1]&&(t===2||e[2]===e[n+2])}};function rF(e){return Array.isArray(e[0])}var iF=`#version 300 es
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
`,aF=`#version 300 es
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
`,oF=[0,0,0,255],sF={widthUnits:`meters`,widthScale:{type:`number`,min:0,value:1},widthMinPixels:{type:`number`,min:0,value:0},widthMaxPixels:{type:`number`,min:0,value:2**53-1},jointRounded:!1,capRounded:!1,miterLimit:{type:`number`,min:0,value:4},antialiasing:!1,billboard:!1,_pathType:null,_projectionTolerance:{type:`number`,value:0,min:0},_projectionNoCut:!1,getPath:{type:`accessor`,arrow:`row`,value:e=>e.path},getColor:{type:`accessor`,arrow:`row-color`,value:oF},getWidth:{type:`accessor`,arrow:`row`,value:1}},cF={enter:(e,t)=>t.length?t.subarray(t.length-e.length):e};function lF(e,t){return e===t||!!(e&&t&&e.length===t.length&&e.every((e,n)=>e===t[n]))}var G=class extends Sj{getShaders(){let{antialiasing:e}=this.props;return super.getShaders({vs:iF,fs:aF,source:null,plugins:[],defines:e?{ANTIALIASING:1}:{},modules:[C5,u3,t7,aM]})}get wrapLongitude(){return!1}getBounds(){return this.getAttributeManager()?.getBounds([`vertexPositions`])}getPathProjectionScale(e){let t=this.props.coordinateSystem;if(!this.getAttributeManager()?.getAttributes().instanceDashOffsets)return null;if(e instanceof yS&&e.zoom>=12&&t!==`meter-offsets`&&t!==`lnglat-offsets`){let n=S5.getUniforms({viewport:e,coordinateSystem:t,sourceCrs:this.internalState.sourceCrs,coordinateOrigin:this.props.coordinateOrigin,autoWrapLongitude:this.wrapLongitude});return[e.projectionMode,n.coordinateOrigin[1],n.commonOrigin[1],...n.commonUnitsPerWorldUnit,...n.commonUnitsPerWorldUnit2,n.commonUnitsPerMeter[2]]}let n=function(e){if(e.isGeospatial)return null;let{unitsPerMeter:t}=e.distanceScales;return[t[0],t[1],t[2]]}(e);return n?[e.projectionMode,...n]:[e.projectionMode]}shouldUpdateState(e){let{viewport:t}=this.context;return super.shouldUpdateState(e)||this.state?.subdivisionStep!==this.getSubdivisionStep()||!lF(this.state?.pathProjectionScale,this.getPathProjectionScale(t))}initializeState(){this.getAttributeManager().addInstanced({vertexPositions:{...this.usePositionTransforms(),size:3,vertexOffset:1,endPadding:18,type:`float64`,fp64:this.use64bitPositions(),transition:cF,accessor:`getPath`,update:this.calculatePositions,noAlloc:!0,shaderAttributes:{instanceLeftPositions:{vertexOffset:0},instanceStartPositions:{vertexOffset:1},instanceEndPositions:{vertexOffset:2},instanceRightPositions:{vertexOffset:3}}},instanceTypes:{size:1,type:`uint8`,update:this.calculateSegmentTypes,noAlloc:!0},instanceStrokeWidths:{transform:null,size:1,accessor:`getWidth`,transition:cF,defaultValue:1,bufferGroup:`path-instance-data`},instanceColors:{transform:null,size:this.props.colorFormat.length,type:`unorm8`,accessor:`getColor`,semanticType:`color`,transition:cF,defaultValue:oF,bufferGroup:`path-instance-data`},rowIndexes:{size:1,type:`uint32`,accessor:(e,{index:t})=>e&&e.__source?e.__source.index:t,bufferGroup:`path-instance-data`}}),this.setState({pathTesselator:new nF({fp64:this.use64bitPositions(),isWebGPU:!1}),subdivisionStep:this.getSubdivisionStep(),pathProjectionScale:this.getPathProjectionScale(this.context.viewport)})}updateState(e){super.updateState(e);let{props:t,oldProps:n,changeFlags:r}=e,i=this.getAttributeManager(),a=i.attributes;a.instanceStrokeWidths.settings.transform=t._projectionTolerance?uF:null,a.instanceColors.settings.transform=t._projectionTolerance?dF:null;let{viewport:o}=this.context,s=this.state.subdivisionStep!==this.getSubdivisionStep(),c=this.getPathProjectionScale(o),l=!lF(this.state.pathProjectionScale,c),u=r.updateTriggersChanged&&(r.updateTriggersChanged.all||r.updateTriggersChanged.getPath),d=r.projectionChanged||this.state.preproject&&(!j(t.modelMatrix,n.modelMatrix,1)||!j(t.coordinateOrigin,n.coordinateOrigin,1))||u||t._projectionTolerance!==n._projectionTolerance||t._projectionNoCut!==n._projectionNoCut||t._pathType!==n._pathType||t.positionFormat!==n.positionFormat||t.wrapLongitude!==n.wrapLongitude||s;if(r.dataChanged||d){let{pathTesselator:e}=this.state,n=t.data.attributes||{},a=_N(this.state.packedCrs);if(t._projectionTolerance&&(!a||!this.usePositionTransforms().transform||t._pathType||n.getPath&&!ArrayBuffer.isView(n.getPath.value??n.getPath)||Object.keys(n).some(e=>e!==`getPath`)))throw Error(`Projection refinement requires linear target units, normalized paths and per-object attributes`);e.updateGeometry({data:t.data,geometryBuffer:n.getPath,buffers:n,normalize:!t._pathType,loop:t._pathType===`loop`,getGeometry:t.getPath,transform:this.usePositionTransforms().transform?.bind(this),positionFormat:t.positionFormat,wrapLongitude:t.wrapLongitude&&!this.state.preproject&&this.state.sourceCrs?.signature===`WGS84`,resolution:t._projectionNoCut?0:this.getSubdivisionStep(),projectionTolerance:t._projectionTolerance,projectionToleranceScale:a??void 0,dataChanged:d?void 0:r.dataChanged}),this.setState({numInstances:e.instanceCount,startIndices:e.vertexStarts,subdivisionStep:this.getSubdivisionStep(),pathProjectionScale:c}),!r.dataChanged||d?i.invalidateAll():l&&i.invalidate(`instanceDashOffsets`)}else l&&(this.setState({pathProjectionScale:c}),i.invalidate(`instanceDashOffsets`));(r.extensionsChanged||t.antialiasing!==n.antialiasing)&&(this.state.model?.destroy(),this.state.model=this._getModel(),i.invalidateAll())}getPickingInfo(e){let t=super.getPickingInfo(e),{index:n}=t,r=this.props.data;return r[0]&&r[0].__source&&(t.object=r.find(e=>e.__source.index===n)),t}disablePickingIndex(e){let t=this.props.data;if(t[0]&&t[0].__source)for(let n=0;n<t.length;n++)t[n].__source.index===e&&this._disablePickingIndex(n);else super.disablePickingIndex(e)}draw(e){let{jointRounded:t,capRounded:n,billboard:r,miterLimit:i,widthUnits:a,widthScale:o,widthMinPixels:s,widthMaxPixels:c}=this.props,l=this.state.model,u={jointType:Number(t),capType:Number(n),billboard:r,widthUnits:_5[a],widthScale:o,miterLimit:i,widthMinPixels:s,widthMaxPixels:c};l.shaderInputs.setProps({path:u}),l.draw(this.context.renderPass,this.getModelDrawOptions(l,e))}_getModel(){let e=[0,1,2,1,4,2,1,3,4,3,5,4],t=[0,0,0,-1,0,1,1,-1,1,1,1,0];return new fk(this.context.device,{...this.getShaders(),id:this.props.id,bufferLayout:this.getAttributeManager().getBufferLayouts(),geometry:new t0({topology:`triangle-list`,attributes:{indices:new Uint16Array(e),positions:{value:new Float32Array(t),size:2}}}),isInstanced:!0})}calculatePositions(e){let{pathTesselator:t}=this.state;e.startIndices=t.vertexStarts,e.value=t.get(`positions`)}calculateSegmentTypes(e){let{pathTesselator:t}=this.state;e.startIndices=t.vertexStarts,e.value=t.get(`segmentTypes`)}calculateWebGPUPositions(e){let{pathTesselator:t}=this.state,n=t.get(`positions`);if(!n){e.value=null;return}let r=t.instanceCount,i=new Float32Array(r*24),a=[-1,0,1,2];for(let e=0;e<r;e++){let t=e*24;for(let o=0;o<4;o++){let s=e+a[o],c=t+o*3;for(let e=0;e<3;e++){let t=s>=0&&s<r?n[s*3+e]:0,a=Math.fround(t);i[c+e]=a,i[c+e+12]=t-a}}}e.startIndices=t.vertexStarts,e.value=i}};G.defaultProps=sF,G.layerName=`PathLayer`;function uF(e){if(this.props._projectionTolerance&&typeof e!=`number`)throw Error(`Projection refinement requires per-object widths`);return e}function dF(e){if(this.props._projectionTolerance&&(typeof e?.[0]==`object`||e?.length>4))throw Error(`Projection refinement requires per-object colors`);return this.props._projectionTolerance&&this.props.colorFormat===`RGB`&&e?.length===4?e.slice(0,3):e}var fF=e(t(((e,t)=>{function n(e,t,n){n||=2;var i=t&&t.length,o=i?t[0]*n:e.length,s=r(e,0,o,n,!0),c=[];if(!s||s.next===s.prev)return c;var l,f,p,h,g,_,v;if(i&&(s=function(e,t,n,i){for(var a=[],o=0,s=t.length,c,l,f;o<s;o++)c=t[o]*i,l=o<s-1?t[o+1]*i:e.length,(f=r(e,c,l,i,!1))===f.next&&(f.steiner=!0),a.push(m(f));for(a.sort(u),o=0;o<a.length;o++)n=d(a[o],n);return n}(e,t,s,n)),e.length>80*n){l=p=e[0],f=h=e[1];for(var y=n;y<o;y+=n)g=e[y],_=e[y+1],g<l&&(l=g),_<f&&(f=_),g>p&&(p=g),_>h&&(h=_);v=Math.max(p-l,h-f),v=v===0?0:32767/v}return a(s,c,n,l,f,v,0),c}function r(e,t,n,r,i){var a,o;if(i===D(e,t,n,r)>0)for(a=t;a<n;a+=r)o=w(a,e[a],e[a+1],o);else for(a=n-r;a>=t;a-=r)o=w(a,e[a],e[a+1],o);return o&&v(o,o.next)&&(T(o),o=o.next),o}function i(e,t){if(!e)return e;t||=e;var n=e,r;do if(r=!1,!n.steiner&&(v(n,n.next)||_(n.prev,n,n.next)===0)){if(T(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function a(e,t,n,r,u,d,f){if(e){!f&&d&&function(e,t,n,r){var i=e;do i.z===0&&(i.z=p(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,function(e){var t,n,r,i,a,o,s,c,l=1;do{for(n=e,a=e=null,o=0;n;){for(o++,r=n,t=s=0;t<l&&(s++,r=r.nextZ);t++);for(c=l;s>0||c>0&&r;)s!==0&&(c===0||!r||n.z<=r.z)?(i=n,n=n.nextZ,s--):(i=r,r=r.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;n=r}a.nextZ=null,l*=2}while(o>1);return e}(i)}(e,r,u,d);for(var m=e,h,g;e.prev!==e.next;)if(h=e.prev,g=e.next,d?s(e,r,u,d):o(e))t.push(h.i/n|0),t.push(e.i/n|0),t.push(g.i/n|0),T(e),e=g.next,m=g.next;else if((e=g)===m){f?f===1?(e=c(i(e),t,n),a(e,t,n,r,u,d,2)):f===2&&l(e,t,n,r,u,d):a(i(e),t,n,r,u,d,1);break}}}function o(e){var t=e.prev,n=e.next;if(_(t,e,n)>=0)return!1;for(var r=t.x,i=e.x,a=n.x,o=t.y,s=e.y,c=n.y,l=r<i?r<a?r:a:i<a?i:a,u=o<s?o<c?o:c:s<c?s:c,d=r>i?r>a?r:a:i>a?i:a,f=o>s?o>c?o:c:s>c?s:c,p=n.next;p!==t;){if(p.x>=l&&p.x<=d&&p.y>=u&&p.y<=f&&h(r,o,i,s,a,c,p.x,p.y)&&_(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function s(e,t,n,r){var i=e.prev,a=e.next;if(_(i,e,a)>=0)return!1;for(var o=i.x,s=e.x,c=a.x,l=i.y,u=e.y,d=a.y,f=o<s?o<c?o:c:s<c?s:c,m=l<u?l<d?l:d:u<d?u:d,g=o>s?o>c?o:c:s>c?s:c,v=l>u?l>d?l:d:u>d?u:d,y=p(f,m,t,n,r),b=p(g,v,t,n,r),x=e.prevZ,S=e.nextZ;x&&x.z>=y&&S&&S.z<=b;){if(x.x>=f&&x.x<=g&&x.y>=m&&x.y<=v&&x!==i&&x!==a&&h(o,l,s,u,c,d,x.x,x.y)&&_(x.prev,x,x.next)>=0||(x=x.prevZ,S.x>=f&&S.x<=g&&S.y>=m&&S.y<=v&&S!==i&&S!==a&&h(o,l,s,u,c,d,S.x,S.y)&&_(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;x&&x.z>=y;){if(x.x>=f&&x.x<=g&&x.y>=m&&x.y<=v&&x!==i&&x!==a&&h(o,l,s,u,c,d,x.x,x.y)&&_(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;S&&S.z<=b;){if(S.x>=f&&S.x<=g&&S.y>=m&&S.y<=v&&S!==i&&S!==a&&h(o,l,s,u,c,d,S.x,S.y)&&_(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function c(e,t,n){var r=e;do{var a=r.prev,o=r.next.next;!v(a,o)&&y(a,r,r.next,o)&&S(a,o)&&S(o,a)&&(t.push(a.i/n|0),t.push(r.i/n|0),t.push(o.i/n|0),T(r),T(r.next),r=e=o),r=r.next}while(r!==e);return i(r)}function l(e,t,n,r,o,s){var c=e;do{for(var l=c.next.next;l!==c.prev;){if(c.i!==l.i&&g(c,l)){var u=C(c,l);c=i(c,c.next),u=i(u,u.next),a(c,t,n,r,o,s,0),a(u,t,n,r,o,s,0);return}l=l.next}c=c.next}while(c!==e)}function u(e,t){return e.x-t.x}function d(e,t){var n=function(e,t){var n=t,r=e.x,i=e.y,a=-1/0,o;do{if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){var s=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(s<=r&&s>a&&(a=s,o=n.x<n.next.x?n:n.next,s===r))return o}n=n.next}while(n!==t);if(!o)return null;var c=o,l=o.x,u=o.y,d=1/0,p;n=o;do r>=n.x&&n.x>=l&&r!==n.x&&h(i<u?r:a,i,l,u,i<u?a:r,i,n.x,n.y)&&(p=Math.abs(i-n.y)/(r-n.x),S(n,e)&&(p<d||p===d&&(n.x>o.x||n.x===o.x&&f(o,n)))&&(o=n,d=p)),n=n.next;while(n!==c);return o}(e,t);if(!n)return t;var r=C(n,e);return i(r,r.next),i(n,n.next)}function f(e,t){return _(e.prev,e,t.prev)<0&&_(t.next,e,e.next)<0}function p(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function m(e){var t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function h(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function g(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!function(e,t){var n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&y(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}(e,t)&&(S(e,t)&&S(t,e)&&function(e,t){var n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}(e,t)&&(_(e.prev,e,t.prev)||_(e,t.prev,t))||v(e,t)&&_(e.prev,e,e.next)>0&&_(t.prev,t,t.next)>0)}function _(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function v(e,t){return e.x===t.x&&e.y===t.y}function y(e,t,n,r){var i=x(_(e,t,n)),a=x(_(e,t,r)),o=x(_(n,r,e)),s=x(_(n,r,t));return!!(i!==a&&o!==s||i===0&&b(e,n,t)||a===0&&b(e,r,t)||o===0&&b(n,e,r)||s===0&&b(n,t,r))}function b(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function x(e){return e>0?1:e<0?-1:0}function S(e,t){return _(e.prev,e,e.next)<0?_(e,t,e.next)>=0&&_(e,e.prev,t)>=0:_(e,t,e.prev)<0||_(e,e.next,t)<0}function C(e,t){var n=new E(e.i,e.x,e.y),r=new E(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function w(e,t,n,r){var i=new E(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function T(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function E(e,t,n){this.i=e,this.x=t,this.y=n,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function D(e,t,n,r){for(var i=0,a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}t.exports=n,t.exports.default=n,n.deviation=function(e,t,n,r){var i=t&&t.length,a=i?t[0]*n:e.length,o=Math.abs(D(e,0,a,n));if(i)for(var s=0,c=t.length;s<c;s++){var l=t[s]*n,u=s<c-1?t[s+1]*n:e.length;o-=Math.abs(D(e,l,u,n))}var d=0;for(s=0;s<r.length;s+=3){var f=r[s]*n,p=r[s+1]*n,m=r[s+2]*n;d+=Math.abs((e[f]-e[m])*(e[p+1]-e[f+1])-(e[f]-e[p])*(e[m+1]-e[f+1]))}return o===0&&d===0?0:Math.abs((d-o)/o)},n.flatten=function(e){for(var t=e[0][0].length,n={vertices:[],holes:[],dimensions:t},r=0,i=0;i<e.length;i++){for(var a=0;a<e[i].length;a++)for(var o=0;o<t;o++)n.vertices.push(e[i][a][o]);i>0&&(r+=e[i-1].length,n.holes.push(r))}return n}}))(),1),pF=`clockwise`,mF=`counter-clockwise`,hF={isClosed:!0};function gF(e){return`positions`in e?e.positions:e}function _F(e){return`holeIndices`in e?e.holeIndices:null}function vF(e,t,n,r,i){let a=t,o=n.length;for(let t=0;t<o;t++)for(let i=0;i<r;i++)e[a++]=n[t][i]||0;if(!function(e){let t=e[0],n=e[e.length-1];return t[0]===n[0]&&t[1]===n[1]&&t[2]===n[2]}(n))for(let t=0;t<r;t++)e[a++]=n[0][t]||0;return hF.start=t,hF.end=a,hF.size=r,vM(e,i,hF),a}function yF(e,t,n,r,i=0,a,o){a||=n.length;let s=a-i;if(s<=0)return t;let c=t;for(let t=0;t<s;t++)e[c++]=n[i+t];if(!function(e,t,n,r){for(let i=0;i<t;i++)if(e[n+i]!==e[r-t+i])return!1;return!0}(n,r,i,a))for(let t=0;t<r;t++)e[c++]=n[i+t];return hF.start=t,hF.end=c,hF.size=r,vM(e,o,hF),c}function bF(e,t){var n;(function(e){if(e=e&&e.positions||e,!Array.isArray(e)&&!ArrayBuffer.isView(e))throw Error(`invalid polygon`)})(e);let r=[],i=[];if(`positions`in e){let{positions:n,holeIndices:a}=e;if(a){let e=0;for(let o=0;o<=a.length;o++)e=yF(r,e,n,t,a[o-1],a[o],o===0?pF:mF),i.push(e);return i.pop(),{positions:r,holeIndices:i}}e=n}if(!function(e){return Array.isArray(e[0])}(e))return yF(r,0,e,t,0,r.length,pF),r;if(!((n=e).length>=1&&n[0].length>=2&&Number.isFinite(n[0][0]))){let n=0;for(let[a,o]of e.entries())n=vF(r,n,o,t,a===0?pF:mF),i.push(n);return i.pop(),{positions:r,holeIndices:i}}return vF(r,0,e,t,pF),r}function xF(e,t,n){let r=e.length/3,i=0;for(let a=0;a<r;a++){let o=(a+1)%r;i+=e[a*3+t]*e[o*3+n],i-=e[o*3+t]*e[a*3+n]}return Math.abs(i/2)}function SF(e,t,n,r){let i=e.length/3;for(let a=0;a<i;a++){let i=a*3,o=e[i+0],s=e[i+1],c=e[i+2];e[i+t]=o,e[i+n]=s,e[i+r]=c}}var CF=class extends tM{constructor(e){let{fp64:t,IndexType:n=Uint32Array}=e;super({...e,attributes:{positions:{size:3,type:t?Float64Array:Float32Array},vertexValid:{type:Uint16Array,size:1},indices:{type:n,size:1}}})}get(e){let{attributes:t}=this;return e===`indices`?t.indices&&t.indices.subarray(0,this.vertexCount):t[e]}updateGeometry(e){super.updateGeometry(e);let t=this.buffers.indices;if(t)this.vertexCount=(t.value||t).length;else if(this.data&&!this.geometryAccessor)throw Error(`missing indices buffer`)}prepareGeometry(e){return this.preparePolygon(e,this.inputPositionSize)}normalizeGeometry(e){if(!this.opts.transform)return this.preparePolygon(e,this.positionSize);if(!this.normalize)return e;if(wF(e)){for(let t of e){let{positions:e,holeIndices:n,edgeTypes:r}=t,i=[...n||[],e.length],a=0;for(let t=0;t<i.length;t++){let n=i[t];if(vM(e,t===0?`clockwise`:`counter-clockwise`,{start:a,end:n,size:this.positionSize,isClosed:!0})&&r){let e=a/this.positionSize,t=n/this.positionSize-1,i=r.slice(e,t).reverse();for(let t=0;t<i.length;t++)r[e+t]=i[t]}a=n}}return e}return bF(e,this.positionSize)}preparePolygon(e,t){if(this.normalize){let n=bF(e,t);if(this.opts.resolution){let e=rN(gF(n),_F(n),{size:t,gridResolution:this.opts.resolution,edgeTypes:!0});return this.refinePolygons(e,t)}if(this.opts.wrapLongitude){let e=dN(gF(n),_F(n),{size:t,maxLatitude:86,edgeTypes:!0});return this.refinePolygons(e,t)}return this.opts.projectionTolerance?this.refinePolygons([n],t):n}return e}refinePolygons(e,t){let{projectionTolerance:n,projectionToleranceScale:r,transform:i}=this.opts;if(!n)return e;if(!i)throw Error(`Projection refinement requires preprojected polygons`);let a=r||[1,1,1];return e.map(e=>{let r=gF(e),o=_F(e),s=e.edgeTypes,c=[],l=[],u=[],d=0;for(let e of[...o||[],r.length]){d&&l.push(c.length);let o=Array.from(r.slice(d,e));o.length&&o.slice(0,t).some((e,n)=>e!==o[o.length-t+n])&&o.push(...o.slice(0,t));let f=gN(o,{size:t,targetSize:3,transform:e=>i(Array.from(e)).map((e,t)=>e*a[t]),tolerance:n});for(let e of f.sourcePositions)c.push(e);for(let e=0;e<f.segmentIndices.length;e++){let n=f.segmentIndices[e]+ +(f.segmentFractions[e]===1),r=d/t+n;u.push(s?s[r]:1)}u[u.length-1]=0,d=e}return{positions:c,holeIndices:l,edgeTypes:u}})}getGeometrySize(e){if(wF(e)){let t=0;for(let n of e)t+=this.getGeometrySize(n);return t}return gF(e).length/this.positionSize}getGeometryFromBuffer(e){return this.normalize||this.opts.transform||!this.buffers.indices?super.getGeometryFromBuffer(e):null}updateGeometryAttributes(e,t){if(e&&wF(e))for(let n of e){let e=this.getGeometrySize(n);t.geometrySize=e,this.updateGeometryAttributes(n,t),t.vertexStart+=e,t.indexStart=this.indexStarts[t.geometryIndex+1]}else this._updateIndices(e,t),this._updatePositions(e,t),this._updateVertexValid(e,t)}_updateIndices(e,{geometryIndex:t,vertexStart:n,indexStart:r}){let{attributes:i,indexStarts:a,typedArrayManager:o}=this,s=i.indices;if(!s||!e)return;let c=r,l=function(e,t,n,r,i){let a=_F(e);a&&=a.map(e=>e/t);let o=gF(e),s=r&&(t===3||i),c=t;if(s&&t===2){let e=[];for(let t=0;t<o.length;t+=2)e.push(o[t],o[t+1],0);o=e,c=3}if(n){let e=o.length;o=o.slice();let t=[];for(let r=0;r<e;r+=c){t[0]=o[r],t[1]=o[r+1],s&&(t[2]=o[r+2]??0);let e=n(t);o[r]=e[0],o[r+1]=e[1],s&&(o[r+2]=e[2])}}let l=i?o.slice():null;if(s){let e=xF(o,0,1),t=xF(o,0,2),r=xF(o,1,2);if(!e&&!t&&!r)return[];e>t&&e>r||(t>r?(n||(o=o.slice()),SF(o,0,2,1)):(n||(o=o.slice()),SF(o,2,0,1)))}let u=(0,fF.default)(o,a,c);if(l)for(let e=0;e<u.length;e+=3){let t=u[e]*c,n=u[e+1]*c,r=u[e+2]*c;l[t]*(l[n+1]*l[r+2]-l[n+2]*l[r+1])+l[t+1]*(l[n+2]*l[r]-l[n]*l[r+2])+l[t+2]*(l[n]*l[r+1]-l[n+1]*l[r])<0&&([u[e+1],u[e+2]]=[u[e+2],u[e+1]])}return u}(e,this.positionSize,this.opts.preproject,this.opts.full3d,this.opts.geocentric);s=o.allocate(s,r+l.length,{copy:!0});for(let e=0;e<l.length;e++)s[c++]=l[e]+n;a[t+1]=r+l.length,i.indices=s}_updatePositions(e,{vertexStart:t,geometrySize:n}){let{attributes:{positions:r},positionSize:i}=this;if(!r||!e)return;let a=gF(e);for(let e=t,o=0;o<n;e++,o++){let t=a[o*i],n=a[o*i+1],s=i>2?a[o*i+2]:0;r[e*3]=t,r[e*3+1]=n,r[e*3+2]=s}}_updateVertexValid(e,{vertexStart:t,geometrySize:n}){let{positionSize:r}=this,i=this.attributes.vertexValid,a=e&&_F(e);if(e&&e.edgeTypes?i.set(e.edgeTypes,t):i.fill(1,t,t+n),a)for(let e=0;e<a.length;e++)i[t+a[e]/r-1]=0;i[t+n-1]=0}};function wF(e){return Array.isArray(e)&&e.length>0&&!Number.isFinite(e[0])}var TF=`layout(std140) uniform solidPolygonUniforms {
  bool extruded;
  bool isWireframe;
  float elevationScale;
} solidPolygon;
`,EF={name:`solidPolygon`,source:null,vs:TF,fs:TF,uniformTypes:{extruded:`i32`,isWireframe:`i32`,elevationScale:`f32`}},eI=`in vec4 fillColors;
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
`,tI=`#version 300 es
#define SHADER_NAME solid-polygon-layer-vertex-shader
in vec3 vertexPositions;
in vec3 vertexPositions64Low;
in float elevations;
${eI}
void main(void) {
PolygonProps props;
props.positions = vertexPositions;
props.positions64Low = vertexPositions64Low;
props.elevations = elevations;
props.normal = vec3(0.0, 0.0, 1.0);
calculatePosition(props);
}
`,nI=`#version 300 es
#define SHADER_NAME solid-polygon-layer-vertex-shader-side
#define IS_SIDE_VERTEX
in vec2 positions;
in vec3 vertexPositions;
in vec3 nextVertexPositions;
in vec3 vertexPositions64Low;
in vec3 nextVertexPositions64Low;
in float elevations;
in float instanceVertexValid;
${eI}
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
`,rI=`#version 300 es
#define SHADER_NAME solid-polygon-layer-fragment-shader
precision highp float;
in vec4 vColor;
out vec4 fragColor;
void main(void) {
fragColor = vColor;
geometry.uv = vec2(0.);
DECKGL_FILTER_COLOR(fragColor, geometry);
}
`,iI=[0,0,0,255],aI={filled:!0,extruded:!1,wireframe:!1,_normalize:!0,_windingOrder:`CW`,_full3d:!1,_projectionTolerance:{type:`number`,value:0,min:0},elevationScale:{type:`number`,min:0,value:1},getPolygon:{type:`accessor`,arrow:`row`,value:e=>e.polygon},getElevation:{type:`accessor`,arrow:`row`,value:1e3},getFillColor:{type:`accessor`,arrow:`row-color`,value:iI},getLineColor:{type:`accessor`,arrow:`row-color`,value:iI},material:!0},oI={enter:(e,t)=>t.length?t.subarray(t.length-e.length):e},sI=class extends Sj{getShaders(e){let t=!this.props._normalize&&this.props._windingOrder===`CCW`?0:1;return super.getShaders({vs:e===`top`?tI:nI,fs:rI,source:null,defines:{RING_WINDING_ORDER_CW:t},modules:[C5,u3,s_,t7,EF]})}get wrapLongitude(){return!1}getBounds(){return this.getAttributeManager()?.getBounds([`vertexPositions`])}initializeState(){this.setState({numInstances:0,polygonTesselator:new CF({fp64:this.use64bitPositions(),IndexType:Uint32Array})}),this.getAttributeManager().add({indices:{size:1,isIndexed:!0,update:this.calculateIndices,noAlloc:!0},vertexPositions:{...this.usePositionTransforms(),size:3,type:`float64`,stepMode:`dynamic`,fp64:this.use64bitPositions(),transition:oI,accessor:`getPolygon`,update:this.calculatePositions,noAlloc:!0,shaderAttributes:{nextVertexPositions:{vertexOffset:1}}},instanceVertexValid:{size:1,type:`uint16`,stepMode:`instance`,update:this.calculateVertexValid,noAlloc:!0},elevations:{transform:null,size:1,stepMode:`dynamic`,transition:oI,accessor:`getElevation`,bufferGroup:`solid-polygon-instance-data`},fillColors:{transform:null,size:this.props.colorFormat.length,type:`unorm8`,stepMode:`dynamic`,transition:oI,accessor:`getFillColor`,semanticType:`color`,defaultValue:iI,bufferGroup:`solid-polygon-instance-data`},lineColors:{transform:null,size:this.props.colorFormat.length,type:`unorm8`,stepMode:`dynamic`,transition:oI,accessor:`getLineColor`,semanticType:`color`,defaultValue:iI,bufferGroup:`solid-polygon-instance-data`},rowIndexes:{size:1,type:`uint32`,stepMode:`dynamic`,accessor:(e,{index:t})=>e&&e.__source?e.__source.index:t,bufferGroup:`solid-polygon-instance-data`}})}getPickingInfo(e){let t=super.getPickingInfo(e),{index:n}=t,r=this.props.data;return r[0]&&r[0].__source&&(t.object=r.find(e=>e.__source.index===n)),t}disablePickingIndex(e){let t=this.props.data;if(t[0]&&t[0].__source)for(let n=0;n<t.length;n++)t[n].__source.index===e&&this._disablePickingIndex(n);else super.disablePickingIndex(e)}draw(e){let{extruded:t,filled:n,wireframe:r,elevationScale:i}=this.props,{topModel:a,sideModel:o,wireframeModel:s,polygonTesselator:c}=this.state,l=Math.max(0,c.instanceCount-1),u={extruded:!!t,elevationScale:i,isWireframe:!1};s&&r&&(s.setInstanceCount(l),s.shaderInputs.setProps({solidPolygon:{...u,isWireframe:!0}}),s.draw(this.context.renderPass,this.getModelDrawOptions(s,e))),o&&n&&(o.setInstanceCount(l),o.shaderInputs.setProps({solidPolygon:u}),o.draw(this.context.renderPass,this.getModelDrawOptions(o,e))),a&&n&&(a.setVertexCount(c.vertexCount),a.shaderInputs.setProps({solidPolygon:u}),a.draw(this.context.renderPass,this.getModelDrawOptions(a,e)))}updateState(e){super.updateState(e),this.updateGeometry(e);let{props:t,oldProps:n,changeFlags:r}=e,i=this.getAttributeManager(),a=i.attributes;a.elevations.settings.transform=t._projectionTolerance?cI:null,a.fillColors.settings.transform=t._projectionTolerance?lI:null,a.lineColors.settings.transform=t._projectionTolerance?lI:null,(r.extensionsChanged||t.filled!==n.filled||t.extruded!==n.extruded)&&(this.state.models?.forEach(e=>e.destroy()),this.setState(this._getModels()),i.invalidateAll())}updateGeometry({props:e,oldProps:t,changeFlags:n}){let{viewport:r}=this.context,i=this.getSubdivisionStep(),a=!!(this.state.packedCrs&&r.crs?.coordinateFrame===`geocentric`),o=n.projectionChanged||this.state.subdivisionStep!==i||r.isGeospatial&&(!j(e.modelMatrix,t.modelMatrix,1)||!j(e.coordinateOrigin,t.coordinateOrigin,1)),s=e._projectionTolerance!==t._projectionTolerance||e._projectionTolerance>0&&e._normalize!==t._normalize;if(s||n.dataChanged||o||n.updateTriggersChanged&&(n.updateTriggersChanged.all||n.updateTriggersChanged.getPolygon)){let{polygonTesselator:t}=this.state,c=e.data.attributes||{},l=_N(this.state.packedCrs);if(e._projectionTolerance&&(!l||!this.usePositionTransforms().transform||!e._normalize||c.getPolygon&&!ArrayBuffer.isView(c.getPolygon.value??c.getPolygon)||Object.keys(c).some(e=>e!==`getPolygon`)))throw Error(`Projection refinement requires linear target units, normalized polygons and per-object attributes`);t.updateGeometry({data:e.data,normalize:e._normalize,geometryBuffer:c.getPolygon,buffers:c,getGeometry:e.getPolygon,transform:this.usePositionTransforms().transform?.bind(this),preproject:this.state.packedCrs?e=>this.state.preproject?r.projectPosition(e,{sourceCrs:this.state.packedCrs}):this.projectPosition(e,{viewport:r,autoOffset:!1}):void 0,positionFormat:e.positionFormat,wrapLongitude:e.wrapLongitude&&!this.state.preproject&&this.state.sourceCrs?.signature===`WGS84`,resolution:i,projectionTolerance:e._projectionTolerance,projectionToleranceScale:l??void 0,fp64:this.use64bitPositions(),dataChanged:o||s?void 0:n.dataChanged,full3d:e._full3d||a,geocentric:a}),this.setState({subdivisionStep:i,numInstances:t.instanceCount,startIndices:t.vertexStarts}),(!n.dataChanged||o||s)&&this.getAttributeManager().invalidateAll()}}_getModels(){let{id:e,filled:t,extruded:n}=this.props,r,i,a;if(t){let t=this.getShaders(`top`);t.defines={...t.defines,NON_INSTANCED_MODEL:1};let n=this.getAttributeManager().getBufferLayouts({isInstanced:!1});r=new fk(this.context.device,{...t,id:`${e}-top`,topology:`triangle-list`,bufferLayout:n,isIndexed:!0,isInstanced:!1,userData:{excludeAttributes:{vertexValid:!0,instanceVertexValid:!0,nextVertexPositions:!0}}})}if(n){let t=this.getAttributeManager().getBufferLayouts({isInstanced:!0});i=new fk(this.context.device,{...this.getShaders(`side`),id:`${e}-side`,bufferLayout:t,geometry:new t0({topology:`triangle-strip`,attributes:{positions:{size:2,value:new Float32Array([1,0,0,0,1,1,0,1])}}}),isInstanced:!0,userData:{excludeAttributes:{indices:!0}}}),a=new fk(this.context.device,{...this.getShaders(`side`),id:`${e}-wireframe`,bufferLayout:t,geometry:new t0({topology:`line-strip`,attributes:{positions:{size:2,value:new Float32Array([1,0,0,0,0,1,1,1])}}}),isInstanced:!0,userData:{excludeAttributes:{indices:!0}}})}return{models:[i,a,r].filter(Boolean),topModel:r,sideModel:i,wireframeModel:a}}calculateIndices(e){let{polygonTesselator:t}=this.state;e.startIndices=t.indexStarts,e.value=t.get(`indices`)}calculatePositions(e){let{polygonTesselator:t}=this.state;e.startIndices=t.vertexStarts,e.value=t.get(`positions`)}calculateVertexValid(e){this.props.data.attributes?.instanceVertexValid?.value,e.value=this.state.polygonTesselator.get(`vertexValid`)}};sI.defaultProps=aI,sI.layerName=`SolidPolygonLayer`;function cI(e){if(this.props._projectionTolerance&&typeof e!=`number`)throw Error(`Projection refinement requires per-object elevations`);return e}function lI(e){if(this.props._projectionTolerance&&(typeof e?.[0]==`object`||e?.length>4))throw Error(`Projection refinement requires per-object colors`);return this.props._projectionTolerance&&this.props.colorFormat===`RGB`&&e?.length===4?e.slice(0,3):e}var uI={dashAlignMode:`f32`,dashGapPickable:`i32`,dashUnits:`i32`},dI=`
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
`,fI=`
struct PathStyleUniforms {
  dashGapPickable: i32,
};
@group(0) @binding(auto) var<uniform> pathStyle: PathStyleUniforms;
const PATH_STYLE_PI = 3.141592653589793;
fn pathStyle_mod(value: f32, period: f32) -> f32 {
  return value - floor(value / period) * period;
}
`,pI=`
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
`,mI={"glsl:vs:#main-end":`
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
`},hI={"glsl:vs:#decl":`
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
`},gI={"glsl:vs:#main-end":`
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
`},_I={"glsl:vs:#main-end":`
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
`},vI={"glsl:vs:DECKGL_FILTER_SIZE":`
float offsetWidth = abs(instanceOffsets * 2.0) + 1.0;
size *= offsetWidth;
`},yI={getDashArray:{type:`accessor`,value:[0,0]},getOffset:{type:`accessor`,value:0},dashJustified:!1,dashGapPickable:!1,dashUnits:`widths`},bI={widths:0,pixels:1,meters:2,common:3},xI=[`instanceDashArrays`,`instanceDashOffsets`,`instanceOffsets`];function SI({props:e,oldProps:t,changeFlags:n}){return!j(e.modelMatrix,t.modelMatrix,2)||n.projectionChanged||!j(e.coordinateOrigin,t.coordinateOrigin,1)}function CI(e,t,n){let r=e.context.viewport;if(!(r instanceof yS)||r.zoom<12)return e.projectPosition(t,e.state.preproject?{sourceCrs:e.internalState.packedCrs,modelMatrix:null,coordinateOrigin:[0,0,0],autoOffset:!1}:{autoOffset:!1});let i=Ch([],[t[0],t[1],t[2]||0,1],n.modelMatrix);switch(e.props.coordinateSystem){case`meter-offsets`:case`lnglat-offsets`:break;default:if(e.internalState.packedCrs?.signature===`WGS84`&&Math.abs(i[1]-n.coordinateOrigin[1])>.25){let e=i[0];n.wrapLongitude&&(e=((e+180)%360+360)%360-180);let t=r.projectPosition([e,i[1],0]);return[t[0]-n.commonOrigin[0],t[1]-n.commonOrigin[1],i[2]*n.commonUnitsPerMeter[2]]}sh(i,i,n.coordinateOrigin)}let a=i[1];return function(e,t,n){return e[0]=t[0]*n[0],e[1]=t[1]*n[1],e[2]=t[2]*n[2],e}([],i,function(e,t,n,r){return e[0]=t[0]+n[0]*r,e[1]=t[1]+n[1]*r,e[2]=t[2]+n[2]*r,e}([],n.commonUnitsPerWorldUnit,n.commonUnitsPerWorldUnit2,a))}var wI=class extends wj{constructor({dash:e=!1,offset:t=!1,dashMode:n,highPrecisionDash:r=!1}={}){let i=n??(r?`path`:`segment`);super({dash:e||r||n!==void 0,offset:t,dashMode:i,highPrecisionDash:i===`path`})}getLayerType(e){if(`pathTesselator`in e.state)return`path`;let t=e.constructor.layerName;return t===`ScatterplotLayer`?`scatterplot`:t===`TextBackgroundLayer`?`textBackground`:null}synchronizeAttributes(e){let t=e.getAttributeManager(),n=this.getLayerType(e);if(!t||!n)return!1;let r=t.getAttributes(),i=new Set;this.opts.dash&&i.add(`instanceDashArrays`),n===`path`&&this.opts.dash&&this.opts.dashMode===`path`&&i.add(`instanceDashOffsets`),n===`path`&&this.opts.offset&&i.add(`instanceOffsets`);let a=!1;for(let e of xI)r[e]&&!i.has(e)&&(t.remove([e]),a=!0);return i.has(`instanceDashArrays`)&&!r.instanceDashArrays&&(t.addInstanced({instanceDashArrays:{size:2,accessor:`getDashArray`}}),a=!0),i.has(`instanceDashOffsets`)&&!r.instanceDashOffsets&&(t.addInstanced({instanceDashOffsets:{size:2,accessor:[`getPath`],update:this.calculateDashMetrics}}),a=!0),i.has(`instanceOffsets`)&&!r.instanceOffsets&&(t.addInstanced({instanceOffsets:{size:1,accessor:`getOffset`}}),a=!0),a}isEnabled(e){return this.getLayerType(e)!==null}getShaders(e){let t=e.getLayerType(this);if(!t)return null;if(t===`scatterplot`||t===`textBackground`)return e.opts.dash?{plugins:[function(e,t){return{name:`pathStyle`,module:{name:`pathStyle`,source:e?fI+pI:fI,uniformTypes:{dashGapPickable:`i32`}},vertexInputs:{instanceDashArrays:`vec2<f32>`},interStageVariables:{pathStyle_dashArray:{type:`vec2<f32>`}},injections:{...t,"wgsl:vs:DECKGL_FILTER_GL_POSITION":`pathStyle_dashArray = instanceDashArrays;`,"wgsl:fs:#decl":`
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
`}}}(t===`textBackground`,t===`scatterplot`?gI:_I)]}:null;let n={};e.opts.dash&&(n.DASH_ENABLED=!0,e.opts.dashMode===`path`&&(n.DASH_MODE_PATH=!0)),e.opts.offset&&(n.PATH_STYLE_OFFSET=!0);let{dash:r,offset:i,dashMode:a}=e.opts,o={...(r||i)&&mI,...r&&hI,...i&&vI};return{defines:n,plugins:[function(e,t,n,r){return{name:`pathStyle`,module:{name:`pathStyle`,...e&&{source:dI,uniformTypes:uI}},vertexInputs:{...t&&{instanceOffsets:`f32`},...e&&{instanceDashArrays:`vec2<f32>`},...e&&n&&{instanceDashOffsets:`vec2<f32>`}},interStageVariables:e?{pathStyle_dashArray:{type:`vec2<f32>`},pathStyle_dashOffset:{type:`f32`},pathStyle_dashPathLength:{type:`f32`}}:{},injections:{...r,...t&&{"wgsl:vs:DECKGL_FILTER_SIZE":`*size *= abs(instanceOffsets * 2.0) + 1.0;`},"wgsl:vs:DECKGL_PATH_STYLE_COORDINATES":`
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
`}}}(r,i,a===`path`,o)]}}initializeState(e,t){t.synchronizeAttributes(this)}updateState(e,t){if(t.isEnabled(this)){if(e.changeFlags.extensionsChanged){let e=t.synchronizeAttributes(this),n=this.getAttributeManager();if(n&&e){n.invalidateAll();for(let e of this.getModels())e.setBufferLayout(n.getBufferLayouts(e))}}if(t.opts.dash){let n=t.getLayerType(this);if(n===`path`&&t.opts.dashMode===`path`&&SI(e)&&this.getAttributeManager()?.invalidate(`instanceDashOffsets`),n===`scatterplot`||n===`textBackground`){let e={dashGapPickable:!!this.props.dashGapPickable};this.setShaderModuleProps({pathStyle:e})}else{let e={dashAlignMode:+!!this.props.dashJustified,dashGapPickable:!!this.props.dashGapPickable,dashUnits:bI[this.props.dashUnits??`widths`]};this.setShaderModuleProps({pathStyle:e})}}}}calculateDashMetrics(e,{startRow:t,endRow:n}){let r=this.state.pathTesselator,i=r?.vertexStarts,a=r?.instanceCount,o=r?.get(`positions`);if(!i||a===void 0||typeof r?.getPathSegmentIndices!=`function`)throw Error(`PathStyleExtension requires PathLayer tessellation data for path dashes.`);let s=this.props.data?.attributes?.getPath,c=ArrayBuffer.isView(s)?s:s?.value,l=ArrayBuffer.isView(c),u=o&&(!s||r.normalize||r.opts?.isWebGPU);if(s&&!l||!u&&!l)throw Error(`PathStyleExtension cannot calculate whole-path dash metrics from GPU-only getPath data; supply data.attributes.instanceDashOffsets.`);let d=e.value,f=e.size,p=Math.max(0,t),m=Math.min(n,i.length-1),h=3,g=3,_=0;if(!u){let e=c.BYTES_PER_ELEMENT;h=s?.size||(this.props.positionFormat===`XY`?2:3),g=s?.stride?s.stride/e:h,_=s?.offset?s.offset/e:0}let v=[,,,],y=S5.getUniforms({viewport:this.context.viewport,modelMatrix:this.props.modelMatrix,coordinateSystem:this.props.coordinateSystem,sourceCrs:this.internalState.sourceCrs,coordinateOrigin:this.props.coordinateOrigin,autoWrapLongitude:this.wrapLongitude}),b=e=>{if(u)v[0]=o[e*3],v[1]=o[e*3+1],v[2]=o[e*3+2];else{let t=_+e*g;v[0]=c[t],v[1]=c[t+1],v[2]=h===3?c[t+2]:0}return v};e.startIndices=i;for(let e=p;e<m;e++){let t=i[e],n=Math.min(i[e+1]??a,a);d.fill(0,t*f,n*f);let o=r.getPathSegmentIndices(e),s=0,c=-2,l=null;for(let e of o){let t=e*f;d[t]=s;let n=e===c+1&&l?l:CI(this,b(e),y),r=CI(this,b(e+1),y);s+=ch(n,r),c=e,l=r}if(f>1)for(let e=t;e<n;e++)d[e*f+1]=s}}getDashOffsets(e){let t=[0],n=this.props.positionFormat===`XY`?2:3,r=Array.isArray(e[0]),i=r?e.length:e.length/n,a,o;for(let s=0;s<i-1;s++)a=r?e[s]:e.slice(s*n,s*n+n),a=this.projectPosition(a,{autoOffset:!1}),s>0&&(t[s]=t[s-1]+ch(o,a)),o=a;return t[i-1]=0,t}};wI.defaultProps=yI,wI.extensionName=`PathStyleExtension`;var TI=`layout(std140) uniform tripsUniforms {
  bool fadeTrail;
  float trailLength;
  float currentTime;
} trips;
`,EI={name:`trips`,source:`struct TripsUniforms {
  fadeTrail: i32,
  trailLength: f32,
  currentTime: f32,
};

@group(0) @binding(auto)
var<uniform> trips: TripsUniforms;
`,vs:TI,fs:TI,uniformTypes:{fadeTrail:`i32`,trailLength:`f32`,currentTime:`f32`}};function eL(e,t=e.length,n=!1){let r=new Float32Array(t*2);if(e.length===0)return r;let i=t>e.length,a=n?e.length:Math.max(e.length-1,1);for(let n=0;n<t;n++){let t=i?n%a:Math.min(n,e.length-1),o=i?(t+1)%a:Math.min(t+1,e.length-1);r[n*2]=e[t],r[n*2+1]=e[o]}return r}var tL={name:`trips`,module:EI,vertexInputs:{instanceTimestamps:`vec2<f32>`},interStageVariables:{vTime:{type:`f32`}},injections:{"wgsl:vs:DECKGL_FILTER_PATH_COLOR_VERTEX":`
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
  }`}},nL={fadeTrail:!0,trailLength:{type:`number`,value:120,min:0},currentTime:{type:`number`,value:0,min:0},getTimestamps:{type:`accessor`,arrow:`row`,value:e=>e.timestamps}},rL={"glsl:vs:#decl":`in float instanceTimestamps;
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
`},iL=class extends G{getShaders(){let e=super.getShaders(),t=this.context.device.type===`webgpu`?tL:{name:`trips`,module:EI,injections:rL};return e.plugins=[...e.plugins||[],t],e}initializeState(){super.initializeState(),this.getAttributeManager().addInstanced({...this.context.device.type===`webgpu`?{instanceTimestamps:{size:2,accessor:`getTimestamps`,update:this.calculateWebGPUTimestamps,bufferGroup:`path-instance-data`}}:{timestamps:{size:1,accessor:`getTimestamps`,shaderAttributes:{instanceTimestamps:{vertexOffset:0},instanceNextTimestamps:{vertexOffset:1}}}}})}calculateWebGPUTimestamps(e,{data:t,props:n}){let{pathTesselator:r}=this.state,{instanceCount:i,vertexStarts:a}=r,o=new Float32Array(i*2),{iterable:s,objectInfo:c}=ED(t);for(let e of s){c.index++;let t=a[c.index],r=a[c.index+1]??i;if(r<=t)continue;let s=n.getTimestamps?.(e,c)??[];o.set(eL(s,r-t,n._pathType===`loop`),t*2)}e.startIndices=a,e.value=o}draw(e){let{fadeTrail:t,trailLength:n,currentTime:r}=this.props,i={fadeTrail:t,trailLength:n,currentTime:r};this.state.model.shaderInputs.setProps({trips:i}),super.draw(e)}};iL.layerName=`TripsLayer`,iL.defaultProps=nL;var K=(e,t=255)=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16),t],aL=(e,t)=>[e[0],e[1],e[2],t],oL=(e,t,n)=>e.map((e,r)=>e+(t[r]-e)*n),sL=e=>`vec3(${e.slice(0,3).map(e=>(e/255).toFixed(4)).join(`, `)})`,cL=[[25,K(`#e8158a`)],[42,K(`#ff4b2b`)],[57,K(`#ffcf3a`)],[75,K(`#58b947`)],[100,K(`#0f7078`)]],lL=1.5,q={route:K(`#e2f4ff`),glow:K(`#46a8ff`),other:K(`#a9a6dc`),wave:K(`#9a6bff`),waveFront:K(`#e6d8ff`),closed:K(`#ff2850`),start:K(`#5adcff`),end:K(`#ff78c8`),car:K(`#ffd25a`),casing:K(`#04070f`),bridgeRim:K(`#5a6c94`),pier:K(`#3c4a68`),kerb:K(`#51658f`,200),streak:K(`#fff1dc`),heatLow:K(`#3a3029`),heatHigh:K(`#ffd488`),ground:K(`#0a1122`),grid:K(`#4a6aa8`),roadLight:K(`#33476f`),townLight:K(`#3a3040`),lane:K(`#5a6b94`),haze:K(`#0a1224`),border:K(`#6f86bd`,120),building:K(`#2a3350`),landmark:K(`#465478`)};K(`#0b2620`),K(`#1f5a41`,130),K(`#0a231c`),K(`#1a4d38`,110),K(`#0f3a66`),K(`#3f8fd0`,170),K(`#141521`),K(`#1c1b2d`),K(`#1a1a20`),K(`#13203a`),K(`#211829`),K(`#0e262e`),K(`#235560`,100),K(`#122833`),K(`#152422`),K(`#171b20`),K(`#191714`),K(`#121829`);var uL=Array.from({length:101},(e,t)=>cL.reduce((e,[n],r)=>r+1<cL.length?oL(e,cL[r+1][1],Math.max(0,Math.min(1,(t-n+lL)/(2*lL)))):e,cL[0][1])),dL=e=>uL[Math.max(0,Math.min(100,Math.round(e)))],fL=e=>oL(q.heatLow,q.heatHigh,e**.65),pL=`layout(std140) uniform flowUniforms { float clock; float zoom; float streaks; float dim; float heat; } flow;
`,mL={name:`flow`,vs:pL,fs:pL,uniformTypes:{clock:`f32`,zoom:`f32`,streaks:`f32`,dim:`f32`,heat:`f32`}},hL=`
float farness(vec3 lngLat) { return project_common_position_to_clipspace(vec4(project_position(lngLat), 1.0)).w / project.focalDistance; }`,gL=class extends wj{static extensionName=`Surface`;static defaultProps={getRoad:{type:`accessor`,value:[0,0,0]},getMetres:{type:`accessor`,value:0},clock:0,zoom:13,streaks:0,dim:0,heat:0};initializeState(){this.getAttributeManager().addInstanced({instanceRoads:{size:3,accessor:`getRoad`},instanceMetres:{size:1,accessor:`getMetres`}})}draw(){let{clock:e,zoom:t,streaks:n,dim:r,heat:i}=this.props;this.setShaderModuleProps({flow:{clock:e,zoom:t,streaks:n,dim:r,heat:i}})}getShaders(){return{modules:[mL],inject:{"vs:#decl":`
in vec3 instanceRoads; in float instanceMetres;
flat out vec4 road; flat out float laneCount; flat out vec2 ends; flat out vec3 passing; out vec4 lane; out float far;
float meshScale = 1.0, middle = 0.0, halfWidth = 1.0;
${hL}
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
    color = vec4(${sL(q.casing)}, isTunnel ? 0.35 : 0.85);
    if (isBridge) color.rgb = mix(color.rgb, ${sL(q.bridgeRim)}, smoothstep(2.0, 5.0, pixels) * (1.0 - smoothstep(0.0, 1.3, abs((edge - across) / soft - 1.4))));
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
      color.rgb = mix(color.rgb, mix(paint, ${sL(q.streak)}, 0.5), clamp(light * 1.25, 0.0, 1.0) * (1.0 - haze));
    }
    float quiet = (rank > 1.5 ? 0.0 : rank > 0.5 ? 0.12 : 0.26) * (1.0 - flow.heat);
    if (isTunnel) quiet = max(quiet, 0.55 + 0.25 * step(5.0, mod(lane.w, 14.0) - 4.0) * smoothstep(1.5, 4.0, pixels));
    color.rgb = mix(color.rgb, ${sL(q.ground)}, max(max(quiet, haze * 0.6), quiet + (1.0 - quiet) * flow.dim));
  }
  color.a *= cover * (1.0 - haze * 0.45);`}}}},_L=class extends wj{static extensionName=`Halo`;getShaders(){return{inject:{"vs:#decl":`out vec2 corner; out vec2 body; out float far; ${hL}`,"vs:#main-end":`corner = vCornerOffset; body = vec2(vPathPosition.y, vPathLength); far = farness(geometry.worldPosition);`,"fs:#decl":`in vec2 corner; in vec2 body; in float far;`,"fs:DECKGL_FILTER_COLOR":`
  float away = body.x < 0.0 || body.x > body.y ? length(corner) : abs(geometry.uv.x);
  float light = max(0.0, 1.0 - away);
  color.a *= light * light * (0.55 + 0.45 * light) * (1.0 - 0.7 * smoothstep(1.3, 4.5, far));
  color.rgb *= color.a;`}}}},vL=class extends wj{static extensionName=`Steady`;getShaders(){return{inject:{"vs:#decl":hL,"vs:DECKGL_FILTER_SIZE":`size *= max(1.0, project_pixel_size(path.widthMinPixels * 0.5) * farness(geometry.worldPosition) / size.x);`}}}},yL={depthCompare:`always`,depthWriteEnabled:!1,blend:!0,blendColorOperation:`max`,blendAlphaOperation:`max`,blendColorSrcFactor:`one`,blendColorDstFactor:`one`,blendAlphaSrcFactor:`one`,blendAlphaDstFactor:`one`},bL=.035,xL=([e,t,n,r])=>[e-bL*1.23,t-bL,n+bL*1.23,r+bL],SL=(e,t)=>`vec2(${e.toFixed(6)}, ${t.toFixed(6)})`,CL=e=>`(geometry.worldPosition.xy - ${SL((e[0]+e[2])/2,(e[1]+e[3])/2)}) * vec2(90300.0, 111200.0)`,wL=`
float grain(vec2 p) { return fract(sin(dot(floor(p), vec2(127.1, 311.7))) * 43758.5453); }
float cloud(vec2 p) {
  vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(grain(i), grain(i + vec2(1.0, 0.0)), f.x), mix(grain(i + vec2(0.0, 1.0)), grain(i + vec2(1.0, 1.0)), f.x), f.y);
}
/** Half a step of screen noise hides the bands that dark gradients get in 8-bit colour. */
float dither() { return (grain(gl_FragCoord.xy) - 0.5) / 255.0; }`,TL=class extends wj{box;static extensionName=`Sheet`;constructor(e){super({box:e}),this.box=e}getShaders({box:e}){let[t,n,r,i]=e;return{inject:{"vs:#decl":`out vec2 spot;`,"vs:#main-end":`spot = ${CL(e)};`,"fs:#decl":`in vec2 spot; ${wL}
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
  vec2 beyond = max(abs(spot) - ${SL((r-t)/2*90300,(i-n)/2*111200)} + 700.0, 0.0);
  float inside = 1.0 - smoothstep(0.0, 3300.0, length(beyond));
  color.rgb *= 0.82 + 0.36 * cloud(spot / 1900.0 + 7.0);
  color.rgb += ${sL(q.grid)} * (0.07 * ruled(spot, 1000.0, 0.6) + 0.04 * ruled(spot, 200.0, 0.4) + 0.22 * crosses(spot, 1000.0, 45.0));
  color.rgb += dither();
  color.a *= inside * inside;`}}}},EL=class extends wj{box;static extensionName=`Texture`;static defaultProps={getTexture:{type:`accessor`,value:0}};constructor(e){super({box:e}),this.box=e}initializeState(){this.getAttributeManager().add({textures:{size:1,accessor:`getTexture`}})}getShaders({box:e}){return{inject:{"vs:#decl":`in float textures; out vec2 spot; flat out float pattern;`,"vs:#main-end":`spot = ${CL(e)}; pattern = textures;`,"fs:#decl":`in vec2 spot; flat in float pattern; ${wL}`,"fs:DECKGL_FILTER_COLOR":`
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
  color.rgb += dither();`}}}},eR=class extends wj{static extensionName=`Spill`;getShaders(){return{inject:{"fs:#decl":wL,"fs:DECKGL_FILTER_COLOR":`
  vec3 light = color.rgb * color.rgb * color.a;
  color = vec4(${sL(q.roadLight)} * (0.40 * light.r + 0.26 * light.g) + ${sL(q.townLight)} * 0.36 * light.b + dither(), 0.0);`}}}},tR={depthCompare:`always`,depthWriteEnabled:!1,blend:!0,blendColorOperation:`add`,blendAlphaOperation:`add`,blendColorSrcFactor:`one`,blendColorDstFactor:`one`,blendAlphaSrcFactor:`zero`,blendAlphaDstFactor:`one`},nR=class extends wj{static extensionName=`Fabric`;getShaders(){return{inject:{"vs:#decl":`out float far; out float thin; ${hL}`,"vs:DECKGL_FILTER_SIZE":`
  far = farness(geometry.worldPosition);
  float least = project_pixel_size(0.5) * max(far, 0.05); // half of one pixel
  thin = min(1.0, size.x / least);
  size *= max(1.0, least / size.x);`,"fs:#decl":`in float far; in float thin;`,"fs:DECKGL_FILTER_COLOR":`color.a *= (0.25 + 0.75 * thin) * (1.0 - smoothstep(1.1, 2.6, far));`}}}},rR=class extends wj{static extensionName=`Facade`;getShaders(){return{inject:{"vs:#decl":`out vec4 wall; flat out float wallSeed; out float far; ${hL}`,"vs:#main-end":`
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
  color.rgb = mix(color.rgb, ${sL(q.haze)}, 0.8 * smoothstep(1.2, 4.0, far));`}}}},iR=window.mapWorker??new Worker(new URL(new URL(`map-CzbfUz4y.js`,import.meta.url).href,``+import.meta.url),{type:`module`}),aR=[],oR=e=>{aR.push(e)},sR=new Map,cR=0,lR=(e,t)=>new Promise((n,r)=>{sR.set(++cR,{resolve:n,reject:r}),iR.postMessage({...t,ask:e,id:cR})}),uR={look:e=>iR.postMessage({view:e}),paint:e=>iR.postMessage({time:e}),legs:e=>lR(`legs`,{parts:e}),pick:(e,t,n)=>lR(`pick`,{road:e,point:t,small:n}),wave:(e,t)=>lR(`wave`,{order:e,via:t})},dR=new Promise((e,t)=>{iR.onmessage=({data:n})=>{if(n.city)e(n.city);else if(n.failed)t(Error(`The map did not load`));else if(n.id){let{resolve:e,reject:t}=sR.get(n.id);sR.delete(n.id),n.error?t(Error(n.error)):e(n.answer)}else oR(n)},iR.onerror=e=>t(Error(e.message))});iR.postMessage({hello:!0,phone:matchMedia(`(max-width: 760px), (max-height: 520px)`).matches}),K(`#33415f`),((e,t)=>{let n=Math.hypot(t[0]-e[0],t[1]-e[1])||1;return[(t[0]-e[0])/n,(t[1]-e[1])/n]})([0,0],[2,3]);var fR=aL(K(`#d8e2f4`),190),pR=1.5,mR=14.3,hR=14,gR=e=>t=>({length:t.length,startIndices:e===`getPosition`?void 0:t.startIndices,ids:t.ids,width:t.width,attributes:Object.fromEntries([[e,t.at,3],[`indices`,t.indices,1],[`getMetres`,t.metres,1],[`getTimestamps`,t.time,1],[`getElevation`,t.height,1],[`getTexture`,t.texture,1],[e===`getPath`?`getColor`:`getFillColor`,t.color,4]].filter(([,e])=>e).map(([e,t,n])=>[e,{value:t,size:n}]))}),_R={...Object.fromEntries([`roads`,`raised`,`glow`,`streets`,`kerbs`,`shores`,`verges`,`hedges`,`zebras`,`wave`].map(e=>[e,gR(`getPath`)])),...Object.fromEntries([`places`,`meadows`,`gardens`,`junctions`,`decks`,`footbridges`,`buildings`,`islands`].map(e=>[e,gR(`getPolygon`)])),...Object.fromEntries([`piers`,`poles`,`heads`,`lamps`].map(e=>[e,gR(`getPosition`)]))},vR=matchMedia(`(max-width: 760px), (max-height: 520px)`),yR=matchMedia(`(max-width: 760px) and (min-height: 521px)`),bR=0;function xR(){let e=e=>document.getElementById(e).getBoundingClientRect();return document.body.classList.contains(`bare`)?{side:0,top:0,bottom:0}:yR.matches?(document.body.classList.contains(`open`)||(bR=innerHeight-e(`panel`).top),{side:0,top:e(`tools`).bottom,bottom:bR}):{side:innerWidth>1080?350:vR.matches?330:310,top:vR.matches?e(`tools`).bottom:0,bottom:90}}var SR=class extends ET{constructor(e){super(e),this.ControllerState=class extends this.ControllerState{_getNewRotation([e,t],[n,r],i,a){return{pitch:Math.max(0,Math.min(75,i+(r-t)*.28)),bearing:a+(e-n)*.32}}}}},CR=class{city;look={route:null,routeProgress:1,others:[],closed:[],marks:[],wave:null,waveTime:0,waveLength:0,start:null,end:null,car:null,heat:!1,buildings:!0,pulse:0};view;onMove=()=>{};onTurn=()=>{};quiet=0;names=null;onNames=()=>{};onTrouble=()=>{};loaded=!1;blocks={};paint={};painted={};queue=new Map;light=null;asked=``;askedAt=0;slow=0;spared=0;deck;mapView;memo=new Map;shade;still=matchMedia(`(prefers-reduced-motion: reduce)`);dashes=[new wI({dash:!0})];clock=0;last=performance.now();changed=-1e4;dim=0;constructor(e,t,n){this.city=e,this.view={minZoom:10.5,maxZoom:18,maxPitch:75,...t},this.shade={sheet:[new TL(e.box)],texture:[new EL(e.box)],spill:[new eR],fabric:[new nR],steady:[new vL],halo:[new _L],surface:[new gL],facade:[new rR]},function(){let e=e=>`rgb(${e.slice(0,3).map(Math.round).join(` `)})`,t=cL.map(([,t],n)=>`${e(t)} ${100*n/cL.length}% ${100*(n+1)/cL.length}%`);document.documentElement.style.setProperty(`--ramp`,t.join(`, `)),document.documentElement.style.setProperty(`--closed`,e(q.closed))}(),this.deck=new _D({parent:document.getElementById(`map`),deviceProps:{type:`webgl`},useDevicePixels:Math.min(devicePixelRatio,2),views:this.framed(!1),viewState:this.view,controller:{type:SR,doubleClickZoom:!1,touchZoom:!1,touchRotate:!1},effects:[new uC({ambient:new T9({color:[215,222,255],intensity:1.3}),moon:new rS({color:[200,212,255],intensity:1.3,direction:[-2,-3,-2.2]})})],pickingRadius:9,onViewStateChange:({viewState:e,interactionState:t})=>{this.view=e,this.deck.setProps({viewState:this.view}),t.isRotating&&this.onTurn()},onAfterRender:()=>this.onMove(),onClick:e=>performance.now()>this.quiet&&n(e,this.blocks[e.layer?.id??``]?.ids?.[e.index]??null),getCursor:({isDragging:e,isHovering:t})=>e?`grabbing`:t?`pointer`:`grab`}),function(e){oR=e;for(let t of aR)e(t)}(e=>this.hear(e))}hear({blocks:e,paint:t,light:n,labels:r,idle:i,trouble:a}){for(let[n,r]of Object.entries(e??{}))this.queue.delete(n),this.queue.set(n,{block:r,paint:t?.[n]});if(t&&!e){this.changed=performance.now();for(let[e,n]of Object.entries(t)){let t=this.queue.get(e);t?t.paint=n:this.color(e,n)}}n&&(this.light=n),r&&(this.names=r,this.onNames()),i!==void 0&&(this.loaded=i),a&&this.onTrouble()}framed(e){let{side:t,top:n,bottom:r}=xR();return this.mapView=new eE({repeat:!1,padding:{[e?`right`:`left`]:t,top:n,bottom:r}})}frame(e){this.deck.setProps({views:this.framed(e)})}get viewport(){return this.deck.getViewports()[0]}fly(e,t=900){this.view={...this.view,...e,...t?{transitionDuration:t,transitionInterpolator:new eM}:{transitionDuration:0}},this.deck.setProps({viewState:this.view})}ground([e,t]){let n=this.viewport;return n.unproject([e,Math.max(t,n.height*.25)]).slice(0,2)}pose(e,t,n){let r={...this.view,...e,transitionDuration:0},{width:i,height:a}=this.viewport;if(r.zoom=Math.max(r.minZoom,Math.min(r.maxZoom,r.zoom)),r.pitch=Math.max(0,Math.min(r.maxPitch,r.pitch)),t&&n){let e=this.mapView.makeViewport({width:i,height:a,viewState:r});Object.assign(r,e.panByPosition(t,[n[0],Math.max(n[1],a*.25)]))}this.view=r,this.deck.setProps({viewState:r}),this.onTurn()}once(e,t,n){let r=this.memo.get(e);if(r&&r.key===t)return r.value;let i=n();return this.memo.set(e,{key:t,value:i}),i}color(e,t){this.paint[e]=t,this.painted[e]=(this.painted[e]??0)+1}take(){let e=0;for(let[t,{block:n,paint:r}]of this.queue){if((e+=n?.at.length??0)>6e3&&e>(n?.at.length??0))return;this.queue.delete(t),this.blocks[t]=n?_R[t](n):void 0,r&&this.color(t,r)}}get idle(){return this.loaded&&!this.queue.size}get started(){return!!this.blocks.roads?.length}ask(e){let t=this.viewport;if(!t||e-this.askedAt<120)return;let n=t.getBounds(),{longitude:r,latitude:i,zoom:a}=t,o=`${n}|${a}`;o!==this.asked&&(this.asked=o,this.askedAt=e,this.loaded=!1,uR.look({bounds:n,lon:r,lat:i,zoom:a,size:Math.max(t.width,t.height)*63400/2**a}))}spare(e){this.slow=document.hidden||!this.idle?0:e>.034?this.slow+1:Math.max(0,this.slow-.5),this.slow<45||this.spared===3||(this.slow=0,this.spared++,this.spared<3&&this.deck.setProps({useDevicePixels:Math.min(devicePixelRatio,this.spared===1?1.5:1)}))}draw(){let{look:e,blocks:t,paint:n,shade:r}=this,i=this.view.zoom,a=performance.now(),o=Math.min(.1,(a-this.last)/1e3);this.last=a,this.ask(a),this.take(),this.spare(o);let s={depthCompare:`always`,depthWriteEnabled:!1},c={widthUnits:`meters`,capRounded:!0,jointRounded:!0,parameters:s},l=(e,t)=>Math.max(0,Math.min(1,(i-e)/(t-e))),u=1+.9*(1-l(12.3,mR));this.clock=(this.clock+o*13*2**(13-i))%4096;let d=e.heat||this.still.matches||this.spared>2?0:Math.max(0,Math.min(1,(a-this.changed-350)/700)),f=e.wave?.4:e.route?.1:0;this.dim+=(f-this.dim)*Math.min(1,o*4);let p=(e,t)=>e.flatMap(e=>e.path.map(e=>[e[0],e[1],e[2]+t])).filter((e,t,n)=>!t||e[0]!==n[t-1][0]||e[1]!==n[t-1][1]),m=this.once(`route`,e.route,()=>{if(!e.route)return[];let t=p(e.route,pR);return[{path:t,timestamps:t.map((e,n)=>n/Math.max(1,t.length-1))}]}),h=this.once(`others`,e.others,()=>e.others.map(e=>({path:p(e,pR/2)}))),g=this.once(`beams`,`${e.start}|${e.end}`,()=>[...e.start?[{at:e.start,color:q.start}]:[],...e.end?[{at:e.end,color:q.end}]:[]]),_=this.once(`wave`,e.wave,()=>e.wave?_R.wave(e.wave):[]),v=1-.68*l(14.8,17.2),y=i>=mR,b={depthCompare:y?`less-equal`:`always`,depthWriteEnabled:!1},x={...c,parameters:b,widthScale:v,extensions:r.steady},S={...x,parameters:s,opacity:.3},C={extensions:r.halo,parameters:yL},w={trailLength:10,fadeTrail:!1,currentTime:e.routeProgress},{bounds:T,corners:E}=this.once(`paper`,this.city,()=>{let[e,t,n,r]=xL(this.city.box);return{bounds:[e,t,n,r],corners:[[[e,t],[n,t],[n,r],[e,r]]]}}),D=l(hR,14.6),O=l(14.8,16),ee={depthCompare:`less-equal`,depthWriteEnabled:!1},k=(e,n,r,i=!0)=>i&&t[n]?.length?new e({id:n,data:t[n],...r}):null,te={_normalize:!1},ne={_pathType:`open`,...c},re=e=>(t,{index:r,target:i})=>{let a=n[e]?.color;for(let e=0;e<4;e++)i[e]=a?.[4*r+e]??0;return i},ie=e=>(r,{index:i})=>t[e].width[i]*(n[e]?.level?.65+1.9*Math.sqrt(n[e].level[i]??0):1),ae=t=>{let n=this.painted[t];return{getColor:n,getFillColor:n,getRoad:n,getWidth:e.heat?n:0}},oe=(t,a,o=!0)=>k(G,t,{...ne,parameters:a,getWidth:ie(t),getColor:re(t),widthScale:u,pickable:!0,autoHighlight:!0,highlightColor:[255,255,255,110],extensions:r.surface,getRoad:(e,{index:r,target:i})=>{for(let e=0;e<3;e++)i[e]=n[t]?.road?.[3*r+e]??0;return i},clock:this.clock,zoom:i,streaks:d,dim:e.heat?0:this.dim,heat:+!!e.heat,updateTriggers:ae(t)},o),se=(e,t=1)=>k(sI,e,{...te,opacity:t,parameters:s,extensions:r.texture},t>0),ce=(e,t=1)=>k(G,e,{...ne,opacity:t,getWidth:3,widthMinPixels:.8,extensions:r.fabric},t>0),le=(e,t,n)=>k(wP,e,{getFillColor:t,extruded:!0,diskResolution:8,radius:1,radiusUnits:`meters`},n),ue=l(12.5,13),de=[new sI({id:`sheet`,data:E,getPolygon:e=>e,getFillColor:q.ground,extensions:r.sheet,parameters:s}),se(`places`),ce(`shores`),se(`meadows`,ue),ce(`verges`,ue),se(`gardens`,D),ce(`hedges`,D),this.light&&new TN({id:`light`,image:this.light,bounds:T,opacity:1-.55*l(12.5,14.5),extensions:r.spill,parameters:tR}),i<14&&new G({id:`borders`,data:this.city.borders,getPath:e=>e,getColor:q.border,getWidth:1,widthUnits:`pixels`,opacity:1-l(13.2,14),parameters:s}),k(G,`streets`,{...ne,getWidth:(e,{index:n})=>t.streets.width[n],getColor:q.lane,opacity:D*(.34-.06*l(15,17)),extensions:r.fabric,pickable:!0,autoHighlight:!0,highlightColor:[255,255,255,150]},D>0),k(G,`glow`,{...ne,updateTriggers:ae(`glow`),getColor:re(`glow`),getWidth:ie(`glow`),widthScale:u,widthMinPixels:9,extensions:r.halo,parameters:yL}),oe(`roads`,s),k(sI,`junctions`,{...te,getFillColor:re(`junctions`),opacity:O,updateTriggers:ae(`junctions`),parameters:s},y),k(G,`kerbs`,{...ne,capRounded:!1,getColor:q.kerb,getWidth:.6,widthMinPixels:.8,opacity:O},y),k(sI,`decks`,{...te,_full3d:!0},y),le(`piers`,q.pier,y),oe(`raised`,ee,y),k(G,`zebras`,{...ne,capRounded:!1,getColor:fR,getWidth:3,opacity:O,parameters:ee,extensions:this.dashes,getDashArray:[.17,.17],dashJustified:!0},i>15),k(sI,`islands`,{...te,extruded:!0,getElevation:.3,getFillColor:q.pier},i>15),k(sI,`footbridges`,{...te,_full3d:!0},i>15),le(`poles`,q.pier,i>15.5),le(`heads`,q.casing,i>15.5),k(dP,`lamps`,{getRadius:.2,radiusMinPixels:.9,billboard:!0,parameters:s},i>15.5),k(sI,`buildings`,{...te,extruded:!0,elevationScale:D,opacity:D,extensions:r.facade,material:{ambient:.55,diffuse:.6,shininess:24,specularColor:[40,50,80]}},e.buildings&&D>0),e.marks.length>0&&new G({id:`marks`,data:e.marks,getPath:e=>e.path,getColor:e=>e.color,getWidth:7,widthMinPixels:3,...x}),new iL({id:`wave-trace`,data:_,getColor:q.wave,getWidth:9,widthMinPixels:1.5,fadeTrail:!1,trailLength:1e6,currentTime:e.waveTime,...ne,...x}),new iL({id:`wave-glow`,data:_,getColor:aL(q.wave,230),getWidth:120,widthMinPixels:28,trailLength:Math.max(12,e.waveLength*.14),currentTime:e.waveTime,...ne,...C}),new iL({id:`wave-front`,data:_,getColor:q.waveFront,getWidth:20,widthMinPixels:3,trailLength:Math.max(12,e.waveLength*.09),currentTime:e.waveTime,...ne,...x}),y&&new G({id:`others-behind`,data:h,getPath:e=>e.path,getColor:aL(q.other,170),getWidth:12,widthMinPixels:3,...S}),new G({id:`others`,data:h,getPath:e=>e.path,getColor:aL(q.other,170),getWidth:12,widthMinPixels:3,...x}),new iL({id:`route-glow`,data:m,getPath:e=>e.path,getTimestamps:e=>e.timestamps,getColor:aL(q.glow,235),getWidth:130,widthMinPixels:36,...w,...c,widthScale:v,...C}),y&&new iL({id:`route-behind`,data:m,getPath:e=>e.path,getTimestamps:e=>e.timestamps,getColor:q.glow,getWidth:22,widthMinPixels:6,...w,...S}),new iL({id:`route`,data:m,getPath:e=>e.path,getTimestamps:e=>e.timestamps,getColor:q.glow,getWidth:22,widthMinPixels:6,...w,...x}),new iL({id:`route-core`,data:m,getPath:e=>e.path,getTimestamps:e=>e.timestamps,getColor:q.route,getWidth:9,widthMinPixels:2.5,...w,...x}),e.routeProgress>=1&&e.pulse>0&&new iL({id:`route-pulse`,data:m,getPath:e=>e.path,getTimestamps:e=>e.timestamps,getColor:[255,255,255],getWidth:26,widthMinPixels:6,trailLength:.12,currentTime:e.pulse,...x}),new G({id:`closed-glow`,data:e.closed,getPath:e=>e.path,getColor:aL(q.closed,230),getWidth:120,widthMinPixels:34,...c,widthScale:v,...C}),new G({id:`closed`,data:e.closed,getPath:e=>e.path,getColor:q.closed,getWidth:20,widthMinPixels:5,...x}),new G({id:`closed-bars`,data:e.closed,getPath:e=>e.path,getColor:q.route,getWidth:20,widthMinPixels:5,...c,capRounded:!1,parameters:b,widthScale:v,extensions:this.dashes,getDashArray:[.9,.9],dashJustified:!0}),new wP({id:`beams`,data:g,getPosition:e=>e.at,getFillColor:e=>aL(e.color,120),radius:9,diskResolution:24,getElevation:420,extruded:!0,material:!1,parameters:s}),new dP({id:`beam-feet`,data:g,getPosition:e=>e.at,getFillColor:e=>aL(e.color,70),getLineColor:e=>e.color,stroked:!0,getRadius:60,radiusScale:v,radiusMinPixels:9,lineWidthMinPixels:2,parameters:s}),e.car!==null&&new dP({id:`car`,data:[e.car,e.car],getPosition:e=>[e[0],e[1],e[2]+pR],getRadius:(e,{index:t})=>t?20:60,radiusScale:v,radiusMinPixels:7,getFillColor:(e,{index:t})=>t?[255,255,255]:aL(q.car,110),parameters:s})];this.deck.setProps({layers:de})}},wR=[14.6,13.6,12.4,11.3,14],TR=class{city;scene;box=document.getElementById(`labels`);labels=[];live=new Set;seen;constructor(e,t){this.city=e,this.scene=t,t.onMove=()=>this.place()}rebuild(e,t){this.box.replaceChildren(),this.live.clear(),this.labels=[];let n=(e,t,n,r=0,i=99,a)=>{e&&this.labels.push({text:e,kind:t,at:n,from:r,to:i,along:a,w:0,h:0})};e&&n(U(`from`),`end`,e),t&&n(U(`to`),`end b`,t);for(let e of this.city.districts)n(`${U(`district`)} ${W(e.number)}`,`district`,e.at,0,13);for(let e of this.city.landmarks)n(hM(e),`place`,[e.lon,e.lat],12);let{names:r}=this.scene;r?.rank.forEach((e,t)=>{let[i,a]=r.names[r.name[t]];(dM===`fa`||a)&&n(hM({fa:i,en:a}),e>3?`square`:`street`,[r.x[t]/1e6,r.y[t]/1e6],wR[e],99,e>3?void 0:[r.dx[t]/1e5,r.dy[t]/1e5])}),this.seen=null,this.place()}place(){let e=this.scene.viewport;if(!e||e===this.seen)return;this.seen=e;let{zoom:t}=this.scene.view,[n,r,i,a]=e.getBounds(),o=vR.matches?25:60,s=[];for(let c of this.labels){let l=c.kind.startsWith(`end`),[u,d]=c.at;if(t<c.from||t>c.to||!l&&(u<n||u>i||d<r||d>a))continue;let[f,p]=e.project([u,d,l?420:0]);if(f<-50||p<0||f>e.width+50||p>e.height+30||f!==f)continue;let m=0,h=0;if(c.along){let[t,n]=e.project([u+c.along[0]/50,d+c.along[1]/50,0]);if([m,h]=[(t-f)*50,(n-p)*50],Math.hypot(m,h)<18)continue}if(s.push({label:c,x:f,y:p,dx:m,dy:h}),s.length>=4*o)break}let c=s.filter(({label:e})=>!e.el);for(let{label:e}of c)e.el=document.createElement(`div`),e.el.className=`label ${e.kind}`,e.el.textContent=e.text,e.el.style.visibility=`hidden`,this.box.append(e.el);for(let{label:e}of c)[e.w,e.h]=[e.el.offsetWidth,e.el.offsetHeight];let l=[],u=new Set,d=new Map;for(let{label:e,x:t,y:n,dx:r,dy:i}of s){let a=e.kind.startsWith(`end`),{w:s,h:c,el:f}=e,p=Math.hypot(r,i);if(!a&&u.size>=o)break;if(e.along&&2*p<.9*s)continue;let m=d.get(e.text)??[];if(e.along&&m.some(([e,r])=>Math.hypot(e-t,r-n)<260))continue;let h=e.along?Math.atan2(i,r):0;Math.abs(h)>Math.PI/2&&(h-=Math.sign(h)*Math.PI);let g=a?n-c/2-6:n,_=[],v=e.along?Math.max(1,Math.round(s/c)):1;for(let n=0;n<v;n++){let r=s*((n+.5)/v-.5),i=t+r*Math.cos(h),a=g+r*Math.sin(h),o=e.along?c/2:s/2;_.push([i-o,a-c/2,i+o,a+c/2])}(a||!_.some(e=>l.some(t=>e[0]<t[2]+7&&e[2]+7>t[0]&&e[1]<t[3]+3&&e[3]+3>t[1])))&&(f.style.transform=`translate(${t-s/2}px, ${g-c/2}px)${h?` rotate(${h}rad)`:``}`,l.push(..._),d.set(e.text,[...m,[t,n]]),u.add(e))}for(let e of u)e.el.style.visibility&&(e.el.style.visibility=``);for(let e of new Set([...this.live,...c.map(e=>e.label)]))u.has(e)||(e.el.style.visibility=`hidden`);if(this.live=u,this.box.childElementCount>400)for(let e of this.labels)e.el&&!u.has(e)&&(e.el.remove(),e.el=void 0)}},ER=10,ez=([e,t])=>Math.hypot(e,t),tz=(e,t)=>[e[0]-t[0],e[1]-t[1]],nz=(e,t)=>[(e[0]+t[0])/2,(e[1]+t[1])/2],rz=(e,t)=>Math.atan2(t[1]-e[1],t[0]-e[0])*180/Math.PI,iz=e=>Math.sign(e)*Math.max(0,Math.abs(e)-ER),J=e=>document.getElementById(e);function Y(e,t={},...n){let r=document.createElement(e);for(let[e,n]of Object.entries(t))e.includes(`-`)?r.setAttribute(e,n):r[e]=n;return r.append(...n.filter(e=>e!==null&&e!==!1)),r}var az=await dR.catch(e=>{throw gM(dM),J(`starting`).remove(),eH(`failedMap`,!0),e}),oz=matchMedia(`(prefers-reduced-motion: reduce)`).matches,sz=matchMedia(`(pointer: coarse)`),cz=({lon:e,lat:t})=>[e,t],lz=[`dijkstra`,`bidirectional`,`astar`],X={source:null,target:null,goal:`time`,blend:{distance:.3,time:.8,fuel:.4,traffic:.5},start:28800,intensity:1,edits:{},tab:`route`,selected:0,price:Number(localStorage.getItem(`price`))||0,algorithm:lz.find(e=>e===localStorage.getItem(`algorithm`))??`dijkstra`},uz=null,dz=null,fz=X.algorithm,pz=null,mz=!1,hz=null,gz=null,_z=az.landmarks.find(e=>e.en===`Enqelab Square`),vz={pitch:52,bearing:-18},yz={longitude:_z.lon,latitude:_z.lat,zoom:vR.matches?15:15.4},Z=new CR(az,{...yz,...vz},(e,t)=>e.coordinate&&CV(e.x,e.y,e.coordinate,t)),{look:Q}=Z,bz=new TR(az,Z),xz=()=>X.source!==null&&X.target!==null,Sz=()=>({source:X.source.node,target:X.target.node,goal:X.goal,blend:X.blend,start:X.start,intensity:X.intensity,edits:X.edits,algorithm:X.algorithm});function Cz(e,t,n,r=0){let i=t=>(Math.min(...e.map(e=>e[t]))+Math.max(...e.map(e=>e[t])))/2,[a,o]=[innerWidth,innerHeight],s={longitude:i(0),latitude:i(1),zoom:15,pitch:t,bearing:n},c=xR(),l=vR.matches?40:60,u=vR.matches?30:80,d=Math.max(u,(a-c.side)/2-l),f=Math.max(u,(o-c.top-c.bottom)/2-l),p=()=>{let t=new yS({width:a,height:o,...s});return e.every(e=>[0,r].every(n=>{let[r,i]=t.project([...e,n]);return Math.abs(r-a/2)<=d&&Math.abs(i-o/2)<=f}))};for(;s.zoom>9&&!p();)s.zoom-=.1;return{...s,minZoom:Math.min(Z.view.minZoom??0,s.zoom)}}var wz=(e=900,t=!Z.view.pitch)=>Z.fly(Cz([cz(X.source),cz(X.target)],t?0:vz.pitch,t?0:vz.bearing,420),e),Tz=()=>{let{pitch:e=0,bearing:t=0}=Z.view;e&&!$&&(vz={pitch:e,bearing:t})},Ez=``;function eB(){let e=Math.round(Z.view.pitch??0),t=Math.round(((Z.view.bearing??0)%360+540)%360-180),n=`${e} ${t} ${!!$}`;if(n===Ez)return;Ez=n;let r=J(`bearing`);r.value=String(t),r.disabled=J(`north`).disabled=!!$,J(`north`).firstElementChild.style.rotate=`${-t}deg`,J(`pitch`).value=String(e),J(`degrees`).textContent=`${W(e)}°`,J(`tilt`).textContent=U(e?`flat`:`tilted`)}var tB=null,nB=null,rB=!1,$=null,iB=performance.now(),aB=iB;for(let e of[`pointerdown`,`pointermove`,`wheel`,`keydown`,`touchstart`])addEventListener(e,()=>{aB=performance.now()},{capture:!0,passive:!0});function oB(e){let t=Math.min(.5,(e-iB)/1e3);if(iB=e,tB){let t=Math.min(1,(e-tB.from)/tB.ms);if(Q.waveTime=t*tB.length,t===1){let{then:e}=tB;tB=null,e()}}if(nB!==null){let t=Math.min(1,(e-nB)/900);Q.routeProgress=1-(1-t)**3,t===1&&(nB=null)}Q.pulse=oz||$?0:e/2600%1*1.15,rB&&vB((X.start+t*3600*1.2)%86400),$&&function(e){let t=$;t.now=Math.min(t.now+e*t.rate,t.times.at(-1));let n=sV(t),{path:r}=t.legs[n],i=Math.min(1,(t.now-t.times[n])/Math.max(1e-6,t.times[n+1]-t.times[n])),a=Math.cos(r[0][1]*Math.PI/180),o=r.slice(1).map((e,t)=>Math.hypot((e[0]-r[t][0])*a,e[1]-r[t][1])),s=i*o.reduce((e,t)=>e+t,0),c=0;for(;c<o.length-1&&s>o[c];)s-=o[c++];let[l,u]=[r[c],r[c+1]],d=Math.min(1,s/(o[c]||1));if(Q.car=[l[0]+(u[0]-l[0])*d,l[1]+(u[1]-l[1])*d,l[2]+(u[2]-l[2])*d],cV||=performance.now()+950,performance.now()>cV){let t=(Math.atan2((u[0]-l[0])*a,u[1]-l[1])*180/Math.PI-(Z.view.bearing??0)+540)%360-180;Z.fly({longitude:Q.car[0],latitude:Q.car[1],bearing:(Z.view.bearing??0)+t*Math.min(1,e*1.6)},0)}if(vB(t.now%86400),uV(),t.now>=t.times.at(-1)&&!t.busy){let e=t.stops[n+1]===X.target.node;oV(),eH(e?`arrived`:`noRoute`,!e),bV(),TB(!1)}}(t),(e-aB<6e4||$||rB||tB||nB!==null)&&Z.draw(),document.querySelector(`.legend`).style.visibility=Q.heat?`hidden`:``,eB(),requestAnimationFrame(oB)}async function sB(e,t,n=!1){let r=yB,i=await uR.wave(e.order,e.via).catch(e=>(console.error(e),null));if(r!==yB)return;Q.wave=i,Q.waveLength=e.order.length,Q.route=null;let a=()=>{t(),n||setTimeout(()=>{tB||(Q.wave=null)},700)};oz||!i?(Q.waveTime=1e6,tB=null,a()):(Q.waveTime=0,tB={from:performance.now(),length:e.order.length*1.12+20,ms:Math.min(2800,Math.max(800,e.order.length*3)),then:a})}function cB(e,t){Q.route=e?.length?e:null,nB=t&&!oz?performance.now():null,Q.routeProgress=+(nB===null)}var lB=()=>Math.floor(X.start/900)%96,uB=e=>100/(1+(100/az.day[e]-1)*X.intensity**4);function dB(){Q.heat=!!gz,uR.paint({slot:lB(),intensity:X.intensity,edits:X.edits,heat:gz})}var fB=0;async function pB(){let e=++fB,t=e=>e>=az.main.edges,n=Object.entries(X.edits).map(([e,t])=>({id:+e,edit:t})),r=n.filter(e=>e.edit===`closed`),i=gz?[...gz].filter(([e])=>t(e)).map(([e,t])=>({id:e,color:fL(t)})):n.filter(e=>t(e.id)&&(e.edit===`heavy`||e.edit===`jam`)).map(({id:e,edit:t})=>({id:e,color:dL(t===`heavy`?33:12)})),a=await uR.legs([...r,...i].map(({id:e})=>[e,0,1]));e===fB&&(Q.closed=a.slice(0,r.length),Q.marks=i.map(({color:e},t)=>({color:e,path:a[r.length+t].path})))}function mB(e){(e||gz)&&(gz=e,dB(),pB().catch(hB))}var hB=e=>{e&&console.error(e),eH(`failedMap`,!0)};function gB(){let e=az.day.map((e,t)=>`${t+.5},${(40-(100-uB(t))*.62).toFixed(1)}`).join(` L`);J(`curve`).innerHTML=`<path d="M0,40 L${e} L96,40Z" fill="#ff6a5a55" stroke="#ff8a70" stroke-width="1" vector-effect="non-scaling-stroke"/>`}var _B=-1;function vB(e){X.start=e,J(`time`).value=String(Math.floor(e/60)),J(`clock`).textContent=mM(e);let t=Math.floor(e/900);t!==_B&&(_B=t,dB(),$||SB())}var yB=0,bB=!1,xB=0,SB=()=>{clearTimeout(xB),(xz()||X.tab===`critical`&&mz)&&(xB=window.setTimeout(()=>TB(!1),rB?0:60))},CB=({edges:e,cuts:t})=>e.map((e,n)=>[e,...t[n]??[0,1]]);async function wB(e,t){let n=new Set,r=[];for(let i=0;i<e.length&&i<150&&r.length<7;i+=25){let a=e.slice(i,i+25);for(let[e,i]of(await uR.legs(a.map(e=>[t(e),0,1]))).entries()){let t=i.fa||String(i.id);!n.has(t)&&r.length<7&&(n.add(t),r.push({leg:i,row:a[e]}))}}return r}async function TB(e){let t=++yB,n=X.tab;if(!xz()&&!(n===`critical`&&mz))uz=dz=pz=hz=null,mB(null),bB=!1,gV();else{oM||(bB=!0,gV());try{if(n===`compare`){let n=await lM(`compare`,Sz());if(t!==yB)return;dz=n,await tV(fz,e)}else if(n===`critical`){if(mz){let{share:e,estimate:n}=await lM(`importance`,{start:X.start,intensity:X.intensity,edits:X.edits}),r=e.map((e,t)=>({x:e,id:t})).sort((e,t)=>t.x-e.x),i=await wB(r,e=>e.id);if(t!==yB)return;hz={estimate:n,roads:i.filter(e=>e.leg.fa).map(({leg:e,row:t})=>({leg:e,share:t.x}))},mB(new Map(r.filter(e=>e.x>0).map(({id:e,x:t})=>[e,t/r[0].x])))}else{let{found:e,roads:n}=await lM(`critical`,Sz()),r=await wB(n.toSorted((e,t)=>(t.extra??1/0)-(e.extra??1/0)),e=>e.edge);if(t!==yB)return;pz={found:e,roads:r.map(({leg:e,row:t})=>({leg:e,extra:t.extra}))};let i=Math.max(1,...n.map(e=>e.extra??0));mB(new Map(n.map(e=>[e.edge,Math.max(.08,e.extra===null?1:e.extra/i)])))}}else{let n=await lM(`route`,Sz()),r=[...n.route?[n.route]:[],...n.alternatives??[]],i=await Promise.all(r.map(e=>uR.legs(CB(e))));if(t!==yB)return;r.forEach((e,t)=>{e.legs=i[t]}),uz=n,X.selected=0;let a=()=>{eV(0,e)};e?(Q.others=[],sB(uz,a)):(Q.wave=null,tB=null,a())}bB=!1,gV()}catch(e){console.error(e),t===yB&&(bB=!1,gV()),eH(`failedHere`,!0)}}}var EB=()=>uz?.route?[uz.route,...uz.alternatives??[]]:[];function eV(e,t){X.selected=e,cB(EB()[e]?.legs??null,t),Q.others=EB().filter((t,n)=>n!==e).map(e=>e.legs)}async function tV(e,t){fz=e;let n=yB,{edges:r,cuts:i,...a}=dz[e],o=r&&await uR.legs(CB({edges:r,cuts:i}));n===yB&&fz===e&&(Q.others=[],t?sB(a,()=>cB(o,!0),!0):cB(o,!1))}function nV(e=!0){return oV(),mB(null),Q.wave=null,Q.route=null,Q.others=[],tB=null,Q.start=X.source&&cz(X.source),Q.end=X.target&&cz(X.target),bz.rebuild(Q.start,Q.end),bV(),TB(e)}function rV(e,t){X.source=e,X.target=t,nV(),xz()&&wz()}function iV(){dB(),pB().catch(hB),$?lV():TB(!1),gV()}function aV(){_V(!1);let e=EB()[X.selected];e?.edges.length&&(rB=!1,Q.others=[],Q.wave=null,nB=tB=null,Q.routeProgress=1,$={legs:e.legs,parts:CB(e),times:e.times,stops:e.stops,now:e.times[0],rate:Math.max(12,e.time/40),busy:!1},Z.fly({zoom:15.4,pitch:60,longitude:Q.start[0],latitude:Q.start[1]}),bV(),gV())}function oV(){$&&($=null,Q.car=null,cV=0)}var sV=e=>{let t=0;for(;t<e.times.length-2&&e.times[t+1]<=e.now;)t++;return t},cV=0;async function lV(){let e=$;e.busy=!0;let t=sV(e),n=e.stops[t+1],r=(n,r,i,a)=>{e.parts=[...e.parts.slice(0,t+1),...n],e.legs=[...e.legs.slice(0,t+1),...r],e.times=[...e.times.slice(0,t+1),...i],e.stops=[...e.stops.slice(0,t+1),...a]};try{let i=n===X.target.node?null:await lM(`reroute`,{...Sz(),source:n,start:e.times[t+1],current:e.parts.slice(t+1)}),a=i?.route?await uR.legs(CB(i.route)):[];if($!==e||!i)return;i.found?(r(CB(i.route),a,i.route.times,i.route.stops),eH(i.switched?`rerouted`:`kept`)):(r([],[],[e.times[t+1]],[n]),eH(`noRoute`,!0)),Q.route=e.legs}catch(e){console.error(e),eH(`failedHere`,!0)}finally{e.busy=!1}}function uV(){let e=$,t=document.getElementById(`hud`);if(!e||!t)return;let n=sV(e),r=e.times.at(-1),i=e.legs.slice(n+1).reduce((e,t)=>e+t.len,0)+e.legs[n].len*(1-(e.now-e.times[n])/Math.max(1e-6,e.times[n+1]-e.times[n])),a=[mM(r),`${W((r-e.now)/60)} ${U(`min`)}`,`${W(i/1e3,1)} ${U(`km`)}`,pV(e.legs[n])];t.querySelectorAll(`strong`).forEach((e,t)=>{e.textContent=a[t]})}var dV=(e,t,n=``,r=null)=>Y(`div`,{},Y(`span`,{},U(e)),Y(`strong`,{},t,` `,Y(`em`,{},n)),r);function fV(e,t,n,r){if(t===void 0)return null;let i=Number((e-t).toFixed(n))===0;return Y(`em`,{className:i?``:e>t?`worse`:`better`},i?U(`unchanged`):`${fM(e-t,n)} ${U(r)}`)}var pV=e=>hM(e)||U(e.id<az.main.edges?`unnamed`:`unnamedStreet`);function mV(){let e=Object.entries(X.edits);return e.length>0&&Y(`div`,{className:`row`},Y(`small`,{},`${U(`edits`)}: ${W(e.length)}`),Y(`button`,{id:`clear`,onclick:()=>{X.edits={},iV()}},U(`clear`)))}var hV=()=>Y(`div`,{className:`invite`},Y(`p`,{},U(`choose`)),Y(`small`,{},U(sz.matches?`touchHint`:`angleHint`)));function gV(){let e=bB?[Y(`p`,{className:`invite`,role:`status`},U(`preparing`))]:X.tab===`route`?function(){if($)return[Y(`div`,{className:`stats`,id:`hud`},dV(`arrival`,``),dV(`left`,``),dV(`sDistance`,``),dV(`road`,``)),Y(`button`,{className:`stop`,onclick:()=>{nV(!1)}},U(`stop`)),mV()];if(!uz)return[hV(),mV()];let e=EB(),t=e[X.selected];if(!t)return[Y(`p`,{className:`warn`,role:`alert`},U(`noRoute`)),mV()];if(!t.edges.length)return[Y(`p`,{className:`warn`},U(`same`))];let n=uz.before;return[Y(`div`,{className:`stats`},dV(`sTime`,W(t.time/60,1),U(`min`),fV(t.time/60,n&&n.time/60,1,`min`)),dV(`sDistance`,W(t.distance/1e3,1),U(`km`),fV(t.distance/1e3,n&&n.distance/1e3,1,`km`)),dV(`sFuel`,W(t.fuel,2),U(`litre`),fV(t.fuel,n?.fuel,2,`litre`)),X.price?dV(`sCost`,W(t.fuel*X.price),U(`toman`)):dV(`sDelay`,W(t.delay/60,1),U(`min`))),n&&Y(`small`,{},U(`impact`)),mV(),Y(`div`,{className:`row`},Y(`button`,{className:`primary`,id:`drive`,onclick:aV},U(`drive`)),Y(`button`,{onclick:()=>TB(!0)},U(`replay`))),Y(`small`,{},`${U(uz.algorithm)}: ${W(uz.order.length)} ${U(`settled`)} · ${W(uz.ms,1)} ${U(`ms`)}`,uz.frozen&&Y(`br`),uz.frozen&&U(`frozen`)),e.length>1&&Y(`div`,{className:`runs`},...e.map((e,t)=>Y(`button`,{className:`card`,"aria-pressed":String(t===X.selected),onclick:()=>{eV(t,!0),gV()}},Y(`span`,{},t?`${U(`alternative`)} ${W(t)}`:U(`best`)),Y(`span`,{},`${W(e.time/60,1)} ${U(`min`)} · ${W(e.distance/1e3,1)} ${U(`km`)}`)))),function(e){let t=[];for(let n of e){let e=pV(n);t.at(-1)?.name===e?t.at(-1).metres+=n.len:t.push({name:e,metres:n.len})}return Y(`details`,{},Y(`summary`,{},U(`steps`)),Y(`ol`,{},...t.map(e=>Y(`li`,{},`${e.name} · ${e.metres<1e3?`${W(Math.round(e.metres/10)*10)} ${U(`metre`)}`:`${W(e.metres/1e3,1)} ${U(`km`)}`}`))))}(t.legs),Y(`label`,{className:`price`},U(`price`),Y(`input`,{type:`number`,min:0,value:X.price||``,onchange:e=>{X.price=Math.max(0,Number(e.target.value)),localStorage.setItem(`price`,String(X.price)),gV()}})),Y(`small`,{},U(`hint`))]}():X.tab===`compare`?function(){if(!dz)return[hV(),mV()];let e=Math.max(...Object.values(dz).map(e=>e.visited));return[Y(`p`,{className:`note`},U(`compareNote`)),dz.dijkstra.cost===null&&Y(`p`,{className:`warn`,role:`alert`},U(`noRoute`)),Y(`div`,{className:`runs`},...Object.entries(dz).map(([t,n])=>Y(`button`,{className:`run`,"aria-pressed":String(t===fz),onclick:()=>{_V(!1),tV(t,!0),gV()}},Y(`span`,{},Y(`b`,{},U(t)),`${W(n.visited)} / ${W(n.vertices)}`),Y(`div`,{className:`meter`},Y(`i`,{style:`width:${100*n.visited/e}%`})),Y(`small`,{},`${U(`runtime`)}: ${W(n.ms,2)} ${U(`ms`)}`)))),mV()]}():function(){let e=Y(`button`,{className:`whole-city`,"aria-pressed":String(mz),onclick:()=>{mz=!mz,TB(!1)}},U(`importance`)),t=(e,t)=>Y(`button`,{className:`card`,onclick:()=>{let[t,n]=e.path[e.path.length>>1];_V(!1),Z.fly({longitude:t,latitude:n,zoom:15})}},Y(`span`,{},pV(e)),Y(`span`,{},t));return mz?hz?[e,Y(`p`,{className:`note`},U(`importanceNote`),hz.estimate&&Y(`br`),hz.estimate&&U(`importanceGuess`)),Y(`div`,{className:`runs`},...hz.roads.map(({leg:e,share:n})=>t(e,pM(n,1))))]:[e]:pz?pz.found?[e,Y(`p`,{className:`note`},U(`criticalNote`)),Y(`div`,{className:`runs`},...pz.roads.map(({leg:e,extra:n})=>t(e,n===null?U(`noOther`):n<60?`${fM(n)} ${U(`sec`)}`:`${fM(n/60,1)} ${U(`min`)}`))),mV()]:[e,Y(`p`,{className:`warn`,role:`alert`},U(`noRoute`)),mV()]:[e,hV(),mV()]}();J(`content`).replaceChildren(...e.filter(e=>!!e)),J(`content`).dataset.tab=X.tab,uV()}function _V(e){document.body.classList.toggle(`open`,e),J(`more`).ariaExpanded=String(e),J(`more`).textContent=`${e?`▾`:`▴`} ${U(e?`less`:`more`)}`,e||(J(`panel`).scrollTop=0)}function vV(){let e=document.querySelector(`.level`);vR.matches?J(`options`).append(e):document.querySelector(`.legend`).before(e),Z.frame(dM===`fa`)}function yV(e){document.body.classList.toggle(`bare`,!e),J(`menu`).ariaExpanded=String(e),J(`menu`).textContent=`${e?`✕`:`☰`} ${U(e?`hideMenu`:`showMenu`)}`,Z.frame(dM===`fa`)}function bV(){yV(!document.body.classList.contains(`bare`)),_V(document.body.classList.contains(`open`));for(let[e,t]of[[`from`,X.source],[`to`,X.target]]){let n=az.landmarks.some(e=>e.node===t?.node);J(e).replaceChildren(Y(`option`,{value:``},U(`pick`)),t&&!n?Y(`option`,{value:String(t.node)},hM(t)||U(`picked`)):``,...az.districts.map(({number:e})=>Y(`optgroup`,{label:`${U(`district`)} ${W(e)}`},...az.landmarks.filter(t=>t.district===e).map(e=>Y(`option`,{value:String(e.node)},hM(e)))))),J(e).value=String(t?.node??``)}J(`goals`).replaceChildren(...[`time`,`distance`,`fuel`,`blend`].map(e=>Y(`button`,{"aria-pressed":String(e===X.goal),onclick:()=>{X.goal=e,nV()}},U(e)))),J(`algorithms`).replaceChildren(...lz.map(e=>Y(`button`,{"aria-pressed":String(e===X.algorithm),style:`padding: 3px 6px; font-size: 12.5px; white-space: nowrap`,onclick:()=>function(e){X.algorithm=fz=e,localStorage.setItem(`algorithm`,e),X.tab===`critical`?bV():nV()}(e)},U(e)))),J(`blend`).hidden=X.goal!==`blend`;let e={distance:`wDistance`,time:`wTime`,fuel:`wFuel`,traffic:`wTraffic`};J(`blend`).replaceChildren(...Object.keys(e).map(t=>Y(`label`,{},U(e[t]),Y(`input`,{type:`range`,min:0,max:1,step:.05,value:X.blend[t],oninput:e=>{X.blend[t]=Number(e.target.value),Object.values(X.blend).some(Boolean)||(X.blend[t]=.05),SB()}})))),J(`tabs`).replaceChildren(...[[`route`,`tabRoute`],[`compare`,`tabCompare`],[`critical`,`tabCritical`]].map(([e,t])=>Y(`button`,{"aria-selected":String(e===X.tab),onclick:()=>{X.tab=e,J(`content`).replaceChildren(),nV()}},U(t)))),J(`lang`).textContent=dM===`fa`?`English`:`فارسی`,Ez=``,eB(),J(`angle`).title=J(`turn`).title=U(sz.matches?`touchHint`:`angleHint`),J(`pitch`).ariaLabel=U(`angle`),J(`bearing`).ariaLabel=U(`turn`),J(`north`).title=J(`north`).ariaLabel=U(`north`),J(`play`).textContent=U(rB?`pause`:`play`),J(`level`).textContent=pM(X.intensity),J(`clock`).textContent=mM(X.start),J(`hours`).replaceChildren(...[0,6,12,18,24].map(e=>Y(`span`,{},W(e))))}function xV(e){let t=156543*Math.cos(e[1]*Math.PI/180)/2**(Z.view.zoom+1),n=null,r=Math.max(18,11*t);for(let t of Q.route??[]){let i=t.path.map(([t,n])=>[(t-e[0])*90300,(n-e[1])*111200]);for(let e=1;e<i.length;e++){let[a,o]=i[e-1],s=i[e][0]-a,c=i[e][1]-o,l=Math.max(0,Math.min(1,-(a*s+o*c)/(s*s+c*c||1))),u=Math.hypot(a+l*s,o+l*c);u<r&&(r=u,n=t.id)}}return n}var SV=0;async function CV(e,t,n,r){if(TV)return;cM();let i=++SV,a;try{a=await uR.pick(xV(n)??r,n,Z.view.zoom>14)}catch(e){hB(e);return}if(i!==SV)return;let{road:o,place:s}=a,c=Y(`input`,{type:`checkbox`,checked:!0}),l=e=>{for(let t of[o.id,c.checked?o.rev:null])t!==null&&(e?X.edits[t]=e:delete X.edits[t]);wV(),iV()},u=o&&X.edits[o.id],d=o?o.small?u===`closed`?0:uB(lB())/(u===`heavy`?3:u===`jam`?8:1):o.percent:0,f=J(`popover`);f.replaceChildren(...[Y(`header`,{},Y(`h2`,{},o?pV(o):hM(s)||U(`picked`)),Y(`button`,{"aria-label":U(`close`),title:U(`close`),onclick:wV},`✕`)),o&&Y(`small`,{},`${U(`speedNow`)}: ${W(d*o.free/100)} / ${W(o.free)} ${U(`kmh`)} · ${W(o.len)} ${U(`metre`)}`),o&&Y(`small`,{},o.small?U(`assumed`):o.survey?U(`surveyed`):o.drives?`${U(`measured`)}: ${W(o.drives)}`:U(`estimated`)),o&&Y(`div`,{className:`four`},...[[null,`normal`],[`heavy`,`heavy`],[`jam`,`jam`],[`closed`,`closed`]].map(([e,t])=>Y(`button`,{"aria-pressed":String((u??null)===e),onclick:()=>l(e)},U(t)))),o?.rev!=null&&Y(`label`,{},c,` `,U(`both`)),!$&&Y(`div`,{className:`row`},Y(`button`,{onclick:()=>{wV(),rV(s,X.target)}},U(`setFrom`)),Y(`button`,{onclick:()=>{wV(),rV(X.source,s)}},U(`setTo`)))].filter(e=>!!e)),f.hidden=!1,f.style.left=`${Math.max(10,Math.min(e+12,innerWidth-280))}px`,f.style.top=`${Math.max(10,Math.min(t+12,innerHeight-f.offsetHeight-10))}px`}var wV=()=>{SV++,J(`popover`).hidden=!0},TV=!1;document.addEventListener(`pointerdown`,e=>{let t=J(`popover`);t.contains(e.target)||(TV=!t.hidden,wV())},{capture:!0}),document.addEventListener(`wheel`,e=>{J(`popover`).contains(e.target)||wV()},{capture:!0,passive:!0});var EV=0;function eH(e,t=!1){let n=J(`toast`);n.textContent=U(e),n.className=`show${t?` warn`:``}`,clearTimeout(EV),EV=window.setTimeout(()=>{n.className=``},t?6e3:3e3)}var tH=e=>{let{value:t}=e.target,n=[...az.landmarks,X.source,X.target].find(e=>e&&String(e.node)===t)??null;return n&&Z.fly({longitude:n.lon,latitude:n.lat}),n};for(let e of[`from`,`to`])J(e).addEventListener(`pointerdown`,cM);J(`from`).onchange=e=>rV(tH(e),X.target),J(`to`).onchange=e=>rV(X.source,tH(e)),J(`more`).onclick=()=>_V(!document.body.classList.contains(`open`)),J(`menu`).onclick=()=>{wV(),yV(document.body.classList.contains(`bare`))},J(`swap`).onclick=()=>rV(X.target,X.source),J(`lang`).onclick=()=>{gM(dM===`fa`?`en`:`fa`),Z.frame(dM===`fa`),wV(),bV(),gV(),bz.rebuild(Q.start,Q.end)};var nH=e=>{Q.buildings=e,J(`city`).ariaPressed=String(e)};J(`tilt`).onclick=()=>{let e=!!Z.view.pitch;if($)Z.fly({pitch:e?0:60},0);else if(e){let[e,t,n,r]=az.box,{longitude:i,latitude:a,zoom:o}=Z.view;yz={longitude:i,latitude:a,zoom:o},Z.fly(Cz([[e,t],[e,r],[n,t],[n,r]],0,0))}else xz()?wz(900,!1):Z.fly({...yz,...vz});nH(!e)},J(`bearing`).oninput=e=>{Z.fly({bearing:+e.target.value},0),Tz()},J(`north`).onclick=()=>{vz.bearing=0,Z.fly({bearing:0},500)},J(`pitch`).oninput=e=>{let t=+e.target.value;!t!=!Z.view.pitch&&nH(t>0),Z.fly({pitch:t},0),Tz()},Z.onTurn=Tz,function(e,t){let n=t=>e.contains(t.target),r=()=>({zoom:t.view.zoom,pitch:t.view.pitch??0,bearing:t.view.bearing??0}),i={capture:!0,passive:!1},a=null,o=null,s=!1,c=e=>[...e.touches].slice(0,2).map(e=>[e.clientX,e.clientY]),l=(e,n)=>{a={...r(),a:e,b:n,ground:t.ground(nz(e,n))}},u=e=>{if(e.type===`touchstart`&&n(e)&&(s=!0),o=null,a=null,s&&e.touches.length>1){e.cancelable&&e.preventDefault();let[n,r]=c(e);l(n,r),t.quiet=1/0}else t.quiet===1/0&&(t.quiet=performance.now()+400);e.touches.length||(s=!1)};for(let e of[`touchstart`,`touchend`,`touchcancel`])document.addEventListener(e,u,i);document.addEventListener(`touchmove`,e=>{if(!s||(e.cancelable&&e.preventDefault(),!a||e.touches.length<2))return;let[n,r]=c(e),i=tz(n,a.a),u=tz(r,a.b),d=tz(nz(n,r),nz(a.a,a.b)),f=ez(tz(a.a,a.b)),p=Math.abs(ez(tz(n,r))-f);if(!o){let e=Math.max(ez(i),ez(u));if(e<6)return;if((o=i[0]*u[0]+i[1]*u[1]>.6*ez(i)*ez(u)&&Math.min(ez(i),ez(u))>.45*e&&p<.4*ez(d)?`tilt`:`pinch`)==`tilt`){l(n,r);return}}if(o===`tilt`&&p>32&&p>.6*ez(d)){o=`pinch`,l(n,r);return}if(o===`tilt`){t.pose({pitch:a.pitch-d[1]*.28,bearing:a.bearing+d[0]*.32});return}let m=(rz(n,r)-rz(a.a,a.b)+540)%360-180;t.pose({zoom:a.zoom+Math.log2(Math.max(1,ez(tz(n,r)))/Math.max(1,f)),bearing:a.bearing-iz(m)},a.ground,nz(n,r))},i);let d=!1,f=-1e4,p=null;document.addEventListener(`wheel`,e=>{if((e.ctrlKey||n(e))&&e.preventDefault(),!n(e))return;let i=[e.clientX,e.clientY];if(e.ctrlKey){e.stopPropagation();let n=e.deltaMode===1?16:1,r=-e.deltaY*n/50*Math.LOG2E*1.4;p||t.pose({zoom:t.view.zoom+Math.max(-.5,Math.min(.5,r))},t.ground(i),i);return}if(e.timeStamp-f>200?d=e.deltaMode===0&&!(e.deltaX===0&&(Math.abs(e.deltaY)>=100||e.wheelDelta%120==0)):e.deltaX&&e.deltaMode===0&&!e.shiftKey&&(d=!0),f=e.timeStamp,!d)return;e.stopPropagation();let{pitch:a,bearing:o}=r();t.pose({pitch:a+e.deltaY*.28*.6,bearing:o-e.deltaX*.32*.6})},i);let m=e=>{if(e.preventDefault(),s)return;let{type:i,scale:a,rotation:o,clientX:c,clientY:l}=e;if(i===`gesturestart`){let i=[c,l];p=n(e)?{...r(),at:i,ground:t.ground(i)}:null}else p&&t.pose({zoom:p.zoom+Math.log2(a)*1.4,bearing:p.bearing-iz(o)},p.ground,p.at);i===`gestureend`&&(p=null)};for(let e of[`gesturestart`,`gesturechange`,`gestureend`])document.addEventListener(e,m,i)}(J(`map`),Z),J(`city`).onclick=()=>nH(!Q.buildings),J(`play`).onclick=()=>{$||(rB=!rB,bV())},J(`time`).oninput=e=>{$||vB(e.target.value*60)},J(`intensity`).oninput=e=>{X.intensity=+e.target.value,J(`level`).textContent=pM(X.intensity)},J(`intensity`).onchange=()=>{gB(),dB(),$?lV():TB(!1)},addEventListener(`keydown`,e=>{e.key===`Escape`&&wV()}),J(`intensity`).value=`1`,gM(dM),bV(),vV(),addEventListener(`resize`,vV),J(`time`).value=String(X.start/60),gB(),Z.onNames=()=>bz.rebuild(Q.start,Q.end),Z.onTrouble=hB,nV(!1),navigator.serviceWorker?.register(`sw.js`).catch(console.error);var rH=0,iH=Z.view,aH=setInterval(()=>{rH=Z.idle&&Z.view===iH?rH+1:0,iH=Z.view,rH<10||(clearInterval(aH),cM())},250);requestAnimationFrame(oB);var oH=setInterval(async()=>{Z.started&&(clearInterval(oH),J(`starting`).remove(),await nt(()=>Promise.resolve({}),__vite__mapDeps([34]),import.meta.url),await Promise.all([`400`,`700`].map(e=>document.fonts.load(`${e} 14px Vazirmatn`,`آ`))),bz.rebuild(Q.start,Q.end))},30);Object.assign(window,{app:{state:X,scene:Z,city:az,map:uR}});