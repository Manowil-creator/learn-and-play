// v4.0.0 «Cuenta de familia»: unir el progreso de dos dispositivos y guardarlo en la cuenta. La nube es de mentira, con las mismas reglas que supabase/cuenta-familia.sql
import test from 'node:test';
import assert from 'node:assert/strict';
const { fusion, igual } = await import('../js/fusion.js');
// Cada dispositivo tiene su almacén; dev() cambia de uno a otro
const almacenes = {}; let mem = new Map();
const dev = n => { mem = almacenes[n] = almacenes[n] || new Map(); };
globalThis.localStorage = new Proxy({ getItem: k => mem.has(k) ? mem.get(k) : null, setItem: (k, v) => mem.set(k, String(v)), removeItem: k => mem.delete(k) }, { ownKeys: () => [...mem.keys()], getOwnPropertyDescriptor: (_, k) => mem.has(k) ? { enumerable: true, configurable: true, value: mem.get(k) } : undefined, get: (t, k) => t[k] });
const P = await import('../js/progress.js'), N = await import('../js/nube.js');

const p = o => ({ p: o }), une = (b, x, y) => fusion(b && p(b), p(x), p(y)).p;
test('fusión: lo que gana cada dispositivo se suma, y lo gastado se resta', () => {
  const r = une({ stars: 100, playMinutes: 20, played: { maths: 3 } }, { stars: 110, playMinutes: 5, played: { maths: 4 } }, { stars: 103, playMinutes: 24, played: { maths: 3, lengua: 1 } });
  assert.deepEqual(r, { stars: 113, playMinutes: 9, played: { maths: 4, lengua: 1 } });
  assert.deepEqual(une({ stars: 5, played: { maths: 1 } }, { stars: 8, played: { maths: 2 } }, { stars: 8, played: { maths: 2 } }), { stars: 11, played: { maths: 3 } }); // los dos han ganado lo mismo
  assert.deepEqual(une({ stars: 5 }, { stars: 5, aciertos: 3 }, { stars: 5, aciertos: 4 }), { stars: 5, aciertos: 7 }); // un contador que no estaba en la base
});
test('fusión: la primera vez no se suma nada, y rangos y niveles nunca se suman', () => {
  assert.deepEqual(une(null, { stars: 100, personaje: 'fox' }, { stars: 250, personaje: 'cat' }), { stars: 250, personaje: 'cat' });
  assert.deepEqual(une({ medallas: {} }, { medallas: { racha: 1 } }, { medallas: { racha: 1, retos: 2 } }).medallas, { racha: 1, retos: 2 });
  assert.equal(une({ learn: { niv: { 3: { maths: 5 } } } }, { learn: { niv: { 3: { maths: 6 } } } }, { learn: { niv: { 3: { maths: 7 } } } }).learn.niv[3].maths, 7);
});
test('fusión: temas y palabras enteros, listas juntas, y lo que se quitó no vuelve', () => {
  const t = (n, dia, v) => ({ n, dia, v, r: [] }), L = (dom, rep) => ({ learn: { dom: { maths: dom }, rep: { maths: rep } } }), q = x => ({ prompt: x, correct: 1 });
  const r = une(L({ a: t(0, '', 3) }, [q('1'), q('2')]), L({ a: t(1, '2026-01-04', 5) }, [q('2'), q('3')]), L({ a: t(0, '', 9), b: t(0, '', 1) }, [q('1'), q('2'), q('4')])).learn;
  assert.equal(r.dom.maths.a.n, 1); assert.equal(r.dom.maths.b.v, 1); assert.deepEqual(r.rep.maths.map(x => x.prompt), ['2', '4', '3']);
  assert.deepEqual(une({ mastery: { cat: { level: 1, ok: 1, ko: 0 } } }, { mastery: { cat: { level: 2, ok: 2, ko: 0 } } }, { mastery: { cat: { level: 3, ok: 4, ko: 0 } } }).mastery.cat.level, 3);
});
test('fusión: el mismo día en los dos cuenta una vez, y el límite de la familia es el más corto', () => {
  const b = { dias: ['2026-01-01'], diasTotal: 40, comboDays: 7, lastComboDay: '2026-01-01' }, x = { dias: ['2026-01-01', '2026-01-02', '2026-01-03'], diasTotal: 42, comboDays: 8, lastComboDay: '2026-01-03' }, y = { dias: ['2026-01-01', '2026-01-03'], diasTotal: 41, comboDays: 8, lastComboDay: '2026-01-03' };
  const r = une(b, x, y); assert.equal(r.diasTotal, 42); assert.equal(r.comboDays, 8); assert.deepEqual(r.dias, x.dias);
  assert.equal(une({}, { limiteFs: 30 }, { limiteFs: 15 }).limiteFs, 15); assert.equal(une({ limiteFs: 15 }, { limiteFs: 30 }, { limiteFs: 15 }).limiteFs, 30);
});
test('fusión: da igual el orden de las claves, no se altera lo que ya es igual y no entra basura', () => {
  assert.ok(igual({ a: 1, b: [{ c: 2, d: 3 }] }, { b: [{ d: 3, c: 2 }], a: 1 })); assert.ok(!igual({ a: 1 }, { a: 1, b: 0 })); assert.ok(!igual([1], { 0: 1 }));
  const r = une({}, { stars: 1 }, JSON.parse('{"stars":2,"__proto__":{"malo":1}}')); assert.equal(r.malo, undefined); assert.equal({}.malo, undefined);
});

// ---- Nube de mentira ----
let filas = [], antesDeGuardar = null, partida = null;
const copia = x => JSON.parse(JSON.stringify(x));
function tabla() {
  let op = 'select', dato, campos = '*', f = [];
  const q = {
    select(c) { campos = c; return q; }, eq(k, v) { f.push(x => x[k] === v); return q; }, update(d) { op = 'update'; dato = d; return q; }, insert(d) { op = 'insert'; dato = d; return q; }, upsert(d) { op = 'upsert'; dato = d; return q; },
    then(si, no) { return Promise.resolve().then(() => {
      if (op !== 'select' && antesDeGuardar) { const g = antesDeGuardar; antesDeGuardar = null; g(); }
      if (op === 'insert' || op === 'upsert') { const ya = filas.find(x => x.uid === dato.uid); if (ya && op === 'insert') return { error: { code: '23505', message: 'duplicate' } }; if (ya) Object.assign(ya, copia(dato)); else filas.push({ ep: 0, borrado: false, ...copia(dato) }); return { data: null, error: null }; }
      const l = filas.filter(x => f.every(g => g(x))); if (op === 'update') l.forEach(x => Object.assign(x, copia(dato)));
      return { data: copia(l.map(x => campos === '*' ? x : Object.fromEntries(campos.split(',').map(k => [k, x[k]])))), error: null };
    }).then(si, no); },
  };
  return q;
}
const saves = () => ({ select: () => ({ eq: async () => ({ data: partida ? [{ data: copia(partida) }] : [], error: null }) }) });
N.usaCliente({ from: t => t === 'saves' ? saves() : tabla(), auth: { signOut: async () => ({}) }, rpc: async () => ({ error: null }) });
const entra = (n, u = 'u1') => { dev(n); mem.set('fs_auth', JSON.stringify({ user: { id: u, email: 'a@b.c' } })); };
const juega = f => { const x = P.load(); f(x); P.save(x); };
const jugador = (id, nombre, stars, curso = '3') => { P.elegirPerfil(id); P.guardarCurso(curso); juega(x => { x.listo = true; x.nombre = nombre; x.stars = stars; }); };
const de = (n, id) => { dev(n); P.elegirPerfil(id); return P.load(); };
async function listos() { // Ana y Leo en el móvil; la tableta entra después
  for (const k of Object.keys(almacenes)) delete almacenes[k]; filas = [];
  entra('movil'); jugador('', 'Leo', 40); jugador('perfil-2', 'Ana', 90, '5'); juega(x => { x.taller = { textos: { t1: 'Vivo en mi casa' }, hechos: { t1: '2026-01-01' } }; });
  N.junta({ '': '', 'perfil-2': '' }); assert.equal((await N.sincroniza()).error, undefined);
  entra('tableta'); jugador('', 'Anita', 10, '5'); const { nube, aqui } = await N.porJuntar(); assert.deepEqual(aqui, ['']); assert.deepEqual(nube.map(x => x.stars), [40, 90]);
  N.junta({ '': nube.find(x => x.stars === 90).uid }); return N.sincroniza();
}

test('cuenta: en otro dispositivo aparece cada jugador en su sitio, aunque el orden sea distinto', async () => {
  const r = await listos(); assert.equal(r.cambia, true); assert.equal(r.error, undefined);
  const ana = de('tableta', ''), leo = de('tableta', 'perfil-2'); assert.equal(ana.stars, 90); assert.equal(ana.nombre, 'Ana'); assert.equal(leo.nombre, 'Leo'); assert.equal(leo.stars, 40); assert.equal(P.cursoActual(), '3'); assert.equal(filas.length, 2);
  assert.equal((await N.sincroniza()).cambia, false); const v = filas.map(x => x.v); await N.sincroniza(); assert.deepEqual(filas.map(x => x.v), v); // sin cambios no se escribe
});
test('cuenta: los textos del taller no salen del dispositivo', async () => {
  await listos(); const t = JSON.stringify(filas); assert.ok(!t.includes('Vivo en mi casa'));
  assert.equal(de('movil', 'perfil-2').taller.textos.t1, 'Vivo en mi casa'); assert.ok(de('tableta', '').taller.hechos.t1);
});
test('cuenta: los dos practican sin conexión y no se pierde nada, tampoco si guardan a la vez', async () => {
  await listos(); de('movil', 'perfil-2'); juega(x => { x.stars += 7; }); de('tableta', ''); juega(x => { x.stars += 5; });
  dev('movil'); await N.sincroniza(); dev('tableta'); await N.sincroniza(); dev('movil'); await N.sincroniza();
  assert.equal(de('movil', 'perfil-2').stars, 102); assert.equal(de('tableta', '').stars, 102);
  // Entre mirar y guardar, el otro se adelanta
  de('movil', 'perfil-2'); juega(x => { x.stars += 1; }); const fila = filas.find(x => x.datos.p.stars === 102); antesDeGuardar = () => { fila.v++; fila.datos.p.stars += 10; };
  assert.equal((await N.sincroniza()).error, undefined); assert.equal(de('movil', 'perfil-2').stars, 113); assert.equal(fila.datos.p.stars, 113);
});
test('cuenta: si se guardó pero se cortó antes de saberlo, no se cuenta dos veces', async () => {
  await listos(); de('movil', 'perfil-2'); juega(x => { x.stars += 7; }); // guarda y se pierde la respuesta
  N.usaCliente({ from: () => { const t = tabla(); return { ...t, select: t.select, update: d => { const q = t.update(d), si = q.then; q.then = (a, b) => si.call(q, () => { throw new TypeError('Failed to fetch'); }).then(a, b); return q; } }; }, auth: {} });
  assert.ok((await N.sincroniza()).error); N.usaCliente({ from: t => t === 'saves' ? saves() : tabla(), auth: { signOut: async () => ({}) } }); assert.ok(filas.some(x => x.datos.p.stars === 97));
  de('movil', 'perfil-2'); juega(x => { x.stars += 2; }); await N.sincroniza(); assert.equal(de('movil', 'perfil-2').stars, 99); assert.ok(filas.some(x => x.datos.p.stars === 99));
});
test('cuenta: borrar un jugador lo quita de todas partes, y no vuelve', async () => {
  await listos(); dev('movil'); N.borrado('perfil-2'); mem.delete('learn-and-play-progress-perfil-2'); await N.sincroniza(); assert.equal(filas.filter(x => x.borrado && x.datos === null).length, 1);
  de('tableta', ''); juega(x => { x.stars += 3; }); await N.sincroniza(); assert.equal(de('tableta', '').stars, 0); assert.equal(de('tableta', 'perfil-2').stars, 40); dev('movil'); await N.sincroniza(); assert.equal(filas.filter(x => !x.borrado).length, 1);
});
test('cuenta: abrir una copia manda sobre la nube y los demás', async () => {
  await listos(); de('movil', 'perfil-2'); P.save({ ...P.parseProgress('{"stars":12}'), listo: true }); N.reemplazado('perfil-2'); await N.sincroniza(); assert.equal(de('movil', 'perfil-2').stars, 12);
  dev('tableta'); await N.sincroniza(); assert.equal(de('tableta', '').stars, 12);
});
test('cuenta: no escribe en mitad de un juego, y sin red todo sigue aquí', async () => {
  await listos(); de('movil', 'perfil-2'); juega(x => { x.stars += 7; }); await N.sincroniza(); dev('tableta'); assert.equal((await N.sincroniza(() => false)).cambia, false); assert.equal(de('tableta', '').stars, 90); await N.sincroniza(); assert.equal(de('tableta', '').stars, 97);
  N.usaCliente({ from: () => { throw new TypeError('Failed to fetch'); }, auth: { signOut: async () => ({}) } }); const r = await N.sincroniza(); assert.ok(r.error); assert.equal(de('tableta', '').stars, 97); assert.match(N.info().error, /fetch/);
  N.usaCliente({ from: t => t === 'saves' ? saves() : tabla(), auth: { signOut: async () => ({}) } });
});
test('cuenta: con otra cuenta no se mezcla nada, y al cerrar sesión el progreso se queda', async () => {
  await listos(); entra('movil', 'u2'); const n = filas.length; await N.sincroniza(); assert.equal(filas.length, n); assert.equal(N.activada(), false); assert.ok(N.sesion());
  dev('tableta'); await N.cierra(); assert.equal(N.sesion(), null); assert.equal(de('tableta', '').stars, 90); assert.ok(![...mem.keys()].some(k => k.startsWith('lp-nube')));
  assert.equal(N.caben({ '': '', 'perfil-2': '' }, [1, 2, 3, 4, 5]), false); assert.equal(N.caben({ '': 'x', 'perfil-2': 'x' }, [1]), false); assert.equal(N.caben({ '': 'x', 'perfil-2': '' }, [1, 2]), true);
});

// ---- Alias y partidas en línea ----
const F = await import('../js/familia.js');
test('en línea: apagado de serie, y no se enciende sin alias', () => {
  assert.equal(P.enLinea(P.sanitize({})), 'no'); assert.equal(P.enLinea(P.sanitize({ online: 'todas' })), 'no'); assert.equal(P.enLinea(P.sanitize({ online: 'otra', alias: 'Rayo' })), 'no');
  const p = {}; assert.equal(F.ponEnLinea(p, ' <> ', 'sala'), false); assert.deepEqual(p, {});
  assert.ok(F.ponEnLinea(p, ' Rayo  Azul ', 'sala')); assert.deepEqual(p, { alias: 'Rayo Azul', online: 'sala' }); assert.equal(F.ponEnLinea(p, ''), false); assert.ok(F.ponEnLinea(p, '', 'no')); assert.equal(P.enLinea(p), 'no');
  assert.match(F.enLineaHtml({ nombre: 'Leo' }, 'Leo'), /value="Leo"/); assert.match(F.enLineaHtml({ alias: 'Rayo', online: 'sala' }, 'Leo'), /data-linea="sala" aria-pressed="true"/);
});
test('en línea: si se cambió en los dos dispositivos, vale el permiso más prudente', () => {
  const x = online => ({ alias: 'Rayo', online }); assert.equal(une(x('sala'), x('no'), x('todas')).online, 'no'); assert.equal(une(x('no'), x('todas'), x('sala')).online, 'sala'); assert.equal(une(x('todas'), x('todas'), x('no')).online, 'no'); assert.equal(une(x('no'), x('todas'), x('no')).online, 'todas');
});
test('cuenta: el nombre, el alias y el permiso llegan a un dispositivo nuevo', async () => {
  await listos(); de('movil', ''); juega(p => F.ponEnLinea(p, 'Rayo', 'sala')); await N.sincroniza();
  entra('nuevo'); const { nube, aqui } = await N.porJuntar(); assert.deepEqual(aqui, []); assert.ok(nube.some(x => x.alias === 'Rayo')); N.junta({}); await N.sincroniza();
  const x = P.perfiles().find(q => q.p.alias === 'Rayo'); assert.equal(x.nombre, 'Leo'); assert.ok(P.perfiles().some(q => q.nombre === 'Ana')); assert.equal(P.enLinea(x.p), 'sala'); assert.equal((await N.sincroniza()).cambia, false); assert.equal(de('movil', '').nombre, 'Leo');
});
test('cuenta: recupera la partida que Friends Stars tenía en la nube solo si va más adelantada', async () => {
  for (const k of Object.keys(almacenes)) delete almacenes[k]; filas = []; entra('movil'); jugador('', 'Leo', 40);
  mem.set('fs_save', JSON.stringify({ trophies: 10, games: 2, chars: ['bolita'], name: 'Leo' })); partida = { trophies: 500, games: 30, chars: ['bolita'], name: 'Capitán Cohete' };
  assert.equal(await N.traeFs(), true); assert.equal(JSON.parse(mem.get('fs_save')).trophies, 500); assert.equal(await N.traeFs(), false);
  partida = { trophies: 1, games: 1, chars: ['bolita'] }; assert.equal(await N.traeFs(), false); assert.equal(JSON.parse(mem.get('fs_save')).trophies, 500); partida = null; assert.equal(await N.traeFs(), false);
});
// v4.39.0: los nombres también están en la cuenta
const sinNombre = () => { for (const f of filas) delete f.datos.p.nombre; for (const m of Object.values(almacenes)) for (const k of m.keys()) if (k.startsWith('lp-nube-base-')) { const d = JSON.parse(m.get(k)); delete d.p.nombre; m.set(k, JSON.stringify(d)); } }; // como estaban antes de la 4.39
test('nombres: los que ya estaban en la cuenta sin nombre lo recuperan al abrir la app donde sí lo tienen', async () => {
  await listos(); entra('nuevo'); N.junta({}); await N.sincroniza(); sinNombre(); filas[0].datos.p.alias = 'Rayo'; filas[0].v++;
  for (const id of ['', 'perfil-2']) { P.elegirPerfil(id); juega(x => { delete x.nombre; }); } await N.sincroniza(); assert.deepEqual(P.perfiles().slice(0, 2).map(x => x.nombre), ['Rayo', 'Jugador 2']);
  dev('movil'); assert.ok(P.perfiles()[0].nombre === 'Leo'); assert.equal((await N.sincroniza()).error, undefined); assert.equal(P.perfiles()[0].nombre, 'Leo', 'el alias que puso el otro no lo cambia');
  dev('nuevo'); assert.equal((await N.sincroniza()).cambia, true); assert.deepEqual(P.perfiles().slice(0, 2).map(x => x.nombre), ['Leo', 'Ana']);
  const v = filas.map(x => x.v); for (const d of ['movil', 'nuevo', 'movil']) { dev(d); await N.sincroniza(); } assert.deepEqual(filas.map(x => x.v), v, 'no se lo van pasando sin fin');
});
test('nombres: cambiarlo en un dispositivo lo cambia en los demás, y una app sin actualizar no lo borra', async () => {
  await listos(); de('movil', ''); juega(x => { x.nombre = 'Leonardo'; }); await N.sincroniza(); dev('tableta'); await N.sincroniza(); assert.equal(de('tableta', 'perfil-2').nombre, 'Leonardo');
  const f = filas.find(x => x.datos.p.nombre === 'Leonardo'); delete f.datos.p.nombre; f.datos.p.stars += 3; f.v++; // lo que sube la 4.38
  await N.sincroniza(); const x = de('tableta', 'perfil-2'); assert.equal(x.nombre, 'Leonardo'); assert.equal(x.stars, 43); assert.equal(f.datos.p.nombre, 'Leonardo');
  assert.equal((await N.porJuntar()).nube.find(y => y.stars === 43).nombre, 'Leonardo');
});

test('regalo: sale del móvil sin cerrar Familia, aunque hubiera otra sincronización en marcha, y la tableta lo ve al mirar', async () => {
  await listos(); dev('movil'); const R = await import('../js/progress.js'), en = () => true; await N.sincroniza();
  let pilla; antesDeGuardar = () => { pilla(); }; P.elegirPerfil('perfil-2'); juega(x => { x.stars++; });
  let segunda; const dado = new Promise(si => { pilla = () => { juega(x => { R.regala(x, 15, 'bien'); }); segunda = N.alLlegar(en); si(); }; });
  const primera = N.alLlegar(en); await dado; await primera; await segunda; assert.equal(N.sinEnviar(), false);
  assert.ok(filas.some(x => x.datos.p.regalo === 15));
  dev('tableta'); const e = JSON.parse(mem.get('lp-nube')); e.ultima = Date.now() - 26000; mem.set('lp-nube', JSON.stringify(e)); // hace medio minuto que no mira
  assert.equal((await N.alLlegar(en)).cambia, true); const ana = de('tableta', ''); assert.equal(ana.regalo, 15); assert.equal(R.sinAbrir(ana).length, 1);
});
