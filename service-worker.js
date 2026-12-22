'use strict';
const CACHE='life-car-v1.0.4.2-shell';
const ASSETS=['./','./index.html','./styles-v1042.css','./app-v1042.js','./db-v103.js','./guides-v100.js','./manifest.webmanifest','./marker-bold.woff2','./icons/icon-192.png','./icons/icon-512.png','./icons/icon-maskable-512.png','./icons/apple-touch-icon.png'];
self.addEventListener('install',event=>{event.waitUntil((async()=>{const c=await caches.open(CACHE);await c.addAll(ASSETS)})())});
self.addEventListener('activate',event=>{event.waitUntil((async()=>{const keys=await caches.keys();await Promise.all(keys.filter(k=>k.startsWith('life-car-')&&k!==CACHE).map(k=>caches.delete(k)));await self.clients.claim()})())});
self.addEventListener('message',event=>{if(event.data?.type==='SKIP_WAITING')self.skipWaiting()});
self.addEventListener('fetch',event=>{const r=event.request;if(r.method!=='GET'||new URL(r.url).origin!==self.location.origin)return;if(r.mode==='navigate'){event.respondWith(fetch(r).then(x=>x.ok?x:Promise.reject(Error('offline'))).catch(async()=>await caches.match('./index.html')));return}event.respondWith(caches.match(r).then(x=>x||fetch(r)))});
