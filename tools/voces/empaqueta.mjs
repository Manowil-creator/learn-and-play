// Junta las grabaciones en archivos de unos 2 MB y escribe el índice. node tools/voces/empaqueta.mjs textos.json carpeta_clips
// Los archivos que ya hay en voces/ no se tocan mientras valga lo que llevan: al añadir textos solo salen archivos nuevos. --todo los rehace.
import { readFileSync, writeFileSync, readdirSync, existsSync, mkdirSync, unlinkSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { huellaVoz } from '../../js/habla.js';
const [, , textos, clips, todo] = process.argv, sale = new URL('../../voces/', import.meta.url), MAX = 2e6;
mkdirSync(sale, { recursive: true });
const T = JSON.parse(readFileSync(textos)), quiere = new Map();
for (const voz in T) for (const n in T[voz]) { const h = huellaVoz(voz, n); if (quiere.has(h)) throw new Error(`Dos grabaciones con la misma huella: ${voz} ${n} y ${quiere.get(h).n}`); quiere.set(h, { voz, n, g: T[voz][n].g }); }
const fIndice = new URL('indice.json', sale), antes = !todo && existsSync(fIndice) ? JSON.parse(readFileSync(fIndice)).archivos : [], archivos = [], ya = new Set();
for (const [a, l] of antes) { const x = l.split(' ').filter((_, i) => i % 2 === 0); if (x.filter(h => quiere.has(h)).length >= x.length * .7) { archivos.push([a, l]); x.forEach(h => ya.add(h)); } }
const grupos = new Map(); let faltan = 0;
for (const [h, { voz, g }] of quiere) { if (ya.has(h)) continue; const f = `${clips}/${h}.op`; if (!existsSync(f)) { faltan++; continue; } const k = g; if (!grupos.has(k)) grupos.set(k, []); grupos.get(k).push([h, readFileSync(f)]); }
for (const [k, l] of grupos) {
  let parte = [], peso = 0; const cierra = () => { if (!parte.length) return; const b = Buffer.concat(parte.map(x => x[1])), a = `${k}-${createHash('sha256').update(b).digest('hex').slice(0, 8)}.ogg`; writeFileSync(new URL(a, sale), b); archivos.push([a, parte.map(([h, x]) => `${h} ${x.length.toString(36)}`).join(' ')]); parte = []; peso = 0; };
  for (const x of l) { if (peso + x[1].length > MAX) cierra(); parte.push(x); peso += x[1].length; } cierra();
}
writeFileSync(fIndice, JSON.stringify({ archivos }));
const vale = new Set(archivos.map(x => x[0])); for (const f of readdirSync(sale)) if (f.endsWith('.ogg') && !vale.has(f)) unlinkSync(new URL(f, sale));
console.log(archivos.length, 'archivos;', quiere.size, 'grabaciones;', faltan, 'sin grabar');
