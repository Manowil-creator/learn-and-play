// La carrera en 3D (v4.62): cámara, coches, chispas, humo, marcas de rueda y agua. Lo que hay en el mundo está en coches-mundo.js.
import { mundo, pendiente, suelo, nivelCarga, wrapPi, OBST, dObst } from './coches.js';
import { motor3d, Malla, M4, mezcla } from './coches-gl.js';
import { construye, mallaCoche, mallaRueda, ruedasDe, mallaCasco, malla, PIEZAS } from './coches-mundo.js';
const mod = (a, n) => ((a % n) + n) % n, CHISPA = ['#dff6ff', '#4fc3ff', '#ff9f1c', '#ff5ce0'];
const clave = p => [p.c, p.modelo, p.casco, p.piloto].join();

export function escena3d(cv) {
  let R = motor3d(cv); if (!R) return null;
  let W3 = null, de = 0, coches = new Map(), piezas = {}, cam = null, t = 0, humo = [], marcas = [], gira = new WeakMap(), sacude = 0, lineas = 0, viento = [], mar = null, fuera = false;
  const olvida = () => { W3 = null; de = 0; coches = new Map(); piezas = {}; mar = null; };
  const perdido = e => { e.preventDefault(); fuera = true; }, vuelve = () => { fuera = false; R = motor3d(cv); olvida(); }; cv.addEventListener('webglcontextlost', perdido); cv.addEventListener('webglcontextrestored', vuelve);
  const coche = p => { const k = clave(p); if (!coches.has(k)) coches.set(k, { m: R.sube(mallaCoche(p)), r: R.sube(mallaRueda(p.modelo, p)), s: ruedasDe(p.modelo) }); return coches.get(k); };
  const pieza = k => piezas[k] || (piezas[k] = R.sube(malla(PIEZAS[k])));
  function carga(T) { if (de === T.n && W3) return; if (W3) { W3.trozos.forEach(q => R.borra(q.b)); R.borra(W3.f); } R.borra(mar); mar = null; const w = construye(T); W3 = { ...w, trozos: w.trozos.map(q => ({ ...q, b: R.sube(q.m), m: null })), f: R.sube(w.fondo) };
    if (w.mar) { const M = new Malla(); M.borde = false; for (let i = -12; i < 12; i++) for (let j = -12; j < 12; j++) { const a = w.cx + i * 60, b = w.cz + j * 60, c = (i + j) % 2 ? w.aire.mar : mezcla(w.aire.mar, '#ffffff', .07); M.cara([[a, -1.5, b + 60], [a + 60, -1.5, b + 60], [a + 60, -1.5, b], [a, -1.5, b]], c, 1); } mar = R.sube(M); }
    de = T.n; cam = null; marcas = []; humo = []; }
  // Matriz del coche: sigue la pista, se inclina en las curvas, levanta el morro en las rampas y hace los trucos en el aire
  function matriz(T, c, extra = 0) {
    const m = mundo(T, c.s, c.d), g = c.truco ? c.truco * c.truco * (3 - 2 * c.truco) * Math.PI * 2 : 0, q = (c.trucos + c.hechos + (T.n || 0)) % 3, su = s => suelo(T, s, c.d) ?? 0;
    const morro = Math.atan(pendiente(T, c.s)) + (c.aire ? Math.max(-.35, Math.min(.4, c.vy * .028)) : Math.atan((su(c.s + 1.2) - su(c.s - 1.2)) / 2.4 * (Math.abs(su(c.s + 1.2) - su(c.s - 1.2)) < 1.6 ? 1 : 0)));
    const lado = c.aire ? 0 : -(c.st * .05 + c.der * .1) + (c.vib > 0 ? Math.sin(c.vib * 60) * c.vib * .35 : 0), h = m.h + c.psi + c.yaw + extra + (q === 0 ? g : 0), k = c.squash;
    const pos = [m.x, m.y + c.y + .02, m.z], base = M4.por(M4.mueve(...pos), M4.rumbo(h));
    return { pos, h, m, M: M4.por(M4.por(M4.por(base, M4.mueve(0, g ? .7 : 0, 0)), M4.por(M4.rotZ(morro + (q === 2 ? g : 0)), M4.rotX(lado + (q === 1 ? g : 0)))), M4.por(M4.mueve(0, g ? -.7 : 0, 0), M4.escala(1 + k * .1, 1 - k * .22, 1 + k * .1))) };
  }
  const echa = (x, y, z, vx, vy, vz, r, c, v, o = {}) => { if (humo.length < 420) humo.push({ x, y, z, vx, vy, vz, r, c, v, t: 0, a: 1, g: 0, cre: 0, forma: 1, ...o }); };
  const az = (a = 1) => (Math.random() - .5) * 2 * a;
  return {
    get perdida() { return fuera; }, get R() { return R; },
    reset() { cam = null; humo = []; marcas = []; sacude = 0; },
    // Efectos de golpe: agua, choque, aterrizaje, confeti
    suceso(e, T, c) {
      const m = mundo(T, c.s, c.d), y = m.y + c.y;
      if (e === 'foso') { const l = T.mundo.foso === 'canon' ? ['#d98f4a', '#f0c078'] : ['#ffffff', '#8fe0ff', '#c9f3ff']; for (let i = 0; i < 46; i++) { const a = Math.random() * 6.28, v = 2 + Math.random() * 6; echa(m.x + Math.cos(a), y + .4, m.z + Math.sin(a), Math.cos(a) * v, 7 + Math.random() * 11, Math.sin(a) * v, .25 + Math.random() * .4, l[i % l.length], 1.1, { g: 24 }); } }
      else if (e === 'charco') { const H = m.h + c.psi; for (let i = 0; i < 34; i++) { const l = i % 2 ? 1 : -1, v = 3 + Math.random() * 6; echa(m.x - Math.sin(H) * l, y + .2, m.z + Math.cos(H) * l, -Math.sin(H) * l * v + Math.cos(H) * c.v * .55, 3 + Math.random() * 7, Math.cos(H) * l * v + Math.sin(H) * c.v * .55, .14 + Math.random() * .24, i % 3 ? '#bfe9ff' : '#ffffff', .7, { g: 22, a: .9 }); } }
      else if (e === 'bache') for (let i = 0; i < 14; i++) echa(m.x + az(.9), y + .2, m.z + az(.9), az(5), 3 + Math.random() * 5, az(5), .1 + Math.random() * .12, i % 2 ? '#5d5a72' : '#b9b4c8', .5, { g: 24 });
      else if (e.startsWith('choque') || e === 'valla' || e === 'toque') { const n = e === 'toque' ? 5 : 16; for (let i = 0; i < n; i++) echa(m.x + az(), y + .7, m.z + az(), az(8), 3 + Math.random() * 7, az(8), .16 + Math.random() * .16, i % 2 ? '#ffd23f' : '#ffffff', .6, { g: 22 }); }
      else if (e.startsWith('roce')) for (let i = 0; i < 8; i++) echa(m.x + az(), y + .5, m.z + az(), az(6), 4 + Math.random() * 4, az(6), .14, '#ff9f1c', .5, { g: 22 });
      else if (e === 'toma') for (let i = 0; i < 12; i++) { const a = i / 12 * 6.28; echa(m.x + Math.cos(a), y + .25, m.z + Math.sin(a), Math.cos(a) * 6, .8, Math.sin(a) * 6, .4, W3?.aire.arcen[0] || '#fff', .5, { a: .7, cre: 1.6 }); }
      else if (e.startsWith('mini') || e.startsWith('trucos') || e === 'acelera') for (let i = 0; i < 14; i++) { const a = Math.random() * 6.28; echa(m.x, y + .6, m.z, Math.cos(a) * 9, 2 + Math.random() * 3, Math.sin(a) * 9, .2, e === 'mini-3' ? CHISPA[3] : e === 'mini-1' ? CHISPA[1] : CHISPA[2], .45, { luz: 1 }); }
    },
    sacude(v) { sacude = Math.max(sacude, v); },
    // C: la carrera; pieles: cómo es cada coche, el jugador el primero; modo: 'carrera', 'portada' o 'meta'
    draw(C, pieles, dt, { modo = 'carrera', efectos = true, calma = false } = {}) {
      if (fuera || !cv.width) return; const { T, yo } = C; carga(T); t += dt; const w = cv.width, h = cv.height, alto = h > w, lista = [yo, ...C.rivales.map(r => r.c)], A = W3.aire;
      const Q = lista.map(c => matriz(T, c)), Y = Q[0];
      // ---- Cámara: detrás del coche, algo más lejos y más abierta con el turbo ----
      const rapido = (yo.empuje > 0 || yo.turboOn) && !yo.agua, base = Y.m.h + yo.psi * .55 + yo.yaw * .22, gy = Y.m.y + Math.max(0, yo.y) * .62;
      const ve = Math.min(1.4, yo.v / T.vel), tira = dt ? Math.max(-14, Math.min(22, (yo.v - (cam?.v ?? yo.v)) / dt)) : 0;
      if (!cam) cam = { a: base, y: gy, f: 0, v: yo.v, l: 0, r: 0 }; if (dt) cam.v = yo.v; const suave = k => 1 - Math.exp(-k * dt); cam.a += wrapPi(base - cam.a) * suave(7.5); cam.y += (gy - cam.y) * suave(yo.aire ? 9 : 12); cam.f += ((rapido ? 1 : 0) - cam.f) * suave(5); cam.l += ((calma ? 0 : tira * .075) - cam.l) * suave(3.2); cam.r += (ve - cam.r) * suave(4); sacude = Math.max(0, sacude - dt);
      let a = cam.a, rap = calma ? .5 : cam.r, lejos = (alto ? 8.8 : 6.5) + cam.l + (calma ? 0 : cam.f * .5), sube = (alto ? 5 : 3.05) - rap * .35, fov = (alto ? 1.2 : .94) + rap * rap * .2 + (calma ? 0 : cam.f * .16), ade = alto ? 10 : 9.5; // cuanto más deprisa, más baja y más abierta
      if (modo === 'portada') { a = Y.m.h + Math.PI * .82 + Math.sin(t * .22) * .75; lejos = alto ? 12.5 : 8.6; sube = 2.9; ade = 0; } if (modo === 'meta') { a = Y.m.h + 2.5 + t * .12 % 6.28; lejos = 9; sube = 3; ade = 0; }
      const s = modo !== 'carrera' ? 0 : sacude * .5 + (calma ? 0 : (yo.vib > 0 ? .16 : 0) + (yo.aire ? 0 : Math.max(0, ve - .55) * .028 + cam.f * .025) + (yo.fuera && ve > .2 ? .06 : 0)), ojo = [Y.pos[0] - Math.cos(a) * lejos + az(s), cam.y + sube + az(s), Y.pos[2] - Math.sin(a) * lejos + az(s)], mira = [Y.pos[0] + Math.cos(a) * ade, cam.y + (ade ? 1.1 : 1.2), Y.pos[2] + Math.sin(a) * ade], q = Math.atan2(ojo[1] - mira[1], Math.hypot(ojo[0] - mira[0], ojo[2] - mira[2]));
      R.empieza(A, ojo, mira, fov, Math.tan(q) / Math.tan(fov / 2));
      if (W3.estrellas) { for (const e of W3.estrellas) R.chispa(ojo[0] + e[0], e[1], ojo[2] + e[2], e[3], '#fff6d8', .9); R.gl.disable(R.gl.DEPTH_TEST); R.vuelca(true); R.gl.enable(R.gl.DEPTH_TEST); }
      R.pinta(W3.f, undefined, { borde: 0, lejos: 1e5 }); if (mar) R.pinta(mar, undefined, { borde: 0, lejos: 620 });
      for (const z of W3.trozos) if (z.r > 130 || R.seVe(z.x, z.y, z.z, z.r)) R.pinta(z.b, undefined, { borde: z.plana ? 0 : 1 });
      // ---- Marcas de rueda y sombras, pegadas al suelo ----
      lista.forEach((c, i) => { let g = gira.get(c); if (!g) gira.set(c, g = { r: 0, u: null }); g.r -= c.v * dt * 2.2; const { pos, h: H } = Q[i], cc = Math.cos(H), ss = Math.sin(H), marca = (c.der || c.trompo) && !c.aire && !c.agua && dt;
        if (marca) { const p = [.84, -.84].map(z => [[-1.1, z - .17], [-1.1, z + .17]].map(([x, e]) => [pos[0] + cc * x - ss * e, pos[1] + .02, pos[2] + ss * x + cc * e])); if (g.u && Math.hypot(p[0][0][0] - g.u[0][0][0], p[0][0][2] - g.u[0][0][2]) < 4) p.forEach((n, k) => marcas.push({ q: [g.u[k][0], g.u[k][1], n[1], n[0]], t: 0 })); g.u = p; } else if (dt) g.u = null; });
      if (marcas.length > 260) marcas.splice(0, marcas.length - 260); for (const k of marcas) { k.t += dt; if (k.t < 5) R.plano(k.q, '#241d38', .42 * Math.min(1, (5 - k.t) / 2), 0); } while (marcas.length && marcas[0].t > 5) marcas.shift();
      lista.forEach((c, i) => { if (c.agua) return; const y0 = suelo(T, c.s, c.d); if (y0 === null) return; const { m, h: H } = Q[i], y = m.y + y0 + .05, k = 1 / (1 + Math.max(0, c.y - y0) * .16), X = 2.15 * k, Z = 1.35 * k, cc = Math.cos(H), ss = Math.sin(H), su = u => (suelo(T, c.s + u, c.d) ?? y0) - y0; R.plano([[-X, Z], [X, Z], [X, -Z], [-X, -Z]].map(([x, z]) => [m.x + cc * x - ss * z, y + (Math.abs(su(Math.sign(x) * 1.5)) < 1.4 ? su(Math.sign(x) * 1.5) : 0) * k, m.z + ss * x + cc * z]), '#120c2e', .5 * k, 1); });
      R.vuelca();
      // ---- Monedas y obstáculos ----
      const v = Math.floor(yo.s / T.L); if (modo !== 'meta') for (const o of T.monedas) { const e = mod(o.s - yo.s + T.L / 2, T.L) - T.L / 2; if (Math.abs(e) > 150 || yo.cogidas[o.id] === Math.floor((yo.s + e) / T.L + 1e-6) || yo.cogidas[o.id] === v && Math.abs(e) < 6) continue; const p = mundo(T, o.s, o.d); if (R.seVe(p.x, p.y + o.y, p.z, 1)) R.pinta(pieza('moneda'), M4.por(M4.mueve(p.x, p.y + o.y + .1 + Math.sin(t * 3 + o.id) * .1, p.z), M4.rumbo(t * 2.6 + o.id * .4))); }
      for (const o of T.obst) if (!(C.caidos[o.id] > C.t)) { const od = dObst(o, C.t), p = mundo(T, o.s, od); if (!R.seVe(p.x, p.y + 1, p.z, 3)) continue; let m = M4.por(M4.mueve(p.x, p.y, p.z), M4.rumbo(p.h + (OBST[o.tipo].leve || o.mov ? 0 : o.id % 2 * .3)));
        if (o.mov) { R.plano([[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([u, v]) => [p.x + u * o.r, p.y + .06, p.z + v * o.r]), '#1d1440', .32, 1); if (o.tipo === 'bola' || o.tipo === 'rodadora') m = M4.por(m, M4.por(M4.mueve(0, o.r + (o.tipo === 'rodadora' ? Math.abs(Math.sin(C.t * 5)) * .5 : 0), 0), M4.rotX(od / o.r))); else m = M4.por(m, M4.mueve(0, Math.abs(Math.sin(C.t * 9 + o.id)) * .14, 0)); }
        R.pinta(pieza(o.tipo), m); }
      R.vuelca();
      for (const b of C.vuelan) { const u = C.t - b.t, p = mundo(T, b.o.s, b.d), x = u * b.v * .75; R.pinta(pieza(b.o.tipo), M4.por(M4.por(M4.mueve(p.x + Math.cos(p.h) * x - Math.sin(p.h) * b.l * u * 7, p.y + Math.max(0, u * 11 - 13 * u * u), p.z + Math.sin(p.h) * x + Math.cos(p.h) * b.l * u * 7), M4.rumbo(u * 5)), M4.rotZ(-u * 7))); }
      // ---- Coches ----
      lista.forEach((c, i) => { if (c.agua) return; const { M, pos } = Q[i]; if (!R.seVe(pos[0], pos[1] + 1, pos[2], 3) || i && Math.hypot(pos[0] - ojo[0], pos[2] - ojo[2]) < 6) return; const K = coche(pieles[i]), g = gira.get(c), parpa = c.inv > .4 && !c.trompo && Math.floor(t * 9) % 2 ? .45 : 0;
        R.pinta(K.m, M, { borde: 1.5, destello: parpa }); K.s.sitios.forEach(([x, z], k) => R.pinta(K.r, M4.por(M, M4.por(M4.mueve(x, K.s.r, z), M4.por(M4.rumbo(k < 2 ? c.st * .4 - c.der * .35 : 0), M4.rotZ(g.r)))), { borde: 1.5, destello: parpa }));
        if (!dt || !efectos) return; const H = Q[i].h, cc = Math.cos(H), ss = Math.sin(H), en = (x, y, z) => [pos[0] + cc * x - ss * z, pos[1] + y, pos[2] + ss * x + cc * z], n = nivelCarga(c);
        if (c.der && !c.aire) for (const z of [.88, -.88]) { const p = en(-1.2, .15, z); if (Math.random() < .55) echa(...p, az(1.5) - cc * 2, .8 + Math.random(), az(1.5) - ss * 2, .32, T.mundo.id === 'nieve' ? '#ffffff' : '#e9e6f4', .55, { a: .5, cre: 2.4, forma: 2 }); for (let k = 0; k < (n ? 2 : 0); k++) echa(...p, az(3) - cc * 5, 2 + Math.random() * 4, az(3) - ss * 5, .1 + n * .035, CHISPA[n], .32, { luz: 1, g: 14 }); }
        if (c.fuera && c.v > 6 || c.zona === 'arena' || c.zona === 'charco') { const p = en(-1.3, .2, az(.9)); echa(...p, az(2) - cc * 3, 2 + Math.random() * 2, az(2) - ss * 3, .35, c.zona === 'charco' ? '#9fc4ff' : A.arcen[0], .6, { a: .85, cre: 1.8, g: 5 }); }
        const l = pieles[i].fuego || ['#ff5964', '#ff9f1c', '#fff3b0']; if (c.empuje > 0 || c.turboOn) for (const z of pieles[i].modelo === 'cohete' ? [0] : [.24, -.24]) for (let k = 0; k < l.length; k++) { const p = en(-1.6 - (l.length - 1 - k) * .3 - Math.random() * .3, pieles[i].modelo === 'cohete' ? .62 : .5, z); R.chispa(...p, .38 - (k / l.length) * .2 + Math.random() * .1, l[k], .85, 1); }
      });
      // Aire: rayas quietas en el mundo que pasan volando junto al coche
      if (dt && efectos && !calma && modo === 'carrera') { const fu = Math.max(0, ve - .6) * 1.5 + cam.f * .5, vx = Math.cos(cam.a), vz = Math.sin(cam.a); while (viento.length < 34) viento.push({ x: 0, z: 0, e: -99 });
        for (const q of viento) { q.e = (q.x - ojo[0]) * vx + (q.z - ojo[2]) * vz; if (q.e < 0 || q.e > 75) { const l = (Math.random() < .5 ? -1 : 1) * (3.5 + Math.random() * 13), e = q.e < -50 ? Math.random() * 70 : 45 + Math.random() * 28; q.x = ojo[0] + vx * e - vz * l; q.z = ojo[2] + vz * e + vx * l; q.y = Y.m.y + .5 + Math.random() * 6.5; continue; }
          const la = Math.max(.4, yo.v * .075), an = .022 + cam.f * .014, al = Math.min(.6, fu * .5) * Math.min(1, (75 - q.e) / 25); if (al > .02) R.plano([[-la, -an], [la, -an], [la, an], [-la, an]].map(([u, v]) => [q.x + vx * u, q.y + v, q.z + vz * u]), '#ffffff', al); } }
      // Polvo que levantan las ruedas al ir deprisa
      if (dt && efectos && !yo.aire && !yo.agua && ve > .7 && Math.random() < .5) { const l = Math.random() < .5 ? .9 : -.9, H = Q[0].h; echa(Y.pos[0] - Math.cos(H) * 1.5 - Math.sin(H) * l, Y.pos[1] + .12, Y.pos[2] - Math.sin(H) * 1.5 + Math.cos(H) * l, az(1.2), .6 + Math.random(), az(1.2), .18, A.arcen[0], .4, { a: .4, cre: 2.6, forma: 2 }); }
      for (let i = humo.length - 1; i >= 0; i--) { const p = humo[i]; p.t += dt; if (p.t > p.v) { humo.splice(i, 1); continue; } p.vy -= p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; if (!p.luz) R.chispa(p.x, p.y, p.z, p.r * (1 + p.cre * p.t / p.v), p.c, p.a * (1 - p.t / p.v), p.forma); }
      R.vuelca(); for (const p of humo) if (p.luz) R.chispa(p.x, p.y, p.z, p.r, p.c, 1 - p.t / p.v, 1); R.vuelca(true); lineas = calma ? 0 : Math.max(cam.f, Math.max(0, ve - .85) * 1.6);
    },
    // Posición en pantalla de un coche, para los carteles
    donde(C, c, y = 2.6) { const m = mundo(C.T, c.s, c.d); return R.enPantalla([m.x, m.y + Math.max(0, c.y) + y, m.z]); },
    punto(T, s, d, y) { const m = mundo(T, s, d); return R.enPantalla([m.x, m.y + y, m.z]); },
    get prisa() { return lineas; },
    cierra() { cv.removeEventListener('webglcontextlost', perdido); cv.removeEventListener('webglcontextrestored', vuelve); fuera = true; R.cierra(); },
  };
}

// Retratos para el garaje, el mapa y el podio: un solo lienzo 3D escondido que se copia donde haga falta
let foto = null;
const LUZ = { sol: [.5, .75, .43], luz: '#ffffff', sombra: '#a9acd6', niebla: '#ffffff', lejos: 1e5 };
export function retrato(cv, piel, solo = '', giro = .6) {
  const d = Math.min(2, devicePixelRatio || 1), w = Math.round(cv.clientWidth * d) || cv.width, h = Math.round(cv.clientHeight * d) || cv.height; if (!w || !h) return; if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
  if (!foto) { const l = document.createElement('canvas'), R = motor3d(l, { alfa: true }); if (!R) return; foto = { l, R, m: new Map() }; } const { l, R } = foto; if (R.perdido()) { foto = null; return; }
  if (l.width !== w || l.height !== h) { l.width = w; l.height = h; }
  const k = solo + clave(piel); if (!foto.m.has(k)) { if (foto.m.size > 60) { foto.m.forEach(q => { R.borra(q.m); R.borra(q.r); }); foto.m.clear(); } foto.m.set(k, solo ? { m: R.sube(mallaCasco(piel)) } : { m: R.sube(mallaCoche(piel)), r: R.sube(mallaRueda(piel.modelo, piel)), s: ruedasDe(piel.modelo) }); } const K = foto.m.get(k), asp = w / h, f = .5;
  if (solo) { const D = 2.5 / Math.min(1, asp); R.empieza(LUZ, [D * .86, .75, D * .5], [0, .47, 0], f, 0); R.pinta(K.m, M4.rumbo(giro - .6), { borde: 1.6 }); }
  else { const D = 8.4 / Math.min(1, asp / 1.25); R.empieza(LUZ, [D * .8, D * .36, D * .5], [0, .78, 0], f, 0); const M = M4.rumbo(giro - .6); R.pinta(K.m, M, { borde: 1.4 }); K.s.sitios.forEach(([x, z]) => R.pinta(K.r, M4.por(M, M4.mueve(x, K.s.r, z)), { borde: 1.4 })); }
  const c = cv.getContext('2d'); c.clearRect(0, 0, w, h); c.drawImage(l, 0, 0);
}
export const cierraRetratos = () => { if (foto) { foto.R.cierra(); foto = null; } };
