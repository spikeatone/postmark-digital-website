// This demo moved to https://shorelight.ai/jamaica/demo/. This worker replaces the old offline
// cache: it deletes the saved copy, unregisters itself, and reloads any open demo so the
// redirect page sends the visitor to shorelight.ai.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.map((k) => caches.delete(k)));
    await self.registration.unregister();
    const open = await self.clients.matchAll({ type: "window" });
    open.forEach((c) => c.navigate(c.url));
  })());
});
