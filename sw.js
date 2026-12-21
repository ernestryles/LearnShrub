importScripts('version.js');
const CACHE='fm1-lessons-'+self.APP_VERSION;
const FILES=self.APP_FILES;
/* Network-first: online you always get the newest files (the browser's own HTTP cache is bypassed).
   The cache is only a fallback for offline use. */
self.addEventListener('install',e=>{
  e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',e=>{
  const req=e.request;
  if(req.method!=='GET'||new URL(req.url).origin!==location.origin)return;
  e.respondWith(
    fetch(req,{cache:'no-cache'}).then(r=>{
      if(r&&r.ok){const c=r.clone();caches.open(CACHE).then(x=>x.put(req,c))}
      return r;
    }).catch(()=>caches.match(req).then(h=>h||(req.mode==='navigate'?caches.match('index.html'):Response.error())))
  );
});
