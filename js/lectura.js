// La Lectura diaria (v4.34), sin pantalla: qué se lee hoy, cuánto dura en pantalla cada palabra y qué se guarda.
// Un día la segunda parte de la sesión es de Mates y otro de Lectura (parteHoy en js/progress.js): leer de un vistazo, un texto con preguntas y Lengua, sobre todo ortografía.
import { localDay } from './progress.js';
import { shuffle, pick } from './temario/util.js';
import { memorias } from './mente.js';
import { LARGAS } from './temario/lecturas-largas.js';
import { LECTURAS } from './temario/lecturas.js';
import { PALABRAS, FRASES } from './temario/velocidad.js';

export const VISTAZOS = 10;                              // ejercicios de leer de un vistazo
const grupoDe = curso => curso <= 1 ? 0 : curso <= 3 ? 1 : 2;

// ---- Leer de un vistazo ----
// v: letras por segundo que le da tiempo a leer. Sube al acertar y baja más al fallar, hasta quedarse donde acierta unas dos de cada tres veces difíciles
const EMPIEZA = [0, 4, 6, 9, 12, 14, 16], MIN_V = 2, MAX_V = 45;
export const duracion = (v, texto) => Math.round(300 + 1000 * String(texto).length / v); // milisegundos en pantalla
export const ajustaV = (v, bien) => Math.max(MIN_V, Math.min(MAX_V, v * (bien ? 1.08 : .85)));
const TIPOS = ['palabra', 'palabra', 'busca', 'frase', 'memoria', 'palabra', 'busca', 'frase', 'palabra', 'memoria'];
// nivel: el de memoria visual (js/mente.js), que pone dos de los diez, con clase 'm'
// { tipo: 'palabra', muestra, options, correct } · { tipo: 'frase', muestra, prompt, options, correct } · { tipo: 'busca', correct, casillas }
export function vistazos(curso, nivel = curso) {
  const g = grupoDe(curso), palabras = shuffle(PALABRAS[g]), fr = shuffle(FRASES[g]), mem = memorias(nivel, 2);
  return TIPOS.map(tipo => {
    if (tipo === 'memoria') return mem.pop();
    if (tipo === 'frase') { const f = fr.pop(); return { tipo, muestra: f.frase, prompt: f.prompt, correct: f.correct, options: shuffle(f.options) }; }
    const l = palabras.pop(), correct = pick(l), otras = l.filter(x => x !== correct);
    if (tipo === 'palabra') return { tipo, muestra: correct, prompt: '¿Qué palabra era?', correct, options: shuffle(l) };
    const n = curso <= 1 ? 9 : 12, si = curso <= 1 ? 3 : 4;
    return { tipo, correct, casillas: shuffle([...Array(si).fill(correct), ...Array.from({ length: n - si }, (_, i) => otras[i % otras.length])]) };
  });
}

// ---- El texto de hoy ----
export const palabrasDe = t => t.split(/\s+/).filter(x => /[\p{L}\d]/u.test(x)).length;
const cortas = nivel => { const m = new Map(); for (const x of LECTURAS[nivel - 1].fichas) { const lee = x[x.length - 1]; if (!m.has(lee)) m.set(lee, []); m.get(lee).push({ prompt: x[0], correct: x[1], options: x.slice(1, -2), why: x[x.length - 2] }); } return [...m].map(([lee, preguntas], i) => ({ id: `n${nivel}.${i}`, titulo: '', parrafos: [lee.replace(/ \/ /g, '\n')], preguntas, nivel })); };
// Los de un curso: los largos y los cortos de sus dos niveles
export const textosDe = curso => ({ largos: LARGAS[curso - 1].map((t, i) => ({ ...t, id: `c${curso}.${i}`, nivel: curso * 2 })), cortos: [curso * 2 - 1, curso * 2].flatMap(cortas) });
export const textoPorId = id => { const m = /^([cn])(\d{1,2})\.\d{1,2}$/.exec(id || ''); if (!m || +m[2] < 1 || +m[2] > (m[1] === 'c' ? 6 : 12)) return null; const c = m[1] === 'c' ? +m[2] : Math.ceil(m[2] / 2), { largos, cortos } = textosDe(c); return [...largos, ...cortos].find(t => t.id === id) || null; };
const flojo = x => x[3] > 0 && x[2] / x[3] < .5;
// Uno largo y uno corto, por turnos. Si los dos últimos le han costado, cortos del curso anterior hasta que vuelvan a salirle. Primero los que no ha leído; después, el que hace más que leyó
export function textoDeHoy(p, curso) {
  const { leidos, medidas } = lectura(p), ult = medidas.slice(-2), cuesta = ult.length === 2 && ult.every(flojo), c = cuesta ? Math.max(1, curso - 1) : curso, { largos, cortos } = textosDe(c);
  const ultimo = Object.entries(leidos).sort((a, b) => b[1] - a[1])[0], tocaLargo = !cuesta && !(ultimo && ultimo[0][0] === 'c'), l = tocaLargo ? largos : cortos, nuevos = l.filter(t => !leidos[t.id]);
  return nuevos.length ? pick(nuevos) : l.slice().sort((a, b) => leidos[a.id] - leidos[b.id])[0];
}

// ---- Lo guardado: p.lectura = { v, k: textos leídos en total, leidos: { id: el número que hizo }, medidas: [[día, palabras por minuto, aciertos a la primera, preguntas]] } ----
const num = (x, a, b) => Number.isFinite(x) ? Math.max(a, Math.min(b, x)) : a, GUARDA = 40, DIA = /^\d{4}-\d{2}-\d{2}$/;
export function lectura(p, curso = 4) {
  const o = p.lectura && typeof p.lectura === 'object' && !Array.isArray(p.lectura) ? p.lectura : {}, le = o.leidos && typeof o.leidos === 'object' ? o.leidos : {};
  return { v: Number.isFinite(o.v) ? num(o.v, MIN_V, MAX_V) : EMPIEZA[curso], k: Math.round(num(o.k, 0, 1e6)),
    leidos: Object.fromEntries(Object.entries(le).filter(([id, n]) => /^[cn]\d{1,2}\.\d{1,2}$/.test(id) && Number.isFinite(n) && n > 0)),
    medidas: (Array.isArray(o.medidas) ? o.medidas : []).filter(x => Array.isArray(x) && DIA.test(x[0])).map(x => { const n = Math.round(num(x[3], 0, 9)); return [x[0], Math.round(num(x[1], 0, 400)), Math.round(num(x[2], 0, n)), n]; }).slice(-GUARDA) };
}
export const anotaV = (p, curso, v) => { p.lectura = { ...lectura(p, curso), v: Math.round(v * 100) / 100 }; };
// Palabras por minuto, si se ha leído de verdad: pasar la página sin leer o dejar el móvil a un lado no cuenta (0)
export const ritmoLectura = (palabras, segundos) => { const r = Math.round(60 * palabras / Math.max(.1, segundos)); return r >= 10 && r <= 350 ? r : 0; };
export function anotaTexto(p, curso, id, ppm, bien, de) { const x = lectura(p, curso); x.k++; x.leidos[id] = x.k; x.medidas = [...x.medidas, [localDay(), ppm, bien, de]].slice(-GUARDA); p.lectura = x; }

// ---- Para la familia ----
// Velocidad: la mediana de los tres últimos textos que entendió al menos a medias, y la de los tres primeros guardados si ya hay seis
const mediana = l => [...l].sort((a, b) => a - b)[l.length >> 1];
export function resumenLectura(p, desde) {
  const l = lectura(p).medidas, sem = l.filter(x => x[0] >= desde), utiles = l.filter(x => x[1] && !flojo(x)).map(x => x[1]);
  if (!sem.length) return null;
  const de = sem.reduce((s, x) => s + x[3], 0), bien = sem.reduce((s, x) => s + x[2], 0);
  return { textos: sem.length, bien, de, ppm: utiles.length ? mediana(utiles.slice(-3)) : 0, antes: utiles.length >= 6 ? mediana(utiles.slice(0, 3)) : 0 };
}
