// La mesa de cuentas (v4.66): un sitio para no llevarlo todo en la cabeza. En «Bolsas» se ponen los números en carros de cien, bolsas de diez y
// sueltas, como en los cuentos: se abren, se juntan de diez en diez, se apartan y se reparten. En «Apuntar» se escribe con el dedo.
// Nunca dice cuántas hay ni qué cuenta se hace: eso lo cuenta el niño. No puntúa ni gasta la primera oportunidad.
// Arriba, la lógica, sin pantalla (se prueba con node); abajo, el panel.
import { S as sueltas, bolsa, carro } from './cuentos/escena.js';
import { icon } from './art.js';
import { decir } from './speech.js';
import { avisa, conVoz, JUSTO } from './voz.js';
import { sfx } from './audio.js';

export const TIPOS = ['c', 'd', 'u'], TOPE = { c: 20, d: 30, u: 40 }, PLATOS = 6;
const NOMBRE = { c: ['Carros', 'Carro de 100'], d: ['Bolsas', 'Bolsa de 10'], u: ['Sueltas', 'Suelta'] };
// Todo lo que dice la mesa. Se graba desde aquí (tools/voces/textos.mjs)
export const TEXTOS = {
  vacia: 'Toca un número para ponerlo en la mesa.', nada: 'Toca el signo más para poner piezas.', bolsas: 'Toca una bolsa para abrirla. Arrastra las piezas para moverlas.', carros: 'Toca un carro para abrirlo. Arrastra las piezas para moverlas.',
  sueltas: 'Toca una suelta para ponerla aparte.', diez: 'Ya tienes 10 sueltas. Caben en una bolsa.', diezB: 'Ya tienes 10 bolsas. Caben en un carro.', llena: 'Ahí no caben más. Junta antes 10 en una bolsa.', apunta: 'Escribe con el dedo lo que no quieras olvidar.',
};

// Los números de la pregunta que se pueden poner con bolsas, o null si no es para bolsas (decimales, fracciones, horas o más de 999)
export function numerosDe(q) {
  const t = `${q.prompt || ''} ${q.lee || ''}`.replace(/<[^>]*>/g, ' ');
  if (/\d[.,:/]\d|[%°½¼¾]/.test(t)) return null;
  const l = (t.match(/\d+(?:[\u00a0\u202f]\d{3}(?!\d))*(?!\d|\.?[ºª])/g) || []).map(s => +s.replace(/\D/g, '')).filter(Boolean);
  return l.some(n => n > 999) ? null : l.length > 4 ? [] : l;
}
const zona = () => ({ c: [], d: [], u: [] }); // cada pieza es su color: 0 o 1
// z[0] es la mesa; las demás, los platos de «aparte». cols: columnas que se ven siempre
export const mesaNueva = (nums = []) => ({ z: [zona(), zona()], cols: nums.some(n => n > 99) ? 3 : 2, tono: 0, abierta: false, antes: [] }); // abierta: acaba de abrir, y no hay que decirle que lo vuelva a juntar
const guarda = B => { B.antes.push(JSON.stringify([B.z, B.tono, B.abierta])); if (B.antes.length > 60) B.antes.shift(); };
const cabe = (Z, k, n) => Z[k].length + n <= TOPE[k];
export const valor = B => B.z.reduce((s, Z) => s + Z.c.length * 100 + Z.d.length * 10 + Z.u.length, 0);
export function pon(B, n) {
  const x = { c: Math.floor(n / 100), d: Math.floor(n / 10) % 10, u: n % 10 }, Z = B.z[0]; if (!TIPOS.every(k => cabe(Z, k, x[k]))) return false;
  guarda(B); TIPOS.forEach(k => { for (let i = 0; i < x[k]; i++) Z[k].push(B.tono); }); B.tono = 1 - B.tono; B.abierta = false; return true;
}
export function suma(B, k) { if (!cabe(B.z[0], k, 1)) return false; guarda(B); B.z[0][k].push(0); return true; }
// Un carro son diez bolsas y una bolsa, diez sueltas
export function abre(B, z, k, i) {
  const Z = B.z[z], menor = TIPOS[TIPOS.indexOf(k) + 1]; if (!menor || i >= Z[k].length || !cabe(Z, menor, 10)) return false;
  guarda(B); const [t] = Z[k].splice(i, 1); Z[menor].push(...Array(10).fill(t)); B.abierta = true; return true;
}
export const puedeJuntar = (B, z, k) => k !== 'c' && B.z[z][k].length >= 10 && cabe(B.z[z], TIPOS[TIPOS.indexOf(k) - 1], 1);
export function junta(B, z, k) { if (!puedeJuntar(B, z, k)) return false; guarda(B); const l = B.z[z][k].splice(0, 10); B.z[z][TIPOS[TIPOS.indexOf(k) - 1]].push(l[0]); return true; }
export function mueve(B, z, k, i, a) { if (z === a || !B.z[a] || i >= B.z[z][k].length || !cabe(B.z[a], k, 1)) return false; guarda(B); B.z[a][k].push(B.z[z][k].splice(i, 1)[0]); return true; }
// Al tocar una suelta de la mesa va al plato que menos tiene: así se reparte de una en una
export const platoQueToca = B => { const n = B.z.slice(1).map(Z => Z.u.length); return 1 + n.indexOf(Math.min(...n)); };
export function platos(B, mas) {
  if (mas) { if (B.z.length > PLATOS) return false; guarda(B); B.z.push(zona()); return true; }
  const Z = B.z.at(-1); if (B.z.length < 3 || !TIPOS.every(k => cabe(B.z[0], k, Z[k].length))) return false;
  guarda(B); B.z.pop(); TIPOS.forEach(k => B.z[0][k].push(...Z[k])); return true;
}
export function deshaz(B) { if (!B.antes.length) return false; [B.z, B.tono, B.abierta] = JSON.parse(B.antes.pop()); return true; }
export function vacia(B) { if (!valor(B)) return false; guarda(B); B.z = B.z.map(zona); B.tono = 0; B.abierta = false; return true; }
export function consejo(B, nums) {
  const Z = B.z[0]; if (!valor(B)) return nums.length ? 'vacia' : 'nada';
  if (B.abierta && Z.u.length) return 'sueltas';
  return Z.u.length >= 10 ? 'diez' : Z.d.length >= 10 ? 'diezB' : Z.d.length ? 'bolsas' : Z.c.length ? 'carros' : 'sueltas';
}

// ---- La hoja: trazos en puntos de pantalla; si no caben (al girar el móvil), se ven más pequeños ----
export const escalaDe = (T, w, h) => { let x = 1, y = 1; T.forEach(t => t.p.forEach(p => { x = Math.max(x, p[0] + 6); y = Math.max(y, p[1] + 6); })); return Math.min(1, w / x, h / y); };
const lejos = ([x, y], [a, b], [c, d]) => { const l = (c - a) ** 2 + (d - b) ** 2, t = l ? Math.max(0, Math.min(1, ((x - a) * (c - a) + (y - b) * (d - b)) / l)) : 0; return Math.hypot(x - a - t * (c - a), y - b - t * (d - b)); };
export const borraTrazos = (T, p, r = 14) => T.filter(t => !t.p.some((q, i) => lejos(p, t.p[Math.max(0, i - 1)], q) <= r));

// ---------- Pantalla ----------
const marco = (v, x) => `<svg viewBox="${v}" aria-hidden="true">${x}</svg>`;
const DIBUJO = { u: t => marco('-1 -1 20 20', sueltas(1, 0, 0, { otra: t })), d: t => marco('1 -1 54 38', bolsa(0, 0, t ? { c: '#ffab70' } : {})), c: () => marco('-2 -2 74 62', carro(0, 0)) };
const CLASE = ['tinta', 'rojo', 'azul'], COLOR = ['negro', 'rojo', 'azul'];

// La última mesa abierta: si se cierra, se pausa o se vuelve a la misma pregunta, sigue como estaba
let ultima = { k: null }, prefiere = null;
const deLaPregunta = (q, nums) => { const k = `${q.prompt}|${q.lee || ''}|${q.correct}`; if (ultima.k !== k) ultima = { k, B: mesaNueva(nums || []), T: [], hechos: [] }; return ultima; };
export const botonMesa = `<button id="mesa-b" class="ver-ejemplo mesa-b" aria-expanded="false">${icon('pencil')} Mesa de cuentas</button>`;

// el: la pantalla de la pregunta; texto: lo que se pregunta, para tenerlo a la vista en el móvil. soloHoja: en la prueba de nivel, sin bolsas
export function mesaActiva(el, q, { curso = 4, texto = '', soloHoja = false, alAbrir = () => {} } = {}) {
  const b = el.querySelector('#mesa-b'); if (!b) return;
  b.onclick = () => { const m = el.querySelector('.mesa'); if (m) return m.cierra(); alAbrir(); abreMesa(el, b, q, { curso, texto, soloHoja }); };
}
function abreMesa(el, boton, q, { curso, texto, soloHoja }) {
  const n = soloHoja ? null : numerosDe(q), nums = n && (n.length || curso <= 3) ? n : null, M = deLaPregunta(q, nums), { B } = M;
  const m = document.createElement('section'); m.className = 'mesa'; m.setAttribute('role', 'dialog'); m.setAttribute('aria-label', 'Mesa de cuentas'); m.tabIndex = -1;
  let hoja = !nums || (prefiere ?? curso > 3), lapiz = 0, nuevas = null, aviso = '', limpia = null;
  m.innerHTML = `<header class="me-cab">${nums ? `<div class="me-tabs" role="group" aria-label="Qué usar"><button data-h="0">${marco('1 -1 54 38', bolsa(0, 0))} Bolsas</button><button data-h="1">${icon('pencil')} Apuntar</button></div>` : '<h3>Apuntar</h3>'}<button class="me-x" aria-label="Volver a la pregunta">✕</button></header><div class="me-preg">${q.lee ? `<p>${q.lee}</p>` : ''}<b>${texto}</b></div><div class="me-cuerpo"></div>`;
  const cuerpo = m.querySelector('.me-cuerpo'), $ = s => m.querySelector(s);
  m.cierra = () => { if (limpia) limpia(); decir([]); m.remove(); document.removeEventListener('keydown', tecla); boton.setAttribute('aria-expanded', 'false'); if (boton.isConnected) boton.focus({ preventScroll: true }); };
  const tecla = e => { if (!m.isConnected) return document.removeEventListener('keydown', tecla); if (e.key === 'Escape' && !document.querySelector('.ex-capa')) m.cierra(); };
  $('.me-x').onclick = () => m.cierra(); document.addEventListener('keydown', tecla);
  m.querySelectorAll('[data-h]').forEach(x => { x.onclick = () => { hoja = prefiere = x.dataset.h === '1'; pinta(); dilo(); }; });
  const consejoHtml = k => `<p class="me-di" aria-live="polite">${conVoz() ? `<button class="me-oir" aria-label="Escuchar">${icon('speaker')}</button>` : ''}<span>${TEXTOS[k]}</span></p>`;
  const cual = () => hoja ? 'apunta' : aviso || consejo(B, nums), dilo = () => avisa([TEXTOS[cual()]], JUSTO);
  const oye = () => { const o = $('.me-oir'); if (o) o.onclick = () => decir([TEXTOS[cual()]]); };
  const pie = (atras, todo) => `<div class="me-pie"><button data-a="atras" class="ghost"${atras ? '' : ' disabled'}>Deshacer</button><button data-a="vacia" class="ghost"${todo ? '' : ' disabled'}>Vaciar</button></div>`;
  function pinta() {
    if (limpia) { limpia(); limpia = null; }
    m.classList.toggle('con-hoja', hoja); m.querySelectorAll('[data-h]').forEach(x => x.setAttribute('aria-pressed', (x.dataset.h === '1') === hoja));
    if (hoja) pintaHoja(); else pintaBolsas(); oye();
  }

  // ---- Bolsas ----
  function pintaBolsas() {
    const foco = cuerpo.contains(document.activeElement) && document.activeElement.dataset.f, baja = [...cuerpo.querySelectorAll('.me-col')].map(x => x.scrollTop);
    const cols = TIPOS.filter((k, i) => i >= 3 - B.cols || B.z.some(Z => Z[k].length)), varios = B.z.length > 2;
    const pieza = (z, k, t, i) => { const nueva = nuevas && nuevas.z === z && nuevas.k === k && i >= B.z[z][k].length - nuevas.n; return `<button class="pz pz-${k}${nueva ? ' sale' : ''}"${nueva ? ` style="--d:${(i - B.z[z][k].length + nuevas.n) * .04}s"` : ''} data-p="${z},${k},${i}" data-f="p${z}${k}${i}" aria-label="${NOMBRE[k][1]}${z ? `, ${varios ? `plato ${z}` : 'aparte'}` : ''}">${DIBUJO[k](t)}</button>`; };
    const lleno = (z, k) => puedeJuntar(B, z, k) ? `<button class="me-junta${B.abierta ? ' floja' : ''}" data-j="${z},${k}" data-f="j${z}${k}">${k === 'u' ? 'Llenar una bolsa' : 'Llenar un carro'}</button>` : '';
    cuerpo.innerHTML = `${consejoHtml(cual())}<div class="me-nums">${nums.map((x, i) => `<button data-n="${x}" data-f="n${i}" aria-label="Poner ${x}">+ ${x}</button>`).join('')}</div>
      <div class="me-mesa"><div class="me-cols col-${cols.length}" data-z="0">${cols.map(k => `<div class="me-col k-${k}" data-k="${k}"><h4>${NOMBRE[k][0]}<button data-s="${k}" data-f="s${k}" aria-label="Poner ${k === 'c' ? 'un carro' : k === 'd' ? 'una bolsa' : 'una suelta'}">+</button></h4><div class="me-pz">${B.z[0][k].map((t, i) => pieza(0, k, t, i)).join('')}</div>${lleno(0, k)}</div>`).join('')}</div>
      <div class="me-aparte"><h4>${varios ? 'Platos' : 'Aparte'}<span><button data-pl="0" data-f="pl0" aria-label="Quitar un plato"${varios ? '' : ' disabled'}>−</button><button data-pl="1" data-f="pl1" aria-label="Poner otro plato"${B.z.length > PLATOS ? ' disabled' : ''}>+</button></span></h4><div class="me-platos pla-${B.z.length - 1}">${B.z.slice(1).map((Z, i) => `<div class="me-plato" data-z="${i + 1}">${TIPOS.map(k => Z[k].length ? `<div class="me-pz">${Z[k].map((t, j) => pieza(i + 1, k, t, j)).join('')}</div>${lleno(i + 1, k)}` : '').join('')}</div>`).join('')}</div></div></div>${pie(B.antes.length, valor(B))}`;
    nuevas = null; cuerpo.querySelectorAll('.me-col').forEach((x, i) => { x.scrollTop = baja[i] || 0; });
    if (foco) (cuerpo.querySelector(`[data-f="${foco}"]:not(:disabled)`) || m).focus({ preventScroll: true });
    const cada = (s, f) => cuerpo.querySelectorAll(s).forEach(x => { x.onclick = () => haz(f(x)); });
    cada('[data-n]', x => pon(B, +x.dataset.n)); cada('[data-s]', x => suma(B, x.dataset.s)); cada('[data-j]', x => { const [z, k] = x.dataset.j.split(','); return junta(B, +z, k); });
    cada('[data-pl]', x => platos(B, x.dataset.pl === '1')); cada('[data-a="atras"]', () => deshaz(B)); cada('[data-a="vacia"]', () => vacia(B));
    cuerpo.querySelectorAll('.pz').forEach(x => arrastra(x));
  }
  // Tras cada cambio: si no cabía, se dice; si aparece algo nuevo que hacer, también
  function haz(ok, sale) { const antes = cual(); aviso = ok ? '' : 'llena'; nuevas = ok && sale ? sale : null; sfx('click'); pinta(); const k = cual(); if (k !== antes && ['sueltas', 'diez', 'diezB', 'llena'].includes(k)) dilo(); }
  const abrir = (z, k, i) => haz(abre(B, z, k, i), { z, k: TIPOS[TIPOS.indexOf(k) + 1], n: 10 });
  const toca = (z, k, i) => k !== 'u' ? abrir(z, k, i) : haz(mueve(B, z, k, i, z ? 0 : platoQueToca(B)));
  function arrastra(x) {
    const [z0, k, i0] = x.dataset.p.split(','), z = +z0, i = +i0; let ini = null, sombra = null, movido = false;
    const encima = e => { const o = document.elementFromPoint(e.clientX, e.clientY); return o && m.contains(o) ? { zona: o.closest('[data-z]'), col: o.closest('[data-k]') } : {}; };
    const marca = o => cuerpo.querySelectorAll('.sobre').forEach(y => { if (y !== o) y.classList.remove('sobre'); });
    const fin = () => { if (sombra) sombra.remove(); sombra = ini = null; x.classList.remove('va'); marca(); };
    x.onpointerdown = e => { if (e.button) return; ini = [e.clientX, e.clientY]; movido = false; x.setPointerCapture(e.pointerId); };
    x.onpointermove = e => {
      if (!ini || (!sombra && Math.hypot(e.clientX - ini[0], e.clientY - ini[1]) < 8)) return;
      if (!sombra) { movido = true; sombra = document.createElement('div'); sombra.className = 'pz-va'; sombra.style.width = x.offsetWidth + 'px'; sombra.innerHTML = x.innerHTML; m.append(sombra); x.classList.add('va'); }
      sombra.style.left = e.clientX + 'px'; sombra.style.top = e.clientY + 'px';
      const { zona: o } = encima(e); marca(o); if (o && +o.dataset.z !== z) o.classList.add('sobre');
    };
    x.onpointerup = e => {
      if (!sombra) { ini = null; return; }
      const { zona: o, col } = encima(e); fin(); if (!o) return;
      const a = +o.dataset.z; if (a !== z) return haz(mueve(B, z, k, i, a));
      // En la misma mesa: llevar una bolsa a las sueltas la abre, y llevar sueltas a las bolsas junta diez
      const d = col ? TIPOS.indexOf(col.dataset.k) - TIPOS.indexOf(k) : 0;
      if (d > 0) abrir(z, k, i); else if (d < 0 && puedeJuntar(B, z, k)) haz(junta(B, z, k));
    };
    x.onpointercancel = fin;
    x.onclick = () => { if (movido) { movido = false; return; } toca(z, k, i); };
    x.onkeydown = e => { const a = { ArrowDown: z + 1, ArrowUp: z - 1 }[e.key]; if (a === undefined) return; e.preventDefault(); if (B.z[a]) haz(mueve(B, z, k, i, a)); }; // con teclado
  }

  // ---- Apuntar ----
  function pintaHoja() {
    cuerpo.innerHTML = `${consejoHtml('apunta')}<div class="me-lapices" role="group" aria-label="Con qué escribir">${COLOR.map((c, i) => `<button data-l="${i}" class="l-${CLASE[i]}" aria-label="Lápiz ${c}"></button>`).join('')}<button data-l="goma">Goma</button></div><div class="me-hoja"><canvas aria-label="Hoja para escribir con el dedo"></canvas></div>${pie(0, 0)}`;
    const cv = $('canvas'), g = cv.getContext('2d'), css = getComputedStyle(document.documentElement), tintas = CLASE.map(c => css.getPropertyValue('--' + c).trim() || '#1d1440'); let esc = 1, id = null, trazo = null, quita = false;
    const [atras, todo] = ['atras', 'vacia'].map(a => $(`[data-a="${a}"]`));
    const linea = t => { g.strokeStyle = g.fillStyle = tintas[t.c]; g.lineWidth = 4; g.lineCap = g.lineJoin = 'round'; g.beginPath(); if (t.p.length < 2) { g.arc(...t.p[0], 2.5, 0, 7); g.fill(); return; } t.p.forEach((p, i) => i ? g.lineTo(...p) : g.moveTo(...p)); g.stroke(); };
    const dibuja = () => { const d = devicePixelRatio || 1; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, cv.width, cv.height); g.setTransform(d * esc, 0, 0, d * esc, 0, 0); M.T.forEach(linea); atras.disabled = !M.hechos.length; todo.disabled = !M.T.length; };
    const mide = () => { const { width: w, height: h } = cv.parentElement.getBoundingClientRect(), d = devicePixelRatio || 1; if (!w || !h) return; cv.width = Math.round(w * d); cv.height = Math.round(h * d); esc = escalaDe(M.T, w, h); dibuja(); };
    const punto = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) / esc, (e.clientY - r.top) / esc].map(v => Math.round(v * 10) / 10); };
    const recuerda = () => { M.hechos.push(M.T); if (M.hechos.length > 60) M.hechos.shift(); };
    const goma = e => { const T = borraTrazos(M.T, punto(e)); if (T.length === M.T.length) return; if (!quita) { recuerda(); quita = true; } M.T = T; dibuja(); };
    cv.onpointerdown = e => { if (id !== null || e.button) return; e.preventDefault(); id = e.pointerId; cv.setPointerCapture(id); if (lapiz === 'goma') return goma(e); recuerda(); trazo = { c: lapiz, p: [punto(e)] }; M.T = [...M.T, trazo]; dibuja(); };
    cv.onpointermove = e => { if (e.pointerId !== id) return; if (!trazo) return goma(e); (e.getCoalescedEvents?.() || [e]).forEach(x => trazo.p.push(punto(x))); dibuja(); };
    cv.onpointerup = cv.onpointercancel = e => { if (e.pointerId === id) { id = trazo = null; quita = false; } };
    const elige = () => m.querySelectorAll('[data-l]').forEach(x => x.setAttribute('aria-pressed', x.dataset.l === String(lapiz)));
    m.querySelectorAll('[data-l]').forEach(x => { x.onclick = () => { lapiz = x.dataset.l === 'goma' ? 'goma' : +x.dataset.l; elige(); }; }); elige();
    atras.onclick = () => { if (M.hechos.length) { M.T = M.hechos.pop(); dibuja(); } }; todo.onclick = () => { recuerda(); M.T = []; dibuja(); };
    const o = new ResizeObserver(mide); o.observe(cv.parentElement); limpia = () => o.disconnect(); mide();
  }
  el.querySelector('.lesson').append(m); boton.setAttribute('aria-expanded', 'true'); pinta(); m.focus({ preventScroll: true }); dilo();
}
