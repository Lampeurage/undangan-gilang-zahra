const CACHE='undangan-gz-v1';
const FILE=['./','./index.html','./manifest.json','./foto-cover.jpg','./foto-bunga.jpg'];
self.addEventListener('install',e=>{
  e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILE)).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(
    fetch(e.request).then(res=>{
      const salinan=res.clone();
      caches.open(CACHE).then(c=>c.put(e.request,salinan));
      return res;
    }).catch(()=>caches.match(e.request))
  );
});
