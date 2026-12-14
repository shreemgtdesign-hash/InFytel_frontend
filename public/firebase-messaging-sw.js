/* eslint-disable no-undef */
importScripts('https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.14.1/firebase-messaging-compat.js');

const firebaseConfig = {
  apiKey: 'AIzaSyBuirJehF2Wn4BI6oakYpbsdoatPAN4Fmw',
  authDomain: 'infytel-2846d.firebaseapp.com',
  projectId: 'infytel-2846d',
  storageBucket: 'infytel-2846d.firebasestorage.app',
  messagingSenderId: '915426919574',
  appId: '1:915426919574:web:a4c95bdd998e244a966eb7',
};

if (!firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
}

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  const title = payload?.notification?.title || payload?.data?.title || 'Infytel Notification';
  const body = payload?.notification?.body || payload?.data?.body || '';
  const options = {
    body,
    icon: '/logo.png',
    badge: '/logo.png',
    data: payload?.data || {},
  };
  return self.registration.showNotification(title, options);
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const targetUrl =
    event.notification?.data?.redirectUrl ||
    event.notification?.data?.actionUrl ||
    event.notification?.data?.url ||
    '/';
  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then((windowClients) => {
      for (const client of windowClients) {
        if ('focus' in client) {
          client.focus();
          if ('navigate' in client && targetUrl && targetUrl !== '/') {
            return client.navigate(targetUrl);
          }
          return client;
        }
      }
      if (clients.openWindow) {
        return clients.openWindow(targetUrl);
      }
      return undefined;
    })
  );
});
