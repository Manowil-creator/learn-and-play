// Junta las grabaciones en archivos de unos 2 MB y escribe el índice. node tools/voces/empaqueta.mjs textos.json carpeta_clips
// Los archivos que ya hay en voces/ no se tocan (salvo si una cuarta parte está muda: se rehacen con lo que aún vale): al añadir textos solo salen archivos nuevos. --limpia quita los que apenas se usan (hay que
// grabar de nuevo lo suyo que aún valga: textos.mjs saca muestras al azar y no ve todas las preguntas) y --todo los rehace todos.
// --repite=lista.json: grabaciones que sonaban mal, [["vera", "nombre"], …]. Las viejas quedan mudas en su archivo («-» en el índice) y graba.py las vuelve a grabar
import { readFileSync, writeFileSync, readdirSync, existsSync, mkdirSync, unlinkSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { huellaVoz } from '../../js/habla.js';
const [, , textos, clips, ...mas] = process.argv, todo = mas.includes('--todo'), limpia = mas.includes('--limpia'), repite = (mas.find(x => x.startsWith('--repite=')) || '').slice(9), sale = new URL('../../voces/', import.meta.url), MAX = 2e6;
mkdirSync(sale, { recursive: true });
if (repite) {
  const f = new URL('indice.json', sale), j = JSON.parse(readFileSync(f)), mal = new Set(JSON.parse(readFileSync(repite)).map(([v, n]) => huellaVoz(v, n))); let k = 0;
  j.archivos = j.archivos.map(([a, l]) => [a, l.split(' ').map((x, i) => i % 2 === 0 && mal.has(x) ? (k++, '-') : x).join(' ')]);
  writeFileSync(f, JSON.stringify(j)); console.log(k, 'grabaciones para repetir: ahora graba.py y empaqueta.mjs'); process.exit();
}
const T = JSON.parse(readFileSync(textos)), quiere = new Map();
for (const voz in T) for (const n in T[voz]) { const h = huellaVoz(voz, n); if (quiere.has(h)) throw new Error(`Dos grabaciones con la misma huella: ${voz} ${n} y ${quiere.get(h).n}`); quiere.set(h, { voz, n, g: T[voz][n].g }); }
const fIndice = new URL('indice.json', sale), antes = !todo && existsSync(fIndice) ? JSON.parse(readFileSync(fIndice)).archivos : [], archivos = [], ya = new Set();
for (const [a, l] of antes) { const x = l.split(' ').filter((_, i) => i % 2 === 0); if (!limpia || x.filter(h => quiere.has(h)).length >= x.length * .7) { archivos.push([a, l]); x.forEach(h => ya.add(h)); } }
const grupos = new Map(); let faltan = 0; const mete = (g, h, b) => { if (!grupos.has(g)) grupos.set(g, []); grupos.get(g).push([h, b]); };
for (let k = archivos.length - 1; k >= 0; k--) {
  const [a, l] = archivos[k], x = l.split(' '); let mudo = 0, total = 0; for (let i = 0; i < x.length; i += 2) { const n = parseInt(x[i + 1], 36); total += n; if (x[i] === '-') mudo += n; }
  if (mudo < total / 4) continue;
  const b = readFileSync(new URL(a, sale)); let en = 0; archivos.splice(k, 1);
  for (let i = 0; i < x.length; i += 2) { const n = parseInt(x[i + 1], 36); if (x[i] !== '-') mete(a.replace(/-[0-9a-f]{8}\.ogg$/, ''), x[i], b.subarray(en, en + n)); en += n; }
}
for (const [h, { voz, g }] of quiere) { if (ya.has(h)) continue; const f = `${clips}/${h}.op`; if (!existsSync(f)) { faltan++; continue; } mete(g, h, readFileSync(f)); }
for (const [k, l] of grupos) {
  let parte = [], peso = 0; const cierra = () => { if (!parte.length) return; const b = Buffer.concat(parte.map(x => x[1])), a = `${k}-${createHash('sha256').update(b).digest('hex').slice(0, 8)}.ogg`; writeFileSync(new URL(a, sale), b); archivos.push([a, parte.map(([h, x]) => `${h} ${x.length.toString(36)}`).join(' ')]); parte = []; peso = 0; };
  for (const x of l) { if (peso + x[1].length > MAX) cierra(); parte.push(x); peso += x[1].length; } cierra();
}
writeFileSync(fIndice, JSON.stringify({ archivos }));
const vale = new Set(archivos.map(x => x[0])); for (const f of readdirSync(sale)) if (f.endsWith('.ogg') && !vale.has(f)) unlinkSync(new URL(f, sale));
console.log(archivos.length, 'archivos;', quiere.size, 'grabaciones;', faltan, 'sin grabar');
