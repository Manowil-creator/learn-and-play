// El robot Tuerca: lenguaje de órdenes, mapas y ejecución, sin nada de pantalla (se prueba en tests/robot.test.mjs). La pantalla está en robot-juego.js y los niveles en robot-niveles.js.
//
// Un programa es { m: [...], f: [...] }: m es lo que hace Tuerca y f es «Mi orden». Cada orden es { k }:
//   N S E O  un paso en esa dirección        A I D J  avanza, gira a la izquierda, gira a la derecha, salta (dos casillas)
//   rep { n, c }  repite n veces             U { c }  repite hasta la bandera
//   si { q, c, e }  si pasa q hace c; si no, e        M  hace «Mi orden»
// Escrito en corto, para los niveles y para guardar: 3(A I), U(A), ?r(J|A), M y, delante, «Mi orden» entre llaves: {A J} M D M
//
// Un mapa es un texto con las filas separadas por «/»: . suelo, # obstáculo, * pila, F bandera, a baldosa azul, n baldosa naranja, > < ^ v Tuerca
export const PASOS = ['N', 'S', 'E', 'O'], GIROS = ['A', 'I', 'D', 'J'];
export const PREGUNTAS = { r: 'obstáculo delante', a: 'baldosa azul', n: 'baldosa naranja' };
export const MAX_REP = 9, TOPE = 300; // acciones de una ejecución: más es que no acaba nunca
const DX = [1, 0, -1, 0], DY = [0, 1, 0, -1], RUMBO = { E: 0, S: 1, O: 2, N: 3 };

// ---------- Texto ↔ programa ----------
export function lee(texto) {
  const s = String(texto), mal = () => { throw new Error('Programa no válido: ' + s); }; let i = 0;
  const lista = fin => {
    const l = [];
    for (;;) {
      while (s[i] === ' ') i++;
      if (i >= s.length) { if (fin) mal(); return l; }
      const c = s[i];
      if (fin.includes(c)) return l;
      i++;
      if (PASOS.includes(c) || GIROS.includes(c) || c === 'M') l.push({ k: c });
      else if (c === 'U') l.push({ k: 'U', c: dentro() });
      else if (c >= '2' && c <= '9') l.push({ k: 'rep', n: +c, c: dentro() });
      else if (c === '?' && Object.hasOwn(PREGUNTAS, s[i] || '-')) {
        const q = s[i++]; if (s[i++] !== '(') mal();
        const si = lista('|'); i++; const no = lista(')'); i++; l.push({ k: 'si', q, c: si, e: no });
      } else mal();
    }
  };
  const dentro = () => { if (s[i++] !== '(') mal(); const l = lista(')'); i++; return l; };
  let f = []; while (s[i] === ' ') i++;
  if (s[i] === '{') { i++; f = lista('}'); i++; }
  return { m: lista(''), f };
}
const corto = l => l.map(b => b.k === 'rep' ? `${b.n}(${corto(b.c)})` : b.k === 'U' ? `U(${corto(b.c)})` : b.k === 'si' ? `?${b.q}(${corto(b.c)}|${corto(b.e)})` : b.k).join(' ');
export const escribe = p => (p.f.length ? `{${corto(p.f)}} ` : '') + corto(p.m);
// Las listas de órdenes que lleva dentro una orden
export const ramas = b => b.k === 'si' ? [b.c, b.e] : b.c ? [b.c] : [];
const todas = l => l.flatMap(b => [b, ...ramas(b).flatMap(todas)]);
export const ordenes = p => [...todas(p.f), ...todas(p.m)];
export const cuenta = p => ordenes(p).length;

// ---------- Mapa ----------
export function mapa(texto) {
  const filas = texto.split('/'), M = { w: Math.max(...filas.map(f => f.length)), h: filas.length, c: [], pilas: [], x: 0, y: 0, d: 0, fin: -1 };
  filas.forEach((f, y) => { for (let x = 0; x < M.w; x++) {
    const v = f[x] || '#', i = y * M.w + x, r = '>v<^'.indexOf(v);
    if (r >= 0) { M.x = x; M.y = y; M.d = r; }
    if (v === 'F') M.fin = i;
    if (v === '*') M.pilas.push(i);
    M.c.push('#an'.includes(v) ? v : '.');
  } });
  return M;
}
const libre = (M, x, y) => x >= 0 && y >= 0 && x < M.w && y < M.h && M.c[y * M.w + x] !== '#';

// Ejecuta un programa en un mapa. Devuelve los momentos de la animación y cómo acaba.
// Momento: { b: orden, t: 'anda' | 'gira' | 'salta' | 'mira' | 'choca', x, y, d, pila: casilla recogida, si: resultado de la pregunta }
// por: 'bien' | 'vacio' | 'choca' | 'pilas' (en la bandera, pero faltan) | 'lejos' (no está en la bandera) | 'bucle' (no acaba)
export function ejecuta(p, texto) {
  const M = typeof texto === 'string' ? mapa(texto) : texto, ev = [], faltan = new Set(M.pilas); let { x, y, d } = M, n = 0;
  const ALTO = {}, apunta = (b, t, mas) => ev.push({ b, t, x, y, d, ...mas }), meta = () => y * M.w + x === M.fin;
  const gasta = () => { if (++n > TOPE) throw Object.assign(ALTO, { por: 'bucle' }); };
  const anda = (b, r, pasos) => {
    const nx = x + DX[r] * pasos, ny = y + DY[r] * pasos;
    if (!libre(M, nx, ny)) { apunta(b, 'choca', { hx: nx, hy: ny }); throw Object.assign(ALTO, { por: 'choca', b }); }
    x = nx; y = ny; const i = y * M.w + x, pila = faltan.delete(i) ? i : -1; apunta(b, pasos > 1 ? 'salta' : 'anda', { pila });
  };
  const pasa = q => q === 'r' ? !libre(M, x + DX[d], y + DY[d]) : M.c[y * M.w + x] === q;
  const haz = l => { for (const b of l) {
    gasta();
    if (PASOS.includes(b.k)) { d = RUMBO[b.k]; anda(b, d, 1); }
    else if (b.k === 'A') anda(b, d, 1);
    else if (b.k === 'J') anda(b, d, 2);
    else if (b.k === 'I' || b.k === 'D') { d = (d + (b.k === 'D' ? 1 : 3)) % 4; apunta(b, 'gira'); }
    else if (b.k === 'rep') for (let i = 0; i < b.n; i++) { gasta(); haz(b.c); }
    else if (b.k === 'U') while (!meta()) { gasta(); haz(b.c); }
    else if (b.k === 'si') { const si = pasa(b.q); apunta(b, 'mira', { si }); haz(si ? b.c : b.e); }
    else if (b.k === 'M') haz(p.f);
  } };
  try { haz(p.m); } catch (e) { if (e !== ALTO) throw e; return { ok: false, por: ALTO.por, b: ALTO.b, ev, faltan: faltan.size }; }
  const por = !ev.length ? 'vacio' : !meta() ? 'lejos' : faltan.size ? 'pilas' : 'bien';
  return { ok: por === 'bien', por, ev, faltan: faltan.size, paso: ev.some(e => e.y * M.w + e.x === M.fin) };
}
// ¿Supera todos los mapas del nivel?
export const supera = (p, mapas) => mapas.every(m => ejecuta(p, m).ok);

// El camino más corto: cuántas órdenes sueltas hacen falta, o -1 si no se puede. giros: con avanza y gira en vez de flechas; salto: si puede saltar
export function camino(texto, giros = false, salto = giros) {
  const M = mapa(texto); if (M.fin < 0) return -1;
  const lleno = (1 << M.pilas.length) - 1, vistos = new Set(), id = s => `${s.x},${s.y},${giros ? s.d : 0},${s.m}`;
  let cola = [{ x: M.x, y: M.y, d: M.d, m: 0 }]; vistos.add(id(cola[0]));
  for (let n = 0; cola.length; n++) {
    const otra = [];
    for (const s of cola) {
      if (s.m === lleno && s.y * M.w + s.x === M.fin) return n;
      const va = (d, k) => { const x = s.x + DX[d] * k, y = s.y + DY[d] * k; if (!libre(M, x, y)) return null; const i = M.pilas.indexOf(y * M.w + x); return { x, y, d, m: i < 0 ? s.m : s.m | 1 << i }; };
      for (const t of giros ? [va(s.d, 1), salto && va(s.d, 2), { ...s, d: (s.d + 1) % 4 }, { ...s, d: (s.d + 3) % 4 }] : [0, 1, 2, 3].map(d => va(d, 1))) if (t && !vistos.has(id(t))) { vistos.add(id(t)); otra.push(t); }
    }
    cola = otra;
  }
  return -1;
}

// El mismo programa escrito en Python, para que vean cómo es de verdad
const PY = { N: 'arriba()', S: 'abajo()', E: 'derecha()', O: 'izquierda()', A: 'avanza()', I: 'gira_izquierda()', D: 'gira_derecha()', J: 'salta()', M: 'mi_orden()' };
const PYQ = { r: 'hay_obstaculo()', a: 'baldosa_azul()', n: 'baldosa_naranja()' };
export function python(p) {
  const bloque = (l, s) => l.length ? l.flatMap(b => linea(b, s)) : [s + 'pass'];
  const linea = (b, s) => b.k === 'rep' ? [`${s}for i in range(${b.n}):`, ...bloque(b.c, s + '    ')] : b.k === 'U' ? [`${s}while not en_la_bandera():`, ...bloque(b.c, s + '    ')]
    : b.k !== 'si' ? [s + PY[b.k]] : b.c.length ? [`${s}if ${PYQ[b.q]}:`, ...bloque(b.c, s + '    '), ...(b.e.length ? [s + 'else:', ...bloque(b.e, s + '    ')] : [])] : [`${s}if not ${PYQ[b.q]}:`, ...bloque(b.e, s + '    ')];
  return [...(p.f.length ? ['def mi_orden():', ...bloque(p.f, '    '), ''] : []), ...p.m.flatMap(b => linea(b, ''))].join('\n');
}
