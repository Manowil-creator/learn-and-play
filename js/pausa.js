// Lecciones a medias (v3.43): se guardan solas en cada pregunta, para poder parar, descansar y seguir por donde iban.
// Van fuera del progreso, en su propia clave: no entran en la copia de seguridad ni pueden venir de un archivo.
import { cursoActual, cursoDe, localDay } from './progress.js';
import { decir } from './speech.js';
import { avisa } from './voz.js';
import { late, paraReloj, segundosHoy } from './sesion.js';

const DURA = 3 * 86400000; // pasados tres días ya no se recuerda por dónde iba: se empieza otra
const actual = () => localStorage.getItem('learn-and-play-profile') || '';
const clave = (p = actual()) => 'lp-pausa' + (p ? '-' + p : '');
const lee = p => { try { const o = JSON.parse(localStorage.getItem(clave(p))); return o && typeof o === 'object' && !Array.isArray(o) ? o : {}; } catch { return {}; } };
const escribe = o => { try { Object.keys(o).length ? localStorage.setItem(clave(), JSON.stringify(o)) : localStorage.removeItem(clave()); } catch {} }; // sin sitio: la lección sigue, solo que no se guarda
// El repaso suelto de ayer no vale hoy: hoy puede tocar otra cosa. La sesión sí: se sigue por donde iba aunque sea otro día (v4.36)
const vale = (id, x, ahora, p = actual()) => x && typeof x === 'object' && x.e && x.curso === cursoDe(p) && ahora - x.t < DURA && x.t <= ahora + 60000 && (id !== 'repaso' || x.dia === localDay());

// id: 'mision', 'sesion' (la parte de Mates de la sesión de hoy), 'lectura' (la del día de Lectura), 'repaso', una materia ('maths') o una materia con su nivel de práctica ('maths:3')
export const idPausa = (materia, nivel) => (materia || 'repaso') + (nivel ? ':' + nivel : '');
export function guardaPausa(id, hechas, total, e) { if (['mision', 'sesion', 'lectura'].includes(id)) late(); const o = lee(); o[id] = { curso: cursoActual(), dia: localDay(), t: Date.now(), s: segundosHoy(), hechas, total, e }; escribe(o); }
export const pausa = id => { const x = lee()[id]; return vale(id, x, Date.now()) ? x : null; };
export function quitaPausa(id) { const o = lee(); delete o[id]; escribe(o); }
export const borraPausas = () => localStorage.removeItem(clave());
// Las que se pueden seguir, primero la última que se dejó: [{ id, hechas, total, dia }]. p: el jugador, si no es el de ahora
export const pausas = p => Object.entries(lee(p)).filter(([id, x]) => vale(id, x, Date.now(), p)).sort((a, b) => b[1].t - a[1].t).map(([id, { hechas, total, dia }]) => ({ id, hechas, total, dia }));

export const botonPausa = '<button id="pausa" class="ghost b-pausa" aria-label="Pausa"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="4" width="5" height="16" rx="1.5"/><rect x="14" y="4" width="5" height="16" rx="1.5"/></svg></button>';
// Pantalla de descanso. seguir: vuelve a la misma pregunta; salir: a otra cosa, con la lección guardada
export function pantallaPausa(el, { icono, hechas, total, seguir, salir }) {
  decir([]); paraReloj();
  el.innerHTML = `<section class="game-screen celebration en-pausa"><div class="burst">${icono}</div><h2>En pausa</h2><p class="resumen">Descansa lo que quieras. Tu sitio está guardado.</p><p>Llevas ${hechas} de ${total}.</p><div class="lbar"><i style="width:${Math.round(hechas / total * 100)}%"></i></div><div class="row"><button id="seguir" class="play-big">▶ Seguir</button><button id="salir" class="ghost">Hacer otra cosa</button></div></section>`;
  el.querySelector('#seguir').onclick = seguir; el.querySelector('#salir').onclick = salir;
  window.scrollTo({ top: 0 });
  avisa(['En pausa.', 'Descansa lo que quieras. Tu sitio está guardado.']);
}
