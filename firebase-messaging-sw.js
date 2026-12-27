importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');
firebase.initializeApp({apiKey:"AIzaSyA0y972hSAcxmIhQSTWjR3-aMgQaHJtLJg",authDomain:"ansel-store.firebaseapp.com",projectId:"ansel-store",storageBucket:"ansel-store.firebasestorage.app",messagingSenderId:"776128234467",appId:"1:776128234467:web:47e7f0b8aea0d63f23d6d6"});
const messaging=firebase.messaging();
messaging.onBackgroundMessage(function(payload){const n=payload.notification||{};self.registration.showNotification(n.title||'Order baru Ansel Store',{body:n.body||'Ada order baru, cek panel admin.',icon:'./icon.png'});});
self.addEventListener('notificationclick',function(e){e.notification.close();e.waitUntil(clients.openWindow('./#admin'));});
