// v4.68 Que las respuestas quepan en la pantalla: cuánto se aprieta y qué va detrás de ellas
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { nivelQueCabe, NIVELES } from '../js/encaja.js';
const lee = f => readFileSync(new URL('../' + f, import.meta.url), 'utf8');
const de = (...l) => n => l[n];

test('se aprieta lo menos posible para que quepa todo', () => {
  assert.equal(nivelQueCabe(de([400, 500]), 550), 0);
  assert.equal(nivelQueCabe(de([600, 700], [480, 540]), 550), 1);
});
test('si las ayudas no caben de ninguna manera, mandan las respuestas', () => {
  assert.equal(nivelQueCabe(de([600, 900], [540, 800], [500, 700], [450, 600]), 550), 1);
});
test('si no caben ni las respuestas, el último nivel; y nunca se agranda en la misma pregunta', () => {
  assert.equal(nivelQueCabe(de([900, 900], [800, 800], [700, 700], [600, 600]), 550), NIVELES);
  assert.equal(nivelQueCabe(de([1, 1], [1, 1], [1, 1], [1, 1]), 550, 2), 2);
});
test('los botones de ayuda van detrás de las respuestas y la hoja de estilo tiene los tres niveles', () => {
  for (const f of ['js/subjects.js', 'js/prueba-juego.js']) { const s = lee(f), i = s.indexOf('<div class="ayudas">'); assert.ok(i > s.indexOf('<div class="resp">') && s.indexOf('${m === \'maths\' ? botonMesa', i) === i + '<div class="ayudas">'.length, f); }
  const css = lee('css/styles.css'); for (let n = 2; n <= NIVELES; n++) assert.ok(css.includes(`[data-encaja="${n}"]`));
  assert.match(css, /\[data-encaja\] \.teclado>div button\{min-height:48px\}/); // por mucho que se apriete, se puede tocar con el dedo
  assert.match(lee('js/app.js'), /import '\.\/encaja\.js'/); assert.ok(lee('sw.js').includes('./js/encaja.js'));
});
