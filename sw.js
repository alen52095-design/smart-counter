const CACHE='smart-counter-pro-v22-20261201';
const ROOT=new URL('./',self.location.href);
const INDEX=new URL('index.html',ROOT).href;
const CORE=['index.html','manifest.json','icon.png'];
const OPTIONAL=['icon-192.png','icon-512.png'];
const ASSETS=new Set([...CORE,...OPTIONAL].map(x=>new URL(x,ROOT).href));
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(CACHE);
 await cache.addAll(CORE.map(x=>new Request(new URL(x,ROOT),{cache:'reload'})));
 await Promise.allSettled(OPTIONAL.map(x=>cache.add(new Request(new URL(x,ROOT),{cache:'reload'}))));
 await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 const keys=await caches.keys();await Promise.all(keys.filter(k=>k.startsWith('smart-counter-pro-')&&k!==CACHE).map(k=>caches.delete(k)));await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
 const req=event.request,u=new URL(req.url);if(req.method!=='GET'||u.origin!==ROOT.origin)return;
 const nav=req.mode==='navigate'&&(u.pathname===ROOT.pathname||u.pathname===new URL(INDEX).pathname);
 if(!nav&&!ASSETS.has(u.href))return;
 event.respondWith((async()=>{const cache=await caches.open(CACHE),key=nav?INDEX:u.href;
 try{const res=await fetch(req,{cache:'no-cache'});if(res.ok){try{await cache.put(key,res.clone());}catch(_){}return res;}const old=await cache.match(key);return old||res;}catch(_){return (await cache.match(key))||new Response('目前離線，請先連線載入 APP。',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}});}
 })());
});
