// Service worker: guarda el juego para que funcione sin conexión.
const CACHE='learn-and-play-friends-stars-v10';
const FILES=['./','./index.html','./manifest.json','./icon.svg','./icon-512.png','./vendor/supabase.js','./characters.js?v=4','./voz/mueve.mp3','./voz/dispara.mp3','./voz/caja.mp3','./voz/super.mp3','./voz/fin.mp3','../js/padres.js','../js/premio.js','../js/progress.js','../css/Lilita.css'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)));self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('learn-and-play-friends-stars-')&&k!==CACHE).map(k=>caches.delete(k)))));self.clients.claim();});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const u=new URL(e.request.url);if(u.origin!==location.origin&&!/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))return;
  // la página del juego y lo que comparte con Learn and Play (js/): primero internet (para recibir mejoras al momento) y si no hay conexión, la copia guardada
  if(e.request.mode==='navigate'||/\/js\/[\w-]+\.js$/.test(u.pathname)){e.respondWith(fetch(e.request).then(r=>{if(r&&r.ok){const cp=r.clone();caches.open(CACHE).then(c=>c.put(e.request,cp));}return r;}).catch(()=>caches.match(e.request).then(h=>h||(e.request.mode==='navigate'?caches.match('./index.html'):Response.error()))));return;}
  e.respondWith(caches.match(e.request).then(hit=>{
    const net=fetch(e.request).then(r=>{if(r&&(r.ok||r.type==='opaque')){const cp=r.clone();caches.open(CACHE).then(c=>c.put(e.request,cp));}return r;}).catch(()=>hit);
    return hit||net;
  }));
});
