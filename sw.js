// Keeps a copy of the player itself so it opens without internet. Your videos never pass through here.
const C='kumot-10',F=['./','index.html','manifest.webmanifest','icon.svg','logo.svg','version-log.js','ui-local.css?f=Instrument+Serif','useful-indeed/footer.css','useful-indeed/badge.js','useful-indeed/logo.svg','fonts/instrument-serif-latin-400-italic.woff2','fonts/ibm-plex-mono-latin-400-normal.woff2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('kumot-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(C).then(k=>k.put(e.request,c)))}return r})
    .catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||(e.request.mode==='navigate'?caches.match('index.html'):Response.error()))));
});
