// Ejecutar: TZ=Europe/Madrid node --test tests/*.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';

const store = new Map();
globalThis.localStorage = {
  getItem: k => (store.has(k) ? store.get(k) : null),
  setItem: (k, v) => store.set(k, String(v)),
  removeItem: k => store.delete(k),
};
const { localDay, sanitize, parseProgress, load, completeSession } = await import('../js/progress.js');

test('localDay usa la fecha local, no UTC', () => {
  // 22:30 UTC del 10 de julio = 00:30 del 11 en Madrid (verano)
  const now = new Date('2026-07-10T22:30:00Z');
  assert.equal(localDay(0, now), process.env.TZ === 'Europe/Madrid' ? '2026-07-11' : localDay(0, now));
  assert.equal(localDay(-1, new Date(2026, 2, 30, 12)), '2026-03-29');
});

test('sanitize fuerza tipos y rangos', () => {
  const p = sanitize({ stars: 'mucho', sessions: -5, badges: ['ok-1', '<img src=x>'], lastSessionDay: 'ayer',
    mastery: { dog: { level: 99, ok: 3, ko: 'x', due: 1 }, __proto__: { x: 1 } }, extra: { a: 1 } });
  assert.equal(p.stars, 0);
  assert.equal(p.sessions, 0);
  assert.deepEqual(p.badges, ['ok-1']);
  assert.equal(p.lastSessionDay, '');
  assert.equal(p.mastery.dog.level, 5);
  assert.equal(p.mastery.dog.ko, 0);
  assert.deepEqual(p.extra, { a: 1 });
  assert.equal(Object.getPrototypeOf(p.mastery), Object.prototype);
});

test('parseProgress rechaza lo que no es un objeto JSON', () => {
  assert.throws(() => parseProgress('[]'));
  assert.throws(() => parseProgress('no es json'));
  assert.throws(() => parseProgress('x'.repeat(200001)));
  assert.equal(parseProgress('{"stars":7}').stars, 7);
});

test('load sobrevive a datos corruptos', () => {
  store.set('learn-and-play-progress', '{"stars":"abc"');
  assert.equal(load().stars, 0);
});

test('completeSession suma estrellas y el día', () => {
  store.clear();
  const r = completeSession(5, 5);
  assert.equal(r.progress.stars >= 5, true);
  assert.equal(r.progress.diasTotal, 1); assert.deepEqual(r.progress.dias, [localDay()]);
});

test('la cartera de Friends Stars es por perfil', async () => {
  const { fsSaveKey } = await import('../js/progress.js');
  store.clear();
  assert.equal(fsSaveKey(), 'fs_save');
  store.set('learn-and-play-profile', 'perfil-2');
  assert.equal(fsSaveKey(), 'fs_save-perfil-2');
  store.set('fs_save', JSON.stringify({ coins: 10 }));
  store.set('fs_save-perfil-2', JSON.stringify({ coins: 0 }));
  completeSession(5, 5);
  assert.equal(JSON.parse(store.get('fs_save')).coins, 10);
  assert.equal(JSON.parse(store.get('fs_save-perfil-2')).coins, 10);
});
