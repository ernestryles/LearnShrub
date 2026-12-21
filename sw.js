importScripts('version.js');
const CACHE='fm1-lessons-'+self.APP_VERSION;
const FILES=["./", "index.html", "style.css", "panel.js", "sfx.js", "version.js", "app.js", "u1.js", "u2.js", "u3.js", "u4.js", "u5.js", "u6.js", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png", "icons/apple-touch-icon.png", "fonts/figtree-latin-600-normal.woff2", "fonts/dm-mono-latin-500-normal.woff2", "fonts/figtree-latin-400-normal.woff2", "fonts/bricolage-grotesque-latin-500-normal.woff2", "fonts/figtree-latin-500-normal.woff2", "fonts/bricolage-grotesque-latin-700-normal.woff2", "fonts/dm-mono-latin-400-normal.woff2"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(caches.match(e.request).then(hit=>{
    const net=fetch(e.request).then(r=>{if(r&&r.ok&&new URL(e.request.url).origin===location.origin){const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c))}return r}).catch(()=>hit);
    return hit||net;
  }));
});
