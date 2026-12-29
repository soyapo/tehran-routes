/** Service worker of the website: keeps every file that was downloaded once, so a second visit needs only index.html.
 *  The names of folders and scripts contain a hash of their content, so a kept file is never outdated.
 *  scripts/build_pages.py fills in the names that belong to the current version. */
const CURRENT = ["data-b7e2441e", "python-f6c83af6", "assets/Arrow.dom-BrasgQXp.js", "assets/Arrow.dom-CAQH91vI.js", "assets/Vazirmatn-Variable-font-face-DsFp2GzP.css", "assets/Vazirmatn_wght_-BeciDpKm.woff2", "assets/accessor-queries-BdrpqLkY.js", "assets/append-arrow-column-Dc-IeCHS.js", "assets/arrow-converter-DHqBvW-T.js", "assets/arrow-stream-processor-BP2cmVBb.js", "assets/authentication-Cq8TugPi.js", "assets/bitmap-layer-mapping-mlygpP5e.js", "assets/buffer-BqM18cDE.js", "assets/catalog-query-source-BADkr5gp.js", "assets/columnar-predicate-JkrQH-Of.js", "assets/compiler-CFIrEm_Z.js", "assets/convert-arrow-schema-ChGF69Q-.js", "assets/create-mesh-CVfFxZJv.js", "assets/data-query-DAYrBxlH.js", "assets/debug-hooks-YlaJN_5q.js", "assets/deep-equal-B7rmLcjp.js", "assets/expressions-7zPOiU63.js", "assets/gpu-vector-CuFDtONq.js", "assets/image-bundled-BpzMgHet.js", "assets/image-bundled-OwlKowSf.js", "assets/index-C-EYJFMs.css", "assets/index-h6IeppiZ.js", "assets/loader-utils-DJbjLcvz.js", "assets/log-C8vikIAm.js", "assets/logical-table-query-BsHbhvph.js", "assets/map-sfnS4LDZ.js", "assets/parse-sql-select-CbBARmpX.js", "assets/parse-sql-statement-BZWZrGj1.js", "assets/preload-helper-DVGy2Y_0.js", "assets/python-DoHFJM7v.js", "assets/query-CoziQ81Q.js", "assets/query-CxlrYcIL.js", "assets/query-executor-CRnu1swu.js", "assets/query-iokL_-F7.js", "assets/query-progressive-BGg9Aaat.js", "assets/recordbatch-CS6IVRmK.js", "assets/resolve-query-source-CDfU7Oqi.js", "assets/rolldown-runtime-BLXQ4ufn.js", "assets/schema-Ck0wWxO2.js", "assets/spatial-reference-3xej312V.js", "assets/sql-parser-DtAr73yY.js", "assets/take-arrow-rows-B6t2635F.js", "assets/typed-array-brand-BVHiqMDD.js", "assets/utf8-utils-DUpVLmAx.js", "assets/vector-DrT2AJaM.js", "assets/vertex-format-decoder-qorkbXN-.js", "assets/webgl-device-D8G5MGBt.js"];
const kept = () => caches.open('tehran-routes');

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', event => event.waitUntil((async () => {
  const cache = await kept();
  for (const request of await cache.keys()) if (!CURRENT.some(name => request.url.includes(name))) await cache.delete(request);
  await self.clients.claim();
})()));

self.addEventListener('fetch', event => {
  const { request } = event;
  if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return;
  const load = async () => {
    const response = await fetch(request);
    if (response.ok) { const copy = response.clone(); event.waitUntil(kept().then(cache => cache.put(request, copy)).catch(() => {})); } // the disk may be full
    return response;
  };
  const old = () => caches.match(request, { ignoreVary: true });
  event.respondWith(request.mode === 'navigate' ? load().catch(async error => { const page = await old(); if (page) return page; throw error; }) : old().then(file => file ?? load()));
});
