/* Service worker: maakt ID Games installeerbaar en speelbaar bij slecht of geen wifi.
   Strategie "eerst netwerk": is er verbinding, dan krijg je altijd de nieuwste versie en
   wordt de opgeslagen kopie bijgewerkt. Zonder verbinding komt alles uit de opgeslagen kopie.
   Zo hoef je na een update niets te doen; verhoog CACHE alleen als je de lijst hieronder
   flink wijzigt. Alleen bestanden van deze site worden opgeslagen (Google Tag Manager niet). */
const CACHE = "id-games-v2";
const EDITIONS = ["classic", "spicy", "work", "goofy"];
const LANGS = ["", ".en", ".de", ".es", ".fr", ".it", ".pt"];
const JS = ["main", "game", "modes", "show", "settings", "music", "audio", "haptics", "assets", "consent", "agegate", "platform"];
const I18N = ["index", "nl", "en", "de", "es", "fr", "it", "pt"];

const PRECACHE = [
  "./",
  "index.html",
  "privacy.html",
  "manifest.json",
  "favicon.png",
  "assets/css/styles.css",
  ...[16, 32, 48, 192, 512].map((n) => `assets/images/logo-rond-${n}.png`),
  "assets/images/apple-touch-icon.png",
  ...JS.map((f) => `assets/js/${f}.js`),
  ...I18N.map((f) => `assets/js/i18n/${f}.js`),
  ...EDITIONS.flatMap((e) => LANGS.map((l) => `assets/data/id-games-${e}${l}.json`))
];

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    /* Los toevoegen: één ontbrekend bestand mag de rest niet tegenhouden */
    await Promise.all(PRECACHE.map((url) => cache.add(url).catch(() => {})));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) {
      if (key !== CACHE) await caches.delete(key);
    }
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET" || new URL(req.url).origin !== self.location.origin) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try {
      const res = await fetch(req, { cache: "no-cache" });
      if (res.ok) cache.put(req, res.clone());
      return res;
    } catch (err) {
      const hit = await cache.match(req, { ignoreSearch: true })
        || (req.mode === "navigate" ? await cache.match("index.html") : undefined);
      if (hit) return hit;
      throw err;
    }
  })());
});
