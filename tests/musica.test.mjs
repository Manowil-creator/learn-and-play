// v4.65 Música y flauta: las canciones cuadran, cada nota tiene sus dedos y el oído distingue lo que se toca
import test from 'node:test';
import assert from 'node:assert/strict';
const mem = new Map(); globalThis.localStorage = { getItem: k => mem.has(k) ? mem.get(k) : null, setItem: (k, v) => mem.set(k, String(v)), removeItem: k => mem.delete(k) };
const M = await import('../js/musica.js'), D = await import('../js/musica-dibujos.js'), J = await import('../js/musica-juego.js'), P = await import('../js/progress.js'), { medallas } = await import('../js/logros.js'), { hasArt } = await import('../js/art.js');

test('cada compás de cada canción suma cuatro pulsos y solo usa notas que existen', () => {
  for (const c of M.CANCIONES) { c.comps.forEach((x, i) => { assert.equal(M.pulsos(x), 4, `${c.id}, compás ${i + 1}`); assert.ok(x.every(n => n.k === null || M.NOTAS[n.k])); }); assert.ok(hasArt(c.ic), c.ic); assert.ok(!/undefined|NaN/.test(D.partitura(c.comps)), c.id); assert.equal((D.partitura(c.comps).match(/data-i=/g) || []).length, M.seguidas(c).length); }
  assert.deepEqual(M.notasDe(M.CANCIONES[1]), ['sol', 'la', 'si']); // Mary, con tres notas
  for (const v of M.ZONAS[2].niveles) for (const r of v.x.r) for (const x of M.ritmo(r)) assert.equal(M.pulsos(x), 4, r);
});
test('dedos: barroca y alemana solo cambian en el Fa, y la pista lleva siempre a la nota', () => {
  const d = (k, a) => M.dedos(k, a).join('');
  for (const [k, v] of Object.entries({ do: '01234567', re: '0123456', mi: '012345', fa: '0123467', sol: '0123', la: '012', si: '01', do2: '02', re2: '2' })) { assert.equal(d(k), v); if (k !== 'fa') assert.equal(d(k, true), v); }
  assert.equal(d('fa', true), '01234'); assert.equal(d('fas'), '012356'); assert.equal(d('fas', true), '0123567');
  assert.equal(M.pistaDedos([0], 'si'), 'Tapa el agujero 1 con el índice de la izquierda.'); assert.equal(M.pistaDedos([0, 1, 2], 'si'), 'Destapa el agujero 2.'); assert.equal(M.pistaDedos([1, 0], 'si'), '');
});
test('zonas: ids distintos, dibujos que existen y datos raros que no rompen nada', () => {
  assert.equal(new Set(M.NIVELES.map(v => v.id)).size, 24 + M.CANCIONES.length); for (const z of M.ZONAS) assert.ok(hasArt(z.ic), z.ic); for (const [ic] of M.FAMILIAS) assert.ok(hasArt(ic), ic);
  for (const x of [null, 3, [], { n: 4 }, { n: { fl1: 'x', zz: 2, pe1: 9 }, a: 'si' }]) assert.deepEqual(J.datos({ musica: x }), { n: {} }); assert.deepEqual(J.datos({ musica: { n: { fl1: 2 }, a: true } }), { n: { fl1: 2 }, a: true });
  const d = { n: {} }, orden = []; for (let v; (v = J.siguiente(d));) { const z = M.ZONAS.find(x => x.id === v.zona); assert.ok(J.abierto(d, z, z.niveles.indexOf(v), '1'), v.id); orden.push(v.id); d.n[v.id] = 1; } assert.equal(orden.length, M.NIVELES.length);
  assert.ok(orden.indexOf('fl3') < orden.indexOf('c-mary') && orden.indexOf('fl4') < orden.indexOf('c-jingle'));
});
test('preguntas: una sola buena, sin repetir respuestas', () => {
  for (let i = 0; i < 40; i++) for (const v of M.NIVELES) { const l = v.zona === 'pentagrama' ? M.preguntasPentagrama(v.x) : v.zona === 'oido' ? M.preguntasOido(v.x) : []; for (const q of l) { assert.equal(q.ops.filter(o => o.ok).length, 1, q.t); assert.equal(new Set(q.ops.map(o => o.t || o.ve.join())).size, q.ops.length); assert.ok(q.por && q.t); if (q.ops[0].ve && q.oye) assert.deepEqual(q.ops.find(o => o.ok).ve, q.oye.map(x => x[0])); } }
});
test('el ritmo perdona el retraso del móvil, pero no saltarse notas ni tocar de más', () => {
  const g = M.golpes(M.ritmo('1 .5 .5 1 -1 | 2 1 1')); assert.deepEqual(g, [0, 1, 1.5, 2, 4, 6, 7]);
  const v = l => M.comparaRitmo(g, l).vale; assert.ok(v(g) && v(g.map(x => x + .25)) && v(g.map((x, i) => x + (i % 2 ? .1 : -.1))));
  assert.ok(!v([]) && !v(g.slice(0, 4)) && !v([...g, 3, 5]) && !v([0, 1, 2, 3, 4, 5, 6, 7])); assert.equal(M.comparaRitmo(g, g.slice(1)).bien[0], false);
});
// Una flauta de mentira: nota, armónicos, ruido y un hueco corto entre notas
const HZ = 44100, onda = (hz, seg, vol = .2, ruido = .004) => Float32Array.from({ length: Math.floor(seg * HZ) }, (_, i) => { const x = 2 * Math.PI * hz * i / HZ; return vol * (Math.sin(x) + .12 * Math.sin(2 * x) + .1 * Math.sin(3 * x)) + (Math.random() - .5) * ruido; });
const escucha = (trozos, lista) => { const n = trozos.reduce((s, t) => s + t.length, 0), x = new Float32Array(n); let e = 0; for (const t of trozos) { x.set(t, e); e += t.length; } const o = M.oidoFlauta(lista || Object.keys(M.NOTAS).filter(k => k !== 'fas')), r = []; for (let i = 0; i + 1024 < n; i += 735) { const w = x.subarray(i, i + 1024); let s = 0; for (const v of w) s += v * v; const f = Math.sqrt(s / 1024), y = o(f > .006 ? M.frecuencia(w, HZ) : 0, f, i / HZ * 1000); if (y) r.push(y.alta ? y.k + '!' : y.k); } return r; };
test('oye todas las notas, desafinadas hasta 40 centésimas, y ni el ruido ni una voz cuentan', () => {
  for (const [k, n] of Object.entries(M.NOTAS)) for (const c of [-40, 0, 40]) { const f = M.frecuencia(onda(n.hz * 2 ** (c / 1200), .04), HZ); assert.ok(Math.abs(1200 * Math.log2(f / n.hz) - c) < 12, `${k} ${c}: ${f}`); assert.equal(M.notaDe(f).k, k); }
  assert.equal(M.frecuencia(Float32Array.from({ length: 1024 }, () => Math.random() - .5), HZ), 0);
});
test('cuenta dos notas iguales seguidas si se dice «tu», y avisa si chilla', () => {
  const h = onda(500, .06, 0), n = (k, s = .3) => onda(M.NOTAS[k].hz, s);
  assert.deepEqual(escucha([h, n('si'), h, n('si'), h, n('la'), n('sol'), h, n('sol')]), ['si', 'si', 'la', 'sol', 'sol']);
  assert.deepEqual(escucha([h, n('sol', 2)]), ['sol']); assert.deepEqual(escucha([h, onda(M.NOTAS.sol.hz * 2, .6)]), ['sol!']);
});
test('estrellas, tiempo y medalla: una por superar, otra sin fallos y cinco por la zona', () => {
  mem.clear(); const l = M.ZONAS[0].niveles; assert.deepEqual(J.apunta(l[0], false), { estrellas: 1, zona: false, min: 3 }); assert.equal(J.apunta(l[0], true).estrellas, 1); assert.equal(J.apunta(l[0], true).estrellas, 0);
  assert.equal(l.slice(1).map(v => J.apunta(v, true)).at(-1).estrellas, 7); const p = P.load(); assert.equal(P.diario(p)[P.localDay()].musica, 6); assert.equal(P.planHoy(p).leccion, false); assert.equal(medallas(p).find(m => m.id === 'musica').valor, 6); assert.equal(medallas(p).find(m => m.id === 'partidas').valor, 0);
});
