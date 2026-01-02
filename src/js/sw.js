const CACHE_NAME = "story-app-cache-v1";
const urlsToCache = [
  "/index.html",
  "/app.bundle.js",
  "/images/icons/icon-x192.png",
  "/images/icons/icon-x512.png",
  "/",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      Promise.allSettled(
        urlsToCache.map((url) =>
          cache.add(url).catch((err) => {
            console.warn("Failed to cache", url, err);
          })
        )
      )
    )
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", (event) => {
  event.respondWith(
    fetch(event.request)
      .then((res) => {
        const resClone = res.clone();
        caches
          .open(CACHE_NAME)
          .then((cache) => cache.put(event.request, resClone));
        return res;
      })
      .catch(() => caches.match(event.request))
  );
});

self.addEventListener("push", (event) => {
  let data = {};
  if (event.data) {
    try {
      data = event.data.json();
    } catch (err) {
      data = {
        title: "Notifikasi Baru",
        options: {
          body: event.data.text(),
          url: "/#/stories",
        },
      };
    }
  }

  const title = data.title || "Notifikasi Baru";
  const options = {
    body: data.options?.body || "Pesan baru diterima!",
    icon: "/images/icons/icon-x192.png",
    badge: "/images/icons/icon-x192.png",
    data: { url: data.options?.url || "/#/stories" },
  };

  event.waitUntil(self.registration.showNotification(title, options));
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const clickAction = event.notification.data?.url || "/#/stories";
  event.waitUntil(
    clients.matchAll({ type: "window" }).then((clientList) => {
      for (const client of clientList) {
        if (client.url === clickAction && "focus" in client)
          return client.focus();
      }
      if (clients.openWindow) return clients.openWindow(clickAction);
    })
  );
});
