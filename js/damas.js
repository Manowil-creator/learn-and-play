// Damas españolas: reglas, rival y lecciones, sin nada de pantalla (se prueba en tests/damas.test.mjs).
// Tablero: array de n*n; 1 ficha y 2 dama de abajo (amarillas), -1 y -2 de arriba (moradas), 0 vacío. Fila 0 arriba.
// Reglas: el peón mueve y come solo hacia delante; la dama vuela; comer es obligatorio y por donde más fichas se coman
// (a igualdad, donde caigan más damas); lo comido se retira al acabar la jugada; al coronar termina el turno.
export const MAX_SIN_AVANCE = 40; // medias jugadas seguidas sin comer ni mover peones: tablas
const DIAG = [[-1, -1], [-1, 1], [1, -1], [1, 1]];
const AVANCE = { 1: DIAG.slice(0, 2), '-1': DIAG.slice(2) };

export const jugable = (n, i) => (Math.floor(i / n) + i % n) % 2 === 0; // la diagonal grande queda a la derecha, como en España
export function nuevo(n = 8) {
  const filas = n === 8 ? 3 : 2;
  return Array.from({ length: n * n }, (_, i) => !jugable(n, i) ? 0 : i < filas * n ? -1 : i >= (n - filas) * n ? 1 : 0);
}
// 'o' ficha amarilla, 'O' dama amarilla, 'x' ficha morada, 'X' dama morada
export const leer = filas => [...filas.join('')].map(c => ({ o: 1, O: 2, x: -1, X: -2 }[c] || 0));

function paso(n, i, [df, dc]) {
  const f = Math.floor(i / n) + df, c = i % n + dc;
  return f < 0 || c < 0 || f >= n || c >= n ? -1 : f * n + c;
}

function capturas(b, n, de, lado, out) {
  const dama = Math.abs(b[de]) === 2, dirs = dama ? DIAG : AVANCE[lado], ruta = [de], comidas = [];
  b[de] = 0; // la casilla de salida queda libre durante la cadena
  (function sigue(i) {
    let mas = false;
    for (const d of dirs) {
      let j = paso(n, i, d);
      if (dama) while (j >= 0 && !b[j]) j = paso(n, j, d);
      if (j < 0 || b[j] * lado >= 0 || comidas.includes(j)) continue;
      let k = paso(n, j, d);
      while (k >= 0 && !b[k]) {
        mas = true; ruta.push(k); comidas.push(j); sigue(k); ruta.pop(); comidas.pop();
        if (!dama) break;
        k = paso(n, k, d);
      }
    }
    if (!mas && comidas.length) out.push({ ruta: [...ruta], comidas: [...comidas] });
  })(de);
  b[de] = dama ? 2 * lado : lado;
}

// Todas las capturas posibles, sin aplicar la ley de la cantidad (para explicar al niño por qué una no vale)
export function capturasPosibles(b, n, lado) {
  const out = [];
  for (let i = 0; i < b.length; i++) if (b[i] * lado > 0) capturas(b, n, i, lado, out);
  return out;
}

export function jugadas(b, n, lado) {
  const cap = capturasPosibles(b, n, lado);
  if (cap.length) {
    const max = Math.max(...cap.map(m => m.comidas.length)), l = cap.filter(m => m.comidas.length === max);
    const damas = m => m.comidas.filter(i => Math.abs(b[i]) === 2).length, md = Math.max(...l.map(damas));
    return l.filter(m => damas(m) === md);
  }
  const out = [];
  for (let i = 0; i < b.length; i++) {
    if (b[i] * lado <= 0) continue;
    const dama = Math.abs(b[i]) === 2;
    for (const d of dama ? DIAG : AVANCE[lado]) for (let j = paso(n, i, d); j >= 0 && !b[j]; j = paso(n, j, d)) {
      out.push({ ruta: [i, j], comidas: [] });
      if (!dama) break;
    }
  }
  return out;
}

export const corona = (b, n, m) => {
  const v = b[m.ruta[0]], f = Math.floor(m.ruta.at(-1) / n);
  return (v === 1 && f === 0) || (v === -1 && f === n - 1);
};
export function mover(b, n, m) {
  const r = b.slice(), v = b[m.ruta[0]];
  r[m.ruta[0]] = 0;
  for (const i of m.comidas) r[i] = 0;
  r[m.ruta.at(-1)] = corona(b, n, m) ? v * 2 : v;
  return r;
}

// Partida: { n, b, turno, vistas, quietas }. fin(): null, 1, -1 o 0 (tablas)
export const clave = (b, turno) => b.join('') + turno;
export function partida(n = 8, b = nuevo(n), turno = 1) { return { n, b, turno, quietas: 0, vistas: { [clave(b, turno)]: 1 } }; }
export function jugar(p, m) {
  const avance = m.comidas.length || Math.abs(p.b[m.ruta[0]]) === 1, b = mover(p.b, p.n, m), turno = -p.turno, k = clave(b, turno);
  const vistas = avance ? {} : { ...p.vistas };
  vistas[k] = (vistas[k] || 0) + 1;
  return { n: p.n, b, turno, quietas: avance ? 0 : p.quietas + 1, vistas };
}
export function fin(p) {
  if (!jugadas(p.b, p.n, p.turno).length) return -p.turno; // sin fichas o sin jugada: pierde
  if (p.quietas >= MAX_SIN_AVANCE || p.vistas[clave(p.b, p.turno)] >= 3) return 0;
  return null;
}

// ---------- Rival ----------
function valor(b, n) {
  let s = 0, a = 0, r = 0;
  for (let i = 0; i < b.length; i++) {
    const v = b[i]; if (!v) continue;
    const f = Math.floor(i / n), c = i % n, centro = Math.min(c, n - 1 - c);
    if (v === 1) { s += 100 + (n - 1 - f) * 4 + centro * 2 + (f === n - 1 ? 7 : 0); a++; }
    else if (v === -1) { s -= 100 + f * 4 + centro * 2 + (f === 0 ? 7 : 0); r++; }
    else if (v === 2) { s += 330 + Math.min(f, n - 1 - f, centro) * 4; a++; }
    else { s -= 330 + Math.min(f, n - 1 - f, centro) * 4; r++; }
  }
  return s + (a - r) * 60 / (a + r || 1); // con ventaja conviene cambiar fichas
}
const TIEMPO = Symbol('tiempo');
function buscar(b, n, lado, prof, alfa, beta, ctl, ply) {
  if ((++ctl.nodos & 255) === 0 && ctl.ahora() > ctl.limite) throw TIEMPO;
  const l = jugadas(b, n, lado);
  if (!l.length) return -10000 + ply;
  if (prof <= 0 && (!l[0].comidas.length || ply > 24)) return valor(b, n) * lado; // nunca se para a mitad de un cambio
  if (l[0].comidas.length === 0 && l.length > 1) l.sort((x, y) => corona(b, n, y) - corona(b, n, x));
  let mejor = -Infinity;
  for (const m of l) {
    const v = -buscar(mover(b, n, m), n, -lado, l.length === 1 ? prof : prof - 1, -beta, -alfa, ctl, ply + 1);
    if (v > mejor) mejor = v;
    if (v > alfa) alfa = v;
    if (alfa >= beta) break;
  }
  return mejor;
}
// Mejor jugada con profundidad creciente hasta `prof` o `ms`. Entre iguales elige al azar para no repetir partidas.
export function pensar(p, { prof = 5, ms = 400, azar = Math.random } = {}) {
  const ahora = () => performance.now(), ctl = { nodos: 0, ahora, limite: ahora() + ms };
  let orden = jugadas(p.b, p.n, p.turno).map(m => ({ m, r: azar(), v: 0 })).sort((x, y) => x.r - y.r);
  if (orden.length <= 1) return orden[0]?.m || null;
  for (let d = 1; d <= prof; d++) {
    const res = []; let mejor = -Infinity;
    try {
      for (const { m } of orden) {
        const q = jugar(p, m);
        // el margen de 6 deja valores exactos entre jugadas casi iguales, para poder elegir al azar entre ellas
        const v = q.vistas[clave(q.b, q.turno)] >= 2 ? -15 : -buscar(q.b, p.n, -p.turno, d - 1, -Infinity, -(mejor - 6), ctl, 1);
        res.push({ m, v }); if (v > mejor) mejor = v;
      }
    } catch (e) { if (e !== TIEMPO) throw e; break; }
    orden = res.sort((x, y) => y.v - x.v);
    if (mejor > 9000) break;
  }
  const top = orden.filter(o => o.v >= orden[0].v - 5);
  return top[Math.floor(azar() * top.length)].m;
}

// Cinco rivales de menos a más. despiste = parte de jugadas que hace sin pensar.
export const NIVELES = [
  { id: 'sort', nombre: 'Ardilla Orden', nivel: 'Muy fácil', n: 6, prof: 1, ms: 200, despiste: .6, estrellas: 2, aviso: true },
  { id: 'fruit', nombre: 'Pipo el Mapache', nivel: 'Fácil', n: 8, prof: 1, ms: 200, despiste: .35, estrellas: 3, aviso: true },
  { id: 'penalties', nombre: 'Capitán Zorro', nivel: 'Medio', n: 8, prof: 2, ms: 300, despiste: .12, estrellas: 4 },
  { id: 'memory', nombre: 'Búho Memorión', nivel: 'Difícil', n: 8, prof: 4, ms: 400, despiste: 0, estrellas: 5 },
  { id: 'bridge', nombre: 'Rey Águila', nivel: 'Experto', n: 8, prof: 14, ms: 600, despiste: 0, estrellas: 6 },
];
export function jugadaRival(p, nivel, azar = Math.random) {
  if (azar() < nivel.despiste) { const l = jugadas(p.b, p.n, p.turno); return l[Math.floor(azar() * l.length)]; }
  return pensar(p, { ...nivel, azar });
}

// Fichas que se pierden (netas) si hago m y el otro come lo que puede; negativo = salgo ganando
export function riesgo(p, m) {
  const cuenta = (b, lado) => b.reduce((s, v) => s + (v * lado > 0 ? Math.abs(v) === 2 ? 3 : 1 : 0), 0);
  const neto = (b, lado, prof) => { // mejor saldo de fichas para `lado` siguiendo solo las capturas
    const l = jugadas(b, p.n, lado);
    if (!prof || !l.length || !l[0].comidas.length) return 0;
    return Math.max(...l.map(x => { const r = mover(b, p.n, x); return cuenta(b, -lado) - cuenta(r, -lado) - neto(r, -lado, prof - 1); }));
  };
  return neto(mover(p.b, p.n, m), -p.turno, 6);
}

export function pista(p) {
  const m = pensar(p, { prof: 7, ms: 350 });
  if (!m) return null;
  const k = m.comidas.length, q = jugar(p, m), resp = jugadas(q.b, q.n, q.turno), r = riesgo(p, m);
  let por;
  if (k) por = k > 1 ? `Con esta comes ${k} fichas de una vez.` : 'Aquí puedes comer una ficha.';
  else if (corona(p.b, p.n, m)) por = 'Llegas al final y tu ficha se convierte en dama.';
  else if (resp.length && resp[0].comidas.length && r < 0) por = 'Es un truco: das una ficha y luego comes más.';
  else if (resp.length && resp[0].comidas.length) por = 'Te comerá, pero tú también comes. Es un cambio.';
  else if (jugadas(p.b, p.n, -p.turno)[0]?.comidas.length) por = 'Así proteges la ficha que te iban a comer.';
  else por = 'Es un sitio seguro: ahí no te pueden comer.';
  return { m, por };
}

// ---------- Lecciones ---------- (meta: fichas que hay que haber comido, 'dama' o 'mueve')
export const LECCIONES = [
  { titulo: 'Mover', en: 'Move!', meta: 'mueve', texto: 'Las fichas avanzan en diagonal, de una en una. Toca tu ficha amarilla y luego un círculo.', bien: 'Así se mueve. Siempre en diagonal y hacia delante.',
    b: ['......', '......', '......', '......', '..o...', '......'] },
  { titulo: 'Comer', en: 'Jump!', meta: 1, texto: 'Si una ficha morada está al lado y detrás hay un hueco, saltas por encima y te la comes.', bien: '¡Ñam! Has saltado por encima y la ficha es tuya.',
    b: ['......', '......', '..x...', '...o..', '......', '......'] },
  { titulo: 'Comer en cadena', en: 'Double jump!', meta: 2, texto: 'Si después de saltar puedes volver a comer, sigues con la misma ficha. ¡Come las dos!', bien: '¡Dos de una vez! Eso es una cadena.',
    b: ['......', '.x....', '......', '...x..', '....o.', '......'] },
  { titulo: 'Comer es obligatorio', en: 'You must jump!', meta: 2, texto: 'Si puedes comer, tienes que comer, y por donde comas más fichas. ¿Qué ficha tiene que saltar?', bien: 'Eso es. Una comía solo una ficha y la otra, dos.',
    b: ['........', '........', '....x...', '.x......', 'o.....x.', '.......o', '........', '........'] },
  { titulo: 'Hacer dama', en: 'King me!', meta: 'dama', texto: 'Si llegas a la última fila, tu ficha se convierte en dama. ¡Corónala!', bien: '¡Ya tienes una dama! Es la ficha más fuerte.',
    b: ['......', '.o....', '......', '...x..', '......', '......'] },
  { titulo: 'La dama vuela', en: 'Fly, king!', meta: 1, texto: 'La dama se mueve en diagonal todo lo que quiera, adelante y atrás, y come desde lejos.', bien: '¡Qué lejos llega! Con una dama se controla el tablero.',
    b: ['........', '........', '..x.....', '........', '........', '........', '......O.', '........'] },
  { titulo: 'El truco', en: 'It\'s a trap!', meta: 2, texto: 'A veces conviene dar una ficha para comer más. Haz que la morada salte y luego come dos.', bien: '¡Qué jugada! Has dado una ficha para ganar dos. Eso es pensar por adelantado.',
    b: ['........', '........', '..x...x.', '........', '..o.....', '...o....', '..o.....', '........'] },
];
