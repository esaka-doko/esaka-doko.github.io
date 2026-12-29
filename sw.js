// 電波がない時に、最後に開けた中身を出す。電波がある時は必ず新しい中身を取りに行く
const C='doko';const F=['./','map-s.webp','map.webp?3','icon.png?2'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>Promise.all(F.map(f=>c.add(f).catch(()=>{})))))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin)return;const page=r.mode==='navigate',key=page?new Request('./'):r;
  e.respondWith(fetch(r).then(a=>{if(a.ok&&(page?u.pathname===new URL('./',location).pathname||u.pathname.endsWith('/index.html'):true)){const b=a.clone();e.waitUntil(caches.open(C).then(c=>c.put(key,b)))}return a}).catch(()=>caches.match(key).then(a=>a||Response.error())))});
