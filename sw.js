// iCharger service worker v3 — cacheia pagina/sprites/icones; .wav passa direto pra rede.
var CACHE = "icharger-v3";
var CORE = [
  "./",
  "./index.html",
  "./manifest-v5.webmanifest",
  "./assets/icon512-v5.png",
  "./assets/apple-touch-icon-180-v5.png",
  "./assets/apple-touch-icon-167-v5.png",
  "./assets/apple-touch-icon-152-v5.png",
  "./assets/apple-touch-icon-120-v5.png",
  "./assets/leather.webp",
  "./assets/hottrix-logo.png"
];
for (var i = 1; i <= 17; i++) {
  CORE.push("./assets/battery-" + (i < 10 ? "0" + i : i) + ".png");
}

self.addEventListener("install", function (e) {
  e.waitUntil(
    caches.open(CACHE).then(function (c) { return c.addAll(CORE); })
      .then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (k) {
        return k === CACHE ? null : caches.delete(k);
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener("fetch", function (e) {
  var url = new URL(e.request.url);
  if (url.pathname.endsWith(".wav")) return; // som sempre da rede, nunca quebra por cache
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then(function (hit) {
      return hit || fetch(e.request);
    })
  );
});
