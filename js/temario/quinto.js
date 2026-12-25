// 5.º de primaria: temas añadidos en la v3.41 al comparar el temario con el currículo del tercer ciclo (Decreto 209/2022 de la Región de Murcia, anexo III).
// Llevan su objetivo (MIN, DES, EXT) como los de 1.º a 4.º. El decreto no separa 5.º y 6.º: aquí va lo que hace falta antes.
import { rnd, pick, shuffle, may, mc, num, es, banco, lecturas } from './util.js';
import { MIN, DES, EXT, MAYOR, MENOR } from './segundo.js';
const uno = (...f) => () => pick(f)(), NOM = ['Ana', 'Leo', 'Sara', 'Omar', 'Nora', 'Hugo', 'Eva', 'Iker'], red = x => Math.round(x * 1000) / 1000;

// ---------- Matemáticas ----------
export const romano5 = n => [[1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']].reduce((s, [v, l]) => { while (n >= v) { s += l; n -= v; } return s; }, '');
const millones5 = uno(() => { const m = rnd(2, 9), k = rnd(2, 9) * 10, n = m * 1e6 + k * 1000; return num(`¿Qué número es ${m} millones y ${k} mil?`, n, [m * 1e6 + k, m * 1e6 + k * 10000, m * 1e5 + k * 1000], `Son ${m} millones y ${k} millares: ${es(n)}. Cada grupo lleva tres cifras.`, { escribir: false }); },
  () => { const a = rnd(2, 9), b = rnd(1, 9), n = a * 1e5 + b * 100; return mc(`¿Cómo se descompone ${es(n)}?`, `${es(a * 1e5)} + ${b * 100}`, [`${es(a * 1e5)} + ${b * 1000}`, `${es(a * 1e4)} + ${b * 100}`, `${es(a * 1e5)} + ${b * 10}`], `Hay ${a} centenas de millar y ${b} centenas.`); },
  () => { const a = rnd(3, 9), b = rnd(1, 8), l = shuffle([a * 1e6 + b * 1e5, a * 1e6 + b * 1e4, a * 1e5 + b * 1e4, a * 1e6 + (b + 1) * 1e5]); return num('¿Cuál es el número mayor?', Math.max(...l), l, `Mira primero los millones. Si empatan, mira las centenas de millar.`, { escribir: false }); },
  () => { const a = rnd(12, 98) * 1000; return num(`¿Cuántos millares hay en ${es(a)}?`, a / 1000, [a / 100, a / 10000, a / 1000 + 10], `Un millar son 1000. ${es(a)} ÷ 1000 = ${a / 1000}.`); },
  banco(`
¿Cuántos millares hacen un millón? | 1000 | 100 | 10 | 1 000 000 | Mil veces mil es un millón.
¿Cuántas cifras tiene el número un millón? | 7 | 6 | 8 | 10 | Un 1 y seis ceros.
¿Qué número va justo antes de un millón? | 999 999 | 999 000 | 1 000 001 | 99 999 | Al sumarle 1 cambian todas las cifras.`));
const redondear5 = uno(() => { const k = pick([1000, 10000]), a = rnd(12, 95) * k, r = rnd(1, 4) * k / 10, s = pick([r, -r]), n = a + s; return num(`Redondea ${es(n)} a ${k === 1000 ? 'los millares' : 'las decenas de millar'}.`, a, [a + k, a - k, n + r].filter(x => x !== a), `${es(n)} está más cerca de ${es(a)} que de ${es(a + Math.sign(s) * k)}.`, { escribir: false }); },
  () => { const a = rnd(2, 9), b = rnd(2, 9), x = a * 100 + rnd(-4, 4), y = b * 10 + pick([-1, 1]), c = a * b * 1000; return num(`Sin hacer la cuenta: ${x} × ${y} es más o menos…`, c, [c / 10, c * 10, c * 2], `${a * 100} × ${b * 10} = ${es(c)}.`, { escribir: false }); },
  () => { const u = rnd(2, 18), d = rnd(1, 9), r = d >= 5 ? u + 1 : u; return num(`Redondea ${u},${d} a las unidades.`, r, [r === u ? u + 1 : u, u + 2, u * 10 + d], `La cifra de las décimas es ${d}: ${d >= 5 ? '5 o más, sube' : 'menos de 5, se queda'}.`, { escribir: false }); },
  () => { const u = rnd(2, 9), c = pick([95, 98, 99]), k = rnd(3, 6); return num(`Compras ${k} cosas de ${u},${c} € cada una. ¿Cuánto es más o menos?`, k * (u + 1), [k * u, k * (u + 1) * 10, k + u], `${u},${c} es casi ${u + 1}. ${k} × ${u + 1} = ${k * (u + 1)} €.`, { escribir: false }); });
const milesimas5 = uno(() => { const u = rnd(1, 9), [d, c, m] = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]), [n, v] = pick([['décimas', d], ['centésimas', c], ['milésimas', m]]); return num(`En ${u},${d}${c}${m}, ¿qué cifra está en las ${n}?`, v, [d, c, m, u].filter(x => x !== v), 'Detrás de la coma van las décimas, las centésimas y las milésimas.', { escribir: false }); },
  () => { const a = rnd(1, 9), k = pick([[10, 'décimas'], [100, 'centésimas'], [1000, 'milésimas']]); return num(`¿Cómo se escribe ${a} ${k[1].slice(0, a === 1 ? -1 : undefined)} con coma?`, a / k[0], [a / k[0] * 10, a / k[0] / 10, a].map(red).filter(x => x), `${a} de ${k[0]} partes iguales: ${es(a / k[0])}.`, { escribir: false }); },
  () => { const u = rnd(1, 8), d = rnd(1, 7), c = rnd(1, 9), l = [u + (d + 1) / 10, u + d / 10 + c / 100 + 1 / 1000, u + d / 10, u + (d + 1) / 100].map(red); return num('¿Qué número decimal es el mayor?', l[0], l, `Compara cifra a cifra desde la coma. No gana el que tiene más cifras, sino el que tiene más décimas.`, { escribir: false }); },
  () => { const u = rnd(0, 8), k = rnd(1, 9); return mc('¿Qué número decimal señala la flecha?', `${u},${k}`, [`${u},0${k}`, `${u + 1},${k}`, `${u},${k === 9 ? 1 : k + 1}`], `Entre ${u} y ${u + 1} hay 10 trozos: son décimas. La flecha está en la décima ${k}.`, { fig: ['recta', u, u + 1, 10, k] }); },
  () => { const u = rnd(1, 8), d = rnd(1, 8); return mc(`¿Qué número está entre ${u},${d} y ${u},${d + 1}?`, `${u},${d}5`, [`${u},0${d}`, `${u},${d + 1}5`, `${u + 1},${d}`], `${u},${d} es ${u},${d}0 y ${u},${d + 1} es ${u},${d + 1}0. En medio está ${u},${d}5.`); });
const combinadas5 = uno(() => { const a = rnd(2, 9), b = rnd(3, 9), c = rnd(2, 9); return num(`${a} + ${b} × ${c} = ?`, a + b * c, [(a + b) * c, a + b + c, a * b + c], `Primero la multiplicación: ${b} × ${c} = ${b * c}. Después, ${a} + ${b * c} = ${a + b * c}.`); },
  () => { const c = rnd(2, 8), q = rnd(2, 9), a = rnd(q + 1, 30); return num(`${a} − ${q * c} ÷ ${c} = ?`, a - q, [a + q, q, a - 1], `Primero la división: ${q * c} ÷ ${c} = ${q}. Después, ${a} − ${q} = ${a - q}.`); },
  () => { const a = rnd(11, 19), b = rnd(2, 9), c = rnd(2, 6); return num(`${c} × (${a} − ${b}) = ?`, c * (a - b), [c * a - b, a - b, c * (a + b)], `Primero el paréntesis: ${a} − ${b} = ${a - b}. Después, ${c} × ${a - b} = ${c * (a - b)}.`); },
  () => { const k = rnd(3, 6), p = rnd(2, 5), z = rnd(1, 4); return mc(`${pick(NOM)} compra ${k} cuadernos de ${p} € y una goma de ${z} €. ¿Qué cuenta dice lo que paga?`, `${k} × ${p} + ${z}`, [`${k} × (${p} + ${z})`, `${k} + ${p} + ${z}`, `${k} × ${p} × ${z}`], `Los cuadernos son ${k} × ${p} y la goma se suma una sola vez.`); },
  () => { const k = rnd(2, 6), p = rnd(2, 5), z = rnd(6, 9); return mc(`En cada bolsa hay ${p} caramelos y ${z} chicles. ¿Qué cuenta dice cuántas golosinas hay en ${k} bolsas?`, `${k} × (${p} + ${z})`, [`${k} × ${p} + ${z}`, `${k} + ${p} + ${z}`, `${p} × ${z} + ${k}`], `Primero junto lo de una bolsa y después multiplico por ${k}.`); });
const mental5 = uno(() => { const a = rnd(12, 48); return num(`${a} × 50 = ?`, a * 50, [a * 5, a * 100, a * 50 + 50], `Por 100 y la mitad: ${a * 100} ÷ 2 = ${a * 50}.`); },
  () => { const a = rnd(3, 20) * 4; return num(`${a} × 25 = ?`, a * 25, [a * 20, a * 5, a * 25 + 25], `25 es la cuarta parte de 100: ${a} ÷ 4 = ${a / 4}, y por 100, ${a * 25}.`); },
  () => { const a = rnd(12, 98); return num(`${a} ÷ 5 = ?`, a / 5, [a / 10, a / 2, red(a / 5 + 1)], `Divido entre 10 y hago el doble: ${es(a / 10)} × 2 = ${es(a / 5)}.`); },
  () => { const a = rnd(11, 60); return num(`${a} × 99 = ?`, a * 99, [a * 100, a * 99 + 10, a * 90], `Cien veces menos una: ${a * 100} − ${a} = ${a * 99}.`); },
  () => { const a = rnd(2, 40); return num(`La mitad de ${es(a + .5)} más la otra mitad es…`, a + .5, [a, a + 1, 2 * a + 1], 'Dos mitades hacen el número entero.', { escribir: false }); },
  () => { const a = rnd(3, 40); return num(`${a} × 0,5 = ?`, a / 2, [a * 5, a * 2, a / 5], `Multiplicar por 0,5 es calcular la mitad: ${es(a / 2)}.`); });
const DIVS = n => [...Array(n)].map((_, i) => i + 1).filter(d => n % d === 0);
const divisores5 = uno(() => { const d = pick([2, 3, 5, 9, 10]), ok = rnd(12, 99) * d, no = []; while (no.length < 3) { const x = ok + rnd(-15, 15); if (x > 9 && x % d && !no.includes(x)) no.push(x); } return num(`¿Qué número se puede dividir entre ${d} sin que sobre nada?`, ok, no, { 2: 'Acaba en cifra par.', 3: 'Sus cifras suman un número de la tabla del 3.', 5: 'Acaba en 0 o en 5.', 9: 'Sus cifras suman un número de la tabla del 9.', 10: 'Acaba en 0.' }[d], { escribir: false }); },
  () => { const n = pick([12, 16, 18, 20, 24, 28, 30, 36, 40, 45, 50]), D = DIVS(n), ok = pick(D.slice(1, -1)), no = shuffle([...Array(n - 1)].map((_, i) => i + 1).filter(x => n % x && x < 20)).slice(0, 3); return num(`¿Cuál es un divisor de ${n}?`, ok, no, `${ok} × ${n / ok} = ${n}: la división es exacta.`, { escribir: false }); },
  () => { const n = pick([6, 8, 10, 12, 14, 15, 18, 20, 21, 25]), D = DIVS(n); return mc(`¿Cuáles son todos los divisores de ${n}?`, D.join(', '), [D.slice(1).join(', '), D.slice(0, -1).join(', '), [n, 2 * n, 3 * n].join(', '), D.length > 3 ? D.filter((_, i) => i !== 1).join(', ') : `1, 2, ${n}`], `Se buscan por parejas que multiplicadas den ${n}. El 1 y el ${n} siempre están.`); },
  () => { const a = rnd(3, 12), k = rnd(3, 5); return mc(`¿Cuáles son los primeros múltiplos de ${a}?`, [1, 2, 3, 4].map(x => a * x).join(', '), [[1, 2, 3, 4].map(x => a + x - 1).join(', '), [1, 2, 3, 4].map(x => a * x + (x > 1 ? 1 : 0)).join(', '), DIVS(a * k).slice(0, 4).join(', ')].filter(x => x !== [1, 2, 3, 4].map(x => a * x).join(', ')), `Se multiplica ${a} por 1, por 2, por 3, por 4…`); });
const PRIMOS = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47], COMP = [4, 6, 8, 9, 10, 12, 14, 15, 16, 18, 20, 21, 22, 24, 25, 26, 27, 28, 30, 33, 35, 39, 45, 49];
const primos5 = uno(() => { const p = pick(PRIMOS); return num('¿Cuál de estos es primo?', p, shuffle(COMP).slice(0, 3), `${p} solo se puede dividir entre 1 y entre ${p}.`, { escribir: false }); },
  () => { const c = pick(COMP.filter(x => x > 8)), d = DIVS(c)[1]; return num('¿Cuál de estos es compuesto?', c, shuffle(PRIMOS.slice(3)).slice(0, 3), `${c} = ${d} × ${c / d}: tiene más divisores que el 1 y él mismo.`, { escribir: false }); },
  () => { const c = pick([6, 10, 14, 15, 21, 22, 26, 33, 35, 39]), a = DIVS(c)[1]; return mc(`¿Cómo se escribe ${c} multiplicando dos números primos?`, `${a} × ${c / a}`, [`1 × ${c}`, `${a + 1} × ${c / a}`, `${a} × ${c / a + 2}`], `${a} y ${c / a} son primos, y ${a} × ${c / a} = ${c}.`); },
  banco(`
¿Qué es un número primo? | El que solo tiene dos divisores: el 1 y él mismo | El que es impar | El que va primero | El que acaba en 1 | Por ejemplo, 7 solo se divide entre 1 y entre 7.
¿Cuál es el único número primo que es par? | 2 | 4 | 10 | Ninguno | Los demás pares se pueden dividir entre 2.
¿Es primo el número 1? | No, solo tiene un divisor | Sí, porque es impar | Sí, porque es el primero | Solo a veces | Un primo tiene dos divisores justos.
El 9 es impar. ¿Es primo? | No, se puede dividir entre 3 | Sí, porque es impar | Sí, porque acaba en 9 | No, porque es par | 3 por 3 son 9.`));
const mixtas5 = uno(() => { const b = rnd(2, 8), e = rnd(1, 4), a = rnd(1, b - 1), n = e * b + a; return mc(`¿Cuánto es ${n}/${b}?`, `${e} y ${a}/${b}`, [`${e + 1} y ${a}/${b}`, `${a} y ${e}/${b}`, `${e} y ${n}/${b}`], `En ${n} hay ${e} ${e === 1 ? 'vez' : 'veces'} ${b} y sobran ${a}: ${e} ${e === 1 ? 'entero' : 'enteros'} y ${a}/${b}.`); },
  () => { const b = rnd(2, 6), e = rnd(1, 4), a = rnd(1, b - 1); return mc(`¿Qué fracción es ${e} y ${a}/${b}?`, `${e * b + a}/${b}`, [`${e + a}/${b}`, `${e * a}/${b}`, `${b}/${e * b + a}`, `${e * b}/${b}`], `${e} ${e === 1 ? 'entero son' : 'enteros son'} ${e * b}/${b}. Con ${a}/${b} más, ${e * b + a}/${b}.`); },
  () => { const b = rnd(3, 9); return mc('¿Qué fracción es mayor que 1?', `${b + rnd(1, 3)}/${b}`, [`${b - 1}/${b}`, `1/${b}`, `${b}/${b}`], 'Tiene más partes arriba de las que hacen un entero.'); },
  () => { const b = pick([4, 6, 8, 10, 12]), s = rnd(1, 3), c = Math.random() < .5; const a = b / 2 + (c ? 1 : -1); return mc(`¿Qué signo va en medio? ${a}/${b} ___ 1/2`, c ? MAYOR : MENOR, [MAYOR, MENOR, '='], `La mitad de ${b} es ${b / 2}. ${a} es ${c ? 'más' : 'menos'} que ${b / 2}.`); },
  () => { const p = pick([['1/2', '3/4', '1/4'], ['2/3', '5/6', '1/3'], ['1/2', '4/5', '3/10'], ['1/2', '5/8', '1/4'], ['3/5', '9/10', '1/2']]), s = [p[2], p[0], p[1]]; return mc('Ordena de menor a mayor. ¿Cuál es la buena?', s.join(', '), [[...s].reverse().join(', '), [s[1], s[0], s[2]].join(', '), [s[0], s[2], s[1]].join(', ')], 'Pásalas a partes del mismo tamaño y compara los números de arriba.'); });
const fracDe5 = uno(() => { const b = pick([3, 4, 5, 6, 8, 10]), a = rnd(2, b - 1), u = rnd(3, 12); return num(`¿Cuánto es ${a}/${b} de ${b * u}?`, a * u, [u, b * u - a * u, a * u + u], `${b * u} ÷ ${b} = ${u} es una parte. ${a} partes son ${a} × ${u} = ${a * u}.`); },
  () => { const b = pick([3, 4, 5, 6]), a = rnd(1, b - 1), u = rnd(4, 9); return num(`En clase hay ${b * u} libros y ${a}/${b} son de aventuras. ¿Cuántos NO son de aventuras?`, (b - a) * u, [a * u, u, b * u - a], `De aventuras son ${a * u}. ${b * u} − ${a * u} = ${(b - a) * u}.`); },
  () => { const b = pick([2, 3, 4, 5]), u = rnd(4, 15); return num(`1/${b} de un número es ${u}. ¿Cuál es el número?`, b * u, [u, u + b, b * u + u], `Si una de las ${b} partes es ${u}, el número entero es ${b} × ${u} = ${b * u}.`); },
  () => { const b = pick([4, 5, 10]), a = rnd(1, b - 1), u = 1000 / b; return num(`¿Cuántos gramos son ${a}/${b} de kilo?`, a * u, [u, 1000 - a * u, a * 100].filter(x => x !== a * u), `1 kilo son 1000 g. 1000 ÷ ${b} = ${u}, y ${a} × ${u} = ${a * u}.`); });
const decPor5 = uno(() => { const a = rnd(11, 95) / 10, k = rnd(3, 9); return num(`${es(a)} × ${k} = ?`, red(a * k), [red(a * k * 10), red(a * k / 10), red(a * k + 1)], `Multiplica como si no hubiera coma: ${Math.round(a * 10)} × ${k} = ${Math.round(a * 10 * k)}. Después separa una cifra decimal.`); },
  () => { const a = rnd(105, 595) / 100, k = rnd(2, 6); return num(`Un zumo cuesta ${es(a)} €. ¿Cuánto cuestan ${k}?`, red(a * k), [red(a * k + 1), red(a * k / 10), red(a * k + .1)], `${es(a)} × ${k} = ${es(red(a * k))} €. Lleva tantos decimales como el precio.`, { escribir: false }); },
  () => { const k = rnd(2, 8), q = rnd(11, 49) / 10; return num(`Reparte ${es(red(k * q))} litros en ${k} botellas iguales. ¿Cuántos litros van en cada una?`, q, [red(q * 10), red(q / 10), red(q + 1)], `${es(red(k * q))} ÷ ${k} = ${es(q)}. Al llegar a la coma, ponla en el resultado.`); },
  () => { const a = rnd(2, 9), b = rnd(1, 9), k = rnd(3, 6); return num(`Una vuelta al parque son ${a},${b} km. ¿Cuántos kilómetros son ${k} vueltas?`, red((a + b / 10) * k), [a * k, red((a + b / 10) * k * 10), red((a + b / 10) + k)], `${a},${b} × ${k} = ${es(red((a + b / 10) * k))} km.`); });
const problemas5 = uno(() => { const n = rnd(12, 25), p = rnd(3, 9), t = rnd(1, 4) * 50; return num(`Van ${n} alumnos a un museo. La entrada cuesta ${p} € y el autobús, ${t} € para todos. ¿Cuánto cuesta la excursión?`, n * p + t, [n * p, n * (p + t), n + p + t], `Entradas: ${n} × ${p} = ${n * p} €. Con el autobús: ${n * p} + ${t} = ${n * p + t} €.`); },
  () => { const c = rnd(4, 9), k = rnd(12, 24), r = rnd(2, 9); return num(`Una frutería recibe ${c} cajas de ${k} melones y tira ${r} porque están malos. ¿Cuántos puede vender?`, c * k - r, [c * k + r, c * k, c * (k - r)], `${c} × ${k} = ${c * k}, y ${c * k} − ${r} = ${c * k - r}.`); },
  () => { const b = rnd(6, 12), k = rnd(8, 25), r = rnd(1, b - 1), n = b * k + r; return num(`${n} personas suben a barcas de ${b}. ¿Cuántas barcas hacen falta para que quepan todas?`, k + 1, [k, r, k + 2], `${n} ÷ ${b} = ${k} y sobran ${r}: esas personas necesitan otra barca.`); },
  () => { const a = rnd(3, 8), t = rnd(2, 5), x = a * t; return num(`Un grifo echa ${a} litros por minuto. ¿Cuántos minutos tarda en llenar un depósito de ${x * 10} litros?`, t * 10, [x * 10 - a, t, t * 10 + a], `${x * 10} ÷ ${a} = ${t * 10} minutos.`); },
  () => { const a = rnd(20, 60), d = rnd(4, 15); return num(`Entre dos hermanos tienen ${2 * a + d} cromos. El mayor tiene ${d} más. ¿Cuántos tiene el pequeño?`, a, [a + d, 2 * a, a + 1], `Quita los ${d} de más: quedan ${2 * a}. La mitad es ${a}.`); });
const patrones5 = uno(() => { const a = rnd(2, 9), k = rnd(2, 4) / 2, l = [0, 1, 2, 3].map(i => red(a + i * k)); return num(`Sigue la serie: ${l.map(es).join('; ')}; …`, red(a + 4 * k), [red(a + 5 * k), red(a + 4 * k + .5), red(a + 3 * k + .1)], `Cada vez se suma ${es(k)}.`); },
  () => { const n = pick([6, 7, 8, 9, 10]); return num(`Con puntos haces cuadrados: el primero tiene 1 punto, el segundo 4, el tercero 9 y el cuarto 16. ¿Cuántos puntos tiene el número ${n}?`, n * n, [n * 2, n * n + n, n * 4], `En cada cuadrado se multiplica el número por sí mismo: ${n} × ${n} = ${n * n}.`); },
  () => { const s = rnd(2, 5), n = rnd(8, 15); return num(`En una mesa caben ${2 * s + 2} personas y por cada mesa que juntas caben ${2 * s} más. ¿Cuántas caben con ${n} mesas juntas?`, 2 * s * n + 2, [(2 * s + 2) * n, 2 * s * n, 2 * s * n + 4], `La primera, ${2 * s + 2}. Las otras ${n - 1}, ${2 * s} cada una: ${2 * s * (n - 1)} + ${2 * s + 2} = ${2 * s * n + 2}.`); },
  () => { const a = rnd(1, 5), b = a + rnd(1, 3), l = [a, b]; while (l.length < 6) l.push(l.at(-1) + l.at(-2)); return num(`Cada número es la suma de los dos anteriores: ${l.slice(0, 5).join(', ')}, …`, l[5], [l[5] + 1, l[4] * 2, l[4] + 1], `${l[3]} + ${l[4]} = ${l[5]}.`); });
const incognita5 = uno(() => { const x = rnd(3, 15), k = rnd(2, 6), c = rnd(2, 12); return num(`${k} × n + ${c} = ${k * x + c}. ¿Cuánto vale n?`, x, [x + c, k * x, x + 1], `${k * x + c} − ${c} = ${k * x}, y ${k * x} ÷ ${k} = ${x}.`); },
  () => { const x = rnd(12, 40), a = rnd(5, 11); return num(`n − ${a} = ${x - a}. ¿Cuánto vale n?`, x, [x - 2 * a, x - a, x + a], `Hago lo contrario: ${x - a} + ${a} = ${x}.`); },
  () => { const q = rnd(4, 12), k = rnd(3, 8); return num(`n ÷ ${k} = ${q}. ¿Cuánto vale n?`, q * k, [q + k, q * k + k, q], `Hago lo contrario: ${q} × ${k} = ${q * k}.`); },
  () => { const a = rnd(6, 20); return mc(`¿Qué números pueden ir en el hueco? ___ ${MENOR} ${a}`, `Los menores que ${a}`, [`Los mayores que ${a}`, `Solo el ${a}`, 'Cualquier número'], `La parte pequeña del signo mira al número pequeño.`); },
  () => { const x = rnd(3, 12), y = rnd(3, 12); return num(`La base de un rectángulo mide ${x} cm y su perímetro, ${2 * (x + y)} cm. ¿Cuántos centímetros mide la altura?`, y, [2 * y, x + y, 2 * (x + y) - x], `La mitad del perímetro es ${x + y}: ${x + y} − ${x} = ${y} cm.`); });
// Años fijos, no al azar: cada uno lleva su grabación
const ANOS = [409, 610, 711, 825, 929, 1085, 1243, 1394, 1492, 1522, 1605, 1789, 1812, 1978];
const romanos5 = uno(() => { const n = pick(ANOS); return num(`¿Qué número es ${romano5(n)}?`, n, [n + 100, n - 10, n + 10], `M vale 1000; D, 500; C, 100. ${romano5(n)} es ${n}.`); },
  () => { const n = pick([400, 500, 600, 900, 1000, 1100, 1500, 1492, 1978, 2025]); return mc(`¿Cómo se escribe ${n} en números romanos?`, romano5(n), [n + 100, n - 100, n + 10].map(romano5), 'Se empieza por la letra que más vale: M, D, C…'); },
  () => { const s = rnd(11, 21), a = (s - 1) * 100 + rnd(2, 98); return mc(`¿A qué siglo pertenece el año ${a}?`, `Al siglo ${romano5(s)}`, [`Al siglo ${romano5(s - 1)}`, `Al siglo ${romano5(s + 1)}`, `Al siglo ${romano5(s - 2)}`], `Quita las dos últimas cifras y suma 1: ${s - 1} + 1 = ${s}.`); });
const LOGICA5 = banco(`
Tres cajas: una con manzanas, otra con peras y otra mezclada. Las tres etiquetas mienten. ¿De cuál sacas una fruta para saberlo todo? | De la que pone «mezclada» | De la que pone «manzanas» | De la que pone «peras» | Es imposible | Esa no está mezclada, y su fruta te dice cómo colocar las demás.
Un libro abierto muestra dos páginas que suman 45. ¿Cuáles son? | 22 y 23 | 20 y 25 | 21 y 24 | 45 y 46 | Dos páginas seguidas: 22 y 23.
En una carrera adelantas al que va segundo. ¿En qué puesto vas? | Segundo | Primero | Tercero | Último | Ocupas su sitio, pero el primero sigue delante.
Una planta dobla su tamaño cada día y el día 10 llena la maceta. ¿Qué día llenaba la mitad? | El día 9 | El día 5 | El día 8 | El día 2 | Al día siguiente de la mitad ya está llena.
Con una jarra de 5 litros y otra de 3, ¿cómo consigues 2 litros? | Lleno la de 5 y paso agua a la de 3 | Lleno la de 3 dos veces | Lleno las dos | No se puede | 5 menos 3 deja 2 litros en la grande.
¿Cuántos cuadrados hay en un tablero de 2 por 2, contando de todos los tamaños? | 5 | 4 | 6 | 8 | Cuatro pequeños y uno grande.
Hay 5 calcetines azules y 5 rojos en un cajón a oscuras. ¿Cuántos sacas para tener seguro dos iguales? | 3 | 2 | 6 | 10 | Con tres, dos tienen que ser del mismo color.
Todos los gatos de Eva son negros. Milo no es negro. ¿Qué sabes? | Milo no es un gato de Eva | Milo es blanco | Milo es un perro | Nada | Si fuera un gato de Eva, sería negro.
Una vela tarda 1 hora en gastarse. Enciendes 3 a la vez. ¿Cuánto tardan en gastarse todas? | 1 hora | 3 horas | 20 minutos | 4 horas | Se gastan todas al mismo tiempo.`);
export const MATES9 = [['números hasta millones', millones5, 'millones5', MIN], ['redondear y calcular a ojo', redondear5, 'redondear5', MIN], ['décimas, centésimas y milésimas', milesimas5, 'milesimas5', MIN], ['paréntesis y orden de las cuentas', combinadas5, 'combinadas5', MIN], ['cálculo mental', mental5, 'mental5', MIN], ['divisores y reglas para dividir', divisores5, 'divisores5', MIN], ['números primos y compuestos', primos5, 'primos5', MIN], ['fracciones mayores que 1', mixtas5, 'mixtas5', MIN], ['fracción de una cantidad', fracDe5, 'fracDe5', MIN], ['multiplicar y repartir decimales', decPor5, 'decPor5', MIN], ['problemas de varios pasos', problemas5, 'problemas5', MIN], ['series y reglas', patrones5, 'patrones5', MIN], ['averiguar cuánto vale la letra', incognita5, 'incognita5', MIN]];
export const MATES9B = [['números romanos y siglos', romanos5, 'romanos5', DES], ['acertijos de pensar', LOGICA5, 'logica5', EXT]];

const angulos5 = uno(() => { const g = pick([30, 45, 60, 120, 135, 150]); return num('¿Cuántos grados mide este ángulo, más o menos?', g, [180 - g, 90, g < 90 ? 170 : 10], `Compáralo con el ángulo recto, que mide 90°. Es ${g < 90 ? 'más cerrado' : 'más abierto'}.`, { fig: ['angulo', g], escribir: false }); },
  () => { const a = 5 * rnd(4, 14); return num(`Dos ángulos juntos forman un ángulo recto. Uno mide ${a}°. ¿Cuántos grados mide el otro?`, 90 - a, [180 - a, 100 - a, a], `Un ángulo recto mide 90°: 90 − ${a} = ${90 - a}.`); },
  () => { const a = 5 * rnd(8, 28); return a === 90 ? angulos5() : num(`Dos ángulos juntos forman un ángulo llano. Uno mide ${a}°. ¿Cuántos grados mide el otro?`, 180 - a, [Math.abs(90 - a), 360 - a, 200 - a], `Un ángulo llano mide 180°: 180 − ${a} = ${180 - a}.`); },
  banco(`
¿Con qué se miden los ángulos? | Con el transportador | Con el compás | Con la regla | Con la balanza | Se pone el centro en el vértice y se lee el número.
Un patinador da una vuelta entera sobre sí mismo. ¿Cuántos grados gira? | 360° | 180° | 90° | 100° | Son cuatro ángulos rectos.
¿Cuántos grados giras en media vuelta? | 180° | 90° | 360° | 45° | Es un ángulo llano.
¿Entre qué medidas está un ángulo obtuso? | Entre 90° y 180° | Entre 0° y 90° | Justo 90° | Más de 180° | Es más abierto que el recto.
Alargas los lados de un ángulo de 50° con la regla. ¿Cuánto mide ahora? | 50° | 100° | Más de 50° | Menos de 50° | La abertura no cambia aunque los lados sean más largos.
¿Qué ángulo forman las agujas a las seis en punto? | Llano | Recto | Agudo | Obtuso | Una mira arriba y otra abajo: 180°.`));
const circulo5 = uno(() => { const r = rnd(2, 15); return num(`El radio de una circunferencia mide ${r} cm. ¿Cuánto mide el diámetro, en cm?`, 2 * r, [r, r / 2, 3 * r], `El diámetro son dos radios: 2 × ${r} = ${2 * r}.`); },
  () => { const r = rnd(3, 20); return num(`Una rueda tiene ${2 * r} cm de diámetro. ¿Cuántos centímetros mide el radio?`, r, [2 * r, 4 * r, r + 2], `El radio es la mitad del diámetro.`); },
  banco(`
¿Qué es la circunferencia? | La línea que rodea el círculo | La parte de dentro | El centro | El radio | El círculo es lo de dentro; la circunferencia, el borde.
¿Qué une el radio? | El centro con un punto del borde | Dos puntos del borde | Dos centros | Dos vértices | Todos los radios de una circunferencia miden igual.
¿Qué cuerda es la más larga de una circunferencia? | El diámetro | El radio | El arco | Todas son iguales | Pasa por el centro y une dos puntos del borde.
¿Cómo se llama un trozo de circunferencia? | Arco | Cuerda | Radio | Lado | Como el arco de un puente.
¿Qué objeto tiene forma de circunferencia? | Un aro | Una moneda | Una pizza | Un plato | El aro es solo el borde. La moneda está llena: es un círculo.
Abres el compás 4 cm. ¿Qué mide 4 cm en la circunferencia? | El radio | El diámetro | El borde entero | El arco | Va del pincho, que es el centro, al lápiz.
¿Qué parte del círculo se parece a una porción de pizza? | El sector | El arco | La cuerda | El centro | Está entre dos radios.`));
const POLIGONOS5 = banco(`
¿Cómo se llama un triángulo con los tres lados iguales? | Equilátero | Isósceles | Escaleno | Rectángulo | «Equi» quiere decir igual.
¿Cómo se llama un triángulo con dos lados iguales y uno distinto? | Isósceles | Equilátero | Escaleno | Cuadrado | Como un banderín.
¿Cómo se llama un triángulo con los tres lados distintos? | Escaleno | Isósceles | Equilátero | Regular | Ningún lado se repite.
Un triángulo tiene un ángulo de 90°. ¿Cómo se llama? | Rectángulo | Acutángulo | Obtusángulo | Equilátero | Tiene un ángulo recto.
Un triángulo tiene un ángulo de 120°. ¿Cómo se llama? | Obtusángulo | Rectángulo | Acutángulo | Regular | 120° es más que un recto: ángulo obtuso.
¿Puede tener un triángulo dos ángulos rectos? | No, los lados no se cerrarían | Sí, siempre | Sí, si es grande | Solo el isósceles | Los tres ángulos suman 180°.
¿Qué cuadriláteros tienen los lados paralelos dos a dos? | Los paralelogramos | Los trapecios | Los trapezoides | Los triángulos | Cuadrado, rectángulo, rombo y romboide.
Un cuadrilátero solo tiene dos lados paralelos. ¿Qué es? | Un trapecio | Un rombo | Un rectángulo | Un cuadrado | Los otros dos lados se juntarían si los alargas.
¿Cómo se llama un paralelogramo sin ángulos rectos y con lados iguales de dos en dos? | Romboide | Rombo | Cuadrado | Trapecio | Parece un rectángulo empujado hacia un lado.
¿Cuánto suman los cuatro ángulos de un cuadrado? | 360° | 180° | 90° | 400° | Son 4 ángulos de 90°.
¿Puedes hacer un triángulo con palillos de 2, 3 y 9 cm? | No, los dos cortos no llegan | Sí, siempre se puede | Sí, sale rectángulo | Sí, sale isósceles | 2 y 3 suman 5: no alcanzan a unir los extremos del de 9.
¿Qué tienen los polígonos regulares? | Todos los lados y ángulos iguales | Solo dos lados | Un lado curvo | Todos los lados distintos | Como el hexágono de una celda de abeja.`);
const cuerpos5 = uno(() => { const [n, k] = pick([['triangular', 3], ['cuadrada', 4], ['pentagonal', 5], ['hexagonal', 6]]), [p, c] = pick([['prisma', k + 2], ['pirámide', k + 1]]); return num(`Cuenta bien: ¿cuántas caras tiene ${p === 'prisma' ? 'un' : 'una'} ${p} de base ${n}?`, c, [k, c + 1, p === 'prisma' ? k + 1 : k + 2, 2 * k], p === 'prisma' ? `${k} caras alrededor y 2 bases: ${c}.` : `${k} triángulos alrededor y 1 base: ${c}.`); },
  () => { const [n, c, v] = pick([['cubo', 6, 8], ['prisma triangular', 5, 6], ['prisma pentagonal', 7, 10]]); return num(`Un ${n} tiene ${c} caras y ${v} vértices. Caras más vértices es igual a aristas más 2. ¿Cuántas aristas tiene?`, c + v - 2, [c + v, c + v + 2, c * 2 - 1], `${c} + ${v} = ${c + v}. Quito 2: ${c + v - 2} aristas.`); },
  banco(`
¿Qué es un poliedro? | Un cuerpo con todas las caras planas | Un cuerpo que rueda | Una figura plana | Un círculo | Como el cubo, los prismas y las pirámides.
¿Cuál de estos cuerpos NO es un poliedro? | El cilindro | El cubo | La pirámide | El prisma | Tiene una parte curva.
Giras un rectángulo muy deprisa alrededor de un lado. ¿Qué cuerpo parece? | Un cilindro | Un cono | Una esfera | Un cubo | Prueba con una tarjeta pegada a un lápiz.
Giras un triángulo rectángulo alrededor de uno de sus lados cortos. ¿Qué cuerpo parece? | Un cono | Un cilindro | Una pirámide | Una esfera | La punta queda arriba y abajo se forma un círculo.
¿Cuántas caras cuadradas tiene un cubo? | 6 | 4 | 8 | 12 | Arriba, abajo y cuatro alrededor.
Desmontas una caja y salen 6 rectángulos. ¿Qué cuerpo era? | Un prisma | Una pirámide | Un cono | Un cilindro | Se llama también ortoedro.
Miras un cono justo desde arriba. ¿Qué ves? | Un círculo | Un triángulo | Un cuadrado | Una línea | Desde un lado parece un triángulo.
Un poliedro regular tiene todas las caras iguales y regulares. ¿Cuál lo es? | El dado | La caja de zapatos | El bote | El cucurucho | El dado es un cubo: seis cuadrados iguales.`));
const UD = ['metros', 'gramos', 'litros'].map(u => ['kilo', 'hectó', 'decá', '', 'decí', 'centí', 'milí'].map((p, i) => (u === 'metros' ? p.replace('kilo', 'kiló') : p.normalize('NFD').replace(/\u0301/g, '')) + u));
const unidades5 = uno(() => { const U = pick(UD), i = rnd(0, 5), s = rnd(1, Math.min(3, 6 - i)), a = rnd(2, 9), f = 10 ** s; return num(`¿Cuántos ${U[i + s]} son ${a} ${U[i]}?`, a * f, [a * f * 10, a * f / 10, a], `Bajas ${s} ${s === 1 ? 'escalón' : 'escalones'}: multiplica por ${f}.`); },
  () => { const U = pick(UD), i = rnd(0, 5), s = rnd(1, Math.min(2, 6 - i)), a = rnd(11, 99), f = 10 ** s; return num(`¿Cuántos ${U[i]} son ${a} ${U[i + s]}?`, a / f, [a / f * 10, a / f / 10, a * f].map(red), `Subes ${s} ${s === 1 ? 'escalón' : 'escalones'}: divide entre ${f}.`); },
  () => { const a = rnd(1, 4), b = rnd(1, 9) * 100; return num(`Una ruta mide ${a} km y ${b} m. ¿Cuántos kilómetros son, con coma?`, a + b / 1000, [a + b / 100, a + b / 10000, a * 10 + b / 100].map(red), `${b} m son ${es(b / 1000)} km.`, { escribir: false }); },
  banco(`
¿Cuántos kilos tiene una tonelada? | 1000 | 100 | 10 000 | 10 | Un coche pesa más o menos una tonelada.
¿Qué unidad usas para el grosor de una moneda? | El milímetro | El metro | El kilómetro | El litro | Una moneda tiene unos 2 milímetros.
¿Cuánto pesa más o menos un sobre de azúcar? | 8 g | 8 kg | 800 g | 8 mg | Mil gramos hacen un kilo.
¿Cuál es la capacidad de una bañera, más o menos? | 200 l | 200 ml | 2 l | 20 000 l | Piensa en 200 botellas de un litro.
¿Cuál es la altura de una puerta, más o menos? | 2 m | 2 cm | 20 m | 2 km | Una persona adulta pasa sin agacharse.`));
const coordenadas5 = uno(() => { const x = rnd(1, 6), y = rnd(1, 6), a = rnd(1, 3), b = rnd(1, 3); return x + a === y + b ? coordenadas5() : mc(`Estás en el punto (${x}, ${y}). Avanzas ${a} a la derecha y ${b} hacia arriba. ¿Dónde llegas?`, `(${x + a}, ${y + b})`, [`(${x + b}, ${y + a})`, `(${y + b}, ${x + a})`, `(${x + a}, ${y})`, `(${x - 1}, ${y + b})`].filter(t => t !== `(${x + a}, ${y + b})`), `El primer número es a la derecha: ${x} + ${a}. El segundo, hacia arriba: ${y} + ${b}.`); },
  () => { const x = rnd(1, 6), y = rnd(1, 6), a = rnd(2, 6); return mc(`Un rectángulo tiene un vértice en (${x}, ${y}) y otro justo encima, a ${a} de distancia. ¿Cuál es ese vértice?`, `(${x}, ${y + a})`, [`(${x + a}, ${y})`, `(${x + a}, ${y + a})`, `(${y + a}, ${x})`].filter(t => t !== `(${x}, ${y + a})`), `Encima quiere decir que solo cambia el segundo número.`); },
  () => { const x = rnd(1, 9), a = rnd(1, 4), b = a + rnd(2, 5); return num(`¿Qué distancia hay entre los puntos (${a}, ${x}) y (${b}, ${x})?`, b - a, [a + b, b, b - a + 1], `Están a la misma altura: ${b} − ${a} = ${b - a}.`); },
  banco(`
¿Qué dice el primer número de unas coordenadas? | Cuánto avanzas a la derecha | Cuánto subes | Cuánto mides | El orden del punto | Primero en horizontal y después en vertical.
¿Qué punto está más alto? | (1, 7) | (7, 1) | (5, 5) | (6, 2) | El segundo número dice cuánto sube.
¿Es lo mismo (2, 5) que (5, 2)? | No, son puntos distintos | Sí, son iguales | Solo si son pares | Sí, si mides en metros | El orden importa.
¿Cómo se llama el punto (0, 0)? | Origen | Final | Eje | Vértice | Ahí se cruzan los dos ejes.
¿Dónde está el punto (4, 0)? | Sobre el eje horizontal | Sobre el eje vertical | En el origen | Fuera del dibujo | No sube nada.
Unes (1, 1), (4, 1), (4, 4) y (1, 4). ¿Qué figura sale? | Un cuadrado | Un triángulo | Un rombo | Un círculo | Cada lado mide 3.`));
const giros5 = uno(() => { const g = pick([['un cuarto de vuelta', 90], ['media vuelta', 180], ['tres cuartos de vuelta', 270]]); return num(`Una rueda gira ${g[0]}. ¿Cuántos grados son?`, g[1], [90, 180, 270, 360].filter(x => x !== g[1]), 'La vuelta entera son 360°, y cada cuarto, 90°.', { escribir: false }); },
  () => { const a = rnd(2, 8), b = rnd(2, 8), k = rnd(2, 5); return a === b ? giros5() : num(`Un rectángulo de ${a} por ${b} se amplía hasta que el lado de ${a} mide ${a * k}. ¿Cuánto mide el otro lado?`, b * k, [b + a * k - a, b, b * k + k], `${a * k} ÷ ${a} = ${k}: todos los lados se multiplican por ${k}.`); },
  banco(`
Una flecha mira al norte y gira 90° a la derecha. ¿Adónde mira? | Al este | Al oeste | Al sur | Al norte | Norte, este, sur, oeste: como las agujas del reloj.
Una flecha mira hacia arriba y gira 180°. ¿Adónde mira? | Hacia abajo | Hacia arriba | A la derecha | A la izquierda | Es media vuelta.
Dos figuras tienen la misma forma y distinto tamaño. ¿Cómo son? | Semejantes | Simétricas | Perpendiculares | Iguales | Como una foto y su ampliación.
¿Qué cambia al ampliar una figura al doble? | Los lados | Los ángulos | El número de lados | La forma | Los ángulos siguen midiendo lo mismo.
Una noria da vueltas. ¿Qué movimiento es? | Un giro | Una traslación | Una simetría | Una ampliación | Todo se mueve alrededor de un centro.
Un ascensor sube. ¿Qué movimiento es? | Una traslación | Un giro | Una simetría | Una reducción | Se desplaza sin girar.
Giras un cuadrado 90° alrededor de su centro. ¿Qué ves? | El mismo cuadrado, igual colocado | Un rombo | Un triángulo | Un cuadrado mayor | Cada vértice ocupa el sitio del siguiente.
¿Qué letra se ve igual al girarla 180°? | N | A | E | T | Pon la hoja del revés y compruébalo.
Doblas un cuadrado de papel en dos mitades iguales. ¿De cuántas maneras puedes? | 4 | 2 | 1 | 0 | Dos por la mitad de los lados y dos por las diagonales.`));
const compuesta5 = uno(() => { const a = rnd(5, 9), b = rnd(5, 9), c = rnd(2, 4); return num(`Una pared mide ${a} m de largo y ${b - 2} m de alto. Tiene una ventana de ${c} m². ¿Cuántos metros cuadrados hay que pintar?`, a * (b - 2) - c, [a * (b - 2), a * (b - 2) + c, 2 * (a + b - 2)], `La pared son ${a * (b - 2)} m². ${a * (b - 2)} − ${c} = ${a * (b - 2) - c} m².`); },
  () => { const a = rnd(3, 8), b = rnd(2, 6), c = rnd(2, 5), d = rnd(2, 5); return num(`Una terraza en forma de L se parte en dos rectángulos: uno de ${a} × ${b} m y otro de ${c} × ${d} m. ¿Cuál es su área, en m²?`, a * b + c * d, [a * b * c * d, a + b + c + d, a * b + c + d], `${a * b} + ${c * d} = ${a * b + c * d} m².`); },
  () => { const l = rnd(3, 12); return num(`Un cuadrado tiene ${l * l} cm² de área. ¿Cuántos centímetros mide el lado?`, l, [l * 4, l * l / 2, l + 2], `¿Qué número por sí mismo da ${l * l}? El ${l}.`); },
  () => { const a = rnd(4, 12), b = rnd(3, 9); return a === b ? compuesta5() : num('¿Cuántos metros mide el borde de este rectángulo?', 2 * (a + b), [a * b, a + b, 2 * a + b], `Es el borde: ${a} + ${b} + ${a} + ${b} = ${2 * (a + b)}. El área sería lo de dentro.`, { fig: ['rect', a, b, 'm'] }); },
  () => { const k = rnd(2, 6); return num(`Un rombo se corta por sus diagonales en 4 triángulos iguales de ${k} cm² cada uno. ¿Cuál es el área del rombo, en cm²?`, 4 * k, [k, 2 * k, k + 4], `4 × ${k} = ${4 * k} cm².`); },
  banco(`
Quieres poner una valla alrededor de un huerto. ¿Qué calculas? | El perímetro | El área | El volumen | El peso | La valla va por el borde.
Quieres poner césped en un jardín. ¿Qué calculas? | El área | El perímetro | El volumen | La altura | El césped cubre toda la superficie.
Dos rectángulos tienen el mismo perímetro. ¿Tienen siempre la misma área? | No, puede ser distinta | Sí, siempre | Solo si son azules | No, nunca | Uno de 5 por 1 y otro de 3 por 3 tienen perímetro 12, pero áreas 5 y 9.`));
// Encuestas fijas, no al azar: cada una lleva su grabación
const ENC = [['Fútbol', 'Baile', 'Judo'], ['Lunes', 'Martes', 'Jueves'], ['Arroz', 'Pasta', 'Sopa']];
const graficos5 = uno(() => { const s = pick(ENC), v = shuffle([4, 6, 8, 10, 12, 14]).slice(0, 3), f = ['barras', ...s.flatMap((x, i) => [x, v[i]])], [i, j] = shuffle([0, 1, 2]).slice(0, 2).sort((x, y) => v[y] - v[x]); return num(`¿Qué diferencia de votos hay entre ${s[i]} y ${s[j]}?`, v[i] - v[j], [v[i] + v[j], v[i], v[j]], `${v[i]} − ${v[j]} = ${v[i] - v[j]}.`, { fig: f }); },
  () => { const t = pick([10, 20, 100]), a = t / 10 * rnd(1, 9); return mc(`${a} de cada ${t} personas van andando al trabajo. ¿Cuál es la frecuencia relativa?`, `${a}/${t}`, [`${t}/${a}`, `${t - a}/${t}`, `${a}`].filter((x, i) => i !== 1 || a * 2 !== t), `La frecuencia relativa compara los casos con el total: ${a} de ${t}.`); },
  () => { const [f, p, n] = pick([['la mitad', 50, 2], ['un cuarto', 25, 4], ['tres cuartos', 75, 4 / 3]]); return num(`En un gráfico de sectores, una parte ocupa ${f} del círculo. ¿Qué porcentaje es?`, p, [25, 50, 75, 100].filter(x => x !== p), 'El círculo entero es el 100 %.', { escribir: false }); },
  () => { const t = pick([20, 40, 60, 80]), k = pick([[2, 'la mitad'], [4, 'un cuarto']]); return num(`Han contestado ${t} personas. «Sí» ocupa ${k[1]} del gráfico de sectores. ¿Cuántas han dicho que sí?`, t / k[0], [t, t / k[0] * 2, t / 10].filter(x => x !== t / k[0]), `${t} ÷ ${k[0]} = ${t / k[0]}.`); },
  banco(`
¿Qué gráfico enseña mejor cómo sube y baja la temperatura en una semana? | El de líneas | El de sectores | Un plano | Una foto | La línea deja ver cuándo sube y cuándo baja.
¿Qué gráfico enseña mejor qué parte del total es cada grupo? | El de sectores | El de líneas | Un termómetro | Un mapa | El círculo entero es el total.
Un gráfico de barras empieza en 90 en vez de en 0. ¿Qué puede pasar? | Que las diferencias parezcan enormes | Que no se vean los colores | Que falten barras | Nada | Mira siempre en qué número empieza el eje.
¿Qué son la muestra y la población en una encuesta? | A quienes preguntas y todo el grupo | Dos preguntas | Dos gráficos | Las respuestas buenas y las malas | No siempre se puede preguntar a todos.
Preguntas solo en un equipo de fútbol cuál es el deporte favorito del pueblo. ¿Qué falla? | Que esa muestra no representa a todos | Que son pocos goles | Que falta el gráfico | Nada | Hay que preguntar a personas variadas.`));
const moda5 = uno(() => { const m = rnd(3, 9), l = shuffle([m, m, m, ...shuffle([1, 2, 10, 11, 12]).slice(0, 2), m + 1]); return num(`Goles de seis partidos: ${l.join(', ')}. ¿Cuál es la moda?`, m, [Math.max(...l), Math.min(...l), m + 1], `La moda es el que más se repite: ${m} sale 3 veces.`); },
  () => { const a = rnd(1, 6), l = [a, a + rnd(1, 2), a + rnd(3, 4), a + rnd(5, 6), a + rnd(7, 9)]; return num(`Edades de cinco primos: ${shuffle(l).join(', ')}. Los pones en orden. ¿Qué edad queda en medio?`, l[2], [l[1], l[3], l[4]], `En orden: ${l.join(', ')}. La de en medio se llama mediana.`); },
  () => { const a = rnd(2, 9), l = shuffle([a, a + rnd(1, 3), a + rnd(4, 6), a + rnd(7, 12)]), M = Math.max(...l); return num(`Un termómetro marca ${l.join(', ')} grados a lo largo del día. ¿Cuál es el rango?`, M - a, [M, M + a, a], `El rango es el mayor menos el menor: ${M} − ${a} = ${M - a}.`); },
  () => { const m = rnd(4, 9), x = rnd(1, 3); return num(`En tres exámenes sacas ${m - x}, ${m} y ${m + x}. ¿Cuál es tu media?`, m, [3 * m, m + 1, m - 1], `Suman ${3 * m}. ${3 * m} ÷ 3 = ${m}.`); },
  () => { const m = rnd(5, 8), a = m - 1; return num(`Tienes un ${a} en el primer examen y quieres que la media de dos sea ${m}. ¿Qué nota necesitas en el segundo?`, 2 * m - a, [m, 2 * m, a], `Los dos deben sumar 2 × ${m} = ${2 * m}. ${2 * m} − ${a} = ${2 * m - a}.`); });
const probable5 = uno(() => { const a = rnd(1, 6), b = rnd(1, 6), t = a + b; return a === b ? probable5() : mc(`En una bolsa hay ${a} ${a === 1 ? 'ficha roja' : 'fichas rojas'} y ${b} ${b === 1 ? 'azul' : 'azules'}. ¿Qué probabilidad hay de sacar una azul?`, `${b}/${t}`, [`${a}/${t}`, `${b}/${a}`, `${t}/${b}`], `Casos buenos: ${b}. Casos posibles: ${t}. Es ${b}/${t}.`); },
  () => { const [t, c, w] = pick([['un número par', 3, '2, 4 y 6'], ['un 5', 1, 'solo el 5'], ['un número mayor que 4', 2, '5 y 6'], ['un número menor que 6', 5, '1, 2, 3, 4 y 5']]); return mc(`Tiras un dado. ¿Qué probabilidad hay de que salga ${t}?`, `${c}/6`, ['1/6', '2/6', '3/6', '5/6'], `De seis caras valen ${w}: ${c} de 6.`); },
  banco(`
Lanzas una moneda. ¿Qué probabilidad hay de cara? | 1/2 | 1/6 | 2/1 | 1/4 | Un caso bueno de dos posibles.
¿Qué probabilidad tiene un suceso seguro? | 1 | 0 | 1/2 | 100 | Todos los casos son buenos: 6 de 6 es 1.
¿Qué probabilidad tiene un suceso imposible? | 0 | 1 | 1/2 | 1/6 | No hay ningún caso bueno.
Han salido cinco caras seguidas. ¿Qué saldrá ahora? | No se sabe: cara y cruz siguen igual | Seguro que cruz | Seguro que cara | Es más fácil que salga cruz | La moneda no se acuerda de lo que ha salido.
Tiras una moneda 10 veces y sale cara 7. Si la tiras 1000 veces, ¿qué esperas? | Cerca de la mitad de caras | 700 caras | Todas caras | Ninguna cara | Cuantas más veces tiras, más se acerca a la mitad.
Un anuncio dice que toca 1 de cada 100 boletos. Compras uno. ¿Qué es más probable? | Que no te toque | Que te toque | Las dos cosas igual | Que toque seguro | 99 de cada 100 no tienen premio.`));
const compra5 = uno(() => { const a = rnd(2, 4), k = pick([2, 3, 4]), b = a * k - rnd(1, k - 1 || 1); return mc(`Un bote de 1 litro cuesta ${a} €. Uno de ${k} litros cuesta ${b} €. ¿Cuál sale mejor por litro?`, `El de ${k} litros`, ['El de 1 litro', 'Salen igual'], `${k} litros sueltos costarían ${a * k} €. El grande cuesta ${b} €.`); },
  () => { const p = rnd(3, 12) * 10, d = pick([10, 20, 50]); return num(`Un abrigo de ${p} € tiene una rebaja del ${d} %. ¿Cuántos euros te ahorras?`, p * d / 100, [p - p * d / 100, d, p * d / 100 + 5].filter(x => x !== p * d / 100), `El ${d} % de ${p} es ${p * d / 100} €. Eso es lo que quitan.`); },
  () => { const c = rnd(2, 9) * 100, i = pick([1, 2, 5]); return num(`Metes ${c} € en el banco y te dan un ${i} % de interés al año. ¿Cuántos euros ganas en un año?`, c * i / 100, [c + c * i / 100, i, c * i / 10], `El ${i} % de ${c} es ${c * i / 100} €.`); },
  () => { const p = rnd(3, 9); return num(`Hay una oferta de 3 por 2 y cada bote cuesta ${p} €. ¿Cuánto pagas por 3 botes?`, 2 * p, [3 * p, p, 2 * p + 1], `Pagas dos y te llevas tres: 2 × ${p} = ${2 * p} €.`); },
  banco(`
Un yogur cuesta menos en oferta, pero caduca hoy y no lo vas a comer. ¿Qué haces? | No lo compro | Compro diez | Lo compro y lo tiro | Lo guardo un mes | Lo barato que se tira sale caro.
¿Qué es el IVA de un tique? | Un impuesto que se paga al comprar | El nombre de la tienda | Un descuento | El cambio | Con los impuestos se pagan cosas de todos.
Si pides un préstamo al banco, ¿cuánto devuelves? | Lo que pides y algo más | Justo lo que pides | Menos de lo que pides | Nada | Lo de más son los intereses.
Dos mochilas cuestan igual. Una dura un año y la otra, cuatro. ¿Cuál es mejor compra? | La que dura más | La que dura menos | Las dos igual | La más pequeña | Por el mismo precio sirve cuatro veces más tiempo.`));
const algoritmo5 = uno(() => { const n = rnd(3, 6), k = rnd(2, 4), m = rnd(2, 4); return num(`«Repite ${n} veces: (repite ${k} veces: da ${m} palmas)». ¿Cuántas palmas se dan?`, n * k * m, [n * k, n + k + m, k * m], `Dentro se dan ${k} × ${m} = ${k * m}. Y eso, ${n} veces: ${n * k * m}.`); },
  () => { const x = rnd(5, 60), g = x > 30; return num(`«Si el número es mayor que 30, réstale 10. Si no, multiplícalo por 2». Entra el ${x}. ¿Qué sale?`, g ? x - 10 : x * 2, [g ? x * 2 : Math.abs(x - 10), x, x + 10], `${x} ${g ? 'es' : 'no es'} mayor que 30: sale ${g ? x - 10 : x * 2}.`); },
  () => { let x = rnd(1, 4), n = 0, y = x; while (y < 40) { y *= 2; n++; } return num(`Empieza con ${x}. Repite: multiplica por 2, hasta llegar a 40 o más. ¿Qué número sale?`, y, [y / 2, x * 40, y + 2], `${[...Array(n + 1)].map((_, i) => x * 2 ** i).join(', ')}: al llegar a ${y} se para.`); },
  banco(`
¿Qué dibuja «repite 3 veces: avanza 5 y gira 120°»? | Un triángulo | Un cuadrado | Un círculo | Una línea | Tres lados iguales y tres giros que suman 360°.
¿Qué es un bucle? | Una parte que se repite | Un error | Una pregunta | El final | Ahorra escribir lo mismo muchas veces.
¿Qué es una condición? | Una pregunta que decide el camino | Una repetición | Un dibujo | Un número | «Si llueve, coge el paraguas».
Tienes un problema muy grande. ¿Qué es mejor hacer? | Partirlo en trozos pequeños | Hacerlo todo de golpe | Dejarlo | Copiar el final | Se resuelve cada parte y después se juntan.
Un programa repite sin parar y no termina nunca. ¿Qué le falta? | Decir cuándo se acaba | Más órdenes | Un título | Colores | Los bucles necesitan un final.`));
export const MATES10 = [['medir ángulos', angulos5, 'angulos5', MIN], ['circunferencia y círculo', circulo5, 'circulo5', MIN], ['triángulos y cuadriláteros', POLIGONOS5, 'poligonos5', MIN], ['poliedros y cuerpos redondos', cuerpos5, 'cuerpos5', MIN], ['cambiar de unidad', unidades5, 'unidades5', MIN], ['coordenadas', coordenadas5, 'coordenadas5', MIN], ['girar, ampliar y reflejar', giros5, 'giros5', MIN], ['problemas de área y perímetro', compuesta5, 'compuesta5', MIN], ['gráficos y encuestas', graficos5, 'graficos5', MIN], ['moda, media y rango', moda5, 'moda5', MIN], ['calcular probabilidades', probable5, 'probable5', MIN], ['comprar con cabeza', compra5, 'compra5', MIN], ['bucles y condiciones', algoritmo5, 'algoritmo5', MIN]];
const hms = s => [[Math.floor(s / 3600), 'h'], [Math.floor(s % 3600 / 60), 'min'], [s % 60, 's']].filter(x => x[0]).map(x => x.join(' ')).join(' ');
const sexag5 = uno(() => { const m = rnd(1, 9), s = rnd(1, 11) * 5; return num(`¿Cuántos segundos son ${m} min ${s} s?`, m * 60 + s, [m * 100 + s, m * 60, m + s], `${m} × 60 = ${m * 60}, y ${s} más: ${m * 60 + s}.`); },
  () => { const a = rnd(1, 4) * 60 + rnd(31, 55), b = rnd(1, 3) * 60 + rnd(31, 55), t = a + b; return mc(`${hms(a)} + ${hms(b)} = ?`, hms(t), [hms(t + 60), hms(t - 40), `${Math.floor(a / 60) + Math.floor(b / 60)} min ${a % 60 + b % 60} s`], `Los segundos suman ${a % 60 + b % 60}: son 1 min y ${a % 60 + b % 60 - 60} s.`); },
  () => { const g = rnd(2, 9), m = rnd(1, 11) * 5; return num(`Un grado tiene 60 minutos. ¿Cuántos minutos son ${g} grados y ${m} minutos?`, g * 60 + m, [g * 100 + m, g * 60, g + m], `${g} × 60 = ${g * 60}, y ${m} más: ${g * 60 + m}. Con los ángulos se hace como con las horas.`); },
  () => { const h = rnd(2, 9); return num(`¿Cuántas horas son ${es(h * 3600)} segundos?`, h, [h * 60, h * 6, h + 1], `Una hora son 60 × 60 = 3600 segundos.`); });
const superficie5 = uno(() => { const a = rnd(2, 9); return num(`¿Cuántos decímetros cuadrados son ${a} m²?`, a * 100, [a * 10, a * 1000, a], `En 1 m² caben 10 × 10 = 100 dm². ${a} × 100 = ${a * 100}.`); },
  () => { const a = rnd(2, 9); return num(`¿Cuántos metros cuadrados son ${es(a * 10000)} cm²?`, a, [a * 10, a * 100, a * 1000], `1 m² son 100 × 100 = ${es(10000)} cm².`, { escribir: false }); },
  () => { const a = rnd(2, 9); return num(`Una hectárea son ${es(10000)} m². ¿Cuántos metros cuadrados son ${a} hectáreas?`, a * 10000, [a * 1000, a * 100000, a * 100], `${a} × ${es(10000)} = ${es(a * 10000)}.`, { escribir: false }); },
  banco(`
¿Qué unidad usas para medir la superficie de un país? | El km² | El m² | El km | El litro | Es un cuadrado de un kilómetro de lado.
¿Cuánto mide más o menos el suelo de una habitación? | 12 m² | 12 cm² | 12 km² | 1200 m² | Por ejemplo, 4 metros por 3.
¿Qué es un metro cuadrado? | Un cuadrado de 1 metro de lado | Una línea de 1 metro | Cuatro metros | Un cubo de 1 metro | Mide superficie, no longitud.
Un campo de fútbol mide 100 m por 70 m, más o menos. ¿Cuánta superficie es? | 7000 m² | 170 m² | 340 m² | 700 m² | 100 por 70.`));
const escalas5 = uno(() => { const e = pick([2, 5, 10, 50]), c = rnd(2, 9); return num(`En un mapa, 1 cm representa ${e} km. Dos pueblos están a ${c} cm. ¿A cuántos kilómetros están de verdad?`, e * c, [e + c, e * c * 10, c], `${c} × ${e} = ${e * c} km.`); },
  () => { const e = pick([5, 10, 20]), c = rnd(2, 9); return num(`En un mapa, 1 cm representa ${e} km. Una playa está a ${e * c} km. ¿A cuántos centímetros se dibuja?`, c, [e, e * c, c + 5], `${e * c} ÷ ${e} = ${c} cm.`); },
  () => { const k = rnd(3, 9); return num(`Una receta para 2 personas lleva ${k * 10} g de arroz. ¿Cuántos gramos hacen falta para 6?`, k * 30, [k * 60, k * 10 + 4, k * 20], `6 es el triple de 2: ${k * 10} × 3 = ${k * 30} g.`); },
  banco(`
La escala de un plano es 1:100. ¿Qué quiere decir? | 1 cm del plano son 100 cm de verdad | El plano mide 100 cm | Hay 100 planos | 100 cm del plano son 1 cm | 1 cm del plano es 1 metro.
Un niño de 5 años mide 1 metro. ¿Medirá 2 metros a los 10? | No, no crece en proporción | Sí, el doble | Sí, siempre | No, medirá 3 | No todo aumenta al mismo ritmo.
2 pintores tardan 6 horas en pintar una valla. ¿Tardarán más 4 pintores? | No, tardarán menos | Sí, el doble | Lo mismo | Sí, 12 horas | El trabajo se reparte entre más gente.`));
const combinar5 = uno(() => { const a = rnd(3, 5), b = rnd(2, 4), c = rnd(2, 3); return num(`Un menú tiene ${a} primeros, ${b} segundos y ${c} postres. ¿Cuántos menús distintos puedes pedir?`, a * b * c, [a + b + c, a * b, a * b * c + a], `${a} × ${b} × ${c} = ${a * b * c}.`); },
  () => { const n = pick([2, 3, 4]); return num(`Un candado tiene ${n} ruedas con números del 0 al 9. ¿Cuántas claves distintas hay?`, 10 ** n, [10 * n, 9 ** n, 10 ** n - 1], `10 posibilidades en cada rueda: ${Array(n).fill(10).join(' × ')} = ${es(10 ** n)}.`, { escribir: false }); },
  () => { const n = pick([4, 5, 6]); return num(`${n} equipos juegan todos contra todos una sola vez. ¿Cuántos partidos hay?`, n * (n - 1) / 2, [n * (n - 1), n * n, n], `Cada uno juega ${n - 1} partidos, pero cada partido lo cuentas dos veces: ${n} × ${n - 1} ÷ 2 = ${n * (n - 1) / 2}.`); },
  () => num('¿Cuántos números de tres cifras puedes hacer con 1, 2 y 3 sin repetir ninguna?', 6, [3, 9, 27], '3 para la primera cifra, 2 para la segunda y 1 para la última: 3 × 2 × 1 = 6.'));
export const MATES10B = [['minutos, segundos y grados', sexag5, 'sexag5', DES], ['unidades de superficie', superficie5, 'superficie5', DES], ['mapas, recetas y proporción', escalas5, 'escalas5', DES], ['contar todas las posibilidades', combinar5, 'combinar5', EXT]];

// ---------- Lengua ----------
const TILDE5 = banco(`
¿Cuándo llevan tilde las palabras agudas? | Si acaban en vocal, n o s | Siempre | Nunca | Si acaban en r | Como sofá, camión y compás.
¿Cuándo llevan tilde las palabras llanas? | Si NO acaban en vocal, n o s | Siempre | Si acaban en vocal | Nunca | Como árbol, lápiz y azúcar.
¿Cuándo llevan tilde las palabras esdrújulas? | Siempre | Nunca | Si acaban en s | Si son largas | Como música, pájaro y rápido.
¿Por qué lleva tilde «compás»? | Es aguda y acaba en s | Es llana y acaba en s | Es esdrújula | Tiene un hiato | Suena más la última: com-PÁS.
¿Por qué NO lleva tilde «reloj»? | Es aguda y acaba en j | Es llana y acaba en j | Es esdrújula | Es muy corta | Las agudas solo la llevan si acaban en vocal, n o s.
¿Por qué lleva tilde «césped»? | Es llana y acaba en d | Es aguda y acaba en d | Es esdrújula | Por su significado | Suena más la primera de dos sílabas: CÉS-ped.
¿Por qué NO lleva tilde «examen»? | Es llana y acaba en n | Es aguda y acaba en n | Es esdrújula | Es un verbo | Pero «exámenes» sí: es esdrújula.
¿Cómo se escribe el plural de «joven»? | Jóvenes | Jovenes | Jovénes | Jovenés | En plural es esdrújula y lleva tilde; «joven», no.
¿Cómo se escribe el plural de «camión»? | Camiones | Camiónes | Cámiones | Camionés | «Camión» la lleva, pero «camiones» es llana y acaba en s.
¿Cómo se escribe lo contrario de «inútil»? | Útil | Util | Utíl | Ùtil | Llana que acaba en l.
¿Qué palabra necesita tilde? | Sabado | Mesa | Papel | Correr | Es esdrújula: sábado.
¿Qué palabra necesita tilde? | Azucar | Pared | Comer | Lunes | Es llana y acaba en r: azúcar.`);
const NOMBRES5 = banco(`
«Bandada» nombra un conjunto de pájaros. ¿Qué clase de nombre es? | Colectivo | Propio | Individual | Abstracto | En singular nombra a muchos.
¿Cuál es un nombre abstracto? | Alegría | Mesa | Perro | Pan | No se puede ver ni tocar.
¿Cuál es un nombre concreto? | Ventana | Amistad | Miedo | Justicia | Se puede ver y tocar.
¿Cuál es el nombre colectivo de ovejas? | Rebaño | Enjambre | Manada de peces | Oveja | Un enjambre es de abejas.
¿Cuál es el nombre colectivo de peces? | Banco | Piara | Jauría | Bandada | Piara es de cerdos y jauría, de perros.
¿Qué palabra es un nombre propio? | Segura | Río | Agua | Orilla | Es el nombre de un río: va con mayúscula.
¿Cuál es el femenino de «actor»? | Actriz | Actora | Actoresa | La actor | Algunos cambian más que la última letra.
¿Cuál es el plural de «luz»? | Luces | Luzes | Luzs | Las luz | La z cambia a c delante de e.
¿Qué determinante va con «agua» en singular? | El | La | Los | Lo | El agua, aunque es femenino: el agua fría.
«Esos tres cuadernos». ¿Qué palabra dice cuántos son? | Tres | Esos | Cuadernos | Ninguna | Es un determinante numeral.
«Aquella casa» está… | lejos de los que hablan | en mi mano | cerca de ti | en ningún sitio | Esta, cerca; esa, a media distancia; aquella, lejos.`);
const PRONOMBRES5 = banco(`
«Marta es mi prima. Ella vive en Yecla.» ¿A quién se refiere «ella»? | A Marta | A Yecla | A mí | A nadie | El pronombre evita repetir el nombre.
«Compré un libro y se lo di a Leo.» ¿Qué quiere decir «lo»? | El libro | Leo | Yo | La tienda | «Lo» está en lugar de «el libro».
«Vi a tus hermanas y les conté todo.» ¿A quién se refiere «les»? | A tus hermanas | A mí | A todo | A ti | Le y les señalan a quién se lo cuento.
¿Qué pronombre sirve para «Omar y yo»? | Nosotros | Ellos | Vosotros | Él | Quien habla está en el grupo.
¿Qué pronombre sirve para «tú y Sara»? | Vosotros | Nosotros | Ellos | Ellas | Quien escucha está en el grupo.
Evita repetir: «Cogí las llaves y guardé las llaves.» | Cogí las llaves y las guardé. | Cogí las llaves y los guardé. | Cogí las llaves y guardé. | Las cogí y las llaves. | Llaves es femenino plural: las.
¿Cómo se escribe junto al verbo? | Dímelo | Di me lo | Dime lo | Dimelo | Detrás del verbo, los pronombres van pegados.
¿Qué frase está bien dicha? | Siéntense, por favor. | Siéntensen, por favor. | Se sienten ustedes ya. | Sientesen, por favor. | Solo una n: siénten-se.
«Este es mi vaso y aquel es el tuyo.» ¿Qué significa «el tuyo»? | Tu vaso | Mi vaso | Aquel niño | Tu mesa | Está en lugar de «tu vaso».
¿Qué persona es «ustedes»? | A quienes hablo, con respeto | Quien habla | De quien hablo | Nadie | Se usa con el verbo en tercera persona: ustedes comen.`);
const PALABRITAS5 = banco(`
«Corre deprisa.» ¿Qué dice «deprisa»? | Cómo corre | Dónde corre | Quién corre | Cuándo corre | Es un adverbio de modo.
«Vivo lejos.» ¿Qué clase de palabra es «lejos»? | Adverbio | Nombre | Verbo | Preposición | Dice dónde y no cambia: ni masculino ni plural.
¿Qué palabra dice cuándo? | Ayer | Aquí | Bien | Mucho | Es un adverbio de tiempo.
¿Cuál es el adverbio que sale de «lento»? | Lentamente | Lentitud | Lentísimo | Enlentecer | Muchos adverbios acaban en -mente.
¿Lleva tilde «fácilmente»? | Sí, porque «fácil» la lleva | No, nunca | Sí, todos los que acaban en -mente | No, porque es larga | Se mira la palabra sin -mente.
¿Cómo se escribe si vas a ver al médico? | Voy al médico. | Voy a la médico. | Voy el médico. | Voy hasta al médico. | «A» y «el» se juntan en «al». «De» y «el», en «del».
¿Qué preposición falta? «Este regalo es ______ ti.» | para | sin que | desde | sobre | Dice a quién se destina.
¿Cuáles son preposiciones? | A, con, de, en | Yo, tú, él | Y, o, pero | Aquí, allí | Unen palabras: café con leche.
¿Qué une «pero»? | Dos ideas que chocan | Dos ideas iguales | Una causa | Un lugar | «Quería ir, pero llovía».
«¡Ay!», «¡uf!» y «¡hala!» son… | interjecciones | preposiciones | verbos | adjetivos | Expresan lo que sentimos de golpe.
¿Qué palabra NO cambia nunca de género ni de número? | Siempre | Bonito | Gato | Este | Los adverbios no cambian.`);
const V5 = [['cantar', { 'pretérito imperfecto': 'cantaba', 'pretérito perfecto simple': 'cantó', 'futuro': 'cantará', 'presente': 'canta', 'pretérito perfecto compuesto': 'ha cantado' }], ['comer', { 'pretérito imperfecto': 'comía', 'pretérito perfecto simple': 'comió', 'futuro': 'comerá', 'presente': 'come', 'pretérito perfecto compuesto': 'ha comido' }], ['vivir', { 'pretérito imperfecto': 'vivía', 'pretérito perfecto simple': 'vivió', 'futuro': 'vivirá', 'presente': 'vive', 'pretérito perfecto compuesto': 'ha vivido' }], ['tener', { 'pretérito imperfecto': 'tenía', 'pretérito perfecto simple': 'tuvo', 'futuro': 'tendrá', 'presente': 'tiene', 'pretérito perfecto compuesto': 'ha tenido' }], ['hacer', { 'pretérito imperfecto': 'hacía', 'pretérito perfecto simple': 'hizo', 'futuro': 'hará', 'presente': 'hace', 'pretérito perfecto compuesto': 'ha hecho' }]];
const tiempos5 = uno(() => { const [v, T] = pick(V5), t = pick(Object.keys(T)); return mc(`¿Cuál es el ${t} de «${v}»?`, may(T[t]), Object.values(T).map(may), `«Él ${T[t]}» está en ${t}.`); },
  () => { const [, T] = pick(V5), t = pick(Object.keys(T)); return mc(`¿En qué tiempo está «ella ${T[t]}»?`, may(t), Object.keys(T).map(may), `${may(T[t])}: ${{ 'pretérito imperfecto': 'algo que duraba o se repetía', 'pretérito perfecto simple': 'algo que pasó y acabó', futuro: 'algo que pasará', presente: 'lo que pasa ahora o siempre', 'pretérito perfecto compuesto': 'algo que ha pasado hace poco' }[t]}.`); },
  banco(`
¿Cuál es el participio de «escribir»? | Escrito | Escribido | Escribiendo | Escribir | Es irregular: he escrito.
¿Cuál es el participio de «romper»? | Roto | Rompido | Rompiendo | Rompo | He roto un vaso.
¿Qué verbo está bien conjugado? | Ayer anduve mucho. | Ayer andé mucho. | Ayer ando mucho. | Ayer andaré mucho. | Andar es irregular: anduve, anduviste, anduvo.
¿Qué verbo está bien conjugado? | No cabe en la caja. | No cabo en la caja. | No capo en la caja. | No cabió en la caja. | Yo quepo, tú cabes, él cabe.
¿Qué verbo está bien conjugado? | Yo quepo en ese hueco. | Yo cabo en ese hueco. | Yo cabeo en ese hueco. | Yo cupo en ese hueco. | Caber es irregular: yo quepo.
¿A qué conjugación pertenece «correr»? | A la segunda | A la primera | A la tercera | A ninguna | Primera, -ar; segunda, -er; tercera, -ir.`));
const FAMILIAS5 = banco(`
¿Cuál es la raíz de «florero», «florista» y «florecer»? | Flor | Flo | Ero | Flore | Es la parte que se repite y lleva el significado.
¿Qué palabra NO es de la familia de «mar»? | Marido | Marinero | Marea | Submarino | Se parece, pero no tiene que ver con el mar.
¿Qué palabra está hecha con otras dos? | Sacacorchos | Corchera | Descorchar | Corchos | Saca y corchos: dos palabras en una.
¿Qué palabra es derivada? | Lechero | Leche | Abrelatas | Sol | De leche, con el sufijo -ero.
¿Qué dos palabras hay en «paraguas»? | Para y aguas | Par y aguas | Pa y raguas | Parar y sol | Un objeto que para el agua.
¿Qué sufijo dice que algo es pequeño? | -ito | -azo | -ón | -ero | Perrito, casita, cochecito.
¿Qué significa «-azo» en «balonazo»? | Golpe | Pequeño | Oficio | Lugar | Golpe dado con un balón. También puede ser «grande»: perrazo.
¿Qué significa el prefijo de «subterráneo»? | Debajo | Encima | Otra vez | En contra | Sub-: debajo de la tierra.
¿Qué significa el prefijo de «prehistoria»? | Antes | Después | Mucho | Sin | Antes de la historia escrita.
¿Cuál es el sustantivo que sale de «limpio»? | Limpieza | Limpiar | Limpiamente | Limpísimo | La limpieza: nombre abstracto.
¿Cuál es el verbo que sale de «rojo»? | Enrojecer | Rojizo | Rojez | Rojito | Ponerse rojo.
Si «biblio» es libro, ¿qué es una «biblioteca»? | Un lugar con libros | Una tienda de discos | Un libro muy largo | Un escritor | Muchas palabras vienen del griego: también discoteca.`);
const PUNTUA5 = banco(`
¿Cuál lleva bien las comas? | Compré pan, leche y huevos. | Compré, pan leche y huevos. | Compré pan leche, y huevos. | Compré pan, leche, y, huevos. | La coma separa los elementos de una lista, menos delante de «y».
¿Dónde va la coma al llamar a alguien? | Marta, ven aquí. | Marta ven, aquí. | Marta ven aquí, | Mar, ta ven aquí. | Al llamar a alguien, su nombre va separado con coma.
¿Dónde va la coma? «Cuando llegues llámame.» | Detrás de «llegues» | Detrás de «cuando» | Al final | En ningún sitio | Primero va el cuándo y después lo importante.
«No, quiero ir» y «No quiero ir». ¿Dicen lo mismo? | No, la coma cambia el significado | Sí, dicen lo mismo | Solo si se gritan | Sí, pero una está mal | En la primera quiero ir; en la segunda, no.
¿Para qué sirve el punto y aparte? | Para pasar a otra idea | Para gritar | Para hacer una lista | Para preguntar | Con él empieza un párrafo nuevo.
¿Qué signo va antes de explicar o enumerar algo que ya has anunciado? | Los dos puntos | La coma | El guion | El paréntesis | «Tengo dos gatos: Milo y Nube».
¿Qué hace el paréntesis? | Añade un dato aparte | Termina la frase | Une palabras | Hace una pregunta | «Lope de Vega (1562-1635)».
¿Qué signo separa partes largas de una frase que ya llevan comas? | El punto y coma | Los dos puntos | La raya | El guion | «Ana trae pan, queso y fruta; Leo, agua y vasos».
Después de «Querida abuela» en una carta se pone… | dos puntos | un punto | una coma | un guion | En español, dos puntos.
¿Qué pregunta está bien escrita? | ¿Vienes o te quedas? | Vienes o te quedas? | ¿Vienes o te quedas. | Vienes, o ¿te quedas | En español la pregunta se abre y se cierra.
¿Para qué sirven los puntos suspensivos? | Para dejar algo sin terminar | Para acabar un párrafo | Para llamar a alguien | Para dividir palabras | «Abrí la puerta y…». Son siempre tres.`);
const LETRAS5 = banco(`
¿Qué falta en «a___ión»? (moverse, actuar) | cc | c | z | s | Una pista: de la misma familia es «actor», con ct.
¿Qué falta en «can___ión»? (se canta) | c | cc | s | z | En su familia no hay ct: cantar, canción.
¿Qué falta en «dire___ión»? (calle y número) | cc | c | z | x | Directo, director: hay ct.
¿Cuál es el singular de «peces»? | Pez | Ped | Pes | Pece | Si el plural lleva -ces, el singular acaba en z.
¿Cuál es el singular de «paredes»? | Pared | Parez | Pare | Paret | Si el plural lleva -des, el singular acaba en d.
¿Qué falta en «zanahor__a»? | i | í | y | ll | Zanahoria: la i se une a la a, no lleva tilde.
¿Qué falta en «__ielo»? (agua helada) | h | j | g | nada | Las palabras que empiezan por hie- o hue- llevan h.
¿Qué falta en «reco__er» el cuarto? | g | j | gu | y | Los verbos en -ger y -gir van con g, menos tejer y crujir.
¿Qué falta en «conduj__»? (yo, ayer) | e | é | o | ó | Yo conduje: sin tilde, suena más «du».
¿Qué falta en «a__ril»? (cuarto mes) | b | v | w | bv | Delante de r siempre va b.
¿Qué falta en «in__ierno», detrás de la n? | v | b | w | f | Detrás de n se escribe v: invierno, envidia.
¿Qué falta en «e__plicar» un problema? | x | s | cs | z | Muchas palabras que empiezan por ex- son de «hacia fuera»: explicar, expulsar.
¿Qué falta en «en__ima»? | c | z | s | cc | Con e, i se escribe c.
¿Cómo se escribe la palabra para quien habla dos lenguas? | Bilingüe | Bilingue | Vilingüe | Bilinjüe | Los dos puntos dicen que la u suena.`);
const DICC5 = banco(`
¿Cuál va antes en el diccionario? | Canasta | Canela | Canguro | Caña | Can-a, can-e, can-g. Y la ñ va detrás de la n.
Buscas «corriendo» en el diccionario. ¿Qué palabra miras? | Correr | Corriendo | Corre | Corrió | Los verbos aparecen en infinitivo.
Buscas «leonas» en el diccionario. ¿Qué palabra miras? | León | Leonas | Leones | Leo | Se busca en masculino singular: león, leona.
Una palabra tiene tres números en el diccionario. ¿Qué quiere decir? | Que tiene tres significados | Que tiene tres sílabas | Que está en tres páginas | Que es la tercera | A cada uno se le llama acepción.
¿Cómo sabes qué significado te sirve? | Por la frase donde está la palabra | Cojo siempre el primero | Cojo el más corto | Pregunto la hora | El contexto manda.
En el diccionario pone «m.» detrás de una palabra. ¿Qué significa? | Masculino | Mucho | Mal | Mayúscula | Son abreviaturas; están explicadas al principio.
¿Qué encuentras en un diccionario de sinónimos? | Palabras que significan casi lo mismo | Dibujos | Palabras en inglés | Mapas | Sirve para no repetir al escribir.
Lees «el felino acechaba a su presa» y no conoces «acechaba». ¿Qué haces primero? | Miro lo que hay alrededor para adivinarlo | Dejo el libro | Me la invento | Me salto la página | Un felino y una presa: está vigilando para cazar.
¿Cuál es el sinónimo de «veloz»? | Rápido | Lento | Fuerte | Alto | Significan casi lo mismo.
¿Cuál es el antónimo de «escaso»? | Abundante | Poco | Pequeño | Raro | Escaso es que hay poco.
¿Cuál es la palabra más general? | Fruta | Pera | Naranja | Limón | Las otras son clases de fruta.`);
const INTENCION5 = banco(`
«¡Qué frío hace!» es una oración… | exclamativa | interrogativa | enunciativa | imperativa | Expresa una emoción.
«Cierra la puerta.» es una oración… | imperativa | dubitativa | interrogativa | enunciativa | Da una orden o pide algo.
«Quizá venga mañana.» es una oración… | dubitativa | imperativa | exclamativa | interrogativa | Quizá y tal vez expresan duda.
«Ojalá haga sol.» es una oración… | desiderativa | dubitativa | interrogativa | imperativa | Expresa un deseo.
«El tren sale a las ocho.» es una oración… | enunciativa | exclamativa | imperativa | desiderativa | Informa de algo.
«¿Me dejas pasar?» ¿Qué quiere quien habla? | Pedir que se aparten | Saber si alguien puede dejar | Dar una noticia | Contar un secreto | Tiene forma de pregunta, pero pide algo.
«No tengo hambre.» es una oración enunciativa… | negativa | afirmativa | interrogativa | dudosa | Dice que algo no es así.
Tu madre dice «¿Te parece bonito?» delante de un jarrón roto. ¿Qué quiere decir? | Que está mal lo que has hecho | Que el jarrón es feo | Que le gusta mucho | Que no lo ha visto | El tono dice lo contrario de las palabras.
Convierte en pregunta: «Vienes al cine.» | ¿Vienes al cine? | ¡Vienes al cine! | Ven al cine. | No vienes al cine. | Cambian los signos y la entonación.
¿Cuál es la manera más amable de pedirlo? | ¿Podrías ayudarme, por favor? | Ayúdame ya. | Que me ayudes. | ¡Ayuda aquí! | Es una petición, no una orden.`);
const NUCLEO5 = banco(`
«El gato negro de Ana duerme.» ¿Cuál es el núcleo del sujeto? | Gato | Negro | Ana | Duerme | Es la palabra más importante; las otras la acompañan.
«Mis primos juegan en la plaza.» ¿Cuál es el núcleo del predicado? | Juegan | Plaza | Primos | En | El núcleo del predicado es siempre el verbo.
«Hemos comprado pan.» ¿Quién lo hace? | Nosotros | Ellos | Yo | El pan | Lo dice el verbo, aunque no esté escrito.
«Me gustan las cerezas.» ¿Cuál es el sujeto? | Las cerezas | Me | Yo | Gustan | Si cambias a «la cereza», el verbo cambia: me gusta.
«La niña corren.» ¿Qué falla? | El sujeto y el verbo no concuerdan | Falta el sujeto | Sobra el verbo | Nada | La niña corre; las niñas corren.
¿Cuál es una oración completa? | Llueve. | La casa azul. | Muy lejos. | Mis amigos. | Tiene verbo, y con eso basta.
¿Cuál NO es una oración? | Un día de playa. | Nos vamos. | El sol calienta. | Tengo sed. | No tiene verbo: es un grupo de palabras.
«El hermano de Leo ______ médico.» | es | son | eres | están | El núcleo es «hermano», en singular.
«La gente ______ contenta.» | está | están | estamos | son | Gente nombra a muchos, pero va en singular.
«Tú y yo ______ juntos.» | iremos | iréis | irán | irás | Tú y yo somos nosotros.
¿Cuántas oraciones hay en «Ana canta y Leo baila»? | Dos | Una | Tres | Ninguna | Hay dos verbos y cada uno tiene su sujeto.`);
const ENLACES5 = banco(`
«Había un niño. El niño tenía un perro. El niño quería al perro.» ¿Cómo se mejora? | Había un niño que tenía un perro y lo quería. | Había un niño, niño y perro. | El niño, el perro y el niño. | Había un perro. Un perro. | Se unen las frases y no se repite.
¿Qué enlace falta? «Primero, lava la lechuga. ______, córtala.» | Después | Porque | Aunque | Sin embargo | Ordena los pasos.
¿Qué enlace falta? «Es pequeño; ______, tiene mucha fuerza.» | sin embargo | por eso | además de | es decir | Une dos ideas que chocan.
¿Qué enlace falta? «Se rompió la pierna; ______, no juega.» | por eso | aunque | sin embargo | también | Lo segundo pasa por culpa de lo primero.
¿Qué enlace anuncia el final? | Por último | En primer lugar | Además | Por ejemplo | También «en resumen» y «para terminar».
¿Qué enlace falta? «Me gustan los cítricos, ______, el limón y la naranja.» | por ejemplo | sin embargo | por último | aunque | Detrás vienen ejemplos.
«Ayer voy al cine y comí palomitas.» ¿Qué falla? | Los tiempos no encajan | Falta una coma | Sobra el cine | Nada | Ayer fui al cine y comí palomitas.
Escribes sobre los delfines y pones una frase sobre tu bici. ¿Qué le falta al texto? | Que todo trate del mismo tema | Más letras | Un dibujo | Un título largo | A eso se le llama coherencia.
¿Qué palabra evita repetir «el perro» en un texto? | El animal | El gato | La correa | El perro | Sirve otro nombre más general, o un pronombre.
«Es decir» sirve para… | explicarlo de otra manera | llevar la contraria | empezar | poner un ejemplo falso | También «o sea».`);
export const LENGUA9 = [['reglas de las tildes', TILDE5, 'reglasTilde5', MIN], ['clases de nombres', NOMBRES5, 'nombres5', MIN], ['pronombres para no repetir', PRONOMBRES5, 'pronombres5', MIN], ['adverbios, preposiciones y enlaces', PALABRITAS5, 'adverbios5', MIN], ['los tiempos del verbo', tiempos5, 'tiempos5', MIN], ['familias de palabras', FAMILIAS5, 'familias5', MIN], ['comas, puntos y otros signos', PUNTUA5, 'puntuacion5', MIN], ['palabras difíciles de escribir', LETRAS5, 'letras5', MIN], ['usar el diccionario', DICC5, 'diccionario5', MIN], ['para qué decimos una frase', INTENCION5, 'intencion5', MIN], ['el núcleo y la concordancia', NUCLEO5, 'nucleo5', MIN], ['unir bien las ideas', ENLACES5, 'enlaces5', MIN]];
const PRESTA5 = banco(`
¿Qué palabra nació hace poco? | Selfi | Mesa | Pan | Río | Aparece cuando aparece lo que nombra. A eso se le llama neologismo.
¿Qué palabra se usa ya muy poco? | Candil | Móvil | Bocadillo | Autobús | Era una lámpara de aceite. Es un arcaísmo.
¿Qué son las siglas «ONU»? | Las primeras letras de un nombre largo | Una palabra inglesa | El nombre de una ciudad | Un verbo | Organización de las Naciones Unidas.
¿Cuál es la abreviatura de «doctora»? | Dra. | Doc | D. | Dtr | Lleva punto al final.
«Tele» viene de «televisión». ¿Qué hemos hecho? | Acortarla | Juntar dos palabras | Traducirla | Añadir un prefijo | También bici, foto y cole.
¿Cómo se dice en español «email»? | Correo electrónico | Carta de papel | Teléfono | Sobre | Las dos se entienden, pero hay palabra propia.
En la Región de Murcia, ¿qué es un «zagal»? | Un chico | Un pastel | Un pez | Un zapato | Es una palabra que también se usa en otros lugares.
En algunos países llaman «carro» al coche. ¿Está mal? | No, el español cambia según el lugar | Sí, siempre | Sí, es inglés | Solo lo dicen los niños | Hablan español unos 500 millones de personas como primera lengua.`);
export const LENGUA9B = [['palabras nuevas y antiguas', PRESTA5, 'neologismos5', DES]];

const INFER5 = lecturas(`
# Nora dejó el móvil boca abajo. Vibró una vez, dos, tres. Ella siguió pelando la misma mandarina, que ya no tenía piel. «¿No contestas?», preguntó su hermano. «Es publicidad», dijo sin levantar la vista.
¿Cómo está Nora? | Preocupada por algo | Muy contenta | Con mucha hambre | Dormida | Pela una mandarina que ya está pelada y no mira.
¿Es verdad que era publicidad? | Seguramente no | Seguro que sí | Lo dice el hermano | No llamaba nadie | Si fuera publicidad, no estaría tan nerviosa.
¿Qué detalle nos da la pista? | La mandarina ya no tenía piel | El hermano pregunta | Hay un móvil | Vibró | Hace un gesto sin pensar en lo que hace.
# El faro llevaba cuarenta años encendiéndose solo, sin farero. Por eso, cuando aquella noche se apagó, nadie en el pueblo supo a quién llamar. Solo la vieja Amalia se puso las botas y cogió la linterna.
¿Por qué nadie supo a quién llamar? | Porque ya no había farero | Porque era de noche | Porque no había teléfono | Porque el faro era nuevo | «Sin farero» desde hacía cuarenta años.
¿Qué va a hacer Amalia? | Subir al faro | Irse a dormir | Marcharse del pueblo | Llamar a la policía | Botas y linterna: va a salir de noche.
¿Qué puedes suponer de Amalia? | Que conocía bien el faro | Que era una niña | Que tenía miedo | Que acababa de llegar | Es mayor y sabe qué hacer. Quizá fue la farera.
# «Muy bien, Iker, magnífico», dijo su abuela mirando el suelo de la cocina. Había harina hasta en la lámpara. Iker levantó orgulloso un bizcocho del tamaño de una galleta.
¿Qué piensa la abuela de verdad? | Que ha ensuciado mucho | Que la cocina está limpia | Que el bizcocho es enorme | Que falta harina | Lo dice con ironía, mirando el suelo.
¿Cómo salió el bizcocho? | Muy pequeño | Muy grande | Quemado | Salado | «Del tamaño de una galleta».
¿Cómo se siente Iker? | Contento con lo que ha hecho | Triste | Enfadado | Avergonzado | «Levantó orgulloso».`);
const OIR5 = `
Atención, viajeros. El tren con destino a Águilas saldrá hoy de la vía tres, y no de la vía uno como es habitual, con quince minutos de retraso. | ¿De qué vía sale hoy el tren? | De la vía tres | De la vía uno | De la vía quince | De ninguna
Las abejas no nos pican porque sean malas. Solo lo hacen si se sienten en peligro, porque muchas mueren después de picar. | ¿Cuál es la idea principal? | Pican para defenderse | Pican por maldad | Nunca pican | Todas viven mucho
Yo creo que deberíamos comer en el patio, porque hace buen día. Además, así no hay que limpiar el comedor. | ¿Cuántas razones da? | Dos | Una | Tres | Ninguna
Mezcla la harina con el agua. Deja reposar la masa una hora. Mientras tanto, prepara el tomate. No enciendas el horno hasta el final. | ¿Qué haces mientras reposa la masa? | Preparar el tomate | Encender el horno | Echar el agua | Comer
Sara dice que no le importa haber perdido. Pero lleva una hora sin hablar y ha guardado la raqueta en el armario. | ¿Cómo está Sara de verdad? | Triste por perder | Contenta | Con sueño | Con hambre
El castillo se construyó en el siglo doce, se quemó en el quince y se restauró hace diez años. Hoy es un museo. | ¿Qué es hoy el castillo? | Un museo | Una ruina quemada | Un hotel | Un colegio
Buenos días. Llamo por la bici que venden. Me interesa, pero solo si tiene luces y si puedo verla antes del viernes. | ¿Qué pide quien llama? | Que tenga luces y verla pronto | Que sea roja | Que se la regalen | Que la lleven a casa
Algunos dicen que los murciélagos son ciegos. No es verdad. Ven, aunque para cazar de noche se guían sobre todo por el sonido. | ¿Qué es verdad sobre los murciélagos? | Que ven | Que son ciegos | Que no oyen | Que cazan de día`.trim().split('\n').map(l => l.split('|').map(x => x.trim()));
const escuchar5 = () => { const [t, p, c, ...f] = pick(OIR5); return mc(`Escucha. ${p}`, c, f, `Decía: «${t}»`, { decir: `${t} ${p}`, oir: true }); };
const TIPOS5 = banco(`
«Érase una vez un zapatero muy pobre…» ¿Qué tipo de texto es? | Narrativo | Descriptivo | Argumentativo | Instructivo | Cuenta lo que le pasa a alguien.
«Era una casa blanca, con dos balcones llenos de flores.» ¿Qué tipo de texto es? | Descriptivo | Narrativo | Argumentativo | Instructivo | Dice cómo es algo.
«Debemos cuidar el parque porque es de todos.» ¿Qué tipo de texto es? | Argumentativo | Narrativo | Descriptivo | Instructivo | Da una razón para convencer.
«Los volcanes son aberturas de la corteza terrestre.» ¿Qué tipo de texto es? | Expositivo | Narrativo | Argumentativo | Un diálogo | Explica un tema con datos.
«Corta por la línea y dobla la esquina.» ¿Qué tipo de texto es? | Instructivo | Narrativo | Descriptivo | Argumentativo | Dice qué hay que hacer, paso a paso.
¿Qué partes tiene una narración? | Planteamiento, nudo y desenlace | Título y firma | Pregunta y respuesta | Ingredientes y pasos | Se presenta, surge el problema y se resuelve.
¿Qué palabras abundan en una descripción? | Los adjetivos | Los números romanos | Las preguntas | Las órdenes | Ayudan a imaginar cómo es.
Escribes las normas de la piscina. ¿Qué tipo de texto usas? | Uno que da instrucciones | Un poema | Un cuento | Una descripción | Manda, permite o prohíbe.
¿Cómo empieza mejor un texto que explica qué es un eclipse? | Diciendo qué es | Con un chiste largo | Con mi opinión | Con la despedida | Primero la definición y después los detalles.
En una biografía se cuenta… | la vida de una persona real | un viaje inventado | una receta | el tiempo de mañana | Si la escribe la propia persona, es autobiografía.`);
const ARGU5 = banco(`
Quieres convencer de que haya más árboles en el patio. ¿Cuál es el mejor argumento? | Dan sombra y el patio está más fresco | Porque sí | Porque lo digo yo | Los árboles existen | Es una razón que se puede comprobar.
¿Qué es la tesis de un texto argumentativo? | La opinión que se defiende | El último ejemplo | El título del libro | Un dato falso | Después vienen los argumentos.
¿Qué refuerza más un argumento? | Un dato o un ejemplo | Gritar | Repetirlo | Insultar | Los datos se pueden comprobar.
Alguien dice: «No le hagáis caso, que lleva gafas». ¿Qué falla? | Ataca a la persona, no a su idea | Nada, es buena razón | Que habla poco | Que usa un dato | Las gafas no tienen que ver con lo que dice.
«Todos los perros muerden, porque a mí me mordió uno.» ¿Qué falla? | Un solo caso no vale para todos | Que los perros no existen | Que no hay opinión | Nada | Generaliza demasiado deprisa.
¿Cómo se responde a una opinión distinta con respeto? | Entiendo lo que dices, pero creo que… | Qué tontería. | Cállate. | Tú no sabes nada. | Primero escuchas y después das tu razón.
¿Qué hace la conclusión de un texto argumentativo? | Recuerda la opinión y la cierra | Empieza un tema nuevo | Pide perdón | Cuenta un chiste | Es lo último que se queda en la cabeza.
¿Cuál es un argumento a favor de ir andando al colegio? | Se hace ejercicio y no se contamina | Los colegios tienen puertas | Me llamo Leo | Llueve en otoño | Los demás no apoyan la idea.
¿Qué expresión introduce un argumento? | Porque | Érase una vez | Adiós | Quizá mañana | También «ya que» y «puesto que».`);
const NOTICIA5 = banco(`
¿Qué es el titular de una noticia? | La frase grande que la resume | La foto | El nombre del periódico | La última línea | Tiene que decir mucho con pocas palabras.
¿Qué seis preguntas contesta una noticia? | Qué, quién, cuándo, dónde, cómo y por qué | Cuánto, cuál y a qué hora | Solo qué y quién | Las del examen | Así no falta ningún dato importante.
¿Qué es la entradilla? | El primer párrafo, con lo más importante | El precio | Un anuncio | La firma | Va debajo del titular.
¿Cuál es un titular? | Una tormenta deja sin luz a tres barrios | Ayer, después de comer, salí a la calle y vi que… | Querida Ana: | Ingredientes: tres huevos | Es corto y dice lo que ha pasado.
¿En qué se diferencia una noticia de un artículo de opinión? | La noticia cuenta hechos | La noticia es más larga | La opinión lleva fotos | En nada | En el artículo, alguien dice lo que piensa.
¿Quién escribe las noticias? | Los periodistas | Los actores | Los lectores | Los árbitros | Buscan la información y la comprueban.
Te llega por mensaje: «¡Mañana cierran todos los colegios! ¡Pásalo!». ¿Qué haces? | Lo busco en una web oficial antes de creerlo | Lo reenvío | No voy al cole | Lo pongo en un cartel | «Pásalo» y muchas exclamaciones son mala señal.
¿Qué es una entrevista? | Un texto con preguntas y respuestas | Un cuento | Un poema | Una lista | Se prepara antes lo que se quiere preguntar.
¿Qué es un pie de foto? | El texto que explica la imagen | Los zapatos de la foto | El marco | El título del periódico | Dice quién sale, dónde y cuándo.
¿En qué orden va la información de una noticia? | De lo más importante a lo menos | Al revés | Por orden alfabético | Da igual | Así, aunque leas solo el principio, te enteras.`);
const RESUMEN5 = lecturas(`
# El lince ibérico estuvo a punto de desaparecer. En 2002 quedaban menos de cien. Desde entonces se han criado linces para soltarlos en el campo, se han protegido los conejos, que son su comida, y se han puesto pasos bajo las carreteras. Hoy hay más de dos mil, algunos también en la Región de Murcia.
¿Qué resumen recoge mejor el texto? | El lince casi desaparece, pero se está recuperando gracias a la ayuda | El lince come conejos | En 2002 había carreteras | Los linces viven bajo los puentes | Recoge lo que pasó y cómo se arregló.
¿Qué título pondrías al texto del lince? | El regreso del lince | Los conejos | Las carreteras | El año 2002 | El tema es la recuperación del lince.
¿Qué dato es secundario? | Que hay pasos bajo las carreteras | Que estuvo a punto de desaparecer | Que hoy hay más de dos mil | Que se está recuperando | Es una de las ayudas, un detalle.
# Dormir no es perder el tiempo. Mientras duermes, el cerebro ordena lo que has aprendido, los músculos se reparan y el cuerpo crece. Por eso, a tu edad, hacen falta entre nueve y doce horas. Si duermes poco, te cuesta más atender y te enfadas antes.
¿Qué idea principal tiene el texto del sueño? | Dormir es necesario para el cuerpo y el cerebro | Los músculos se cansan | Hay que levantarse tarde | Las noches son largas | Todo el texto explica para qué sirve dormir.
¿Qué pondrías en un esquema debajo de «Para qué sirve»? | Ordena lo aprendido, repara y hace crecer | Nueve horas | Te enfadas | Cama y almohada | Son las tres funciones que nombra.
¿Qué pasa si duermes poco? | Cuesta atender y te enfadas antes | Creces más | Aprendes más | Nada | Lo dice la última frase.
¿Qué se quita al hacer un resumen? | Los detalles y los ejemplos | La idea principal | El tema | Lo más importante | El resumen es corto y con tus palabras.`);
const GENEROS5 = banco(`
¿Cuáles son los tres grandes géneros de la literatura? | Narrativa, lírica y teatro | Largo, corto y medio | Libro, revista y tebeo | Terror, risa y amor | La narrativa cuenta, la lírica expresa y el teatro se representa.
¿Cómo se llaman las partes de una obra de teatro? | Actos y escenas | Versos y estrofas | Capítulos | Párrafos | Cada acto se divide en escenas.
En teatro, «(Entra corriendo)» es… | una acotación | un diálogo | un título | un verso | Dice a los actores qué hacer. No se lee en voz alta.
¿Quién cuenta la historia en una novela? | El narrador | El público | El dibujante | El título | Puede estar dentro o fuera de la historia.
«Yo salté al barco sin mirar atrás.» ¿Cómo es el narrador? | Es un personaje de la historia | Lo ve todo desde fuera | Es el lector | No hay narrador | Cuenta en primera persona.
¿Qué es un personaje secundario? | El que ayuda a la historia sin ser el principal | El malo | El que sale el segundo | El autor | Como el amigo del protagonista.
¿Qué es una novela? | Una narración larga | Un poema corto | Una obra de teatro | Una noticia | Un cuento es más breve.
En un romance, ¿qué versos riman? | Los pares | Los impares | Todos | Ninguno | Los romances antiguos se cantaban de pueblo en pueblo.
¿Qué hace un tema musical con un poema? | Le pone melodía | Lo borra | Lo convierte en noticia | Lo traduce | Muchas canciones son poemas de escritores.
¿En qué se diferencia el argumento del tema? El argumento es… | Lo que pasa en la historia | Lo que enseña | El número de páginas | Quién lo escribe | El tema es de qué trata en el fondo: la amistad, el miedo…
¿Dónde pasa la historia? Esa pregunta es sobre… | el espacio | el tiempo | el narrador | el tema | El lugar y la época cambian mucho una historia.`);
const POESIA5 = banco(`
¿Cuántas sílabas métricas tiene «Verde que te quiero verde»? | 8 | 5 | 10 | 6 | Ver-de-que-te-quie-ro-ver-de. Es un verso de García Lorca.
Riman «luna» y «cuna». ¿Qué rima es? | Consonante | Asonante | Ninguna | Libre | Desde la vocal fuerte coincide todo: -una.
Riman «casa» y «rama». ¿Qué rima es? | Asonante | Consonante | Ninguna | Doble | Solo coinciden las vocales: a, a.
«La noche abrió sus ojos» es una… | personificación | comparación | rima | exageración | La noche no tiene ojos: se la trata como a una persona.
«Corre como el viento» es una… | comparación | metáfora | personificación | onomatopeya | Lleva «como».
«El reloj hace tictac.» ¿Qué recurso es «tictac»? | Onomatopeya | Metáfora | Rima | Comparación | Imita un sonido.
«En el silencio solo se escuchaba un susurro de abejas que sonaba.» ¿Qué se repite? | El sonido de la s | El nombre | El verbo | El número | Garcilaso repite la s y parece que oyes las abejas: aliteración.
Cuando un verso acaba en palabra aguda, se cuenta… | una sílaba más | una sílaba menos | igual | el doble | Y si acaba en esdrújula, una menos.
¿Cómo se llama una estrofa de cuatro versos con rima? | Cuarteto o redondilla | Capítulo | Escena | Párrafo | Según lo largos que sean los versos.
¿Qué dice «tu risa es una campana»? | Que suena alegre y clara | Que es de metal | Que está en una torre | Que da la hora | Es una metáfora: dice que una cosa es otra porque se parecen.`);
const REGISTRO5 = banco(`
Escribes a la directora para pedir una canasta. ¿Cómo empiezas? | Estimada directora: | ¡Hola, tía! | Oye, tú: | Colega: | Es una situación formal.
¿Cuál es lenguaje coloquial? | Me mola un montón | Me agrada enormemente | Le agradezco su ayuda | Reciba un saludo | Se usa con amigos y familia.
¿Cuál pondrías en una carta formal? | Un cordial saludo | Chao | Besis | Venga, hasta luego | Es la despedida respetuosa.
En una entrevista de trabajo se habla de… | usted | tú y colega | nada | gritos | Es una situación formal.
¿Qué es el canal de un mensaje? | El medio por el que viaja | Quien habla | Lo que se dice | El idioma | El aire, el teléfono, el papel…
¿Quién es el receptor de este mensaje? «Mamá, he llegado bien.» | La madre | Quien ha llegado | El teléfono | Nadie | Es quien recibe el mensaje.
¿Qué necesitas saber antes de elegir cómo escribir? | Para quién y para qué escribo | El color del boli | Qué hora es | Cuánto pesa la hoja | No se escribe igual a un amigo que a un ayuntamiento.
¿Qué datos lleva una carta para reclamar algo? | Quién eres, qué ha pasado y qué pides | Un chiste | Solo tu firma | Un dibujo | Claro, ordenado y educado.
Un amigo lee en un mensaje «vale.» y cree que estás enfadado. ¿Por qué pasa? | En un mensaje no se oye el tono | Porque está mal escrito | Porque es largo | Porque lleva tilde | A veces conviene explicar cómo lo dices.
¿Qué gesto muestra que escuchas? | Mirar a quien habla y asentir | Mirar el móvil | Bostezar | Darse la vuelta | También se habla con el cuerpo.`);
const BUSCAR5 = banco(`
Haces un trabajo sobre Murcia y copias tres frases de un libro. ¿Qué debes hacer? | Decir de qué libro son | Nada | Cambiar el título | Ponerlas más grandes | Es respetar al autor. Si no, es plagio.
¿Qué datos hacen falta para citar un libro? | Autor, título, editorial y año | El precio | El color | Cuántas páginas has leído | Así otra persona puede encontrarlo.
¿Dónde miras de qué trata un libro sin leerlo entero? | En el índice y la contraportada | En el lomo | En la última palabra | En el precio | El índice dice las partes y sus páginas.
Buscas cuántos habitantes tiene Lorca. ¿Qué fuente es mejor? | La web del Instituto Nacional de Estadística | Un comentario en un vídeo | Un anuncio | Un cuento | Es un organismo oficial que los cuenta.
Dos páginas web dan datos distintos. ¿Qué haces? | Busco una tercera fuente fiable | Elijo la más bonita | Hago la media | Me quedo con la primera | Comparar evita errores.
¿Qué escribes en el buscador para saber qué comen los erizos? | alimentación erizo | hola quiero saber una cosa | animales | erizo bonito foto | Con pocas palabras y precisas sale mejor.
En la biblioteca, los libros de ciencias llevan números en el lomo. ¿Para qué? | Para ordenarlos por temas | Para saber el precio | Para contar las páginas | Son de adorno | Así los encuentras en su estante.
¿Qué es tomar notas? | Apuntar lo importante con pocas palabras | Copiarlo todo | Dibujar en el margen | Sacar buena nota | Después te sirven para escribir con tus palabras.
Una página no dice quién la escribe ni cuándo. ¿Qué piensas? | Que me fío menos | Que es la mejor | Que es oficial | Que es nueva | Autor y fecha ayudan a saber si es fiable.
Un programa de inteligencia artificial te da un dato. ¿Qué haces? | Lo compruebo en otra fuente | Lo copio tal cual | Lo borro todo | Creo que siempre acierta | A veces se equivoca y lo dice muy seguro.`);
const ORAL5 = banco(`
Vas a exponer en clase. ¿Qué haces primero? | Un guion con las ideas en orden | Aprenderme el libro | Salir y ya se verá | Elegir la ropa | Con un guion no te pierdes ni lees todo.
¿Cómo se empieza bien una exposición? | Diciendo de qué vas a hablar | Pidiendo perdón | Despidiéndote | Leyendo muy bajo | Saludas, dices el tema y las partes.
¿Adónde miras cuando expones? | A los compañeros | Al suelo | A la pared | Solo al papel | Así notas si te siguen.
¿Qué pones en la diapositiva? | Pocas palabras y una imagen | Todo lo que vas a decir | Nada nunca | Un texto muy pequeño | Si está todo escrito, la gente lee y no escucha.
Te quedas en blanco. ¿Qué haces? | Respiro y miro el guion | Me siento | Me invento datos | Lloro y me voy | Una pausa no se nota tanto como crees.
Hablas muy deprisa. ¿Qué te ayuda? | Hacer pausas entre ideas | Hablar más alto | Quitar las ideas | Mirar el reloj | La pausa deja tiempo para entender.
En un debate, ¿para qué está el moderador? | Para dar los turnos de palabra | Para ganar | Para hablar más que nadie | Para aplaudir | Cuida que todos hablen y se respeten.
Quieres intervenir y otra persona habla. ¿Qué haces? | Espero y levanto la mano | Hablo más alto | Me río | Me voy | Y apunto mi idea para no olvidarla.
«Me molesta que cojas mis cosas sin pedirlas. Pregúntame antes.» ¿Cómo es esta forma de hablar? | Clara y con respeto | Agresiva | Tímida | Mentirosa | Dices lo que sientes y lo que pides: es ser asertivo.
Un compañero termina su exposición. ¿Qué comentario ayuda más? | Se entendía bien; yo hablaría un poco más alto | Fatal | No me ha gustado | Perfecto, sin más | Dice algo bueno y algo que mejorar.`);
const LENGUAS5 = banco(`
¿Qué lenguas son oficiales en alguna comunidad de España, además del castellano? | Catalán, gallego y euskera, entre otras | Inglés y francés | Latín y griego | Ninguna | En la Comunidad Valenciana se llama valenciano, y en el Valle de Arán se habla aranés.
¿Qué es la lengua de signos? | Una lengua que se hace con manos, cara y cuerpo | Un juego de mímica | Un código secreto | Escribir en el aire | Tiene su gramática, como cualquier lengua.
¿La lengua de signos es igual en todo el mundo? | No, hay muchas distintas | Sí, es universal | Sí, menos en España | Solo hay dos | En España se usan la española y la catalana.
Para hablar con una persona sorda que lee los labios, conviene… | mirarla de frente y hablar claro | gritar | hablar de espaldas | taparse la boca | Gritar no ayuda y cambia la forma de los labios.
«Los de ese pueblo hablan mal.» ¿Qué es esa frase? | Un prejuicio | Un hecho | Un dato | Una regla | Ningún acento es mejor que otro.
¿Cuál evita dejar fuera a alguien? | Las personas que vienen a clase | Los listos y los tontos | Los normales y los otros | Los niños de verdad | Las palabras también pueden cuidar.
¿Qué ventaja tiene saber varias lenguas? | Puedes hablar con más gente | Se olvida la primera | Ninguna | Hablas más bajo | Y al compararlas entiendes mejor la tuya.
«Noche», en catalán «nit», en gallego «noite», en francés «nuit». ¿Por qué se parecen? | Vienen del latín | Por casualidad | Son la misma lengua | Las inventó una persona | Son lenguas hermanas: románicas.
¿Qué lengua de España no viene del latín? | El euskera | El gallego | El catalán | El castellano | Es más antigua y no se sabe de dónde viene.
¿Qué es el braille? | Un alfabeto de puntos que se lee con los dedos | Una lengua de signos | Un idioma | Un baile | Lo usan personas ciegas. Está en los ascensores y en las medicinas.`);
export const LENGUA10 = [['leer entre líneas', INFER5, 'inferir5', MIN], ['escuchar y entender', escuchar5, 'escuchar5', MIN], ['tipos de textos', TIPOS5, 'tipos5', MIN], ['convencer con razones', ARGU5, 'argumentar5', MIN], ['las noticias', NOTICIA5, 'noticia5', MIN], ['ideas principales y resumen', RESUMEN5, 'resumen5', MIN], ['narrativa, poesía y teatro', GENEROS5, 'generos5', MIN], ['hablar según con quién', REGISTRO5, 'registro5', MIN], ['buscar y citar', BUSCAR5, 'buscarCitar5', MIN], ['hablar en público', ORAL5, 'oral5', MIN], ['muchas lenguas y respeto', LENGUAS5, 'lenguas5', MIN]];
const MITOS5 = banco(`
¿Quién se enfrentó a unos molinos creyendo que eran gigantes? | Don Quijote | El Cid | Ulises | Robin Hood | Sale en la novela de Cervantes, publicada en 1605.
¿Cómo se llama el amigo y escudero de don Quijote? | Sancho Panza | Platero | Rocinante | Lazarillo | Rocinante era su caballo.
¿Qué animal era Platero? | Un burro | Un perro | Un caballo | Un gato | «Pequeño, peludo, suave», escribió Juan Ramón Jiménez.
Lázaro de Tormes sirve a un ciego y pasa hambre. ¿De qué libro es? | El Lazarillo de Tormes | Don Quijote | Platero y yo | El Principito | Se publicó en 1554 y no se sabe quién lo escribió.
¿Qué héroe griego tardó diez años en volver a casa desde Troya? | Ulises | Hércules | Aquiles | Teseo | Lo cuenta la Odisea.
¿Qué había en el laberinto de Creta, según el mito? | El Minotauro | Un dragón | Medusa | Un unicornio | Mitad hombre y mitad toro.
¿Qué diferencia a un mito de una noticia? | El mito lo imaginaron para explicar el mundo | El mito es más corto | La noticia es más antigua | Ninguna | Con mitos explicaban el rayo, el mar o las estaciones.
¿Qué escritora creó a Celia, una niña que lo pregunta todo? | Elena Fortún | Gloria Fuertes | Rosalía de Castro | Carmen Conde | Sus libros empezaron a salir hacia 1929.
¿Qué escritora de Cartagena fue la primera mujer en la Real Academia Española? | Carmen Conde | Gloria Fuertes | Elena Fortún | María Moliner | Entró en 1979.`);
export const LENGUA10B = [['los secretos de un poema', POESIA5, 'poesia5', DES], ['mitos y libros famosos', MITOS5, 'clasicos5', EXT]];

// ---------- Ciencias de la Naturaleza ----------
const DIGE5 = banco(`
¿Qué recorrido hace la comida? | Boca, esófago, estómago e intestinos | Boca, pulmones y estómago | Boca, corazón e intestinos | Estómago, boca y esófago | Baja por el esófago hasta el estómago y sigue por los intestinos.
¿Qué hace la saliva? | Moja la comida y empieza a deshacerla | Mata el hambre | Limpia la sangre | Nada | La digestión empieza en la boca.
¿Qué pasa en el intestino grueso? | Se recupera agua y se forman las heces | Entra el aire | Se mastica | Se fabrica la sangre | Lo que no sirve sale por el ano.
¿Qué es el hígado? | Un órgano que fabrica la bilis y limpia sustancias | Un hueso | Un músculo de la pierna | Una parte del pulmón | La bilis ayuda a digerir las grasas.
¿Por dónde pasa el aire al respirar? | Nariz, tráquea, bronquios y pulmones | Nariz, estómago y pulmones | Boca, esófago y corazón | Oído, tráquea y pulmones | Los bronquios son dos ramas de la tráquea.
¿Por qué es mejor respirar por la nariz? | Calienta, humedece y filtra el aire | Entra más comida | Se oye mejor | No es mejor | Los pelillos y el moco atrapan el polvo.
¿Qué hace el diafragma al tomar aire? | Baja y deja sitio a los pulmones | Sube y los aprieta | Se para | Mastica | Es un músculo que está debajo de los pulmones.
¿Qué gas echamos al espirar? | Más dióxido de carbono | Solo oxígeno | Helio | Ninguno | El cuerpo lo produce al usar la energía de los alimentos.
¿Por qué no se puede tragar y respirar a la vez? | La epiglotis tapa la tráquea al tragar | Porque el corazón se para | Porque no cabe la lengua | Sí se puede | Es como una tapita. Si falla, nos atragantamos.
¿Para qué comemos y respiramos? | Para obtener energía | Para dormir | Para crecer solo de noche | Para pensar menos | Con los nutrientes y el oxígeno, las células consiguen energía.`);
const SANGRE5 = banco(`
¿Cuál es el trabajo del corazón? | Empuja la sangre por todo el cuerpo | Fabrica ideas | Digiere la comida | Limpia el aire | Es un músculo que no descansa nunca.
¿Qué llevan las venas? | La sangre que vuelve al corazón | La sangre que sale del corazón | El aire | La comida | Las arterias la sacan y las venas la devuelven.
¿Qué son los capilares? | Vasos muy finos que llegan a todas partes | Pelos | Huesos pequeños | Músculos | Ahí la sangre deja el oxígeno y recoge los desechos.
¿Qué hacen las plaquetas? | Tapan las heridas | Llevan oxígeno | Ven los colores | Mueven los huesos | Forman la costra.
¿Dónde se forma la orina? | En los riñones | En el estómago | En los pulmones | En el hígado | Los riñones filtran la sangre.
¿Dónde se guarda la orina hasta que vas al baño? | En la vejiga | En el riñón | En el intestino | En el estómago | Cuando se llena, avisa.
¿Qué sale por el sudor? | Agua y sales | Sangre | Aire | Bilis | También sirve para refrescar el cuerpo.
¿Dónde notas las pulsaciones? | En la muñeca y en el cuello | En el pelo | En las uñas | En los dientes | Ahí hay arterias cerca de la piel.
¿Por qué hay que beber agua? | Porque la perdemos al sudar, orinar y respirar | Porque engorda | Para que pese el cuerpo | Porque no hay otra cosa | Más de la mitad del cuerpo es agua.
Mides tus pulsaciones sentado y después de correr. ¿Qué encuentras? | Que suben al correr | Que bajan al correr | Que no cambian | Que desaparecen | Los músculos piden más oxígeno.`);
const RELA5 = banco(`
Tocas algo que quema y apartas la mano sin pensar. ¿Qué es? | Un reflejo | Un sueño | Un pensamiento | Una enfermedad | La orden sale de la médula, sin esperar al cerebro.
¿Qué camino sigue la información cuando ves un balón y lo paras? | Ojos, cerebro y músculos | Músculos, ojos y cerebro | Cerebro, pulmones y ojos | Pies, ojos y oídos | Los sentidos avisan, el cerebro decide y los músculos actúan.
¿Qué parte del cerebro nos ayuda a mantener el equilibrio? | El cerebelo | La lengua | La retina | La costilla | Está detrás, debajo del cerebro.
¿Qué llevan los nervios? | Mensajes | Sangre | Aire | Comida | Van de los sentidos al cerebro y del cerebro a los músculos.
¿Qué parte del ojo deja pasar más o menos luz? | La pupila | La pestaña | La ceja | El párpado | Es el círculo negro: se hace pequeña con mucha luz.
¿Qué parte del oído vibra con el sonido? | El tímpano | El lóbulo | La nariz | La retina | Es una piel muy fina. Los ruidos fuertes la dañan.
¿Dónde está el sentido del tacto? | En toda la piel | Solo en las manos | En los huesos | En el pelo | Hay zonas más sensibles, como los dedos y los labios.
Estás resfriado y la comida sabe a poco. ¿Por qué? | El olfato ayuda al gusto | La lengua se duerme | La comida cambia | Los dientes se tapan | Con la nariz tapada llega menos olor.
¿Cómo trabajan los músculos del brazo al doblarlo? | Uno se encoge y otro se estira | Se encogen todos | No trabajan | Se rompen | Trabajan por parejas: bíceps y tríceps.
¿Qué hay que hacer para cuidar los oídos? | Bajar el volumen de los auriculares | Meter bastoncillos hasta el fondo | Gritar | Ponerlos más altos | El oído que se daña no se recupera.`);
const REPRO5 = banco(`
¿De qué está formado el principio de una nueva vida humana? | De la unión de un óvulo y un espermatozoide | De una semilla | De un hueso | De una gota de agua | A esa unión se le llama fecundación.
¿Dónde se produce el óvulo? | En los ovarios | En el estómago | En los pulmones | En los riñones | Los ovarios son parte del aparato reproductor femenino.
¿Dónde se producen los espermatozoides? | En los testículos | En el corazón | En la vejiga | En el hígado | Son parte del aparato reproductor masculino.
¿Cuánto dura más o menos un embarazo humano? | Nueve meses | Tres meses | Un año y medio | Un mes | Unas cuarenta semanas.
¿Cómo recibe el alimento el bebé antes de nacer? | Por el cordón umbilical | Por la boca | Por la nariz | No necesita alimento | Le llegan nutrientes y oxígeno de la madre. El ombligo es la marca.
¿Qué es el parto? | El momento de nacer | Una vacuna | Un viaje | El primer año de vida | El bebé sale del cuerpo de la madre.
Los mellizos nacen de… | dos óvulos distintos | un óvulo que se divide | dos madres | un solo espermatozoide | Los gemelos idénticos vienen de un óvulo que se divide.
¿Por qué nos parecemos a la familia? | Heredamos características de los padres biológicos | Porque comemos lo mismo | Por casualidad | Por vivir juntos | El color de los ojos o del pelo se heredan. Otras cosas se aprenden.
¿Cómo pueden ser las familias? | De muchas maneras, y todas valen | Solo de una manera | Siempre de cuatro personas | Siempre con hijos | Con hijos biológicos o adoptados, con una o dos personas al cargo…`);
const PUBER5 = banco(`
¿Qué es la pubertad? | La época en que el cuerpo empieza a hacerse adulto | Una enfermedad | Una fiesta | Una asignatura | Suele empezar entre los 8 y los 14 años.
¿Todos cambian a la misma edad? | No, cada cuerpo lleva su ritmo | Sí, a los 12 | Sí, el mismo día | Solo los altos | Empezar antes o después es normal.
¿Qué cambio les pasa a chicos y chicas? | Sale vello y crecen deprisa | Se encogen | Pierden la voz para siempre | Dejan de comer | Y también se suda más y pueden salir granos.
¿Qué es la menstruación o regla? | Un sangrado normal, más o menos cada mes | Una herida | Una enfermedad | Un castigo | Empieza en la pubertad en las personas con útero.
A una compañera le ha venido la regla en clase. ¿Qué haces? | La ayudo con naturalidad y respeto | Me río | Se lo cuento a todos | Me aparto | Es algo normal del cuerpo.
¿Por qué cambia la voz en la pubertad? | Porque crece la laringe | Por un resfriado | Por gritar | Porque se quiere | Se nota más en los chicos.
En la pubertad cambian mucho las emociones. ¿Qué ayuda? | Hablar con alguien de confianza | Callárselo siempre | Enfadarse con todos | No dormir | Pasar de reír a llorar es normal.
Ahora sudas más. ¿Qué conviene hacer? | Ducharse y cambiarse de ropa a menudo | Echarse colonia y ya está | No beber | No moverse | La higiene cambia al crecer.
Ves en una red cuerpos perfectos. ¿Qué piensas? | Muchas fotos están retocadas | Que todos son así | Que el mío está mal | Que debo dejar de comer | Hay cuerpos de muchas formas.
Alguien quiere tocarte y tú no quieres. ¿Qué haces? | Digo que no y lo cuento a un adulto de confianza | Me callo | Lo dejo pasar | Guardo el secreto | Tu cuerpo es tuyo. Nadie puede pedirte ese secreto.
¿Con quién se pueden hablar las dudas sobre los cambios del cuerpo? | Con la familia, el médico o un profesor | Con un desconocido en internet | Con nadie | Solo con un vídeo | Son preguntas normales.`);
const MENU5 = banco(`
¿Cómo es un plato saludable? | Medio de verduras, un cuarto de cereales y otro de proteínas | Todo de carne | Medio de dulces | Todo de pasta | Y agua para beber, y fruta de postre.
¿Qué nos dan las legumbres, el pescado y los huevos? | Proteínas, para crecer y reparar el cuerpo | Solo agua | Solo azúcar | Nada | Los músculos se forman con ellas.
¿Qué nos dan el pan, el arroz y la pasta? | Hidratos de carbono: energía | Solo vitaminas | Solo grasa | Solo agua | Mejor si son integrales.
¿Para qué sirve la fibra? | Para que el intestino funcione bien | Para ver mejor | Para tener sueño | Para las uñas | Está en la fruta, la verdura y las legumbres.
En la etiqueta, el primer ingrediente es azúcar. ¿Qué quiere decir? | Que es lo que más lleva | Que es lo que menos lleva | Que no lleva | Que es sano | Los ingredientes van de más a menos.
«Caducidad» y «consumir preferentemente» no son lo mismo. ¿Qué pasa con la caducidad? | Después de ese día no hay que comerlo | Después sabe un poco peor | Da igual | Es el día en que se hizo | Lo otro solo avisa de que puede perder sabor.
¿Qué merienda es mejor para diario? | Fruta y un puñado de frutos secos | Bollos | Patatas de bolsa | Refresco y chuches | Los otros se dejan para alguna vez.
¿Qué compra contamina menos? | Fruta de temporada de cerca | Fruta traída en avión | Todo envuelto en plástico | Más de lo que voy a comer | Viaja menos y necesita menos envases.
¿Qué son las kilocalorías de una etiqueta? | La energía que da el alimento | El precio | El peso | La fecha | El cuerpo la usa para moverse, crecer y pensar.
Una etiqueta avisa de «trazas de cacahuete». ¿A quién le importa mucho? | A quien tiene alergia | A quien tiene sed | A nadie | A quien tiene prisa | Una alergia puede ser muy grave.
Vuelves de correr con mucha sed. ¿Qué bebes? | El agua | El refresco | La bebida energética | El zumo de bote | Las bebidas energéticas no son para niños.`);
const DROGAS5 = banco(`
¿Qué es una droga? | Una sustancia que cambia cómo funciona el cuerpo y puede enganchar | Un alimento | Un juego | Una vitamina | Algunas son legales, como el alcohol y el tabaco, y también hacen daño.
¿Qué quiere decir que una sustancia crea adicción? | Que cuesta mucho dejarla | Que está buena | Que es cara | Que es legal | El cuerpo y la cabeza la piden.
¿Qué daño hace el alcohol en un cerebro que está creciendo? | Afecta a la memoria y al aprendizaje | Ninguno | Lo hace más listo | Solo da sueño | Por eso está prohibido vender alcohol a menores.
¿Qué pasa si respiras el humo de quien fuma? | También te hace daño | Nada | Te da energía | Te cura la tos | Eres fumador pasivo.
Los cigarrillos electrónicos huelen a fruta. ¿Son sanos? | No, llevan sustancias dañinas y pueden enganchar | Sí, son fruta | Sí, son solo agua | Solo los rojos | El sabor engaña.
Un chico mayor te ofrece un cigarro y dice que «no pasa nada». ¿Qué haces? | Digo que no y me voy | Lo pruebo una vez | Me lo guardo | Lo comparto | Un amigo de verdad respeta tu no.
¿Se pueden tomar medicinas sin que lo diga un médico o tu familia? | No, pueden ser peligrosas | Sí, siempre | Sí, si saben bien | Solo por la noche | Hasta las medicinas hacen daño si se toman mal.
¿Por qué los conductores no deben beber alcohol? | Reaccionan más despacio | Hace ruido | El coche se para | Les da hambre | Aumenta mucho el riesgo de accidente.
Alguien de tu familia bebe demasiado y te preocupa. ¿Qué haces? | Se lo cuento a un adulto de confianza | Me lo callo | Pienso que es mi culpa | Le grito | No es culpa tuya y hay gente que ayuda.`);
const DESCANSO5 = banco(`
¿Cuánto conviene dormir a los 10 u 11 años? | Entre 9 y 12 horas | 5 horas | 7 horas | 15 horas | Dormir ayuda a crecer, aprender y estar de buen humor.
¿Qué ayuda a dormir mejor? | Acostarse siempre a la misma hora | Una pantalla en la cama | Un refresco de cola | Correr justo antes | El cuerpo se acostumbra al horario.
Llevas dos horas jugando y no has salido en todo el día. ¿Qué haces? | Paro y me muevo un rato | Sigo otras dos | Como delante de la pantalla | Subo el brillo | El cuerpo necesita moverse y los ojos, descansar.
¿Cuál es una señal de que usas demasiado una pantalla? | Me enfado si me la quitan y dejo de quedar | La uso para un trabajo | La apago yo | Me canso pronto | Si pasa, habladlo en casa.
Es domingo y estás aburrido. ¿Qué plan te viene bien? | Quedar con amigos al aire libre | Pasar el día tumbado | Mirar el móvil hasta la noche | Dormir todo el día | Moverse, reír y tomar el aire: todo junto.
¿Qué hace bien pasar tiempo en la naturaleza? | Baja el estrés y anima a moverse | Da sueño siempre | Nada | Empeora la vista | Un parque también vale.
¿Cuál es una amistad sana? | Os escucháis y podéis decir que no | Uno manda siempre | Te pide secretos que te hacen daño | Solo te llama si quiere algo | En la amistad hay respeto por los dos lados.
Tu abuela está enferma y tus padres, muy cansados. ¿Cómo puedes cuidar? | Ayudo en casa y le hago compañía | Me voy a mi cuarto | Pido la cena | Hago ruido | Cuidar es tarea de todos.
¿Por qué tener horas para todo ayuda? | Hay tiempo de estudiar, jugar y descansar | Porque se estudia menos | Porque no se duerme | No ayuda | Un horario evita las prisas de última hora.
¿Por qué conviene apartar la vista de la pantalla cada poco? | Los ojos se cansan de mirar de cerca | Se gasta la pantalla | Se borra | Da igual | Mira algo lejano unos segundos.`);
const ENFER5 = banco(`
¿Cuál es una enfermedad infecciosa? | La gripe | Una pierna rota | La alergia al polen | La miopía | La causa un microbio y se contagia.
¿Por qué los antibióticos no curan la gripe? | La gripe la causa un virus | Son muy caros | Saben mal | Sí la curan | Solo sirven contra las bacterias. Los receta un médico.
¿Cómo hay que toser? | En el codo o en un pañuelo | En la mano | Al aire | En la mesa | La mano toca después todo lo demás.
¿Qué hace el cuerpo cuando hay fiebre? | Se defiende de una infección | Se enfría | Crece | Duerme | La fiebre es una señal de que está luchando.
¿Cuándo conviene lavarse las manos? | Antes de comer y después del baño | Solo los domingos | Solo si se ven sucias | Nunca | Los microbios no se ven.
¿Para qué va uno al médico si está sano? | Para revisiones y vacunas | Para nada | Para faltar a clase | Para comprar | Prevenir es mejor que curar.
¿Qué previene la caries? | Cepillarse y tomar poco azúcar | Comer chicles | No beber agua | Morder hielo | Las bacterias de la boca viven del azúcar.
¿Qué enfermedad NO se contagia? | La diabetes | La varicela | El resfriado | La gripe | Puedes jugar con quien la tiene sin ningún problema.
La ONCE, los perros guía y las rampas ayudan a… | personas con discapacidad | quien está resfriado | los turistas | nadie | Si se quitan barreras, todos podemos participar.`);
export const NATURA9 = [['comer y respirar por dentro', DIGE5, 'digestion5', MIN], ['la sangre y los riñones', SANGRE5, 'sangre5', MIN], ['sentidos, cerebro y movimiento', RELA5, 'relacion5', MIN], ['cómo empieza la vida', REPRO5, 'nacer5', MIN], ['crecer: la pubertad', PUBER5, 'pubertad5', MIN], ['menús y etiquetas', MENU5, 'menus5', MIN], ['decir no a las drogas', DROGAS5, 'drogas5', MIN], ['dormir, pantallas y tiempo libre', DESCANSO5, 'descanso5', MIN]];
export const NATURA9B = [['evitar enfermedades', ENFER5, 'enfermedades5', DES]];

const DENSI5 = banco(`
¿Qué es la masa? | La cantidad de materia que tiene algo | Lo que ocupa | Lo que mide de alto | Su color | Se mide con una balanza, en gramos o kilos.
¿Qué es el volumen? | El espacio que ocupa algo | Lo que pesa | Lo rápido que va | La temperatura | Se mide en litros o en centímetros cúbicos.
Un kilo de hierro y un kilo de plumas. ¿Qué pesa más? | Pesan lo mismo | El hierro | Las plumas | Depende del día | Las plumas ocupan mucho más, pero las dos cosas son un kilo.
Dos cubos del mismo tamaño: uno de corcho y otro de plomo. ¿Cuál es más denso? | El de plomo | El de corcho | Los dos igual | Ninguno | En el mismo espacio hay más masa.
¿Por qué flota el corcho en el agua? | Es menos denso que el agua | Es pequeño | Es redondo | Es marrón | Flota lo que es menos denso que el líquido.
Un barco es de hierro y flota. ¿Cómo puede ser? | Por dentro está hueco, lleno de aire | El hierro no pesa | El mar está frío | Va deprisa | El conjunto de hierro y aire es menos denso que el agua.
Un huevo se hunde en agua del grifo y flota en agua con mucha sal. ¿Por qué? | El agua salada es más densa | El huevo encoge | La sal lo empuja | El huevo se seca | Por eso cuesta menos flotar en el Mar Menor.
¿Cómo mides el volumen de una piedra? | Con el agua que sube en un vaso medidor | Con una regla | Con una balanza | Con un reloj | La piedra ocupa el sitio del agua.
Aplastas una bola de plastilina. ¿Qué no cambia? | La masa | La forma | La altura | Nada cambia | No has quitado ni puesto plastilina.
Un bloque tiene 20 g y ocupa 10 cm³. ¿Cuántos gramos hay en cada cm³? | 2 | 200 | 10 | 30 | 20 entre 10. Es su densidad: 2 gramos por centímetro cúbico.
Hinchas un globo y lo pesas. ¿Qué encuentras? | Que pesa un poco más que vacío | Que pesa menos | Que no pesa | Que pesa un kilo | El aire también es materia y tiene masa.`);
const ENER5 = banco(`
¿Qué es la energía? | Lo que permite que haya cambios y movimiento | Un gas | Una máquina | Un color | Hace falta para mover, calentar o iluminar.
¿Qué forma de energía tiene un coche en marcha? | Cinética, de movimiento | Sonora | Química | Luminosa | Cuanto más rápido va, más tiene.
¿Qué energía guardan los alimentos y la gasolina? | Química | Eléctrica | Sonora | Cinética | Se libera al digerirlos o al quemarla.
En una tostadora, la electricidad se transforma sobre todo en… | calor | sonido | movimiento | luz del sol | También un poco en luz: por eso brilla por dentro.
En un ventilador, la electricidad se transforma sobre todo en… | movimiento | calor | comida | luz | El motor hace girar las aspas.
Una piedra en lo alto de un muro tiene energía… | potencial, por estar en alto | sonora | eléctrica | ninguna | Si cae, se convierte en movimiento.
¿Qué hace una planta con la luz del Sol? | La guarda como energía química en su alimento | La refleja toda | La convierte en ruido | Nada | Por eso casi toda la energía de la comida viene del Sol.
Te frotas las manos con fuerza. ¿Qué pasa? | El movimiento se transforma en calor | Se enfrían | Se hace la luz | Nada | Es el rozamiento.
¿Se puede crear energía de la nada? | No, solo se transforma | Sí, con una pila | Sí, con un botón | Solo en verano | La pila la tenía guardada.
¿Qué transforma una dinamo de bici? | Movimiento en electricidad | Luz en calor | Sonido en luz | Calor en agua | Pedaleas y se enciende el faro.
Tocas una guitarra. ¿En qué se transforma el movimiento de las cuerdas? | En sonido | En luz | En electricidad | En comida | Las cuerdas hacen vibrar el aire.`);
const RENOV5 = banco(`
¿Qué quiere decir que una energía es renovable? | Que no se agota al usarla | Que es gratis | Que es nueva | Que no sirve | El Sol y el viento siguen ahí mañana.
¿De dónde viene el petróleo? | De restos de seres vivos de hace millones de años | Del mar de hoy | De los volcanes | De las nubes | Tarda tanto en formarse que se acaba.
¿Qué son el carbón, el petróleo y el gas natural? | Combustibles fósiles | Energías renovables | Metales | Plantas | Al quemarlos sale dióxido de carbono.
¿Qué energía usa el calor de dentro de la Tierra? | Geotérmica | Eólica | Solar | Hidráulica | «Geo» es tierra y «termo», calor.
¿Qué es la biomasa? | Restos de plantas y animales que dan energía | Un tipo de pila | Una roca | Un gas del espacio | Como la leña, la cáscara de almendra o el estiércol.
¿Por qué hay muchos paneles solares en la Región de Murcia? | Tiene muchas horas de sol | Llueve todos los días | Hace mucho frío | No hay otra cosa | Unas 3000 horas de sol al año.
¿Qué problema tiene la energía nuclear? | Deja residuos peligrosos durante mucho tiempo | Hace viento | Se moja | No da electricidad | A cambio, casi no emite dióxido de carbono.
¿Qué desventaja tiene la energía eólica? | Si no hay viento, no produce | Contamina el agua | Se acaba en un año | Quema carbón | Por eso se combinan varias fuentes y se guarda energía en baterías.
¿Qué aparato gasta más en casa? | El que calienta o enfría | La bombilla LED | El reloj | El timbre | Calefacción, horno, aire acondicionado y termo.
¿Cuál es la energía que menos contamina? | La que no se gasta | La del carbón | La del gas | La del petróleo | Ahorrar es la mejor ayuda.`);
const CIRCU5 = banco(`
¿Qué partes tiene un circuito sencillo? | Pila, cables, interruptor y bombilla | Pila y agua | Bombilla y madera | Cables y papel | La corriente sale de la pila, recorre el circuito y vuelve.
El circuito está cortado en un punto. ¿Qué hace la bombilla? | No se enciende | Brilla más | Parpadea | Explota | La corriente necesita un camino cerrado.
Abres el interruptor. ¿Qué pasa? | Se corta la corriente | Pasa más corriente | Se carga la pila | Nada | Abrir un circuito es cortarlo; cerrarlo, unirlo.
Pones una cuchara de metal para unir dos cables. ¿Se enciende la bombilla? | Sí, el metal conduce | No, nunca | Solo si es de noche | Solo si está mojada | Prueba siempre con pilas pequeñas, nunca con un enchufe.
Pones una goma para unir dos cables. ¿Se enciende la bombilla? | No, la goma es aislante | Sí, mucho | Sí, un poco | Solo si es roja | Por eso los guantes de los electricistas son de goma.
Dos bombillas en serie y se funde una. ¿Qué pasa con la otra? | Se apaga también | Sigue igual | Brilla el doble | Cambia de color | En serie hay un solo camino.
Dos bombillas en paralelo y se funde una. ¿Qué pasa con la otra? | Sigue encendida | Se apaga | Se funde | Explota | Cada una tiene su camino. Así están las de casa.
¿Qué hace la pila en un circuito? | Da la energía que mueve la corriente | Corta la corriente | Da la luz | Aísla | Tiene un polo positivo y otro negativo.
¿Qué NO se debe hacer nunca? | Tocar un enchufe con las manos mojadas | Usar pilas pequeñas | Apagar la luz | Mirar una bombilla apagada | El agua del grifo conduce la corriente.
¿Qué pieza convierte la corriente en movimiento? | El motor | La bombilla | El timbre | El cable | Está en la lavadora, en el coche teledirigido y en los robots.
Se ha gastado la pila de tu circuito. ¿Dónde la tiras? | En un contenedor especial para pilas | En la basura | En el váter | En el contenedor azul | Llevan sustancias que contaminan mucho.`);
const FASES5 = banco(`
Ordena una investigación. ¿Qué va justo después de hacerse una pregunta? | Pensar una respuesta posible: la hipótesis | Escribir la conclusión | Contarlo a la clase | Tirar los datos | Pregunta, hipótesis, experimento, datos y conclusión.
¿Cuál es una pregunta que se puede investigar? | ¿Se seca antes la ropa al sol o a la sombra? | ¿Es bonito el sol? | ¿Quién es el mejor? | ¿Me gusta la ropa? | Se puede probar y medir.
Quieres saber si el agua caliente disuelve antes el azúcar. ¿Qué cambias de un vaso a otro? | La temperatura del agua | La cantidad de azúcar | El tamaño del vaso | Todo | Lo que se quiere estudiar; lo demás se deja igual.
En ese mismo experimento, ¿qué mides? | El tiempo que tarda en disolverse | El color del vaso | Lo dulce que está | La hora del día | Con un cronómetro.
¿Para qué sirve una tabla de datos? | Para ordenar lo que mides | Para adornar | Para inventar resultados | Para no medir | Así se comparan y se hace el gráfico.
Un compañero cambia un dato para que le salga bien. ¿Qué piensas? | Eso no es ciencia: hay que contar lo que sale | Qué listo | Que da igual | Que hay que cambiarlos todos | Un resultado inesperado también enseña.
¿Qué instrumento usas para medir 15 ml de agua? | Una probeta o una jeringuilla | Una regla | Una lupa | Un termómetro | Tienen marcas para leer el volumen.
¿Para qué se cuenta cómo se ha hecho un experimento? | Para que otros puedan repetirlo | Para que sea largo | Para presumir | Para no terminar | Si a otros les sale igual, nos fiamos más.
«Todas las plantas de mi casa son verdes, así que todas las del mundo lo son.» ¿Qué falla? | Son pocos casos para decir «todas» | Que no hay plantas | Que son verdes | Nada | Hay que buscar más datos, y también ejemplos que lo contradigan.
¿Qué norma de seguridad vale siempre? | No probar ni oler productos sin permiso | Correr con tijeras | Trabajar solo a escondidas | Mezclar lo que haya | Y lavarse las manos al terminar.`);
const DISENO5 = banco(`
Vas a construir una mano robótica. ¿Qué haces primero? | Pensar para qué la necesito | Pegar piezas al azar | Pintarla | Venderla | Primero se entiende el problema.
Antes de fabricar un invento se hace un prototipo. ¿Por qué? | Para probar la idea antes de acabarla | Para venderlo | Para la foto | Para guardarlo | Puede ser de cartón: sirve para descubrir fallos.
El prototipo se rompe al probarlo. ¿Qué haces? | Busco qué ha fallado y lo mejoro | Lo dejo | Digo que funciona | Culpo al pegamento y ya está | Equivocarse es parte de inventar.
¿Qué es un sensor? | Una pieza que nota algo: luz, calor, distancia | Un motor | Una pila | Un cable | Es como el sentido de un robot.
Una puerta se abre sola al acercarte. ¿Qué lleva? | Un sensor y un motor | Un muelle y una vela | Una persona escondida | Solo una bombilla | El sensor te nota y el motor la mueve.
¿Qué hace una impresora 3D? | Crea objetos capa a capa | Imprime fotos | Copia llaves de papel | Hace ruido | Con ella se fabrican piezas y prótesis.
¿Qué hace un simulador? | Imita algo real para probar sin peligro | Mide la fiebre | Pega piezas | Guarda fotos | Los pilotos aprenden así.
En un equipo, ¿cómo se reparten mejor las tareas? | Según lo que hace falta y lo que cada uno puede | Todo lo hace uno | Nadie hace nada | A suertes y sin hablar | Y se revisa juntos.
Tu puente aguanta 2 kilos y tenía que aguantar 5. ¿Cumple? | No, hay que reforzarlo | Sí, es bonito | Sí, casi | No importa | Se compara con el objetivo que se puso al principio.
¿Qué forma aguanta mejor en un puente o una torre? | El triángulo | El círculo | El cuadrado | Cualquiera | No se deforma. Míralo en las grúas.`);
const ACCID5 = banco(`
¿Qué haces antes de cruzar por un paso de peatones? | Miro a los dos lados y compruebo que paran | Cruzo corriendo | Miro el móvil | Cierro los ojos | Aunque tengas preferencia, asegúrate de que te han visto.
¿Qué te pones para ir en bici? | El casco bien abrochado | Las chanclas | Los auriculares | Nada | Y reflectantes si hay poca luz.
Hay un producto de limpieza en una botella de agua. ¿Por qué es peligroso? | Alguien puede bebérselo | Se gasta antes | Pesa más | No limpia | Los productos se guardan siempre en su envase.
Hay humo en un pasillo. ¿Cómo sales? | Agachado y tapándome la boca | De pie y corriendo | Me escondo | Espero dentro | El humo sube: abajo se respira mejor.
En un incendio, ¿por qué no se usa el ascensor? | Puede pararse y dejarte encerrado | Porque es lento | Porque gasta | Porque pesa | Se baja por la escalera.
Llega una tormenta en el campo. ¿Qué evitas? | Ponerme debajo de un árbol solo | Entrar en un coche cerrado | Bajar de la cima | Alejarme del agua | Los rayos caen en lo más alto.
¿Qué significa la bandera roja en la playa? | Prohibido bañarse | Agua templada | Se puede nadar con cuidado | Hay medusas de adorno | La verde permite el baño y la amarilla pide precaución.
¿Qué haces antes de tirarte de cabeza? | Compruebo que hay fondo suficiente | Cierro los ojos | Corro más | Nada | Un golpe en el cuello puede ser gravísimo.
Avisan de lluvias muy fuertes y hay una rambla cerca. ¿Qué haces? | Me alejo de la rambla | Voy a verla | Cruzo deprisa | Meto los pies | Una rambla seca puede llenarse en minutos.
En un terremoto, si estás dentro de casa… | me meto debajo de una mesa fuerte | salgo por la ventana | cojo el ascensor | me pongo junto al cristal | Y después se sale con calma. En Lorca hubo uno grave en 2011.`);
const RED5 = banco(`
¿Qué es una dirección segura para meter datos? | La que empieza por https | La que tiene muchos colores | La que me manda un desconocido | Cualquiera | La s avisa de que los datos viajan protegidos. No garantiza que la página sea honrada.
¿Cómo guardas un trabajo para no perderlo? | Con una copia en otro sitio | En una sola carpeta | Sin nombre | En la papelera | Por ejemplo, en una memoria y en la nube del cole.
¿Qué nombre de archivo es mejor? | volcanes-trabajo-5A | sin título | asdfgh | aaa1 | Así lo encuentras después.
Usas una foto de internet en un trabajo. ¿Qué compruebas? | Si se puede usar y quién la hizo | Si es grande | Si es bonita | Nada | Las fotos tienen autor, igual que los libros.
¿Qué es una hoja de cálculo? | Un programa con filas y columnas que hace cuentas | Un papel cuadriculado | Un juego | Un buscador | Sirve para ordenar datos y hacer gráficos.
¿Qué hace un buscador con los anuncios? | Los pone arriba y con un aviso | Los quita | Los esconde siempre | Los lee en voz alta | El primer resultado no siempre es el mejor.
Trabajáis cinco en un mismo documento. ¿Qué norma ayuda? | No borrar lo de otros sin hablarlo | Escribir todos a la vez en la misma línea | Que lo haga uno | Cambiar la contraseña | Deja un comentario con tu idea.
¿Qué contraseña tarda más en adivinarse? | Una frase larga que solo sabes tú | Mi nombre | 1234 | La misma en todos los sitios | Cuanto más larga, más difícil de adivinar.
Un trabajo pide un gráfico, un texto y un dibujo. ¿Qué herramientas necesitas? | Hoja de cálculo, procesador de textos y programa de dibujo | Una calculadora | Solo el correo | El reproductor de música | Cada herramienta sirve para una cosa.`);
export const NATURA10 = [['masa, volumen y flotar', DENSI5, 'densidad5', MIN], ['formas de energía', ENER5, 'formasEnergia5', MIN], ['energías que se acaban y que no', RENOV5, 'renovables5', MIN], ['circuitos eléctricos', CIRCU5, 'circuitos5', MIN], ['pasos de una investigación', FASES5, 'fases5', MIN], ['diseñar, probar y mejorar', DISENO5, 'diseno5', MIN], ['evitar accidentes', ACCID5, 'accidentes5', MIN], ['trabajar con el ordenador', RED5, 'ordenador5', MIN]];
const ELECIMAN5 = banco(`
Enrollas un cable en un clavo y lo conectas a una pila. ¿Qué has hecho? | Un electroimán | Una bombilla | Un motor de gasolina | Una brújula rota | Atrae clips mientras pasa la corriente.
¿Qué ventaja tiene un electroimán? | Se puede encender y apagar | Pesa menos | Es de madera | No necesita nada | Las grúas de chatarra lo usan para coger y soltar.
Acercas una brújula a un cable con corriente. ¿Qué hace la aguja? | Se mueve | Se funde | Se queda igual siempre | Señala la hora | La corriente crea magnetismo a su alrededor.
Mueves un imán dentro de una bobina de cable. ¿Qué aparece? | Corriente eléctrica | Agua | Luz del sol | Humo | Así funcionan los generadores de las centrales.
¿Qué hay dentro de casi todos los motores eléctricos? | Imanes y bobinas de cable | Gasolina | Ruedas de madera | Agua | Se empujan y se atraen, y el eje gira.
Frotas un globo en el pelo y se pega a la pared. ¿Qué es? | Electricidad estática | Pegamento | Un imán | Calor | Al frotar pasan cargas eléctricas de un sitio a otro.
¿Qué es un rayo? | Una descarga eléctrica enorme | Un trozo de Sol | Una estrella | Un avión | El trueno es el ruido que hace.
¿Dónde hay electroimanes? | En los timbres y los altavoces | En las velas | En los cuadernos | En las piedras | También en los trenes que flotan sobre la vía.`);
const VUELO5 = banco(`
¿Qué fuerza levanta un avión? | La sustentación, que hace el aire en las alas | La gravedad | El peso | El ruido | Las alas tienen una forma que empuja el aire hacia abajo.
¿Qué fuerza tira del avión hacia abajo? | El peso | El empuje | La sustentación | La luz | La gravedad atrae todo hacia la Tierra.
¿Qué hacen los motores de un avión? | Lo empujan hacia delante | Lo hacen más ligero | Enfrían el aire | Encienden las luces | Al avanzar, el aire pasa por las alas.
¿Por qué sube un globo de aire caliente? | El aire caliente es menos denso | El globo no pesa | Lo sopla el piloto | Tira de él una cuerda | Sube como el corcho en el agua.
Lanzas una hoja de papel y luego la misma, hecha una bola. ¿Cuál cae antes? | La bola | La hoja abierta | A la vez siempre | Ninguna | El aire frena más a la hoja abierta.
¿Qué hace un paracaídas? | El aire lo frena y cae despacio | Lo hace volar hacia arriba | Quita la gravedad | Da calor | Cuanto más grande, más frena.
¿Qué hacen las hélices de un dron? | Empujan aire hacia abajo y lo suben | Lo enfrían | Le dan luz | Lo pintan | Si giran a distinta velocidad, el dron se mueve.
¿Podría volar un avión normal en la Luna? | No, allí no hay aire | Sí, mejor | Sí, si es de noche | Solo si es pequeño | Sin aire no hay sustentación. Hacen falta cohetes.`);
const HITOS5 = banco(`
¿Qué cambió la penicilina? | Curó infecciones que antes mataban | Permitió volar | Dio luz a las casas | Creó internet | La descubrió Alexander Fleming en 1928.
¿Qué cambió la bombilla? | Se pudo trabajar y estudiar de noche | Se dejó de dormir | Se acabó el frío | Se curó la gripe | Antes se usaban velas y lámparas de gas.
¿Quién propuso que la Tierra gira alrededor del Sol? | Copérnico | Fleming | Cervantes | Colón | Galileo lo defendió después con su telescopio.
¿Quién explicó la gravedad y las leyes del movimiento? | Isaac Newton | Pablo Picasso | Marco Polo | Santa Teresa | Vivió en Inglaterra en los siglos XVII y XVIII.
¿Qué estudió Santiago Ramón y Cajal? | Las neuronas | Los volcanes | Los planetas | Los peces | Ganó el Nobel en 1906.
¿Qué hizo Ada Lovelace? | Escribió uno de los primeros programas para una máquina | Pilotó un avión | Pintó un mural | Fundó una ciudad | Fue en el siglo XIX, antes de que hubiera ordenadores.
¿Qué ayudó a descubrir Rosalind Franklin? | La forma del ADN | La rueda | La Antártida | El fuego | Su fotografía con rayos X fue decisiva.
¿Qué inventó Isaac Peral, de Cartagena? | Un submarino eléctrico | El tren | La radio | El avión | Se probó en 1888 y hoy se puede ver en Cartagena.
¿Qué trajo la rueda? | Mover cargas con menos esfuerzo | El fuego | La escritura | La agricultura | Tiene más de 5000 años.`);
export const NATURA10B = [['electricidad e imanes', ELECIMAN5, 'electroiman5', DES], ['por qué vuelan los aviones', VUELO5, 'vuelo5', DES], ['descubrimientos que cambiaron el mundo', HITOS5, 'hitos5', EXT]];

// ---------- Ciencias Sociales ----------
const ESPACIO5 = banco(`
¿Quién fue la primera persona que viajó al espacio? | Yuri Gagarin | Neil Armstrong | Galileo | Laika | Fue en 1961. Laika era una perra y viajó antes.
¿Quién fue la primera mujer que viajó al espacio? | Valentina Tereshkova | Marie Curie | Amelia Earhart | Ada Lovelace | En 1963 dio 48 vueltas a la Tierra.
¿En qué año pisó la Luna el ser humano? | 1969 | 1492 | 1999 | 1869 | Neil Armstrong y Buzz Aldrin, en el Apolo 11.
¿Qué hay en la Estación Espacial Internacional? | Astronautas que investigan | Turistas en la playa | Nadie | Animales salvajes | Da una vuelta a la Tierra cada hora y media.
¿Para qué sirven los satélites artificiales? | Para el tiempo, el GPS y las comunicaciones | Para dar luz | Para mover la Luna | Para nada | Hay miles dando vueltas a la Tierra.
¿Qué es la contaminación lumínica? | Demasiada luz por la noche, que tapa las estrellas | Luz del Sol | Una bombilla rota | Humo blanco | También molesta a los animales y gasta energía.
¿Dónde se ven mejor las estrellas? | En el campo, lejos de las ciudades | Debajo de una farola | En el centro de la ciudad | De día | Cuanta menos luz alrededor, más se ven.
¿Qué es una estrella? | Una bola enorme de gas que da luz | Un planeta con hielo | Una roca | Un satélite | El Sol es una estrella.
¿Qué es una estrella fugaz? | Una roca pequeña que se quema en el aire | Una estrella que cae | Un avión | Un planeta | También se llama meteoro.
¿Qué es una constelación? | Un grupo de estrellas que forma un dibujo | Un planeta grande | Un cohete | Una nube | Como la Osa Mayor u Orión.
¿Por qué flotan los astronautas en la estación? | Van cayendo alrededor de la Tierra sin parar | Porque no pesan nada en ningún sitio | Porque hay viento | Por el traje | La gravedad sigue ahí: es la que mantiene la estación en órbita.`);
const TIERRAM5 = banco(`
¿Qué movimiento de la Tierra causa el día y la noche? | La rotación: gira sobre sí misma | La traslación: va alrededor del Sol | Ninguno: se mueve el Sol | El de la Luna | Una vuelta completa son 24 horas.
La traslación es la vuelta al Sol. ¿Cuánto tarda? | Un año | Un día | Un mes | Diez años | 365 días y unas 6 horas: por eso hay años bisiestos.
Cuando en España es verano, en Argentina es… | invierno | verano | primavera | otoño | Está en el otro hemisferio.
¿Qué son las mareas? | Subidas y bajadas del mar | Olas de un barco | Tormentas | Terremotos | Las causa sobre todo la atracción de la Luna.
¿Qué ocurre en un eclipse de Luna? | La Tierra tapa la luz del Sol y la Luna se oscurece | El Sol tapa la Luna | La Luna se rompe | Las nubes la tapan | La Tierra está en medio de los dos.
Cuando en Murcia son las 12 de la mañana, en Canarias son las… | 11 | 12 | 13 | 10 | Van una hora por detrás.
¿Por qué en Japón es de noche cuando aquí es de día? | El Sol ilumina solo la mitad de la Tierra | Allí no hay Sol | Porque es una isla | Por el frío | La Tierra es redonda y gira.
¿Qué día tiene más horas de luz en España? | Uno de finales de junio | Uno de finales de diciembre | Uno de marzo | Todos igual | Es el solsticio de verano.
¿Qué protege a la Tierra de los rayos más dañinos del Sol? | La atmósfera, con su capa de ozono | Las nubes solo | La Luna | Los árboles altos | Aun así, hay que ponerse crema.
¿Hacia dónde gira la Tierra? | De oeste a este | De este a oeste | De norte a sur | No gira | Por eso vemos salir el Sol por el este.`);
const ROCAS5 = banco(`
¿De qué está hecha una roca? | De uno o varios minerales | De madera | De agua | De metal siempre | El granito tiene tres: cuarzo, feldespato y mica.
¿Cómo se forman las rocas sedimentarias? | Con restos que se juntan en capas | Con lava que se enfría | Con hielo | En un día | Arena, barro y conchas se aprietan durante miles de años.
¿Cómo se forman las rocas magmáticas? | Al enfriarse el magma | Al secarse un charco | Con hojas | Con arena | Por ejemplo, el granito y el basalto.
¿Cómo se forman las rocas metamórficas? | Otra roca cambia por el calor y la presión | Con agua y sal | Con lava en el aire | Con plantas | La caliza se convierte en mármol.
¿Qué mineral es el más duro? | El diamante | El yeso | El talco | La sal | El talco es el más blando: se raya con la uña.
¿Qué roca se usa para hacer cemento? | La caliza | El granito | El basalto | El carbón | En la Región hay muchas canteras.
¿Cuál es un mineral que comemos? | La sal | El cuarzo | El yeso | El hierro de un clavo | Se saca del mar o de minas.
¿Qué roca se saca en Macael y también se trabaja en Cehegín? | El mármol | El granito | La pizarra | El carbón | Con él se hacen suelos, encimeras y esculturas.
¿Cuál de estos se rompe en láminas y sirve para tejados? | La pizarra | El mármol | La arena | El yeso | Es una roca metamórfica.
¿Qué hay que hacer con una cantera cuando se deja de usar? | Recuperar el paisaje y plantar | Dejarla abierta | Llenarla de basura | Taparla con agua sucia | Las rocas no se renuevan: hay que gastarlas con cuidado.
¿Con qué compruebas si un mineral es más duro que otro? | Rayando uno con el otro | Oliéndolos | Pesándolos | Mojándolos | El más duro raya al más blando.`);
const MODELA5 = banco(`
¿Qué es la erosión? | El desgaste de las rocas y el suelo | Un volcán | Una montaña nueva | Un terremoto | La hacen el agua, el viento, el hielo y los seres vivos.
¿Qué tres pasos dan forma al relieve? | Erosión, transporte y sedimentación | Lluvia, sol y noche | Fuego, tierra y mar | Subida, parada y bajada | Se desgasta, se lleva y se deposita.
¿Cómo se forman muchas montañas? | Dos placas de la Tierra se empujan | Cae arena del cielo | Las hacen los ríos | Las construye el viento | Así nació el Himalaya, y sigue creciendo.
¿Qué forma un río en su curso alto? | Valles estrechos con forma de V | Playas | Dunas | Volcanes | Baja rápido y desgasta mucho.
¿Qué forma un glaciar? | Valles anchos con forma de U | Dunas | Playas | Islas | El hielo es ancho y pesado, y lo arrastra todo.
¿Qué hace el viento con la arena? | Forma dunas | Forma volcanes | La disuelve | La quema | Hay dunas en Calblanque, en Cartagena.
¿Cómo se forman las cuevas con estalactitas? | El agua disuelve la caliza poco a poco | Las excavan los osos | Con lava | Con un rayo | Gota a gota, durante miles de años.
¿Qué es el magma? | Roca fundida dentro de la Tierra | Agua hirviendo | Humo | Arena | Cuando sale por el volcán se llama lava.
¿Por qué son redondos los cantos de los ríos? | Se golpean y se gastan al rodar | Nacen así | Los pule la gente | Por el frío | Los de la parte alta tienen más picos.
¿Qué protege el suelo de la erosión? | Las raíces de las plantas | El asfalto roto | Los coches | La basura | Tras un incendio, la lluvia se lleva la tierra.
¿Dónde hay volcanes activos en España? | En Canarias | En Murcia | En Galicia | En Aragón | En 2021 hubo una erupción en La Palma.`);
const CLIMAE5 = banco(`
¿Qué clima hay en Galicia y en la costa del Cantábrico? | Oceánico | Mediterráneo | Desértico | Subtropical | Llueve a menudo y las temperaturas son suaves.
¿Qué clima hay en las islas Canarias? | Subtropical | Oceánico | De montaña | Continental | Suave todo el año, porque están cerca del trópico y en el mar.
¿Cómo es el clima del interior de la península? | Inviernos fríos y veranos calurosos | Siempre templado | Lluvioso todo el año | Siempre nevado | Está lejos del mar, que suaviza la temperatura.
¿Dónde nieva más? | En las montañas altas | En la playa | En las llanuras del sur | En las ciudades | Al subir baja la temperatura: unos 6 grados cada kilómetro.
¿Por qué el mar suaviza el clima? | Se calienta y se enfría despacio | Siempre está helado | Está salado | Tiene olas | En invierno da calor y en verano refresca.
En un climograma, ¿qué dicen las barras? | La lluvia de cada mes | La temperatura | Los habitantes | La altura | La línea dice la temperatura.
Un climograma tiene barras casi vacías en julio y agosto. ¿Qué clima puede ser? | Mediterráneo | Oceánico | Polar | De selva | Veranos secos.
¿Qué es una DANA? | Aire frío en altura que puede traer lluvias muy fuertes | Una ola de calor | Un viento suave | Una nevada | En otoño puede causar inundaciones en el Mediterráneo.
¿Qué tres cosas cambian más el clima de un lugar? | La latitud, la altura y la distancia al mar | El nombre, el idioma y la bandera | Los coches, las casas y las calles | La hora, el día y el mes | Por eso no hace igual en Bilbao que en Lorca.
¿Qué plantas crecen en el sureste seco? | Esparto, romero y palmito | Hayas y helechos | Abetos | Musgo y robles | Aguantan muchos meses casi sin agua.
Tiempo y clima no son lo mismo. ¿Cuál es una frase sobre el clima? | En Murcia suele llover poco | Mañana lloverá | Hoy hace viento | Ahora está nublado | El clima es lo que suele pasar durante muchos años.`);
const PLANIS5 = banco(`
Los océanos de un planisferio son… | Pacífico, Atlántico, Índico, Ártico y Antártico | Mediterráneo, Negro y Rojo | Pacífico y Mediterráneo | Atlántico, Cantábrico y Báltico | Son cinco. Los demás son mares, más pequeños.
¿Qué separa África de Europa? | El mar Mediterráneo | El océano Pacífico | Los Andes | El río Nilo | En Gibraltar solo hay unos 14 kilómetros.
¿Qué son los meridianos? | Líneas que van de polo a polo | Líneas paralelas al ecuador | Ríos | Montañas | El de Greenwich es el número 0.
¿Qué son los paralelos? | Círculos paralelos al ecuador | Líneas de polo a polo | Fronteras | Carreteras | Con ellos se mide la latitud: norte o sur.
¿Qué cordillera recorre América del Sur? | Los Andes | Los Alpes | El Himalaya | Los Pirineos | Pasa por siete países.
¿Dónde está la montaña más alta del mundo? | En el Himalaya, en Asia | En los Alpes | En los Andes | En África | El Everest, con 8849 metros.
¿Qué río atraviesa la selva más grande del mundo? | El Amazonas | El Nilo | El Danubio | El Ebro | Está sobre todo en Brasil.
¿Qué desierto caliente es el más grande? | El Sáhara | El de Gobi | El de Tabernas | El de Atacama | Ocupa buena parte del norte de África.
¿Qué diferencia un mapa físico de uno político? | El físico muestra relieve y ríos; el político, países | El político es más grande | El físico no tiene colores | Ninguna | Se eligen según lo que quieras saber.
¿Qué zona de la Tierra es la más cálida? | La que está entre los trópicos | Los polos | Las zonas templadas | El fondo del mar | Los rayos del Sol llegan más rectos.
Entre los trópicos y los círculos polares hay dos zonas templadas. ¿En cuál está España? | En la del norte | En la del sur | En las dos | En ninguna | Entre el trópico de Cáncer y el círculo polar ártico.`);
const RELIEU5 = banco(`
¿Qué es la Meseta? | Una gran llanura alta en el centro de la península | Una montaña | Un río | Una isla | El Sistema Central la parte en dos.
¿Cuál es el pico más alto de España? | El Teide | El Mulhacén | El Aneto | Moncayo | Mide 3715 metros y está en Tenerife. En la península, el Mulhacén.
¿Qué río pasa por Zaragoza y desemboca en el Mediterráneo? | El Ebro | El Tajo | El Duero | El Guadalquivir | Es el más caudaloso de España.
¿Qué gran río riega Andalucía de este a oeste? | El Guadalquivir | El Ebro | El Segura | El Miño | Pasa por Córdoba y Sevilla.
¿Cuál es el río más largo de la península? | El Tajo | El Segura | El Júcar | El Miño | Pasa por Toledo y desemboca en Lisboa.
¿Por qué los ríos del Cantábrico son cortos? | Las montañas están muy cerca del mar | Llueve poco | Los cortan | No tienen agua | Son cortos, rápidos y llevan mucha agua.
Cruzas de Huesca a Francia. ¿Qué montañas pasas? | Los Pirineos | Los Alpes | Los Urales | Sierra Morena | Su pico más alto es el Aneto.
¿Qué montañas separan Europa de Asia? | Los Urales | Los Alpes | Los Pirineos | Los Cárpatos | Están en Rusia.
¿Cuál es la cordillera más alta de Europa occidental? | Los Alpes | Los Pirineos | Los Apeninos | Los Urales | El Mont Blanc pasa de 4800 metros.
¿Qué río pasa por Viena y Budapest? | El Danubio | El Sena | El Tajo | El Támesis | Cruza o toca diez países.
¿Qué río pasa por París? | El Sena | El Danubio | El Rin | El Ebro | Desemboca en el canal de la Mancha.
¿Dónde nace el río Segura? | En la sierra de Segura, en Jaén | En Murcia capital | En los Pirineos | En el Mar Menor | Desemboca en Guardamar, en Alicante.`);
const ANDALUS5 = banco(`
¿Qué era al-Ándalus? | La parte de la península gobernada por musulmanes | Un barco | Una religión | Un castillo | Duró casi ocho siglos y fue cambiando de tamaño.
¿Cuál fue la capital del califato? | Córdoba | Madrid | Barcelona | Santiago | En el siglo X era una de las ciudades más grandes de Europa.
¿Qué eran los reinos de taifas? | Pequeños reinos en que se dividió al-Ándalus | Barcos de guerra | Fiestas | Monedas | Uno de ellos fue el de Murcia.
¿Cómo eran las casas y calles de una medina? | Calles estrechas y casas con patio | Avenidas anchas con jardines delante | Torres de cristal | Tiendas de campaña | Así daba más sombra y se vivía hacia dentro.
¿Dónde rezaban los musulmanes? | En la mezquita | En la sinagoga | En la iglesia | En la alcazaba | La sinagoga es de los judíos.
¿Qué era el zoco? | El mercado | El baño | El cementerio | La muralla | Allí se vendían telas, especias y cerámica.
¿Qué palabras vienen del árabe? | Azúcar, acequia y almohada | Fútbol y sándwich | Pizza y espagueti | Chocolate y tomate | Muchas empiezan por al- o a-.
¿Qué trajeron o extendieron los andalusíes? | El papel, los naranjos y la noria | El teléfono | La patata y el tomate | El tren | La patata y el tomate llegaron después, de América.
¿Quién fundó la ciudad de Murcia, en el año 825? | Abderramán II | Alfonso X | Julio César | Jaime I | La llamaron Mursiya.
¿Quién era Ibn Arabí, nacido en Murcia? | Un pensador y poeta | Un pirata | Un rey cristiano | Un romano | Sus libros se leen hoy en muchos países.
¿Quién fue el Rey Lobo, Ibn Mardanís? | Un rey de Murcia del siglo XII | Un pastor | Un romano | Un cuento | Con él, Murcia fue una ciudad muy importante.`);
const REINOS5 = banco(`
¿Dónde empezaron los reinos cristianos? | En las montañas del norte | En la costa de Murcia | En Canarias | En Granada | El primero fue el de Asturias.
¿Qué reinos se unieron bajo los Reyes Católicos? | Castilla y Aragón | Asturias y Granada | Portugal y Navarra | León y Francia | Isabel era reina de Castilla y Fernando, de Aragón.
¿Qué príncipe castellano firmó en 1243 el acuerdo con el reino de Murcia? | Alfonso, después Alfonso X el Sabio | Felipe II | Carlos I | El Cid | Se llama tratado de Alcaraz. Con él, Murcia pasó a depender de Castilla.
¿Cómo se dividía la sociedad medieval? | Nobles, clero y pueblo | Ricos y artistas | Mayores y niños | Reyes y soldados | Los campesinos pagaban impuestos; nobles y clero, casi no.
¿Qué era un feudo? | Las tierras que el rey daba a un noble | Una espada | Un impuesto | Un caballo | A cambio, el noble le era fiel y luchaba por él.
¿Qué era un gremio? | Un grupo de artesanos del mismo oficio | Un castillo | Una batalla | Un libro | Ponían los precios y enseñaban a los aprendices.
¿Cómo se aprendía un oficio en la Edad Media? | De aprendiz, después oficial y al final maestro | En la universidad | Por internet | No se aprendía | El aprendiz vivía a menudo en casa del maestro.
¿Quién fue Rodrigo Díaz de Vivar? | El Cid | Un rey de Francia | Un pintor | Un papa | Un guerrero castellano que gobernó Valencia.
¿Por qué hay tantos castillos cerca de Lorca y Mula? | Estuvo muchos años en la frontera | Por el turismo | Por el clima | Por los romanos | Entre el reino de Murcia y el de Granada.
¿Qué era la peste negra? | Una enfermedad que mató a mucha gente | Un ejército | Una noche sin luna | Un barco | En el siglo XIV murió cerca de un tercio de Europa.
¿Qué eran las Cortes medievales? | Reuniones del rey con nobles, clero y ciudades | Cuchillos | Fiestas del pueblo | Tribunales de hoy | Las de León de 1188 son de las primeras de Europa.`);
const VIAJES5 = banco(`
¿Qué hecho se usa para marcar el final de la Edad Media? | La llegada de Colón a América, en 1492 | La invención de la rueda | La caída de Roma | La Guerra Civil | También se usa la caída de Constantinopla, en 1453.
¿Qué buscaba Colón al salir hacia el oeste? | Un camino nuevo a las Indias | América | Oro en África | La Antártida | No sabía que en medio había un continente.
¿Cómo se llamaban los barcos de Colón? | La Pinta, la Niña y la Santa María | La Victoria y la Trinidad | El Titanic | La Armada | Salieron del puerto de Palos, en Huelva.
¿Qué llegó de América a Europa? | El maíz, la patata y el cacao | El trigo y el vino | Los caballos | El arroz | Y de Europa fueron allí el trigo, los caballos y también enfermedades.
¿Quién vivía en América antes de 1492? | Millones de personas de muchos pueblos | Nadie | Solo animales | Los romanos | Mayas, aztecas, incas y muchos más.
¿Qué les pasó a muchos pueblos de América tras la conquista? | Murieron muchos, por enfermedades, guerras y trabajos forzados | Nada | Se fueron a Europa | Se hicieron ricos | Contar la historia es contar también lo que hicimos mal.
¿Quién terminó la primera vuelta al mundo que empezó Magallanes? | Juan Sebastián Elcano | Colón | Hernán Cortés | Marco Polo | Volvió en 1522 con solo 18 hombres en la nao Victoria.
¿Qué instrumento señala el norte en un barco? | La brújula | El reloj de arena | El catalejo | El ancla | Llegó desde China.
¿Qué gran cambio trajo la imprenta? | Los libros fueron más baratos y llegaron a más gente | Se dejó de leer | Desaparecieron los libros | Todos fueron pintores | Antes se copiaban a mano, uno a uno.
¿Qué pasó en España en 1492 con los judíos que no se hicieron cristianos? | Los expulsaron | Los premiaron | Los coronaron | Nada | Tuvieron que dejar sus casas. Sus descendientes son los sefardíes.`);
export const SOCIALES9 = [['explorar el espacio y el cielo', ESPACIO5, 'espacio5', MIN], ['los movimientos de la Tierra', TIERRAM5, 'movTierra5', MIN], ['rocas y minerales', ROCAS5, 'minerales5', MIN], ['cómo cambia el relieve', MODELA5, 'modelado5', MIN], ['el mapa del mundo', PLANIS5, 'planisferio5', MIN], ['relieve y ríos de España y Europa', RELIEU5, 'relieve5', MIN], ['los climas de España', CLIMAE5, 'climasEsp5', MIN], ['al-Ándalus', ANDALUS5, 'andalus5', MIN], ['reinos, castillos y ciudades', REINOS5, 'reinos5', MIN], ['1492 y los grandes viajes', VIAJES5, 'viajes5', MIN]];
const ARTEM5 = banco(`
Muros gruesos, ventanas pequeñas y arcos redondos. ¿Qué arte es? | Románico | Gótico | Romano | Moderno | Se ve en muchas iglesias pequeñas del norte.
Muy alto, con arcos en punta y vidrieras de colores. ¿Qué arte es? | Gótico | Románico | Prehistórico | Andalusí | La luz entra por ventanales enormes. Así es la catedral de León.
Arcos de herradura, azulejos y yeso tallado. ¿Qué arte es? | Andalusí | Gótico | Romano | Griego | En la Mezquita de Córdoba y en la Alhambra.
¿Por qué hay tantas pinturas y esculturas en las iglesias medievales? | Contaban historias a gente que no sabía leer | Para tapar agujeros | Por el frío | Para venderlas | Eran como un cómic en piedra.
¿Qué estilo tiene por dentro la catedral de Murcia, empezada en 1394? | Gótico | Románico | Romano | Prehistórico | La fachada principal es muy posterior, del siglo XVIII, y es barroca.
¿Qué es un cantar de gesta? | Un poema largo sobre un héroe | Una canción de cuna | Un baile | Un edificio | El Cantar de mio Cid es el más famoso en castellano.
¿Quién recitaba historias de pueblo en pueblo? | Los juglares | Los obispos | Los arquitectos | Los caballeros | También cantaban y hacían acrobacias.
¿Qué escribió Alfonso X el Sabio con ayuda de su taller? | Las Cantigas de Santa María | Don Quijote | El Lazarillo | La Odisea | Son más de 400 canciones con dibujos.`);
const CASTI5 = banco(`
¿Qué era el foso de un castillo? | Una zanja que lo rodeaba | La cocina | La torre | La cárcel | Hacía difícil acercarse. A veces tenía agua.
¿Qué era la torre del homenaje? | La torre principal, donde vivía el señor | La torre de los premios | La puerta | El molino | Era la más fuerte, el último refugio.
¿Para qué servían las almenas? | Para protegerse mientras disparaban | Para tender la ropa | Para adornar | Para subir | Son los dientes de arriba de la muralla.
¿Por qué subían las escaleras girando hacia la derecha en muchos castillos? | Se cree que así el que atacaba manejaba peor la espada | Por moda | Por el viento | Por error | Los que estudian castillos aún lo discuten.
¿Qué hacía un paje? | Servía a un caballero y aprendía de él | Cocinaba dulces | Construía murallas | Era el rey | Con los años podía llegar a escudero y a caballero.
¿Qué era un torneo? | Una fiesta con combates entre caballeros | Una comida | Una boda | Un impuesto | También servía para entrenar.
¿Qué castillo de la Región tiene la torre Alfonsina? | El de Lorca | El de Mula | El de Jumilla | El de Caravaca | La mandó levantar Alfonso X.
Los reyes medievales comían pavo con patatas. ¿Qué falla? | El pavo y la patata vinieron de América después | Que los reyes no comían | Que no había fuego | Nada | Es un anacronismo: algo fuera de su época.`);
export const SOCIALES9B = [['arte medieval', ARTEM5, 'arteMedieval5', DES], ['secretos de los castillos', CASTI5, 'castillos5', EXT]];

const DEREC5 = banco(`
¿Qué recoge la Constitución? | Los derechos y deberes y cómo se organiza el país | Las recetas | Los horarios del tren | Los nombres de los niños | Se votó el 6 de diciembre de 1978.
¿Cuál es un derecho? | Ir a la escuela | Pagar impuestos | Cumplir las normas | Cuidar el parque | Los otros son deberes.
¿Cuál es un deber? | Respetar los derechos de los demás | Tener una casa | Opinar con libertad | Recibir atención médica | Derechos y deberes van juntos.
¿Qué quiere decir que somos iguales ante la ley? | Que la ley vale igual para todos | Que somos idénticos | Que todos piensan lo mismo | Que nadie manda | Da igual tu origen, tu sexo, tu religión o tu opinión.
¿Qué documento de 1948 dice los derechos de todas las personas? | La Declaración Universal de los Derechos Humanos | El Quijote | El BORM | El tratado de Roma | La aprobó la ONU después de la Segunda Guerra Mundial.
¿Cuál es un derecho de la infancia? | Jugar y descansar | Conducir | Votar | Trabajar todo el día | Está en la Convención sobre los Derechos del Niño, de 1989.
En algunos países hay niños que trabajan en minas. ¿Qué derecho se incumple? | El de ser protegidos y estudiar | El de votar | El de viajar gratis | Ninguno | Les pasa a millones de niños.
¿Qué es la libertad de expresión? | Poder dar tu opinión sin miedo | Poder insultar | Gritar en clase | Mentir sobre otros | Tiene un límite: los derechos de los demás.
¿Qué hay que hacer con quien ha sufrido violencia o terrorismo? | Escucharle, apoyarle y recordarle | Olvidarlo | Decirle que se calle | Reírse | Las víctimas merecen respeto y justicia.
Dos grupos quieren la misma pista. ¿Cuál es la salida pacífica? | Hablar y acordar turnos | Ganar a empujones | Romper el balón | Que decida el más fuerte | Los dos ceden un poco y los dos juegan.`);
const ESTADO5 = banco(`
España es una monarquía parlamentaria. ¿Quién es el jefe del Estado? | El rey | El presidente del Gobierno | El alcalde | Un juez | Representa a España, pero no gobierna.
¿Quién dirige el Consejo de Ministros? | El presidente o la presidenta | El rey | El alcalde de Madrid | El Senado | Lo eligen los diputados del Congreso.
¿Cuáles son los tres poderes del Estado? | Legislativo, ejecutivo y judicial | Rey, papa y alcalde | Ejército, policía y bomberos | Norte, centro y sur | Hacer las leyes, gobernar y juzgar.
¿Por qué los tres poderes están separados? | Para que nadie tenga todo el poder | Para que haya más edificios | Por falta de sitio | Para ir más deprisa | Unos vigilan a otros.
¿Quién elige a los diputados? | Los ciudadanos con su voto | El rey | Los jueces | Los alcaldes | En las elecciones generales, normalmente cada cuatro años.
¿Cómo es el voto en España? | Libre y secreto | Obligatorio | Público, a mano alzada | Solo para algunos | Nadie puede obligarte a decir qué has votado.
¿Qué hace el Gobierno? | Dirige el país con sus ministerios | Juzga los delitos | Hace el telediario | Manda en Francia | Sanidad, Educación, Hacienda…
¿Qué es un ministerio? | La parte del Gobierno que se ocupa de un tema | Una iglesia | Un partido | Un juzgado | Al frente hay una ministra o un ministro.
¿Qué es un partido político? | Un grupo de personas con ideas parecidas que se presenta a elecciones | Un partido de fútbol | Un tribunal | Una empresa | En una democracia hay varios.
¿Qué es una democracia? | Un sistema en que el pueblo elige a quien gobierna | Un país sin leyes | Un rey que manda solo | Un ejército | En España volvió después de la dictadura de Franco.
¿Cómo puede participar un niño en la vida de su pueblo? | En el consejo municipal de infancia o proponiendo ideas | Votando en las generales | Siendo alcalde | De ninguna manera | También en asociaciones y recogidas de firmas.`);
const AUTON5 = banco(`
¿Cómo se divide España? | En 17 comunidades y 2 ciudades autónomas | En 50 comunidades | En 8 regiones | En 27 países | Las ciudades autónomas son Ceuta y Melilla.
¿Qué es el Estatuto de Autonomía? | La ley principal de una comunidad | Una estatua | El mapa | Un equipo | El de la Región de Murcia es de 1982.
¿Dónde está el parlamento de la Región de Murcia? | En Cartagena | En Murcia | En Lorca | En Madrid | Se llama Asamblea Regional.
¿Dónde está la sede del Gobierno de la Región? | En Murcia, en San Esteban | En Cartagena | En Yecla | En Totana | La Asamblea está en Cartagena y el Gobierno, en Murcia.
¿De qué se ocupa la comunidad autónoma? | De los colegios y los hospitales, entre otras cosas | De los pasaportes | Del ejército | De otros países | El ejército y los pasaportes son del Estado.
¿De qué se ocupa el ayuntamiento? | De la basura, las farolas y los parques | De los aeropuertos | De hacer la Constitución | Del ejército | Lo más cercano: tu municipio.
¿Quién forma el pleno del ayuntamiento? | El alcalde y los concejales | Los jueces | Los senadores | Los maestros | Los vecinos eligen a los concejales.
Los vecinos votan hoy a sus concejales. ¿Cuándo volverán a votarlos? | Dentro de cuatro años | Dentro de un año | Dentro de diez años | Nunca | Votan los mayores de 18 años.
¿Qué es un municipio? | Un pueblo o ciudad con su término y su ayuntamiento | Una provincia | Una calle | Un país | La Región de Murcia tiene 45.
Una farola de tu calle no funciona. ¿A quién avisas? | Al ayuntamiento | Al Congreso | A la Unión Europea | Al rey | Muchos tienen una web o un teléfono para avisos.
La Región de Murcia es una comunidad con… | una sola provincia | dos provincias | cuatro provincias | ninguna provincia | Se llama uniprovincial, como La Rioja o Asturias.`);
const POBLA5 = banco(`
¿Qué es la densidad de población? | Cuántas personas viven en cada kilómetro cuadrado | Cuánto pesa la gente | Lo alta que es | Cuántos nacen | Se divide el número de habitantes entre la superficie.
Un pueblo tiene 1000 habitantes y 100 km². ¿Cuál es su densidad? | 10 habitantes por km² | 100 | 1000 | 1 | 1000 entre 100.
En un pueblo sube la natalidad. ¿Qué hay más? | Nacimientos | Muertes | Viajes | Bodas | La mortalidad son las muertes.
¿Qué muestra una pirámide de población? | La gente que hay de cada edad y sexo | Las pirámides de Egipto | Las montañas | Los sueldos | A un lado van los hombres y al otro, las mujeres.
La pirámide de España es estrecha por abajo. ¿Qué quiere decir? | Que nacen pocos niños | Que hay pocos mayores | Que está mal hecha | Que nacen muchos | La población está envejecida.
¿Qué es la España vaciada? | Pueblos que han perdido muchos habitantes | Un desierto | Una playa | Un mapa sin nombres | Mucha gente se fue a las ciudades y a la costa.
¿Qué puede ayudar a que la gente viva en un pueblo pequeño? | Médico, escuela, trabajo e internet | Cerrar la escuela | Quitar el autobús | Subir los precios | Sin servicios cuesta mucho quedarse.
¿Qué es emigrar? | Irse a vivir a otro lugar | Ir de excursión | Volver a casa | Cambiar de calle | Inmigrar es llegar. Es la misma persona, vista desde dos sitios.
¿Por qué se va la gente de su país? | Por trabajo, por guerra o por estudios | Por aburrimiento | Por el color de la bandera | Nunca se va | Quien huye de una guerra es una persona refugiada.
En los años sesenta, muchos murcianos se fueron a… | Cataluña, Francia y Alemania | Japón | La Antártida | Australia solo | Buscaban trabajo. Hoy llega aquí gente por el mismo motivo.
Llega un compañero nuevo que no habla español. ¿Qué haces? | Le enseño el cole y juego con él | Lo dejo solo | Me río de su acento | Le hablo a gritos | Los dos podéis aprender mucho.`);
const ECON5 = banco(`
¿Quiénes son los agentes económicos? | Las familias, las empresas y el Estado | Los espías | Los bancos solo | Los turistas | Compran, producen y organizan los servicios públicos.
¿Qué da una familia a una empresa? | Su trabajo | Los impuestos | Las leyes | Las materias primas siempre | A cambio recibe un salario.
¿Qué suele pasar si mucha gente quiere algo y hay poco? | Sube el precio | Baja el precio | Se regala | Nada | Es la ley de la oferta y la demanda.
¿Cuál es un derecho de los trabajadores? | Tener vacaciones y descanso | Llegar cuando quieran | No cobrar | Trabajar sin parar | También un salario digno y seguridad en el trabajo.
Dos personas hacen el mismo trabajo, pero ella cobra menos por ser mujer. ¿Qué pasa? | Es injusto y está prohibido | Es normal | Es lo que dice la ley | No importa | A igual trabajo, igual salario.
¿Qué fábrica es típica de Molina de Segura y Alcantarilla? | La de conservas de fruta y verdura | La de barcos | La de aviones | La de relojes | La huerta da la fruta y la industria la transforma.
¿Qué sector da más empleo en España? | El de servicios | La pesca | La minería | La agricultura | Tiendas, hospitales, colegios, hoteles…
¿Qué es un sindicato? | Un grupo que defiende a los trabajadores | Una tienda | Un banco | Un impuesto | Habla con las empresas sobre sueldos y horarios.
Una empresa tira residuos al río para gastar menos. ¿Qué falla? | No cuida a la gente ni el medio ambiente | Nada, así gana más | Que el río es suyo | Que gasta poco | Las empresas también tienen responsabilidad.
¿Qué es emprender? | Poner en marcha una idea o un negocio | Pagar una multa | Viajar | Jubilarse | Hace falta un plan, ganas y contar con que puede salir mal.`);
const IMPUE5 = banco(`
¿Para qué sirven los impuestos? | Para pagar entre todos lo que usamos todos | Para castigar | Para que gane el banco | Para nada | Hospitales, colegios, carreteras, bomberos…
¿Quién paga impuestos? | Personas y empresas | Solo los ricos | Solo los niños | Nadie | Cada uno según lo que gana, lo que compra o lo que tiene.
Quien gana más paga una parte mayor. ¿Por qué? | Porque puede aportar más | Porque se porta mal | Por sorteo | Porque es mayor | Así se reparten mejor las oportunidades.
Alguien no declara lo que gana para pagar menos. ¿A quién perjudica? | A todos | A nadie | Solo a él | Al vecino de enfrente | Hay menos dinero para lo que es de todos.
¿Qué pagan los impuestos en tu colegio? | A los maestros, la luz y las mesas | Tu merienda favorita | Tus juguetes | Nada | La escuela pública no es gratis: la pagamos entre todos.
¿Cuál NO es un servicio público? | Un cine privado | La biblioteca municipal | El centro de salud | El parque | Es de una empresa.
¿Qué pasaría sin impuestos? | Cada uno pagaría su médico y su colegio | Habría más hospitales | Todo sería igual | Habría más parques | Y quien no tuviera dinero se quedaría sin ellos.
El ayuntamiento prepara su presupuesto. ¿Qué es? | Un plan de lo que entra y lo que se va a gastar | Una multa | Una deuda | Un regalo | Lo hacen las familias y también los países.
¿Qué moneda usan más de 20 países de Europa? | El euro | La peseta | La libra | El dólar | En España se paga con euros desde 2002. Antes, con pesetas.
¿Qué hace un banco con el dinero que ahorra la gente? | Lo guarda y presta una parte | Lo entierra | Lo regala | Lo quema | Por prestarlo cobra intereses.`);
const CONSUMO5 = banco(`
¿Qué busca un anuncio? | Que compres algo | Enseñarte matemáticas | Decirte los defectos | Que ahorres | Por eso solo cuenta lo bueno.
Un anuncio dice: «Todos los niños felices lo tienen». ¿Qué truco usa? | Hacerte creer que sin eso no serás feliz | Dar datos | Decir el precio | Ninguno | La felicidad no se compra con eso.
¿Cuál es una necesidad? | Comer | El último videojuego | Unas zapatillas de moda | Un helado | Los deseos están bien, pero se puede vivir sin ellos.
Un youtuber enseña un juguete y pone «publicidad». ¿Qué significa? | Que le pagan por decirlo | Que es el mejor | Que es suyo desde siempre | Que es gratis | Su opinión no es del todo libre.
Compras una mochila y se rompe a los dos días. ¿Qué haces? | Voy con el tique a reclamar | La tiro | Me callo | Compro otra igual | Tienes derecho a que la arreglen, la cambien o devuelvan el dinero.
¿Qué te preguntas antes de comprar? | ¿Lo necesito? ¿Puedo arreglar lo que tengo? | ¿Es rojo? | ¿Lo tiene mi vecino? | Nada | Reparar, compartir e intercambiar también valen.
¿Qué es la obsolescencia programada? | Hacer cosas que duran poco para que compres otra | Un programa de tele | Una rebaja | Un premio | Gasta materiales y llena la Tierra de basura.
¿Qué es el comercio justo? | El que paga bien a quien produce | El que vende más barato siempre | El que abre los domingos | El que no cobra | Asegura buenas condiciones a los agricultores.
Ves una camiseta a 2 €. ¿Qué te puedes preguntar? | Cuánto han pagado a quien la ha hecho | Si hay más colores | Nada | Si es de verano | Lo muy barato a veces lo paga otra persona.
En las rebajas, la etiqueta debe mostrar… | el precio de antes y el de ahora | solo el nuevo | el nombre del dueño | nada | Así compruebas que la rebaja es de verdad.`);
const ODS5 = banco(`
¿Qué son los Objetivos de Desarrollo Sostenible? | 17 metas de casi todos los países para mejorar el mundo | Un videojuego | Las normas del fútbol | Leyes de Murcia | Los aprobó la ONU en 2015, con la vista puesta en 2030.
¿Cuál es uno de los Objetivos de Desarrollo Sostenible? | Acabar con el hambre | Tener más coches | Gastar más agua | Comprar más | También educación, salud, igualdad y cuidar el planeta.
¿Qué quiere decir «sostenible»? | Que se puede mantener sin gastar lo de mañana | Que pesa poco | Que es caro | Que se sujeta solo | Piensa también en los que vivirán después.
Más de 600 millones de personas pasan hambre. ¿Por qué, si hay comida? | Está mal repartida y hay guerras y pobreza | Porque no les gusta | Porque comen tarde | Porque no hay platos | Y además se tira muchísima comida.
¿Qué quiere decir que dependemos de la naturaleza? | Que sin agua, aire, suelo y seres vivos no podemos vivir | Que nos gusta el campo | Que hay que vivir en una cueva | Que no la necesitamos | Se llama ecodependencia.
Una ciudad se adapta al cambio climático. ¿Qué hace? | Prepararse para lo que ya está cambiando | Dejar de hablar de él | Quemar más carbón | Mudarse a Marte | Más sombra en los patios, usar menos agua…
¿Qué es mitigar el cambio climático? | Echar menos gases para frenarlo | Ponerse un abrigo | Encender el aire | Esperar | Energías limpias, tren, bici y menos gasto.
¿Qué le pasó al Mar Menor en los últimos años? | Perdió oxígeno por los nutrientes que le llegaron | Se heló | Se secó | Se hizo más grande | Los abonos del campo hicieron crecer las algas y murieron miles de peces.
¿Qué derecho tiene el Mar Menor desde 2022? | Una ley lo reconoce como un ser con derechos | Ninguno | Cobrar entrada | Votar | Fue el primer ecosistema de Europa en conseguirlo, y lo pidieron los vecinos.
¿Qué es la economía circular? | Usar, reparar y reciclar para no tirar | Comprar y tirar | Vender ruedas | Dar vueltas en coche | Los residuos de uno sirven a otro.
¿Qué gasta más agua? | Producir un kilo de ternera | Una ducha corta | Beber un litro | Regar una maceta | Hacen falta miles de litros para el pasto y los animales.`);
const MUJER5 = banco(`
¿Qué es un estereotipo? | Una idea fija sobre cómo «deben ser» los de un grupo | Un aparato de música | Una foto | Una ley | «Las niñas son tranquilas» o «los niños no lloran».
«Ser enfermero no es de chicos.» ¿Qué le dices? | Que cualquiera puede ser lo que quiera | Que tiene razón | Que se calle | Que es una ley | Las profesiones no tienen sexo.
¿Qué pedían las sufragistas? | El voto para las mujeres | Más tiendas | Un rey | Zapatos | En España votaron por primera vez en 1933.
¿Por qué se celebra el 8 de marzo? | Por los derechos de las mujeres | Por el final del invierno | Por el cine | Por las flores | Recuerda lo conseguido y lo que falta.
¿Qué escribió Concepción Arenal, que se vistió de hombre para ir a la universidad? | Libros en defensa de presos y mujeres | Recetas | Novelas de piratas | Óperas | En el siglo XIX las mujeres no podían estudiar allí.
En un parque hay una pista enorme de fútbol y un rincón para lo demás. ¿Qué falta? | Repartir el espacio entre todos los juegos | Otra pista | Una valla | Nada | Así juega más gente y a más cosas.
En casa, la madre hace casi todo. ¿Qué es lo justo? | Repartirlo entre los que viven allí | Que siga así | Que lo haga la abuela | No limpiar | Corresponsabilidad: todos usan la casa y todos la cuidan.
¿Cuál es una familia? | La que se quiere y se cuida, sea como sea | Solo la de padre y madre | Solo la que tiene dos hijos | Solo la que vive junta | Hay familias con dos madres, dos padres, un solo adulto, abuelos…
Alguien insulta a un chico porque le gusta otro chico. ¿Qué haces? | Le apoyo y aviso a un adulto | Me río | Miro a otro lado | Insulto también | Todas las personas merecen respeto.
¿Qué es la violencia de género? | La que sufren las mujeres por ser mujeres, a menudo de su pareja | Una película | Una discusión de hermanos | Un deporte | Se puede pedir ayuda en el 016.`);
const GITANO5 = banco(`
¿Cuál es el Día Internacional del Pueblo Gitano? | El 8 de abril | El 1 de enero | El 6 de diciembre | El 12 de octubre | Recuerda un congreso celebrado en 1971.
¿Qué tiene la bandera gitana? | Azul, verde y una rueda roja | Un león | Estrellas amarillas | Tres rayas negras | El cielo, el campo y el camino.
¿Cómo se llama la lengua que hablan gitanos de muchos países? | Romaní | Latín | Euskera | Suajili | En España queda el caló, mezclado con el castellano.
¿Qué palabra viene del caló? | Chaval | Ordenador | Mesa | Almohada | También molar, currar y camelar.
¿A qué arte español han aportado muchísimo los gitanos? | Al flamenco | A la ópera italiana | Al cine mudo | Al gótico | El flamenco es Patrimonio de la Humanidad desde 2010.
¿Cuántos años lleva el pueblo gitano en España? | Unos 600 | Unos 50 | Más de 3000 | 10 | Desde el siglo XV.
Un compañero dice «los gitanos son todos iguales». ¿Qué piensas? | Que es un prejuicio | Que es un dato | Que es verdad | Que da igual | Entre 700 000 y un millón de personas no pueden ser iguales.
¿Qué fiesta celebran muchas familias de China en España, en enero o febrero? | El Año Nuevo chino | El Carnaval de Águilas | La Navidad | El Bando de la Huerta | Hay dragones, farolillos y mucho color rojo.
¿Qué mes ayunan de día muchas familias musulmanas? | El ramadán | Agosto | Diciembre | El del cumpleaños | Los niños pequeños no ayunan. Al anochecer cenan juntos.
¿Qué enriquece a una sociedad con gente de muchos orígenes? | Las comidas, músicas, lenguas e ideas distintas | Que nadie se hable | Que todos cambien de nombre | Nada | Todos somos fruto de muchas mezclas.`);
const HUELLA5 = banco(`
¿Qué es la huella digital? | Todo lo que dejas de ti en internet | La marca del dedo en la pantalla | Una contraseña | Un virus | Fotos, comentarios, búsquedas… Cuesta mucho borrarla.
¿Qué es el ciberacoso? | Molestar o humillar a alguien por internet una y otra vez | Jugar en línea | Mandar un correo | Un antivirus | Hace mucho daño y puede ser delito.
Recibes mensajes que te hacen sentir mal. ¿Qué haces? | Guardo pruebas, bloqueo y lo cuento | Contesto con insultos | Los borro y me callo | Dejo de ir al cole | También hay un teléfono gratis: el 017.
Van a subir una foto tuya sin pedirte permiso. ¿Qué puedes decir? | Que no, y que la quiten | Nada, ya está hecha | Que la suban a más sitios | Que da igual | Tu imagen es tuya.
Un mensaje dice: «Has ganado un móvil. Pon tus datos aquí». ¿Qué es? | Un engaño para robar datos | Un premio | Un correo del cole | Un regalo de la abuela | Se llama phishing.
Un amigo te escribe «NO HAGAS ESO» todo en mayúsculas. ¿Cómo suena? | Como si gritara | Amable | Como un susurro | Como una pregunta | Es una norma de la etiqueta digital.
Alguien que solo conoces por un juego quiere quedar contigo a solas. ¿Qué haces? | No voy y lo cuento en casa | Voy sin decirlo | Le doy mi dirección | Llevo a un amigo y ya está | Puede no ser quien dice.
Quieres abrir una cuenta en una red social, pero no tienes la edad. ¿Qué haces? | Espero y lo hablo en casa | Pongo otra edad | Uso la cuenta de un amigo | La abro en secreto | La edad mínima está para protegerte.
En el grupo de clase se burlan de Leo. Tú no has escrito nada. ¿Qué puedes hacer? | Apoyar a Leo y contarlo a un adulto | Reírme para no quedar mal | Hacer una captura para otros | Nada, no es cosa mía | Quien mira y calla también cuenta.
Un vídeo muestra a un famoso diciendo algo rarísimo. ¿Qué puede ser? | Un vídeo falso hecho con ordenador | Siempre es verdad | Un directo del cole | Un dibujo | Hoy se pueden falsificar caras y voces. Búscalo en medios fiables.`);
const TIEMPOH5 = banco(`
¿Qué va antes? | La fundación de Murcia por los andalusíes | La llegada a América | La imprenta | La Constitución de 1978 | Fue en el siglo IX.
¿Qué pasó más tarde? | La llegada a la Luna | La llegada a América | La caída de Roma | La fundación de Murcia | Fue en 1969, en el siglo XX.
¿Cuánto son diez siglos? | Un milenio | Una década | Un año | Una edad | Un siglo son 100 años; diez, mil años. Una década son 10 años.
¿En qué orden van las edades de la historia? | Antigua, Media, Moderna y Contemporánea | Media, Antigua, Moderna y Contemporánea | Moderna, Media, Antigua y Contemporánea | Antigua, Moderna, Media y Contemporánea | Antes de todas está la Prehistoria.
¿En qué edad de la historia vivimos? | En la Contemporánea | En la Moderna | En la Media | En la Antigua | Empezó con la Revolución francesa, en 1789.
¿Cuánto duró la Edad Media, más o menos? | Mil años | Cien años | Diez años | Tres mil años | Del siglo V al XV.
¿Qué quiere decir «antes de Cristo»? | Antes del año 1 de nuestra cuenta | Hace mucho calor | Antes de hoy | Antes de la Luna | Esos años se cuentan hacia atrás: el 200 va antes que el 100.
Mientras en Córdoba había un califato, en América vivían los mayas. ¿Qué nos enseña? | Que pasan cosas a la vez en lugares distintos | Que se conocían | Que uno copió al otro | Nada | Se llama simultaneidad.
Un hecho tiene varias causas. ¿Cuál es una causa de los viajes de Colón? | Se buscaban nuevas rutas para comerciar | Se inventó el avión | Se acabó el mar | Hubo una final de fútbol | También había mejores barcos y mapas.`);
export const SOCIALES10 = [['derechos y deberes', DEREC5, 'derechos5', MIN], ['quién hace qué en el Estado', ESTADO5, 'estado5', MIN], ['mi municipio y mi comunidad', AUTON5, 'autonomia5', MIN], ['población y migraciones', POBLA5, 'poblacion5', MIN], ['trabajo, empresas y precios', ECON5, 'economia5', MIN], ['para qué son los impuestos', IMPUE5, 'impuestos5', MIN], ['anuncios y compras', CONSUMO5, 'consumo5', MIN], ['un mundo sostenible', ODS5, 'sostenible5', MIN], ['igualdad y respeto', MUJER5, 'igualdad5', MIN], ['el pueblo gitano y otras culturas', GITANO5, 'culturas5', MIN], ['tu huella en internet', HUELLA5, 'huella5', MIN], ['siglos y línea del tiempo', TIEMPOH5, 'siglos5', MIN]];
const CIUDAD5 = banco(`
¿Qué es una zona peatonal? | Una calle para ir andando, casi sin coches | Un aparcamiento | Una autopista | Un túnel | Hay menos ruido, menos humo y más vida.
¿Cómo refrescan los árboles una calle? | Dan sombra y sueltan vapor de agua | Hacen ruido | Tapan las tiendas | No la refrescan | Una calle con árboles puede estar varios grados más fresca.
¿Qué necesita una ciudad para todos? | Rampas, bancos, sombra y buenas aceras | Solo carreteras | Solo tiendas | Escaleras altas | La usan niños, mayores y personas en silla de ruedas.
¿Cuál es la manera más limpia de ir a 2 kilómetros? | Andando o en bici | En coche | En moto | En taxi | Y además haces ejercicio.
¿Qué problema tiene una ciudad que crece sin parar? | Ocupa campo y hay que ir lejos a todo | Que hay más pájaros | Que llueve más | Ninguno | Es mejor tener cerca el cole, el médico y las tiendas.
¿Qué es un plan urbanístico? | El que decide dónde van casas, parques y calles | Un plano del metro | Un anuncio | Una excursión | Los vecinos pueden opinar antes de aprobarlo.
¿Qué convive en un barrio? | Personas de muchas edades y orígenes | Solo familias iguales | Solo coches | Nadie | Saludarse y ayudarse también hace ciudad.
¿Para qué sirven los contenedores de ropa? | Para darle otra vida | Para guardar la mía | Para la basura | Para el vidrio | Se reutiliza o se recicla.`);
const LIDER5 = banco(`
¿Qué reina de Castilla apoyó el viaje de Colón? | Isabel I | Cleopatra | Juana de Arco | Victoria | Reinó junto a Fernando de Aragón.
¿Quién fue Hildegarda de Bingen? | Una abadesa que escribió sobre medicina y compuso música | Una pirata | Una reina de España | Una astronauta | Vivió en el siglo XII, en Alemania.
¿Quién defendió Orleans con solo 17 años? | Juana de Arco | Isabel I | Frida Kahlo | Marie Curie | En la guerra de los Cien Años, en Francia.
¿Qué hizo María Pita en 1589? | Ayudó a defender La Coruña de un ataque inglés | Descubrió América | Escribió el Quijote | Pintó Las meninas | Todavía tiene una plaza y una estatua en su ciudad.
¿Qué era una beguina en la Edad Media? | Una mujer que vivía en comunidad y ayudaba a los demás | Una bruja | Una reina | Una soldado | No eran monjas y trabajaban para vivir.
¿Quién fue Wallada, en la Córdoba andalusí? | Una princesa poeta | Una científica de la NASA | Una esclava romana | Una diosa | Sus versos se conservan desde hace mil años.
¿Qué hizo Rosa Parks en 1955? | No ceder su asiento en un autobús por ser negra | Ganar una carrera | Pilotar un avión | Inventar el autobús | Ayudó a acabar con leyes racistas en Estados Unidos.
¿Por qué ganó Malala Yousafzai el Nobel de la Paz con 17 años? | Por defender que las niñas vayan a la escuela | Por un invento | Por un deporte | Por una canción | Nació en Pakistán.`);
export const SOCIALES10B = [['ciudades para vivir bien', CIUDAD5, 'ciudad5', DES], ['mujeres que hicieron historia', LIDER5, 'mujeres5', EXT]];
