const V='maya-v4';
const FILES=['./','index.html','style.css','app.js','data.js','manifest.json','vendor/leaflet.js','vendor/leaflet.css','vendor/geo.js','vendor/images/marker-icon.png','vendor/images/layers.png','icons/maskable-512.png','icons/favicon-32.png','icons/icon-192.png','icons/icon-512.png','icons/apple-touch-icon.png','fonts/alegreya-latin-700-normal.woff2','fonts/alegreya-latin-800-normal.woff2','fonts/alegreya-latin-900-normal.woff2','fonts/alegreya-latin-700-italic.woff2','fonts/source-sans-3-latin-400-normal.woff2','fonts/source-sans-3-latin-600-normal.woff2','fonts/source-sans-3-latin-700-normal.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V&&x!=='maya-tiles').map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const u=new URL(e.request.url);
  if(u.hostname==='tile.openstreetmap.org'){
    e.respondWith(caches.open('maya-tiles').then(c=>c.match(e.request).then(r=>r||fetch(e.request).then(n=>{c.put(e.request,n.clone());c.keys().then(k=>{if(k.length>900)c.delete(k[0])});return n}).catch(()=>new Response('',{status:504})))));
    return;
  }
  if(u.origin!==location.origin)return;
  e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(V).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match('index.html'))));
});
