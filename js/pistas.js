// Las pistas de los juegos de pensar (v4.14): cinco al día, las mismas para Enigmas, Inventos, Tuerca y los retos de ajedrez.
// Resolver algo nuevo sin pistas devuelve una, así que no hay que esperar al día siguiente para seguir.
// Las lecciones no gastan: allí las pistas son parte de enseñar. Las partidas de ajedrez y damas llevan sus tres aparte.
import { load, save, localDay } from './progress.js';
import { icon } from './art.js';

export const PISTAS = 5;
export const SIN_PISTAS = 'No te quedan pistas. Resuelve algo nuevo sin ayuda y ganas una. Mañana tendrás más.';
export const MAS_PISTA = `<span class="ti-junto mas-pista">${icon('bulb', 'art-icon', 'Una pista más')}</span>`;

// p.pistas = { dia, g: gastadas ese día, v: { clave: pistas vistas en ese nivel } }. Se valida: puede venir de un archivo importado
const entero = (v, max) => Number.isInteger(v) ? Math.min(max, Math.max(0, v)) : 0;
function hoy(p) {
  const d = p.pistas, dia = localDay(); if (!d || typeof d !== 'object' || d.dia !== dia) return { dia, g: 0, v: {} };
  return { dia, g: entero(d.g, PISTAS), v: Object.fromEntries(Object.entries(d.v && typeof d.v === 'object' ? d.v : {}).filter(([k, n]) => /^[a-z]:[\w-]+$/.test(k) && entero(n, 99)).map(([k, n]) => [k, entero(n, 99)])) };
}
export const quedan = p => PISTAS - hoy(p).g;
export const vistas = (p, clave) => hoy(p).v[clave] || 0;
export function gasta(clave) { const p = load(), d = hoy(p); if (d.g >= PISTAS) return false; d.g++; d.v[clave] = (d.v[clave] || 0) + 1; p.pistas = d; save(p); return true; }
// La pista no ha servido de nada (era la misma, o ya estaba hecho): se devuelve
function devuelve(clave) { const p = load(), d = hoy(p); d.g = Math.max(0, d.g - 1); if (!--d.v[clave]) delete d.v[clave]; p.pistas = d; save(p); }
// Al resolver algo nuevo sin pistas. Cambia p; quien llama lo guarda. Dice si ha recuperado una
export function recupera(p, clave) { const d = hoy(p); if (!d.g || d.v[clave]) return false; d.g--; p.pistas = d; return true; }

export const cuentaPistas = () => {
  const n = quedan(load()); return `<p class="hint pistas-hoy">${icon('bulb')} <span>${n ? `Te ${n === 1 ? 'queda' : 'quedan'} <b>${n} ${n === 1 ? 'pista' : 'pistas'}</b> para hoy.` : '<b>Hoy ya no te quedan pistas.</b>'} Si resuelves algo nuevo sin usarlas, ganas una.</span></p>`;
};
export function pintaBoton(b, texto = 'Pista') { const n = quedan(load()); b.querySelector('small').textContent = texto === 'Pista' ? `Pista ${n}` : texto; b.setAttribute('aria-label', `${texto}. Te quedan ${n} pistas`); b.classList.toggle('sin', !n); }

// Botón de pista de Enigmas e Inventos. pista(): la hace y devuelve su texto; di: la dice; usada(sí o no): si el nivel ya cuenta como hecho con ayuda
const gratis = t => /^(Ya |Espera |Así está bien)/.test(t); // «Ya está lista», «Espera a que pare la bola»: no ayudan a resolver
export function botonPista(b, { clave, caja, pista, di, usada }) {
  // El tablero, sin lo que solo está marcado o elegido
  const foto = () => caja.innerHTML.replace(/\s*\b(ojo|sel)\b/g, '').replace(/ class="\s*"/g, ''); let ultima = null;
  pintaBoton(b);
  b.onclick = () => {
    const antes = foto(), n = vistas(load(), clave);
    if (!gasta(clave)) return di(ultima?.senala && ultima.foto === antes ? ultima.t : SIN_PISTAS);
    usada(true); const t = pista(), ahora = foto(); if (!t) return; // la pista lo ha terminado
    if (gratis(t) || ultima && ultima.t === t && ultima.foto === ahora) { devuelve(clave); usada(n > 0); }
    ultima = { t, foto: ahora, senala: antes === ahora }; pintaBoton(b); di(t);
  };
}
