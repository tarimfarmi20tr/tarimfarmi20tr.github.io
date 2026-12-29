const CACHE = "modhub-v2";
const RESIM = "modhub-resim";
const FILES = ["./", "./index.html", "./icon-192.png", "./icon-512.png"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)));
  self.skipWaiting();
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== CACHE && x !== RESIM).map(x => caches.delete(x)))));
  self.clients.claim();
});
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  // Supabase resimleri bir kez indirilir, sonra telefondan gösterilir
  if (e.request.destination === "image" && e.request.url.includes("/storage/v1/object/public/")) {
    e.respondWith(caches.open(RESIM).then(async c => {
      const hit = await c.match(e.request.url);
      if (hit) return hit;
      try {
        const res = await fetch(e.request.url, { mode: "cors", credentials: "omit" });
        if (res.ok) c.put(e.request.url, res.clone()).catch(() => {});
        return res;
      } catch (_) { return fetch(e.request); }
    }));
    return;
  }
  e.respondWith(fetch(e.request).catch(() => caches.match(e.request)));
});
self.addEventListener("notificationclick", e => {
  e.notification.close();
  e.waitUntil(clients.matchAll({ type: "window" }).then(l => l.length ? l[0].focus() : clients.openWindow("./")));
});
