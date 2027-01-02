// El garaje de la moto (v4.40), sin DOM: qué hay, qué cuesta y cuántas monedas quedan. Las motos, los colores
// y los cascos cambian solo el aspecto; las mejoras (v4.80) sí se notan al correr. Cada cosa tiene su precio a la vista y no hay sorpresas al azar.
// c: chapa y traje; d: su tono oscuro; a: detalles; p: pantalón; q: su tono oscuro
import { leePistas } from './moto-pistas.js';
import { MAX_MEJORA } from './moto.js';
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
  { id: 'cross', n: 'Cross', precio: 0 },
  { id: 'retro', n: 'Clásica', precio: 200 },
  { id: 'tiburon', n: 'Tiburón', precio: 350 },
  { id: 'dragon', n: 'Dragón', precio: 500 },
  { id: 'cohete', n: 'Cohete', precio: 700 },
];
// El tamaño de las ruedas (v4.86): cambia cómo va la moto, sin que una sea mejor que otra (TAMANOS, en moto.js)
export const RUEDAS = [
  { id: 'nor', n: 'Normales', precio: 0, que: 'Van bien para todo' },
  { id: 'peq', n: 'Pequeñas', precio: 90, que: 'Arrancan antes y giran más en el aire, pero corren menos y botan en los baches' },
  { id: 'gra', n: 'Grandes', precio: 90, que: 'Corren más y se tragan los baches, pero tardan en arrancar y giran menos' },
];
export const TIENDAS = { modelo: MODELOS, color: COLORES, casco: CASCOS, rueda: RUEDAS };
// Mejoras: tres niveles cada una, y siempre en orden. Lo que hacen está en moto.js. En la lista de compras van como mejora:motor1, mejora:motor2…
export const MEJORAS = [
  { id: 'motor', n: 'Motor', que: 'Corre más y empuja más, pero pesa: cuesta frenar' },
  { id: 'turbo', n: 'Turbo', que: 'Sales con más turbo y dura más' },
  { id: 'ruedas', n: 'Tacos', que: 'Agarran en barro, hielo y baches' },
  { id: 'muelles', n: 'Amortiguadores', que: 'Perdonan al caer, pero la moto va más blanda' },
  { id: 'iman', n: 'Imán', que: 'Atrae las monedas' },
];
export const CUESTA = [60, 140, 280];
export const PREMIO = [40, 25, 15, 5], POR_MEDALLA = 20; // monedas por el puesto al llegar y por cada medalla nueva
const DE_SERIE = { modelo: 'cross', color: 'rojo', casco: 'carrera', rueda: 'nor', dorsal: '7' };
const clave = (t, id) => t + ':' + id, cosa = k => { const [t, id] = String(k).split(':'); if (t === 'mejora') { const m = MEJORAS.find(x => x.id === String(id).slice(0, -1)), v = +String(id).at(-1); return m && v >= 1 && v <= MAX_MEJORA ? { id, precio: CUESTA[v - 1] } : undefined; } return (Object.hasOwn(TIENDAS, t) ? TIENDAS[t] : []).find(x => x.id === id); };

// Lo guardado: max (pantalla), med (medallas por pantalla), gan (monedas ganadas corriendo), tiene (compras), tru (trucos hechos), liga (puntos, moto-liga.js), vic (copas ganadas en línea), esc (ya pasó por la escuela) puesto (lo que lleva) y pistas (las que ha hecho).
// El saldo no se guarda: se calcula, y así al unir dos dispositivos no se pierde ni se inventa nada.
export function lee(g) {
  g = g && typeof g === 'object' && !Array.isArray(g) ? g : {};
  const obj = x => x && typeof x === 'object' && !Array.isArray(x) ? x : {}, med = obj(g.med), pu = obj(g.puesto);
  const o = { max: Math.max(1, Math.min(999, g.max | 0)), med, gan: Math.max(0, Math.floor(+g.gan) || 0), tru: Math.max(0, Math.floor(+g.tru) || 0), liga: Math.max(0, Math.min(9999, Math.floor(+g.liga) || 0)), vic: Math.max(0, Math.floor(+g.vic) || 0), esc: g.esc ? 1 : 0, tiene: [...new Set(Array.isArray(g.tiene) ? g.tiene : [])].filter(cosa), cascos: leeCascos(g.cascos), gas: Math.max(0, Math.floor(+g.gas) || 0), puesto: { ...DE_SERIE }, pistas: leePistas(g.pistas) };
  for (const t of Object.keys(TIENDAS)) if (esSuya(o, t, pu[t])) o.puesto[t] = pu[t];
  if (pu.casco === 'propio' && Object.hasOwn(o.cascos, String(pu.cid)) && !o.cascos[pu.cid].fue) Object.assign(o.puesto, { casco: 'propio', cid: pu.cid, dis: limpiaDis(o.cascos[pu.cid]) }); // uno diseñado (moto-cascos.js)
  if (/^\d{1,2}$/.test(pu.dorsal)) o.puesto.dorsal = String(pu.dorsal);
  return o;
}
export const esSuya = (g, t, id) => { const x = cosa(clave(t, id)); return !!x && (!x.precio && !x.de || g.tiene.includes(clave(t, id))); };
export const saldo = g => Math.max(0, g.gan + POR_MEDALLA * Object.values(g.med).reduce((s, n) => s + Math.max(0, Math.min(3, n | 0)), 0) - g.tiene.reduce((s, k) => s + cosa(k).precio, 0) - (g.gas || 0));
export function compra(g, t, id) {
  const x = cosa(clave(t, id)); if (!x || x.de || esSuya(g, t, id) || saldo(g) < x.precio) return false;
  g.tiene.push(clave(t, id)); g.puesto[t] = id; return true;
}
export const pon = (g, t, id) => esSuya(g, t, id) && !!(g.puesto[t] = id);
// Todo lo que necesita el dibujo
export const aspecto = p => ({ ...(COLORES.find(x => x.id === p.color) || COLORES[0]), casco: p.casco, modelo: p.modelo, dorsal: p.dorsal, rueda: p.rueda || 'nor', dis: p.casco === 'propio' ? p.dis || null : null, mej: p.mej || null });

// Nivel que tiene de una mejora, los de todas (para newMoto), lo que cuesta el siguiente y comprarlo
export const nivelMejora = (g, id) => { let v = 0; while (v < MAX_MEJORA && g.tiene.includes(`mejora:${id}${v + 1}`)) v++; return v; };
export const mejoras = g => Object.fromEntries(MEJORAS.map(m => [m.id, nivelMejora(g, m.id)]));
// La moto tal y como la tiene: las mejoras y las ruedas (para newMoto), y el aspecto con ellas a la vista
export const montada = g => ({ ...mejoras(g), tam: g.puesto.rueda });
export const vestida = g => aspecto({ ...g.puesto, mej: mejoras(g) });
export const cuestaMejora = (g, id) => CUESTA[nivelMejora(g, id)] || 0;
export const puedeMejorar = g => MEJORAS.some(m => { const c = cuestaMejora(g, m.id); return c && saldo(g) >= c; });
export function compraMejora(g, id) { const c = MEJORAS.some(m => m.id === id) && cuestaMejora(g, id); if (!c || saldo(g) < c) return false; g.tiene.push(`mejora:${id}${nivelMejora(g, id) + 1}`); return true; }
// El casco de un jefe, la primera vez que se le gana: devuelve si es nuevo
export function ganaCasco(g, jefe) { const k = clave('casco', jefe.casco); if (g.tiene.includes(k)) return false; g.tiene.push(k); return true; }
