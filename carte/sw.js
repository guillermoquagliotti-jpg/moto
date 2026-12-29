/* Carte in compagnia: la pagina si prende sempre fresca dalla rete, con copia di riserva per giocare da soli senza internet */
const V='carte-v9',BASE=['./','altri.js?v=9','altri-vista.js?v=9','font/caprasimo.woff2','font/figtree.woff2','lib/mqtt.min.js','lib/qrcode.js','app.webmanifest','icone/icona-192.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(BASE)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('carte-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin)return;
 if(r.mode==='navigate')e.respondWith(fetch(r).then(x=>{if(x.ok){const y=x.clone();e.waitUntil(caches.open(V).then(c=>c.put('./',y)))}return x}).catch(()=>caches.open(V).then(c=>c.match('./'))));
 else e.respondWith(caches.open(V).then(c=>c.match(r)).then(x=>x||fetch(r)))});
