// Learn and Play — modo sin conexión para la parte de aprendizaje.
// Friends Stars queda fuera: tiene su propio service worker y su online.
const CACHE = "learn-and-play-v3.6.4";
const CORE = [
  "./",
  "./index.html",
  "./css/styles.css",
  "./js/app.js",
  "./js/characters.js",
  "./js/progress.js",
  "./js/session.js",
  "./js/speech.js",
  "./js/stories.js",
  "./js/games/arcade.js",
  "./js/games/listen.js",
  "./js/games/memory.js",
  "./js/games/sentence.js",
  "./data/animals.json",
  "./data/colors.json",
  "./data/family.json",
  "./data/food.json",
  "./data/heroes.json",
  "./data/school.json",
  "./data/life.json",
  "./data/body.json",
  "./data/weather.json",
  "./data/house.json",
  "./data/transport.json",
  "./data/clothes.json",
  "./data/jobs.json",
  "./data/sports.json",
  "./data/nature.json",
  "./data/city.json",
  "./data/time.json",
  "./data/farm.json",
  "./data/space.json",
  "./data/feelings.json",
  "./data/music.json",
  "./data/sea.json",
  "./data/christmas.json",
  "./data/actions.json",
  "./data/opposites.json",
  "./js/subjects.js",
  "./js/fun.js",
  "./js/copa.js",
  "./vendor/phaser.min.js",
  "./manifest.json",
  "./icon.svg"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(CORE)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const url = new URL(event.request.url);
  if (event.request.method !== "GET" || url.origin !== self.location.origin) return;
  if (url.pathname.includes("/friends-stars/")) return;

  // Red primero para que las novedades lleguen al instante; caché como respaldo sin conexión.
  event.respondWith(
    fetch(event.request)
      .then((response) => {
        if (response.ok) {
          const copy = response.clone();
          caches.open(CACHE).then((cache) => cache.put(event.request, copy));
        }
        return response;
      })
      .catch(() => caches.match(event.request, { ignoreSearch: true })
        .then((cached) => cached || caches.match("./index.html")))
  );
});
