const cacheId='zw-jewels-4eed632fa589',files=["./","./index.html","m/cover.jpg","m/apple.png","m/booth.jpg","m/lookbook.pdf","m/ink.webp","m/inkplain.webp","m/koi.webp","m/charm.webp","m/pair.webp","m/plume.webp","m/plumeworn.webp","m/fold.webp","m/foldworn.webp","m/racer.webp","m/racerplain.webp","m/fin.webp","m/palace.webp","m/palaceplain.webp","m/flightend.webp","m/swallow.webp","m/t-fold.webp","m/t-plume.webp","m/t-swallow.webp","m/t-fin.webp","m/t-lyra.webp","m/scarlet.webp","m/crane.webp","m/couture.webp","m/marsh.webp","m/silk.webp","m/ear.webp","m/tide.webp","m/shell.webp","m/nova.webp","m/case.webp","m/orion.webp","m/unworn.webp","m/lyra.webp","m/lyraplain.webp","m/gate.webp","m/bamboo.webp","m/magnolia.webp","m/mountains.webp","m/fan.webp","m/clouds.webp","m/seal.webp","m/test.webp","m/salon.webp","m/verre.webp","m/glace.webp","m/jardin.webp","m/saphir.webp","m/setter.webp","m/draft.webp","m/paris.webp","m/jadefull.webp","m/bluefull.webp","m/t-scarlet.webp","m/t-tide.webp","m/t-orion.webp","m/t-verre.webp","m/t-test.webp","m/t-nova.webp","m/t-couture.webp","m/t-glace.webp","m/codepalace.png","m/codewuxia.png","m/codespeed.png","m/search.js","m/shape.js","m/site.png","m/star.png","m/garden.mp4","m/flight.mp4","m/tide.mp4","m/in-flight.jpg","m/a-garden-to-wear.jpg"];
const prefix='zw-jewels-',path=file=>new URL(file,self.registration.scope).href;
self.addEventListener('install',e=>e.waitUntil(self.skipWaiting()));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('message',e=>{
 const port=e.ports[0];if(!port)return
 e.waitUntil((async()=>{
 try{
 let existing=await caches.keys(),ok=existing.includes(cacheId)&&!!(await (await caches.open(cacheId)).match(path('./')))
 if(e.data==='save'&&!ok){
 const temp=await caches.open(cacheId);
 await temp.addAll(files.map(f=>new Request(path(f),{cache:'reload'})));
 await Promise.all(existing.filter(k=>k.startsWith(prefix)&&k!==cacheId).map(k=>caches.delete(k)));ok=true
 }
 port.postMessage(ok?'ok':'no')
 }catch{port.postMessage('error')}
 })())
});
self.addEventListener('fetch',e=>{
 const req=e.request;if(req.method!=='GET'||!req.url.startsWith(self.registration.scope))return;
 e.respondWith((async()=>{
 const names=(await caches.keys()).filter(k=>k.startsWith(prefix)).reverse();
 if(!names.length)return fetch(req);
 let r;
 for(let n of names){let c=await caches.open(n);r=await c.match(req,{ignoreSearch:true});if(r)break}
 if(!r)return fetch(req)
 if(req.mode==='navigate'){
 try{let n=await Promise.race([fetch(req),new Promise((_,bad)=>setTimeout(bad,2500))]);if(n.ok)return n}catch{}
 }
 let match=/^bytes=(\d*)-(\d*)$/i.exec(req.headers.get('Range')||'');
 if(!match)return r;
 let body=await r.arrayBuffer(),len=body.byteLength;
 let start=match[1]?Number(match[1]):Math.max(0,len-Number(match[2]));
 let end=match[2]&&match[1]?Math.min(len-1,Number(match[2])):len-1;
 if(start>=len||end<start)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+len}})
 return new Response(body.slice(start,end+1),{status:206,headers:{'Content-Type':r.headers.get('Content-Type')||'video/mp4','Content-Length':String(end-start+1),'Content-Range':`bytes ${start}-${end}/${len}`,'Accept-Ranges':'bytes'}})
 })())
})
