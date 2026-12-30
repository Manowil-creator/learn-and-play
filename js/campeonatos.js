// Campeonatos: datos de las copas con historia, objetivos de cada juego y lógica de la Liga y la Copa Relámpago.
// Aquí no hay pantalla (está en copa.js): todo se puede probar con node.

import { PUNTOS_ESTRELLA } from './frutas.js';

// Estrellas que puede dar cada juego, de menos a más. Sin lista: 1, 2, 3...
const PASOS = { memory: [3, 4, 5], sort: [4, 5, 6], rope: [2, 3, 4, 5], penalties: [1, 2, 4, 6, 8, 10], moto: [1, 2, 3, 4, 5], traffic: [1, 2, 3, 4, 5, 6], bridge: [2, 3, 4, 6], damas: [1, 2, 3] };
export const JUEGOS = { fruit: 'Corta la fruta', bubbles: 'Burbujas', memory: 'Memoria', simon: 'Simón dice', rope: 'La rana', sort: 'Ordena las bolas', g2048: '2048', penalties: 'Penaltis', moto: 'Motocross', traffic: 'Coches', bridge: 'Puentes', damas: 'Damas' };
export function paso(g, t, d) { // sube o baja d escalones desde t
  const l = PASOS[g]; if (!l) return Math.max(1, t + d);
  const i = l.findIndex(x => x >= t); return l[Math.max(0, Math.min(l.length - 1, (i < 0 ? l.length - 1 : i) + d))];
}
// Cada dos derrotas seguidas en una ronda el rival se cansa y baja un escalón: nadie se queda atascado.
export const objetivo = (r, fallos = 0) => paso(r.g, r.t, -Math.floor(fallos / 2));

// Qué hay que hacer en el juego para llegar a t estrellas (sigue las cuentas de addStars en fun.js; en los campeonatos se juega siempre sin retos)
export function meta(g, t) {
  switch (g) {
    case 'fruit': return `Haz ${t * PUNTOS_ESTRELLA} puntos cortando fruta`;
    case 'bubbles': return `Haz ${t * 5} puntos explotando burbujas`;
    case 'memory': return t >= 5 ? 'Encuentra las 6 parejas en 10 movimientos' : t === 4 ? 'Encuentra las 6 parejas en 14 movimientos' : 'Encuentra las 6 parejas';
    case 'simon': return `Repite bien ${t} colores seguidos`;
    case 'rope': return t <= 2 ? 'Da el caramelo a la rana' : `Da el caramelo a la rana y coge ${t - 2} ${t === 3 ? 'estrella' : 'estrellas'}`;
    case 'sort': return t >= 6 ? 'Ordena los tubos en 14 movimientos' : t === 5 ? 'Ordena los tubos en 20 movimientos' : 'Ordena todos los tubos';
    case 'g2048': return `Haz ${t * 300} puntos sumando`;
    case 'penalties': { const n = Math.ceil(t / 2); return t < 2 ? 'Chuta los 5 penaltis' : `Marca ${n} ${n === 1 ? 'gol' : 'goles'} de 5`; }
    case 'moto': return t <= 1 ? 'Haz el recorrido' : t === 2 ? 'Pasa de la mitad del camino' : t === 3 ? 'Llega a la meta' : `Llega a la meta y gana ${t - 2} medallas`;
    case 'traffic': return ['Termina la carrera', 'No llegues en último lugar', 'Sube al podio', 'Queda entre los dos primeros', 'Gana la carrera', 'Gana la carrera a buen ritmo'][Math.max(1, Math.min(6, t)) - 1];
    case 'bridge': return t >= 6 ? 'Llega en primer lugar' : t === 4 ? 'Queda entre los dos primeros' : t === 3 ? 'Queda entre los tres primeros' : 'Termina la carrera';
    case 'damas': return t >= 3 ? 'Gana la partida de damas' : t === 2 ? 'Gana o empata a las damas' : 'Juega una partida de damas';
  }
  return '';
}

export const RONDAS = [
  { id: 'fruit', g: 'fruit', n: 'Pipo el Mapache', i: 'raccoon', t: 3, en: 'Ready, steady, slice!', intro: 'La Estrella Dorada del Valle se ha apagado y solo la Copa Estrella puede encenderla de nuevo. Pipo presume de cortar fruta más rápido que nadie.', win: '¡Pipo te regala su cuchillo de madera! La primera luz del Valle vuelve.' },
  { id: 'bubbles', g: 'bubbles', n: 'Lola la Lince', i: 'cat', t: 3, en: 'Pop the bubbles!', intro: 'Lola vigila el cielo y dice que ninguna burbuja se le escapa.', win: 'Lola admite que tienes muy buena puntería.' },
  { id: 'memory', g: 'memory', n: 'Búho Memorión', i: 'owl', t: 4, en: 'Find the pairs!', intro: 'El Búho recuerda cada carta del bosque. ¿Y tú?', win: 'El Búho aprende que practicar vence a presumir.' },
  { id: 'simon', g: 'simon', n: 'DJ Grillo', i: 'cricket', t: 4, en: 'Listen and repeat!', intro: 'DJ Grillo toca melodías que crecen y crecen. Repítelas sin fallar.', win: '¡Sigues el ritmo! El Valle empieza a brillar.' },
  { id: 'rope', g: 'rope', n: 'Pulpo Nudos', i: 'octopus', t: 2, en: 'Cut the rope!', intro: 'Pulpo Nudos guarda los caramelos de la Copa colgados de una cuerda.', win: 'Cortas justo a tiempo. ¡Caramelos para todos!' },
  { id: 'sort', g: 'sort', n: 'Ardilla Orden', i: 'chipmunk', t: 5, en: 'Sort the colours!', intro: 'La Ardilla Orden clasifica bolas de colores a la velocidad del rayo.', win: 'Todo en su sitio. La Ardilla te pide el secreto.' },
  { id: 'g2048', g: 'g2048', n: 'Profesor Tortuga', i: 'turtle', t: 2, en: 'Two plus two is four!', intro: 'El Profesor Tortuga suma despacio pero seguro. Dobla los números antes que él.', win: 'La Tortuga sonríe: ¡sumas de campeonato!' },
  { id: 'penalties', g: 'penalties', n: 'Capitán Zorro', i: 'fox', t: 4, en: 'Goal! What a shot!', intro: '¡Semifinal! El Capitán Zorro defiende la portería y aún no ha encajado ningún gol.', win: '¡Goles! El estadio entero grita tu nombre.' },
  { id: 'moto', g: 'moto', n: 'Rayo Conejo', i: 'rabbit', t: 3, en: 'Fast and safe!', intro: 'Rayo Conejo salta rampas sin pestañear. Aterriza mejor que él.', win: 'Aterrizaje perfecto. Rayo te choca los cinco.' },
  { id: 'traffic', g: 'traffic', n: 'Lobo Bocina', i: 'wolf', t: 3, en: 'Watch the road!', intro: 'Lobo Bocina cree que la pista es suya. Derrapa en las curvas y demuéstrale lo contrario.', win: 'Lobo se aparta. ¡Carretera libre hacia la final!' },
  { id: 'bridge', g: 'bridge', n: 'Rey Águila', i: 'eagle', t: 6, en: 'You are the champion!', intro: '¡GRAN FINAL! El Rey Águila robó la Estrella Dorada. Cruza el puente antes que nadie y recupérala.', win: '¡La Estrella Dorada brilla otra vez sobre el Valle!' },
];

// Copas con historia. nivel = dificultad que se enseña; vel = velocidad del juego en esa ronda; moto = pantalla máxima de Motocross.
export const COPAS = [
  { id: 'valle', nombre: 'Copa Estrella del Valle', nivel: 'Para empezar', clima: '', lema: 'Recupera la Estrella Dorada', historia: 'Recupera la Estrella Dorada: gana a los 11 rivales del Valle.', fin: 'La Estrella Dorada vuelve a brillar gracias a ti.', rondas: RONDAS },
  { id: 'mar', nombre: 'Copa del Gran Azul', nivel: 'Fácil', clima: 'mar', lema: 'Devuelve la luz al viejo faro', historia: 'El faro se ha quedado sin su Perla Luminosa y los barcos no encuentran el puerto. ¡Bajo las olas empieza la Copa!', fin: 'La Perla Luminosa vuelve al faro y los barcos llegan a casa.', rondas: [
    { id: 'medusa', g: 'bubbles', n: 'Lumi la Medusa', t: 4, en: 'Catch the stars!', intro: 'Lumi flota entre burbujas todo el día. Dice que ninguna estrella se le escapa.', win: 'Lumi enciende sus luces para enseñarte el camino.' },
    { id: 'erizo', g: 'rope', n: 'Púas el Erizo', t: 3, en: 'Careful! It is sharp!', intro: 'Púas corta cuerdas solo con acercarse. ¿Y tú, con un dedo?', win: 'Púas te aplaude… con mucho cuidado.' },
    { id: 'ballena', g: 'simon', n: 'Ballena Cantora', t: 4, en: 'Sing with me!', intro: 'Su canción se oye en todo el océano. Escúchala y repítela.', win: '¡Qué oído! Ahora cantáis a dúo.' },
    { id: 'payaso', g: 'sort', n: 'Pepo Pez Payaso', t: 4, en: 'Tidy up, please!', intro: 'Pepo tiene la anémona patas arriba. ¿Quién ordena antes los colores?', win: 'Pepo por fin encuentra sus calcetines. ¡Si no tiene pies!' },
    { id: 'cangrejo', g: 'fruit', n: 'Pinzas el Cangrejo', t: 4, en: 'Snip, snip!', intro: 'Con dos pinzas corta el doble de fruta. O eso dice.', win: 'Pinzas te prepara una macedonia de campeonato.' },
    { id: 'tiburon', g: 'traffic', n: 'Turbo el Tiburón', t: 4, en: 'Out of my way!', intro: 'Turbo nada tan rápido que se salta los semáforos del arrecife.', win: 'Turbo promete ir más despacio. Un poquito.' },
    { id: 'globo', g: 'penalties', n: 'Don Pez Globo', t: 4, en: 'I am a big goalkeeper!', intro: '¡Semifinal! Cuando se hincha, tapa media portería.', win: '¡Gol por toda la escuadra! Don Pez Globo se ha deshinchado.' },
    { id: 'orca', g: 'bridge', n: 'Capitana Orca', t: 6, en: 'Give me back my pearl!', intro: '¡GRAN FINAL! La Capitana Orca guarda la Perla en su barco. Cruza antes que nadie.', win: 'La Capitana cumple su palabra: la Perla es tuya.' },
  ] },
  { id: 'hielo', nombre: 'Copa Aurora Polar', nivel: 'Medio', clima: 'hielo', lema: 'Pinta de colores el cielo del norte', historia: 'La aurora se ha quedado gris. Cada rival guarda uno de sus colores. ¡Abrígate, que empieza la Copa!', fin: 'La aurora baila en el cielo con todos sus colores.', rondas: [
    { id: 'zorra', g: 'memory', n: 'Nieves, Zorra Ártica', t: 4, en: 'White on white!', intro: 'Nieves se esconde en la nieve y recuerda dónde está todo.', win: 'Nieves te da el color rosa de la aurora.' },
    { id: 'pinguino', g: 'bubbles', n: 'Patín el Pingüino', t: 5, vel: 1.08, en: 'Slip and slide!', intro: 'Patín se desliza sobre la tripa y explota burbujas con el pico.', win: 'Patín te da el color naranja y una bufanda.' },
    { id: 'morsa', g: 'sort', n: 'Doña Morsa', t: 5, en: 'Everything in its place!', intro: 'Doña Morsa tiene la despensa ordenada por colores. No le muevas nada.', win: 'Doña Morsa te da el color amarillo y una sardina.' },
    { id: 'reno', g: 'moto', n: 'Trueno el Reno', t: 3, en: 'Jump, jump, jump!', intro: 'Trueno ha cambiado el trineo por una moto. ¡Y salta rampas!', win: 'Trueno te da el color rojo, como su nariz.' },
    { id: 'husky', g: 'traffic', n: 'Kira la Husky', t: 4, en: 'Follow the road!', intro: 'Kira guía trineos en plena ventisca y nunca choca.', win: 'Kira te da el color verde y un ladrido de alegría.' },
    { id: 'oso', g: 'fruit', n: 'Bruno el Oso Polar', t: 5, en: 'Ice cream time!', intro: 'Bruno hace helados de fruta y necesita muchísima. ¡A cortar!', win: 'Bruno te da el color azul y un helado de fresa.' },
    { id: 'foca', g: 'penalties', n: 'Flora la Foca', t: 6, en: 'Nice save!', intro: '¡Semifinal! Flora para balones hasta con la nariz.', win: 'Flora te da el color violeta y su balón firmado.' },
    { id: 'yeti', g: 'bridge', n: 'Rey Yeti', t: 6, vel: 1.08, en: 'Who dares to cross?', intro: '¡GRAN FINAL! El Rey Yeti guarda el último color al otro lado del río helado.', win: 'El Rey Yeti solo quería compañía. ¡Ya sois amigos!' },
  ] },
  { id: 'sabios', nombre: 'Copa de los Sabios', nivel: 'Para pensar', clima: 'sabios', lema: 'Abre el Libro de Oro', historia: 'En la Gran Biblioteca hay un Libro de Oro cerrado con seis llaves. Aquí no gana quien corre, sino quien piensa.', fin: 'El Libro de Oro se abre. En la primera página está tu nombre.', rondas: [
    { id: 'elefanta', g: 'memory', n: 'Memo la Elefanta', t: 4, en: 'I never forget!', intro: 'Memo se acuerda hasta de lo que merendó hace tres años.', win: 'Primera llave. Memo no olvidará esta partida.' },
    { id: 'camaleon', g: 'sort', n: 'Camaleón Camilo', t: 5, en: 'What colour am I?', intro: 'Camilo cambia de color cada minuto y siempre sabe dónde va cada uno.', win: 'Segunda llave. Camilo se ha puesto rojo de vergüenza.' },
    { id: 'loro', g: 'simon', n: 'Loro Repite', t: 5, en: 'Repeat, repeat!', intro: 'Este loro lo repite todo, todo, todo. ¿Puedes tú?', win: 'Tercera llave. «¡Has ganado, has ganado!», repite el loro.' },
    { id: 'arana', g: 'rope', n: 'Tejedora la Araña', t: 4, en: 'Mind my web!', intro: 'Sus hilos no se cortan de cualquier manera. Piensa antes.', win: 'Cuarta llave. Tejedora te hace unos calcetines. Ocho.' },
    { id: 'panda', g: 'g2048', n: 'Panda Ábaco', t: 3, en: 'Four plus four is eight!', intro: '¡Semifinal! Ábaco suma con bambúes y no se equivoca nunca.', win: 'Quinta llave. Ábaco te invita a bambú.' },
    { id: 'leon', g: 'damas', n: 'Maestro León', t: 3, en: 'Think before you move!', intro: '¡GRAN FINAL! El Maestro León te reta a una partida de damas en un tablero pequeño.', win: 'Sexta llave. El Maestro León te saluda con una reverencia.',
      damas: { id: 'leon', nombre: 'Maestro León', nivel: 'Final', n: 6, prof: 2, ms: 250, despiste: .4, estrellas: 3, aviso: true } },
  ] },
  { id: 'espacio', nombre: 'Copa Galaxia', nivel: 'Difícil', clima: 'espacio', lema: 'Vuelve a encender las constelaciones', historia: 'Alguien ha desordenado las estrellas y los cohetes se pierden. Viaja de planeta en planeta y gana la Copa más lejana.', fin: 'Las constelaciones vuelven a su sitio. Hay una nueva con tu nombre.', rondas: [
    { id: 'marciano', g: 'fruit', n: 'Zas el Marciano', t: 5, vel: 1.08, en: 'Space salad!', intro: 'Zas nunca ha visto una sandía, pero corta rapidísimo.', win: 'Zas se lleva una sandía a Marte. De recuerdo.' },
    { id: 'gluon', g: 'bubbles', n: 'Gluón el Moco', t: 5, vel: 1.1, en: 'Sticky bubbles!', intro: 'Gluón hace burbujas de moco espacial. ¡No te quedes pegado!', win: 'Gluón explota de risa. Lo ha dejado todo perdido.' },
    { id: 'tuerca', g: 'g2048', n: 'Robot Tuerca', t: 3, en: 'Beep! Double it!', intro: 'Tuerca calcula con luces y tornillos. Bip, bip, bop.', win: 'Error, error: Tuerca no esperaba perder.' },
    { id: 'gata', g: 'simon', n: 'Gata Cósmica', t: 6, en: 'Listen to the stars!', intro: 'Las estrellas suenan si sabes escuchar. La Gata conoce todas sus notas.', win: 'La Gata ronronea en do mayor.' },
    { id: 'zum', g: 'traffic', n: 'Piloto Zum', t: 5, en: 'Faster than light!', intro: 'Zum conduce un platillo volante y no usa el intermitente.', win: 'Zum aparca, por primera vez en su vida.' },
    { id: 'planeta', g: 'penalties', n: 'Planeta Gol', t: 6, vel: 1.08, en: 'My ring stops everything!', intro: 'Tiene un anillo enorme y para casi todos los balones.', win: '¡Golazo! El balón se ha quedado en órbita.' },
    { id: 'cometa', g: 'moto', n: 'Cometa Chispa', t: 3, moto: 4, en: 'Catch my tail!', intro: '¡Semifinal! Chispa da la vuelta al Sol sin tocar el freno.', win: 'Chispa te deja su estela. ¡Quema un poco!' },
    { id: 'dragon', g: 'bridge', n: 'Dragón Nebulosa', t: 6, vel: 1.12, en: 'The stars are mine!', intro: '¡GRAN FINAL! El Dragón Nebulosa coleccionaba estrellas y desordenó el cielo. Cruza el puente antes que él.', win: 'El Dragón devuelve las estrellas y te ayuda a colocarlas.' },
  ] },
];
export const copaDe = id => COPAS.find(c => c.id === id);
const TODOS = COPAS.flatMap(c => c.rondas);
export const rival = id => TODOS.find(r => r.id === id);

// ---------- Progreso (se valida: puede venir de un archivo importado) ----------
const obj = v => v && typeof v === 'object' && !Array.isArray(v) ? v : {};
const nat = (v, max = 1e6) => Number.isFinite(v) && v > 0 ? Math.min(max, Math.floor(v)) : 0;
const lista = (v, n, max) => Array.from({ length: n }, (_, i) => nat(Array.isArray(v) ? v[i] : 0, max));
// La Copa del Valle sigue en p.copa, donde estaba: quien ya la había empezado conserva sus rondas.
export function avance(p, id) {
  const c = copaDe(id), d = obj(id === 'valle' ? p.copa : obj(p.copas)[id]), w = lista(d.w, c.rondas.length), f = lista(d.f, c.rondas.length);
  const n = w.findIndex(x => !x), cur = n < 0 ? c.rondas.length : n;
  return { w, f, cur, campeon: cur === c.rondas.length };
}
// Apunta el resultado de una ronda. Devuelve { gana, estreno }: estreno = primera vez que se completa la copa.
export function apuntar(p, id, i, estrellas) {
  const a = avance(p, id), gana = estrellas >= objetivo(copaDe(id).rondas[i], a.w[i] ? 0 : a.f[i]);
  if (gana) { a.w[i] = Math.max(a.w[i], estrellas, 1); a.f[i] = 0; } else a.f[i]++;
  const d = { w: a.w, f: a.f };
  if (id === 'valle') p.copa = d; else p.copas = { ...obj(p.copas), [id]: d };
  return { gana, estreno: gana && !a.campeon && a.w.every(Boolean) };
}

// ---------- Liga y Copa Relámpago: rivales de todas las copas ----------
export function mezcla(l, azar = Math.random) { const r = [...l]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(azar() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; }
export function elegirRivales(n, azar = Math.random) { // sin repetir juego; las damas quedan fuera porque son largas
  const juegos = new Set(), out = [];
  for (const r of mezcla(TODOS.filter(x => x.g !== 'damas'), azar)) if (out.length < n && !juegos.has(r.g)) { juegos.add(r.g); out.push(r.id); }
  return out;
}
// Estrellas que hace el rival, según lo difícil que sea (0-3). Siempre se le puede ganar.
export const MARCAS = { fruit: [2, 3, 4, 5], bubbles: [2, 3, 4, 5], memory: [3, 3, 4, 4], simon: [2, 3, 4, 5], rope: [2, 2, 3, 4], sort: [4, 4, 5, 5], g2048: [1, 1, 2, 3], penalties: [2, 2, 4, 4], moto: [1, 2, 3, 3], traffic: [1, 2, 3, 4], bridge: [2, 3, 4, 4] };
export const marca = (id, nivel) => MARCAS[rival(id).g][Math.max(0, Math.min(3, nivel))];

export const DIVISIONES = [{ n: 'Bronce', c: '#d08c4e', vel: 1 }, { n: 'Plata', c: '#b8c4d2', vel: 1 }, { n: 'Oro', c: '#ffc62e', vel: 1.08 }, { n: 'Diamante', c: '#6fe3ff', vel: 1.12 }];
export const JORNADAS = 5;
// Calendario de 6 participantes (0 = el niño): cada uno juega una vez contra cada uno
export function partidos(j) { const f = [1, 2, 3, 4, 5], g = f.map((_, i) => f[(i + j) % 5]); return [[0, g[0]], [g[1], g[4]], [g[2], g[3]]]; }
export const ligaNueva = (div = 0, oros = [0, 0, 0, 0], azar = Math.random) => ({ div, oros, j: 0, r: elegirRivales(5, azar), pts: [0, 0, 0, 0, 0, 0], est: [0, 0, 0, 0, 0, 0] });
export function leerLiga(p) {
  const l = obj(p.liga), oros = lista(l.oros, 4), div = nat(l.div, 3);
  if (!Array.isArray(l.r) || l.r.length !== 5 || new Set(l.r).size !== 5 || !l.r.every(id => MARCAS[rival(id)?.g])) return { ...ligaNueva(div, oros), empezada: false };
  return { div, oros, j: nat(l.j, JORNADAS), r: [...l.r], pts: lista(l.pts, 6, 15), est: lista(l.est, 6, 999), empezada: true };
}
// Juega la jornada: el partido del niño con sus estrellas y los otros dos al azar. Devuelve 'gana', 'empata' o 'pierde'.
export function jugarJornada(l, estrellas, azar = Math.random) {
  let res = '';
  const suma = (a, b, x, y) => { l.est[a] += x; l.est[b] += y; if (x > y) l.pts[a] += 3; else if (y > x) l.pts[b] += 3; else { l.pts[a]++; l.pts[b]++; } };
  partidos(l.j).forEach(([a, b], k) => {
    if (!k) { const m = marca(l.r[b - 1], l.div); suma(0, b, estrellas, m); res = estrellas > m ? 'gana' : estrellas === m ? 'empata' : 'pierde'; }
    else suma(a, b, 2 + Math.floor(azar() * 4), 2 + Math.floor(azar() * 4));
  });
  l.j++; return res;
}
export const clasificacion = l => l.pts.map((pts, i) => ({ i, pts, est: l.est[i] })).sort((a, b) => b.pts - a.pts || (a.i === 0 ? -1 : b.i === 0 ? 1 : b.est - a.est)); // a igualdad de puntos, primero el niño

// Copa Relámpago: ocho participantes, cuartos, semifinal y final. Una derrota se puede repetir (repesca); a la segunda, fuera.
export const FASES = ['Cuartos de final', 'Semifinal', 'Gran final'];
export function rayoNuevo(oros = 0, azar = Math.random) {
  const r = elegirRivales(7, azar), g = (a, b) => azar() < .5 ? a : b, s = [g(r[1], r[2]), g(r[3], r[4]), g(r[5], r[6])];
  return { r, s, f: g(s[1], s[2]), fase: 0, repesca: true, fin: '', oros };
}
export function leerRayo(p) {
  const t = obj(p.rayo), oros = nat(t.oros), ok = Array.isArray(t.r) && t.r.length === 7 && new Set(t.r).size === 7 && t.r.every(id => MARCAS[rival(id)?.g]) && Array.isArray(t.s) && t.s.length === 3
    && t.s.every((x, i) => x === t.r[i * 2 + 1] || x === t.r[i * 2 + 2]) && (t.f === t.s[1] || t.f === t.s[2]);
  if (!ok) return { ...rayoNuevo(oros), empezada: false };
  return { r: [...t.r], s: [...t.s], f: t.f, fase: nat(t.fase, 2), repesca: t.repesca !== false, fin: ['gana', 'fuera'].includes(t.fin) ? t.fin : '', oros, empezada: true };
}
export const rivalRayo = t => [t.r[0], t.s[0], t.f][t.fase];
export const nivelRayo = t => Math.min(3, t.fase + (t.oros >= 3 ? 1 : 0)); // después de tres copas, un poco más difícil
// Devuelve 'pasa', 'campeon', 'repesca' o 'fuera'
export function jugarRayo(t, estrellas) {
  if (estrellas >= marca(rivalRayo(t), nivelRayo(t))) { if (t.fase === 2) { t.fin = 'gana'; t.oros++; return 'campeon'; } t.fase++; return 'pasa'; }
  if (t.repesca) { t.repesca = false; return 'repesca'; }
  t.fin = 'fuera'; return 'fuera';
}

// Trofeos ganados, para la vitrina
export function trofeos(p) {
  const l = leerLiga(p), t = leerRayo(p);
  return [...COPAS.map(c => ({ id: c.id, n: c.nombre, ganado: avance(p, c.id).campeon ? 1 : 0 })), { id: 'liga', n: 'Liga de las Estrellas', ganado: l.oros.reduce((a, b) => a + b, 0) }, { id: 'rayo', n: 'Copa Relámpago', ganado: t.oros }];
}
