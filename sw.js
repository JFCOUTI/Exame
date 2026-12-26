// Guarda o app no aparelho para abrir sem internet. A novidade aparece na abertura seguinte.
const C='exame-v1';
const F=['./','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('exame-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin)return;
  const k=u.origin+u.pathname.replace(/index\.html$/,'');
  const rede=()=>fetch(k,{cache:'no-cache'});
  e.respondWith(caches.open(C).then(async c=>{
    const g=await c.match(k);
    if(!g)return fetch(e.request);
    e.waitUntil(rede().then(r=>r.ok&&!r.redirected?c.put(k,r):undefined).catch(()=>{}));
    return g;
  }));
});
