// Gemmer hele appen ved første besøg. En ny udgave får sit eget lager og tager over, når appen åbnes igen.
const CACHE = "elgui-" + "63086c1ecc21";
const FILES = ["assets/archivo-latin-ext-standard-normal-7khWdh9v.woff2","assets/archivo-latin-standard-normal-DY7AcnAa.woff2","assets/archivo-vietnamese-standard-normal-rJmnGBSt.woff2","assets/chord-finder.worker-Bjnn4Eh9.js","assets/index-BVE2R4Ha.css","assets/index-C3n3Vb3O.js","assets/stage-BVJWO3ER.js","assets/stems.worker-eDwkH2c7.js","capture-worklet.js","credits.txt","hand.glb","icon-180.png","icon-192.png","icon-512.png","icon.svg","./","manifest.webmanifest"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(FILES.map((f) => new Request(f, { cache: "reload" })))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys()
    .then((keys) => Promise.all(keys.filter((k) => k.startsWith("elgui-") && k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET" || !e.request.url.startsWith(self.registration.scope)) return;
  // Siden selv hentes frisk, når der er net, så en rettelse slår igennem med det samme.
  if (e.request.mode === "navigate") e.respondWith(fetch(e.request).catch(() => caches.match("./", { ignoreSearch: true })));
  else e.respondWith(caches.match(e.request).then((hit) => hit ?? fetch(e.request)));
});
