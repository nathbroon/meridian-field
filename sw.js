/* Meridian Field: the page comes from the network when there is one, so updates arrive at once;
   everything is kept for playing offline. Change VERSION whenever a file changes. */
const VERSION='meridian-b2f3a45b36';
const FILES=['./','manifest.webmanifest','apple-touch-icon.png','icons/icon-192.png','icons/icon-512.png',
'fonts/josefin-sans-latin-400-normal.woff2','fonts/josefin-sans-latin-600-normal.woff2','fonts/josefin-sans-latin-700-normal.woff2','fonts/limelight-latin-400-normal.woff2','fonts/yellowtail-latin-400-normal.woff2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('meridian-')&&n!==VERSION).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const q=e.request;if(q.method!=='GET'||new URL(q.url).origin!==location.origin)return;
  if(q.mode==='navigate'){
    e.respondWith((async()=>{const c=await caches.open(VERSION);
      try{const r=await fetch(q,{signal:AbortSignal.timeout(4000)});if(r.ok)c.put('./',r.clone());return r}
      catch(_){return(await c.match('./'))||Response.error()}})());
    return}
  e.respondWith(caches.match(q,{ignoreSearch:true}).then(r=>r||fetch(q)));
});
