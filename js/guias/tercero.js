// Guías de los temas de 3.º añadidos en la v3.38 (js/temario/tercero.js). El formato se explica en js/guias/mates.js.
import { rnd, pick, mc, num, banco } from '../temario/util.js';

const ns = q => (String(q.prompt).match(/\d+/g) || []).map(Number);
const n = (prompt, c, falsas, why, pista, extra = {}) => num(prompt, c, falsas, why, { pista, ...extra });
const o = (prompt, c, falsas, why, pista, extra = {}) => mc(prompt, c, falsas, why, { pista, ...extra });
const g = (idea, p, pasos, r, pista, mas = {}) => ({ idea, ej: { p, pasos, r }, pista, quita: true, ...mas });

export const MATES_3 = {
  leer9999: {
    idea: 'Diez centenas hacen un millar: 1000. En el 3208 hay 3 millares, 2 centenas, 0 decenas y 8 unidades.',
    ej: { p: '¿Cómo se lee 4056?', pasos: ['4 millares: cuatro mil.', 'No hay centenas, así que no se dice nada de ellas.', '56: cincuenta y seis.'], r: 'Cuatro mil cincuenta y seis' },
    medio: { p: '¿Qué número es «dos mil trescientos siete»?', pasos: ['Dos mil: un 2 en los millares.', 'Trescientos: un 3 en las centenas. No hay decenas, así que es el…'], ok: '2307', no: ['2037', '237', '2370'] },
    pista: 'Separa el número: millares, centenas, decenas y unidades. Si falta una, ahí va un 0.',
    reto: () => { const a = rnd(1, 8), b = rnd(1, 9); return n(`¿Qué número es ${a} millares y ${b} decenas?`, a * 1000 + b * 10, [a * 100 + b * 10, a * 1000 + b, a * 1000 + b * 100], `${a * 1000} + ${b * 10} = ${a * 1000 + b * 10}.`, 'No hay centenas ni unidades: ahí van ceros.'); },
  },
  orden4: {
    idea: 'Para comparar números, mira primero los millares. Si son iguales, las centenas. Si también, las decenas.',
    ej: { p: '¿Cuál es mayor, 5320 o 5290?', pasos: ['Los dos tienen 5 millares.', 'Centenas: 3 es más que 2.'], r: '5320 es mayor' },
    medio: { p: '¿Cuál es mayor, 6048 o 6084?', pasos: ['Millares y centenas son iguales.', 'Decenas: 4 y 8. El mayor es el…'], ok: '6084', no: ['6048', 'Son iguales'] },
    pista: 'Compara cifra a cifra, empezando por la izquierda.',
    reto: () => { const a = rnd(2, 8); return n(`¿Cuál es el número más grande con estas cifras: ${a}, 0, 9 y 1?`, a > 1 ? 9000 + a * 100 + 10 : 9110, [9000 + a * 10 + 1, 1000 * a + 910, 9100 + a * 10], 'Las cifras más grandes van delante.', 'Pon la cifra más grande en los millares.', { escribir: false }); },
  },
  grupos3: {
    idea: 'Multiplicar es sumar varias veces el mismo número. 3 × 5 es 5 + 5 + 5.',
    ej: { p: '¿Qué multiplicación es?', fig: ['cuadricula', 5, 3], pasos: ['Hay 3 filas.', 'En cada fila hay 5.'], r: '3 × 5 = 15' },
    medio: { p: '7 + 7 + 7 + 7 = 4 × ___', pasos: ['Cuenta cuántas veces sale: 4.', 'El número que se repite es el…'], ok: '7', no: ['4', '28', '11'] },
    pista: '¿Cuántos grupos hay? ¿Cuántos hay en cada grupo?',
    reto: () => { const a = rnd(3, 9), b = rnd(3, 8); return n(`Sabes que ${b} × ${a} = ${a * b}. ¿Cuánto es ${b + 1} × ${a}?`, a * b + a, [a * b + 1, a * b + b, a * b], `Es un grupo más de ${a}: ${a * b} + ${a} = ${a * b + a}.`, 'Es un grupo más. ¿De cuántos es cada grupo?'); },
  },
  queCuenta3: {
    idea: 'Grupos iguales y quiero el total: multiplico. Tengo el total y lo reparto: divido. Junto: sumo. Quito o comparo: resto.',
    ej: { p: '6 bolsas con 4 naranjas. ¿Cuántas naranjas hay?', pasos: ['Son grupos iguales.', 'Quiero saber el total.'], r: '6 × 4 = 24' },
    medio: { p: '20 lápices en botes de 5. ¿Qué haces para saber cuántos botes?', pasos: ['Ya sé el total: 20.', 'Quiero saber cuántos grupos salen, así que…'], ok: 'Dividir', no: ['Multiplicar', 'Sumar', 'Restar'] },
    pista: '¿El resultado será más grande o más pequeño? ¿Hay grupos iguales?',
    reto: () => { const a = rnd(3, 8), b = rnd(3, 8); return o(`¿Qué problema se resuelve con ${a} × ${b}?`, `${a} mesas con ${b} sillas cada una`, [`${a} mesas y ${b} sillas en total`, `${a * b} sillas en ${a} mesas`, `${a} sillas, y se rompen ${Math.min(a, b) - 1}`], `Hay ${a} grupos de ${b}.`, 'Busca grupos iguales.'); },
  },
  inversas: {
    idea: 'Dividir deshace lo que hace multiplicar, y restar deshace lo que hace sumar.',
    ej: { p: '6 × ___ = 42', pasos: ['Piensa en la tabla del 6.', '6 × 7 = 42.'], r: 'Falta el 7' },
    medio: { p: 'Si 8 × 3 = 24, ¿cuánto es 24 ÷ 8?', pasos: ['La división deshace la multiplicación.', '24 repartido en 8 grupos da…'], ok: '3', no: ['8', '24', '16'] },
    pista: q => /×/.test(q.prompt) ? 'Di la tabla en voz alta hasta llegar al resultado.' : 'Haz la cuenta contraria.',
    reto: () => { const a = rnd(3, 9), b = rnd(3, 9); return n(`Pienso un número, lo divido entre ${a} y sale ${b}. ¿Qué número era?`, a * b, [a + b, a * b + a, a * b - b], `Se hace al revés: ${b} × ${a} = ${a * b}.`, 'Para deshacer una división, multiplica.'); },
  },
  division3: {
    idea: 'En 14 ÷ 4, el 14 es el dividendo y el 4, el divisor. Tocan 3, el cociente, y sobran 2, el resto.',
    ej: { p: '14 galletas entre 4 niños', pasos: ['4 × 3 = 12. Con 4 × 4 me paso.', 'De 12 a 14 van 2.'], r: 'Tocan 3 y sobran 2' },
    medio: { p: '17 ÷ 5: ¿cuántos sobran?', pasos: ['5 × 3 = 15.', 'De 15 a 17 van…'], ok: '2', no: ['3', '5', '1'] },
    pista: q => /Repartes/.test(q.prompt) ? `Busca en la tabla del ${ns(q)[1]} el número más cercano a ${ns(q)[0]}, sin pasarte.` : 'Dividendo: lo que reparto. Divisor: entre cuántos. Cociente: lo que toca. Resto: lo que sobra.',
    reto: () => { const b = rnd(3, 8), c = rnd(3, 8), r = rnd(1, b - 1); return n(`Divides un número entre ${b}. Tocan ${c} y sobran ${r}. ¿Qué número era?`, b * c + r, [b * c, b + c + r, b * c - r], `${b} × ${c} = ${b * c}. ${b * c} + ${r} = ${b * c + r}.`, 'Multiplica y después añade lo que sobra.'); },
  },
  mental3: {
    idea: 'De cabeza: al multiplicar por 10 añade un cero, y por 100, dos. Para sumar 99, suma 100 y quita 1.',
    ej: { p: '340 + 99', pasos: ['340 + 100 = 440.', '440 − 1 = 439.'], r: '439' },
    medio: { p: '6 × 40 = ?', pasos: ['6 × 4 = 24.', 'Como son decenas, añado un cero:…'], ok: '240', no: ['24', '2400', '64'] },
    pista: q => /×/.test(q.prompt) ? 'Multiplica sin los ceros y ponlos al final.' : 'Busca un número redondo que esté cerca: es más fácil sumar 10 o 100.',
    reto: () => { const a = rnd(12, 40), b = pick([5]); return n(`${a * 2} × ${b} = ?`, a * 10, [a * 5, a * 20, a * 10 + 5], `Por 5 es la mitad de por 10: ${a * 20} ÷ 2 = ${a * 10}.`, 'Multiplica por 10 y calcula la mitad.'); },
  },
  redondeo3: {
    idea: 'Redondear es buscar el número redondo más cercano. Sirve para saber más o menos cuánto da una cuenta.',
    ej: { p: 'La decena más cercana a 47', pasos: ['47 está entre 40 y 50.', 'A 50 le faltan 3; a 40, 7.'], r: '50' },
    medio: { p: 'La centena más cercana a 320', pasos: ['Está entre 300 y 400.', 'Está mucho más cerca de…'], ok: '300', no: ['400', '350', '320'] },
    pista: '¿Entre qué dos números redondos está? ¿De cuál está más cerca?',
    reto: () => { const a = rnd(2, 4), b = rnd(5, 7); return o(`Tienes 10 €. Quieres algo de ${a},90 € y algo de ${b},95 €. ¿Te llega?`, a + b + 2 <= 10 ? 'Sí' : 'No', ['Sí', 'No'], `Son casi ${a + 1} € y casi ${b + 1} €: unos ${a + b + 2} €.`, 'Redondea cada precio al euro más cercano.'); },
  },
  series3: {
    idea: 'En una serie, mira cuánto cambia de un número al siguiente. Siempre cambia lo mismo.',
    ej: { p: '50, 75, 100, ___', pasos: ['De 50 a 75 van 25.', 'De 75 a 100 también.'], r: '125' },
    medio: { p: '24, 20, 16, 12, ___', pasos: ['Baja de 4 en 4.', '12 menos 4 son…'], ok: '8', no: ['16', '10', '11'] },
    pista: 'Resta dos números seguidos. ¿Sube o baja?',
    reto: () => { const a = rnd(2, 6); return n(`${a}, ${a * 2}, ${a * 4}, ${a * 8}, ___`, a * 16, [a * 10, a * 12, a * 9], `Cada número es el doble del anterior: ${a * 8} × 2 = ${a * 16}.`, 'Aquí no se suma siempre lo mismo. Prueba a multiplicar.'); },
  },
  fraccion3: {
    idea: 'En una fracción, abajo están las partes en que se divide y arriba, las que cojo. Con el mismo número abajo, es mayor la que tiene más arriba.',
    ej: { p: '¿Qué es más, 2/6 o 5/6?', pasos: ['Las partes son iguales: sextos.', '5 partes son más que 2.'], r: '5/6' },
    medio: { p: 'Un bizcocho tiene 8 trozos y te comes 3. ¿Qué parte queda?', fig: ['fraccion', 3, 8], pasos: ['8 trozos menos 3 son 5.', 'Quedan 5 de 8:…'], ok: '5/8', no: ['3/8', '8/5', '5/3'] },
    pista: q => /queda/.test(q.prompt) ? 'Cuenta los trozos que no te has comido. Abajo va el total.' : 'Abajo, en cuántas partes se divide. Arriba, cuántas cojo.',
    reto: () => { const b = rnd(2, 5); return o('¿Qué trozo es más grande?', `1/${b}`, [`1/${b + 2}`, `1/${b + 4}`], `Si reparto entre menos, cada trozo es más grande: 1/${b}.`, '¿Prefieres una pizza entre 2 o entre 8?'); },
  },
  poligonos: {
    idea: 'Un polígono es una figura cerrada de lados rectos. Se llama según sus lados: 3, triángulo; 5, pentágono; 6, hexágono.',
    ej: { p: '¿Cómo se llama?', fig: ['forma', 'pentágono'], pasos: ['Cuento los lados: 1, 2, 3, 4, 5.', '«Penta» quiere decir cinco.'], r: 'Pentágono' },
    medio: { p: '¿Cuántos vértices tiene un hexágono?', fig: ['forma', 'hexágono'], pasos: ['Tiene 6 lados.', 'Hay tantos vértices como lados:…'], ok: '6', no: ['5', '8', '4'] },
    pista: 'Sigue el borde con el dedo y cuenta los lados rectos.',
    reto: banco(`
¿En qué se parecen un cuadrado y un rombo? | Tienen cuatro lados iguales | Tienen cinco lados | Son redondos | No se parecen | En el rombo las esquinas no tienen que ser rectas.
¿Cuántos triángulos salen al cortar un hexágono desde el centro a cada vértice? | 6 | 3 | 5 | 12 | Sale uno por cada lado.
Un polígono tiene 8 lados. ¿Cuántos vértices tiene? | 8 | 4 | 16 | 7 | Siempre hay tantos como lados.`),
  },
  litros: {
    idea: 'Kilo quiere decir mil: 1 kilómetro son 1000 metros y 1 kilo, 1000 gramos. Un litro son 1000 mililitros.',
    ej: { p: '¿Cuántos gramos son 3 kilos?', pasos: ['1 kilo son 1000 gramos.', '3 × 1000 = 3000.'], r: '3000 gramos' },
    medio: { p: '¿Cuántos milímetros son 4 centímetros?', pasos: ['En 1 centímetro hay 10 milímetros.', '4 veces 10 son…'], ok: '40', no: ['400', '14', '4'] },
    pista: q => /Cuántos/.test(q.prompt) ? 'Primero piensa cuántos hay en 1. Después multiplica.' : 'Imagina la cosa y compárala con algo que conozcas.',
    reto: () => { const a = rnd(1, 4), b = rnd(1, 9) * 100; return n(`¿Cuántos gramos son ${a} ${a === 1 ? 'kilo' : 'kilos'} y ${b} gramos?`, a * 1000 + b, [a * 100 + b, a + b, a * 1000 - b], `${a * 1000} + ${b} = ${a * 1000 + b}.`, 'Pasa primero los kilos a gramos.'); },
  },
  compras3: {
    idea: 'En los precios, delante de la coma van los euros y detrás, los céntimos. 100 céntimos son 1 euro.',
    ej: { p: 'Cuesta 3,50 € y pago con 5 €', pasos: ['De 3,50 € a 4 € van 50 céntimos.', 'De 4 € a 5 € va 1 euro.'], r: 'Me devuelven 1,50 €' },
    medio: { p: '1,20 € y 2,30 €. ¿Cuánto es?', pasos: ['Euros: 1 y 2 son 3.', 'Céntimos: 20 y 30 son 50. En total…'], ok: '3,50 €', no: ['3,05 €', '4,50 €', '1,10 €'] },
    pista: q => /devuelven/.test(q.prompt) ? 'Cuenta desde el precio hasta lo que pagas.' : /céntimos son/.test(q.prompt) ? '1 euro son 100 céntimos.' : 'Suma primero los céntimos. Si llegas a 100, es un euro más.',
    reto: () => { const a = rnd(2, 6), b = rnd(3, 5); return n(`Un helado cuesta ${a} €. Compras ${b} y pagas con 50 €. ¿Cuántos euros te devuelven?`, 50 - a * b, [a * b, 50 - a, 50 - a - b], `${b} × ${a} = ${a * b}. 50 − ${a * b} = ${50 - a * b}.`, 'Calcula primero lo que cuestan todos.'); },
  },
  duracion: {
    idea: 'Una hora tiene 60 minutos, no 100. Para saber lo que dura algo, salta primero hasta la hora en punto.',
    ej: { p: 'De las 10:45 a las 11:15', pasos: ['De 10:45 a 11:00 van 15 minutos.', 'De 11:00 a 11:15, otros 15.'], r: '30 minutos' },
    medio: { p: 'Empieza a las 9:50 y dura 20 minutos. ¿Cuándo acaba?', pasos: ['Hasta las 10:00 van 10 minutos.', 'Quedan otros 10: acaba a las…'], ok: '10:10', no: ['9:70', '10:20', '10:00'] },
    pista: q => /:/.test(q.prompt) ? 'Llega primero a la hora en punto y sigue desde ahí.' : 'Piensa en el reloj y en el calendario.',
    reto: () => { const h = rnd(2, 5); return n(`¿Cuántos minutos son ${h} horas y media?`, h * 60 + 30, [h * 60 + 50, h * 100 + 50, h * 60], `${h} × 60 = ${h * 60}. Y media hora más: ${h * 60 + 30}.`, 'Pasa las horas a minutos. Media hora son 30.'); },
  },
  moda3: {
    idea: 'La moda es el dato que más se repite. En un gráfico de barras, es la barra más alta.',
    ej: { p: '¿Cuál es la moda?', fig: ['barras', 'Pera', 4, 'Uva', 7, 'Kiwi', 2], pasos: ['Busco la barra más alta.', 'Es la de Uva: 7.'], r: 'Uva' },
    medio: { p: '¿Cuántos más hay en Judo que en Tenis?', fig: ['barras', 'Judo', 8, 'Tenis', 5], pasos: ['Judo tiene 8 y Tenis, 5.', 'Resto: 8 − 5 son…'], ok: '3', no: ['13', '8', '5'] },
    pista: 'Lee el número de encima de cada barra. «Cuántos más» es restar; «en total», sumar.',
    reto: () => { const a = rnd(3, 6), b = rnd(1, 2); return o(`Estos son los hermanos de unos niños: ${b}, ${b}, ${a}, ${b}, 0. ¿Cuál es la moda?`, String(b), [String(a), '0', String(a + 3)], `El ${b} sale 3 veces.`, 'Cuenta cuántas veces sale cada número.'); },
  },
  azar3: {
    idea: 'Algo es seguro si pasa siempre, imposible si no pasa nunca y posible si puede pasar o no. Si hay más, es más fácil que salga.',
    ej: { p: '8 bolas rojas y 1 azul. ¿Qué es más fácil sacar?', pasos: ['Hay muchas más rojas.', 'La azul también puede salir, pero es más difícil.'], r: 'Una roja' },
    medio: { p: 'Tiras un dado. ¿Cómo es que salga un 9?', pasos: ['Un dado tiene del 1 al 6.', 'El 9 no está, así que es…'], ok: 'Imposible', no: ['Seguro', 'Posible'] },
    pista: '¿Pasa siempre, no pasa nunca o a veces? Cuenta cuántas hay de cada.',
    reto: () => { const a = rnd(2, 5); return n(`Una bolsa tiene ${a + 3} bolas rojas y ${a} azules. ¿Cuántas azules añades para que sea igual de fácil?`, 3, [a, a + 3, 4], `Tiene que haber las mismas: ${a} + 3 = ${a + 3}.`, '¿Cuándo es igual de fácil? Cuando hay las mismas.'); },
  },
  igual3: {
    idea: 'El signo = dice que a los dos lados hay lo mismo. Un dibujo puede ocupar el sitio de un número que no sé.',
    ej: { p: '4 × 3 = 10 + ___', pasos: ['En un lado hay 12.', 'De 10 a 12 van 2.'], r: 'Falta el 2' },
    medio: { p: '★ + ★ = 16. ¿Cuánto vale ★?', pasos: ['Son dos números iguales que suman 16.', 'La mitad de 16 es…'], ok: '8', no: ['16', '14', '4'] },
    pista: 'Calcula primero el lado que puedes hacer entero.',
    reto: () => { const a = rnd(3, 8), b = rnd(2, 5); return n(`★ = ${a}. ● = ★ + ${b}. ¿Cuánto es ★ + ●?`, 2 * a + b, [a + b, 2 * a, 2 * a + 2 * b], `● = ${a} + ${b} = ${a + b}. Y ${a} + ${a + b} = ${2 * a + b}.`, 'Cambia cada dibujo por su número.'); },
  },
  mover3: {
    idea: 'Para seguir un camino, cuenta desde la casilla de al lado. Para volver, haz los pasos contrarios.',
    ej: { p: 'Avanza 2 a la derecha y 1 hacia abajo', fig: ['rejilla', 5, 12, 3, 19], pasos: ['2 a la derecha: tercera columna.', '1 hacia abajo: llego a Casa.'], r: 'Casa' },
    medio: { p: 'Has ido 3 a la derecha. ¿Cómo vuelves?', pasos: ['Lo contrario de derecha es izquierda.', 'Los mismos pasos:…'], ok: '3 a la izquierda', no: ['3 a la derecha', '3 hacia arriba'] },
    pista: 'Pon el dedo en el robot y muévelo casilla a casilla.',
    reto: () => { const a = rnd(3, 6), b = rnd(1, 2); return o(`Das ${a} pasos a la derecha y ${b} a la izquierda. ¿Dónde estás?`, `${a - b} pasos a la derecha`, [`${a + b} pasos a la derecha`, `${a - b} pasos a la izquierda`, 'Donde empecé'], `${a} − ${b} = ${a - b}, a la derecha.`, 'Izquierda deshace lo de la derecha.'); },
  },
  ejes: {
    idea: 'Simetría: al doblar por el eje, los dos lados coinciden. Traslación: la figura se mueve sin girar ni cambiar.',
    ej: { p: '¿Es simétrica una cara vista de frente?', pasos: ['Imagina una línea por la nariz.', 'A cada lado hay un ojo y una oreja.'], r: 'Sí, casi del todo' },
    medio: { p: '¿Cuántos ejes de simetría tiene la letra A?', pasos: ['De arriba abajo, coincide.', 'De lado a lado, no. Tiene…'], ok: '1', no: ['2', '0', '4'] },
    pista: 'Imagina que doblas la figura. ¿Coinciden los dos lados?', quita: true,
    reto: banco(`
¿Qué número tiene dos ejes de simetría? | 0 | 7 | 4 | 2 | De arriba abajo y de lado a lado.
Escribes OSO y lo pones delante de un espejo. ¿Qué letra se ve al revés? | La S | La O | Ninguna | La O es simétrica y la S no.
¿Cuántos ejes de simetría tiene un círculo? | Muchísimos | 1 | 2 | 4 | Cualquier línea que pase por el centro vale.`),
  },
  bucles3: {
    idea: '«Repite» evita escribir lo mismo muchas veces. «Si…» hace algo solo cuando se cumple.',
    ej: { p: 'Repite 3 veces: avanza 2', pasos: ['2, otra vez 2 y otra vez 2.', '3 × 2 = 6.'], r: '6 pasos' },
    medio: { p: 'Una máquina multiplica por 2 y suma 1. Metes un 5. ¿Qué sale?', pasos: ['5 × 2 = 10.', '10 y 1 más son…'], ok: '11', no: ['10', '12', '8'] },
    pista: 'Haz las órdenes de una en una y apunta lo que va saliendo.',
    reto: () => { const a = rnd(3, 8); return n(`Una máquina multiplica por 2 y suma 3. Ha salido ${a * 2 + 3}. ¿Qué número metí?`, a, [a + 3, a * 2, a + 1], `${a * 2 + 3} − 3 = ${a * 2}. ${a * 2} ÷ 2 = ${a}.`, 'Ve hacia atrás: primero quita 3.'); },
  },
  parteDe: {
    idea: 'La mitad es dividir entre 2; un tercio, entre 3; un cuarto, entre 4.',
    ej: { p: 'Un tercio de 12', pasos: ['Reparto 12 en 3 partes iguales.', '12 ÷ 3 = 4.'], r: '4' },
    medio: { p: '¿Cuánto es un cuarto de 20?', pasos: ['Un cuarto: divido entre 4.', '20 entre 4 son…'], ok: '5', no: ['4', '10', '16'] },
    pista: '¿En cuántas partes iguales hay que repartir?',
    reto: () => { const c = rnd(2, 8); return n(`¿Cuánto son tres cuartos de ${c * 4}?`, c * 3, [c, c * 4 - 3, c * 2], `Un cuarto son ${c}. Tres cuartos: ${c} × 3 = ${c * 3}.`, 'Calcula primero un cuarto.'); },
  },
  doble3: {
    idea: 'Algunos problemas necesitan dos cuentas. Pregúntate: ¿qué tengo que saber antes?',
    ej: { p: 'Compro 3 cajas de 6 huevos y se rompen 2', pasos: ['Primero, cuántos compro: 3 × 6 = 18.', 'Después, los que quedan: 18 − 2 = 16.'], r: '16 huevos' },
    medio: { p: 'Tengo 20 €. Compro 2 libros de 7 €. ¿Cuánto me queda?', pasos: ['Los libros cuestan 2 × 7 = 14.', '20 menos 14 son…'], ok: '6', no: ['14', '13', '34'] },
    pista: '¿Qué cuenta puedes hacer primero con los datos que tienes?',
    reto: () => { const a = rnd(3, 6), b = rnd(3, 6), c = rnd(2, 4), d = rnd(2, 5); return n(`Hay ${a} bolsas de ${b} limones y ${c} bolsas de ${d} naranjas. ¿Cuántas frutas hay?`, a * b + c * d, [a * b, (a + c) * (b + d), a + b + c + d], `${a} × ${b} = ${a * b} y ${c} × ${d} = ${c * d}. ${a * b} + ${c * d} = ${a * b + c * d}.`, 'Calcula primero los limones y después las naranjas.'); },
  },
};

export const LENGUA_3 = {
  ideaPrincipal: g('La idea principal es lo más importante que dice el texto. Los detalles la explican. A veces hay que leer lo que no se dice, con pistas.', '«Las hormigas trabajan juntas: unas buscan comida, otras cuidan los huevos.»', ['Pregunta: ¿de qué habla todo el texto?', 'Todas las frases explican cómo se ayudan.'], 'Las hormigas trabajan en equipo', 'Pregúntate: si solo pudiera contar una cosa del texto, ¿cuál sería?'),
  escuchar3: g('Escucha hasta el final, sin contestar antes. Fíjate en quién, qué, cuándo y dónde.', '«La excursión es el lunes, no el martes.» ¿Cuándo es?', ['Se nombran dos días.', 'El martes lleva un «no» delante.'], 'El lunes', 'Óyelo otra vez. Fíjate solo en lo que te preguntan.', { quita: false }),
  diccionario: g('En el diccionario las palabras van en orden alfabético. Los nombres están en singular y los verbos, acabados en -ar, -er o -ir.', '¿Cómo busco «cantaban»?', ['Es un verbo: algo que se hace.', 'Lo acabo en -ar.'], 'Busco «cantar»', 'Si empiezan igual, mira la letra siguiente. Y piensa cómo es la palabra sin cambiar.'),
  comas: g('El punto cierra una idea. La coma separa las cosas de una lista. Los dos puntos avisan de que viene algo.', '«Llevo agua pan y queso»', ['Es una lista de tres cosas.', 'Coma entre las dos primeras, y antes de «y», nada.'], 'Llevo agua, pan y queso', 'Lee la frase en voz alta. ¿Dónde paras un poco?'),
  concordar: g('El nombre, el artículo y el adjetivo van de acuerdo: los tres en masculino o femenino, y en singular o plural. El verbo va de acuerdo con quien lo hace.', '«Las puertas cerrad__»', ['«Puertas» es femenino.', 'Y es plural.'], 'Las puertas cerradas', 'Mira si es uno o varios, y si es masculino o femenino. ¿Suena bien todo junto?'),
  describir3: g('Describir es decir cómo es algo para que otro se lo imagine. Primero lo general y después los detalles.', 'Describe un limón', ['General: es una fruta.', 'Detalles: amarillo, ácido, con la piel gruesa.'], 'Es una fruta amarilla y ácida', 'Imagina que se lo cuentas a alguien que no lo ve.'),
  gue3: g('En «gue» y «gui» la u no suena: guitarra. Si suena, lleva dos puntitos, la diéresis: pingüino.', 'ci__eña', ['Di «cigüeña» en voz alta.', 'Se oye la u.'], 'cigüeña', 'Di la palabra despacio. ¿Oyes la u? Con a detrás, nunca lleva puntitos.', { quita: false }),
  finalDZ: g('Para saber si una palabra acaba en d o en z, di el plural. Si oyes «des», es d. Si oyes «ces», es z.', 'pare_', ['Plural: paredes.', 'Oigo «des».'], 'pared', 'Di la palabra como si hubiera dos o más. ¿Qué oyes al final?', { quita: false }),
  partir: g('Al final de la línea, una palabra se parte por sílabas y se pone un guion. Las parejas ch, ll y rr nunca se separan.', 'Partir «caballo»', ['Sílabas: ca - ba - llo.', 'La ll va junta.'], 'caba-llo', 'Da una palmada por cada sílaba.'),
  narracion3: g('Un cuento tiene tres partes: el principio presenta, en el nudo pasa algo y en el final se arregla.', '«Entonces el lobo sopló y sopló…»', ['Hay un problema.', 'Aún no se ha arreglado.'], 'Es el nudo', '¿Presenta a alguien, aparece un problema o ya se ha resuelto?'),
  conectores3: g('Hay palabras que unen ideas: «porque» dice la causa; «así que», la consecuencia; «pero», lo contrario; «además», algo más.', '«Tengo frío, ___ me pongo el abrigo»', ['Primero pasa una cosa: tengo frío.', 'Por eso hago la otra.'], 'así que', 'Prueba cada palabra en la frase y léela entera. ¿Tiene sentido?'),
  textos3: g('Cada texto sirve para algo: la noticia informa, las instrucciones enseñan a hacer, la carta comunica y el anuncio quiere vender.', '«1. Dobla la hoja. 2. Corta por la línea.»', ['Tiene pasos con números.', 'Dice qué hay que hacer.'], 'Son instrucciones', '¿Para qué lo ha escrito alguien?'),
  poemas3: g('Un poema se escribe en versos, que son sus líneas. Si acaban con los mismos sonidos, riman. En el teatro, los personajes hablan.', '«Sale el sol / por mi balcón»', ['Hay dos líneas: dos versos.', '«Balcón» acaba en -ón.'], 'Rima con «ratón»', 'Vuelve al texto y léelo en voz alta. Fíjate en cómo acaban las líneas.'),
  intencion3: g('Al hablar queremos conseguir algo: contar, preguntar, pedir, mandar, desear o dudar.', '«Pásame el pan.»', ['No pregunta ni cuenta nada.', 'Quiere que otro haga algo.'], 'Es una orden', '¿Qué quiere conseguir quien lo dice?'),
  repetir3: g('Para no repetir una palabra, usa otra que quiera decir lo mismo o una pequeña, como lo, la, ellos.', '«Cogí la pelota y tiré la pelota»', ['«Pelota» sale dos veces.', 'La cambio por «la».'], 'Cogí la pelota y la tiré', '¿A quién o a qué se refiere? ¿Es uno o varios, masculino o femenino?'),
  buscar3: g('Para buscar bien: piensa la pregunta, usa las palabras importantes, compara dos sitios y di de dónde lo has sacado.', '¿Cuánto vive un elefante?', ['Palabras importantes: elefante, años, vive.', 'Lo miro en una enciclopedia o en la web de un zoo.'], 'Unos 60 años', 'Piensa qué sitio sabe de verdad del tema.'),
  hablar3: g('Para entenderse: escucho, espero mi turno, digo lo que siento sin atacar y propongo una solución.', 'Los dos queréis elegir la película', ['Cada uno dice cuál quiere y por qué.', 'Buscáis algo que os valga a los dos.'], 'Hoy una y mañana otra', '¿Qué frase te gustaría que te dijeran a ti?'),
  refranes3: g('Las frases hechas no quieren decir lo que dicen sus palabras. Los refranes son consejos antiguos.', '«Llover a cántaros»', ['Un cántaro es una jarra muy grande.', 'No caen cántaros del cielo.'], 'Llover muchísimo', 'No lo tomes al pie de la letra. ¿Cuándo lo dice la gente?'),
  lenguas3: g('En España se hablan varias lenguas: castellano, catalán, gallego, euskera y más. Y el español cambia un poco en cada sitio.', '«Bon dia»', ['No es castellano, pero se parece.', 'Se dice en Cataluña y en Baleares.'], '«Buenos días» en catalán', 'Piensa en qué parte de España o del mundo se dice.'),
  resumir3: g('Resumir es contar lo importante con pocas palabras. Se quitan los detalles y no se inventa nada.', '«Eva, que llevaba un vestido azul, perdió el tren y llegó tarde.»', ['Lo importante: perdió el tren y llegó tarde.', 'El vestido es un detalle.'], 'Eva perdió el tren y llegó tarde', 'Descarta lo que es falso, lo que es solo un detalle y lo que es demasiado largo.'),
  metaforas3: g('Una comparación dice que algo es «como» otra cosa. Una metáfora dice que «es» otra cosa, porque se le parece.', '«El sol es una moneda de oro»', ['No es una moneda de verdad.', 'Se parecen: son redondos y dorados.'], 'Es una metáfora', '¿En qué se parecen las dos cosas?'),
};

export const NATURA_3 = {
  nutricion3: g('Al comer, el cuerpo toma energía y lo que necesita para crecer. Al respirar toma oxígeno. La sangre lo reparte todo.', '¿Por dónde pasa un trozo de pan?', ['Boca y estómago.', 'Después, el intestino, que toma lo útil.'], 'Boca, estómago e intestino', 'Piensa en el camino de la comida y del aire por tu cuerpo.'),
  vertebrados3: g('Hay cinco grupos de vertebrados: mamíferos, aves, reptiles, anfibios y peces. Mira la piel, cómo respiran y cómo nacen.', '¿Qué es una salamandra?', ['Tiene la piel húmeda y sin escamas.', 'Nace en el agua.'], 'Un anfibio', '¿Tiene pelo, plumas, escamas o la piel húmeda?'),
  invertebrados3: g('Los invertebrados no tienen huesos. Hay insectos, arácnidos, moluscos, crustáceos, gusanos y medusas.', '¿Qué es una mariquita?', ['Tiene seis patas.', 'Tiene antenas y alas.'], 'Un insecto', 'Cuenta las patas. ¿Tiene concha o caparazón?'),
  plantas3: g('Las plantas fabrican su alimento con luz, agua y aire: es la fotosíntesis. La flor se convierte en fruto y dentro están las semillas.', '¿Qué pasa si tapas todas las hojas?', ['Sin luz no fabrican alimento.', 'La planta se debilita.'], 'No puede hacer la fotosíntesis', 'Piensa para qué sirve cada parte: raíz, tallo, hojas, flor y fruto.'),
  cientifico3: g('Primero, una pregunta. Después, lo que creo que pasará. Lo pruebo, lo mido, lo apunto y saco una conclusión.', '¿Se seca antes la ropa al sol?', ['Pongo dos calcetines iguales: uno al sol y otro a la sombra.', 'Miro cuál se seca antes.'], 'Comparo y apunto', '¿Qué te ayuda a estar seguro, y no solo a creerlo?'),
  emociones3: g('Ponle nombre a lo que sientes: ayuda a calmarse. Ninguna emoción es mala; lo importante es qué haces con ella.', 'Tu hermano recibe un regalo y tú no', ['Te molesta y también lo quieres.', 'Eso tiene un nombre.'], 'Es envidia', 'Recuerda una vez que te pasó algo parecido.'),
  fuerzas3: g('Una fuerza puede mover, frenar o deformar. Unas necesitan tocar, como empujar. Otras no, como un imán o la gravedad.', 'Estiras una goma', ['La tocas con las manos.', 'Cambia de forma.'], 'Es una fuerza de contacto', '¿Se tocan las dos cosas? ¿Qué cambia?'),
  materia3: g('Los sólidos tienen forma propia. Los líquidos toman la forma del vaso. Los gases ocupan todo el sitio que hay.', '¿Qué es la miel?', ['Se puede verter.', 'Toma la forma del bote.'], 'Un líquido espeso', '¿Tiene forma propia? ¿Se puede verter? ¿Se escapa?'),
  cambios3: g('Un cambio es reversible si se puede volver atrás, como derretir. Es irreversible si aparece algo nuevo, como al quemar.', 'Tuestas una rebanada de pan', ['Cambia de color y de sabor.', 'No vuelve a ser pan blando.'], 'Es irreversible', '¿Puedes volver a tener lo mismo que al principio?'),
  energia3: g('La energía hace que las cosas se muevan, brillen, suenen o se calienten. La del Sol, el viento y el agua no se acaba.', '¿Qué energía usa un molino de viento?', ['Sus aspas giran.', 'Las empuja el aire.'], 'La del viento, que es renovable', '¿De dónde viene la energía? ¿En qué se convierte?'),
  cadenas3: g('En un ecosistema todos dependen de todos. La planta fabrica su alimento, un animal se la come y otro se come a ese animal.', 'Trigo, ratón, búho', ['El ratón come trigo.', 'El búho come ratones.'], 'Es una cadena alimentaria', '¿Quién come a quién? Empieza por la planta.'),
  programar3: g('Un programa es una lista de órdenes. Con «repite» no las escribes muchas veces, y con «si» el robot decide.', 'Que el gato dé 4 saltos', ['Sin repetir: salta, salta, salta, salta.', 'Mejor: repite 4 veces, salta.'], 'Uso «repite»', '¿Mete información, la muestra, repite o decide?'),
  disenar3: g('Para construir algo: lo pienso, lo dibujo, hago una prueba, miro qué falla y lo mejoro.', 'Un barco de corcho que se vuelca', ['Pruebo en el agua y miro.', 'Le pongo peso abajo y vuelvo a probar.'], 'Pruebo y mejoro', '¿En qué paso estás: pensar, probar o mejorar?'),
  termometro3: g('El calor pasa de lo caliente a lo frío. Los metales lo dejan pasar muy bien; la lana, la madera y el corcho, no.', '¿Por qué hay ollas con mango de madera?', ['El metal se calienta entero.', 'La madera no deja pasar el calor.'], 'Para no quemarse', '¿Deja pasar el calor o lo frena?'),
  sabias3: g('Muchos inventos y descubrimientos nos han cambiado la vida. Los hicieron mujeres y hombres curiosos y constantes.', '¿Quién hizo volar la primera avioneta con motor?', ['Eran dos hermanos.', 'Lo probaron muchas veces, en 1903.'], 'Los hermanos Wright', 'Piensa en lo que has oído o leído de esa persona. Si no lo sabes, descarta lo que no encaja.'),
};

export const SOCIALES_3 = {
  globo3: g('El globo terráqueo es la Tierra en pequeño. El ecuador la divide en dos hemisferios, y arriba y abajo están los polos.', '¿En qué hemisferio está España?', ['Está por encima del ecuador.', 'Arriba está el norte.'], 'En el hemisferio norte', 'Imagina una bola con una línea por el centro.'),
  solar3: g('La Tierra gira sobre sí misma en un día y da la vuelta al Sol en un año. La Luna gira alrededor de la Tierra.', '¿Cuántos giros da la Tierra sobre sí misma en una semana?', ['Uno cada día.', 'Una semana tiene 7 días.'], '7 giros', 'Imagina una peonza que gira y a la vez da vueltas alrededor de una lámpara.'),
  relieve3: g('El relieve es la forma del terreno. Dentro hay montañas, valles, llanuras y mesetas; en la costa, playas, acantilados, cabos y golfos.', 'Tierra que entra en el mar', ['Está en la costa.', 'La tierra avanza hacia el agua.'], 'Es un cabo', '¿Es alto o bajo, llano o inclinado, de dentro o de la costa?'),
  rocas3: g('Las rocas forman la Tierra. Unas nacen en los volcanes, otras de arena y barro apretados. Se usan para construir y esculpir.', '¿De qué son muchos adoquines de la calle?', ['Tiene que ser una roca muy dura.', 'Tiene puntitos de colores.'], 'De granito', '¿Es dura, blanda, ligera? ¿Para qué se usa?'),
  aguas3: g('Casi toda el agua es salada. La dulce está en el hielo, bajo la tierra, en los ríos y en los lagos. Por eso hay que cuidarla.', '¿De dónde sale el agua del grifo?', ['De un río, un embalse o un pozo.', 'Antes se limpia.'], 'De una planta que la limpia', '¿Es agua dulce o salada? ¿Quién la limpia o la guarda?'),
  catastrofes3: g('A veces la naturaleza es peligrosa: terremotos, inundaciones, incendios. Saber qué hacer nos protege. El teléfono es el 112.', 'Llueve muchísimo y estás junto a una rambla', ['Puede bajar agua de golpe.', 'Hay que alejarse y subir.'], 'Me voy a un sitio alto', '¿Qué es más seguro? Haz caso a los adultos y a los avisos.'),
  productos3: g('Una materia prima se saca de la naturaleza. En la fábrica se convierte en un producto, y la tienda lo vende.', 'De la uva al zumo', ['La uva es la materia prima.', 'La fábrica la exprime y la envasa.'], 'El zumo es el producto', '¿Sale tal cual de la naturaleza o alguien lo ha hecho?'),
  poblacion3: g('La población son las personas que viven en un sitio. Crece si nacen o llegan más personas de las que mueren o se van.', 'A un pueblo llegan 5 familias', ['Hay más personas que antes.', 'Quizá abran otra clase.'], 'La población crece', '¿Llegan o se van? ¿Por qué lo hace la gente?'),
  vial3: g('Triángulo: peligro. Círculo rojo: prohibido. Círculo azul: obligación. Cuadrado azul: información.', 'Triángulo con un ciervo', ['El triángulo avisa de un peligro.', 'Puede cruzar un animal.'], 'Hay que ir despacio', 'Mira la forma y el color. ¿Qué es más seguro?'),
  derechos3: g('Todas las personas tienen los mismos derechos, y también deberes. En democracia se decide votando y respetando a todos.', 'Tienes derecho a jugar', ['Los demás también.', 'El deber: dejar jugar y cuidar el sitio.'], 'Derecho y deber van juntos', '¿Es justo para todas las personas?'),
  siglos3: g('Una década son 10 años y un siglo, 100. Para saber del pasado usamos fuentes: objetos, escritos, fotos y lo que cuentan los mayores.', '¿Cuántos años son dos siglos?', ['Un siglo son 100.', '100 + 100 = 200.'], '200 años', '¿Pasó hace mucho o poco? ¿Cuántos años son?'),
  internet3: g('En internet no doy mis datos, no hablo con desconocidos, trato bien a los demás y cuento a un adulto lo que me preocupa.', 'Un juego te pide tu teléfono', ['Es un dato privado.', 'No sé quién lo va a ver.'], 'No lo doy y pregunto en casa', '¿Qué te diría un adulto de confianza?'),
  consumo3: g('Antes de comprar, pregunta: ¿lo necesito? Reducir es lo primero, después reutilizar y al final reciclar.', 'Tu mochila tiene un agujero', ['¿Hace falta otra nueva?', 'Se puede coser.'], 'La arreglo', '¿Qué gasta menos y ensucia menos?'),
  clima3: g('El tiempo es lo que pasa hoy. El clima es cómo suele ser durante muchos años. Los humos están calentando la Tierra.', '«En verano aquí llueve poco»', ['No habla de un día.', 'Habla de lo que pasa casi todos los años.'], 'Habla del clima', '¿Habla de un día o de siempre? ¿Qué echa humo y qué no?'),
  espana3: g('España se divide en 17 comunidades autónomas y dos ciudades autónomas, Ceuta y Melilla. Está en la Unión Europea.', '¿Dónde está Cartagena?', ['En la Región de Murcia.', 'Que está en España, y España, en Europa.'], 'En la Región de Murcia, España', 'Imagina el mapa de España. ¿Qué tiene al lado?'),
  prehistoria3: g('La Prehistoria va desde los primeros seres humanos hasta la escritura. Primero cazaban y se movían; después cultivaron y se quedaron.', '¿Por qué hicieron poblados?', ['Aprendieron a cultivar.', 'Los campos no se pueden mover.'], 'Para cuidar los cultivos', 'Piensa qué tenían y qué no tenían aún.'),
};
