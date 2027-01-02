// El garaje de la moto (v4.40), sin DOM: qué hay, qué cuesta y cuántas monedas quedan. Los colores, los cascos y las piezas
// cambian solo el aspecto; las mejoras (v4.80), el tamaño de las ruedas (v4.86) y cada modelo de moto (v4.87) sí se notan al correr. Cada cosa tiene su precio a la vista y no hay sorpresas al azar.
// c: chapa y traje; d: su tono oscuro; a: detalles; p: pantalón; q: su tono oscuro
import { leePistas } from './moto-pistas.js';
import { MAX_MEJORA, MEJORADO, HUECOS } from './moto.js';
import { leeCascos, limpiaDis } from './moto-cascos.js';
import { JEFES } from './moto-jefes.js';
export const COLORES = [
  { id: 'rojo', n: 'Rojo', precio: 0, c: '#e63946', d: '#b52a36', a: '#ffc93c', p: '#2f6fe4', q: '#1f4fa8' },
  { id: 'azul', n: 'Azul', precio: 60, c: '#2f6fe4', d: '#1f4fa8', a: '#ffc93c', p: '#e8edf3', q: '#c3ccd8' },
  { id: 'verde', n: 'Verde', precio: 60, c: '#2fa84f', d: '#1f7d38', a: '#ffe066', p: '#26202f', q: '#17131f' },
  { id: 'naranja', n: 'Naranja', precio: 60, c: '#ff7b1c', d: '#c9560a', a: '#fff3b0', p: '#26202f', q: '#17131f' },
  { id: 'morado', n: 'Morado', precio: 80, c: '#8b45d6', d: '#6a2fab', a: '#5cf0d0', p: '#3b2466', q: '#2a1850' },
  { id: 'rosa', n: 'Rosa', precio: 80, c: '#ff6fb5', d: '#d64a92', a: '#fff3b0', p: '#8b45d6', q: '#6a2fab' },
  { id: 'hielo', n: 'Hielo', precio: 100, c: '#38c6e8', d: '#1f98b8', a: '#ffd23f', p: '#ffffff', q: '#d6e4ee' },
  { id: 'oro', n: 'Negro y oro', precio: 150, c: '#2f2a3a', d: '#1b1724', a: '#ffc62e', p: '#2f2a3a', q: '#1b1724' },
];
export const CASCOS = [
  { id: 'carrera', n: 'De carreras', precio: 0 },
  { id: 'estrella', n: 'Estrella', precio: 80 },
  { id: 'gato', n: 'Gato', precio: 120 },
  { id: 'cresta', n: 'Cresta', precio: 120 },
  { id: 'dino', n: 'Dinosaurio', precio: 160 },
  { id: 'unicornio', n: 'Unicornio', precio: 200 },
  { id: 'corona', n: 'Corona', precio: 300 },
  // Los cascos de los jefes (v4.81) no se venden: se ganan llegando antes que ellos (moto-jefes.js)
  ...JEFES.map(j => ({ id: j.casco, n: j.corto, precio: 0, de: j.a })),
];
export const MODELOS = [
  { id: 'cross', n: 'Cross', precio: 0, que: 'Va bien en todo, sin ser la mejor en nada' },
  { id: 'retro', n: 'Clásica', precio: 200, que: 'Arranca antes y perdona al caer, pero corre menos' },
  { id: 'tiburon', n: 'Tiburón', precio: 350, que: 'Agarra en hielo, barro y charcos, pero corre menos' },
  { id: 'dragon', n: 'Dragón', precio: 500, que: 'El turbo le dura el doble, pero resbala más' },
  { id: 'cohete', n: 'Cohete', precio: 700, que: 'La que más corre, pero resbala y gira poco' },
  { id: 'canguro', n: 'Canguro', precio: 900, que: 'La que más salta, y es muy ligera, pero corre menos' },
  { id: 'bufalo', n: 'Búfalo', precio: 1200, que: 'Aguanta baches y barro, pero pesa, y se hunde en la arena' },
];
// El tamaño de las ruedas (v4.86): cambia cómo va la moto, sin que una sea mejor que otra (TAMANOS, en moto.js)
export const RUEDAS = [
  { id: 'nor', n: 'Normales', precio: 0, que: 'Van bien para todo' },
  { id: 'peq', n: 'Pequeñas', precio: 90, que: 'Ligeras: arrancan, agarran y giran mejor, pero corren menos y botan en los baches' },
  { id: 'gra', n: 'Grandes', precio: 90, que: 'Corren más y se tragan los baches, pero pesan, resbalan y gastan más turbo' },
];
// Las piezas (v4.87) son para que cada moto sea única: no cambian cómo corre. estela: lo que echa con el turbo; atras y frente: lo que lleva puesto
export const ESTELAS = [
  { id: 'fuego', n: 'Fuego', precio: 0 }, { id: 'barro', n: 'Barro', precio: 120 }, { id: 'burbujas', n: 'Burbujas', precio: 150 }, { id: 'estrellas', n: 'Estrellas', precio: 220 },
  { id: 'confeti', n: 'Confeti', precio: 260 }, { id: 'rayos', n: 'Rayos', precio: 380 }, { id: 'arcoiris', n: 'Arcoíris', precio: 550 },
];
export const ATRAS = [
  { id: 'nada', n: 'Nada', precio: 0 }, { id: 'bandera', n: 'Bandera', precio: 120 }, { id: 'aleron', n: 'Alerón', precio: 180 }, { id: 'globos', n: 'Globos', precio: 240 },
  { id: 'cola', n: 'Cola de zorro', precio: 300 }, { id: 'alas', n: 'Alas', precio: 450 },
];
export const FRENTES = [
  { id: 'nada', n: 'Nada', precio: 0 }, { id: 'faros', n: 'Faros', precio: 120 }, { id: 'ojos', n: 'Ojos', precio: 160 }, { id: 'dientes', n: 'Dientes', precio: 200 },
  { id: 'cristal', n: 'Parabrisas', precio: 240 }, { id: 'cuernos', n: 'Cuernos', precio: 320 },
];
export const LLANTAS = [
  { id: 'radios', n: 'Radios', precio: 0 }, { id: 'disco', n: 'Disco', precio: 100 }, { id: 'estrella', n: 'Estrella', precio: 180 }, { id: 'flor', n: 'Flor', precio: 180 }, { id: 'neon', n: 'Neón', precio: 400 },
];
export const PIEZAS = { estela: ESTELAS, atras: ATRAS, frente: FRENTES, llanta: LLANTAS };
export const TIENDAS = { modelo: MODELOS, color: COLORES, casco: CASCOS, rueda: RUEDAS, ...PIEZAS };
// Mejoras: tres niveles cada una, y siempre en orden. Lo que hacen está en moto.js. En la lista de compras van como mejora:motor1, mejora:motor2…
export const MEJORAS = [
  { id: 'motor', n: 'Motor', que: 'Corre y empuja más, pero pesa: frena peor y resbala' },
  { id: 'turbo', n: 'Turbo', que: 'Más turbo y dura más, pero arranca más despacio' },
  { id: 'ruedas', n: 'Tacos', que: 'Agarran en barro, hielo y charcos, pero corre menos' },
  { id: 'muelles', n: 'Amortiguadores', que: 'Perdonan al caer, pero la moto va más blanda' },
  { id: 'iman', n: 'Imán', que: 'Atrae las monedas, pero corre menos' },
];
export const CUESTA = [60, 140, 280];
export const PREMIO = [40, 25, 15, 5], POR_MEDALLA = 20; // monedas por el puesto al llegar y por cada medalla nueva
const DE_SERIE = { modelo: 'cross', color: 'rojo', casco: 'carrera', rueda: 'nor', estela: 'fuego', atras: 'nada', frente: 'nada', llanta: 'radios', dorsal: '7' };
const DE_CADA = ['color', 'rueda', ...Object.keys(PIEZAS)]; // lo que guarda cada moto por su cuenta, además de sus mejoras puestas. El casco y el dorsal son del piloto
const clave = (t, id) => t + ':' + id, cosa = k => { const [t, id] = String(k).split(':'); if (t === 'mejora') { const m = MEJORAS.find(x => x.id === String(id).slice(0, -1)), v = +String(id).at(-1); return m && v >= 1 && v <= MAX_MEJORA ? { id, precio: CUESTA[v - 1] } : undefined; } return (Object.hasOwn(TIENDAS, t) ? TIENDAS[t] : []).find(x => x.id === id); };

// Lo guardado: max (pantalla), med (medallas por pantalla), gan (monedas ganadas corriendo), tiene (compras), tru (trucos hechos), liga (puntos, moto-liga.js), vic (copas ganadas en línea), esc (ya pasó por la escuela) puesto (lo que lleva; puesto.mej, las mejoras puestas), motos (cómo dejó montada cada una de las demás) y pistas (las que ha hecho).
// El saldo no se guarda: se calcula, y así al unir dos dispositivos no se pierde ni se inventa nada.
export function lee(g) {
  g = g && typeof g === 'object' && !Array.isArray(g) ? g : {};
  const obj = x => x && typeof x === 'object' && !Array.isArray(x) ? x : {}, med = obj(g.med), pu = obj(g.puesto);
  const o = { max: Math.max(1, Math.min(999, g.max | 0)), med, gan: Math.max(0, Math.floor(+g.gan) || 0), tru: Math.max(0, Math.floor(+g.tru) || 0), liga: Math.max(0, Math.min(9999, Math.floor(+g.liga) || 0)), vic: Math.max(0, Math.floor(+g.vic) || 0), esc: g.esc ? 1 : 0, tiene: [...new Set(Array.isArray(g.tiene) ? g.tiene : [])].filter(cosa), cascos: leeCascos(g.cascos), gas: Math.max(0, Math.floor(+g.gas) || 0), puesto: { ...DE_SERIE }, motos: {}, pistas: leePistas(g.pistas) };
  for (const t of Object.keys(TIENDAS)) if (esSuya(o, t, pu[t])) o.puesto[t] = pu[t];
  if (pu.casco === 'propio' && Object.hasOwn(o.cascos, String(pu.cid)) && !o.cascos[pu.cid].fue) Object.assign(o.puesto, { casco: 'propio', cid: pu.cid, dis: limpiaDis(o.cascos[pu.cid]) }); // uno diseñado (moto-cascos.js)
  if (/^\d{1,2}$/.test(pu.dorsal)) o.puesto.dorsal = String(pu.dorsal);
  o.puesto.mej = pu.mej ? caben(o, pu.mej) : reparte(o, o.puesto.modelo); // hasta la v4.86 iban puestas todas
  const mo = obj(g.motos); for (const m of MODELOS) if (m.id !== o.puesto.modelo && Object.hasOwn(mo, m.id) && esSuya(o, 'modelo', m.id)) { const c = obj(mo[m.id]); o.motos[m.id] = { ...Object.fromEntries(DE_CADA.map(t => [t, esSuya(o, t, c[t]) ? c[t] : DE_SERIE[t]])), mej: caben(o, obj(c.mej)) }; }
  return o;
}
export const esSuya = (g, t, id) => { const x = cosa(clave(t, id)); return !!x && (!x.precio && !x.de || g.tiene.includes(clave(t, id))); };
export const saldo = g => Math.max(0, g.gan + POR_MEDALLA * Object.values(g.med).reduce((s, n) => s + Math.max(0, Math.min(3, n | 0)), 0) - g.tiene.reduce((s, k) => s + cosa(k).precio, 0) - (g.gas || 0));
export function compra(g, t, id) {
  const x = cosa(clave(t, id)); if (!x || x.de || esSuya(g, t, id) || saldo(g) < x.precio) return false;
  g.tiene.push(clave(t, id)); return pon(g, t, id);
}
// Cada moto se queda como la dejas: al cambiar de una a otra se guarda una y se saca la otra
export const deMoto = (g, id) => id === g.puesto.modelo ? Object.fromEntries([...DE_CADA, 'mej'].map(t => [t, g.puesto[t]])) : g.motos[id] || { ...Object.fromEntries(DE_CADA.map(t => [t, DE_SERIE[t]])), color: g.puesto.color, mej: reparte(g, id) };
export function pon(g, t, id) {
  if (!esSuya(g, t, id)) return false;
  if (t === 'modelo' && id !== g.puesto.modelo) { const c = deMoto(g, id); g.motos[g.puesto.modelo] = deMoto(g, g.puesto.modelo); delete g.motos[id]; Object.assign(g.puesto, c, { modelo: id }); }
  else g.puesto[t] = id;
  return true;
}
// Todo lo que necesita el dibujo
export const aspecto = p => ({ ...(COLORES.find(x => x.id === p.color) || COLORES[0]), casco: p.casco, modelo: p.modelo, dorsal: p.dorsal, rueda: p.rueda || 'nor', estela: p.estela || 'fuego', atras: p.atras || 'nada', frente: p.frente || 'nada', llanta: p.llanta || 'radios', dis: p.casco === 'propio' ? p.dis || null : null, mej: p.mej || null });

// Las mejoras compradas son de todas las motos, pero en cada una solo caben HUECOS niveles (v4.87): hay que elegir, y así cada moto sale distinta.
// caben: lo que se puede llevar de lo que se pide; reparte: cómo sale montada una moto nueva, con lo suyo primero
const LO_SUYO = { cross: 'motor', retro: 'muelles', tiburon: 'ruedas', dragon: 'turbo', cohete: 'motor', canguro: 'muelles', bufalo: 'ruedas' };
const caben = (g, mej) => { let q = HUECOS; return Object.fromEntries(Object.keys(MEJORADO).map(k => { const v = Math.max(0, Math.min(q, nivelMejora(g, k), Math.floor(+mej?.[k]) || 0)); q -= v; return [k, v]; })); };
function reparte(g, id) { const o = { ...MEJORADO }, l = [LO_SUYO[id], ...Object.keys(MEJORADO)]; for (let v = 1; v <= MAX_MEJORA; v++) for (const k of l) if (o[k] < v && nivelMejora(g, k) >= v && usados(o) < HUECOS) o[k] = v; return o; }
export const usados = mej => Object.values(mej || {}).reduce((s, v) => s + v, 0);
// Pone (+1) o quita (-1) un nivel de una mejora ya comprada
export function monta(g, id, d) { const m = g.puesto.mej, v = m[id] + d; if (!Object.hasOwn(MEJORADO, id) || v < 0 || v > nivelMejora(g, id) || d > 0 && usados(m) >= HUECOS) return false; g.puesto.mej = { ...m, [id]: v }; return true; }
// Nivel comprado de una mejora, las que lleva puestas (para newMoto), lo que cuesta el siguiente y comprarlo (se pone sola si cabe)
export const nivelMejora = (g, id) => { let v = 0; while (v < MAX_MEJORA && g.tiene.includes(`mejora:${id}${v + 1}`)) v++; return v; };
export const mejoras = g => ({ ...g.puesto.mej });
// La moto tal y como la tiene: las mejoras, las ruedas y el modelo (para newMoto), y el aspecto con ellas a la vista
export const montada = g => ({ ...mejoras(g), tam: g.puesto.rueda, modelo: g.puesto.modelo });
export const vestida = g => aspecto(g.puesto);
export const cuestaMejora = (g, id) => CUESTA[nivelMejora(g, id)] || 0;
export const puedeMejorar = g => MEJORAS.some(m => { const c = cuestaMejora(g, m.id); return c && saldo(g) >= c; });
export function compraMejora(g, id) { const c = MEJORAS.some(m => m.id === id) && cuestaMejora(g, id); if (!c || saldo(g) < c) return false; g.tiene.push(`mejora:${id}${nivelMejora(g, id) + 1}`); monta(g, id, 1); return true; }
// El casco de un jefe, la primera vez que se le gana: devuelve si es nuevo
export function ganaCasco(g, jefe) { const k = clave('casco', jefe.casco); if (g.tiene.includes(k)) return false; g.tiene.push(k); return true; }
