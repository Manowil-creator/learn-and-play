// «Mi tienda»: aprender a manejar dinero llevando un puesto. Aquí están las reglas, sin nada de pantalla (se prueban en tests/tienda.test.mjs); la pantalla está en tienda-juego.js.
// Todo el dinero va en céntimos. Cada día sale de la semilla y del número de día: salir y volver a entrar no lo cambia.

// c: lo que cuesta; v: lo que paga cualquiera; dura: si se guarda para otro día; mas / menos: el tiempo en que más y menos apetece; con: la mejora que lo abre
export const PRODUCTOS = [
  { id: 'limonada', n: 'limonada', nn: 'limonadas', g: 'f', i: 'limonada', c: 100, v: 200, mas: 'calor', menos: 'lluvia' },
  { id: 'manzana', n: 'manzana', nn: 'manzanas', g: 'f', i: 'apple', c: 100, v: 200, dura: true, mas: 'nublado' },
  { id: 'globo', n: 'globo', nn: 'globos', g: 'm', i: 'balloon', c: 100, v: 300, dura: true, mas: 'fiesta', con: 'globos' },
  { id: 'helado', n: 'helado', nn: 'helados', g: 'm', i: 'icecream', c: 200, v: 400, dura: true, mas: 'calor', menos: 'lluvia', con: 'nevera' },
  { id: 'pizza', n: 'pizza', nn: 'pizzas', g: 'f', i: 'pizza', c: 300, v: 500, mas: 'lluvia', con: 'horno' },
  { id: 'flor', n: 'flor', nn: 'flores', g: 'f', i: 'tulip', c: 300, v: 500, dura: true, mas: 'nublado', con: 'flores' },
  { id: 'tarta', n: 'tarta', nn: 'tartas', g: 'f', i: 'cake', c: 400, v: 700, mas: 'fiesta', con: 'pasteles' },
];
export const producto = id => PRODUCTOS.find(p => p.id === id);
export const MEJORAS = [
  { id: 'cartel', n: 'Un cartel', i: 'pencil', c: 800, t: 'Viene un cliente más cada día' },
  { id: 'globos', n: 'Globos', i: 'balloon', c: 1200, t: 'Podrás vender globos' },
  { id: 'sombrilla', n: 'Una sombrilla', i: 'beach', c: 1500, t: 'Con lluvia vienen los mismos clientes' },
  { id: 'nevera', n: 'Una nevera', i: 'snow', c: 2000, t: 'Podrás vender helados y la limonada no se estropea' },
  { id: 'luces', n: 'Luces', i: 'bulb', c: 2500, t: 'Viene un cliente más cada día' },
  { id: 'horno', n: 'Un horno', i: 'pizza', c: 3000, t: 'Podrás vender pizzas' },
  { id: 'flores', n: 'Flores', i: 'tulip', c: 3500, t: 'Podrás vender flores' },
  { id: 'musica', n: 'Música', i: 'music', c: 4000, t: 'Viene un cliente más cada día' },
  { id: 'pasteles', n: 'Pastelería', i: 'cake', c: 5000, t: 'Podrás vender tartas' },
  { id: 'local', n: 'Una tienda de verdad', i: 'home', c: 8000, t: 'Tu puesto se convierte en una tienda' },
];
const GENTE = ['cartel', 'luces', 'musica'];
export const CLIMA = {
  calor: { n: 'Hace calor', i: 'sun', t: 'Apetece algo fresquito.' }, nublado: { n: 'Está nublado', i: 'cloud', t: 'Un día normal.' },
  lluvia: { n: 'Llueve', i: 'rain', t: 'Vendrá menos gente.' }, fiesta: { n: 'Hay fiesta', i: 'party', t: 'Vendrá más gente.' },
};
export const CARAS = ['chico', 'chica', 'abuelo', 'grandma', 'farmer', 'police', 'doctor', 'teacher', 'pilot', 'singer', 'firefighter', 'cook'];
export const INICIO = 1000, RESCATE = 500, MAX_STOCK = 20, MAX_DIA = 9999, MAX_CAJA = 1e7;

// ---------- Dinero ----------
export const euros = n => { const a = Math.abs(n), e = a % 100 ? (a / 100).toFixed(2).replace('.', ',') : String(a / 100); return (n < 0 ? '−' : '') + e + ' €'; };
export const MONEDAS = [5000, 2000, 1000, 500, 200, 100, 50, 20, 10, 5];
export function reparte(n, piezas = MONEDAS) { const l = []; for (const m of piezas) while (n >= m) { l.push(m); n -= m; } return l; }

// ---------- Azar repetible ----------
function dado(n) { let a = (n * 2654435761) >>> 0; return () => { a = (a + 0x6d2b79f5) >>> 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

// ---------- Estado ----------
export const nueva = (dif = 1, semilla = 1 + Math.floor(Math.random() * 1e6)) => ({ s: semilla, dia: 1, dif, caja: INICIO, hucha: 0, meta: 'cartel', mej: [], stock: {}, precio: {}, deuda: 0, gente: 0, carta: 0, listo: false });
const ent = (v, min, max, si) => Number.isInteger(v) && v >= min && v <= max ? v : si, obj = v => v && typeof v === 'object' && !Array.isArray(v) ? v : {};
// Se valida: puede venir de un archivo importado. Si no hay partida, null
export function valida(raw) {
  const o = obj(raw); if (!ent(o.s, 1, 1e9, 0) || !ent(o.dia, 1, MAX_DIA, 0)) return null;
  const e = { s: o.s, dia: o.dia, dif: ent(o.dif, 1, 3, 1), caja: ent(o.caja, 0, MAX_CAJA, INICIO), hucha: ent(o.hucha, 0, MAX_CAJA, 0), mej: MEJORAS.map(m => m.id).filter(id => Array.isArray(o.mej) && o.mej.includes(id)), stock: {}, precio: {}, deuda: ent(o.deuda, 0, 10000, 0), gente: ent(o.gente, -5, 5, 0), carta: ent(o.carta, 0, MAX_DIA, 0), listo: o.listo === true };
  for (const p of PRODUCTOS) { const n = ent(obj(o.stock)[p.id], 1, MAX_STOCK, 0), v = ent(obj(o.precio)[p.id], 50, 5000, 0); if (n) e.stock[p.id] = n; if (v) e.precio[p.id] = v; }
  const l = metas(e); e.meta = l.some(m => m.id === o.meta) ? o.meta : l[0]?.id || '';
  return e;
}
export const vendibles = e => PRODUCTOS.filter(p => !p.con || e.mej.includes(p.con));
// Las tres mejoras entre las que puede elegir su meta
export const metas = e => { const l = MEJORAS.filter(m => !e.mej.includes(m.id)); return l.length > 1 ? l.filter(m => m.id !== 'local').slice(0, 3) : l; };
export const paso = e => e.dif === 3 ? 50 : 100;
export const precioDe = (e, p) => { const v = e.precio[p.id] || p.v; return Math.max(paso(e), Math.round(v / paso(e)) * paso(e)); };
export const dura = (e, p) => !!p.dura || (p.id === 'limonada' && e.mej.includes('nevera'));

// ---------- El día ----------
export function dia(e) {
  const r = dado(e.s * 31 + e.dia), t = r(), clima = e.dia === 1 ? 'calor' : t < .34 ? 'calor' : t < .64 ? 'nublado' : t < .84 ? 'lluvia' : 'fiesta';
  const n = Math.max(3, 5 + GENTE.filter(g => e.mej.includes(g)).length + (clima === 'fiesta' ? 2 : clima === 'lluvia' && !e.mej.includes('sombrilla') ? -2 : 0) + e.gente);
  const lista = vendibles(e), peso = p => p.mas === clima ? 3 : p.menos === clima ? .5 : 1.5, total = lista.reduce((s, p) => s + peso(p), 0);
  const elige = no => { let x = r() * (total - (no ? peso(no) : 0)); for (const p of lista) if (p !== no) { x -= peso(p); if (x <= 0) return p; } return lista.find(p => p !== no); };
  let antes = -1;
  const clientes = Array.from({ length: n }, () => {
    let cara; do cara = Math.floor(r() * CARAS.length); while (cara === antes); antes = cara;
    const p = elige(null), otro = elige(p), q = p.c < 300 && r() < .45 ? 2 : 1, ganas = Math.floor(r() * 3); // ganas: cuántos euros más de lo normal pagaría
    return { cara: CARAS[cara], p: p.id, otro: otro.id, q, ganas };
  });
  return { clima, n, clientes };
}
const tope = (p, clima, ganas) => p.v + ganas * Math.max(100, Math.round(p.v / 500) * 100) + (p.mas === clima ? 100 : 0);
// Qué hace un cliente: { ok, p, q, total } o { ok: false, por: 'caro' | 'nada', p }. Si no hay lo que quiere, mira otra cosa
export function pide(e, c, clima) {
  const mira = id => { const p = producto(id), hay = e.stock[id] || 0; if (!hay) return { ok: false, por: 'nada', p: id }; const precio = precioDe(e, p); if (precio > tope(p, clima, c.ganas)) return { ok: false, por: 'caro', p: id }; const q = Math.min(c.q, hay); return { ok: true, p: id, q, total: q * precio }; };
  const a = mira(c.p); if (a.ok || a.por === 'caro') return a;
  const b = mira(c.otro); return b.ok ? { ...b, cambia: c.p } : a;
}
// Cambia e: apunta una compra al almacén o una venta
export function compra(e, id, n) { const p = producto(id), k = Math.min(n, MAX_STOCK - (e.stock[id] || 0), Math.floor(e.caja / p.c)); if (k > 0) { e.stock[id] = (e.stock[id] || 0) + k; e.caja -= k * p.c; } return Math.max(0, k) * p.c; }
export function vende(e, v, propina = 0) { e.stock[v.p] -= v.q; if (!e.stock[v.p]) delete e.stock[v.p]; e.caja += v.total + propina; }
// Con qué paga: monedero para cobrar justo (nivel 1) o un billete y hay que dar el cambio
export function pago(e, total, n) {
  const r = dado(e.s * 17 + e.dia * 101 + n), billete = [500, 1000, 2000, 5000].find(b => b > total);
  if (e.dif > 1 && billete) return { tipo: 'cambio', da: billete, cambio: billete - total };
  const justo = reparte(total, [500, 200, 100, 50]), i = justo.findIndex(m => m === 200); if (i >= 0 && r() < .6) justo.splice(i, 1, 100, 100);
  return { tipo: 'cobra', monedas: [...justo, ...[200, 100, 500].slice(0, 1 + Math.floor(r() * 3))].sort((a, b) => b - a) };
}
// Cierra el día: tira lo que no dura, paga lo que debía y pasa al siguiente. Cambia e
export function cierra(e) {
  const tirado = {}; for (const p of PRODUCTOS) if (e.stock[p.id] && !dura(e, p)) { tirado[p.id] = e.stock[p.id]; delete e.stock[p.id]; }
  const debe = Math.min(e.deuda, e.caja); e.caja -= debe; e.deuda -= debe; e.gente = 0; e.dia = Math.min(MAX_DIA, e.dia + 1);
  return { tirado, debe };
}
export const valor = e => PRODUCTOS.reduce((s, p) => s + (e.stock[p.id] || 0) * p.c, 0);
// Nadie se queda sin poder jugar: si no hay para comprar, hace un recado. Si lo tiene en la hucha, que lo saque
export const necesitaRecado = e => e.caja + valor(e) < 300 && e.hucha < RESCATE;
export const necesitaHucha = e => e.caja + valor(e) < 300 && e.hucha >= RESCATE;
export function ahorra(e, n) { const k = n > 0 ? Math.min(n, e.caja) : -Math.min(-n, e.hucha); e.caja -= k; e.hucha += k; return k; }
export function mejora(e) { const m = MEJORAS.find(x => x.id === e.meta); if (!m || e.mej.includes(m.id) || e.hucha < m.c) return null; e.hucha -= m.c; e.mej.push(m.id); e.meta = metas(e)[0]?.id || ''; return m; }

// ---------- Cartas: decisiones con dinero ----------
// Cada opción: t: lo que dice el botón; caja, gente (mañana), deuda, stock: lo que cambia; r: qué pasa y por qué. Siempre hay una que no cuesta nada
export const CARTAS = [
  { id: 'rueda', i: 'car', t: 'Se ha roto una rueda del puesto.', ops: [{ t: 'Arreglarla', caja: -300, r: 'Rueda nueva. Era necesario: sin rueda no se puede trabajar bien.' }, { t: 'Dejarla así', gente: -2, r: 'Mañana llegarás tarde y tendrás menos clientes. Lo necesario conviene pagarlo primero.' }] },
  { id: 'gorra', i: 'gift', t: 'En el escaparate hay una gorra con luces. ¡Mola mucho!', ops: [{ t: 'Comprarla', caja: -600, r: 'Te queda genial. Es un capricho: está bien si después te llega para lo necesario.' }, { t: 'Hoy no', r: 'Si dentro de unos días aún la quieres, puedes ahorrar para ella.' }] },
  { id: 'folletos', i: 'letters', t: 'La imprenta te hace folletos para anunciar el puesto.', ops: [{ t: 'Hacer folletos', caja: -200, gente: 3, r: 'Mañana vendrán tres clientes más. Gastar para ganar más después se llama invertir.' }, { t: 'No, gracias', r: 'Guardas el dinero. Mañana vendrá la gente de siempre.' }] },
  { id: 'premio', i: 'mobile', t: 'Llega un mensaje: «¡Has ganado 500 €! Escribe la clave de tu hucha».', ops: [{ t: 'Escribir la clave', caja: -400, r: 'Era mentira y se han llevado dinero. Nadie regala dinero a cambio de una clave. Si te pasa, cuéntaselo a un adulto.' }, { t: 'Borrarlo y avisar en casa', r: '¡Muy bien! Era una trampa. Las claves no se dan a nadie.' }] },
  { id: 'pack', i: 'apple', t: 'Necesitas seis manzanas. En una tienda valen 1 € cada una. En otra, la bolsa de seis vale 5 €.', ops: [{ t: 'Una a una', caja: -600, stock: { manzana: 6 }, r: 'Te han costado 6 €. En bolsa eran las mismas por 5 €.' }, { t: 'La bolsa de seis', caja: -500, stock: { manzana: 6 }, r: 'Has comparado y te has ahorrado 1 €.' }, { t: 'No comprar', r: 'Si no las necesitas, no comprar también es ahorrar.' }] },
  { id: 'prestamo', i: 'handshake', t: 'Tu primo te presta 10 € hoy. Mañana tendrás que devolverle 12 €.', ops: [{ t: 'Aceptar', caja: 1000, deuda: 1200, r: 'Mañana devolverás 12 €. Esos 2 € de más se llaman intereses: es lo que cuesta pedir prestado.' }, { t: 'No hace falta', r: 'Si puedes esperar y ahorrar, no pagas intereses.' }] },
  { id: 'recado', i: 'backpack', t: 'La vecina te da 3 € si le ayudas a llevar la compra.', ops: [{ t: 'Ayudarla', caja: 300, r: 'Has ganado 3 € con tu trabajo.' }, { t: 'Hoy descanso', r: 'Descansar también hace falta.' }] },
  { id: 'cartera', i: 'question', t: 'Alguien se ha dejado la cartera en tu puesto.', ops: [{ t: 'Buscar a su dueño', gente: 1, r: 'Te da las gracias y se lo cuenta a todos. Mañana vendrá un cliente más.' }, { t: 'Quedártela', gente: -2, r: 'Vuelve a por ella y se la tienes que dar. La gente ya no se fía tanto. Ese dinero no era tuyo.' }] },
  { id: 'marca', i: 'limonada', t: 'Dos limonadas iguales. Una lleva un dibujo famoso y cuesta el doble.', ops: [{ t: 'Dos con el dibujo', caja: -400, stock: { limonada: 2 }, r: 'Saben igual, pero has pagado 2 € más por el dibujo.' }, { t: 'Dos normales', caja: -200, stock: { limonada: 2 }, r: 'Saben igual y te has ahorrado 2 €.' }, { t: 'Ninguna', r: 'Perfecto: no las necesitabas.' }] },
  { id: 'rebaja', i: 'shirt', t: '¡Rebajas! Una camiseta que costaba 14 € ahora cuesta 7 €. Tú ya tienes camisetas.', ops: [{ t: 'Comprarla', caja: -700, r: 'Parece que has ahorrado 7 €, pero en realidad has gastado 7 €.' }, { t: 'No la necesito', r: 'Una rebaja solo es buena si te hacía falta.' }] },
  { id: 'cofre', i: 'game', t: 'En un juego del móvil venden un cofre sorpresa por 4 €.', ops: [{ t: 'Abrirlo', caja: -400, r: 'Dentro había una pegatina. Los cofres están pensados para que quieras abrir otro.' }, { t: 'Seguir jugando gratis', r: 'Buena idea. Si no sabes qué compras, mejor no comprarlo.' }] },
  { id: 'luz', i: 'bulb', t: 'Toca pagar la luz del puesto: 2 €. Si esperas, mañana serán 3 €.', ops: [{ t: 'Pagar ahora', caja: -200, r: 'Pagado. Las facturas, mejor a tiempo.' }, { t: 'Pagar mañana', deuda: 300, r: 'Mañana pagarás 3 €: por retrasarte cuesta 1 € más.' }] },
  { id: 'amigo', i: 'heart', t: 'Un amigo se ha olvidado la merienda y no lleva dinero.', ops: [{ t: 'Invitarle', caja: -100, r: 'Te ha costado 1 € y os lo habéis pasado muy bien. El dinero también sirve para compartir.' }, { t: 'Hoy no puedo', r: 'A veces no se puede, y no pasa nada por decirlo.' }] },
];
// La carta de esta noche: una cada dos días, sin repetir hasta que salen todas
export function carta(e) { if (e.dia < 3 || e.dia % 2 === 0 || e.carta >= e.dia) return null; const n = (e.dia - 3) / 2, vuelta = Math.floor(n / CARTAS.length), orden = CARTAS.map((c, i) => [dado(e.s * 7 + vuelta * 13 + i)(), c]).sort((a, b) => a[0] - b[0]); return orden[n % CARTAS.length][1]; }
export const puede = (e, op) => !(op.caja < 0) || e.caja >= -op.caja;
export function aplica(e, op) {
  if (!puede(e, op)) return false;
  e.caja += op.caja || 0; e.gente = Math.max(-5, Math.min(5, e.gente + (op.gente || 0))); e.deuda += op.deuda || 0; e.carta = e.dia;
  for (const [id, n] of Object.entries(op.stock || {})) e.stock[id] = Math.min(MAX_STOCK, (e.stock[id] || 0) + n);
  return true;
}
