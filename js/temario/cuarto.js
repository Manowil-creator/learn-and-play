// 4.º de primaria: temas añadidos en la v3.40 al comparar el temario con el currículo del segundo ciclo (Decreto 209/2022 de la Región de Murcia, anexo III).
// Llevan su objetivo (MIN, DES, EXT) como los de 1.º a 3.º. Lo que el decreto pide en el tercer ciclo se queda en 5.º y 6.º.
import { rnd, pick, shuffle, pares, may, mc, num, banco, lecturas } from './util.js';
import { MIN, DES, EXT, MAYOR, MENOR } from './segundo.js';
const uno = (...f) => () => pick(f)(), NOM = ['Ana', 'Leo', 'Sara', 'Omar', 'Nora', 'Hugo', 'Eva', 'Iker'];
const hora = m => `${Math.floor(m / 60) % 24}:${String(m % 60).padStart(2, '0')}`, dura = m => `${Math.floor(m / 60)} h ${m % 60} min`;

// ---------- Matemáticas ----------
export const romano = n => [[100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']].reduce((s, [v, l]) => { while (n >= v) { s += l; n -= v; } return s; }, '');
const descomponer4 = uno(() => { const m = rnd(1, 9) * 1000, [c, d, u] = [rnd(1, 9), rnd(1, 9), rnd(1, 9)], f = pick([[c * 100, d * 10], [c * 100, u], [d * 10, u]]), n = m + f[0] + f[1]; return num(`¿Qué número es ${m} + ${f[0]} + ${f[1]}?`, n, [m + f[0] * 10 % 10000 + f[1], m / 10 + f[0] + f[1], m + f[0] + f[1] * 10], `Cada cifra va a su sitio y en el hueco va un 0: ${n}.`); },
  () => { const n = rnd(12, 98) * 100 + rnd(1, 9) * 10; return num(`¿Cuántas decenas hay en ${n}?`, n / 10, [Math.floor(n / 100), n / 10 % 10, n / 10 + 10], `Una decena son 10. ${n} ÷ 10 = ${n / 10}.`); },
  () => { const k = rnd(1, 9); return num('¿Qué número redondo señala la flecha?', k * 100, [k * 100 + 100, k * 10, k * 100 - 50], `De 0 a 1000 hay 10 trozos: cada uno vale 100. La flecha está en ${k * 100}.`, { fig: ['recta', 0, 1000, 10, k] }); },
  () => { const a = rnd(1, 9), b = rnd(1, 9), n = a * 1000 + b * 10; return mc(`¿Cómo se descompone ${n}?`, `${a * 1000} + ${b * 10}`, [`${a * 1000} + ${b * 100}`, `${a * 100} + ${b * 10}`, `${a * 1000} + ${b}`], `Hay ${a} millares y ${b} decenas.`); });
const sumar4 = uno(() => { const a = rnd(1200, 6800), b = rnd(1100, 9990 - a), s = a + b; return num(`${a} + ${b} = ?`, s, [s - 10, s - 100, s + 1000], `Suma por columnas desde las unidades, sin olvidar lo que te llevas: ${s}.`); },
  () => { const a = rnd(4000, 9900), b = rnd(1100, a - 500), s = a - b; return num(`${a} − ${b} = ?`, s, [s + 10, s + 100, s + 1000], `Compruébalo sumando: ${s} + ${b} = ${a}.`); },
  () => { const a = rnd(1500, 4500), b = rnd(1200, 4500), n = pick(NOM); return num(`En el juego, ${n} tiene ${a} puntos y gana ${b} más. ¿Cuántos tiene ahora?`, a + b, [Math.abs(a - b), a + b + 100, a + b - 10], `Gana puntos, así que se suma: ${a} + ${b} = ${a + b}.`); });
const propiedades4 = uno(() => { const a = rnd(3, 9), b = rnd(2, 6); return mc(`¿Qué cuenta vale lo mismo que ${a} × ${10 + b}?`, `${a} × 10 + ${a} × ${b}`, [`${a} × 10 + ${b}`, `${a} × 10 × ${b}`, `${a + 1} × 10 + ${a} × ${b}`], `${10 + b} son 10 y ${b}: multiplico las dos partes por ${a} y las sumo.`); },
  () => { const [x, y, z] = pick([[25, 4, 100], [50, 2, 100], [5, 2, 10], [20, 5, 100]]), k = rnd(3, 9); return num(`${x} × ${k} × ${y} = ?`, z * k, [z * k * 10, x * k, z + k], `Cambia el orden: ${x} × ${y} = ${z}, y ${z} × ${k} = ${z * k}.`); },
  banco(`
Sumas dos números y cambias el orden. ¿Qué pasa? | El resultado es el mismo | El resultado es mayor | El resultado es menor | Ya no se puede | Con la multiplicación también pasa.
¿En qué cuentas NO puedes cambiar el orden? | En la resta y la división | En la suma y la multiplicación | En ninguna | Solo en la suma | 8 menos 3 no es lo mismo que 3 menos 8.
¿Cuánto es cualquier número multiplicado por 0? | 0 | El mismo número | 1 | 10 | Cero grupos de algo no son nada.
¿Cuánto es cualquier número multiplicado por 1? | El mismo número | 1 | 0 | El doble | Es un solo grupo.
¿Qué conviene juntar primero en 17 + 38 + 3? | 17 y 3 | 17 y 38 | 38 y 3 | No se puede juntar | 17 y 3 son 20, y sumar 38 es más fácil.`));
const prueba4 = uno(() => { const b = rnd(3, 9), c = rnd(4, 12), r = rnd(1, b - 1), n = b * c + r; return mc(`Al dividir ${n} entre ${b} salen ${c} y sobran ${r}. ¿Cómo lo compruebas?`, `${b} × ${c} + ${r}`, [`${b} × ${c} − ${r}`, `${b} + ${c} + ${r}`, `${n} × ${b} + ${r}`], `Divisor por cociente, más el resto: ${b * c} + ${r} = ${n}.`); },
  () => { const b = rnd(3, 9), c = rnd(4, 12), r = rnd(1, b - 1), ok = Math.random() < .5, n = b * c + r + (ok ? 0 : pick([1, -1, 2])); return mc(`${pick(NOM)} divide ${n} entre ${b}. Dice que salen ${c} y sobran ${r}. ¿Está bien?`, ok ? 'Sí' : 'No', ['Sí', 'No'], `${b} × ${c} = ${b * c} y ${b * c} + ${r} = ${b * c + r}. ${ok ? 'Coincide' : `Tenía que dar ${n}`}.`); },
  () => { const b = rnd(4, 9); return num(`Divides entre ${b}. ¿Qué resto NO puede salir nunca?`, b, [b - 1, 1, 0], `El resto siempre es menor que el divisor: si sobran ${b}, toca uno más a cada uno.`, { escribir: false }); });
const mental4 = uno(() => { const a = rnd(12, 45); return num(`${a} × 11 = ?`, a * 11, [a * 10, a * 10 + 11, a * 11 + 10], `Diez veces y una más: ${a * 10} + ${a} = ${a * 11}.`); },
  () => { const a = rnd(12, 30); return num(`${a} × 9 = ?`, a * 9, [a * 10, a * 10 - 9, a * 9 + 10], `Diez veces menos una: ${a * 10} − ${a} = ${a * 9}.`); },
  () => { const a = rnd(11, 99), k = pick([10, 100]); return num(`${a * k} ÷ ${k} = ?`, a, [a * 10, a * k - k, a + 10], `Al dividir entre ${k} se ${k === 10 ? 'quita un cero' : 'quitan dos ceros'}.`); },
  () => { const a = rnd(12, 95) * 10; return num(`1000 − ${a} = ?`, 1000 - a, [1100 - a, 990 - a, 1010 - a], `Cuenta hacia arriba desde ${a} hasta 1000: van ${1000 - a}.`); },
  () => { const b = rnd(3, 12), a = rnd(1, b - 1); return mc(`¿Cuánto le falta a ${a}/${b} para llegar a 1?`, `${b - a}/${b}`, [`${b - a}/${b - 1}`, `${a}/${b}`, `${b}/${b - a}`].filter(x => x !== `${b - a}/${b}`), `1 entero son ${b}/${b}. Faltan ${b - a}/${b}.`); });
const ordenFrac4 = uno(() => { const b = rnd(6, 12), s = shuffle([...Array(b - 1)].map((_, i) => i + 1)).slice(0, 3).sort((x, y) => x - y), t = l => l.map(x => `${x}/${b}`).join(', '); return mc('¿Qué fracciones van de menor a mayor?', t(s), [t([...s].reverse()), t([s[1], s[0], s[2]]), t([s[0], s[2], s[1]])], `Todas son partes de ${b}: mira solo el número de arriba.`); },
  () => { const b = pick([6, 8, 10, 12]), a = rnd(1, b / 2 - 1); return mc('¿Cuál es menos de la mitad?', `${a}/${b}`, [`${b / 2}/${b}`, `${b / 2 + 1}/${b}`, `${b - 1}/${b}`], `La mitad de ${b} es ${b / 2}. ${a} es menos que ${b / 2}.`); },
  () => { const [a, b] = shuffle([2, 3, 4, 5, 6, 8, 10, 12]).slice(0, 2); return mc(`¿Qué signo va en medio? 1/${a} ___ 1/${b}`, a < b ? MAYOR : MENOR, [MAYOR, MENOR, '='], `Entre menos se reparte, más grande es el trozo: 1/${Math.min(a, b)} es mayor.`); },
  () => { const b = rnd(3, 12); return mc('¿Qué fracción vale lo mismo que 1 entero?', `${b}/${b}`, [`1/${b}`, `${b - 1}/${b}`, `${b}/1`], `Si coges las ${b} partes de ${b}, lo tienes todo.`); });
const estimar4 = uno(() => { const a = rnd(2, 9), b = rnd(3, 9), n = a * 100 + pick([-3, -2, -1, 1, 2, 3]), c = a * b * 100; return num(`Sin hacer la cuenta: ${n} × ${b} es más o menos…`, c, [c / 10, c * 10, c + 100 * b * 2], `${n} es casi ${a * 100}. ${a * 100} × ${b} = ${c}.`, { escribir: false }); },
  () => { const a = rnd(21, 79), b = rnd(3, 9), v = a * b, t = pick([v, v, v * 10, Math.round(v / 10)]); return mc(`Una calculadora dice que ${a} × ${b} = ${t}. ¿Puede ser?`, t === v ? 'Sí' : t > v ? 'No, es demasiado' : 'No, es muy poco', ['Sí', 'No, es demasiado', 'No, es muy poco'], `${a} es casi ${Math.round(a / 10) * 10}, y ${Math.round(a / 10) * 10} × ${b} = ${Math.round(a / 10) * 10 * b}.`); },
  () => { const a = rnd(1, 5), b = rnd(1, 4), [x, y] = [a * 1000 + pick([-20, -10, 10, 30]), b * 1000 + pick([-30, -10, 20, 10])], c = (a + b) * 1000; return num(`Dos pueblos tienen ${x} y ${y} vecinos. ¿Cuántos hay más o menos entre los dos?`, c, [c + 2000, c / 10, c + 1000], `Unos ${a * 1000} y unos ${b * 1000}: unos ${c}.`, { escribir: false }); });
const RECTAS = banco(`
Las vías del tren nunca se juntan. ¿Cómo son? | Paralelas | Perpendiculares | Oblicuas | Curvas | Siempre están a la misma distancia.
Dos calles se cruzan formando esquinas rectas. ¿Cómo son? | Perpendiculares | Paralelas | Oblicuas | Iguales | Forman cuatro ángulos rectos.
Dos rectas se cruzan, pero no forman ángulos rectos. ¿Cómo son? | Oblicuas | Paralelas | Perpendiculares | Curvas | Como las hojas de unas tijeras a medio abrir.
¿Cómo son los dos lados de enfrente en un rectángulo? | Paralelos | Perpendiculares | Oblicuos | Curvos | Nunca se juntan, aunque los alargues.
¿Cómo son dos lados que se tocan en un cuadrado? | Perpendiculares | Paralelos | Oblicuos | Curvos | En cada esquina hay un ángulo recto.
¿Cómo se llama un trozo de recta con principio y fin? | Segmento | Semirrecta | Ángulo | Círculo | La recta entera no tiene principio ni fin.
¿Cómo se llama una recta que empieza en un punto y no acaba? | Semirrecta | Segmento | Recta | Lado | Como un rayo de luz que sale de una linterna.
¿Con qué instrumento compruebas si un ángulo es recto? | Con la escuadra | Con el compás | Con la balanza | Con el reloj | Tiene una esquina recta para comparar.
¿Con qué instrumento dibujas un círculo? | Con el compás | Con la escuadra | Con la regla | Con el termómetro | Se clava en el centro y se gira.
A las tres en punto, ¿qué ángulo forman las agujas? | Recto | Agudo | Obtuso | Ninguno | Una señala arriba y la otra, a la derecha.`);
const patrones4 = uno(() => { const k = rnd(2, 5), s = rnd(1, 6), [a, b, c] = shuffle([2, 3, 4, 5, 6, 7, 8]).slice(0, 3), f = x => x * k + s; return num(`Una máquina multiplica siempre por lo mismo y después suma siempre lo mismo. Del ${a} saca ${f(a)} y del ${b} saca ${f(b)}. ¿Qué saca del ${c}?`, f(c), [f(c) - s, f(c) + k, f(c) + 1], `Multiplica por ${k} y suma ${s}: ${c} × ${k} + ${s} = ${f(c)}.`); },
  () => { const s = rnd(3, 5), k = rnd(2, 4), l = [s, s * k, s * k * k, s * k * k * k]; return mc(`¿Qué regla sigue la serie ${l.join(', ')}?`, `Multiplicar por ${k}`, [`Sumar ${s * k - s}`, `Multiplicar por ${k + 1}`, `Sumar ${k}`], `${l[0]} × ${k} = ${l[1]} y ${l[1]} × ${k} = ${l[2]}. No se suma siempre lo mismo.`); },
  () => { const n = rnd(4, 9); return num(`Haces cuadrados en fila con palillos: 1 cuadrado, 4 palillos; 2, 7 palillos; 3, 10. ¿Cuántos palillos hacen falta para ${n} cuadrados?`, 3 * n + 1, [4 * n, 3 * n, 3 * n + 4], `El primero lleva 4 y cada uno de los demás, 3 más: 3 × ${n} + 1 = ${3 * n + 1}.`); });
const romanos4 = uno(() => { const n = rnd(4, 89); return num(`¿Qué número es ${romano(n)}?`, n, [n + 2, Math.abs(n - 10), n + 10, n + 1], `${romano(n)} vale ${n}.`); },
  () => { const n = rnd(4, 89); return mc(`¿Cómo se escribe ${n} en números romanos?`, romano(n), [n + 1, n + 10, n - 1, n + 5].map(romano), `I vale 1; V, 5; X, 10; L, 50; C, 100. Una letra menor delante resta.`); },
  banco(`
¿Cuánto vale la C en los números romanos? | 100 | 50 | 10 | 1000 | Viene de «centum», que en latín es cien.
¿Cuánto vale la L en los números romanos? | 50 | 5 | 100 | 10 | Por eso LX es 60 y XL es 40.
¿Por qué IX es 9 y no 11? | Porque la I va delante y resta | Porque la I va detrás y suma | Porque está mal | Porque X vale 9 | XI, con la I detrás, sí es 11.
¿Dónde se ven hoy números romanos? | En algunos relojes y en los siglos | En las matrículas | En los precios | En los teléfonos | También en los nombres de reyes y papas.`));
const LOGICA4 = banco(`
Ana es más alta que Leo. Leo es más alto que Eva. ¿Quién es el más bajo de los tres? | Eva | Leo | Ana | No se sabe | De más a menos: Ana, Leo y Eva.
Pienso un número de dos cifras iguales. Sus cifras suman 8. ¿Cuál es? | 44 | 88 | 35 | 80 | 4 y 4 son 8.
Soy par, mayor que 20 y menor que 30, y estoy en la tabla del 7. ¿Quién soy? | 28 | 21 | 24 | 26 | En la tabla del 7 están 21 y 28. El par es 28.
Un caracol sube 3 metros de día y baja 1 de noche. ¿Cuánto ha subido después de dos días y dos noches? | 4 metros | 6 metros | 2 metros | 5 metros | Cada día entero avanza 2 metros.
Si hoy es miércoles, ¿qué día será dentro de 10 días? | Sábado | Viernes | Miércoles | Domingo | A los 7 días es miércoles otra vez. Faltan 3.
En una granja hay gallinas y conejos: 3 cabezas y 8 patas. ¿Cuántos conejos hay? | 1 | 2 | 3 | 0 | Un conejo tiene 4 patas y dos gallinas, otras 4.
Todos los zurps son azules. Milo es un zurp. ¿Qué sabes de Milo? | Que es azul | Que es rojo | Que es grande | Nada | Si todos lo son, Milo también.
Cortas una cuerda en 5 trozos. ¿Cuántos cortes haces? | 4 | 5 | 6 | 3 | Con un corte ya salen dos trozos.
Una docena de huevos cuesta 3 €. ¿Cuánto cuestan 4 docenas? | 12 € | 7 € | 36 € | 48 € | Los 12 huevos de la docena no hacen falta: 4 por 3.`);
export const MATES7 = [['descomponer y colocar números', descomponer4, 'descomponer4', MIN], ['sumas y restas hasta 9999', sumar4, 'sumar4', MIN], ['trucos: cambiar el orden y partir', propiedades4, 'propiedades4', MIN], ['comprobar una división', prueba4, 'prueba4', MIN], ['cálculo mental', mental4, 'mental4', MIN], ['ordenar fracciones', ordenFrac4, 'ordenFrac4', MIN], ['¿puede ser ese resultado?', estimar4, 'estimar4', MIN], ['paralelas y perpendiculares', RECTAS, 'rectas4', MIN], ['descubrir la regla', patrones4, 'patrones4', MIN]];
export const MATES7B = [['números romanos', romanos4, 'romanos4', DES], ['acertijos de pensar', LOGICA4, 'logica4', EXT]];

const figuras4 = uno(() => { const L = { cuadrado: 'cuatro lados iguales y cuatro ángulos rectos', rectángulo: 'los lados iguales de dos en dos y cuatro ángulos rectos', rombo: 'cuatro lados iguales y ningún ángulo recto', trapecio: 'solo dos lados paralelos', pentágono: 'cinco lados', hexágono: 'seis lados', octógono: 'ocho lados' }, n = pick(Object.keys(L)); return mc(`¿Qué figura tiene ${L[n]}?`, may(n), Object.keys(L).map(may), `El ${n} tiene ${L[n]}.`); },
  () => { const [n, k] = pick([['trapecio', 4], ['pentágono', 5], ['hexágono', 6], ['octógono', 8]]); return num('¿Cuántos ángulos tiene este polígono?', k, [k + 1, k - 1, k + 2], `Es un ${n}: tiene ${k} lados, ${k} vértices y ${k} ángulos.`, { fig: ['forma', n] }); },
  banco(`
¿Qué es un polígono regular? | El que tiene todos los lados y ángulos iguales | El que tiene muchos lados | El que es pequeño | El que tiene curvas | El cuadrado es regular; el rectángulo alargado, no.
¿Cómo se llama un polígono de cuatro lados? | Cuadrilátero | Triángulo | Pentágono | Círculo | «Cuadri» quiere decir cuatro.
¿Cuál de estos es un cuadrilátero? | El rombo | El triángulo | El hexágono | El círculo | Tiene cuatro lados.
Cortas un rectángulo por la diagonal y vuelves a juntar los dos trozos. ¿Qué sale? | Un rectángulo | Un círculo | Un hexágono | Un octógono | La diagonal lo parte en dos triángulos iguales.
¿Qué une una diagonal? | Dos vértices que no están seguidos | Dos lados seguidos | El centro y un lado | Dos polígonos | Cruza la figura por dentro.
¿Cuántas diagonales tiene un triángulo? | 0 | 1 | 3 | 2 | Todos sus vértices están seguidos.`));
const CUERPO = [['prisma de base cuadrada', 6, 8, 12], ['prisma de base triangular', 5, 6, 9], ['prisma de base hexagonal', 8, 12, 18], ['pirámide de base cuadrada', 5, 5, 8], ['pirámide de base triangular', 4, 4, 6]];
const cuerpos4 = uno(() => { const [n, c, v, a] = pick(CUERPO), [k, x] = pick([['caras', c], ['vértices', v], ['aristas', a]]), art = n[0] === 'c' || n.startsWith('pris') ? 'un' : 'una'; return num(`¿Cuántos ${k} tiene ${art} ${n}?`.replace('Cuántos caras', 'Cuántas caras').replace('Cuántos aristas', 'Cuántas aristas'), x, [c, v, a, x + 1, x + 2].filter(y => y !== x), `Tiene ${c} caras, ${v} vértices y ${a} aristas.`); },
  banco(`
¿Qué cuerpo tiene dos bases iguales y las demás caras son rectángulos? | El prisma | La pirámide | La esfera | El cono | Como una caja de zapatos.
¿Qué cuerpo tiene una sola base y caras que se juntan en un punto? | La pirámide | El prisma | El cilindro | La esfera | Las caras de los lados son triángulos.
¿Qué son las aristas de un cuerpo? | Las líneas donde se juntan dos caras | Las caras | Las puntas | El interior | En un dado hay 12.
¿Qué cuerpos ruedan porque tienen una parte curva? | Cilindro, cono y esfera | Cubo y prisma | Pirámide y cubo | Ninguno | Se llaman cuerpos redondos.
Abres una caja de cartón y la pones plana. ¿Cómo se llama ese dibujo? | Desarrollo | Diagonal | Perímetro | Sombra | Si la doblas, vuelve a ser la caja.
¿Qué forma tiene un bote de tomate? | Cilindro | Cono | Esfera | Prisma | Tiene dos círculos y una parte curva.`));
const perimetro4 = uno(() => { const a = rnd(5, 20), b = rnd(3, 15); return a === b ? perimetro4() : num(`Un huerto rectangular mide ${a} metros de largo y ${b} de ancho. ¿Cuántos metros de valla lo rodean?`, 2 * (a + b), [a + b, a * b, 2 * a + b], `Son dos lados de ${a} y dos de ${b}: ${2 * a} + ${2 * b} = ${2 * (a + b)} m.`); },
  () => { const [n, k] = pick([['triángulo', 3], ['pentágono', 5], ['hexágono', 6], ['octógono', 8]]), l = rnd(3, 12); return num(`Todos los lados de un ${n} miden ${l} cm. ¿Cuál es su perímetro?`, k * l, [k + l, (k + 1) * l, (k - 1) * l], `Tiene ${k} lados iguales: ${k} × ${l} = ${k * l} cm.`); },
  () => { const l = rnd(4, 25); return num(`Un cuadrado tiene ${4 * l} cm de perímetro. ¿Cuánto mide cada lado?`, l, [2 * l, 4 * l - 4, l + 4], `Son 4 lados iguales: ${4 * l} ÷ 4 = ${l} cm.`); },
  () => { const a = rnd(6, 15), b = rnd(2, 5), v = rnd(2, 4); return num(`Una pista mide ${a * 10} metros de largo y ${b * 10} de ancho. Das ${v} vueltas por el borde. ¿Cuántos metros corres?`, v * 20 * (a + b), [20 * (a + b), v * 10 * (a + b), v * 20 * (a + b) + 100], `Una vuelta son ${20 * (a + b)} m. ${v} × ${20 * (a + b)} = ${v * 20 * (a + b)}.`); });
const gastos4 = uno(() => { const i = rnd(4, 9) * 5, g = rnd(2, 3) * 5, h = rnd(1, 4); return num(`${pick(NOM)} recibe ${i} € y gasta ${g} € en un libro y ${h} € en pipas. ¿Cuánto le queda?`, i - g - h, [i - g, i - h, i + g + h], `Gasta ${g} + ${h} = ${g + h} €. ${i} − ${g + h} = ${i - g - h} €.`); },
  () => { const s = rnd(2, 6), m = rnd(4, 9); return num(`Quieres un juego de ${s * m} € y ahorras ${s} € cada semana. ¿Cuántas semanas tardas?`, m, [m + 1, s * m - s, m - 1], `${s * m} ÷ ${s} = ${m} semanas.`); },
  () => { const a = rnd(2, 5), b = a * 3 - rnd(1, a); return mc(`Un cuaderno cuesta ${a} €. Un paquete de tres cuesta ${b} €. ¿Qué sale mejor si quieres tres?`, 'El paquete de tres', ['Comprarlos sueltos', 'Es igual'], `Sueltos cuestan 3 × ${a} = ${a * 3} €. El paquete, ${b} €.`); },
  banco(`
¿Qué es un ingreso? | Dinero que entra | Dinero que sale | Dinero que se pierde | Una tienda | El sueldo o la paga son ingresos.
¿Qué es un gasto? | Dinero que sale | Dinero que entra | Dinero guardado | Un premio | Comprar comida o pagar la luz.
En casa entran 1800 € y se gastan 1900 €. ¿Qué pasa? | Se gasta más de lo que entra | Sobra dinero | Entra lo mismo que sale | Se ahorran 100 € | Faltan 100 €: hay que gastar menos o usar ahorros.`));
const duracion4 = uno(() => { const m = rnd(65, 190); return mc(`Una película dura ${m} minutos. ¿Cuánto es en horas y minutos?`, dura(m), [dura(m + 10), dura(m + 60), m < 100 ? dura(m + 20) : `${Math.floor(m / 100)} h ${m % 100} min`, dura(m - 5)], `Quita 60 minutos por cada hora: quedan ${m % 60} minutos.`); },
  () => { const a = rnd(9, 18) * 60 + 5 * rnd(6, 11), d = 5 * rnd(13, 29), f = a + d; return mc(`Un autobús sale a las ${hora(a)} y tarda ${dura(d)}. ¿A qué hora llega?`, hora(f), [f + 60, f - 60, f + 10, f - 5].map(hora), `Suma primero la hora y después los minutos: llega a las ${hora(f)}.`); },
  () => { const h = rnd(1, 4), m = 5 * rnd(1, 11); return num(`¿Cuántos minutos son ${h} h ${m} min?`, h * 60 + m, [h * 100 + m, h * 60, (h + 1) * 60 + m], `${h} × 60 = ${h * 60}, y ${m} más: ${h * 60 + m}.`); },
  () => { const a = rnd(9, 17) * 60 + 5 * rnd(7, 11), d = 5 * rnd(6, 11); return num(`Empiezas a leer a las ${hora(a)} y acabas a las ${hora(a + d)}. ¿Cuántos minutos has leído?`, d, [d + 10, d - 5, d + 40], `Hasta la hora en punto van ${60 - a % 60} minutos y después, ${(a + d) % 60 || 60}.`); });
const MED = [['m', 'cm', 100, 'metros', 'centímetros'], ['km', 'm', 1000, 'kilómetros', 'metros'], ['kg', 'g', 1000, 'kilos', 'gramos'], ['l', 'ml', 1000, 'litros', 'mililitros']];
const compara4 = uno(() => { const [A, B, f] = pick(MED), a = rnd(1, 5), b = f / 100 * 5 * rnd(1, 19); return num(`¿Cuántos ${B} son ${a} ${A} y ${b} ${B}?`, a * f + b, [a * f * 10 + b, a + b, a * f / 10 + b], `${a} ${A} son ${a * f} ${B}. ${a * f} + ${b} = ${a * f + b}.`); },
  () => { const [A, B, f] = pick(MED), a = rnd(2, 6), x = a * f, y = x + pick([-1, 1]) * f / 10 * rnd(1, 4), [p, q] = [`${a} ${A}`, `${y} ${B}`]; return mc(`¿Qué es más: ${p} o ${q}?`, x > y ? p : q, [p, q, 'Es lo mismo'], `${p} son ${x} ${B}. Compara ${x} y ${y}.`); },
  () => { const l = shuffle([['3 m', 300], ['250 cm', 250], ['2 m', 200], ['90 cm', 90], ['1 km', 100000]]).slice(0, 3), s = [...l].sort((a, b) => a[1] - b[1]).map(x => x[0]), t = x => x.join(', '); return mc('¿Qué va de menor a mayor?', t(s), [t([...s].reverse()), t([s[1], s[0], s[2]]), t([s[0], s[2], s[1]])], 'Pásalo todo a centímetros y compara.'); },
  () => { const v = pick([200, 250, 500]), n = 1000 / v, k = rnd(1, 4); return num(`¿Cuántos vasos de ${v} ml llenas con ${k} ${k === 1 ? 'litro' : 'litros'}?`, n * k, [n * k + 1, n * k * 10, n + k], `En 1 litro hay 1000 ml: salen ${n} vasos. ${k} × ${n} = ${n * k}.`); });
const ANIM = [['Perro', 'Gato', 'Pez'], ['Tren', 'Coche', 'Bici'], ['Playa', 'Campo', 'Museo']];
// Listas fijas, no al azar: cada una lleva su grabación
const VOTOS = [[0, 1, 0, 2, 0, 1, 0], [1, 0, 2, 1, 1, 0, 2, 1], [2, 2, 0, 1, 2, 0], [0, 2, 1, 0, 2, 0, 2, 0, 2]];
const tablas4 = uno(() => { const s = pick(ANIM), k = pick([2, 5, 10]), v = shuffle([2, 3, 4, 5, 6, 7]).slice(0, 3), i = rnd(0, 2); return num(`Cada círculo vale ${k} votos. ¿Cuántos votos tiene ${s[i]}?`, v[i] * k, [v[i], v[i] * k + k, v[i] + k], `Hay ${v[i]} círculos: ${v[i]} × ${k} = ${v[i] * k}.`, { fig: ['pictograma', ...s.flatMap((x, j) => [x, v[j]])] }); },
  () => { const s = pick(ANIM).map(x => x.toLowerCase()), l = pick(VOTOS).map(k => s[k]), n = s.map(x => l.filter(y => y === x).length), i = rnd(0, 2); return num(`Han votado: ${l.join(', ')}. ¿Cuál es la frecuencia de «${s[i]}»?`, n[i], [n[i] + 1, l.length, n[i] - 1], `La frecuencia es cuántas veces sale: ${n[i]}.`); },
  () => { const a = [rnd(5, 15), rnd(5, 15)], b = [rnd(5, 15), rnd(5, 15)], x = a[0] + a[1], y = b[0] + b[1]; return x === y ? tablas4() : mc(`En 4.º A leen ${a[0]} libros en abril y ${a[1]} en mayo. En 4.º B, ${b[0]} en abril y ${b[1]} en mayo. ¿Qué clase ha leído más?`, x > y ? '4.º A' : '4.º B', ['4.º A', '4.º B', 'Las dos igual'], `4.º A lee ${x} y 4.º B, ${y}.`); },
  banco(`
¿Qué gráfico usa dibujos para representar los datos? | El pictograma | El de barras | El reloj | El plano | Cada dibujo puede valer uno, dos, diez…
Quieres saber el deporte preferido de tu clase. ¿Qué haces primero? | Preguntar y apuntar los datos | Dibujar las barras | Elegir el mío | Contar los balones | Sin datos no hay gráfico.
En un gráfico de barras, ¿qué dice la altura de cada barra? | Cuántos hay | El color preferido | El orden en que votaron | Nada | Cuanto más alta, mayor es la frecuencia.`));
const azar4 = uno(() => { const [a, b, c] = shuffle([1, 3, 5, 7]).slice(0, 3), C = ['rojas', 'azules', 'verdes'], v = [a, b, c], i = v.indexOf(Math.max(...v)), j = v.indexOf(Math.min(...v)), mas = Math.random() < .5; return mc(`En una bolsa hay ${a} ${a === 1 ? 'bola roja' : 'bolas rojas'}, ${b} ${b === 1 ? 'azul' : 'azules'} y ${c} ${c === 1 ? 'verde' : 'verdes'}. ¿De qué color es ${mas ? 'más' : 'menos'} probable sacar una?`, ['Rojo', 'Azul', 'Verde'][mas ? i : j], ['Rojo', 'Azul', 'Verde'], `Hay ${mas ? 'más' : 'menos'} bolas ${C[mas ? i : j]} que de los otros colores.`); },
  () => { const [a, b] = shuffle([2, 3, 4, 6, 8]).slice(0, 2); return mc(`La bolsa 1 tiene una bola con premio y ${a} sin premio. La bolsa 2, una con premio y ${b} sin premio. ¿Cuál eliges?`, a < b ? 'La bolsa 1' : 'La bolsa 2', ['La bolsa 1', 'La bolsa 2', 'Da igual'], `Hay un premio en cada una: conviene la que tiene menos bolas sin premio.`); }, banco(`
Tiras un dado. ¿Qué es más probable? | Que salga menos de 5 | Que salga un 6 | Que salga un 7 | Que salga un 1 | Vale 1, 2, 3 o 4: son cuatro caras de seis.
Tiras un dado. ¿Qué es igual de probable que sacar un número par? | Sacar un número impar | Sacar un 6 | Sacar un 1 | Sacar más de 4 | Hay tres pares y tres impares.
Tiras una moneda 100 veces. ¿Cuántas caras saldrán más o menos? | Unas 50 | 100 | 0 | Unas 90 | No tienen por qué ser justo 50, pero estará cerca.
Una ruleta tiene tres partes rojas y una azul, todas iguales. ¿Qué sale más? | Rojo | Azul | Los dos igual | Ninguno | Hay tres partes de cuatro.
¿Qué suceso es seguro? | Que mañana sea otro día | Que mañana llueva | Que gane mi equipo | Que me toque la lotería | Los demás pueden pasar o no.
¿Qué suceso es imposible? | Sacar un 9 con un dado normal | Sacar un 2 con un dado | Que salga cruz | Que nieve en enero | El dado normal llega hasta 6.`));
const incognita4 = uno(() => { const s = pick(['★', '●', '▲']), a = rnd(5, 20), b = rnd(3, 12), c = rnd(1, 9); return num(`${s} + ${b} = ${a + b + c} − ${c}. ¿Cuánto vale ${s}?`, a, [a + b, a + c, a - 1], `${a + b + c} − ${c} = ${a + b}. Para llegar desde ${b} faltan ${a}.`); },
  () => { const s = pick(['★', '●', '▲']), [k, a, m] = pick([[3, 6, 2], [4, 3, 6], [6, 4, 3], [2, 9, 3], [5, 4, 2], [3, 8, 4], [4, 5, 2], [6, 6, 4]]); return num(`${k} × ${s} = ${m} × ${k * a / m}. ¿Cuánto vale ${s}?`, a, [a + 1, k * a / m, k * a], `${m} × ${k * a / m} = ${k * a}. ¿Qué número por ${k} da ${k * a}? El ${a}.`); },
  () => { const a = rnd(2, 9), k = rnd(2, 6), c = rnd(1, 9); return num(`Pienso un número, lo multiplico por ${k}, sumo ${c} y sale ${a * k + c}. ¿Qué número era?`, a, [a * k, a + c, a + 1], `Hacia atrás: ${a * k + c} − ${c} = ${a * k}, y ${a * k} ÷ ${k} = ${a}.`); },
  () => { const a = rnd(2, 9), b = rnd(2, 9), c = rnd(2, 9), d = rnd(2, 9), x = a * b, y = c * d; return mc(`¿Qué signo va en medio? ${a} × ${b} ___ ${c} × ${d}`, x === y ? '=' : x > y ? MAYOR : MENOR, [MAYOR, MENOR, '='], `Un lado vale ${x} y el otro, ${y}.`); });
const robot4 = uno(() => { const n = rnd(3, 5), k = rnd(3, 6), m = k + pick([-1, 1]); return num(`El robot tiene que dar ${n * k} pasos, pero su programa dice «repite ${n} veces: avanza ${m}». ¿Cuánto debe avanzar cada vez?`, k, [m, n, k + 2], `${n * k} ÷ ${n} = ${k} pasos cada vez.`); },
  () => { const s = rnd(1, 9), n = rnd(3, 5), k = rnd(2, 6); return num(`Empieza con ${s}. Repite ${n} veces: suma ${k}. ¿Qué número sale?`, s + n * k, [n * k, s + k, s + n + k], `Sumas ${n} veces ${k}, que son ${n * k}: ${s} + ${n * k} = ${s + n * k}.`); },
  () => { const x = rnd(5, 40), par = x % 2 === 0; return num(`«Si el número es par, calcula la mitad. Si no, súmale 1». Entra el ${x}. ¿Qué sale?`, par ? x / 2 : x + 1, [par ? x + 1 : x - 1, x, x * 2], `${x} ${par ? 'es par: la mitad' : 'no es par: uno más'} es ${par ? x / 2 : x + 1}.`); },
  banco(`
¿Qué dibuja el robot con «repite 4 veces: avanza 5 y gira un ángulo recto»? | Un cuadrado | Un triángulo | Un círculo | Una línea recta | Cuatro lados iguales y cuatro esquinas rectas.
Un programa no hace lo que quieres. ¿Qué haces? | Lo sigo paso a paso para ver dónde falla | Lo borro entero | Lo repito igual | Cambio de ordenador | A eso se le llama depurar.
Las órdenes son: «ponte los zapatos» y después «ponte los calcetines». ¿Qué falla? | El orden | El número de órdenes | Nada | La repetición | En un programa el orden importa.`));
const LUG = ['Cole', 'Parque', 'Museo', 'Farmacia'], CAS = i => 'ABCD'[i % 4] + (Math.floor(i / 4) + 1), ELL = ['el colegio', 'el parque', 'el museo', 'la farmacia'], DEL = ['Del colegio', 'Del parque', 'Del museo', 'De la farmacia'], AL = ['al colegio', 'al parque', 'al museo', 'a la farmacia'];
const plano4 = () => { const d = shuffle([...Array(16)].map((_, i) => i)).slice(0, 4), fig = { fig: ['plano', ...d] }, [i, j] = shuffle([0, 1, 2, 3]).slice(0, 2), X = k => k % 4, Y = k => Math.floor(k / 4), dx = X(d[j]) - X(d[i]), dy = Y(d[j]) - Y(d[i]), t = Math.abs(dx) + Math.abs(dy);
  const lado = (n, a, b) => `${Math.abs(n)} ${Math.abs(n) === 1 ? 'casilla' : 'casillas'} ${n > 0 ? a : b}`, camino = (x, y) => [x && lado(x, 'a la derecha', 'a la izquierda'), y && lado(y, 'hacia abajo', 'hacia arriba')].filter(Boolean).join(' y ');
  return pick([() => num(`${DEL[i]} ${AL[j]}, sin ir en diagonal, ¿cuántas casillas avanzas como mínimo?`, t, [t + 1, t + 2, Math.max(0, t - 1)], `${may(camino(dx, dy))}: ${t} en total.`, fig),
    () => mc(`¿Cómo vas ${DEL[i].toLowerCase()} ${AL[j]}?`, may(camino(dx, dy)), [camino(-dx, -dy), dx && dy ? camino(-dx, dy) : camino(dx || 1, dy || 1), camino(dx ? dx + Math.sign(dx) : 0, dy ? dy + Math.sign(dy) : 0)].map(may), `Pon el dedo en ${ELL[i]} y cuenta casillas hasta ${ELL[j]}.`, fig),
    () => mc(`Sales ${DEL[i].toLowerCase()} y avanzas ${camino(dx, dy)}. ¿En qué casilla acabas?`, CAS(d[j]), [CAS(d[i]), ...shuffle([...Array(16).keys()]).slice(0, 4).map(CAS)], `Llegas a la casilla ${CAS(d[j])}, donde está ${ELL[j]}.`, fig)])(); };
const datos4 = uno(() => { const n = pick(NOM), p = rnd(3, 9), k = rnd(2, 6), e = rnd(8, 12), [t, b, x] = pick([[`${n} tiene ${e} años y compra ${k} libros de ${p} € cada uno. ¿Cuánto paga?`, 'Los años que tiene', ['El precio de cada libro', 'Cuántos libros compra']], [`Una caja con ${p} pinceles pesa ${e} gramos. ¿Cuántos pinceles hay en ${k} cajas?`, 'Lo que pesa la caja', ['Los pinceles de cada caja', 'Cuántas cajas hay']], [`El autobús ${e} lleva ${p * 5} personas y bajan ${k}. ¿Cuántas quedan?`, 'El número del autobús', ['Las personas que lleva', 'Las que bajan']]]); return mc(`${t} ¿Qué dato sobra?`, b, [...x, 'Ninguno'], 'Ese dato no hace falta para contestar la pregunta.'); },
  () => { const a = rnd(3, 8), p = rnd(2, 6); return mc(`Un paquete tiene ${a} zumos y cuesta ${p} €. Compro 4 paquetes. ¿Qué puedo saber?`, 'Cuántos zumos tengo y cuánto pago', ['Cuántos zumos me bebo', 'Quién vende los zumos', 'De qué sabor son'], `${4 * a} zumos y ${4 * p} €: esos datos sí están.`); }, banco(`
Lees un problema. ¿Qué haces primero? | Entender qué me preguntan | Sumar todos los números | Mirar la solución | Escribir la respuesta | Después buscas los datos que hacen falta.
«Compro 3 cuadernos. ¿Cuánto pago?» ¿Qué dato falta? | El precio de un cuaderno | El color | Cuántos compro | La hora | Sin el precio no se puede calcular.
Un problema pregunta cuántos niños hay y te sale 4 y medio. ¿Qué piensas? | Que algo está mal | Que está bien | Que hay medio niño | Que falta sumar | El resultado tiene que tener sentido.
¿Qué te ayuda a entender un problema largo? | Hacer un dibujo o un esquema | Leerlo más deprisa | Saltarme la pregunta | Inventar los datos | Así se ve qué hay y qué falta.`));
export const MATES8 = [['clases de polígonos', figuras4, 'figuras4', MIN], ['prismas y pirámides', cuerpos4, 'cuerpos4', MIN], ['problemas de perímetro', perimetro4, 'perimetro4', MIN], ['ingresos, gastos y ahorro', gastos4, 'gastos4', MIN], ['horas y minutos', duracion4, 'duracion4', MIN], ['comparar medidas', compara4, 'compara4', MIN], ['tablas, frecuencia y pictogramas', tablas4, 'tablas4', MIN], ['más o menos probable', azar4, 'azar4', MIN], ['el número escondido', incognita4, 'incognita4', MIN], ['arreglar un programa', robot4, 'robot4', MIN], ['caminos en el plano', plano4, 'plano4', MIN], ['entender el problema', datos4, 'datos4', MIN]];
const MOVER4 = banco(`
Un dibujo está a 3 casillas de un espejo. ¿A cuántas casillas queda su reflejo? | A 3, al otro lado | A 3, en el mismo lado | A 6, al otro lado | A ninguna | El reflejo está igual de lejos del espejo.
Una flecha señala a la derecha y el espejo está de pie a su lado. ¿Adónde señala el reflejo? | A la izquierda | A la derecha | Arriba | Abajo | El espejo de pie cambia derecha por izquierda.
Trasladas una flecha que señala arriba. ¿Adónde señala ahora? | Arriba | Abajo | A la derecha | A la izquierda | Al trasladar no se gira nada.
Escribes «b» y la reflejas en un espejo de pie. ¿Qué letra parece? | d | b | q | p | La barriga queda al otro lado.
¿Qué cambia al trasladar una figura? | El sitio | El tamaño | La forma | El número de lados | Es la misma figura en otro lugar.
Mides una figura y su reflejo. ¿Qué encuentras? | Miden lo mismo | El reflejo es mayor | El reflejo es menor | No se puede medir | La simetría no cambia el tamaño.
Un punto está en la casilla B2. Lo mueves 2 a la derecha. ¿Dónde está? | D2 | B4 | C2 | A2 | De la B a la C y de la C a la D.
En un azulejo, el mismo dibujo se repite por toda la pared sin girarlo. ¿Qué movimiento es? | Traslación | Simetría | Giro | Ampliación | En la Alhambra hay muchos dibujos repetidos.
¿Cuántos ejes de simetría tiene un triángulo con los tres lados iguales? | 3 | 1 | 0 | 6 | Uno desde cada vértice hasta el lado de enfrente.`);
const cubos4 = uno(() => { const a = rnd(2, 5), b = rnd(2, 4), c = rnd(2, 4); return num(`Esta es la capa de abajo de una caja llena de cubos. Hay ${c} capas iguales. ¿Cuántos cubos hay?`, a * b * c, [a * b, a * b + c, a * b * (c + 1)], `En una capa hay ${a} × ${b} = ${a * b}. ${a * b} × ${c} = ${a * b * c}.`, { fig: ['cuadricula', a, b] }); },
  () => { const n = rnd(2, 4); return num(`Haces un cubo grande con ${n} cubitos de largo, ${n} de ancho y ${n} de alto. ¿Cuántos cubitos usas?`, n ** 3, [n * n, n * 3, n ** 3 + n], `Cada capa tiene ${n} × ${n} = ${n * n}, y hay ${n} capas.`); }, banco(`
¿Qué objeto ocupa más espacio? | Una nevera | Una mochila | Un balón | Un zapato | El espacio que ocupa algo es su volumen.
Dos torres tienen 12 cubos cada una, pero una es más alta. ¿Cuál tiene más volumen? | Las dos igual | La más alta | La más baja | No se sabe | Tienen los mismos cubos, puestos de otra forma.`));
const combinar4 = uno(() => { const a = rnd(2, 5), b = rnd(2, 4), [x, y] = pick([['camisetas', 'pantalones'], ['bocadillos', 'zumos'], ['gorros', 'bufandas']]); return num(`Tienes ${a} ${x} y ${b} ${y} diferentes. ¿De cuántas maneras puedes elegir uno de cada?`.replace('uno de cada', 'algo de cada clase'), a * b, [a + b, a * b + a, a * b - 1], `Con cada cosa de las primeras puedes juntar ${b}: ${a} × ${b} = ${a * b}.`); },
  () => num(`¿De cuántas maneras se pueden poner en fila ${shuffle(NOM).slice(0, 3).join(', ').replace(/, (\w+)$/, ' y $1')}?`, 6, [3, 9, 4], 'Hay 3 para el primer sitio y, con cada uno, 2 órdenes: 3 × 2 = 6.'),
  () => { const n = rnd(3, 5); return num(`${n} amigos se dan la mano una vez entre todos. ¿Cuántos apretones hay?`, n * (n - 1) / 2, [n * (n - 1), n, n * (n - 1) / 2 + 1], `Cada uno saluda a ${n - 1}, pero cada apretón es de dos: ${n * (n - 1)} ÷ 2 = ${n * (n - 1) / 2}.`); });
export const MATES8B = [['reflejar y trasladar', MOVER4, 'mover4', DES], ['contar cubos', cubos4, 'cubos4', DES], ['¿de cuántas maneras?', combinar4, 'combinar4', EXT]];


// ---------- Lengua ----------
const INFER4 = lecturas(`
# Cuando sonó el timbre, Omar escondió la tarta en el armario y apagó la luz. «¡Que nadie respire!», susurró. Se oyó la llave en la puerta.
¿Qué están preparando seguramente? | Una fiesta sorpresa | Un robo | Un examen | Una mudanza | Hay tarta, se esconden y esperan a alguien.
¿Por qué susurra Omar? | Para que no lo oigan desde fuera | Porque está enfermo | Porque está enfadado | Porque tiene sueño | Alguien está abriendo la puerta.
# El abuelo miró el cielo, olió el aire y metió las sillas en casa. «Dentro de un rato me lo agradeceréis», dijo. A lo lejos sonó un trueno.
¿Por qué mete las sillas el abuelo? | Porque va a llover | Porque son viejas | Porque hay visita | Porque hace calor | «A lo lejos sonó un trueno».
¿Qué sabemos del abuelo? | Que sabe leer las señales del tiempo | Que tiene miedo | Que es olvidadizo | Que está enfadado | Mira el cielo y huele el aire antes de actuar.
# Irene dejó el móvil en un cajón. Al principio miraba el cajón cada poco. A la hora de cenar había terminado un puzle, llamado a su prima y regado las plantas. Ni se acordaba del cajón.
¿Qué quiere contar el texto? | Que sin el móvil hay tiempo para muchas cosas | Que los cajones son útiles | Que los puzles son difíciles | Que el móvil estaba roto | Lo que hace después lo demuestra.
«Al principio miraba el cajón cada poco.» ¿Qué le pasaba? | Le costaba estar sin el móvil | Buscaba una llave | Se aburría del puzle | Quería ordenar | Tenía ganas de cogerlo.
# Las golondrinas vuelven cada primavera al mismo nido. Han volado miles de kilómetros desde África. Si el nido está roto, lo arreglan con barro. Por eso no hay que tirarlo cuando se van.
¿Por qué no hay que tirar el nido? | Porque volverán a usarlo | Porque es bonito | Porque pesa mucho | Porque hay huevos en invierno | «Vuelven cada primavera al mismo nido».
¿Qué es verdad según el texto? | Hacen un viaje muy largo | Viven siempre en África | Hacen un nido nuevo cada mes | No saben arreglar el nido | «Han volado miles de kilómetros desde África».
# Querido diario: hoy he cambiado de cole. En el recreo me he sentado en las escaleras. Una niña con trenzas me ha dado medio bocadillo sin decir nada. Mañana le preguntaré cómo se llama.
¿Cómo se siente al final quien escribe? | Con esperanza | Furioso | Aburrido | Asustado del todo | Ya piensa en hablar con ella mañana.
¿Por qué se sienta en las escaleras? | Porque aún no conoce a nadie | Porque está castigado | Porque le duele un pie | Porque llueve | Acaba de cambiar de cole.`);
const OIR4 = `
La visita al acuario será el viernes. Saldremos a las nueve, no a las diez como otras veces, y volveremos para comer. | ¿A qué hora salen? | A las nueve | A las diez | A la hora de comer | Por la tarde
Para plantar el tomate, haz un agujero, pon la planta, tápala con tierra y riega. No la riegues antes de taparla. | ¿Qué se hace al final? | Regar | Hacer el agujero | Poner la planta | Tapar con tierra
Mi vecina dice que su perro es muy tranquilo, pero ayer se comió dos zapatillas y un cojín. | ¿Qué piensa de verdad quien habla? | Que el perro no es tan tranquilo | Que el perro duerme mucho | Que el cojín era feo | Que la vecina no tiene perro
Ha perdido el autobús, se le ha roto la mochila y encima llueve. Vaya día lleva Nora. | ¿Cómo le va el día a Nora? | Mal | Muy bien | Como siempre | No se dice nada
El museo cierra los lunes. Los domingos por la tarde la entrada es gratis para todo el mundo. | ¿Cuándo entras sin pagar? | El domingo por la tarde | El lunes | El sábado | Todos los días
Unos prefieren la playa y otros la montaña. Yo, con tal de no madrugar, voy adonde sea. | ¿Qué le importa más a quien habla? | No levantarse pronto | Ir a la playa | Ir a la montaña | Viajar lejos
Atención, familias: se ha encontrado una chaqueta verde en el gimnasio. Está en conserjería. | ¿Dónde hay que recoger la chaqueta? | En conserjería | En el gimnasio | En la clase | En el comedor
El ballenato nace con tres mil kilos. Aunque parezca mentira, cada día engorda casi cien más. | ¿De qué habla? | De la cría de la ballena | De un barco | De un elefante | De una persona
Quedamos en la puerta del cine. Si llueve, mejor en la cafetería de enfrente. | Está lloviendo. ¿Dónde han quedado? | En la cafetería | En la puerta del cine | En casa | En el parque`.trim().split('\n').map(x => x.split('|').map(y => y.trim()));
const escuchar4 = () => { const [t, p, c, ...f] = pick(OIR4); return mc(`Escucha. ${p}`, c, f, `Decía: «${t}»`, { decir: `${t} ${p}`, oir: true }); };
const ADJE4 = banco(`
En «la mochila azul está rota», ¿qué dos palabras dicen cómo es? | azul y rota | la y está | mochila y azul | está y rota | Son adjetivos: acompañan a «mochila».
¿Qué adjetivo va bien con «unas noches»? | frías | frío | fríos | fría | Femenino y plural, como «noches».
¿Qué adjetivo sirve igual para «niño» y para «niña»? | alegre | alto | simpática | listo | Un niño alegre, una niña alegre.
«Leo es tan alto como Eva.» ¿Qué quiere decir? | Que miden lo mismo | Que Leo es más alto | Que Eva es más alta | Que los dos son bajos | «Tan… como» dice que son iguales.
«Esta sopa está buenísima.» ¿Qué quiere decir? | Que está muy buena | Que está un poco buena | Que está fría | Que no está buena | La terminación -ísima lo hace más fuerte.
¿Qué adjetivo sale de «montaña»? | montañoso | montar | montón | montaje | Un terreno montañoso tiene muchas montañas.
¿Qué adjetivo se usa para alguien de Murcia? | murciano | murciado | murciense | murcioso | Los de Lorca son lorquinos y los de Cartagena, cartageneros.
En «un perro viejo y cariñoso», ¿cuál es el sustantivo? | perro | viejo | cariñoso | un | Los otros dos dicen cómo es el perro.
Cambia a femenino: «el actor famoso». | la actriz famosa | la actora famosa | la actriz famoso | las actrices famosas | Cambian las tres palabras.
Cambia a plural: «el pez veloz». | los peces veloces | los pezes velozes | los pez veloz | los peces veloz | La z cambia a c delante de e.`);
const SIGN4 = banco(`
¿Qué signo marca que un personaje empieza a hablar? | La raya | La coma | El punto y seguido | Los paréntesis | —¿Vienes? —preguntó Eva.
¿Cuándo se usa el punto y aparte? | Al acabar un párrafo | Después de cada palabra | En medio de una lista | Antes de una pregunta | Lo siguiente habla de otra idea.
¿Qué indican los puntos suspensivos? | Que algo queda sin terminar | Que hay una pregunta | Que alguien grita | Que empieza el texto | Compré pan, leche, fruta…
¿Qué oración está bien escrita? | ¿Dónde vives, Sara? | Dónde vives, Sara? | ¿Dónde vives Sara. | ¿dónde vives, sara? | En español se abre y se cierra la pregunta, y el nombre va con mayúscula.
«Hugo ven aquí.» ¿Qué falta? | Una coma detrás de «Hugo» | Una coma detrás de «ven» | Un punto detrás de «Hugo» | Nada | Al llamar a alguien, su nombre se separa con coma.
¿Para qué sirven las comillas en «Ana dijo: “Tengo sed”»? | Para repetir sus palabras exactas | Para poner un título | Para gritar | Para preguntar | Dentro van las palabras de Ana.
¿Qué va detrás de «Querida abuela» en una carta? | Dos puntos | Una coma y un guion | Un punto final | Nada | Querida abuela: … y se sigue en otra línea.
¿Qué se escribe entre paréntesis? | Una aclaración | La idea más importante | El título | Un grito | Nació en Yecla (Murcia).
«Me gusta el pan no me gusta la miel» ¿Cómo queda mejor? | Me gusta el pan. No me gusta la miel. | Me gusta, el pan no, me gusta la miel. | Me gusta el. Pan no me gusta la miel. | Me gusta el pan no, me gusta la miel. | Son dos ideas distintas: un punto las separa.`);
const REGLAS4 = banco(`
Ayer yo canta___ en la ducha. ¿Qué falta? | ba | va | Los pasados como cantaba, jugaba y saltaba van con b.
¿Qué letra falta en «ha___er la cena»? | c | z | Hacer, hago, hizo: delante de e va c.
¿Qué letra falta en «___ueso»? | h | b | g | Las palabras que empiezan por «hue» llevan h.
¿Qué letra falta en «___ielo»? Está en el congelador. | h | c | y | Las palabras que empiezan por «hie» llevan h.
¿Qué falta en «___scar las llaves»? | bu | vu | Las palabras que empiezan por «bus» van con b.
¿Qué letra falta en «escri___ir»? | b | v | Los verbos acabados en -bir van con b, menos hervir, servir y vivir.
¿Qué letra falta en «vi___ir en el campo»? | v | b | Vivir, servir y hervir son excepciones.
¿Qué letra falta en «octa___o»? | v | b | Octavo, nuevo, suave: van con v.
¿Qué letra falta en «ama___le»? | b | v | Delante de l y de r siempre va b.
¿Qué letra falta en «reco___er los juguetes»? | g | j | Casi todos los verbos acabados en -ger van con g, como coger y proteger. Tejer va con j.
¿Qué letra falta en «via___e»? | j | g | Las palabras acabadas en -aje van con j.`);
const VARIOS4 = banco(`
«Me senté en el banco del parque.» ¿Qué es aquí «banco»? | Un asiento | Un sitio con dinero | Un grupo de peces | Un pupitre | La palabra «parque» te da la pista.
«Se me ha roto la muñeca jugando al tenis.» ¿Qué es aquí «muñeca»? | Una parte del brazo | Un juguete | Una niña | Un trapo | Está entre la mano y el brazo.
«El ratón no funciona: el puntero no se mueve.» ¿Qué es aquí «ratón»? | Un aparato del ordenador | Un animal | Un queso | Un trozo de tiempo | Se llama así porque se parece al animal.
«Hay que cambiar la hoja del cuaderno.» ¿Dónde hay otra clase de hoja? | En un árbol | En un río | En una nube | En un zapato | La misma palabra nombra dos cosas.
¿Cómo se llama que una palabra tenga varios significados relacionados? | Polisemia | Sinonimia | Rima | Ortografía | «Poli» quiere decir muchos.
¿Qué palabra es de la misma familia que «mar»? | marinero | martes | martillo | margarita | Marinero, marea y submarino vienen de mar.
¿Qué palabra NO es de la familia de «flor»? | flotador | florero | florista | florecer | Flotador viene de flotar.
¿Qué palabras son del mismo campo: cosas de cocina? | sartén, olla, cazo | sartén, sartenazo, sartenes | olla, camino, nube | cazo, caza, casa | Se relacionan por lo que significan, no por cómo se escriben.
«Ola» y «hola» suenan igual. ¿Cuál está en el mar? | ola | hola | Hola, con h, es un saludo.
«He ______ a mi primo en la plaza.» ¿Qué va bien? | visto | bisto | Es del verbo ver, con v.`);
const EXPO4 = lecturas(`
# LOS VOLCANES. Un volcán es una abertura de la Tierra. Por ella sale lava, que es roca derretida. Hay volcanes activos, como el Teide, y otros apagados desde hace miles de años.
¿Para qué se ha escrito este texto? | Para explicar qué es algo | Para contar un cuento | Para pedir un favor | Para vender un viaje | Informa de algo real, sin personajes.
¿Qué hace la primera oración? | Dice qué es un volcán | Pone un ejemplo | Da una opinión | Cuenta una anécdota | Los textos que explican suelen empezar con una definición.
¿Para qué nombra el Teide? | Para poner un ejemplo | Para hacer reír | Para despedirse | Para dar una orden | «Como el Teide».
# LOS MURCIÉLAGOS. Son los únicos mamíferos que vuelan. Muchos cazan insectos de noche. No ven mal: además, se guían por el eco de sus gritos. En una sola noche, uno puede comerse cientos de mosquitos.
¿Qué subtítulo iría bien para «cazan insectos de noche»? | Qué comen | Dónde nacen | De qué color son | Cuánto pesan | Habla de su alimentación.
¿Qué oración es un dato y no una opinión? | Son mamíferos que vuelan. | Son muy bonitos. | Dan un poco de miedo. | Me gustan más que los búhos. | Se puede comprobar.
¿Por qué son útiles para las personas? | Porque comen muchos mosquitos | Porque gritan | Porque son mamíferos | Porque duermen de día | «Uno puede comerse cientos de mosquitos».
# EL RECICLAJE DEL VIDRIO. Primero echamos las botellas al contenedor verde. Después, un camión las lleva a la fábrica. Allí se rompen, se funden y se hacen botellas nuevas. El vidrio se puede reciclar muchas veces.
¿Cómo está ordenado el texto? | Por pasos, del primero al último | De más feo a más bonito | Por orden alfabético | Sin orden | «Primero», «después», «allí» marcan el orden.
¿Qué pasa justo antes de fundir las botellas? | Se rompen | Se venden | Se lavan en casa | Se pintan | «Se rompen, se funden».
Haces un esquema del texto. ¿Qué pones? | Contenedor, fábrica, botella nueva | Verde, primero, veces | El, la, los | Camión, camión, camión | Son las tres ideas importantes.`);
const PARR4 = banco(`
¿Qué es un párrafo? | Varias oraciones que hablan de una misma idea | Una palabra larga | Una sola letra | El título de un libro | Acaba con un punto y aparte.
Describes tu pueblo: dónde está, cómo son sus calles y qué fiestas tiene. ¿Cuántos párrafos haces? | Tres | Uno por palabra | Ninguno | Veinte | Uno para cada idea.
¿Qué se hace primero al lavar la ropa? | Meterla en la lavadora | Doblarla | Tenderla en la terraza | Guardarla en el armario | Se lava, se tiende y se seca.
Un párrafo habla de lo que comen los osos. ¿Qué oración NO va ahí? | Mi tía tiene una moto. | Les gusta la miel. | También pescan salmones. | En otoño comen más. | No tiene nada que ver con la comida de los osos.
¿Qué oración puede abrir un texto sobre las abejas? | Las abejas son insectos muy trabajadores. | Por último, hacen miel. | Además, tienen aguijón. | Por eso se marchan. | «Además» y «por último» necesitan algo antes.
¿Qué palabras sirven para cerrar un texto? | En resumen | En primer lugar | Había una vez | Por ejemplo | Avisan de que se acaba.
«El río creció. ______, cortaron el puente.» ¿Qué une mejor las dos? | Por eso | Por ejemplo | En cambio | Antes de nada | Cortan el puente porque creció el río.
«Pedro cogió su abrigo. Era nuevo.» ¿Qué era nuevo? | El abrigo | Pedro | El río | La percha | La segunda oración sigue hablando del abrigo.
¿Qué texto está mejor ordenado? | Me levanté, desayuné y salí. | Salí, me levanté y desayuné. | Desayuné, salí y me levanté. | Salí, desayuné y me levanté. | Va en el orden en que pasa.`);
const COMUN4 = banco(`
Ana llama a Leo por teléfono. ¿Quién es el emisor cuando Ana habla? | Ana | Leo | El teléfono | La línea | El emisor es quien dice el mensaje.
Ana llama a Leo. ¿Quién recibe el mensaje? | Leo | Ana | El teléfono | Nadie | Es el receptor.
Un semáforo en rojo, ¿comunica algo? | Sí, que hay que parar | No, porque no habla | Sí, que hay que correr | Solo de noche | Se puede comunicar sin palabras.
Escribes al director para pedir una cosa. ¿Cómo empiezas? | Estimado director: | ¡Qué pasa! | Oye, tú: | Hola, guapo: | Es una carta formal.
Escribes un mensaje a tu primo. ¿Qué va bien? | ¡Hola, Nico! ¿Jugamos luego? | Estimado señor Nicolás: | Le saluda atentamente. | Se ruega contestación. | Con la familia se habla con confianza.
Alguien dice «qué bien» mirando al suelo y con voz triste. ¿Qué crees? | Que no está contento | Que está muy contento | Que tiene hambre | Que no sabe hablar | La cara y la voz también dicen cosas.
Quieres avisar a todo el colegio de una fiesta. ¿Qué es mejor? | Un cartel en la entrada | Un secreto al oído | Una nota en tu mochila | Pensarlo muy fuerte | El cartel lo ven muchas personas.
Dices el mismo mensaje a un niño de tres años y a tu maestra. ¿Qué cambia? | Las palabras que uso | El idioma siempre | Nada | El tema por fuerza | Hablamos según quién nos escucha.
¿Qué tono usas para leer «¡Cuidado con el escalón!»? | De aviso, fuerte | De risa | De sueño | De pregunta | Los signos de exclamación dicen cómo leerlo.`);
const HABLAS4 = banco(`
Un amigo de Cádiz y otro de Burgos pronuncian distinto. ¿Quién habla mejor? | Los dos hablan bien | El de Burgos | El de Cádiz | Ninguno | Cada sitio tiene su acento.
«Los de pueblo hablan mal.» ¿Qué es esta frase? | Un prejuicio | Un dato | Una ley | Una adivinanza | Se juzga a la gente sin motivo.
En Argentina dicen «vos tenés». ¿Qué decimos aquí? | Tú tienes | Vosotros tenéis | Él tiene | Yo tengo | Es el mismo español, con otra forma.
En Murcia, «una miajica» quiere decir… | un poquito | una miga de pan grande | mucho | una mentira | El -ico y la -ica son muy de aquí.
Una niña de tu clase habla árabe en casa. ¿Qué es eso? | Una riqueza | Un problema | Una falta de educación | Un secreto | Sabe más de una lengua.
¿Qué puedes decir para no dejar fuera a nadie? | Todo el alumnado puede venir | Solo vienen los listos | Que vengan los de siempre | Las raras no vienen | Las palabras pueden incluir o apartar.
«Corre como una niña», dicho para burlarse. ¿Qué tiene de malo? | Desprecia a las niñas | Nada | Que correr es malo | Que falta un punto | Es un uso injusto de las palabras.
Una persona sorda y una oyente quieren hablar. ¿Quién puede ayudarlas? | Una intérprete de lengua de signos | Un fontanero | Una piloto | Un altavoz más fuerte | Traduce entre las dos lenguas.
«Autobús» en Canarias se dice… | guagua | carro | tren | coche | También se dice así en Cuba.`);
export const LENGUA7 = [['leer entre líneas', INFER4, 'inferir4', MIN], ['escuchar y sacar conclusiones', escuchar4, 'escuchar4', MIN], ['el adjetivo', ADJE4, 'adjetivo4', MIN], ['rayas, comillas y puntos', SIGN4, 'signos4', MIN], ['reglas de b, v, g, j y h', REGLAS4, 'reglas4', MIN], ['palabras con varios significados', VARIOS4, 'varios4', MIN], ['textos que explican', EXPO4, 'exponer4', MIN], ['párrafos en orden', PARR4, 'parrafos4', MIN], ['quién lo dice y a quién', COMUN4, 'comunicar4', MIN], ['muchas formas de hablar', HABLAS4, 'hablas4', MIN]];
const XS4 = banco(`
¿Qué falta en «e__plicar»? | x | s | Delante de pl y pr casi siempre va x: explicar, exprimir.
¿Qué falta en «e__pejo»? | s | x | Espejo, espalda y espada van con s.
¿Qué falta en «ta__i»? | x | s | Taxi, examen y éxito van con x.
¿Qué falta en «e__trella»? | s | x | Estrella, estrecho y estrenar van con s.
¿Qué falta en «e__cursión»? | x | s | Ex- quiere decir «hacia fuera»: excursión, exterior.
¿Qué falta en «e__tranjero»? | x | s | Viene de fuera: extranjero, extraño, exterior.
¿Qué falta en «e__conder»? | s | x | Esconder, escoba y escalera van con s.
¿Qué falta en «sa__ofón»? | x | s | Es un instrumento de viento.
¿Qué falta en «a__cender»? Es ir hacia arriba. | s | x | Ascender lleva s y c, como piscina y escena.`);
export const LENGUA7B = [['x o s', XS4, 'xs4', DES]];

const AGU = pares('ratón,ra-TÓN,a;reloj,re-LOJ,a;mesa,ME-sa,l;árbol,ÁR-bol,l;médico,MÉ-di-co,e;pájaro,PÁ-ja-ro,e;camión,ca-MIÓN,a;lápiz,LÁ-piz,l;sábado,SÁ-ba-do,e;ventana,ven-TA-na,l;feliz,fe-LIZ,a;música,MÚ-si-ca,e;azúcar,a-ZÚ-car,l;teléfono,te-LÉ-fo-no,e;pared,pa-RED,a;zapato,za-PA-to,l;café,ca-FÉ,a;brújula,BRÚ-ju-la,e;limón,li-MÓN,a;cuaderno,cua-DER-no,l;murciélago,mur-CIÉ-la-go,e;cantar,can-TAR,a;fácil,FÁ-cil,l;plátano,PLÁ-ta-no,e');
const TIPO = { a: 'Aguda', l: 'Llana', e: 'Esdrújula' }, DONDE = { a: 'la última', l: 'la penúltima', e: 'la antepenúltima' };
const acento4 = uno(() => { const [w, s, t] = pick(AGU); return mc(`Por su sílaba fuerte, ¿cómo es «${w}»?`, TIPO[t], Object.values(TIPO), `${s}: suena más fuerte ${DONDE[t]} sílaba.`); },
  () => { const t = pick(['a', 'l', 'e']), de = k => pick(AGU.filter(x => x[2] === k))[0]; const [w, s] = pick(AGU.filter(x => x[2] === t)); return mc(`¿Qué palabra es ${TIPO[t].toLowerCase()}?`, w, Object.keys(TIPO).filter(k => k !== t).map(de), `${s}: suena más fuerte ${DONDE[t]} sílaba.`); });
const QUIEN4 = banco(`
«Los niños de mi calle juegan al escondite.» ¿Quién hace la acción? | Los niños de mi calle | juegan | al escondite | mi calle | Pregunta al verbo: ¿quiénes juegan?
«La lluvia mojó el patio.» ¿Qué se dice de la lluvia? | mojó el patio | la lluvia | el patio | la | Es el predicado: lo que hace el sujeto.
«Mi hermana y yo cocinamos.» ¿Quién hace la acción? | Mi hermana y yo | Mi hermana | cocinamos | yo solo | Son dos: por eso el verbo es «cocinamos».
«Llegaron tarde tus primos.» ¿Quién llegó? | tus primos | tarde | llegaron | nadie | El sujeto puede ir al final.
¿Cuál es una oración? | El gato duerme en el sofá. | El gato de mi abuela | En el sofá azul | Muy despacio | Tiene un verbo: duerme.
¿Qué palabra no puede faltar en una oración? | El verbo | El adjetivo | El nombre propio | La coma | «Llueve» ya es una oración entera.
«Compré pan.» No dice quién. ¿Cómo lo sabes? | Por el verbo: yo compré | No se puede saber | Por la palabra «pan» | Por el punto | La forma del verbo dice que soy yo.
¿Qué sujeto va bien con «viven en el mar»? | Los delfines | El delfín | Yo | Nosotros | El verbo está en plural.
«¡Qué bien cantas!» ¿Qué clase de oración es? | Exclamativa | Interrogativa | Negativa | Imperativa | Expresa sorpresa o alegría.
«No quiero sopa.» ¿Qué clase de oración es? | Negativa | Interrogativa | Exclamativa | Afirmativa | Dice que no.`);
const VERBO4 = uno(banco(`
¿Cuál es el infinitivo de «dormimos»? | dormir | durmiendo | dormido | dormirá | Es el nombre del verbo: acaba en -ar, -er o -ir.
¿A qué conjugación pertenece «beber»? | A la segunda | A la primera | A la tercera | A ninguna | Primera: -ar. Segunda: -er. Tercera: -ir.
¿Qué verbo es de la tercera conjugación? | subir | saltar | comer | jugar | Los de la tercera acaban en -ir.
«Saltaremos la valla.» ¿Cuándo pasa? | En el futuro | En el pasado | Ahora mismo | Nunca | Todavía no ha pasado.
«Tú cantas.» ¿Qué persona es? | Segunda, singular | Primera, singular | Tercera, plural | Primera, plural | Yo es la primera; tú, la segunda; él y ella, la tercera.
«Ellas corrían.» ¿Qué persona es? | Tercera, plural | Segunda, plural | Primera, plural | Tercera, singular | Ellos y ellas son la tercera del plural.
¿Qué forma es de «ir», en pasado? | fui | iré | voy | vamos | Hay verbos que cambian mucho: voy, fui, iré.
¿Qué forma está bien? | Yo anduve mucho. | Yo andé mucho. | Yo andaré ayer. | Yo ando ayer. | El pasado de «andar» es anduve, anduviste, anduvo.
¿Qué forma está bien? | La pelota no cabe. | La pelota no cabo. | La pelota no quepe. | La pelota no caberá. | Yo quepo, tú cabes, ella cabe.`), () => { const [inf, pas, fut] = pick([['saltar', 'saltó', 'saltará'], ['comer', 'comió', 'comerá'], ['salir', 'salió', 'saldrá'], ['leer', 'leyó', 'leerá'], ['decir', 'dijo', 'dirá'], ['hacer', 'hizo', 'hará'], ['venir', 'vino', 'vendrá']]), f = Math.random() < .5; return mc(`${f ? 'Mañana' : 'Ayer'} ella ______. (${inf})`, f ? fut : pas, [f ? pas : fut, inf], `${f ? 'Mañana pide futuro' : 'Ayer pide pasado'}: ${f ? fut : pas}.`); });
const RESUM4 = lecturas(`
# El Mar Menor es una laguna de agua salada. La separa del Mediterráneo una franja de arena llamada La Manga. Es poco profundo y en él viven caballitos de mar. En los últimos años el agua se ha ensuciado y muchas personas trabajan para cuidarlo.
¿Qué frase resume mejor el texto del Mar Menor? | Es una laguna salada y valiosa que hay que cuidar. | La Manga tiene arena. | Los caballitos de mar son pequeños. | Es el mar más profundo de España. | Reúne qué es y qué le pasa.
¿Qué dato puedes quitar del resumen? | Que es poco profundo | Que es una laguna salada | Que hay que cuidarlo | Todo | Es un detalle: se entiende igual sin él.
# Marcos quería un perro. Sus padres le dijeron que antes demostrara que era responsable. Durante tres meses regó las plantas, hizo su cama y paseó al perro de la vecina. En su cumpleaños había una caja con agujeros.
¿Qué frase resume mejor la historia de Marcos? | Demuestra que es responsable y consigue un perro. | Riega las plantas. | Le regalan una caja. | Su vecina tiene un perro que pasea. | Está el problema y cómo acaba.
¿Qué título le pondrías? | Una caja con agujeros | Cómo regar las plantas | Los perros de caza | La cama de Marcos | Llama la atención y habla de lo importante.
# Los castores construyen presas con ramas y barro. Así el agua se queda quieta y pueden hacer su casa en medio. En esas charcas también viven ranas, patos y peces. Por eso se dice que ayudan a muchos animales.
¿Qué es lo más importante que dice de los castores? | Con sus presas ayudan a otros animales | Los patos nadan | Las ramas flotan | Comen barro | Lo dice la última oración.
Lo cuentas con tus palabras. ¿Qué está bien? | Hacen presas y en el agua viven también otros animales. | Construyen presas con ramas y barro, así el agua, y ya. | Los castores son malos. | Hay ranas. | Cuenta lo mismo con otras palabras.
¿Qué se hace primero para resumir un texto? | Leerlo entero y entenderlo | Copiar la primera línea | Contar las palabras | Hacer un dibujo de la portada | Si no lo entiendes, no sabes qué es importante.`);
const PERSON4 = banco(`
En «Caperucita Roja», ¿quién es la protagonista? | Caperucita | El leñador | La madre | El bosque | La historia gira alrededor de ella.
En «Caperucita Roja», ¿qué personaje es secundario? | La abuela | Caperucita | La cesta | El narrador | Ayuda a contar la historia, pero no es la principal.
¿Qué es el argumento de un libro? | Lo que pasa, contado en pocas palabras | El precio | El nombre del autor | El dibujo de la portada | Es el resumen de la historia.
¿Qué es el tema de un cuento? | De qué trata en el fondo: la amistad, el miedo… | El número de páginas | La primera palabra | El nombre del pueblo | Un cuento puede enseñar algo sin decirlo.
«Aquella noche de invierno, en un castillo sin ventanas…» ¿Qué se dice aquí? | Cuándo y dónde pasa | Quién escribe | Cómo acaba | Qué piensa el lector | Son el tiempo y el espacio.
Un personaje tiembla, mira atrás y corre. ¿Cómo está? | Asustado | Aburrido | Orgulloso | Dormido | El autor no lo dice: lo muestra.
«Yo tenía diez años cuando encontré el mapa.» ¿Quién cuenta la historia? | Un personaje | Una voz de fuera | El lector | El mapa | Dice «yo»: está dentro de la historia.
¿Qué es una fábula? | Un cuento corto, casi siempre de animales, con moraleja | Una noticia | Una canción de cuna | Un diccionario | La liebre y la tortuga es una fábula.
¿Qué enseña «La liebre y la tortuga»? | Que la constancia puede ganar a la rapidez | Que las tortugas vuelan | Que hay que dormir | Que correr es malo | La liebre se confía y se duerme.
¿Qué diferencia una leyenda de una noticia? | La leyenda mezcla lo real y lo inventado | La leyenda es siempre verdad | La noticia tiene dragones | Ninguna | Se ha contado de padres a hijos durante años.`);
const POEMA4 = lecturas(`
# Por el mar de mi bañera / navega un barco de nuez. / Lleva una vela de cera / y un capitán que es un pez.
¿Qué versos riman entre sí? | El primero con el tercero y el segundo con el cuarto | Todos con todos | Ninguno | Solo el primero con el segundo | Bañera con cera; nuez con pez.
¿Qué exagera o inventa el poema? | Que la bañera es un mar | Que la nuez es un fruto | Que el agua moja | Que los barcos navegan | «Por el mar de mi bañera».
¿Cuántas estrofas tiene? | Una | Cuatro | Dos | Ninguna | Es un solo grupo de cuatro versos.
# El otoño, despacito, / pinta de oro la alameda. / Cruje el suelo, cric, cric, cric, / bajo una alfombra de seda.
¿Qué es la «alfombra de seda»? | Las hojas caídas | Una alfombra de verdad | La nieve | La hierba | En otoño las hojas cubren el suelo.
¿Qué recurso es «cric, cric, cric»? | Una onomatopeya | Una rima | Una pregunta | Un título | Imita el ruido de las hojas secas.
«El otoño pinta de oro la alameda.» ¿Qué hace el poeta con el otoño? | Lo trata como a una persona | Lo compara con un pez | Lo insulta | Le pregunta algo | Pintar lo hacen las personas: es una personificación.
# Verde que verde la rana, / verde que verde el limón, / verde la hoja temprana / y rojo mi corazón.
¿Qué palabra se repite para dar ritmo? | Verde | Rojo | Hoja | Rana | «Verde que verde la rana».
¿Con qué rima «limón»? | Con corazón | Con rana | Con temprana | Con verde | Las dos acaban en -ón.
¿Por qué destaca el último verso? | Porque cambia de color | Porque es el más largo | Porque no se entiende | Porque habla de ranas | Todo era verde y de pronto aparece el rojo.`);
const OPIN4 = banco(`
¿Qué oración es una opinión? | El verano es la mejor estación. | El verano empieza en junio. | En verano hay más horas de luz. | Julio tiene 31 días. | Otra persona puede pensar distinto.
¿Qué oración es un hecho? | Las ballenas son mamíferos. | Las ballenas son preciosas. | Me encantan las ballenas. | Las ballenas dan pena. | Se puede comprobar.
Quieres convencer a tu clase de reciclar. ¿Qué dices? | Así gastamos menos y ensuciamos menos | Porque lo digo yo | Porque sí | Quien no recicle es tonto | Es una razón, y no ataca a nadie.
Terminas un libro y te preguntan si te ha gustado. ¿Qué respuesta es más completa? | Sí, porque los personajes son divertidos y el final sorprende | Sí | No sé | Tiene páginas | Da la opinión y dos razones.
En un debate, otra persona da una razón muy buena. ¿Qué haces? | Reconocerlo y pensarlo | Hablar más alto | Cambiar de tema | Reírme | Cambiar de opinión con buenas razones es de sabios.
¿Qué hace quien modera un debate? | Da los turnos de palabra | Gana siempre | Habla todo el tiempo | Escribe el libro | Así todos pueden hablar.
«Ocho de cada diez niños prefieren jugar fuera.» ¿Para qué se usa en un debate? | Para apoyar la idea con un dato | Para insultar | Para terminar | Para pedir perdón | Un dato convence más, si se sabe de dónde sale.
Vas a hacer una exposición oral. ¿Qué haces primero? | Decir de qué voy a hablar | Despedirme | Pedir preguntas | Sentarme | Primero se presenta el tema.
¿Qué ayuda a que te escuchen en una exposición? | Mirar a la clase y hacer pausas | Leer sin levantar la cabeza | Hablar deprisa | Darle la espalda | Los ojos y las pausas ayudan a seguirte.`);
const FIABLE4 = banco(`
Ves un titular: «¡Un hombre vive 300 años!». ¿Qué haces? | Lo compruebo en otro sitio | Lo comparto enseguida | Me lo creo | Lo copio en mi trabajo | Lo muy sorprendente hay que comprobarlo.
¿Qué te ayuda a saber si una página es fiable? | Quién la escribe y cuándo | El color del fondo | Los dibujos | La música | Una página sin autor ni fecha da menos confianza.
Buscas información actual sobre el lince. ¿Qué texto eliges? | Uno de este año, de una web de naturaleza | Uno de hace 40 años | Un chiste de linces | Un anuncio de abrigos | Los datos cambian con el tiempo.
¿Quién es el autor de un texto? | Quien lo ha escrito | Quien lo lee | Quien lo vende | Quien lo dibuja siempre | Su nombre suele ir en la portada o al final.
Usas una foto de otra persona en tu trabajo. ¿Qué pones? | De quién es o de dónde la he sacado | Que es mía | Nada | Un marco | Las fotos también tienen autor.
En la biblioteca buscas un cuento de Gloria Fuertes. ¿Por qué letra miras? | Por la F | Por la G | Por la C | Por la Z | Los libros se ordenan por el apellido.
En una noticia, ¿qué parte da los datos más importantes en pocas líneas? | La entradilla | La foto | El último párrafo | El número de página | Va debajo del titular.
Al lado de un resultado del buscador pone «Anuncio». ¿Qué quiere decir? | Que alguien ha pagado para que salga | Que es lo más fiable | Que es un premio | Que está roto | Un anuncio quiere vender.
Has encontrado mucho sobre los pulpos. ¿Cómo lo organizas? | Por temas: qué comen, dónde viven… | Todo seguido | Por colores | No lo organizo | Así es más fácil escribir después.`);
const PLAN4 = banco(`
Vas a escribir un cuento. ¿Qué haces primero? | Pensar quién sale, dónde y qué pasa | Escribir el final | Pasarlo a limpio | Contar las líneas | Con un plan se escribe mejor.
¿En qué orden se escribe un texto? | Planear, escribir, revisar | Revisar, planear, escribir | Escribir, revisar, planear | Escribir y entregar | Al final se pasa a limpio.
¿Qué es un borrador? | Una primera versión que se puede cambiar | Una goma | La versión final | Un dibujo | En él se puede tachar.
Al revisar encuentras «iva». ¿Qué haces? | Lo corrijo: iba | Lo dejo | Escribo «hiva» | Borro la oración | El pasado de ir va con b: iba, ibas, iban.
Al leer tu texto, una parte no se entiende. ¿Qué haces? | La explico de otra manera | La escribo más grande | La repito igual | Digo que es difícil | Si tú no la entiendes, otro tampoco.
«Fuimos al parque y jugamos y comimos y volvimos.» ¿Cómo mejora? | Fuimos al parque, jugamos y comimos. Después volvimos. | Fuimos y y y volvimos. | Fuimos al parque y y jugamos. | Parque jugamos comimos. | Menos «y», con comas y puntos.
¿Qué texto escribes para que alguien sepa llegar a tu casa? | Unas instrucciones | Un poema | Una fábula | Una noticia | Dice paso a paso qué hacer.
Una compañera te deja leer su texto. ¿Qué le dices? | Lo que me gusta y algo que puede mejorar | Que está fatal | Nada | Que lo tire | Así ayudas de verdad.
¿Qué pones en la primera línea de un cuento para enganchar? | Algo que dé ganas de seguir leyendo | La palabra «fin» | Tu dirección | Una lista | «Nadie había abierto esa puerta en cien años.»`);
const IMAG4 = banco(`
Un cartel tiene un cigarrillo dentro de un círculo rojo tachado. ¿Qué dice? | Prohibido fumar | Se venden cigarrillos | Zona de descanso | Cuidado, fuego | El círculo rojo tachado prohíbe.
En un cómic, ¿dónde va lo que dice un personaje? | En el bocadillo | En la viñeta vacía | En el lomo | En el índice | El rabito señala a quien habla.
En un cómic, un bocadillo en forma de nube indica que… | el personaje piensa | el personaje grita | llueve | se ha acabado | Lleva burbujas en vez de rabito.
En un cómic aparece «¡PLAF!». ¿Qué es? | Un ruido | El nombre del autor | Una orden | Una pregunta | Las letras grandes imitan el sonido.
En un libro, ¿para qué sirve el pie de foto? | Para explicar la imagen | Para poner el precio | Para numerar | Para adornar | Es el texto pequeño que va debajo.
En un texto, una palabra va en negrita. ¿Por qué? | Porque es importante | Porque está mal | Porque es secreta | Porque es un verbo | Ayuda a encontrar lo principal.
Un horario de trenes está en una tabla. ¿Cómo lo lees? | Cruzando la fila y la columna | De abajo arriba | Solo la primera línea | Al azar | La fila dice el tren y la columna, la hora o la ciudad.
En un anuncio, todos ríen al beber un refresco. ¿Qué quiere que pienses? | Que beberlo da alegría | Que es agua | Que es caro | Que está caliente | Los anuncios juegan con las emociones.
Un envase lleva una hoja verde dibujada. ¿Ya sabes que es ecológico? | No, hay que leer la etiqueta | Sí, siempre | Sí, si es bonito | Solo en verano | Un dibujo puede engañar.`);
export const LENGUA8 = [['agudas, llanas y esdrújulas', acento4, 'acento4', MIN], ['quién lo hace y qué hace', QUIEN4, 'quien4', MIN], ['el verbo por dentro', VERBO4, 'verbo4', MIN], ['resumir', RESUM4, 'resumir4', MIN], ['personajes, tema y argumento', PERSON4, 'personajes4', MIN], ['poemas: rima y recursos', POEMA4, 'poemas4', MIN], ['hechos, opiniones y debates', OPIN4, 'opinar4', MIN], ['¿me puedo fiar?', FIABLE4, 'fiable4', MIN], ['planear, escribir y revisar', PLAN4, 'planear4', MIN], ['leer carteles, cómics y tablas', IMAG4, 'imagenes4', MIN]];
const DICH4 = banco(`
«Echar una mano» quiere decir… | ayudar | saludar | pegar | perder un guante | ¿Me echas una mano con la mesa?
«Ponerse las pilas» quiere decir… | empezar a esforzarse | comprar pilas | dormirse | cargar el móvil | Se dice cuando hay que hacer algo con más ganas.
«Ser uña y carne» quiere decir… | ser muy amigos | hacerse daño | comer juntos | ser hermanos de verdad | Están siempre juntos.
«Al que buen árbol se arrima, buena sombra le cobija» aconseja… | tener buenas compañías | subirse a los árboles | dormir la siesta | plantar pinos | El árbol es una persona que te ayuda.
«Dar en el clavo» quiere decir… | acertar | hacerse daño | construir una mesa | llegar tarde | Has dicho justo lo que era.
«No hay mal que por bien no venga» quiere decir… | de algo malo puede salir algo bueno | todo es malo | hay que quejarse | los males vienen de tres en tres | Perdí el tren y así conocí a mi amigo.
«Perro ladrador, poco mordedor» quiere decir… | quien mucho amenaza, poco hace | los perros muerden | hay que comprar un perro | ladrar es bueno | Se dice de personas, no solo de perros.
«Estar entre la espada y la pared» quiere decir… | tener que elegir entre dos cosas malas | jugar a caballeros | estar muy delgado | pintar la pared | No hay salida fácil.
«Tener la cabeza llena de pájaros» quiere decir… | tener ideas poco reales | criar canarios | despeinarse | saber mucho de aves | Se dice de quien sueña despierto.`);
const PREST4 = banco(`
«Almohada», «aceite» y «azúcar» vienen del… | árabe | inglés | francés | chino | Muchas palabras que empiezan por al- vienen de cuando se hablaba árabe aquí.
La mayoría de las palabras del español vienen del… | latín | inglés | euskera | ruso | Lo trajeron los romanos.
«Fútbol» viene del… | inglés | árabe | latín | italiano | Foot es pie y ball, pelota.
«Chocolate» y «tomate» vienen de una lengua de… | México | Inglaterra | Grecia | Japón | Es el náhuatl, la lengua de los aztecas.
«Pizza» viene del… | italiano | alemán | árabe | portugués | Como espagueti o piano.
«Biblioteca» y «teléfono» tienen partes que vienen del… | griego | inglés | árabe | gallego | «Tele» quiere decir lejos y «fono», sonido.
En vez de «email» podemos decir… | correo electrónico | teléfono | buzón de calle | sello | Para muchas palabras inglesas hay una española.
¿Por qué cambia una lengua con el tiempo? | Porque la gente inventa y toma palabras nuevas | Porque lo manda un rey | Porque se gasta | No cambia nunca | Hace cien años nadie decía «internet».`);
const JUEGO4 = banco(`
¿Qué palabra se lee igual al derecho y al revés? | oso | gato | luna | perro | Se llama palíndromo, como «reconocer».
Cambia el orden de las letras de «Roma». ¿Qué palabra sale? | amor | remo | mar | rima | Es un anagrama: las mismas letras en otro orden.
Quita la primera letra de «plata». ¿Qué queda? | lata | pata | plato | ata | Hay palabras que esconden otras.
¿Qué palabra se esconde en «camaleón»? | león | tigre | oso | gato | También se esconde «cama».
Oro parece, plata no es. ¿Qué es? | El plátano | El oro | La plata | El limón | Lo dice la adivinanza: «plata no es».
¿Qué trabalenguas repite el sonido «cl»? | El que habla de un clavito que clavó Pablito | El de los tigres y el trigo | El del perro de San Roque | Ninguno | «Pablito clavó un clavito».
Cambia una sola letra de «pato» para que sea un animal que maúlla. | gato | pata | rata | pavo | Solo cambia la primera letra.
¿Qué palabra une «saca» y «corchos»? | sacacorchos | corchosaca | sacorcho | sacas | Es una palabra compuesta.`);
export const LENGUA8B = [['refranes y frases hechas', DICH4, 'dichos4', DES], ['palabras que vienen de lejos', PREST4, 'prestamos4', EXT], ['jugar con las palabras', JUEGO4, 'juegoPal4', EXT]];


// ---------- Ciencias de la Naturaleza ----------
const ANIM4 = banco(`
¿Cómo se llama el animal que solo come plantas? | Herbívoro | Carnívoro | Omnívoro | Carroñero | Como la oveja, el conejo o el saltamontes.
¿Cómo se llama el animal que come plantas y animales? | Omnívoro | Herbívoro | Carnívoro | Insectívoro | Como el jabalí, el oso y las personas.
¿Qué animal es ovíparo? | La tortuga | El gato | El delfín | La vaca | Nace de un huevo. Los vivíparos nacen del vientre de la madre.
¿Qué mamífero pone huevos? | El ornitorrinco | El murciélago | La ballena | El canguro | Es una rareza: vive en Australia.
El insecto palo se parece a una rama. ¿Para qué le sirve? | Para que no lo vean | Para volar | Para beber | Para dar sombra | Se llama camuflaje.
¿Por qué tienen los patos una piel entre los dedos? | Para nadar mejor | Para cavar | Para trepar | Para tener calor | Sus patas hacen de remo.
¿Cómo son los dientes de un carnívoro? | Afilados, para desgarrar | Planos, para moler hierba | No tiene | Blandos | Los herbívoros tienen muelas anchas y planas.
La oruga se convierte en mariposa. ¿Cómo se llama ese cambio? | Metamorfosis | Fotosíntesis | Migración | Hibernación | También la hacen las ranas.
¿Por qué vuelan juntas muchas aves hacia el sur en otoño? | Buscan calor y comida | Se han perdido | Quieren ver el mar | Huyen de la luna | Es la migración.
¿Qué animal vive en grupo y se reparte el trabajo? | La abeja | El tigre | El erizo | El lagarto | La reina pone huevos y las obreras buscan comida.
¿Cómo respira un pez bajo el agua? | Por las branquias | Por los pulmones | Por la cola | Por las escamas | Toman el oxígeno que hay en el agua.`);
const PLAN4N = banco(`
¿Qué necesita una planta para fabricar su alimento? | Agua, luz y dióxido de carbono | Solo tierra | Carne y sal | Oscuridad y frío | Con eso hace la fotosíntesis.
¿Qué toma la raíz de la tierra? | Agua y sales minerales | Luz | Oxígeno del cielo | Semillas | Además, sujeta la planta.
¿Cómo se reproduce un helecho? | Con esporas | Con semillas | Con huevos | Con flores | No tiene flores: guarda las esporas debajo de las hojas.
¿Dónde están las semillas del pino? | En las piñas | En las hojas | En la raíz | En unas flores rojas | Los piñones son sus semillas.
¿Qué parte de la flor fabrica el polen? | Los estambres | Los pétalos | Los sépalos | El tallo | El pistilo recibe el polen.
¿Para qué tienen colores vivos y olor muchas flores? | Para atraer a los insectos | Para dar calor | Para asustar | Para hacer sombra | Los insectos llevan el polen de una a otra.
¿Qué planta está adaptada a la falta de agua? | La chumbera | El nenúfar | El musgo | El helecho | Guarda agua en sus palas y es frecuente en la Región de Murcia.
¿Qué les pasa a los girasoles jóvenes durante el día? | Se giran hacia el Sol | Se esconden | Cambian de sitio | Pierden las hojas | Las plantas también responden a lo que les rodea.
La patata que comes es… | un tallo que crece bajo tierra | una raíz | un fruto | una semilla | Guarda alimento. De sus «ojos» salen plantas nuevas.
Riegas demasiado una maceta. ¿Qué puede pasar? | Que se pudran las raíces | Que salga volando | Que dé luz | Nada, cuanta más agua mejor | Las raíces también necesitan aire.`);
const REDES4 = banco(`
Hierba, saltamontes, rana, culebra. ¿Quién es el productor? | La hierba | El saltamontes | La rana | La culebra | Fabrica su propio alimento.
Hierba, saltamontes, rana, culebra. Desaparecen las ranas. ¿Qué pasa con las culebras? | Tienen menos comida | Comen hierba | Viven mejor | Nada | Se alimentaban de ranas.
Hierba, saltamontes, rana, culebra. Desaparecen las ranas. ¿Qué pasa con los saltamontes? | Que aumentan | Que desaparecen | Que comen culebras | Nada | Ya nadie se los come.
¿Qué es un factor sin vida de un ecosistema? | La temperatura | El conejo | La seta | El pino | También el agua, la luz y el suelo.
El pez payaso vive entre los tentáculos de la anémona y los dos salen ganando. ¿Qué es? | Ayuda entre especies | Una pelea | Una cadena rota | Una fotosíntesis | Uno tiene refugio y la otra, comida y limpieza.
Una garrapata vive de la sangre de un perro. ¿Qué es la garrapata? | Un parásito | Un productor | Un amigo | Un descomponedor | Ella gana y el perro sale perjudicado.
¿Qué pasaría sin descomponedores? | El suelo se llenaría de restos | Habría más luz | No habría noche | Los ríos irían al revés | Hongos y bacterias devuelven los nutrientes a la tierra.
¿Qué ecosistema tiene marismas, dunas y flamencos en San Pedro del Pinatar? | Las salinas | El desierto | La selva | La alta montaña | Es un parque regional junto al Mar Menor.
Dos especies de aves comen las mismas semillas. ¿Qué hacen entre ellas? | Compiten | Se reproducen | Se descomponen | Se comen | Si hay pocas semillas, a una le irá peor.`);
const BIODIV4 = banco(`
¿Dónde hay más biodiversidad? | En una selva | En un aparcamiento | En un campo con una sola planta | En una piscina | Biodiversidad es que haya muchas clases de seres vivos.
¿Qué quiere decir «en peligro de extinción»? | Que puede desaparecer para siempre | Que es peligroso | Que vive lejos | Que tiene hambre | Quedan muy pocos.
¿Qué animal se extinguió hace unos 66 millones de años? | El tiranosaurio | El lince | El elefante | El cocodrilo | Muchos científicos creen que fue por un gran asteroide.
¿Qué pez pequeño de la Región de Murcia está en peligro? | El fartet | La sardina | El atún | El salmón | Vive en charcas y ramblas, y casi no queda.
¿Qué ayuda a la tortuga mora, que vive en Murcia? | Dejarla en el campo | Llevármela a casa | Darle lechuga del súper | Pintarle el caparazón | Está protegida: cogerla está prohibido.
¿Qué amenaza más a muchos animales? | Que destruyamos el lugar donde viven | La luna llena | Que haya flores | El otoño | Sin su hábitat no encuentran comida ni refugio.
Encuentras un nido en un árbol. ¿Qué haces? | Lo miro de lejos | Lo cojo | Lo muevo a otra rama | Toco los huevos | Si te acercas, los padres pueden abandonarlo.
¿Qué hace un centro de recuperación de fauna? | Cura animales salvajes y los suelta | Vende mascotas | Fabrica jaulas | Hace películas | En España hay muchos.
Quieres una mascota. ¿Qué está bien? | Cuidarla toda su vida | Soltarla en el campo si me canso | Comprar un animal salvaje | Tenerla sin agua | Un animal no es un juguete.
En tu balcón pones plantas con flores. ¿A quién ayudas? | A las abejas y mariposas | A los peces | A los topos | A nadie | Encuentran néctar en la ciudad.`);
const REGALO4 = banco(`
¿Qué nos dan los bosques? | Oxígeno, madera y sombra | Plástico | Gasolina lista para usar | Cristal | También sujetan la tierra y guardan agua.
¿Qué trabajo de las abejas vale mucho para la agricultura? | Polinizar los cultivos | Regar | Arar | Hacer sombra | Sin ellas habría menos almendras y melones.
¿Cómo ayuda un humedal cuando llueve mucho? | Guarda agua, como una esponja | Se seca | Hace olas | Calienta el aire | Así hay menos inundaciones.
¿De dónde salen muchas medicinas? | De las plantas | De las nubes | De los coches | De la arena | La corteza del sauce inspiró la aspirina.
¿Por qué es más fresco un parque que una calle sin árboles? | Las plantas dan sombra y sueltan vapor de agua | El suelo es de colores | Hay columpios | Hay menos perros | Los árboles refrescan las ciudades.
¿Qué hace la posidonia, la planta que vive en el Mediterráneo? | Da oxígeno y protege la playa | Ensucia el mar | Pica a los bañistas | Se come los peces | Parece un alga, pero es una planta con flores.
¿Qué animal limpia el campo de restos de animales muertos? | El buitre | El canario | La vaca | La abeja | Evita enfermedades.
Las raíces de los árboles sujetan la tierra. ¿Qué pasa si los cortan todos? | La lluvia se lleva la tierra | Crece más hierba | Sale más agua del grifo | Nada | Se llama erosión.
¿Qué nos da la naturaleza que no se puede tocar? | Tranquilidad y belleza | Madera | Agua | Comida | Pasear por el monte también nos hace bien.`);
const ESTUD4 = banco(`
Tienes un examen el viernes. ¿Qué es mejor? | Estudiar un poco cada día | Estudiarlo todo el jueves por la noche | No estudiar | Copiar | El cerebro recuerda mejor si repasa varios días.
¿Qué subrayas en un texto? | Solo las ideas importantes | Todo | Nada | Las palabras cortas | Si subrayas todo, no destaca nada.
¿Cómo compruebas que te lo sabes? | Lo explico sin mirar el libro | Lo leo muchas veces | Lo miro por encima | Duermo encima del libro | Intentar recordar ayuda más que releer.
¿Dónde se estudia mejor? | En un sitio tranquilo y con luz | Delante de la tele | En la cama a oscuras | En medio del recreo | Así te distraes menos.
Haces un trabajo en grupo. ¿Qué hacéis primero? | Repartir las tareas | Que lo haga uno | Discutir | Pintar la portada | Cada uno sabe qué tiene que hacer.
Algo te sale mal a la primera. ¿Qué te dices? | Todavía no me sale; pruebo de otra forma | Soy un desastre | No vuelvo a intentarlo | Es culpa de otro | Equivocarse es parte de aprender.
Llevas un rato largo estudiando y ya no te enteras. ¿Qué haces? | Descanso unos minutos | Sigo sin parar | Lo dejo para siempre | Como chuches | Un descanso corto ayuda a volver con ganas.
¿Para qué sirve apuntar los deberes en la agenda? | Para no olvidarlos y organizarme | Para gastar boli | Para no hacerlos | Para que los haga otro | Puedes ver qué va primero.
Después de estudiar, ¿qué ayuda a recordar? | Dormir bien | Ver la tele toda la noche | No cenar | Gritar | Mientras duermes, el cerebro ordena lo aprendido.`);
const EMOC4 = banco(`
Estás tan enfadado que quieres gritar. ¿Qué haces primero? | Respirar despacio y alejarme un poco | Gritar más | Romper algo | Empujar | Cuando te calmas, piensas mejor.
Dos amigas no se hablan por un malentendido. ¿Qué puede ayudar? | Que cada una cuente cómo lo vivió | Que elijan bando | Que nadie diga nada | Que se griten | Escuchar las dos versiones ayuda a arreglarlo.
Un compañero está siempre solo en el patio. ¿Qué haces? | Lo invito a jugar | Me río | Lo grabo | Digo que es raro | Un gesto pequeño puede cambiarle el día.
Se burlan de alguien todos los días. ¿Qué es eso? | Acoso, y hay que contarlo a un adulto | Una broma | Un juego | Algo normal | Contarlo no es chivarse: es ayudar.
Estás nervioso antes de una función. ¿Es malo? | No, los nervios son normales | Sí, algo va mal | Sí, hay que irse | Solo si soy pequeño | Respirar hondo y practicar antes ayuda.
Has hecho daño a un amigo sin querer. ¿Qué haces? | Pedir perdón y ver cómo ayudarle | Decir que exagera | Esconderme | Echarle la culpa | Perdón de verdad es reparar.
Un amigo te pide hacer algo que no quieres. ¿Qué dices? | No, gracias, eso no me gusta | Vale, para que no se enfade | Nada, lo hago y ya | Me voy corriendo y no vuelvo | Puedes decir que no con respeto.
¿Qué es la empatía? | Ponerse en el lugar del otro | Tener mucha fuerza | Ganar siempre | No sentir nada | Ayuda a entender por qué alguien está así.
Te sale bien algo que te costaba mucho. ¿Qué sientes? | Orgullo | Vergüenza | Asco | Envidia | Es bueno alegrarse del propio esfuerzo.
Llevas días triste y no sabes por qué. ¿Qué haces? | Hablarlo con alguien de confianza | Guardármelo siempre | Fingir | Enfadarme con todos | Pedir ayuda es de valientes.`);
export const NATURA7 = [['animales: comer, nacer y adaptarse', ANIM4, 'animales4', MIN], ['plantas: vivir y reproducirse', PLAN4N, 'plantas4', MIN], ['quién depende de quién', REDES4, 'redes4', MIN], ['proteger la biodiversidad', BIODIV4, 'biodiver4', MIN], ['lo que nos da la naturaleza', REGALO4, 'regalos4', MIN], ['aprender a estudiar', ESTUD4, 'estudio4', MIN], ['calmarse, ayudar y pedir ayuda', EMOC4, 'emociones4', MIN]];
const HUESO4 = banco(`
¿Qué protege el cráneo? | El cerebro | El corazón | El estómago | Los pulmones | Es como un casco de hueso.
¿Qué protegen las costillas? | Los pulmones y el corazón | El cerebro | Las rodillas | Los dientes | Forman una caja en el pecho.
¿Cómo se llama el sitio donde se unen dos huesos y te puedes doblar? | Articulación | Músculo | Vena | Costilla | Como el codo, la rodilla o el tobillo.
¿Cómo mueven los músculos un hueso? | Se encogen y tiran de él | Lo empujan con agua | Lo calientan | Lo hacen más largo | Después se estiran y vuelven a su sitio.
¿Dónde está el fémur, el hueso más largo? | En el muslo | En el brazo | En la cabeza | En el pie | Va de la cadera a la rodilla.
¿Cuántos huesos tiene más o menos una persona adulta? | Unos 200 | 20 | 2000 | 50 | Son 206. Los bebés tienen más, porque algunos se unen al crecer.
¿Qué recibe la información de los sentidos? | El cerebro | El estómago | La piel solo | El hígado | Los nervios se la llevan muy deprisa.
¿Qué ayuda a tener la espalda sana? | Sentarse bien y no cargar mucho peso | Llevar la mochila en un hombro | Estar siempre tumbado | No moverse | Reparte el peso de la mochila entre los dos hombros.
¿Qué músculo trabaja sin que tú lo mandes? | El corazón | El del brazo | El de la pierna | El de la mano | Late de día y de noche.`);
const MICRO4 = banco(`
¿Con qué se ven las bacterias? | Con un microscopio | Con un telescopio | Con gafas de sol | A simple vista | Son diminutas: caben miles en la punta de un alfiler.
¿Son malas todas las bacterias? | No, muchas nos ayudan | Sí, todas | Sí, menos las rojas | Solo de noche | En tu intestino viven muchas que ayudan a digerir.
¿Para qué nos lavamos las manos con jabón? | Para quitar microbios que pueden enfermarnos | Para que crezcan | Para tener frío | Para gastar agua | Antes de comer y después de ir al baño.
¿Qué hace una vacuna? | Enseña al cuerpo a defenderse | Cura una pierna rota | Quita el hambre | Da sueño | Así el cuerpo reconoce al microbio si llega.
¿A qué reino pertenece la bacteria? | A uno propio, el de las moneras | Al de los animales | Al de las plantas | Al de los minerales | Son seres de una sola célula, muy sencillos.
¿Qué son los paramecios y las amebas? | Seres de una célula, del reino de los protoctistas | Insectos | Setas | Peces pequeños | Muchos viven en las charcas.
¿Qué descubrió Alexander Fleming gracias a un moho? | La penicilina | La luna | El teléfono | La vacuna de la viruela | Es un antibiótico: mata bacterias.
¿Cura un antibiótico un resfriado? | No, porque el resfriado lo causan virus | Sí, siempre | Sí, si sabe bien | Solo en verano | Los antibióticos sirven contra las bacterias.`);
export const NATURA7B = [['huesos, músculos y sentidos', HUESO4, 'huesos4', DES], ['el mundo de lo diminuto', MICRO4, 'microbios4', EXT]];

const MAQ4 = banco(`
Un balancín, una carretilla y unas tijeras son… | palancas | poleas | rampas | imanes | Giran sobre un punto de apoyo.
¿Qué máquina simple ayuda a subir un cubo de un pozo? | La polea | La cuña | La rampa | El tornillo | Tirar hacia abajo es más cómodo que hacia arriba.
¿Por qué se usa una rampa para subir un sofá al camión? | Hace falta menos fuerza | Se tarda menos siempre | Pesa menos el sofá | Es más bonita | El camino es más largo, pero más suave.
En un balancín hay un adulto y un niño. ¿Dónde se sienta el adulto para que haya equilibrio? | Cerca del centro | En la punta | Fuera | Da igual | Lejos del apoyo se hace más fuerza.
¿Qué máquina simple es un hacha? | Una cuña | Una polea | Una rueda | Una palanca de hielo | Al golpear, abre la madera hacia los lados.
¿Cómo se llama el punto fijo donde gira una palanca? | Punto de apoyo | Punto final | Eje del mundo | Punto de luz | En las tijeras es el tornillo del centro.
¿Qué hacen las máquinas simples? | Hacen más fácil un trabajo | Trabajan sin energía ninguna | Piensan | Dan de comer | Cambian la fuerza o su dirección.
¿Para qué sirven los engranajes de una bici? | Para pasar el giro de los pedales a la rueda | Para frenar | Para dar luz | Para llevar agua | La cadena une las dos ruedas dentadas.
¿Qué es una bicicleta: máquina simple o compuesta? | Compuesta | Simple | No es una máquina | Un imán | Junta ruedas, palancas y engranajes.`);
const IMAN4 = banco(`
Acercas dos polos iguales de dos imanes. ¿Qué pasa? | Se separan | Se pegan | Se rompen | Se calientan mucho | Polos iguales se repelen y distintos se atraen.
Partes un imán por la mitad. ¿Qué tienes? | Dos imanes con dos polos cada uno | Un imán y un trozo de hierro | Dos imanes con un polo cada uno | Nada: ya no atrae | Cada trozo tiene su polo norte y su polo sur.
Se te caen clips de acero en la arena. ¿Cómo los sacas antes? | Con un imán | Con un colador de té | Soplando | Con agua caliente | El imán atrae el acero y deja la arena.
¿Atrae un imán una lata de aluminio? | No | Sí | Solo de noche | No todos los metales se pegan a un imán.
¿Qué aparato usa un imán para señalar el norte? | La brújula | El reloj | La báscula | La lupa | La Tierra entera es como un imán enorme.
¿Funciona un imán a través de una hoja de papel? | Sí | No | Solo si es azul | La fuerza magnética actúa a distancia.
Sueltas una piedra y cae. ¿Hace falta que algo la toque? | No, la gravedad actúa a distancia | Sí, el viento | Sí, la mano | Sí, el suelo tira con cuerdas | La Tierra la atrae.
¿Qué fuerza es de contacto? | Empujar un carro | La gravedad | La de un imán | La Tierra atrayendo la Luna | Tus manos tocan el carro.
Dos personas tiran de una cuerda con la misma fuerza. ¿Qué pasa? | La cuerda no se mueve | Se va a la derecha | Se va a la izquierda | Desaparece | Las fuerzas iguales y contrarias se compensan.`);
const CAMB4 = banco(`
¿Cómo se llama pasar de líquido a gas? | Evaporación | Fusión | Solidificación | Condensación | Pasa cuando se seca un charco.
¿Cómo se llama pasar de gas a líquido? | Condensación | Evaporación | Fusión | Solidificación | Las gotas de un vaso frío vienen del vapor del aire.
Pones zumo en el congelador y se hace polo. ¿Qué cambio es? | Solidificación | Fusión | Evaporación | Condensación | Pasa de líquido a sólido.
Una bici se queda bajo la lluvia y sale una capa marrón. ¿Qué es? | Óxido | Pintura | Barro seco | Moho del pan | El hierro, con el agua y el aire, se oxida. No vuelve atrás.
¿Qué NO puedes deshacer? | Quemar un papel | Doblar un papel | Congelar agua | Derretir cera | Salen humo y ceniza, que ya no son papel.
Echas azúcar en la leche y desaparece. ¿Dónde está? | Disuelto en la leche | En el aire | Ya no existe | Pegado al techo | La leche sabe dulce: sigue ahí.
¿Cómo recuperas la sal disuelta en agua? | Dejando que se evapore el agua | Con un imán | Con un colador | Soplando | El agua se va y la sal se queda.
Una fruta olvidada se llena de moho. ¿Qué cambio es? | Irreversible | Reversible | Ninguno | De sitio | No volverá a estar fresca.
Haces un bizcocho. ¿Puedes sacar otra vez el huevo crudo? | No, el calor lo ha transformado | Sí, con una cuchara | Sí, al enfriarse | Sí, con agua | Cocinar crea sustancias nuevas.`);
const COND4 = banco(`
Remueves sopa caliente con una cuchara de metal. ¿Qué notas? | Que la cuchara se calienta | Que la cuchara se enfría | Nada | Que la cuchara se ablanda | El metal conduce bien el calor.
¿Qué material es un buen aislante? | El corcho | El hierro | El cobre | El aluminio | Deja pasar muy poco calor.
¿Por qué un termo mantiene caliente la leche? | Porque frena el paso del calor | Porque fabrica calor | Porque es bonito | Porque tiene un imán | También mantiene frías las bebidas frías.
¿Qué instrumento mide la temperatura de tu cuerpo? | El termómetro | La báscula | El metro | La brújula | Lo normal son unos 36 o 37 grados.
¿Por qué tienen dos cristales muchas ventanas? | El aire de en medio frena el frío y el calor | Por si se rompe uno | Para ver doble | Para que pese más | El aire quieto es un buen aislante.
Envuelves un helado en una manta. ¿Qué pasa? | Tarda más en derretirse | Se derrite antes | Se calienta | Se congela más | La manta no da calor: impide que pase.
Pones las manos cerca de un fuego sin tocarlo. ¿Por qué se calientan? | El calor también llega por el aire y la luz | Por el humo | Por la imaginación | Por el ruido | Así nos calienta también el Sol.
¿Adónde pasa el calor cuando tocas un hielo? | De tu mano al hielo | Del hielo a tu mano | A ningún sitio | Al suelo | El calor va siempre de lo caliente a lo frío.
En verano, ¿de qué color conviene la ropa? | Clara | Negra | Marrón oscuro | Da igual | Lo oscuro se calienta más con el Sol.`);
const INSTR4 = banco(`
¿Con qué mides 30 mililitros de agua? | Con un vaso medidor | Con una regla | Con un cronómetro | Con una brújula | Tiene rayitas con las cantidades.
¿Con qué mides lo que ha llovido? | Con un pluviómetro | Con un termómetro | Con una veleta | Con una lupa | Recoge el agua de la lluvia.
¿Con qué sabes de dónde viene el viento? | Con una veleta | Con una balanza | Con un pluviómetro | Con un microscopio | Gira y señala.
¿Qué anotas en un cuaderno de observación? | La fecha y lo que veo | Lo que me invento | Solo el título | Mis deseos | Así puedes comparar un día con otro.
Quieres saber qué bola rueda más lejos. ¿Qué dejas igual? | La rampa y la altura | La bola | El resultado | Nada | Solo cambias una cosa: la bola.
Mides la temperatura a las 8, a las 12 y a las 16 horas. ¿Qué gráfico haces para verlo? | Uno con las horas y los grados | Un mapa | Un árbol familiar | Un plano de clase | Así se ve cómo sube y baja.
Observas que las hormigas salen más cuando hace calor. ¿Qué has encontrado? | Un patrón | Un error | Un instrumento | Un cuento | Es algo que se repite.
¿Qué es un modelo en ciencia? | Algo que representa la realidad para entenderla | Una persona famosa | Un vestido | Un examen | Una maqueta del Sistema Solar es un modelo.
Dos grupos hacen el mismo experimento y sale distinto. ¿Qué hacen? | Revisar los pasos y repetirlo | Elegir el más bonito | Votar | Borrarlo | La ciencia se comprueba.`);
const PROY4 = banco(`
Quieres hacer un comedero para pájaros. ¿Qué piensas primero? | Qué problema quiero resolver | El color | El precio de venta | El nombre | Después vienen las ideas y el dibujo.
¿Para qué se hace un prototipo? | Para probar la idea y ver qué falla | Para venderlo caro | Para guardarlo sin tocar | Para acabar antes | Es una primera versión. Se prueba y se mejora.
El puente de papel de tu equipo se hunde. ¿Qué hacéis? | Buscar por qué y reforzarlo | Rendirnos | Culpar a uno | Decir que está bien | Doblar el papel en zigzag lo hace más fuerte.
¿Qué material eliges para una barca que va a mojarse? | Plástico o corcho | Papel higiénico | Azúcar | Cartón fino | Tiene que flotar y no deshacerse.
Tu equipo tiene tres ideas. ¿Cómo elegís? | Miramos ventajas y pegas de cada una | Gana quien más grita | La del más alto | Ninguna | Se escucha a todos y se decide juntos.
¿Con qué unes dos maderas de forma que se puedan separar? | Con tornillos | Con cola fuerte | Con agua | Con un imán de papel | Los tornillos se quitan; la cola, no.
Terminas tu invento. ¿Qué cuentas al presentarlo? | Qué problema resuelve y cómo lo hicimos | Solo su nombre | Quién trabajó menos | Nada | También qué mejorarías.
¿Qué haces al usar una herramienta que corta? | La uso con un adulto y con cuidado | Corro con ella | La lanzo | La presto abierta | Primero, la seguridad.
¿Para qué se hace un plano antes de construir? | Para saber medidas y piezas | Para gastar papel | Para tardar más | Para adornar la pared | Así no falta ni sobra material.`);
const BLOQ4 = banco(`
En un programa por bloques, ¿qué hace «al pulsar la bandera verde»? | Empieza el programa | Lo borra | Lo guarda | Lo apaga | Es un evento: algo que pone en marcha lo demás.
¿Qué bloque usas para que el gato camine sin parar? | Por siempre | Esperar | Decir | Parar | Es un bucle que no se acaba.
«Si toca el borde, rebota.» ¿Qué es «si»? | Una condición | Un sonido | Un color | Un error | Solo rebota cuando se cumple.
Quieres guardar los puntos de un juego. ¿Qué usas? | Una variable | Un dibujo | Un sonido | Un imán | Es como una caja con un número que cambia.
«Avanza 10, avanza 10, avanza 10, avanza 10.» ¿Cómo se escribe más corto? | Repite 4 veces: avanza 10 | Avanza 4 | Repite 10 veces: avanza 10 | Para | Hace lo mismo con menos bloques.
Tu personaje tiene que esperar antes de hablar y habla enseguida. ¿Qué añades? | Un bloque de esperar | Otro personaje | Un bucle por siempre | Un fondo | El orden y el tiempo también se programan.
¿Qué es descomponer un problema? | Partirlo en trozos pequeños | Romperlo | Borrarlo | Copiarlo | Es más fácil resolver las partes una a una.
¿Qué hace un sensor en un robot? | Nota lo que pasa a su alrededor | Le da de comer | Lo pinta | Lo lleva al colegio | Puede notar luz, distancia o ruido.
Un robot aspirador choca y gira. ¿Qué orden sigue? | Si choco, giro | Repite: choca | Si giro, choco siempre | Para siempre | Tiene un sensor y una condición.`);
const DIGI4 = banco(`
Quieres hacer un trabajo con fotos y texto que se pasa por pantallas. ¿Qué usas? | Una presentación | Una calculadora | Un juego | Una alarma | Cada pantalla se llama diapositiva.
¿Para qué sirve guardar una copia de tu trabajo? | Para no perderlo si algo falla | Para que pese más | Para que sea más bonito | Para borrarlo | Puede ser en una memoria o en la nube.
¿Qué contraseña es más segura? | Una larga, con letras, números y signos | 1234 | Tu nombre | hola | Y no se comparte con los amigos.
¿Qué haces al terminar en el ordenador de la clase? | Cierro mi sesión | Lo dejo abierto | Lo desenchufo de golpe | Escribo mi clave en un papel | Así nadie entra en tu cuenta.
¿Qué dispositivo mete sonidos en el ordenador? | El micrófono | El altavoz | La pantalla | La impresora | El altavoz los saca.
¿Cómo te sientas ante una pantalla? | Con la espalda recta y la pantalla a la altura de los ojos | Tumbado boca abajo | Muy cerca y a oscuras | De lado | Y cada rato, un descanso para mirar lejos.
Escribes un documento con otras dos personas a la vez. ¿Qué cuidas? | No borrar lo de los demás | Escribir más que nadie | Cambiarlo todo | No avisar | En equipo se respeta el trabajo de cada uno.
Buscas «puma» y salen animales y zapatillas. ¿Qué escribes? | puma animal | puma puma | zapatilla | PUMA grande | Añadir una palabra ayuda a afinar.`);
export const NATURA8 = [['palancas, poleas y rampas', MAQ4, 'maquinas4', MIN], ['imanes y fuerzas a distancia', IMAN4, 'imanes4', MIN], ['cambios de la materia', CAMB4, 'cambios4', MIN], ['dejar pasar o frenar el calor', COND4, 'conducir4', MIN], ['medir y observar bien', INSTR4, 'instrumentos4', MIN], ['de la idea al invento', PROY4, 'proyecto4', MIN], ['programar con bloques', BLOQ4, 'bloques4', MIN], ['usar bien el ordenador', DIGI4, 'digital4', MIN]];
const LUZS4 = banco(`
¿Por qué se forma una sombra? | Un objeto no deja pasar la luz | La luz se apaga | El suelo es oscuro | Hace frío | La luz viaja en línea recta y no puede rodearlo.
¿Cuándo es más larga tu sombra? | Al atardecer | Al mediodía | A medianoche | Siempre igual | El Sol está bajo.
¿Cómo se llama que la luz rebote en un espejo? | Reflexión | Fusión | Gravedad | Digestión | Por eso te ves en él.
Metes un lápiz en un vaso de agua y parece doblado. ¿Por qué? | La luz cambia de dirección al pasar al agua | El agua lo dobla | El lápiz es blando | Es de noche | Se llama refracción.
¿Qué se ve cuando la luz del Sol atraviesa gotas de lluvia? | El arcoíris | Un eclipse | Una sombra | Un relámpago | La luz blanca se separa en colores.
¿Cómo es un papel vegetal, que deja pasar solo un poco de luz? | Translúcido | Transparente | Opaco | Luminoso | Se ve la luz, pero no las formas claras.
¿Qué vibra cuando suena una guitarra? | Las cuerdas | El suelo | La luz | El público | Todo sonido viene de algo que vibra.
¿Cómo es el sonido de un silbato? | Agudo | Grave | Mudo | Oscuro | El de un tambor grande es grave.
¿Qué ruido puede dañar tus oídos? | Música muy alta en los auriculares | Un susurro | Las hojas | Una página al pasar | Mejor bajar el volumen y descansar.`);
const INVEN4 = banco(`
¿Quién vio las lunas de Júpiter con un telescopio, hace unos 400 años? | Galileo Galilei | Isaac Peral | Thomas Edison | Neil Armstrong | Era italiano y mejoró el telescopio.
¿Quién escribió el primer programa para una máquina de calcular, en el siglo XIX? | Ada Lovelace | Marie Curie | Rosa Parks | Gloria Fuertes | Por eso un lenguaje de programación se llama Ada.
¿Qué estudió Margarita Salas? | El ADN, las instrucciones de los seres vivos | Los volcanes | Las ballenas | Las estrellas | Fue una gran científica española.
¿Qué descubrió Santiago Ramón y Cajal? | Que el cerebro está hecho de células separadas | La penicilina | América | El imán | Ganó el Premio Nobel en 1906.
¿Qué invento de Gutenberg hizo que hubiera muchos más libros? | La imprenta | El bolígrafo | El ordenador | La tele | Antes se copiaban a mano.
¿Qué cambió la rueda en la vida de las personas? | Permitió llevar cargas pesadas más lejos | Dio luz | Curó enfermedades | Hizo llover | Se usa desde hace más de 5000 años.
¿Qué hacía Jane Goodall? | Observar chimpancés en la selva | Construir barcos | Pilotar aviones | Pintar cuadros | Descubrió que usan herramientas.
¿Quién pisó la Luna por primera vez, en 1969? | Neil Armstrong | Galileo | Los hermanos Wright | Cristóbal Colón | Viajó en la nave Apolo 11.`);
export const NATURA8B = [['sombras, espejos y sonidos', LUZS4, 'luz4', DES], ['personas de ciencia', INVEN4, 'inventoras4', DES]];


// ---------- Ciencias Sociales ----------
const MAPA4 = banco(`
En un mapa, 1 centímetro son 10 kilómetros. Dos pueblos están a 3 centímetros. ¿Cuánto hay entre ellos? | 30 kilómetros | 3 kilómetros | 13 kilómetros | 300 kilómetros | La escala dice cuánto es de verdad cada centímetro.
No sabes qué es un dibujo de un mapa. ¿Dónde miras? | En la leyenda | En el título | En la escala | En la portada | La leyenda explica cada símbolo: una línea azul es un río.
¿Qué se ve con más detalle? | El plano de un barrio | El mapa de España | El mapa del mundo | El globo terráqueo | Cuanto más pequeña es la zona, más cosas caben.
¿Qué colores suele usar un mapa físico para las montañas altas? | Marrones | Azules | Rosas | Verdes claros | El verde es para las tierras bajas y el azul, para el agua.
¿Qué muestra un mapa político? | Los países o las comunidades y sus límites | Las montañas | El tiempo que hará | Las estrellas | Cada territorio va de un color.
Por la mañana miras hacia donde sale el Sol. ¿Qué tienes delante? | El este | El oeste | El norte | El sur | A tu izquierda queda el norte.
Es de noche y buscas el norte. ¿Qué te ayuda? | La Estrella Polar | La Luna llena | Marte | Una farola | Siempre señala el norte en nuestro hemisferio.
¿Qué hace el GPS de un coche? | Dice dónde estás usando satélites | Mide la gasolina | Conduce solo | Sabe si llueve | Los satélites giran alrededor de la Tierra.
¿Qué es la rosa de los vientos? | El dibujo que señala los puntos cardinales | Una flor | Un ventilador | Un tipo de nube | Marca norte, sur, este y oeste.`);
const ATMOS4 = banco(`
¿Qué es la atmósfera? | La capa de aire que rodea la Tierra | El centro de la Tierra | El agua del mar | Una nube grande | Nos da aire y nos protege del Sol.
¿Qué es el viento? | Aire que se mueve | Agua que cae | Luz del Sol | Polvo quieto | Va de unas zonas a otras.
¿De qué están hechas las nubes? | De gotitas de agua y cristales de hielo | De algodón | De humo siempre | De polvo de estrellas | El vapor sube, se enfría y forma gotas.
Un pluviómetro ha recogido 0 litros en todo el mes. ¿Qué ha pasado? | No ha llovido | Ha nevado mucho | Hizo mucho viento | Hubo inundaciones | Mide la lluvia.
En una gráfica del tiempo, julio tiene la barra de lluvia más baja. ¿Qué quiere decir? | Que es el mes más seco | Que es el mes más frío | Que llueve mucho | Que es el mes más corto | Barra baja, poca lluvia.
¿Qué es una DANA, como las que a veces llegan a Murcia en otoño? | Aire frío en altura que puede traer lluvias muy fuertes | Una ola de calor | Un terremoto | Un viento suave | A veces la llamamos «gota fría».
¿Quién estudia el tiempo que va a hacer? | La meteoróloga | La astronauta | La historiadora | La arquitecta | Usa satélites, globos y estaciones.
¿Qué capa de la atmósfera nos protege de los rayos dañinos del Sol? | La capa de ozono | La capa de nubes | La capa de humo | La capa de nieve | Por eso hay que cuidarla.
Hay niebla en la carretera. ¿Qué es la niebla? | Una nube a ras del suelo | Humo de coches | Polvo | Vapor de una olla | Se ve muy poco: hay que ir despacio.`);
const AGUA4 = banco(`
En el ciclo del agua, ¿qué pasa después de la evaporación? | El vapor sube y forma nubes | El agua se congela en el mar | El río se para | Nada | Al enfriarse, el vapor se hace gotitas.
¿Qué hace que el agua se mueva en el ciclo del agua? | El calor del Sol | La Luna | Los barcos | El viento de los ventiladores | El Sol la calienta y se evapora.
Parte de la lluvia entra en la tierra. ¿Adónde va? | A las aguas subterráneas | Al centro de la Tierra | Al espacio | Desaparece | Se llaman acuíferos y salen por las fuentes.
¿Qué es un trasvase? | Llevar agua de un río a otro | Un barco | Un tipo de lluvia | Beber de dos vasos | El trasvase Tajo-Segura trae agua a Murcia.
¿Qué parte de un río está más cerca del nacimiento? | El curso alto | El curso medio | El curso bajo | La desembocadura | Allí el agua baja con fuerza.
¿Qué es un afluente? | Un río que desemboca en otro | Un lago | Un río seco | Una ola | El Guadalentín es afluente del Segura.
¿Cómo se llama un cauce que casi siempre está seco y se llena con lluvias fuertes? | Rambla | Laguna | Glaciar | Océano | Hay muchas en la Región de Murcia. No se juega ni se acampa en ellas.
¿Qué océano es el más grande? | El Pacífico | El Atlántico | El Índico | El Ártico | Ocupa casi un tercio de la Tierra.
¿Qué riego gasta menos agua? | Gota a gota | Con manguera al mediodía | Inundar el campo | Con cubos llenos | El agua va directa a la raíz.`);
const CLIMAS4 = banco(`
¿Qué zona de la Tierra es cálida todo el año? | La que rodea el ecuador | El Polo Norte | El Polo Sur | Lo alto de las montañas | Allí los rayos del Sol llegan casi rectos.
¿Cómo es el clima de los polos? | Muy frío todo el año | Cálido y húmedo | Templado | Con cuatro estaciones iguales | Hay hielo y muy pocas plantas.
¿En qué zona climática está España? | En la templada | En la cálida | En la fría | En ninguna | No hace ni tanto calor ni tanto frío, y hay estaciones.
¿Cómo es el clima mediterráneo? | Veranos secos y calurosos, inviernos suaves | Nieve todo el año | Lluvia todos los días | Sin verano | Es el de gran parte de España.
¿Cómo es el paisaje de una selva? | Muchos árboles altos y mucha lluvia | Arena y dunas | Hielo | Solo hierba baja | Como la del Amazonas.
¿Qué vive bien en el desierto? | El dromedario | El oso polar | La rana arborícola | El reno | Aguanta muchos días sin beber.
¿Por qué hace más frío en lo alto de una montaña? | Porque la temperatura baja al subir | Porque está más lejos del mar siempre | Porque no llega el Sol | Porque hay menos casas | Baja unos 6 grados cada mil metros.
¿Dónde llueve más en España? | En el norte, como en Galicia | En Almería | En Murcia | En todas partes igual | Por eso su paisaje es tan verde.
¿Qué plantas son típicas del clima seco de Murcia? | El esparto y el tomillo | El haya y el musgo | La palmera de la selva | El abeto | Aguantan con poca agua.
¿Por qué hace menos frío en la costa en invierno? | El mar suaviza la temperatura | La arena da calor | Hay más coches | Las olas calientan | El agua se enfría y se calienta despacio.`);
const POBLA4 = banco(`
¿Qué es la natalidad? | El número de nacimientos | El número de fiestas | Las personas que se van | La gente que nada | Se cuenta en un año.
En un pueblo nacen 10 niños, mueren 6 personas y nadie se muda. ¿Qué pasa con la población? | Aumenta en 4 | Disminuye en 4 | No cambia | Aumenta en 16 | 10 menos 6 son 4.
¿Qué es la inmigración? | La llegada de personas de otro lugar | La salida de personas | El turismo de un día | El número de casas | Quien se va es emigrante; quien llega, inmigrante.
¿Por qué dejan algunas personas su país? | Buscan trabajo o huyen de la guerra | Por aburrimiento siempre | Porque pierden un juego | Porque lo dice un mapa | Es una decisión difícil.
¿Qué aportan las personas que llegan de otros sitios? | Trabajo, cultura y amistad | Nada | Solo problemas | Mal tiempo | Una sociedad diversa aprende más.
¿Qué quiere decir que una zona está muy poblada? | Que viven muchas personas en poco espacio | Que es muy grande | Que hay muchos árboles | Que es muy antigua | Madrid está muy poblada; Teruel, muy poco.
¿Qué problema tiene la «España vacía»? | Muchos pueblos pierden habitantes | Hay demasiada gente | No hay carreteras en las ciudades | Llueve mucho | Se cierran escuelas y tiendas.
¿Qué ayudaría a que la gente se quede en un pueblo? | Trabajo, médico, escuela e internet | Cerrar la escuela | Quitar el autobús | Subir los precios | Hacen falta servicios.
¿Cuántas personas viven más o menos en la Región de Murcia? | Más de un millón y medio | Unas mil | Cien millones | Unas diez mil | Una de cada tres vive en el municipio de Murcia, más o menos.`);
const SECTOR4 = banco(`
La agricultura, la pesca y la ganadería son del sector… | primario | secundario | terciario | escolar | Toman los productos de la naturaleza.
Una fábrica de conservas es del sector… | secundario | primario | terciario | deportivo | Transforma materias primas en productos.
Una peluquera, un médico y una camarera trabajan en el sector… | terciario | primario | secundario | minero | Dan servicios a las personas.
¿Qué trabajo es del sector primario? | Ganadero | Mecánico de tren | Profesora | Panadero de fábrica | Cría animales.
¿Qué trabajo es del sector secundario? | Albañil | Pescador | Cartera | Taxista | Construir también es del sector secundario.
¿En qué sector trabaja más gente en España? | En los servicios | En la pesca | En la minería | En la agricultura | Tiendas, hospitales, colegios, hoteles…
¿Qué cultivo es importante en la huerta de Murcia? | El limón | El plátano | El té | El cacao | De aquí salen muchos de los limones de España.
Quien cuida a su abuelo en casa sin cobrar, ¿trabaja? | Sí, aunque no le paguen | No, porque no cobra | Solo los domingos | No, porque es familia | Cuidar es un trabajo muy necesario.
¿Qué es la producción artesana? | Hacer cosas a mano, una a una | Hacer miles con máquinas | Vender por internet | Comprar barato | Como la cerámica o las figuras de belén.
¿Qué pasa si fabricamos mucho más de lo que necesitamos? | Gastamos recursos y crece la basura | La Tierra se hace mayor | Hay menos coches | Nada | Se llama sobreproducción.`);
const GOB4 = banco(`
¿Quién gobierna un municipio? | El alcalde o la alcaldesa con los concejales | El rey | La directora del cole | El juez | Se reúnen en el ayuntamiento.
¿Quién gobierna una comunidad autónoma? | Su presidente o presidenta y los consejeros | El alcalde | La policía | El delegado de clase | En Murcia, el gobierno está en el Palacio de San Esteban.
¿Quién elige a los ministros de España? | El presidente o la presidenta del Gobierno | El alcalde de Madrid | El embajador | El director de la tele | Con ellos forma el Gobierno. El rey los nombra.
¿Qué se hace en el Congreso de los Diputados? | Se debaten y se votan las leyes | Se juzga a los ladrones | Se venden sellos | Se dan clases | Está en Madrid.
¿Quién decide si alguien ha incumplido la ley? | Los jueces | Los diputados | Los bomberos | Los periodistas | Los tribunales son independientes.
¿Quién es el jefe del Estado en España? | El rey | El alcalde de tu pueblo | El presidente de Francia | Nadie | España es una monarquía parlamentaria.
¿Cada cuánto hay elecciones municipales? | Cada 4 años | Cada mes | Cada 20 años | Nunca | Los vecinos eligen a sus concejales.
¿A partir de qué edad se puede votar en España? | 18 años | 10 años | 16 años | 30 años | Es la mayoría de edad.
¿Qué puede hacer un vecino si hay un bache peligroso? | Avisar al ayuntamiento | Taparlo con basura | Esperar a que se cure | Llamar al Congreso | Participar también es avisar.
¿En qué se dividen muchas comunidades autónomas? | En provincias | En países | En continentes | En océanos | La Región de Murcia tiene una sola provincia.`);
const SERV4 = banco(`
¿Qué es un servicio público? | Algo que se paga entre todos y sirve a todos | Una tienda de ropa | Un juego | Un regalo de un vecino | Como la sanidad o la escuela pública.
Hay un incendio en tu edificio. ¿A qué número llamas? | Al 112 | Al 100 | Al 555 | Al 2025 | Es el teléfono de emergencias de toda Europa.
¿Quién se ocupa de recoger la basura en una ciudad? | El ayuntamiento | El colegio | La Unión Europea | El museo | Es un servicio municipal.
¿Qué hace la Guardia Civil? | Vigila carreteras y campos y ayuda a las personas | Reparte cartas | Apaga todos los fuegos | Da clases de inglés | Trabaja junto a la Policía Nacional y la Local.
¿Qué hace Protección Civil? | Ayuda en inundaciones y otras emergencias | Vende entradas | Hace leyes | Cura mascotas | Muchos son voluntarios.
Te pierdes en una fiesta con mucha gente. ¿A quién pides ayuda? | A un policía o a alguien que trabaje allí | A nadie | Me voy solo | Me escondo | Conviene saberse el teléfono de casa.
¿Qué pasaría si nadie pagara impuestos? | No habría dinero para escuelas ni hospitales | Todo sería mejor | Habría más parques | Nada | Se mantienen con el dinero de todos.
¿Qué lugar guarda libros para prestarlos gratis? | La biblioteca pública | La librería | El quiosco | La papelería | Solo hay que cuidarlos y devolverlos.
Ves a alguien romper un banco del parque. ¿Por qué está mal? | Es de todos y se arregla con dinero de todos | Porque hace ruido | Porque es viejo | No está mal | Cuidar lo público es cosa de todos.`);
const ESPAC4 = banco(`
¿Qué es un espacio natural protegido? | Un lugar con normas para cuidar su naturaleza | Un jardín con llave | Un centro comercial | Una pista de carreras | Hay parques nacionales, regionales y reservas.
¿Qué espacio protegido de la Región tiene playas y dunas junto a Cartagena? | Calblanque | Doñana | Los Picos de Europa | El Teide | Es un parque regional.
¿Qué son los Pozos de la Nieve de Sierra Espuña? | Sitios donde antes se guardaba nieve para tener hielo | Piscinas | Minas de oro | Casas de osos | Se vendía en verano, cuando no había neveras.
¿Qué forma parte del patrimonio cultural? | El Teatro Romano de Cartagena | Un bosque | Un volcán | Una nube | Lo hicieron las personas del pasado.
¿Qué forma parte del patrimonio natural? | Una laguna con flamencos | Un castillo | Un cuadro | Una canción | No lo han hecho las personas.
¿Qué parte del patrimonio no se puede tocar? | Una canción o una fiesta tradicional | Un castillo | Una estatua | Una iglesia | Se llama patrimonio inmaterial.
Visitas unas pinturas prehistóricas. ¿Qué haces? | Las miro sin tocarlas | Las toco con cuidado | Escribo mi nombre | Uso el flash muy cerca | La grasa de los dedos las estropea.
Vas de excursión a un parque regional. ¿Qué haces con la basura? | Me la llevo | La entierro | La dejo en un arbusto | La quemo | Y no salgo de los caminos.
¿Qué ciudad de la Región tiene un gran castillo llamado Fortaleza del Sol? | Lorca | Águilas | Yecla | Mazarrón | Se usó durante siglos en la Edad Media.`);
export const SOCIALES7 = [['mapas, escalas y orientarse', MAPA4, 'mapas4', MIN], ['la atmósfera y el tiempo', ATMOS4, 'atmosfera4', MIN], ['el ciclo del agua y los ríos', AGUA4, 'agua4', MIN], ['climas y paisajes del mundo', CLIMAS4, 'climas4', MIN], ['la población', POBLA4, 'poblacion4', MIN], ['los tres sectores', SECTOR4, 'sectores4', MIN], ['quién gobierna', GOB4, 'gobierno4', MIN], ['servicios de todos', SERV4, 'servicios4', MIN], ['espacios y monumentos que cuidar', ESPAC4, 'espacios4', MIN]];
const EURO4 = banco(`
España pertenece al continente de… | Europa | África | Asia | Oceanía | También tiene territorios junto a África, como Canarias, Ceuta y Melilla.
El Gobierno de Francia está en… | París | Roma | Berlín | Londres | Es nuestro vecino del norte. Allí está la Torre Eiffel.
El Gobierno de Portugal está en… | Lisboa | Oporto | Madrid | Bruselas | Es nuestro vecino del oeste.
El Gobierno de Italia está en… | Roma | París | Atenas | Lisboa | Allí empezó el Imperio romano.
El Gobierno de Alemania está en… | Berlín | Viena | Múnich | Londres | Alemania está en el centro de Europa.
¿Cuántas estrellas tiene la bandera de la Unión Europea? | 12 | 27 | 5 | 50 | Forman un círculo amarillo sobre fondo azul.
¿Qué puede hacer una persona española en otro país de la Unión Europea? | Vivir, estudiar y trabajar allí | Nada | Solo pasar un día | Ser su rey | Los países de la Unión colaboran.
¿Qué continente es el más grande? | Asia | Europa | Oceanía | África | Allí están China, la India y Japón.`);
export const SOCIALES7B = [['Europa y sus países', EURO4, 'europa4', DES]];

const LINEA4 = banco(`
¿Qué va primero en el tiempo? | La Prehistoria | La Edad Antigua | La Edad Media | La Edad Contemporánea | Después van la Antigua, la Media, la Moderna y la Contemporánea.
¿Qué quiere decir «a. C.»? | Antes de Cristo | Año cero | Antes de comer | Año corto | Se usa para lo que pasó antes del año 1.
¿Qué pasó antes, algo del año 200 a. C. o del 50 a. C.? | Lo del 200 a. C. | Lo del 50 a. C. | A la vez | No se sabe | Antes de Cristo se cuenta hacia atrás.
¿En qué siglo está el año 1492? | En el XV | En el XIV | En el XIX | En el IV | Del 1401 al 1500 es el siglo XV.
¿En qué año empezó el siglo XXI? | En 2001 | En 1900 | En 2021 | En 1821 | El siglo XX acabó en el año 2000.
¿Qué hecho marca el inicio de la Edad Antigua? | La invención de la escritura | El descubrimiento del fuego | La llegada a la Luna | La invención del coche | Desde entonces hay textos que leer.
¿Con qué hecho acaba la Edad Antigua? | La caída de Roma en Occidente | La invención de la rueda | La Revolución francesa | El primer avión | Fue en el año 476.
¿Qué etapa ha durado más? | La Prehistoria | La Edad Antigua | La Edad Media | La Edad Contemporánea | Más de dos millones de años.
Haces una línea del tiempo de tu vida. ¿Qué va a la izquierda? | Tu nacimiento | El día de hoy | Tu futuro | El último verano | Lo más antiguo va primero.`);
const PIEDRA4 = banco(`
¿De qué vivían en el Paleolítico? | De cazar, pescar y recoger frutos | De cultivar trigo | De vender en tiendas | De criar ovejas | No producían su comida: la buscaban.
¿Cómo se llaman las personas que no viven en un sitio fijo? | Nómadas | Sedentarias | Romanas | Labradoras | Seguían a los animales que cazaban.
¿Cómo se llaman las personas que viven siempre en el mismo sitio? | Sedentarias | Nómadas | Viajeras | Cazadoras | Desde el Neolítico hubo poblados.
¿Para qué servía la cerámica en el Neolítico? | Para guardar y cocinar alimentos | Para cazar | Para volar | Para escribir | Al cultivar, sobraba comida que guardar.
¿Qué metal se usó primero? | El cobre | El hierro | El aluminio | El plástico | Después llegó el bronce y más tarde, el hierro.
¿Con qué se hace el bronce? | Con cobre y estaño | Con hierro y madera | Con oro y sal | Con barro | Es más duro que el cobre solo.
¿Qué avance permitió arar la tierra con menos esfuerzo? | El arado tirado por animales | El fuego | La lanza | La aguja de hueso | Los bueyes tiraban de él.
¿Qué hacían las mujeres de la Prehistoria? | Muchos trabajos: también cazar y pintar | Nada | Solo esperar | Solo cocinar | Los restos muestran que participaban en todo.
¿Qué es un dolmen? | Una tumba hecha con piedras enormes | Una casa de madera | Un arma | Un barco | Varias familias trabajaban juntas para levantarlo.
¿Por qué aparecieron los intercambios entre poblados? | Unos tenían lo que a otros les faltaba | Tenían monedas de euro | Había supermercados | Se aburrían | A cambiar unas cosas por otras se le llama trueque.`);
const IBER4 = banco(`
¿Qué pueblo vivía en el este y el sur de la península antes de los romanos? | Los íberos | Los vikingos | Los aztecas | Los egipcios | En la Región de Murcia hay muchos restos suyos.
¿Qué pueblo vivía sobre todo en el centro y el norte de la península? | Los celtas | Los fenicios | Los griegos | Los chinos | Vivían en castros, con casas a menudo redondas.
¿A qué venían los fenicios y los griegos? | A comerciar | A esquiar | A estudiar | A buscar dinosaurios | Traían telas, vino y cerámica, y se llevaban metales.
¿Quién fundó la ciudad que hoy es Cartagena? | Los cartagineses | Los celtas | Los ingleses | Los visigodos | La llamaron Qart Hadasht; los romanos, Carthago Nova.
¿Qué pueblo llevó a otros su alfabeto por el Mediterráneo? | Los fenicios | Los celtas | Los íberos | Los hunos | Nuestras letras vienen de él, a través de griegos y romanos.
La Dama de Elche es una escultura… | íbera | romana | egipcia | celta | Lleva un tocado con dos grandes ruedas.
¿Quién fue Aníbal? | Un general cartaginés que cruzó los Alpes con elefantes | Un rey íbero | Un pintor romano | Un dios griego | Salió de Cartagena para luchar contra Roma.
¿Dónde construían los íberos sus poblados? | En lo alto de los cerros, con murallas | En el fondo del mar | En cuevas de hielo | En medio del río | Desde arriba se defendían mejor.
¿Qué salsa de pescado se hacía en la costa de Cartagena y Mazarrón? | El garum | El kétchup | La mayonesa | El alioli | Los romanos la vendían por todo el Imperio.`);
const ROMA4 = banco(`
¿Qué construían los romanos para ir de una ciudad a otra? | Calzadas | Autopistas | Vías de tren | Túneles de metro | Eran caminos de piedra. Algunos aún existen.
¿Qué se veía en un anfiteatro? | Luchas de gladiadores | Películas | Partidos de tenis | Conciertos de rock | El teatro era para las obras.
¿Qué hacían los romanos en las termas? | Bañarse y charlar | Comprar pan | Votar | Dormir por la noche | Tenían agua fría, templada y caliente.
¿Quiénes eran los esclavos en Roma? | Personas sin libertad, obligadas a trabajar | Soldados famosos | Los emperadores | Los comerciantes ricos | Era una gran injusticia.
¿Qué ciudad romana de España tiene un teatro y un anfiteatro muy bien conservados? | Mérida | Bilbao | Santander | Benidorm | Se llamaba Emerita Augusta.
¿Qué nos queda hoy de los romanos? | La lengua, leyes, puentes y calzadas | Los móviles | La patata | Las gafas de sol | El castellano, el catalán y el gallego vienen del latín.
¿De qué estaba hecho un mosaico romano? | De muchas piezas pequeñas de colores | De una sola piedra | De papel | De lana | Decoraban suelos y paredes.
¿Quién mandaba en el Imperio romano? | El emperador | El faraón | El alcalde | El sultán | El primero fue Augusto.
¿Cómo se llamaba la plaza principal de una ciudad romana? | El foro | El circo | El castro | La mezquita | Allí estaban el mercado y los templos.
¿Qué sacaban los romanos de las minas cerca de Cartagena? | Plata y plomo | Petróleo | Sal gema solo | Diamantes | Con esa plata se hacían monedas.`);
const HUELLA4 = banco(`
Una carta antigua es una fuente… | escrita | oral | natural | digital siempre | También los periódicos y los libros.
Tu bisabuela te cuenta cómo era su escuela. ¿Qué fuente es? | Oral | Escrita | Inventada | Un monumento | Se transmite hablando.
Una espada en un museo, ¿qué fuente es? | Material: un objeto | Oral | Escrita | Musical | Los objetos también cuentan historias.
¿Quién excava la tierra para estudiar el pasado? | La arqueóloga | La astronauta | El minero | La jardinera | Va muy despacio, con pinceles y paletas.
Tu calle se llama «Calle de los Alfareros». ¿Qué te dice? | Que allí trabajaban personas que hacían cerámica | Que es muy larga | Que es nueva | Que vive un tal Alfarero | Los nombres guardan historia.
Dos fuentes cuentan una batalla de forma distinta. ¿Qué hace un historiador? | Las compara y busca más | Elige la más bonita | Tira las dos | Se la inventa | Cada una tiene su punto de vista.
¿Qué oficio casi ha desaparecido? | Afilador ambulante | Enfermera | Informático | Maestra | Iba de pueblo en pueblo afilando cuchillos.
Un edificio era un convento y hoy es una biblioteca. ¿Qué ha pasado? | Ha cambiado de uso y se ha conservado | Lo han tirado | Es nuevo | Nada | Cuidar lo antiguo también es darle vida.
Encuentras una moneda muy vieja en el campo. ¿Qué haces? | No la toco y aviso | Me la quedo | La vendo | La limpio con lija | El lugar exacto da pistas a los arqueólogos.`);
const IGUAL4 = banco(`
«Los chicos no hacen ballet.» ¿Qué piensas? | Que cada persona elige lo que le gusta | Que es verdad | Que es una ley | Que solo los domingos | Las actividades no son de chicos ni de chicas.
En casa solo friegan las hijas, no los hijos. ¿Qué te parece? | Injusto: hay que repartir las tareas | Bien, siempre fue así | Normal, son mejores fregando | Me da igual | Ensucian todos y limpian todos.
¿Quién defendió en España el voto de las mujeres en 1931? | Clara Campoamor | Isabel la Católica | Marie Curie | Rosalía de Castro | Las mujeres votaron por primera vez en unas elecciones generales en 1933.
Dos personas hacen el mismo trabajo. ¿Cuánto deben cobrar? | Lo mismo | Más el hombre | Más la mujer | Más quien sea más alto | Es un derecho.
¿Quién fue Hipatia de Alejandría? | Una sabia de la Antigüedad que enseñaba matemáticas | Una reina vikinga | Una gladiadora | Una actriz | Vivió hace más de 1500 años.
¿Por qué se conocen menos mujeres de la Antigüedad? | Porque casi nadie escribió sobre ellas | Porque no existían | Porque no hacían nada | Porque dormían mucho | Hoy se investigan más sus vidas.
Una niña quiere ser jefa de obra. ¿Qué le dices? | ¡Adelante, puedes serlo! | Eso es de chicos | Mejor otra cosa | Que se calle | Los trabajos no tienen género.
En clase, el balón ocupa todo el patio. ¿Qué es más justo? | Repartir el espacio y los turnos | Que manden los que juegan | Prohibir jugar | Que los demás se sienten | Todos tienen derecho a usar el patio.
¿Qué quiere decir igualdad? | Los mismos derechos y oportunidades | Que todos seamos idénticos | Que vistamos igual | Que pensemos lo mismo | Somos distintos e iguales en derechos.`);
const CALIEN4 = banco(`
¿Qué sale al quemar gasolina y calienta el planeta? | Dióxido de carbono | Oxígeno | Agua de mar | Helio | Hace como de manta alrededor de la Tierra.
¿Qué les pasa a los glaciares con el calentamiento? | Que se derriten | Que crecen | Que se mueven al desierto | Nada | Hay menos hielo cada año.
¿Qué puede pasar en Murcia si la Tierra se calienta más? | Más sequía y más olas de calor | Nieve en agosto | Que desaparezca el sol | Más osos polares | También lluvias más fuertes de golpe.
¿Qué energía no echa gases que calientan? | La del Sol | La del carbón | La de la gasolina | La del gas | Los paneles solares la aprovechan.
¿Qué viaje contamina menos por persona? | En tren | En avión | En coche con una persona | En moto acuática | Muchas personas viajan a la vez.
¿Cómo ayudan los árboles contra el cambio climático? | Toman dióxido de carbono del aire | Dan calor | Hacen humo | Gastan gasolina | Lo guardan en su madera.
¿Qué es adaptarse al cambio climático? | Prepararse para vivir con él, como poner sombra en los patios | No hacer nada | Mudarse a la Luna | Encender más luces | Además hay que evitar que vaya a más.
¿Cómo se llama el calor que retienen algunos gases en el aire? | Efecto invernadero | Efecto espejo | Efecto nevera | Efecto dominó | Un poco es bueno; demasiado calienta la Tierra.`);
const SOSTE4 = banco(`
¿Dónde se tira un brik de leche vacío? | En el contenedor amarillo | En el azul | En el verde | En el marrón | Envases de plástico, latas y briks.
¿Dónde se tiran las pilas gastadas? | En un punto de recogida especial | En el amarillo | En el váter | En el parque | Contaminan mucho el agua.
¿Dónde se tiran los restos de comida? | En el contenedor marrón | En el azul | En el verde | En el amarillo | Con ellos se hace abono.
Quieres gastar menos agua al lavarte. ¿Qué haces? | Me doy una ducha corta | Lleno la bañera | Dejo el grifo abierto | Me ducho media hora | Un baño puede gastar el triple.
¿Qué bombillas gastan menos? | Las led | Las antiguas, que se calientan | Todas igual | Las rojas | Dan luz sin perder tanta energía en calor.
¿Qué es comida de temporada? | La que se recoge en esa época del año | La que está caducada | La de los domingos | La congelada | Naranjas en invierno, sandías en verano.
Un perro vive atado y sin agua. ¿Qué haces? | Se lo digo a un adulto para que avise | Le tiro piedras | Nada | Lo suelto en la carretera | El maltrato animal está prohibido.
Te sobra comida en el restaurante. ¿Qué puedes hacer? | Pedir que me la preparen para llevar | Tirarla | Esconderla | Pedir más | Así no se desperdicia.
¿Qué quiere decir «usar y tirar»? | Que algo se usa una vez y se convierte en basura | Que dura muchos años | Que se arregla | Que se comparte | Mejor una botella que se rellena.`);
const TRAFI4 = banco(`
Señal redonda con borde rojo y una bici dentro. ¿Qué dice? | Prohibido el paso de bicis | Carril bici obligatorio | Aparcamiento de bicis | Tienda de bicis | Borde rojo y redonda: prohíbe.
Vas en bici y quieres girar a la derecha. ¿Qué haces antes? | Avisar con el brazo | Cerrar los ojos | Acelerar | Nada | Así los demás saben qué vas a hacer.
¿Qué te pones siempre para ir en bici? | El casco | Las chanclas | Los auriculares | Una capa larga | Protege la cabeza en una caída.
¿Qué forma tiene la señal de STOP? | Octógono rojo | Triángulo azul | Círculo verde | Cuadrado amarillo | Hay que parar siempre, aunque no venga nadie.
Vas andando de noche por una carretera. ¿Qué llevas? | Un chaleco que brille | Ropa negra | Auriculares | Un paraguas negro | Los coches te ven desde mucho más lejos.
¿Dónde va un niño de 1,20 metros en el coche? | Detrás, en su silla especial | Delante, sin silla | En brazos | En el maletero | La silla es obligatoria hasta medir 1,35 metros.
Bajas del autobús y quieres cruzar. ¿Qué haces? | Espero a que se vaya y miro | Cruzo por delante corriendo | Cruzo por detrás sin mirar | Me agacho | El autobús tapa a los coches que vienen.
¿Qué quieren decir las rayas blancas anchas en el suelo? | Paso de peatones | Aparcamiento | Carril de camiones | Pista de baile | Aun así, mira antes de cruzar.
Un amigo mira el móvil mientras cruza. ¿Qué le dices? | Que lo guarde hasta llegar | Que le haga una foto al coche | Que corra | Nada | Mirando la pantalla no se ven los coches.`);
const ENRED4 = banco(`
Alguien manda al grupo una foto para burlarse de una compañera. ¿Qué haces? | No la reenvío y aviso a un adulto | La reenvío | Pongo una risa | Hago otra peor | Si nadie la comparte, la burla se para.
Quieres subir una foto en la que sale tu amigo. ¿Qué haces antes? | Pedirle permiso | Subirla | Ponerle bigote | Venderla | Su imagen es suya.
Escribes TODO EN MAYÚSCULAS. ¿Cómo suena? | Como si gritaras | Como un susurro | Más educado | Más bonito | En los mensajes conviene evitarlo.
Recibes: «¡Has ganado un móvil! Pulsa aquí». ¿Qué es seguramente? | Un engaño | Un regalo | Un amigo | Un deber | No pulses y enséñaselo a un adulto.
Llevas dos horas con la tableta y te duelen los ojos. ¿Qué haces? | Lo dejo y me muevo | Sigo un poco más | Bajo la luz de la habitación | Me acerco más | El cuerpo pide descanso.
Alguien que solo conoces del juego quiere quedar contigo. ¿Qué haces? | No voy y se lo cuento a mi familia | Voy solo | Le doy mi dirección | Llevo a un amigo sin decir nada | Puede no ser quien dice.
Un mensaje te ha sentado mal. ¿Qué haces antes de contestar? | Esperar y pensar | Insultar | Contestar enseguida | Contarlo a todos | Escrito, a veces se entiende mal.
¿Desaparece del todo lo que subes a internet si lo borras? | No, alguien puede haberlo copiado | Sí, siempre | Sí, en un minuto | Solo las fotos feas | Por eso se piensa antes de subir.
¿Qué momento es mejor para dejar las pantallas? | Una hora antes de dormir | Al despertar de la siesta | Nunca | Al estudiar con ellas | Así se duerme mejor.`);
const CONVI4 = banco(`
Un compañero no come cerdo por su religión. ¿Qué haces? | Lo respeto | Me burlo | Le insisto | Le escondo la comida | Cada familia tiene sus costumbres.
Dos grupos quieren la misma pista. ¿Cómo se resuelve en paz? | Hablando y haciendo turnos | Peleando | Rompiendo la red | Echando a los pequeños | Dialogar es buscar algo justo para todos.
¿Qué es la mediación en el colegio? | Otra persona ayuda a dos que discuten a entenderse | Un castigo | Un examen | Un deporte | Quien media no dice quién gana.
¿Qué fiesta de Lorca y Cartagena llena las calles de procesiones en primavera? | La Semana Santa | El carnaval | La Navidad | Halloween | En Lorca hay desfiles con mantos bordados.
¿Qué se recuerda en Cartagena en las fiestas de Carthagineses y Romanos? | La lucha de la ciudad en la Antigüedad | La llegada a la Luna | El fin del curso | La vendimia | Se celebran en septiembre.
¿Qué instrumento tocan muchas cuadrillas de la huerta murciana? | La guitarra y los platillos | La gaita escocesa | El tambor japonés | El arpa | Acompañan los cantes y los aguinaldos.
¿Qué día se celebra el Día Escolar de la Paz? | El 30 de enero | El 1 de agosto | El 25 de diciembre | El 6 de enero | Recuerda a Gandhi, que luchó sin violencia.
Has prometido ayudar en la fiesta del cole y te apetece jugar. ¿Qué haces? | Cumplo y juego después | No voy | Digo que estoy enfermo | Mando a otro | Los demás cuentan contigo.
¿Para qué sirven las normas en una piscina pública? | Para que todos disfruten sin peligro | Para molestar | Para que no vaya nadie | Para decorar | Sin normas habría más accidentes.`);
export const SOCIALES8 = [['la línea del tiempo', LINEA4, 'linea4', MIN], ['de la piedra a los metales', PIEDRA4, 'piedra4', MIN], ['íberos, celtas y viajeros del mar', IBER4, 'iberos4', MIN], ['vivir en Hispania', ROMA4, 'roma4', MIN], ['huellas del pasado', HUELLA4, 'huellas4', MIN], ['igualdad entre personas', IGUAL4, 'igualdad4', MIN], ['la Tierra se calienta', CALIEN4, 'calentar4', MIN], ['gastar menos, cuidar más', SOSTE4, 'sostenible4', MIN], ['moverse con seguridad', TRAFI4, 'trafico4', MIN], ['tratarse bien en la red', ENRED4, 'enRed4', MIN], ['costumbres y convivencia', CONVI4, 'convivir4', MIN]];
const EGIP4 = banco(`
¿Junto a qué río vivían los antiguos egipcios? | El Nilo | El Ebro | El Amazonas | El Tíber | Sus crecidas dejaban la tierra lista para cultivar.
¿Para qué se construyeron las pirámides de Egipto? | Para ser tumbas de los faraones | Para ser mercados | Para mirar el mar | Para guardar coches | Las de Guiza tienen unos 4500 años.
¿Cómo se llama la escritura con dibujos de los egipcios? | Jeroglífica | Morse | Latina | Braille | Se pudo leer gracias a la piedra Rosetta.
¿Qué inventaron los griegos en Atenas para tomar decisiones? | La democracia | El fútbol | La monarquía | El dinero de papel | Votaban los ciudadanos, pero no las mujeres ni los esclavos.
¿Qué competición deportiva nació en la antigua Grecia? | Los Juegos Olímpicos | La liga de fútbol | El Tour de Francia | El ajedrez | Se celebraban en Olimpia cada cuatro años.
¿Quién era Zeus? | El dios principal de los griegos | Un faraón | Un rey íbero | Un emperador romano | Los romanos lo llamaban Júpiter.
¿Quién fue Cleopatra? | Una reina de Egipto | Una diosa íbera | Una pintora romana | Una atleta griega | Fue la última reina del antiguo Egipto.
¿Qué hacían los egipcios para conservar los cuerpos? | Los momificaban | Los congelaban | Los pintaban de azul | Los tiraban al río | Los envolvían en vendas de lino.
¿Qué pueblo de Mesopotamia escribió en tablillas de barro? | Los sumerios | Los romanos | Los celtas | Los vikingos | Es una de las primeras escrituras.`);
const ARTE4 = banco(`
¿Con qué pintaban en las cuevas de la Prehistoria? | Con tierras de colores, carbón y grasa | Con ceras | Con rotuladores | Con espráis | Usaban los dedos, palos y pelos de animales.
¿Qué se representa mucho en la pintura de las cuevas? | Animales y manos | Coches | Castillos | Barcos de vapor | Quizá para la caza o para sus ceremonias.
¿Qué es una venus de la Prehistoria? | Una figura pequeña de mujer | Un planeta pintado | Una espada | Una casa | Hay muchas en Europa.
¿Qué arte usa piedra, madera o barro para hacer figuras? | La escultura | La música | La pintura | La danza | Se puede ver desde todos los lados.
¿Cómo eran muchos templos griegos? | Con columnas de piedra | Redondos y de paja | Con cristales grandes | De hierro | Como el Partenón de Atenas.
¿Qué gran invento usaban los romanos en puentes y acueductos? | El arco | El ascensor | El ladrillo de plástico | El cristal | Reparte el peso y aguanta siglos.
¿Dónde se guardan las esculturas íberas de El Cigarralejo? | En un museo de Mula | En la Torre Eiffel | En el fondo del mar | En un colegio de Lugo | Es un pueblo de la Región de Murcia.
¿Para qué servía el arte en la Antigüedad? | Para honrar a los dioses y contar historias | Para nada | Solo para venderlo | Para jugar al escondite | También para mostrar el poder de los reyes.`);
const ARGAR4 = banco(`
¿En qué pueblo está La Bastida, una ciudad de hace unos 4000 años? | En Totana | En Yecla | En Águilas | En Jumilla | Es de la cultura de El Argar, de la Edad del Bronce.
¿Cómo se defendía La Bastida? | Con una gran muralla con torres | Con cañones | Con un foso de cocodrilos | No se defendía | Es de las más antiguas de Europa.
¿Dónde enterraban los argáricos a muchos de sus muertos? | Debajo de las casas | En pirámides | En el mar | En los árboles | A veces, dentro de grandes tinajas.
¿Cómo saben los arqueólogos que había personas más ricas? | Por los objetos de sus tumbas | Por sus fotos | Por sus cuentas del banco | Por las noticias | Algunas tenían joyas de plata.
En el teatro de Carthago Nova, ¿qué se veía? | Obras de teatro | Carreras de motos | Cine | Partidos | Cabían unas 7000 personas.
¿Cómo se descubrió el Teatro Romano de Cartagena, en 1988? | Al excavar en el centro para una obra | Con un submarino | En un sueño | Lo vio un avión | Estaba debajo de casas del barrio antiguo.
¿Qué barco muy antiguo se encontró en Mazarrón? | Uno fenicio, de hace unos 2600 años | Uno pirata | El Titanic | Uno vikingo | Se conservó bajo la arena.`);
export const SOCIALES8B = [['egipcios y griegos', EGIP4, 'egipto4', DES], ['arte de hace miles de años', ARTE4, 'arte4', DES], ['nuestra tierra en la Antigüedad', ARGAR4, 'argar4', EXT]];
