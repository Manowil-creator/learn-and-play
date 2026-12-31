// v4.58.0 «Modo de uso»: elegir entre solo este dispositivo y cuenta de Google, y cambiar de uno a otro
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const mem = new Map();
globalThis.localStorage = new Proxy({ getItem: k => mem.has(k) ? mem.get(k) : null, setItem: (k, v) => mem.set(k, String(v)), removeItem: k => mem.delete(k) }, { ownKeys: () => [...mem.keys()], getOwnPropertyDescriptor: (_, k) => mem.has(k) ? { enumerable: true, configurable: true, value: mem.get(k) } : undefined, get: (t, k) => t[k] });
const P = await import('../js/progress.js'), N = await import('../js/nube.js'), M = await import('../js/modo.js');
let filas = [], existe = true, falla = null, espera = null;
const tabla = () => { let op = 's', d, f = []; const q = { select: () => q, order: () => q, limit: () => q, eq: (k, v) => { f.push(x => x[k] === v); return q; }, insert: x => { op = 'i'; d = x; return q; }, update: x => { op = 'u'; d = x; return q; }, upsert: x => { op = 'i'; d = x; return q; },
  then: (si, no) => (espera || Promise.resolve()).then(() => { if (falla) throw falla; if (op === 'i') { if (!existe) return { error: { code: '23503', message: 'violates foreign key' } }; filas.push(structuredClone(d)); return { data: null, error: null }; } const l = filas.filter(x => f.every(g => g(x))); if (op === 'u') l.forEach(x => Object.assign(x, structuredClone(d))); return { data: structuredClone(l), error: null }; }).then(si, no) }; return q; };
let admin = false;
N.usaCliente({ from: t => t === 'lp_jugadores' ? tabla() : { select: () => ({ order: () => ({ limit: async () => ({ data: [], error: null }) }) }) }, auth: { signOut: async () => ({}) }, rpc: async f => { if (f === 'lp_borrar_cuenta') { filas = []; existe = false; } return { data: f === 'lp_admin_soy' ? admin : null, error: null }; } });
async function conCuenta() { mem.clear(); filas = []; existe = true; falla = null; mem.set('fs_auth', JSON.stringify({ user: { id: 'u1', email: 'a@b.c' } })); P.elegirPerfil(''); P.guardarCurso('3'); const p = P.load(); p.listo = true; p.nombre = 'Leo'; p.stars = 40; P.save(p); N.junta({ '': '' }); assert.equal((await N.sincroniza()).error, undefined); }

test('se pregunta solo a quien no ha elegido y no tiene cuenta', async () => {
  mem.clear(); assert.equal(M.modoElegido(), false); M.apuntaModo(); assert.equal(M.modoElegido(), true);
  await conCuenta(); assert.equal(mem.has('lp-modo'), false); assert.equal(M.modoElegido(), true);
});
test('de la cuenta a local: baja antes lo de otros dispositivos, borra la nube y aquí queda todo', async () => {
  await conCuenta(); filas[0].datos.p.stars = 55; filas[0].v++; // ha practicado en la tableta
  const r = await N.traeTodo(); assert.equal(r.cambia, true); await N.borraCuenta();
  assert.equal(P.load().stars, 55); assert.equal(P.load().nombre, 'Leo'); assert.equal(N.sesion(), null); assert.equal(filas.length, 0); assert.ok(![...mem.keys()].some(k => k.startsWith('lp-nube')));
});
test('traeTodo no se conforma con una sincronización a medias que ya estaba en marcha', async () => {
  await conCuenta(); filas[0].datos.p.stars = 60; filas[0].v++; let suelta; espera = new Promise(r => { suelta = r; });
  const una = N.sincroniza(() => false), dos = N.traeTodo(); suelta(); espera = null; assert.equal((await una).cambia, false); assert.equal((await dos).cambia, true); assert.equal(P.load().stars, 60);
});
test('si la cuenta se borró desde otro dispositivo, este sigue sin ella y no la vuelve a crear', async () => {
  await conCuenta(); filas = []; existe = false; const r = await N.sincroniza(); assert.equal(r.sinCuenta, true); assert.equal(N.sesion(), null); assert.equal(filas.length, 0); assert.equal(P.load().stars, 40);
});
test('de local a cuenta otra vez: sube lo de aquí', async () => {
  await conCuenta(); await N.borraCuenta(); existe = true; mem.set('fs_auth', JSON.stringify({ user: { id: 'u2', email: 'a@b.c' } })); N.junta({ '': '' }); await N.sincroniza(); assert.equal(filas.length, 1); assert.equal(filas[0].datos.p.stars, 40);
});
test('sin red no se borra nada', async () => { await conCuenta(); falla = new TypeError('Failed to fetch'); assert.ok((await N.traeTodo()).error); assert.ok(N.sesion()); falla = null; assert.equal(filas.length, 1); });
test('las tarjetas dicen lo mismo que la política', () => {
  const c = M.tarjeta('cuenta'), l = M.tarjeta('local'); for (const x of [/correo/, /foto/, /IP/, /Irlanda/, /12 meses/, /quien administra/]) assert.match(c, x);
  assert.match(l, /Sí, si se pierde el dispositivo/); assert.match(l, /copia de seguridad/);
  const s = readFileSync(new URL('../js/cuenta.js', import.meta.url), 'utf8'); assert.match(s, /Tu cuenta de Google no se borra/); assert.match(s, /también perderás el panel/);
});
test('si el navegador no deja guardar, «Usar sin cuenta» lo dice y no sigue; al poder, sigue', () => {
  mem.clear(); const el = {}, app = { innerHTML: '', querySelector: s => el[s] = el[s] || { textContent: '', scrollIntoView() {} } }; let sigue = 0;
  globalThis.window = { scrollTo() {} }; M.eligeModo(app, { local: () => sigue++, cuenta: async () => {}, error: String });
  Object.defineProperty(mem, 'set', { configurable: true, value: () => { throw new Error('QuotaExceededError'); } });
  el['#modo-local'].onclick(); assert.equal(sigue, 0); assert.equal(el['#modo-msg'].textContent, M.SIN_GUARDAR);
  delete mem.set; el['#modo-local'].onclick(); assert.equal(sigue, 1); assert.equal(M.modoElegido(), true);
});
test('ningún id repetido en la primera pantalla: con el título y el botón iguales, el botón no hacía nada (v4.65.2)', () => {
  const app = { innerHTML: '', querySelector: () => ({}) }; globalThis.window = { scrollTo() {} }; M.eligeModo(app, { local() {}, cuenta() {}, error: String });
  const ids = [...app.innerHTML.matchAll(/ id="([^"]+)"/g)].map(m => m[1]); assert.deepEqual(ids, [...new Set(ids)]); assert.match(app.innerHTML, /<button id="modo-local">/); assert.match(app.innerHTML, /<button id="modo-cuenta">/);
});
