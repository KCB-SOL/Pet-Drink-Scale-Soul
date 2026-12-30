/* Pet Drink 2.5D: chơi khi mất mạng.
   Trang chính lấy mạng trước nên có mạng là luôn nhận bản mới; mạng chậm quá 4 giây hoặc mất mạng thì dùng bản đã cất.
   Nhạc và hình lấy bản đã cất trước. KHI RA BẢN MỚI: tăng VER.
   Chỉ dọn ô của chính game này, không đụng ô 'petdrink-…' của bản 1.x nếu hai bản nằm cạnh nhau. */
const VER='2.1.0-1', TEN='petdrink25-', C=TEN+VER;
const CAN=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-180.png'], THEM=['./nhac-lofi.mp3'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(CAN.map(u=>new Request(u,{cache:'reload'}))).then(()=>Promise.all(THEM.map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith(TEN)&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
const cat=(req,key)=>fetch(req).then(r=>{ if(r.ok){ const b=r.clone(); caches.open(C).then(c=>c.put(key,b)).catch(()=>{}) } return r });
/* bản 1.x cùng địa chỉ gốc xoá mọi bộ đệm lạ khi nó nâng cấp: có mạng thì cất lại những gì đang thiếu */
const bu=()=>caches.open(C).then(c=>Promise.all([...CAN,...THEM].map(u=>c.match(u).then(x=>x||c.add(new Request(u,{cache:'reload'})).catch(()=>{})))));
self.addEventListener('fetch',e=>{
  const req=e.request, u=new URL(req.url); if(req.method!=='GET'||u.origin!==location.origin) return;
  const goc=new URL('./',self.location).pathname;
  if(req.mode==='navigate'||u.pathname===goc||u.pathname===goc+'index.html'){
    const cu=()=>caches.open(C).then(c=>c.match('./index.html')), mang=cat(req,'./index.html');
    e.respondWith(Promise.race([mang,new Promise(r=>setTimeout(r,4000))]).then(r=>r||cu().then(x=>x||mang)).catch(()=>cu())); e.waitUntil(mang.then(bu).catch(()=>{})); return;
  }
  e.respondWith(caches.open(C).then(c=>c.match(req,{ignoreSearch:true})).then(r=>r||cat(req,u.pathname)));
});
