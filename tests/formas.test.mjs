// Formas de responder (v4.19): escribir, construir, clasificar y unir a partir de cualquier pregunta
import test from 'node:test';
import assert from 'node:assert/strict';
globalThis.localStorage = { getItem: () => null, setItem() {}, removeItem() {} };
const { TEMARIO } = await import('../js/subjects.js');
const F = await import('../js/formas.js');
const q = (prompt, correct, falsas, x = {}) => ({ prompt, correct, options: [correct, ...falsas], ...x });

test('cada pregunta se responde de una forma que le va bien', () => {
  assert.equal(F.formaSola(q('3 + 4 = ?', '7', ['6', '8', '9'], { escribir: true }), 1), 'numero');
  assert.equal(F.formaSola(q('¿Qué parte de la planta está bajo la tierra?', 'La raíz', ['La flor', 'El tallo', 'El fruto']), 2), 'palabra');
  assert.equal(F.formaSola(q('¿Para qué sirve el esqueleto?', 'Para sostener el cuerpo', ['Para oír', 'Para dormir', 'Para dar color']), 3), 'frase');
  // Sin ver las opciones no se entienden
  for (const p of ['¿Cuál de estas palabras es un verbo?', '¿Qué palabra es un verbo?', '¿Qué frase está bien?', 'Which word rhymes with «dog»?', '¿Cuál NO es un planeta?']) assert.equal(F.formaSola(q(p, 'correr', ['mesa', 'azul', 'lento']), 4), '', p);
  assert.equal(F.formaSola(q('¿Es verdad? 4 + 3 = 7', 'Sí', ['No']), 1), '');
});

test('escribir: el artículo va puesto y la palabra lleva su primera letra', () => {
  assert.deepEqual(F.partes('La raíz.'), { fija: 'La', palabra: 'raíz' });
  assert.equal(F.huecos('La raíz'), 'r _ _ _');
  assert.deepEqual(F.partes('Primavera'), { fija: '', palabra: 'Primavera' });
});

test('construir: sobran piezas que no están en la respuesta, y el orden solo cuenta en las lenguas', () => {
  const x = q('¿Qué hace el estómago?', 'Digiere los alimentos', ['Bombea la sangre', 'Mueve el cuerpo', 'Permite ver']), { suyas, sobran } = F.piezasDe(x, 3);
  assert.deepEqual(suyas, ['Digiere', 'los', 'alimentos']); assert.equal(sobran.length, 2); assert.ok(!sobran.some(w => suyas.includes(w)));
  const alReves = ['los', 'alimentos', 'Digiere'];
  assert.ok(F.construida(x, suyas, 'ingles')); assert.ok(!F.construida(x, alReves, 'ingles')); assert.ok(F.construida(x, alReves, 'natura')); assert.ok(!F.construida(x, ['los', 'alimentos', 'Bombea'], 'natura'));
});

const cada = f => { for (const m in TEMARIO) TEMARIO[m].forEach((n, i) => n.temas.forEach(([t, g]) => f(m, Math.ceil((i + 1) / 2), t, g))); };
test('en todos los temas, cada forma tiene una sola solución y nada vacío', () => {
  cada((m, curso, tema, g) => {
    const otras = Array.from({ length: 30 }, g);
    for (let k = 0; k < 4; k++) {
      const x = g(), donde = `${m} ${curso} ${tema}: ${x.prompt}`, { tipo, grupo } = F.formaDe(x, curso, () => otras);
      if (tipo === 'palabra' && !x.teclea) assert.match(F.partes(x.correct).palabra, /^\p{L}{2,12}$/u, donde);
      if (tipo === 'numero') assert.match(String(x.correct).replace(/[\s\u00a0]/g, ''), /^\d+(,\d+)?$/, donde);
      if (tipo === 'frase' && !x.ordena) { const p = F.piezasDe(x, curso); assert.ok(p.suyas.length >= 2 && p.suyas.every(Boolean), donde); }
      if (tipo === 'unir') { assert.equal(new Set(grupo.pares.map(p => p.a)).size, 4, donde); assert.equal(new Set(grupo.pares.map(p => p.b.toLowerCase())).size, 4, donde); }
      if (tipo === 'clasificar') { assert.ok(grupo.filas.length === 4 && grupo.cajas.length > 1 && grupo.cajas.length < 4, donde); assert.ok(grupo.filas.every(f => f.t && grupo.cajas.includes(f.c)), donde); }
    }
  });
});

test('elegir entre opciones es como mucho la mitad en cada materia', () => {
  const n = {}, e = {};
  cada((m, curso, tema, g) => { const otras = Array.from({ length: F.HERMANAS }, g); for (let k = 0; k < 6; k++) { n[m] = (n[m] || 0) + 1; e[m] = (e[m] || 0) + (F.formaDe(g(), curso, () => otras).tipo === 'elegir' ? 1 : F.RESUELVE < 1 ? 1 - F.RESUELVE : 0); } });
  for (const m in n) assert.ok(e[m] / n[m] <= .5, `${m}: ${Math.round(e[m] / n[m] * 100)} %`);
});
