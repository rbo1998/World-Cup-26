self.addEventListener('push', event => {
  const data = event.data ? event.data.json() : {};
  event.waitUntil(self.registration.showNotification(data.title || 'WorldCup 26', {
    body: data.body || '', icon: '/icon.svg', badge: '/icon.svg', data: data.url || '/', tag: data.tag || 'wc26'
  }));
});
self.addEventListener('notificationclick', event => { event.notification.close(); event.waitUntil(clients.openWindow(event.notification.data || '/')); });
