// v4.64: código opcional para entrar en cada jugador
import test from 'node:test';
import assert from 'node:assert/strict';
const caja = () => { const m = new Map(); return { getItem: k => m.has(k) ? m.get(k) : null, setItem: (k, v) => m.set(k, String(v)), removeItem: k => m.delete(k), clear: () => m.clear() }; };
globalThis.localStorage = caja(); globalThis.sessionStorage = caja();
const P = await import('../js/progress.js'), C = await import('../js/cerrojo.js'), F = await import('../js/familia-panel.js'), { fusion } = await import('../js/fusion.js'), { codigoHtml } = await import('../js/familia.js');
const con = (s, o = {}) => { const p = P.sanitize({ nombre: 'Lola', listo: true, ...o }); C.ponCodigo(p, s); return p; };

test('se pone, se comprueba y se quita; los cuatro números no quedan escritos', () => {
  const p = con('0427'); assert.ok(C.conCodigo(p) && C.esCodigo(p, '0427') && !C.esCodigo(p, '427') && !C.esCodigo(p, '')); assert.ok(!JSON.stringify(p).includes('0427'));
  assert.equal(P.sanitize(JSON.parse(JSON.stringify(p))).codigo, p.codigo); for (const x of [5, {}, '<b>', '', 'a'.repeat(9)]) assert.ok(!('codigo' in P.sanitize({ codigo: x })));
  for (const x of ['123', '12345', 'abcd', '']) { const q = con('1111'); C.ponCodigo(q, x); assert.ok(!C.conCodigo(q)); }
  assert.ok(!C.esCodigo(P.sanitize({}), 'x'));
  for (let i = 0; i < 1e4; i++) { const q = con(String(i).padStart(4, '0')); if (P.sanitize(q).codigo !== q.codigo) assert.fail('huella que no se conserva: ' + i); }
});
test('cerrado hasta que entra, y otra vez cuando ha jugado otro', () => {
  localStorage.clear(); sessionStorage.clear(); P.elegirPerfil(''); P.save(con('1234')); assert.ok(C.cerrado());
  C.entra(''); assert.ok(!C.cerrado()); P.elegirPerfil('perfil-2'); P.save(P.sanitize({ listo: true })); assert.ok(!C.cerrado()); C.entra(); P.elegirPerfil(''); assert.ok(C.cerrado()); C.entra(); C.sal(); assert.ok(C.cerrado());
});
test('cinco fallos seguidos hacen esperar solo a ese jugador; acertar los borra', () => {
  localStorage.clear(); const p = con('1234'), falla = n => { for (let i = 0; i < n; i++) assert.equal(C.prueba('', p, '0000'), 'no'); };
  falla(4); assert.equal(C.prueba('', p, '1234'), 'si'); falla(4); assert.equal(C.prueba('', p, '0000'), 'espera'); assert.ok(C.espera('') > 290000); assert.equal(C.prueba('', p, '1234'), 'espera'); assert.equal(C.prueba('perfil-2', p, '1234'), 'si');
  const ahora = Date.now; Date.now = () => ahora() + 301000; assert.equal(C.prueba('', p, '1234'), 'si'); Date.now = ahora;
});
test('viaja en la cuenta: ponerlo, cambiarlo y quitarlo llega a los demás dispositivos', () => {
  const f = p => ({ p: P.sanitize(p) }), sin = f({ stars: 5 }), a = f(con('1111', { stars: 5 })), b = f(con('2222', { stars: 9 }));
  assert.equal(fusion(sin, a, f({ stars: 9 })).p.codigo, a.p.codigo); assert.equal(fusion(a, f({ ...a.p, stars: 7 }), b).p.codigo, b.p.codigo);
  assert.ok(!fusion(a, sin, f({ ...a.p, stars: 9 })).p.codigo); assert.ok(!fusion(a, f({ ...a.p, stars: 9 }), sin).p.codigo);
});
test('empezar de cero lo conserva y Familia dice si lo tiene', () => {
  const p = con('1234', { stars: 9 }); assert.equal(F.deCero(p).codigo, p.codigo);
  assert.match(codigoHtml(p, 'Lola'), /Con código[\s\S]*Quitar el código/); assert.ok(!/Quitar el código/.test(codigoHtml(P.sanitize({}), 'Lola')));
});
