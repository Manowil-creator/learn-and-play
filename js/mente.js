// Memoria visual y lógica dentro de la sesión diaria (v4.35), sin pantalla: qué ejercicios salen, con qué dificultad y qué se guarda.
// El día de Mates abre con cuatro (js/mente-juego.js); el de Lectura lleva dos de memoria entre los vistazos (js/lectura.js).
// La mansión de los enigmas (js/enigmas.js) sigue siendo aparte y voluntaria.
import { localDay } from './progress.js';
import { shuffle, pick, rnd } from './temario/util.js';

// ---- La dificultad: del 1 al 10, una para memoria y otra para lógica. Empieza según el curso y sigue a cada niño ----
export const TOPE = 10;
const acota = n => Math.max(1, Math.min(TOPE, n)), EMPIEZA = c => acota(c), GUARDA = 60, DIA = /^\d{4}-\d{2}-\d{2}$/;
// p.mente = { m, l: niveles; h: [[día, 'm' | 'l', bien a la primera]] }
export function mente(p, curso = 4) {
  const o = p.mente && typeof p.mente === 'object' && !Array.isArray(p.mente) ? p.mente : {}, n = x => Number.isFinite(x) ? acota(x) : EMPIEZA(+curso);
  return { m: n(o.m), l: n(o.l), h: (Array.isArray(o.h) ? o.h : []).filter(x => Array.isArray(x) && DIA.test(x[0]) && ['m', 'l'].includes(x[1])).map(x => [x[0], x[1], x[2] ? 1 : 0]).slice(-GUARDA) };
}
// Cambia p; quien llama lo guarda. clase: 'm' o 'l'
export function anotaMente(p, curso, clase, bien) { const x = mente(p, curso); x[clase] = acota(Math.round((x[clase] + (bien ? .4 : -.6)) * 10) / 10); x.h = [...x.h, [localDay(), clase, bien ? 1 : 0]].slice(-GUARDA); p.mente = x; }

// ---- Memoria visual ----
// Dibujos con su nombre, por familias. Las familias sirven también para encontrar el intruso
export const FAMILIAS = Object.fromEntries(Object.entries({
  'un animal': 'dog-face:el perro cat-face:el gato lion:el león elephant:el elefante rabbit-face:el conejo duck:el pato turtle:la tortuga frog:la rana',
  'algo de comer': 'red-apple:la manzana banana:el plátano strawberry:la fresa pizza:la pizza carrot:la zanahoria cheese-wedge:el queso ice-cream:el helado',
  'algo para viajar': 'automobile:el coche bus:el autobús locomotive:el tren airplane:el avión sailboat:el velero bicycle:la bicicleta rocket:el cohete',
  'un instrumento': 'guitar:la guitarra drum:el tambor trumpet:la trompeta violin:el violín flute:la flauta',
  'ropa': 't-shirt:la camiseta jeans:los pantalones socks:los calcetines gloves:el guante scarf:la bufanda coat:el abrigo',
}).map(([k, s]) => [k, [...s.matchAll(/([a-z-]+):(.+?)(?= [a-z]+(?:-[a-z]+)*:|$)/g)].map(([, slug, n]) => ({ slug, n }))]));
export const COSAS = Object.values(FAMILIAS).flat();
const cuantas = n => 2 + Math.ceil(n / 2);                  // cosas a la vez, de 3 a 7
export const abarca = p => cuantas(mente(p).m);
// ms: lo que está a la vista. pideVer: cómo se dice lo que hay que hacer
const sitio = n => { const k = cuantas(n), cols = 3, celdas = k <= 3 ? 6 : k <= 5 ? 9 : 12, l = shuffle(COSAS).slice(0, k), d = shuffle([...Array(celdas).keys()]).slice(0, k), x = rnd(0, k - 1); return { tipo: 'sitio', cols, celdas, cosas: l.map((c, i) => ({ ...c, en: d[i] })), pide: l[x].n, slug: l[x].slug, correct: d[x], ms: 1500 + 800 * k }; };
const falta = n => { const k = cuantas(n) + 1, l = shuffle(COSAS), van = l.slice(0, k), f = van[0]; return { tipo: 'falta', cosas: van, quedan: shuffle(van.slice(1)), correct: f.slug, options: shuffle([f, ...l.slice(k, k + 3)]), ms: 1500 + 800 * k }; };
const casillas = n => { const k = cuantas(n), cols = n <= 4 ? 3 : 4, l = shuffle([...Array(cols * cols).keys()]).slice(0, k); return { tipo: 'casillas', cols, celdas: cols * cols, correct: l.sort((a, b) => a - b), ms: 1200 + 400 * k }; };

// ---- Lógica ----
const NOMBRES = ['Ana', 'Leo', 'Eva', 'Hugo', 'Sara', 'Iván'];
export const VERBOS = ['corre', 'salta', 'lee', 'duerme'];
const NO_SE_SABE = 'No se puede saber';
// Quién hace más: tres o cuatro personas en fila, de la que más a la que menos. Al principio las frases van en orden; después, revueltas y dichas al revés. En lo más difícil, a veces falta un dato
function deduce(n) {
  const v = pick(VERBOS), k = n >= 8 ? 4 : 3, l = shuffle(NOMBRES).slice(0, k), mas = (a, b) => n >= 4 && Math.random() < .5 ? `${b} ${v} menos que ${a}.` : `${a} ${v} más que ${b}.`;
  const falta = n >= 7 && Math.random() < .35, pares = falta ? [[0, 1], [0, 2]] : [...Array(k - 1)].map((_, i) => [i, i + 1]), suyos = falta ? l.slice(0, 3) : l;
  const pideMas = !falta && Math.random() < .5, frases = pares.map(([a, b]) => mas(l[a], l[b]));
  const options = [...suyos, ...(n >= 7 ? [NO_SE_SABE] : [])];
  return { tipo: 'deduce', frases: n >= 4 ? shuffle(frases) : frases, prompt: `¿Quién ${v} ${pideMas ? 'más' : 'menos'}?`, correct: falta ? NO_SE_SABE : pideMas ? l[0] : l[k - 1], options: n >= 7 ? [...shuffle(suyos), NO_SE_SABE] : shuffle(options),
    pista: 'Ponlos en fila: primero, quien más.', why: falta ? `${l[0]} ${v} más que ${l[1]} y que ${l[2]}, pero no se dice nada de ${l[1]} y ${l[2]} entre sí.` : `De más a menos: ${l.join(', ')}.` };
}
// Qué viene después: dibujos que se repiten, y números desde el nivel 3
const PATRONES = ['ab', 'aab', 'abb', 'abc', 'aabb', 'abac'];
function serie(n) {
  if (n <= 2 || (n <= 4 && Math.random() < .5)) {
    const pat = pick(PATRONES.slice(0, n <= 1 ? 2 : n <= 2 ? 4 : 6)), c = shuffle(COSAS).slice(0, 4), van = pat.length * 2 + rnd(0, pat.length - 1), de = i => c['abc'.indexOf(pat[i % pat.length])];
    return { tipo: 'dibujos', prompt: '¿Qué viene después?', fila: [...Array(van)].map((_, i) => de(i).slug), correct: de(van).slug, options: shuffle([...new Set([...c.slice(0, new Set(pat).size), c[3]])]), pista: 'Busca el trozo que se repite.', why: `Se repite siempre este trozo, de ${pat.length} dibujos.`, trozo: [...pat].map((_, i) => de(i).slug) };
  }
  const T = {
    suma: () => { const a = rnd(1, 9), d = rnd(2, n <= 4 ? 5 : 12); return [[...Array(6)].map((_, i) => a + d * i), `Cada vez se suman ${d}.`]; },
    resta: () => { const d = rnd(2, n <= 4 ? 4 : 9), a = d * 6 + rnd(1, 9); return [[...Array(6)].map((_, i) => a - d * i), `Cada vez se restan ${d}.`]; },
    doble: () => { const a = rnd(1, 5); return [[...Array(6)].map((_, i) => a * 2 ** i), 'Cada número es el doble del anterior.']; },
    turnos: () => { const a = rnd(1, 9), d = rnd(1, 3), f = d + rnd(1, 4), l = [a]; for (let i = 0; i < 6; i++) l.push(l[i] + (i % 2 ? f : d)); return [l, `Se suman ${d} y ${f}, por turnos.`]; },
    crece: () => { const l = [rnd(1, 9)]; for (let i = 0; i < 5; i++) l.push(l[i] + i + 1); return [l, 'Primero se suma 1, después 2, después 3, y así.']; },
    sumaDos: () => { const l = [rnd(1, 4), rnd(2, 6)]; for (let i = 0; i < 5; i++) l.push(l[i] + l[i + 1]); return [l, 'Cada número es la suma de los dos anteriores.']; },
    masDoble: () => { const l = [rnd(1, 4)]; for (let i = 0; i < 5; i++) l.push(l[i] * 2 + 1); return [l, 'Cada vez se hace el doble y se suma 1.']; },
  };
  const [l, why] = T[pick(n <= 4 ? ['suma', 'resta'] : n <= 6 ? ['suma', 'resta', 'doble', 'turnos'] : ['doble', 'turnos', 'crece', 'sumaDos', 'masDoble'])](), correct = l.pop(), ult = l[l.length - 1], otras = new Set();
  for (const x of shuffle([correct + 1, correct - 1, correct + 2, correct - 2, 2 * ult - l[l.length - 2], correct + 10])) if (x !== correct && x >= 0 && otras.size < 3) otras.add(x);
  return { tipo: 'numeros', prompt: '¿Qué número viene después?', fila: l, correct: String(correct), options: shuffle([correct, ...otras]).map(String), pista: 'Mira cuánto cambia de un número al siguiente.', why };
}
// El cuadro: cada fila y cada columna tienen su regla y falta una casilla. figura = [forma, color, cuántas]
export const FORMAS = ['circulo', 'cuadrado', 'triangulo', 'estrella'], COLORES = ['rojo', 'azul', 'amar', 'verde2'];
function cuadro(n) {
  const k = n <= 3 ? 2 : 3, f = shuffle(FORMAS), c = shuffle(COLORES), cel = (y, x) => n <= 6 ? [f[y], c[x], 1] : [f[y], c[(x + y) % 3], x + 1], hueco = [rnd(0, k - 1), rnd(0, k - 1)];
  const todas = [...Array(k * k)].map((_, i) => cel(Math.floor(i / k), i % k)), i = hueco[0] * k + hueco[1], b = todas[i], clave = z => z.join('-');
  const m = new Map([[clave(b), b]]); for (const z of shuffle([[f[(hueco[0] + 1) % k], b[1], b[2]], [b[0], c[(c.indexOf(b[1]) + 1) % 4], b[2]], n > 6 ? [b[0], b[1], b[2] % 3 + 1] : [f[(hueco[0] + 1) % k], c[(c.indexOf(b[1]) + 1) % 4], 1], [f[3], b[1], b[2]]])) if (m.size < 4) m.set(clave(z), z);
  return { tipo: 'cuadro', prompt: '¿Qué va en el hueco?', k, celdas: todas.map((z, j) => j === i ? null : z), correct: clave(b), options: shuffle([...m.values()]), pista: 'Mira qué tiene igual cada fila y qué tiene igual cada columna.', why: n <= 6 ? 'En cada fila, la misma forma. En cada columna, el mismo color.' : 'En cada fila, la misma forma con los tres colores. En cada columna, la misma cantidad.' };
}
const intruso = () => { const [a, b] = shuffle(Object.keys(FAMILIAS)), malo = pick(FAMILIAS[b]); return { tipo: 'intruso', prompt: '¿Cuál no va con los demás?', correct: malo.slug, options: shuffle([...shuffle(FAMILIAS[a]).slice(0, 3), malo]), pista: 'Piensa qué son los otros tres.', why: `Los otros son ${{ 'un animal': 'animales', 'algo de comer': 'cosas de comer', 'algo para viajar': 'cosas para viajar', 'un instrumento': 'instrumentos', ropa: 'ropa' }[a]}.` }; };
const LOGICA = n => n <= 1 ? [serie, cuadro, intruso] : n <= 3 ? [serie, cuadro, intruso, deduce] : [serie, cuadro, deduce];
export function logicas(n, cuantas) { const N = Math.round(n); return shuffle(LOGICA(N)).slice(0, cuantas).map(f => ({ ...f(N), clase: 'l' })); }

// ---- Lo de hoy: dos de memoria, de clases distintas, y dos de lógica, por turnos ----
export const memorias = (n, cuantas) => shuffle([sitio, falta, casillas]).slice(0, cuantas).map(f => ({ ...f(Math.round(n)), clase: 'm' }));
export function menteDeHoy(p, curso) { const x = mente(p, curso), M = memorias(x.m, 2), L = logicas(x.l, 2); return [M[0], L[0], M[1], L[1]]; }

// ---- Para la familia ----
export function resumenMente(p, desde) {
  const h = mente(p).h.filter(x => x[0] >= desde), de = c => { const l = h.filter(x => x[1] === c); return { n: l.length, bien: l.filter(x => x[2]).length }; };
  return h.length ? { m: de('m'), l: de('l'), cosas: abarca(p) } : null;
}
export const dondeEstaba = n => `¿Dónde ${/^l[ao]s /.test(n) ? 'estaban' : 'estaba'} ${n}?`;
