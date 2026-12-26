// v4.1.0 «Arreglos de uso»: que no vuelvan los rótulos bajo los botones, la barra que tapa ni los puentes diminutos
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const fun = readFileSync(new URL('../js/fun.js', import.meta.url), 'utf8'), css = readFileSync(new URL('../css/styles.css', import.meta.url), 'utf8');

test('el rótulo de un juego está vacío hasta empezar y deja sitio a Salir y Pausa', () => {
  assert.doesNotMatch(fun, /^ {2}hud\.textContent=/m); // el cartel de inicio ya dice qué hacer
  assert.match(fun, /#hud:empty\{display:none\}/);
  assert.match(fun, /max-width:calc\(100% - 164px\)/);
});

test('Carrera de puentes: en vertical se amplía y la cámara no se sale del mundo', () => {
  const cuerpo = fun.match(/ {2}function camara\(w,h,d\)\{[\s\S]*?\n {2}\}/)[0];
  const camara = (w, h, x) => new Function('W', 'H', 'actors', 'w', 'h', `let cam=null,running=false;${cuerpo};return camara(w,h,1)`)(1000, 600, [{ x }], w, h);
  for (const [w, h] of [[360, 640], [390, 844], [430, 932], [768, 1024]]) for (const x of [42, 400, 956]) {
    const c = camara(w, h, x), px = x * c.s + c.ox;
    assert.ok(c.s >= w / 1000 * 1.3, `${w}x${h}: se ve pequeño (${c.s})`);
    assert.ok(px > 0 && px < w, `${w}x${h}: el jugador se sale (${px})`);
    assert.ok(c.ox <= .01 && c.ox >= w - 1000 * c.s - .01 && c.oy >= 0);
  }
  assert.equal(camara(844, 390, 100).alto, false);
});

test('la letra pequeña de los menús no baja de 0,9 rem en la hoja de la 4.1', () => {
  const v41 = css.slice(css.indexOf('/* 4.1 '));
  assert.ok(v41.length > 500);
  for (const [, n] of v41.replace(/#familia small[^}]*\}/, '').matchAll(/font-size:([\d.]+)rem/g)) assert.ok(+n >= .9, n);
});
