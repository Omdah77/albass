'use strict';
const CACHE='albas-shell-spark-v11-1';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(['./','./index.html','./app.js','./state-browser.js','./firebase-config.js','./manifest.webmanifest','./icons/bus-192.png','./icons/bus-512.png'])).catch(()=>{}))});
self.addEventListener('activate',e=>e.waitUntil(Promise.all([self.clients.claim(),caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('albas-shell-')&&k!==CACHE).map(k=>caches.delete(k))))])));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==self.location.origin)return;let path=new URL(e.request.url).pathname;if(!e.request.mode.includes('navigate')&&!['/app.js','/state-browser.js','/firebase-config.js','/manifest.webmanifest','/icons/bus-192.png','/icons/bus-512.png'].includes(path))return;e.respondWith(fetch(e.request).then(r=>{if(r.ok){let x=r.clone();caches.open(CACHE).then(c=>c.put(e.request,x))}return r}).catch(()=>caches.match(e.request).then(r=>r||(e.request.mode==='navigate'?caches.match('./index.html'):new Response('Offline',{status:503})))))});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(async list=>{for(let client of list){if(new URL(client.url).origin===self.location.origin){await client.focus();return}}return self.clients.openWindow('./')}))});

// FCM data-only notifications: a single system notification per event.
try {
 importScripts('https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js','https://www.gstatic.com/firebasejs/10.14.1/firebase-messaging-compat.js','/firebase-config.js');
 firebase.initializeApp(self.FIREBASE_CONFIG);
 firebase.messaging().onBackgroundMessage(payload=>{const d=payload.data||{};if(!d.tag)return;return self.registration.showNotification(d.title||'الباص',{body:d.body||'افتح التطبيق للاطلاع على التفاصيل.',icon:'/icons/bus-192.png',badge:'/icons/bus-192.png',tag:'albas-'+d.tag,data:{url:'/'}});});
} catch(e) { console.warn('FCM worker initialization failed'); }
