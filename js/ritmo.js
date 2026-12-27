// A qué ritmo responde cada niño (v3.43). Se mide sin que lo vea: no hay reloj, ni cambia las estrellas, los temas aprendidos o el nivel.
// Lo que se guarda no son segundos sino la proporción entre lo que ha tardado y lo que cabe esperar de esa pregunta en su curso:
// 1 es lo esperado, 0,5 la mitad, 2 el doble. Así se pueden comparar una lectura y una suma. Las cifras son orientativas.
import { cursoActual } from './progress.js';

export const MEDIDAS = 40;             // por materia: las últimas
const LETRAS = [0, 4, 6, 8, 9.5, 11, 12]; // letras que lee por segundo en cada curso (de unas 45 palabras por minuto en 1.º a unas 130 en 6.º)
const PIENSA = { maths: 7 }, OTRAS = 4;   // segundos para pensar y tocar
const MODO = { elegir: () => 0, numero: () => 3, escribir: n => 3 + n * .8, piezas: n => 2 + n * 1.2, columna: n => 4 + n * 4 }; // n: letras, fichas o cifras
const HABLA = 13;                         // letras por segundo de la voz
const MIN = .05, MAX = 8;                 // más allá no es un ritmo: tocó sin querer o dejó el móvil

export function esperado({ materia, letras = 0, figura = false, modo = 'elegir', n = 0, oye = 0 }, curso = +cursoActual()) {
  return (PIENSA[materia] || OTRAS) + letras / LETRAS[curso] + (figura ? 2 : 0) + MODO[modo](n) + oye / HABLA;
}
export const letrasDe = (...l) => l.flat().filter(x => x !== undefined && x !== null).join(' ').replace(/<[^>]*>/g, '').length;

// Reloj de una pregunta: no cuenta el rato con la app en segundo plano
let fuera = 0, desde = 0;
if (typeof document !== 'undefined' && document.addEventListener) document.addEventListener('visibilitychange', () => { if (document.hidden) desde = Date.now(); else if (desde) { fuera += Date.now() - desde; desde = 0; } });
export function reloj() { const ini = Date.now(), f = fuera; return () => (Date.now() - ini - (fuera - f)) / 1000; }
// Proporción de una respuesta, o null si no sirve para medir
export const proporcion = (segundos, espera) => { const r = segundos / espera; return r >= MIN && r <= MAX ? Math.round(r * 100) / 100 : null; };
export const PRISA = .3; // con menos de esto no ha dado tiempo a leerla

// ---- Lo guardado: p.ritmo = { materia: [[proporción, bien, tema], …] } ----
const MATERIAS = ['ingles', 'maths', 'lengua', 'natura', 'sociales'], ID = /^[a-zA-Z][a-zA-Z0-9]{0,24}$/;
export function medidas(p) {
  const o = p.ritmo && typeof p.ritmo === 'object' ? p.ritmo : {};
  return Object.fromEntries(MATERIAS.map(m => [m, (Array.isArray(o[m]) ? o[m] : []).filter(x => Array.isArray(x) && Number.isFinite(x[0]) && x[0] >= MIN && x[0] <= MAX).map(x => [x[0], x[1] ? 1 : 0, typeof x[2] === 'string' && ID.test(x[2]) ? x[2] : '']).slice(-MEDIDAS)]));
}
// Cambia p; quien llama lo guarda. bien: a la primera y sin pista
export function anotaRitmo(p, materia, r, bien, tema = '') {
  if (r === null || r === undefined || !MATERIAS.includes(materia)) return;
  const M = medidas(p); M[materia] = [...M[materia], [r, bien ? 1 : 0, tema || '']].slice(-MEDIDAS);
  p.ritmo = Object.fromEntries(Object.entries(M).filter(([, l]) => l.length));
}

// ---- Qué significa ----
export const HACEN_FALTA = 20;              // respuestas para decir algo
const POR_MATERIA = 10, POR_TEMA = 4;
const RAPIDO = .6, LENTO = 1.6;             // en general, frente a lo esperado de su curso
const MAS_RAPIDO = .7, MAS_LENTO = 1.4;     // una materia o un tema, frente a su propio ritmo
const BIEN = .75, FLOJO = .6;               // aciertos a la primera
const mediana = l => { const s = [...l].sort((a, b) => a - b), k = s.length >> 1; return s.length % 2 ? s[k] : (s[k - 1] + s[k]) / 2; };
const acierto = l => l.filter(x => x[1]).length / l.length;
// { faltan } si aún hay pocas; si no, { ritmo: 'rapido' | 'normal' | 'lento', acierto: 'bien' | 'medio' | 'flojo', materias: [{ mat, ritmo }], despacio: [{ mat, id }] }
// despacio: temas que acierta, pero tardando más de lo suyo: los sabe y le falta soltura
export function interpreta(p) {
  const M = medidas(p), todas = Object.values(M).flat();
  if (todas.length < HACEN_FALTA) return { faltan: HACEN_FALTA - todas.length };
  // Cada materia pesa lo mismo: si no, el ritmo general sería el de la que más practica
  const suyas = Object.values(M).filter(l => l.length >= 5).map(l => mediana(l.map(x => x[0]))), m = mediana(suyas.length ? suyas : todas.map(x => x[0])), a = acierto(todas);
  const materias = Object.entries(M).filter(([, l]) => l.length >= POR_MATERIA).map(([mat, l]) => { const r = mediana(l.map(x => x[0])) / m; return { mat, ritmo: r <= MAS_RAPIDO ? 'rapido' : r >= MAS_LENTO ? 'lento' : 'normal' }; });
  const despacio = Object.entries(M).flatMap(([mat, l]) => { const t = {}; for (const x of l) if (x[2]) (t[x[2]] = t[x[2]] || []).push(x); return Object.entries(t).filter(([, s]) => s.length >= POR_TEMA && acierto(s) >= BIEN).map(([id, s]) => ({ mat, id, r: mediana(s.map(x => x[0])) / m })).filter(x => x.r >= MAS_LENTO); }).sort((x, y) => y.r - x.r).map(({ mat, id }) => ({ mat, id }));
  return { ritmo: m <= RAPIDO ? 'rapido' : m >= LENTO ? 'lento' : 'normal', acierto: a >= BIEN ? 'bien' : a < FLOJO ? 'flojo' : 'medio', materias, despacio };
}
// Para la familia: una frase con el ritmo y otra con qué hacer
export const FRASES = {
  rapido: { bien: 'Responde rápido y acierta: lo que está viendo le resulta fácil.', medio: 'Responde rápido y acierta más de la mitad. Si se para un poco más, acertará más.', flojo: 'Responde muy rápido y falla bastante: puede que no lea la pregunta entera. Pedidle que la lea en voz alta antes de tocar.' },
  normal: { bien: 'Responde a buen ritmo y acierta.', medio: 'Responde a buen ritmo. Aún falla algunas, que es lo normal al aprender.', flojo: 'Responde a buen ritmo, pero falla bastante. Le vendrá bien hacer alguna lección con vosotros.' },
  lento: { bien: 'Se toma su tiempo y acierta. Va bien: la soltura llega con la práctica, no hace falta meterle prisa.', medio: 'Se toma su tiempo. Dejadle pensar: la rapidez llega cuando el tema se sabe bien.', flojo: 'Tarda y falla bastante: ahora mismo le cuesta. Mejor ratos cortos, con pausas y con alguien al lado.' },
};
