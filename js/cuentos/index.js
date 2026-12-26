// Los cuentos que explican un tema la primera vez que sale (v4.13). Cada uno sirve para uno o varios temas y se dibuja con js/cuentos/escena.js.
import { paraVoz } from '../speech.js';
import { CUENTOS_MATES } from './mates.js';
import { CUENTOS_INGLES } from './ingles.js';
import { CUENTOS_LENGUA } from './lengua.js';
import { CUENTOS_NATURA } from './natura.js';
import { CUENTOS_SOCIALES } from './sociales.js';

export const CUENTOS = { maths: CUENTOS_MATES, ingles: CUENTOS_INGLES, lengua: CUENTOS_LENGUA, natura: CUENTOS_NATURA, sociales: CUENTOS_SOCIALES };
export const cuento = (materia, id) => (CUENTOS[materia] || []).find(c => c.temas.includes(id)) || null;
// Un cuento cuenta como visto para todos sus temas: no se repite al llegar al siguiente
export const cuentoVisto = (L, materia, id) => { const c = cuento(materia, id), l = (L.cuentos || {})[materia] || []; return !!c && c.temas.some(t => l.includes(t)); };
export const anotaCuento = (L, materia, id) => { L.cuentos[materia] = [...new Set([...(L.cuentos[materia] || []), id])]; };
// Lo que se dice en inglés lleva entre asteriscos la parte importante
export const enLimpio = s => s.replace(/\*/g, '');
// Todo lo que un cuento dice en voz alta, para grabarlo. Lo que va en inglés, como [texto, 'en-GB']
export const textosCuento = c => c.v.flatMap(({ t, en, haz: h }) => [paraVoz(t), en && [enLimpio(en), 'en-GB'], ...(h ? [h.p, h.pista, h.si].map(paraVoz) : [])].filter(Boolean));
