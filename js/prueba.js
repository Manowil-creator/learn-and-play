// La prueba de nivel (v4.18), de Mates e Inglés: unas diez preguntas que suben o bajan según acierta, para que cada uno empiece en su sitio
// y no en el principio de su curso. Aquí, la lógica, sin pantalla (se prueba con node); la pantalla está en prueba-juego.js
import { localDay } from './progress.js';
import { temasDeNivel, daPorSabidos } from './dominio.js';
import { learnState, startLevel, topeNivel, preguntaDeGuia, huella } from './subjects.js';
import { shuffle } from './temario/util.js';

export const CON_PRUEBA = ['maths', 'ingles'];
const PASA = 3, FALLA = 2;  // un nivel se pasa con tres aciertos y no se pasa con dos fallos
const BAJA = 4;             // como mucho, dos cursos por debajo del suyo
export const MAX = 20;      // casi nunca se llega: suelen bastar entre 8 y 14
export const PREMIO = 5;    // estrellas por hacerla, salga lo que salga; una vez por materia y curso

// { n: nivel que se mira, ini, min, max, ok, mal, pasa: el más alto pasado, falla: el más bajo no pasado, hechas, usados: temas que ya han salido, vis: preguntas }
export function empieza(m, curso) {
  const ini = startLevel(m, curso);
  return { m, n: ini, ini, min: Math.max(1, ini - BAJA), max: topeNivel(curso), ok: 0, mal: 0, pasa: 0, falla: 99, hechas: 0, usados: [], vis: [] };
}
// Una pregunta del nivel que se mira, cada vez de un tema de los básicos. sirve(q): lo que se puede preguntar ahora (por ejemplo, sin sonido nada de escuchar)
export function siguiente(e, sirve = () => true) {
  const temas = temasDeNivel(e.m, e.n), min = temas.filter(x => x.t[3] === 'min'), l = shuffle(min.length > PASA ? min : temas), nuevos = l.filter(x => !e.usados.includes(`${e.n}:${x.id}`));
  for (const [exige, lista] of [[4, nuevos], [3, l], [2, l]]) for (const x of lista) for (let i = 0; i < 6; i++) {
    const q = preguntaDeGuia(e.m, e.n, x.id, e.vis);
    if (q.options.length >= exige && !q.ordena && !e.vis.includes(huella(q)) && sirve(q)) { e.usados.push(`${e.n}:${x.id}`); e.vis.push(huella(q)); return q; }
  }
  return preguntaDeGuia(e.m, e.n, l[0].id, e.vis);
}
export function responde(e, bien) {
  e.hechas++; if (bien) e.ok++; else e.mal++;
  if (e.ok < PASA && e.mal < FALLA) return e;
  if (e.ok >= PASA) { e.pasa = Math.max(e.pasa, e.n); e.n++; } else { e.falla = Math.min(e.falla, e.n); e.n--; }
  e.ok = e.mal = 0;
  return e;
}
export const acabada = e => e.pasa + 1 >= e.falla || e.n > e.max || e.n < e.min || e.hechas >= MAX;
// El nivel en el que empieza: el primero que no ha pasado
export const nivelFinal = e => Math.max(e.min, Math.min(e.max, e.pasa ? e.pasa + 1 : Math.min(e.falla, e.n)));

// ---- Lo guardado: p.prueba = { maths: { curso, dia, nivel } } o { curso, no: 1 } si dijo que ahora no ----
export function hecha(p, m, curso) {
  const x = p.prueba && typeof p.prueba === 'object' && Object.hasOwn(p.prueba, m) ? p.prueba[m] : null;
  if (!x || typeof x !== 'object' || x.curso !== String(curso)) return null;
  return x.no ? { no: true } : Number.isInteger(x.nivel) && x.nivel >= 1 && x.nivel <= 12 && /^\d{4}-\d{2}-\d{2}$/.test(x.dia) ? { nivel: x.nivel, dia: x.dia } : null;
}
const apunta = (p, m, x) => { p.prueba = { ...(p.prueba && typeof p.prueba === 'object' && !Array.isArray(p.prueba) ? p.prueba : {}), [m]: x }; };
// Ya ha practicado de verdad en este curso: diez respuestas o más en lecciones
export function enMarcha(L, m, curso) { return [startLevel(m, curso), startLevel(m, curso) + 1].flatMap(n => temasDeNivel(m, n)).reduce((s, x) => s + (L.dom[m][x.clave]?.v || 0), 0) >= 10; }
// Se le propone sola una vez, al ir a empezar su primera lección. En 1.º no: casi todos empiezan por el principio y aún están aprendiendo a leer
export const seOfrece = (p, m, curso) => CON_PRUEBA.includes(m) && +curso > 1 && !hecha(p, m, curso) && !enMarcha(learnState(p), m, curso);
export const ahoraNo = (p, m, curso) => apunta(p, m, { curso: String(curso), no: 1 });

// Coloca al niño. Cambia p; quien llama lo guarda. Quien ya va practicando nunca baja por la prueba. Los temas que se salta quedan «por confirmar»:
// no dan luces, premios ni porcentaje, y los repasos se los van preguntando. Devuelve { nivel, antes, premio }
export function coloca(p, e, curso) {
  const L = learnState(p), m = e.m, ini = startLevel(m, curso), antes = L.lvl[m] || ini, sale = nivelFinal(e), nivel = enMarcha(L, m, curso) ? Math.max(antes, sale) : sale, primera = !hecha(p, m, curso)?.nivel;
  L.lvl[m] = nivel; if (L.alto[curso] && nivel >= antes) delete L.alto[curso][m];
  daPorSabidos(L.dom, m, [...Array(Math.max(0, nivel - ini))].map((_, i) => ini + i));
  L.vis[m] = [...new Set([...(L.vis[m] || []), ...e.vis])].slice(-120);
  p.learn = L; apunta(p, m, { curso: String(curso), dia: localDay(), nivel: sale });
  if (primera) p.stars += PREMIO;
  return { nivel, antes, premio: primera ? PREMIO : 0 };
}
