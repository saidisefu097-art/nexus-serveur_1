self.addEventListener('push', e => { let d = {}; try { d = e.data.json(); } catch (err) {} const t = d.title || 'NEXUS VORTEX DEV'; const b = d.body || 'Rappel'; e.waitUntil(self.registration.showNotification(t, { body: b, vibrate: [200, 100, 200] })); });
self.addEventListener('notificationclick', e => { e.notification.close(); e.waitUntil(clients.openWindow('/')); });
