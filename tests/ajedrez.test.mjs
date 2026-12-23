// Ajedrez: reglas, finales, rival, ayudas, lecciones y retos
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import * as A from '../js/ajedrez.js';

const semilla = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
const mueve = (p, ...l) => l.reduce((q, s) => { const m = A.leerJugada(q, s); assert.ok(m, `ilegal: ${s}`); return A.jugar(q, m); }, p);
const perft = (p, d) => { const l = A.jugadas(p); return d === 1 ? l.length : l.reduce((s, m) => s + perft(A.jugar(p, m), d - 1), 0); };

test('jugadas legales: coincide con los recuentos conocidos (perft)', () => {
  for (const [f, n] of [[A.INICIO, [20, 400, 8902]], ['r3k2r/p1ppqpb1/bn2pnp1/3PN3/1p2P3/2N2Q1p/PPPBBPPP/R3K2R w KQkq', [48, 2039]], ['8/2p5/3p4/KP5r/1R3p1k/8/4P1P1/8', [14, 191, 2812]],
    ['r3k2r/Pppp1ppp/1b3nbN/nP6/BBP1P3/q4N2/Pp1P2PP/R2Q1RK1 w kq', [6, 264, 9467]], ['rnbq1k1r/pp1Pbppp/2p5/8/2B5/8/PPP1NnPP/RNBQK2R w KQ', [44, 1486]]]) n.forEach((x, i) => assert.equal(perft(A.partida(f), i + 1), x, f));
});
test('finales: mate, ahogado, repetición, cincuenta jugadas y falta de material', () => {
  assert.deepEqual(A.fin(mueve(A.partida(), 'f2f3', 'e7e5', 'g2g4', 'd8h4')), { r: -1, por: 'mate' });
  assert.deepEqual(A.fin(A.partida('7k/5Q2/6K1/8/8/8/8/8 b')), { r: 0, por: 'ahogado' });
  assert.equal(A.fin(mueve(A.partida(), 'g1f3', 'g8f6', 'f3g1', 'f6g8', 'g1f3', 'g8f6', 'f3g1', 'f6g8')).por, 'repetir');
  assert.equal(A.fin(A.partida('4k3/8/8/8/8/8/8/R3K3 w - - 100')).por, 'cincuenta');
  assert.equal(A.fin(A.partida('4k3/8/8/8/8/8/8/2B1K3')).por, 'material');
  assert.equal(A.fin(A.partida('4k3/8/8/8/8/8/P7/4K3')), null);
});
test('batalla de peones: gana quien corona, y bloquearse es empate', () => {
  assert.equal(A.fin(A.partida(A.PEONES, true)), null);
  assert.deepEqual(A.fin(mueve(A.partida('8/P7/8/8/8/8/7p/8', true), 'a7a8')), { r: 1, por: 'corona' });
  assert.equal(A.fin(A.partida('8/8/8/p7/P7/8/8/8', true)).por, 'bloqueo');
});
test('partidas completas: siempre terminan, con reyes en pie y jugadas legales', () => {
  const r = semilla(5);
  for (let g = 0; g < 12; g++) {
    const peones = g % 3 === 0; let p = A.partida(peones ? A.PEONES : A.INICIO, peones), k = 0;
    while (!A.fin(p)) { const m = A.jugadaRival(p, { prof: 1, ms: 1000, despiste: .4 }, r); assert.ok(A.leerJugada(p, A.nombre(m.de) + A.nombre(m.a))); p = A.jugar(p, m); assert.ok(peones || (p.b.includes(6) && p.b.includes(-6))); assert.ok(++k < 1200); }
  }
});
test('rival: cada nivel gana con claridad al anterior', () => {
  const r = semilla(21);
  for (let i = 2; i < 5; i++) {
    let pts = 0; const G = 8, a = { ...A.NIVELES[i], ms: i === 4 ? 1e5 : 1000, prof: Math.min(3, A.NIVELES[i].prof) }, b = { ...A.NIVELES[i - 1], ms: 1000 };
    for (let g = 0; g < G; g++) { const yo = g % 2 ? 1 : -1; let p = A.partida(), f, k = 0; while (!(f = A.fin(p)) && k++ < 160) p = A.jugar(p, A.jugadaRival(p, p.turno === yo ? a : b, r)); const mat = p.b.reduce((s, v) => s + Math.sign(v) * A.VALOR[Math.abs(v)], 0) * yo; pts += f ? (f.r === yo ? 1 : f.r ? 0 : .5) : mat > 4 ? 1 : mat < -4 ? 0 : .5; }
    assert.ok(pts > G / 2, `${A.NIVELES[i].nombre}: ${pts} de ${G}`);
  }
});
test('cambios, peligros y pistas', () => {
  const p = A.partida('4k3/1p6/2b5/8/2R2n2/8/8/4K3'), m = s => A.leerJugada(p, s);
  assert.equal(A.riesgo(p, m('c4c6')), 2); assert.equal(A.riesgo(p, m('c4f4')), -3);
  assert.deepEqual(A.peligros(A.partida('4k3/8/8/3r4/8/3N4/8/4K3'), 1), [A.casilla('d3')]);
  assert.deepEqual(A.peligros(A.partida('4k3/8/8/3r4/8/3N4/4P3/4K3'), 1), []);
  assert.match(A.pista(A.partida('6k1/5ppp/8/8/8/8/8/3R2K1')).por, /mate/);
  assert.match(A.pista(A.partida('4k3/8/8/3q4/8/2N5/PP6/4K3')).por, /gratis/);
});
test('lecciones: cada ejercicio se puede resolver y sus jugadas son legales', () => {
  assert.equal(new Set(A.LECCIONES.map(l => l.id)).size, A.LECCIONES.length);
  for (const L of A.LECCIONES) for (const [i, e] of L.ej.entries()) {
    const id = `${L.id} ${i + 1}`, { estrellas } = A.leer(e.f); let p = A.partida(e.f);
    assert.ok(e.t && e.bien, id); assert.equal(p.b.length, 64, id); assert.equal(A.fin(p)?.por === 'mate', false, id);
    if (e.antes) p = A.jugar({ ...p, turno: -1 }, A.leerJugada({ ...p, turno: -1 }, e.antes));
    if (e.toca) e.toca.forEach(c => assert.match(c, /^[a-h][1-8]$/));
    else if (e.pasos) { assert.ok(e.mal, id); for (const s of e.pasos) { s.a.forEach(a => assert.ok(A.leerJugada(p, a), `${id}: ${a}`)); p = mueve(p, s.a[0], ...(s.r ? [s.r] : [])); } }
    else if (e.mate) { assert.ok(A.mateEn(p, e.mate), id); if (e.mate > 1) assert.equal(A.mateEn(p, 1), null, id); }
    else if (e.jaque) assert.ok(A.jugadas(p).some(m => A.enJaque(A.jugar(p, m)) && A.riesgo(p, m) <= 0), id);
    else if (e.estrellas || e.come) assert.ok(A.ruta(p, estrellas), id);
    else if (e.libre) assert.ok(A.enJaque(p) && A.jugadas(p).length, id);
    else assert.ok(e.corona && A.jugadas(p).length, id);
  }
  const tapar = A.partida(A.LECCIONES.find(l => l.id === 'escapar').ej[1].f); // aquí solo vale tapar
  assert.ok(A.jugadas(tapar).every(m => tapar.b[m.de] !== 6));
});
test('retos: posiciones distintas, sin jaque de salida y con una única jugada que gana', () => {
  assert.equal(new Set(A.RETOS.map(r => r.f)).size, A.RETOS.length);
  for (const r of A.RETOS) { const p = A.partida(r.f); assert.ok(!A.enJaque({ ...p, turno: -1 }), r.f); assert.equal(A.jugadas(p).filter(m => A.fuerza(A.jugar(p, m), r.mate)).length, 1, r.f); if (r.mate > 1) assert.equal(A.mateEn(p, 1), null, r.f); }
});
test('ajedrez-juego.js usa la misma copia de fun.js que el resto', () => {
  const v = f => readFileSync(new URL(`../js/${f}`, import.meta.url), 'utf8').match(/fun\.js\?v=[\d.]+/)[0];
  assert.equal(v('ajedrez-juego.js'), v('app.js'));
});
