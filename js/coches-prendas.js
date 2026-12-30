// El garaje de los coches (v4.62), sin DOM: qué hay, qué cuesta y cuántas monedas quedan. Todo cambia solo el aspecto:
// ninguna compra hace correr más. Cada cosa tiene su precio a la vista y no hay sorpresas al azar. Mismas funciones que moto-prendas.js
import { COLORES as DE_MOTO } from './moto-prendas.js';
export const COLORES = [...DE_MOTO, { id: 'amarillo', n: 'Amarillo', precio: 80, c: '#ffc62e', d: '#d99a10', a: '#e63946', p: '#2f6fe4', q: '#1f4fa8' }];
export const MODELOS = [
  { id: 'kart', n: 'Bólido', precio: 0 },
  { id: 'buggy', n: 'Buggy', precio: 200 },
  { id: 'clasico', n: 'Clásico', precio: 300 },
  { id: 'tiburon', n: 'Tiburón', precio: 450 },
  { id: 'cohete', n: 'Cohete', precio: 700 },
];
export const CASCOS = [
  { id: 'carrera', n: 'De carreras', precio: 0 },
  { id: 'estrella', n: 'Estrella', precio: 80 },
  { id: 'gato', n: 'Gato', precio: 120 },
  { id: 'cresta', n: 'Cresta', precio: 120 },
  { id: 'dino', n: 'Dinosaurio', precio: 160 },
  { id: 'unicornio', n: 'Unicornio', precio: 200 },
  { id: 'corona', n: 'Corona', precio: 300 },
];
// Color de las llamas del turbo
export const FUEGOS = [
  { id: 'fuego', n: 'Fuego', precio: 0, l: ['#ff5964', '#ff9f1c', '#fff3b0'] },
  { id: 'hielo', n: 'Hielo', precio: 100, l: ['#2f8fe4', '#5fd6ff', '#ffffff'] },
  { id: 'verde', n: 'Rayo verde', precio: 100, l: ['#1f9d4a', '#5ff08a', '#f2ffd0'] },
  { id: 'rosa', n: 'Algodón', precio: 150, l: ['#d64a92', '#ff8fc7', '#ffe6f4'] },
  { id: 'arco', n: 'Arcoíris', precio: 400, l: ['#ff5964', '#ffd23f', '#4ee06b', '#3fa7ff', '#b67bff'] },
];
export const TIENDAS = { modelo: MODELOS, color: COLORES, casco: CASCOS, fuego: FUEGOS };
export const PREMIO = [50, 35, 25, 10, 5], POR_MEDALLA = 25, POR_TRUCO = 3; // monedas por el puesto, por cada medalla nueva y por cada truco bien hecho
const DE_SERIE = { modelo: 'kart', color: 'rojo', casco: 'carrera', fuego: 'fuego' };
const clave = (t, id) => t + ':' + id, cosa = k => { const [t, id] = String(k).split(':'); return (Object.hasOwn(TIENDAS, t) ? TIENDAS[t] : []).find(x => x.id === id); };

// Lo guardado: max (circuito abierto), med (medallas de cada uno), tpo (mejor tiempo de cada uno, en décimas), gan (monedas ganadas), tiene (compras), esc (ya aprendió a llevarlo) y puesto (lo que lleva)
export function lee(g) {
  const obj = x => x && typeof x === 'object' && !Array.isArray(x) ? x : {}; g = obj(g); const pu = obj(g.puesto);
  const o = { max: Math.max(1, Math.min(12, g.max | 0)), med: { ...obj(g.med) }, tpo: { ...obj(g.tpo) }, gan: Math.max(0, Math.floor(+g.gan) || 0), esc: g.esc ? 1 : 0, tiene: [...new Set(Array.isArray(g.tiene) ? g.tiene : [])].filter(cosa), puesto: { ...DE_SERIE } };
  for (const t of Object.keys(TIENDAS)) if (esSuya(o, t, pu[t])) o.puesto[t] = pu[t];
  return o;
}
export const esSuya = (g, t, id) => { const x = cosa(clave(t, id)); return !!x && (!x.precio || g.tiene.includes(clave(t, id))); };
export const saldo = g => Math.max(0, g.gan + POR_MEDALLA * Object.values(g.med).reduce((s, n) => s + Math.max(0, Math.min(3, n | 0)), 0) - g.tiene.reduce((s, k) => s + cosa(k).precio, 0));
export function compra(g, t, id) {
  const x = cosa(clave(t, id)); if (!x || esSuya(g, t, id) || saldo(g) < x.precio) return false;
  g.tiene.push(clave(t, id)); g.puesto[t] = id; return true;
}
export const pon = (g, t, id) => esSuya(g, t, id) && !!(g.puesto[t] = id);
// Todo lo que necesita el dibujo. piloto: la cara de un rival (sin él, casco)
export const aspecto = p => { const c = COLORES.find(x => x.id === p.color) || COLORES[0], f = FUEGOS.find(x => x.id === p.fuego) || FUEGOS[0]; return { c: c.c, d: c.d, a: c.a, p: c.p, color: c.id, modelo: p.modelo || 'kart', casco: p.casco || 'carrera', piloto: p.piloto || '', fuego: f.l }; };
