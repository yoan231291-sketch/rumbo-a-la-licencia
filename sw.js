// Primero la red, para recibir siempre lo más nuevo; si no hay internet, la copia guardada.
const C='rumbo-licencia';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(['./','estilos.css','senales.js','preguntas.js','app.js','icon.png'])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.method!='GET')return;
 e.respondWith(fetch(e.request).then(r=>{const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,k)).catch(()=>{}));return r}).catch(()=>caches.match(e.request).then(r=>r||(e.request.mode=='navigate'?caches.match('./'):Response.error()))))});
