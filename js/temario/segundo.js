// 2.º de primaria: temas añadidos en la v3.35 al comparar el temario con el currículo del primer ciclo (Decreto 209/2022 de la Región de Murcia, anexo III).
// Cada tema de 2.º lleva su objetivo en el temario: MIN (mínimo), DES (deseable) o EXT (extra). Lo extra se enseña, pero no frena el paso de nivel (js/dominio.js).
import { rnd, pick, shuffle, may, mc, num, banco } from './util.js';
export const MIN = 'min', DES = 'des', EXT = 'ext';
const uno = (...f) => () => pick(f)();

// ---------- Matemáticas ----------
const U = 'cero,uno,dos,tres,cuatro,cinco,seis,siete,ocho,nueve,diez,once,doce,trece,catorce,quince,dieciséis,diecisiete,dieciocho,diecinueve,veinte,veintiuno,veintidós,veintitrés,veinticuatro,veinticinco,veintiséis,veintisiete,veintiocho,veintinueve'.split(',');
const D = ',,,treinta,cuarenta,cincuenta,sesenta,setenta,ochenta,noventa'.split(','), C = ',ciento,doscientos,trescientos,cuatrocientos,quinientos,seiscientos,setecientos,ochocientos,novecientos'.split(',');
export const enLetra = n => n < 30 ? U[n] : n < 100 ? D[Math.floor(n / 10)] + (n % 10 ? ' y ' + U[n % 10] : '') : n === 100 ? 'cien' : C[Math.floor(n / 100)] + (n % 100 ? ' ' + enLetra(n % 100) : '');
const NOM = ['Ana', 'Leo', 'Marta', 'Hugo', 'Lucía', 'Pablo', 'Sara', 'Iker', 'Nora', 'Omar'];

export const leer = (lo, hi) => () => {
  const n = rnd(lo, hi), u = n % 10, d = Math.floor(n / 10) % 10, c = Math.floor(n / 100), giro = c * 100 + u * 10 + d, otros = [giro, n + 10, n - 10, n + 1, n + 100, n - 1].filter(x => x !== n && x >= 10 && x < 1000);
  return Math.random() < .5 ? num(`¿Qué número es «${enLetra(n)}»?`, n, otros, `«${may(enLetra(n))}» se escribe ${n}.`) : mc(`¿Cómo se lee ${n}?`, enLetra(n), [], `${n} se lee «${enLetra(n)}».`, { options: [enLetra(n), ...[...new Set(otros)].slice(0, 3).map(enLetra)] });
};
const mental = () => pick([
  () => { const a = 10 * rnd(1, 6), b = 10 * rnd(1, 9 - a / 10); return num(`${a} + ${b} = ?`, a + b, [a + b + 10, a + b - 10, (a + b) / 10], `${a / 10} decenas y ${b / 10} decenas son ${(a + b) / 10} decenas: ${a + b}.`); },
  () => { const a = 10 * rnd(3, 10), b = 10 * rnd(1, a / 10 - 1); return num(`${a} − ${b} = ?`, a - b, [a - b + 10, a + b, a - b - 10], `${a / 10} decenas menos ${b / 10} decenas son ${(a - b) / 10}: ${a - b}.`); },
  () => { const a = rnd(12, 88), s = Math.random() < .5; return s ? num(`${a} + 10 = ?`, a + 10, [a + 1, a + 20, a + 11], `Solo cambian las decenas: ${a + 10}.`) : num(`${a} − 10 = ?`, a - 10, [a - 1, a + 10, a - 11], `Solo cambian las decenas: ${a - 10}.`); },
  () => { const a = rnd(13, 88); return num(`${a} + 9 = ?`, a + 9, [a + 10, a + 8, a + 19], `Suma 10 y quita 1: ${a + 10} − 1 = ${a + 9}.`); },
  () => { const a = 10 * rnd(1, 9); return num(`¿Cuánto le falta a ${a} para llegar a 100?`, 100 - a, [110 - a, a, 90 - a], `${a} + ${100 - a} = 100.`); },
])();
// Los signos van en su forma ancha: los normales se confunden con etiquetas al guardar la pregunta
export const MAYOR = '＞', MENOR = '＜';
const signo = () => { const a = rnd(11, 99), giro = a % 10 * 10 + Math.floor(a / 10), b = Math.random() < .2 ? a : pick([giro, a + 1, a - 1, a + 10, a - 10, rnd(11, 99)]), c = a > b ? MAYOR : a < b ? MENOR : '='; if (b < 1) return signo(); return mc(`¿Qué signo va en medio? ${a} ___ ${b}`, c, [MAYOR, MENOR, '='], a === b ? 'Los dos números valen lo mismo: se pone =.' : `${a} es ${a > b ? 'mayor' : 'menor'} que ${b}. La parte abierta mira siempre al número mayor.`); };
const distinto = () => { const a = rnd(3, 12), b = rnd(2, 8), t = a + b, k = Math.random() < .5 ? t : t + pick([-2, -1, 1, 2]); return mc(`¿Qué signo va en medio? ${a} + ${b} ___ ${k}`, k === t ? '=' : '≠', ['=', '≠'], k === t ? `${a} + ${b} = ${t}: a los dos lados hay lo mismo.` : `${a} + ${b} = ${t}, y ${t} no es ${k}. El signo ≠ quiere decir «no es igual».`); };
const igualdad = uno(signo, distinto, () => { const a = rnd(3, 12), b = rnd(2, 9); return num(`¿Qué número falta? ${a} + ___ = ${a + b}`, b, [a + b, b + 1, b - 1], `A los dos lados tiene que haber lo mismo: ${a} + ${b} = ${a + b}.`); },
  () => { const a = rnd(4, 9), b = rnd(3, 8), c = rnd(1, a + b - 1); if (c === a || c === b) return igualdad(); return num(`¿Qué número falta? ${a} + ${b} = ${c} + ___`, a + b - c, [a + b, a + b - c + 1, a + b - c - 1], `En un lado hay ${a + b}. En el otro, ${c} y ${a + b - c} también suman ${a + b}.`); });
const medir = uno(() => { const n = rnd(2, 12); return num('¿Cuántos centímetros mide el lápiz?', n, [n + 1, n - 1, n + 2], `Empieza en el 0 y acaba en el ${n}: mide ${n} centímetros.`, { fig: ['regla', n] }); }, () => { const n = rnd(2, 12); return num('El lápiz empieza en el 0. ¿Cuánto mide, en centímetros?', n, [n + 1, n - 1, n + 2], `La punta está en el ${n}: mide ${n} centímetros.`, { fig: ['regla', n] }); },
  () => { const a = rnd(20, 60), b = rnd(10, a - 5), m = Math.random() < .5; return m ? num(`Una cinta roja mide ${a} cm y una azul, ${b} cm. ¿Cuántos centímetros más mide la roja?`, a - b, [a + b, a - b + 1, a], `${a} − ${b} = ${a - b} cm.`) : num(`Pones una cinta de ${a} cm detrás de otra de ${b} cm. ¿Cuántos centímetros hay en total?`, a + b, [a - b, a + b + 10, a + b - 1], `${a} + ${b} = ${a + b} cm.`); });
const DIAS = ['lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado', 'domingo'], MES = [['enero', 31], ['febrero', 28], ['marzo', 31], ['abril', 30], ['mayo', 31], ['junio', 30], ['julio', 31], ['agosto', 31], ['septiembre', 30], ['octubre', 31], ['noviembre', 30], ['diciembre', 31]];
const calendario = uno(() => { const i = rnd(0, 6), n = rnd(28, 31), d = rnd(1, n), c = DIAS[(i + d - 1) % 7]; return mc(`¿Qué día de la semana es el ${d}?`, may(c), DIAS.map(may), `Busca el ${d} y sube por su columna: ${c}.`, { fig: ['mes', i, n] }); },
  () => { const i = rnd(0, 6), n = rnd(29, 31), d = rnd(1, 14); return num(`Hoy es día ${d}. ¿Qué día será dentro de una semana?`, d + 7, [d + 1, d + 6, d + 10], `Una semana son 7 días: baja una fila en el calendario, al ${d + 7}.`, { fig: ['mes', i, n] }); },
  () => { const i = rnd(0, 11); return mc(`¿Qué mes va después de ${MES[i][0]}?`, may(MES[(i + 1) % 12][0]), [2, 11, 3].map(k => may(MES[(i + k) % 12][0])), `${may(MES[i][0])} y después ${MES[(i + 1) % 12][0]}.${i === 11 ? ' Empieza otro año.' : ''}`); });
const GRUPOS = [['Pera', 'Uva', 'Kiwi', 'Fresa'], ['Perro', 'Gato', 'Pez', 'Loro'], ['Fútbol', 'Baile', 'Judo', 'Tenis']];
const pictograma = () => { const s = pick(GRUPOS).slice(0, 3), v = shuffle([1, 2, 3, 4, 5, 6, 7, 8]).slice(0, 3), fig = ['pictograma', ...s.flatMap((x, i) => [x, v[i]])], [i, j] = shuffle([0, 1, 2]).slice(0, 2).sort((a, b) => v[b] - v[a]), t = rnd(0, 2);
  return t === 0 ? num(`Cada círculo es un voto. ¿Cuántos votos tiene ${s[i]}?`, v[i], [v[i] + 1, v[i] - 1, v[j]], `Cuenta los círculos de su fila: ${v[i]}.`, { fig }) : t === 1 ? num(`Cada círculo es un voto. ¿Cuántos más tiene ${s[i]} que ${s[j]}?`, v[i] - v[j], [v[i], v[i] + v[j], v[i] - v[j] + 1], `${v[i]} − ${v[j]} = ${v[i] - v[j]}.`, { fig }) : num('Cada círculo es un voto. ¿Cuántos votos hay en total?', v[0] + v[1] + v[2], [v[0] + v[1], v[0] + v[1] + v[2] + 1, v[0] + v[1] + v[2] - 1], `${v.join(' + ')} = ${v[0] + v[1] + v[2]}.`, { fig }); };
const FIG3 = ['círculo', 'cuadrado', 'triángulo'];
const patron = () => { const [a, b, c] = shuffle(FIG3), t = pick([[a, b], [a, a, b], [a, b, b], [a, b, c], [a, a, b, b]]), l = rnd(t.length + 2, 7), s = [...Array(l)].map((_, i) => t[i % t.length]), sig = t[l % t.length]; return mc('¿Qué figura sigue?', may(sig), FIG3.map(may), `Se repite siempre lo mismo: ${t.join(', ')}. Ahora toca ${sig}.`, { fig: ['patron', ...s] }); };
const ORD = ',primero,segundo,tercero,cuarto,quinto,sexto,séptimo,octavo,noveno,décimo,undécimo,duodécimo,decimotercero,decimocuarto,decimoquinto,decimosexto,decimoséptimo,decimoctavo,decimonoveno,vigésimo'.split(',');
const ordinal = uno(() => { const n = Math.random() < .6 ? rnd(1, 10) : rnd(11, 20); return mc(`¿Cómo se lee ${n}.º?`, may(ORD[n]), [n + 1, n - 1, n + 2, n - 2].filter(x => x > 0 && x < 21).map(x => may(ORD[x])), `${n}.º se lee «${ORD[n]}».`); },
  () => { const n = rnd(3, 20), a = pick(NOM); return num(`En una carrera, ${a} llega en el puesto ${n}.º. ¿Cuántos han llegado antes?`, n - 1, [n, n + 1, n - 2], `Delante están del 1.º al ${n - 1}.º: ${n - 1}.`); },
  () => { const n = rnd(2, 19), [x] = shuffle(NOM); return mc(`En la fila, ${x} va justo detrás del ${ORD[n]}. ¿En qué puesto va?`, may(ORD[n + 1]), [n, n - 1, n + 2].filter(k => k > 0 && k < 21).map(k => may(ORD[k])), `Detrás del ${ORD[n]} va el ${ORD[n + 1]}.`); });
const centenas = uno(leer(101, 999), () => { const c = rnd(1, 9), d = rnd(1, 9), u = rnd(1, 9); return num(`${c * 100} + ${d * 10} + ${u} = ?`, c * 100 + d * 10 + u, [c * 100 + u * 10 + d, c * 100 + d * 10 + u + 10, d * 100 + c * 10 + u], `${c} centenas, ${d} decenas y ${u} unidades: ${c * 100 + d * 10 + u}.`); },
  () => { const c = rnd(2, 9), d = rnd(1, 9), u = rnd(1, 9); if (d === c || u === c) return centenas(); return num(`¿Cuántas centenas completas hay en ${c * 100 + d * 10 + u}?`, c, [d, u, c * 100], `${c * 100 + d * 10 + u} = ${c * 100} + ${d * 10} + ${u}. Son ${c} centenas.`); });
const compras = uno(() => { const b = pick([10, 20, 50, 100]), p = rnd(Math.max(2, b - 18), b - 1); return num(`Algo cuesta ${p} € y pagas con un billete de ${b} €. ¿Cuántos euros te devuelven?`, b - p, [b + p, b - p + 1, p], `De ${p} a ${b} van ${b - p}: ${b} − ${p} = ${b - p} €.`, { fig: ['monedas', b] }); },
  () => { const l = [...Array(3)].map(() => pick([5, 10, 20])).sort((a, b) => b - a), t = l.reduce((a, b) => a + b); return num('¿Cuántos euros hay en billetes?', t, [t + 5, t - 5, t + 10], `Empieza por el que más vale: ${l.join(' + ')} = ${t} €.`, { fig: ['monedas', ...l] }); },
  () => { const a = rnd(3, 25), b = rnd(3, 25); return num(`Un libro cuesta ${a} € y una pelota, ${b} €. ¿Cuántos euros cuestan los dos?`, a + b, [Math.abs(a - b), a + b + 1, a + b + 10], `${a} + ${b} = ${a + b} €.`); },
  () => { const [v, k] = pick([[1, 5], [2, 5], [5, 2], [5, 4], [10, 2], [10, 5], [20, 5], [50, 2]]), t = v * k; return num(`¿Cuánt${v < 5 ? 'as monedas' : 'os billetes'} de ${v} € hacen ${t} €?`, k, [k + 1, k - 1, t], `${Array(k).fill(v).join(' + ')} = ${t}: hacen falta ${k}.`); });
const SOL = { cubo: 'Tiene 6 caras cuadradas.', esfera: 'Es redonda por todos los lados y rueda.', cilindro: 'Tiene dos círculos iguales y puede rodar.', cono: 'Tiene un círculo y acaba en punta.', pirámide: 'Acaba en punta y sus lados son triángulos.' };
const COSA = { cubo: ['un dado'], esfera: ['un balón', 'una canica', 'una naranja'], cilindro: ['una lata', 'un rollo de papel', 'un bote redondo'], cono: ['un cucurucho', 'un gorro de fiesta en punta'] };
const cuerpos2 = uno(() => { const c = pick(Object.keys(SOL)); return mc('¿Cómo se llama este cuerpo?', may(c), Object.keys(SOL).map(may), SOL[c], { fig: ['forma', c] }); },
  () => { const c = pick(Object.keys(COSA)), x = pick(COSA[c]); return mc(`¿A qué cuerpo se parece ${x}?`, may(c), Object.keys(SOL).map(may), `Se parece a ${c === 'esfera' ? 'una' : 'un'} ${c}. ${SOL[c]}`); },
  banco(`
¿Cuál de estos cuerpos puede rodar? | La esfera | El cubo | La pirámide | Los cuerpos con partes redondas ruedan.
¿Qué forma tiene cada cara de un cubo? | Un cuadrado | Un círculo | Un triángulo | Todas sus caras son cuadrados iguales.
¿Qué huella deja en la arena la base de un cilindro? | Un círculo | Un cuadrado | Un triángulo | Sus bases son círculos.
¿Cuál acaba en punta? | El cono | El cilindro | El cubo | La esfera | El cono tiene un solo vértice, arriba.`));
const llevar = () => { const a = rnd(115, 580), b = rnd(26, 280), lleva = a % 10 + b % 10 > 9, decenas = Math.floor(a / 10) % 10 + Math.floor(b / 10) % 10; if (lleva === decenas > 9 || (lleva && decenas === 9)) return llevar(); // una sola llevada
  const c = a + b; return Math.random() < .55 ? num(`${a} + ${b} = ?`, c, [lleva ? c - 10 : c - 100, c + 10, c + 1], lleva ? `Unidades: ${a % 10} + ${b % 10} = ${a % 10 + b % 10}. Te llevas una decena. Total: ${c}.` : `Las decenas pasan de 9: te llevas una centena. Total: ${c}.`) : num(`${c} − ${b} = ?`, a, [lleva ? a + 10 : a + 100, a - 10, a + 1], `Compruébalo sumando: ${b} + ${a} = ${c}.`); };
const grupos = uno(() => { const b = pick([2, 3, 4, 5]), a = pick([3, 4, 5]); return mc(`¿Qué multiplicación es ${Array(a).fill(b).join(' + ')}?`, `${a} × ${b}`, [`${a + 1} × ${b}`, `${b + a} × ${b}`, `${a} × ${b + 1}`], `El ${b} se repite ${a} veces: ${a} × ${b} = ${a * b}.`); },
  () => { const a = rnd(3, 5), b = rnd(2, 4); return num(`Hay ${b} filas de ${a} cuadraditos. ¿Cuántos son?`, a * b, [a + b, a * b + a, a * b - 1], `${Array(b).fill(a).join(' + ')} = ${a * b}. También: ${b} × ${a} = ${a * b}.`, { fig: ['cuadricula', a, b] }); },
  () => { const a = rnd(2, 5), b = rnd(3, 5), [x, y] = pick([['platos', 'galletas'], ['bolsas', 'canicas'], ['mesas', 'sillas']]); return num(`Hay ${b} ${x} con ${a} ${y} en cada ${x === 'platos' ? 'uno' : 'una'}. ¿Cuántas ${y} hay?`, a * b, [a + b, a * b + a, a * b - a], `${a} repetido ${b} veces: ${Array(b).fill(a).join(' + ')} = ${a * b}.`); });
const queCuenta = () => { const a = rnd(12, 40), b = rnd(3, a - 5), [x, y] = shuffle(NOM), [f, s] = pick([
  [`${x} tiene ${a} canicas y gana ${b}. ¿Cuántas tiene ahora?`, 1], [`En un autobús van ${a} personas y se bajan ${b}. ¿Cuántas quedan?`, 0], [`${x} tiene ${a} años y ${y}, ${b}. ¿Cuántos años se llevan?`, 0], [`${x} quiere un juego de ${a} € y tiene ${b} €. ¿Cuánto le falta?`, 0],
  [`Hay ${a} niños en una clase y ${b} en la otra. ¿Cuántos hay entre las dos?`, 1], [`A ${x} le quedan ${b} cromos después de dar ${a}. ¿Cuántos tenía al principio?`, 1], [`${x} ha leído ${b} páginas de un cuento de ${a}. ¿Cuántas le faltan?`, 0]]), si = `${a} + ${b}`, no = `${a} − ${b}`;
  return mc(`${f} ¿Con qué cuenta se resuelve?`, s ? si : no, [si, no, `${a} + ${a}`], s ? `Al juntarlo todo hay más: ${si} = ${a + b}.` : `Buscamos lo que queda, lo que falta o la diferencia: ${no} = ${a - b}.`); };
const estimar = uno(() => { const a = 10 * rnd(1, 8), p = pick([20, 40]), c = a + p / 2; return num(`En la recta de números, ¿cuál está justo en medio del ${a} y el ${a + p}?`, c, [c + 5, c - 5, a + p + 10], `De ${a} a ${c} hay ${p / 2}, y de ${c} a ${a + p}, también.`); },
  () => { const n = rnd(12, 98); if (n % 10 === 5 || !(n % 10)) return estimar(); const c = Math.round(n / 10) * 10; return num(`¿A qué decena está más cerca el ${n}?`, c, [n % 10 > 5 ? c - 10 : c + 10, c + (n % 10 > 5 ? 10 : -10)], `${n} está entre ${Math.floor(n / 10) * 10} y ${Math.ceil(n / 10) * 10}. Está más cerca de ${c}.`, { escribir: false, options: [c, c + 10, c - 10].map(String) }); },
  () => { const n = rnd(110, 890); if (n % 100 === 50 || !(n % 100)) return estimar(); const c = Math.round(n / 100) * 100; return num(`¿A qué centena está más cerca el ${n}?`, c, [], `${n} está más cerca de ${c}.`, { escribir: false, options: [c, c + 100, Math.floor(n / 100) * 100 === c ? c - 100 || 50 : c - 100].map(String) }); },
  () => { const a = 10 * rnd(2, 5) + pick([-1, 1, 2]), b = 10 * rnd(2, 4) + pick([-1, 1]), r = Math.round(a / 10) * 10 + Math.round(b / 10) * 10; return mc(`Sin hacer la cuenta exacta: ${a} + ${b} es más o menos…`, String(r), [r + 30, r - 30, r + 100].map(String), `${a} es casi ${Math.round(a / 10) * 10} y ${b} es casi ${Math.round(b / 10) * 10}. Juntos, unos ${r}.`); });
const simetria = uno(() => { const f = pick(['triángulo', 'cuadrado', 'círculo', 'rectángulo', 'rombo', 'pentágono']), e = Math.random() < .5; return mc('Si doblas por la línea roja, ¿las dos partes coinciden?', e ? 'Sí' : 'No', ['Sí', 'No'], e ? 'Sí: la línea es un eje de simetría y las dos partes son iguales.' : 'No: una parte es más grande que la otra.', { fig: ['simetria', f, e ? 1 : 0] }); }, banco(`
¿Cuál es simétrica si la doblas por la mitad de arriba abajo? | Una mariposa | Un calcetín | Una llave | Una taza con asa | Sus dos alas son iguales, como en un espejo.
¿Qué letra tiene las dos mitades iguales, izquierda y derecha? | A | F | L | P | Si doblas la A por el centro, las dos partes coinciden.
¿Qué número tiene las dos mitades iguales, izquierda y derecha? | 8 | 2 | 4 | 7 | Si doblas el 8 por el centro, las dos partes coinciden.
Doblas un papel, recortas medio corazón y lo abres. ¿Qué sale? | Un corazón entero | Medio corazón | Dos cuadrados | Una estrella | El doblez es el eje: a cada lado queda lo mismo.`));
const BOLA = { rojas: 'una roja', azules: 'una azul', verdes: 'una verde' };
const azar = uno(() => { const [a, b] = shuffle(Object.keys(BOLA)), x = rnd(6, 9), y = rnd(2, 3), m = Math.random() < .5, c = may(BOLA[m ? a : b]); return mc(`En una bolsa hay ${x} bolas ${a} y ${y} ${b}. Sin mirar, ¿qué es ${m ? 'más' : 'menos'} fácil que salga?`, c, [may(BOLA[a]), may(BOLA[b]), 'Las dos igual'], `Hay ${m ? 'más' : 'menos'} bolas de ese color, así que es ${m ? 'más' : 'menos'} probable.`); }, banco(`
Después del lunes viene el martes. ¿Qué es eso? | Seguro | Posible, pero no seguro | Imposible | Pasa siempre.
Lanzas un dado normal y sale un 8. ¿Qué es eso? | Imposible | Posible, pero no seguro | Seguro | Un dado solo tiene del 1 al 6.
Mañana lloverá. ¿Qué es eso? | Posible, pero no seguro | Imposible | Seguro | Puede llover o no.
Lanzas una moneda y sale cara. ¿Qué es eso? | Posible, pero no seguro | Seguro | Imposible | También puede salir cruz.
Un perro se pone a leer el periódico en voz alta. ¿Qué es eso? | Imposible | Posible, pero no seguro | Seguro | Los perros no saben leer.
En una caja solo hay lápices rojos y sacas uno rojo. ¿Qué es eso? | Seguro | Imposible | Posible, pero no seguro | No hay de otro color.
Lanzas un dado y sale un 3. ¿Qué es eso? | Posible, pero no seguro | Seguro | Imposible | Puede salir cualquiera del 1 al 6.
En una caja solo hay fichas verdes. Sacar una azul es… | Imposible | Seguro | Posible, pero no seguro | No hay ninguna azul.`));
const SITIOS = ['Casa', 'Flor', 'Sol'];
const mover = () => { const x = rnd(0, 4), y = rnd(0, 3), dx = rnd(-3, 3), dy = rnd(-2, 2), X = x + dx, Y = y + dy; if (!dx || X < 0 || X > 4 || Y < 0 || Y > 3) return mover(); const t = Y * 5 + X, r = y * 5 + x, otras = shuffle([...Array(20).keys()].filter(k => k !== t && k !== r)).slice(0, 2), i = rnd(0, 2), p = [...otras]; p.splice(i, 0, t);
  const c = k => `${k} ${k === 1 ? 'casilla' : 'casillas'}`, dice = (a, b) => [a && `${c(Math.abs(a))} a la ${a > 0 ? 'derecha' : 'izquierda'}`, b && `${c(Math.abs(b))} hacia ${b > 0 ? 'abajo' : 'arriba'}`].filter(Boolean).join(' y '), fig = { fig: ['rejilla', r, ...p] };
  return Math.random() < .5 ? mc(`El robot avanza ${dice(dx, dy)}. ¿Dónde llega?`, SITIOS[i], SITIOS, `Pon el dedo en el robot y cuenta: ${dice(dx, dy)}.`, fig) : mc(`¿Qué camino lleva al robot hasta «${SITIOS[i]}»?`, may(dice(dx, dy)), [dice(-dx, dy), dy ? dice(dx, -dy) : dice(dx, 1), dice(dx > 0 ? dx + 1 : dx - 1, dy)].map(may), `Primero mira a qué lado está y después si está más arriba o más abajo: ${dice(dx, dy)}.`, fig); };
const repartir = uno(() => { const b = rnd(2, 5), c = rnd(2, 6); return num(`Repartes ${b * c} galletas entre ${b} platos, a partes iguales. ¿Cuántas van en cada plato?`, c, [c + 1, b * c - b, c - 1], `${Array(b).fill(c).join(' + ')} = ${b * c}: van ${c} en cada plato.`); }, () => { const b = pick([2, 5, 10]), c = rnd(2, 6); return num(`Tienes ${b * c} canicas y haces bolsas de ${b}. ¿Cuántas bolsas salen?`, c, [c + 1, c - 1, b * c - b], `${b} × ${c} = ${b * c}: salen ${c} bolsas.`); });
const dosPasos = () => { const n = pick(NOM), a = rnd(14, 30), b = rnd(3, 10), c = rnd(2, Math.min(9, a - b - 1)); return pick([
  () => num(`${n} tiene ${a} cromos. Le dan ${b} y pierde ${c}. ¿Cuántos tiene ahora?`, a + b - c, [a + b, a + b + c, a - b - c], `Primero ${a} + ${b} = ${a + b}. Después ${a + b} − ${c} = ${a + b - c}.`),
  () => num(`Un cuento cuesta ${b} € y un puzle, ${c} €. ${n} paga con 20 €. ¿Cuántos euros le devuelven?`, 20 - b - c, [b + c, 20 - b, 21 - b - c], `Gasta ${b} + ${c} = ${b + c} €. Le devuelven 20 − ${b + c} = ${20 - b - c} €.`),
  () => num(`En una caja hay ${a} pinturas: ${b} son rojas, ${c} son azules y el resto, verdes. ¿Cuántas son verdes?`, a - b - c, [b + c, a - b, a - c], `Rojas y azules: ${b} + ${c} = ${b + c}. Verdes: ${a} − ${b + c} = ${a - b - c}.`)])(); };
const medios = banco(`
¿Cuántos medios litros hacen un litro? | 2 | 4 | 1 | 10 | Dos mitades hacen un litro entero.
¿Cuántos cuartos de kilo hacen un kilo? | 4 | 2 | 3 | 10 | Un cuarto es una de las cuatro partes iguales.
¿Qué pesa más: medio kilo o un cuarto de kilo? | Medio kilo | Un cuarto de kilo | Pesan igual | Medio kilo son dos cuartos.
Llenas una botella de 1 litro con vasos de medio litro. ¿Cuántos vasos echas? | 2 | 4 | 3 | 5 | Medio y medio hacen uno.
¿Qué puede pesar un kilo? | Un paquete de arroz grande | Una pluma | Un coche | Una moneda | Los paquetes grandes de arroz suelen ser de 1 kilo.
¿Qué puede tener un litro? | Un brik de leche grande | Una cucharilla | Una bañera | Un dedal | Los briks grandes suelen ser de 1 litro.
¿Qué se mide en gramos? | Una fresa | Un camión | Una carretera | El agua de una piscina | Las cosas que pesan poco se miden en gramos.
Compras dos cuartos de kilo de queso. ¿Cuánto llevas? | Medio kilo | Un kilo | Un cuarto | Dos kilos | Dos cuartos son la mitad de un kilo.
¿Dónde cabe más agua? | En un cubo | En un vaso | En una cuchara | En una taza | El cubo tiene más capacidad.`);
export const MATES3 = [['cálculo mental', mental, 'mental', MIN], ['leer y escribir números', leer(16, 99), 'leer100', MIN], ['mayor, menor e igual', igualdad, 'igualdad', MIN], ['medir con la regla', medir, 'medir', MIN], ['el calendario', calendario, 'calendario', MIN], ['pictogramas', pictograma, 'pictograma', MIN], ['figuras que se repiten', patron, 'patrones', MIN], ['primero, segundo, tercero', ordinal, 'ordinales', MIN]];
export const MATES4 = [['centenas, decenas y unidades', centenas, 'centenas', MIN], ['sumas y restas llevando', llevar, 'llevar999', MIN], ['elegir la cuenta', queCuenta, 'queCuenta', MIN], ['pagar con euros', compras, 'compras', MIN], ['cuerpos con volumen', cuerpos2, 'cuerpos2', MIN], ['izquierda, derecha y caminos', mover, 'mover', MIN], ['más o menos cuánto', estimar, 'estimar', MIN]];
export const MATES4B = [['medio y cuarto', medios, 'medios', DES], ['grupos iguales', grupos, 'grupos', DES], ['seguro, posible, imposible', azar, 'azar', DES], ['simetría', simetria, 'simetria', DES], ['repartir', repartir, 'repartir', EXT], ['problemas de dos pasos', dosPasos, 'dosPasos', EXT]];

// ---------- Lengua ----------
const FRASE2 = banco(`
¿Qué frase está bien escrita? | Mi perro se llama Rayo. | mi perro se llama Rayo. | Mi perro se llama rayo. | Mi perro se llama Rayo | Empieza con mayúscula, el nombre también, y acaba en punto.
¿Qué frase está bien escrita? | Vivo en Lorca. | vivo en Lorca. | Vivo en lorca. | Vivo en Lorca | Lorca es una ciudad: va con mayúscula.
¿Qué frase está bien escrita? | El domingo iré con Sara. | el domingo iré con Sara. | El domingo iré con sara. | El Domingo iré con Sara. | Los días de la semana van con minúscula y los nombres, con mayúscula.
¿Qué palabra necesita mayúscula en «mi prima marta tiene un gato»? | marta | prima | tiene | gato | Marta es un nombre de persona. También «Mi», porque empieza la frase.
¿Qué palabra necesita mayúscula en «El río segura pasa por Murcia»? | segura | río | pasa | por | Segura es el nombre de ese río.
¿Cuántas frases hay? «Llueve. Cojo el paraguas. Salgo a la calle.» | 3 | 1 | 2 | 4 | Cada frase acaba en un punto: hay tres.
¿Dónde falta un punto? «Ana corre Leo salta» | Detrás de «corre» | Detrás de «Ana» | Detrás de «Leo» | Delante de «Ana» | Son dos frases: Ana corre. Leo salta.
¿Qué letra va después de un punto? | Una mayúscula | Una minúscula | Un número | Una coma | Después del punto empieza otra frase.
¿Qué parte está bien separada? | el perro come | elperro come | el pe rrocome | elpe rro come | Entre palabra y palabra se deja un espacio.
¿Cuántas palabras hay en «Mi tía cocina muy bien»? | 5 | 4 | 6 | 3 | Mi, tía, cocina, muy, bien.`);
const NOMBRES2 = banco(`
En «El gato bebe leche», ¿qué palabra nombra un animal? | gato | bebe | el | leche | Gato es un nombre de animal.
En «Lucía canta en casa», ¿cuál es un nombre propio? | Lucía | canta | casa | en | Es el nombre de una persona concreta y va con mayúscula.
¿Qué palabra es el nombre de una persona? | Hugo | niño | alumno | amigo | «Hugo» nombra a uno en concreto. «Niño» vale para muchos.
¿Qué palabra es el nombre propio de un lugar? | Cartagena | ciudad | playa | pueblo | Cartagena nombra una ciudad concreta.
¿Qué palabra nombra una cosa? | mesa | correr | alto | saltar | Una mesa se puede ver y tocar.
En «La niña abre el libro», ¿qué palabra nombra una cosa? | libro | abre | niña | el | Libro nombra una cosa y niña, una persona.
¿Qué grupo tiene solo nombres de animales? | vaca, pez, loro | vaca, mesa, loro | pez, correr, loro | vaca, azul, pez | Los tres son animales.
¿Cuál es un nombre común? | río | Segura | Ana | Murcia | «Río» vale para todos los ríos.
«Paseo con ______ por el parque.» ¿Qué nombre de persona va? | Omar | perro | banco | árbol | Omar es un nombre propio.
¿Qué palabra nombra un sitio? | cocina | cuchara | cocinero | cocinar | La cocina es un lugar de la casa.`);
const TEXTOS = banco(`
«Se necesitan dos huevos, harina y leche. Primero, bate los huevos.» ¿Qué es? | Una receta | Un poema | Una carta | Un cuento | Dice qué hace falta y qué pasos hay que seguir.
«Había una vez un dragón que tenía miedo del fuego.» ¿Qué es? | Un cuento | Una receta | Una lista | Un cartel | Empieza a contar una historia inventada.
«Querida tía: Estoy en la playa. Un beso, Leo.» ¿Qué es? | Una carta | Un cuento | Una receta | Una noticia | Saluda, cuenta algo y se despide con su nombre.
«Leche, pan, tomates, jabón.» ¿Qué es? | Una lista de la compra | Un poema | Una carta | Un chiste | Son cosas para comprar.
«PROHIBIDO PISAR EL CÉSPED.» ¿Dónde lo lees? | En un cartel del parque | En una receta | En un cuento | En una carta | Es un aviso corto para todos.
«Fiesta de Sara. Sábado a las 5. ¡Ven!» ¿Qué es? | Una invitación | Un cuento | Una receta | Un diccionario | Dice qué, cuándo y te pide que vayas.
¿Qué texto tiene versos y muchas veces rima? | Un poema | Una lista | Una receta | Un horario | Cada línea de un poema es un verso.
Quieres saber qué significa una palabra. ¿Dónde miras? | En un diccionario | En un horario | En una receta | En una invitación | El diccionario explica las palabras en orden alfabético.
Quieres saber a qué hora sale el autobús. ¿Qué lees? | El horario | Un cuento | Un poema | Un diccionario | El horario dice las horas.
¿Quién firma una carta? | Quien la escribe | Quien la recibe | El cartero | Nadie | Al final se pone el nombre de quien escribe.`);
// Escuchar un texto corto sin verlo. Una por línea: texto | pregunta | correcta | falsas | por qué
const OIR = `
Ana va al mercado con su abuelo. Compran peras y un melón. | ¿Qué fruta compran además de peras? | Un melón | Uvas | Plátanos | Una sandía
Mañana no hay piscina. Hay que traer zapatillas para ir al polideportivo. | ¿Qué hay que traer mañana? | Zapatillas | Un bañador | Una toalla | Un paraguas
El tren sale a las cinco. Marta llega a la estación a las cuatro y media. | ¿Llega Marta a tiempo? | Sí, llega antes | No, llega tarde | No va a la estación | El tren no sale
Coge la hoja, dóblala por la mitad y pinta un sol en la parte de arriba. | ¿Qué se hace primero, después de coger la hoja? | Doblarla | Pintar un sol | Recortarla | Pegarla
Leo tiene un perro grande y un gato pequeño. El perro se llama Nube. | ¿Cómo se llama el perro? | Nube | Leo | Gato | Luna
Sara se ha dejado el abrigo en clase. Fuera hace mucho frío. | ¿Qué debería hacer Sara? | Volver a por el abrigo | Quitarse los zapatos | Irse a nadar | Ponerse un bañador
La excursión es el jueves. Iremos en autobús a la sierra y comeremos allí. | ¿Cuándo es la excursión? | El jueves | El martes | El sábado | El lunes
En la estantería hay tres libros rojos y uno azul. El azul es de animales. | ¿De qué es el libro azul? | De animales | De cocina | De trenes | De magia
El caracol salió cuando paró la lluvia. Subió a una hoja y se quedó dormido. | ¿Dónde se durmió el caracol? | En una hoja | En una piedra | Bajo tierra | En el agua
Hugo quería jugar, pero Nora estaba triste. Hugo se sentó a su lado y le dio la mano. | ¿Cómo es Hugo con Nora? | Amable | Gruñón | Miedoso | Tramposo
Primero nos lavamos las manos. Luego ponemos la mesa. Al final cenamos. | ¿Qué se hace justo antes de cenar? | Poner la mesa | Lavarse las manos | Dormir | Fregar los platos`.trim().split('\n').map(x => x.split('|').map(y => y.trim()));
const oir2 = () => { const [t, p, c, ...f] = pick(OIR); return mc(`Escucha. ${p}`, c, f, `Decía: «${t}»`, { decir: `${t} ${p}`, oir: true }); };
const TRABA = banco(`
¿Qué falta en «__ato» (para comer encima)? | pl | pr | p | bl | Plato: pla-to.
¿Qué falta en «li__o» (para leer)? | br | bl | b | dr | Libro: li-bro.
¿Qué falta en «__utas» (peras y uvas)? | fr | fl | f | pr | Frutas: fru-tas.
¿Qué falta en «__or» (crece en el jardín)? | fl | fr | f | pl | Flor: una sola sílaba.
¿Qué falta en «__en» (va por raíles)? | tr | t | dr | cr | Tren: una sola sílaba.
¿Qué falta en «co__ina» (tapa la ventana)? | rt | t | tr | r | Cortina: cor-ti-na. La r va antes de la t.
¿Qué falta en «__agón» (echa fuego)? | dr | tr | d | gr | Dragón: dra-gón.
¿Qué falta en «ti__e» (animal con rayas)? | gr | gl | g | dr | Tigre: ti-gre.
¿Qué falta en «__obo» (vuela en la fiesta)? | gl | gr | g | bl | Globo: glo-bo.
¿Qué falta en «bici__eta»? | cl | cr | c | gl | Bicicleta: bi-ci-cle-ta.
¿Qué falta en «__uz» (forma de +)? | cr | cl | c | gr | Cruz: una sola sílaba.
¿Qué falta en «ca__a» (animal con cuernos)? | br | bl | b | dr | Cabra: ca-bra.`);
const CAMPOS = banco(`
¿Qué palabra sobra: pera, uva, mesa, kiwi? | mesa | pera | uva | kiwi | Las demás son frutas.
¿Qué palabra sobra: camisa, zapato, falda, tenedor? | tenedor | camisa | zapato | falda | Las demás son ropa y calzado.
¿Qué palabra sobra: tren, barco, silla, autobús? | silla | tren | barco | autobús | Los demás son transportes.
¿Qué palabra sobra: lunes, enero, jueves, martes? | enero | lunes | jueves | martes | Enero es un mes. Los demás son días.
¿Con qué palabra se nombran juntos el rojo, el azul y el verde? | Colores | Frutas | Formas | Juegos | Rojo, azul y verde son colores.
¿Con qué palabra se nombran juntos el martillo, la sierra y el destornillador? | Herramientas | Juguetes | Muebles | Ropa | Sirven para construir y arreglar.
¿Qué palabra va con trompeta, tambor y violín? | piano | radio | sartén | libro | Todos son instrumentos de música.
¿Qué palabra va con cama, mesa y armario? | silla | cuchara | lámpara de mano | alfombra | Todos son muebles.
¿Qué son la mano, el pie y la rodilla? | Partes del cuerpo | Ropa | Juguetes | Animales | Están en tu cuerpo.
¿Qué palabra sobra: nube, lluvia, viento, cuchara? | cuchara | nube | lluvia | viento | Las demás hablan del tiempo.`);
const COMO = banco(`
En «El perro pequeño ladra», ¿qué palabra dice cómo es el perro? | pequeño | perro | ladra | el | «Pequeño» es un adjetivo: dice cómo es.
En «Tengo una mochila roja», ¿qué palabra dice cómo es la mochila? | roja | mochila | tengo | una | «Roja» dice su color.
Completa: «La casa es ______.» | alta | alto | altos | altas | «Casa» es una sola y femenina: alta.
Completa: «Los árboles son ______.» | altos | alto | alta | altas | «Los árboles» son varios y masculinos: altos.
Completa: «Las flores son ______.» | bonitas | bonita | bonito | bonitos | «Las flores» son varias y femeninas: bonitas.
Completa: «El cuento es ______.» | divertido | divertida | divertidos | divertidas | «El cuento» es uno y masculino: divertido.
¿Qué palabra dice cómo es un limón? | ácido | limonero | exprimir | cocina | Los limones tienen sabor ácido.
¿Qué palabra dice cómo es la nieve? | fría | nevar | muñeco | invierno | Al tocarla está fría.
¿Qué frase describe cómo es alguien? | Mi tío es alto y moreno. | Mi tío llega mañana. | Llama a mi tío. | ¿Dónde está mi tío? | Dice cómo es por fuera.
¿Qué frase está bien? | Los gatos negros duermen. | Los gatos negro duermen. | Los gato negros duermen. | Los gatos negras duermen. | Los, gatos y negros van todos en plural y en masculino.`);
const CUANDO = banco(`
En «La rana salta en la charca», ¿qué palabra dice qué hace? | salta | rana | charca | la | «Saltar» es una acción: es un verbo.
En «Mi padre cocina arroz», ¿qué palabra dice qué hace? | cocina | padre | arroz | mi | Aquí «cocina» es lo que hace: un verbo.
«Ayer ______ en el parque.» ¿Qué va? | jugué | juego | jugaré | jugar | «Ayer» ya pasó: jugué.
«Mañana ______ a la playa.» ¿Qué va? | iré | fui | iba | ir | «Mañana» no ha llegado: iré.
«Ahora ______ un cuento.» ¿Qué va? | leo | leí | leeré | leer | «Ahora» es en este momento: leo.
«Comeremos paella.» ¿Cuándo pasa? | Después | Antes | Ahora mismo | «Comeremos» habla de algo que aún no ha pasado.
«Marta pintó un barco.» ¿Cuándo pasó? | Antes | Ahora mismo | Después | «Pintó» cuenta algo que ya pasó.
«Los niños ______ en el patio.» ¿Qué va? | corren | corre | corro | corres | «Los niños» son varios: corren.
«Yo ______ la mesa.» ¿Qué va? | pongo | pone | ponen | pones | Con «yo» se dice «pongo».
¿Qué palabra es una acción? | nadar | piscina | azul | agua | Nadar es algo que se hace.
«El bebé ______.» ¿Qué va? | duerme | duermen | duermo | duermes | «El bebé» es uno solo: duerme.`);
const ENLACES = banco(`
«Me pongo el abrigo ______ hace frío.» ¿Qué va? | porque | pero | o | aunque no | «Porque» dice la causa.
«Quiero salir, ______ está lloviendo.» ¿Qué va? | pero | porque | o | y | «Pero» une dos cosas que chocan.
«Tengo un lápiz ______ una goma.» ¿Qué va? | y | pero | porque | cuando | «Y» junta dos cosas.
«¿Quieres agua ______ leche?» ¿Qué va? | o | porque | pero | cuando | «O» da a elegir.
¿Qué palabra se usa para empezar a contar unos pasos? | Primero | Después | Al final | También | «Primero» va delante de todo.
¿Qué palabra se usa para lo último que pasa? | Al final | Primero | Antes | También | «Al final» cierra lo que cuentas.
Para lavarte los dientes, ¿qué va primero? | Poner pasta en el cepillo | Cepillar | Enjuagarte | Guardar el cepillo | Sin pasta en el cepillo no puedes empezar bien.
Ordena: 1) sale el pollito, 2) la gallina pone un huevo, 3) la gallina lo calienta. | 2, 3, 1 | 1, 2, 3 | 3, 1, 2 | 2, 1, 3 | Primero el huevo, después el calor y al final el pollito.
Ordena: 1) como la tarta, 2) la meto en el horno, 3) mezclo la harina. | 3, 2, 1 | 1, 2, 3 | 2, 3, 1 | 1, 3, 2 | Mezclar, hornear y comer.
«Cuando sonó el timbre, salimos.» ¿Qué pasó primero? | Sonó el timbre | Salimos | Las dos cosas no pasaron | El timbre sonó y entonces salimos.
«Se cayó. ______, se levantó y siguió corriendo.» ¿Qué va? | Después | Porque | O | Antes de caerse | Levantarse viene después de caerse.`);
const CUENTOS = banco(`
¿Cómo empiezan muchos cuentos? | Érase una vez | Un saludo cordial | Fin | Ingredientes | Es una fórmula para empezar cuentos.
¿Cómo acaban muchos cuentos? | Y colorín, colorado, este cuento se ha acabado | Érase una vez | Querido amigo | Había una vez | Es una fórmula para terminar.
¿Quién es el protagonista de un cuento? | El personaje más importante | Quien lo escribe | Quien lo lee | El dibujante | La historia le pasa sobre todo a él o a ella.
¿Quién es el autor o la autora de un libro? | Quien lo escribe | Quien lo vende | El protagonista | Quien lo presta | Su nombre sale en la portada.
En «Los tres cerditos», ¿quién es el malo del cuento? | El lobo | El cerdito mayor | La paja | El ladrillo | Sopla para derribar las casas.
¿Cómo se llama cada línea de un poema? | Verso | Página | Capítulo | Título | Varios versos juntos hacen una estrofa.
«Oro parece, plata no es.» ¿Qué es? | Una adivinanza | Una receta | Una carta | Una noticia | Hay que adivinar: el plátano.
«Tres tristes tigres tragaban trigo.» ¿Qué es? | Un trabalenguas | Una adivinanza | Una carta | Una lista | Cuesta decirlo deprisa.
¿Qué texto se escribe para que lo representen actores? | Una obra de teatro | Una receta | Un diccionario | Una lista | En el teatro cada personaje dice su parte.
¿Dónde está el título de un libro? | En la portada | En la última página | En el lomo de otro libro | En ningún sitio | También suele estar en el lomo.
¿Qué parte de un cuento cuenta el problema? | La del medio | El título | La portada | La palabra «fin» | Primero se presenta todo, luego hay un problema y al final se arregla.`);
const HABLAR = banco(`
Quieres pedirle algo a tu maestra. ¿Qué dices? | ¿Me ayuda, por favor? | ¡Eh, tú, ven! | Dámelo ya | Nada, lo cojo | Con respeto nos entendemos mejor.
Una amiga está hablando. ¿Qué haces? | Escucho y espero mi turno | Hablo más fuerte | Me voy corriendo | Le tapo la boca | Así os oís las dos.
Un compañero se equivoca al leer. ¿Qué haces? | Lo espero y lo animo | Me río | Le quito el libro | Leo encima de él | Todos nos equivocamos cuando aprendemos.
No has entendido algo. ¿Qué dices? | ¿Lo puedes repetir, por favor? | Nada | No me importa | Hablas mal | Preguntar ayuda a aprender.
En clase hay una niña que habla árabe en casa y español en el cole. ¿Qué pasa? | Que sabe dos lenguas | Que habla mal | Que no puede hablar español | Que tiene que olvidar una | Saber varias lenguas es una riqueza.
¿Se habla español igual en todas partes? | No, cambian el acento y algunas palabras | Sí, todo igual | Solo se habla en Murcia | Solo cambia en verano | En Murcia, Sevilla o México se habla español de formas distintas, y todas son buenas.
En Murcia muchas personas dicen «pésoles». ¿A qué llaman así? | A los guisantes | A las monedas | A los peces | A los zapatos | Es una palabra de aquí.
¿Con qué lengua se comunican muchas personas sordas? | Con la lengua de signos | Con silbidos | Con ninguna | Con números | Se habla con las manos, la cara y el cuerpo.
Escribes a tu abuelo. ¿Cómo empiezas? | Querido abuelo: | Estimado director: | Prohibido el paso | Se vende | A la familia le escribimos con cariño.
¿Qué no hacemos en una conversación? | Interrumpir todo el rato | Mirar a quien habla | Preguntar | Escuchar | Si interrumpimos, no nos entendemos.`);
const DIMI = banco(`
Un perro pequeño es un… | perrito | perrazo | perrera | perruno | -ito dice que es pequeño.
Una casa pequeña es una… | casita | casona | casero | casera | -ita dice que es pequeña.
Un gato muy grande es un… | gatazo | gatito | gatera | gatear | -azo dice que es grande.
¿Qué palabra dice que la flor es pequeña? | florecita | florero | florista | floral | -ecita dice que es pequeña.
«Pececito» quiere decir… | Pez pequeño | Pez grande | Muchos peces | Pescadero | -ecito dice que es pequeño.
¿Qué palabra dice que algo es grande? | cochazo | cochecito | cochera | coche | -azo dice que es grande.
«Manita» quiere decir… | Mano pequeña | Mano grande | Muchas manos | Guante | -ita dice que es pequeña.
Una cuchara pequeña es una… | cucharita | cucharón | cucharada | cuchillo | -ita dice que es pequeña. El cucharón es grande.
En Murcia muchas personas dicen «bonico». ¿Qué quiere decir? | Bonito, dicho con cariño | Muy feo | Muy grande | Enfadado | En Murcia se usa mucho -ico, como -ito.
¿Qué palabra NO dice que algo es pequeño? | zapatero | zapatito | patito | osito | Zapatero es quien arregla o vende zapatos.`);
const DOBLE2 = banco(`
«La sierra corta la madera.» ¿Qué es aquí «sierra»? | Una herramienta | Una montaña | Un pueblo | Un animal | Otras veces «sierra» son montañas.
«Subimos a la sierra.» ¿Qué es aquí «sierra»? | Unas montañas | Una herramienta | Una silla | Un pez | Otras veces «sierra» es una herramienta.
«Me siento en el banco del parque.» ¿Qué es aquí «banco»? | Un asiento | Un sitio con dinero | Muchos peces | Una mesa | Otras veces «banco» es donde se guarda el dinero.
«El gato sirve para levantar el coche.» ¿Qué es aquí «gato»? | Una herramienta | Un animal | Un juguete | Una rueda | El mecánico lo usa para cambiar la rueda.
«La hoja del cuaderno está rota.» ¿Qué es aquí «hoja»? | Un papel | Una parte del árbol | Una puerta | Una flor | Los árboles también tienen hojas.
«La muñeca me duele.» ¿Qué es aquí «muñeca»? | Una parte del cuerpo | Un juguete | Una niña | Una pulsera | Está entre la mano y el brazo.
«Puse la carta en el buzón.» ¿Qué es aquí «carta»? | Un mensaje | Un naipe | La lista de comidas | Un cuento | También hay cartas para jugar.
«El ratón del ordenador no va.» ¿Qué es aquí «ratón»? | Un aparato | Un animal | Un queso | Una tecla | Se llama así porque se parece.
«Me pica la planta del pie.» ¿Qué es aquí «planta»? | La parte de abajo | Una flor | Un piso | Un dedo | «Planta» también es un piso o un ser vivo.
«Tienes que tocar la nota más aguda.» ¿De qué habla? | De música | De un examen | De un papel | De un cuchillo | «Nota» también es la de un examen o un mensaje corto.`);
export const LENGUA3 = [['la frase, mayúsculas y puntos', FRASE2, 'puntos', MIN], ['nombres de personas y cosas', NOMBRES2, 'nombres', MIN], ['pl, br, tr y otras parejas', TRABA, 'trabadas', MIN], ['escuchar y entender', oir2, 'escuchar', MIN], ['tipos de textos', TEXTOS, 'textos', MIN]];
export const LENGUA3B = [['palabras que van juntas', CAMPOS, 'campos', DES]];
export const LENGUA4 = [['decir cómo es', COMO, 'comoEs', MIN], ['qué hace y cuándo', CUANDO, 'cuando', MIN], ['ordenar y unir ideas', ENLACES, 'enlaces', MIN], ['hablar con respeto y lenguas', HABLAR, 'hablar', MIN], ['cuentos, poemas y teatro', CUENTOS, 'cuentos', MIN], ['pequeños y grandes: -ito, -azo', DIMI, 'diminutivos', MIN]];
export const LENGUA4B = [['palabras con dos significados', DOBLE2, 'dosSentidos', EXT]];

// ---------- Ciencias de la Naturaleza ----------
const COMER = banco(`
¿Qué merienda es mejor para casi todos los días? | Fruta y un bocadillo pequeño | Una bolsa de chuches | Un refresco y patatas | Solo galletas de chocolate | Los dulces son para de vez en cuando.
¿De qué grupo hay que comer más veces al día? | Frutas y verduras | Dulces | Patatas fritas | Refrescos | Tienen vitaminas y fibra.
¿Qué alimento nos ayuda a crecer? | El pescado | Los caramelos | El refresco | La gominola | El pescado, los huevos, la carne y las legumbres tienen proteínas.
¿De dónde vienen las lentejas? | De una planta | De un animal | De una mina | Del mar | Son legumbres, como los garbanzos.
¿Qué alimento es de origen animal? | El huevo | La manzana | El arroz | El tomate | Lo ponen las gallinas.
¿Cuántas horas necesita dormir más o menos un niño de 7 años? | Unas 10 | Unas 4 | Unas 6 | Unas 20 | Entre 9 y 12 horas cada noche.
¿Qué cena te deja dormir mejor? | Una cena ligera | Una cena muy grande y tarde | Un refresco de cola | Muchos dulces | Con el estómago muy lleno cuesta dormir.
Llevas mucho rato sentado. ¿Qué le va bien a tu cuerpo? | Levantarme y moverme | Seguir sentado | Mirar otra pantalla | No beber agua | Los músculos y los huesos necesitan movimiento.
¿Por qué hay que beber agua al correr? | Porque el cuerpo la pierde al sudar | Porque da alas | Porque llena la barriga | Porque enfría los zapatos | El sudor es agua que sale del cuerpo.
¿Qué plato tiene un poco de todo? | Arroz con verduras y pollo, y fruta | Pan con pan | Solo patatas fritas | Helado y tarta | Lleva cereal, verdura, proteína y fruta.`);
const SIENTO = banco(`
Se te rompe tu juguete favorito. ¿Cómo es normal sentirse? | Triste | Con sueño | Con hambre | Con frío | Es normal ponerse triste cuando perdemos algo.
Mañana hay excursión y no puedes parar quieto. ¿Qué sientes? | Ilusión | Asco | Pena | Aburrimiento | Esperas algo que te gusta.
Estás muy enfadado. ¿Qué te ayuda? | Respirar despacio | Pegar | Romper algo | Insultar | Al respirar despacio el cuerpo se calma.
Una compañera llora en el patio. ¿Qué haces? | Preguntarle qué le pasa | Reírme | Irme | Contárselo a todos riendo | Sentirse acompañado ayuda.
Tienes miedo por la noche. ¿Qué puedes hacer? | Contárselo a un adulto de confianza | Callarme siempre | Pensar que soy malo | No dormir nunca | Hablar del miedo lo hace más pequeño.
Alguien te abraza y no te gusta. ¿Qué haces? | Decir que no | Aguantarme siempre | Pedir perdón | Esconderlo | Tu cuerpo es tuyo. Puedes decir que no y contárselo a un adulto.
Un adulto te pide que guardes un secreto que te hace sentir mal. ¿Qué haces? | Contárselo a alguien de confianza | Guardarlo siempre | Olvidarlo | Echarme la culpa | Los secretos que hacen sentir mal no se guardan.
Un amigo tiene una idea distinta de la tuya. ¿Qué haces? | Escucharla | Enfadarme | Dejar de ser su amigo | Gritar más | Se puede ser amigo y pensar distinto.
Has perdido una partida. ¿Qué dices? | ¡Bien jugado! | ¡Has hecho trampa! | No juego más contigo | ¡Qué malo eres! | Perder también es parte del juego.
¿Quién puede llorar cuando está triste? | Cualquiera | Solo las niñas | Solo los bebés | Nadie | Todas las personas tenemos emociones.`);
const ADAPTA = banco(`
¿Para qué le sirve al pato tener piel entre los dedos? | Para nadar | Para volar | Para escarbar | Para oír | Sus patas son como remos.
¿Para qué le sirve al erizo tener púas? | Para defenderse | Para nadar | Para comer | Para dormir de pie | Se hace una bola y no lo pueden morder.
Un animal es del mismo color que las hojas. ¿Para qué le sirve? | Para que no lo vean | Para correr más | Para tener calor | Para cantar | Se llama camuflaje.
¿Por qué tienen los peces aletas? | Para moverse en el agua | Para andar | Para volar | Para agarrar cosas | Con ellas avanzan y giran.
¿Qué necesita todo animal del lugar donde vive? | Agua, comida y refugio | Una casa de ladrillo | Un coche | Luz eléctrica | Ese lugar se llama hábitat.
¿Qué hace el cactus para vivir con poca agua? | La guarda dentro | La compra | Se va de viaje | No la necesita nunca | Su tallo gordo guarda agua.
¿Qué le pasa a un bosque si tiramos basura? | Se ensucian el suelo y el agua | Crece más | Nada | Huele mejor | Los animales pueden comerla y enfermar.
Encuentras un nido con huevos. ¿Qué haces? | Mirarlo de lejos | Llevármelo | Tocar los huevos | Mover el nido | Si lo tocas, los padres pueden asustarse.
¿Cómo ayudan las abejas a las plantas? | Llevan polen de flor en flor | Se comen las raíces | Les quitan el sol | Las riegan | Gracias a eso muchas plantas dan fruto.
¿Qué diferencia hay entre una lagartija y una piedra? | La lagartija está viva y la piedra no | Ninguna | La piedra come | La piedra crece | Los seres vivos se alimentan, crecen y pueden tener crías. La materia inerte, no.
¿Qué nos dan los árboles? | Sombra, aire limpio y frutos | Ruido y humo | Plástico | Metal | Por eso los cuidamos.
En la excursión ves una flor muy bonita. ¿Qué haces? | Hacerle una foto y dejarla | Arrancarla | Pisarla | Arrancar todas | Así la ven los demás y puede dar semillas.`);
const CIENTIFICO = banco(`
¿Con qué ves más grande una hormiga? | Con una lupa | Con una regla | Con un termómetro | Con un reloj | La lupa aumenta el tamaño de lo que miras.
¿Con qué mides si hace frío o calor? | Con un termómetro | Con una lupa | Con una balanza | Con una regla | Mide la temperatura.
¿Con qué sabes qué piedra pesa más? | Con una balanza | Con un termómetro | Con una lupa | Con un embudo | La balanza compara lo que pesan.
Quieres saber qué cosas flotan. ¿Qué haces? | Probar a meterlas en agua | Elegir la más bonita | Preguntar a la suerte | Pintarlas | Probar y mirar es experimentar.
Antes del experimento dices: «Creo que el corcho flotará». ¿Qué es eso? | Una predicción | Un resultado | Un error | Una medida | Es lo que piensas que va a pasar.
Riegas una planta y otra no, para ver qué pasa. ¿Qué más debe ser igual? | La luz y la maceta | Nada | El nombre | El color del agua | Así sabes que el cambio es por el agua.
¿Para qué apuntas lo que ves cada día? | Para recordarlo y compararlo | Para gastar papel | Para inventarlo | Para que sea bonito | Los datos apuntados no se olvidan.
Tu predicción no se cumple. ¿Qué pasa? | Que has aprendido algo nuevo | Que eres malo en ciencias | Que hay que mentir | Que no vale la ciencia | En ciencia equivocarse ayuda a aprender.
¿Qué animales pones en el mismo grupo por tener plumas? | Loro y gallina | Loro y gato | Gato y pez | Pez y gallina | Clasificar es juntar por algo que tienen igual.
¿Quién puede ser científico? | Cualquier persona | Solo los hombres | Solo los mayores de 80 años | Solo quien lleva gafas | Hay científicas y científicos de todo el mundo.`);
const VERDES = banco(`
¿Qué planta tiene el tallo grueso y duro, llamado tronco? | El árbol | La hierba | La amapola | El trébol | El tronco es un tallo de madera.
¿Qué planta tiene el tallo fino y blando? | La hierba | El pino | El olivo | El romero | Las hierbas son bajas y tienen el tallo blando.
¿Qué planta es más baja que un árbol y tiene ramas desde el suelo? | El arbusto | La hierba | El alga | El pino | El romero es un arbusto.
¿Qué sale primero de una semilla? | La raíz | La flor | El fruto | El tronco | Primero sale la raíz, que busca agua.
¿Qué hay dentro de casi todos los frutos? | Semillas | Hojas | Raíces | Flores | De ellas pueden nacer plantas nuevas.
Un árbol que pierde las hojas en otoño es de hoja… | caduca | perenne | verde | dura | «Caduca» quiere decir que se cae.
¿Qué necesita una planta además de agua y luz? | Aire | Zapatos | Leche | Juguetes | Las plantas también respiran.
¿Qué parte comemos de una zanahoria? | La raíz | La flor | La semilla | La hoja | Crece bajo tierra.
¿Qué parte comemos de una lechuga? | Las hojas | La raíz | El fruto | La semilla | Son grandes y verdes.
¿Qué árbol da limones? | El limonero | El olivo | El almendro | El pino | En la huerta de Murcia hay muchos.
Una planta está siempre en un armario oscuro. ¿Qué le pasa? | Se pone débil y amarilla | Crece más sana | Da más flores | Nada | Le falta la luz para fabricar su alimento.`);
const MATER = banco(`
¿Cómo es el vidrio de una ventana? | Duro y transparente | Blando y opaco | Flexible y opaco | Blando como la lana | Deja pasar la luz, pero se rompe con un golpe.
¿Qué material se estira y vuelve a su forma? | La goma | La madera | El vidrio | La piedra | Se dice que es elástica.
¿De qué harías un abrigo para el frío? | De lana | De papel | De vidrio | De metal | La lana guarda el calor.
¿De qué harías las ruedas de una bici? | De goma | De papel | De vidrio | De algodón | La goma agarra y amortigua.
¿Qué material sale de un animal? | La lana | El plástico | El algodón | El vidrio | Viene de las ovejas.
¿Qué material sale de una planta? | El algodón | La lana | El hierro | El cuero | La planta del algodón da unas bolas blancas.
¿Qué material fabrican las personas? | El plástico | La madera | La piedra | La lana | Se hace en fábricas, casi siempre con petróleo.
¿Por qué se hacen ollas de metal? | Porque dejan pasar bien el calor | Porque son blandas | Porque son transparentes | Porque flotan | Así la comida se calienta.
¿Por qué no se hace un paraguas de papel de cocina? | Porque se moja y se rompe | Porque pesa mucho | Porque es muy duro | Porque da calor | Ese papel absorbe el agua.
¿Qué es frágil? | Un vaso de vidrio | Una pelota de goma | Un cojín | Una manta | Frágil es lo que se rompe con facilidad.
¿Qué puedes doblar sin romperlo? | Un trapo | Un plato | Una piedra | Una bombilla | La tela es flexible.`);
const MEZCLA = banco(`
Echas azúcar en la leche y remueves. ¿Qué pasa? | Se mezcla y deja de verse | Se queda flotando entera | La leche se hace hielo | Desaparece y ya no sabe dulce | El azúcar se disuelve: sigue ahí y la leche sabe dulce.
Mezclas garbanzos y arroz. ¿Se distinguen? | Sí, se ven las dos cosas | No, parecen una sola | Se convierten en agua | Se hacen de metal | En esa mezcla puedes ver cada parte.
¿Cómo separas las piedras de la arena? | Con un colador | Con un imán | Con un ventilador | Con agua caliente | La arena pasa por los agujeros y las piedras no.
¿Cómo separas clips de metal y botones de plástico? | Con un imán | Con un colador muy fino | Con azúcar | Con luz | El imán atrae los clips de acero.
Dejas agua con sal al sol muchos días. ¿Qué queda? | La sal | El agua | Nada | Arena | El agua se va al aire y la sal se queda. Así se hace en las salinas de San Pedro del Pinatar.
¿Qué no se mezcla con el agua? | El aceite | La sal | El azúcar | La leche | El aceite se queda arriba.
¿Qué es una mezcla? | Una ensalada | Un vaso de agua sola | Una barra de hierro | Un cubito de hielo | Junta lechuga, tomate y otras cosas.
¿Cómo sacas los macarrones del agua? | Con un escurridor | Con un imán | Con una lupa | Con sal | El agua pasa por los agujeros.
Mezclas pintura azul y amarilla. ¿Qué color sale? | Verde | Rojo | Negro | Blanco | Azul y amarillo dan verde.
Echas sal en el agua y remueves. ¿Cómo se ve la mezcla? | Igual por todas partes | Con trozos de colores | Como una ensalada | Como una piedra | No se distingue la sal: es una mezcla homogénea.
En una ensalada distingues el tomate y la lechuga. ¿Qué mezcla es? | Heterogénea | Homogénea | Pura | «Heterogénea» quiere decir que se ven sus partes.
Encuentras un líquido en una botella sin etiqueta. ¿Qué haces? | No tocarlo y avisar | Olerlo de cerca | Probarlo | Mezclarlo con otro | Algunos productos de casa son peligrosos.`);
const LUZ2 = banco(`
¿Qué da luz natural? | El Sol | Una linterna | Una vela | Una pantalla | El Sol es una estrella. Lo demás lo fabricamos.
¿Qué da luz artificial? | Una bombilla | El Sol | Una estrella | Un relámpago | La fabrican las personas.
¿Cuándo aparece tu sombra? | Cuando tu cuerpo tapa la luz | Cuando no hay nada de luz | Cuando duermes | Cuando saltas | Detrás de ti queda una zona sin luz.
¿Qué deja pasar la luz? | Un cristal limpio | Una puerta de madera | Una pared | Un libro | El cristal limpio es transparente.
¿Por qué no se mira al Sol? | Porque daña los ojos | Porque se apaga | Porque da sueño | Porque se enfada | Su luz es demasiado fuerte.
¿Qué notas si pones la mano en un tambor que suena? | Que vibra | Que se enfría | Que brilla | Que se moja | El sonido nace cuando algo vibra.
¿Qué sonido es muy fuerte? | Una sirena | Un susurro | Una hoja que cae | Un gato que duerme | La sirena se oye desde lejos.
¿Qué sonido es más agudo? | El de un silbato | El de un tambor grande | El de un trueno | El de un camión | Los agudos son finos, como un pitido.
¿Qué hace el ruido muy fuerte durante mucho rato? | Daña los oídos | Limpia los oídos | Ayuda a dormir | Nada | Por eso los auriculares van bajitos.
Sales de una habitación. ¿Qué haces con la luz? | Apagarla | Dejarla encendida | Encender otra | Taparla con una tela | Así no se gasta energía.
¿Qué necesita una linterna para encender? | Pilas | Agua | Viento | Arena | Las pilas guardan la energía.`);
const ESTRUC = banco(`
¿Qué torre se cae menos? | La que es ancha por abajo | La que es ancha por arriba | La que está torcida | La de una sola pieza muy fina | Una base ancha la hace estable.
¿Para qué sirve un puente? | Para pasar por encima de algo | Para guardar agua | Para volar | Para dormir | Cruza ríos, vías o carreteras.
Doblas un papel como un acordeón. ¿Qué pasa? | Aguanta más peso | Aguanta menos | Se hace de metal | Se moja | Los pliegues lo hacen más resistente.
¿Qué parte de una casa la sujeta desde el suelo? | Los cimientos | El tejado | La ventana | La chimenea | Están debajo y no se ven.
¿Qué parte de tu cuerpo hace de estructura? | El esqueleto | El pelo | La piel | La lengua | Sostiene el cuerpo como las vigas una casa.
¿Qué silla es más estable? | La de cuatro patas iguales | La de una pata muy fina | La que tiene una pata rota | La que tiene una pata más corta | Se apoya bien por todos los lados.
¿Qué unes para construir una torre firme de bloques? | Bloques cruzados unos sobre otros | Un bloque encima de otro sin cuidado | Solo bloques redondos | Bloques mojados | Cruzados se sujetan entre sí.
Vas a construir un puente de cartón. ¿Qué haces primero? | Pensarlo y dibujarlo | Tirarlo | Ponerle un coche encima | Pintarlo | Un proyecto empieza con un plan.
Pruebas tu puente y se hunde. ¿Qué haces? | Cambiar algo y probar otra vez | Rendirme | Esconderlo | Enfadarme con el equipo | Se prueba, se mejora y se vuelve a probar.`);
const APARATO = banco(`
¿Qué máquina enfría los alimentos? | La nevera | El horno | La plancha | La tostadora | El frío hace que duren más.
¿Qué aparato funciona sin electricidad? | Unas tijeras | Una tele | Un ordenador | Una nevera | Las mueves con la mano.
¿Con qué energía se mueve una bicicleta sin motor? | Con la fuerza de tus piernas | Con gasolina | Con pilas | Con carbón | Al pedalear mueves las ruedas.
¿Qué se hace con un enchufe? | No meter nunca los dedos ni objetos | Tocarlo mojado | Meter un lápiz | Echarle agua | La electricidad puede hacer mucho daño.
¿Para qué sirve el teclado? | Para escribir en el ordenador | Para oír música | Para imprimir | Para hacer fotos | Cada tecla pone una letra o un número.
¿Cómo se llama una lista de pasos para que un robot haga algo? | Programa | Dibujo | Batería | Pantalla | Programar es dar órdenes en orden. Puedes probarlo con el robot Tuerca.
Un robot recibe: «avanza, avanza, gira». ¿Qué hace lo último? | Girar | Avanzar | Pararse antes de empezar | Volver | Las órdenes se siguen en orden.
Una página te pide tu dirección. ¿Qué haces? | Avisar a un adulto | Escribirla | Inventar una contraseña | Decir la del vecino | Tus datos no se dan en internet.
¿Cuánto rato de pantalla es mejor? | Un rato corto, acordado en casa | Todo el día | Toda la noche | Mientras cruzo la calle | Hay que dejar tiempo para jugar, dormir y moverse.
Tu tableta quema mucho. ¿Qué haces? | Dejarla y avisar a un adulto | Taparla con una manta | Mojarla | Seguir jugando | Puede estropearse o hacer daño.`);
const CICLO = banco(`
¿En qué se convierte una oruga? | En una mariposa | En una rana | En un gusano más grande | En un pájaro | Antes pasa un tiempo dentro de una crisálida.
¿Cómo se llama la cría de la rana, que vive en el agua y tiene cola? | Renacuajo | Oruga | Polluelo | Alevín | Después le salen patas y pierde la cola.
¿Cuál es el orden de la vida de una gallina? | Huevo, pollito, gallina | Pollito, huevo, gallina recién nacida | Gallina, pollito, huevo roto | Huevo, gallina, pollito | Nace de un huevo y crece.
¿Cuál es el orden de la vida de una planta? | Semilla, planta pequeña, flor, fruto | Flor, semilla, raíz seca, tallo | Fruto, flor, semilla, planta pequeña | Planta pequeña, semilla, fruto, flor | Y del fruto salen semillas otra vez.
¿Qué tienen en común todos los seres vivos? | Nacen, crecen y mueren | Vuelan | Tienen patas | Ponen huevos | Muchos, además, tienen crías.
¿Cuál es el orden de la vida de una persona? | Bebé, niña, adulta, anciana | Niña, bebé, anciana, adulta | Adulta, niña, bebé, anciana | Bebé, adulta, niña, anciana | Vamos cumpliendo años en ese orden.
¿Qué animal nace del vientre de su madre? | El perro | La gallina | La rana | La tortuga | Los perros son mamíferos.
¿Qué animal nace de un huevo? | La tortuga | El gato | El caballo | La ballena | Pone sus huevos en la arena.
¿Qué hace una oruga casi todo el tiempo? | Comer hojas | Volar | Nadar | Cantar | Necesita crecer antes de cambiar.
Un renacuajo respira en el agua. ¿Y la rana adulta? | También puede respirar fuera | Solo respira en el agua | No respira | Respira por las orejas | De mayor tiene pulmones y respira también por la piel.`);
export const NATURA3 = [['comer, dormir y moverse', COMER, 'comer2', MIN], ['lo que siento y mi cuerpo', SIENTO, 'emociones', MIN], ['adaptarse y cuidar la naturaleza', ADAPTA, 'adaptarse', MIN], ['mirar como en la ciencia', CIENTIFICO, 'cientifico', MIN]];
export const NATURA3B = [['árboles, arbustos y hierbas', VERDES, 'arboles', DES]];
export const NATURA4 = [['cómo son los materiales', MATER, 'materiales', MIN], ['mezclar y separar', MEZCLA, 'mezclar', MIN], ['la luz y el sonido', LUZ2, 'luzSonido', MIN], ['construir con cabeza', ESTRUC, 'construir', MIN], ['aparatos y programas', APARATO, 'aparatos2', MIN]];
export const NATURA4B = [['crecer y cambiar', CICLO, 'crecer', EXT]];

// ---------- Ciencias Sociales ----------
const CIELO = banco(`
¿Qué nos da luz y calor durante el día? | El Sol | La Luna | Una nube | Una farola | El Sol es la estrella que tenemos más cerca.
¿Qué forma tiene la Tierra? | Parecida a una pelota | Plana como un plato | Cuadrada | De triángulo | Es casi redonda.
¿Por qué hay día y noche? | Porque la Tierra gira | Porque el Sol se apaga | Porque las nubes tapan el Sol | Porque la Luna empuja al Sol | Cuando nuestro lado mira al Sol, es de día.
Aquí es de día. ¿Qué pasa al otro lado de la Tierra? | Que es de noche | Que también es de día | Que no hay cielo | Que nieva siempre | El Sol solo ilumina un lado.
¿Tiene luz propia la Luna? | No, refleja la del Sol | Sí, como una bombilla | Solo en verano | Solo los lunes | La vemos porque el Sol la ilumina.
¿Por qué no se ve siempre la Luna entera? | Porque a veces solo vemos una parte iluminada | Porque se rompe | Porque se la comen las nubes | Porque encoge | Cada noche cambia un poco lo que vemos.
¿Cómo se llama el planeta donde vivimos? | La Tierra | La Luna | El Sol | Marte | Vivimos en la Tierra.
¿Qué hay más en la superficie de la Tierra? | Agua | Tierra firme | Hielo | Bosques | Por eso desde el espacio se ve azul.
Por la mañana el Sol sale por un lado. ¿Dónde se pone por la tarde? | Por el lado contrario | Por el mismo lado | No se pone | Debajo de la mesa | Sale por el este y se pone por el oeste.
¿Qué vemos en el cielo sobre todo de noche? | Las estrellas | El arcoíris | El Sol | Las sombras de los árboles | De día la luz del Sol no deja verlas.`);
const NORMA = banco(`
¿Para qué sirven las normas de clase? | Para convivir y aprender mejor | Para fastidiar | Para que mande uno solo | Para nada | Si todos las cumplen, todos están a gusto.
Tenéis un problema en un juego. ¿Qué hacéis? | Hablar y buscar un acuerdo | Pegarnos | Romper el juego | Echar a uno | Hablando se arregla casi todo.
¿A qué tienen derecho todos los niños y niñas? | A ir al colegio y a jugar | A conducir | A no comer nunca verdura | A mandar en todos | También a que los cuiden y a tener médico.
¿Quién puede jugar al fútbol? | Quien quiera | Solo los niños | Solo los mayores | Solo los altos | Los juegos son de todas y de todos.
¿Quién tiene que recoger la mesa en casa? | Quienes viven allí, entre todos | Solo mamá | Solo la abuela | Solo las niñas | Las tareas de casa son de todos.
¿Qué es una norma de la biblioteca? | Hablar bajito | Correr | Gritar | Pintar en los libros | Así los demás pueden leer.
Una niña nueva viene de otro país. ¿Qué es justo? | Tratarla como a los demás | No dejarla jugar | Reírse de su nombre | Hablarle mal | Todas las personas merecemos respeto.
En tu clase hay un niño gitano y una niña de familia marroquí. ¿Qué podéis hacer? | Conocer sus fiestas y contar las vuestras | No hablarles | Burlaros de ellos | Pedirles que no las cuenten | Aprendemos unos de otros. Reírse de alguien por su origen es discriminar.
¿Quién puede ser bombera, enfermero, piloto o maestra? | Cualquier persona que se prepare | Solo los hombres | Solo las mujeres | Solo los altos | Los trabajos no son de chicos ni de chicas.
La clase elige el nombre del pez. ¿Cómo lo decidís? | Votando | Gritando más | Lo decide el más fuerte | No se puede decidir | En una votación cuentan todas las opiniones.
Rompes sin querer el lápiz de otro. ¿Qué haces? | Se lo digo y le pido perdón | Lo escondo | Digo que ha sido otro | Me voy | Decir la verdad ayuda a arreglarlo.
Ves que a un niño le quitan siempre el bocadillo. ¿Qué haces? | Decírselo a un adulto | Mirar a otro lado | Reírme | Hacer lo mismo | Pedir ayuda para otro no es ser chivato.
Un compañero va en silla de ruedas. ¿Qué hacéis en el recreo? | Pensar juegos para todos | Jugar sin él | Mirarlo de lejos | Empujar su silla sin preguntar | Y si quiere ayuda, se le pregunta antes.`);
const TIEMPO2 = banco(`
Hoy hay nubes negras y caen gotas. ¿Qué tiempo hace? | Lluvioso | Soleado | Nevado | Caluroso | Cuando caen gotas, llueve.
¿Qué mide el termómetro de la calle? | La temperatura | La lluvia | La hora | El ruido | Dice los grados que hace.
En el mapa del tiempo ves un sol. ¿Qué quiere decir? | Que estará despejado | Que lloverá | Que nevará | Que habrá niebla | Los dibujos dicen qué tiempo hará.
¿Qué ropa llevas si van a caer 2 grados? | Abrigo, gorro y guantes | Bañador | Sandalias | Camiseta de tirantes | Con 2 grados hace mucho frío.
¿Qué mueve las hojas de los árboles y las cometas? | El viento | La lluvia | La Luna | El calor | El viento es aire que se mueve.
¿Cómo es casi siempre el verano en Murcia? | Caluroso y con poca lluvia | Frío y con nieve | Muy lluvioso | Con niebla todos los días | Por eso hay que cuidar mucho el agua.
Hay tormenta con rayos. ¿Dónde te pones? | Dentro de casa | Debajo de un árbol | En la piscina | En lo alto de un monte | Los rayos suelen caer en lo más alto.
Es verano y son las 3 de la tarde. ¿Qué es mejor? | Estar a la sombra y beber agua | Correr al sol | Llevar abrigo | No beber nada | A esa hora el sol es muy fuerte.
Una rambla está seca y empieza a llover muy fuerte. ¿Qué haces? | Alejarme de ella | Jugar dentro | Cruzarla corriendo | Sentarme en medio | Puede llenarse de agua de golpe.
¿Qué estación va después del invierno? | La primavera | El verano | El otoño | Otra vez el invierno | Invierno, primavera, verano y otoño.`);
const SENAL = banco(`
Una señal redonda con el borde rojo quiere decir… | Que algo está prohibido o limitado | Que hay un parque | Que hay helados | Que se acaba la calle | El rojo avisa de una prohibición.
Una señal de triángulo con el borde rojo quiere decir… | Peligro, ten cuidado | Hospital | Aparcamiento | Prohibido hablar | Avisa de algo peligroso cerca.
Una señal azul tiene dibujada una persona sobre unas rayas. ¿Qué marca? | Un paso de peatones | Una piscina | Una parada de autobús | Una escalera | Por ahí se cruza.
El semáforo de peatones parpadea en verde y aún estás en la acera. ¿Qué haces? | Esperar al siguiente | Cruzar corriendo | Cruzar despacio | Sentarme en la calzada | Está a punto de ponerse rojo.
Vas en bici por la calle. ¿Qué llevas en la cabeza? | El casco | Los auriculares | Una gorra | Nada | El casco protege la cabeza.
¿Por qué lado del coche es mejor bajar? | Por el de la acera | Por el de la calzada | Por el maletero | Por cualquiera | Así no pasa ningún coche a tu lado.
Un coche sale de un garaje y cruza la acera. ¿Qué haces? | Parar y dejar que salga | Pasar corriendo | Sentarme | Cerrar los ojos | Quizá no te ha visto.
¿Dónde juegas a la pelota? | En el parque o en el patio | En la calzada | En un aparcamiento | En la vía del tren | Lejos de los coches.
¿Qué vehículo tiene que dejar paso a la ambulancia con sirena? | Todos | Solo las bicis | Solo los autobuses | Ninguno | Lleva a alguien que necesita ayuda.
En el patinete, ¿qué haces al cruzar un paso de peatones? | Bajarme y cruzar andando | Cruzar más rápido | Cruzar mirando al suelo | Cruzar con los ojos cerrados | Andando te ven y te paras mejor.`);
const PAISAJE = banco(`
¿Qué paisaje ha hecho la naturaleza? | Una montaña | Una ciudad | Una carretera | Un puerto | Es un elemento natural.
¿Qué han construido las personas? | Un puente | Un río | Una montaña | Una playa | Es un elemento humano del paisaje.
¿Qué ves en un paisaje de costa? | El mar y la playa | Solo montañas con nieve | Un desierto sin agua | Un bosque sin mar | La costa es donde se juntan la tierra y el mar.
¿Qué ves en un paisaje de montaña? | Picos y laderas | Olas y barcos | Edificios muy altos | Una playa | El punto más alto es la cima.
¿Cómo es una llanura? | Un terreno llano | Un terreno muy alto | Agua salada | Un agujero | Es fácil cultivar en ella.
¿Qué mar baña la Región de Murcia? | El Mediterráneo | El Cantábrico | El Atlántico | El Pacífico | Moja las playas de Águilas, Mazarrón o Cartagena.
¿Qué es un río? | Agua que corre hacia el mar o hacia otro río | Agua quieta | Una montaña larga | Una carretera | El Segura pasa por Murcia.
¿Qué se cultiva en la huerta de Murcia? | Limones y verduras | Pingüinos | Plátanos de nieve | Pescado | La huerta se riega con el agua del río.
¿Qué paisaje tiene muchos edificios y coches? | La ciudad | El campo | La montaña | El fondo del mar | Allí vive mucha gente junta.
¿Qué estropea un paisaje? | Tirar basura | Plantar árboles | Mirarlo | Pasear por el camino | La basura daña el suelo y a los animales.
¿Qué cambia un paisaje? | Construir una carretera | Hacerle una foto | Dibujarlo | Dormir la siesta | Las personas transformamos los paisajes.`);
const PUEBLO2 = banco(`
¿Quién dirige el ayuntamiento? | El alcalde o la alcaldesa | El cartero | La maestra | El rey | Lo ayudan los concejales.
¿Dónde trabaja la alcaldesa? | En el ayuntamiento | En la farmacia | En la panadería | En el cine | Desde allí se organiza el municipio.
¿Quién ordena el tráfico en un pueblo? | La policía local | El panadero | La médica | El jardinero | También ayuda a las personas.
¿Quién mantiene limpias las calles? | El servicio de limpieza | Los bomberos | Los maestros | Los pilotos | Y todos, si usamos la papelera.
¿Con qué se pagan el parque y las farolas? | Con dinero que ponemos entre todos | Con caramelos | No cuestan nada | Con cromos | Son los impuestos: sirven para lo que usamos todos.
¿Qué es un pueblo? | Una localidad con menos gente que una ciudad | Un país | Un planeta | Un edificio | Las dos tienen calles, casas y vecinos.
Se rompe una farola en tu calle. ¿A quién se avisa? | Al ayuntamiento | Al colegio de otra ciudad | A la frutería | A nadie | Se ocupa de las cosas de la calle.
¿Qué sitio es de todos? | La biblioteca pública | Mi habitación | El coche del vecino | La casa de mi tía | «Pública» quiere decir que es para todas las personas.
¿Dónde te subes a un tren? | En la estación | En el puerto | En el aeropuerto | En la farmacia | Allí paran los trenes.
¿A qué sitio va la gente a curarse cuando está muy enferma? | Al hospital | Al mercado | Al ayuntamiento | Al museo | Hay médicas, enfermeros y aparatos especiales.`);
const CUIDAR = banco(`
¿Qué quiere decir reutilizar? | Usar algo otra vez | Tirarlo | Comprar otro | Quemarlo | Un bote vacío puede ser un lapicero.
¿Qué quiere decir reducir la basura? | Tirar menos cosas | Tirar más cosas | Hacer bolas de papel | Mover la basura | Lo mejor es no hacer basura.
¿Qué gasta menos agua? | Una ducha corta | Un baño hasta arriba | Dejar correr el grifo | Lavar la acera con manguera | En la Región de Murcia llueve poco.
¿Con qué vas a comprar para no gastar plástico? | Con una bolsa de tela | Con diez bolsas nuevas | Con una caja de cristal | Con nada, que me den bolsas | La de tela se usa muchas veces.
Te sobra media hoja en blanco. ¿Qué haces? | La guardo para dibujar | La tiro | La rompo | La mojo | Así se cortan menos árboles.
Se te queda pequeño el abrigo. ¿Qué haces? | Darlo a quien le sirva | Tirarlo al suelo | Cortarlo | Esconderlo | Otra persona lo puede usar.
Antes de comprar un juguete, ¿qué piensas? | Si de verdad lo quiero y lo usaré | Nada | En comprar dos iguales | En romper el que tengo | Pensar antes evita gastar en lo que no usamos.
¿Qué necesitamos de verdad para vivir? | Comida, agua y una casa | Un juego nuevo | Chuches | Unas zapatillas de moda | Lo demás puede gustarnos, pero no es necesario.
¿Cómo vas al colegio si está cerca, para no contaminar? | Andando con un adulto | En coche | En avión | En moto | Andar no echa humo.
Ves que alguien pega a un perro. ¿Qué haces? | Avisar a un adulto | Reírme | Pegarle yo también | Mirar a otro lado | Maltratar a un animal está mal y está prohibido.
La nevera pita porque está abierta. ¿Qué haces? | Cerrarla | Abrirla más | Desenchufar la tele | Nada | Abierta gasta más electricidad.`);
const ORIENTA = () => { if (Math.random() < .5) return ORIENTA_F(); const Q = ['El colegio', 'El parque', 'El museo', 'La farmacia'], p = shuffle([...Array(16).keys()]).slice(0, 4), fig = { fig: ['plano', ...p] }, t = rnd(0, 1), v = p.map(x => t ? Math.floor(x / 4) : x % 4), m = Math.random() < .5, best = m ? Math.min(...v) : Math.max(...v); if (v.filter(x => x === best).length > 1) return ORIENTA(); const i = v.indexOf(best), d = t ? (m ? 'arriba' : 'abajo') : m ? 'a la izquierda' : 'a la derecha'; return mc(`Mira el plano. ¿Qué está más ${d}?`, Q[i], Q, `${Q[i]} es lo que está más ${d}.`, fig); };
const ORIENTA_F = banco(`
¿Cómo se ve una clase en un plano? | Desde arriba | De frente | Desde abajo | Con los ojos cerrados | Un plano es un dibujo visto desde arriba.
¿Qué mano levantas si te piden la contraria a la izquierda? | La derecha | La izquierda | Ninguna | Un pie | Izquierda y derecha son los dos lados.
Vas hacia el colegio y giras a la derecha. A la vuelta, por el mismo sitio, ¿hacia dónde giras? | A la izquierda | A la derecha | No giro | Hacia arriba | Al volver, los lados cambian.
¿Qué te ayuda a encontrar una calle que no conoces? | Un plano | Un cuento | Una receta | Una balanza | El plano dice dónde están las calles.
Le explicas a una amiga cómo llegar a tu casa. ¿Qué le dices? | Por dónde girar y qué verá | De qué color es tu cama | Qué has comido | Cuántos años tienes | Las tiendas y los parques ayudan a no perderse.
En un plano, ¿qué es la leyenda? | Lo que explica qué significa cada dibujo | Un cuento antiguo | El título de un libro | Una calle | Por ejemplo, una cruz puede ser la farmacia.`);
const MIREGION = banco(`
¿Cómo se llama nuestra comunidad autónoma? | Región de Murcia | Andalucía | Comunidad Valenciana | Castilla-La Mancha | Murcia es también el nombre de su capital.
¿De qué país forma parte la Región de Murcia? | De España | De Francia | De Portugal | De Italia | España tiene 17 comunidades autónomas.
¿Qué ciudad de la Región tiene un puerto muy importante? | Cartagena | Yecla | Caravaca | Jumilla | Está junto al Mediterráneo.
¿De qué color es la bandera de la Región de Murcia? | Rojo carmesí | Azul | Verde | Amarilla | Lleva cuatro castillos y siete coronas.
¿Qué río pasa por la ciudad de Murcia? | El Segura | El Ebro | El Tajo | El Miño | Riega la huerta.
¿En qué fiesta se viste la gente de huertano y huertana? | En el Bando de la Huerta | En el Carnaval de Águilas | En Nochevieja | En Halloween | Se celebra en Murcia en primavera.
¿Qué fiesta recuerda en Cartagena a dos pueblos antiguos? | Carthagineses y Romanos | El Bando de la Huerta | Los Reyes Magos | El Día del Libro | Se celebra en septiembre.
¿Cómo se llama la laguna salada que hay junto al mar en la Región? | Mar Menor | Mar Rojo | Lago Ness | Mar Negro | Una franja de tierra, La Manga, la separa del mar.
¿Cuándo es el Día de la Región de Murcia? | El 9 de junio | El 25 de diciembre | El 1 de enero | El 14 de febrero | Ese día recuerda la ley de nuestra autonomía.
¿Qué dulce de Murcia se hace con una hoja de limonero? | El paparajote | El turrón | La ensaimada | El mazapán | La hoja se quita: solo se come la masa.`);
const PASADO2 = banco(`
¿Para qué construían castillos hace muchos siglos? | Para defenderse | Para guardar coches | Para ir de compras | Para ver la tele | Desde lo alto vigilaban y se protegían.
¿Dónde pintaban animales las personas de la Prehistoria? | En las paredes de las cuevas | En los móviles | En las pantallas | En los autobuses | En Cieza y en Yecla hay pinturas muy antiguas.
¿Quiénes hicieron el teatro antiguo que se visita en Cartagena? | Los romanos | Los piratas | Los astronautas | Los dinosaurios | Tiene unos dos mil años.
¿Dónde se guardan y se enseñan objetos antiguos? | En un museo | En una gasolinera | En una frutería | En un estadio | Los museos los cuidan para todos.
¿Quién busca objetos antiguos bajo la tierra? | La arqueóloga | La panadera | La dentista | La cartera | Excava con mucho cuidado.
Encuentras una moneda muy antigua en el campo. ¿Qué haces? | Avisar a un adulto y no mover nada | Venderla | Romperla | Tirarla al río | Los restos antiguos son de todos.
¿Qué pasó antes? | Se pintaron las cuevas | Se inventó el móvil | Se inventó el tren | Se inventó la tele | Las pinturas de las cuevas tienen miles de años.
¿Convivieron las personas con los dinosaurios gigantes? | No, ya habían desaparecido | Sí, los montaban | Sí, eran sus mascotas | Sí, vivían en castillos | Desaparecieron millones de años antes.
¿Con qué hacían sus herramientas las primeras personas? | Con piedra, hueso y madera | Con plástico | Con cristal de móvil | Con pilas | Aún no conocían los metales.
¿Qué es más antiguo: tu abuelo o un castillo? | Un castillo | Mi abuelo | Nacieron el mismo día | Los castillos tienen cientos de años.`);
const PERSONAS = banco(`
¿Quién inventó el autogiro, un abuelo del helicóptero? | Juan de la Cierva | Isaac Peral | Francisco Salzillo | Cristóbal Colón | Nació en Murcia. Su aparato volaba con aspas que giraban.
¿Qué construyó Isaac Peral, nacido en Cartagena? | Un submarino | Un cohete | Un castillo | Un tren | Se movía con electricidad y se puede ver en Cartagena.
¿Qué hacía el murciano Francisco Salzillo? | Esculturas | Aviones | Películas | Barcos | Muchas de sus figuras salen en la Semana Santa de Murcia.
¿Qué era Carmen Conde, nacida en Cartagena? | Escritora | Astronauta | Futbolista | Reina | Fue la primera mujer académica de número en la Real Academia Española.
¿A qué se dedicó Marie Curie? | A la ciencia | Al fútbol | A la cocina | A la moda | Ganó dos premios Nobel.
¿Qué hizo Neil Armstrong en 1969? | Pisar la Luna | Inventar la rueda | Pintar una cueva | Construir una pirámide | Fue la primera persona que pisó la Luna.
¿Quiénes han hecho cosas importantes en la historia? | Mujeres y hombres | Solo los hombres | Solo los reyes | Solo los ricos | A veces no se ha contado lo que hicieron las mujeres.
Quieres saber cómo era tu calle hace 60 años. ¿A quién preguntas? | A una vecina mayor | A un bebé | A mi gato | A nadie | Lo que cuentan los mayores también es historia.
¿Cómo viajaba la gente antes de los trenes y los coches? | A pie, en carro o a caballo | En avión | En metro | En patinete eléctrico | Los viajes eran muy largos.
¿Dónde lavaba la ropa mucha gente antes de la lavadora? | En el lavadero o en el río | En la nevera | En el horno | En la escuela | Se lavaba a mano, y casi siempre lo hacían las mujeres.`);
const MUNDO = banco(`
¿Qué país está al lado de España? | Portugal | Japón | Australia | Brasil | También Francia y Andorra, al norte.
España es un país de… | Europa | Asia | América | Oceanía | Europa es uno de los continentes de la Tierra.
¿Qué ciudad es la capital de nuestro país? | Madrid | Murcia | París | Lisboa | Madrid está en el centro del país.
¿Qué es más grande? | Un continente | Un país | Una ciudad | Un barrio | En un continente suele haber muchos países.
¿Qué es más pequeño? | Un pueblo | Una región | Un país | Un continente | Los pueblos están dentro de las regiones.
¿Qué hay entre Europa y América? | Un océano | Un río | Una montaña | Un puente | Es el océano Atlántico.
¿Dónde hace muchísimo frío todo el año? | En la Antártida | En Murcia | En el Sáhara | En el Caribe | Está cubierta de hielo.
¿Qué objeto representa la Tierra entera y es redondo? | El globo terráqueo | El plano de una calle | La brújula | El reloj | «Terráqueo» viene de tierra y agua.
¿Qué ciudad es la capital de Francia? | París | Londres | Roma | Lisboa | Allí está la torre Eiffel.
Para ir de España a las islas Canarias, ¿qué puedes usar? | Un barco o un avión | Un tren | Una bici | Un autobús sin barco | Canarias son islas de España en el Atlántico.`);
export const SOCIALES3 = [['normas, derechos y acuerdos', NORMA, 'normas', MIN], ['el día, la noche y el cielo', CIELO, 'cielo', MIN], ['el tiempo que hace', TIEMPO2, 'meteo', MIN], ['señales y calle segura', SENAL, 'senales', MIN]];
export const SOCIALES4 = [['los paisajes', PAISAJE, 'paisajes', MIN], ['mi pueblo o mi ciudad', PUEBLO2, 'pueblo2', MIN], ['gastar menos y cuidar', CUIDAR, 'cuidar', MIN], ['no perderse: el plano', ORIENTA, 'orientarse', MIN], ['huellas del pasado', PASADO2, 'huellas', MIN]];
export const SOCIALES4B = [['nuestra Región', MIREGION, 'miRegion', DES], ['personas que dejaron huella', PERSONAS, 'personas', DES], ['mi país y el mundo', MUNDO, 'mundo2', EXT]];
