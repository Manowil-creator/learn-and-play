// Capa de arte v3.8.0: Fluent Emoji Flat (Microsoft, MIT) en assets/fluent/ para todo
// Learn and Play, más arte propio en assets/own/ para los conceptos que Fluent no tiene
// (espalda, rodilla, pijama, falda, jersey, familia, granero, capa, mesa, pupitre, arena,
// faro, damas, ajedrez, robot y días de la semana). Créditos y licencias: creditos.html
// Uso: icon('star') para interfaz (clave semántica), wordArt(word) para vocabulario
// (cada palabra de data/*.json lleva su campo art: slug Fluent u 'own:<slug>').
const ART = {
  // Interfaz / navegación / premios
  star: 'star', fire: 'fire', stopwatch: 'stopwatch', profile: 'bust-in-silhouette',
  family: 'own:family', busts: 'busts-in-silhouette', target: 'direct-hit', rocket: 'rocket',
  check: 'check-mark-button', rainbow: 'rainbow', lock: 'locked', coin: 'coin', trophy: 'trophy',
  mobile: 'mobile-phone', map: 'world-map', headphone: 'headphone', brain: 'brain', pencil: 'pencil',
  balloon: 'balloon', joystick: 'joystick', medal: 'sports-medal', book: 'open-book',
  letters: 'input-latin-letters', backpack: 'backpack', numbers: 'input-numbers', books: 'books',
  globe: 'globe-with-meridians', game: 'video-game', home: 'house', seedling: 'seedling',
  compass: 'compass', muscle: 'flexed-biceps', microphone: 'studio-microphone',
  speaker: 'own:altavoz', heart: 'red-heart', heartWhite: 'white-heart', cross: 'cross-mark',
  hero: 'person-superhero', gold: '1st-place-medal', silver: '2nd-place-medal',
  question: 'question-mark', child: 'child', printer: 'printer', trash: 'wastebasket',
  share: 'outbox-tray', export: 'outbox-tray', import: 'inbox-tray', repeat: 'repeat-button',
  flag: 'chequered-flag', buzon: 'open-mailbox-with-raised-flag', fuel: 'fuel-pump',
  // Pestañas, materias (lugares del valle) y talleres, dibujos propios (v4.2)
  hoy: 'own:hoy', aprender: 'own:aprender', jugar: 'own:jugar', yo: 'own:yo',
  ingles: 'own:ingles', mates: 'own:mates', lengua: 'own:lengua', natura: 'own:natura', sociales: 'own:sociales',
  fuente: 'own:fuente', moda: 'own:moda', paleta: 'artist-palette', mansion: 'own:mansion', taller: 'own:inventos',
  // Temas y materias
  lion: 'lion', pizza: 'pizza', school: 'school', sun: 'sun', train: 'train', shirt: 't-shirt',
  teacher: 'teacher', soccer: 'soccer-ball', tree: 'deciduous-tree', city: 'cityscape',
  calendar: 'calendar', cow: 'cow', happy: 'smiling-face-with-smiling-eyes', guitar: 'guitar',
  dolphin: 'dolphin', christmas: 'christmas-tree', run: 'person-running', opposites: 'left-right-arrow',
  // Juegos
  damas: 'own:damas', ajedrez: 'own:ajedrez', robot: 'own:robot', enigmas: 'own:enigmas', camara: 'own:camara', gear: 'gear', scale: 'balance-scale', plug: 'electric-plug', toolbox: 'toolbox', reloj: 'stopwatch', basket: 'basket', wheel: 'wheel', scroll: 'scroll', newspaper: 'newspaper', camera: 'camera', projector: 'film-projector', locomotive: 'locomotive', telephone: 'telephone', television: 'television', cableway: 'mountain-cableway', lollipop: 'lollipop', glasses: 'glasses', telescope: 'telescope', bici: 'bicycle', satelite: 'satellite', movil: 'mobile-phone', submarino: 'own:submarino', autogiro: 'own:autogiro', crane: 'own:crane', chip: 'own:chip', globo: 'own:globo', escudo: 'own:escudo', eyes: 'eyes', bed: 'bed', airplane: 'airplane', planet: 'ringed-planet', claqueta: 'clapper-board', rayo: 'high-voltage', silla: 'chair', barco: 'sailboat', duck: 'duck', ball: 'basketball', carrot: 'carrot', mouse: 'mouse-face', elephant: 'elephant', ovejita: 'ewe', frog: 'frog', bear: 'bear', pig: 'pig', pineapple: 'pineapple', llave: 'key', tienda: 'own:tienda', limonada: 'cup-with-straw', cake: 'shortcake', tulip: 'tulip', cloud: 'cloud',
  chico: 'boy', chica: 'girl', abuelo: 'old-man', farmer: 'farmer', pilot: 'pilot', singer: 'singer', firefighter: 'firefighter', cook: 'cook', rock: 'rock', pine: 'evergreen-tree', snowman: 'snowman', bulb: 'light-bulb',
  bridge: 'bridge-at-night', watermelon: 'watermelon', music: 'musical-note', candy: 'candy',
  tube: 'test-tube', moto: 'motorcycle', car: 'automobile', bubbles: 'bubbles', bomb: 'bomb',
  // Música y flauta (v4.65)
  musica: 'own:musica', flauta: 'flute', tambor: 'drum', oreja: 'ear', notas: 'musical-notes', palmas: 'clapping-hands', soplo: 'wind-face', trumpet: 'trumpet', violin: 'violin',
  // Historias y phonics
  fox: 'fox', cat: 'cat-face', dog: 'dog-face', rain: 'cloud-with-rain', doctor: 'health-worker',
  moon: 'crescent-moon', turtle: 'turtle', cheese: 'cheese-wedge', closedBook: 'closed-book',
  snow: 'snowflake', storm: 'cloud-with-lightning-and-rain', droplet: 'droplet', icecream: 'ice-cream',
  grandma: 'old-woman', police: 'police-officer', red: 'red-circle', blue: 'blue-circle',
  green: 'green-circle', bell: 'bell', gift: 'wrapped-gift', wave: 'water-wave',
  beach: 'beach-with-umbrella', party: 'party-popper', fish: 'fish', bird: 'bird', apple: 'red-apple',
  banana: 'banana', palette: 'artist-palette', plate: 'fork-and-knife-with-plate',
  handshake: 'handshake', chick: 'hatching-chick',
  // Rivales de la Copa Estrella
  raccoon: 'raccoon', owl: 'owl', cricket: 'cricket', octopus: 'octopus', chipmunk: 'chipmunk',
  rabbit: 'rabbit-face', wolf: 'wolf', eagle: 'eagle',
  // Temas de palabras de 5.º y 6.º (v4.12)
  luggage: 'luggage', laptop: 'laptop', ambulance: 'ambulance', volcano: 'volcano', cooking: 'cooking', castle: 'castle',
};

// Ruta local de un slug Fluent ('star') o propio ('own:family').
export const artPath = slug => String(slug).startsWith('own:')
  ? `assets/own/${String(slug).slice(4)}.svg`
  : `assets/fluent/${slug}.svg`;

export const hasArt = key => Object.prototype.hasOwnProperty.call(ART, key);
export const artSlug = key => ART[key] || null;
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// <img> local para una clave semántica. label vacío = decorativo (alt="").
// Sin clave conocida devuelve el texto tal cual: red de seguridad, los tests
// comprueban que ninguna clave usada en la UI cae aquí.
export function icon(key, cls = 'art-icon', label = '') {
  const slug = artSlug(key);
  if (!slug) return `<span class="${esc(cls)} art-emoji" aria-hidden="true">${esc(key)}</span>`;
  return `<img class="${esc(cls)}" src="${artPath(slug)}" alt="${esc(label)}" draggable="false">`;
}

// Dibujo de una palabra de vocabulario según su campo art (todas lo llevan).
export function wordArt(word, cls = 'art-icon') {
  if (!word?.art) return `<span class="${esc(cls)} art-emoji" aria-hidden="true">${esc(word?.emoji ?? '')}</span>`;
  return `<img class="${esc(cls)}" src="${artPath(word.art)}" alt="${esc(`${word.en} (${word.es})`)}" draggable="false">`;
}
