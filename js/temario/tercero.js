// 3.º de primaria: temas añadidos en la v3.38 al comparar el temario con el currículo del segundo ciclo (Decreto 209/2022 de la Región de Murcia, anexo III).
// Llevan su objetivo (MIN, DES, EXT) como los de 1.º y 2.º. Lo que el decreto pide para el ciclo y encaja mejor en 4.º (decimales, ángulos, historia, tildes) se queda allí.
import { GUE_MAS, FINDZ_MAS, CORTE_MAS } from './lengua-mas2.js';
import { rnd, pick, shuffle, may, mc, num, banco, lecturas } from './util.js';
import { MIN, DES, EXT, enLetra, MAYOR, MENOR } from './segundo.js';
const uno = (...f) => () => pick(f)(), NOM = ['Ana', 'Leo', 'Sara', 'Omar', 'Nora', 'Hugo', 'Eva', 'Iker'];
const euros = c => `${Math.floor(c / 100)},${String(c % 100).padStart(2, '0')} €`, hora = m => `${Math.floor(m / 60) % 24}:${String(m % 60).padStart(2, '0')}`;

// ---------- Matemáticas ----------
export const enLetra4 = n => n < 1000 ? enLetra(n) : (n < 2000 ? 'mil' : `${enLetra(Math.floor(n / 1000))} mil`) + (n % 1000 ? ` ${enLetra(n % 1000)}` : '');
const leer9999 = () => {
  const m = rnd(1, 9), c = pick([0, 0, ...Array(6).fill(0).map(() => rnd(1, 9))]), d = rnd(0, 9), u = rnd(1, 9), n = m * 1000 + c * 100 + d * 10 + u;
  const otros = [m * 1000 + d * 100 + c * 10 + u, m * 1000 + c * 100 + u * 10 + d, n + 100, n + 1000, n + 10, n - 10, n - 100, n - 1000].filter(x => x !== n && x > 999 && x < 10000);
  return pick([() => num(`¿Qué número es «${enLetra4(n)}»?`, n, otros, `${may(enLetra4(n))} se escribe ${n}.`), () => mc(`¿Cómo se lee ${n}?`, may(enLetra4(n)), [...new Set(otros)].slice(0, 3).map(x => may(enLetra4(x))), `${n} se lee «${enLetra4(n)}».`),
    () => num(`¿Qué número es? ${m} ${m === 1 ? 'millar' : 'millares'}, ${c} centenas, ${d} decenas y ${u} ${u === 1 ? 'unidad' : 'unidades'}`, n, otros, `${m * 1000} + ${c * 100} + ${d * 10} + ${u} = ${n}.`)])();
};
const orden4 = uno(() => { const n = rnd(11, 98) * 100 + rnd(10, 89), m = pick([n + 10, n - 10, n + 100, n - 100, n + 1]); return mc(`¿Qué signo va en medio? ${n} ___ ${m}`, n > m ? MAYOR : MENOR, [MAYOR, MENOR, '='], `Compara cifra a cifra desde la izquierda: el mayor es ${Math.max(n, m)}.`); },
  () => { const a = rnd(1, 8) * 1000 + rnd(1, 8) * 100 + rnd(10, 89), l = shuffle([a, a + 100, a + 1000]), s = [...l].sort((x, y) => x - y), t = x => x.join(', '); return mc('¿Cuál está ordenado de menor a mayor?', t(s), [t([...s].reverse()), t([s[1], s[0], s[2]]), t([s[0], s[2], s[1]])], 'Mira primero los millares, después las centenas y después las decenas.'); },
  () => { const n = rnd(2, 9) * 1000; return num(`¿Qué número va justo antes de ${n}?`, n - 1, [n - 10, n - 100, n + 1], `Si a ${n} le quitas 1, queda ${n - 1}.`); });
const grupos3 = uno(() => { const a = rnd(3, 9), b = rnd(2, 5); return mc('¿Qué cuenta dice cuántos cuadraditos hay?', `${b} × ${a}`, [`${b} + ${a}`, `${b + 1} × ${a}`, `${b} × ${a + 1}`], `Hay ${b} filas de ${a}: ${b} × ${a} = ${a * b}.`, { fig: ['cuadricula', a, b] }); },
  () => { const a = rnd(3, 9), b = rnd(3, 5); return mc(`¿Qué multiplicación vale lo mismo que ${Array(b).fill(a).join(' + ')}?`, `${b} × ${a}`, [`${b + 1} × ${a}`, `${b - 1} × ${a}`, `${a} × ${a === b + 2 ? a + 2 : b + 2}`], `El ${a} sale ${b} veces: ${b} × ${a} = ${a * b}.`); },
  () => { const a = rnd(3, 9), b = rnd(3, 9); return a === b ? grupos3() : num(`Si ${a} × ${b} = ${a * b}, ¿cuánto es ${b} × ${a}?`, a * b, [a + b, a * b + a, a * b - b], 'Al cambiar el orden, el resultado es el mismo.'); });
const mental3 = uno(() => { const a = rnd(12, 78) * 10, b = rnd(2, 9) * 10; return num(`${a} + ${b} = ?`, a + b, [a + b + 10, a + b - 10, a + b + 100], `Piensa en decenas: ${a / 10} + ${b / 10} = ${(a + b) / 10}. Son ${a + b}.`); },
  () => { const a = rnd(2, 9), k = pick([10, 100]); return num(`${a * 3} × ${k} = ?`, a * 3 * k, [a * 3 * k * 10, a * 3 + k, a * 3 * k / 10], `Al multiplicar por ${k} se ${k === 10 ? 'añade un cero' : 'añaden dos ceros'}.`); },
  () => { const a = rnd(125, 890), b = pick([99, 100, 9]); return num(`${a} + ${b} = ?`, a + b, [a + b + 1, a + b - 1, a + b + 10], b === 100 ? 'Solo cambia la cifra de las centenas.' : `Suma ${b + 1} y quita 1: ${a + b + 1} − 1 = ${a + b}.`); },
  () => { const a = rnd(2, 9), b = rnd(2, 9); return num(`${a} × ${b * 10} = ?`, a * b * 10, [a * b, a * b * 100, a * b * 10 + 10], `${a} × ${b} = ${a * b}. Con el cero, ${a * b * 10}.`); });
const inversas = uno(() => { const a = rnd(3, 9), b = rnd(2, 9); return num(`¿Qué número falta? ${a} × ___ = ${a * b}`, b, [b + 1, b - 1, a * b - a], `${a} × ${b} = ${a * b}. También: ${a * b} ÷ ${a} = ${b}.`); },
  () => { const a = rnd(3, 9), b = rnd(3, 9); return a === b ? inversas() : mc(`Si ${a} × ${b} = ${a * b}, ¿qué división es verdad?`, `${a * b} ÷ ${a} = ${b}`, [`${a * b} ÷ ${a} = ${a}`, `${a * b} ÷ ${b} = ${b}`, `${a} ÷ ${b} = ${a * b}`], 'Dividir deshace lo que hace multiplicar.'); },
  () => { const a = rnd(120, 500), b = rnd(110, 400); return num(`¿Qué número falta? ___ − ${b} = ${a}`, a + b, [Math.abs(a - b), a + b + 10, a + b - 100], `Se hace al revés: ${a} + ${b} = ${a + b}.`); });
const division3 = uno(() => { const b = rnd(2, 9), c = rnd(2, 9), n = b * c, [k, v] = pick([['dividendo', n], ['divisor', b], ['cociente', c]]); return new Set([n, b, c]).size < 3 ? division3() : num(`En ${n} ÷ ${b} = ${c}, ¿qué número es el ${k}?`, v, [n, b, c].filter(x => x !== v), `Dividendo: lo que se reparte (${n}). Divisor: entre cuántos (${b}). Cociente: lo que toca (${c}).`, { escribir: false }); },
  () => { const b = rnd(3, 6), c = rnd(3, 9), r = rnd(1, b - 1), n = b * c + r; return num(`Repartes ${n} cromos entre ${b} niños, a partes iguales. ¿Cuántos sobran?`, r, [c, b, r + 1, r - 1], `${b} × ${c} = ${b * c}. De ${b * c} a ${n} ${r === 1 ? 'sobra 1' : `sobran ${r}`}.`); },
  () => mc('¿Cómo se llama lo que sobra en una división?', 'Resto', ['Cociente', 'Divisor', 'Dividendo'], 'El resto siempre es menor que el divisor.'));
const queCuenta3 = () => { const a = rnd(3, 9), b = rnd(3, 9), n = pick(NOM), [p, c, f, w] = pick([
  [`Hay ${a} cajas con ${b} pinturas cada una. ¿Cuántas pinturas hay?`, `${a} × ${b}`, [`${a} + ${b}`, `${a * b} ÷ ${b}`, `${a} − ${b}`], 'Son grupos iguales: se multiplica.'],
  [`${n} reparte ${a * b} caramelos entre ${a} amigos, a partes iguales. ¿Cuántos van para cada uno?`, `${a * b} ÷ ${a}`, [`${a * b} × ${a}`, `${a * b} − ${a}`, `${a * b} + ${a}`], 'Repartir a partes iguales es dividir.'],
  [`${n} tiene ${a * b} fotos y borra ${a}. ¿Cuántas quedan?`, `${a * b} − ${a}`, [`${a * b} ÷ ${a}`, `${a * b} + ${a}`, `${a * b} × ${a}`], 'Al borrar, quedan menos: se resta.'],
  [`${n} lee ${a} páginas cada día. ¿Cuántas lee en ${b} días?`, `${a} × ${b}`, [`${a} + ${b}`, `${a * b} ÷ ${a}`, `${a * b} − ${b}`], 'Cada día lee las mismas: se multiplica.'],
  [`Metes ${a * b} huevos en cajas de ${b}. ¿Cuántas cajas llenas?`, `${a * b} ÷ ${b}`, [`${a * b} × ${b}`, `${a * b} − ${b}`, `${a * b} + ${b}`], 'Se cuentan los grupos que salen: se divide.']]); return mc(`${p} ¿Qué cuenta haces?`, c, f, w); };
const redondeo3 = uno(() => { const n = rnd(11, 98) * 10 + pick([1, 2, 3, 4, 6, 7, 8, 9]), c = Math.round(n / 10) * 10; return num(`¿Qué decena está más cerca de ${n}?`, c, [c + 10, c - 10, c + 100], `${n} está entre ${Math.floor(n / 10) * 10} y ${Math.ceil(n / 10) * 10}. La más cercana es ${c}.`, { escribir: false }); },
  () => { const n = rnd(1, 9) * 100 + pick([rnd(5, 44), rnd(56, 95)]), c = Math.round(n / 100) * 100; return num(`¿Qué centena está más cerca de ${n}?`, c, [c + 100, c - 100, c + 50].filter(x => x > 0), `${n} está entre ${Math.floor(n / 100) * 100} y ${Math.ceil(n / 100) * 100}. La más cercana es ${c}.`, { escribir: false }); },
  () => { const a = rnd(2, 7) * 100 + pick([-2, -1, 1, 2]), b = rnd(1, 2) * 100 + pick([-2, -1, 1, 2]), c = Math.round((a + b) / 100) * 100; return num(`Sin hacer la cuenta: ${a} + ${b} es más o menos…`, c, [c + 200, c - 200, c + 100].filter(x => x > 0), `${a} es casi ${Math.round(a / 100) * 100} y ${b}, casi ${Math.round(b / 100) * 100}. Juntos, unos ${c}.`, { escribir: false }); });
const series3 = () => { const p = pick([3, 4, 6, 25, 50, 100, 250]), baja = Math.random() < .35, a = baja ? p * rnd(6, 9) : p * rnd(1, 5), s = [0, 1, 2, 3].map(i => a + (baja ? -1 : 1) * i * p), c = a + (baja ? -4 : 4) * p; return num(`¿Qué número sigue? ${s.join(', ')}, ___`, c, [c + 1, c + p, c - 1, s[3]], `Va de ${p} en ${p}${baja ? ', hacia atrás' : ''}: ${s[3]} ${baja ? '−' : '+'} ${p} = ${c}.`); };
export const MATES5 = [['números hasta 9999', leer9999, 'leer9999', MIN], ['ordenar números grandes', orden4, 'orden4', MIN], ['multiplicar es sumar grupos', grupos3, 'grupos3', MIN], ['elegir la cuenta', queCuenta3, 'queCuenta3', MIN], ['el número que falta', inversas, 'inversas', MIN], ['las partes de la división', division3, 'division3', MIN], ['cálculo mental', mental3, 'mental3', MIN], ['redondear', redondeo3, 'redondeo3', MIN], ['series', series3, 'series3', DES]];

const fraccion3 = uno(() => { const b = rnd(3, 12), [x, y] = shuffle([...Array(b - 1)].map((_, i) => i + 1)).slice(0, 2); return mc(`¿Qué signo va en medio? ${x}/${b} ___ ${y}/${b}`, x > y ? MAYOR : MENOR, [MAYOR, MENOR, '='], `Las partes son iguales: gana quien tiene más. ${Math.max(x, y)} partes son más que ${Math.min(x, y)}.`); },
  () => { const [b, w] = pick([[2, 'un medio'], [3, 'un tercio'], [4, 'un cuarto'], [5, 'un quinto'], [6, 'un sexto'], [8, 'un octavo'], [10, 'un décimo']]); return mc(`¿Cómo se escribe «${w}»?`, `1/${b}`, [`${b}/1`, `1/${b + 1}`, `2/${b + 2}`], `Una parte de ${b} partes iguales: 1/${b}.`); },
  () => { const b = rnd(4, 12), a = rnd(1, b - 1); return mc(`Una pizza tiene ${b} trozos iguales y te comes ${a}. ¿Qué parte queda?`, `${b - a}/${b}`, [`${a}/${b}`, `${b}/${b - a}`, `${b - a}/${b + 1}`], `Quedan ${b - a} de ${b} trozos: ${b - a}/${b}.`); },
  () => { const b = rnd(3, 12); return mc('¿Qué número está abajo en una fracción?', 'Las partes en que se divide', ['Las partes que cojo', 'Lo que sobra'], `En 2/${b}, el ${b} dice que hay ${b} partes iguales. Se llama denominador.`); });
const poligonos = uno(() => { const [n, l] = pick([['triángulo', 3], ['cuadrado', 4], ['rectángulo', 4], ['rombo', 4], ['pentágono', 5], ['hexágono', 6]]); return num('¿Cuántos lados tiene esta figura?', l, [l + 1, l - 1, l + 2], `Es un ${n}: tiene ${l} lados y ${l} vértices.`, { fig: ['forma', n] }); },
  () => { const L = ['triángulo', 'cuadrado', 'rectángulo', 'rombo', 'pentágono', 'hexágono', 'círculo'], n = pick(L), W = { triángulo: 'Tres lados.', cuadrado: 'Cuatro lados iguales y cuatro esquinas rectas.', rectángulo: 'Lados iguales de dos en dos y esquinas rectas.', rombo: 'Cuatro lados iguales, sin esquinas rectas.', pentágono: 'Cinco lados.', hexágono: 'Seis lados.', círculo: 'No tiene lados.' }; return mc('¿Cómo se llama esta figura?', may(n), L.map(may), W[n], { fig: ['forma', n] }); },
  banco(`
¿Qué figura tiene cuatro lados iguales y cuatro esquinas rectas? | Cuadrado | Triángulo | Círculo | Pentágono | Es un cuadrado. El rombo no tiene las esquinas rectas.
¿Cuál NO es un polígono? | El círculo | El triángulo | El hexágono | El rombo | Los polígonos tienen lados rectos. El círculo es curvo.
Juntas dos cuadrados iguales por un lado. ¿Qué figura sale? | Un rectángulo | Un triángulo | Un círculo | Un pentágono | Es el doble de largo que de alto.
Cortas un cuadrado de esquina a esquina. ¿Qué sale? | Dos triángulos | Dos círculos | Dos rombos | Cuatro cuadrados | La línea que va de esquina a esquina se llama diagonal.
¿Cómo se llama la esquina de un polígono? | Vértice | Lado | Cara | Centro | En el vértice se juntan dos lados.`));
const litros = uno(() => { const k = rnd(2, 8), [G, p, f] = pick([['litros', 'mililitros', 1000], ['kilos', 'gramos', 1000], ['kilómetros', 'metros', 1000], ['metros', 'centímetros', 100], ['centímetros', 'milímetros', 10]]); return num(`¿Cuántos ${p} son ${k} ${G}?`, k * f, [k * f * 10, k * f / 10, k + f], `1 ${{ litros: 'litro', kilos: 'kilo', kilómetros: 'kilómetro', metros: 'metro', centímetros: 'centímetro' }[G]} son ${f} ${p}. ${k} × ${f} = ${k * f}.`); }, banco(`
¿Cuánto pesa más o menos una manzana? | 200 gramos | 200 kilos | 2 gramos | 20 kilos | Cinco manzanas pesan más o menos un kilo.
¿Cuánta agua cabe más o menos en un vaso? | 200 mililitros | 20 litros | 2 mililitros | 200 litros | Con cinco vasos llenas una botella de un litro.
¿Cuánto mide de alto más o menos una puerta? | 2 metros | 2 centímetros | 20 metros | 2 kilómetros | Un adulto pasa sin agacharse.
¿Qué mide más o menos 1 centímetro? | El ancho de un dedo | Un brazo | Una mesa | Un coche | Y un milímetro es la rayita más pequeña de la regla.
¿Qué unidad usas para ir de Murcia a Madrid? | Kilómetros | Centímetros | Gramos | Litros | Las distancias largas se miden en kilómetros.
¿Qué es medio kilo? | 500 gramos | 50 gramos | 100 gramos | 5000 gramos | Un kilo son 1000 gramos y la mitad son 500.
¿Qué es medio litro? | 500 mililitros | 50 mililitros | 100 mililitros | 5000 mililitros | Un litro son 1000 mililitros y la mitad son 500.`));
const compras3 = uno(() => { const l = shuffle([['un cuaderno', 5 * rnd(20, 50)], ['un boli', 5 * rnd(12, 30)], ['una goma', 5 * rnd(6, 18)]]).slice(0, 2), t = l[0][1] + l[1][1]; return mc(`Compras ${l[0][0]} por ${euros(l[0][1])} y ${l[1][0]} por ${euros(l[1][1])}. ¿Cuánto pagas?`, euros(t), [t + 100, t + 10, Math.abs(l[0][1] - l[1][1]), t - 10].filter(x => x > 0 && x !== t).map(euros), `Suma euros con euros y céntimos con céntimos: ${euros(t)}.`); },
  () => { const p = pick([1, 2, 3, 4]) * 100 + pick([50, 20, 80, 0]), c = 500 - p; return mc(`Algo cuesta ${euros(p)} y pagas con un billete de 5 €. ¿Cuánto te devuelven?`, euros(c), [c + 100, c + 50, p, c + 10].filter(x => x !== c).map(euros), `De ${euros(p)} a 5,00 € van ${euros(c)}.`); },
  () => { const k = rnd(2, 9); return num(`¿Cuántos céntimos son ${k} euros?`, k * 100, [k * 10, k * 1000, k + 100], `1 euro son 100 céntimos. ${k} × 100 = ${k * 100}.`); },
  () => { const s = rnd(2, 5), m = rnd(3, 8); return num(`${pick(NOM)} ahorra ${s} € cada semana. ¿Cuánto tendrá en ${m} semanas?`, s * m, [s + m, s * m + s, s * m - s], `${m} × ${s} = ${s * m} €.`); });
const duracion = uno(() => { const h = rnd(9, 18) * 60 + pick([0, 15, 30, 45]), d = pick([15, 20, 30, 45, 60, 90]), f = h + d; return mc(`Un partido empieza a las ${hora(h)} y dura ${d} minutos. ¿A qué hora acaba?`, hora(f), [f + 15, f - 10, f + 60, f + 30].map(hora), `${d} minutos después de las ${hora(h)} son las ${hora(f)}.`); },
  () => { const h = rnd(9, 18) * 60 + pick([0, 15, 30]), d = pick([15, 20, 30, 45]); return num(`Entras a las ${hora(h)} y sales a las ${hora(h + d)}. ¿Cuántos minutos has estado?`, d, [d + 15, d + 10, d - 5], `De ${hora(h)} a ${hora(h + d)} van ${d} minutos.`); }, banco(`
¿Cuántos minutos tiene una hora? | 60 | 100 | 24 | 30 | Media hora son 30 minutos.
¿Cuántos minutos son un cuarto de hora? | 15 | 25 | 4 | 40 | 60 entre 4 son 15.
¿Cuántas horas tiene un día? | 24 | 12 | 60 | 7 | La aguja corta da dos vueltas cada día.
¿Cuántos meses tiene un año? | 12 | 10 | 7 | 24 | De enero a diciembre.
¿Cuántos días tiene un año normal? | 365 | 100 | 300 | 12 | Los años bisiestos tienen 366.
¿Cuántos días son dos semanas? | 14 | 10 | 12 | 20 | Cada semana tiene 7 días.
¿Cuántos meses dura un trimestre? | 3 | 4 | 6 | 2 | Un año tiene cuatro trimestres.
¿Qué hora es si el reloj marca las 17:00? | Las 5 de la tarde | Las 7 de la tarde | Las 5 de la mañana | Las 3 de la tarde | Después de las 12 del mediodía, resta 12: 17 menos 12 son 5.`));
const FRUTA = [['Pera', 'Uva', 'Kiwi', 'Fresa'], ['Tenis', 'Judo', 'Fútbol', 'Danza'], ['Lunes', 'Martes', 'Jueves', 'Viernes']];
const moda3 = () => { const s = pick(FRUTA), v = shuffle([2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 4), fig = { fig: ['barras', ...s.flatMap((x, i) => [x, v[i]])] }, M = v.indexOf(Math.max(...v)), i = rnd(0, 3), j = (i + rnd(1, 3)) % 4, a = v[i] > v[j] ? i : j, b = a === i ? j : i; return pick([() => mc('¿Cuál es la moda, el dato que más sale?', s[M], s, `La barra más alta es la de ${s[M]}: ${v[M]}.`, fig),
  () => num(`¿Cuántos hay en total entre ${s[i]} y ${s[j]}?`, v[i] + v[j], [v[a] - v[b], v[i] + v[j] + 1, v[a]], `${v[i]} + ${v[j]} = ${v[i] + v[j]}.`, fig), () => num(`¿Cuántos más hay en ${s[a]} que en ${s[b]}?`, v[a] - v[b], [v[a], v[a] + v[b], v[a] - v[b] + 1], `${v[a]} − ${v[b]} = ${v[a] - v[b]}.`, fig)])(); };
const azar3 = uno(() => { const a = rnd(5, 9), b = rnd(1, 3), [x, y] = shuffle(['rojas', 'azules', 'verdes']).slice(0, 2); return mc(`En una bolsa hay ${a} bolas ${x} y ${b} de otro color. Sacas una sin mirar. ¿Qué es más fácil?`, `Que sea de las ${x}`, ['Que sea del otro color', 'Es igual de fácil'], `Hay más ${x}: ${a} frente a ${b}.`); },
  () => { const a = rnd(2, 7), c = pick(['rojas', 'azules']); return mc(`En una bolsa hay solo ${a} bolas ${c}. ¿Cómo es sacar una bola verde?`, 'Imposible', ['Seguro', 'Posible'], `No hay ninguna verde: no puede pasar.`); }, banco(`
Tiras un dado normal. ¿Cómo es que salga un número menor que 7? | Seguro | Posible | Imposible | Todos los números del dado son del 1 al 6.
Tiras un dado normal. ¿Cómo es que salga un 6? | Posible | Seguro | Imposible | Puede salir, pero hay otras cinco caras.
Tiras una moneda. ¿Qué es más fácil, cara o cruz? | Es igual de fácil | Cara | Cruz | Hay un solo lado de cada.
¿Cómo es que después del lunes venga el martes? | Seguro | Posible | Imposible | Siempre pasa.
¿Cómo es que mañana llueva? | Posible | Seguro | Imposible | Puede llover o no.
Has tirado una moneda tres veces y han salido tres caras. ¿Y ahora? | Puede salir cara o cruz | Saldrá cruz seguro | Saldrá cara seguro | La moneda no recuerda lo que ha salido.`));
const igual3 = uno(() => { const a = rnd(3, 9), b = rnd(2, 6), c = rnd(1, a * b - 1); return num(`¿Qué número falta? ${a} × ${b} = ${c} + ___`, a * b - c, [a * b, a + b, a * b - c + 1], `${a} × ${b} = ${a * b}. De ${c} a ${a * b} van ${a * b - c}.`); },
  () => { const a = rnd(3, 9), b = rnd(3, 9), v = Math.random() < .5, c = a * b, d = v ? 0 : pick([-2, -1, 1, 2]), x = rnd(2, Math.min(9, c + d - 1)); return mc(`¿Qué signo va en medio? ${a} × ${b} ___ ${c + d - x} + ${x}`, v ? '=' : '≠', ['=', '≠'], `En un lado hay ${c} y en el otro, ${c + d}.`); },
  () => { const s = pick(['★', '●', '▲']), a = rnd(4, 15); return num(`${s} + ${s} = ${a * 2}. ¿Cuánto vale ${s}?`, a, [a * 2, a + 1, a - 1], `${a} + ${a} = ${a * 2}.`); });
const DIR = [['a la derecha', 1, 0], ['a la izquierda', -1, 0], ['hacia abajo', 0, 1], ['hacia arriba', 0, -1]];
const mover3 = () => { const dentro = (x, y) => x >= 0 && x < 5 && y >= 0 && y < 4; for (;;) { const x = rnd(0, 4), y = rnd(0, 3), [a, b] = [pick(DIR.slice(0, 2)), pick(DIR.slice(2))], m = rnd(1, 3), k = rnd(1, 2), fx = x + a[1] * m, fy = y + b[2] * k; if (!dentro(fx, fy)) continue; const fin = fy * 5 + fx, r = y * 5 + x, o = shuffle([...Array(20)].map((_, i) => i).filter(i => i !== fin && i !== r)).slice(0, 2), i = rnd(0, 2), q = [...o]; q.splice(i, 0, fin); const c = v => v === 1 ? 'casilla' : 'casillas', giro = Math.random() < .5; const NOMB = ['Casa', 'Flor', 'Sol'];
  return giro ? mc(`El robot avanza ${m} ${c(m)} ${a[0]} y ${k} ${b[0]}. ¿Adónde llega?`, NOMB[i], NOMB, `Cuenta desde la casilla de al lado: llega a ${NOMB[i]}.`, { fig: ['rejilla', r, ...q] })
    : mc(`El robot quiere volver desde ${NOMB[i]} a su casilla. ¿Qué hace?`, `${k} ${DIR.find(d => d[2] === -b[2] && d[2])[0]} y ${m} ${DIR.find(d => d[1] === -a[1] && d[1])[0]}`, [`${k} ${b[0]} y ${m} ${a[0]}`, `${k} ${DIR.find(d => d[2] === -b[2] && d[2])[0]} y ${m} ${a[0]}`, `${k} ${b[0]} y ${m} ${DIR.find(d => d[1] === -a[1] && d[1])[0]}`], 'Para volver se hacen los pasos contrarios.', { fig: ['rejilla', r, ...q] }); } };
const EJES = banco(`
¿Cuántos ejes de simetría tiene un cuadrado? | 4 | 1 | 2 | 0 | Dos de lado a lado y dos de esquina a esquina.
¿Cuántos ejes de simetría tiene un rectángulo que no es cuadrado? | 2 | 4 | 1 | 0 | De esquina a esquina no vale: al doblarlo no coincide.
¿Qué letra es igual a los dos lados de una línea de arriba abajo? | A | F | G | R | Si doblas la A por el medio, coincide.
¿Qué letra NO tiene ningún eje de simetría? | F | A | H | O | Por donde dobles la F, no coincide.
Mueves un dibujo a la derecha, sin girarlo ni cambiarlo. ¿Qué has hecho? | Una traslación | Una simetría | Un giro | Una ampliación | Trasladar es llevar de un sitio a otro.
Te miras en un espejo. ¿Qué es tu imagen? | Una simetría | Una traslación | Una suma | Un giro | El espejo hace de eje.
Las baldosas del suelo se repiten iguales una al lado de otra. ¿Qué es? | Una traslación | Una simetría | Un giro | Una resta | El mismo dibujo se va moviendo.
¿Qué tiene un eje de simetría? | Una mariposa | Un guante | Un número 7 | Una letra F | Sus dos alas son iguales, como en un espejo.
Doblas un papel, recortas media luna junto al doblez y lo abres. ¿Cómo es la figura? | Igual a los dos lados | Distinta a cada lado | Más pequeña por la derecha | El doblez es el eje de simetría.`);
const BUCLE = uno(() => { const a = rnd(2, 5), b = rnd(2, 6); return num(`Un robot hace: «Repite ${a} veces: avanza ${b} pasos». ¿Cuántos pasos da?`, a * b, [a + b, a * b + b, b], `${a} veces ${b}: ${a} × ${b} = ${a * b}.`); },
  () => { const a = rnd(2, 4), b = rnd(3, 6), c = rnd(1, 2); return num(`«Repite ${a} veces: avanza ${b} y retrocede ${c}». ¿A cuántos pasos está del principio?`, a * (b - c), [a * b, a * (b + c), a * (b - c) + 1], `Cada vez adelanta ${b - c}. ${a} × ${b - c} = ${a * (b - c)}.`); },
  () => { const n = rnd(2, 9), k = rnd(2, 5), s = rnd(1, 6); return num(`Una máquina multiplica por ${k} y después suma ${s}. Metes un ${n}. ¿Qué sale?`, n * k + s, [n * k, n + k + s, (n + s) * k], `${n} × ${k} = ${n * k}. ${n * k} + ${s} = ${n * k + s}.`); },
  () => { const n = rnd(10, 60); return mc(`«Si el número es mayor que 30, di ROJO. Si no, di AZUL». Sale el ${n}. ¿Qué dices?`, n > 30 ? 'Rojo' : 'Azul', ['Rojo', 'Azul'], `${n} ${n > 30 ? 'es' : 'no es'} mayor que 30.`); });
const parteDe = uno(() => { const [b, w] = pick([[2, 'La mitad'], [3, 'Un tercio'], [4, 'Un cuarto'], [5, 'Un quinto'], [10, 'Un décimo']]), c = rnd(2, 10); return num(`¿Cuánto es ${w.toLowerCase()} de ${b * c}?`, c, [c + 1, b * c - b, c * 2, b], `${b * c} ÷ ${b} = ${c}.`); },
  () => { const c = rnd(2, 9), b = pick([3, 4]); return num(`En clase hay ${b * c} niños y ${b === 3 ? 'un tercio' : 'un cuarto'} lleva gafas. ¿Cuántos NO llevan gafas?`, b * c - c, [c, b * c, b * c - c + 1], `Llevan gafas ${b * c} ÷ ${b} = ${c}. Los demás son ${b * c - c}.`); });
const doble3 = () => { const a = rnd(3, 8), b = rnd(3, 9), c = rnd(2, 9), n = pick(NOM); return pick([() => num(`${n} compra ${a} sobres de ${b} cromos y ya tenía ${c}. ¿Cuántos cromos tiene ahora?`, a * b + c, [a * b, a + b + c, a * (b + c)], `${a} × ${b} = ${a * b}. ${a * b} + ${c} = ${a * b + c}.`),
  () => { const p = rnd(2, 5); return num(`${n} tiene 50 €. Compra ${p} camisetas de ${b} €. ¿Cuánto dinero le queda?`, 50 - p * b, [p * b, 50 - b, 50 + p * b], `${p} × ${b} = ${p * b}. 50 − ${p * b} = ${50 - p * b}.`); },
  () => { const s = rnd(1, Math.min(8, a * b - 1)), t = a * b; return num(`Hay ${t + s} fresas. Se tiran ${s} y las demás se reparten en ${a} platos iguales. ¿Cuántas hay en cada plato?`, b, [b + 1, t, b - 1], `${t + s} − ${s} = ${t}. ${t} ÷ ${a} = ${b}.`); }])(); };
export const MATES6 = [['comparar fracciones', fraccion3, 'fraccion3', MIN], ['polígonos', poligonos, 'poligonos', MIN], ['litros, kilos y metros', litros, 'litros', MIN], ['euros y céntimos', compras3, 'compras3', MIN], ['cuánto dura', duracion, 'duracion', MIN], ['el dato que más sale', moda3, 'moda3', MIN], ['más fácil, menos fácil', azar3, 'azar3', MIN], ['igual a los dos lados', igual3, 'igual3', MIN], ['seguir y deshacer un camino', mover3, 'mover3', MIN], ['simetría y traslación', EJES, 'ejes', DES], ['repite, si… y máquinas', BUCLE, 'bucles3', DES], ['la mitad, un tercio, un cuarto', parteDe, 'parteDe', EXT], ['problemas de dos cuentas', doble3, 'doble3', EXT]];

// ---------- Lengua ----------
const OIR3 = `
El mercadillo se ha pasado del martes al jueves porque el martes es fiesta. | ¿Qué día hay mercadillo? | El jueves | El martes | El lunes | El sábado
Para ir a la biblioteca, sigue recto, gira a la izquierda en la fuente y verás una puerta azul. | ¿Dónde hay que girar? | En la fuente | En la puerta azul | En el semáforo | En el parque
Marta quería una bici, pero le han regalado unos patines y está encantada. | ¿Qué le han regalado? | Unos patines | Una bici | Un casco | Un balón
Atención: el tren con destino a Cartagena saldrá con diez minutos de retraso por el andén dos. | ¿Qué le pasa al tren? | Sale más tarde | Sale antes | No sale | Ya ha salido
Hugo ha llegado empapado, con el paraguas roto y los zapatos llenos de barro. | ¿Qué tiempo hacía? | Llovía y hacía viento | Hacía sol | Había niebla | Nevaba
Primero batimos los huevos, luego añadimos la harina y al final el chocolate. | ¿Qué se echa después de los huevos? | La harina | El chocolate | El azúcar | La leche
La tortuga vive más de ochenta años. El ratón, unos dos. | ¿Qué animal vive menos? | El ratón | La tortuga | Los dos igual | No se dice
Los alumnos de tercero traerán el bocadillo, y los de cuarto, la bebida. | ¿Qué traen los de tercero? | El bocadillo | La bebida | El postre | Los platos
No olvides regar las plantas, pero solo las del balcón: las de dentro ya están regadas. | ¿Qué plantas hay que regar? | Las del balcón | Las de dentro | Todas | Ninguna
Mi abuelo era cartero. Repartía las cartas en bicicleta, aunque nevase. | ¿Cómo iba su abuelo al trabajo? | En bicicleta | A pie | En moto | En coche`.trim().split('\n').map(x => x.split('|').map(y => y.trim()));
const escuchar3 = () => { const [t, p, c, ...f] = pick(OIR3); return mc(`Escucha. ${p}`, c, f, `Decía: «${t}»`, { decir: `${t} ${p}`, oir: true }); };
const IDEA = lecturas(`
# Las abejas son muy importantes. Al ir de flor en flor llevan el polen de unas a otras. Gracias a ellas nacen muchos frutos.
¿Cuál es la idea principal? | Las abejas ayudan a que nazcan frutos | Las flores huelen bien | Las abejas pican | El polen es amarillo | Lo demás explica por qué son importantes.
¿Qué título le va mejor? | Las abejas, unas grandes ayudantes | Un día en la playa | Cómo hacer un ramo | Los frutos secos | El título resume de qué habla el texto.
# Nora metió la mano en la mochila. No estaba. Miró debajo de la mesa, en el abrigo y en el pasillo. «Mamá me va a preguntar por él», pensó. Tenía frío en el cuello.
¿Qué ha perdido Nora seguramente? | La bufanda, que es de cuello | El almuerzo | El libro | Un zapato | Lo dice con pistas: tiene frío en el cuello.
¿Cómo se siente Nora? | Preocupada | Contenta | Aburrida | Orgullosa | Busca por todas partes y piensa en su madre.
# El camello puede pasar muchos días sin beber. En las jorobas no guarda agua, sino grasa. Esa grasa le da energía cuando no hay comida.
¿Qué guarda el camello en las jorobas? | Grasa | Agua | Arena | Leche | El texto lo dice: grasa, no agua.
¿Para qué le sirve la grasa? | Para tener energía sin comer | Para nadar | Para dar sombra | Para correr menos | Está en la última frase.
# Todos los vecinos trajeron algo: sillas, tortilla, limonada y una guitarra. A las diez, la calle parecía otra. Nadie miraba el móvil.
¿De qué trata el texto? | De una fiesta entre vecinos | De una mudanza | De un atasco | De una tienda | Hay comida, música y vecinos juntos.
«Nadie miraba el móvil.» ¿Qué quiere decir? | Que lo estaban pasando bien | Que no tenían móvil | Que estaba prohibido | Que no había luz | No lo dice, pero se entiende.
# Aviso: la piscina cerrará el viernes por limpieza. El sábado abrirá a la hora de siempre. Disculpen las molestias.
¿Cuándo no se puede ir a la piscina? | El viernes | El sábado | Todo el mes | Nunca | Ese día cierra por limpieza.
¿Qué clase de texto es? | Un aviso | Un cuento | Un poema | Una receta | Informa de algo a mucha gente.
# Los pulpos tienen tres corazones y la sangre azul. Además, son muy listos: algunos abren botes para comerse lo que hay dentro.
¿Qué prueba que los pulpos son listos? | Que algunos abren botes | Que tienen sangre azul | Que tienen tres corazones | Que viven en el mar | Es el ejemplo que da el texto.
¿Cuál es el tema del texto? | Cómo son los pulpos | La pesca | Los botes de cristal | El corazón humano | Todas las frases hablan de los pulpos.`);
const DICC = banco(`
¿Cómo buscas «corrieron» en el diccionario? | Correr | Corrieron | Corriendo | Carrera | Los verbos se buscan acabados en -ar, -er o -ir.
¿Cómo buscas «gatas» en el diccionario? | Gato | Gatas | Gatos | Gatear | Los nombres se buscan en singular y, si se puede, en masculino.
¿Qué va antes en el diccionario? | Mano | Mapa | Mar | Mesa | Empiezan igual: mira la tercera letra. La n va antes que la p y la r.
¿Qué va después de «lobo» en el diccionario? | Luna | Lana | Leche | Lima | La u va después de la o.
Una palabra tiene dos números en el diccionario: 1 y 2. ¿Qué quiere decir? | Que tiene dos significados | Que está en dos páginas | Que se dice dos veces | Que tiene dos letras | Lee los dos y elige el que va con tu frase.
¿Qué te dice el diccionario de una palabra? | Lo que significa y cómo se escribe | Quién la inventó siempre | Cuánto cuesta | Dónde vive | También dice si es nombre, verbo o adjetivo.
Buscas «zumo». ¿Por dónde abres el diccionario? | Por el final | Por el principio | Por la mitad | Por la portada | La z es la última letra.
¿Entre qué palabras está «pera»? | Pato y piña | Oso y oveja | Rana y rosa | Piña y pozo | Pa, pe, pi: la e va entre la a y la i.
No entiendes una palabra al leer. ¿Qué haces primero? | Mirar si la frase me da una pista | Cerrar el libro | Saltarme la página | Inventármela | Si no se entiende, la busco en el diccionario.
¿Cómo buscas «rojas» en el diccionario? | Rojo | Rojas | Rojizo | Roja | Los adjetivos se buscan en masculino y singular.`);
const COMAS = banco(`
¿Dónde van bien las comas? | Compré pan, leche, queso y uvas. | Compré, pan leche queso y uvas. | Compré pan leche, queso, y, uvas. | En una lista, las comas separan. Antes de «y» no se pone.
«Me gustan el fútbol__ el tenis y el judo.» ¿Qué signo falta? | , | . | ? | : | Separa las cosas de una lista.
¿Qué signo va antes de una lista: «Necesito tres cosas__ papel, tijeras y cola»? | : | , | ? | ! | Los dos puntos avisan de que viene la lista.
¿Qué se pone al acabar un párrafo y empezar otro? | Punto y aparte | Una coma | Dos puntos | Nada | Después se sigue en otra línea.
Si sigues hablando de lo mismo en la misma línea, usas… | punto y seguido | punto final | dos puntos | un guion | El punto final es para acabar el texto.
«Leo__ ven aquí.» ¿Qué signo falta? | , | . | : | ? | Cuando llamas a alguien, su nombre se separa con coma.
¿Qué signo empieza lo que dice un personaje en un cuento? | La raya — | La coma | El punto | Los paréntesis | —¿Quién es? —preguntó el lobo.
¿Qué va después de un punto? | Una mayúscula | Una minúscula | Otro punto | Una coma | Siempre se empieza con mayúscula.
«Querida abuela__» en una carta. ¿Qué signo se pone? | : | . | ? | ! | El saludo de una carta acaba en dos puntos.
¿Para qué sirve la coma al leer? | Para hacer una pausa corta | Para gritar | Para parar mucho rato | Para leer más deprisa | El punto marca una pausa más larga.`);
const NOMADJ = [['niño', 'm', 's'], ['casas', 'f', 'p'], ['perros', 'm', 'p'], ['camisa', 'f', 's'], ['zapatos', 'm', 'p'], ['mesa', 'f', 's'], ['cuaderno', 'm', 's'], ['flores', 'f', 'p'], ['coche', 'm', 's'], ['calles', 'f', 'p'], ['árboles', 'm', 'p'], ['mano', 'f', 's'], ['mapa', 'm', 's'], ['aguas', 'f', 'p']], ADJ = ['limpi', 'roj', 'bonit', 'pequeñ', 'nuev', 'blanc'];
const concordar = uno(() => { const [w, g, n] = pick(NOMADJ), a = pick(ADJ), f = (x, y) => a + (x === 'm' ? 'o' : 'a') + (y === 'p' ? 's' : ''); return mc(`¿Qué va bien con «${w}»?`, f(g, n), ['m', 'f'].flatMap(x => ['s', 'p'].map(y => f(x, y))), `«${may(w)}» es ${g === 'm' ? 'masculino' : 'femenino'} y ${n === 's' ? 'singular' : 'plural'}: ${w} ${f(g, n)}.`); }, banco(`
«Los niños ______ en el patio.» ¿Qué va bien? | juegan | juega | juego | jugamos | Son varios: ellos juegan.
«Mi hermana y yo ______ al cine.» ¿Qué va bien? | vamos | van | voy | va | Mi hermana y yo somos «nosotros».
«La gente ______ contenta.» ¿Qué va bien? | está | están | estamos | estoy | «Gente» son muchas personas, pero es una palabra en singular.
¿Qué frase está bien? | Las gatas son negras. | Las gatas es negras. | Las gatas son negros. | Las gata son negras. | Todo tiene que ir en femenino y plural.
¿Qué frase está bien? | El agua está fría. | El agua está frío. | La agua está fría. | Los agua están fríos. | «Agua» es femenina, aunque en singular lleve «el».
«Tú y Leo ______ muy altos.» ¿Qué va bien? | sois | son | somos | eres | Tú y Leo sois «vosotros».`));
const DESCR = banco(`
¿Qué frase describe mejor a un perro? | Es pequeño, marrón y tiene las orejas caídas. | El perro ladró ayer. | ¡Qué perro! | Ven, perro. | Describir es decir cómo es.
Describes a tu amiga. ¿Qué dices primero? | Quién es | De qué color son sus calcetines | Qué cenó ayer | Dónde está su calle | De lo general a los detalles.
¿Qué palabras ayudan a describir? | Los adjetivos: alto, suave, rojo | Los números de página | Las comas | Los nombres de las calles | Dicen cómo son las cosas.
Describes tu habitación. ¿Qué orden ayuda? | De la puerta a la ventana | Al azar | Del ayer al mañana | De la A a la Z | Así el que lee se la imagina.
«Tiene cuatro patas, respaldo y sirve para sentarse.» ¿Qué se describe? | Una silla | Una mesa | Una cama | Un caballo | El respaldo es la pista.
«Es alargada, amarilla por fuera y blanca por dentro.» ¿Qué se describe? | Un plátano | Una sandía | Una naranja | Una fresa | Hay que pelarlo para ver lo blanco.
¿Qué dice cómo es una persona por dentro? | Es generosa y tranquila | Tiene el pelo rizado | Lleva gafas | Mide un metro | Eso es su carácter.
¿Qué dice cómo es una persona por fuera? | Tiene el pelo corto y pecas | Es muy paciente | Es valiente | Le gusta ayudar | Es lo que se ve.
Quieres que imaginen el mar. ¿Qué escribes? | El agua brillaba y olía a sal | Había mar | Fui al mar | El mar es el mar | Usa los sentidos: qué ves, qué hueles, qué oyes.`);
const GUE = (() => { const l = `
pin__ino | que vive en el hielo | gü
ci__eña | hace nidos en las torres | gü
para__as | para la lluvia | gu
__itarra | tiene cuerdas | gu
ju__ete | para jugar | gu
hormi__ero | casa de hormigas | gu
__erra | lo contrario de paz | gu
ver__enza | te pone la cara roja | gü
__epardo | corre muchísimo | gu
man__era | para regar | gu
bilin__e | que habla dos lenguas | gü
á__ila | ave grande | gu
para__ero | donde se dejan los paraguas mojados | gü
se__ir | no parar | gu${GUE_MAS}`.trim().split('\n').map(x => x.split('|').map(y => y.trim())); return () => { const [w, p, c] = pick(l); return mc(`¿Qué falta en «${w}»? (${p})`, c, ['gu', 'gü'], `«${may(w.replace('__', c))}»: ${c === 'gü' ? 'la u suena, por eso lleva dos puntitos' : /__[ei]/.test(w) ? 'la u no suena' : 'delante de a, la u suena sin puntitos'}.`); }; })();
const FINDZ = (() => { const l = ('pare_ d paredes;pe_ z peces;ciuda_ d ciudades;lápi_ z lápices;verda_ d verdades;lu_ z luces;re_ d redes;feli_ z felices;amista_ d amistades;vo_ z voces;nari_ z narices;céspe_ d céspedes;arro_ z arroces;cru_ z cruces;uste_ d ustedes;' + FINDZ_MAS).split(';').map(x => x.split(' ')); return () => { const [w, c, p] = pick(l); return mc(`¿Cómo acaba «${w}»?`, c, ['d', 'z'], `Piensa en el plural: ${p}. Por eso se escribe «${w.replace('_', c)}».`); }; })();
const CORTE = [['ca', 'mi', 'no'], ['pe', 'rro'], ['car', 'ta'], ['ca', 'lle'], ['ár', 'bol'], ['li', 'bro'], ['mon', 'ta', 'ña'], ['le', 'che'], ['plan', 'ta'], ['es', 'cue', 'la'], ['tra', 'ba', 'jo'], ['ven', 'ta', 'na'], ['pa', 'dre'], ['ma', 'ri', 'po', 'sa'], ['ciu', 'dad'], ...CORTE_MAS.split(';').map(x => x.split('-'))];
const partir = uno(() => { const s = pick(CORTE); return num(`¿Cuántas sílabas tiene «${s.join('')}»?`, s.length, [s.length + 1, s.length - 1, s.join('').length], `${may(s.join(' - '))}: ${s.length}.`, { escribir: false }); }, banco(`
Tienes que partir «perro» al final de la línea. ¿Cómo? | pe-rro | per-ro | p-erro | perr-o | La rr nunca se separa.
Tienes que partir «calle» al final de la línea. ¿Cómo? | ca-lle | cal-le | c-alle | call-e | La ll nunca se separa.
Tienes que partir «coche» al final de la línea. ¿Cómo? | co-che | coc-he | c-oche | coch-e | La ch nunca se separa.
Tienes que partir «carta» al final de la línea. ¿Cómo? | car-ta | ca-rta | c-arta | cart-a | La r va con la primera sílaba.
Tienes que partir «libro» al final de la línea. ¿Cómo? | li-bro | lib-ro | l-ibro | libr-o | «Bro» es una sílaba.
¿Qué signo se pone al partir una palabra al final de la línea? | Un guion | Una coma | Un punto | Una tilde | El trozo que falta va en la línea de abajo.`));
export const LENGUA5 = [['la idea principal', IDEA, 'ideaPrincipal', MIN], ['escuchar y entender', escuchar3, 'escuchar3', MIN], ['el diccionario', DICC, 'diccionario', MIN], ['comas, puntos y dos puntos', COMAS, 'comas', MIN], ['palabras que van de acuerdo', concordar, 'concordar', MIN], ['describir', DESCR, 'describir3', MIN], ['gu, gü', GUE, 'gue3', MIN], ['acabar en d o en z', FINDZ, 'finalDZ', MIN], ['partir palabras', partir, 'partir', DES]];

const NARRA = banco(`
¿Cuáles son las partes de un cuento, en orden? | Principio, nudo y final | Final, nudo y principio | Portada, índice y precio | Título y punto | Primero se presenta, después hay un problema y al final se arregla.
«Había una vez una niña que vivía en un faro.» ¿Qué parte es? | El principio | El nudo | El final | El título | Presenta al personaje y el lugar.
«De pronto, la luz del faro se apagó y un barco se acercaba.» ¿Qué parte es? | El nudo | El principio | El final | El autor | Aparece el problema.
«Y desde entonces, el faro nunca volvió a apagarse.» ¿Qué parte es? | El final | El principio | El nudo | El índice | El problema ya está resuelto.
¿Quién es el protagonista? | El personaje más importante | Quien escribe | El más malo siempre | El que sale una vez | Los demás son personajes secundarios.
¿Quién cuenta lo que pasa en un cuento? | El narrador | El ilustrador | El lector | El librero | A veces es un personaje y a veces una voz de fuera.
«En un bosque muy lejano…» ¿Qué dice esta parte? | El lugar | El protagonista | El problema | El final | Contesta a la pregunta «¿dónde?».
En un cuento, el dragón tiene miedo a volar. ¿Qué es eso? | El problema | El lugar | El título | El final | La historia cuenta cómo lo resuelve.
¿Qué tiempo del verbo se usa casi siempre al contar algo? | El pasado | El futuro | El presente siempre | Ninguno | Llegó, miró, dijo: ya ha pasado.`);
const CONEC = banco(`
«Llovía, ______ nos quedamos en casa.» ¿Qué va bien? | así que | aunque | pero | o | Dice la consecuencia.
«Quería ir, ______ estaba enfermo.» ¿Qué va bien? | pero | porque | así que | entonces | Une dos ideas que chocan.
«No salí ______ estaba nevando.» ¿Qué va bien? | porque | pero | aunque | o | Dice la causa.
«______ me levanto, luego desayuno.» ¿Qué va bien? | Primero | Al final | Sin embargo | Porque | Dice qué va antes.
«Me gustan los perros. ______, me gustan los gatos.» ¿Qué va bien? | Además | Pero no | Al final | En cambio no | Añade algo más.
«Leo es alto. ______, su hermano es bajo.» ¿Qué va bien? | En cambio | Porque | Así que | Además igual | Dice que es distinto.
«Salimos ______ hacía frío.» No nos importó. ¿Qué va bien? | aunque | porque | así que | o | El frío no nos paró.
«¿Quieres zumo ______ agua?» ¿Qué va bien? | o | y no | pero | porque | Hay que elegir.
«Corrí, salté y, ______, me senté a descansar.» ¿Qué va bien? | por último | primero | antes | en cambio | Es lo último que pasa.
¿Qué palabra sirve para poner un ejemplo? | Por ejemplo | Aunque | Entonces | Después | Hay muchos deportes; por ejemplo, el judo.`);
const TEXTOS3 = banco(`
«Mezcla la harina y la leche. Deja reposar 10 minutos.» ¿Qué texto es? | Instrucciones | Una noticia | Un poema | Una carta | Dice qué hacer, paso a paso.
«Ayer se inauguró el nuevo parque de la ciudad.» ¿Qué texto es? | Una noticia | Una receta | Un cuento | Un poema | Cuenta algo que ha pasado de verdad.
¿A qué preguntas contesta una noticia? | Qué, quién, cuándo y dónde | Solo cuánto cuesta | Solo por qué | A ninguna | Así el lector lo entiende todo.
¿Cómo se llama el título de una noticia? | Titular | Portada | Estrofa | Remite | Va con letras grandes.
En un correo, ¿qué pones en «Asunto»? | De qué trata | Mi dirección | Un dibujo | La fecha de ayer | Con pocas palabras, para que se sepa antes de abrirlo.
¿Con qué acaba una carta? | Con una despedida y la firma | Con el saludo | Con el título | Con una receta | Un beso, hasta pronto… y tu nombre.
«El lince es un felino de orejas puntiagudas que vive en el sur de España.» ¿Para qué es el texto? | Para informar | Para hacer reír | Para dar órdenes | Para felicitar | Explica cómo es algo real.
¿Dónde ves de qué trata cada capítulo de un libro? | En el índice | En la contraportada | En el lomo | En la última letra | Dice también la página.
«—¿Vienes? —No puedo, tengo judo.» ¿Qué es? | Un diálogo | Una descripción | Una lista | Un índice | Hablan dos personas.
Un cartel dice «3x2 en yogures». ¿Qué quiere conseguir? | Que compres | Que aprendas a sumar | Que no comas yogur | Que leas un cuento | Es un anuncio.`);
const POEMA = lecturas(`
# La luna se fue a bañar / al río de madrugada / y el río, para jugar, / se la llevó en una almohada.
¿Cuántos versos hay? | 4 | 1 | 2 | 8 | Cada línea es un verso. La barra / separa los versos.
¿Con qué rima «bañar»? | Con jugar | Con río | Con almohada | Con luna | Acaban igual: -ar.
¿Qué hace el río como si fuera una persona? | Jugar | Mojar | Tener agua | Ir al mar | A eso se le llama personificar.
# Mi gato es una bufanda / que ronronea en mi cuello. / Si me muevo, se desmanda; / si me duermo, qué bello.
«Mi gato es una bufanda.» ¿Qué quiere decir? | Que se pone alrededor del cuello | Que es de lana | Que está frío | Que se compra en una tienda | En los poemas se dice algo por lo que se parece.
¿Con qué rima «cuello»? | Con bello | Con bufanda | Con gato | Con muevo | Acaban igual: -ello.
¿Cómo se llama un grupo de versos? | Estrofa | Capítulo | Párrafo | Escena | Este poema tiene una estrofa de cuatro versos.
# LOBO: (Con voz dulce.) ¿Adónde vas, niña? / CAPERUCITA: A casa de mi abuela. / (Se oye un trueno.)
¿Qué clase de texto es? | Teatro | Una noticia | Un poema | Una carta | Cada personaje tiene su nombre delante de lo que dice.
¿Para qué sirve «(Con voz dulce.)»? | Dice al actor cómo hablar | Es lo que dice el lobo | Es el título | Es un verso | Va entre paréntesis y no se lee en voz alta.
¿Quién habla con Caperucita? | El lobo | La abuela | El trueno | El cazador | Su nombre está escrito delante.`);
const INTEN = banco(`
«Cierra la ventana.» ¿Qué hace esta frase? | Da una orden | Pregunta | Niega | Expresa un deseo | Pide a otra persona que haga algo.
«Ojalá nieve mañana.» ¿Qué hace esta frase? | Expresa un deseo | Da una orden | Pregunta | Niega | «Ojalá» es la pista.
«No tengo hambre.» ¿Qué hace esta frase? | Niega algo | Pregunta | Da una orden | Expresa un deseo | «No» es la pista.
«Quizá vaya al parque.» ¿Qué hace esta frase? | Dice una duda | Da una orden | Pregunta | Dice algo seguro | «Quizá» quiere decir que no es seguro.
Pides sal en la mesa. ¿Qué es más amable? | ¿Me pasas la sal, por favor? | ¡Sal! | Dame eso. | La sal está lejos, qué mal. | Una pregunta con «por favor» pide sin mandar.
«¡Qué frío hace aquí!» lo dice alguien mirando la ventana abierta. ¿Qué quiere? | Que la cierren | Que la abran más | Hablar del verano | Nada nunca | A veces se pide algo sin decirlo.
Cambias «Vienes» por «¿Vienes?». ¿Qué pasa? | Ahora es una pregunta | Ahora es una orden | Ahora es pasado | Nada cambia | Los signos cambian la intención.
Hablas con la directora. ¿Qué dices? | Buenos días, ¿puedo pasar? | ¡Eh, tú! | ¿Qué pasa, colega? | Aparta. | Con personas que no son de confianza se habla más formal.
«Dicen que va a nevar.» ¿Lo sabe seguro quien habla? | No | Sí | «Dicen» avisa de que se lo han contado.`);
const REPET = banco(`
«Ana tiene un gato. El ______ se llama Copo.» ¿Qué va para no repetir «gato»? | animal | gata | perro | animales | Una palabra puede ocupar el sitio de otra.
«Vi a Marta y ______ saludé.» ¿Qué va bien? | la | lo | los | me | «La» quiere decir «a Marta».
«Compré un libro y ______ leí en un día.» ¿Qué va bien? | lo | la | las | nos | «Lo» quiere decir «el libro».
«El perro entró. El perro ladró. El perro se fue.» ¿Cómo queda mejor? | El perro entró, ladró y se fue. | El perro el perro el perro. | Entró el perro el perro ladró. | Perro, perro, perro. | No hace falta repetir quién.
«La niña cogió la mochila. La ______ estaba muy contenta.» ¿Qué va para no repetir «niña»? | pequeña | mochila | mesa | niñas | Es otra forma de llamarla.
¿Qué palabra puede ocupar el sitio de «bonito»? | Precioso | Feo | Grande | Roto | Son sinónimos.
«Leo y Sara llegaron tarde. ______ habían perdido el autobús.» ¿Qué va bien? | Ellos | Él | Vosotros | Ella | Son dos: Leo y Sara.
¿Cuándo se empieza otro párrafo? | Al hablar de otra cosa | En cada palabra | Cuando me canso | Nunca | Cada párrafo tiene una idea.
Has escrito «y… y… y…» muchas veces. ¿Qué haces? | Pongo puntos y separo las frases | Pongo más «y» | Lo dejo | Borro el texto entero | Las frases cortas se entienden mejor.
Has acabado de escribir. ¿Qué haces después? | Leerlo otra vez y corregir | Tirarlo | Entregarlo sin mirar | Escribir más deprisa | Así encuentras los fallos.`);
const BUSCA = banco(`
Buscas cómo viven los delfines. ¿Qué escribes en el buscador? | delfines dónde viven qué comen | hola buenas | animal | quiero saber una cosa | Usa las palabras importantes.
¿Dónde es más fácil encontrar algo fiable sobre los planetas? | En una enciclopedia o la web de un museo | En un anuncio | En un chiste | En una broma de un amigo | La han escrito personas que saben del tema.
Copias una frase de un libro en tu trabajo. ¿Qué haces? | Digo de qué libro es | Digo que es mía | No digo nada | La borro del libro | Hay que decir quién la escribió.
Dos páginas dicen cosas distintas. ¿Qué haces? | Buscar en otra más | Creer la primera | Creer la más larga | Inventarme la respuesta | Comparar ayuda a saber la verdad.
¿Quién te ayuda a encontrar un libro en la biblioteca? | La bibliotecaria | La portera | El conductor | La cocinera | También puedes mirar las etiquetas de los estantes.
¿Qué miras para saber si un libro habla de volcanes? | El título y el índice | El peso | El color | El precio | Así no hace falta leerlo entero.
Haces un trabajo sobre los romanos. ¿Qué haces primero? | Pensar qué quiero saber | Copiarlo todo | Pintar la portada | Imprimir 50 páginas | Con preguntas claras se busca mejor.
Una web pide tu nombre y tu calle para darte un premio. ¿Qué haces? | Cerrarla y avisar a un adulto | Escribirlos | Poner los de un amigo | Escribir solo la calle | Los datos personales no se dan.
¿Qué haces con lo que encuentras? | Lo explico con mis palabras | Lo copio y pego | Lo olvido | Lo escondo | Si lo explicas tú, es que lo has entendido.`);
const HABLA3 = banco(`
Dos amigas quieren el mismo ordenador. ¿Qué frase ayuda? | ¿Y si lo usamos media hora cada una? | Es mío y punto. | Me da igual, me lo llevo. | Pues no te hablo. | Propone un acuerdo.
No estás de acuerdo con un compañero. ¿Qué dices? | Yo lo veo de otra manera, porque… | Eso es una tontería. | Cállate. | Tú nunca sabes nada. | Se habla de la idea, sin atacar a la persona.
Alguien te molesta. ¿Qué frase es mejor? | Me molesta cuando me empujas. Para, por favor. | Eres insoportable. | Te vas a enterar. | No digo nada nunca. | Dice lo que sientes y lo que quieres.
¿Cómo muestras que escuchas? | Miro y espero mi turno | Miro el móvil | Hablo a la vez | Me doy la vuelta | El cuerpo también habla.
Vas a explicar algo delante de la clase. ¿Qué ayuda? | Prepararlo antes con un guion | Leer muy bajito | Hablar de espaldas | Decirlo todo de corrido | El guion son unas pocas palabras para no perderse.
Hablas delante de todos. ¿Cómo es mejor la voz? | Clara y ni muy alta ni muy baja | Un susurro | Un grito | Lo más rápida posible | Así te entienden también los del fondo.
Un compañero cuenta algo triste. ¿Qué dices? | Lo siento, ¿quieres que hablemos? | Pues a mí me pasó algo peor. | Qué aburrido. | Ja, ja. | Eso es ponerse en su lugar.
«Los niños no lloran.» ¿Qué piensas de esa frase? | Que no es verdad: llora cualquiera | Que es verdad | Que solo vale en verano | Que es una orden justa | Es un prejuicio.
Se burlan de cómo habla una niña que viene de otro sitio. ¿Qué haces? | Digo que hay muchas formas de hablar | Me río | La imito | Le digo que se calle | Todas las formas de hablar merecen respeto.`);
const LENG3 = banco(`
¿Qué lengua se habla en toda España? | El castellano o español | El inglés | El francés | El italiano | En algunas comunidades hay además otra lengua.
¿Qué otra lengua se habla en Galicia? | El gallego | El catalán | El euskera | El portugués solo | Allí «gracias» se dice «grazas».
¿Qué otra lengua se habla en el País Vasco? | El euskera | El gallego | El catalán | El árabe | Allí «hola» se dice «kaixo».
¿Qué otra lengua se habla en Cataluña? | El catalán | El gallego | El euskera | El griego | Allí «buenos días» se dice «bon dia».
En Murcia algunas personas dicen «zagal». ¿Qué quiere decir? | Chico | Abuelo | Perro | Maestro | Es una palabra de aquí, como «pésol», que es guisante.
Una persona de México dice «carro». ¿A qué se refiere? | A un coche | A un caballo | A una carta | A una carrera | El español cambia un poco de un sitio a otro.
¿Quién es bilingüe? | Quien habla dos lenguas | Quien habla muy alto | Quien tiene dos casas | Quien lee mucho | «Bi» quiere decir dos.
¿Cómo hablan muchas personas sordas? | Con la lengua de signos | Con silbidos | No hablan nunca | Con dibujos siempre | Es una lengua que se hace con las manos y la cara.
¿Hay lenguas mejores que otras? | No, todas sirven para comunicarse | Sí, las más antiguas | Sí, las más difíciles | Solo la mía | Cada lengua es valiosa.`);
const DICHOS = banco(`
«Estar en las nubes» quiere decir… | estar distraído | ir en avión | estar muy alto | tener frío | No se dice de verdad: es una frase hecha.
«Tirar la toalla» quiere decir… | rendirse | secarse | hacer la colada | jugar en la playa | Se dice cuando alguien deja de intentarlo.
«Más vale tarde que nunca» quiere decir… | es mejor hacerlo tarde que no hacerlo | hay que llegar tarde | nunca es tarde para cenar | hay que dormir | Es un refrán: un consejo de hace mucho tiempo.
«Dormir como un tronco» quiere decir… | dormir muy bien | dormir en el bosque | dormir poco | dormir de pie | Un tronco no se mueve nada.
«A quien madruga, Dios le ayuda» aconseja… | levantarse pronto y aprovechar el día | dormir más | acostarse tarde | no desayunar | Quien empieza pronto tiene más tiempo.
«Ser pan comido» quiere decir… | ser muy fácil | estar rico | tener hambre | ser difícil | El examen fue pan comido: fue muy fácil.
«Meter la pata» quiere decir… | equivocarse | mojarse | caminar deprisa | tener un perro | Todos la metemos alguna vez.
«Costar un ojo de la cara» quiere decir… | ser muy caro | ver mal | doler | ser gratis | Se dice de algo que cuesta mucho dinero.
«En boca cerrada no entran moscas» aconseja… | callar cuando conviene | comer despacio | cazar moscas | abrir la ventana | A veces es mejor no decir nada.`);
const RESUM = lecturas(`
# El erizo duerme casi todo el invierno. Antes come mucho para guardar grasa. Se hace un nido con hojas y no sale hasta que vuelve el calor.
¿Cuál es el mejor resumen? | El erizo come, se hace un nido y duerme en invierno. | El erizo tiene pinchos. | Las hojas caen en otoño y hay muchas en el bosque. | Come, guarda grasa, coge hojas, hace un nido, entra, duerme y no sale. | Dice lo importante con pocas palabras.
¿Qué se puede quitar al resumir? | Que el nido es de hojas | Que duerme en invierno | Que es un erizo | Todo | Es un detalle.
# Lucía quería ganar la carrera. Entrenó cada tarde, aunque lloviera. El día de la prueba se cayó, se levantó y llegó la última. Todos la aplaudieron.
¿Cuál es el mejor resumen? | Lucía entrenó mucho, se cayó en la carrera, pero la terminó. | Llovía por las tardes. | Lucía ganó la carrera. | La gente aplaude en las carreras. | Está lo principal y no añade nada falso.
¿Por qué la aplaudieron? | Porque no se rindió | Porque ganó | Porque llovía | Porque era alta | Se entiende por lo que hizo.
# En la Edad de Piedra no había mecheros. Las personas hacían fuego frotando palos o golpeando piedras. Con el fuego cocinaban, se calentaban y asustaban a los animales.
¿Cuál es el mejor resumen? | Hacían fuego con palos y piedras, y les servía para muchas cosas. | Los animales se asustan. | Los mecheros son baratos. | Las piedras son duras. | Junta cómo lo hacían y para qué.
¿Qué palabras son las más importantes del texto? | Fuego, palos, piedras | Mecheros, no, había | Las, de, en | Edad, animales, calor de hoy | Con ellas puedes contar el texto entero.`);
const COMPA = banco(`
«Corre como el viento.» ¿Qué quiere decir? | Que corre muy rápido | Que hace frío | Que sopla | Que vuela | Compara su rapidez con la del viento.
¿Cuál es una comparación? | Tus ojos brillan como estrellas. | Tus ojos son verdes. | Abre los ojos. | ¿Tienes los ojos cerrados? | Lleva «como».
«Los dientes de Eva son perlas.» ¿En qué se parecen a las perlas? | En que son blancos y brillan | En que cuestan dinero | En que están en el mar | En que son redondos | Es una metáfora: dice que una cosa es otra.
Completa: «Blanco como ______». | la nieve | el carbón | la noche | el tomate | La nieve es muy blanca.
«Te lo he dicho un millón de veces.» ¿Es verdad? | No, exagera | Sí, las ha contado | Solo si es martes | Se exagera para que se note más.
«El viento susurraba en la ventana.» ¿Qué hace el viento? | Algo que hacen las personas | Algo imposible de oír | Una pregunta | Una suma | Susurrar es hablar bajito: se le trata como a una persona.
«Tilín, tilín.» ¿Qué imita? | El sonido de una campanilla | Un ladrido | Un trueno | Un pez | Las palabras que imitan sonidos son onomatopeyas.
Completa: «Lento como ______». | una tortuga | un rayo | un tren | un guepardo | La tortuga anda muy despacio.
«Tres tristes tigres tragaban trigo.» ¿Qué se repite? | El sonido «tr» | El sonido «s» solo | La palabra «trigo» | Nada | Es un trabalenguas.`);
export const LENGUA6 = [['las partes de un cuento', NARRA, 'narracion3', MIN], ['unir ideas', CONEC, 'conectores3', MIN], ['noticias, cartas e instrucciones', TEXTOS3, 'textos3', MIN], ['poemas y teatro', POEMA, 'poemas3', MIN], ['para qué lo dices', INTEN, 'intencion3', MIN], ['escribir sin repetir', REPET, 'repetir3', MIN], ['buscar información', BUSCA, 'buscar3', MIN], ['hablar y ponerse de acuerdo', HABLA3, 'hablar3', MIN], ['frases hechas y refranes', DICHOS, 'refranes3', DES], ['las lenguas que hablamos', LENG3, 'lenguas3', DES], ['resumir', RESUM, 'resumir3', EXT], ['comparaciones y metáforas', COMPA, 'metaforas3', EXT]];

// ---------- Ciencias de la Naturaleza ----------
const NUTRI = banco(`
¿Qué grupo de alimentos conviene comer más veces al día? | Frutas y verduras | Dulces | Embutidos | Refrescos | Cinco raciones al día entre las dos.
¿Qué te da el calcio que necesitan los huesos? | La leche y el queso | Las patatas fritas | El azúcar | La sal | También lo dan las almendras y las sardinas.
¿Qué bebida es la mejor para la sed? | El agua | El refresco de cola | La bebida con burbujas | El batido de chocolate | No tiene azúcar y el cuerpo la necesita.
¿Qué merienda es más sana? | Fruta y un puñado de nueces | Bollos rellenos | Chuches | Patatas de bolsa | Da energía y vitaminas.
¿Dónde empieza la digestión? | En la boca | En el corazón | En el pie | En los pulmones | Al masticar, la saliva ya trabaja.
¿Adónde va la comida después del estómago? | Al intestino | Al cerebro | A los pulmones | Al corazón | Allí el cuerpo toma lo que necesita.
¿Para qué respiramos? | Para tomar oxígeno del aire | Para enfriar la nariz | Para comer | Para oír | La sangre lo lleva a todo el cuerpo.
¿Cómo se llama echar fuera lo que al cuerpo no le sirve? | Excreción | Digestión | Respiración | Nutrición | Con el sudor y la orina, por ejemplo.
Has corrido mucho y tu corazón va más deprisa. ¿Por qué? | Lleva más sangre a los músculos | Tiene miedo siempre | Está roto | Quiere dormir | Los músculos necesitan más oxígeno.
¿Qué hay que mirar en un envase para saber cuánto azúcar tiene? | La etiqueta | El dibujo | El color | El tamaño | Los ingredientes van de más a menos cantidad.`);
const VERT3 = banco(`
¿Qué grupo de vertebrados tiene la piel húmeda y nace en el agua? | Los anfibios | Las aves | Los reptiles | Los mamíferos | La rana, el sapo y la salamandra.
¿Qué grupo tiene escamas secas y muchos se arrastran? | Los reptiles | Los anfibios | Las aves | Los peces | La lagartija, la serpiente y la tortuga.
¿Qué tienen todos los mamíferos? | Maman leche al nacer | Vuelan | Ponen huevos siempre | Tienen escamas | Por eso se llaman mamíferos.
¿A qué grupo pertenece el murciélago? | A los mamíferos | A las aves | A los insectos | A los reptiles | Vuela, pero tiene pelo y da leche.
¿A qué grupo pertenece el pingüino? | A las aves | A los peces | A los mamíferos | A los anfibios | No vuela, pero tiene plumas y pico.
¿A qué grupo pertenece la tortuga? | A los reptiles | A los anfibios | A los mamíferos | A los peces | Tiene escamas y pone huevos en tierra.
¿Con qué respira un delfín? | Con pulmones | Con branquias | Con la piel | Con las aletas | Es un mamífero: sube a tomar aire.
¿Qué animal tiene el cuerpo siempre a la misma temperatura? | El gorrión | La lagartija | La rana | La sardina | Las aves y los mamíferos dan calor a su cuerpo.
¿Por qué se pone al sol una lagartija? | Para calentarse | Para ponerse morena | Para comer luz | Para secarse el pelo | Los reptiles toman el calor de fuera.
¿Qué necesitas saber para clasificar un animal? | Cómo es su cuerpo y cómo nace | Cómo se llama su dueño | Cuánto cuesta | Si me gusta | Se miran la piel, la respiración y las crías.`);
const INVERT3 = banco(`
¿Cuál de estos animales es un insecto? | La abeja | La araña | El caracol | La lombriz | Seis patas, dos antenas y el cuerpo en tres partes.
¿Por qué la araña no es un insecto? | Tiene ocho patas | No tiene ojos | Es pequeña | No come | Es un arácnido, como el escorpión.
¿Qué animal tiene el cuerpo blando y una concha? | El mejillón | La hormiga | El erizo de mar | El cangrejo | Es un molusco, como la almeja.
¿A qué grupo pertenece el pulpo? | A los moluscos | A los peces | A los insectos | A los mamíferos | Es un molusco sin concha por fuera.
¿Qué animal tiene un caparazón duro y diez patas? | El cangrejo | La mosca | El gusano | La medusa | Es un crustáceo, como la gamba.
¿Qué tienen en común el gusano, la medusa y la mosca? | No tienen huesos | Tienen seis patas | Viven en el mar | Vuelan | Son invertebrados.
¿Qué hace la lombriz en la huerta? | Mueve la tierra y la hace más rica | Se come los tomates | Asusta a los gatos | Hace miel | Al hacer túneles entra aire en la tierra.
¿Qué hay más en la Tierra? | Animales invertebrados | Animales vertebrados | Hay los mismos | De cada 100 especies de animales, más de 90 son invertebradas.
¿Para qué sirven las antenas de una hormiga? | Para tocar y oler | Para volar | Para comer | Para hacer ruido | Con ellas sigue el camino de las demás.
¿Qué animal pica y vive flotando en el mar? | La medusa | El caballo de mar | La estrella de mar | La sardina | Es mejor no tocarla ni en la arena.`);
const PLANT3 = banco(`
¿Cómo se llama lo que hacen las plantas para fabricar su alimento con la luz? | Fotosíntesis | Digestión | Evaporación | Migración | Usan luz, agua y aire.
¿En qué parte de la planta se hace la fotosíntesis? | En las hojas | En la raíz | En la semilla | En la flor | Lo verde de las hojas atrapa la luz.
¿Qué lleva una abeja de flor en flor? | Polen | Miel hecha | Agua del río | Semillas grandes | Eso se llama polinización.
¿En qué se convierte la flor después de recibir el polen? | En un fruto con semillas | En una raíz | En una hoja | En un tronco | Cada semilla puede ser una planta nueva.
El diente de león suelta semillas como paracaídas. ¿Quién las lleva? | El viento | Los peces | El fuego | Las piedras | Otras viajan pegadas al pelo de los animales.
¿Para qué tiene espinas el cactus? | Para perder menos agua y defenderse | Para dar sombra | Para volar | Para beber | Sus espinas son hojas transformadas.
¿Qué planta es un arbusto? | El romero | El pino | La hierba | El roble | Es leñoso y tiene ramas desde abajo.
¿Cómo se llama un árbol que tiene hojas todo el año? | De hoja perenne | De hoja caduca | De hoja seca | De hoja rota | Como el pino y el olivo.
¿Cómo se llama un árbol que pierde las hojas en otoño? | De hoja caduca | De hoja perenne | De hoja nueva | De hoja dura | Como la higuera y el chopo.
Cortas una rama de geranio y la plantas. ¿Qué puede pasar? | Que nazca otra planta | Que se haga un árbol de Navidad | Que se vuelva piedra | Nada, nunca | Se llama esqueje.
¿Cómo sube el agua desde la raíz a las hojas? | Por el tallo | Por el aire | Por la flor | Por el suelo | Pasa por unos tubitos muy finos.`);
const CIENT3 = banco(`
¿Qué frase es una pregunta que se puede investigar? | ¿Crece más la planta con más luz? | ¿Es bonita la planta? | ¿Me gusta la planta? | ¿Quiere la planta un regalo? | Se puede medir y comprobar.
Mides cada semana lo que crece una judía. ¿Dónde lo apuntas? | En una tabla | En la mano | En ningún sitio | En la maceta con barro | Así se ve cómo cambia.
¿Con qué ves algo tan pequeño que ni con lupa se ve? | Con un microscopio | Con un telescopio | Con unas gafas de sol | Con un espejo | El telescopio es para lo que está muy lejos.
¿Con qué se ven mejor los cráteres de la Luna? | Con un telescopio | Con un microscopio | Con una lupa | Con un termómetro | Acerca lo que está muy lejos.
Quieres comparar dos papeles para secar agua. ¿Qué debe ser igual? | La cantidad de agua | La marca del papel | El color | Nada | Si cambias dos cosas, no sabes cuál importa.
Antes de probar piensas: «creo que flotará». ¿Qué es eso? | Una predicción | Una conclusión | Una medida | Un dibujo | Después se comprueba si se cumple.
¿Qué haces con unas tijeras o un cristal en un experimento? | Usarlos con un adulto | Correr con ellos | Lanzarlos | Guardarlos en el bolsillo | La seguridad va primero.
Tu experimento no ha salido como creías. ¿Qué haces? | Pensar por qué y repetirlo | Inventar los datos | Dejarlo siempre | Enfadarme | De los errores también se aprende.
¿Para qué se hace un dibujo o una gráfica de los resultados? | Para explicarlos a los demás | Para taparlos | Para acabar antes | Para adornar solo | La ciencia se comparte.
Observas nubes, piedras y conchas y las pones en grupos. ¿Qué haces? | Clasificar | Medir | Pesar | Adivinar | Se juntan las cosas que se parecen.`);
const EMOC3 = banco(`
Has perdido un partido y tienes ganas de llorar. ¿Qué sientes? | Frustración | Sorpresa | Alegría | Asco | Pasa cuando algo no sale como querías.
Un amigo ha ganado un premio y a ti te molesta un poco. ¿Qué sientes? | Envidia | Miedo | Orgullo | Asco | Es normal. Puedes felicitarle igual.
Has roto un vaso y has dicho que fue el gato. ¿Qué sientes después? | Culpa | Hambre | Sorpresa | Alegría | Decir la verdad alivia.
Has acabado un puzle muy difícil. ¿Qué sientes? | Orgullo | Vergüenza | Enfado | Asco | Te lo has ganado con esfuerzo.
Mañana tienes que hablar en público y te duele la barriga. ¿Qué te pasa? | Estoy nervioso | Estoy enfadado | Estoy aburrido | Tengo envidia | Respirar despacio ayuda.
¿Qué es ponerse en el lugar de otra persona? | Tener empatía | Copiarle la ropa | Quitarle el sitio | Tenerle miedo | Es imaginar cómo se siente.
Estás a punto de gritar. ¿Qué haces primero? | Parar y respirar | Gritar más | Pegar | Romper algo | Después puedes explicar qué te pasa.
Un amigo te pide que guardes un secreto que te hace sentir mal. ¿Qué haces? | Contárselo a un adulto de confianza | Callarme siempre | Contarlo en clase | Echarme la culpa | Los secretos que hacen daño se cuentan.
Un compañero tiene miedo a la piscina. ¿Qué le dices? | Vamos poco a poco, yo voy contigo | Eres un miedica | Te empujo y ya está | Pues vete | Acompañar ayuda más que burlarse.
¿Qué te ayuda a sentirte bien cada día? | Dormir, moverme y estar con amigos | Estar siempre con la pantalla | No hablar con nadie | Cenar chuches | Cuidar el cuerpo también cuida el ánimo.`);
export const NATURA5 = [['comer y crecer', NUTRI, 'nutricion3', MIN], ['los cinco grupos de vertebrados', VERT3, 'vertebrados3', MIN], ['animales sin huesos', INVERT3, 'invertebrados3', MIN], ['cómo viven las plantas', PLANT3, 'plantas3', MIN], ['investigar paso a paso', CIENT3, 'cientifico3', MIN], ['lo que siento y lo que sienten otros', EMOC3, 'emociones3', MIN]];

const FUERZ3 = banco(`
Empujas un carro. ¿Qué clase de fuerza es? | De contacto | A distancia | Mágica | Magnética | Lo tocas para moverlo.
Un imán atrae un clavo sin tocarlo. ¿Qué clase de fuerza es? | A distancia | De contacto | De la luz | No es una fuerza | Se llama magnetismo.
¿Cómo se llaman las dos partes de un imán? | Polo norte y polo sur | Cara y cruz | Arriba y abajo | Dentro y fuera | Están en los extremos.
Acercas los dos polos norte de dos imanes. ¿Qué pasa? | Se separan | Se pegan | Se rompen | Nada | Los polos iguales se repelen y los distintos se atraen.
Aplastas una bola de plastilina. ¿Qué ha hecho la fuerza? | Cambiar su forma | Cambiar su color | Hacerla más pesada | Nada | Las fuerzas pueden deformar.
Un balón viene hacia ti y lo paras con las manos. ¿Qué ha hecho la fuerza? | Frenarlo | Calentarlo | Pintarlo | Hincharlo | Las fuerzas mueven, frenan y cambian la dirección.
¿Por qué cae al suelo una manzana que se suelta? | La Tierra la atrae | El aire la empuja hacia abajo | Quiere descansar | Tiene un imán | Esa fuerza es la gravedad.
¿Qué hace que los frenos de la bici funcionen? | El rozamiento con la rueda | El color de la rueda | El timbre | La luz | Al rozar, la rueda se frena.
¿Qué necesitas para mover una caja más pesada? | Más fuerza | Menos fuerza | Más luz | Menos aire | A no ser que uses una máquina, como un carro.
¿Qué objeto NO atrae un imán? | Una goma de borrar | Un clip de acero | Un clavo de hierro | Una llave de hierro | La goma no tiene hierro.`);
const MATE3 = banco(`
¿En qué estado está una piedra? | Sólido | Líquido | Gas | Ninguno | Tiene su propia forma.
¿En qué estado está el aceite? | Líquido | Sólido | Gas | Ninguno | Toma la forma de la botella.
¿En qué estado está el aire de un globo? | Gas | Sólido | Líquido | Ninguno | Ocupa todo el globo aunque no se vea.
Pasas agua de una jarra a un vaso. ¿Qué cambia? | Su forma | Su cantidad | Su sabor | Su color | La cantidad de agua es la misma.
¿Qué es la materia? | Todo lo que ocupa un sitio y pesa | Solo lo que se ve | Solo los metales | Lo que piensas | El aire también es materia.
¿Qué pesa más, una pelota de playa o una de hierro igual de grande? | La de hierro | La de playa | Pesan igual | Ocupan lo mismo, pero el hierro tiene más masa.
¿Qué se hunde en el agua? | Una moneda | Un corcho | Un palo de madera | Una pelota hinchada | El corcho y la madera flotan.
¿Cómo separas la sal del agua del mar? | Dejando que el agua se evapore | Con un colador | Con un imán | Con unas pinzas | Es lo que se hace en las salinas de San Pedro del Pinatar.
¿Cómo separas unos clavos de hierro de la arena? | Con un imán | Con agua caliente | Con una lupa | Soplando fuerte | El imán atrae el hierro.
¿Qué mezcla es homogénea, porque no se ven sus partes? | El agua con sal | La ensalada | La macedonia | Los cereales con leche | En la ensalada se ve cada cosa.`);
const CAMB3 = banco(`
Un helado se derrite. ¿Puedes volver a congelarlo? | Sí, es un cambio reversible | No, nunca | Solo si es de fresa | Al enfriarlo vuelve a ser sólido.
Quemas un papel. ¿Puede volver a ser papel? | No, es un cambio irreversible | Sí, con agua | Sí, si espero | Se ha convertido en ceniza y humo.
Fríes un huevo. ¿Puede volver a estar crudo? | No | Sí, en la nevera | Sí, con agua | Ha cambiado para siempre.
Arrugas una camiseta. ¿Qué cambio es? | Reversible: se plancha | Irreversible: ya no es tela | Un cambio de estado | Un cambio de color | Sigue siendo la misma tela.
Un hierro mojado se pone marrón. ¿Cómo se llama? | Oxidación | Fusión | Congelación | Evaporación | El hierro se junta con el oxígeno del aire.
¿Cómo se llama pasar de sólido a líquido? | Fusión | Solidificación | Evaporación | Oxidación | Como el hielo al sol.
¿Cómo se llama pasar de líquido a sólido? | Solidificación | Fusión | Evaporación | Combustión | Como el agua en el congelador.
La leche se queda fuera de la nevera varios días. ¿Qué le pasa? | Se estropea y no vuelve atrás | Se hace agua | Mejora | Se congela | Unos seres muy pequeños la cambian.
¿Qué cambio es irreversible? | Hacer un bizcocho | Doblar un papel | Congelar agua | Estirar una goma | Del bizcocho no se saca otra vez la harina.
¿Qué cambio es reversible? | Inflar un globo | Quemar leña | Cocer un huevo | Romper un plato en mil trozos | Puedes soltar el aire.`);
const ENERG3 = banco(`
¿Qué energía mueve un barco de vela? | La del viento | La del gas | La de una pila | La de la gasolina | El viento empuja las velas.
¿Qué hacen las placas solares del tejado? | Convierten la luz en electricidad | Calientan la nieve | Recogen lluvia | Dan sombra a la calle | La energía del Sol no se acaba.
¿Qué energía NO se acaba? | La del viento | La del petróleo | La del carbón | La del gas | Se llama renovable.
¿Qué contamina más el aire? | Quemar carbón | Un molino de viento | Una placa solar | Una bici | Al quemarlo sale humo.
¿En qué convierte la electricidad una bombilla? | En luz | En sonido | En agua | En comida | Y también en un poco de calor.
¿En qué convierte la electricidad un altavoz? | En sonido | En luz | En frío | En movimiento de ruedas | Por eso se oye la música.
¿De dónde saca tu cuerpo la energía? | De los alimentos | De un enchufe | De la ropa | De los zapatos | Por eso hay que desayunar.
¿Cómo gastas menos energía en casa en invierno? | Cierro las ventanas si está la calefacción | Abro todo | Voy en bañador con la calefacción alta | Dejo el horno abierto | Así no se escapa el calor.
Una pila se ha gastado. ¿Dónde la tiras? | En un punto de recogida de pilas | En la basura normal | En el río | En la maceta | Lleva sustancias que contaminan mucho.
Tienes que cambiar una bombilla. ¿Quién lo hace? | Un adulto, con la luz apagada | Yo, con las manos mojadas | Yo, subido a dos sillas | Nadie | La electricidad es peligrosa.`);
const ECOS3 = banco(`
¿Qué NO es un ser vivo en una charca? | El agua | La rana | El mosquito | El junco | El agua, la luz y las piedras forman el lugar.
Hierba, saltamontes, lagartija, águila. ¿Quién se come al saltamontes? | La lagartija | La hierba | El águila | Nadie | En la cadena, cada uno se come al anterior.
¿Qué hay al principio de casi todas las cadenas alimentarias? | Una planta | Un león | Un águila | Un hongo | Las plantas fabrican su alimento.
¿Cómo se llama un animal que solo come plantas? | Herbívoro | Carnívoro | Omnívoro | Insectívoro | Como la vaca y el conejo.
¿Cómo se llama un animal que come de todo? | Omnívoro | Herbívoro | Carnívoro | Vegetal | Como el jabalí y las personas.
¿Qué animal vive en el desierto? | El dromedario | El oso polar | El pulpo | El pingüino emperador | Aguanta mucho sin beber.
¿Qué hace un bosque por nosotros? | Limpia el aire y sujeta el suelo | Da ruido | Gasta el agua del mar | Hace asfalto | Y es la casa de miles de seres vivos.
¿Qué es la biodiversidad? | Que haya muchas clases de seres vivos | Que todo sea verde | Que haya un solo animal | Que no haya bichos | Cuantas más clases, más fuerte es el ecosistema.
Un incendio quema el monte. ¿Qué ayuda a que se recupere? | Cuidarlo y plantar árboles de allí | Asfaltarlo | Llenarlo de coches | Tirar basura | Tarda muchos años en volver a ser un bosque.
¿Qué animal ayuda a que no haya demasiados mosquitos? | El murciélago | La vaca | El conejo | La oveja | Puede comer cientos en una noche.`);
const PROG3 = banco(`
¿Qué es un algoritmo? | Una lista de pasos en orden | Un robot | Un número muy grande | Un cable | Una receta también lo es.
Un programa repite lo mismo diez veces. ¿Qué orden conviene usar? | Repite 10 veces | Diez veces la misma orden escrita | Parar | Empezar de nuevo | Con un bucle el programa es más corto.
«Si tocas el borde, gira.» ¿Qué clase de orden es? | Una condición | Un bucle | Un sonido | Un número | Solo se hace si pasa algo.
El personaje va a la izquierda y tenía que ir a la derecha. ¿Qué haces? | Buscar la orden que falla y cambiarla | Borrarlo todo | Apagar el ordenador | Echar la culpa al ratón | A eso se le llama depurar.
¿Qué parte del robot nota si hay una pared? | El sensor | La rueda | La pila | La pintura | Es como un sentido: mide lo que hay fuera.
¿Qué parte mueve las ruedas del robot? | El motor | El sensor | La pantalla | La carcasa | Usa la energía de la pila.
¿Qué es un dispositivo de entrada, que mete información? | El teclado | La impresora | El altavoz | El papel | Con él escribes en el ordenador.
¿Qué es un dispositivo de salida, que muestra información? | La pantalla | El ratón | El teclado | El micrófono | Enseña lo que hace el ordenador.
¿Cómo guardas bien un trabajo en el ordenador? | Con un nombre que diga qué es | Con el nombre «aaa» | Sin nombre | No se guarda | Así lo encuentras después.`);
const DISE3 = banco(`
Vas a construir un puente de palillos. ¿Qué haces primero? | Un dibujo con las medidas | Pegar sin pensar | Pintarlo | Venderlo | Primero se piensa y se dibuja.
¿Qué es un prototipo? | Una primera versión para probar | El final del proyecto | Un robot famoso | Una factura | Sirve para ver qué falla.
Tu puente se dobla por el centro. ¿Qué haces? | Reforzarlo y volver a probar | Esconderlo | Decir que está bien | Tirarlo todo | Se mejora poco a poco.
¿Qué figura hace más fuerte una estructura? | El triángulo | El círculo | La línea | El punto | Por eso las grúas y los puentes tienen triángulos.
Quieres una casita para pájaros que aguante la lluvia. ¿De qué la haces? | De madera pintada | De papel | De algodón | De azúcar | El material tiene que aguantar el agua.
Trabajáis cuatro en un proyecto. ¿Cómo os organizáis? | Repartimos las tareas | Lo hace uno solo | Todos hacemos lo mismo a la vez | Nadie decide nada | Y todos ayudan al que se atasca.
¿Qué herramienta usas para medir un listón? | La cinta métrica | El martillo | El destornillador | La lija | Medir antes de cortar evita errores.
¿Cómo explicas tu invento a la clase? | Cuento para qué sirve y los pasos | Digo «mirad» y me siento | Lo tapo | Leo otra cosa | También ayudan un dibujo o unas fotos.`);
const SABIAS = banco(`
¿Qué estudió Jane Goodall durante muchos años? | A los chimpancés | Las estrellas | Los volcanes | Los barcos | Vivió cerca de ellos en la selva de Tanzania.
¿Por qué es famosa Marie Curie? | Por sus descubrimientos sobre la radiactividad | Por pintar cuadros | Por ser la primera astronauta | Por inventar la bici | Ganó dos premios Nobel.
¿Quién fue la primera mujer en viajar al espacio? | Valentina Tereshkova | Marie Curie | Jane Goodall | Frida Kahlo | Voló en 1963.
¿Qué hizo Santiago Ramón y Cajal? | Descubrió cómo son las neuronas | Pisó la Luna | Inventó el teléfono | Escribió el Quijote | Dibujaba lo que veía con el microscopio y ganó el Nobel.
¿Para qué sirve una vacuna? | Para que el cuerpo aprenda a defenderse | Para crecer más | Para dormir | Para ver mejor | Gracias a ellas hay menos enfermedades.
¿Qué invento permitió ver por primera vez los microbios? | El microscopio | El telescopio | El reloj | La imprenta | Los microbios no se ven a simple vista.
¿Qué invento murciano de Isaac Peral navegaba bajo el agua? | Un submarino | Un cohete | Un tren | Un globo | Isaac Peral nació en Cartagena.
¿Quién ideó en España un libro mecánico, abuelo del libro electrónico? | Ángela Ruiz Robles | Jane Goodall | Marie Curie | Valentina Tereshkova | Era una maestra y lo presentó en 1949.`);
const TERMO3 = banco(`
¿En qué se mide la temperatura? | En grados | En metros | En litros | En kilos | Se escribe con °C.
¿Qué temperatura tiene más o menos una persona sana? | 36,5 grados | 10 grados | 100 grados | 0 grados | Si pasa de 38, tiene fiebre.
¿Qué deja pasar muy bien el calor? | Una cuchara de metal | Una cuchara de madera | Un guante de lana | Un corcho | Los metales son buenos conductores.
¿Qué NO deja pasar bien el calor? | El corcho | El hierro | El cobre | El aluminio | Es un aislante, como la lana y la madera.
¿Por qué coges una bandeja del horno con una manopla? | La tela gruesa no deja pasar el calor | Es más elegante | Para que no se enfríe el horno | Para no mancharla | Y siempre la coge un adulto.
Pones una cuchara fría en una sopa caliente. ¿Qué pasa? | El calor pasa a la cuchara | El frío pasa a la sopa y la hiela | No pasa nada | La cuchara se derrite | El calor va siempre de lo caliente a lo frío.
¿Por qué un termo mantiene caliente el caldo? | El calor tarda mucho en salir | Tiene fuego dentro | Lleva pilas | El caldo es especial | Sus paredes aíslan.
El termómetro marca 3 grados. ¿Qué ropa te pones? | Abrigo y bufanda | Bañador | Camiseta de tirantes | Sandalias | Está cerca de 0, cuando el agua se congela.`);
export const NATURA6 = [['las fuerzas', FUERZ3, 'fuerzas3', MIN], ['sólidos, líquidos y gases', MATE3, 'materia3', MIN], ['cambios que vuelven atrás y que no', CAMB3, 'cambios3', MIN], ['de dónde sale la energía', ENERG3, 'energia3', MIN], ['quién come a quién', ECOS3, 'cadenas3', MIN], ['dar órdenes a un ordenador', PROG3, 'programar3', MIN], ['diseñar y construir', DISE3, 'disenar3', DES], ['el calor y el termómetro', TERMO3, 'termometro3', DES], ['grandes descubrimientos', SABIAS, 'sabias3', EXT]];

// ---------- Ciencias Sociales ----------
const GLOBO = banco(`
¿Qué es un globo terráqueo? | Una bola que representa la Tierra | Un mapa plano | Un globo de fiesta | Un planeta de verdad | Tiene la forma de la Tierra.
¿Cómo se llaman los puntos de arriba y de abajo del globo terráqueo? | Polo norte y polo sur | Este y oeste | Cima y valle | Norte y ecuador | Allí hace muchísimo frío.
¿Qué línea imaginaria divide la Tierra en dos mitades, norte y sur? | El ecuador | El eje | La costa | El río | Pasa por el centro.
¿Cómo se llama cada mitad de la Tierra? | Hemisferio | Continente | Océano | Polo | España está en el hemisferio norte.
¿Cómo se llama la línea imaginaria sobre la que gira la Tierra? | Eje | Ecuador | Frontera | Escala | Va de un polo al otro.
¿Cuántos océanos hay? | 5 | 2 | 10 | 50 | Pacífico, Atlántico, Índico, Ártico y Antártico.
¿Cómo se llaman las grandes extensiones de tierra? | Continentes | Océanos | Islas pequeñas | Playas | Europa, África, Asia, América, Oceanía y la Antártida.
¿Dónde está España? | En Europa | En Asia | En África | En América | España está en el sur de Europa.
¿Qué océano hay entre Europa y América? | El Atlántico | El Pacífico | El Índico | El Ártico | Colón lo cruzó en 1492.
¿Qué color suele tener el agua en un mapa? | Azul | Marrón | Rojo | Negro | Lo marrón son las montañas y lo verde, las zonas bajas.
¿Qué ocupa más en la Tierra? | El agua | La tierra | Lo mismo | De cada diez partes, siete son de agua.`);
const SOLAR = banco(`
¿Qué hay en el centro del sistema solar? | El Sol | La Tierra | La Luna | Marte | Los planetas giran a su alrededor.
¿Cuántos planetas tiene el sistema solar? | 8 | 5 | 12 | 100 | Mercurio, Venus, Tierra, Marte, Júpiter, Saturno, Urano y Neptuno.
¿Qué planeta está más cerca del Sol? | Mercurio | Neptuno | La Tierra | Saturno | El más lejano es Neptuno.
¿Qué planeta es el más grande? | Júpiter | Marte | Mercurio | La Tierra | Dentro cabrían más de mil Tierras.
¿Cómo se llama el giro de la Tierra sobre sí misma? | Rotación | Traslación | Órbita | Marea | Por ella hay día y noche.
¿Cómo se llama la vuelta de la Tierra alrededor del Sol? | Traslación | Rotación | Eclipse | Marea | Dura un año.
Aquí es mediodía. ¿Qué pasa al otro lado de la Tierra? | Es de noche | También es mediodía | Es otro año | No hay cielo | La Tierra gira y el Sol solo alumbra una mitad.
La Luna se ve entera y redonda. ¿Cómo se llama? | Luna llena | Luna nueva | Cuarto creciente | Eclipse | Entre dos lunas llenas pasan unos 29 días.
¿Por qué brilla la Luna? | Refleja la luz del Sol | Tiene luz propia | Está encendida | Es una estrella | Es como un espejo muy grande.
¿Qué planeta tiene unos anillos muy famosos? | Saturno | Mercurio | Venus | Marte | Son trozos de hielo y roca.`);
const ROCAS = banco(`
¿De qué está hecha una montaña? | De rocas | De madera | De plástico | De nubes | Hay muchas clases de rocas.
¿Qué roca flota porque está llena de agujeros? | La piedra pómez | El granito | El mármol | La pizarra | Sale de los volcanes.
¿Qué roca se usa para hacer estatuas y suelos brillantes? | El mármol | El carbón | La arcilla | La arena | En Macael, en Almería, hay muchas canteras.
¿Con qué roca se hacían las pizarras y se hacen tejados? | Con la pizarra | Con el mármol | Con el yeso | Con la sal | Se parte en láminas finas.
¿Qué roca blanda se usa para hacer botijos y macetas? | La arcilla | El granito | La piedra pómez | El mármol | Se moldea mojada y se cuece en un horno.
¿Qué roca dura con puntitos de colores se usa en encimeras? | El granito | La arcilla | El yeso | El carbón | Los puntitos son sus minerales.
¿Cómo se llaman las rocas que nacen del magma de los volcanes? | Volcánicas | De madera | De playa | Artificiales | Como el basalto y la piedra pómez.
¿Qué hay dentro de algunas rocas que enseña cómo eran los seres vivos de antes? | Fósiles | Monedas | Botones | Semillas vivas | Son huellas o restos que se han hecho piedra.
El mar golpea una roca durante muchos años. ¿Qué le pasa? | Se gasta y cambia de forma | Crece | Se derrite | Flota | Se llama erosión.
¿Cuál NO es una roca natural? | El ladrillo | El granito | El mármol | La pizarra | El ladrillo lo fabrican las personas con arcilla.`);
const RELI3 = banco(`
¿Cómo se llama un terreno llano y extenso? | Llanura | Montaña | Acantilado | Volcán | Es buena para cultivar.
¿Cómo se llama un terreno llano pero alto? | Meseta | Playa | Valle | Isla | En el centro de España hay una muy grande.
¿Cómo se llama un grupo de montañas seguidas? | Cordillera | Llanura | Bahía | Río | Los Pirineos son una.
¿Cómo se llama una montaña de la que sale lava? | Volcán | Colina | Meseta | Cabo | En La Palma hubo una erupción en 2021.
¿Cómo se llama una elevación pequeña del terreno? | Colina | Cordillera | Cima | Golfo | Es más baja que una montaña.
¿Cómo se llama una costa alta y cortada en vertical? | Acantilado | Playa | Llanura | Valle | Hay que alejarse del borde.
¿Cómo se llama un trozo de tierra que entra en el mar? | Cabo | Golfo | Lago | Meseta | El cabo de Palos está en Cartagena.
¿Cómo se llama un trozo de mar que entra en la tierra? | Golfo | Cabo | Isla | Colina | Si es pequeño, es una bahía.
¿Cómo se llama una tierra con agua por todas partes menos por una? | Península | Isla | Continente | Lago | España y Portugal están en la península ibérica.
¿Cómo se llama donde un río llega al mar? | Desembocadura | Nacimiento | Cima | Afluente | El Segura desemboca en Guardamar, en Alicante.`);
const AGUA3 = banco(`
¿Cómo es casi toda el agua de la Tierra? | Salada | Dulce | Caliente | De botella | Está en los mares y los océanos.
¿Dónde está la mayor parte del agua dulce? | En el hielo de los polos y las montañas | En los grifos | En las piscinas | En las nubes | La de los ríos es muy poca.
¿Cómo se llama el agua que está debajo de la tierra? | Agua subterránea | Agua salada | Agua de lluvia | Marea | Se saca con pozos.
¿Qué es un embalse? | Un lago hecho por personas para guardar agua | Un río muy corto | Una nube | Una playa | Una presa sujeta el agua.
¿Qué hace una depuradora? | Limpia el agua sucia | Hace llover | Embotella refrescos | Enfría el mar | Después el agua se puede usar para regar.
¿Qué hace una desaladora? | Quita la sal al agua del mar | Echa sal al agua | Calienta el agua | Pesca | En la Región de Murcia hay varias.
¿En qué se gasta más agua? | En regar los campos | En beber | En lavarse los dientes | En fregar | Por eso se riega gota a gota.
¿Cómo se llama el agua congelada que baja muy despacio por una montaña? | Glaciar | Cascada | Rambla | Marea | Hay glaciares en los sitios muy fríos.
¿Qué tiras por el váter? | Solo papel higiénico | Toallitas | Aceite | Juguetes | Las toallitas atascan las tuberías.
¿Por qué sube y baja el mar en la playa cada día? | Por las mareas | Porque se lo beben los peces | Porque llueve | Porque tiene sueño | La Luna atrae el agua.`);
const CATAS = banco(`
La tierra tiembla de pronto. ¿Qué es? | Un terremoto | Una tormenta | Un volcán apagado | Un eclipse | En Lorca hubo uno fuerte en 2011.
Hay un terremoto y estás en clase. ¿Qué haces? | Me meto debajo de la mesa | Corro por la escalera | Me asomo a la ventana | Cojo el ascensor | Protege la cabeza y sujétate a la pata.
El agua se sale del río y llega a las calles. ¿Qué es? | Una inundación | Una sequía | Un incendio | Una marea | Hay que subir a un sitio alto.
Pasan muchos meses sin llover. ¿Cómo se llama? | Sequía | Inundación | Nevada | Huracán | Las plantas y los animales lo pasan mal.
Ves humo en el monte. ¿A qué número llamas? | Al 112 | Al 100 | Al 000 | Al 1 | Es el número de todas las emergencias.
¿Qué puede provocar un incendio en el campo? | Una colilla o una hoguera | Un charco | Una sombra | Un silbido | En verano está prohibido hacer fuego.
¿Qué es un huracán? | Un viento muy fuerte que gira | Una ola pequeña | Una nube blanca | Un temblor | Nace sobre el mar caliente.
¿Qué llevas en una mochila de emergencia? | Agua, linterna y botiquín | Todos mis juguetes | Una maceta | Un televisor | Lo que hace falta de verdad.
Hay aviso rojo por lluvia. ¿Qué haces? | Me quedo en casa | Voy a ver la rambla | Cruzo por el agua con la bici | Bajo al sótano | Los avisos los da la Agencia Estatal de Meteorología.`);
export const SOCIALES5 = [['el globo y los mapas', GLOBO, 'globo3', MIN], ['el sistema solar', SOLAR, 'solar3', MIN], ['montañas, llanuras y costas', RELI3, 'relieve3', MIN], ['las rocas', ROCAS, 'rocas3', MIN], ['el agua del planeta', AGUA3, 'aguas3', MIN], ['terremotos, incendios y riadas', CATAS, 'catastrofes3', DES]];

const PRODU = banco(`
La lana de la oveja es… | una materia prima | un producto elaborado | un servicio | una máquina | Con ella se hacen jerséis.
Un jersey es… | un producto elaborado | una materia prima | un servicio | un animal | Alguien lo ha fabricado con lana.
¿Con qué materia prima se hace el papel? | Con madera | Con lana | Con arena | Con leche | Por eso reciclar papel salva árboles.
¿Con qué materia prima se hace el vidrio? | Con arena | Con madera | Con trigo | Con lana | Se funde a mucha temperatura.
¿Con qué se hace el queso? | Con leche | Con uvas | Con trigo | Con aceitunas | La leche es la materia prima.
¿Con qué se hace el aceite? | Con aceitunas | Con leche | Con arena | Con naranjas | Se prensan en la almazara.
Ordena el camino de una lata de tomate. | Huerta, fábrica, tienda, casa | Casa, tienda, fábrica, huerta | Tienda, huerta, casa, fábrica | Primero se cultiva y después se envasa.
¿Qué hace la industria? | Convierte materias primas en productos | Cura enfermos | Pesca peces | Enseña a leer | Se hace en las fábricas.
¿Qué trabajo es un servicio? | Médica | Pescador | Agricultora | Minero | No da una cosa, sino una ayuda.
¿Qué hace el comercio? | Vende los productos | Cultiva la tierra | Saca piedras | Fabrica coches | Puede ser en una tienda o por internet.
Un trabajo de casa, como cocinar para la familia, ¿es trabajo? | Sí, aunque no se pague | No, es un juego | Solo si se cobra | Hay que repartirlo entre todos.`);
const GENTE = banco(`
¿Qué es la población de un pueblo? | Las personas que viven en él | Sus casas | Sus calles | Sus árboles | Se cuenta en el padrón del ayuntamiento.
Una familia se va a vivir a otro país. ¿Cómo se llama eso? | Emigrar | Votar | Viajar de vacaciones | Reciclar | Para el país al que llegan, son inmigrantes.
¿Por qué se va la gente a vivir a otro país? | Por trabajo, estudios o una guerra | Porque está prohibido quedarse | Por cansancio | Por un juego | Muchas veces buscan una vida mejor.
Llega a clase una niña de otro país. ¿Qué haces? | La ayudo y le pregunto cosas de allí | La dejo sola | Me río de su nombre | Le digo que se vaya | Todos aprendemos de todos.
¿Dónde vive más gente en España? | En las ciudades y en la costa | En las montañas altas | En los bosques | En las islas pequeñas | En muchos pueblos del interior queda poca gente.
¿Qué le pasa a un pueblo del que se van los jóvenes? | Se queda casi vacío | Se hace ciudad | Le salen playas | Crece mucho | Cierran la escuela y las tiendas.
En un pueblo nacen 10 personas y mueren 4. ¿Cuántas más hay? | 6 | 14 | 4 | 10 | 10 menos 4 son 6.
¿Qué aportan las personas que vienen de otros sitios? | Trabajo, comidas, música e ideas | Solo problemas | Nada | Mal tiempo | La mezcla nos hace más ricos.
¿Qué diferencia hay entre un pueblo y una ciudad? | La ciudad tiene más gente y edificios altos | El pueblo tiene metro | La ciudad no tiene calles | Ninguna | En el pueblo suele haber más campo cerca.`);
const VIAL3 = banco(`
Una señal triangular con el borde rojo avisa de… | un peligro | una prohibición | un hospital | un aparcamiento | Hay que ir con cuidado.
Una señal redonda con el borde rojo dice… | que algo está prohibido | que hay un parque | que puedes correr | que hay una fiesta | Por ejemplo, no entrar en bici.
Una señal redonda y azul dice… | lo que hay que hacer | lo que está prohibido | un peligro | la hora | Por ejemplo, camino solo para bicis.
Una señal cuadrada y azul suele… | informar de algo | prohibir algo | avisar de animales | multar | Como el aparcamiento o el paso de peatones.
¿Qué significa la señal octogonal roja de «STOP»? | Parar siempre y mirar | Correr | Girar | Aparcar | Hay que parar aunque no venga nadie.
Vas en bici por la calle. ¿Qué te pones siempre? | Casco | Auriculares | Chanclas | Una capa | Y de noche, luces y ropa que se vea.
Caminas por una carretera sin acera. ¿Por qué lado vas? | Por la izquierda, para ver los coches de frente | Por el centro | Por la derecha, de espaldas | Por donde quieras | Así los ves venir.
¿Dónde te sientas en el coche con menos de 1,35 metros? | Detrás, en mi silla especial | Delante | En el maletero | En brazos | Y siempre con el cinturón.
¿Qué forma de ir al cole cuida el planeta y tu salud? | Andando o en bici | En coche, solo | En moto | En avión | No echa humos y haces ejercicio.
Baja un pasajero del autobús y quiere cruzar. ¿Qué hace? | Espera a que se vaya el autobús | Cruza por delante | Cruza por detrás corriendo | Se agacha | El autobús tapa la vista de los coches.`);
const DEREC3 = banco(`
¿Qué derecho tienen todos los niños del mundo? | A ir a la escuela | A conducir | A trabajar en una mina | A no lavarse | Está en la Convención sobre los Derechos del Niño.
¿Qué va junto a un derecho? | Un deber | Un regalo | Una multa | Un juego | Tengo derecho a que me escuchen y el deber de escuchar.
En casa, los chicos ven la tele y las chicas friegan. ¿Es justo? | No, las tareas son de todos | Sí | Solo los lunes | Eso es la igualdad.
Hay que elegir delegada o delegado. ¿Cómo se hace en clase? | Votando | Peleando | Lo elige el más fuerte | A gritos | En democracia, cada persona tiene un voto.
Tu propuesta ha perdido la votación. ¿Qué haces? | Aceptarlo y participar | Romper las papeletas | No hacer nada nunca más | Votar diez veces | Se respeta lo que decide la mayoría y se escucha a todos.
Dos compañeros se pelean. ¿Qué hace un mediador? | Ayuda a que hablen y se entiendan | Elige un ganador | Se pelea también | Lo graba | La paz se construye hablando.
Un niño recibe insultos todos los días. ¿Qué es? | Acoso, y hay que contarlo | Una broma | Un juego | Algo normal | Contarlo a un adulto no es chivarse: es ayudar.
En un parque no puede entrar una silla de ruedas. ¿Qué falta? | Una rampa | Una fuente | Un banco | Una farola | Los sitios tienen que ser para todas las personas.
¿Quién hace las leyes de España? | El Parlamento | La policía | Los jueces | Los bomberos | La policía hace que se cumplan y los jueces deciden si alguien las ha roto.
¿Cómo se llama la ley más importante de España? | La Constitución | El Quijote | El padrón | El pleno | Se aprobó en 1978.`);
const SIGLO = banco(`
¿Cuántos años tiene un siglo? | 100 | 10 | 1000 | 50 | Diez décadas son un siglo.
¿Cuántos años tiene una década? | 10 | 100 | 5 | 20 | De 2020 a 2029 va una.
¿En qué siglo vivimos? | En el siglo XXI | En el siglo XX | En el siglo XV | En el siglo X | Empezó en el año 2001.
¿Cuál de estos inventos es el más antiguo? | La rueda | El móvil | La tele | El avión | La rueda tiene más de 5000 años.
¿Cómo se llama una línea con fechas en orden? | Línea del tiempo | Mapa | Gráfico de barras | Regla | A la izquierda va lo más antiguo.
Tu abuela nació en 1955 y tu madre, en 1985. ¿Cuántos años tenía tu abuela? | 30 | 20 | 40 | 55 | De 1955 a 1985 van 30.
¿Cómo se llama el tiempo de antes de que se inventara la escritura? | Prehistoria | Edad Moderna | Siglo XXI | Futuro | La historia empieza con la escritura.
¿Qué es un documento escrito que cuenta el pasado? | Una carta antigua | Una vasija | Un castillo | Una espada | Es una fuente escrita.
Tu bisabuelo te cuenta cómo era su escuela. ¿Qué clase de fuente es? | Una fuente oral | Una fuente escrita | Una fuente de agua | Ninguna | La información viene de lo que cuenta.
¿En qué trabaja quien encuentra vasijas de hace dos mil años? | En la arqueología | En la meteorología | En la fontanería | En la astronomía | Con esas piezas se sabe cómo vivían.
¿Qué te dice cómo era tu pueblo hace cien años? | Fotos y edificios antiguos | El tiempo de mañana | Un videojuego | El menú del cole | Los museos y los mayores también ayudan.`);
const RED3 = banco(`
¿Cómo es una buena contraseña? | Larga y con letras, números y signos | Mi nombre | 1234 | La misma para todo | Solo la saben tú y tu familia.
Un desconocido te escribe en un juego y quiere quedar. ¿Qué haces? | No voy y se lo cuento a un adulto | Voy solo | Le doy mi dirección | Lo guardo en secreto | No sabes quién es de verdad.
Alguien ha puesto una foto tuya sin permiso. ¿Qué haces? | Pido que la quite y aviso en casa | Pongo una suya | No pasa nada nunca | La comparto | Tu imagen es tuya.
Un mensaje dice: «¡Has ganado un móvil! Pulsa aquí». ¿Qué es seguramente? | Un engaño | Un regalo | Una noticia | Un aviso del cole | Se borra sin pulsar.
En un chat se burlan de una compañera. ¿Qué haces? | No participo y lo cuento | Pongo una risa | Lo reenvío | Me invento otra cosa | Reenviar también hace daño.
Escribes TODO EN MAYÚSCULAS en un chat. ¿Qué parece? | Que gritas | Que susurras | Que cantas | Que duermes | Es una norma de cortesía en la red.
¿Qué NO se pone nunca en internet? | Mi dirección y mi teléfono | Un chiste | Una receta | Un dibujo de un gato | Son datos privados.
Llevas una hora con la tableta y te pican los ojos. ¿Qué haces? | Parar y mirar lejos | Acercarme más | Subir el brillo | Seguir otra hora | Y mejor sin pantallas antes de dormir.
¿Todo lo que sale en internet es verdad? | No, hay que comprobarlo | Sí, todo | Sí, si lleva foto | Busca quién lo dice y míralo en otro sitio.`);
const CONSU = banco(`
Quieres unas zapatillas nuevas, pero las tuyas están bien. ¿Qué es? | Un capricho | Una necesidad | Una deuda | Un impuesto | Antes de comprar: ¿lo necesito?
¿Qué orden cuida más el planeta? | Reducir, reutilizar, reciclar | Comprar, usar, tirar | Tirar, tirar, tirar | Reciclar, comprar, quemar | Lo mejor es gastar menos.
Sobra comida en casa. ¿Qué hacéis? | Guardarla para mañana | Tirarla | Dejarla al sol | Regarla | Tirar comida es tirar agua, trabajo y dinero.
¿Qué tomate ha viajado menos? | El de una huerta de aquí | El de otro continente | El que viene en avión | El de otro país | Menos viaje, menos humo.
¿Qué llevas a la compra? | Bolsas de tela | Diez bolsas de plástico | Nada, y compro bolsas | Una maleta con ruedas llena | Se usan muchísimas veces.
¿Dónde tiras las mondas de la fruta? | En el contenedor marrón | En el azul | En el amarillo | En el verde | Con lo orgánico se hace abono.
¿Dónde llevas una tele vieja? | Al ecoparque | Al contenedor azul | Al río | Al campo | Allí separan sus piezas.
Un anuncio dice que sin ese juguete no tendrás amigos. ¿Qué piensas? | Que quiere que compre | Que es verdad | Que es una ley | Que es una noticia | Los amigos no se compran.
¿Con qué puedes pagar en una tienda? | Con billetes, monedas o tarjeta | Con hojas de árbol | Con cromos | Con entradas de cine | La tarjeta gasta el dinero que tienes en el banco.`);
const CLIMA3 = banco(`
La Tierra se está calentando. ¿Cómo se llama ese problema? | Cambio climático | Eclipse | Marea | Rotación | Lo causan sobre todo los humos que echamos.
¿Qué le pasa al hielo de los polos con más calor? | Se derrite | Crece | Se vuelve salado | Cambia de color | Y el nivel del mar sube.
¿Qué gas de los coches y las fábricas calienta el planeta? | El dióxido de carbono | El oxígeno | El vapor de colonia | El helio de los globos | Forma como una manta alrededor de la Tierra.
¿Qué ayuda a frenar el cambio climático? | Plantar árboles y usar menos el coche | Quemar plásticos | Dejar luces encendidas | Talar bosques | Cada gesto suma.
¿Cómo es el clima de la Región de Murcia? | Seco y con veranos calurosos | Muy lluvioso | Nevado todo el año | Frío en verano | Es un clima mediterráneo seco.
¿Dónde hace más calor todo el año? | Cerca del ecuador | En el polo norte | En el polo sur | En la cima del Everest | Allí el sol cae más recto.
¿Qué paisaje hay donde casi nunca llueve? | El desierto | La selva | El prado | El glaciar | Allí viven cactus y dromedarios.
¿Qué paisaje hay donde llueve mucho y hace calor? | La selva | El desierto | El polo | La meseta | Es donde más seres vivos distintos hay.
¿Qué diferencia hay entre tiempo y clima? | El tiempo es de hoy; el clima, de muchos años | Son lo mismo | El clima es de esta tarde | El tiempo no cambia nunca | «Hoy llueve» es el tiempo.`);
const ESPA3 = banco(`
¿Qué hay dentro de España? | Comunidades autónomas | Continentes | Planetas | Océanos | Y dentro de muchas hay varias provincias.
¿Cuántas provincias tiene la Región de Murcia? | 1 | 3 | 8 | 17 | Es una comunidad de una sola provincia.
¿Qué comunidad está al este de Murcia? | La Comunidad Valenciana | Galicia | Extremadura | Canarias | Allí está Alicante.
¿Qué comunidad está al oeste de Murcia? | Andalucía | Cataluña | Asturias | Baleares | Limita con Almería y Granada.
¿Qué dos archipiélagos tiene España? | Baleares y Canarias | Galicia y Asturias | Ceuta y Melilla | Murcia y Alicante | Un archipiélago es un grupo de islas.
¿Quién dirige el Gobierno de España? | La presidenta o el presidente del Gobierno | El alcalde | La directora del cole | El rey solo | El alcalde dirige el pueblo o la ciudad.
¿A qué grupo de países pertenece España? | A la Unión Europea | A la Unión Lunar | A ninguno | A la Liga de fútbol | Muchos de esos países usan el euro.
¿Qué moneda usamos en España? | El euro | El dólar | La libra | El yen | Antes del año 2002 se usaba la peseta.
¿Con qué país limita España al norte? | Con Francia | Con Italia | Con Marruecos | Con Alemania | Y también con Andorra.`);
const PREHI = banco(`
¿De qué vivían las primeras personas? | De cazar, pescar y recoger frutos | De vender coches | De fabricar ropa | De navegar por internet | Todavía no sabían cultivar.
¿Qué quiere decir que eran nómadas? | Que iban de un sitio a otro | Que vivían en castillos | Que no comían | Que sabían leer | Seguían a los animales.
¿Qué cambió cuando aprendieron a cultivar? | Se quedaron a vivir en poblados | Dejaron de comer | Se fueron a la Luna | Olvidaron el fuego | Había que cuidar los campos.
¿De qué hacían las primeras herramientas? | De piedra, hueso y madera | De plástico | De acero | De papel | Por eso se llama Edad de Piedra.
¿Dónde pintaban animales? | En las paredes de las cuevas | En cuadernos | En lienzos | En la tele | En Cieza y en Moratalla hay pinturas así.
¿Para qué usaban el fuego? | Para calentarse, cocinar y alumbrarse | Para los coches | Para el móvil | Para regar | Fue uno de los grandes avances.
¿Qué aprendieron a usar después de la piedra? | Los metales | El plástico | La electricidad | El papel de aluminio | Primero el cobre, después el bronce y el hierro.
¿Vivieron las personas con los dinosaurios? | No, se habían extinguido mucho antes | Sí, los cazaban | Sí, eran sus mascotas | Pasaron más de 60 millones de años entre unos y otras.`);
export const SOCIALES6 = [['de la materia prima al producto', PRODU, 'productos3', MIN], ['dónde vive la gente', GENTE, 'poblacion3', MIN], ['señales y viajes seguros', VIAL3, 'vial3', MIN], ['derechos, deberes y votar', DEREC3, 'derechos3', MIN], ['años, siglos y huellas', SIGLO, 'siglos3', MIN], ['seguros en internet', RED3, 'internet3', MIN], ['comprar con cabeza', CONSU, 'consumo3', MIN], ['el clima y sus cambios', CLIMA3, 'clima3', DES], ['cómo se organiza España', ESPA3, 'espana3', DES], ['la vida en la Prehistoria', PREHI, 'prehistoria3', EXT]];
