// 6.º de primaria: temas añadidos en la v3.42 al comparar el temario con el currículo del tercer ciclo (Decreto 209/2022 de la Región de Murcia, anexo III).
// Llevan su objetivo (MIN, DES, EXT) como los de 1.º a 5.º. Con ellos se cierra el ciclo y la etapa.
import { rnd, pick, shuffle, mc, num, es, banco, lecturas } from './util.js';
import { MIN, DES, EXT, MAYOR, MENOR } from './segundo.js';
const uno = (...f) => () => pick(f)(), NOM = ['Ana', 'Leo', 'Sara', 'Omar', 'Nora', 'Hugo', 'Eva', 'Iker'], red = x => Math.round(x * 1000) / 1000;

// ---------- Matemáticas ----------`);
const mcd = (a, b) => b ? mcd(b, a % b) : a, mcm = (a, b) => a * b / mcd(a, b), fr = (a, b) => { const g = mcd(a, b); return b / g === 1 ? String(a / g) : `${a / g}/${b / g}`; };
const val = s => { const [a, b = 1] = s.split('/').map(Number); return a / b; };
const distintas = (ok, l) => l.filter(x => Math.abs(val(x) - val(ok)) > 1e-9);
const potencias6 = uno(() => { const a = rnd(2, 12); return num(`¿Cuánto es ${a} al cuadrado?`, a * a, [a * 2, a * a + a, a * 3], `Al cuadrado es el número por sí mismo: ${a} × ${a} = ${a * a}.`); },
  () => { const a = pick([2, 3, 4, 5, 10]); return num(`¿Cuánto es ${a} al cubo?`, a ** 3, [a * 3, a * a, a ** 3 + a], `Al cubo es tres veces como factor: ${a} × ${a} × ${a} = ${es(a ** 3)}.`); },
  () => { const a = rnd(3, 9), k = rnd(4, 6), t = ['', '', '', '', 'cuarta', 'quinta', 'sexta'][k]; return mc(`¿Qué es ${a} elevado a la ${t}?`, Array(k).fill(a).join(' × '), [`${a} × ${k}`, Array(k).fill(a).join(' + '), Array(a).fill(k).slice(0, 6).join(' × ') + (a === k ? ' × 1' : '')], `La base, ${a}, se multiplica ${k} veces por sí misma. El exponente dice cuántas.`); },
  () => { const k = rnd(3, 7); return num(`¿Cuántos ceros tiene 10 elevado a ${k}?`, k, [k + 1, k - 1, k * 10], `10 elevado a ${k} es un 1 y ${k} ceros: ${es(10 ** k)}.`); },
  () => { const a = rnd(5, 12); return num(`Una plaza cuadrada tiene ${a * a} baldosas iguales. ¿Cuántas hay en cada lado?`, a, [a * a / 4, a + 2, a * 2].map(Math.round), `Busco un número que por sí mismo dé ${a * a}: ${a} × ${a}.`); });
const enteros6 = uno(() => { const l = shuffle([-9, -7, -5, -4, -2, 0, 1, 3, 6]).slice(0, 4).sort((a, b) => a - b), t = x => x.map(es).join(', '); return mc('Ordena de menor a mayor. ¿Qué fila está bien?', t(l), [t([...l].reverse()), t([...l].sort((a, b) => Math.abs(a) - Math.abs(b) || b - a)), t([l[1], l[0], l[2], l[3]])], 'Cuanto más a la izquierda del cero, menor es el número: −9 es menor que −2.'); },
  () => { const a = rnd(2, 5), b = rnd(3, 12); return num(`Estás en el sótano ${a} de un edificio y subes ${a + b} pisos. ¿A qué piso llegas?`, b, [2 * a + b, a, b + 1], `Desde −${a}, ${a} pisos te llevan al 0 y quedan ${b}.`, { escribir: false }); },
  () => { const a = rnd(2, 9), b = rnd(3, 12); return num(`De día hay ${b} grados y de noche ${es(-a)}. ¿Cuántos grados de diferencia hay?`, a + b, [Math.abs(b - a), a, b], `De ${es(-a)} a 0 van ${a}, y de 0 a ${b} van ${b}: ${a + b} grados.`); },
  () => { const a = rnd(5, 20), b = a + rnd(2, 15); return num(`Tienes ${a} € en la cuenta y te cobran ${b} €. ¿Qué saldo queda?`, a - b, [b - a, a + b, a - b - 1], `${a} − ${b} = ${es(a - b)}. Un saldo negativo es dinero que debes.`, { neg: true, escribir: false }); },
  () => { const a = rnd(1, 8), b = rnd(1, 8); return num(`¿Cuánto es ${es(-a)} − ${b}?`, -a - b, [b - a, a + b, -a - b - 1], `Desde ${es(-a)} bajas ${b} más: ${es(-a - b)}.`, { neg: true, escribir: false }); },
  banco(`
¿Qué número está más cerca del cero? | −1 | −8 | 5 | −3 | Está a un solo paso.
El Everest está a 8849 metros sobre el mar y un submarino a 200 metros por debajo. ¿Cómo se escribe la altura del submarino? | −200 m | 200 m | 8649 m | −8849 m | Lo que está bajo el nivel del mar se escribe con signo menos.
El emperador Augusto nació en el año 63 antes de Cristo. En una recta numérica, ¿dónde lo pones? | A la izquierda del cero | A la derecha del cero | En el cero | No se puede | Los años antes de Cristo van antes, como los negativos.`));
const fracComp6 = uno(() => { const [b, d] = pick([[2, 3], [3, 4], [2, 5], [4, 6], [3, 5], [6, 8], [4, 10]]), m = mcm(b, d); let a, c; do { a = rnd(1, b - 1); c = rnd(1, d - 1); } while (a * d === c * b); const s = a * d > c * b; return mc(`¿Qué signo va en medio? ${a}/${b} ___ ${c}/${d}`, s ? MAYOR : MENOR, [MAYOR, MENOR, '='], `Con partes iguales: ${a * m / b}/${m} y ${c * m / d}/${m}. Ahora se comparan los de arriba.`); },
  () => { const [b, d] = pick([[2, 3], [4, 6], [3, 4], [6, 8], [2, 5], [6, 9], [4, 10]]), m = mcm(b, d); return num(`Quieres sumar ${b === 2 ? 'medios' : b === 3 ? 'tercios' : b === 4 ? 'cuartos' : 'sextos'} y ${{ 3: 'tercios', 6: 'sextos', 4: 'cuartos', 8: 'octavos', 5: 'quintos', 9: 'novenos', 10: 'décimos' }[d]}. ¿Cuál es el denominador común más pequeño?`, m, [b + d, m * 2, d === m ? b : d], `${m} es el primer número que está en las dos tablas.`); },
  () => { const [b, k] = pick([[2, 2], [3, 2], [4, 2], [5, 2], [2, 4]]), d = b * k, a = b - 1, c = rnd(1, k - 1 || 1), r = a * k - c; return mc(`${a}/${b} − ${c}/${d} = ?`, fr(r, d), distintas(`${r}/${d}`, [`${a * k + c}/${d}`, `${r + 1}/${d}`, `${a}/${d}`, `${c}/${b}`]).map(x => fr(...x.split('/').map(Number))), `${a}/${b} = ${a * k}/${d}. ${a * k} − ${c} = ${r}: queda ${r}/${d}${fr(r, d) === `${r}/${d}` ? '' : `, que es ${fr(r, d)}`}.`); },
  () => { const [l, o] = pick([[['1/2', '2/3', '3/4'], '6/12, 8/12 y 9/12'], [['1/4', '1/3', '1/2'], '3/12, 4/12 y 6/12'], [['2/5', '1/2', '7/10'], '4/10, 5/10 y 7/10'], [['1/3', '1/2', '5/6'], '2/6, 3/6 y 5/6']]), t = x => x.join(', '); return mc('De menor a mayor, ¿qué orden es correcto?', t(l), [t([...l].reverse()), t([l[1], l[0], l[2]]), t([l[0], l[2], l[1]])], `Con el mismo denominador son ${o}.`); });
const fracMul6 = uno(() => { const b = pick([3, 4, 5, 6, 8]), a = rnd(1, b - 1), k = rnd(2, 5); return mc(`${k} × ${a}/${b} = ?`, fr(k * a, b), distintas(`${k * a}/${b}`, [`${k * a}/${k * b}`, `${k + a}/${b}`, `${a}/${k * b}`, `${k * a + 1}/${b}`]), `Son ${k} veces ${a}/${b}: ${k * a}/${b}${fr(k * a, b) === `${k * a}/${b}` ? '' : `, que es ${fr(k * a, b)}`}.`); },
  () => { const b = pick([2, 3, 4, 5]), d = pick([2, 3, 4, 5]); return mc(`La fracción 1/${b} de 1/${d} es…`, `1/${b * d}`, distintas(`1/${b * d}`, [`1/${b + d}`, `2/${b + d}`, `2/${b * d}`, `1/${b}`]), `Se parte cada trozo en ${b}: salen ${b * d} trozos iguales.`); },
  () => { const a = rnd(1, 3), b = pick([4, 5]), c = rnd(1, 2), d = 3; return mc(`${a}/${b} × ${c}/${d} = ?`, fr(a * c, b * d), distintas(`${a * c}/${b * d}`, [`${a + c}/${b + d}`, `${a * d}/${b * c}`, `${a * c}/${b + d}`, `${a * c + 1}/${b * d}`]), `Se multiplica arriba con arriba y abajo con abajo: ${a * c}/${b * d}${fr(a * c, b * d) === `${a * c}/${b * d}` ? '' : ` = ${fr(a * c, b * d)}`}.`); },
  () => { const k = rnd(2, 5), b = pick([2, 4, 5]); return num(`¿Cuántos vasos de ${b === 2 ? 'medio litro' : `1/${b} de litro`} llenas con ${k} litros?`, k * b, [k + b, b, k * b - 1], `En cada litro caben ${b} vasos: ${k} × ${b} = ${k * b}.`); },
  () => { const b = pick([2, 3, 4]), k = rnd(2, 4); return mc(`Reparto 1/${b} de tarta entre ${k} personas. ¿Qué parte de la tarta recibe cada una?`, `1/${b * k}`, distintas(`1/${b * k}`, [`1/${b + k}`, `${k}/${b}`, `1/${k}`, `2/${b * k}`]), `El trozo se parte en ${k}. En toda la tarta habría ${b * k} como ese.`); });
const simplifica6 = uno(() => { const [a, b] = pick([[1, 2], [2, 3], [3, 4], [2, 5], [3, 5], [1, 4], [5, 6]]), k = rnd(2, 9); return mc(`Simplifica ${a * k}/${b * k} todo lo posible.`, `${a}/${b}`, distintas(`${a}/${b}`, [`${a}/${b + 1}`, `${a + 1}/${b + 2}`, `${b}/${a}`, `1/${k + b}`, `${a * k}/${b}`]), `Divido arriba y abajo entre ${k}: ${a}/${b}.`); },
  () => { const [d, f] = pick([['0,5', '1/2'], ['0,25', '1/4'], ['0,75', '3/4'], ['0,2', '1/5'], ['0,1', '1/10'], ['0,4', '2/5'], ['1,5', '3/2']]); return mc(`¿Qué fracción es ${d}?`, f, distintas(f, ['1/2', '1/4', '3/4', '1/5', '1/10', '2/5', '3/2', '5/1']), `${f} = ${d}: divide el número de arriba entre el de abajo.`); },
  () => { const b = pick([3, 7, 9, 11]), k = rnd(2, 6), a = rnd(1, b - 1), t = pick([[a, b], [b, b + 2]]).map(Number), ok = mcd(...t) === 1 ? t : [1, b]; return mc('¿Qué fracción ya no se puede simplificar?', `${ok[0]}/${ok[1]}`, [`${2 * k}/${2 * k + 2}`, '6/9', '10/15', `${3 * k}/${3 * k + 6}`], 'Arriba y abajo no comparten ningún divisor, aparte del 1.'); },
  banco(`
¿Qué es más cómodo para decir que has leído la mitad del libro? | 1/2 del libro | 0,5 libros | 50/100 del libro | 500 milésimas | Las cuatro cosas valen lo mismo, pero una se entiende al momento.
En una tienda, ¿cómo se escribe mejor medio euro? | 0,50 € | 1/2 € | 50 % de € | 5/10 € | El dinero se escribe con decimales.
¿Cuánto es 1/3 con decimales? | 0,333…, sin acabar nunca | 0,3 justo | 1,3 | 0,13 | Al dividir 1 entre 3 siempre sobra 1.`));
const divDec6 = uno(() => { const b = pick([2, 3, 4, 5]) / 10, q = rnd(3, 25), a = red(b * q); return num(`${es(a)} ÷ ${es(b)} = ?`, q, [red(q / 10), q * 10, q + 1], `Multiplico los dos por 10: ${es(a * 10)} ÷ ${es(b * 10)} = ${q}.`); },
  () => { const a = rnd(11, 49) / 10, b = rnd(2, 9) / 10; return num(`${es(a)} × ${es(b)} = ?`, red(a * b), [red(a * b * 10), red(a * b / 10), red(a * b + 1)], `${Math.round(a * 10)} × ${Math.round(b * 10)} = ${Math.round(a * b * 100)}. Hay dos cifras decimales en total: ${es(a * b)}.`); },
  () => { const [a, b] = pick([[7, 2], [9, 4], [13, 5], [11, 4], [17, 2], [21, 5], [15, 4], [27, 4], [33, 5]]); return num(`Divide ${a} entre ${b} y sigue hasta que no sobre nada.`, a / b, [Math.floor(a / b), red(a / b + 1), red(a / b / 10)], `Al acabar la parte entera pongo la coma y sigo con un cero: ${es(a / b)}.`); },
  () => { const p = pick([.25, .5, .75, 1.5, 2.5]), k = rnd(4, 12); return num(`Con ${es(p * k)} litros llenas botellas de ${es(p)} litros. ¿Cuántas llenas?`, k, [k + 1, k * 2, k - 1], `${es(p * k)} ÷ ${es(p)} = ${k}.`); },
  () => { const a = rnd(12, 95); return num(`Multiplicar ${a} por 0,1 es lo mismo que…`, a / 10, [a * 10, a, a / 100], `Por 0,1 es como dividir entre 10: ${es(a / 10)}.`, { escribir: false }); });
const porcen6 = uno(() => { const n = rnd(2, 15) * 20, p = pick([5, 10, 15, 20, 25]); return num(`Un sueldo de ${n * 10} € sube un ${p} %. ¿Cuántos euros es ahora?`, n * 10 + n * p / 10, [n * p / 10, n * 10 + p, n * 10 - n * p / 10], `El ${p} % de ${n * 10} es ${es(n * p / 10)}. ${n * 10} + ${es(n * p / 10)} = ${es(n * 10 + n * p / 10)} €.`); },
  () => { const t = pick([20, 25, 40, 50, 200]), p = pick([20, 40, 60, 80]), a = t * p / 100; return num(`De ${t} alumnos, ${a} van al cole andando. ¿Qué porcentaje es?`, p, [a, 100 - p, t - a].filter(x => x !== p), `${a} ÷ ${t} = ${es(a / t)}, que es el ${p} %.`); },
  () => { const p = pick([10, 20, 25, 50]), n = rnd(2, 12) * 20; return num(`El ${p} % de un número es ${n * p / 100}. ¿Cuál es el número?`, n, [n * p / 100 * p, n / 2, n + p], `${p} % es una de ${100 / p} partes iguales: ${es(n * p / 100)} × ${100 / p} = ${n}.`); },
  () => { const n = rnd(2, 12) * 100; return num(`Un ordenador cuesta ${n} € sin IVA, y el IVA es el 21 %. ¿Cuánto pagas?`, n * 1.21, [n * .21, n + 21, n * .79], `El 21 % de ${n} es ${n * .21}. ${n} + ${n * .21} = ${es(n * 1.21)} €.`); },
  banco(`
Un jersey de 100 € baja un 20 % y luego sube un 20 %. ¿Cuánto cuesta al final? | 96 € | 100 € | 120 € | 80 € | Baja a 80 €. El 20 % de 80 son 16: vuelve a 96 €.
Un cartel dice «segunda unidad al 50 %». ¿Qué descuento hay al comprar dos? | Un 25 % en total | Un 50 % en total | Un 100 % en total | Ninguno | Pagas una y media de dos: ahorras un cuarto.
¿Qué quiere decir que algo ha subido un 100 %? | Que ahora cuesta el doble | Que cuesta 100 € | Que cuesta lo mismo | Que cuesta la mitad | Se le suma otra vez todo el precio.
¿Con qué cuenta se calcula rápido el 30 % de una cantidad? | Multiplicar por 0,3 | Multiplicar por 3 | Dividir entre 30 | Restar 30 | 30 % es 30 de cada 100: 0,30.`));
const divis6 = uno(() => { const [a, b] = pick([[4, 6], [6, 8], [6, 9], [8, 12], [10, 15], [9, 12], [10, 12], [15, 20]]), m = mcm(a, b); return num(`Un autobús pasa cada ${a} minutos y otro cada ${b}. Acaban de coincidir. ¿Dentro de cuántos minutos coinciden otra vez?`, m, [a * b === m ? m / 2 : a * b, a + b, mcd(a, b)], `Busco el primer múltiplo común de ${a} y ${b}: ${m}.`); },
  () => { const [a, b] = pick([[12, 18], [20, 30], [24, 36], [16, 24], [18, 27], [30, 45], [40, 60]]), g = mcd(a, b); return num(`Una cuerda mide ${a} m y otra ${b} m. Las cortas en trozos iguales, lo más largos posible, sin que sobre nada. ¿Cuántos metros mide cada trozo?`, g, [g / (g % 2 ? 3 : 2), a, mcm(a, b)], `El divisor común más grande de ${a} y ${b} es ${g}.`); },
  () => { const d = pick([4, 6, 9, 11]), k = rnd(12, 40), ok = d * k, no = []; for (const x of shuffle([1, 2, 3, 5, 7, 8])) if ((ok + x) % d && no.length < 3) no.push(ok + x); return num(`¿Qué número es múltiplo de ${d}?`, ok, no, { 4: 'Sus dos últimas cifras forman un múltiplo de 4.', 6: 'Es par y sus cifras suman un múltiplo de 3.', 9: 'Sus cifras suman un múltiplo de 9.', 11: `Compruébalo: 11 × ${k} = ${ok}.` }[d], { escribir: false }); },
  () => { const [n, t] = pick([[36, '2 × 2 × 3 × 3'], [24, '2 × 2 × 2 × 3'], [40, '2 × 2 × 2 × 5'], [45, '3 × 3 × 5'], [50, '2 × 5 × 5'], [42, '2 × 3 × 7'], [60, '2 × 2 × 3 × 5']]); return mc(`Descompón ${n} en factores primos.`, t, [`${n / 2} × 2`, `4 × ${n / 4}`, `1 × ${n}`, '2 × 3 × 9'].filter(x => !/\./.test(x)), `Todos son primos y ${t} = ${n}.`); });
const combinadas6 = uno(() => { const a = rnd(2, 6), b = rnd(3, 9), c = rnd(1, 9); return num(`Calcula ${c} + ${b} × ${a} al cuadrado.`, c + b * a * a, [(c + b) * a * a, c + (b * a) ** 2, c + b * a * 2], `Primero la potencia: ${a * a}. Después ${b} × ${a * a} = ${b * a * a}, y al final sumo ${c}.`); },
  () => { const a = rnd(2, 5), b = rnd(2, 6), c = rnd(2, 5), d = rnd(1, 9); return num(`${a} × (${b} + ${c}) − ${d} = ?`, a * (b + c) - d, [a * b + c - d, a * (b + c - d), a * (b + c) + d], `Paréntesis: ${b + c}. Multiplico: ${a * (b + c)}. Resto ${d}: ${a * (b + c) - d}.`); },
  () => { const c = rnd(2, 5), q = rnd(2, 6), a = rnd(2, 5), b = rnd(2, 6); return num(`${a} × ${b} + ${q * c} ÷ ${c} = ?`, a * b + q, [(a * b + q * c) / c, a * (b + q * c) / c, a * b + q * c].map(red), `${a} × ${b} = ${a * b} y ${q * c} ÷ ${c} = ${q}. Sumo: ${a * b + q}.`); },
  () => { const a = rnd(2, 9) / 2, b = rnd(2, 5), c = rnd(1, 9) / 2; return num(`${es(a)} × ${b} + ${es(c)} = ?`, a * b + c, [a * (b + c), a + b + c, a * b], `Primero ${es(a)} × ${b} = ${es(a * b)}. Después sumo ${es(c)}.`); },
  () => { const a = rnd(3, 6), b = rnd(2, 4), c = rnd(5, 9); return mc(`¿Dónde pones los paréntesis para que dé ${a * (b + c)}? ${a} × ${b} + ${c}`, `${a} × (${b} + ${c})`, [`(${a} × ${b}) + ${c}`, 'No hacen falta'], `Primero sumo ${b} + ${c} = ${b + c} y luego multiplico por ${a}.`); });
const mental6 = uno(() => { const a = rnd(3, 30); return num(`Calcula de cabeza: ${a} ÷ 0,5`, a * 2, [a / 2, a * 5, a + 5], `¿Cuántas mitades hay en ${a}? El doble: ${a * 2}.`); },
  () => { const a = rnd(2, 20) * 4; return num(`Calcula de cabeza: ${a} × 0,25`, a / 4, [a * 4, a / 2, a * 25], `Por 0,25 es sacar la cuarta parte: ${a} ÷ 4 = ${a / 4}.`); },
  () => { const a = rnd(3, 9), b = rnd(12, 39) * 10 + 9; return num(`Calcula de cabeza: ${b} × ${a}`, a * b, [a * (b + 1), a * b - 10, a * b + a * 2], `${b + 1} × ${a} = ${a * (b + 1)}, y le quito ${a}.`); },
  () => { const n = rnd(2, 20) * 20; return num(`Calcula de cabeza el 15 % de ${n}.`, n * .15, [n * .1, n * .5, n * .2], `10 % es ${n / 10} y 5 % es la mitad, ${n / 20}. Juntos, ${es(n * .15)}.`); },
  () => { const a = rnd(11, 19), b = rnd(11, 19); return num(`Calcula de cabeza: ${a} × ${b}`, a * b, [a * b + 10, a * b - 10, a * 10 + b], `${a} × 10 = ${a * 10} y ${a} × ${b - 10} = ${a * (b - 10)}. Suma: ${a * b}.`); });
const magnitud6 = uno(() => { const a = rnd(2, 9), b = rnd(1, 9); return num(`¿Cómo se escribe ${a},${b} millones?`, a * 1e6 + b * 1e5, [a * 1e6 + b * 1e4, a * 1e6 + b, a * 1e5 + b * 1e4], `Una décima de millón son cien mil: ${es(a * 1e6 + b * 1e5)}.`, { escribir: false }); },
  () => { const a = rnd(11, 89); return num(`Una ciudad gasta ${a} millones de litros al día. ¿Cuántos millones gasta en 100 días?`, a * 100, [a * 10, a + 100, a * 1000], `${a} × 100 = ${a * 100} millones de litros.`); },
  () => { const a = rnd(101, 899) * 1000 + rnd(100, 499); return num(`¿Qué número se parece más a ${es(a)}?`, Math.floor(a / 1000) * 1000, [Math.floor(a / 1000) * 10000, Math.floor(a / 1000) * 100, Math.floor(a / 1000) * 1000 + 5000], `La cifra de las centenas es menor que 5: el millar se queda igual.`, { escribir: false }); },
  banco(`
¿Cuántos millones son mil millones? | 1000 | 100 | 10 000 | 1 000 000 | Se cuenta igual que mil unidades, pero de millones.
En la Tierra viven más de ocho mil millones de personas. ¿Cómo se escribe ocho mil millones? | 8 000 000 000 | 8 000 000 | 80 000 000 | 800 000 000 | Nueve ceros: seis de los millones y tres del mil.
¿Qué medida es posible para la altura de una puerta? | 2 metros | 20 metros | 2 centímetros | 2 kilómetros | Un adulto pasa sin agacharse.
¿Cuánto puede pesar un coche normal? | Unos 1300 kilos | Unos 130 kilos | Unos 13 kilos | Unos 130 000 kilos | Un poco más de una tonelada.
La calculadora dice que 19,8 × 5,1 son 1009,8. ¿Qué piensas? | Está mal: tienen que ser unos 100 | Está bien, lo dice la calculadora | Está mal: tienen que ser unos 10 | No se puede saber | 20 por 5 son 100: falta una coma.
¿Cuántos segundos hay en un día, más o menos? | Unos 86 000 | Unos 1000 | Unos 8 millones | Unos 500 | 24 × 60 × 60 = 86 400.`));
const problemas6 = uno(() => { const d = rnd(2, 5), v = rnd(6, 12) * 10; return num(`Un coche va a ${v} kilómetros por hora. ¿Cuántos kilómetros recorre en ${d} horas y media?`, v * (d + .5), [v * d, v * (d + 1), v + d], `En ${d} horas, ${v * d} km. En media hora más, ${v / 2} km.`); },
  () => { const p = rnd(3, 9), k = rnd(20, 40), g = rnd(20, 55); return num(`Una clase vende ${k} pulseras a ${p} € y el material costó ${g} €. ¿Cuánto ha ganado?`, k * p - g, [k * p, k * p + g, k * (p + 1) - g], `Cobra ${k} × ${p} = ${k * p} €. Le quito el gasto: ${k * p - g} €.`); },
  () => { const a = rnd(2, 4), b = 2 * a, h = rnd(3, 8); return num(`Un pintor pinta ${a} paredes por hora y su compañera, el doble. ¿Cuántas pintan juntos en ${h} horas?`, (a + b) * h, [a * h, b * h, a + b + h], `Juntos pintan ${a} + ${b} = ${a + b} cada hora. Por ${h}: ${(a + b) * h}.`); },
  () => { const x = rnd(10, 30), k = rnd(2, 4); return num(`Entre los dos tienen ${x * (k + 1)} €. ${pick(NOM)} tiene ${k === 2 ? 'el doble' : k === 3 ? 'el triple' : 'cuatro veces lo'} que su hermano. ¿Cuántos euros tiene el hermano?`, x, [x * k, x * (k + 1) / 2, x + k], `Son ${k + 1} partes iguales: ${x * (k + 1)} ÷ ${k + 1} = ${x} €.`); },
  () => { const n = pick([20, 24, 30, 36, 40]), a = n / 2, b = n / 4; return num(`De una botella con ${n * 10} ml bebes la mitad y después la mitad de lo que queda. ¿Cuántos mililitros quedan?`, b * 10, [a * 10, 0, a * 10 + b * 10], `Quedan ${a * 10} y luego ${b * 10}: un cuarto de la botella.`); },
  () => { const e = rnd(3, 6), p = rnd(9, 14), h = rnd(20, 60), f = 4; return num(`${f} amigos alquilan una barca: ${h} € fijos y ${p} € por hora. Van ${e} horas. ¿Cuántos euros paga cada uno?`, (h + p * e) / f, [h + p * e, (h + p) / f, p * e / f].map(red), `${p} × ${e} = ${p * e}. Con los fijos, ${h + p * e}. Entre ${f}: ${es((h + p * e) / f)} €.`); });
const ecuacion6 = uno(() => { const x = rnd(3, 12), a = rnd(2, 6), b = rnd(2, 15); return num(`¿Cuánto vale x? ${a} × x − ${b} = ${a * x - b}`, x, [a * x, x + b, x + 2], `Sumo ${b}: ${a} × x = ${a * x}. Divido entre ${a}: x = ${x}.`); },
  () => { const x = rnd(3, 15), b = rnd(2, 9), a = rnd(2, 5); return num(`¿Cuánto vale x? ${a} × (x + ${b}) = ${a * (x + b)}`, x, [x + b, a * x, x + 1], `Divido entre ${a}: x + ${b} = ${x + b}. Quito ${b}: x = ${x}.`); },
  () => { const x = rnd(2, 9), k = rnd(2, 9); return num(`En una balanza hay 3 cajas iguales y ${k} kilos en un plato. En el otro, 1 caja y ${2 * x + k} kilos. ¿Cuántos kilos pesa una caja?`, x, [2 * x, x + k, 2 * x + k], `Quito una caja y ${k} kilos de cada lado: 2 cajas pesan ${2 * x}.`); },
  () => { const a = rnd(2, 9), b = rnd(2, 9); return mc(`«Pienso un número, lo multiplico por ${a} y le sumo ${b}.» ¿Cómo se escribe?`, `${a} × x + ${b}`, [`${a} × (x + ${b})`, `x + ${a} + ${b}`, `x + ${a} × ${b}`], `Primero se multiplica x por ${a} y después se suma ${b}.`); },
  () => { const a = rnd(5, 12), b = rnd(2, 5); return num(`¿Cuál es el número natural más grande que cumple x + ${b} ${MENOR} ${a + b}?`, a - 1, [a, a + 1, a + b], `x tiene que ser menor que ${a}: el último es ${a - 1}.`, { escribir: false }); },
  () => { const e = rnd(6, 12), d = rnd(20, 32); return num(`Una madre tiene ${e + d} años y su hija, ${e}. ¿Cuántos años tendrá la hija cuando la madre tenga el doble que ella?`, d, [2 * e, e + d, d / 2], `La diferencia siempre es ${d}. El doble de ${d} es ${2 * d}, y ${2 * d} − ${d} = ${d}.`); });
const patrones6 = uno(() => { const a = rnd(2, 6), b = rnd(1, 5), n = pick([10, 20, 50, 100]); return num(`Una serie sigue la regla «multiplica el puesto por ${a} y suma ${b}». ¿Qué número va en el puesto ${n}?`, a * n + b, [a + n + b, a * n, a * (n + b)], `${a} × ${n} + ${b} = ${a * n + b}. No hace falta escribir toda la serie.`); },
  () => { const a = rnd(2, 6), b = rnd(1, 5), l = [1, 2, 3, 4].map(i => a * i + b); return mc(`La serie es ${l.join(', ')}, … ¿Qué regla sigue?`, `Puesto × ${a} + ${b}`, [`Puesto + ${a + b - 1}`, `Puesto × ${a + b}`, `Puesto × ${b} + ${a}`, `Puesto × ${a + 1}`].filter(x => x !== `Puesto × ${a} + ${b}`), `Sube de ${a} en ${a}, y el primero es ${a} × 1 + ${b} = ${a + b}.`); },
  () => { const a = pick([2, 3]), s = rnd(1, 4), l = [0, 1, 2, 3].map(i => s * a ** i); return num(`¿Qué número sigue? ${l.join(', ')}, …`, s * a ** 4, [l[3] + a, l[3] + l[2], l[3] * a + a], `Cada número es ${a === 2 ? 'el doble' : 'el triple'} del anterior.`); },
  () => { const n = rnd(5, 9); return num(`Si haces triángulos con puntos, usas 1, 3, 6, 10, 15… ¿Cuántos usas en el número ${n + 1}?`, (n + 1) * (n + 2) / 2, [n * (n + 1) / 2, (n + 1) ** 2, (n + 1) * 3], `En cada paso se añade una fila más larga. Es 1 + 2 + 3 + … + ${n + 1} = ${(n + 1) * (n + 2) / 2}.`); },
  () => { const n = rnd(10, 30); return num(`Con palillos haces cuadrados en fila, pegados: 1 cuadrado lleva 4, 2 llevan 7 y 3 llevan 10. ¿Cuántos palillos llevan ${n}?`, 3 * n + 1, [4 * n, 3 * n, 3 * n + 4], `Cada cuadrado nuevo añade 3 y el primero lleva uno más: 3 × ${n} + 1 = ${3 * n + 1}.`); });
const intereses6 = uno(() => { const c = rnd(2, 20) * 100, p = pick([2, 3, 4, 5]), t = rnd(1, 3); return num(`Pones ${c} € en un banco que da un ${p} % de interés al año. ¿Cuántos euros te da en ${t} ${t === 1 ? 'año' : 'años'}?`, c * p * t / 100, [c + c * p * t / 100, c * p / 1000, p * t].filter(x => x !== c * p * t / 100), `Cada año, el ${p} % de ${c}: ${c * p / 100} €. Por ${t}: ${c * p * t / 100} €.`); },
  () => { const c = rnd(3, 9) * 100, m = rnd(6, 12), k = Math.ceil(c / m / 5) * 5 + 5; return num(`Un móvil cuesta ${c} € al contado, o ${m} pagos de ${k} €. ¿Cuánto más pagas a plazos?`, m * k - c, [m * k, k, m * k - c + 10], `${m} × ${k} = ${m * k} €. ${m * k} − ${c} = ${m * k - c} € más.`); },
  banco(`
¿Qué es un préstamo? | Dinero que te dejan y que devuelves con algo más | Un regalo del banco | Dinero que no se devuelve | Un premio | Lo que se paga de más son los intereses.
Haces un presupuesto y gastas más de lo que entra. ¿Qué pasa? | Que tendrás una deuda | Que ahorras | Que ganas intereses | Nada | Hay que recortar gastos o ingresar más.
Ganas 30 € al mes y quieres ahorrar un quinto. ¿Cuánto guardas en un año? | 72 € | 6 € | 60 € | 150 € | Un quinto de 30 son 6 €. En 12 meses, 72 €.
¿Qué pasa si pagas tarde lo que debes? | Que debes más dinero | Que debes menos | Que se olvida | Nada nunca | Se añaden intereses o recargos.`));
const LOGICA6 = banco(`
Un ladrillo pesa un kilo más medio ladrillo. ¿Cuánto pesa el ladrillo? | 2 kilos | 1 kilo y medio | 1 kilo | 3 kilos | Medio ladrillo pesa un kilo; el entero, dos.
Un caracol sube 3 metros de día y resbala 2 de noche. El pozo mide 10 metros. ¿Qué día sale? | El día 8 | El día 10 | El día 5 | El día 7 | Tras 7 noches está a 7 metros; el octavo día sube 3 y sale.
En una isla unos siempre mienten y otros siempre dicen la verdad. ¿Quién puede decir «yo miento siempre»? | Nadie | Los que mienten | Los sinceros | Todos | El sincero mentiría y el mentiroso diría la verdad: imposible.
Una raqueta y una pelota cuestan 11 €. La raqueta cuesta 10 € más que la pelota. ¿Cuánto vale la pelota? | 0,50 € | 1 € | 10 € | 1,50 € | 10,50 € y 0,50 €: suman 11 y se llevan 10.
Hay 8 monedas iguales y una pesa menos. ¿Cuántas pesadas en una balanza de platos bastan para encontrarla? | 2 | 7 | 4 | 3 | Tres contra tres; después, uno contra uno en el grupo que toque.
Si 5 máquinas hacen 5 piezas en 5 minutos, ¿cuánto tardan 100 máquinas en hacer 100 piezas? | 5 minutos | 100 minutos | 1 minuto | 20 minutos | Cada máquina hace una pieza en 5 minutos.
Ayer Eva tenía 11 años y el año que viene cumplirá 13. ¿Qué día es hoy? | Su cumpleaños | El último día del año | Un lunes | No puede ser | Hoy cumple 12 y el año que viene, 13.
Tienes que cruzar un río con un lobo, una cabra y una col, de uno en uno. ¿Qué llevas primero? | La cabra | El lobo | La col | Da igual | Es lo único que puedes sacar sin que nadie se coma a nadie.
¿Cuántas veces sale la cifra 9 al escribir los números del 1 al 100? | 20 | 10 | 11 | 19 | Diez en las unidades y diez en las decenas.`);
export const MATES11 = [['cuadrados, cubos y potencias', potencias6, 'potencias6', MIN], ['números bajo cero', enteros6, 'enteros6', MIN], ['comparar y restar fracciones distintas', fracComp6, 'fracComp6', MIN], ['multiplicar y repartir fracciones', fracMul6, 'fracMul6', MIN], ['simplificar y pasar a decimal', simplifica6, 'simplifica6', MIN], ['multiplicar y dividir con coma', divDec6, 'divDec6', MIN], ['subidas, IVA y porcentajes al revés', porcen6, 'porcen6', MIN], ['problemas de múltiplos y divisores', divis6, 'divis6', MIN], ['cuentas largas en orden', combinadas6, 'combinadas6', MIN], ['trucos de cálculo mental', mental6, 'mental6', MIN], ['números enormes y resultados posibles', magnitud6, 'magnitud6', MIN], ['problemas de pensar por partes', problemas6, 'problemas6', MIN], ['ecuaciones sencillas', ecuacion6, 'ecuacion6', MIN], ['encontrar la regla', patrones6, 'patrones6', MIN]];
export const MATES11B = [['ahorro, préstamos e intereses', intereses6, 'intereses6', DES], ['retos de lógica', LOGICA6, 'logica6', EXT]];
const areas6 = uno(() => { const b = rnd(2, 9) * 2, h = rnd(3, 12); return num(`Un triángulo tiene ${b} cm de base y ${h} cm de altura. ¿Cuántos centímetros cuadrados ocupa?`, b * h / 2, [b * h, b + h, b * h / 2 + h], `Base por altura, entre 2: ${b} × ${h} ÷ 2 = ${b * h / 2}.`); },
  () => { const a = rnd(3, 9) * 2, b = rnd(2, 8); return num(`Un rombo tiene diagonales de ${a} cm y ${b} cm. ¿Cuántos centímetros cuadrados ocupa?`, a * b / 2, [a * b, a + b, 2 * (a + b)], `Ocupa la mitad del rectángulo que lo encierra: ${a} × ${b} ÷ 2 = ${a * b / 2}.`); },
  () => { const b = rnd(4, 12), h = rnd(3, 9); return num(`Un romboide tiene ${b} m de base y ${h} m de altura. ¿Cuántos metros cuadrados ocupa?`, b * h, [b * h / 2, 2 * (b + h), b + h], `Si cortas el pico y lo pasas al otro lado, sale un rectángulo: ${b} × ${h} = ${b * h}.`); },
  () => { const a = rnd(8, 14), b = rnd(6, 12), c = rnd(2, 4), d = rnd(2, 4); return num(`A un salón de ${a} × ${b} metros le quitan una esquina de ${c} × ${d} metros. ¿Cuántos metros cuadrados quedan?`, a * b - c * d, [a * b, a * b + c * d, (a - c) * (b - d)], `${a} × ${b} = ${a * b}. Quito ${c} × ${d} = ${c * d}: quedan ${a * b - c * d}.`); },
  () => { const l = rnd(3, 9); return num(`Un cuadrado tiene ${4 * l} cm de perímetro. ¿Cuántos centímetros cuadrados ocupa?`, l * l, [4 * l, 16 * l, l * l + l], `Cada lado mide ${4 * l} ÷ 4 = ${l}. ${l} × ${l} = ${l * l}.`); },
  () => { const l = rnd(3, 9), n = pick([5, 6, 8]), a = rnd(2, 6); return num(`Un polígono regular de ${n} lados se parte en ${n} triángulos iguales de ${l * a} cm². ¿Cuántos centímetros cuadrados ocupa entero?`, n * l * a, [l * a, n + l * a, n * l], `${n} triángulos × ${l * a} = ${n * l * a} cm².`); });
const angulos6 = uno(() => { const a = rnd(20, 80); return num(`Dos ángulos juntos forman un ángulo recto. Uno mide ${a}°. ¿Cuántos grados mide el otro?`, 90 - a, [180 - a, a, 100 - a], `Son complementarios: 90 − ${a} = ${90 - a}.`); },
  () => { const a = rnd(35, 145); return num(`Dos ángulos juntos forman una línea recta. Uno mide ${a}°. ¿Cuántos grados mide el otro?`, 180 - a, [Math.abs(90 - a), 360 - a, a], `Son suplementarios: 180 − ${a} = ${180 - a}.`); },
  () => { const a = rnd(50, 100), b = rnd(60, 110), c = rnd(60, 100); return num(`Tres ángulos de un cuadrilátero miden ${a}°, ${b}° y ${c}°. ¿Cuántos grados mide el cuarto?`, 360 - a - b - c, [180 - a > 0 ? 180 - a : 20, 360 - a - b, a + b + c - 180], `Los cuatro suman 360: 360 − ${a + b + c} = ${360 - a - b - c}.`); },
  () => { const a = rnd(2, 8) * 10; return num(`Un triángulo isósceles tiene dos ángulos de ${a}°. ¿Cuántos grados mide el otro?`, 180 - 2 * a, [180 - a, a, 90 - a], `180 − ${a} − ${a} = ${180 - 2 * a}.`); },
  banco(`
¿Cuánto mide cada ángulo de un triángulo equilátero? | 60 grados | 90 grados | 45 grados | 180 grados | Son tres iguales y suman 180.
¿Puede tener un triángulo un ángulo recto y otro obtuso? | No, sumarían más de 180 | Sí, siempre | Sí, si es grande | Solo el equilátero | No quedaría nada para el tercero.
¿Cuánto suman los ángulos de un pentágono? Se parte en 3 triángulos. | 540 grados | 360 grados | 180 grados | 500 grados | 3 × 180 = 540.
¿Con qué instrumento dibujas un ángulo de 35 grados? | Con el transportador | Con el compás solo | Con la balanza | Con la calculadora | El compás es para circunferencias.
Dos rectas se cruzan y un ángulo mide 70 grados. ¿Cuánto mide el que está justo enfrente? | 70 grados | 110 grados | 20 grados | 90 grados | Los ángulos opuestos por el vértice son iguales.`));
const CUERPO6 = banco(`
Un prisma tiene 6 caras, 12 aristas y 8 vértices. ¿Qué base tiene? | Un cuadrilátero | Un triángulo | Un pentágono | Un círculo | Dos bases y cuatro caras a los lados: como una caja.
Una pirámide tiene 10 aristas. ¿Cuántos lados tiene su base? | 5 | 10 | 4 | 6 | La mitad de las aristas está en la base y la otra mitad sube a la punta.
¿Cuántas caras tiene un prisma hexagonal? | 8 | 6 | 7 | 12 | Seis laterales y dos bases.
Caras más vértices menos aristas, en un cubo, ¿cuánto da? | 2 | 0 | 6 | 12 | 6 + 8 − 12 = 2. Pasa en todos los prismas y pirámides.
¿Qué sale al desarrollar un cilindro? | Un rectángulo y dos círculos | Tres círculos | Dos rectángulos | Un triángulo y un círculo | La etiqueta de una lata, estirada, es un rectángulo.
¿Qué sale al desarrollar una pirámide de base cuadrada? | Un cuadrado y cuatro triángulos | Seis cuadrados | Cuatro cuadrados y un triángulo | Dos cuadrados y tres rectángulos | Los triángulos se juntan en la punta.
¿Qué cuerpo se forma al girar un rectángulo sobre un lado? | Un cilindro | Un cono | Una esfera | Un cubo | Como una puerta giratoria.
¿Qué cuerpo se forma al girar un triángulo rectángulo sobre un lado corto? | Un cono | Un cilindro | Una pirámide | Una esfera | La punta queda arriba y la base hace un círculo.
Cortas una naranja por la mitad. ¿Qué forma tiene el corte? | Un círculo | Un óvalo | Un cuadrado | Un triángulo | Cualquier corte recto de una esfera es un círculo.
Un poliedro regular tiene todas las caras iguales. ¿Cuál lo es? | El cubo | El cono | Una caja de zapatos | El cilindro | Seis cuadrados idénticos.`);
const cuerpos6 = uno(CUERPO6, CUERPO6, () => { const n = pick([3, 5, 6, 8, 10]); return num(`La base de un prisma tiene ${n} lados. ¿Cuántos vértices tiene el prisma?`, 2 * n, [n, n + 2, 3 * n], `${n} en cada base, y hay dos bases: ${2 * n}.`); }, () => { const n = pick([3, 5, 6, 8, 10]); return num(`La base de una pirámide tiene ${n} lados. ¿Cuántas caras tiene la pirámide?`, n + 1, [n, 2 * n, n + 2], `${n} triángulos y la base: ${n + 1}.`); });
const volumen6 = uno(() => { const l = rnd(2, 6); return num(`Un cubo tiene ${l} cm de lado. ¿Cuántos centímetros cúbicos ocupa?`, l ** 3, [l * l, 6 * l * l, 3 * l], `${l} × ${l} × ${l} = ${l ** 3}.`); },
  () => { const a = rnd(4, 9), b = rnd(2, 5), h = rnd(2, 4); return num(`Una pecera mide ${a} dm de largo, ${b} de ancho y ${h} de alto. ¿Cuántos litros caben?`, a * b * h, [a + b + h, a * b, a * b * h * 10], `Un decímetro cúbico es un litro: ${a} × ${b} × ${h} = ${a * b * h} litros.`); },
  () => { const a = rnd(2, 5), b = rnd(3, 6), h = rnd(2, 4); return num(`En el fondo de una caja caben ${a} filas de ${b} cubitos, y caben ${h} pisos. ¿Cuántos cubitos la llenan?`, a * b * h, [a * b, a + b + h, a * b + h], `Un piso son ${a * b} cubitos. Por ${h} pisos: ${a * b * h}.`); },
  () => { const a = rnd(2, 6), b = rnd(2, 5), v = a * b * rnd(2, 6); return num(`Una caja ocupa ${v} cm³ y su base es de ${a} × ${b} cm. ¿Cuántos centímetros mide de alto?`, v / (a * b), [v / a, v - a * b, a * b].filter(x => x !== v / (a * b)), `La base ocupa ${a * b}. ${v} ÷ ${a * b} = ${v / (a * b)} cm.`); },
  banco(`
¿Cuántos litros caben en un metro cúbico? | 1000 | 100 | 10 | 1 | Un metro cúbico son mil decímetros cúbicos.
¿Cuántos mililitros caben en un cubito de 1 cm de lado? | 1 | 10 | 100 | 1000 | Un centímetro cúbico es un mililitro.
Doblas las tres medidas de una caja. ¿Cuánto crece su volumen? | 8 veces | 2 veces | 6 veces | 3 veces | 2 × 2 × 2 = 8.
¿Con qué unidad mides el agua de una piscina? | Metros cúbicos | Metros cuadrados | Metros | Kilómetros | El agua ocupa espacio en tres direcciones.
¿Cómo mides el volumen de un tomate? | Con el agua que sube al meterlo en una jarra medidora | Con una regla solo | Con un reloj | Con un termómetro | El agua desplazada ocupa lo mismo que el tomate.`));
const unidades6 = uno(() => { const a = rnd(2, 9), b = rnd(1, 9); return num(`¿Cuántos metros son ${a} km y ${b * 10} m?`, a * 1000 + b * 10, [a * 100 + b * 10, a * 1000 + b * 100, a + b * 10], `${a} km son ${a * 1000} m, y ${b * 10} más.`); },
  () => { const a = rnd(2, 9), b = rnd(1, 9); return num(`¿Cuántos kilos son ${a},${b} toneladas?`, a * 1000 + b * 100, [a * 100 + b * 10, a * 1000 + b, (a * 1000 + b * 100) * 10], `Una tonelada son 1000 kilos: ${a},${b} × 1000 = ${a * 1000 + b * 100}.`); },
  () => { const h = rnd(2, 9); return num(`¿Cuántos metros cuadrados son ${h} hectáreas?`, h * 10000, [h * 100, h * 1000, h * 100000], `Una hectárea es un cuadrado de 100 metros de lado: 10 000 metros cuadrados.`); },
  () => { const a = rnd(3, 9), l = shuffle([[`${a} m`, a], [`${a * 10 + 5} dm`, a + .5], [`${a * 100 - 20} cm`, a - .2], [`${a * 1000 + 700} mm`, a + .7]]); const m = l.reduce((x, y) => y[1] > x[1] ? y : x); return mc('¿Cuál es la longitud mayor?', m[0], l.map(x => x[0]), 'Pasa las cuatro a metros antes de comparar.'); },
  () => { const g = rnd(3, 9), t = rnd(4, 6); return num(`Un grifo pierde ${g} ml por minuto. ¿Cuántos litros pierde en ${t * 10} horas?`, red(g * 60 * t * 10 / 1000), [g * t * 10, red(g * 60 * t / 1000), g * t], `En una hora, ${g} × 60 = ${g * 60} ml. En ${t * 10} horas, ${es(g * 600 * t)} ml, que son ${es(red(g * .6 * t))} litros.`); },
  banco(`
¿Qué unidad usas para la distancia entre Murcia y Madrid? | El kilómetro | El metro | La hectárea | El litro | Son unos 400 kilómetros por carretera.
¿Qué unidad usas para el tamaño de un campo de limoneros? | La hectárea | El kilo | El metro | El metro cúbico | Mide superficies de terreno.
¿Qué unidad usas para el espacio de tu móvil? | El gigabyte | El gramo | El centímetro | El voltio | Dice cuánta información cabe.
¿Qué es más, un cuarto de kilo o 240 gramos? | Un cuarto de kilo | 240 gramos | Son iguales | No se puede comparar | Un cuarto de kilo son 250 gramos.`));
const semejanza6 = uno(() => { const a = rnd(2, 6), b = a + rnd(1, 5), k = rnd(2, 5); return num(`Una foto de ${a} × ${b} cm se amplía hasta ${a * k} cm de ancho. ¿Cuántos centímetros mide de alto?`, b * k, [b + a * k - a, b, b * k + k], `Todo crece ${k} veces: ${b} × ${k} = ${b * k}.`); },
  () => { const k = pick([50, 100, 200]), a = rnd(3, 12); return num(`Un plano está a escala 1:${k}. Un pasillo mide de verdad ${es(a * k / 100)} m. ¿Cuántos centímetros mide en el plano?`, a, [a * k / 100, a * 10, a + 2], `${es(a * k / 100)} m son ${a * k} cm. ${a * k} ÷ ${k} = ${a} cm.`); },
  () => { const h = rnd(3, 9), k = rnd(2, 6); return num(`Un palo de 1 metro hace una sombra de ${k} metros. A esa hora, un árbol hace una sombra de ${h * k} metros. ¿Cuántos metros mide el árbol?`, h, [h * k, h * k - k, k + h], `La sombra es ${k} veces la altura: ${h * k} ÷ ${k} = ${h} metros.`); },
  banco(`
¿Cuándo son semejantes dos figuras? | Cuando tienen la misma forma aunque cambie el tamaño | Cuando tienen el mismo color | Cuando pesan igual | Cuando miden lo mismo siempre | Los ángulos no cambian y los lados crecen igual.
Amplías un triángulo al doble. ¿Qué les pasa a sus ángulos? | Nada, miden lo mismo | Miden el doble | Miden la mitad | Desaparecen | Solo crecen los lados.
Haces un cuadrado con el doble de lado. ¿Cuántas veces ocupa el primero? | 4 | 2 | 8 | 3 | Caben dos a lo ancho y dos a lo alto.
¿Son semejantes todos los cuadrados? | Sí, todos | No, ninguno | Solo los pequeños | Solo los rojos | Todos tienen cuatro ángulos rectos y lados iguales.
¿Son semejantes todos los rectángulos? | No, unos son más alargados | Sí, todos | Solo los grandes | Solo los que tienen puntos | Un folio y una regla no tienen la misma forma.
En un mapa a escala 1:1000, 1 cm son… | 10 metros | 1000 metros | 1 metro | 100 metros | 1000 cm son 10 metros.`));
const coord6 = uno(() => { const x = rnd(1, 5), y = rnd(1, 6), d = rnd(2, 5); return mc(`Traslado el punto (${x}, ${y}) ${d} casillas a la derecha. ¿Dónde queda?`, `(${x + d}, ${y})`, [`(${x}, ${y + d})`, `(${x + d}, ${y + d})`, `(${d}, ${y})`, `(${x + 2 * d}, ${y})`].filter(p => p !== `(${x + d}, ${y})`), `Solo cambia el primer número: ${x} + ${d} = ${x + d}.`); },
  () => { const x = rnd(1, 4), y = rnd(1, 6), a = rnd(3, 5); return mc(`Tres esquinas de un rectángulo están en (${x}, ${y}), (${x + a}, ${y}) y (${x + a}, ${y + 2}). ¿Dónde está la cuarta?`, `(${x}, ${y + 2})`, [`(${x + 2}, ${y})`, `(${x + a}, ${y + 4})`, `(${x + 1}, ${y + 2})`], `Está encima de la primera, a la altura de la tercera.`); },
  () => { const x = rnd(1, 4), y = rnd(1, 6), a = rnd(2, 6); return num(`¿Cuántas casillas hay en línea recta entre (${x}, ${y}) y (${x + a}, ${y})?`, a, [2 * x + a, a + y, a + 1].filter(z => z !== a), `Están a la misma altura: ${x + a} − ${x} = ${a}.`); },
  () => { const d = pick([['norte', 'este', 'este'], ['este', 'sur', 'sur'], ['sur', 'oeste', 'oeste'], ['oeste', 'norte', 'norte']]); return mc(`Miras al ${d[0]} y giras 90 grados a la derecha. ¿Hacia dónde miras?`, `Al ${d[1]}`, ['Al norte', 'Al sur', 'Al este', 'Al oeste'], 'Hacia la derecha el orden es norte, este, sur y oeste.'); },
  banco(`
Giras una figura 180 grados. ¿Cómo queda? | Boca abajo | Igual que estaba | Tumbada de lado | Más grande | Es media vuelta.
Dos giros seguidos de 90 grados hacia el mismo lado, ¿a qué equivalen? | A media vuelta | A una vuelta entera | A no girar | A un cuarto de vuelta | 90 + 90 = 180.
¿Qué letra se ve igual al darle media vuelta? | La N | La A | La E | La T | También pasa con la S, la Z o la H.
En un mosaico de la Alhambra la misma pieza se repite sin huecos. ¿Qué se ha usado? | Giros, traslaciones y simetrías | Solo sumas | Una fotografía | Un termómetro | Las matemáticas también hacen arte.
¿Qué figura rellena el suelo sola, sin dejar huecos? | El hexágono regular | El pentágono regular | El círculo | El octógono regular | Como las celdas de un panal.
En un mosaico, ¿qué le pasa a una figura cuando se traslada? | Cambia de sitio, sin girar ni crecer | Se hace mayor | Se pone al revés | Cambia de forma | Como un cajón que se abre.`));
const propor6 = uno(() => { const u = pick([.5, 1.5, 2, 2.5, 3]), a = rnd(2, 6), b = rnd(7, 12); return num(`Con ${a} kilos de pintura cubres ${es(a * u)} paredes. ¿Cuántas cubres con ${b} kilos?`, b * u, [a * u + b - a, b * u + a, b], `Con 1 kilo cubres ${es(u)}. ${b} × ${es(u)} = ${es(b * u)}.`); },
  () => { const p = rnd(2, 6), d = rnd(2, 6) * 2; return num(`${p} pintores tardan ${d} días en pintar un colegio. ¿Cuántos días tarda el doble de pintores?`, d / 2, [d * 2, d, d + p], `Con el doble de manos se tarda la mitad: ${d / 2} días.`); },
  () => { const a = rnd(2, 5), b = rnd(3, 9), k = rnd(2, 6); return num(`En un equipo hay ${a} chicas por cada ${b} chicos. Si hay ${b * k} chicos, ¿cuántas chicas hay?`, a * k, [a + b * k - b, a, b * k - a], `${b * k} ÷ ${b} = ${k} grupos. ${a} × ${k} = ${a * k} chicas.`); },
  () => { const km = rnd(4, 9) * 100, l = rnd(5, 7); return num(`Un coche gasta ${l} litros cada 100 km. ¿Cuántos litros gasta en ${km} km?`, km / 100 * l, [km / l, km / 10 * l, km / 100 + l].map(red), `Hay ${km / 100} veces 100 km: ${km / 100} × ${l} = ${km / 100 * l} litros.`); },
  banco(`
¿Qué par de cosas crece a la vez y en la misma proporción? | Los kilos de fruta y lo que pagas | Tu edad y tu altura | La edad y el número de zapato | La hora y la temperatura | El doble de kilos cuesta el doble.
Con 5 años medía un metro. ¿Medirá 3 metros a los 15? | No, la altura no crece en proporción a la edad | Sí, el triple | Sí, si come bien | Solo si es alto | No todo se puede calcular con una multiplicación.
Una canción dura 3 minutos con un músico. ¿Cuánto dura con tres músicos? | 3 minutos | 9 minutos | 1 minuto | 6 minutos | El número de músicos no cambia la duración.
Una camisa tarda 2 horas en secarse al sol. ¿Cuánto tardan 4 camisas tendidas a la vez? | 2 horas | 8 horas | Media hora | 4 horas | Se secan todas al mismo tiempo.
En una mezcla hay 1 parte de zumo por 4 de agua. ¿Qué parte de la jarra es zumo? | 1/5 | 1/4 | 4/5 | 1/2 | Son 5 partes en total y una es zumo.`));
const graficos6 = uno(() => { const g = shuffle(['Trigo', 'Limón', 'Uva', 'Melón']).slice(0, 3), v = shuffle([10, 20, 30, 40, 50]).slice(0, 3), t = v[0] + v[1] + v[2]; return mc(`¿Qué parte del total es ${g[0]}?`, fr(v[0], t), distintas(fr(v[0], t), [`${v[0] / 10}/10`, fr(v[1], t), fr(v[2], t), '1/3', '1/2', '2/3']), `El total es ${t}. ${v[0]} de ${t} es ${fr(v[0], t)}.`, { fig: ['barras', g[0], v[0], g[1], v[1], g[2], v[2]] }); },
  () => { const g = shuffle(['Enero', 'Febrero', 'Marzo', 'Abril']).slice(0, 3), v = shuffle([4, 6, 8, 10, 12, 14]).slice(0, 3), m = Math.max(...v), n = Math.min(...v); return num('¿Cuál es el rango de estos datos?', m - n, [m, m + n, m - n + 2], `El mayor menos el menor: ${m} − ${n} = ${m - n}.`, { fig: ['barras', g[0], v[0], g[1], v[1], g[2], v[2]] }); },
  () => { const t = pick([200, 400, 600, 1000]), p = pick([10, 20, 25, 30, 40]); return num(`En un gráfico de sectores, el ${p} % elige pádel. Han votado ${t} personas. ¿Cuántas eligen pádel?`, t * p / 100, [p, t - t * p / 100, t / p].filter(x => x !== t * p / 100), `El ${p} % de ${t} es ${t * p / 100}.`); },
  () => { const p = pick([25, 50, 10, 20]); return num(`En un gráfico de sectores, ¿cuántos grados ocupa el ${p} %?`, 360 * p / 100, [p, 180 - p, 100 - p].filter(x => x !== 360 * p / 100), `El círculo entero son 360 grados: el ${p} % son ${360 * p / 100}.`); },
  banco(`
¿Qué gráfico eliges para ver cómo cambia la temperatura en una semana? | Uno de líneas | Uno de sectores | Una lista de nombres | Un plano | La línea enseña las subidas y bajadas.
¿Qué gráfico eliges para ver cómo se reparte un presupuesto? | Uno de sectores | Uno de líneas | Un mapa del tiempo | Una foto | Cada trozo es una parte del total.
¿Para qué sirve un histograma? | Para datos en grupos, como alturas de 140 a 150 cm | Para dibujar personas | Para los nombres | Para medir ángulos | Sus barras van pegadas, porque los grupos se tocan.
Una gráfica de barras empieza en 90 en vez de en 0. ¿Qué puede pasar? | Que una diferencia pequeña parezca enorme | Nada | Que no tenga colores | Que los datos sean falsos | Mira siempre dónde empieza el eje.
¿Qué programa calcula y dibuja gráficos con tus datos? | Una hoja de cálculo | Un reproductor de música | La cámara | El correo | Escribes los datos en celdas y él hace el dibujo.
Dos clases tienen de media un 6. En una todos sacan 6 y en la otra hay dieces y doses. ¿Qué cambia? | El rango | La media | El número de clases | Nada | La media es igual, pero unas notas están más repartidas.`));
const media6 = uno(() => { const m = rnd(5, 8), a = rnd(1, 3), b = rnd(0, 2), n = [m - a, m + b, m + a]; return num(`Tus notas son ${n.join(', ')}. ¿Qué necesitas en el cuarto examen para tener un ${m} de media?`, m - b, [m, m + b + 1, m - b - 1].filter(x => x !== m - b), `Cuatro notas con media ${m} suman ${4 * m}. Llevas ${3 * m + b}: faltan ${m - b}.`); },
  () => { const a = rnd(3, 8), b = a + 2 * rnd(1, 3), c = a + b; return num(`La media de dos números es ${c / 2} y uno es ${a}. ¿Cuál es el otro?`, b, [c / 2, c, a + 1], `Los dos suman ${c}. ${c} − ${a} = ${b}.`); },
  () => { const l = shuffle([2, 3, 5, 6, 8, 9, 11, 12]).slice(0, 5), s = [...l].sort((x, y) => x - y); return num(`¿Cuál es la mediana de ${l.join(', ')}?`, s[2], [l[2], s[4], s[1]].filter(x => x !== s[2]), `Ordenados: ${s.join(', ')}. El de en medio es ${s[2]}.`); },
  banco(`
En una empresa cuatro personas ganan 1000 € y el jefe 11 000 €. La media es 3000 €. ¿Representa bien lo que gana la gente? | No, casi todos ganan mucho menos | Sí, todos ganan 3000 € | Sí, siempre | No hay media | Un dato muy alto tira de la media.
Quieres saber qué deporte gusta en tu pueblo y preguntas solo en el campo de fútbol. ¿Qué falla? | La muestra no representa a todos | Hay pocas preguntas | Hace sol | No falla nada | Allí ya les gusta el fútbol.
¿Qué es una muestra? | Una parte del grupo a la que preguntas | Todo el grupo | La respuesta que más sale | Un gráfico | Si se elige bien, sirve para saber de todos.
¿Con qué muestra te fías más? | 500 personas elegidas al azar | 5 amigos tuyos | Tu familia | Los de tu mesa | Más gente y elegida sin trampas.
¿Se puede calcular la media de los colores favoritos de la clase? | No, se busca la moda | Sí, sumándolos | Sí, dividiendo | Solo del azul | Los colores no son números.
La frecuencia relativa de «sí» es 0,6 en 50 respuestas. ¿Cuántos dijeron sí? | 30 | 6 | 60 | 20 | 0,6 × 50 = 30.`));
const azar6 = uno(() => { const a = rnd(2, 6), b = rnd(2, 6), c = rnd(1, 5), t = a + b + c; return mc(`En una caja hay ${a} fichas verdes, ${b} rojas y ${c} blancas. ¿Qué probabilidad hay de sacar una verde?`, fr(a, t), distintas(fr(a, t), [`${a}/${b + c}`, `1/${a}`, fr(b, t), fr(b + c, t), '1/3']), `Casos favorables, ${a}. Casos posibles, ${t}: ${a}/${t}${fr(a, t) === `${a}/${t}` ? '' : ` = ${fr(a, t)}`}.`); },
  () => { const n = pick([60, 120, 300, 600]); return num(`Tiras un dado ${n} veces. ¿Cuántas veces esperas que salga un 5, más o menos?`, n / 6, [n / 5, n / 2, 5], `Cada número sale una de cada 6 veces: ${n} ÷ 6 = ${n / 6}.`); },
  () => { const a = pick([10, 20, 25, 30, 40]); return num(`La probabilidad de lluvia es del ${a} %. ¿Qué probabilidad hay de que NO llueva, en tanto por ciento?`, 100 - a, [a, 100, 100 - a - 10], `Las dos juntas suman 100: 100 − ${a} = ${100 - a}.`); },
  banco(`
Tiras dos monedas. ¿Qué probabilidad hay de sacar dos caras? | 1/4 | 1/2 | 1/3 | 2/4 | Cara y cara es uno de cuatro casos.
Tiras dos dados y sumas. ¿Qué suma sale más? | 7 | 12 | 2 | 6 | Se consigue de seis maneras distintas.
Ha salido cara cinco veces seguidas. ¿Qué saldrá ahora? | Cara o cruz, con la misma probabilidad | Cruz seguro | Cara seguro | Cruz casi seguro | La moneda no recuerda lo que ha salido.
Tiras una chincheta 1000 veces y cae de punta 620. ¿Qué probabilidad calculas? | Algo más del 60 % | El 50 % | El 6 % | El 100 % | Con muchos intentos, la frecuencia se acerca a la probabilidad.
¿Qué probabilidad tiene algo imposible? | 0 | 1 | 100 | 1/2 | Y lo seguro tiene probabilidad 1.
Una rifa tiene 1000 papeletas y compras 10. ¿Qué probabilidad tienes? | 1 % | 10 % | 50 % | 100 % | 10 de 1000 es 1 de cada 100.
¿Por qué los juegos de apuestas siempre los gana la casa? | Porque las reglas le dan más probabilidad | Por suerte | Porque juega mejor | Porque es más rápida | Quien juega mucho acaba perdiendo dinero.`));
const algoritmo6 = uno(() => { const a = rnd(2, 5), b = rnd(2, 5); return num(`Un programa dice: «Repite ${a} veces: [salta; repite ${b} veces: da una palmada]». ¿Cuántas palmadas hay?`, a * b, [a + b, b, a * b + a], `En cada vuelta hay ${b} palmadas y son ${a} vueltas: ${a * b}.`); },
  () => { const x = rnd(3, 20), par = x % 2 === 0; return num(`Un programa dice: «Si el número es par, divídelo entre 2. Si no, súmale 1». Entra el ${x}. ¿Qué sale?`, par ? x / 2 : x + 1, [par ? x + 1 : (x + 1) / 2, x, x * 2].filter(y => y !== (par ? x / 2 : x + 1)), `${x} es ${par ? 'par: se divide' : 'impar: se suma 1'}.`); },
  () => { const s = rnd(1, 4), k = rnd(3, 5), p = rnd(2, 5); return num(`La variable «puntos» empieza en ${s}. Un bucle le suma ${p} y se repite ${k} veces. ¿Cuánto vale al final?`, s + k * p, [k * p, s + p, s * k + p].filter(y => y !== s + k * p), `${s} + ${k} × ${p} = ${s + k * p}.`); },
  () => { const [n, a] = pick([[4, 90], [3, 120], [6, 60], [5, 72], [8, 45]]); return num(`Un robot dibuja una figura de ${n} lados iguales: avanza y gira, ${n} veces. ¿Cuántos grados gira cada vez?`, a, [360 / n * 2, 180, 90].filter(y => y !== a), `Al final ha dado una vuelta entera: 360 ÷ ${n} = ${a}.`); },
  banco(`
«Mientras tengas sed, bebe un sorbo.» ¿Cuándo para? | Cuando ya no hay sed | Después de un sorbo | Nunca | Al décimo sorbo | El bucle se repite mientras la condición sea verdad.
Un programa nunca se detiene. ¿Qué error puede tener? | Un bucle sin salida | Demasiadas letras | Un nombre muy largo | Está en inglés | La condición para acabar no llega nunca.
¿Qué es una variable en un programa? | Una caja con nombre que guarda un valor | Un error | Un dibujo | Un botón roto | Su valor puede cambiar, como los puntos de un juego.
Para buscar «sol» en un diccionario abres por la mitad y descartas una parte. ¿Por qué es buen método? | Porque quita la mitad de las páginas cada vez | Porque es más divertido | Porque lee todas las palabras | No lo es | Con mil páginas bastan unos diez pasos.
Escribes un programa y falla. ¿Qué haces primero? | Seguirlo paso a paso para ver dónde se equivoca | Borrarlo todo | Cambiar de ordenador | Rendirte | Buscar el fallo se llama depurar.`));
const consumo6 = uno(() => { const a = pick([500, 250, 750]), p = pick([[250, .75], [500, 1.5], [750, 2.25]].filter(x => x[0] === a)), k = rnd(1, 2); return num(`Un paquete de ${a} g cuesta ${es(p[1] * k)} €. ¿Cuánto cuesta el kilo?`, red(p[1] * k * 1000 / a), [p[1] * k * 2 === red(p[1] * k * 1000 / a) ? p[1] * k * 4 : p[1] * k * 2, p[1] * k, p[1] * k + 1], `${es(p[1] * k)} ÷ ${a} × 1000 = ${es(red(p[1] * k * 1000 / a))} €.`); },
  () => { const p = rnd(2, 6) * 3; return num(`Oferta: «Lleva 3 y paga 2». Cada libro vale ${p} €. ¿A cuántos euros sale cada uno si llevas 3?`, red(p * 2 / 3), [p, p / 2, red(p * 2)].map(red), `Pagas ${2 * p} € por 3 libros: ${2 * p} ÷ 3 = ${es(red(p * 2 / 3))} €.`, { escribir: false }); },
  () => { const a = rnd(3, 9) * 10, d = pick([10, 20, 30]), r = pick([5, 8]); let t = a - a * d / 100; if (t === a - r) t = a - r; return a * d / 100 === r ? mc('Un 50 % de descuento, ¿qué parte es?', 'La mitad', ['Un cuarto', 'Un quinto', 'Todo'], '50 de cada 100 es la mitad.') : mc(`Unos pantalones de ${a} €: ¿qué conviene más, un ${d} % de descuento o ${r} € menos?`, a * d / 100 > r ? `El ${d} %` : `${r} € menos`, [`El ${d} %`, `${r} € menos`, 'Es lo mismo'], `El ${d} % de ${a} son ${a * d / 100} €.`); },
  banco(`
Un litro de aceite cuesta 6 € y la garrafa de 5 litros, 32 €. ¿Qué conviene? | Cinco botellas sueltas | La garrafa, por ser grande | Es igual | No se sabe | 5 × 6 = 30 €. Lo grande no siempre sale mejor.
Unas zapatillas de 40 € duran un año y otras de 60 € duran dos. ¿Cuáles salen mejor por año? | Las de 60 € | Las de 40 € | Iguales | Ninguna | 60 entre 2 son 30 € al año.
«Antes 80 €, ahora 60 €.» ¿Qué descuento es? | 25 % | 20 % | 60 % | 75 % | Baja 20 €, la cuarta parte de 80.
Compras algo de 9,99 € porque «no llega a 10». ¿Qué truco usa la tienda? | Que el precio parezca mucho menor | Un regalo | Que sea gratis | Que dure más | Solo cambia un céntimo.
¿Qué miras para comparar dos botes de distinto tamaño? | El precio por kilo o por litro | El color | El dibujo | La altura del bote | Las tiendas tienen que ponerlo en la etiqueta.`));
const horas6 = uno(() => { const h = rnd(1, 3), m = pick([20, 30, 40, 45]), a = rnd(8, 11), b = pick([30, 40, 50]), t = a * 60 + b + h * 60 + m, f = x => `${Math.floor(x / 60)}:${String(x % 60).padStart(2, '0')}`; return mc(`Un tren sale a las ${a}:${b} y tarda ${h} h ${m} min. ¿A qué hora llega?`, f(t), [f(t + 60), f(t - 60), f(t + 10), f(t - 20)], `${b} + ${m} = ${b + m} minutos: ${b + m >= 60 ? 'pasa de 60 y suma una hora' : 'no llega a una hora'}.`); },
  () => { const m = rnd(2, 9), k = rnd(3, 6), s = pick([15, 20, 30, 40]), t = (m * 60 + s) * k; return mc(`Una canción dura ${m} min ${s} s. ¿Cuánto duran ${k} iguales?`, `${Math.floor(t / 60)} min${t % 60 ? ` ${t % 60} s` : ''}`, [`${m * k} min`, `${Math.floor(t / 60) + 1} min${t % 60 ? ` ${t % 60} s` : ''}`, `${m * k + k} min`].filter(x => x !== `${Math.floor(t / 60)} min${t % 60 ? ` ${t % 60} s` : ''}`), `Segundos: ${s} × ${k} = ${s * k}. Cada 60 hacen un minuto.`); },
  () => { const v = pick([60, 80, 90, 120]), m = pick([10, 20, 30]); return num(`Un tren va a ${v} kilómetros por hora. ¿Cuántos kilómetros recorre en ${m} minutos?`, v * m / 60, [v * m / 10, v - m, m].filter(x => x !== v * m / 60).map(red), `${m} minutos son ${m === 30 ? 'media hora' : m === 20 ? 'un tercio de hora' : 'un sexto de hora'}: ${es(v * m / 60)} km.`); },
  banco(`
¿Cuántos minutos son 1,5 horas? | 90 | 105 | 150 | 65 | Media hora son 30 minutos, no 50.
¿Cuántos minutos son 0,25 horas? | 15 | 25 | 20 | 4 | Un cuarto de 60.
En España son las 12 y en Londres, las 11. Una llamada de Londres empieza allí a las 17:00. ¿Qué hora es aquí? | Las 18:00 | Las 16:00 | Las 17:00 | Las 19:00 | Aquí siempre es una hora más.
Una carrera la ganan en 9 min 58 s y el segundo llega en 10 min 4 s. ¿Qué diferencia hay? | 6 segundos | 46 segundos | 1 minuto y 6 segundos | 54 segundos | De 58 a 60 van 2, y 4 más.`));
const contar6 = uno(() => { const a = rnd(3, 6); return num(`${a} amigos se dan la mano, cada uno con todos los demás. ¿Cuántos apretones hay?`, a * (a - 1) / 2, [a * a, a * (a - 1), a], `Cada uno da ${a - 1}, pero cada apretón es de dos: ${a} × ${a - 1} ÷ 2 = ${a * (a - 1) / 2}.`); },
  () => { const a = pick([3, 4, 5]), r = [0, 0, 0, 6, 24, 120][a]; return num(`¿De cuántas maneras se pueden poner en fila ${a} personas?`, r, [a, a * a, a * (a - 1)].filter(x => x !== r), `Para el primer sitio hay ${a}, para el siguiente ${a - 1}…: ${[5, 4, 3, 2, 1].slice(5 - a).join(' × ')} = ${r}.`); },
  () => { const e = rnd(4, 8); return num(`En una liga juegan ${e} equipos, todos contra todos a ida y vuelta. ¿Cuántos partidos hay?`, e * (e - 1), [e * (e - 1) / 2, e * e, 2 * e], `Cada equipo juega ${e - 1} en su casa: ${e} × ${e - 1} = ${e * (e - 1)}.`); },
  () => { const n = pick([8, 16, 32, 64]); return num(`En un torneo de ${n} jugadores, quien pierde se va. ¿Cuántas partidas se juegan hasta tener campeón?`, n - 1, [n / 2, n, n * 2], `En cada partida se va uno, y se tienen que ir ${n - 1}.`); },
  banco(`
Un candado tiene 3 ruedas con las cifras del 0 al 9. ¿Cuántas claves hay? | 1000 | 30 | 100 | 999 | 10 × 10 × 10: del 000 al 999.
¿Qué clave es más difícil de adivinar? | Una de 12 letras y números mezclados | 1234 | Tu nombre | Tu cumpleaños | Cuantas más posibilidades, más segura.
¿Cuántos números de dos cifras se pueden hacer con 1, 2 y 3 sin repetir? | 6 | 9 | 3 | 12 | 12, 13, 21, 23, 31 y 32.
Con dos dados distintos, ¿cuántos resultados diferentes hay? | 36 | 12 | 6 | 11 | 6 del primero por 6 del segundo.`));
export const MATES12 = [['superficie de triángulos y rombos', areas6, 'areas6', MIN], ['ángulos que se completan', angulos6, 'angulos6', MIN], ['prismas, pirámides y desarrollos', cuerpos6, 'cuerpos6', MIN], ['cuánto cabe: volumen y litros', volumen6, 'volumen6', MIN], ['elegir y cambiar unidades', unidades6, 'unidades6', MIN], ['ampliar, reducir y escalas', semejanza6, 'semejanza6', MIN], ['mover figuras y puntos', coord6, 'coord6', MIN], ['proporciones: sí o no', propor6, 'propor6', MIN], ['elegir y leer gráficos', graficos6, 'graficos6', MIN], ['medias y muestras', media6, 'media6', MIN], ['probabilidad y experimentos', azar6, 'azar6', MIN], ['programas con bucles y variables', algoritmo6, 'algoritmo6', MIN], ['ofertas y mejor precio', consumo6, 'consumo6', MIN]];
export const MATES12B = [['horas, minutos y velocidad', horas6, 'horas6', DES], ['contar sin escribirlo todo', contar6, 'contar6', EXT]];

// ---------- Lengua ----------`);
const TIEMPO6 = banco(`
«Mañana ya habré terminado el trabajo.» ¿Qué dice «habré terminado»? | Que estará acabado antes de mañana o ese día | Que se acabó ayer | Que nunca se acabará | Que lo acabo ahora | Es un futuro que ya estará completo.
«Cuando llegué, el tren ya había salido.» ¿Qué pasó primero? | Salió el tren | Llegué yo | Las dos cosas a la vez | No se sabe | «Había salido» es anterior a «llegué».
¿Qué forma compuesta corresponde a «yo como»? | He comido | Comí | Comeré | Comería | Las compuestas llevan el verbo haber y un participio.
¿Cuál es el participio de «resolver»? | Resuelto | Resolvido | Resolviendo | Resuelvo | Es irregular, como «vuelto» o «devuelto».
¿Cuál es el gerundio de «leer»? | Leyendo | Leído | Leiendo | Leer | La i se convierte en y entre vocales.
¿Cuál es el participio de «imprimir», el de «He ______ el trabajo»? | Impreso o imprimido, los dos valen | Imprimado | Imprento | Imprimiendo | También hay dos en «freír»: frito y freído.
«Yo iría, pero no puedo.» ¿Qué expresa «iría»? | Algo que haría si pudiera | Algo que ya hizo | Una orden | Algo que hace cada día | Es el condicional.
Completa con el pretérito de «andar»: «Ayer ______ cinco kilómetros.» | anduve | andé | andaré | ande | Andar es irregular: anduve, anduviste, anduvo.
Completa con el pretérito de «conducir»: «Mi tía ______ toda la noche.» | condujo | condució | condujió | conducerá | Condujo, como tradujo o produjo.
¿Qué tres formas del verbo no dicen quién lo hace? | Infinitivo, gerundio y participio | Presente, pasado y futuro | Yo, tú y él | Singular, plural y femenino | Cantar, cantando y cantado valen para cualquiera.
¿De qué conjugación es «dormir»? | De la tercera | De la primera | De la segunda | De ninguna | Acaba en -ir. La primera es -ar y la segunda, -er.`);
const SUBJ6 = banco(`
«Si ______ más tiempo, iría a verte.» | tuviera | tendría | tengo | tendré | Detrás de «si» no va «tendría».
«Ojalá ______ sol el sábado.» | haga | hace | hará | hacía | Un deseo va en subjuntivo.
«Te llamaré cuando ______ a casa.» | llegue | llego | llegaré | llegaría | Todavía no ha pasado: llegue.
«No creo que ______ hoy.» | vengan | vienen | vendrán | venían | Con «no creo que» va el subjuntivo.
¿Cómo se manda bien a varias personas que se callen? | Callad | Callar | Callaros todos | Callando | El imperativo de vosotros acaba en -d.
¿Cómo se dice bien a tus amigos que se sienten? | Sentaos | Sentaros | Sentarse | Sentados | La d se pierde delante de «os»: sentaos.
¿Cómo se pide con educación a un desconocido que pase? | Pase, por favor | Pasa ya | Pasad, tú | Pasar | Con usted: pase, siéntese, mire.
«No ______ tan deprisa.» Se lo dices a un amigo. | corras | corre | corres | correrás | Para prohibir se usa el subjuntivo.
«Si lo hubiera sabido, ______ ido.» | habría | habré | he | hay | Es algo que ya no puede pasar.
«Quiero que me lo ______ tú.» | digas | dices | dirás | dijiste | Detrás de «quiero que» va el subjuntivo.`);
const CLASES6 = banco(`
En «Compré esos libros», ¿qué clase de palabra es «esos»? | Determinante demostrativo | Pronombre | Adjetivo | Adverbio | Va delante de un nombre: esos libros.
En «No quiero este, quiero ese», ¿qué son «este» y «ese»? | Pronombres | Determinantes | Verbos | Preposiciones | Van solos, en lugar del nombre.
En «Corre muy rápido», ¿qué clase de palabra es «rápido»? | Adverbio | Adjetivo | Nombre | Verbo | Dice cómo corre y no cambia: corren muy rápido.
En «Un tren rápido», ¿qué clase de palabra es «rápido»? | Adjetivo | Adverbio | Verbo | Nombre | Acompaña a tren y cambia: trenes rápidos.
En «El saber no ocupa lugar», ¿qué clase de palabra es «saber»? | Nombre | Verbo | Adverbio | Adjetivo | Lleva «el» delante: funciona como un nombre.
En «Hay bastante gente», ¿qué clase de palabra es «bastante»? | Determinante indefinido | Verbo | Conjunción | Nombre propio | Acompaña a gente y dice una cantidad poco exacta.
¿Qué fila tiene solo preposiciones? | a, ante, con, desde | y, pero, porque, aunque | aquí, ayer, bien, muy | yo, tú, él, ella | Las preposiciones unen palabras: casa de Ana.
¿Qué fila tiene solo conjunciones? | y, o, pero, porque | a, de, en, con | mío, tuyo, suyo, nuestro | hoy, ayer, luego, ya | Las conjunciones unen palabras u oraciones.
En «Mi primo llegó tercero», ¿qué clase de palabra es «mi»? | Determinante posesivo | Pronombre personal | Nombre | Verbo | Dice de quién es el primo.
En «Ella nos lo contó», ¿cuántos pronombres hay? | Tres | Uno | Dos | Ninguno | Ella, nos y lo.
«Mejor» viene de un adjetivo. ¿De cuál? | De bueno | De malo | De grande | De rápido | Bueno, mejor, óptimo.
¿En qué grado está «guapísima»? | Superlativo | Comparativo | Positivo | Diminutivo | Quiere decir muy guapa.`);
const PREDI6 = banco(`
En «Mi hermana está cansada», ¿qué hace el verbo «está»? | Une a mi hermana con cómo se encuentra | Dice que hace una acción | Da una orden | Dice dónde vive | Ser, estar y parecer unen el sujeto con una cualidad.
¿Qué oración dice cómo es alguien, y no qué hace? | Tu perro parece feliz | Tu perro ladra | Tu perro come pienso | Tu perro salió ayer | «Parece feliz» es un predicado nominal.
¿Qué oración tiene un predicado verbal? | Los pájaros cruzan el mar | Los pájaros son grises | Los pájaros están cansados | Los pájaros parecen pequeños | Cruzar es una acción.
En «Nora regaló flores a su abuela», ¿qué parte responde a «¿qué regaló?»? | flores | a su abuela | Nora | regaló | Es el complemento directo: las regaló.
En «Nora regaló flores a su abuela», ¿a quién se las regaló? | A su abuela | A Nora | A las flores | A nadie | Es el complemento indirecto: le regaló flores.
En «El tren sale a las ocho desde Lorca», ¿qué dice «a las ocho»? | Cuándo sale | Dónde sale | Quién sale | Por qué sale | Las circunstancias dicen cuándo, dónde, cómo o por qué.
En «Pinté la valla con una brocha», ¿qué dice «con una brocha»? | Con qué la pinté | Quién la pintó | Cuándo la pinté | Dónde la pinté | Es una circunstancia: el instrumento.
Quita lo que no es imprescindible: «Mi tía cocina arroz los domingos en el patio.» | Mi tía cocina arroz | Los domingos en el patio | Mi tía los domingos | Arroz en el patio | Quedan quién, qué hace y qué.
«Leí el libro» se dice sin repetir… | Lo leí | Le leí | La leí | Se leí | El libro es masculino y es lo que leí.
«Di las gracias a mi madre» se dice sin repetir «a mi madre»… | Le di las gracias | La di las gracias | Lo di las gracias | Se di las gracias | A quién: le, sea hombre o mujer.`);
const MODAL6 = banco(`
«Quizá llueva esta tarde.» ¿Qué expresa la oración? | Una duda | Una orden | Una pregunta | Un deseo | Quizá y tal vez dicen que no es seguro.
«Ojalá ganemos.» ¿Qué expresa? | Un deseo | Una orden | Una duda | Una noticia | Ojalá expresa lo que quieres que pase.
«El agua hierve a cien grados.» ¿Qué tipo de oración es? | Enunciativa | Exclamativa | Dubitativa | Imperativa | Da una información.
«Nadie ha llamado.» ¿Es afirmativa o negativa? | Negativa | Afirmativa | Las dos | Ninguna | Nadie, nunca y nada también niegan.
«Me pregunto dónde estará.» ¿Qué tipo de pregunta es? | Indirecta, sin signos de interrogación | Directa | No pregunta nada | Una orden | «Dónde» lleva tilde aunque no haya signos.
Convierte en pregunta indirecta: «¿Cuándo vienes?» | Dime cuándo vienes | Dime cuando vienes | ¿Dime cuándo vienes? | Dime que vienes | Sin signos, pero con tilde.
«¿Me pasas la sal?» ¿Qué se quiere conseguir? | Que me la den | Saber si puede pasarla | Hablar de la sal | Dar una noticia | Es una petición con forma de pregunta.
¿Cuál de estas órdenes es más amable? | ¿Podrías cerrar la puerta? | Cierra la puerta | Cierra ya | La puerta, venga | El condicional suaviza lo que pedimos.
«Pues vaya, qué puntual», dice alguien a quien llega una hora tarde. ¿Qué usa? | La ironía | Una orden | Una duda | Una comparación | Dice lo contrario de lo que piensa.
¿Cuál es una oración simple? | Mi vecina toca el piano | Mi vecina toca y yo canto | Quiero que toques | Toca porque le gusta | Tiene un solo verbo.
¿Cuántos verbos conjugados hay en «Salí de casa, cogí el bus y llegué tarde»? | Tres | Uno | Dos | Cuatro | Salí, cogí y llegué: son tres oraciones unidas.`);
const TILDE6 = banco(`
¿Cuál lleva tilde por ser hiato? | baúl | reloj | pared | feliz | La ú tónica junto a una vocal abierta rompe el diptongo: ba-úl.
¿Cuál está escrita correctamente? | raíz | raiz | ráiz | raís | Ra-íz: la í suena sola y fuerte.
«No sé ______ llegaste tarde.» | por qué | porque | porqué | por que | Es una pregunta indirecta: separado y con tilde.
«Llegué tarde ______ perdí el bus.» | porque | por qué | porqué | por que | Da la causa: junto y sin tilde.
«Nadie sabe el ______ de su enfado.» | porqué | porque | por qué | por que | Lleva «el» delante: es un nombre y se escribe junto, con tilde.
«¡______ alto estás!» | Qué | Que | Ke | Quée | En las exclamaciones, qué lleva tilde.
«______ quieres venir, avísame.» | Si | Sí | Sii | Síi | Si, de condición, va sin tilde.
Completa: «A ______ me encanta bucear.» | mí | mi | míi | mis | «Mí» va solo; «mi» acompaña a un nombre: mi bici.
«Quiero ______ zumo.» | más | mas | máz | maz | Más, de cantidad, lleva tilde.
¿Cuál NO lleva tilde? | examen | exámenes | árbol | música | Es llana acabada en n: examen. En plural es esdrújula.
Completa: «Lo resolvió ______.» | fácilmente | facilmente | facílmente | facilménte | Los acabados en -mente guardan la tilde del adjetivo: fácil.
¿Qué par está bien escrito? | carácter, caracteres | caracter, carácteres | carácter, carácteres | caracter, caracteres | En plural la fuerza pasa a la sílaba siguiente.
¿Lleva tilde «guion»? | No, es una sola sílaba al escribir | Sí, siempre | Solo en plural | Solo en mayúsculas | La regla actual la considera monosílaba, como «fue» o «vio».
«DÁRSENA» está en mayúsculas. ¿Lleva tilde? | Sí, las mayúsculas también la llevan | No, nunca | Solo la primera | Solo en carteles | Es esdrújula.`);
const DUDA6 = banco(`
«Voy ______ si queda pan.» | a ver | haber | aver | a haber | A ver: ir a mirar.
«Debería ______ más bancos en el parque.» | haber | a ver | aver | haver | Es el verbo de «hay bancos».
«______ dos gatos en el tejado ayer.» | Había | Habían | Avía | Habían habido | Haber, cuando dice que existe algo, va en singular.
«______ el papel a la papelera.» | Echa | Hecha | Hechas | Eccha | Echar no lleva h.
«Ya está ______ la cena.» | hecha | echa | heccha | hechado | De hacer, con h.
«______ un niño llorando.» | Hay | Ahí | Ay | Hai | Hay, del verbo haber.
«Mira, ______ viene el tren.» | ahí | hay | ay | ahy | Ahí es un lugar: por allí.
«______, me he pinchado.» | Ay | Hay | Ahí | Hai | Ay expresa dolor.
«Ese coche se ______ con gasolina.» Falta el verbo mover. | mueve | muebe | mueba | muve | Mover se escribe con v.
«Ojalá ______ tiempo.» | haya | halla | aya | allá | Haya, de haber.
«La policía ______ una pista.» | halla | haya | aya | alla | Hallar es encontrar.
«No ______ entrado nadie.» | ha | a | ah | há | Ha entrado: verbo haber con participio.
«Vamos ______ la playa.» | a | ha | ah | á | Es la preposición: indica hacia dónde.
«No vino, ______ que llamó para avisar.» | sino | si no | sinó | sin o | Sino corrige lo anterior.
«______ estudias, no aprobarás.» | Si no | Sino | Sinó | Sin no | Se puede separar: si tú no estudias.
«Tan bien» o «también»: «Ana ______ viene.» | también | tan bien | tambien | tanbién | Se puede cambiar por «además».`);
const ESCRI6 = banco(`
¿Cuál se escribe con g? | reco__er | cru__ir | conse__ero | extran__ero | Los verbos en -ger llevan g, salvo tejer y crujir.
Completa: «Ayer yo conduc__ el carro», con el verbo en pasado. | conduje | conduge | condujé | condugé | Los pasados con ese sonido llevan j: conduje, traje, dije.
¿Cuál lleva h en medio? | almohada | expontáneo | exuberante | exagerar | También zanahoria, cacahuete y deshacer.
Los verbos que acaban en «-bir» van con b. ¿Cuál es la excepción? | vivir | recibir | escribir | subir | También hervir y servir.
Completa: «Estreno un abrigo ______.» | nuevo | nuebo | nuébo | nuevvo | Los adjetivos en -avo, -evo, -ivo llevan v.
¿Qué palabra se completa con b? | posi_ilidad | na_egar | ad_ertir | sal_aje | Los nombres en -bilidad llevan b, salvo movilidad y civilidad.
¿Cómo se escribe la acción de «caer», ayer, para él? | cayó | calló | caió | cáyo | Entre vocales, y. «Calló» es de callarse.
«El niño se ______ cuando entró la maestra.» Dejó de hablar. | calló | cayó | callo | cayo | De callar, con ll.
Completa: «La comida estaba ______.» | excelente | ecselente | exelente | escelente | Ex- y c: excelente, excepción.
Completa: «El circo es un gran ______.» | espectáculo | expectáculo | espetáculo | ezpectáculo | Empieza por es-, como espontáneo y esplendor.
Completa: «Es una película de ______.» | acción | ación | akción | acsión | Doble c: acción, porque en su familia hay «activo».
Completa: «Tiene buena ______ con sus primos.» | relación | relacción | relasión | rrelación | Con una c: en su familia no hay ct.
Completa: «Hay árboles ______ de la casa.» | alrededor | alrrededor | arededor | alredeor | Detrás de l, una sola r suena fuerte.
Completa: «Mi primo es ______.» | pelirrojo | pelirojo | peli rojo | pelirroxo | Al unir palabras, la r entre vocales se dobla.
Completa: «Este músculo del brazo es el ______.» | bíceps | bízeps | víceps | bísceps | Bi- quiere decir dos y va con b.
Completa: «Se coló en la fila, el muy ______.» | sinvergüenza | sinverguenza | sinbergüenza | sinverjüenza | La u suena: lleva diéresis.`);
const PUNTU6 = banco(`
«Traje pan, leche y huevos___ también compré fruta.» ¿Qué signo queda mejor? | ; | ¿ | « | - | El punto y coma separa partes que ya llevan comas.
¿Para qué son los paréntesis? | Para añadir una aclaración | Para gritar | Para preguntar | Para acabar un texto | Lorca (Murcia) tiene un castillo.
«Mi primo, el de Yecla, toca el bombo.» ¿Para qué son las comas? | Para encerrar una aclaración | Para hacer una lista | Para llamar a alguien | Están de más | Si la quitas, la frase se entiende igual.
¿Qué signo indica que habla un personaje, y no el narrador? | La raya larga | El asterisco | La barra | El punto y coma | —Ven —dijo Omar.
¿Cómo se escriben las palabras exactas de otra persona? | Entre comillas | Entre paréntesis | En mayúsculas | Sin nada | Mi abuela dice: «No hay prisa».
¿Cuál está bien puntuada? | Sin embargo, no vino | Sin, embargo no vino | Sin embargo no, vino | Sin embargo; no, vino | Sin embargo lleva una coma detrás.
«Los niños que viven lejos, llegaron tarde.» ¿Qué error hay? | Una coma entre el sujeto y el verbo | Falta una tilde | Falta un punto en medio | Ninguno | El sujeto y su verbo nunca se separan con una coma.
¿Qué abreviatura está bien? | Sra. | Sra | sra | S.R.A | Las abreviaturas llevan punto.
«Nora no quiere ir.» y «Nora, no quiere ir.» ¿Qué cambia? | En la segunda le hablo a Nora | Nada | En la segunda Nora no quiere | La segunda es una pregunta | La coma separa a quien llamamos.
¿Qué indican los puntos suspensivos en «Y de repente…»? | Que se deja en suspenso | Que ha terminado | Que se grita | Que falta una tilde | Crean intriga.
¿Qué va detrás de los dos puntos en una carta: «Querida Eva:»? | Se empieza en la línea de abajo | Una coma | Un paréntesis | Nada más en toda la carta | El saludo lleva dos puntos.`);
const LEXI6 = banco(`
¿Qué significa «submarino» por su prefijo? | Que está bajo el mar | Que está sobre el mar | Que está lejos del mar | Que es medio mar | Sub- quiere decir debajo.
¿Qué prefijo convierte «legal» en su contrario? | i- | des- | in- | im- | Ilegal: delante de l queda i-.
¿Qué quiere decir «biblioteca», del griego? | Lugar donde se guardan libros | Lugar para comer | Casa de animales | Tienda de papel | Biblio es libro y teca, caja o lugar.
«Hidro» significa agua. ¿Qué es «hidratar»? | Dar agua | Quitar calor | Dar comida | Poner luz | Hidroavión, hidráulico y deshidratado son de la familia.
«Termo» significa calor. ¿Qué mide un termómetro? | La temperatura | El tiempo | La distancia | El peso | Metro quiere decir medida.
«Video» y «juego» forman «videojuego». ¿Cómo se llama esta forma de crear palabras? | Composición | Derivación | Traducción | Abreviatura | Se unen dos palabras.
«Panadero» sale de «pan». ¿Cómo se llama esta forma de crear palabras? | Derivación | Composición | Sigla | Copia | Se añade un sufijo.
«ONU», «DNI» y «ONG» son… | siglas | refranes | diminutivos | extranjerismos | Se forman con las primeras letras.
¿Qué palabra engloba a «violín», «flauta» y «tambor»? | Instrumento | Orquesta | Madera | Canción | Es la palabra general para los tres.
«Vela» de barco y «vela» de cera se escriben igual. ¿Cómo sabes cuál es? | Por las demás palabras de la frase | Por la tilde | Por el tamaño | No se puede | El contexto aclara el significado.
¿Qué sinónimo de «dijo» queda bien para alguien muy enfadado? | Gritó | Susurró | Opinó | Sonrió | Elegir bien el verbo evita repetir y aclara cómo lo dijo.
¿Qué opuesto le va a «escaso»? | Abundante | Poco | Raro | Pequeño | Escaso es que hay muy poco.
¿Qué palabra es más precisa para «hacer una casa»? | Construir | Poner | Tener | Dar | «Hacer» y «cosa» se pueden cambiar casi siempre por algo mejor.`);
const COHE6 = banco(`
«Lucas perdió su reloj. Lo buscó por toda la casa.» ¿A qué se refiere «lo»? | Al reloj | A Lucas | A la casa | A la búsqueda | Evita repetir «reloj».
«La ballena es enorme. Este mamífero respira aire.» ¿Qué es «este mamífero»? | La ballena | El aire | Otro animal | El mar | Se cambia la palabra por otra más general.
¿Qué conector anuncia un ejemplo? | Por ejemplo | Sin embargo | En resumen | Por tanto | Después viene un caso concreto.
¿Qué conector anuncia el final de una exposición? | En conclusión | En primer lugar | Por otra parte | Es decir | Cierra las ideas.
¿Para qué sirve «es decir»? | Para explicar lo mismo con otras palabras | Para llevar la contraria | Para saludar | Para acabar | Como «o sea».
«Por un lado, el pueblo es tranquilo; ______, tiene pocas tiendas.» | por otro | por ejemplo | es decir | en primer lugar | Van en pareja: por un lado, por otro.
Un texto dice: «Los osos hibernan. Me gusta el fútbol. Duermen en cuevas.» ¿Qué falla? | Una frase no tiene que ver con el tema | Las tildes | Es muy corto | Nada | Un texto coherente no salta de tema.
¿Qué error de tiempo hay en «Ayer fui al cine y compro palomitas»? | «Compro» debería ser «compré» | «Fui» debería ser «iré» | «Ayer» sobra | Ninguno | Si el relato va en pasado, todo va en pasado.
Escribes a la directora. ¿Qué frase es adecuada? | Le escribo para solicitar un permiso | Oye, déjame faltar | Que mañana no voy | Hola guapa, permiso | El texto se adapta a quien lo recibe.
¿Qué hace un buen párrafo? | Desarrolla una sola idea | Mezcla muchos temas | Ocupa toda la hoja | No lleva puntos | Cuando cambias de idea, cambias de párrafo.
«Quiero ir a la fiesta. ______, tengo que estudiar.» | No obstante | Por eso | Además | Por ejemplo | Une dos ideas que chocan, como «pero».`);
const COMPL6 = banco(`
Cambia «Él» por «Ellos»: «Él come peras y manzanas.» | Ellos comen peras y manzanas | Ellos come peras y manzanas | Ellos comer peras y manzanas | Ellos comían pera y manzana | El verbo cambia con el sujeto.
«La mayoría de los alumnos ______ aprobado.» | ha | hay | a | an | El núcleo es «mayoría», en singular; también se admite «han».
«Yo y Marta vamos» se dice mejor… | Marta y yo vamos | Yo y Marta voy | Marta y yo van | Mí y Marta vamos | Por cortesía, yo va al final.
«Contra más estudio, más sé.» ¿Cómo se dice bien? | Cuanto más estudio, más sé | Contri más estudio, más sé | Contra más estudie, más sabo | Entre más estudio, sé | Contra se usa para lo opuesto.
«Me se ha caído» se dice bien… | Se me ha caído | Me ha se caído | Me se cayó | Se ha me caído | Se va siempre delante de me y te.
«Detrás mío» se dice mejor… | Detrás de mí | Detrás de yo | Detrás mía | Detrás a mí | Detrás es un adverbio y no lleva mío.
«Es la chica que le vi ayer» se dice bien… | Es la chica que vi ayer | Es la chica que le vi yo | Es la chica cual vi | Es la chica de que vi | «Que» ya dice a quién vi.
«Pienso de que tienes razón.» ¿Qué sobra? | de | que | pienso | razón | Se piensa algo: pienso que tienes razón.
«Me acuerdo ______ aquel verano.» | de | que | en | con | Uno se acuerda de algo.
«Habían muchas personas» se dice bien… | Había muchas personas | Habían mucha persona | Hubieron muchas personas | Haber muchas personas | Haber no cambia: había una, había muchas.
«Subí para arriba» se dice mejor… | Subí | Subí arriba del todo para arriba | Subí hacia abajo | Bajé para arriba | Subir ya es ir hacia arriba: sobra decirlo.`);
const RAIZ6 = banco(`
«Aqua» era agua en latín. ¿Qué palabra viene de ahí? | Acuario | Águila | Aguja | Acusar | También acueducto y acuático.
«Pes, pedis» era pie en latín. ¿Qué palabra viene de ahí? | Pedal | Pedir | Pedazo | Perder | También peatón y bípedo.
«Zoo» viene del griego. ¿Qué significa? | Animal | Jaula | Parque | Grande | Zoología es la ciencia que estudia los animales.
«Tele» quiere decir lejos en griego. ¿Qué hace un telescopio? | Permite ver lo que está lejos | Habla | Escribe | Pesa | Escopio viene de mirar.
¿De qué lengua vienen «chocolate» y «tomate»? | Del náhuatl, de México | Del árabe | Del inglés | Del griego | Llegaron con los alimentos.
¿De qué lengua vienen «ajedrez» y «azúcar»? | Del árabe | Del náhuatl | Del francés | Del vasco | Son herencia de al-Ándalus.
¿De dónde sale «salario»? | De la sal, que valía mucho en Roma | De salir | De salud | De salón | Viene de «salarium», una paga relacionada con la sal.
¿Qué día de la semana se llama así por el planeta Marte? | Martes | Miércoles | Lunes | Jueves | Miércoles es por Mercurio y jueves, por Júpiter.
¿Por qué se llama «sándwich»? | Por un conde inglés con ese nombre | Por una playa | Porque lleva arena | Por un rey español | Dicen que comía así para no dejar de jugar.
«Robot» viene del checo «robota». ¿Qué significaba? | Trabajo forzado | Metal | Muñeco | Amigo | Salió de una obra de teatro de 1920.`);
export const LENGUA11 = [['tiempos simples y compuestos', TIEMPO6, 'tiempos6', MIN], ['usar bien el subjuntivo', SUBJ6, 'subjuntivo6', MIN], ['todas las clases de palabras', CLASES6, 'clases6', MIN], ['qué queremos decir: tipos de oraciones', MODAL6, 'modalidad6', MIN], ['tildes difíciles', TILDE6, 'tildes6', MIN], ['a ver, haber y otras parejas', DUDA6, 'parejas6', MIN], ['ortografía de palabras difíciles', ESCRI6, 'ortografia6', MIN], ['punto y coma, rayas y paréntesis', PUNTU6, 'puntuacion6', MIN], ['prefijos, siglas y palabras precisas', LEXI6, 'lexico6', MIN], ['textos bien unidos', COHE6, 'cohesion6', MIN], ['frases que se dicen mal', COMPL6, 'correcto6', MIN]];
export const LENGUA11B = [['las partes del predicado', PREDI6, 'predicado6', DES], ['de dónde vienen las palabras', RAIZ6, 'origen6', EXT]];
const INFE6 = lecturas(`
# Cuando el médico salió, mi madre dejó la revista que llevaba media hora sin pasar de página. Él se quitó la mascarilla y sonrió. Entonces mi madre se echó a llorar y me abrazó.
¿Por qué no pasaba de página la madre? | Estaba preocupada | La revista era aburrida | No sabía leer | Le gustaba esa foto | Miraba la revista sin leerla.
¿Por qué llora al final? | De alivio | De pena | De hambre | De enfado | El médico sonríe: son buenas noticias.
# El alcalde inauguró la fuente por tercera vez. Los periódicos publicaron la misma foto. Los vecinos, con sus cubos vacíos, aplaudieron muy despacio.
¿Qué problema tiene la fuente? | No da agua | Es muy fea | Está muy lejos | Da agua sucia | Los cubos siguen vacíos.
¿Qué piensan los vecinos? | Que se burlan de ellos | Que el alcalde es muy listo | Que la foto es bonita | Que es su cumpleaños | Aplauden despacio, sin ganas.
# Se vende bicicleta de niña, azul, casi nueva. Usada un solo verano. Regalo casco y timbre. Preguntar por Rosa, tardes.
¿Qué quiere destacar «usada un solo verano»? | Que está en buen estado | Que hace calor | Que es vieja | Que no funciona | Cuanto menos usada, mejor.
¿Para qué se escribió este texto? | Para encontrar comprador | Para contar un viaje | Para enseñar a montar | Para dar pena | Es un anuncio.
# En 1950 mi abuelo tardaba dos días en llegar a Barcelona. Llevaba una maleta de cartón y una carta que otro le había escrito. Decía que lo difícil no era el viaje, sino la carta.
¿Por qué le escribió otro la carta? | Porque él no sabía escribir | Porque tenía prisa | Porque era un regalo | Porque perdió el lápiz | Mucha gente no pudo ir a la escuela.
¿Para qué iba seguramente a Barcelona? | Para buscar trabajo | Para ver el mar | Para comprar maletas | Para correr | En aquellos años muchas familias emigraron.
# Nuestro equipo perdió 5 a 0. Fue, según el entrenador, «una gran oportunidad para mejorar». Mi amigo dijo que entonces habíamos tenido cinco oportunidades.
¿Cómo habla el amigo? | Con humor | Con miedo | Con envidia | Con sueño | Convierte los cinco goles en una broma.
¿Qué hace el entrenador? | Buscar el lado bueno | Mentir sobre el resultado | Echar a un jugador | Dejar el equipo | No niega la derrota: la usa para aprender.`);
const OIR6 = [
['Atención, viajeros del tren a Valencia. Por una avería en la vía, saldrá del andén cuatro en lugar del dos, con quince minutos de retraso.', '¿De qué andén sale el tren?', 'Del cuatro', 'Del dos', 'Del quince', 'No sale'],
['Los pulpos tienen tres corazones y la sangre azul. Viven poco: la mayoría no pasa de dos años.', '¿Cuánto viven casi todos los pulpos?', 'Menos de dos años', 'Tres años', 'Diez años', 'Cien años'],
['Yo no digo que la película sea mala. Digo que miré el reloj once veces.', '¿Qué opina de la película?', 'Que se le hizo larga', 'Que le encantó', 'Que duró once horas', 'Que era de relojes'],
['Para la excursión hay que traer agua y gorra. El bocadillo no hace falta, porque comeremos en el albergue.', '¿Qué no hay que llevar?', 'Bocadillo', 'Agua', 'Gorra', 'Nada de nada'],
['Según el estudio, los niños que leen veinte minutos al día conocen más palabras. Los autores avisan de que solo han preguntado a cien familias.', '¿Qué avisan los autores?', 'Que han preguntado a pocas familias', 'Que leer es malo', 'Que hay que leer cien minutos', 'Que los niños mienten'],
['El concierto era a las ocho. Se ha adelantado media hora porque a las diez cierran el parque.', '¿A qué hora empieza?', 'A las siete y media', 'A las ocho', 'A las ocho y media', 'A las diez'],
['Queridos vecinos, sé que las obras molestan. En dos semanas tendréis una calle más ancha y con árboles.', '¿Qué intenta quien habla?', 'Que tengan paciencia', 'Que se muden', 'Que corten los árboles', 'Vender una casa'],
['Marta es mayor que Omar, pero menor que Iván. Iván acaba de cumplir trece.', '¿Quién es el menor de los tres?', 'Omar', 'Marta', 'Iván', 'No se sabe'],
['Primero habló la alcaldesa, después un científico y, para terminar, cantó el coro. Lo mejor fue el final.', '¿Qué fue lo que más gustó?', 'El coro', 'La alcaldesa', 'El científico', 'La salida'],
['Dicen que las cabras comen latas. No es verdad: chupan la etiqueta porque les gusta el pegamento.', '¿Qué hacen las cabras con las latas?', 'Chupar la etiqueta', 'Comérselas', 'Esconderlas', 'Romperlas']];
const escuchar6 = () => { const [t, p, c, ...f] = pick(OIR6); return mc(`Escucha bien. ${p}`, c, f, `Decía: «${t}»`, { decir: `${t} ${p}`, oir: true }); };
const EXPO6 = banco(`
¿Qué estructura tiene un texto expositivo? | Presentación, desarrollo y conclusión | Planteamiento, nudo y desenlace | Titular y foto | Ingredientes y pasos | Presenta el tema, lo explica y lo resume.
¿Cómo debe ser el lenguaje de un texto que explica un tema? | Claro y objetivo | Lleno de opiniones | Con insultos | Misterioso | Da datos, no gustos.
¿Qué frase va bien en un texto expositivo? | El lince pesa entre 9 y 15 kilos | El lince es precioso | Me encanta el lince | ¡Vivan los linces! | Es un dato que se puede comprobar.
¿Para qué sirven los subtítulos? | Para encontrar cada parte | Para ocupar sitio | Para firmar | Para puntuar | Dicen de qué va cada apartado.
¿Qué es un esquema? | Las ideas ordenadas por importancia | El texto copiado | Un dibujo sin palabras | La última página | Lo grande arriba; los detalles, debajo.
Subrayas un texto entero. ¿Qué error es? | Que no has elegido lo importante | Que falta color | Ninguno | Que gastas poco | Solo se subrayan las ideas principales.
¿Qué diferencia hay entre resumir y copiar? | Al resumir uso mis palabras y digo lo principal | Ninguna | Copiar es más corto | Resumir es inventar | Un buen resumen es breve y fiel.
¿Qué pones al pie de una foto en un trabajo? | Qué se ve y de quién es | Un chiste | Tu dirección | El precio | Así se entiende y se respeta al autor.
¿Qué tabla ayuda más a comparar dos planetas? | Una con sus datos en columnas | Una lista de amigos | Un calendario | Un menú | Cada fila, un dato: tamaño, lunas, temperatura.
Al final de un trabajo hay una lista de libros y webs. ¿Cómo se llama? | Bibliografía | Índice | Portada | Prólogo | Dice de dónde sale la información.`);
const ARGU6 = banco(`
¿Dónde suele ir la tesis en un texto argumentativo? | Al principio, y se repite al final | Solo en el título | En una nota al pie | No aparece | Así el lector sabe qué defiendes.
¿Qué es un contraargumento? | Una razón en contra, a la que hay que responder | Un insulto | Un ejemplo a favor | El título | Tenerlo en cuenta te hace más convincente.
«Los médicos recomiendan dormir nueve horas.» ¿Qué tipo de argumento es? | De autoridad: lo dicen expertos | Un ejemplo de mi vida | Un insulto | Una amenaza | Se apoya en quien sabe del tema.
«En mi clase hicimos huerto y ahora comemos más verdura.» ¿Qué tipo de argumento es? | Un ejemplo | Una cita | Un refrán | Una definición | Cuenta un caso real.
«No le hagas caso, que lleva gafas.» ¿Qué falla? | Ataca a la persona y no a su idea | Falta un dato | Es muy largo | Nada | Las gafas no hacen falsa una idea.
«Todo el mundo lo hace, así que está bien.» ¿Qué falla? | Que lo haga mucha gente no lo hace bueno | Nada | Que es una pregunta | Que es un dato | Es un argumento con trampa.
«Un día me caí en bici: las bicis son peligrosas.» ¿Qué falla? | Un solo caso no basta | Que es verdad | Que no hay bici | Nada | Hacen falta más datos.
En un debate, tu compañera termina de hablar y no estás de acuerdo. ¿Qué dices? | Entiendo tu idea, pero creo que… | Eso es una tontería | No te escucho | Cállate | Se discuten las ideas con respeto.
¿Qué debe evitar quien modera un debate? | Ponerse de parte de un equipo | Dar turnos | Medir el tiempo | Presentar el tema | Tiene que ser imparcial.
¿Qué palabras muestran que algo es una opinión? | «En mi opinión», «considero que» | «Mide dos metros» | «El lunes 4» | «Según la ley» | Avisan de que es lo que uno piensa.
¿Cómo acaba bien un texto argumentativo? | Recordando la idea y animando a actuar | Cambiando de opinión | Con un tema nuevo | Sin acabar | La conclusión refuerza lo dicho.`);
const BULO6 = banco(`
Te llega: «¡URGENTE! Pásalo a todos: mañana cierran los colegios». ¿Qué haces? | Mirar la web oficial antes de reenviarlo | Reenviarlo por si acaso | No ir a clase | Inventar otro | Las prisas y el «pásalo» son señales de bulo.
¿Qué es un bulo? | Una noticia falsa que parece de verdad | Un tipo de pan | Una noticia antigua | Un chiste con dibujos | Se difunde para engañar o ganar dinero.
¿Qué indica que una noticia es más fiable? | Tiene autor, fecha y fuentes | Tiene muchas exclamaciones | La comparten tus amigos | Es muy larga | Así se puede comprobar.
Una foto impresionante parece de hoy. ¿Cómo compruebas si es antigua? | Con una búsqueda por imagen | Mirando los colores | Preguntando a un gato | Reenviándola | Verás dónde y cuándo se publicó antes.
¿Pueden ser falsos un vídeo o una voz que parecen reales? | Sí, se crean con inteligencia artificial | No, si hay cara es verdad | Solo en el cine | Solo los antiguos | Hay que contrastar también los vídeos.
«Un truco que los médicos no quieren que sepas.» ¿Qué busca ese titular? | Que hagas clic | Curarte | Informar bien | Ayudar a los médicos | Se llama cebo de clics.
¿Qué es contrastar una información? | Mirarla en varias fuentes distintas | Leerla dos veces | Ponerla en negrita | Traducirla | Si varias fuentes serias coinciden, es más segura.
Un artículo dice que el chocolate es sanísimo y lo paga una marca de chocolate. ¿Qué piensas? | Que puede ser interesado | Que es seguro verdad | Que es ilegal | Nada | Hay que preguntarse quién lo cuenta y para qué.
¿Qué diferencia hay entre información y publicidad? | La publicidad quiere vender | Ninguna | La información es más bonita | La publicidad es gratis | A veces la publicidad se disfraza de noticia.
¿Quién escribe la Wikipedia? | Personas voluntarias de todo el mundo | Un solo profesor | El Gobierno | Un robot | Es útil para empezar, y hay que mirar las fuentes que cita.`);
const CARTA6 = banco(`
Quieres quejarte al ayuntamiento por un parque roto. ¿Qué escribes? | Una reclamación | Un poema | Una receta | Un cuento | Explica qué pasa y qué pides.
¿Cómo empieza una carta formal? | Estimada señora: | ¡Hola, tía! | Qué pasa, colega | Bueno, pues nada | El saludo muestra respeto.
¿Cómo se despide una carta formal? | Atentamente | Besitos | Chao | Hasta luego, cocodrilo | También «Un cordial saludo».
¿Qué se escribe en el asunto de un correo? | El tema en pocas palabras | Tu edad | Todo el mensaje | Nada nunca | «Consulta sobre la excursión del viernes».
¿Qué lleva un currículum? | Tus estudios, experiencia y datos de contacto | Tus sueños de anoche | Una receta | Los datos de tus vecinos | Se usa para pedir trabajo.
Una instancia es un escrito para pedir algo a una administración. ¿Qué tono lleva? | Formal | Divertido | Secreto | Enfadado | Dice quién pide, qué expone y qué solicita.
¿Qué es un acta de una reunión? | El resumen de lo que se habló y se decidió | La lista de la compra | Una invitación | Un anuncio | La escribe el secretario o secretaria.
Escribes un diario personal. ¿En qué persona? | En primera: yo | En tercera: él | En segunda: usted | En ninguna | Cuentas lo que vives y sientes.
¿Qué lleva una convocatoria? | Día, hora, lugar y temas | Solo un dibujo | La nota de un examen | La solución | Para que todos sepan cuándo y para qué ir.
Un contrato dice algo en letra pequeña. ¿Qué haces? | Leerlo o pedir que te lo expliquen | Firmar rápido | Romperlo | Reírte | Lo que firmas te obliga.
Antes de enviar un correo, ¿qué haces? | Releerlo y mirar a quién va | Cerrar los ojos | Mandarlo cinco veces | Borrar el asunto | Se evitan faltas y sustos.`);
const ASER6 = banco(`
Tu amiga llega siempre tarde y te molesta. ¿Qué frase es mejor? | Me siento mal cuando espero tanto. ¿Podemos arreglarlo? | Eres una tardona | No te hablo más | Me da igual, con mala cara | Dices cómo te sientes sin atacar.
¿Qué es ser asertivo? | Decir lo que piensas con respeto | Gritar más | Callarse siempre | Tener razón siempre | Ni atacar ni aguantar en silencio.
Alguien te interrumpe todo el rato. ¿Qué dices? | Déjame acabar, por favor, y luego hablas tú | ¡Cállate! | Nada, y me enfado | Me voy sin decir nada | Defiendes tu turno con educación.
Dos compañeros discuten por el ordenador. ¿Cuál es una buena solución? | Que se pongan turnos | Que lo use el más fuerte | Romperlo | Que no lo use nadie nunca | Los dos ganan algo.
¿Qué es escuchar con empatía? | Intentar entender cómo se siente la otra persona | Dar consejos sin parar | Mirar el móvil | Contar algo peor que te pasó | A veces basta con escuchar.
Has metido la pata. ¿Cuál es una buena disculpa? | Lo siento, no debí decirlo. ¿Cómo lo arreglo? | Perdón, pero la culpa es tuya | Bueno, ya está | No es para tanto | Reconoce el error y ofrece repararlo.
Te piden que hagas algo que no quieres. ¿Cómo dices que no? | No, gracias, no me apetece | Vale, aunque no quiera | Pregunta a otro, tonto | No contesto | Se puede decir que no sin dar mil excusas.
Tu amigo cruza los brazos y mira al suelo. ¿Qué te dice su cuerpo? | Que quizá está molesto o triste | Que tiene hambre | Que está contento | Nada | El cuerpo también habla: pregúntale.
¿Qué hace una persona mediadora? | Ayuda a que dos partes lleguen a un acuerdo | Decide quién gana | Castiga | Toma partido | Escucha a las dos y no juzga.
¿Qué es un malentendido? | Entender algo distinto de lo que se quiso decir | Una mentira | Un insulto | Un secreto | Se arregla preguntando.`);
const DISCR6 = banco(`
¿Qué frase incluye a todo el mundo? | El alumnado saldrá a las dos | Los niños valientes saldrán a las dos | Los listos saldrán a las dos | Los de aquí saldrán a las dos | Alumnado nombra a todas las personas.
«Corres como una niña», dicho para burlarse. ¿Qué hace esa frase? | Desprecia a las niñas | Alaba a las niñas | Da un dato | Nada | Usa «niña» como si fuera algo malo.
¿Cómo se dice con respeto? | Una persona con discapacidad | Un inválido | Un pobrecito | Un anormal | Primero es una persona.
«Trabaja como un chino.» ¿Por qué es mejor no decirlo? | Es un tópico sobre un grupo de personas | Es muy larga | Falta una tilde | Nadie la entiende | Los tópicos juzgan sin conocer.
Un titular dice «Detenido un extranjero por robar». ¿Qué dato sobra casi siempre? | Que es extranjero | Que robó | Que está detenido | Todos | Hace pensar mal de todo un grupo.
Un anuncio solo muestra a madres limpiando. ¿Qué transmite? | Que limpiar es cosa de mujeres | Que limpiar es divertido | Que hay que lavar | Nada | Las imágenes también discriminan.
Alguien se ríe del acento de una compañera. ¿Qué es? | Un prejuicio: ningún acento es mejor | Una corrección | Una ayuda | Un cumplido | Todas las formas de hablar valen lo mismo.
«Los de ese pueblo son todos unos vagos.» ¿Qué es? | Un estereotipo: juzga a todos por igual | Un dato | Una noticia | Un refrán amable | No se puede saber cómo es alguien por su pueblo.
«Los enfermeros y las médicas» y «las enfermeras y los médicos». ¿Qué enseñan juntas? | Que las dos profesiones son para todos | Que hay un error | Que son lo mismo | Que falta gente | El trabajo no depende de ser hombre o mujer.
Un apodo hace llorar a quien lo recibe. ¿Qué haces? | Dejar de usarlo y llamarle por su nombre | Usarlo en voz baja | Buscar otro peor | Decir que era broma | Si duele, no es una broma.`);
const CHAT6 = banco(`
En un grupo de clase alguien insulta a un compañero. ¿Qué ayuda más? | No seguir, apoyarle y avisar a un adulto | Poner una risa | Reenviarlo | Salir y callar | El silencio también hace daño.
¿QUÉ PARECE UN MENSAJE ESCRITO ASÍ? | Que gritas | Que susurras | Que eres mayor | Que tienes prisa | En internet las mayúsculas son gritos.
Escribes un comentario enfadado. ¿Qué haces antes de enviarlo? | Esperar y releerlo | Añadir insultos | Enviarlo a más gente | Firmar con otro nombre | Lo escrito se queda y se puede copiar.
Un mensaje sin emojis dice «Vale.» y te suena seco. ¿Qué haces? | Preguntar antes de pensar mal | Enfadarte | Bloquear | Contestar con un insulto | Por escrito no se oye el tono.
Una persona que no conoces quiere quedar contigo. ¿Qué haces? | No voy y se lo cuento a mi familia | Voy solo | Voy con un amigo sin avisar | Le doy mi dirección | Detrás de una foto puede haber cualquiera.
Te piden una foto tuya que no quieres mandar. ¿Qué haces? | Digo que no y se lo cuento a un adulto | La mando y pido que la borre | La mando tapada | Pido otra a cambio | Una foto enviada ya no la controlas.
¿Qué es una cadena de mensajes? | Un texto que pide reenviarlo a muchos | Un collar | Una red de tiendas | Un juego de letras | Casi siempre es mentira. Lo mejor es cortarla.
Copias un texto de una web para tu trabajo. ¿Qué falta? | Decir de quién es | Cambiar la letra | Hacerlo más largo | Nada | Copiar sin decirlo es plagio.
¿Qué tono usas en un mensaje a tu profesora? | Educado y con saludo | Con abreviaturas y emojis | Sin saludar | Con mayúsculas | Aunque sea por el móvil, es una situación formal.
¿Quién puede ver una historia pública en una red social? | Cualquiera, y puede hacer una captura | Solo tus amigos | Nadie pasado un día | Solo tú | Desaparece de tu perfil, no de otros móviles.`);
const NARRA6 = banco(`
«Abrí la puerta y me temblaban las manos.» ¿Quién cuenta la historia? | Un personaje que la vive | Alguien de fuera | El lector | Nadie | Primera persona: abrí, me temblaban.
«Clara no sabía que, en ese momento, Hugo pensaba en ella.» ¿Qué tipo de narrador es? | Uno que lo sabe todo | Uno que solo ve lo que pasa | Clara | Hugo | Conoce lo que piensan los dos: es omnisciente.
¿Cómo se llama el personaje que se opone al protagonista? | Antagonista | Narrador | Secundario | Autor | Como el lobo frente a Caperucita.
¿Qué parte de una historia presenta los personajes y el lugar? | El planteamiento | El nudo | El desenlace | El epílogo | Después llega el problema.
¿Qué es el nudo de una historia? | Cuando aparece y crece el problema | El final | El título | La presentación | Es la parte más larga.
Una novela empieza por el final y luego vuelve atrás. ¿Qué consigue? | Que quieras saber cómo se llegó ahí | Que no se entienda | Que sea más corta | Nada | Cambiar el orden crea intriga.
¿Cuál es el tema de una fábula en la que una tortuga gana a una liebre? | El valor de la constancia | Las carreras | Los animales del campo | La velocidad | El tema es la idea; el argumento, lo que pasa.
¿Qué diferencia hay entre autor y narrador? | El autor es real; el narrador, una voz del cuento | Ninguna | El narrador es real | El autor es un personaje | Un hombre puede escribir con la voz de una niña.
¿Qué libro es una novela? | Una historia inventada y larga en prosa | Un libro de poemas | Una obra para representar | Un diccionario | El cuento es más corto.
«Tenía los zapatos rotos y la cabeza llena de planes.» ¿Qué cuenta del personaje? | Que es pobre y soñador | Que es zapatero | Que está enfermo | Que es muy alto | Describe cómo vive y cómo piensa.
¿Qué tipo de novela tiene un detective y un crimen? | Policiaca | De ciencia ficción | Del oeste | Histórica | El lector busca pistas a la vez que el detective.
¿Qué novela imagina viajes en el tiempo y robots? | De ciencia ficción | Policiaca | Realista | Histórica | Julio Verne fue un pionero.`);
const VERSO6 = banco(`
¿Cuántas sílabas métricas tiene «Volverán las oscuras golondrinas»? | 11 | 10 | 12 | 8 | Vol-ve-rán-las-os-cu-ras-go-lon-dri-nas.
En «la hora azul», ¿por qué se unen vocales al contar sílabas? | Porque suenan juntas al leer: es una sinalefa | Porque son iguales | Porque hay una h | No se unen | La vocal final y la inicial se dicen de una vez.
Un verso acaba en palabra aguda. ¿Qué se hace al contar? | Se suma una sílaba | Se resta una | Se suman dos | Nada | Y si acaba en esdrújula, se resta una.
¿Qué rima hay entre «casa» y «rama»? | Asonante: solo las vocales | Consonante | Ninguna | Las dos | Se repiten a-a, pero no las consonantes.
¿Qué rima hay entre «canción» y «corazón»? | Consonante desde la vocal tónica | Asonante | Ninguna | Interna | Desde la ó todo es igual: -ón.
¿Cómo se llama un poema de catorce versos de once sílabas? | Soneto | Romance | Haiku | Pareado | Quevedo y Garcilaso escribieron muchos.
¿Cómo es un romance? | Versos de ocho sílabas con rima en los pares | Dos versos | Diecisiete sílabas | Sin rima | Se cantaban de pueblo en pueblo.
«Érase un hombre a una nariz pegado.» ¿Qué recurso es? | Hipérbole: una exageración | Comparación | Pregunta | Onomatopeya | Quevedo exagera el tamaño de la nariz.
«En el silencio solo se escuchaba un susurro de abejas que sonaba.» ¿Qué repite? | El sonido de la s: aliteración | La misma palabra | El nombre del poeta | Nada | Garcilaso imita el zumbido.
«Nuestras vidas son los ríos que van a dar en la mar.» ¿Qué recurso es? | Metáfora | Comparación con «como» | Onomatopeya | Pregunta | Dice que las vidas son ríos. Es de Jorge Manrique.
«Verde que te quiero verde.» ¿Quién lo escribió? | Federico García Lorca | Miguel de Cervantes | Lope de Vega | Gloria Fuertes | Está en el «Romancero gitano».
¿Qué es el verso libre? | El que no sigue una medida ni una rima fijas | El que no tiene autor | El que se canta | El más corto | Tiene ritmo, pero no reglas fijas.`);
const TEATRO6 = banco(`
En un texto de teatro pone «(Sale enfadado.)». ¿Qué es? | Una acotación | Un verso | El título | Un aparte del público | Dice a los actores qué hacer.
¿Cómo se divide una obra de teatro larga? | En actos y escenas | En estrofas | En capítulos | En recetas | Entre actos suele bajar el telón.
¿Qué es un monólogo? | Un personaje que habla solo | Dos que discuten | Un baile | Una canción de todos | Así sabemos lo que piensa.
¿Cómo se llama la obra de final feliz que hace reír? | Comedia | Tragedia | Drama histórico | Leyenda | La tragedia acaba mal.
¿Quién decide cómo se representa la obra? | La directora o el director | El público | El acomodador | El autor siempre | Elige movimientos, luces y ritmo.
¿Dónde se representaban las obras en el Siglo de Oro? | En corrales de comedias | En el cine | En estadios | En museos | Eran patios entre casas. En Almagro queda uno.
¿Qué es una adaptación? | Llevar una historia de un formato a otro | Copiar un libro | Una portada | Un error | Como una novela que se hace película.
¿En qué se diferencian un guion de cine y un cuento? | El guion dice qué se ve y qué se oye | En nada | El cuento lleva cámaras | El guion rima | Se escribe para rodarlo.
Lees un texto en voz alta para otros. ¿Qué haces? | Variar el tono y respetar las pausas | Leer muy deprisa | Leer todo igual | Taparte la cara | Así se nota la emoción.
Una pintora hace un cuadro tras leer un poema. ¿Qué muestra eso? | Que unas artes inspiran a otras | Que copia | Que el poema es malo | Nada | Libros, música, cine y pintura se cruzan.`);
const COMU6 = banco(`
Una radio emite un aviso a los conductores. ¿Quién es el emisor? | La radio | Los conductores | El aviso | La carretera | El emisor envía el mensaje.
¿Cuál es el canal en una llamada? | El teléfono | La persona que llama | Lo que se dice | La lengua | Es el medio por el que viaja el mensaje.
Hablas en español con alguien que solo sabe chino. ¿Qué falla? | El código | El canal | El emisor | El lugar | No comparten la misma lengua.
Hay obras y no oyes a tu amiga. ¿Qué es el ruido de las obras? | Una interferencia | El código | El mensaje | El receptor | Impide que llegue bien el mensaje.
¿Qué función tiene «¡Socorro!»? | Conseguir ayuda | Contar una historia | Dar una definición | Hacer poesía | Busca que alguien actúe.
Un semáforo en rojo comunica. ¿Con qué? | Con un código de colores | Con palabras | Con sonidos | No comunica | Es comunicación no verbal.
Hablas con tu abuela y luego en una entrevista. ¿Qué cambia? | El registro: más informal o más formal | La lengua | Nada | El alfabeto | Nos adaptamos a la situación.
Dices «estoy bien» llorando. ¿A qué se hace más caso? | A la cara y la voz | A las palabras | A nada | Al reloj | El lenguaje no verbal pesa mucho.
¿Qué une a un correo, una carta y un audio? | Emisor y receptor no están en el mismo sitio | Que no tienen mensaje | Que son orales | Que son secretos | El mensaje viaja y puede llegar más tarde.
¿Qué tono pones para contar un secreto en un cuento? | Bajo y lento | Fuerte y rápido | De robot | De deportes | La voz también cuenta la historia.`);
const MUNDO6 = banco(`
¿Cuántas lenguas se hablan en el mundo, más o menos? | Unas 7000 | Unas 20 | Unas 200 | Un millón | Muchas las hablan muy pocas personas.
¿Qué tiene de misterioso el euskera? | Nadie sabe de qué lengua viene | Que no se escribe | Que lo inventó un rey | Que solo se canta | Se hablaba ya antes de que llegaran los romanos.
¿Qué lenguas vienen del latín? | Italiano, francés, portugués y español | Inglés, alemán y ruso | Chino y japonés | Árabe y euskera | Se llaman lenguas románicas.
¿En qué comunidad se habla valenciano? | En la Comunidad Valenciana | En Galicia | En Navarra | En Asturias | Es el nombre que recibe allí la lengua que comparte con Cataluña y Baleares.
¿Qué es una persona bilingüe? | La que usa dos lenguas | La que habla alto | La que escribe con dos manos | La que lee mucho | En España hay millones.
¿Qué pasa cuando muere la última persona que habla una lengua? | Se pierde también una cultura | Nada | La aprende otro solo | Se inventa otra igual | Por eso se graban y se enseñan.
En Murcia se dice «zagal» y «pésoles». ¿Qué son? | Palabras propias de una zona | Faltas de ortografía | Palabras inglesas | Insultos | Zagal es chico y pésoles, guisantes.
En Argentina dicen «vos tenés». ¿Está mal? | No, es la forma propia de allí | Sí, muy mal | Solo si es por escrito | Sí, falta una tilde | El español tiene muchas variedades, todas válidas.
¿Cuántas personas hablan español en el mundo? | Más de 500 millones | 47 millones | Un millón | Cinco mil millones | La mayoría vive en América.
¿Es universal la lengua de signos? | No, cada país tiene la suya | Sí, es igual en todas partes | Solo hay una en Europa | No es una lengua | En España la ley reconoce dos: la española y la catalana.
¿Qué escritura usan las personas ciegas con los dedos? | El braille | La taquigrafía | El morse | La cursiva | Son puntos en relieve.`);
const CLASI6 = banco(`
¿Por qué ataca don Quijote unos molinos? | Cree que son gigantes | Quiere harina | Se lo manda Sancho | Son de un enemigo | Había leído tantos libros de caballerías que confundía la realidad.
¿Quién acompaña a don Quijote en un burro? | Sancho Panza | El Cid | Lázaro | Romeo | Su burro se llama Rucio y el caballo de don Quijote, Rocinante.
¿De qué trata «El lazarillo de Tormes»? | De un niño pobre que sirve a varios amos | De un rey | De un viaje a la Luna | De un dragón | Es una novela de autor desconocido.
¿Quién fue el Cid en el poema que lleva su nombre? | Un caballero castellano desterrado | Un pirata | Un rey romano | Un pintor | El poema cuenta cómo recupera su honor.
¿Quién escribió «Fuenteovejuna»? | Lope de Vega | Cervantes | Bécquer | Machado | Todo un pueblo se une contra quien abusa de él.
¿Quién escribió «Romeo y Julieta»? | William Shakespeare | Julio Verne | Homero | Lope de Vega | Fue un autor inglés de la época de Cervantes.
¿Quién escribió las «Rimas» y las «Leyendas»? | Gustavo Adolfo Bécquer | Rosalía de Castro | Antonio Machado | Quevedo | «Volverán las oscuras golondrinas» es suyo.
¿Qué poeta gallega escribió «Cantares gallegos»? | Rosalía de Castro | Gloria Fuertes | Carmen Conde | Santa Teresa | El 17 de mayo, día de esta obra, se celebran las letras gallegas.
¿Qué escritora de Cartagena fue la primera mujer elegida para la Real Academia Española? | Carmen Conde | Ana María Matute | Emilia Pardo Bazán | Rosalía de Castro | Entró en 1979.
¿Quién escribió «Veinte mil leguas de viaje submarino»? | Julio Verne | Mark Twain | Roald Dahl | Homero | El capitán Nemo viaja en el Nautilus.`);
export const LENGUA12 = [['entender lo que hay detrás', INFE6, 'inferir6', MIN], ['escuchar con atención', escuchar6, 'escuchar6', MIN], ['explicar un tema por escrito', EXPO6, 'exponer6', MIN], ['debatir y argumentar', ARGU6, 'debatir6', MIN], ['noticias falsas y fuentes', BULO6, 'bulos6', MIN], ['escritos formales', CARTA6, 'formal6', MIN], ['decir las cosas con respeto', ASER6, 'asertivo6', MIN], ['palabras que no discriminan', DISCR6, 'respeto6', MIN], ['escribir en chats y redes', CHAT6, 'chats6', MIN], ['quién cuenta la historia', NARRA6, 'narrador6', MIN], ['medir versos y recursos', VERSO6, 'versos6', MIN], ['teatro, cine y otras artes', TEATRO6, 'teatro6', MIN], ['las partes de la comunicación', COMU6, 'comunicacion6', MIN], ['las lenguas del mundo y de España', MUNDO6, 'lenguas6', MIN]];
export const LENGUA12B = [['grandes obras y autores', CLASI6, 'clasicos6', DES]];

// ---------- Ciencias de la Naturaleza ----------`);
const SISTE6 = banco(`
Corres para coger el bus. ¿Qué aparatos trabajan a la vez? | Todos los que dan oxígeno, energía y movimiento | Solo las piernas | Solo el digestivo | Ninguno | Pulmones, corazón, músculos y cerebro trabajan en equipo.
¿Cuáles son las tres funciones vitales? | Nutrición, relación y reproducción | Dormir, comer y jugar | Ver, oír y oler | Andar, saltar y nadar | Las tienen todos los seres vivos.
¿Qué aparatos participan en la nutrición? | Digestivo, respiratorio, circulatorio y excretor | Solo el digestivo | Solo el respiratorio | El locomotor y los sentidos | Nutrirse es más que comer: también es repartir y limpiar.
¿Qué hacen las células con el oxígeno y los nutrientes? | Sacan energía | Los guardan en el pelo | Los echan fuera | Nada | Así viven y trabajan. De paso producen dióxido de carbono.
¿Por qué late más deprisa el corazón al hacer ejercicio? | Los músculos necesitan más oxígeno | Tiene miedo | Hace frío | Para dormir mejor | La sangre lleva el oxígeno y el corazón la mueve.
¿Qué órdenes da el cuerpo sin que pienses? | Latir y hacer la digestión | Escribir | Saludar | Chutar un balón | Son movimientos involuntarios.
Tocas algo que quema y apartas la mano antes de notar el dolor. ¿Qué es? | Un acto reflejo | Una decisión | Un sueño | Una enfermedad | La médula responde antes de que el cerebro se entere.
¿Qué son las hormonas? | Mensajes químicos que viajan por la sangre | Huesos pequeños | Células de la piel | Vitaminas | Regulan el crecimiento, el sueño o la pubertad.
¿Qué pasa con las sustancias de desecho de la sangre? | Los riñones las sacan con la orina | Se quedan siempre | Se vuelven huesos | Van al cerebro | También se eliminan con el sudor y al respirar.
¿Qué une los músculos a los huesos? | Los tendones | Las venas | Los nervios | Las uñas | El de Aquiles está encima del talón.
¿Por qué un músculo suele trabajar con otro contrario? | Uno dobla y el otro estira | Para pesar más | Porque se aburre | Por si se rompe | Bíceps y tríceps mueven el codo.`);
const CELU6 = banco(`
¿Qué orden va de menor a mayor? | Célula, tejido, órgano, aparato | Órgano, célula, aparato, tejido | Tejido, célula, órgano, aparato | Aparato, órgano, tejido, célula | Muchas células iguales forman un tejido.
¿Qué es un tejido, en biología? | Un grupo de células que hacen el mismo trabajo | Una tela | Un hueso | Un animal | Como el tejido muscular o el nervioso.
¿Con qué aparato se ven las células? | Con el microscopio | Con el telescopio | Con una lupa de coser | Con gafas de sol | La mayoría son demasiado pequeñas para el ojo.
¿Qué parte de la célula guarda las instrucciones? | El núcleo | La membrana | El agua | La piel | Dentro está el ADN.
¿Qué hace la membrana de la célula? | La rodea y decide qué entra y qué sale | Da las órdenes | Produce luz | Nada | Es como una puerta con vigilante.
¿Qué tiene una célula vegetal que no tiene una animal? | Cloroplastos, para hacer la fotosíntesis | Núcleo | Membrana | Agua | Por eso las plantas son verdes.
¿Cuántas células tiene una bacteria? | Una | Mil | Ninguna | Dos | Es un ser unicelular.
¿Todas las células de tu cuerpo son iguales? | No, cada tipo tiene su forma y su trabajo | Sí, todas | Solo las de la sangre | Solo cambian de color | Una neurona es larga y un glóbulo rojo, redondo.
¿El corazón es una célula, un tejido o un órgano? | Un órgano | Una célula | Un tejido | Un aparato completo | Está hecho de varios tejidos.
¿Cómo se cura una herida? | Las células se dividen y hacen piel nueva | Se pega sola con agua | El hueso la tapa | No se cura | Por eso queda una costra y luego piel nueva.`);
const ADOL6 = banco(`
¿Qué diferencia hay entre pubertad y adolescencia? | La pubertad son los cambios del cuerpo; la adolescencia es toda la etapa | Ninguna | La adolescencia es de bebés | La pubertad dura toda la vida | También cambian la forma de pensar y las relaciones.
De repente necesitas estar más tiempo a solas. ¿Es normal? | Sí, y se puede pedir con cariño | No, es malo | Es una enfermedad | Solo si eres chico | La intimidad es una necesidad de esta etapa.
¿Qué es la menstruación? | Un sangrado mensual normal del cuerpo de las mujeres | Una herida | Una enfermedad | Un castigo | Empieza en la pubertad, entre los 9 y los 15 años casi siempre.
Una compañera mancha el pantalón por la regla. ¿Qué haces? | Ayudarla con discreción | Reírme | Contarlo | Hacer una foto | Le pasa a la mitad de la población.
A un chico le cambia la voz y le salen gallos. ¿Qué piensas? | Que está creciendo | Que canta mal | Que está enfermo | Que lo hace a propósito | La laringe crece y la voz se vuelve más grave.
Todos tus amigos han crecido y tú no. ¿Qué pasa? | Que cada cuerpo tiene su ritmo | Que ya no crecerás | Que comes mal seguro | Que eres menor de lo que crees | Puedes preguntar a tu médico y quedarte tranquilo.
En las redes todos parecen perfectos. ¿Qué hay que recordar? | Que las fotos se eligen y se retocan | Que son así siempre | Que tú eres peor | Que hay que copiarles | Compararse con fotos retocadas hace sentirse mal.
Pasas de la risa al enfado en un minuto. ¿Por qué? | Las hormonas y tantos cambios influyen | Porque eres malo | Porque tienes hambre siempre | Porque no sabes pensar | Pasará. Ayuda dormir bien y hablar de ello.
¿A quién puedes preguntar tus dudas sobre el cuerpo? | A tu familia, a una maestra o al centro de salud | A un desconocido en internet | A nadie | Solo a los de tu edad | Hay adultos que saben y quieren ayudar.
¿Qué higiene hace más falta en la pubertad? | Ducha diaria y desodorante | Ninguna | Solo perfume | Lavarse una vez al mes | Se suda más y el sudor huele distinto.`);
const RELAC6 = banco(`
Tu amigo se enfada si quedas con otros. ¿Qué es? | Una forma de controlar, no de querer | Una prueba de amistad | Algo bonito | Una broma | Una buena amistad te deja libertad.
Alguien quiere darte un beso y tú no quieres. ¿Qué haces? | Decir que no: tu cuerpo es tuyo | Aguantarme | Dejarle por educación | Salir corriendo sin decirlo nunca | Nadie puede obligarte, ni siquiera alguien de confianza.
Un adulto te pide guardar un secreto que te hace sentir mal. ¿Qué haces? | Contarlo a un adulto de confianza | Guardarlo | Hacer como si nada | Pensar que es culpa mía | Los secretos que duelen se cuentan. La culpa nunca es tuya.
¿Qué teléfono gratis ayuda a niños y adolescentes en peligro? | El 116 111 | El 123 | El 010 | El 900 000 | Atiende a cualquier hora y es confidencial.
¿Qué es el consentimiento? | Que las dos personas quieren de verdad | Que una insiste mucho | Que nadie dice nada | Que uno manda | Callarse no es decir que sí, y se puede cambiar de idea.
A un compañero le gusta otro chico. ¿Qué haces? | Respetarlo como a cualquiera | Contarlo a todos | Hacer bromas | Dejar de hablarle | Cada persona siente a su manera, y contarlo o no es cosa suya.
Dejan siempre solo a un compañero en el patio. ¿Qué es? | Una forma de acoso | Un juego | Mala suerte | Algo normal | Excluir a propósito también hace daño. Acércate y avisa.
¿Qué hacen los que miran un acoso y no dicen nada? | Ayudan al que acosa sin querer | Ayudan a la víctima | Nada importante | Lo paran | Avisar no es chivarse: es proteger.
Te enfadas con tu mejor amiga. ¿Qué cuida la amistad? | Hablarlo cuando estéis tranquilas | Contarlo por el grupo | No hablarle un mes | Buscar bandos | Los enfados se arreglan hablando.
¿Quién tiene que cuidar a un abuelo enfermo? | Toda la familia, repartiéndose | Solo las mujeres | Nadie | Solo los nietos | Cuidar es un trabajo importante y de todos.`);
const DIETA6 = banco(`
¿Qué alimentos dan sobre todo energía para mucho rato? | Pan, arroz, pasta y legumbres | Chucherías | Sal y vinagre | Lechuga | Son ricos en hidratos de carbono.
¿Para qué sirven las proteínas? | Para crecer y reparar el cuerpo | Para dar color | Para quitar la sed | Para dormir | Están en huevos, pescado, carne, legumbres y leche.
¿Qué comida es más sostenible? | La de temporada y de cerca | La que viene en avión | La que lleva más envases | La que se tira | Gasta menos transporte, plástico y energía.
¿En qué orden aparecen los ingredientes en una etiqueta? | De más a menos cantidad | Por orden alfabético | Por precio | Al azar | Si el azúcar va primero, es lo que más hay.
Unos cereales tienen 30 gramos de azúcar por cada 100. ¿Qué piensas? | Que casi un tercio es azúcar | Que no llevan | Que es poquísimo | Que son verdura | Para desayunar cada día, es demasiado.
¿Qué es un producto ultraprocesado? | Uno hecho en fábrica con muchos ingredientes añadidos | Fruta cortada | Pan casero | Agua mineral | Suelen llevar mucho azúcar, sal o grasas.
¿Qué quiere decir «consumir preferentemente antes de»? | Que después pierde calidad, pero no siempre es peligroso | Que después es veneno | Que hay que comerlo ese día | Nada | La «fecha de caducidad» sí hay que respetarla.
Haces la compra para la semana. ¿Qué haces primero? | Mirar qué hay y escribir una lista | Ir con hambre | Comprar lo primero que veo | Coger todo lo de oferta | Así se gasta y se tira menos.
¿Qué cena completa mejor un día con pasta a mediodía? | Ensalada, tortilla y fruta | Más pasta y pan | Pizza y refresco | Solo un helado | Faltaban verdura y proteína.
Una compañera es celíaca. ¿Qué no puede comer? | Pan de trigo | Arroz | Manzana | Pescado | El trigo lleva gluten. Una miga ya le hace daño.
Una influencer vende una dieta de solo zumos. ¿Qué haces? | No hacerla: un cuerpo que crece necesita de todo | Probarla | Pasarla a mis amigas | Hacerla los lunes | De alimentación saben los médicos y los nutricionistas.`);
const ADIC6 = banco(`
¿Qué es una adicción? | No poder dejar algo aunque te haga daño | Una afición | Un deporte | Un gusto pasajero | Puede ser a sustancias, al juego o a las pantallas.
¿Por qué enganchan tanto algunos videojuegos? | Están diseñados con premios y avisos para que vuelvas | Por casualidad | Porque son educativos | Porque son gratis de verdad | Saberlo te ayuda a poner límites.
¿Qué señal avisa de que usas demasiado el móvil? | Dejas de dormir, estudiar o ver a tus amigos | Lo usas para llamar | Lo apagas al cenar | Lo prestas | Si sustituye a lo importante, hay un problema.
¿Qué son las cajas de botín de algunos juegos? | Premios al azar por dinero, parecidos a una apuesta | Regalos seguros | Partidas gratis | Mapas | Pagas sin saber qué te toca.
¿Qué llevan casi todos los vapeadores, aunque huelan a fruta? | Sustancias que dañan y a menudo nicotina | Solo agua | Vitaminas | Zumo | No son un juguete: enganchan y dañan los pulmones.
¿Qué le hace el alcohol a un cerebro que aún crece? | Daña la memoria y el aprendizaje | Lo hace más listo | Nada | Lo refresca | Por eso está prohibido vender alcohol a menores.
«Si no pruebas, eres un cobarde.» ¿Qué contestas? | No quiero, y no necesito demostrar nada | Vale, solo una vez | Me voy llorando | Prueba tú y yo miro | Decir que no cuando insisten es de valientes.
¿Son drogas las que se venden de forma legal, como el tabaco? | Sí, también dañan y enganchan | No, porque son legales | Solo los domingos | Solo si son caras | Que se pueda vender no quiere decir que sea sano.
¿Qué son las bebidas energéticas? | Bebidas con mucha cafeína y azúcar, malas para tu edad | Zumos | Agua con sales | Medicinas | Pueden acelerar el corazón y quitar el sueño.
Un familiar tiene un problema con el alcohol. ¿De quién es la culpa? | No es tuya, y puedes pedir ayuda | Tuya | De tus notas | De tus hermanos | Es una enfermedad. Habla con un adulto de confianza.
¿Qué plan ayuda a desconectar? | Un rato al aire libre con amigos | Otra pantalla distinta | No dormir | Comer sin parar | La naturaleza y el deporte bajan el estrés.`);
const AUXI6 = banco(`
¿Qué significan las letras de la conducta PAS? | Proteger, avisar y socorrer | Pensar, andar y saltar | Pedir, agua y sal | Parar, abrir y salir | Siempre en ese orden.
Llamas al 112. ¿Qué dices primero? | Dónde estoy y qué ha pasado | Mi color favorito | Que vengan, y cuelgo | Mi nota de mates | No cuelgues hasta que te lo digan.
Una persona no responde pero respira. ¿Cómo se coloca? | De lado, en posición de seguridad | Sentada | De pie | Boca arriba con almohada | Así no se ahoga si vomita.
Una persona no responde ni respira. ¿Qué hay que hacer? | Avisar al 112 y empezar las compresiones en el pecho | Darle agua | Esperar | Echarle agua fría | El 112 te guía por teléfono.
Alguien se atraganta y tose fuerte. ¿Qué haces? | Animarle a seguir tosiendo | Darle agua | Meterle los dedos | Tumbarle | Mientras tose, pasa aire.
A alguien le sangra la nariz. ¿Qué se hace? | Cabeza un poco adelante y apretar la nariz | Cabeza hacia atrás | Tumbarse boca arriba | Sonarse fuerte | Hacia atrás, la sangre va a la garganta.
Una quemadura leve se pone roja. ¿Qué haces? | Agua fresca del grifo un buen rato | Pasta de dientes | Aceite | Hielo directamente | Lo demás empeora la piel.
Te has torcido el tobillo. ¿Qué ayuda? | Reposo, frío con un paño y tenerlo en alto | Correr | Agua muy caliente | Un masaje fuerte | El frío baja la hinchazón.
Sospechas que un amigo se ha roto un brazo. ¿Qué haces? | No moverlo y avisar | Estirarlo | Colocarlo en su sitio | Hacerle jugar | Mover un hueso roto hace más daño.
¿Qué es un desfibrilador? | Un aparato que ayuda a un corazón parado | Una radio | Un extintor | Un termómetro | Te habla y dice los pasos. Está en muchos sitios públicos.
Alguien está mareado al sol y muy rojo. ¿Qué haces? | Llevarle a la sombra, refrescarle y avisar | Taparle con mantas | Hacerle correr | Dejarle solo | Puede ser un golpe de calor, y es grave.`);
const SALUD6 = banco(`
¿Qué enfermedad se contagia? | La gripe | El asma | La diabetes | La miopía | La causa un virus que pasa de unos a otros.
¿Qué es la salud mental? | Sentirse bien con uno mismo y poder con el día a día | No tener fiebre | Ser listo | Estar siempre contento | Se cuida igual que el cuerpo.
Llevas semanas triste y sin ganas de nada. ¿Qué haces? | Contarlo y pedir ayuda | Esconderlo | Pensar que soy débil | Dormir todo el día | Los psicólogos ayudan, como los médicos.
¿Por qué no se toma un antibiótico para un resfriado? | El resfriado lo causa un virus y no le hace nada | Porque sabe mal | Porque es caro | Porque da sueño | Los antibióticos matan bacterias.
¿Qué es donar sangre? | Dar un poco de la tuya para quien la necesita | Venderla | Perderla | Pintarla | Se puede hacer desde los 18 años.
¿Qué es un trasplante? | Cambiar un órgano enfermo por uno sano de otra persona | Una vacuna | Un masaje | Una radiografía | España es uno de los países con más donantes.
¿Para qué sirve una radiografía? | Para ver los huesos por dentro | Para medir la fiebre | Para curar un resfriado | Para ver las emociones | Usa rayos X, que descubrió Röntgen.
¿Qué es una epidemia? | Una enfermedad que se extiende a mucha gente en poco tiempo | Un jarabe | Un hospital | Una herida | Si llega a muchos países, es una pandemia.
¿Por qué se ponen vacunas a casi todos los niños? | Para protegerse y proteger a los que no pueden vacunarse | Para crecer más | Para no estudiar | Para dormir | Si el virus no encuentra a quién contagiar, se para.
Llevas auriculares a todo volumen. ¿Qué puede pasar? | Que pierdas oído para siempre | Que oigas mejor | Que crezcan las orejas | Nada | Mejor no pasar de la mitad y descansar.`);
const GENES6 = banco(`
¿Qué es el ADN? | La molécula con las instrucciones de un ser vivo | Una vitamina | Un hueso | Una enfermedad | Tiene forma de escalera de caracol.
¿De quién hereda sus genes un bebé? | La mitad de cada progenitor | Solo de la madre | Solo del padre | De los vecinos | Por eso nos parecemos a los dos.
¿Quién hizo la foto que ayudó a descubrir la forma del ADN? | El equipo de Rosalind Franklin | Isaac Newton | Isabel la Católica | Leonardo da Vinci | Su trabajo tardó mucho en ser reconocido.
¿Con qué planta estudió Mendel la herencia? | Con guisantes | Con rosas | Con cactus | Con pinos | Cruzó miles y encontró reglas.
¿Quiénes tienen el mismo ADN? | Los gemelos idénticos | Todos los hermanos | Todos los primos | Los amigos | Vienen de un solo óvulo fecundado que se divide en dos.
¿Se hereda una cicatriz? | No, no está en los genes | Sí, siempre | Solo las grandes | Solo de la madre | Lo que te pasa en la vida no cambia así tus genes.
¿Qué idea explicó Charles Darwin? | Que las especies cambian a lo largo de muchísimo tiempo | Que la Tierra es plana | Que la luz pesa | Que no hay fósiles | Es la evolución por selección natural.
¿Qué oveja fue el primer mamífero clonado de una célula adulta? | Dolly | Molly | Nube | Lana | Nació en Escocia en 1996.
¿Para qué usa el ADN la policía científica? | Para saber de quién es un pelo o una gota de sangre | Para pesar | Para hacer fotos | Para conducir | Cada persona tiene el suyo.`);
export const NATURA11 = [['el cuerpo trabaja en equipo', SISTE6, 'sistemas6', MIN], ['células, tejidos y órganos', CELU6, 'celulas6', MIN], ['la adolescencia', ADOL6, 'adolescencia6', MIN], ['relaciones sanas', RELAC6, 'relaciones6', MIN], ['comer sano y sostenible', DIETA6, 'dieta6', MIN], ['prevenir adicciones', ADIC6, 'adicciones6', MIN], ['saber actuar en una emergencia', AUXI6, 'emergencias6', MIN]];
export const NATURA11B = [['enfermedades y salud mental', SALUD6, 'salud6', DES], ['genes, herencia y evolución', GENES6, 'genes6', EXT]];
const FUERZA6 = banco(`
¿Qué fuerza nos mantiene en el suelo? | La gravedad | El magnetismo | El viento | La electricidad | La Tierra atrae todo lo que tiene masa.
En la Luna pesas menos. ¿Qué pasa con tu masa? | Es la misma | Es mucho menor | Desaparece | Es el doble | La masa no cambia; el peso depende de la gravedad.
¿Por qué se para una pelota que rueda? | Por el rozamiento con el suelo y el aire | Porque se cansa | Porque pesa | Por el color | Sin rozamiento seguiría rodando.
¿Qué pasa si dos equipos tiran igual de una cuerda? | No se mueve: las fuerzas se compensan | Se rompe siempre | Gana el de la derecha | Vuela | La suma de las dos fuerzas es cero.
¿Por qué llevan aceite las bicicletas en la cadena? | Para que haya menos rozamiento | Para pesar más | Para brillar | Para sonar | Las piezas resbalan mejor.
¿Para qué sirve el dibujo de las zapatillas y de los neumáticos? | Para agarrarse mejor al suelo | Para adornar | Para pesar menos | Para hacer ruido | A veces interesa que haya rozamiento.
Estiras una goma y al soltarla vuelve a su forma. ¿Cómo es? | Elástica | Plástica | Líquida | Magnética | La plastilina, en cambio, se queda deformada.
¿Con qué se mide una fuerza? | Con un dinamómetro | Con un termómetro | Con un reloj | Con una probeta | Su unidad es el newton.
Lanzas una pluma y una bola en un sitio sin aire. ¿Cuál llega antes? | Las dos a la vez | La bola | La pluma | Ninguna cae | Lo que frena a la pluma es el aire.
Un astronauta empuja una nave en el espacio y sale hacia atrás. ¿Por qué? | A cada fuerza responde otra igual y contraria | Por el viento | Por el calor | Por la Luna | Es lo mismo que hace despegar un cohete.`);
const DENSO6 = banco(`
Un objeto tiene 200 gramos y ocupa 100 cm³. ¿Cuál es su densidad? | 2 gramos por cm³ | 200 gramos por cm³ | 0,5 gramos por cm³ | 300 gramos por cm³ | Se divide la masa entre el volumen.
El agua tiene densidad 1. ¿Qué hace un objeto de densidad 0,6? | Flota | Se hunde | Se disuelve | Explota | Es menos denso que el agua.
Echas miel, agua y aceite en un vaso. ¿Qué queda abajo? | La miel | El aceite | El agua | Se mezclan del todo | Es la más densa de las tres.
Un globo de aire caliente sube. ¿Por qué? | El aire caliente es menos denso que el frío | El fuego lo empuja | No pesa nada | Por la gravedad | El aire se expande al calentarse.
¿Cómo consigue un submarino hundirse? | Llena de agua sus depósitos | Quita el motor | Abre las puertas | Se encoge | Aumenta su densidad. Para subir, echa el agua.
¿Por qué flota el hielo en el agua? | El agua, al helarse, ocupa más y es menos densa | Porque está frío | Porque es transparente | Porque pesa cero | Por eso revienta una botella llena en el congelador.
Haces una bola de plastilina y se hunde. Con la misma haces un barquito y flota. ¿Qué ha cambiado? | El volumen que ocupa, con el aire de dentro | La masa | El color | El agua | El conjunto es menos denso.
¿Qué aparato mide la masa? | La balanza | La probeta | La regla | El cronómetro | La probeta mide el volumen de los líquidos.
¿Qué tiene más masa, un litro de agua o un litro de aceite? | El de agua | El de aceite | Son iguales | No tienen masa | El aceite es menos denso y por eso flota.
Un objeto de 50 gramos sube el agua de 200 a 250 ml. ¿Qué densidad tiene? | 1 gramo por ml | 5 gramos por ml | 0,2 gramos por ml | 50 gramos por ml | Ocupa 50 ml: 50 ÷ 50 = 1.`);
const CIRCU6 = banco(`
En un circuito en serie se funde una bombilla. ¿Qué pasa con las demás? | Se apagan | Brillan más | Siguen igual | Cambian de color | Hay un solo camino y se ha cortado.
En un circuito en paralelo se funde una bombilla. ¿Qué pasa con las demás? | Siguen encendidas | Se apagan | Explotan | Parpadean siempre | Cada una tiene su propio camino.
¿Cómo están conectadas las luces de una casa? | En paralelo | En serie | Sin cables | Con imanes | Así puedes apagar una sin apagar las otras.
Pones dos bombillas en serie con una pila. ¿Cómo lucen? | Menos que una sola | El doble | Igual que una | No lucen nunca | Se reparten la energía de la pila.
¿Qué es un cortocircuito? | La corriente pasa por un camino sin resistencia y se calienta mucho | Un circuito pequeño | Una pila gastada | Un enchufe | Puede provocar un incendio.
¿Qué hace el diferencial de tu casa? | Corta la luz si hay una fuga peligrosa | Da más luz | Mide el gasto | Enciende la tele | Salva vidas. Está en el cuadro de luces.
¿Qué convierte la electricidad en movimiento? | Un motor | Una bombilla | Un cable | Un interruptor | Lo llevan la lavadora, el ventilador o un robot.
¿Qué convierte el movimiento en electricidad? | Un generador | Un motor | Una pila | Un altavoz | Como la dinamo de una bici o la turbina de una central.
¿Con qué mejora un electroimán? | Con más vueltas de cable o más corriente | Con menos cable | Con agua | Con un color rojo | Así levanta más peso.
¿Por qué no se toca un enchufe con las manos mojadas? | El agua ayuda a que la corriente pase por ti | Se estropea la pared | Se gasta el agua | No pasa nada | Puede ser mortal.
¿Qué materiales dejan pasar bien la electricidad? | El cobre y otros metales | La madera y el plástico | El vidrio | La goma | Por eso los cables son de cobre por dentro.`);
const CENTRA6 = banco(`
¿Qué mueve casi todas las centrales eléctricas? | Una turbina unida a un generador | Una pila gigante | Un imán quieto | Un motor de gasolina en casa | Vapor, agua o viento hacen girar la turbina.
¿Qué central no usa turbina? | La solar de paneles | La hidráulica | La nuclear | La de gas | Los paneles convierten la luz directamente.
¿Cómo llega la luz de la central a tu casa? | Por torres, transformadores y cables | Por tuberías | Por satélite | En camiones | Viaja a mucho voltaje y se baja antes de llegar.
¿Qué problema tienen el sol y el viento para dar electricidad? | No siempre los hay cuando se necesitan | Se acaban pronto | Contaminan mucho | Son ilegales | Por eso hacen falta baterías y otras fuentes.
¿Qué energía usa el uranio? | La nuclear | La solar | La eólica | La química de una pila | No emite CO₂, pero deja residuos peligrosos muchos años.
¿Qué central aprovecha el calor de dentro de la Tierra? | La geotérmica | La eólica | La hidráulica | La solar | En Islandia se usa mucho.
¿Qué quiere decir que la energía se transforma? | Que cambia de forma, pero no desaparece | Que se gasta y no existe | Que se crea de la nada | Que se congela | De eléctrica a luz y a calor, por ejemplo.
¿Por qué son mejores las bombillas LED? | Casi no pierden energía en calor | Son más grandes | Dan calor | Funcionan con agua | Gastan mucho menos para la misma luz.
¿Qué significa la letra A en la etiqueta de una nevera? | Que gasta poca energía | Que es azul | Que es alta | Que es antigua | La escala va de la A, la mejor, a la G.
¿Qué país o región aprovecha mejor la energía solar? | Uno con muchas horas de sol, como Murcia | Uno siempre nublado | Uno con mucha nieve en invierno | Ninguno | La Región tiene más de 300 días de sol al año.
¿Qué aparato gasta más al usarlo una hora? | La estufa eléctrica | La radio | Una bombilla LED | El cargador del móvil | Los que dan calor son los que más gastan.`);
const METODO6 = banco(`
Quieres saber si la música ayuda a crecer a las plantas. ¿Qué cambias? | Solo la música | La música y el agua | Todo | Nada | Si cambias dos cosas, no sabes cuál ha influido.
En ese experimento, ¿para qué dejas unas plantas sin música? | Para comparar: es el grupo de control | Por olvido | Para que descansen | Para gastar menos | Sin comparación no se puede concluir nada.
¿Qué es una hipótesis? | Una respuesta posible que se pone a prueba | Una verdad segura | Un aparato | El final del trabajo | Puede salir falsa, y también se aprende.
Mides y un dato sale rarísimo. ¿Qué haces? | Repetir la medida y apuntarlo | Borrarlo en secreto | Inventar otro | Dejar el experimento | Ocultar datos es hacer trampa.
¿Por qué usas 20 semillas y no una? | Una sola puede fallar por casualidad | Porque son baratas | Para comer | Por el color | Con más datos, la conclusión es más segura.
Los científicos publican cómo lo han hecho. ¿Para qué? | Para que otros lo repitan y lo comprueben | Para presumir | Para ganar un juego | Para que nadie lo sepa | La ciencia avanza comprobando.
¿Con qué gráfico enseñas cómo crece una planta día a día? | Con uno de líneas | Con uno de sectores | Con un mapa | Con una foto borrosa | La línea muestra el cambio en el tiempo.
¿Qué frase es una conclusión? | Las plantas con luz han crecido 4 cm más | Voy a medir las plantas | ¿Crecerán más con luz? | Necesito una regla | Responde a la pregunta con los datos.
Ves que se venden más helados cuando hay más quemaduras de sol. ¿El helado quema? | No, las dos cosas pasan cuando hace calor | Sí | Solo el de fresa | Solo a veces | Que dos cosas vayan juntas no quiere decir que una cause la otra.
¿Qué diferencia hay entre observar y opinar? | Observar es decir lo que se ve o se mide | Ninguna | Opinar es medir | Observar es adivinar | «La hoja mide 5 cm» es una observación.`);
const ROBOT6 = banco(`
¿Para qué sirve un sensor en un robot? | Para notar lo que hay alrededor | Para moverse | Para pesar menos | Para hablar | De luz, de distancia, de temperatura…
¿Qué parte de un robot hace que se mueva? | El motor | El sensor | La pantalla | El cable | El programa decide y el motor actúa.
Una puerta se abre sola cuando te acercas. ¿Qué lleva? | Un sensor de movimiento | Una persona escondida | Un imán | Una cuerda | Detecta, decide y abre.
Un robot debe parar a 10 cm de la pared. ¿Qué orden usas? | Si la distancia es menor que 10, para | Repite 10 veces: avanza | Para siempre | Enciende la luz | Es una condición con un dato del sensor.
Tu robot tiene que cruzar un laberinto. ¿Por dónde empiezas a programar? | Por partes: avanzar, detectar pared, girar | Por el color | Todo de golpe | Por el nombre | Partir un problema grande lo hace fácil.
Un riego automático riega si la tierra está seca. ¿Qué dato necesita? | La humedad de la tierra | El color de la maceta | La hora del recreo | El nombre de la planta | Un sensor mide y el programa decide.
¿Para qué puede usar un hospital una impresora 3D? | Para fabricar una prótesis a medida | Para curar la gripe | Para imprimir sangre de verdad | Para hacer radiografías | La pieza se hace capa a capa con las medidas del paciente.
¿Qué es un simulador? | Un programa que imita algo real para practicar | Un robot de verdad | Un juguete roto | Una película | Los pilotos entrenan así sin peligro.
Tu robot gira cuando debería avanzar. ¿Qué haces? | Probar el programa por partes | Comprar otro | Cambiar todo a la vez | Pintarlo | Cambiando una cosa cada vez se encuentra el fallo.
En dos partes de tu programa repites los mismos pasos. ¿Qué puedes hacer? | Crear una función con nombre y usarla | Borrarlos | Copiarlos más veces | Nada | Se escribe una vez y se llama cuando hace falta.
¿Qué puede hacer un robot mejor que una persona? | Repetir lo mismo miles de veces sin cansarse | Consolar a un amigo | Inventar un chiste nuevo | Decidir lo que es justo | Cada uno es bueno en cosas distintas.`);
const PROTO6 = banco(`
¿Para qué se hace un prototipo antes de fabricar? | Para probarlo y corregir fallos | Para venderlo ya | Para guardarlo en un cajón | Para gastar material | Sale más barato equivocarse en pequeño.
Vas a diseñar una mochila. ¿Por dónde empiezas? | Por preguntar qué necesita quien la usará | Por el color | Por venderla | Por coserla | Un buen diseño resuelve un problema real.
Tu puente de palillos se rompe con 2 kilos. ¿Qué haces? | Ver por dónde se rompió y reforzarlo | Tirarlo y rendirme | Decir que no pesaba | Culpar al compañero | El fallo enseña qué mejorar.
¿Qué forma aguanta mejor en una estructura? | El triángulo | El cuadrado sin refuerzos | El círculo de papel | La línea suelta | No se deforma: lo llevan grúas y puentes.
¿Qué son los requisitos de un proyecto? | Lo que tiene que cumplir | Los errores | Los compañeros | Las fotos | «Que aguante 1 kilo y cueste menos de 5 €».
¿Cómo eliges entre tres ideas? | Las comparas con los requisitos | Al azar siempre | La del más fuerte | La más larga | Se ve cuál los cumple mejor.
¿Qué material eliges para el mango de una sartén? | Uno que no conduzca bien el calor | Cobre | Aluminio fino | Papel | Madera o plástico resistente.
¿Qué es una patente? | Un documento que protege un invento | Un motor | Un error | Un plano roto | Durante un tiempo, solo puede usarlo quien lo inventó o a quien deje.
¿Qué es diseñar pensando en todos? | Que lo pueda usar también quien tiene una discapacidad | Que sea muy grande | Que sea gratis | Que sea azul | Una rampa sirve a sillas de ruedas y carritos.
Presentas tu invento. ¿Qué cuentas? | Qué problema resuelve y cómo lo has mejorado | Solo el precio | Que los demás son peores | Nada | Se explica el proceso, también los fallos.
¿Qué quiere decir diseñar algo para que dure y se repare? | Que piezas gastadas se puedan cambiar | Que se tire pronto | Que no se abra nunca | Que pese mucho | Genera menos basura.`);
const DATOS6 = banco(`
Buscas «jaguar» y salen coches. ¿Cómo encuentras el animal? | Busco «jaguar animal» | Busco otra vez lo mismo | Apago | Escribo en mayúsculas | Más palabras clave afinan la búsqueda.
¿Para qué se ponen comillas en un buscador? | Para buscar la frase exacta | Para gritar | Para traducir | Para nada | «el perro del hortelano» sale tal cual.
¿Qué web es más fiable para un trabajo sobre volcanes? | La del Instituto Geográfico Nacional | Un foro anónimo | Una tienda de camisetas | Un vídeo de bromas | La firma un organismo que los estudia.
¿Qué es una licencia Creative Commons? | Un permiso del autor para usar su obra con condiciones | Un carné de conducir | Una multa | Un virus | Suele pedir que digas quién es el autor.
¿Qué es plagiar? | Presentar como tuyo lo que hizo otro | Citar | Resumir | Traducir una palabra | Se evita diciendo la fuente.
¿Cómo guardas datos de temperatura de un mes? | En una hoja de cálculo | En una servilleta | De memoria | En una foto de cada nube | Permite ordenar, calcular medias y hacer gráficos.
¿Qué es hacer una copia de seguridad? | Guardar los archivos también en otro sitio | Cerrar con llave | Imprimir una foto | Borrar lo viejo | Si se rompe el ordenador, no pierdes el trabajo.
¿Qué es «la nube»? | Ordenadores conectados a internet que guardan archivos | Vapor de agua | Un satélite | Un programa de dibujo | Tus archivos están en máquinas de una empresa.
Trabajáis cinco en el mismo documento a la vez. ¿Qué ayuda? | Repartirse partes y escribir comentarios | Borrar lo de los demás | Escribir todos encima | Que lo haga uno | Colaborar en digital también necesita orden.
Varias personas cambian el mismo trabajo. ¿Qué evita líos? | Un documento compartido con historial de cambios | Diez copias sin nombre | Mandarlo por carta | Borrar lo de los demás | Se ve quién cambió qué y se puede volver atrás.`);
const STEM6 = banco(`
¿Qué hace una ingeniera de caminos? | Diseñar puentes, carreteras y presas | Curar animales | Escribir novelas | Pintar cuadros | Aplica ciencia y matemáticas para construir.
¿Qué hace un biólogo marino? | Estudiar los seres vivos del mar | Arreglar barcos | Vender pescado | Enseñar a nadar | En el Mar Menor trabajan muchos.
¿Quién fue Ada Lovelace? | La autora del primer programa para una máquina | Una astronauta | Una pintora | Una reina | Lo escribió en el siglo XIX, antes de que hubiera ordenadores.
¿Quién fue Margarita Salas? | Una bioquímica española que estudió el ADN | Una cantante | Una exploradora | Una deportista | Su descubrimiento ayuda a analizar muestras muy pequeñas de ADN.
¿Qué movía el submarino de Isaac Peral bajo el agua? | Motores eléctricos con baterías | Remos | Velas | Vapor | Se botó en 1888 y hoy se ve en Cartagena.
¿Por qué se habla de animar a las chicas a estudiar ingeniería? | Porque hay pocas, y no por falta de capacidad | Porque es obligatorio | Porque a ellos no les gusta | Porque es más fácil | Los estereotipos alejan a muchas de esas profesiones.
¿Qué une a una médica, un informático y una arquitecta? | Usan ciencia, tecnología y matemáticas | Llevan bata | Trabajan de noche | Nada | Cada uno resuelve problemas distintos.
¿Qué avance salvó más vidas? | Las vacunas y el agua potable | El videojuego | La cremallera | El mando a distancia | Antes morían muchísimos niños por infecciones.
¿Cómo cambió la imprenta la sociedad? | Los libros y las ideas llegaron a más gente | Acabó con los libros | Hizo la escritura más lenta | No cambió nada | Copiar a mano era lento y carísimo.
¿Qué hace una especialista en datos? | Busca patrones en mucha información | Arregla cables | Reparte cartas | Cocina | Ayuda a predecir el tiempo o el tráfico.
¿Puede traer problemas un invento útil? | Sí, el plástico es útil y también contamina | No, nunca | Solo los antiguos | Solo los caros | Hay que pensar en las consecuencias.`);
const VUELO6 = banco(`
¿Qué cuatro fuerzas actúan en un avión? | Peso, sustentación, empuje y resistencia | Calor, luz, sonido y peso | Norte, sur, este y oeste | Frío, viento, lluvia y sol | Para subir, la sustentación gana al peso.
¿Qué da empuje a un avión? | Los motores | Las ruedas | Las ventanillas | Los asientos | Lo mueven hacia delante, y el aire pasa por las alas.
¿Por qué vuela un helicóptero sin correr por una pista? | Sus palas giran y empujan el aire hacia abajo | Pesa muy poco | Lleva globos | Lleva muelles | Las palas son alas que dan vueltas.
¿Por qué planea lejos un avión de papel con alas anchas? | El aire lo sostiene más | Pesa más | Tiene motor | Es más bonito | Más ala, más sustentación.
¿Qué usa un paracaídas para frenar? | La resistencia del aire | Un motor | La gravedad | Un imán | Cuanta más superficie, más despacio cae.
¿Por qué los aviones y los delfines tienen forma alargada? | Para que el aire o el agua les frene menos | Para verse bien | Para pesar más | Para dormir | Es una forma aerodinámica o hidrodinámica.
¿Cómo avanza un cohete en el espacio, donde no hay aire? | Expulsa gases hacia atrás y sale hacia delante | Mueve las alas | Lo empuja el viento | Rueda | Acción y reacción.
¿Qué hace subir a un dron? | Que sus hélices giran más deprisa | Que se encoge | Que se calienta | Que lo llaman | Y si unas giran más que otras, se inclina y avanza.
¿Quién inventó el autogiro, un antepasado del helicóptero? | El murciano Juan de la Cierva | Los hermanos Wright | Leonardo da Vinci | Isaac Peral | Voló por primera vez en 1923.`);
const IA6 = banco(`
¿Qué es la inteligencia artificial? | Programas que aprenden de muchos ejemplos | Un robot con cerebro humano | Una persona muy lista | Una marca de móviles | Traduce, recomienda o reconoce caras.
¿Puede equivocarse un asistente de inteligencia artificial? | Sí, y puede decirlo muy seguro | No, nunca | Solo en verano | Solo en mates | Hay que comprobar lo que dice.
¿Por qué falla más una cámara con caras que casi no vio al aprender? | Porque sus ejemplos no eran variados | Porque es vieja | Porque no ve de noche | Porque está triste | Se llama sesgo: aprende también lo que falta.
Pides a una inteligencia artificial que te haga los deberes. ¿Qué pierdes? | Aprender | Tiempo | Nada | La conexión | Es mejor pedirle que te explique o te pregunte.
¿Qué no debes contarle a un chat? | Tus datos personales y contraseñas | Una duda de historia | Un chiste | El nombre de un río | No sabes dónde se guarda lo que escribes.
¿Siente emociones un chat que dice «estoy contento»? | No, imita cómo hablamos | Sí, muchas | Solo alegría | Solo por la noche | Escribe palabras probables, no siente.
¿Quién es responsable de lo que hace un programa? | Las personas que lo crean y lo usan | El programa | Nadie | El ordenador | Las máquinas no deciden lo que es justo.
¿Por qué una app de vídeos te enseña cosas parecidas a las que ves? | Usa lo que miras para que sigas mirando | Por casualidad | Te lee la mente | Solo hay esos vídeos | Se llama algoritmo de recomendación.
¿En qué ayuda ya la inteligencia artificial a los médicos? | A encontrar manchas raras en radiografías | A abrazar a los pacientes | A dormir | A nada | La médica revisa y decide.`);
const HITO6 = banco(`
¿Qué descubrió Alexander Fleming por casualidad? | La penicilina | La gravedad | El fuego | La rueda | Un moho mató las bacterias de un plato olvidado.
¿Quién ordenó los elementos en una tabla? | Mendeléiev | Mozart | Colón | Cervantes | Dejó huecos para los que aún no se conocían.
¿Quién dijo que la Tierra gira alrededor del Sol, y no al revés? | Copérnico | Ptolomeo | Julio César | Carlomagno | Galileo lo apoyó con su telescopio y lo juzgaron.
¿Qué explicó Isaac Newton? | La gravedad | La penicilina | El ADN | Internet | La misma fuerza hace caer la manzana y sujeta la Luna.
¿Por qué ganó Santiago Ramón y Cajal el Premio Nobel? | Por estudiar las neuronas | Por un submarino | Por una novela | Por el avión | Las dibujaba a mano mirando por el microscopio.
¿Qué científica descubrió el radio y el polonio? | Marie Curie | Ada Lovelace | Hipatia | Rosalind Franklin | Ganó dos premios Nobel.
¿Quién llegó primero a la Luna? | Neil Armstrong | Yuri Gagarin | Laika | Valentina Tereshkova | Fue en 1969. Gagarin fue el primero en el espacio.
¿Quién creó la web, para compartir información entre científicos? | Tim Berners-Lee | Thomas Edison | Alan Turing | Los romanos | Fue en 1989, en Suiza.
¿Quién ayudó a descifrar mensajes secretos con máquinas en la Segunda Guerra Mundial? | Alan Turing | Isaac Newton | Leonardo da Vinci | Galileo | Es uno de los padres de la informática.
¿Qué hizo Hedy Lamarr, además de ser actriz? | Inventar un sistema de comunicación que inspiró el wifi | Pilotar cohetes | Descubrir América | Curar la gripe | Lo patentó en 1942.`);
export const NATURA12 = [['fuerzas y rozamiento', FUERZA6, 'fuerzas6', MIN], ['densidad y flotación', DENSO6, 'densidad6', MIN], ['circuitos en serie y en paralelo', CIRCU6, 'circuitos6', MIN], ['de la central a tu casa', CENTRA6, 'centrales6', MIN], ['experimentos bien hechos', METODO6, 'metodo6', MIN], ['robots, sensores y motores', ROBOT6, 'robots6', MIN], ['diseñar un prototipo', PROTO6, 'prototipo6', MIN], ['buscar, guardar y compartir datos', DATOS6, 'datosDigitales6', MIN], ['profesiones de ciencia y sociedad', STEM6, 'profesiones6', MIN]];
export const NATURA12B = [['volar: aviones, drones y cohetes', VUELO6, 'volar6', DES], ['inteligencia artificial', IA6, 'ia6', DES], ['grandes científicos', HITO6, 'cientificos6', EXT]];

// ---------- Ciencias Sociales ----------`);
const MODER6 = banco(`
¿Qué hecho suele marcar el comienzo de la Edad Moderna? | La llegada de Colón a América, en 1492 | La caída de Roma | La Revolución Francesa | El fin de la Guerra Civil | Otros usan la toma de Constantinopla, en 1453.
¿Quién fue Carlos I de España? | Un rey que heredó tierras en media Europa y América | Un pintor | Un pirata | Un explorador | También fue emperador, con el nombre de Carlos V.
¿Por qué se decía que en el imperio de Felipe II «no se ponía el sol»? | Tenía tierras por todo el mundo | Hacía siempre calor | Vivía en el polo | Tenía muchas lámparas | Siempre era de día en alguna.
¿Qué mandó construir Felipe II cerca de Madrid? | El monasterio de El Escorial | La Alhambra | El teatro romano | La Sagrada Familia | Era palacio, monasterio, biblioteca y tumba de reyes.
¿Qué eran los Tercios? | Soldados de infantería del rey de España | Impuestos | Barcos de pesca | Tres hermanos | Lucharon por toda Europa.
¿Qué pasó con los moriscos en 1609? | Fueron expulsados de España | Gobernaron | Descubrieron América | Fundaron Madrid | Eran descendientes de musulmanes. Muchos vivían en el valle de Ricote.
¿Qué era la Inquisición? | Un tribunal que perseguía a quien pensaba distinto en religión | Una escuela | Un hospital | Un mercado | Causó mucho miedo y sufrimiento.
¿Qué cambió con el Renacimiento? | Se volvió a mirar el arte y las ideas de Grecia y Roma | Se dejó de pintar | Se inventó la escritura | Empezó la Prehistoria | El ser humano pasó a ser el centro.
¿Qué era una monarquía absoluta? | Un gobierno con todo el poder en el rey | Un gobierno elegido por votos | Un reino sin rey | Un tipo de barco | Hacía las leyes, gobernaba y juzgaba.
Tras la Guerra de Sucesión, ¿qué familia de reyes llegó a España? | Los Borbones | Los Austrias | Los visigodos | Los romanos | Con Felipe V, a principios del siglo XVIII.
¿Qué defendían los ilustrados del siglo XVIII? | La razón, la ciencia y la educación | La magia | La guerra | La ignorancia | Carlos III y el murciano Floridablanca llevaron a cabo reformas.
¿Quién fue el conde de Floridablanca? | Un político murciano, ministro de Carlos III | Un rey | Un pintor flamenco | Un capitán pirata | Tiene un jardín con su nombre en Murcia.`);
const AMERI6 = banco(`
¿Qué pueblos vivían en América antes de 1492? | Mayas, aztecas, incas y muchos más | Nadie | Romanos y griegos | Vikingos en todas partes | Tenían ciudades, calendarios y lenguas propias.
¿Quién conquistó el imperio azteca? | Hernán Cortés, con ayuda de pueblos enemigos de los aztecas | Francisco Pizarro solo | Cristóbal Colón | Magallanes | Fue entre 1519 y 1521, en el actual México.
¿Qué imperio conquistó Pizarro? | El inca, en Perú | El romano | El chino | El azteca | Su capital era Cuzco.
¿Qué mató a más indígenas tras la llegada de los europeos? | Las enfermedades que llevaron de Europa | El frío | Los volcanes | Los jaguares | No tenían defensas contra la viruela o el sarampión.
¿Quién fue la Malinche? | Una indígena que hizo de traductora de Cortés | Una reina de España | Una ciudad | Una nave | Hablaba náhuatl y maya, y aprendió castellano.
¿Quién protestó por el maltrato a los indígenas? | Bartolomé de las Casas | Felipe V | Velázquez | Napoleón | Era un fraile que escribió al rey para defenderlos.
¿Qué fue el comercio de esclavos? | Se secuestraba a personas en África para venderlas en América | Un mercado de telas | Un viaje de turismo | Una fiesta | Fue uno de los mayores crímenes de la historia.
¿Qué llevaron los españoles a América? | El caballo, el trigo y la vaca | La patata y el maíz | El cacao | El tomate | De allí vinieron la patata, el maíz, el tomate y el cacao.
¿Cómo llegaba la plata de América a España? | En barcos, en grandes flotas | En tren | En avión | A caballo | Los piratas las atacaban para robarla.
¿Qué demostró el viaje de Magallanes y Elcano? | Que se puede dar la vuelta a la Tierra navegando | Que la Tierra es plana | Que no hay islas | Que América no existe | Tardaron tres años y volvieron 18 de unos 240.
¿Por qué se habla español en gran parte de América? | Porque fue parte del imperio español durante siglos | Por casualidad | Porque está cerca | Por las películas | Convive con lenguas como el quechua o el guaraní.
Una fuente dice «descubrimiento» y otra «invasión». ¿Por qué? | Cuentan lo mismo desde puntos de vista distintos | Una es de otro planeta | Una no sabe leer | Hablan de otra cosa | En historia hay que escuchar a todos los que lo vivieron.`);
const ORO6 = banco(`
¿Qué siglos llamamos Siglo de Oro? | Parte del XVI y del XVII | El I y el II | El XX | El XIX y el XX | Fue una época enorme para las letras y el arte.
¿Quién pintó «La rendición de Breda», llamada «Las lanzas»? | Velázquez | Goya | Picasso | Dalí | También pintó a la familia de Felipe IV.
¿Qué escultor murciano hizo imágenes que aún salen en Semana Santa? | Francisco Salzillo | Miguel Ángel | Gaudí | El Greco | Su museo está en Murcia. Es del siglo XVIII.
¿Quién pintó «El entierro del conde de Orgaz», con figuras muy alargadas? | El Greco | Goya | Sorolla | Murillo | Vivió en Toledo y había nacido en Creta.
¿Cómo es el arte barroco? | Con movimiento, contraste y mucha decoración | Muy sencillo y vacío | De piedra sin tallar | Solo de colores planos | La fachada de la catedral de Murcia es barroca.
¿Qué artista del Renacimiento pintó la Gioconda y diseñó máquinas? | Leonardo da Vinci | Velázquez | Colón | Magallanes | Fue pintor, ingeniero y científico.
¿Quién esculpió el David y pintó la Capilla Sixtina? | Miguel Ángel | Salzillo | Rembrandt | El Greco | Trabajó años subido a un andamio.
¿Qué pintora del Barroco triunfó en Italia cuando a las mujeres casi no se les dejaba pintar? | Artemisia Gentileschi | Frida Kahlo | Marie Curie | Rosalía de Castro | Pintó mujeres fuertes y valientes.
¿Quién fue Sofonisba Anguissola? | Una pintora en la corte de Felipe II | Una reina goda | Una escritora de Lorca | Una actriz de cine | Algunos de sus cuadros se atribuyeron a hombres.
¿Quién encargaba casi todo el arte en esa época? | La Iglesia, los reyes y los nobles | Los niños | Los turistas | Las empresas de internet | Por eso hay tantos temas religiosos y retratos.
A la vez que se escribía «Don Quijote», ¿cómo vivía mucha gente? | Con hambre, impuestos y epidemias | Con coches | Con mucho lujo | Con internet | Fue un siglo de oro para el arte, no para los pobres.`);
const LIBER6 = banco(`
¿Qué hecho abre la Edad Contemporánea? | La Revolución Francesa, en 1789 | El viaje de Colón | La caída de Roma | La llegada a la Luna | El pueblo se levantó contra el rey absoluto.
¿Qué pedía la Revolución Francesa? | Libertad, igualdad y fraternidad | Más reyes | Más impuestos al pueblo | Volver a Roma | Sigue siendo el lema de Francia.
¿Qué pasó el 2 de mayo de 1808 en Madrid? | El pueblo se levantó contra las tropas de Napoleón | Se firmó la paz | Llegó el tren | Ganó Napoleón las elecciones | Goya lo pintó en dos cuadros.
¿Qué decía la Constitución de 1812? | Que la nación, y no solo el rey, tenía el poder | Que mandaba Napoleón | Que no había leyes | Que las mujeres votaban | Fue la primera Constitución española.
¿Qué pasó con casi toda la América española hacia 1825? | Se había independizado | La compró Francia | Se hundió | Pasó a Roma | Simón Bolívar y San Martín dirigieron la lucha.
¿Qué fue la Revolución Industrial? | El paso de hacer las cosas a mano a hacerlas con máquinas | Una guerra de reyes | Un baile | Una huelga de barcos | Empezó en Inglaterra en el siglo XVIII.
¿Cómo trabajaban muchos niños en las primeras fábricas y minas? | Muchas horas, con peligro y poco sueldo | Jugando | Solo en verano | Dos horas con descanso | Por eso se hicieron leyes para prohibirlo.
¿Qué son los sindicatos? | Asociaciones de trabajadores para defender sus derechos | Empresas | Partidos de fútbol | Bancos | Consiguieron, con otros, la jornada de ocho horas.
¿Qué ciudad murciana se declaró cantón independiente en 1873? | Cartagena | Yecla | Caravaca | Mula | Resistió medio año durante la Primera República.
¿Qué perdió España en 1898? | Cuba, Puerto Rico y Filipinas | Canarias | Galicia | Ceuta | Fueron sus últimas grandes colonias.
¿Qué minas dieron trabajo a miles de personas en el siglo XIX en la Región? | Las de La Unión y Cartagena | Las de carbón de Jumilla | Las de oro de Lorca | Las de sal de Moratalla | De allí nació el Cante de las Minas.`);
const SIGLO20 = banco(`
¿Qué cambió en España el 14 de abril de 1931? | Empezó la Segunda República | Empezó la Guerra Civil | Murió Franco | Entró en la Unión Europea | El rey Alfonso XIII se marchó.
¿Qué hizo la Segunda República en educación? | Abrir miles de escuelas | Cerrar todas | Prohibir los libros | Dejar solo las de niños | Faltaban maestros y escuelas en muchos pueblos.
¿Cómo empezó la Guerra Civil? | Con un golpe militar contra el Gobierno, en julio de 1936 | Con unas elecciones | Con un terremoto | Con la llegada de Napoleón | El golpe fracasó en parte del país y empezó la guerra.
¿Cómo terminó la Guerra Civil? | Ganaron los sublevados y empezó una dictadura | Ganó la República | Con un empate | Con unas elecciones libres | Terminó el 1 de abril de 1939.
¿Quién gobernó España como dictador hasta 1975? | Francisco Franco | Adolfo Suárez | Manuel Azaña | Alfonso XII | Nadie podía votarle ni criticarle con libertad.
¿Qué no se podía hacer en la dictadura? | Votar en libertad ni criticar al Gobierno | Ir al cine | Trabajar | Tener hijos | Había censura, y a mucha gente la encarcelaron o mataron.
¿Qué hicieron miles de personas al acabar la guerra? | Marcharse al exilio | Irse de vacaciones | Fundar Roma | Volver de la Luna | Muchas salieron desde puertos como los de Alicante y Cartagena.
¿Cómo vivió mucha gente en los años cuarenta en España? | Con hambre y cartillas de racionamiento | Con mucho lujo | Con ordenadores | Con dos coches | Cada familia recibía una cantidad fija de comida.
¿Adónde emigraron muchos españoles en los años sesenta? | A Francia, Alemania y Suiza | A la Luna | A Japón | A Australia todos | Buscaban trabajo. También muchos murcianos fueron a Cataluña.
¿Qué quiere decir memoria democrática? | Recordar y reconocer a quienes sufrieron y lucharon por la libertad | Aprender fechas de memoria | Olvidar el pasado | Ganar un concurso | Ayuda a que no vuelva a pasar.
¿Para qué se buscan aún fosas de aquella época? | Para que las familias puedan enterrar a los suyos | Para hacer minas | Para encontrar oro | Para construir casas | Muchos desaparecidos siguen sin nombre.`);
const TRANS6 = banco(`
¿Qué fue la Transición? | El paso de la dictadura a la democracia | Un viaje en tren | Una guerra | Una ley de tráfico | Ocurrió después de morir Franco, en 1975.
¿Qué ocurrió en España el 15 de junio de 1977? | Las primeras elecciones libres en más de 40 años | Una guerra | La entrada en el euro | El fin de la monarquía | Ganó el partido de Adolfo Suárez.
¿Cómo se aprobó la Constitución de 1978? | Con el voto de la mayoría de los ciudadanos | La escribió solo el rey | La impuso otro país | Sin votar | Fue en un referéndum, el 6 de diciembre.
¿Qué pasó el 23 de febrero de 1981? | Un intento de golpe de Estado que fracasó | Unas elecciones | El Mundial de fútbol | La llegada del euro | Unos guardias civiles entraron armados en el Congreso.
¿Cuándo se aprobó el Estatuto de Autonomía de la Región de Murcia? | En 1982 | En 1492 | En 1812 | En 2020 | Por eso el Día de la Región es el 9 de junio.
¿Qué consiguió la gente en la calle durante la Transición? | Que se escuchara su petición de libertad | Que volviera la dictadura | Que no hubiera leyes | Nada | Trabajadores, estudiantes y asociaciones de vecinos presionaron.
¿Qué era ETA? | Un grupo terrorista que asesinó a más de 800 personas | Un partido de fútbol | Un ministerio | Un sindicato europeo | Dejó de matar en 2011 y desapareció en 2018.
¿Qué atentado ocurrió en Madrid el 11 de marzo de 2004? | El de los trenes, de terroristas yihadistas | Uno de piratas | Uno de Napoleón | Ninguno | Murieron 193 personas. Ese día se recuerda a las víctimas del terrorismo.
¿Por qué hay que recordar a las víctimas? | Por justicia y para que no se repita | Por costumbre | Para asustar | Para vengarse | Escucharlas nos enseña el valor de la paz.
¿Qué es un referéndum? | Una votación en la que se pregunta algo a la ciudadanía | Un juicio | Un desfile | Una ley secreta | Se responde sí o no a una propuesta.
¿Qué ventaja tiene una democracia frente a una dictadura? | Se puede cambiar de gobierno votando | Nunca hay problemas | Manda siempre el mismo | Nadie opina | También hay errores, pero se pueden criticar y corregir.`);
const MUNDO20 = banco(`
¿Entre qué años fue la Primera Guerra Mundial? | 1914 y 1918 | 1936 y 1939 | 1808 y 1814 | 1960 y 1970 | Murieron millones de soldados en las trincheras.
¿Participó España en la Primera Guerra Mundial? | No, fue neutral | Sí, con Alemania | Sí, con Rusia | Sí, la empezó | Vendió productos a los dos bandos.
¿Entre qué años fue la Segunda Guerra Mundial? | 1939 y 1945 | 1914 y 1918 | 1989 y 1991 | 1492 y 1500 | Fue la guerra con más muertos de la historia.
¿Qué fue el Holocausto? | El asesinato de seis millones de judíos por los nazis | Una batalla naval | Un terremoto | Un tratado de paz | También mataron a gitanos, a personas con discapacidad y a muchos otros.
¿Quién fue Ana Frank? | Una niña judía que escribió un diario mientras se escondía | Una reina | Una científica | Una piloto | Murió en un campo de concentración a los 15 años.
¿Qué ciudades japonesas destruyó la bomba atómica? | Hiroshima y Nagasaki | Tokio y Pekín | Roma y París | Seúl y Hanói | Fue en agosto de 1945.
¿Qué fue la Guerra Fría? | La rivalidad entre Estados Unidos y la Unión Soviética | Una guerra en el polo | Una pelea de nieve | Una guerra romana | Compitieron en armas y también en la carrera espacial.
¿Qué cayó en Berlín en 1989? | El muro que dividía la ciudad | Un meteorito | Una bomba atómica | Un avión | Familias enteras volvieron a verse.
¿Qué fue el apartheid, en Sudáfrica? | Un sistema que separaba a las personas por su color | Un deporte | Una comida | Un partido político europeo | Nelson Mandela pasó 27 años preso por luchar contra él.
¿Qué logró Gandhi en la India sin usar la violencia? | Ayudar a conseguir la independencia | Ganar una guerra nuclear | Ser emperador | Conquistar Inglaterra | Usó marchas, huelgas y desobediencia pacífica.
¿Qué empezó con Rosa Parks en un autobús de Estados Unidos? | Una protesta contra la separación por el color de piel | Un concurso | Una guerra mundial | Una carrera | No quiso ceder su asiento a un blanco, y la ley acabó cambiando.
¿Por qué se creó la ONU en 1945? | Para evitar otra guerra mundial | Para vender armas | Para organizar olimpiadas | Para elegir un rey | Hoy reúne a 193 países.`);
const ARTEC6 = banco(`
¿Quién pintó «Los fusilamientos del 3 de mayo»? | Francisco de Goya | Velázquez | Sorolla | Miró | Muestra el horror de la guerra.
¿Quién pintó playas con mucha luz, como «Paseo a orillas del mar»? | Joaquín Sorolla | Salvador Dalí | El Greco | Goya | Era valenciano.
¿Qué arquitecto diseñó la Sagrada Familia? | Antoni Gaudí | Juan de Herrera | Miguel Ángel | Rafael Moneo | Sus edificios imitan formas de la naturaleza.
¿Qué estilo usa figuras partidas en formas geométricas? | El cubismo | El románico | El barroco | El gótico | Picasso y María Blanchard fueron cubistas.
¿Quién pintó relojes que se derriten? | Salvador Dalí | Goya | Velázquez | Salzillo | Era surrealista: pintaba como en los sueños.
¿Qué pintora mexicana se retrató muchas veces? | Frida Kahlo | Maruja Mallo | Sofonisba Anguissola | Artemisia Gentileschi | Contó en sus cuadros su dolor y su tierra.
¿Qué buscaban los pintores impresionistas? | Captar la luz de un momento | Copiar una foto exacta | Pintar solo reyes | No usar color | Pintaban al aire libre, con pinceladas sueltas.
¿Qué arte nació a finales del siglo XIX con imágenes en movimiento? | El cine | El teatro | La escultura | El mosaico | Los hermanos Lumière lo presentaron en 1895.
¿Es arte un mural en la calle? | Puede serlo, si hay permiso y una idea detrás | Nunca | Solo si es antiguo | Solo dentro de un museo | El arte urbano también cuenta historias.
¿Por qué hay menos mujeres artistas en los libros antiguos? | Porque no se les dejaba estudiar o se ocultó su trabajo | Porque no sabían pintar | Porque no había mujeres | Porque no les gustaba | Hoy los museos las están recuperando.
¿Qué festival de La Unión está dedicado al flamenco? | El Cante de las Minas | El Entierro de la Sardina | Los Caballos del Vino | Los Moros y Cristianos | Se celebra cada verano.
¿Para qué usó Picasso el «Guernica»? | Para denunciar el bombardeo de un pueblo | Para adornar una cocina | Para vender toros | Para un anuncio | El arte también protesta.`);
const FUEN6 = banco(`
Una carta de un soldado de 1937. ¿Qué tipo de fuente es? | Primaria: es de la propia época | Secundaria | No es una fuente | Una leyenda | La escribió alguien que lo vivía.
Un libro de historia escrito hoy sobre los romanos, ¿qué fuente es? | Secundaria | Primaria | Oral | Arqueológica | Estudia otras fuentes para explicar el pasado.
Tu bisabuela te cuenta cómo era la escuela. ¿Qué fuente es? | Oral | Escrita | Material | Secundaria | Conviene grabarla: es un tesoro.
Una vasija encontrada en una excavación, ¿qué fuente es? | Material | Oral | Escrita | Digital | Los objetos también cuentan cosas.
Dos periódicos de 1936 cuentan lo mismo de forma contraria. ¿Qué haces? | Comparar y buscar más fuentes | Creer al primero | Tirar los dos | Inventar un final | Cada uno tenía su punto de vista.
¿Qué causó la Revolución Francesa? | Varias cosas: hambre, impuestos injustos e ideas nuevas | Solo un pan duro | La lluvia | Un único culpable | Los hechos importantes tienen muchas causas.
¿Qué orden es correcto, del más antiguo al más moderno? | Los Reyes Católicos, Felipe II, Goya, la Constitución de 1978 | Goya, Felipe II, los Reyes Católicos, la Constitución de 1978 | La Constitución de 1978, Goya, Felipe II, los Reyes Católicos | Felipe II, los Reyes Católicos, la Constitución de 1978, Goya | Siglos XV, XVI, XVIII y XX.
¿A qué siglo pertenece la Guerra de la Independencia, que empezó en 1808? | Al siglo XIX | Al siglo XVIII | Al siglo XX | Al siglo VIII | De 1801 a 1900 es el siglo XIX.
¿Qué es una causa y qué es una consecuencia? | La causa va antes y provoca la consecuencia | Son lo mismo | La consecuencia va antes | La causa es el final | El hambre fue una causa; la revuelta, una consecuencia.
¿Quién hace la historia? | Los reyes y también la gente corriente | Solo los reyes | Solo los hombres | Nadie | Campesinas, obreros y maestras también cambiaron las cosas.
¿Dónde se guardan documentos antiguos para poder estudiarlos? | En un archivo | En un vertedero | En una farmacia | En un garaje | El Archivo General de la Región está en Murcia.`);
const VOTO6 = banco(`
¿Qué son las sufragistas? | Mujeres que lucharon por el derecho a votar | Mujeres que sufren | Nadadoras | Pintoras de Roma | En muchos países las encarcelaron por pedirlo.
¿Cuándo votaron por primera vez las mujeres en unas elecciones generales en España? | En 1933 | En 1812 | En 1978 | En 1492 | Se había aprobado dos años antes.
¿Qué necesitaba una mujer casada en la dictadura para trabajar o abrir una cuenta? | El permiso de su marido | Nada | Un título | Un coche | Eso duró hasta 1975.
¿Qué escritora gallega defendió la educación de las mujeres en el siglo XIX? | Emilia Pardo Bazán | Carmen Conde | Teresa de Jesús | Frida Kahlo | Fue catedrática cuando casi no había mujeres en la universidad.
¿Quién fue Concepción Arenal? | Una mujer que se vistió de hombre para poder estudiar Derecho | Una reina | Una bailarina | Una astronauta | Luchó por los presos y los pobres.
¿Qué se conmemora el 8 de marzo? | El Día Internacional de las Mujeres | El Día de la Madre | El Día del Libro | La Constitución | Recuerda la lucha por la igualdad de derechos.
¿Y el 25 de noviembre? | El día contra la violencia hacia las mujeres | El Día de la Infancia | El Día del Agua | El Día de Europa | El teléfono 016 ayuda y no sale en la factura, pero hay que borrarlo del móvil.
¿Qué es la brecha salarial? | La diferencia entre lo que ganan de media hombres y mujeres | Un agujero en la calle | Un tipo de contrato | Una multa | Influyen los cuidados, los puestos y la discriminación.
¿Qué quiere decir compartir los cuidados? | Que hombres y mujeres se reparten la casa y los hijos | Que cuida la abuela | Que nadie cuida | Que se paga siempre | Es una condición para la igualdad real.
¿Quién fue Malala Yousafzai? | Una joven que defendió que las niñas vayan a la escuela | Una actriz | Una reina de la India | Una deportista | La hirieron por ello y ganó el Nobel de la Paz con 17 años.
Una empresa solo entrevista a hombres para conducir camiones. ¿Qué es? | Discriminación | Una buena idea | Lo normal | Una ley | Lo que importa es que sepa hacer el trabajo.`);
export const SOCIALES11 = [['la Edad Moderna: reyes e imperio', MODER6, 'edadModerna6', MIN], ['América antes y después de 1492', AMERI6, 'america6', MIN], ['revoluciones, máquinas y siglo XIX', LIBER6, 'siglo19', MIN], ['República, Guerra Civil y dictadura', SIGLO20, 'sigloXX6', MIN], ['cómo llegó la democracia', TRANS6, 'transicion6', MIN], ['las guerras mundiales y la paz', MUNDO20, 'mundo20', MIN], ['arte moderno: del Greco a Salzillo', ORO6, 'arteModerno6', MIN], ['el arte de Goya a hoy', ARTEC6, 'arteHoy6', MIN], ['investigar el pasado', FUEN6, 'fuentes6', MIN], ['la lucha de las mujeres por sus derechos', VOTO6, 'mujeres6', MIN]];
const UE6 = banco(`
¿Qué hace el Parlamento Europeo? | Aprobar leyes europeas junto con el Consejo | Dirigir un equipo | Juzgar robos en Murcia | Fabricar euros | Sus sesiones son en Estrasburgo y Bruselas.
¿Qué hace la Comisión Europea? | Propone leyes y vigila que se cumplan | Elige al rey de España | Organiza el Mundial | Reparte cartas | Es como el gobierno de la Unión.
¿Qué hace el Tribunal de Justicia de la Unión Europea? | Se ocupa de que las leyes europeas se apliquen igual en todos los países | Pone notas | Hace mapas | Dirige el tráfico | Está en Luxemburgo.
¿Cuáles fueron tres de los seis países fundadores? | Francia, Italia y Alemania | España, Portugal y Grecia | Polonia, Suecia y Austria | Noruega, Suiza y Turquía | Con Bélgica, Países Bajos y Luxemburgo.
¿Qué es el programa Erasmus? | Ayudas para estudiar o hacer prácticas en otro país | Un tren | Un virus | Una moneda | Miles de jóvenes murcianos lo han usado.
¿Usan el euro todos los países de la Unión Europea? | No, algunos tienen su propia moneda | Sí, todos | Solo España | Ninguno | Suecia y Dinamarca, por ejemplo, conservan la suya.
¿Qué país salió de la Unión Europea en 2020? | El Reino Unido | Portugal | Irlanda | Grecia | A esa salida se la llamó «brexit».
¿En qué ciudad se firmó en 2007 el último gran tratado de la Unión Europea? | En Lisboa | En Murcia | En Moscú | En Nueva York | Se llama Tratado de Lisboa.
¿Qué valores defiende la Unión Europea? | La dignidad, la libertad, la democracia y la igualdad | La guerra y la fuerza | El silencio | El dinero y nada más | Un país que quiera entrar tiene que respetarlos.
¿Qué cosa de tu vida diaria viene de una norma europea? | El mismo cargador para casi todos los móviles | La hora del recreo | El nombre de tu calle | Las fiestas del pueblo | Así se tiran menos cables.
Un cartel en una obra pone «Financiado por la Unión Europea». ¿Qué significa? | Que Europa ha puesto parte del dinero | Que la obra está en Bruselas | Que es gratis para siempre | Que está prohibida | Ayuda a carreteras, regadíos, escuelas o parques.
¿Qué himno tiene la Unión Europea? | El «Himno a la alegría», de Beethoven | La «Marcha real» | «La Marsellesa» | No tiene | Se toca sin letra.`);
const CONST6 = banco(`
Una jueza, una diputada y una ministra. ¿Qué poder representa cada una? | Judicial, legislativo y ejecutivo | Ejecutivo, judicial y legislativo | Las tres, el mismo | Legislativo, ejecutivo y judicial | Una juzga, otra hace leyes y otra gobierna.
¿Por qué se separan los poderes? | Para que nadie lo controle todo | Porque no caben juntos | Por tradición | Para gastar más | Cada uno vigila a los demás.
¿Qué forma de gobierno tiene España? | Monarquía parlamentaria | República | Dictadura | Monarquía absoluta | El rey representa al Estado y no gobierna.
¿Quién elige a la presidenta o presidente del Gobierno? | El Congreso de los Diputados | El rey, a quien quiera | Los jueces | Los alcaldes | Votamos diputados y ellos votan quién gobierna.
¿Qué hacen el Congreso y el Senado juntos? | Son las Cortes Generales y aprueban las leyes | Juzgan delitos | Dirigen la policía | Cobran multas | El Senado representa a los territorios.
¿Qué protege el Tribunal Constitucional? | Que ninguna ley vaya contra la Constitución | Los parques | El dinero del rey | Los semáforos | Puede anular leyes.
¿Qué dice el artículo 14 de la Constitución? | Que todos somos iguales ante la ley | Que hay que madrugar | Que solo votan los ricos | Que no hay escuelas | Sin discriminación por nacimiento, raza, sexo, religión u opinión.
¿Qué derecho es también un deber para los niños? | La educación | Conducir | Votar | Trabajar | De los 6 a los 16 años es obligatoria.
¿Qué es la Asamblea Regional? | El parlamento de la Región de Murcia, en Cartagena | Un equipo | Una feria | El ayuntamiento de Murcia | Sus diputados aprueban las leyes regionales.
¿Qué pasa si una ministra comete un delito? | La juzgan como a cualquiera, en un tribunal | Nada | Se lo perdona el Gobierno | Cambia la ley | Nadie está por encima de la ley.
¿Qué día se celebra la Constitución? | El 6 de diciembre | El 12 de octubre | El 9 de junio | El 1 de mayo | Es el día en que se votó.`);
const PARTI6 = banco(`
¿Con cuántos años se puede votar en España? | Con 18 | Con 14 | Con 21 | Con 12 | Es la mayoría de edad.
¿Cómo pueden participar los niños en su municipio? | En un consejo de infancia o escribiendo propuestas | Votando al alcalde | No pueden | Poniendo multas | Tienen derecho a que se les escuche.
¿Qué es una manifestación? | Mucha gente que sale a la calle a pedir algo, en paz | Una pelea | Una carrera | Un desfile militar | Es un derecho de la Constitución.
¿Qué es una huelga? | Dejar de trabajar para reclamar una mejora | Unas vacaciones | Un despido | Un examen | También es un derecho.
¿Qué es una ONG? | Una organización que ayuda sin buscar ganar dinero | Una tienda | Un ministerio | Un banco | Como Cruz Roja o Cáritas.
¿Qué es el voluntariado? | Dar tu tiempo para ayudar, sin cobrar | Un trabajo bien pagado | Un castigo | Un examen | En un comedor, una protectora o una playa.
¿Qué son los presupuestos participativos? | Los vecinos proponen y votan en qué gastar una parte del dinero | Una rebaja | Una lotería | Un impuesto nuevo | Así salen parques o carriles bici.
Votáis dónde ir de excursión y pierde tu opción. ¿Qué haces? | Lo acepto y colaboro | No voy | Repito hasta ganar | Me enfado con todos | En democracia se respeta a la mayoría, y la mayoría respeta a las minorías.
¿Por qué el voto es secreto? | Para que nadie te presione | Porque da vergüenza | Para poder mentir | Por costumbre antigua | Votas en libertad.
¿Qué hace la delegada de una clase? | Lleva la voz de todos | Manda sobre los demás | Pone notas | Castiga | Representar es escuchar primero.
Un partido gana sin mayoría absoluta. ¿Qué suele hacer? | Pactar con otros | Gobernar sin votos | Repetir siempre | Echar a los demás | Pactar es ponerse de acuerdo cediendo un poco.`);
const PAZ6 = banco(`
¿Qué hacen los cascos azules? | Vigilan la paz enviados por la ONU | Construyen barcos | Dirigen el tráfico | Venden cascos | Van a zonas en conflicto.
¿Qué hace Unicef? | Protege a los niños en todo el mundo | Organiza torneos | Fabrica juguetes | Cuida monumentos | Es una agencia de la ONU.
¿Qué declara lo que le corresponde a toda persona por el hecho de serlo? | La Declaración Universal de los Derechos Humanos | El código de circulación | La carta de un restaurante | La tabla periódica | Se aprobó en 1948.
¿Qué es una persona refugiada? | La que huye de su país por guerra o persecución | Un turista | Un estudiante de Erasmus | Un explorador | Tiene derecho a pedir asilo.
¿Qué es la cooperación internacional? | Que unos países ayudan a otros a mejorar | Que un país manda en otro | Una guerra | Un concurso | Con escuelas, pozos, médicos o vacunas.
¿Qué es la violencia no física? | Humillar, amenazar o dejar de lado | Empujar | Una caída | No existe | También hace mucho daño.
¿Qué hace alguien que usa la no violencia? | Defiende sus derechos sin dañar a nadie | No hace nada | Se rinde | Insulta en voz baja | Protestas pacíficas han cambiado leyes.
Dos países quieren el agua del mismo río. ¿Cuál es la mejor salida? | Negociar un acuerdo de reparto | Una guerra | Secar el río | Hacer trampas | Detrás de muchos conflictos hay intereses por recursos.
¿Qué hace un ejército en una inundación? | Rescata y ayuda a la población | Nada | Vigila museos | Cobra entradas | En España lo hace la Unidad Militar de Emergencias, la UME.
¿Qué se celebra el 20 de noviembre en todo el mundo? | El Día de la Infancia | El Día del Trabajo | El Día de la Tierra | El Día de los Museos | Recuerda la Convención sobre los Derechos del Niño, de 1989.
¿Qué derecho falta si un niño trabaja en una mina? | El derecho a la educación y a estar protegido | El derecho a votar | Ninguno | El derecho a conducir | Aún trabajan millones de niños en el mundo.`);
const CLIMA6 = banco(`
¿Qué quiere decir mitigar el cambio climático? | Emitir menos gases que calientan el planeta | Acostumbrarse al calor | No hacer nada | Hacer más calor | Con renovables, transporte público y menos derroche.
¿Qué quiere decir adaptarse al cambio climático? | Prepararse para sus efectos | Emitir más gases | Mudarse a Marte | Negarlo | Con sombra en las calles, ahorro de agua o avisos por calor.
¿De qué vienen la mayoría de los gases que calientan la Tierra? | De quemar carbón, petróleo y gas | De los volcanes | De respirar | De los árboles | Para producir electricidad, mover coches y fábricas.
¿Qué gas echan las vacas al hacer la digestión? | Metano | Oxígeno | Helio | Vapor de colonia | Calienta más que el CO₂, aunque dura menos en el aire.
«Hoy nieva: no hay calentamiento.» ¿Qué fallo tiene? | Confunde el tiempo de un día con el clima | Ninguno | Que nieva poco | Que no es de día | El clima se mide con muchos años.
¿Por qué muchas ciudades son más calurosas que el campo? | El asfalto y los edificios guardan el calor | Hay más gente que respira | Están más altas | Tienen más nubes | Los árboles ayudan a bajar varios grados.
¿Qué le pasa al mar Mediterráneo con el calentamiento? | Está más caliente y las lluvias pueden ser más fuertes | Se congela | Se hace dulce | Se seca en un año | El agua caliente da más energía a las tormentas.
¿Qué es el Acuerdo de París de 2015? | Un compromiso de casi todos los países para frenar el calentamiento | Una receta | Una moda | Un tratado de la Edad Media | Quiere que no suba mucho más de 1,5 grados.
¿Qué medida reduce más emisiones en un viaje de 400 km? | Ir en tren en vez de en avión | Llevar menos ropa | Viajar de noche | Sentarse delante | El avión emite muchas veces más por persona.
«Lo que haga yo no sirve de nada.» ¿Qué respondes? | Que muchas personas juntas suman, y que también cuentan empresas y gobiernos | Que es verdad | Que no hay problema | Que ya es tarde para todo | Se puede actuar y también pedir cambios a quien decide.
¿Qué pasa en la Región si llueve menos y hace más calor? | Hay más riesgo de sequía y de incendios | Crecen los glaciares | Hay más ríos | Nada | Por eso importa tanto cuidar el agua y el monte.`);
const MCLIM6 = banco(`
¿Qué zonas climáticas tiene la Tierra? | Cálida, templadas y frías | Norte, sur y este | Alta, media y baja | Seca y mojada solo | Dependen de cómo llegan los rayos del Sol.
¿Dónde hace calor y llueve casi todos los días? | En la selva ecuatorial | En el desierto | En el polo | En la tundra | Por eso crecen tantas plantas.
¿Qué paisaje tiene hierba alta, pocos árboles, leones y jirafas? | La sabana | La tundra | La taiga | El desierto | Tiene una estación seca y otra de lluvias.
¿Qué paisaje tiene el suelo helado casi todo el año y musgos? | La tundra | La selva | La sabana | El bosque mediterráneo | Está cerca del polo norte.
¿Qué plantas son del bosque mediterráneo? | Encinas, pinos y romero | Cactus gigantes | Palmeras de coco | Musgos solo | Aguantan los veranos secos.
¿Qué es la taiga? | Un bosque inmenso de abetos y pinos en zonas frías | Un desierto | Un río | Un tipo de nube | Ocupa buena parte de Canadá y Siberia.
¿Por qué hace más calor en el ecuador que en los polos? | Los rayos del Sol llegan más rectos | Está más cerca de la Luna | No hay mar | Hay más gente | En los polos llegan muy inclinados.
¿Qué mueve el aire y hace el viento? | La diferencia de temperatura y de presión | Los árboles | Los aviones | La Luna | El aire va de donde hay más presión a donde hay menos.
¿Qué anuncia un anticiclón en el mapa del tiempo? | Tiempo estable y sin lluvia | Tormenta | Nieve segura | Un huracán | Se marca con una A. La B es una borrasca.
¿En qué capa del aire ocurren las nubes y la lluvia? | En la troposfera, la más baja | En el espacio | En el núcleo | En la Luna | Más arriba está el ozono, que nos protege.
¿Cómo es el clima de una montaña alta? | Frío, con nieve en invierno | Más cálido que la costa | Igual que el desierto | Tropical | Cada 1000 metros baja unos 6 grados.`);
const LITOS6 = banco(`
¿Qué son las placas tectónicas? | Los trozos en que está partida la capa sólida de la Tierra | Platos de cocina | Nubes | Placas de hielo | Se mueven unos centímetros al año.
¿Qué ocurre cuando dos placas chocan durante millones de años? | Se levantan montañas | Nada | Se seca el mar | Baja la temperatura | Así nacieron los Alpes o el Himalaya.
¿Por qué hay terremotos en la Región de Murcia? | Está cerca del límite entre dos placas | Porque hace calor | Por el mar Menor | Por los trenes | África empuja contra Europa.
¿En qué año sufrió Lorca un terremoto muy dañino? | En 2011 | En 1492 | En 1978 | En 2020 | Murieron nueve personas y se dañaron miles de casas.
Notas un terremoto dentro de clase. ¿Qué haces? | Agacharme bajo la mesa y agarrarme | Bajar en ascensor | Correr a la ventana | Gritar en la escalera | Después se sale con calma a un lugar abierto.
Encuentras conchas dentro de una roca de la sierra. ¿Qué te dice? | Que allí hubo mar | Que alguien las pegó | Que es lava | Que es un meteorito | Pasa en muchas sierras de la Región.
¿Cómo se forma el mármol? | La caliza cambia con mucho calor y presión | Se enfría la lava | Se seca el barro | Cae del cielo | Es una roca metamórfica.
¿Qué roca viene de la lava y es típica de Canarias? | El basalto | El mármol | El yeso | La caliza | Es una roca volcánica, oscura.
¿Qué isla española tuvo un volcán en erupción en 2021? | La Palma | Mallorca | Ibiza | Menorca | Duró 85 días y destruyó muchas casas.
¿Por qué no se pueden sacar minerales sin límite? | Tardan millones de años en formarse | Porque huelen mal | Porque pesan | Porque crecen deprisa | Por eso se reciclan los metales.
¿Qué quedó en Portmán tras años de minería? | Una bahía llena de residuos | Una playa más limpia | Un volcán | Un bosque | Se echaron millones de toneladas de estériles al mar.`);
const PIRAM6 = banco(`
Un municipio tiene 5000 habitantes y 100 km². ¿Cuál es su densidad? | 50 habitantes por km² | 500 habitantes por km² | 5000 habitantes por km² | 5 habitantes por km² | Se dividen los habitantes entre la superficie.
¿Qué enseña una pirámide de población? | Cuántas personas hay de cada edad y sexo | Cuánto pesa la gente | Dónde están las tumbas | Los kilómetros de un país | Abajo van los niños y arriba, los mayores.
Una pirámide tiene la base estrecha. ¿Qué significa? | Que nacen pocos niños | Que hay muchos bebés | Que no hay mayores | Que hay más pirámides | Es lo que pasa en España.
¿Qué es la esperanza de vida? | Los años que se espera que viva de media una persona al nacer | Un deseo | La edad del más mayor | Un seguro | En España pasa de los 83 años.
¿Qué es el crecimiento natural de un pueblo? | Los nacimientos menos las muertes | Los que llegan | Lo que crecen los niños | Las casas nuevas | Si es negativo, solo crece si llega gente de fuera.
¿Qué provincia es un ejemplo de la España vaciada? | Soria | Madrid | Murcia | Barcelona | Tiene menos de 10 habitantes por km².
¿Qué ayudaría a que un pueblo pequeño no se quede vacío? | Trabajo, médico, escuela e internet | Cerrar la escuela | Quitar el bus | Prohibir irse | La gente se queda donde puede vivir bien.
¿Qué aporta la llegada de personas de otros países? | Trabajo, cultura y población joven | Nada | Solo problemas | Peor clima | En la Región hay muchas personas de Marruecos y Ecuador.
¿Por qué hay tanta gente mayor en España? | Se vive más años y nacen menos niños | Porque llueve poco | Porque es un país grande | Por el fútbol | Hacen falta más médicos y cuidados.
¿En qué continente vive más gente? | En Asia | En Europa | En Oceanía | En África | Allí están China y la India, los dos países más poblados.
Un padrón dice cuántas personas viven en un municipio. ¿Para qué sirve? | Para saber qué servicios hacen falta | Para poner multas | Para elegir al rey | Para nada | Según la gente que hay, se planean escuelas o médicos.`);
const MERCA6 = banco(`
Hay pocos limones y todos quieren. ¿Qué pasa con el precio? | Sube | Baja | No cambia nunca | Desaparece | Poca oferta y mucha demanda.
¿Quiénes son los tres grandes agentes de la economía? | Las familias, las empresas y el Estado | El oro, la plata y el cobre | Los bancos, los trenes y los barcos | El rey, la reina y el alcalde | Compran, producen y organizan.
¿Qué es una persona autónoma? | La que trabaja por su cuenta | Un robot | La que no trabaja | La que vive sola | Como muchos fontaneros, taxistas o dueñas de tiendas.
¿Qué es una cooperativa? | Una empresa que pertenece a quienes trabajan en ella | Una tienda de internet | Un banco | Un colegio | Hay muchas en la agricultura murciana.
¿Qué es la Seguridad Social? | Un sistema que paga pensiones, bajas y médicos entre todos | Una alarma | Una policía | Un banco privado | Quien trabaja aporta una parte de su sueldo.
¿Qué derecho tiene quien trabaja? | A un contrato, descanso y un sueldo justo | A no ir nunca | A mandar en la empresa | A no pagar en las tiendas | Y el deber de hacer bien su trabajo.
¿Qué es el salario mínimo? | Lo menos que se puede pagar por una jornada completa | Lo que gana un niño | Una propina | Lo que cuesta el pan | Lo fija el Gobierno cada año.
¿Qué es la inflación? | Que los precios suben y el dinero compra menos | Hinchar globos | Que todo es gratis | Que baja el sueldo del rey | Si el pan pasa de 1 € a 1,10 €, ha subido un 10 %.
¿Qué es el paro? | La situación de quien busca trabajo y no lo encuentra | Una parada de bus | Un descanso | Una huelga | Hay ayudas mientras se busca otro empleo.
¿Qué es la economía verde? | La que produce sin destrozar la naturaleza | La de las lechugas | La que solo vende plantas | La de los bosques | Reutiliza, gasta menos energía y contamina menos.
Una marca dice «eco» y no explica nada. ¿Qué puede ser? | Un lavado de imagen | Una garantía | Un sello oficial | Una ley | Se busca un sello conocido y datos concretos.`);
const RIQUE6 = banco(`
¿Cuántos Objetivos de Desarrollo Sostenible puso la ONU para 2030? | 17 | 3 | 100 | 50 | Acabar con la pobreza y cuidar el planeta son dos de ellos.
¿Está bien repartida la riqueza en el mundo? | No, unos pocos tienen muchísimo | Sí, todos tenemos igual | Solo en América | Nadie lo sabe | También hay diferencias dentro de cada país.
¿Por qué un país con minas de oro puede ser pobre? | Porque el beneficio se lo llevan otros | Porque el oro no vale | Porque es pequeño | Porque hace calor | Guerras, colonización y mal reparto también cuentan.
¿Qué garantiza un sello de comercio justo? | Que quien lo cultivó cobró un precio digno | Que es más dulce | Que es de aquí | Que está rebajado | Lo ves en café o en chocolate.
¿Cuántos litros de agua hacen falta para fabricar unos vaqueros, más o menos? | Miles de litros | Un vaso | Diez litros | Ninguno | El algodón necesita mucha agua para crecer.
Toda la humanidad gasta en un año más de lo que la Tierra repone. ¿Qué significa? | Que vivimos por encima de sus límites | Que sobra de todo | Que la Tierra crece | Nada | Es como gastar más dinero del que entra.
Tu impresora dice «fin de vida útil» y aún imprime bien. ¿Qué puede ser? | Obsolescencia programada | Un virus | Magia | Falta de papel | Hay leyes nuevas para poder reparar los aparatos.
¿Qué puede medir tu huella ecológica? | La comida, la energía, el transporte y lo que compras | Tu número de zapato | Tu altura | Tu nota | Cuanto más gastas, mayor es la huella.
¿Qué problema tiene la moda muy barata? | Gasta mucho y a menudo se fabrica con malos sueldos | Que dura demasiado | Ninguno | Que pica | Una camiseta de 3 € la paga alguien con su trabajo.
Si desaparecieran las abejas, ¿qué pasaría? | Habría mucha menos fruta y verdura | Nada | Habría más flores | Subiría el mar | Llevan el polen de flor en flor.
¿Qué hace una familia que consume de forma responsable? | Compra lo que necesita y piensa en cómo se hizo | Compra lo que sale en la tele | No compra nada nunca | Tira lo viejo | También arregla, comparte y reutiliza.`);
const PATRI6 = banco(`
¿Qué fiesta de Caravaca es Patrimonio de la Humanidad? | Los Caballos del Vino | El Bando de la Huerta | El Carnaval de Águilas | El Entierro de la Sardina | La Unesco la reconoció en 2020.
¿Qué es el patrimonio inmaterial? | Fiestas, cantes, oficios y saberes que se transmiten | Castillos | Cuadros | Dinero | No se puede tocar, pero también se pierde si no se cuida.
¿Qué tribunal que reparte el agua de la huerta es Patrimonio de la Humanidad? | El Consejo de Hombres Buenos, de Murcia | El Tribunal Supremo | La Inquisición | El Congreso | Resuelve los problemas de riego desde hace siglos.
¿Qué parque regional tiene playas vírgenes entre Cartagena y La Unión? | Calblanque | Sierra Nevada | Doñana | Ordesa | Tiene dunas, salinas y acantilados.
¿Qué sierra de la Región tiene antiguos pozos de nieve y un gran bosque de pinos? | Sierra Espuña | Los Pirineos | Sierra Morena | El Teide | Ricardo Codorníu la repobló hace más de un siglo.
¿Qué laguna salada separa La Manga del resto de la costa? | El Mar Menor | El lago Ness | La Albufera | El mar Muerto | Una ley le dio derechos propios en 2022.
Encuentras una moneda antigua en el monte. ¿Qué haces? | Avisar, sin mover nada más | Quedármela | Venderla | Limpiarla con arena | Lo que hay alrededor también da información.
¿Por qué no se escribe en la pared de una cueva pintada? | Se daña algo único que es de todos | Porque está oscuro | Porque pinta mal | Se puede | Han durado miles de años.
¿Quién paga el cuidado de los monumentos? | Entre todos, con impuestos y entradas | Nadie | Los turistas solo | Los romanos | Por eso son también responsabilidad nuestra.
Un pueblo recibe demasiados turistas. ¿Qué problema puede haber? | Suben las casas y se estropea el lugar | Ninguno | Que hace frío | Que hay menos basura | El turismo da trabajo, pero hay que organizarlo.
¿Qué parque nacional está en Huelva y Sevilla, con linces y marismas? | Doñana | Garajonay | Teide | Picos de Europa | Es refugio de miles de aves.`);
const SECT6 = banco(`
¿En qué sector trabaja la mayoría de la gente en España? | En servicios | En la pesca | En la minería | En la agricultura | Comercio, turismo, sanidad, educación…
¿Qué trae el trasvase Tajo-Segura? | Agua para regar y beber en el sureste | Petróleo | Trenes | Sal | Funciona desde 1979.
¿Qué inconveniente tiene desalar agua del mar? | Gasta energía y deja salmuera | Sube el nivel del mar | Atrae tiburones | Da agua salada | La salmuera es agua con muchísima sal.
¿Dónde está Escombreras, con su refinería y su central de gas? | En Cartagena | En Yecla | En Caravaca | En Jumilla | Junto al puerto.
¿Qué ciudad de la Región es famosa por sus muebles? | Yecla | Águilas | Mazarrón | San Javier | Celebra una feria del mueble desde hace décadas.
¿Qué comunidad produce más aceite de oliva? | Andalucía | Asturias | Galicia | Canarias | Jaén tiene un mar de olivos.
¿Qué comunidad pesca más en España? | Galicia | La Rioja | Madrid | Extremadura | Tiene el puerto de Vigo.
¿Qué recibe España más que casi cualquier otro país? | Turistas | Nieve | Terremotos | Elefantes | Es uno de los países más visitados del mundo.
Una finca riega con mucho abono y el agua llega a una laguna. ¿Qué puede pasar? | Que crezcan demasiadas algas y mueran los peces | Que haya más peces | Nada | Que el agua se limpie | Es lo que le ha pasado al Mar Menor.
¿Qué es la investigación y el desarrollo en una empresa? | Buscar productos y formas de trabajar mejores | Hacer publicidad | Limpiar | Despedir gente | Crea empleos nuevos.
¿Qué transporte lleva más mercancías entre continentes? | El barco | El avión | El tren | La bicicleta | Un solo barco lleva miles de contenedores.`);
const RED6 = banco(`
¿Por qué no se usa la misma contraseña en todas partes? | Si roban una, entran en todas | Porque se gasta | Porque es ilegal | Porque es aburrido | Un gestor de contraseñas ayuda a recordarlas.
¿Qué es la verificación en dos pasos? | Además de la clave, pide un código | Escribir la clave dos veces | Andar dos pasos | Tener dos móviles | Si te roban la clave, aún no pueden entrar.
Llega un SMS: «Su paquete está retenido, pague 1 € aquí». ¿Qué es? | Un intento de estafa | Un regalo | Un aviso real siempre | Un error tuyo | Se llama phishing. No pulses el enlace.
Un compañero reenvía una foto para burlarse de otra persona. ¿Qué es él? | También responsable del ciberacoso | Un simple espectador | Un periodista | Nadie | Quien reenvía hace que el daño crezca.
Sufres ciberacoso. ¿Qué haces? | No contestar, guardar pruebas y contarlo | Contestar con insultos | Borrarlo todo y callar | Cambiar de cole sin decir nada | El 017 ayuda gratis en problemas de internet.
Una app de linterna pide tus contactos y tu ubicación. ¿Qué haces? | No darle permiso y buscar otra | Aceptar todo | Darle también mis fotos | Pagar | No lo necesita para dar luz.
¿Qué es una cookie en una web? | Un archivo que recuerda datos de tu visita | Una galleta | Un virus | Una foto | Puedes rechazar las que no son necesarias.
¿Qué puede pasar con una foto que subes hoy? | Que siga por ahí dentro de diez años | Que se borre sola | Que nadie la vea | Que mejore | Piensa si te gustará que la vean entonces.
Te sale un vídeo violento sin buscarlo. ¿Qué haces? | Cerrarlo y contárselo a un adulto | Verlo entero | Pasarlo al grupo | Callarme por vergüenza | No has hecho nada malo.
Te despiertas de noche para mirar el móvil. ¿Qué haces? | Dejarlo cargando fuera del cuarto | Subirle el volumen | Ponerlo bajo la almohada | Dormir menos | Sin avisos cerca se descansa mejor.
Quieres publicar una foto con tus amigos. ¿Qué haces antes? | Pedirles permiso | Publicarla y ya | Ponerles filtros feos | Etiquetar a sus padres | Su imagen es suya.`);
const EURO6 = banco(`
¿Qué río de Europa pasa por Viena, Budapest y Belgrado? | El Danubio | El Ebro | El Támesis | El Sena | Desemboca en el mar Negro.
¿Cuál es el pico más alto de la Unión Europea, en los Alpes? | El Mont Blanc | El Teide | El Mulhacén | El Everest | Está entre Francia e Italia y pasa de 4800 metros.
¿Qué cordillera separa Europa de Asia? | Los Urales | Los Alpes | Los Andes | Los Pirineos | Está en Rusia.
¿Qué mar está entre Italia y Croacia? | El Adriático | El Báltico | El Cantábrico | El Rojo | Es una parte del Mediterráneo.
¿Qué países forman la península escandinava? | Noruega y Suecia | España y Portugal | Italia y Grecia | Francia y Bélgica | Tienen fiordos, bosques y mucho frío.
¿Qué ciudad es la capital de Grecia? | Atenas | Roma | Sofía | Viena | Allí está el Partenón.
¿Qué ciudad es la capital de Polonia? | Varsovia | Praga | Berlín | Oslo | Quedó destruida en la guerra y se reconstruyó.
¿Qué país tiene forma de bota? | Italia | Alemania | Irlanda | Finlandia | Parece que da una patada a Sicilia.
¿Qué río cruza Alemania y desemboca en los Países Bajos? | El Rin | El Sena | El Tajo | El Po | Por él viajan muchísimos barcos de mercancías.
¿Qué país es una isla volcánica cerca del círculo polar? | Islandia | Austria | Hungría | Suiza | Tiene géiseres, glaciares y volcanes.
¿Qué llanura ocupa buena parte del norte y el este de Europa? | La gran llanura europea | La Mancha | La Meseta | El Sáhara | Por eso hay allí tantos cultivos y ciudades.`);
const UNIV6 = banco(`
¿Qué fue el Big Bang? | El comienzo del universo, hace unos 13 800 millones de años | Un volcán | Una guerra | Una película | Desde entonces el universo se expande.
¿Qué le pasará al Sol dentro de unos 5000 millones de años? | Se hinchará y después se apagará | Se hará frío mañana | Explotará el mes que viene | Nada nunca | Ahora está a mitad de su vida.
¿Qué extinguió a la mayoría de los dinosaurios? | El choque de un asteroide, hace 66 millones de años | Los humanos | Una sequía de un día | Los mamuts | Las aves son descendientes suyas.
¿Qué es un año luz? | La distancia que recorre la luz en un año | Un año con mucho sol | Un tipo de bombilla | Un siglo | La luz va a 300 000 kilómetros por segundo.
¿Cuánto tarda la luz del Sol en llegar a la Tierra? | Unos 8 minutos | Un segundo | Un día | Un año | Vemos el Sol como era hace un rato.
¿Qué es un agujero negro? | Un lugar con tanta gravedad que ni la luz escapa | Un túnel en la Tierra | Una sombra | Un planeta oscuro | El primero se fotografió en 2019.
¿Qué busca un robot en Marte? | Señales de que hubo agua y vida | Tesoros | Gasolina | Marcianos verdes | El Perseverance recoge muestras de rocas.
¿Qué telescopio gigante está en la isla de La Palma? | El Gran Telescopio Canarias | El Hubble | El James Webb | El de Galileo | Tiene un espejo de más de 10 metros.
¿Qué son las mareas y quién las causa? | La subida y bajada del mar, por la Luna sobre todo | Olas del viento | Terremotos del mar | Lluvia salada | El Sol también ayuda.
¿Qué es la basura espacial? | Trozos de satélites y cohetes que giran alrededor de la Tierra | Polvo de estrellas | Bolsas en la playa | Meteoritos | Puede chocar con satélites que funcionan.`);
export const SOCIALES11B = [['el universo: pasado y futuro', UNIV6, 'universo6', EXT]];
export const SOCIALES12 = [['cómo funciona la Unión Europea', UE6, 'instituciones6', MIN], ['la Constitución y los tres poderes', CONST6, 'constitucion6', MIN], ['participar en democracia', PARTI6, 'participar6', MIN], ['derechos humanos y cultura de paz', PAZ6, 'paz6', MIN], ['frenar el cambio climático', CLIMA6, 'climatico6', MIN], ['climas y paisajes del mundo', MCLIM6, 'climasMundo6', MIN], ['placas, volcanes y terremotos', LITOS6, 'placas6', MIN], ['pirámides de población y pueblos vacíos', PIRAM6, 'piramides6', MIN], ['mercado, trabajo y derechos', MERCA6, 'mercado6', MIN], ['desigualdad y límites del planeta', RIQUE6, 'desigualdad6', MIN], ['de qué se vive en la Región y en España', SECT6, 'sectores6', MIN], ['cuidar el patrimonio', PATRI6, 'patrimonio6', MIN], ['seguridad y bienestar en internet', RED6, 'internet6', MIN]];
export const SOCIALES12B = [['ríos, montañas y capitales de Europa', EURO6, 'geoEuropa6', DES]];
