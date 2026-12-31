// La casa del héroe (v4.6): la pestaña Yo. Un cuarto con su héroe, la librería de lo que sabe, la vitrina de premios y los objetos que se ganan aprendiendo.
// Los objetos no se compran: salen de lo que el progreso ya guarda (luces del valle y medallas de los talleres). Solo se apunta cuáles prefiere guardar (p.casa).
import { artPath } from './art.js';
import { characterArt } from './characters.js';
import { trofeoSVG } from './rivales.js';
import { trofeos } from './campeonatos.js';
import { medallas } from './logros.js';
import { learnState } from './subjects.js';
import { cuantosGanados } from './dominio.js';
import { cursoActual, perfilActual } from './progress.js';

const T = 'stroke="var(--tinta)" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';
// id, dibujo, nombre, [x, y, tamaño] en un cuarto de 400 x 320, y cómo se gana: m y luces (temas encendidos en esa materia) o medalla e ir (un taller)
export const COSAS = [
  { id: 'mundo', d: 'globe-showing-europe-africa', n: 'Bola del mundo', en: [32, 77, 34], m: 'ingles', luces: 1 },
  { id: 'balanza', d: 'balance-scale', n: 'Balanza', en: [276, 236, 46], m: 'maths', luces: 1 },
  { id: 'libros', d: 'books', n: 'Montón de libros', en: [34, 268, 44], m: 'lengua', luces: 1 },
  { id: 'girasol', d: 'sunflower', n: 'Girasol', en: [116, 212, 48], m: 'natura', luces: 1 },
  { id: 'mapa', d: 'world-map', n: 'Mapa', en: [122, 66, 54], m: 'sociales', luces: 1 },
  { id: 'faro', d: 'own:lighthouse', n: 'Faro pequeño', en: [70, 74, 40], m: 'ingles', luces: 5 },
  { id: 'cohete', d: 'rocket', n: 'Cohete', en: [326, 58, 42], m: 'maths', luces: 5 },
  { id: 'pergamino', d: 'scroll', n: 'Pergamino', en: [280, 108, 38], m: 'lengua', luces: 5 },
  { id: 'tortuga', d: 'turtle', n: 'Tortuga', en: [90, 292, 42], m: 'natura', luces: 5 },
  { id: 'telescopio', d: 'telescope', n: 'Telescopio', en: [318, 270, 54], m: 'sociales', luces: 5 },
  { id: 'tuerca', d: 'own:robot', n: 'Mini Tuerca', en: [140, 290, 42], medalla: 'programar', ir: 'programar', que: 'El robot Tuerca' },
  { id: 'tienda', d: 'own:tienda', n: 'Tienda de juguete', en: [370, 284, 48], medalla: 'dinero', ir: 'dinero', que: 'Mi tienda' },
  { id: 'llave', d: 'key', n: 'Llave secreta', en: [367, 63, 32], medalla: 'enigmas', ir: 'enigmas', que: 'La mansión' },
  { id: 'escudo', d: 'own:escudo', n: 'Escudo', en: [280, 52, 44], medalla: 'internet', ir: 'internet', que: 'Escudo en la red' },
  { id: 'globo', d: 'own:globo', n: 'Globo volador', en: [46, 28, 44], medalla: 'inventos', ir: 'inventos', que: 'El taller de inventos' },
  { id: 'flauta', d: 'flute', n: 'Flauta', en: [232, 290, 42], medalla: 'musica', ir: 'musica', que: 'Música y flauta' },
];
export const cosasDe = p => {
  const D = learnState(p).dom, M = Object.fromEntries(medallas(p).map(m => [m.id, m.rango])), fuera = new Set(Array.isArray(p.casa) ? p.casa : []);
  return COSAS.map(c => { const tiene = c.m ? cuantosGanados(D, c.m) : 0; return { ...c, faltan: c.m ? Math.max(0, c.luces - tiene) : 0, ganada: c.m ? tiene >= c.luces : M[c.medalla] > 0, puesta: !fuera.has(c.id) }; });
};
// Pone o guarda un objeto. Cambia p (quien llama lo guarda)
export function cambiaCosa(p, id) {
  const l = (Array.isArray(p.casa) ? p.casa : []).filter(x => COSAS.some(c => c.id === x));
  p.casa = l.includes(id) ? l.filter(x => x !== id) : [...l, id];
}
// Lo ganado que aún no ha visto en su cuarto. Se apunta en este dispositivo, como las luces del valle
const clave = () => 'lp-casa-' + perfilActual(), ganadas = p => cosasDe(p).filter(c => c.ganada);
export function cosasNuevas(p) {
  let antes = null; try { antes = JSON.parse(localStorage.getItem(clave())); } catch {}
  return Array.isArray(antes) ? ganadas(p).filter(c => !antes.includes(c.id)) : [];
}
export const cosasVistas = p => { try { localStorage.setItem(clave(), JSON.stringify(ganadas(p).map(c => c.id))); } catch {} };

const LOMOS = ['rojo', 'azul', 'amar', 'verde', 'morado', 'naranja'];
// Un libro por tema aprendido, hasta llenar los tres estantes
const libreria = n => `<g data-pestana="sabe" class="c-toca"><rect x="10" y="94" width="84" height="146" rx="5" fill="var(--naranja)" ${T}/>${[0, 1, 2].map(e => `<rect x="17" y="${101 + e * 45}" width="70" height="38" fill="var(--amar2)" ${T}/>${Array.from({ length: Math.min(6, Math.max(0, n - e * 6)) }, (_, i) => `<rect x="${20 + i * 11}" y="${108 + e * 45 + (i * 5 + e) % 3 * 3}" width="10" height="${31 - (i * 5 + e) % 3 * 3}" fill="var(--${LOMOS[(i + e * 2) % 6]})" stroke="var(--tinta)" stroke-width="2"/>`).join('')}`).join('')}</g>`;
function vitrina(p) {
  const t = [...trofeos(p)].sort((a, b) => (b.ganado > 0) - (a.ganado > 0)).slice(0, 3), m = medallas(p).filter(x => x.rango).sort((a, b) => b.rango - a.rango).slice(0, 6), C = ['', 'amar2', 'gris2', 'amar'];
  return `<g data-pestana="medallas" class="c-toca"><rect x="304" y="80" width="88" height="160" rx="6" fill="var(--morado)" ${T}/><rect x="311" y="88" width="74" height="144" fill="var(--azulc)" ${T}/><path d="M311 136H385M311 184H385" ${T}/>
    ${t.map((x, i) => `<svg x="${312 + i * 24}" y="106" width="24" height="28" overflow="visible">${trofeoSVG(x.id, 26, x.ganado > 0)}</svg>`).join('')}
    ${Array.from({ length: 6 }, (_, i) => { const x = 324 + i % 3 * 24, y = 162 + Math.floor(i / 3) * 48, k = m[i]; return k ? `<circle cx="${x}" cy="${y}" r="10" fill="var(--blanco)" stroke="var(--${C[k.rango]})" stroke-width="5"/><circle cx="${x}" cy="${y}" r="12.5" fill="none" stroke="var(--tinta)" stroke-width="2"/>` : `<circle cx="${x}" cy="${y}" r="10" fill="none" stroke="var(--gris2)" stroke-width="3" stroke-dasharray="4 4"/>`; }).join('')}
    <path d="M318 224L340 94" stroke="var(--blanco)" stroke-width="6" opacity=".55"/></g>`;
}
export function cuartoSVG(p, personaje) {
  const noche = +cursoActual() >= 5, D = learnState(p).dom, temas = ['ingles', 'maths', 'lengua', 'natura', 'sociales'].reduce((s, m) => s + cuantosGanados(D, m), 0), nuevas = new Set(cosasNuevas(p).map(c => c.id));
  const cielo = noche ? `<rect x="164" y="24" width="86" height="82" fill="var(--tinta2)" ${T}/><path d="M218 38a14 14 0 1 0 14 20a12 12 0 0 1-14-20" fill="var(--amar)" ${T}/><g fill="var(--blanco)"><circle cx="180" cy="42" r="2.5"/><circle cx="196" cy="60" r="2"/><circle cx="182" cy="76" r="2"/></g>`
    : `<rect x="164" y="24" width="86" height="82" fill="var(--cielo)" ${T}/><circle cx="230" cy="44" r="10" fill="var(--amar)" ${T}/>`;
  return `<svg class="cuarto" viewBox="0 0 400 320" aria-hidden="true"><rect x="-600" y="-400" width="1600" height="640" fill="var(--${noche ? 'moradoc' : 'amarc'})"/>${Array.from({ length: 40 }, (_, i) => `<path d="M${-590 + i * 40} -400V236" stroke="var(--blanco)" stroke-width="10" opacity=".6"/>`).join('')}
    <rect x="-600" y="236" width="1600" height="500" fill="var(--naranja)"/><path d="M-600 236H1000" ${T}/><path d="M-600 264H1000M-600 296H1000" stroke="var(--naranja2)" stroke-width="2" opacity=".5"/>
    ${cielo}<path d="M164 92Q190 78 214 90T250 88V106H164Z" fill="var(--natura)" ${T}/><path d="M207 24V106M164 65H250" ${T}/><path d="M156 110H258" stroke="var(--tinta)" stroke-width="7" stroke-linecap="round"/>
    ${libreria(temas)}${vitrina(p)}<ellipse cx="200" cy="262" rx="92" ry="22" fill="var(--rojo)" ${T}/><ellipse cx="200" cy="262" rx="70" ry="14" fill="none" stroke="var(--amar)" stroke-width="4"/>
    ${cosasDe(p).filter(c => c.ganada && c.puesta).map(({ id, d, en: [x, y, t] }) => `${nuevas.has(id) ? `<circle cx="${x}" cy="${y}" r="${t * .68}" fill="var(--amar)" class="c-brillo"/>` : ''}<image data-pestana="cosas" class="c-toca" href="${artPath(d)}" x="${x - t / 2}" y="${y - t / 2}" width="${t}" height="${t}"/>`).join('')}
    <svg data-pestana="heroe" class="c-toca" x="112" y="130" width="176" height="138">${characterArt(personaje, 'c-heroe')}</svg></svg>`;
}
