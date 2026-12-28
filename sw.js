/* Service worker retired on purpose.
 * This stub unregisters any previously installed worker
 * (the old one never worked: HOSTNAME_WHITELIST was undefined)
 * and clears the caches it may have created. */
self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.map((key) => caches.delete(key))))
      .then(() => self.registration.unregister())
      .then(() => self.clients.claim())
  );
});
