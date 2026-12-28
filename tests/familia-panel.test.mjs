// v4.36.0: la sesión a medias sigue otro día, y Familia por partes con hasta seis jugadores
import test from 'node:test';
import assert from 'node:assert/strict';
const mem = new Map();
globalThis.localStorage = { getItem: k => mem.has(k) ? mem.get(k) : null, setItem: (k, v) => mem.set(k, String(v)), removeItem: k => mem.delete(k) };
const P = await import('../js/progress.js'), S = await import('../js/subjects.js'), A = await import('../js/pausa.js'), F = await import('../js/familia-panel.js'), N = await import('../js/nube.js');
const hoy = P.localDay(), ayer = P.localDay(-1);

test('faltó la segunda parte: se ofrece seguir hasta tres días después, y no si se acabó', () => {
  const f = x => P.faltoParte(P.sanitize(x));
  assert.ok(f({ lastSessionDay: ayer })); assert.ok(f({ lastSessionDay: P.localDay(-3), lastComboDay: P.localDay(-4) }));
  assert.ok(f({ lastSessionDay: ayer, learn: { sdia: P.localDay(-2) } }));
  for (const x of [null, { lastSessionDay: hoy }, { lastSessionDay: ayer, lastComboDay: ayer }, { lastSessionDay: ayer, learn: { sdia: ayer } }, { lastSessionDay: ayer, learn: { sdia: hoy } }, { lastSessionDay: P.localDay(-4) }]) assert.ok(!f(x), JSON.stringify(x));
});
test('lo que dejó cada jugador se puede mirar sin elegirlo', () => {
  mem.clear(); P.elegirPerfil('perfil-2'); P.guardarCurso('5'); A.guardaPausa('sesion', 1, 4, {}); P.elegirPerfil(''); P.guardarCurso('2');
  assert.deepEqual(A.pausas(), []); assert.deepEqual(A.pausas('perfil-2').map(x => [x.id, x.dia]), [['sesion', hoy]]); assert.equal(P.cursoDe('perfil-2'), '5'); assert.equal(P.cursoActual(), '2');
  const e = (id, p) => F.estadoHoy({ id, p: P.sanitize(p) }).que;
  assert.equal(e('perfil-2', {}), 'medias'); assert.equal(e('', {}), 'no'); assert.equal(e('', { lastSessionDay: hoy }), 'medias'); assert.equal(e('', { lastComboDay: hoy }), 'hecha');
});
test('al salir de Familia vuelve a jugar quien estaba, salvo que lo hayan quitado', () => {
  mem.clear(); for (const id of ['', 'perfil-2']) { P.elegirPerfil(id); P.save({ ...P.load(), listo: true }); }
  P.elegirPerfil(''); F.recuerdaJugador(); P.elegirPerfil('perfil-2'); F.recuerdaJugador(); F.devuelveJugador(); assert.equal(P.perfilActual(), ''); P.elegirPerfil('perfil-2'); F.devuelveJugador(); assert.equal(P.perfilActual(), 'perfil-2');
  F.recuerdaJugador(); N.vacia('perfil-2'); P.elegirPerfil(''); F.devuelveJugador(); assert.equal(P.perfilActual(), '');
});
test('empezar de cero conserva lo que ha decidido la familia; quitar no deja nada', () => {
  const p = P.sanitize({ nombre: 'Lola', alias: 'Rayo', online: 'sala', limiteFs: 20, stars: 90, learn: { sdia: hoy }, played: { moto: 3 } }), c = F.deCero(p);
  assert.deepEqual([c.nombre, c.alias, c.online, c.limiteFs, c.stars, c.learn], ['Lola', 'Rayo', 'sala', 20, 0, undefined]); assert.deepEqual(c.played, {});
  mem.clear(); P.elegirPerfil('perfil-6'); P.save(c); P.guardarCurso('3'); A.guardaPausa('maths', 1, 4, {}); mem.set('fs_save-perfil-6', '{}'); mem.set('lp-sesion-t-perfil-6', '{}'); mem.set('lp-luces-perfil-6', '{}'); assert.equal(P.perfilActual(), 'perfil-6');
  N.vacia('perfil-6'); assert.deepEqual([...mem.keys()], ['learn-and-play-profile']); assert.equal(P.perfiles().length, 6);
});
test('las tres partes se pintan sin huecos, con uno y con seis jugadores', () => {
  mem.clear(); for (const n of [1, 6]) {
    P.PERFILES.slice(0, n).forEach((id, i) => { P.elegirPerfil(id); P.guardarCurso(String(i + 1)); P.save({ ...P.load(), listo: true, nombre: 'Niño ' + i, lastSessionDay: ayer }); }); P.elegirPerfil('');
    const jugadores = P.perfiles(), yo = jugadores[0], c = { p: P.load(), yo, nombre: yo.nombre, jugadores, themes: [], version: '1' };
    F.alEntrar(); const h = F.familiaHtml(c); assert.equal(h.split('data-hijo=').length - 1, n); assert.ok(!/undefined|NaN|\[object/.test(h)); F.enCuenta(); assert.ok(!/undefined|NaN|\[object/.test(F.familiaHtml(c)));
  }
});
// v4.38.0: a Familia se entra también antes de elegir jugador, aunque no haya ninguno
test('Familia sin jugadores: se puede añadir uno y llegar a los ajustes; luego salen solo los que hay', () => {
  mem.clear(); const h = () => { const jugadores = P.perfiles(); return F.familiaHtml({ p: P.load(), nombre: 'Lola', themes: [], jugadores, yo: jugadores.find(x => x.id === P.perfilActual()) }); };
  F.alEntrar('jugadores'); assert.match(h(), /Aún no hay jugadores/); assert.match(h(), /id="hijo-otro"/); assert.ok(!/data-hijo=|id="su-nombre"|undefined/.test(h()));
  P.elegirPerfil('perfil-2'); P.save({ ...P.load(), nombre: 'Lola', listo: true }); assert.match(h(), /id="su-nombre"/); assert.equal(h().split('data-hijo=').length, 2);
});
test('al salir de Familia nunca se queda elegido un jugador que no existe', () => {
  mem.clear(); P.elegirPerfil(''); F.recuerdaJugador(); P.elegirPerfil('perfil-3'); P.save({ ...P.load(), listo: true }); P.elegirPerfil(''); F.devuelveJugador(); assert.equal(P.perfilActual(), 'perfil-3');
});
