// El mapa de pantallas de la moto (v4.41): un camino que serpentea, con las medallas de cada pantalla. Se toca una y se corre.
import { pinta } from './moto-garaje.js';
import { esJefe } from './moto-jefes.js';

const K = '#1d1440';
const estrella = si => `<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3l4 8.6 9.4 1.2-6.9 6.5 1.8 9.3L16 24l-8.3 4.6 1.8-9.3-6.9-6.5L12 11.6z" fill="${si ? '#ffd23f' : '#554d78'}" stroke="${K}" stroke-width="2.5" stroke-linejoin="round"/></svg>`;
export const ESTRELLA = estrella(true).replace('#ffd23f', '#ff8a3d').replace('<svg', '<svg class="moneda"');
const CANDADO = `<svg viewBox="0 0 24 26" aria-hidden="true"><path d="M6 12V8a6 6 0 0 1 12 0v4" fill="none" stroke="${K}" stroke-width="3.4"/><rect x="3" y="11" width="18" height="13" rx="3.5" fill="${K}"/></svg>`;
const CORONA = `<svg class="mm-jefe" viewBox="0 0 40 28" aria-hidden="true"><path d="M5 25L2 7l10 7 8-12 8 12 10-7-3 18z" fill="#ffd23f" stroke="${K}" stroke-width="3" stroke-linejoin="round"/></svg>`;
// Los cuatro ambientes, en el mismo orden que MUNDOS de moto.js: [campo, orilla, dibujo]
const pino = (c, l) => `<path d="M0 0v-9" stroke="#6d4327" stroke-width="6"/><path d="M-19-7L0-42 19-7z" fill="${c}" stroke="${K}" stroke-width="3" stroke-linejoin="round"/><path d="M-9-26L0-42 9-26z" fill="${l}"/>`;
export const AMBIENTE = [
  ['#84d06d', '#5fae58', `<path d="M0 0v-14" stroke="#7a4b2a" stroke-width="7"/><circle cy="-28" r="17" fill="#3d9a4a" stroke="${K}" stroke-width="3"/><circle cx="-5" cy="-33" r="6" fill="#74cc68"/>`],
  ['#e2eff9', '#b5d3ea', pino('#2f9165', '#ffffff')],
  ['#f0cd82', '#d9a95a', `<path d="M0 0v-34M0-10h-12v-11M0-15h12v-11" fill="none" stroke="${K}" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/><path d="M0 0v-34M0-10h-12v-11M0-15h12v-11" fill="none" stroke="#3ba676" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>`],
  ['#3a3f8a', '#25275e', `<path d="M0 0v-40" stroke="${K}" stroke-width="7"/><circle cy="-44" r="17" fill="#ffe066" fill-opacity=".35"/><circle cy="-44" r="9" fill="#ffe066" stroke="${K}" stroke-width="3"/>`],
];
// Los mercados de Corta la fruta, en el orden de MUNDOS de frutas.js
const PUESTO = (a, b) => `<path d="M-17 0v-26M17 0v-26" stroke="${K}" stroke-width="5"/><path d="M-22-10h44v10h-44z" fill="#e7ad69" stroke="${K}" stroke-width="3"/><path d="M-20-40h40l6 14h-52z" fill="${a}" stroke="${K}" stroke-width="3" stroke-linejoin="round"/><path d="M-7-40h14l2 14h-18z" fill="${b}"/>`;
export const MERCADOS = [['#e9b876', '', PUESTO('#e8483f', '#fff4df')],
  ['#ffe3a3', '', `<path d="M0 0q6-20 0-38" fill="none" stroke="${K}" stroke-width="10"/><path d="M0 0q6-20 0-38" fill="none" stroke="#b9783f" stroke-width="5"/><path d="M0-38q-22-14-28 6 14-8 28-6 14-2 28 6-6-20-28-6z" fill="#3ba676" stroke="${K}" stroke-width="3" stroke-linejoin="round"/>`],
  AMBIENTE[1], AMBIENTE[3]];
// Las charcas de la rana, en el orden de MUNDOS de rana.js
const junco = `<path d="M-9 0v-30M7 0v-40" stroke="${K}" stroke-width="8" stroke-linecap="round"/><path d="M-9 0v-30M7 0v-40" stroke="#3f8f45" stroke-width="4" stroke-linecap="round"/><path d="M-9-24v-12M7-34v-13" stroke="#7a4a24" stroke-width="9" stroke-linecap="round"/>`;
export const CHARCAS = [['#8ddf9a', '', junco],
  ['#f6bfe0', '', `<g stroke="${K}" stroke-width="3"><circle cx="-6" cy="-14" r="13" fill="#d8f5ff"/><circle cx="11" cy="-32" r="9" fill="#d8f5ff"/><circle cx="-8" cy="-42" r="6" fill="#d8f5ff"/></g>`],
  ['#ffd894', '', `<path d="M0 0v-30" stroke="${K}" stroke-width="8"/><path d="M0 0v-30" stroke="#fff" stroke-width="4"/><g stroke="${K}" stroke-width="2.5" stroke-linejoin="round"><path d="M0-32l-6-20h16z" fill="#ff8a3d"/><path d="M0-32l20-6v16z" fill="#ffd23f"/><path d="M0-32l6 20h-16z" fill="#ff8a3d"/><path d="M0-32l-20 6v-16z" fill="#ffd23f"/></g>`],
  ['#4a4fa0', '', `<path d="M-6 0v-20h12v20z" fill="#fff1d6" stroke="${K}" stroke-width="3"/><path d="M-22-18q2-26 22-26t22 26q-22 8-44 0z" fill="#f0476a" stroke="${K}" stroke-width="3"/><circle cx="-8" cy="-28" r="4" fill="#fff"/><circle cx="8" cy="-32" r="5" fill="#fff"/>`],
  ['#9cc7cc', '', `<path d="M-13 0v-20a13 13 0 0 1 26 0v20" fill="none" stroke="${K}" stroke-width="15"/><path d="M-13-2v-18a13 13 0 0 1 26 0v18" fill="none" stroke="#e8483f" stroke-width="9"/><path d="M-13-2v-7M13-2v-7" stroke="#f2f7fb" stroke-width="9"/>`],
  ['#b08be0', '', `<g stroke="${K}" stroke-width="3"><circle cx="-12" cy="-14" r="13" fill="#2f7bd6"/><circle cx="13" cy="-34" r="13" fill="#ff8a3d"/></g><circle cx="-12" cy="-14" r="6" fill="#8fe3ff"/><circle cx="13" cy="-34" r="6" fill="#ffd23f"/>`]];
// Los mares de Burbujas, en el orden de MUNDOS de burbujas.js
export const MARES = [['#4fd3e6', '', `<path d="M0 0v-20M0-10l-14-14v-10M0-16l14-12v-12M0-20v-22" fill="none" stroke="${K}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/><path d="M0 0v-20M0-10l-14-14v-10M0-16l14-12v-12M0-20v-22" fill="none" stroke="#ff6b9d" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`],
  ['#d5f0fb', '', `<path d="M-24 0l8-30 10 8 8-24 12 20 8-6 4 32z" fill="#fff" stroke="${K}" stroke-width="3" stroke-linejoin="round"/><path d="M2-44l12 20 8-6 4 30H6z" fill="#a9dcf5"/>`],
  ['#5fb39a', '', `<path d="M0-22v-30M0-50l18 9-18 8" fill="#ff8a3d" stroke="${K}" stroke-width="4" stroke-linejoin="round"/><path d="M-26-24h52l-9 24h-34z" fill="#8a5a34" stroke="${K}" stroke-width="3" stroke-linejoin="round"/><circle cx="-8" cy="-13" r="4" fill="#ffd23f"/><circle cx="8" cy="-13" r="4" fill="#ffd23f"/>`],
  ['#3a3f9a', '', `<path d="M-18-26a18 18 0 0 1 36 0z" fill="#b98cff" stroke="${K}" stroke-width="3"/><path d="M-11-24q-5 10 0 22M0-24q5 12 0 24M11-24q-5 10 0 22" fill="none" stroke="#e5ccff" stroke-width="4" stroke-linecap="round"/><circle cx="-6" cy="-33" r="3" fill="#fff"/>`]];
export const ISLAS = [['#8fdc86', '', `<path d="M0 0v-16" stroke="${K}" stroke-width="10" stroke-linecap="round"/><circle cx="0" cy="-32" r="20" fill="#3fa565" stroke="${K}" stroke-width="3"/><circle cx="-6" cy="-38" r="6" fill="#7fd68f"/>`],
  ['#ffe29a', '', `<path d="M0 2q6-20 2-36" fill="none" stroke="${K}" stroke-width="10" stroke-linecap="round"/><path d="M0 2q6-20 2-36" fill="none" stroke="#a9713c" stroke-width="5" stroke-linecap="round"/><path d="M2-36q-18-16-30 2 16-4 30-2 14-2 30 2-12-18-30-2-4-16-16-18 12 6 16 18z" fill="#37b06a" stroke="${K}" stroke-width="3" stroke-linejoin="round"/>`],
  ['#eef9ff', '', `<path d="M0 4v-10" stroke="${K}" stroke-width="9"/><path d="M-22-4h44L0-52z" fill="#3d8f7a" stroke="${K}" stroke-width="3" stroke-linejoin="round"/><path d="M-10-30h20L0-50z" fill="#fff"/>`],
  ['#b98b80', '', `<path d="M-32 2q16-14 20-40h24q4 26 20 40z" fill="#5a3a3d" stroke="${K}" stroke-width="3" stroke-linejoin="round"/><path d="M-11-37h22l-4 20-5-7-5 13-4-14z" fill="#ff7a2b"/><circle cx="2" cy="-48" r="6" fill="#ddd"/>`]];
export const PRADOS = [['#cfe98a', '', `<path d="M-24 4v-26l10-16h28l10 16V4z" fill="#d9483b" stroke="${K}" stroke-width="3" stroke-linejoin="round"/><path d="M-9 4v-18H9V4" fill="#fff3dc" stroke="${K}" stroke-width="3"/>`], ['#6cc47a', '', ISLAS[0][2]], MARES[0], ['#f0b065', '', ISLAS[1][2]]];
// Los mundos de Ordena las bolas
export const SALAS = [['#8fdde6', '', `<path d="M-6-46v18L-22 2q-2 6 4 6h36q6 0 4-6L6-28v-18z" fill="#fff" stroke="${K}" stroke-width="3" stroke-linejoin="round"/><path d="M-14-10h28l6 13q0 2-2 2h-36q-2 0-2-2z" fill="#ff6b9d"/><path d="M-10-47h20" stroke="${K}" stroke-width="6" stroke-linecap="round"/>`],
  ['#8a6fd0', '', `<circle cx="0" cy="-22" r="24" fill="#8b87a6" stroke="${K}" stroke-width="3"/><path d="M-8-28q0-9 8-9t8 8q0 6-8 9v4" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="0" cy="-8" r="3.5" fill="#fff"/>`],
  ['#a9aec4', '', `<path d="M-26 4v-44h10v8h10v-8H6v8h10v-8h10V4z" fill="#d9deea" stroke="${K}" stroke-width="3" stroke-linejoin="round"/><path d="M-8 4v-12a8 8 0 0 1 16 0V4z" fill="#8a5a34" stroke="${K}" stroke-width="3"/>`],
  ['#ffc9e6', '', `<g fill="none" stroke-width="7"><path d="M-26 0a26 26 0 0 1 52 0" stroke="#ff5b6e"/><path d="M-19 0a19 19 0 0 1 38 0" stroke="#ffd23f"/><path d="M-12 0a12 12 0 0 1 24 0" stroke="#3f8cff"/></g><g fill="#fff" stroke="${K}" stroke-width="2"><ellipse cx="-20" cy="0" rx="13" ry="8"/><ellipse cx="20" cy="0" rx="13" ry="8"/></g>`]];
// Los escenarios de Simón dice y los mundos de 2048
export const ESCENARIOS = [['#e7b6f5', '', `<path d="M-8-6v-36l26-7v36" fill="none" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><ellipse cx="-15" cy="-5" rx="10" ry="8" fill="#ff5d8f" stroke="${K}" stroke-width="3"/><ellipse cx="11" cy="-12" rx="10" ry="8" fill="#ff5d8f" stroke="${K}" stroke-width="3"/>`],
  ['#ffcf9a', '', `<path d="M-26-26h52v22h-52z" fill="#fff3dc" stroke="${K}" stroke-width="3"/><path d="M-32-26L0-54l32 28z" fill="#ff5d5d" stroke="${K}" stroke-width="3" stroke-linejoin="round"/><path d="M-12-26L0-54l12 28z" fill="#ffd23f"/><path d="M-13-24v18M13-24v18" stroke="#a86632" stroke-width="5"/>`],
  ['#b5e9f2', '', `<ellipse cx="0" cy="-26" rx="20" ry="26" fill="#eafcff" stroke="#c98b2c" stroke-width="7"/><path d="M-9-22l16-20M-4-10l14-18" stroke="#8fd3e8" stroke-width="5" stroke-linecap="round"/>`],
  ['#8f8be8', '', `<path d="M0-54l8 17 19 3-14 13 4 19-17-9-17 9 4-19-14-13 19-3z" fill="#ffd23f" stroke="${K}" stroke-width="3" stroke-linejoin="round"/>`]];
export const CUARTOS = [['#ffd6e4', '', `<rect x="-26" y="-26" width="26" height="26" rx="5" fill="#3fa7ff" stroke="${K}" stroke-width="3"/><rect x="2" y="-26" width="26" height="26" rx="5" fill="#ffd23f" stroke="${K}" stroke-width="3"/><rect x="-12" y="-54" width="26" height="26" rx="5" fill="#ff5d6c" stroke="${K}" stroke-width="3"/>`],
  ['#dcb98c', '', `<path d="M-28 0l6-26 18-14 20 6 12 22-4 12z" fill="#9a94a8" stroke="${K}" stroke-width="3" stroke-linejoin="round"/><path d="M-4-40l4 16 16 4M0-24l-10 12" fill="none" stroke="${K}" stroke-width="3"/>`],
  ['#c9a6f2', '', `<path d="M-20 0L10-34" stroke="${K}" stroke-width="10" stroke-linecap="round"/><path d="M-20 0L10-34" stroke="#8a5a34" stroke-width="5" stroke-linecap="round"/><path d="M14-58l5 12 13 2-10 9 3 13-11-7-12 7 3-13-9-9 13-2z" fill="#ffd23f" stroke="${K}" stroke-width="3" stroke-linejoin="round"/>`],
  ['#6a78c9', '', `<ellipse cx="0" cy="-26" rx="36" ry="9" fill="none" stroke="#ffe08a" stroke-width="6" transform="rotate(-14 0 -26)"/><circle cx="0" cy="-26" r="19" fill="#ff8a5c" stroke="${K}" stroke-width="3"/><path d="M-36-17q36 4 71-18" fill="none" stroke="#ffe08a" stroke-width="6"/>`]];
const medallasDe = (g, n) => Math.max(0, Math.min(3, g.med[n] | 0));
export const totalMedallas = g => Object.keys(g.med).reduce((s, n) => s + medallasDe(g, n), 0);
// Se enseñan las abiertas y, detrás, unas cuantas cerradas hasta completar la fila
export const cuantas = (max, col) => Math.ceil((max + Math.max(3, col)) / col) * col;
// Sitio de cada pantalla: filas que van y vuelven, con el camino ondulado
export function sitios(total, ancho, col) {
  const paso = ancho / col; return Array.from({ length: total }, (_, i) => { const f = Math.floor(i / col), c = i % col; return { x: paso * ((f % 2 ? col - 1 - c : c) + .5), y: 96 + f * 150 + (c % 2 ? 22 : -4) }; });
}

export const mapaMoto = (box, g, nivel, piel, elige) => mapa(box, g, nivel, elige, { yo: c => pinta(c, piel, 'casco'), jefe: esJefe });
// jefe: en qué pantallas hay un jefe; llevan corona.
// g: { max: última abierta, med }. total: cuántas hay (sin él, no se acaban); zona: ambiente de cada pantalla; yo: dibuja la marca de dónde está
export function mapa(box, g, nivel, elige, { yo, total: hay = 0, ambiente = AMBIENTE, zona = i => i % 4, fondo = '#a9dca0', titulo = 'Mapa', jefe = () => false }) {
  const P = document.createElement('div'); P.className = 'mapa-moto';
  P.innerHTML = `<div class="g-cab"><button class="g-sale">◀ Volver</button><h3>${titulo}</h3><b class="g-saldo">${totalMedallas(g)} de ${3 * (hay || g.max)} ${ESTRELLA}</b></div><div class="mm-vista"></div>`;
  box.appendChild(P); const V = P.querySelector('.mm-vista'), cierra = () => { removeEventListener('resize', dibuja); P.remove(); };
  function dibuja() {
    if (!P.isConnected) { removeEventListener('resize', dibuja); return; }
    const w = V.clientWidth, col = Math.max(3, Math.min(7, Math.floor(w / 112))), total = hay || cuantas(g.max, col), S = sitios(total, w, col), alto = Math.max(V.clientHeight, S[total - 1].y + 80);
    const d = S.map((p, i) => { if (!i) return `M${p.x} ${p.y}`; const a = S[i - 1], mx = (a.x + p.x) / 2; return a.x === p.x || i % col === 0 ? `C${a.x + (a.x > w / 2 ? 50 : -50)} ${a.y + 50} ${p.x + (p.x > w / 2 ? 50 : -50)} ${p.y - 50} ${p.x} ${p.y}` : `C${mx} ${a.y} ${mx} ${p.y} ${p.x} ${p.y}`; }).join('');
    // Cada pantalla tiñe su trozo de terreno con su ambiente
    const zonas = S.map((p, i) => `<ellipse cx="${p.x}" cy="${p.y + 8}" rx="${w / col * .62}" ry="84" fill="${ambiente[zona(i)][0]}"/>`).join('');
    const cosas = S.map((p, i) => p.x > w - w / col ? '' : `<g transform="translate(${p.x + w / col * .5} ${p.y - 26}) scale(.8)">${ambiente[zona(i)][2]}</g>`).join('');
    V.innerHTML = `<svg width="${w}" height="${alto}" aria-hidden="true"><rect width="100%" height="100%" fill="${fondo}"/>${zonas}${cosas}<path d="${d}" fill="none" stroke="${K}" stroke-width="34" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#c98a52" stroke-width="27" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#f0c088" stroke-width="3" stroke-dasharray="12 14"/></svg>`
      + S.map((p, i) => { const n = i + 1, m = medallasDe(g, n), si = n <= g.max;
        return `<button data-n="${n}" style="left:${p.x}px;top:${p.y}px" class="${m ? 'hecha' : si ? 'toca' : ''}" ${si ? '' : 'disabled'} aria-label="Pantalla ${n}${si ? `, ${m} de 3 medallas` : ', cerrada'}">${jefe(n) ? CORONA : ''}<span class="mm-n">${si ? n : CANDADO}</span>${si ? `<span class="mm-e">${[1, 2, 3].map(k => estrella(k <= m)).join('')}</span>` : ''}</button>`; }).join('')
      + `<canvas class="mm-yo" style="left:${S[nivel - 1].x}px;top:${S[nivel - 1].y - 22}px"></canvas>`;
    yo(V.querySelector('.mm-yo'));
    V.querySelectorAll('button').forEach(b => b.onclick = () => { cierra(); elige(+b.dataset.n); });
    V.scrollTop = S[nivel - 1].y - V.clientHeight / 2;
  }
  P.onclick = e => e.stopPropagation(); P.querySelector('.g-sale').onclick = cierra; addEventListener('resize', dibuja); dibuja();
}
