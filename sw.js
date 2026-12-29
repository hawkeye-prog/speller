/* Keeps the board and its voice on the device, so it works without internet after the first visit. */
const VOICE='speller-voice-e54b44b41b',PAGE='speller-page';
const FILES=['language.bin','voice-00.mp3','voice-01.mp3','voice-02.mp3','voice-03.mp3','voice-04.mp3','voice-05.mp3','voice-06.mp3','voice-07.mp3','voice-08.mp3','voice-09.mp3','voice-10.mp3','voice-11.mp3','voice-12.mp3','voice-13.mp3','voice-14.mp3','voice-15.mp3','voice-16.mp3'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(PAGE).then(c=>c.addAll(['./','icon.png','manifest.webmanifest'])))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('speller-')&&n!==VOICE&&n!==PAGE).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
async function voice(name){ /* recordings: from the device first */
  const c=await caches.open(VOICE),hit=await c.match(name);if(hit)return hit;
  const r=await fetch(name);if(r.status===200)await c.put(name,r.clone());return r;
}
/* the page says when it has loaded everything; anything not yet saved is saved then */
self.addEventListener('message',e=>{if(e.data==='keep')e.waitUntil((async()=>{for(const f of FILES)try{await voice(f)}catch(x){}})())});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
  const name=u.pathname.split('/').pop();
  if(FILES.includes(name)){e.respondWith(voice(name));return}
  /* the page: newest when online, saved copy when not */
  const key=e.request.mode==='navigate'?'./':e.request;
  e.respondWith(fetch(e.request.mode==='navigate'?new Request(u.href,{cache:'no-cache'}):e.request).then(async r=>{if(r.ok){const k=r.clone();(await caches.open(PAGE)).put(key,k)}return r}).catch(()=>caches.match(key)));
});
