/* الواجهة تفتح بسرعة ولو النت ضعيف. البيانات دايم من الشيت، ما تنحفظ هنا */
const C='mateen-warehouse-v26';
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('mateen-warehouse-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);
 if(r.method!=='GET'||(u.origin!==location.origin&&!/^(cdn\.jsdelivr\.net|cdnjs\.cloudflare\.com)$/.test(u.hostname)))return;
 e.respondWith((u.origin===location.origin?fetch(u.href,{cache:'no-cache'}):fetch(r)).then(x=>{if(x.ok){const y=x.clone();caches.open(C).then(c=>c.put(r,y))}return x}).catch(()=>caches.match(r).then(x=>x||Promise.reject('offline'))))});
