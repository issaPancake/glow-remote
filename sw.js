const cacheName='glow-remote-v1'
const home=self.registration.scope
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const cache=await caches.open(cacheName)
 await cache.add(home)
 await self.skipWaiting()
})()))
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()))
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||e.request.mode!=='navigate'||![home,home+'index.html'].includes(e.request.url.split('?')[0]))return
 e.respondWith((async()=>{
 const cache=await caches.open(cacheName)
 try{
 const response=await fetch(e.request,{cache:'no-cache'})
 if(response.ok){
 await cache.put(home,response.clone()).catch(()=>{})
 return response
 }
 return await cache.match(home)||response
 }catch(err){return await cache.match(home)||Response.error()}
 })())
})
