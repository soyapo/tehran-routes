(function(){let e;async function t(e){let{VITE_PYTHON:t,VITE_DATA:n}={VITE_DATA:`data-62adaddd`,VITE_PYTHON:`python-f6c83af6`},r=`${e}${t}/`,i=`${e}${n}/`,{loadPyodide:a}=await import(
/* @vite-ignore */
`${r}pyodide.mjs`),[o,s]=await Promise.all([a({indexURL:r}),fetch(`${i}project.zip`).then(e=>{if(!e.ok)throw Error(`project.zip: ${e.status}`);return e.arrayBuffer()})]);return o.unpackArchive(s,`zip`),self.readMap=e=>{let t=new XMLHttpRequest;if(t.open(`GET`,i+e,!1),t.responseType=`arraybuffer`,t.send(),t.status!==200)throw Error(`${e}: ${t.status}`);return new Uint8Array(t.response)},o.runPython(`
import js
from core import graph
graph.read = lambda name: js.readMap(name).to_bytes()
from api.service import ask
ask`)}onmessage=async({data:n})=>{if(n.site)e=t(n.site),e.then(()=>postMessage({}),()=>{});else try{postMessage({id:n.id,answer:(await e)(n.name,n.body)})}catch(e){postMessage({id:n.id,error:String(e)})}}})();