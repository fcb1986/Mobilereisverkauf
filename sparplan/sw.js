const name='sparplan-27-v2'
const root=self.registration.scope
const assets=['./','pig.svg','sparplan-192.png','sparplan-512.png','manifest.json'].map(p=>new URL(p,root).href)
self.addEventListener('install',e=>e.waitUntil(caches.open(name).then(c=>c.addAll(assets)).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(Promise.all([self.clients.claim(),caches.delete('sparplan-27-v1')])))
self.addEventListener('fetch',e=>{
 const r=e.request
 if(r.method!=='GET'||!assets.includes(r.url))return
 e.respondWith(fetch(r).then(async response=>{
 if(response.ok&&!response.redirected&&response.type==='basic'){
 const copy=response.clone()
 try{await (await caches.open(name)).put(r,copy)}catch{}
 }
 return response
 }).catch(()=>caches.match(r)))
})
