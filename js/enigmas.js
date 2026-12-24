// «La mansión de los enigmas», sin pantalla: seis clases de enigma, cómo se crean, cuándo están resueltos y cuál es el siguiente paso para dar una pista.
// Los niveles salen siempre iguales (cada uno lleva su semilla) y los que tienen pistas se crean de modo que solo haya una solución.
export function azar(semilla) { let a = semilla >>> 0; return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const baraja = (l, r) => { const a = [...l]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const rango = n => Array.from({ length: n }, (_, i) => i);
const intenta = f => { for (let i = 0; i < 4000; i++) { const x = f(); if (x) return x; } throw new Error('No sale el enigma'); };
// Quita las pistas que sobran: si sin ella la solución sigue siendo única, no hace falta
const justas = (pistas, unica) => { let l = pistas; for (const p of pistas) { const q = l.filter(x => x !== p); if (unica(q)) l = q; } return l; };

// ---------- ¿Quién ha sido? ----------
// Los colores se distinguen también por lo claros u oscuros que son
export const COLORES = { rojo: '#f03e3e', azul: '#1c5fc4', amarillo: '#ffd43b', blanco: '#ffffff' };
const OJOS = ['', 'un ojo', 'dos ojos', 'tres ojos'], NC = Object.keys(COLORES);
function pistasDe(clases) {
  const l = [], pon = (c, t, v) => clases.includes(c) && l.push({ t, v });
  for (const c of NC) { pon('color', `Es ${c}.`, m => m.color === c); pon('no', `No es ${c}.`, m => m.color !== c); }
  NC.forEach((a, i) => NC.slice(i + 1).forEach(b => pon('o', `Es ${a} o ${b}.`, m => m.color === a || m.color === b)));
  for (const n of [1, 2, 3]) { pon('ojos', `Tiene ${OJOS[n]}.`, m => m.ojos === n); pon('no', `No tiene ${OJOS[n]}.`, m => m.ojos !== n); }
  pon('color', 'Tiene cuernos.', m => m.cuernos); pon('color', 'Lleva gorro.', m => m.gorro); pon('no', 'No tiene cuernos.', m => !m.cuernos); pon('no', 'No lleva gorro.', m => !m.gorro);
  pon('o', 'Tiene cuernos o gorro, pero no las dos cosas.', m => m.cuernos !== m.gorro); pon('o', 'Tiene más de un ojo.', m => m.ojos > 1);
  const junto = (m, l, f) => [m.i - 1, m.i + 1].some(j => l[j] && Math.floor(j / l.cols) === Math.floor(m.i / l.cols) && f(l[j]));
  for (const c of NC) pon('junto', `Justo a su lado hay un monstruo ${c}.`, (m, l) => junto(m, l, x => x.color === c));
  pon('junto', 'Justo a su lado hay uno con gorro.', (m, l) => junto(m, l, x => x.gorro)); pon('junto', 'Justo a su lado hay uno con un solo ojo.', (m, l) => junto(m, l, x => x.ojos === 1));
  return l;
}
// ¿Puede ser el monstruo m, con las pistas que hay? Si una es mentira, tienen que cumplirse todas menos una
export const encaja = (P, m) => P.pistas.filter(p => !p.v(m, P.l)).length === (P.miente ? 1 : 0);
function quien({ n, k, clases, miente = false }, r) {
  return intenta(() => {
    const todos = []; for (const color of NC) for (const ojos of [1, 2, 3]) for (const cuernos of [false, true]) for (const gorro of [false, true]) todos.push({ color, ojos, cuernos, gorro });
    const l = baraja(todos, r).slice(0, n).map((m, i) => ({ ...m, i })); l.cols = n <= 4 ? 2 : n <= 6 ? 3 : 4;
    const malo = l[Math.floor(r() * n)], nuevas = clases.filter(c => c !== 'color' && c !== 'ojos'), bolsa = baraja(pistasDe(clases), r), P = { l, malo: malo.i, miente };
    if (miente) P.pistas = baraja([...bolsa.filter(p => p.v(malo, l)).slice(0, k - 1), bolsa.find(p => !p.v(malo, l))], r);
    else P.pistas = justas(bolsa.filter(p => p.v(malo, l)), q => l.filter(m => q.every(p => p.v(m, l))).length === 1);
    // Con todas las pistas usadas de verdad: ninguna deja sola la solución
    const deja = p => l.filter(m => p.v(m, l)).length, sirve = P.pistas.length === k && l.filter(m => encaja(P, m)).length === 1 && (k < 3 || P.pistas.filter(p => NC.some(c => p.t.includes(c)) && !p.t.startsWith('Justo')).length < 3) && P.pistas.every(p => deja(p) < n && (k < 3 || deja(p) > 1));
    const texto = clases.includes('junto') ? 'Justo' : clases.includes('o') ? ' o ' : clases.includes('no') ? 'No ' : '';
    return sirve && (!nuevas.length || P.pistas.some(p => p.t.includes(texto))) && P;
  });
}

// ---------- Cada uno en su silla ----------
export const INVITADOS = [['el gato', 'cat'], ['el perro', 'dog'], ['el conejo', 'rabbit'], ['el zorro', 'fox'], ['la rana', 'frog'], ['el búho', 'owl'], ['el oso', 'bear'], ['el cerdito', 'pig']].map(([n, i]) => ({ n, i }));
const May = t => t[0].toUpperCase() + t.slice(1), del = n => ('de ' + n).replace('de el ', 'del '), al = n => ('a ' + n).replace('a el ', 'al ');
export const permuta = l => l.length < 2 ? [l] : l.flatMap((x, i) => permuta([...l.slice(0, i), ...l.slice(i + 1)]).map(p => [x, ...p]));
// Una colocación es la lista de invitados de izquierda a derecha
function sillas({ n, clases, k }, r) {
  return intenta(() => {
    const inv = baraja(INVITADOS, r).slice(0, n), sol = baraja(rango(n), r), todas = permuta(rango(n)), en = (c, a) => c.indexOf(a), l = [], N = a => inv[a].n, pon = (c, t, v) => clases.includes(c) && l.push({ c, t: May(t), v });
    for (let a = 0; a < n; a++) {
      for (let s = 0; s < n; s++) { pon('silla', `${N(a)} está en la silla ${s + 1}.`, c => c[s] === a); pon('nosilla', `${N(a)} no está en la silla ${s + 1}.`, c => c[s] !== a); }
      if (n > 3) pon('punta', `${N(a)} no está en una punta.`, c => en(c, a) > 0 && en(c, a) < n - 1);
      for (let b = 0; b < n; b++) if (a !== b) {
        pon('izq', `${N(a)} está a la izquierda ${del(N(b))}.`, c => en(c, a) < en(c, b)); if (a < b) { pon('lado', `${N(a)} está al lado ${del(N(b))}.`, c => Math.abs(en(c, a) - en(c, b)) === 1); pon('nolado', `${N(a)} no está al lado ${del(N(b))}.`, c => Math.abs(en(c, a) - en(c, b)) > 1); }
        for (let d = b + 1; d < n; d++) if (d !== a) pon('entre', `${N(a)} está justo entre ${N(b)} y ${N(d)}.`, c => Math.abs(en(c, a) - en(c, b)) === 1 && Math.abs(en(c, a) - en(c, d)) === 1);
      }
    }
    const tope = {}, bolsa = baraja(l.filter(p => p.v(sol)), r).filter(p => (tope[p.c] = (tope[p.c] || 0) + 1) <= (p.c === 'silla' ? 1 : 3)), unica = q => todas.filter(c => q.every(p => p.v(c))).length === 1;
    if (!unica(bolsa)) return null; const pistas = justas(bolsa, unica);
    return pistas.length <= k && pistas.length >= Math.min(2, k) && new Set(pistas.map(p => p.c)).size >= Math.min(2, clases.length) && { inv, sol, pistas };
  });
}

// ---------- Sin repetir ----------
export const COSAS = [['manzana', 'apple'], ['plátano', 'banana'], ['zanahoria', 'carrot'], ['helado', 'icecream'], ['sandía', 'watermelon'], ['piña', 'pineapple']];
export const cajaDe = (n, i) => n === 4 ? (i >> 3) * 2 + ((i % 4) >> 1) : n === 6 ? Math.floor(i / 12) * 2 + Math.floor((i % 6) / 3) : -1;
export const chocan = (n, i, j) => i !== j && (Math.floor(i / n) === Math.floor(j / n) || i % n === j % n || (cajaDe(n, i) >= 0 && cajaDe(n, i) === cajaDe(n, j)));
const caben = (n, g, i) => rango(n).filter(v => !g.some((x, j) => x === v && chocan(n, i, j)));
// Cuenta soluciones (hasta 2) empezando por la casilla con menos opciones. orden: para llenar uno al azar
function llena(n, g, orden, tope, sale) {
  let i = -1, op = null; g.forEach((v, j) => { if (v < 0) { const o = caben(n, g, j); if (!op || o.length < op.length) { op = o; i = j; } } });
  if (i < 0) { sale.push([...g]); return; }
  for (const v of orden(op)) { g[i] = v; llena(n, g, orden, tope, sale); g[i] = -1; if (sale.length >= tope) return; }
}
export const soluciones = (n, g) => { const s = []; llena(n, [...g], x => x, 2, s); return s; };
function cuadro({ n, dadas }, r) {
  const s = []; llena(n, Array(n * n).fill(-1), o => baraja(o, r), 1, s); const g = [...s[0]];
  for (const i of baraja(rango(n * n), r)) { if (g.filter(v => v >= 0).length <= dadas) break; const v = g[i]; g[i] = -1; if (soluciones(n, g).length > 1) g[i] = v; }
  return { n, g, sol: s[0] };
}
// La casilla vacía más fácil de razonar: donde caben menos cosas
export const facil = (P, g) => g.map((v, i) => v < 0 ? [caben(P.n, g, i).length, i] : null).filter(Boolean).sort((a, b) => a[0] - b[0])[0]?.[1] ?? -1;

// ---------- Las luces de la torre ----------
export const toca = (n, l, i) => l.map((v, j) => j === i || (Math.abs(j - i) === n) || (Math.abs(j - i) === 1 && Math.floor(j / n) === Math.floor(i / n)) ? !v : v);
// El camino más corto: se prueba cada forma de tocar la primera fila y lo demás queda obligado
export function solLuces(n, l) {
  let mejor = null;
  for (let f = 0; f < 1 << n; f++) {
    let a = l; const t = [];
    for (let i = 0; i < n * n; i++) if (i < n ? f >> i & 1 : !a[i - n]) { a = toca(n, a, i); t.push(i); }
    if (a.every(Boolean) && (!mejor || t.length < mejor.length)) mejor = t;
  }
  return mejor;
}
const luces = ({ n, k }, r) => intenta(() => { let l = Array(n * n).fill(true); for (const i of baraja(rango(n * n), r).slice(0, k)) l = toca(n, l, i); return solLuces(n, l).length === k && { n, l }; });

// ---------- Caminos más cortos para el río y las jarras ----------
function busca(ini, clave, fin, pasos) {
  const visto = new Set([clave(ini)]), cola = [{ e: ini, c: [] }];
  for (const x of cola) { if (fin(x.e)) return x.c; for (const [m, e] of pasos(x.e)) { const k = clave(e); if (!visto.has(k)) { visto.add(k); cola.push({ e, c: [...x.c, m] }); } } }
  return null;
}

// ---------- Cruzar el río ----------
// Estado: o[i] = orilla de cada uno (0 o 1), b = orilla de la barca
const suma = (P, l) => l.reduce((s, i) => s + (P.l[i].p || 1), 0);
export function riesgo(P, { o, b }) {
  for (const lado of [0, 1]) {
    const hay = P.l.map((x, i) => o[i] === lado ? x.i : '').filter(Boolean);
    if (P.lobos) { const v = hay.filter(x => x === 'ovejita').length, w = hay.filter(x => x === 'wolf').length; if (v && w > v) return 'Hay más lobos que ovejas en una orilla, y las ovejas se asustan.'; }
    else if (lado !== b) for (const [x, y, t] of P.mal || []) if (hay.includes(x) && hay.includes(y)) return t;
  }
  return '';
}
export const cabe = (P, l) => suma(P, l) <= P.cap;
export const cruza = (e, l) => ({ o: e.o.map((v, i) => l.includes(i) ? 1 - v : v), b: 1 - e.b });
export const inicioRio = P => ({ o: P.l.map(() => 0), b: 0 });
export const finRio = e => e.o.every(Boolean);
export const solRio = (P, e) => busca(e, x => x.o.join('') + x.b, finRio, x => {
  const aqui = rango(P.l.length).filter(i => x.o[i] === x.b), grupos = [[]]; for (const i of aqui) for (const g of [...grupos]) if (cabe(P, [...g, i])) grupos.push([...g, i]);
  return grupos.filter(g => g.length || P.capitan).map(g => [g, cruza(x, g)]).filter(([, y]) => !riesgo(P, y));
});

// ---------- Las jarras ----------
// Una jugada: ['llena', a], ['vacia', a] o ['echa', a, b]
export function vierte(P, e, [q, a, b]) { const n = [...e]; if (q === 'llena') n[a] = P.c[a]; else if (q === 'vacia') n[a] = 0; else { const x = Math.min(n[a], P.c[b] - n[b]); n[a] -= x; n[b] += x; } return n; }
export const finJarras = (P, e) => e.includes(P.meta);
export const solJarras = (P, e) => busca(e, x => x.join(), x => finJarras(P, x), x => { const m = []; P.c.forEach((_, a) => { if (P.grifo) m.push(['llena', a], ['vacia', a]); P.c.forEach((_, b) => { if (a !== b) m.push(['echa', a, b]); }); }); return m.map(j => [j, vierte(P, x, j)]); });
const jarra = (c, meta, ini) => ({ c, meta, ini: ini || c.map(() => 0), grifo: !ini });

// ---------- Las seis salas ----------
const crea = { quien, sillas, cuadro, luces, rio: x => x, jarras: x => x };
const f = (i, p) => ({ i, p }), DOS = [['fox', 'duck', 'El zorro y el pato se han quedado solos y se han peleado.']];
const Q1 = ['color', 'ojos'], Q2 = [...Q1, 'no'], Q3 = ['ojos', 'no', 'o'], Q4 = ['no', 'o', 'junto'], S1 = ['silla', 'izq'], S2 = ['silla', 'nosilla', 'lado', 'izq'], S3 = ['nosilla', 'punta', 'lado', 'izq'], S4 = ['punta', 'lado', 'nolado', 'entre', 'izq'];
const SALAS_ = [
  ['quien', 'El salón', '¿Quién se ha comido las galletas?', 'enigmas', '#e5dbff', 'Lee las pistas y toca a los que no pueden ser. Cuando quede uno, acúsalo.', [{ n: 4, k: 1, clases: ['color'] }, { n: 4, k: 2, clases: Q1 }, { n: 6, k: 2, clases: Q2 }, { n: 6, k: 3, clases: Q2 }, { n: 8, k: 3, clases: Q3 }, { n: 8, k: 3, clases: Q4 }, { n: 8, k: 4, clases: Q2, miente: true }, { n: 12, k: 4, clases: Q3, miente: true }]],
  ['sillas', 'El comedor', 'Sienta a cada uno en su silla', 'silla', '#ffe8cc', 'Toca un invitado y después su silla. Tienen que cumplirse todas las pistas.', [{ n: 3, k: 2, clases: S1 }, { n: 3, k: 2, clases: ['nosilla', 'izq'] }, { n: 4, k: 3, clases: S2 }, { n: 4, k: 4, clases: S3 }, { n: 5, k: 4, clases: S2 }, { n: 5, k: 5, clases: S3 }, { n: 5, k: 4, clases: S4 }, { n: 6, k: 5, clases: S4 }]],
  ['cuadro', 'La cocina', 'Coloca sin repetir', 'apple', '#d3f9d8', '', [{ n: 3, dadas: 6 }, { n: 3, dadas: 4 }, { n: 4, dadas: 10 }, { n: 4, dadas: 8 }, { n: 4, dadas: 6 }, { n: 4, dadas: 4 }, { n: 6, dadas: 18 }, { n: 6, dadas: 12 }]],
  ['luces', 'La torre', 'Enciende todas las luces', 'bulb', '#fff3bf', 'Al tocar una ventana cambia ella y también las que tiene pegadas. Enciende todas.', [{ n: 3, k: 1 }, { n: 3, k: 2 }, { n: 3, k: 3 }, { n: 3, k: 4 }, { n: 4, k: 3 }, { n: 4, k: 4 }, { n: 4, k: 5 }, { n: 5, k: 6 }]],
  ['rio', 'El jardín', 'Cruza el río', 'barco', '#d0ebff', '', [
    { t: 'Pasa a todos a la otra orilla. En la barca cabe uno contigo.', capitan: true, cap: 1, l: [f('dog'), f('cat')] },
    { t: 'Cabe uno contigo. El zorro y el pato no pueden quedarse solos.', capitan: true, cap: 1, l: [f('fox'), f('duck'), f('ball')], mal: DOS },
    { t: 'Caben dos contigo. No dejes solos al perro con el gato, al gato con el ratón, ni al ratón con el queso.', capitan: true, cap: 2, l: [f('dog'), f('cat'), f('mouse'), f('cheese')], mal: [['dog', 'cat', 'El perro y el gato se han quedado solos y se han peleado.'], ['cat', 'mouse', 'El ratón se ha asustado al quedarse solo con el gato.'], ['mouse', 'cheese', 'El ratón se ha quedado solo con el queso y se lo ha comido.']] },
    { t: 'Cabe uno contigo. No dejes solos al zorro con el conejo, ni al conejo con la zanahoria.', capitan: true, cap: 1, l: [f('fox'), f('rabbit'), f('carrot')], mal: [['fox', 'rabbit', 'El conejo se ha asustado al quedarse solo con el zorro.'], ['rabbit', 'carrot', 'El conejo se ha quedado solo con la zanahoria y se la ha comido.']] },
    { t: 'En la barca cabe un elefante o dos ratones. Siempre tiene que ir alguien para remar.', cap: 2, l: [f('elephant', 2), f('mouse'), f('mouse')] },
    { t: 'Ahora hay dos elefantes. Cabe un elefante o dos ratones, y siempre tiene que remar alguien.', cap: 2, l: [f('elephant', 2), f('elephant', 2), f('mouse'), f('mouse')] },
    { t: 'Caben dos. En una orilla no puede haber más lobos que ovejas.', lobos: true, cap: 2, l: [f('ovejita'), f('ovejita'), f('wolf'), f('wolf')] },
    { t: 'Caben dos. En una orilla no puede haber más lobos que ovejas. ¡Este es de los difíciles!', lobos: true, cap: 2, l: [f('ovejita'), f('ovejita'), f('ovejita'), f('wolf'), f('wolf'), f('wolf')] }]],
  ['jarras', 'La bodega', 'Mide el agua justa', 'droplet', '#c5f6fa', '', [jarra([3, 1], 2), jarra([5, 2], 4), jarra([7, 2], 3), jarra([5, 3], 1), jarra([5, 3], 4), jarra([7, 5], 4), jarra([8, 5, 3], 4, [8, 0, 0]), jarra([7, 4], 2)]],
];
export const SALAS = SALAS_.map(([id, n, lema, ic, color, regla, l], s) => ({ id, n, lema, ic, color, regla, niveles: l.map((x, j) => ({ id: id[0] + (j + 1), sala: id, x, semilla: s * 1000 + j * 37 + 11 })) }));
export const NIVELES = SALAS.flatMap(s => s.niveles);
export const hazNivel = v => crea[v.sala](v.x, azar(v.semilla));
// El enigma del día: el mismo para todos los del curso. El río tiene niveles fijos y no entra
const DEL_DIA = ['quien', 'cuadro', 'luces', 'sillas', 'jarras'];
export function delDia(fecha, curso) {
  const [a, m, d] = fecha.split('-').map(Number), num = Math.round(Date.UTC(a, m - 1, d) / 864e5), sala = SALAS.find(s => s.id === DEL_DIA[num % DEL_DIA.length]), dif = Math.min(7, Math.max(0, +curso - 1) + Math.floor(num / 5) % 3);
  return { id: 'dia', sala: sala.id, x: sala.id === 'jarras' ? JARRAS_DIA[(num + dif * 3) % JARRAS_DIA.length] : sala.niveles[dif].x, semilla: num * 13 + dif };
}
const JARRAS_DIA = [jarra([5, 1], 3), jarra([6, 2], 4), jarra([7, 3], 4), jarra([7, 2], 5), jarra([5, 4], 3), jarra([7, 3], 1), jarra([5, 4], 2), jarra([7, 4], 1), jarra([10, 7, 3], 5, [10, 0, 0]), jarra([7, 3], 2)];
