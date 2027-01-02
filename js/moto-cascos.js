// Los cascos que diseña cada piloto (v4.86), sin DOM: qué se les puede poner, lo que cuesta, la vitrina, y ganarlos o perderlos en una copa.
// g es lo guardado de la moto (moto-prendas.js): g.cascos = { id: { f, g, d, a, t, h (cuándo), de (a quién se lo ganó), fue (quién se lo llevó) } } y g.gas, lo gastado en ellos.
export const FONDOS = [['rojo', '#e63946'], ['naranja', '#ff7b1c'], ['amarillo', '#ffc93c'], ['verde', '#2fa84f'], ['menta', '#5cf0d0'], ['celeste', '#38c6e8'], ['azul', '#2f6fe4'], ['morado', '#8b45d6'], ['rosa', '#ff6fb5'], ['blanco', '#ffffff'], ['negro', '#2f2a3a']].map(([id, c]) => ({ id, c }));
export const DIBUJOS = [['', 'Nada', 0], ['estrella', 'Estrella', 30], ['rayo', 'Rayo', 30], ['corazon', 'Corazón', 30], ['flor', 'Flor', 30], ['huella', 'Huella', 40], ['llama', 'Llama', 50], ['calavera', 'Pirata', 50]].map(([id, n, precio]) => ({ id, n, precio }));
export const ADORNOS = [['', 'Nada', 0], ['orejas', 'Orejas', 50], ['cresta', 'Cresta', 50], ['cuernos', 'Cuernos', 70], ['antena', 'Antenas', 70], ['alas', 'Alas', 100], ['corona', 'Corona', 150]].map(([id, n, precio]) => ({ id, n, precio }));
export const BASE = 50, POR_TEXTO = 40, LETRAS = 8, MAX_CASCOS = 24;

const obj = x => x && typeof x === 'object' && !Array.isArray(x) ? x : {}, uno = (l, x) => l.some(q => q.id === x) ? x : l[0].id;
// El texto lo puede leer otro niño: letras y números, corto y sin insultos
const FEAS = /PUT[AO]|MIERD|CAC[AO]|CULO|JODE|COÑO|POLLA|PENE|TETA|IDIOT|IMBEC|TONT[AO]|GORD[AO]|FE[AO]$|CABRON|CABRIT|GILIP|MARIC|ZORRA|SUBN|RETRAS|ESTUPI|FUCK|SHIT|BITCH|SEX|PORN|NAZI|HITLER|KKK|NIGG|MUER[EA]|MATAR/;
export const malTexto = t => FEAS.test(String(t).toUpperCase().normalize('NFD').replace(/N\u0303/g, 'Ñ').replace(/[\u0300-\u036f]/g, '').replace(/0/g, 'O').replace(/1|!|¡/g, 'I').replace(/3/g, 'E').replace(/4/g, 'A').replace(/5/g, 'S').replace(/7/g, 'T').replace(/[^A-ZÑ]/g, ''));
export const escribe = t => typeof t === 'string' ? t.toUpperCase().replace(/[^A-ZÑÁÉÍÓÚÜ0-9 !¡]/g, '').replace(/\s+/g, ' ').slice(0, LETRAS) : ''; // mientras se teclea
export const limpiaTexto = t => { t = escribe(t).trim(); return malTexto(t) ? '' : t; };
export const limpiaDis = (d, conTexto = true) => { d = obj(d); return { f: uno(FONDOS, d.f), g: uno(FONDOS, d.g), d: uno(DIBUJOS, d.d), a: uno(ADORNOS, d.a), t: conTexto ? limpiaTexto(d.t) : '' }; };
export const precioDis = d => BASE + DIBUJOS.find(x => x.id === d.d).precio + ADORNOS.find(x => x.id === d.a).precio + (d.t.trim() ? POR_TEXTO : 0);
export const colorDe = id => (FONDOS.find(x => x.id === id) || FONDOS[0]).c;

const esId = k => /^c[a-z0-9]{4,20}$/.test(k), nom = x => typeof x === 'string' ? x.replace(/[<>&"'`\u0000-\u001f]/g, '').slice(0, 14) : '';
export function leeCascos(x) {
  const o = {}; for (const [k, v] of Object.entries(obj(x)).slice(0, 200)) { if (!esId(k) || !v || typeof v !== 'object') continue; o[k] = { ...limpiaDis(v), h: Number.isFinite(v.h) ? v.h : 0 }; if (nom(v.de)) o[k].de = nom(v.de); if (nom(v.fue) && v.fue !== 'la copa') o[k].fue = nom(v.fue); } // «la copa» lo ponía la 4.86.0 al irse, y podía perderse sin que nadie lo ganara: se devuelven
  return o;
}
const nuevoId = (g, azar) => { let id; do id = 'c' + Array.from({ length: 9 }, () => Math.floor(azar() * 36).toString(36)).join(''); while (g.cascos[id]); return id; };
// Los que tiene, el último primero; y los que perdió, para que se acuerde de ir a por ellos
export const vitrina = g => Object.entries(g.cascos).filter(([, c]) => !c.fue).sort((a, b) => b[1].h - a[1].h).map(([id, c]) => ({ id, ...c }));
export const perdidos = g => Object.entries(g.cascos).filter(([, c]) => c.fue).sort((a, b) => b[1].h - a[1].h).slice(0, 6).map(([id, c]) => ({ id, ...c }));
export const ponte = (g, id) => { const c = g.cascos[id]; if (!c || c.fue) return false; g.puesto.casco = 'propio'; g.puesto.cid = id; g.puesto.dis = limpiaDis(c); return true; };
// Crea uno si llega el dinero (saldo: las monedas que tiene) y queda sitio. Devuelve su id, o ''
export function creaCasco(g, d, saldo, { ahora = Date.now(), azar = Math.random } = {}) {
  d = limpiaDis(d); const p = precioDis(d); if (saldo < p || vitrina(g).length >= MAX_CASCOS) return '';
  const id = nuevoId(g, azar); g.cascos[id] = { ...d, h: ahora }; g.gas += p; ponte(g, id); return id;
}
// Al acabar una copa con cascos en juego: el que pierde se queda sin el suyo (y deja de llevarlo) y quien gana lo mete en su vitrina
export function pierde(g, id, quien) { const c = g.cascos[id]; if (!c || c.fue) return false; c.fue = nom(quien) || 'otro piloto'; if (g.puesto.casco === 'propio' && g.puesto.cid === id) { g.puesto.casco = 'carrera'; delete g.puesto.cid; delete g.puesto.dis; } return true; }
export function gana(g, dis, de, { ahora = Date.now(), azar = Math.random } = {}) { const id = nuevoId(g, azar); g.cascos[id] = { ...limpiaDis(dis), h: ahora, de: nom(de) || 'otro piloto' }; return id; }
