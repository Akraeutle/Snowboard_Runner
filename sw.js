// Network first so updates show up; saved copy when offline
self.addEventListener('install',e=>e.waitUntil(caches.open('powder').then(c=>c.addAll(['./','index.html']))));
self.addEventListener('fetch',e=>e.respondWith(
  fetch(e.request).then(r=>{
    if(r.ok){const copy=r.clone();caches.open('powder').then(c=>c.put(e.request,copy))}
    return r;
  }).catch(()=>caches.match(e.request))
));
