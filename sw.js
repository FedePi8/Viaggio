const V='maya-v5';
const FILES=["./", "index.html", "style.css", "app.js", "data.js", "manifest.json", "leaflet.js", "alegreya-latin-700-italic.woff2", "alegreya-latin-700-normal.woff2", "alegreya-latin-800-normal.woff2", "alegreya-latin-900-normal.woff2", "apple-touch-icon.png", "favicon-32.png", "icon-192.png", "icon-512.png", "maskable-512.png", "source-sans-3-latin-400-normal.woff2", "source-sans-3-latin-600-normal.woff2", "source-sans-3-latin-700-normal.woff2"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>Promise.allSettled(FILES.map(f=>c.add(f)))).then(()=>self.skipWaiting()))});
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
