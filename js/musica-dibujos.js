// Los dibujos de «Música y flauta»: el pentagrama con sus notas y la flauta dulce con sus agujeros. Se pintan con los colores de css/styles.css.
// La clave, los silencios, el sostenido y las cabezas de las notas salen de la letra Bravura (Steinberg, licencia SIL OFL 1.1): ver creditos.html.
import { NOTAS, corto, pulsos, DEDOS } from './musica.js';
const CLAVE = 'M15 -16.6C15 -17.1 15 -17.1 15.3 -17.4C15.9 -18 16.8 -18.8 17.5 -19.6C20.9 -23.3 22.9 -28.1 22.9 -32.6C22.9 -36.1 21.9 -39.5 20.3 -41.9C19.7 -42.8 18.6 -43.9 18.2 -43.9C17.6 -43.9 16.4 -42.9 15.6 -42C12.6 -38.7 11.7 -33.7 11.7 -29.6C11.7 -27.2 12 -24.6 12.2 -23C12.3 -22.5 12.4 -22.4 11.9 -22C9.3 -19.9 6.6 -17.5 4.5 -14.9C1.7 -11.5 0 -7.8 0 -3.5C0 3.5 4.8 10.1 14.6 10.1C15.5 10.1 16.5 10 17.3 9.8C17.8 9.8 17.8 9.7 17.9 10.2C18.4 12.9 19 16.4 19 18.2C19 24.2 15 24.9 12.6 24.9C10.5 24.9 9.4 24.2 9.4 23.7C9.4 23.4 9.8 23.3 10.7 23C12 22.7 13.4 21.6 13.4 19.3C13.4 17.1 12 15.2 9.6 15.2C6.9 15.2 5.3 17.3 5.3 19.8C5.3 22.4 6.8 26.3 12.9 26.3C15.6 26.3 20.8 25.1 20.8 18.3C20.8 16 20 12.2 19.6 9.8C19.5 9.3 19.6 9.3 20.1 9.1C24.2 7.5 26.8 4.1 26.8 -0.4C26.8 -5.6 23.1 -10.1 17.2 -10.1C16.2 -10.1 16.2 -10.1 16 -10.8ZM18.8 -37.7C20.1 -37.7 21.2 -36.6 21.2 -34.4C21.2 -31.7 19.9 -29.1 16.8 -26C16.1 -25.4 15.2 -24.4 14.2 -23.6C14 -23.4 13.8 -23.4 13.7 -24C13.6 -25 13.5 -26.4 13.5 -27.6C13.5 -33.9 16.4 -37.7 18.8 -37.7ZM14.4 -10.5C14.6 -9.7 14.6 -9.8 13.8 -9.5C10.3 -8.3 8 -5.2 8 -1.8C8 1.8 9.9 4.4 12.6 5.3C13 5.4 13.4 5.6 13.7 5.6C14 5.6 14.2 5.4 14.2 5.1C14.2 4.8 13.9 4.7 13.6 4.6C11.9 3.9 10.7 2.2 10.7 0.3C10.7 -2 12.3 -3.7 14.7 -4.4C15.4 -4.5 15.4 -4.5 15.5 -4L17.5 7.9C17.6 8.3 17.6 8.3 17 8.4C16.3 8.6 15.5 8.6 14.7 8.6C7.7 8.6 3.2 4.8 3.2 -0.8C3.2 -3.2 3.6 -6.3 6.9 -10.1C9.3 -12.8 11.2 -14.2 13 -15.8C13.4 -16.1 13.5 -16 13.6 -15.6ZM17.2 -4.1C17.1 -4.6 17.2 -4.7 17.6 -4.7C20.9 -4.4 23.6 -1.7 23.6 1.8C23.6 4.4 22 6.4 19.8 7.5C19.3 7.8 19.2 7.8 19.2 7.3Z';
const SIL = 'M3.1 1.5C3.8 2.3 4.3 3.1 4.8 3.9C4.9 4.1 5.1 4.4 5.1 4.5C5.1 4.5 5.1 4.6 5 4.6C5 4.8 4.8 4.8 4.6 4.8C4.4 4.8 4.1 4.8 4 4.7C3.8 4.7 3.5 4.6 3.3 4.6C1.6 4.6 0 6.3 0 8.4C0 10.4 1.8 12.4 4.7 14.6C5 14.9 5.4 15 5.7 15C6 15 6.3 14.9 6.3 14.8C6.4 14.6 6.4 14.6 6.4 14.5C6.4 14.1 6.1 13.8 5.8 13.5C5.2 13.5 4.8 12.4 4.7 12.1C4.6 11.8 4.6 11.4 4.6 11C4.6 9.8 5.2 8.4 6.4 8.2C6.6 8.1 6.8 8.1 7.1 8.1C8.2 8.1 9.6 8.6 10.2 8.8C10.2 8.8 10.3 8.8 10.3 8.8C10.4 8.9 10.5 8.9 10.6 8.9C10.7 8.9 10.8 8.8 10.8 8.7C10.8 8.2 9.8 6.9 9.3 6.4C7.8 4.6 6.6 3.1 6.6 0.9C6.6 0.7 6.6 0.5 6.6 0.4C6.8 -2 8.2 -3.9 9.2 -5.5C9.4 -5.7 9.4 -5.9 9.4 -6.1C9.4 -6.5 9.2 -6.9 9.2 -6.9C9.2 -6.9 3.3 -13.9 2.6 -14.6C2.4 -14.8 2.2 -14.9 1.9 -14.9C1.5 -14.9 1.1 -14.6 1.1 -14.1C1.1 -13.9 1.2 -13.7 1.3 -13.4C1.4 -13 3.7 -11 3.7 -8.1C3.7 -6.6 3.1 -4.9 1.3 -3C0.9 -2.6 0.8 -2.2 0.8 -1.8C0.8 -1.3 1.2 -0.9 1.2 -0.9Z';
const NEGRA = 'M3.9 5C7.4 5 11.8 1.7 11.8 -1.7C11.8 -3.7 10.2 -5 7.9 -5C3.5 -5 0 -1.8 0 1.7C0 3.8 1.7 5 3.9 5Z', BLANCA = 'M3.9 5C10.5 5 11.8 -0.4 11.8 -1.7C11.8 -3.7 10.2 -5 7.8 -5C1.9 -5 0 -0.4 0 1.7C0 3.8 1.7 5 3.9 5ZM6.9 1.8C5.1 3 3.9 3.5 3 3.5C2.2 3.5 1.7 3 1.4 2.6C1.3 2.3 1.2 2 1.2 1.8C1.2 0.9 2 -0.2 4.8 -1.8C6.8 -3 8 -3.4 8.8 -3.4C9.6 -3.4 10 -3 10.3 -2.5C10.4 -2.3 10.6 -2 10.6 -1.8C10.6 -1 9.7 0 6.9 1.8Z', REDONDA = 'M8.6 -5C3.3 -5 0 -2.8 0 -0.1C0 2.6 2.3 5 8.2 5C14.8 5 16.9 2.7 16.9 -0.1C16.9 -2.9 12.4 -5 8.6 -5ZM4.4 -2.5C4.9 -3.9 6.4 -4.1 7.6 -4.1C10.4 -4.1 12.6 -1.2 12.6 1.2C12.6 1.5 12.5 1.8 12.5 2C12.3 3 11.7 3.7 10.7 3.9C10.3 4 9.9 4.1 9.5 4.1C9.1 4.1 8.8 4 8.4 3.9C7.8 3.7 7.1 3.4 6.6 2.9C6.2 2.6 6 2.3 5.7 2C4.9 1.1 4.3 -0.3 4.3 -1.6C4.3 -1.9 4.4 -2.2 4.4 -2.5Z';
const RABO = 'M9.5 31.6C9.5 31.6 10.6 27.8 10.6 24.7C10.6 19.7 8.5 15 6 11C3.9 7.8 2.2 4.4 1.6 0.5C1.5 -0.1 1.2 -0.4 0.8 -0.4C0.3 -0.4 0 -0.2 0 0.2V9.8C2.6 10.3 6.4 15.7 7.9 19.1C8.5 20.5 8.8 22.8 8.8 25.1C8.8 26.9 8.6 28.8 7.9 30.6C7.8 30.8 7.8 31 7.8 31.2C7.8 31.8 8.2 32.2 8.4 32.4C8.4 32.4 8.5 32.4 8.6 32.4C8.9 32.4 9.4 32.2 9.5 31.6Z';
const SOST = 'M2.6 -12.2V13.9M7.4 -14V12.2M0 -3L10 -6.8M0 6.8L10 2.8';
const Y = p => 60 - 5 * p, num = v => +v.toFixed(1);

// Una nota en x (el centro de su cabeza). palo: hacia dónde va, o null si lo pone la barra de las corcheas
function figura(k, t, x, i, { nombres, palo, letra }) {
  const p = NOTAS[k].p, y = Y(p), sube = palo ? palo > 0 : p < 4, ancho = t >= 4 ? 8.4 : 5.9, raya = [], d = x + (sube ? 5.3 : -5.3), f = y + (sube ? -33 : 33);
  for (let q = -2; q >= p; q -= 2) raya.push(`<path d="M${num(x - 11)} ${Y(q)}h22" class="mu-r"/>`);
  return `<g class="mu-n" data-i="${i}">${raya.join('')}<rect x="${num(x - 10)}" y="16" width="20" height="78" rx="6" class="mu-f"/>${k === 'fas' ? `<path d="${SOST}" transform="translate(${num(x - 18)} ${y}) scale(.9)" class="mu-r"/>` : ''}<path d="${t >= 4 ? REDONDA : t >= 2 ? BLANCA : NEGRA}" transform="translate(${num(x - ancho)} ${y})" class="mu-c"/>${t < 4 && !palo ? `<path d="M${num(d)} ${y}V${f}" class="mu-p"/>` : ''}${t === .5 && !palo ? `<path d="${RABO}" transform="translate(${num(d)} ${f})${sube ? '' : ' scale(1 -1)'}" class="mu-c"/>` : ''}${t % 1 && t > 1 || t === 3 ? `<circle cx="${num(x + 10.5)}" cy="${y - (p % 2 ? 0 : 5)}" r="1.9" class="mu-c"/>` : ''}${nombres ? `<text x="${num(x)}" y="90" class="mu-t${t < 1 ? ' mini' : ''}">${letra || corto(k)}</text>` : ''}</g>`;
}
const callada = (t, x, i, nombres) => `<g class="mu-n" data-i="${i}"><rect x="${num(x - 10)}" y="16" width="20" height="78" rx="6" class="mu-f"/>${t >= 2 ? `<rect x="${num(x - 6)}" y="${t >= 4 ? 30 : 35}" width="12" height="5" class="mu-c"/>` : `<path d="${SIL}" transform="translate(${num(x - 5)} 40)" class="mu-c"/>`}${nombres ? `<text x="${num(x)}" y="90" class="mu-t">·</text>` : ''}</g>`;
const lineas = (a, b) => `<path d="${[20, 30, 40, 50, 60].map(y => `M${a} ${y}H${b}`).join('')}" class="mu-l"/>`;
// Partitura entera: un <svg> por renglón. comps: de lee(). letra(nota, i): lo que se pone debajo
export function partitura(comps, { porLinea = 2, nombres = true, compas = 4, letra = () => '', titulo = 'Partitura' } = {}) {
  let i = 0; const W = 30 + 165 * porLinea, r = [];
  for (let a = 0; a < comps.length; a += porLinea) {
    const l = comps.slice(a, a + porLinea), x0 = a ? 34 : 50, an = (W - 4 - x0) / porLinea; let h = '';
    l.forEach((c, j) => {
      const bx = x0 + j * an, u = (an - 14) / Math.max(compas, pulsos(c)); let en = 0; const pos = c.map(n => { const x = bx + 15 + en * u; en += n.t; return { ...n, x, en: en - n.t, i: i++ }; });
      for (let q = 0; q < pos.length; q++) {
        const n = pos[q], m = pos[q + 1], o = { nombres, letra: letra(n, n.i) };
        if (!n.k) { h += callada(n.t, n.x + (n.t >= 4 ? an / 2 - 22 : 0), n.i, nombres); continue; }
        if (n.t === .5 && n.en % 1 === 0 && m && m.k && m.t === .5) { // dos corcheas juntas, con su barra
          const s = NOTAS[n.k].p + NOTAS[m.k].p < 8, dx = s ? 5.3 : -5.3, ys = [Y(NOTAS[n.k].p), Y(NOTAS[m.k].p)], b = s ? Math.min(...ys) - 31 : Math.max(...ys) + 31, w = s ? 1 : -1;
          h += figura(n.k, .5, n.x, n.i, { ...o, palo: w }) + figura(m.k, .5, m.x, m.i, { nombres, letra: letra(m, m.i), palo: w }) + `<path d="M${num(n.x + dx)} ${ys[0]}V${b}M${num(m.x + dx)} ${ys[1]}V${b}" class="mu-p"/><path d="M${num(n.x + dx - .7)} ${b}H${num(m.x + dx + .7)}v${4 * w}H${num(n.x + dx - .7)}Z" class="mu-c"/>`; q++; continue;
        }
        h += figura(n.k, n.t, n.x, n.i, o);
      }
      const fin = a + j === comps.length - 1, bf = bx + an; h += fin ? `<path d="M${num(bf - 5)} 20V60" class="mu-l"/><path d="M${num(bf - 1.5)} 20V60" class="mu-g"/>` : `<path d="M${num(bf)} 20V60" class="mu-l"/>`;
    });
    r.push(`<svg viewBox="0 0 ${W} 96" class="mu-pen" role="img" aria-label="${titulo}, renglón ${a / porLinea + 1}">${lineas(2, num(x0 + l.length * an))}<path d="${CLAVE}" transform="translate(5 50)" class="mu-c"/>${a ? '' : `<text x="40" y="39" class="mu-k">${compas}</text><text x="40" y="59" class="mu-k">4</text>`}${h}</svg>`);
  }
  return r.join('');
}
// Unas pocas notas sueltas, grandes y sin compás
export function notas(l, { nombres = false, t = 1, clave = true, etiqueta = '' } = {}) {
  const x0 = clave ? 48 : 16, W = x0 + l.length * 30 + 4;
  return `<svg viewBox="0 0 ${W} ${nombres ? 96 : 80}" class="mu-pen" role="img" aria-label="${etiqueta || 'Pentagrama'}">${lineas(2, W - 2)}${clave ? `<path d="${CLAVE}" transform="translate(5 50)" class="mu-c"/>` : ''}${l.map((k, i) => k ? figura(k, t, x0 + 13 + i * 30, i, { nombres }) : callada(t, x0 + 13 + i * 30, i, nombres)).join('')}</svg>`;
}
// Una figura sola, para el ritmo
export const dibujoFigura = t => `<svg viewBox="0 12 40 60" class="mu-pen" aria-hidden="true">${t < 0 ? callada(-t, 20, 0, false) : t === .5 ? `<path d="${NEGRA}" transform="translate(4 62)" class="mu-c"/><path d="${NEGRA}" transform="translate(24 62)" class="mu-c"/><path d="M15.2 62V28M35.2 62V28" class="mu-p"/><path d="M14.5 28H35.9v5H14.5Z" class="mu-c"/>` : `<path d="${t >= 4 ? REDONDA : t >= 2 ? BLANCA : NEGRA}" transform="translate(${t >= 4 ? 11.5 : 14} 58)" class="mu-c"/>${t < 4 ? '<path d="M25.2 58V24" class="mu-p"/>' : ''}`}</svg>`;

// ---------- La flauta ----------
// Vista de frente, con la boca arriba (o a la izquierda, si va echada). El agujero de atrás se dibuja a un lado.
const ALTO = [66, 100, 138, 176, 220, 258, 296, 338];
export function flautaSVG({ tapa = [], pide = null, toca: seToca = false, echada = false, mal = null } = {}) {
  const V = (x, y) => echada ? [y, 150 - x] : [x, y], R = (x, y, w, h, r, c) => { const [a, b] = echada ? [y, 150 - x - w] : [x, y]; return `<rect x="${a}" y="${b}" width="${echada ? h : w}" height="${echada ? w : h}" rx="${r}" class="${c}"/>`; };
  const agujero = i => {
    const [x, y] = V(i ? i === 7 ? 88 : 80 : 26, ALTO[i]), si = tapa.includes(i), clase = `mu-h ${i < 4 ? 'izq' : 'der'}${si ? ' si' : ''}${pide && pide.includes(i) && !si ? ' pide' : ''}${mal === i ? ' mal' : ''}`, r = i > 5 ? 11 : 13;
    const zona = seToca ? (i ? R(56, ALTO[i] - 19, 94, i === 3 || i === 6 ? 40 : 38, 0, 'mu-z') : R(0, ALTO[i] - 24, 55, 60, 0, 'mu-z')) : '';
    return `<g class="${clase}" data-h="${i}" ${seToca ? `role="button" tabindex="0" aria-pressed="${si}" aria-label="${i ? `Agujero ${i}` : 'Agujero de atrás'}, ${DEDOS[i]}"` : ''}>${zona}<circle cx="${x}" cy="${y}" r="${r}"/>${i > 5 && !si ? `<circle cx="${x - 3}" cy="${y - (echada ? 3 : 0)}" r="3.4" class="mu-d"/><circle cx="${x + 4}" cy="${y + (echada ? 3 : 0)}" r="2.6" class="mu-d"/>` : `<text x="${x}" y="${y + 5}">${i || 'P'}</text>`}</g>`;
  };
  const [tx, ty] = echada ? [ALTO[0] + 42, 129] : [26, ALTO[0] + 30], [ix, iy] = V(127, 138), [dx, dy] = V(127, 277);
  return `<svg viewBox="0 0 ${echada ? '380 150' : '150 380'}" class="mu-flauta${echada ? ' echada' : ''}" ${seToca ? '' : `role="img" aria-label="Flauta con ${tapa.length} agujeros tapados"`}>${R(66, 4, 28, 40, 10, 'mu-m')}${R(60, 30, 40, 322, 12, 'mu-m')}${R(56, 74, 48, 10, 4, 'mu-a')}${R(56, 312, 48, 9, 4, 'mu-a')}${R(56, 350, 48, 24, 8, 'mu-m')}${R(70, 48, 20, 11, 3, 'mu-v')}${R(39, ALTO[0] - 1.5, 21, 3, 0, 'mu-u')}
    <text x="${tx}" y="${ty}" class="mu-e">Detrás</text><text x="${ix}" y="${iy}" class="mu-e izq" ${echada ? '' : `transform="rotate(90 ${ix} ${iy})"`}>Mano izquierda</text><text x="${dx}" y="${dy}" class="mu-e der" ${echada ? '' : `transform="rotate(90 ${dx} ${dy})"`}>Mano derecha</text>${ALTO.map((_, i) => agujero(i)).join('')}</svg>`;
}
