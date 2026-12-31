// v4.66 Premios de la familia: tiempo extra, reto de la semana y día libre
import test from 'node:test';
import assert from 'node:assert/strict';
const mem = new Map();
globalThis.localStorage = { getItem: k => mem.has(k) ? mem.get(k) : null, setItem: (k, v) => mem.set(k, String(v)), removeItem: k => mem.delete(k) };
const P = await import('../js/progress.js'), F = await import('../js/familia.js'), R = await import('../js/regalos.js'), { fusion } = await import('../js/fusion.js'), { deCero } = await import('../js/familia-panel.js');
const lunes = P.localDay(-((new Date().getDay() + 6) % 7)), copia = x => JSON.parse(JSON.stringify(x));

test('tiempo extra: se gasta después del ganado y deja jugar aunque ya se haya llegado al límite', () => {
  const p = P.sanitize({ playMinutes: 50 }); F.ponLimite(p, 20); P.gastaFs(p, 20); assert.equal(P.noPuede(p), 'tope');
  P.regala(p, 15, 'finde'); assert.equal(P.noPuede(p), ''); assert.equal(P.tiempoFs(p).hoy, 15); assert.equal(P.tiempoFs(p).guardados, 30);
  for (let i = 0; i < 90; i++) P.gastaFs(p, 1 / 6); assert.equal(P.noPuede(p), 'tope'); assert.ok(Math.abs(p.playMinutes - 30) < .02); assert.ok(Math.abs(P.tiempoFs(p).jugados - 35) < .01);
  const q = P.sanitize({ playMinutes: 3 }); P.regala(q, 5, 'si'); P.gastaFs(q, 4); assert.equal(q.playMinutes, 0); assert.ok(Math.abs(q.regalo - 4) < 1e-9); P.gastaFs(q, 9); assert.equal(q.regalo, 0); assert.equal(P.noPuede(q), 'tiempo');
  const s = P.sanitize({ playMinutes: 30, limiteFs: 20 }); P.regala(s, 10, 'si'); P.gastaFs(s, 25); assert.equal(s.playMinutes, 10); assert.equal(s.regalo, 5); assert.equal(P.tiempoFs(s).hoy, 5); // a caballo del límite
});

test('un regalo se abre una vez, solo se quita sin abrir, y no se admite basura', () => {
  const p = P.sanitize({ playMinutes: 0 }); P.regala(p, 10, 'bien'); P.regala(p, 30, 'ayuda'); const [a, b] = Object.keys(P.regalos(p));
  assert.equal(P.sinAbrir(p).length, 2); assert.equal(P.quitaRegalo(p, a), true); assert.equal(P.quitaRegalo(p, a), false); const queda = P.sinAbrir(p)[0].m; assert.equal(p.regalo, queda);
  P.abreRegalos(p); assert.equal(P.sinAbrir(p).length, 0); assert.equal(R.avisoRegalo(p), ''); assert.equal(P.quitaRegalo(p, b), false); assert.equal(p.regalo, queda);
  const m = P.sanitize({ regalo: 1e9, regalos: { x: { m: 9999, q: 'si', d: '2026-12-31' }, '<b>': { m: 5, q: 'si', d: '2026-12-31' }, y: { m: 5, q: '<i>', d: '2026-12-31' }, z: 3 }, reto: { n: 1, m: 999 }, libre: 'siempre', retoDia: 7 });
  assert.equal(m.regalo, 600); assert.deepEqual(m.regalos, { x: { m: 60, q: 'si', d: '2026-12-31' } }); assert.ok(!('reto' in m) && !('libre' in m) && !('retoDia' in m));
  for (let i = 0; i < 20; i++) P.regala(p, 5, 'si'); assert.equal(Object.keys(p.regalos).length, 12);
});

test('reto de la semana: cuenta días distintos con la sesión acabada, premia una vez y vuelve el lunes', () => {
  const p = P.sanitize({ playMinutes: 0, reto: { n: 3, m: 30 } }); assert.equal(P.estadoReto(p).van, 0);
  const dia = i => { const [a, m, d] = lunes.split('-').map(Number); return P.localDay(i, new Date(a, m - 1, d)); };
  p.diario = { [dia(-1)]: { plan: 1 }, [dia(0)]: { plan: 2 }, [dia(1)]: { mision: 1 } }; assert.equal(P.estadoReto(p).van, 1); assert.equal(P.revisaReto(p), false);
  p.diario = { [dia(0)]: { plan: 1 }, [dia(1)]: { plan: 1 }, [dia(2)]: { plan: 1 } }; assert.equal(P.revisaReto(p), true); assert.equal(P.revisaReto(p), false); assert.equal(p.regalo, 30); assert.equal(P.sinAbrir(p)[0].q, 'reto');
  assert.match(R.retoHtml(p), /superado/); p.reto = { n: 3, m: 60 }; assert.equal(P.revisaReto(p), false); // cambiarlo no lo da otra vez
  p.retoDia = dia(-7); assert.equal(P.estadoReto(p).ganado, false);
  const q = P.sanitize({ playMinutes: 0, lastSessionDay: P.localDay(), learn: { sdia: P.localDay() } }); assert.equal(P.cierraPlan(q), true); assert.equal(P.diario(q)[P.localDay()].plan, 1);
});

test('día libre: hoy se juega sin la sesión, y mañana no', () => {
  const p = P.sanitize({ playMinutes: 9, primero: true }); assert.equal(P.noPuede(p), 'sesion'); assert.match(R.premiosHtml(p, 'Ana'), /id="dia-libre"/);
  p.libre = P.localDay(); assert.equal(P.noPuede(P.sanitize(p)), ''); p.libre = P.localDay(-1); assert.equal(P.noPuede(p), 'sesion');
  assert.doesNotMatch(R.premiosHtml(P.sanitize({}), 'Ana'), /dia-libre/);
});

test('dos dispositivos: el regalo del móvil llega a la tableta sin perderse ni repetirse', () => {
  const base = { p: P.sanitize({ playMinutes: 10, stars: 5 }) }, movil = copia(base), tableta = copia(base); P.regala(movil.p, 15, 'bien'); P.gastaFs(tableta.p, 4);
  const r = fusion(base, tableta, movil).p; assert.equal(r.regalo, 15); assert.equal(r.playMinutes, 6); assert.equal(P.sinAbrir(r).length, 1);
  const abre = copia({ p: r }); P.abreRegalos(abre.p); P.gastaFs(abre.p, 11); const otro = copia({ p: r }); P.regala(otro.p, 5, 'si');
  const s = fusion({ p: r }, abre, otro).p; assert.equal(s.regalo, 15); assert.equal(P.sinAbrir(s).length, 1); // 15 - 5 + 5
  const antes = { p: P.sanitize({ playMinutes: 0, reto: { n: 3, m: 30 } }) }, x = copia(antes), y = copia(antes); for (const z of [x, y]) { z.p.retoDia = lunes; P.regala(z.p, 30, 'reto', 'reto-' + lunes); }
  y.p.stars = 3; assert.equal(fusion(antes, x, y).p.regalo, 30); // el reto, ganado en los dos, da un premio
  y.p.reto = undefined; delete y.p.reto; assert.ok(!fusion(x, x, y).p.reto);
});

test('lo que se ve: sin huecos, y empezar de cero conserva el reto', () => {
  const p = P.sanitize({ playMinutes: 9, primero: true, reto: { n: 5, m: 30 } }); P.regala(p, 10, 'fiesta');
  for (const h of [R.premiosHtml(p, 'Ana', 2), R.avisoRegalo(p), R.retoHtml(p), F.limiteHtml(p, 'Ana')]) assert.doesNotMatch(h, /undefined|NaN|null/);
  assert.match(R.premiosHtml(p, 'Ana', 2), /Dar a todos/); assert.doesNotMatch(R.premiosHtml(p, 'Ana'), /Dar a todos/); assert.match(R.retoHtml(p), /0 de 5 sesiones/);
  assert.deepEqual(deCero(p).reto, { n: 5, m: 30 }); for (const k of P.MOTIVOS) assert.ok(R.POR[k]);
});
