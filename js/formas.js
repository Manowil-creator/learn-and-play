// Formas de responder (v4.19): además de elegir entre opciones, escribir, completar, construir, unir y clasificar.
// Todas salen de la misma pregunta de opciones, así que valen para cualquier tema. Aquí se decide cuál le va bien a cada una; si ninguna, se elige.
import { shuffle } from './temario/util.js';
const sinHtml = s => String(s).replace(/<[^>]*>/g, '').trim();

export const HERMANAS = 60; // preguntas del mismo tema que se miran para formar un grupo de unir o clasificar
export const RESUELVE = .7; // de cada diez preguntas que se pueden resolver sin opciones, siete van así
const UNA = /^\p{L}{2,12}$/u, CIFRAS = /^\d[\d\s\u00a0]*(,\d+)?$/;
const CORTAS = /^(sí|no|yes|verdadero|falso|true|false|ninguno|ninguna|todos|todas|nada|a|b|c|d)$/i;
// Preguntas que no se entienden sin ver las opciones: «¿Cuál de estas…?», «¿Qué palabra es un verbo?»
const LISTA = /\bcuál(es)?\b(?! (es|son|fue|era) (el|la|los|las|tu|su)\b)|\bde est[ao]s\b|\bqué (frase|oración|número|opción|grupo|lista|serie|texto|título|fracción)\b|\bqué palabra\b(?! (es lo contrario|significa|quiere decir|falta|completa))|\bwhich (one|word|sentence)\b|correctamente|bien (escrit|dich)[ao]/i;
// Un cuento que solo se oye tampoco: recordarlo ya es bastante, no hace falta además escribir la respuesta
const necesitaOpciones = q => (/número más (grande|pequeño)/.test(q.prompt) && q.options.some(o => /,/.test(o))) || (q.oir && q.leido && q.prompt.startsWith('Escucha. ')) || LISTA.test(sinHtml(q.prompt));
const pelada = s => String(s).replace(/[.!?¿¡]/g, '').trim();
// Las palabras de una respuesta, con sus mayúsculas (hay nombres propios) y sin los signos de los extremos
export const palabras = s => String(s).replace(/^[¿¡\s]+|[.!?\s]+$/g, '').split(/\s+/).filter(Boolean);
// «La raíz»: el artículo se da puesto y se escribe la palabra
const ARTICULO = /^(el|la|los|las|un|una|unos|unas|al|a|an|the)\s+(?=\p{L}+$)/iu;
export const partes = c => { const t = pelada(c), a = (t.match(ARTICULO) || [''])[0]; return { fija: a.trim(), palabra: t.slice(a.length) }; };
const MAX_PIEZAS = [0, 4, 6, 7, 8, 9, 9];

// Qué se puede hacer con esta pregunta sola: 'numero', 'palabra', 'frase' o nada
export function formaSola(q, curso) {
  const c = String(q.correct);
  if (q.escribir || (CIFRAS.test(c) && q.options.every(o => CIFRAS.test(String(o))) && (q.oir || (q.idioma && /«/.test(q.prompt)) || !necesitaOpciones(q)))) return 'numero';
  if (q.teclea) return 'palabra';
  if (q.ordena) return 'frase';
  if (q.options.length < 3 || CORTAS.test(pelada(c)) || necesitaOpciones(q)) return '';
  const w = partes(c).palabra;
  if (UNA.test(w)) return q.options.every(o => UNA.test(partes(o).palabra)) && w.length <= (curso === 1 ? 6 : 12) ? 'palabra' : '';
  const n = palabras(c).length;
  return n >= (piezasDe(q, curso).sobran.length ? 2 : 4) && n <= MAX_PIEZAS[curso] && !/[«»—:;/+=<>()]/.test(c) ? 'frase' : '';
}

// La palabra, con su primera letra puesta y una raya por cada letra que falta
export const huecos = c => { const { palabra: w } = partes(c); return [...w].map((x, i) => i ? '_' : x).join(' '); };

// Las piezas de una respuesta de varias palabras: las suyas y dos que sobran, sacadas de las otras opciones
export function piezasDe(q, curso) {
  const suyas = palabras(q.correct), hay = new Set(suyas.map(x => x.toLowerCase()));
  const otras = [...new Set(q.options.filter(o => o !== q.correct).flatMap(o => palabras(o).filter(w => w.length > 2 && /^[\p{L}'’-]+$/u.test(w))))].filter(w => !hay.has(w.toLowerCase()));
  return { suyas, sobran: shuffle(otras).slice(0, curso === 1 ? 1 : 2) };
}
const igualLista = (a, b) => a.length === b.length && a.every((x, i) => x.toLowerCase() === b[i].toLowerCase());
const orden = l => [...l].map(x => x.toLowerCase()).sort();
// En inglés y en Lengua el orden cuenta. En las demás materias se pregunta lo que sabe, no cómo lo dice
export const construida = (q, dado, m) => { const s = palabras(q.correct); return igualLista(s, dado) || (m !== 'ingles' && m !== 'lengua' && igualLista(orden(s), orden(dado))); };

// ---- Varias a la vez: la pregunta y otras tres de su tema ----
const limpia = q => !q.escribir && !q.fig && !q.oir && !q.lee && !q.ordena && !q.pasos;
const fila = s => s.replace(/[:…]+$/, '').trim();
// El título que comparten y lo que cambia en cada una: lo que va entre comillas o el final. Si no, se deja cada pregunta entera
export function molde(l) {
  const q = l.map(x => x.split(/[«»]/));
  if (q.every(x => x.length === 3 && x[0] === q[0][0] && x[2] === q[0][2])) return { titulo: `${q[0][0]}…${q[0][2]}`.replace(/\s+/g, ' ').trim(), filas: q.map(x => x[1]) };
  const w = l.map(x => x.split(' ')), min = Math.min(...w.map(x => x.length)); let a = 0;
  while (a < min - 1 && w.every(x => x[a] === w[0][a])) a++;
  const titulo = w[0].slice(0, a).join(' ');
  return titulo.length >= 10 && !/[.!?]/.test(titulo) && !l.some(x => x.includes('___')) ? { titulo: `${titulo.replace(/:$/, '')}…`, filas: w.map(x => fila(x.slice(a).join(' ').replace(/\?$/, ''))) } : { titulo: '', filas: l };
}

// Clasificar: dos o tres cajas y cuatro cosas. Cada caja tiene que ser una opción posible de todas: así no hay dudas
export function clasificar(q, hermanas) {
  if (!limpia(q)) return null;
  const tiene = (x, c) => x.options.map(String).includes(String(c));
  const l = [q], cajas = [String(q.correct)], vistos = new Set([q.prompt]);
  for (const x of shuffle(hermanas)) {
    if (l.length === 4) break;
    if (!limpia(x) || vistos.has(x.prompt)) continue;
    const c = String(x.correct), nueva = !cajas.includes(c);
    if (nueva && cajas.length === 3) continue;
    if (![...cajas, c].every(k => tiene(x, k)) || (nueva && !l.every(y => tiene(y, c)))) continue;
    if (nueva) cajas.push(c);
    l.push(x); vistos.add(x.prompt);
  }
  if (l.length < 4 || cajas.length < 2 || cajas.some(c => c.length > 22)) return null;
  const { titulo, filas } = molde(l.map(x => sinHtml(x.prompt)));
  if (filas.some(f => !f || f.length > 70)) return null;
  return { titulo, filas: shuffle(l.map((x, i) => ({ t: filas[i], c: String(x.correct) }))), cajas: shuffle(cajas) };
}

// Unir parejas: cuatro preguntas y sus cuatro respuestas. Solo si ninguna respuesta puede valer para otra: porque todo el tema sale
// del mismo molde («El plural de … es»), porque solo cambia lo que va entre comillas o porque la otra figura entre sus opciones falsas
const comunes = (a, b) => { const x = a.split(' '), y = b.split(' '); let i = 0, j = 0; while (i < x.length && x[i] === y[i]) i++; while (j < x.length - i && x[x.length - 1 - j] === y[y.length - 1 - j]) j++; return x.slice(0, i).join(' ').length + (j ? x.slice(-j).join(' ').length : 0); };
const fueraDeComillas = s => { const x = s.split(/[«»]/); return x.length === 3 ? x[0] + '…' + x[2] : null; };
export function unir(q, hermanas) {
  if (!limpia(q) || String(q.correct).length > 34 || CORTAS.test(pelada(q.correct)) || necesitaOpciones(q)) return null;
  const P = x => sinHtml(x.prompt), yo = P(q), marco = fueraDeComillas(yo), igual = x => comunes(yo, P(x)) >= 10;
  const deMolde = hermanas.filter(igual).length >= hermanas.length * .8;
  const vale = (x, y) => deMolde || (x.options.map(String).includes(String(y.correct)) && y.options.map(String).includes(String(x.correct)));
  const l = [q];
  for (const x of shuffle(hermanas)) {
    if (l.length === 4) break;
    if (!limpia(x) || String(x.correct).length > 34 || (marco ? fueraDeComillas(P(x)) !== marco : !l.every(y => vale(x, y)))) continue;
    // Ni la misma respuesta ni una que ya esté escrita en la fila de otra
    if (l.some(y => y.prompt === x.prompt || String(y.correct).toLowerCase() === String(x.correct).toLowerCase() || P(y).includes(String(x.correct)) || P(x).includes(String(y.correct)))) continue;
    l.push(x);
  }
  if (l.length < 4) return null;
  const { titulo, filas } = molde(l.map(P));
  if (filas.some(f => !f || f.length > 60) || new Set(filas).size < 4) return null;
  return { titulo, pares: l.map((x, i) => ({ a: filas[i], b: String(x.correct) })) };
}

// La forma de una pregunta: { tipo, grupo }. tipo: 'numero', 'palabra', 'frase', 'clasificar', 'unir' o 'elegir'. otras: da preguntas de su mismo tema
export function formaDe(q, curso, otras = () => []) {
  const sola = formaSola(q, curso);
  if (q.ordena || q.teclea || (sola && Math.random() < .7)) return { tipo: sola };
  const h = limpia(q) && !necesitaOpciones(q) ? otras() : [];
  if (h.length) for (const [tipo, f] of shuffle([['clasificar', clasificar], ['unir', unir]])) { const grupo = f(q, h); if (grupo) return { tipo, grupo }; }
  return { tipo: sola || 'elegir' };
}
