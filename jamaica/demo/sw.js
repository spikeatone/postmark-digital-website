// Offline cache for the hand-over demo. Bump VERSION whenever a file changes.
const VERSION = "ypj-demo-5";
const FILES = [
  "./", "index.html", "manifest.webmanifest", "qr.svg", "icon-180.png", "icon-512.png",
  "fonts/Merriweather.ttf", "fonts/NunitoSans.ttf",
  "img/blue-mountains-trail.jpg",
  "img/kingston-music-yard.jpg",
  "img/terrace-restaurant.jpg",
  "img/blue-mountains-sunrise-hike.jpg",
  "img/cliff-jump.jpg",
  "img/coffee-veranda-rain.jpg",
  "img/corn-soup-stall.jpg",
  "img/craft-market.jpg",
  "img/devon-house.jpg",
  "img/firefly-view.jpg",
  "img/frenchmans-cove.jpg",
  "img/hammock.jpg",
  "img/jerk-pit.jpg",
  "img/negril-sunset.jpg",
  "img/port-antonio-rain.jpg",
  "img/port-antonio-sunrise.jpg",
  "img/reach-falls.jpg",
  "img/rio-grande-raft.jpg",
];
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});
// The page itself: network first, so an update shows the next time the demo opens with a
// connection. Falls back to the saved copy after 3 seconds or when offline. Everything else
// (images, fonts) is served from the saved copy.
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  if (e.request.mode === "navigate") {
    e.respondWith(
      new Promise((done) => {
        let settled = false;
        const saved = () => caches.match("index.html").then((hit) => hit || fetch(e.request));
        const t = setTimeout(() => { if (!settled) { settled = true; done(saved()); } }, 3000);
        fetch(e.request, { cache: "no-store" })
          .then((res) => {
            if (!res.ok) throw new Error("bad response");
            const copy = res.clone();
            caches.open(VERSION).then((c) => { c.put("index.html", copy.clone()); c.put("./", copy); });
            if (!settled) { settled = true; clearTimeout(t); done(res); }
          })
          .catch(() => { if (!settled) { settled = true; clearTimeout(t); done(saved()); } });
      })
    );
    return;
  }
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then((hit) => hit || fetch(e.request))
  );
});
