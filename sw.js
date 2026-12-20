// Learn and Play — modo sin conexión para la parte de aprendizaje.
// Friends Stars queda fuera: tiene su propio service worker y su online.
const CACHE = "learn-and-play-v3.7.0";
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
  "./js/art.js",
  "./js/kenney-animals.js",
  "./creditos.html",
  "./assets/fluent/1st-place-medal.svg",
  "./assets/fluent/2nd-place-medal.svg",
  "./assets/fluent/automobile.svg",
  "./assets/fluent/backpack.svg",
  "./assets/fluent/balloon.svg",
  "./assets/fluent/banana.svg",
  "./assets/fluent/bear.svg",
  "./assets/fluent/bird.svg",
  "./assets/fluent/books.svg",
  "./assets/fluent/brain.svg",
  "./assets/fluent/bread.svg",
  "./assets/fluent/bridge-at-night.svg",
  "./assets/fluent/bubbles.svg",
  "./assets/fluent/bust-in-silhouette.svg",
  "./assets/fluent/busts-in-silhouette.svg",
  "./assets/fluent/candy.svg",
  "./assets/fluent/carrot.svg",
  "./assets/fluent/cat-face.svg",
  "./assets/fluent/check-mark-button.svg",
  "./assets/fluent/cheese-wedge.svg",
  "./assets/fluent/child.svg",
  "./assets/fluent/chipmunk.svg",
  "./assets/fluent/coin.svg",
  "./assets/fluent/compass.svg",
  "./assets/fluent/cricket.svg",
  "./assets/fluent/cross-mark.svg",
  "./assets/fluent/direct-hit.svg",
  "./assets/fluent/dog-face.svg",
  "./assets/fluent/droplet.svg",
  "./assets/fluent/duck.svg",
  "./assets/fluent/eagle.svg",
  "./assets/fluent/egg.svg",
  "./assets/fluent/elephant.svg",
  "./assets/fluent/fire.svg",
  "./assets/fluent/fish.svg",
  "./assets/fluent/flexed-biceps.svg",
  "./assets/fluent/fox.svg",
  "./assets/fluent/frog.svg",
  "./assets/fluent/glass-of-milk.svg",
  "./assets/fluent/globe-with-meridians.svg",
  "./assets/fluent/headphone.svg",
  "./assets/fluent/horse-face.svg",
  "./assets/fluent/house.svg",
  "./assets/fluent/input-latin-letters.svg",
  "./assets/fluent/input-numbers.svg",
  "./assets/fluent/joystick.svg",
  "./assets/fluent/lion.svg",
  "./assets/fluent/locked.svg",
  "./assets/fluent/mobile-phone.svg",
  "./assets/fluent/monkey-face.svg",
  "./assets/fluent/motorcycle.svg",
  "./assets/fluent/musical-note.svg",
  "./assets/fluent/octopus.svg",
  "./assets/fluent/open-book.svg",
  "./assets/fluent/owl.svg",
  "./assets/fluent/pencil.svg",
  "./assets/fluent/person-superhero.svg",
  "./assets/fluent/pizza.svg",
  "./assets/fluent/question-mark.svg",
  "./assets/fluent/rabbit-face.svg",
  "./assets/fluent/raccoon.svg",
  "./assets/fluent/rainbow.svg",
  "./assets/fluent/red-apple.svg",
  "./assets/fluent/red-heart.svg",
  "./assets/fluent/rocket.svg",
  "./assets/fluent/seedling.svg",
  "./assets/fluent/shortcake.svg",
  "./assets/fluent/soccer-ball.svg",
  "./assets/fluent/speaker-high-volume.svg",
  "./assets/fluent/sports-medal.svg",
  "./assets/fluent/star.svg",
  "./assets/fluent/stopwatch.svg",
  "./assets/fluent/strawberry.svg",
  "./assets/fluent/studio-microphone.svg",
  "./assets/fluent/tangerine.svg",
  "./assets/fluent/test-tube.svg",
  "./assets/fluent/trophy.svg",
  "./assets/fluent/turtle.svg",
  "./assets/fluent/video-game.svg",
  "./assets/fluent/watermelon.svg",
  "./assets/fluent/white-heart.svg",
  "./assets/fluent/wolf.svg",
  "./assets/fluent/world-map.svg",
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
