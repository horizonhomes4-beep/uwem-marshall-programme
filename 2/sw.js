const V="programme-v2",FONT="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500&family=EB+Garamond:ital,wght@0,400;0,500;1,400&family=Jost:wght@400;500&family=Pinyon+Script&display=swap",FILES=['./', 'index.html', 'theme.css', 'theme.js', 'shared.js', 'offline.js', 'flowers.svg', 'uwem-portrait.webp', 'uwem-background.webp', 'favicon.png', 'apple-touch-icon.png', 'https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js', 'https://www.gstatic.com/firebasejs/10.12.2/firebase-auth-compat.js', 'https://www.gstatic.com/firebasejs/10.12.2/firebase-database-compat.js'];
self.addEventListener("install",e=>e.waitUntil((async()=>{const c=await caches.open(V);await c.addAll([...new Set(FILES)]);
try{const r=await fetch(FONT),css=await r.clone().text();await c.put(FONT,r);await c.addAll([...css.matchAll(/url\((https:[^)]+)\)/g)].map(m=>m[1]))}catch{}
self.skipWaiting()})()));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!=V).map(n=>caches.delete(n)))).then(()=>clients.claim())));
// Show the saved file at once, then refresh it in the background
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);
if(e.request.method!="GET"||u.pathname.endsWith("/a.html")||![location.host,"www.gstatic.com","fonts.googleapis.com","fonts.gstatic.com"].includes(u.host))return;
e.respondWith(caches.open(V).then(async c=>{const hit=await c.match(e.request,{ignoreVary:true});
const net=fetch(e.request).then(r=>{if(r.ok)c.put(e.request,r.clone());return r});
if(hit){e.waitUntil(net.catch(()=>{}));return hit}return net}))});
