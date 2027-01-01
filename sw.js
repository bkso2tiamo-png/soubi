// 一度読み込んだものを端末に置き、2回目からは通信なしでも開けるようにする
const C='soubi-0db897abaf',BIG=["engine.js", "pck0.txt", "pck1.txt", "wasm0.txt"];
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('message',()=>{});
const put=async(q,r)=>{try{await (await caches.open(C)).put(q,r)}catch(e){}};
// ページは新しいものを優先し、つながらないときだけ端末のものを使う
const page=async(q,ev)=>{try{const r=await fetch('./?t='+Date.now(),{cache:'no-store'});   // 毎回ちがうアドレスにして、古い控えを使わせない
 if(r.ok){ev.waitUntil(put('./',r.clone()));return r}throw 0}catch(e){return (await caches.match('./'))||Response.error()}};
const part=async(q,ev)=>{const c=await caches.match(q);if(c)return c;const r=await fetch(q);if(r.ok)ev.waitUntil(put(q,r.clone()));return r};
// 全部そろってから、古い版を片づける
const tidy=async()=>{const c=await caches.open(C);for(const f of BIG)if(!await c.match(f+'?v=0db897abaf'))return;for(const k of await caches.keys())if(k.startsWith('soubi-')&&k!==C)await caches.delete(k)};
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname.endsWith('version.txt'))return;
 e.respondWith(e.request.mode==='navigate'?page(e.request,e):part(e.request,e));if(e.request.mode==='navigate')e.waitUntil(tidy())});
