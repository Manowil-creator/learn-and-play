// Pone el contorno de tinta de Learn and Play a los dibujos de assets/fluent y assets/own (v4.2).
// Uso: node tools/tinta.mjs            (los que ya lo llevan no se tocan)
// Detrás del dibujo va su propia silueta con un trazo grueso, así todos comparten estilo.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';

const TINTA = '#1d1440', TRAZO = 2.6, raiz = new URL('../assets/', import.meta.url).pathname;
export function entinta(svg, trazo = TRAZO) {
  if (svg.includes('id="t"')) return svg;
  const m = svg.match(/^([\s\S]*?<svg[^>]*>)([\s\S]*)<\/svg>\s*$/), caja = m && m[1].match(/viewBox="([\d.\s-]+)"/);
  if (!caja) return svg;
  const [x, y, w, h] = caja[1].trim().split(/\s+/).map(Number), g = trazo * Math.max(w, h) / 32, b = g / 2;
  const cab = m[1].replace(caja[0], `viewBox="${+(x - b).toFixed(2)} ${+(y - b).toFixed(2)} ${+(w + g).toFixed(2)} ${+(h + g).toFixed(2)}"`);
  return `${cab}<defs><g id="t">${m[2].trim()}</g></defs><use href="#t" stroke="${TINTA}" stroke-width="${+g.toFixed(2)}" stroke-linejoin="round"/><use href="#t"/></svg>`;
}
if (process.argv[1] === new URL(import.meta.url).pathname) {
  let n = 0;
  for (const d of ['fluent', 'own']) for (const f of readdirSync(raiz + d).filter(f => f.endsWith('.svg'))) {
    const ruta = `${raiz}${d}/${f}`, antes = readFileSync(ruta, 'utf8'), ahora = entinta(antes.replaceAll('#17324f', TINTA));
    if (ahora !== antes) { writeFileSync(ruta, ahora); n++; }
  }
  console.log(`${n} dibujos con contorno`);
}
