// El informe por correo a la familia (v4.32): lo que la app resume de cada jugador para que el correo lo cuente (supabase/correo-familia.sql).
// Solo viaja si un adulto ha entrado en la cuenta de familia, y solo se guarda si ha activado algún correo. Sin el nombre: el alias, si lo tiene.
import { localDay, diario, diasDe, limpiaNombre } from './progress.js';
import { learnState } from './subjects.js';
import { sesiones } from './sesion.js';
import { aprendidosDesde } from './dominio.js';
import { casaDe } from './guias/casa.js';
import { CHARACTERS } from './characters.js';
import { SUBJ, semanaDe } from './familia.js';

const DIAS = 10, TEMAS = 12, NOMBRE = Object.fromEntries(SUBJ.map(([id, , n]) => [id, n]));
const tema = (mat, que) => ({ q: que[0].toUpperCase() + que.slice(1), m: /ingl[eé]s/i.test(que) ? '' : NOMBRE[mat] });
// d: por día, l lecciones y misiones, s si acabó la sesión, t minutos, b aciertos a la primera de n · a: aprendido, con su día · x: le cuesta · i: idea para casa · u: último día
export function informeDe(p, curso = '') {
  const L = learnState(p), D = diario(p), S = sesiones(p), dias = [...Array(DIAS)].map((_, i) => localDay(-i)), hechos = diasDe(p), d = {}, a = [], vistos = new Set();
  for (const dia of dias) {
    if (hechos.includes(dia)) { const s = S[dia]; d[dia] = { l: (L.hist[dia] || 0) + ((D[dia] || {}).mision || 0), ...(s ? { s: 1, t: Math.max(1, Math.round(s.t / 60)), b: s.b, n: s.n } : {}) }; }
    for (const [mat] of SUBJ) for (const { id } of aprendidosDesde(L.dom, mat, dia)) { const k = `${mat}:${id}`, c = casaDe(mat, id); if (!c || vistos.has(k)) continue; vistos.add(k); if (a.length < TEMAS) a.push({ d: dia, ...tema(mat, c.que) }); }
  }
  const s = semanaDe(p), ayuda = s.cuesta[0] || s.casi || s.aprendidos[0];
  return { n: limpiaNombre(p.alias), pj: (CHARACTERS.find(c => c.id === p.personaje) || CHARACTERS[0]).name, c: String(curso), u: hechos.at(-1) || '', d, a, x: s.cuesta.slice(0, 3).map(c => tema(c.mat, c.que)), i: ayuda ? ayuda.idea : '' };
}
