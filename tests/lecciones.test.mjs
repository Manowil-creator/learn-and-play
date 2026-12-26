// v4.4.0 «Lecciones que se ven»: material dibujado, el héroe que pregunta y el final con escena
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';

const guardado = new Map();
globalThis.localStorage = { getItem: k => guardado.has(k) ? guardado.get(k) : null, setItem: (k, v) => guardado.set(k, String(v)), removeItem: k => guardado.delete(k) };
const { TEMARIO, preguntaDeGuia } = await import('../js/subjects.js');
const { materialDe, conDibujo } = await import('../js/material.js');
const { guiasDeNivel } = await import('../js/guias/index.js');
const { escenaFinal, LUGARES } = await import('../js/valle.js');
const { MATERIAS } = await import('../js/logros.js');
const lee = f => readFileSync(new URL('../' + f, import.meta.url), 'utf8');
const dibujos = html => [...html.matchAll(/src="([^"]+)"/g)].map(m => m[1]);
const cada = (niveles, veces, f) => { for (const m of MATERIAS) for (const n of niveles) for (const id of guiasDeNivel(m, n)) for (let i = 0; i < veces; i++) f(m, n, id, preguntaDeGuia(m, n, id, [])); };

test('en 1.º y 2.º todas las preguntas tienen algo dibujado', () => {
  const vacias = new Map(); let total = 0;
  cada([1, 2, 3, 4], 25, (m, n, id, q) => { total++; const x = materialDe(m, q, id); if (!q.fig && !x.html && !x.opciones) vacias.set(`${m}${n} ${id}`, q.prompt); });
  assert.ok(total > 2000, `solo ${total}`);
  assert.deepEqual([...vacias], []);
});
test('los dibujos existen y el de una respuesta no se enseña junto a la pregunta', () => {
  cada([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], 6, (m, n, id, q) => {
    const x = materialDe(m, q, id), l = dibujos(x.html);
    for (const s of l) assert.ok(existsSync(new URL('../' + s.replace(/^\.?\//, ''), import.meta.url)), s);
    if (!x.opciones) return;
    assert.equal(x.opciones.length, q.options.length); assert.equal(new Set(x.opciones).size, x.opciones.length);
    for (const s of x.opciones) assert.ok(!l.includes(dibujos(conDibujo(s, ''))[0]), `${m} ${id}: ${q.prompt}`);
  });
});
test('los dibujos de cuentas no traen el resultado escrito', () => {
  const texto = q => materialDe('maths', q, 'x').html.replace(/<svg[^>]*>/, '').replace(/<[^>]*>/g, ' ');
  for (const [prompt, correct] of [['7 + 5 = ?', '12'], ['¿Qué número sigue? 2, 4, 6, …', '8'], ['34 + 25 = ?', '59'], ['¿Cuál es el doble de 7?', '14']]) {
    const h = texto({ prompt, correct, options: [correct, '3'] });
    assert.ok(!new RegExp(`(^|\\D)${correct}(\\D|$)`).test(h), `${prompt}: ${h}`);
    assert.ok(materialDe('maths', { prompt, correct, options: [correct, '3'] }, 'x').html.includes('<svg'), prompt);
  }
});
test('cada final tiene su lugar y su frase', () => {
  for (const m of [...MATERIAS, 'mision', 'repaso']) {
    const h = escenaFinal({ p: {}, m, curso: '2', luces: 1, titulo: 'Hola', heroe: '<svg></svg>' });
    assert.match(h, /v-final/); assert.match(h, /edificio/); assert.match(h, /<h2>Hola<\/h2>/);
  }
  for (const l of Object.values(LUGARES)) assert.match(l.brilla, /^¡.+ brilla!$/);
});
test('el final propone el paso siguiente, y la calma quita el confeti', () => {
  assert.match(lee('js/app.js'), /ponSiguiente\(\(\) =>/);
  for (const f of ['js/subjects.js', 'js/session.js']) { assert.match(lee(f), /pantallaFinal\(el/); assert.match(lee(f), /reacciona\(el, ok \? 'bien' : 'casi'\)/); }
  assert.match(lee('css/styles.css'), /body\.reduce-motion \.confeti-f\{display:none\}/);
});
