// Ajedrez: reglas completas, rival, pistas y lecciones, sin nada de pantalla (se prueba en tests/ajedrez.test.mjs).
// Tablero: array de 64, casilla 0 = a8 y 63 = h1. 1 peón, 2 caballo, 3 alfil, 4 torre, 5 dama, 6 rey; blancas en positivo, negras en negativo.
// 9 es una roca de las lecciones: cuenta como pieza blanca que no se mueve ni se puede comer.
// Partida: { b, turno, enr, ep, quietas, vistas, peones }. enr: bits 1 K, 2 Q, 4 k, 8 q. ep: casilla de captura al paso o -1.
// Jugada: { de, a, pro } y además ep (captura al paso) o enr (enroque) cuando toca.
export const ROCA = 9;
export const VALOR = [0, 1, 3, 3, 5, 9, 0];
export const PIEZAS = [null, { es: 'peón', en: 'Pawn' }, { es: 'caballo', en: 'Knight' }, { es: 'alfil', en: 'Bishop' }, { es: 'torre', en: 'Rook' }, { es: 'dama', en: 'Queen', f: 1 }, { es: 'rey', en: 'King' }];
PIEZAS[4].f = 1;
export const casilla = s => (8 - s[1]) * 8 + 'abcdefgh'.indexOf(s[0]);
export const nombre = i => 'abcdefgh'[i % 8] + (8 - (i >> 3));
const RECTAS = [[-1, 0], [1, 0], [0, -1], [0, 1]], DIAG = [[-1, -1], [-1, 1], [1, -1], [1, 1]], TODAS = [...RECTAS, ...DIAG];
const SALTOS = [[-2, -1], [-2, 1], [-1, -2], [-1, 2], [1, -2], [1, 2], [2, -1], [2, 1]];
// Casillas a las que se llega desde cada una, calculadas una vez
const lista = dirs => Array.from({ length: 64 }, (_, i) => dirs.map(([f, c]) => [(i >> 3) + f, i % 8 + c]).filter(([f, c]) => f >= 0 && c >= 0 && f < 8 && c < 8).map(([f, c]) => f * 8 + c));
const rayos = dirs => Array.from({ length: 64 }, (_, i) => dirs.map(([f, c]) => { const r = []; for (let y = (i >> 3) + f, x = i % 8 + c; y >= 0 && x >= 0 && y < 8 && x < 8; y += f, x += c) r.push(y * 8 + x); return r; }).filter(r => r.length));
const CABALLO = lista(SALTOS), REY = lista(TODAS), RR = rayos(RECTAS), RD = rayos(DIAG), RAYOS = { 3: RD, 4: RR, 5: RR.map((r, i) => [...r, ...RD[i]]) };

const LETRAS = 'pnbrqk';
// Acepta un FEN completo o solo las piezas. En las lecciones, x es una roca y * una estrella que hay que recoger.
export function leer(fen) {
  const [t, turno = 'w', enr = '-', ep = '-', quietas = 0] = fen.split(' '), b = [], estrellas = [];
  for (const c of t) {
    if (c === '/') continue;
    if (c > '0' && c < '9') for (let k = +c; k--;) b.push(0);
    else if (c === '*') { estrellas.push(b.length); b.push(0); }
    else if (c === 'x') b.push(ROCA);
    else { const v = LETRAS.indexOf(c.toLowerCase()) + 1; b.push(c === c.toLowerCase() ? -v : v); }
  }
  let e = 0; [...'KQkq'].forEach((c, i) => { if (enr.includes(c)) e |= 1 << i; });
  return { b, turno: turno === 'b' ? -1 : 1, enr: e, ep: ep === '-' ? -1 : casilla(ep), quietas: +quietas, estrellas };
}
export const clave = p => `${p.b.join()}|${p.turno}|${p.enr}|${p.ep}`;
export const INICIO = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq';
// peones: batalla de peones, sin reyes; gana quien corona antes
export function partida(fen = INICIO, peones = false) {
  const { estrellas, ...p } = leer(fen); p.peones = peones; p.vistas = { [clave(p)]: 1 };
  return p;
}
export const PEONES = '8/pppppppp/8/8/8/8/PPPPPPPP/8';

// ¿Ataca `lado` la casilla i?
export function atacada(b, i, lado) {
  const f = i >> 3, c = i % 8, fp = f + lado; // el peón blanco ataca desde la fila de abajo
  if (fp >= 0 && fp < 8) { if (c > 0 && b[fp * 8 + c - 1] === lado) return true; if (c < 7 && b[fp * 8 + c + 1] === lado) return true; }
  for (const j of CABALLO[i]) if (b[j] === 2 * lado) return true;
  for (const j of REY[i]) if (b[j] === 6 * lado) return true;
  for (const r of RR[i]) for (const j of r) { const v = b[j]; if (!v) continue; if (v === 4 * lado || v === 5 * lado) return true; break; }
  for (const r of RD[i]) for (const j of r) { const v = b[j]; if (!v) continue; if (v === 3 * lado || v === 5 * lado) return true; break; }
  return false;
}
export function enJaque(p, lado = p.turno) { const k = p.b.indexOf(6 * lado); return k >= 0 && atacada(p.b, k, -lado); }

// Jugadas sin mirar si el propio rey queda en jaque
function posibles(p, soloCapturas = false) {
  const { b, turno: t } = p, out = [], ultima = t === 1 ? 0 : 7, salida = t === 1 ? 6 : 1;
  const peon = (de, a, x) => { if (a >> 3 === ultima) for (const pro of [5, 4, 3, 2]) out.push({ de, a, pro }); else out.push(x ? { de, a, ep: true } : { de, a }); };
  for (let i = 0; i < 64; i++) {
    const v = b[i] * t; if (v <= 0 || v === ROCA) continue;
    if (v === 1) {
      const f = i >> 3, c = i % 8, a = i - 8 * t;
      if (a < 0 || a > 63) continue;
      if (!b[a] && (!soloCapturas || a >> 3 === ultima)) { peon(i, a); if (f === salida && !b[a - 8 * t] && !soloCapturas) out.push({ de: i, a: a - 8 * t }); }
      for (const d of [-1, 1]) if (c + d >= 0 && c + d < 8) { const q = a + d; if (b[q] * t < 0) peon(i, q); else if (q === p.ep && !b[q]) peon(i, q, true); }
    } else if (v === 2 || v === 6) {
      for (const a of (v === 2 ? CABALLO : REY)[i]) if (b[a] * t < 0 || (!b[a] && !soloCapturas)) out.push({ de: i, a });
      if (v === 6 && !soloCapturas) {
        const [corto, largo, k] = t === 1 ? [1, 2, 60] : [4, 8, 4];
        if (i === k && p.enr & (corto | largo) && !atacada(b, k, -t)) {
          if (p.enr & corto && b[k + 3] === 4 * t && !b[k + 1] && !b[k + 2] && !atacada(b, k + 1, -t)) out.push({ de: k, a: k + 2, enr: true });
          if (p.enr & largo && b[k - 4] === 4 * t && !b[k - 1] && !b[k - 2] && !b[k - 3] && !atacada(b, k - 1, -t)) out.push({ de: k, a: k - 2, enr: true });
        }
      }
    } else for (const r of RAYOS[v][i]) for (const a of r) {
      if (!b[a]) { if (!soloCapturas) out.push({ de: i, a }); continue; }
      if (b[a] * t < 0) out.push({ de: i, a });
      break;
    }
  }
  return out;
}
const DERECHOS = { 60: 3, 63: 1, 56: 2, 4: 12, 7: 4, 0: 8 }; // casillas que quitan el enroque al moverse o al ser comidas
function aplicar(p, m) {
  const b = p.b.slice(), t = p.turno, v = b[m.de];
  b[m.de] = 0; b[m.a] = m.pro ? m.pro * t : v;
  if (m.ep) b[m.a + 8 * t] = 0;
  if (m.enr) { const corto = m.a > m.de; b[corto ? m.a + 1 : m.a - 2] = 0; b[corto ? m.a - 1 : m.a + 1] = 4 * t; }
  let ep = -1;
  if (v === t && Math.abs(m.a - m.de) === 16) { const c = m.a % 8; if ((c > 0 && b[m.a - 1] === -t) || (c < 7 && b[m.a + 1] === -t)) ep = (m.a + m.de) / 2; } // solo si alguien puede usarla
  return { b, turno: -t, enr: p.enr && p.enr & ~((DERECHOS[m.de] || 0) | (DERECHOS[m.a] || 0)), ep, peones: p.peones };
}
export function jugadas(p) { return posibles(p).filter(m => !enJaque(aplicar(p, m), p.turno)); }
export const comida = (p, m) => m.ep ? 1 : Math.abs(p.b[m.a]); // tipo de la pieza que se come, 0 si ninguna
export function jugar(p, m) {
  const q = aplicar(p, m), avance = comida(p, m) || Math.abs(p.b[m.de]) === 1, k = clave(q);
  q.quietas = avance ? 0 : p.quietas + 1;
  q.vistas = avance ? {} : { ...p.vistas }; q.vistas[k] = (q.vistas[k] || 0) + 1;
  return q;
}
// null si sigue; si no { r: 1 blancas, -1 negras, 0 tablas, por }
export function fin(p) {
  if (p.peones) {
    for (let i = 0; i < 64; i++) if (Math.abs(p.b[i]) > 1) return { r: Math.sign(p.b[i]), por: 'corona' };
    if (!p.b.some(v => v * p.turno > 0)) return { r: -p.turno, por: 'fichas' };
  }
  if (!jugadas(p).length) return enJaque(p) ? { r: -p.turno, por: 'mate' } : { r: 0, por: p.peones ? 'bloqueo' : 'ahogado' };
  if (p.peones) return null;
  if (p.vistas[clave(p)] >= 3) return { r: 0, por: 'repetir' };
  if (p.quietas >= 100) return { r: 0, por: 'cincuenta' };
  const otras = p.b.map((v, i) => [Math.abs(v), ((i >> 3) + i) % 2]).filter(([v]) => v && v !== 6); // sin piezas para dar mate
  if (otras.length < 2 && otras.every(([v]) => v === 2 || v === 3)) return { r: 0, por: 'material' };
  if (otras.every(([v, color]) => v === 3 && color === otras[0][1])) return { r: 0, por: 'material' };
  return null;
}

// ---------- Rival ----------
const MATE = 30000, PESO = [0, 100, 320, 330, 500, 900, 0];
const CENTRO = Array.from({ length: 64 }, (_, i) => 7 - Math.abs((i >> 3) * 2 - 7) / 2 - Math.abs(i % 8 * 2 - 7) / 2); // 0 en la esquina, 6 en el centro
function valorar(p) {
  const { b } = p; let s = 0, piezas = 0, kb = -1, kn = -1;
  for (let i = 0; i < 64; i++) { const v = Math.abs(b[i]); if (v === 6) { if (b[i] > 0) kb = i; else kn = i; } else if (v > 1) piezas += VALOR[v]; }
  const final = piezas <= 20; let mat = 0;
  for (let i = 0; i < 64; i++) {
    const v = b[i]; if (!v) continue;
    const t = v > 0 ? 1 : -1, k = v * t, f = t > 0 ? 7 - (i >> 3) : i >> 3; // f: filas avanzadas
    let x = PESO[k];
    if (k === 1) x += p.peones ? f * f * 4 : f * (final ? 9 : 3) + (i % 8 > 1 && i % 8 < 6 ? CENTRO[i] * 3 : 0);
    else if (k === 2) x += CENTRO[i] * 7;
    else if (k === 3) x += CENTRO[i] * 4 + (f ? 8 : 0);
    else if (k === 4) x += f === 6 ? 20 : CENTRO[i % 8 + 24];
    else if (k === 5) x += CENTRO[i];
    else if (k === 6) x += final ? CENTRO[i] * 5 : -CENTRO[i] * 6 - f * 14 + (f === 0 && (i % 8 === 6 || i % 8 === 2) ? 25 : 0);
    if (k !== 6) mat += t * PESO[k];
    s += t * x;
  }
  if (final && Math.abs(mat) > 300 && kb >= 0 && kn >= 0) { // con ventaja: llevar al otro rey al borde y acercar el propio
    const g = Math.sign(mat), pierde = g > 0 ? kn : kb, d = Math.abs((kb >> 3) - (kn >> 3)) + Math.abs(kb % 8 - kn % 8);
    s += g * ((6 - CENTRO[pierde]) * 12 + (14 - d) * 5);
  }
  return s * p.turno;
}
const TIEMPO = Symbol('tiempo');
const orden = (p, m) => { const c = comida(p, m); return (c ? 1000 + PESO[c] * 10 - PESO[Math.abs(p.b[m.de])] : 0) + (m.pro ? PESO[m.pro] : 0); };
function ordenar(p, l) { for (const m of l) m.o = orden(p, m); return l.sort((x, y) => y.o - x.o); }
const reloj = ctl => { if ((++ctl.nodos & 255) === 0 && ctl.ahora() > ctl.limite) throw TIEMPO; };
function calma(p, alfa, beta, ctl, ply) { // solo capturas: nunca se para a mitad de un cambio
  reloj(ctl);
  const v = valorar(p); if (v >= beta || ply > 30) return v;
  let mejor = v; if (v > alfa) alfa = v;
  for (const m of ordenar(p, posibles(p, true))) {
    const q = aplicar(p, m); if (enJaque(q, p.turno)) continue;
    const x = p.peones && m.pro ? MATE - ply : -calma(q, -beta, -alfa, ctl, ply + 1);
    if (x > mejor) mejor = x; if (x > alfa) alfa = x; if (alfa >= beta) break;
  }
  return mejor;
}
function buscar(p, prof, alfa, beta, ctl, ply) {
  reloj(ctl);
  const jaque = enJaque(p);
  if (prof <= 0 && !(jaque && ply < 20)) return calma(p, alfa, beta, ctl, ply);
  let mejor = -Infinity;
  for (const m of ordenar(p, posibles(p))) {
    const q = aplicar(p, m); if (enJaque(q, p.turno)) continue;
    const v = p.peones && m.pro ? MATE - ply : -buscar(q, jaque ? prof : prof - 1, -beta, -alfa, ctl, ply + 1);
    if (v > mejor) mejor = v; if (v > alfa) alfa = v; if (alfa >= beta) break;
  }
  if (mejor === -Infinity) return jaque ? -MATE + ply : 0;
  return mejor;
}
// Mejor jugada con profundidad creciente hasta `prof` o `ms`. Entre casi iguales elige al azar para no repetir partidas.
export function pensar(p, { prof = 3, ms = 500, azar = Math.random } = {}) {
  const ahora = () => performance.now(), ctl = { nodos: 0, ahora, limite: ahora() + ms };
  let l = jugadas(p).map(m => ({ m, r: azar(), v: 0 })).sort((x, y) => orden(p, y.m) - orden(p, x.m) || x.r - y.r);
  if (l.length <= 1) return l[0]?.m || null;
  for (let d = 1; d <= prof; d++) {
    const res = []; let mejor = -Infinity;
    try {
      for (const { m, r } of l) {
        const q = jugar(p, m), f = q.vistas[clave(q)] >= 2;
        const v = p.peones && m.pro ? MATE : f ? 0 : -buscar(q, d - 1, -Infinity, -(mejor - 9), ctl, 1);
        res.push({ m, r, v }); if (v > mejor) mejor = v;
      }
    } catch (e) { if (e !== TIEMPO) throw e; if (res.length) { const vistas = new Set(res.map(x => x.m)); l = [...res.sort((x, y) => y.v - x.v), ...l.filter(x => !vistas.has(x.m)).map(x => ({ ...x, v: -Infinity }))]; } break; }
    l = res.sort((x, y) => y.v - x.v);
    if (Math.abs(mejor) > MATE - 100) break;
  }
  const top = l.filter(o => o.v >= l[0].v - (l[0].v > MATE - 100 ? 0 : 8));
  return top[Math.floor(azar() * top.length)].m;
}
// Cinco rivales de menos a más. despiste = parte de jugadas que hace sin pensar; aviso = ayuda a ver los peligros.
export const NIVELES = [
  { id: 'sort', nombre: 'Ardilla Orden', nivel: 'Solo peones', peones: true, prof: 1, ms: 200, despiste: .5, estrellas: 2, aviso: true },
  { id: 'fruit', nombre: 'Pipo el Mapache', nivel: 'Fácil', prof: 1, ms: 200, despiste: .45, estrellas: 3, aviso: true },
  { id: 'penalties', nombre: 'Capitán Zorro', nivel: 'Medio', prof: 1, ms: 300, despiste: .12, estrellas: 4 },
  { id: 'memory', nombre: 'Búho Memorión', nivel: 'Difícil', prof: 2, ms: 500, despiste: 0, estrellas: 5 },
  { id: 'bridge', nombre: 'Rey Águila', nivel: 'Experto', prof: 12, ms: 700, despiste: 0, estrellas: 6 },
];
export function jugadaRival(p, nivel, azar = Math.random) {
  if (azar() < nivel.despiste) { const l = jugadas(p); return l[Math.floor(azar() * l.length)]; }
  return pensar(p, { ...nivel, azar });
}

// ---------- Ayudas ----------
// Puntos que gana `lado` cambiando piezas en la casilla i (0 si no le conviene)
export function cambio(p, i, lado) {
  const v = Math.abs(p.b[i]); if (!v || v === 6 || v === ROCA) return 0;
  const l = jugadas({ ...p, turno: lado, ep: -1 }).filter(m => m.a === i && (!m.pro || m.pro === 5)).sort((x, y) => (VALOR[Math.abs(p.b[x.de])] || 99) - (VALOR[Math.abs(p.b[y.de])] || 99));
  if (!l.length) return 0;
  return Math.max(0, VALOR[v] - cambio(aplicar({ ...p, turno: lado, ep: -1 }, l[0]), i, -lado));
}
// Puntos que pierdo si hago m y el otro responde comiendo ahí; negativo = salgo ganando
export const riesgo = (p, m) => cambio(aplicar(p, m), m.a, -p.turno) - VALOR[comida(p, m)] - (m.pro ? VALOR[m.pro] - 1 : 0);
export const peligros = (p, lado) => p.b.flatMap((v, i) => v * lado > 0 && cambio(p, i, -lado) > 0 ? [i] : []); // piezas mías que me pueden quitar
const la = k => PIEZAS[k].f ? 'la ' : 'el ', el = k => la(k) + PIEZAS[k].es;

export function pista(p) {
  const m = pensar(p, { prof: 4, ms: 400 }); if (!m) return null;
  const q = jugar(p, m), v = Math.abs(p.b[m.de]), c = comida(p, m), f = fin(q), r = riesgo(p, m), antes = peligros(p, p.turno), dobles = peligros(q, -p.turno).filter(i => Math.abs(q.b[i]) > 1);
  let por;
  if (f?.por === 'mate') por = '¡Es jaque mate! Mira bien esta jugada.';
  else if (m.pro) por = p.peones ? 'Llegas al final: ¡has ganado!' : 'Tu peón llega al final y se convierte en dama.';
  else if (c && r < 0) por = r === -VALOR[c] ? `Te comes ${el(c)} gratis. Vale ${VALOR[c]}.` : `Buen cambio: te llevas ${el(c)} y ganas ${-r}.`;
  else if (c) por = `Es un cambio igualado: ${VALOR[c]} por ${VALOR[c]}.`;
  else if (enJaque(p)) por = 'Así sacas a tu rey del jaque.';
  else if (m.enr) por = 'Enroca: tu rey queda a salvo y la torre sale a jugar.';
  else if (r <= 0 && dobles.length > 1) por = 'Atacas dos piezas a la vez. ¡No puede salvar las dos!';
  else if (r <= 0 && antes.length > peligros(q, p.turno).length) por = 'Así salvas una pieza que te iban a comer.';
  else if (enJaque(q)) por = 'Das jaque: tiene que ocuparse de su rey.';
  else if (r <= 0 && dobles.length) por = `Amenazas con comer ${el(Math.abs(q.b[dobles[0]]))}.`;
  else if (p.peones) por = 'Avanza sin que te puedan comer.';
  else if ((v === 2 || v === 3) && m.de >> 3 === (p.turno === 1 ? 7 : 0)) por = `Saca ${el(v)}: las piezas en casa no juegan.`;
  else if (v === 1 && [27, 28, 35, 36].includes(m.a)) por = 'Un peón en el centro manda en el tablero.';
  else por = `Mueve ${el(v)} a un sitio mejor.`;
  return { m, por };
}

// Jugada que da mate en n (o antes) haga lo que haga el otro; null si no la hay
export function mateEn(p, n) {
  for (const m of jugadas(p)) if (fuerza(jugar(p, m), n)) return m;
  return null;
}
// q: posición tras la jugada del que ataca. ¿Es mate ya, o lo será en n-1 jugadas más?
export function fuerza(q, n) {
  const l = jugadas(q);
  if (!l.length) return enJaque(q);
  return n > 1 && l.every(r => mateEn(jugar(q, r), n - 1));
}

// ---------- Lecciones ----------
// Cada lección son varios ejercicios { t: texto, f: posición, bien } con una de estas metas:
//   toca: casillas que hay que señalar · estrellas: recogerlas todas · come: comer todas las negras · jaque: dar jaque
//   mate: mate en n · corona: llegar al final · libre: cualquier jugada legal · pasos: [{ a: jugadas válidas, r: respuesta, t: texto }]
// antes: jugada que hacen las negras al empezar. enr: enroques posibles.
export const LECCIONES = [
  { id: 'tablero', titulo: 'El tablero', en: 'The board', v: 0, ej: [
    { t: 'Cada casilla tiene un nombre: su letra y su número. Busca la que te pido y tócala.', f: '8/8/8/8/8/8/8/8', toca: ['e4', 'b7'], bien: 'Primero la letra y luego el número.' },
    { t: 'Ahora sin ayuda. La letra está abajo y el número, a la izquierda.', f: '8/8/8/8/8/8/8/8', toca: ['h1', 'd5', 'a8'], bien: 'Ya te orientas en el tablero.' }] },
  { id: 'torre', titulo: 'La torre', en: 'The rook', v: 4, ej: [
    { t: 'La torre va recta: arriba, abajo y a los lados, todo lo que quiera. ¡Recoge las estrellas!', f: '8/8/3*3*/8/8/8/8/3R4', estrellas: true, bien: 'La torre siempre va recta.' },
    { t: 'La torre no puede saltar. Rodea las rocas.', f: '*7/x2x4/8/2x5/8/8/x2x4/R6*', estrellas: true, bien: 'Has encontrado el camino.' },
    { t: 'Para comer, ve a la casilla de la otra pieza. ¡Cómetelas todas!', f: 'r6n/8/8/8/3R4/8/8/3b4', come: true, bien: 'Comer es ocupar su casilla.' }] },
  { id: 'alfil', titulo: 'El alfil', en: 'The bishop', v: 3, ej: [
    { t: 'El alfil va en diagonal, todo lo lejos que quiera.', f: '8/8/8/6*1/8/8/3*4/2B5', estrellas: true, bien: '¡En diagonal, sin torcer!' },
    { t: 'El alfil nunca cambia de color de casilla. Rodea la roca.', f: '8/1*6/8/8/4x3/8/6*1/5B2', estrellas: true, bien: 'Empezó en casilla clara y siempre irá por las claras.' },
    { t: 'Come las dos piezas con el alfil.', f: '8/6p1/8/8/1n6/8/8/B7', come: true, bien: '¡Desde la otra punta!' }] },
  { id: 'dama', titulo: 'La dama', en: 'The queen', v: 5, ej: [
    { t: 'La dama es la más fuerte: se mueve como la torre y como el alfil.', f: '7*/8/8/3*4/8/8/8/*2Q4', estrellas: true, bien: 'Recta o en diagonal: tú eliges.' },
    { t: '¡A comer! Piensa en qué orden te conviene.', f: '1n5r/8/8/4b3/8/2p5/8/4Q3', come: true, bien: 'La dama llega a todas partes.' }] },
  { id: 'caballo', titulo: 'El caballo', en: 'The knight', v: 2, ej: [
    { t: 'El caballo se mueve en L: dos casillas rectas y una al lado.', f: '8/8/8/8/8/2*5/4*3/6N1', estrellas: true, bien: 'Dos y una: ¡la L!' },
    { t: 'El caballo es el único que salta por encima de otras piezas.', f: '8/8/8/3*4/8/2*5/xxx5/xNx5', estrellas: true, bien: '¡Hop! Nada lo para.' },
    { t: 'Cómete las tres piezas a saltos.', f: '8/8/3p4/8/2r1b3/8/3N4/8', come: true, bien: '¡Vaya galope!' }] },
  { id: 'peon', titulo: 'El peón', en: 'The pawn', v: 1, ej: [
    { t: 'El peón avanza una casilla. Desde su salida puede avanzar dos.', f: '8/8/8/4*3/8/8/4P3/8', estrellas: true, bien: 'Siempre hacia delante. El peón nunca vuelve atrás.' },
    { t: 'El peón come distinto: en diagonal y hacia delante.', f: '8/8/8/2n5/3r4/4P3/8/8', come: true, bien: 'Anda recto, pero come en diagonal.' },
    { t: 'Si llega al final, se convierte en otra pieza. ¡Llévalo y elige!', f: '8/8/3P4/8/8/8/8/8', corona: true, bien: 'Casi siempre se elige la dama, que es la más fuerte.' }] },
  { id: 'rey', titulo: 'El rey', en: 'The king', v: 6, ej: [
    { t: 'El rey va a todos lados, pero de una en una casilla.', f: '8/8/8/8/3*4/8/5*2/4K3', estrellas: true, bien: 'Pasito a pasito.' },
    { t: 'El rey no puede ir a una casilla atacada. Las cruces rojas las vigila el caballo.', f: '8/8/8/8/3n4/4*3/8/4K3', estrellas: true, bien: 'El rey siempre mira antes de pisar.' },
    { t: 'El rey también come, si la pieza no está defendida.', f: '8/8/8/8/8/3p4/5p2/4K3', come: true, bien: 'Ojo: si estuviera defendida, no podría.' }] },
  { id: 'valor', titulo: 'Cuánto valen', en: 'How much is it?', v: 5, ej: [
    { t: 'Peón 1, caballo 3, alfil 3, torre 5 y dama 9. ¿Cuál te comes?', f: '8/8/2r1q3/8/3N4/8/8/8', pasos: [{ a: ['d4e6'] }], bien: 'La dama vale 9 y la torre, 5.', mal: 'Esa vale menos. Busca la que más puntos da.' },
    { t: 'Las dos valen 3, pero una está defendida. Come la que sale gratis.', f: '8/1p6/2b5/8/2R2n2/8/8/8', pasos: [{ a: ['c4f4'] }], bien: 'Al alfil lo defendía el peón: habrías perdido la torre.', mal: 'Mira quién defiende a esa pieza: te comería la torre.' },
    { t: 'Tu alfil vale 3 y la torre, 5. Te lo van a comer, pero ¿sale a cuenta?', f: '6k1/5pp1/7r/8/8/8/5PPP/2B3K1', pasos: [{ a: ['c1h6'], r: 'g7h6' }], bien: 'Das 3 y te llevas 5. 5 − 3 = 2 puntos para ti.', mal: 'Haz la cuenta: 5 menos 3. ¡El cambio te conviene!' }] },
  { id: 'jaque', titulo: 'Jaque', en: 'Check!', v: 4, ej: [
    { t: 'Dar jaque es atacar al rey. Dale jaque con la torre.', f: '4k3/8/8/8/8/8/3R4/6K1', jaque: true, bien: '¡Jaque! Ahora el rey tiene que defenderse.' },
    { t: 'Ahora, jaque con el caballo. Piensa en la L.', f: '4k3/8/8/8/4N3/8/8/6K1', jaque: true, bien: '¡Jaque! Un salto y el rey, atacado.' }] },
  { id: 'escapar', titulo: 'Salir del jaque', en: 'Save your king!', v: 6, ej: [
    { t: '¡Estás en jaque! Primera forma: huir. Lleva al rey a un sitio seguro.', f: '4r1k1/8/8/8/8/8/8/4K3', libre: true, bien: 'La torre ya no lo ataca.' },
    { t: 'Segunda forma: tapar. Pon una pieza en medio.', f: '4r1k1/8/8/8/8/3B4/3P1P2/3QKR2', libre: true, bien: 'Tu pieza hace de escudo.' },
    { t: 'Tercera forma, la mejor: comerte a quien da jaque.', f: '4k3/8/8/8/8/2N5/4r3/4K2R', pasos: [{ a: ['c3e2', 'e1e2'] }], bien: '¡Se acabó el peligro!', mal: 'Vale para escapar, pero hay algo mejor: cómete la torre.' }] },
  { id: 'mate', titulo: 'Jaque mate', en: 'Checkmate!', v: 5, ej: [
    { t: 'Mate es un jaque sin salida: así se gana. Sus peones encierran al rey. ¡Remátalo!', f: '6k1/5ppp/8/8/8/8/8/3R2K1', mate: 1, bien: '¡Jaque mate! No puede huir, tapar ni comer.' },
    { t: 'Una torre vigila una fila. Que la otra dé el jaque final.', f: 'k7/7R/8/8/8/8/8/6RK', mate: 1, bien: 'Es el mate de las dos torres.' },
    { t: 'Con la dama y el rey juntos. El rey protege a la dama.', f: '7k/8/5K2/8/8/8/8/6Q1', mate: 1, bien: 'El rey negro no puede comerse la dama: está protegida.' },
    { t: 'El mate pastor: dama y alfil atacan el peón más débil.', f: 'r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR', mate: 1, bien: 'Ya lo conoces: ¡que no te lo hagan a ti!' }] },
  { id: 'enroque', titulo: 'El enroque', en: 'Castling', v: 6, ej: [
    { t: 'Jugada especial: el rey da dos pasos hacia la torre y ella salta al otro lado.', f: '4k3/8/8/8/8/8/5PPP/4K2R w K', pasos: [{ a: ['e1g1'] }], bien: 'Rey a salvo y torre en juego.', mal: 'Toca el rey y llévalo dos casillas hacia la torre.' },
    { t: 'También se puede hacia el lado largo.', f: '4k3/8/8/8/8/8/PPP5/R3K3 w Q', pasos: [{ a: ['e1c1'] }], bien: 'Se llama enroque largo.', mal: 'Toca el rey y llévalo dos casillas hacia la torre.' },
    { t: 'El rey no puede pasar por una casilla atacada. ¿Hacia qué lado enrocas?', f: '4kr2/8/8/8/8/8/PPP3PP/R3K2R w KQ', pasos: [{ a: ['e1c1'] }], bien: 'La torre negra vigilaba el otro lado.', mal: 'Prueba a enrocar: el rey da dos pasos.' }] },
  { id: 'ahogado', titulo: 'Cuidado: ahogado', en: 'Stalemate', v: 6, ej: [
    { t: 'Si el rey no está en jaque pero no puede mover, es empate. ¡Tú busca el mate!', f: '7k/8/6K1/8/8/8/8/5Q2', mate: 1, bien: 'Con jaque es mate. Sin jaque habría sido empate.' },
    { t: 'Otra vez: da mate sin ahogarlo.', f: 'k7/8/1K6/8/8/8/8/2Q5', mate: 1, bien: 'Antes de mover, piensa: ¿le queda alguna jugada?' }] },
  { id: 'trucos', titulo: 'Trucos de maestro', en: 'Clever tricks', v: 2, ej: [
    { t: 'La horquilla: ataca a dos a la vez. Da jaque con el caballo y mira la torre.', f: 'r3k3/8/8/3N4/8/8/8/4K3', pasos: [{ a: ['d5c7'], r: 'e8d7' }, { a: ['c7a8'], t: 'El rey ha tenido que huir. ¡Ahora la torre!' }], bien: 'Un salto, dos ataques, una torre.', mal: 'Busca un salto que ataque al rey y a la torre a la vez.' },
    { t: 'Un peón también puede atacar a dos.', f: '4k3/8/8/2r1n3/8/3P4/8/4K3', pasos: [{ a: ['d3d4'], r: 'c5c8' }, { a: ['d4e5'], t: 'La torre se ha ido. ¿Y el caballo?' }], bien: 'El más pequeño ha ganado un caballo.', mal: 'Mira qué puede hacer el peón.' },
    { t: 'La clavada: si la dama se aparta, queda el rey. Ataca a la dama con el alfil.', f: '4k3/3q4/8/8/P7/8/8/4KB2', pasos: [{ a: ['f1b5'], r: 'd7b5' }, { a: ['a4b5'], t: 'Se ha comido tu alfil. ¡Tu peón lo defendía!' }], bien: 'Das 3 y ganas 9. ¡Gran negocio!', mal: 'Pon el alfil en la diagonal de la dama y el rey, junto a tu peón.' }] },
  { id: 'alpaso', titulo: 'Comer al paso', en: 'En passant', v: 1, ej: [
    { t: 'Si un peón avanza dos y queda al lado del tuyo, puedes comerlo como si hubiera avanzado uno. ¡Solo justo después!', f: '4k3/3p4/8/4P3/8/8/8/4K3', antes: 'd7d5', pasos: [{ a: ['e5d6'] }], bien: 'Es la regla más rara del ajedrez, ¡y ya la sabes!', mal: 'Come en diagonal, detrás del peón negro.' }] },
  { id: 'dos', titulo: 'Mate en dos', en: 'Think ahead', v: 4, ej: [
    { t: 'Piensa dos jugadas: primero encierra al rey y luego da mate.', f: '7k/8/8/8/8/8/R7/1R4K1', mate: 2, bien: 'Las torres suben como en una escalera.' },
    { t: 'La dama ya lo encierra. ¿Quién la ayuda a dar mate?', f: '7k/3Q4/8/5K2/8/8/8/8', mate: 2, bien: 'Rey y dama ganan en equipo.' }] },
  { id: 'apertura', titulo: 'Empezar bien', en: 'Opening', v: 3, ej: [
    { t: 'Tres consejos para empezar. Uno: un peón al centro. Lleva el peón del rey a e4.', f: INICIO, pasos: [{ a: ['e2e4'], r: 'e7e5' }, { a: ['g1f3'], r: 'b8c6', t: 'Dos: saca los caballos. Llévalo a f3, atacando el peón.' }, { a: ['f1c4'], r: 'f8c5', t: 'Ahora el alfil, a c4. Apunta a su punto débil.' }, { a: ['e1g1'], t: 'Tres: enroca para guardar al rey.' }], bien: 'Centro, piezas y enroque. ¡Ya puedes jugar partidas!', mal: 'Esa se puede jugar, pero ahora prueba la del consejo.' }] },
];
export const leerJugada = (p, s) => jugadas(p).find(m => m.de === casilla(s) && m.a === casilla(s.slice(2)));

// Camino más corto para recoger las estrellas o comer todas las negras moviendo solo blancas; null si no se puede
export function ruta(p, estrellas = []) {
  const negras = !estrellas.length, hecho = n => negras ? !n.p.b.some(v => v < 0) : !n.e.length;
  let cola = [{ p, e: estrellas, m: [] }]; const vistos = new Set();
  while (cola.length && vistos.size < 20000) {
    const sig = [];
    for (const n of cola) for (const m of jugadas(n.p)) {
      const q = { ...aplicar(n.p, m), turno: 1, ep: -1 }, x = { p: q, e: n.e.filter(i => i !== m.a), m: [...n.m, m] }, k = q.b.join() + x.e;
      if (vistos.has(k)) continue; vistos.add(k);
      if (hecho(x)) return x.m;
      sig.push(x);
    }
    cola = sig;
  }
  return null;
}
// Jugada que acerca a la meta del ejercicio, para enseñarla con una flecha
export function solucion(ej, p, paso = 0, estrellas = []) {
  if (ej.pasos) return leerJugada(p, ej.pasos[paso].a[0]);
  if (ej.mate) return mateEn(p, Math.max(1, ej.mate - paso));
  if (ej.jaque) return jugadas(p).filter(m => enJaque(jugar(p, m))).sort((a, b) => riesgo(p, a) - riesgo(p, b))[0];
  if (ej.estrellas || ej.come) return ruta(p, estrellas)?.[0] || null;
  return jugadas(p)[0];
}

// Retos: posiciones sacadas de partidas de práctica entre rivales de la propia app. En todos hay una única primera jugada que gana.
export const RETOS = [
  // mate en 1
  { f: '4Q3/8/7k/4Q3/7p/8/4RK2/8', mate: 1 },
  { f: '8/4P3/3K4/k1P3P1/2Q2B2/8/8/8', mate: 1 },
  { f: '8/PR6/k7/3K1P1P/3B4/1P6/8/8', mate: 1 },
  { f: '8/8/k7/2QPP3/p2K1PB1/P2b1P2/8/8', mate: 1 },
  { f: '6k1/Q7/4R3/1P2N1p1/2p1R1P1/2P1K2P/8/8', mate: 1 },
  { f: '6k1/2pR3p/4RB2/pp6/1PP5/5P2/5K2/8', mate: 1 },
  { f: '1R6/3Q4/2P3rk/2B1K2p/2P1p2P/p5P1/P7/8', mate: 1 },
  { f: 'Q7/b1pk2r1/4R3/pP3P1p/6p1/6P1/6KP/8', mate: 1 },
  { f: '6k1/2B1Q3/3p3p/2p3p1/6P1/q3P3/2P4P/5RK1', mate: 1 },
  { f: '1BR5/Q7/6pk/3p1p1p/4p2P/4P1P1/4rPK1/8', mate: 1 },
  { f: '1k6/1p1Q3R/2r5/3p3P/8/P1NPP3/2pB3K/1R6', mate: 1 },
  { f: '8/R5Q1/3pp3/1P2p1bk/4P2p/1P1Q1P1P/4B3/6KR', mate: 1 },
  { f: '1B5k/pp6/2p3Q1/3p2p1/3P1P2/4P3/PPP3RP/R3K3', mate: 1 },
  { f: '2r3k1/1p6/2b2pPQ/p2prN1B/2p5/2p5/P1P3PP/1R5K', mate: 1 },
  { f: '3r1k1N/p4ppp/8/1p1b4/7Q/1p1P4/P4PPP/1K2RB1R', mate: 1 },
  { f: '2r1rk2/1q2b2p/1p4pP/p1p1Bp2/P1QP4/1PR2N2/8/6K1', mate: 1 },
  { f: '4Q3/1qr4k/r2p2pP/p2P1pP1/P2Bp3/1PP1R3/7P/4R1K1', mate: 1 },
  { f: '6Q1/1p6/q1n1B1pk/p1P2p1p/2P2P2/4P3/PP5P/R1B1R1K1', mate: 1 },
  // mate en 2
  { f: '8/4P2k/8/4Q3/7p/8/4RK2/8', mate: 2 },
  { f: '6Q1/4P3/3K4/P1P3P1/k4B2/8/8/8', mate: 2 },
  { f: '2R5/3Q4/8/p7/K7/P7/1k1p3P/8', mate: 2 },
  { f: '8/8/8/P1P5/P4R2/3RN3/k4P2/6K1', mate: 2 },
  { f: '2k5/R7/8/P2N4/B7/7p/5P1P/6K1', mate: 2 },
  { f: 'Q7/b1p1k1r1/4b3/pP3P1p/6p1/6P1/6KP/4R3', mate: 2 },
  { f: 'r4q2/pk5p/8/2Q5/1P6/8/P3PPPP/2KR1B1R', mate: 2 },
  { f: '4rr1k/8/3pB3/3N3p/3P1P1P/P2PR3/4Q3/2KR4', mate: 2 },
  { f: '6R1/k3p2r/7b/Bp1RP2p/1P3P1P/P5P1/8/6K1', mate: 2 },
  { f: 'r6k/4R3/5P1p/p6Q/P2q4/1P3P2/3p2P1/2rR3K', mate: 2 },
  { f: '2k3r1/ppN1R3/8/3p4/3P2nN/7B/P1Q1Pp2/R4K2', mate: 2 },
  { f: '1B4k1/pp6/2p4Q/3p2p1/3P1P2/4P3/PPP3RP/R3K3', mate: 2 },
  { f: '3r2k1/pR3b2/4Q2p/1B1p1p2/PP3qn1/5p2/2P3P1/1R4K1', mate: 2 },
  { f: '2Rnkb2/2r1n1q1/4Q2p/4N1p1/1p4P1/3B3P/P2B1P2/3R2K1', mate: 2 },
  { f: '6k1/1qr5/r2p2pP/pQ1P1pP1/P2Bp3/1PP1R3/7P/4R1K1', mate: 2 },
  { f: '2Q5/1p4k1/q1n1B1p1/p1P2p1p/2P2P2/4P3/PP5P/R1B1R1K1', mate: 2 },
  { f: '2r4k/1p6/2b2pPp/p2prN1B/2p2Q2/2p5/P1P3PP/1R5K', mate: 2 },
  { f: 'B1Q4r/4k1p1/1p2p3/5p1p/5PnP/1P6/PBPP2P1/4RR1K', mate: 2 },
];
