// v4.61 La app se entera de que hay una versión nueva y la pone sin cortar nada ni recargar sin parar
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const lee = f => readFileSync(new URL('../' + f, import.meta.url), 'utf8');
const mem = new Map(); globalThis.sessionStorage = { getItem: k => mem.get(k) ?? null, setItem: (k, v) => mem.set(k, v) };
const { masNueva, busca, avisoHtml } = await import('../js/version.js');

test('version.json, la app y el modo sin conexión dicen la misma versión', () => {
  const { version } = JSON.parse(lee('version.json'));
  assert.equal(lee('js/app.js').match(/APP_VERSION = '([\d.]+)'/)[1], version);
  assert.equal(lee('sw.js').match(/learn-and-play-v([\d.]+)"/)[1], version);
});
test('solo cuenta una versión mayor y bien escrita', () => {
  assert.ok(masNueva('4.61.0', '4.60.0') && masNueva('4.100.0', '4.99.9') && masNueva('5.0.0', '4.61.3'));
  for (const v of ['4.61.0', '4.60.9', '3.99.0', '', undefined, null, 5, '<b>', '9.9']) assert.ok(!masNueva(v, '4.61.0'), String(v));
});
test('sin conexión no pasa nada; con versión nueva sale el aviso, salvo si se acaba de intentar', async () => {
  globalThis.fetch = async () => { throw new Error('sin red'); }; assert.equal(await busca('4.61.0'), ''); assert.equal(avisoHtml(), '');
  globalThis.fetch = async () => ({ ok: true, json: async () => ({ version: '4.62.0' }) }); assert.equal(await busca('4.61.0'), '4.62.0'); assert.match(avisoHtml(), /Actualizar/);
  mem.set('lp-puesta', `4.62.0|${Date.now()}`); assert.equal(avisoHtml(), '');
  mem.set('lp-puesta', `4.62.0|${Date.now() - 700000}`); assert.match(avisoHtml(), /Actualizar/);
});
test('la versión no se guarda para usarla sin conexión', () => { assert.doesNotMatch(lee('sw.js'), /"\.\/version\.json"/); assert.match(lee('sw.js'), /endsWith\("\/version\.json"\)\) return/); });
