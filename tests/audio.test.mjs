// v4.65.1 Si abrir el audio deja parada la página, la siguiente vez se sigue sin sonido en vez de volver a pararse
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const mem = new Map(), CLAVE = 'lp-audio-atasco'; let creados = 0, tarda = 0, ahora = 1e12; Date.now = () => ahora;
globalThis.localStorage = { getItem: k => mem.get(k) ?? null, setItem: (k, v) => mem.set(k, String(v)), removeItem: k => mem.delete(k) };
globalThis.window = { AudioContext: class { constructor() { creados++; assert.ok(mem.has(CLAVE), 'se apunta antes de abrir'); ahora += tarda; this.state = 'running'; } } };
let n = 0; const nuevo = () => import('../js/audio.js?v=' + n++); // como volver a abrir la app
test('si abre bien, no queda nada apuntado y se abre una sola vez', async () => { const A = await nuevo(); assert.ok(A.unlock()); assert.ok(A.unlock()); assert.equal(creados, 1); assert.equal(mem.has(CLAVE), false); });
test('si tardó mucho, la próxima vez no lo intenta; a la semana, sí', async () => {
  tarda = 9000; assert.ok((await nuevo()).unlock()); assert.ok(mem.has(CLAVE)); creados = 0;
  const B = await nuevo(); assert.equal(B.unlock(), null); assert.equal(creados, 0); assert.doesNotThrow(() => B.sfx('win'));
  ahora += 8 * 86400000; tarda = 0; assert.ok((await nuevo()).unlock()); assert.equal(mem.has(CLAVE), false);
});
test('si se cerró la app a medias, tampoco; y al volver a poner el sonido se intenta otra vez', async () => { mem.set(CLAVE, String(ahora)); const C = await nuevo(); assert.equal(C.unlock(), null); C.setMuted(false); assert.ok(C.unlock()); });
test('el primer toque solo abre el audio donde hace falta', () => assert.match(readFileSync(new URL('../js/speech.js', import.meta.url), 'utf8'), /if \(\/\^Apple\/\.test\(navigator\.vendor \|\| ''\)\) document\.addEventListener\('pointerdown', \(\) => unlock\(\)/));
