// Une el progreso de dos dispositivos (v4.0). Sin pantalla ni red: se prueba con node.
// base: lo que había la última vez que los dos eran iguales; a: este dispositivo; b: la nube. Lo que solo ha cambiado uno se copia tal cual;
// si han cambiado los dos, se suma lo que ha ganado cada uno o se conserva lo que va más adelantado. Sin base (la primera vez), nunca se suma:
// podría ser el mismo progreso dos veces.
const MALAS = new Set(['__proto__', 'constructor', 'prototype']);
const obj = x => !!x && typeof x === 'object' && !Array.isArray(x), num = x => Number.isFinite(x) ? x : 0;
export function igual(a, b) { // sin mirar el orden de las claves: la base de datos las cambia de sitio
  if (a === b) return true;
  if (Array.isArray(a)) return Array.isArray(b) && a.length === b.length && a.every((x, i) => igual(x, b[i]));
  if (!obj(a) || !obj(b)) return false;
  const k = Object.keys(a).filter(x => a[x] !== undefined), l = Object.keys(b).filter(x => b[x] !== undefined);
  return k.length === l.length && k.every(x => Object.hasOwn(b, x) && igual(a[x], b[x]));
}
const DIA = /^\d{4}-\d{2}-\d{2}/;
// Contadores: lo de cada dispositivo se suma. Los demás números (niveles, rangos, récords) se quedan con el mayor
const SUMA = /^p\.(stars|sessions|fsGames|comboDays|creditsEarned|aciertos|playMinutes|regalo|played\.[^.]+|diario\.[^.]+\.[^.]+|learn\.hist\.[^.]+|juegos\.[^.]+\.(ok|n))$|^pend$|^moto\.(gan|tru|liga|vic|gas)$|^coches\.gan$/;
const LISTA = /^p\.(dias|badges|casa|ajedrez\.lec|moda\.looks|learn\.(guias|cuentos|vis|miss|rep)\.[^.]+)$|^(moto|coches)\.tiene$/;   // conjuntos: se juntan
const PUESTOS = /^p\.(copa\.[wf]|copas\.[^.]+\.[wf]|(ajedrez|damas)\.w)$/;            // una casilla por rival: la mejor de cada una
const nid = x => obj(x) ? `${x.prompt}|${x.correct}` : typeof x + x;
// Lo que solo tiene sentido entero: gana el que devuelva el valor mayor
const mayor = (...f) => (a, b) => { for (const g of f) { const x = g(a), y = g(b); if (x !== y) return x > y ? a : b; } return a; };
const ENTERO = [
  [/^p\.mastery\.[^.]+$/, mayor(x => num(x.ok) + num(x.ko), x => num(x.due))],
  [/^p\.learn\.dom\.[^.]+\.[^.]+$/, mayor(x => num(x.n), x => x.p ? 0 : 1, x => x.n ? x.dia || '' : '', x => num(x.v))],
  [/^p\.learn\.apl\.[^.]+\.[^.]+$/, mayor(x => x.d || '')], // un tema aplazado en los dos sitios: el que más espera
  [/^p\.prueba\.[^.]+$/, mayor(x => x.dia || '')],
  [/^p\.buzon\.s\.[^.]+$/, mayor(x => String(x.d).split('1').length, x => num(x.l))], // el informe de una semana: el que sabe más
  [/^p\.extra$/, mayor(x => x.dia || '', x => (x.l || []).length)],
  [/^p\.pistas$/, mayor(x => x.dia || '', x => num(x.g))],
  [/^p\.tienda$/, mayor(x => num(x.est), x => num(x.e && x.e.dia))],
  [/^p\.liga$/, mayor(x => (x.oros || []).reduce?.((s, n) => s + num(n), 0) || 0, x => num(x.div), x => num(x.j))],
  [/^p\.(reto|entre|robot\.mios|inventos\.mias|ritmo\.[^.]+)$/, a => a],
  [/^moto\.cascos\.[^.]+$/, mayor(x => x.fue ? 1 : 0)], // un casco perdido en un sitio está perdido en todos
  [/^moto\.(motos\.[^.]+|puesto\.mej)$/, a => a], // cómo está montada una moto: entera, la de un sitio o la del otro
  [/^moto\.pistas\.[^.]+$/, a => a], // una pista cambiada en los dos sitios no se mezcla: sería otra
  // La cartera de Friends Stars, con la misma regla que su nube: la partida con más recorrido
  [/^fs$/, mayor(x => num(x.trophies) + 30 * (x.chars || []).length + 2 * num(x.games) + 5 * num(x.capsules) + 3 * num(x.gifts), x => num(x.updated))],
];
function une(b0, a, b, r, gana, hay) { // hay: si hay base; un contador que no estaba en ella valía cero
  if (igual(a, b) && !(hay && (obj(a) || typeof a === 'number'))) return a; // dos contadores iguales pueden ser lo que ha ganado cada uno: se mira más abajo
  if (b0 !== undefined) { if (igual(a, b0)) return b; if (igual(b, b0)) return a; }
  if (a === undefined || a === null) return b; if (b === undefined || b === null) return a;
  const e = ENTERO.find(([re]) => re.test(r)); if (e) return e[1](a, b);
  if (obj(a) && obj(b)) {
    const o = {}; for (const k of new Set([...Object.keys(b), ...Object.keys(a)])) { if (MALAS.has(k)) continue; const x = une(obj(b0) ? b0[k] : undefined, a[k], b[k], r ? `${r}.${k}` : k, gana, hay); if (x !== undefined) o[k] = x; }
    return o;
  }
  if (Array.isArray(a) && Array.isArray(b)) {
    if (LISTA.test(r)) { // lo de la nube, sin lo que aquí se quitó, y lo nuevo de aquí
      const antes = new Set((Array.isArray(b0) ? b0 : []).map(nid)), A = new Set(a.map(nid)), B = new Set(b.map(nid)), l = [...b.filter(x => A.has(nid(x)) || !antes.has(nid(x))), ...a.filter(x => !B.has(nid(x)) && !antes.has(nid(x)))];
      return r === 'p.dias' ? l.sort() : l;
    }
    if (PUESTOS.test(r)) return Array.from({ length: Math.max(a.length, b.length) }, (_, i) => Math.max(num(a[i]), num(b[i])));
    return gana === 'b' ? b : a;
  }
  if (typeof a === 'number' && typeof b === 'number' && /^coches\.tpo\./.test(r)) return Math.min(a, b); // el mejor tiempo es el más corto
  if (typeof a === 'number' && typeof b === 'number') return SUMA.test(r) && hay ? Math.max(0, b + a - num(b0)) : Math.max(a, b);
  if (typeof a === 'boolean' && typeof b === 'boolean') return a || b;
  if (DIA.test(a) && DIA.test(b)) return r === 'p.desde' ? (a < b ? a : b) : a > b ? a : b;
  return gana === 'b' ? b : a;
}
// El nombre (v4.39): vale el que se haya cambiado. Nunca se pierde por venir de un sitio que no lo tiene (antes no viajaba),
// y el de verdad va por delante del alias, que es lo que se ponía a falta de nombre. Si no hay forma de saberlo, el de la cuenta
export function nombreDe(base, a, b) {
  if (!a.nombre || !b.nombre) return a.nombre || b.nombre;
  if (base && base.nombre) return b.nombre === base.nombre ? a.nombre : b.nombre;
  return b.nombre === (b.alias || a.alias) ? a.nombre : b.nombre;
}
export function fusion(base, a, b) {
  const A = a.p || {}, B = b.p || {}, B0 = base ? base.p || {} : null;
  // La primera vez, lo que no se puede juntar (personaje, curso) es lo del que más ha practicado. Después, lo de este dispositivo
  const o = une(base || undefined, a, b, '', !base && num(B.stars) > num(A.stars) ? 'b' : 'a', !!base), p = o.p;
  if (B0 && !igual(A, B0) && !igual(B, B0)) {
    // Días distintos: si los dos practicaron el mismo día, cuenta una vez. Igual con el plan de hoy y el límite de la familia
    const dias = l => Array.isArray(l) ? l : [];
    if (A.diasTotal || B.diasTotal) p.diasTotal = Math.max(num(A.diasTotal), num(B.diasTotal) + dias(A.dias).filter(d => !dias(B.dias).includes(d) && !dias(B0.dias).includes(d)).length);
    if (A.lastComboDay && A.lastComboDay === B.lastComboDay && A.lastComboDay !== B0.lastComboDay) p.comboDays = Math.max(0, num(p.comboDays) - 1);
    // El reto de la semana, ganado en los dos sitios, da su premio una vez
    const reto = A.retoDia && A.retoDia === B.retoDia && A.retoDia !== B0.retoDia && A.regalos && A.regalos['reto-' + A.retoDia]; if (reto) p.regalo = Math.max(0, num(p.regalo) - num(reto.m));
  }
  // Si se cambió el permiso de jugar en línea en los dos sitios, vale el más prudente
  if (A.online && B.online && A.online !== B.online && !(B0 && (A.online === B0.online || B.online === B0.online))) p.online = ['no', 'sala', 'todas'].find(x => x === A.online || x === B.online);
  if (A.limiteFs && B.limiteFs && !igual(A.limiteFs, B.limiteFs) && !(B0 && (igual(A.limiteFs, B0.limiteFs) || igual(B.limiteFs, B0.limiteFs)))) p.limiteFs = Math.min(A.limiteFs, B.limiteFs);
  const n = nombreDe(B0, A, B); if (n && p.nombre !== n) return { ...o, p: { ...p, nombre: n } };
  return o;
}
