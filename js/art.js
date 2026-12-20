// Capa de arte del piloto v3.7.0: Fluent Emoji Flat (Microsoft, MIT) empaquetado en assets/fluent/.
// Uso: icon('star') para interfaz, icon(word.emoji) / wordArt(word) para vocabulario migrado.
// Lo no migrado cae al emoji del dispositivo, así extenderlo a los 25 temas es añadir entradas aquí
// y copiar el SVG correspondiente (y sumarlo a la precarga de sw.js). Créditos: creditos.html
const ART = {
  // Interfaz / Inicio / Copa (claves semánticas)
  star: 'star', fire: 'fire', stopwatch: 'stopwatch', profile: 'bust-in-silhouette',
  family: 'busts-in-silhouette', target: 'direct-hit', rocket: 'rocket', check: 'check-mark-button',
  rainbow: 'rainbow', lock: 'locked', coin: 'coin', trophy: 'trophy', mobile: 'mobile-phone',
  map: 'world-map', headphone: 'headphone', brain: 'brain', pencil: 'pencil', balloon: 'balloon',
  joystick: 'joystick', medal: 'sports-medal', book: 'open-book', letters: 'input-latin-letters',
  backpack: 'backpack', numbers: 'input-numbers', books: 'books', globe: 'globe-with-meridians',
  game: 'video-game', watermelon: 'watermelon', music: 'musical-note', candy: 'candy',
  tube: 'test-tube', soccer: 'soccer-ball', moto: 'motorcycle', car: 'automobile',
  bubbles: 'bubbles', home: 'house', seedling: 'seedling', compass: 'compass',
  muscle: 'flexed-biceps', microphone: 'studio-microphone', speaker: 'speaker-high-volume',
  heart: 'red-heart', heartWhite: 'white-heart', cross: 'cross-mark', bridge: 'bridge-at-night',
  hero: 'person-superhero', gold: '1st-place-medal', silver: '2nd-place-medal',
  question: 'question-mark', child: 'child',
  // Vocabulario migrado en el piloto: Animales y Comida (clave = emoji de data/*.json)
  '🐶': 'dog-face', '🐱': 'cat-face', '🐦': 'bird', '🐟': 'fish', '🐴': 'horse-face',
  '🐸': 'frog', '🐻': 'bear', '🦆': 'duck', '🦁': 'lion', '🐵': 'monkey-face',
  '🐘': 'elephant', '🐰': 'rabbit-face',
  '🍎': 'red-apple', '🍌': 'banana', '🍞': 'bread', '🧀': 'cheese-wedge', '🥚': 'egg',
  '🥛': 'glass-of-milk', '🍊': 'tangerine', '🍰': 'shortcake', '🍕': 'pizza',
  '🥕': 'carrot', '🍓': 'strawberry', '💧': 'droplet',
  // Rivales de la Copa Estrella
  '🦝': 'raccoon', '🦉': 'owl', '🦗': 'cricket', '🐙': 'octopus', '🐿': 'chipmunk',
  '🐢': 'turtle', '🦊': 'fox', '🐺': 'wolf', '🦅': 'eagle',
  // Camino de héroes (iconos de js/characters.js)
  '🌱': 'seedling', '🧭': 'compass', '💪': 'flexed-biceps', '🎤': 'studio-microphone', '🏆': 'trophy',
};

const norm = key => String(key ?? '').replace(/\uFE0F/g, '');
export const hasArt = key => Object.prototype.hasOwnProperty.call(ART, norm(key));
export const artSlug = key => ART[norm(key)] || null;
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// Devuelve un <img> local si hay arte migrado; si no, el emoji original como fallback.
// label vacío = decorativo (alt=""); con label, el dibujo lleva nombre accesible.
export function icon(key, cls = 'art-icon', label = '') {
  const slug = artSlug(key);
  if (!slug) return `<span class="${esc(cls)} art-emoji" aria-hidden="true">${esc(key)}</span>`;
  return `<img class="${esc(cls)}" src="assets/fluent/${slug}.svg" alt="${esc(label)}" draggable="false">`;
}

// Dibujo de una palabra de vocabulario: Fluent si el tema está migrado, emoji si no.
export function wordArt(word, cls = 'art-icon') {
  return icon(word?.emoji ?? '', cls, word ? `${word.en} (${word.es})` : '');
}
