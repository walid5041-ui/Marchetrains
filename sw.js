self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||new URL(q.url).origin!==location.origin)return;
const net=fetch(q).then(r=>{if(r.ok){const copy=r.clone();e.waitUntil(caches.open('marche').then(c=>c.put(q,copy)))}return r});
e.respondWith(caches.match(q,{ignoreSearch:true}).then(hit=>{if(hit){e.waitUntil(net.catch(()=>{}));return hit}return net}))});
