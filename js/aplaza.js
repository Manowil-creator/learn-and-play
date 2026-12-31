// Temas que aún no ha dado en clase (v4.69): se guardan para más adelante y mientras tanto no salen en ningún sitio. Sin pantalla.
// Se apuntan desde la pregunta («Aún no lo he dado») o desde Familia, en learn.apl = { materia: { tema: { d, n, c } } }
// d: hasta qué día espera; n: veces que se ha aplazado (cada vez espera más); c: si es de un curso más alto, espera hasta que esté en él
import { localDay, cursoActual } from './progress.js';
import { comprobado, temasDeNivel } from './dominio.js';
import { TEMARIO } from './temario/index.js';
import { guia, idGuia, nombreGuia } from './guias/index.js';

const ESPERA = 30, MAX = 3; // días, por las veces que se ha aplazado
// Lo que no se puede hacer sin saber antes el tema: si espera uno, esperan también los suyos que no sepa ya
const SIGUE = Object.fromEntries(Object.entries({
  grupos: 'tabla1 grupos3', tabla1: 'tablas', tablas: 'dividir multiplicar problemas2 inversas propiedades4', grupos3: 'tablas',
  repartir: 'dividir division3 queCuenta3 problemas2 parteDe', dividir: 'division3 queCuenta3 problemas2 inversas parteDe doble3 divResto fraccionDe', divResto: 'prueba4 dividir2', dividir2: 'dividir3',
  multiplicar: 'problemas4 multiplicar2', llevar999: 'sumar999 restar999', fraccion: 'fraccion3 parteDe ordenFrac4 fraccionDe', fraccionDe: 'fracDe5', equivalentes: 'fracSuma', fracSuma: 'fracDistinta',
  decimas: 'decMayor milesimas5', decMayor: 'decSuma decDiez', decSuma: 'decPor5', decPor5: 'decMultiplicar divDec6', negativos: 'enteros6', porcentajes: 'tresFormas rebajas porcen6 intereses6', potencias: 'potencias6 raices',
}).map(([k, v]) => [k, v.split(' ')]));

const DIA = /^\d{4}-\d{2}-\d{2}$/, obj = x => x && typeof x === 'object' && !Array.isArray(x);
const activo = x => x.d > localDay() || x.c > +cursoActual();
const sabe = (L, m, id) => Object.entries(L.dom[m]).some(([k, e]) => k.split(':')[1] === id && comprobado(e));
// Lo guardado puede venir de un archivo importado
export function aplOk(o, materias) {
  const r = {};
  if (obj(o)) for (const m of materias) if (obj(o[m])) { r[m] = {}; for (const [id, x] of Object.entries(o[m])) if (guia(m, id) && obj(x) && DIA.test(x.d)) r[m][id] = { d: x.d, n: Math.max(1, Math.min(MAX, Math.round(x.n) || 1)), ...(Number.isInteger(x.c) && x.c >= 1 && x.c <= 6 ? { c: x.c } : {}) }; }
  return r;
}
// Los temas de una materia que ahora no se le pueden preguntar: los aplazados y los que dependen de ellos
export function sinDar(L, m) {
  const s = new Set(), mete = id => { if (s.has(id)) return; s.add(id); if (m === 'maths') (SIGUE[id] || []).forEach(x => { if (!sabe(L, m, x)) mete(x); }); };
  for (const [id, x] of Object.entries((L.apl || {})[m] || {})) if (activo(x)) mete(id);
  return s;
}
const conNombre = (m, tema) => TEMARIO[m].flatMap(n => n.temas).filter(t => t[0] === tema).map(t => t[2]);
// Se puede aplazar lo que aún no ha demostrado saber. La lectura no es un tema de clase
export const aplazable = (L, m, id) => !!guia(m, id) && id !== 'lectura' && !sabe(L, m, id);
// Aplaza un tema. Cambia L. Se olvida lo que falló de él y de los que esperan con él: cuando vuelva, se le explica desde el principio
export function aplaza(L, m, id, nivel) {
  const l = L.apl[m] = L.apl[m] || {}, n = Math.min(MAX, (l[id] ? l[id].n : 0) + 1), c = Math.ceil(nivel / 2);
  l[id] = { d: localDay(ESPERA * n), n, ...(c > +cursoActual() ? { c } : {}) };
  const no = sinDar(L, m), D = L.dom[m], fuera = x => no.has(x);
  for (const k of Object.keys(D)) if (fuera(k.split(':')[1]) && !comprobado(D[k])) delete D[k];
  for (const k of ['guias', 'cuentos']) if (L[k][m]) L[k][m] = L[k][m].filter(x => !fuera(x));
  if (L.rep[m]) L.rep[m] = L.rep[m].filter(q => !fuera(idGuia(m, q)));
  if (L.miss[m]) L.miss[m] = L.miss[m].filter(x => { const l = conNombre(m, (/^§([^§]*)§/.exec(x) || [])[1]); return !l.length || !l.every(fuera); }); // solo llevan el nombre del tema, y lo pueden compartir varios
}
// Ya lo ha dado: vuelve a salir como un tema nuevo
export function retoma(L, m, id) { if (L.apl[m]) delete L.apl[m][id]; }
// Para la familia: [{ m, id, nombre, d, c, con: [temas que esperan con él] }]
export const aplazados = L => Object.keys(L.apl).flatMap(m => Object.entries(L.apl[m]).filter(([, x]) => activo(x)).map(([id, x]) => ({ m, id, nombre: nombreGuia(m, id), ...x, con: [...sinDar({ ...L, apl: { [m]: { [id]: x } } }, m)].filter(y => y !== id) })));
// Los que podrían salirle pronto en una materia y aún no sabe: los de su nivel, el anterior y el siguiente
export function porVenir(L, m, lvl) {
  const no = sinDar(L, m);
  return [lvl - 1, lvl, lvl + 1].filter(n => n > 0 && n <= 12).flatMap(n => temasDeNivel(m, n)).filter((x, i, l) => aplazable(L, m, x.id) && !no.has(x.id) && l.findIndex(y => y.id === x.id) === i);
}
