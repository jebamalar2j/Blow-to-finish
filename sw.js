// Keeps the app working without internet. Raise the number after changing any file.
const CACHE='blow-race-1';
const FILES=['./','index.html','manifest.webmanifest','fonts/baloo-thambi-2-latin-wght-normal.woff2','fonts/baloo-thambi-2-tamil-wght-normal.woff2','icons/icon-192.png','icons/icon-512.png','icons/icon-maskable-512.png','icons/icon-180.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('blow-race-')&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method==='GET')e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)))});
