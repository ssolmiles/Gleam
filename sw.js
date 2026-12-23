// Gleam service worker: lets the app open offline and satisfies install requirements.
// Bump CACHE when you change the app shell, assets, or icons so tablets pick up the new files.
const CACHE = "Gleam-v30";
const SHELL = [
  "./",
  "./index.html",
  "./style.css",
  "./assets/lottie-light.min.js",
  "./assets/hourglass-loading-data.js",
  "./manifest.json",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png",
  "./icons/apple-touch-icon.png",
  "./icons/favicon-32.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL.map((u) => new Request(u, { cache: "reload" })))).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith("Gleam-") && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;

  // Pages: open the saved copy at once, then refresh it in the background for next time.
  if (req.mode === "navigate") {
    const update = fetch(req.url, { cache: "no-cache" }).then(async (res) => {
      if (res.ok && !res.redirected) {
        const c = await caches.open(CACHE);
        await c.put("./index.html", res.clone());
      }
      return res;
    });
    event.waitUntil(update.catch(() => {}));
    event.respondWith(caches.match("./index.html").then((hit) => hit || update));
    return;
  }

  // Everything else (icons, fonts): cache first, then network, and remember what we fetched.
  event.respondWith(
    caches.match(req).then(
      (hit) =>
        hit ||
        fetch(req).then((res) => {
          if (res && (res.status === 200 || res.type === "opaque")) {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put(req, copy));
          }
          return res;
        })
    ) 
  );
});

// Buttons on the timer notification: Pause / Resume / Start, and ✕ to remove it.
self.addEventListener("notificationclick", (event) => {
  const action = event.action;
  if (action === "close" || !action) event.notification.close();
  event.waitUntil((async () => {
    const [app] = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    if (!app) {
      if (action !== "close") await self.clients.openWindow(action ? "./?do=" + action : "./");
      return;
    }
    if (!action) return app.focus();
    const answered = await new Promise((done) => {
      const channel = new MessageChannel();
      channel.port1.onmessage = () => done(true);
      setTimeout(() => done(false), 1500);
      app.postMessage({ notif: action }, [channel.port2]);
    });
    // A sleeping app cannot answer: bring it forward so it wakes up and applies the button.
    if (!answered && action !== "close") await app.focus().catch(() => {});
  })());
});