// Guías de los temas de 2.º añadidos en la v3.35 (js/temario/segundo.js). El formato se explica en js/guias/mates.js.
import { rnd, pick, mc, num, banco } from '../temario/util.js';

const ns = q => (String(q.prompt).match(/\d+/g) || []).map(Number);
const n = (prompt, c, falsas, why, pista, extra = {}) => num(prompt, c, falsas, why, { pista, ...extra });
const o = (prompt, c, falsas, why, pista, extra = {}) => mc(prompt, c, falsas, why, { pista, ...extra });
const g = (idea, p, pasos, r, pista, mas = {}) => ({ idea, ej: { p, pasos, r }, pista, quita: true, ...mas });

export const MATES_2 = {
  mental: {
    idea: 'Para calcular de cabeza, piensa en decenas. Sumar 10 solo cambia las decenas. Sumar 9 es sumar 10 y quitar 1.',
    ej: { p: '34 + 9', pasos: ['Suma 10: 34 + 10 = 44.', 'Quita 1: 44 − 1 = 43.'], r: '34 + 9 = 43' },
    medio: { p: '30 + 40 = ?', pasos: ['30 son 3 decenas y 40 son 4 decenas.', '3 decenas y 4 decenas son 7 decenas, o sea…'], ok: '70', no: ['7', '60', '80'] },
    pista: q => { const [a, b] = ns(q); return /falta/.test(q.prompt) ? `Cuenta de diez en diez desde ${a} hasta 100.` : b === 9 ? `Suma primero 10 a ${a}. Después quita 1.` : b === 10 ? 'Las unidades se quedan igual. Solo cambia la cifra de las decenas.' : `Piensa solo en decenas: ${a / 10} y ${b / 10}. Al final, pon el cero.`; },
    facil: () => { const a = rnd(1, 5), b = rnd(1, 4); return n(`${a * 10} + ${b * 10} = ?`, (a + b) * 10, [a + b, (a + b) * 10 + 10], `${a} + ${b} = ${a + b}, así que son ${a + b} decenas.`, `Si ${a} y ${b} fueran decenas, ¿cuántas tendrías?`); },
    reto: () => { const a = rnd(25, 80), b = pick([11, 19]); return n(`${a} + ${b} = ?`, a + b, [a + b + 2, a + b - 2, a + b + 10], b === 11 ? `Suma 10 y 1 más: ${a + 11}.` : `Suma 20 y quita 1: ${a + 20} − 1 = ${a + 19}.`, b === 11 ? 'Suma 10 y después 1 más.' : 'Suma 20 y después quita 1.'); },
  },
  leer100: {
    idea: 'Hasta el 30 se escribe todo junto: veintiséis. Después, separado y con «y»: treinta y seis.',
    ej: { p: '¿Cómo se lee 47?', pasos: ['4 decenas: cuarenta.', '7 unidades: siete. Se unen con «y».'], r: 'Cuarenta y siete' },
    medio: { p: '¿Qué número es «sesenta y dos»?', pasos: ['Sesenta son 6 decenas.', 'Y dos unidades, así que es el…'], ok: '62', no: ['26', '602', '72'] },
    pista: 'Primero busca las decenas y después las unidades. Cuidado con no darles la vuelta.',
    reto: () => { const d = rnd(3, 9), u = rnd(1, 9); if (d === u) return n('¿Qué número tiene 5 decenas y 2 unidades?', 52, [25, 502, 57], '50 y 2 son 52.', 'Escribe primero las decenas.'); return n(`Tengo ${d} decenas y ${u} unidades. Me dan la vuelta a las cifras. ¿Qué número soy ahora?`, u * 10 + d, [d * 10 + u, d + u, u * 10 + d + 1], `Era el ${d * 10 + u}. Al revés, el ${u * 10 + d}.`, 'Escribe primero el número y después cambia de sitio las cifras.'); },
  },
  igualdad: {
    idea: 'El signo = quiere decir que a los dos lados hay lo mismo, y ≠, que no. En los signos ＞ y ＜, la parte abierta mira al número mayor.',
    ej: { p: '¿Qué signo va en medio? 38 ___ 52', pasos: ['5 decenas son más que 3: el mayor es 52.', 'La parte abierta mira al 52.'], r: '38 ＜ 52' },
    medio: { p: '¿Qué número falta? 5 + 3 = 6 + ___', pasos: ['En un lado hay 5 + 3 = 8.', 'En el otro ya hay 6. Para llegar a 8 faltan…'], ok: '2', no: ['8', '3', '14'] },
    pista: q => /signo/.test(q.prompt) && /\+/.test(q.prompt) ? 'Haz primero la suma. ¿Da lo mismo que hay al otro lado?' : /signo/.test(q.prompt) ? 'Mira primero las decenas de los dos números. La boca abierta se come al mayor.' : /= \d+ \+/.test(q.prompt) ? 'Calcula lo que hay en el lado completo. En el otro tiene que haber lo mismo.' : `Empieza en ${ns(q)[0]} y cuenta hasta ${ns(q)[1]}.`,
    reto: () => { const a = rnd(3, 8), b = rnd(2, 6), c = a + b + rnd(2, 5); return n(`¿Qué número falta? ${c} − ___ = ${a} + ${b}`, c - a - b, [a + b, c - a - b + 1, c], `${a} + ${b} = ${a + b}. Y ${c} − ${c - a - b} = ${a + b}.`, `Suma primero ${a} y ${b}. Después mira cuánto hay que quitar a ${c}.`); },
  },
  medir: {
    idea: 'Para medir, pon el principio en el 0 de la regla, no en el borde. El número donde acaba son los centímetros.',
    ej: { p: '¿Cuántos centímetros mide el lápiz?', fig: ['regla', 6], pasos: ['Empieza en el 0.', 'La punta llega al 6.'], r: '6 centímetros' },
    medio: { p: '¿Cuántos centímetros mide el lápiz?', fig: ['regla', 9], pasos: ['Empieza en el 0.', 'Baja el dedo desde la punta: llega al…'], ok: '9', no: ['8', '10', '12'] },
    pista: q => q.fig ? 'Pon el dedo en la punta del lápiz y baja hasta el número.' : /más mide/.test(q.prompt) ? 'Te piden la diferencia: ¿cuánto hay de una a la otra?' : 'Una va detrás de la otra: las dos medidas se juntan.',
    reto: () => { const a = rnd(2, 5), b = rnd(7, 12); return n(`Un clavo empieza en el ${a} de la regla y acaba en el ${b}. ¿Cuántos centímetros mide?`, b - a, [b, a + b, b - a + 1], `No empieza en el 0: ${b} − ${a} = ${b - a}.`, `Cuenta los espacios que hay del ${a} al ${b}.`); },
  },
  calendario: {
    idea: 'Una semana tiene 7 días y un año, 12 meses. En el calendario cada fila es una semana y cada columna, un día.',
    ej: { p: '¿Qué día de la semana es el 10?', fig: ['mes', 2, 30], pasos: ['Busca el 10.', 'Sube por su columna: arriba pone V, de viernes.'], r: 'Viernes' },
    medio: { p: 'Hoy es día 5. ¿Qué día será dentro de una semana?', fig: ['mes', 0, 31], pasos: ['Una semana son 7 días.', 'Baja una fila desde el 5: es el…'], ok: '12', no: ['6', '10', '15'] },
    pista: q => /dentro/.test(q.prompt) ? 'Busca el número de hoy y baja una fila.' : /mes va/.test(q.prompt) ? 'Di los meses en orden, desde enero, y para en el siguiente.' : 'Busca el número y sube con el dedo hasta la letra. La X es el miércoles.',
    reto: () => { const d = rnd(1, 14); return n(`Hoy es día ${d}. ¿Qué día será dentro de dos semanas?`, d + 14, [d + 7, d + 2, d + 12], `Dos semanas son 14 días: ${d} + 14 = ${d + 14}.`, 'Baja dos filas en el calendario.', { fig: ['mes', rnd(0, 6), 30] }); },
  },
  pictograma: {
    idea: 'En un pictograma cada dibujo cuenta. Mira primero cuánto vale cada uno y después cuenta los de la fila.',
    ej: { p: '¿Cuántos votos tiene Pera?', fig: ['pictograma', 'Pera', 4, 'Uva', 2, 'Kiwi', 5], pasos: ['Cada círculo es un voto.', 'En la fila de Pera hay 4 círculos.'], r: '4 votos' },
    medio: { p: '¿Cuántos votos más tiene Gato que Pez?', fig: ['pictograma', 'Gato', 6, 'Pez', 2, 'Loro', 3], pasos: ['Gato tiene 6 y Pez, 2.', 'La diferencia es 6 − 2, o sea…'], ok: '4', no: ['8', '6', '3'] },
    pista: q => /más tiene/.test(q.prompt) ? 'Cuenta las dos filas y mira cuántos le sobran a la más larga.' : /total/.test(q.prompt) ? 'Cuenta los círculos de todas las filas.' : 'Busca la fila que te piden y cuenta solo esos círculos.',
    reto: () => { const a = rnd(2, 6), b = rnd(1, 6); return n(`Ahora cada círculo vale 2 votos. ¿Cuántos votos tiene Judo?`, a * 2, [a, a + 2, a * 2 + 2], `${a} círculos de 2 votos: ${a} × 2 = ${a * 2}.`, 'Cuenta de dos en dos.', { fig: ['pictograma', 'Judo', a, 'Tenis', b] }); },
  },
  patrones: {
    idea: 'En una serie de figuras hay un trozo que se repite. Si encuentras el trozo, sabes cuál viene.',
    ej: { p: '¿Qué figura sigue?', fig: ['patron', 'círculo', 'cuadrado', 'círculo', 'cuadrado'], pasos: ['Se repite: círculo, cuadrado.', 'Después del cuadrado empieza otra vez.'], r: 'Círculo' },
    medio: { p: '¿Qué figura sigue?', fig: ['patron', 'triángulo', 'triángulo', 'círculo', 'triángulo', 'triángulo'], pasos: ['Se repite: triángulo, triángulo, círculo.', 'Ya van dos triángulos. Ahora toca…'], ok: 'Círculo', no: ['Triángulo', 'Cuadrado'] },
    pista: 'Di las figuras en voz alta, como una canción. ¿Cuándo vuelve a empezar?',
    reto: () => { const [a, b] = pick([['círculo', 'cuadrado'], ['triángulo', 'círculo']]), k = pick([9, 10, 11, 12]), c = k % 2 ? a : b; return o(`La serie sigue igual. ¿Qué figura estará en el puesto ${k}?`, c, [a, b], `En los puestos 1, 3, 5… va ${a}. En los puestos 2, 4, 6… va ${b}.`, 'Sigue la serie con los dedos hasta ese puesto.', { fig: ['patron', a, b, a, b, a] }); },
  },
  ordinales: {
    idea: 'Los ordinales dicen el puesto: primero, segundo, tercero, cuarto, quinto, sexto, séptimo, octavo, noveno, décimo, undécimo, duodécimo, decimotercero… El 20.º es el vigésimo.',
    ej: { p: 'Leo va detrás del tercero. ¿En qué puesto va?', pasos: ['El tercero es el número 3.', 'Detrás va el 4.'], r: 'Cuarto' },
    medio: { p: '¿Cómo se lee 7.º?', pasos: ['Di los puestos en orden: quinto, sexto…', 'Después del sexto va el…'], ok: 'Séptimo', no: ['Octavo', 'Sexto', 'Noveno'] },
    pista: q => /antes/.test(q.prompt) ? 'Cuenta desde el primero hasta el que va justo delante.' : 'Di los puestos en orden, desde el primero, contando con los dedos.',
    reto: () => { const t = rnd(6, 10), k = rnd(2, 4); return n(`En una fila hay ${t} niños. Sara es la número ${k}. ¿Cuántos tiene detrás?`, t - k, [t - k + 1, k, t], `${t} − ${k} = ${t - k}.`, 'Dibuja la fila con rayitas y marca a Sara.'); },
  },
  centenas: {
    idea: 'Un número de tres cifras tiene centenas, decenas y unidades. 1 centena son 100 unidades.',
    ej: { p: '¿Cómo se lee 325?', pasos: ['3 centenas: trescientos.', '2 decenas y 5 unidades: veinticinco.'], r: 'Trescientos veinticinco' },
    medio: { p: '400 + 70 + 6 = ?', pasos: ['4 centenas y 7 decenas: 470.', 'Con 6 unidades más es…'], ok: '476', no: ['467', '4076', '746'] },
    pista: q => /centenas completas/.test(q.prompt) ? 'Las centenas son la primera cifra de las tres.' : 'Coloca en orden: centenas, decenas y unidades.',
    reto: () => { const c = rnd(2, 8), u = rnd(1, 9); return n(`¿Qué número tiene ${c} centenas, ninguna decena y ${u} unidades?`, c * 100 + u, [c * 10 + u, c * 100 + u * 10, c * 1000 + u], `Si no hay decenas, se escribe un 0 en su sitio: ${c * 100 + u}.`, 'No dejes vacío el sitio de las decenas: pon un 0.'); },
  },
  llevar999: {
    idea: 'Si las unidades suman 10 o más, te llevas una decena. Si en una resta no te llega, cambia una decena por 10 unidades.',
    ej: { p: '147 + 25', pasos: ['Unidades: 7 + 5 = 12. Escribe 2 y te llevas 1.', 'Decenas: 4 + 2 + 1 = 7. La centena se queda.'], r: '147 + 25 = 172' },
    medio: { p: '238 + 46 = ?', pasos: ['Unidades: 8 + 6 = 14. Escribe 4 y te llevas 1.', 'Decenas: 3 + 4 + 1 = 8. En total…'], ok: '284', no: ['274', '294', '2714'] },
    pista: q => /\+/.test(q.prompt) ? 'Ponlos uno debajo de otro. Empieza por las unidades y no olvides la que te llevas.' : 'Ponlos uno debajo de otro. Si arriba no te llega, pide una decena al vecino.',
    facil: () => { const a = rnd(2, 6) * 10 + rnd(5, 9), b = rnd(5, 9); return n(`${a} + ${b} = ?`, a + b, [a + b - 10, a + b + 1], `Unidades: ${a % 10} + ${b} = ${a % 10 + b}. Te llevas una decena.`, `Suma primero ${a % 10} y ${b}.`); },
    reto: () => { const a = rnd(120, 300), b = rnd(60, 180); return n(`¿Qué número falta? ${a} + ___ = ${a + b}`, b, [b + 10, b - 10, a + b], `${a + b} − ${a} = ${b}.`, 'Puedes restar: el total menos lo que ya tienes.'); },
  },
  queCuenta: {
    idea: 'Antes de calcular, imagina lo que pasa. Si se junta, se suma. Si se quita, falta o se comparan dos cosas, se resta.',
    ej: { p: 'Iker tiene 20 cromos y da 6. ¿Cuántos le quedan?', pasos: ['Al dar cromos tiene menos.', 'Se resta: 20 − 6 = 14.'], r: '20 − 6' },
    medio: { p: 'Nora tiene 8 € y quiere un juego de 15 €. ¿Con qué cuenta sabes lo que le falta?', pasos: ['No junta el dinero: busca lo que falta hasta 15.', 'Entonces la cuenta es…'], ok: '15 − 8', no: ['15 + 8', '8 + 8'] },
    pista: 'Cuéntalo con tus palabras o haz un dibujo. ¿La respuesta será más grande o más pequeña que los números?',
    reto: () => { const a = rnd(20, 40), b = rnd(5, 15); return o(`Omar tiene ${b} canicas más que Ana. Ana tiene ${a}. ¿Con qué cuenta sabes las de Omar?`, `${a} + ${b}`, [`${a} − ${b}`, `${a} + ${a}`], `Omar tiene más que Ana: ${a} + ${b} = ${a + b}.`, '¿Quién tiene más, Omar o Ana?'); },
  },
  compras: {
    idea: 'Para saber el cambio, cuenta desde lo que cuesta hasta lo que has pagado.',
    ej: { p: 'Cuesta 16 € y pagas con 20 €. ¿Cuánto te devuelven?', pasos: ['De 16 a 20: 17, 18, 19, 20.', 'Has contado 4.'], r: '4 €' },
    medio: { p: '¿Cuántos euros hay?', fig: ['monedas', 20, 10, 5], pasos: ['Empieza por el que más vale: 20 + 10 = 30.', 'Y 5 más son…'], ok: '35', no: ['30', '40', '25'] },
    pista: q => /devuelven/.test(q.prompt) ? 'Empieza en el precio y cuenta hasta lo que has pagado.' : /hacen/.test(q.prompt) ? `Cuenta de ${ns(q)[0]} en ${ns(q)[0]} hasta llegar.` : /los dos/.test(q.prompt) ? 'Te llevas las dos cosas: junta los precios.' : 'Empieza por el billete que más vale y ve sumando.',
    reto: () => { const a = rnd(4, 9), b = rnd(3, 8); return n(`Compras dos cosas, de ${a} € y ${b} €, y pagas con un billete de 20 €. ¿Cuántos euros te devuelven?`, 20 - a - b, [a + b, 20 - a, 21 - a - b], `Gastas ${a + b} €. De ${a + b} a 20 van ${20 - a - b}.`, 'Primero suma lo que cuestan las dos cosas.'); },
  },
  cuerpos2: {
    idea: 'Los cuerpos ocupan sitio y se pueden coger. Para saber cuál es, mira sus caras: ¿son planas o redondas?, ¿acaba en punta?',
    ej: { p: '¿A qué cuerpo se parece una lata?', pasos: ['Tiene un círculo arriba y otro abajo.', 'Tumbada, puede rodar.'], r: 'Al cilindro' },
    medio: { p: '¿Cómo se llama este cuerpo?', fig: ['forma', 'cono'], pasos: ['Abajo tiene un círculo.', 'Arriba acaba en punta. Es un…'], ok: 'Cono', no: ['Cilindro', 'Cubo', 'Esfera'] },
    pista: 'Imagina que lo tienes en la mano. ¿Rueda? ¿Acaba en punta? ¿Tiene caras cuadradas?',
    reto: banco(`
¿Cuántas caras tiene un cubo? | 6 | 4 | 8 | 12 | Una arriba, una abajo y cuatro alrededor.
¿Qué cuerpo rueda y también se queda de pie? | El cilindro | La esfera | El cubo | La pirámide | Rueda tumbado y se apoya en sus círculos.
¿Qué cuerpo no tiene ninguna cara plana? | La esfera | El cono | El cilindro | El cubo | Es redonda por todas partes.`),
  },
  mover: {
    idea: 'Para decir un camino, primero cuenta las casillas a los lados y después las que hay hacia arriba o hacia abajo.',
    ej: { p: '¿Cómo llega el robot a la flor?', fig: ['rejilla', 6, 19, 8, 0], pasos: ['La flor está a su derecha.', 'Cuenta los saltos: 1, 2.'], r: '2 casillas a la derecha' },
    medio: { p: 'El robot avanza 1 casilla a la izquierda y 2 hacia abajo. ¿Dónde llega?', fig: ['rejilla', 7, 16, 3, 10], pasos: ['Pon el dedo en el robot y ve 1 a la izquierda.', 'Ahora baja 2. Has llegado a…'], ok: 'Casa', no: ['Flor', 'Sol'] },
    pista: 'Pon el dedo en el robot. La casilla donde está no se cuenta: empieza a contar en la siguiente.',
    reto: () => { const a = rnd(2, 4), b = rnd(1, 3); return o(`Un robot avanza ${a} casillas a la derecha y ${b} hacia arriba. ¿Cómo vuelve a su sitio?`, `${a} a la izquierda y ${b} hacia abajo`, [`${a} a la derecha y ${b} hacia arriba`, `${b} a la izquierda y ${a} hacia abajo`, `${a} a la izquierda y ${b} hacia arriba`], 'Para volver se hace lo contrario: izquierda y abajo.', '¿Qué es lo contrario de derecha? ¿Y de arriba?'); },
  },
  medios: {
    idea: 'Medio es una de dos partes iguales. Un cuarto es una de cuatro partes iguales. Dos medios o cuatro cuartos hacen uno entero.',
    ej: { p: '¿Cuántos vasos de medio litro llenan una botella de 1 litro?', pasos: ['Un vaso: medio litro.', 'Dos vasos: medio y medio, un litro.'], r: '2 vasos' },
    medio: { p: '¿Cuántos cuartos de kilo hacen medio kilo?', pasos: ['Cuatro cuartos hacen un kilo entero.', 'La mitad de cuatro cuartos son…'], ok: '2', no: ['4', '1', '3'] },
    pista: [[/pesa más/, 'Imagina una tarta. ¿Es más grande la mitad o un cuarto?'], [/puede|gramos|Dónde/, 'Imagina que lo tienes en las manos. ¿Pesa mucho o poco? ¿Cabe mucho o poco?'], ['', 'Dibuja un cuadrado y pártelo. ¿Cuántas partes iguales salen?']],
    reto: banco(`
Compras medio kilo de uvas y medio kilo de peras. ¿Cuánto pesa todo? | 1 kilo | 2 kilos | Medio kilo | 4 kilos | Medio y medio hacen uno.
¿Cuántos vasos de un cuarto de litro llenan medio litro? | 2 | 4 | 1 | 8 | Dos cuartos son medio.
Tienes 2 litros de agua. ¿Cuántas botellas de medio litro llenas? | 4 | 2 | 1 | 8 | Cada litro llena dos botellas.`),
  },
  estimar: {
    idea: 'Estimar es decir más o menos cuánto. Busca la decena o la centena que está más cerca.',
    ej: { p: '¿A qué decena está más cerca el 38?', pasos: ['Está entre 30 y 40.', 'Hasta 40 faltan 2 y hasta 30 hay 8.'], r: 'A 40' },
    medio: { p: 'Sin hacer la cuenta exacta: 21 + 39 es más o menos…', pasos: ['21 es casi 20 y 39 es casi 40.', '20 + 40 son…'], ok: '60', no: ['30', '90', '160'] },
    pista: q => /recta/.test(q.prompt) ? 'Dibuja una línea con un número en cada punta. ¿Cuánto hay entre los dos? Ve hasta la mitad.' : /decena/.test(q.prompt) ? 'Mira las unidades: ¿son más o menos de 5?' : /centena/.test(q.prompt) ? 'Mira las decenas: ¿pasa de la mitad, del 50?' : 'Cambia cada número por la decena que tiene más cerca y suma.',
    reto: () => { const a = rnd(2, 6) * 10 - 1, b = rnd(2, 5) * 10 - 1; return o(`Tienes ${a + b + 2} €. Quieres algo de ${a} € y algo de ${b} €. ¿Te llega?`, 'Sí, y sobra un poco', ['No, falta mucho', 'No, falta un poco'], `Son casi ${a + 1} y ${b + 1}: algo menos de ${a + b + 2} €.`, 'Cambia cada precio por la decena más cercana y suma.'); },
  },
  grupos: {
    idea: 'Multiplicar es sumar el mismo número varias veces. 3 × 4 son 3 veces el 4: 4 + 4 + 4.',
    ej: { p: 'Hay 3 bolsas con 5 canicas en cada una', pasos: ['El 5 se repite 3 veces.', '5 + 5 + 5 = 15.'], r: '3 × 5 = 15' },
    medio: { p: 'Hay 4 filas de 2 cuadraditos. ¿Cuántos son?', fig: ['cuadricula', 2, 4], pasos: ['El 2 se repite 4 veces.', '2 + 2 + 2 + 2 son…'], ok: '8', no: ['6', '10', '4'] },
    pista: q => /multiplicación/.test(q.prompt) ? 'Cuenta cuántas veces sale el mismo número.' : 'Mira cuántos hay en cada grupo y súmalos tantas veces como grupos haya.',
    reto: () => { const a = rnd(2, 5), b = rnd(3, 5); return n(`Hay ${b} coches con ${a} personas en cada uno y 1 coche vacío. ¿Cuántas personas hay?`, a * b, [a * (b + 1), a + b, a * b + 1], `${b} × ${a} = ${a * b}. El coche vacío no suma nadie.`, '¿Cuántos coches llevan gente?'); },
  },
  azar: {
    idea: 'Seguro es lo que pasa siempre. Imposible, lo que no pasa nunca. Posible, lo que a veces pasa y a veces no.',
    ej: { p: 'En una bolsa solo hay bolas rojas. Sacar una azul es…', pasos: ['¿Hay alguna azul? No.', 'No puede pasar nunca.'], r: 'Imposible' },
    medio: { p: 'En una bolsa hay 8 bolas verdes y 2 rojas. ¿Qué es más fácil que salga?', pasos: ['Hay muchas más verdes que rojas.', 'Lo más fácil es que salga…'], ok: 'Una verde', no: ['Una roja', 'Las dos igual'] },
    pista: q => /bolas/.test(q.prompt) ? 'De lo que hay más, es más fácil que salga.' : 'Pregúntate: ¿pasa siempre, no pasa nunca o a veces sí y a veces no?',
    reto: banco(`
En una bolsa hay 5 bolas rojas y 5 azules. ¿Qué es más fácil que salga? | Las dos igual | Una roja | Una azul | Hay las mismas de cada color.
Hay 3 bolas rojas y 6 azules. ¿Qué haces para que salga igual de fácil una roja que una azul? | Añadir 3 rojas | Añadir 3 azules | Quitar 3 rojas | Así hay 6 de cada color.
Lanzas un dado normal. ¿Qué es seguro? | Que salga menos de 7 | Que salga un 6 | Que salga más de 3 | Todos los números del dado son menores que 7.`),
  },
  simetria: {
    idea: 'Una figura es simétrica si la puedes doblar y las dos partes coinciden. La línea por donde doblas es el eje.',
    ej: { p: '¿Las dos partes coinciden?', fig: ['simetria', 'triángulo', 1], pasos: ['La línea pasa por el centro.', 'Al doblar, un lado tapa justo al otro.'], r: 'Sí' },
    medio: { p: '¿Las dos partes coinciden?', fig: ['simetria', 'cuadrado', 0], pasos: ['La línea no pasa por el centro.', 'Una parte es más grande, así que…'], ok: 'No', no: ['Sí'] },
    pista: 'Imagina que doblas por la mitad. ¿Un lado tapa justo al otro?',
    reto: banco(`
¿Cuántos ejes de simetría tiene un cuadrado? | 4 | 1 | 2 | 0 | De arriba abajo, de lado a lado y las dos diagonales.
¿Qué figura puedes doblar por la mitad de mil maneras y siempre coincide? | El círculo | El cuadrado | El triángulo | El rectángulo | Vale cualquier línea que pase por el centro.
¿Qué palabra se lee igual en un espejo puesto a su lado? | OTTO | LUIS | ANA | PEPE | La O y la T tienen iguales sus dos mitades, y el nombre se lee igual del revés.`),
  },
  repartir: {
    idea: 'Repartir es dar lo mismo a cada uno. Ve dando de uno en uno hasta que no quede nada.',
    ej: { p: 'Repartes 12 galletas entre 3 platos', pasos: ['Busca un número que repetido 3 veces dé 12.', '4 + 4 + 4 = 12.'], r: '4 en cada plato' },
    medio: { p: 'Tienes 10 canicas y haces bolsas de 2. ¿Cuántas bolsas salen?', pasos: ['Cuenta de 2 en 2: 2, 4, 6, 8, 10.', 'Has contado…'], ok: '5', no: ['8', '12', '4'] },
    pista: q => /bolsas/.test(q.prompt) ? 'Cuenta a saltos de lo que cabe en cada bolsa hasta llegar al total.' : 'Haz un dibujo de los platos y ve poniendo una en cada uno.',
    reto: () => { const b = rnd(2, 4), c = rnd(3, 5); return n(`Repartes ${b * c + 1} caramelos entre ${b} amigos, a partes iguales. ¿Cuántos sobran?`, 1, [c, b, 0], `Cada uno recibe ${c}: ${b} × ${c} = ${b * c}. Sobra 1.`, 'Reparte de uno en uno y mira lo que ya no se puede repartir.'); },
  },
  dosPasos: {
    idea: 'Hay problemas con dos cuentas. Haz la primera, apunta el resultado y úsalo en la segunda.',
    ej: { p: 'Sara tiene 15 cromos, le dan 5 y pierde 2. ¿Cuántos tiene?', pasos: ['Primero le dan: 15 + 5 = 20.', 'Después pierde: 20 − 2 = 18.'], r: '18 cromos' },
    medio: { p: 'Un cuento cuesta 6 € y un lápiz, 2 €. Pagas con 20 €. ¿Cuánto te devuelven?', pasos: ['Gastas 6 + 2 = 8.', 'De 20 quitas 8 y quedan…'], ok: '12', no: ['8', '14', '28'] },
    pista: q => /paga con/.test(q.prompt) ? 'Primero suma lo que cuestan las dos cosas.' : /pinturas/.test(q.prompt) ? 'Primero junta las rojas y las azules.' : 'Primero suma lo que le dan. Después quita lo que pierde.',
    reto: () => { const a = rnd(10, 20), b = rnd(3, 8); return n(`Leo tiene ${a} canicas y Nora, ${b} más que Leo. ¿Cuántas tienen entre los dos?`, a + a + b, [a + b, a * 2, a + a + b + 10], `Nora tiene ${a} + ${b} = ${a + b}. Juntos: ${a} + ${a + b} = ${a * 2 + b}.`, 'Primero averigua cuántas tiene Nora.'); },
  },
};

export const LENGUA_2 = {
  puntos: g('Una frase empieza con mayúscula y acaba en punto. Después del punto se empieza otra vez con mayúscula. Los nombres propios la llevan siempre.', 'ana vive en cieza', ['Es una frase: empieza con mayúscula y acaba en punto.', 'Ana y Cieza son nombres propios.'], 'Ana vive en Cieza.', [[/Cuántas frases/, 'Cuenta los puntos.'], [/Cuántas palabras/, 'Señala cada palabra con el dedo. Entre una y otra hay un hueco.'], [/separada/, 'Di las palabras despacio, una a una.'], [/necesita/, 'Busca el nombre de una persona, de un río o de un lugar.'], [/falta un punto/, 'Léelo en alto. ¿Dónde acaba lo que hace la primera persona?'], ['', 'Mira la primera letra, los nombres y el final.']]),
  nombres: g('Los sustantivos son palabras que nombran personas, animales, cosas o lugares. Si nombran a uno en concreto, son propios y van con mayúscula.', '«río» y «Segura»', ['«Río» vale para todos los ríos: es común.', '«Segura» es uno en concreto: es propio.'], 'Segura es un nombre propio', [[/propio|persona|concreto/, 'Busca la mayúscula: nombra a uno en concreto.'], [/común/, 'Busca el que vale para muchos y va con minúscula.'], ['', 'Pregúntate: ¿se puede ver, tocar o visitar?']]),
  trabadas: g('Hay letras que van juntas en la misma sílaba: pl, pr, bl, br, tr, dr, cl, cr, fl, fr, gl, gr. Suenan muy pegadas.', '__aza', ['Dilo despacio: pla-za.', 'Antes de la «a» suenan dos letras: p y l.'], 'plaza', 'Di la palabra muy despacio. ¿Suena una l, una r o ninguna?'),
  escuchar: g('Para entender lo que oyes, escucha hasta el final y piensa quién, qué, dónde y cuándo. Puedes oírlo otra vez.', '«Leo sube al autobús con su paraguas.» ¿Qué lleva?', ['Imagina la escena.', 'Leo lleva algo en la mano: un paraguas.'], 'Un paraguas', 'Óyelo otra vez e imagina la escena como en una película.', { quita: false }),
  textos: g('Cada texto sirve para algo: la receta enseña a cocinar, la carta manda un mensaje, el cuento narra y el cartel avisa.', '«Se ha perdido un gato gris. Llama al…»', ['No cuenta una historia inventada.', 'Avisa a los vecinos de algo.'], 'Es un cartel', 'Piensa para qué lo escribió esa persona: ¿para avisar, contar, enseñar o recordar?'),
  campos: g('Las palabras se pueden juntar por familias de cosas: frutas, ropa, colores, muebles…', '¿Qué sobra: gato, perro, lápiz?', ['Gato y perro son animales.', 'Lápiz no es un animal.'], 'Sobra lápiz', 'Busca qué tienen en común tres de ellas o cómo se llaman todas juntas.'),
  comoEs: g('Los adjetivos dicen cómo es algo: alto, roja, suave. Van igual que el nombre: uno o varios, masculino o femenino.', 'Las ventanas son…', ['«Ventanas» son varias y femeninas.', 'El adjetivo también: grandes, y no «grande».'], 'Las ventanas son grandes', [[/Completa|está bien/, 'Mira el nombre: ¿es uno o son varios?, ¿se dice «el» o «la»?'], ['', 'Pregunta: ¿cómo es?, y busca la palabra que contesta.']]),
  cuando: g('Los verbos dicen lo que se hace. Cambian según cuándo pasa (salté, salto, saltaré) y quién lo hace (salto, salta, saltan).', '«Ayer Sara ______ una carta.»', ['«Ayer» ya pasó.', 'Lo hizo una persona, Sara: escribió.'], 'Ayer Sara escribió una carta.', [[/Ayer|Mañana|Ahora/, '¿Ya pasó, está pasando o pasará?'], [/Cuándo/, 'Prueba a poner delante «ayer», «ahora» o «mañana». ¿Cuál suena bien?'], [/Qué va/, 'Mira quién lo hace: ¿yo, uno o varios?'], ['', 'Pregunta: ¿qué hace?, y busca la palabra que contesta.']]),
  enlaces: g('Hay palabras que unen ideas: y junta, o da a elegir, pero opone, porque explica. Para contar en orden: primero, después y al final.', '«No fui al cole ______ estaba enfermo.»', ['Lo segundo explica lo primero.', 'La causa va con «porque».'], 'No fui al cole porque estaba enfermo.', [[/Ordena|primero|empezar|último/, 'Imagínalo como una película. ¿Qué se ve antes?'], ['', 'Lee la frase entera con cada palabra. ¿Junta, da a elegir, choca o explica?']]),
  hablar: g('Para hablar bien con otros: escucha, espera tu turno, mira a quien habla y pide las cosas por favor. Todas las lenguas valen lo mismo.', 'Quieres hablar y otro está hablando', ['Espera a que acabe.', 'Levanta la mano o di «¿puedo decir algo?».'], 'Esperas tu turno', 'Piensa cómo te gustaría que te hablaran a ti.'),
  cuentos: g('Un cuento tiene un principio, un problema y un final. Un poema se escribe en versos. El teatro se representa.', '«Érase una vez…»', ['Así empiezan muchas historias.', 'Después viene un problema y al final se arregla.'], 'Empieza un cuento', 'Piensa en un cuento que conozcas. ¿Qué pasa en esa parte?'),
  diminutivos: g('Con -ito, -ita o -ico hacemos algo pequeño o cariñoso. Con -azo o -aza lo hacemos grande.', 'Un oso pequeño', ['Quitamos la -o: os-.', 'Añadimos -ito.'], 'osito', 'Mira cómo acaba la palabra: ¿la hace pequeña, la hace grande o nombra otra cosa?'),
  dosSentidos: g('Algunas palabras significan dos cosas. Para saber cuál es, lee toda la frase.', '«Toca la flauta en la banda.»', ['«Banda» puede ser una cinta o un grupo de músicos.', 'La flauta te dice que son músicos.'], 'Un grupo de músicos', 'Lee el resto de la frase: ¿de qué está hablando?'),
};

export const NATURA_2 = {
  comer2: g('Tu cuerpo necesita comida variada, agua, dormir unas 10 horas y moverse cada día.', '¿Qué desayuno es mejor?', ['Los dulces, solo de vez en cuando.', 'Leche, pan y fruta dan energía para toda la mañana.'], 'Leche, pan y fruta', [[/de dónde|origen/i, '¿Lo da un animal o crece en la tierra?'], [/dormir/, 'Piensa en una noche en la que te levantas descansado.'], ['', '¿Cuál le viene mejor a tu cuerpo si lo haces todos los días?']]),
  emociones: g('Todas las emociones valen: alegría, tristeza, miedo, enfado. Ponerles nombre y contarlas ayuda. Tu cuerpo es tuyo y puedes decir que no.', 'Se ha perdido tu perro', ['Notas un nudo en la garganta.', 'Echas de menos algo que quieres.'], 'Sientes tristeza', [[/amigo|compañera|partida/, '¿Qué te gustaría que hicieran contigo?'], [/secreto|abraza|miedo/, 'No tienes que quedártelo tú solo.'], ['', 'Imagina que te pasa a ti. ¿Cómo te sientes y qué te calma?']]),
  adaptarse: g('El cuerpo de cada ser vivo le sirve para vivir en su sitio. Ese sitio se llama hábitat y hay que cuidarlo.', '¿Para qué tiene el topo patas anchas?', ['Vive bajo tierra.', 'Tiene que hacer túneles.'], 'Para excavar', [[/haces|basura/, '¿Qué es mejor para los animales y las plantas?'], ['', 'Piensa dónde vive y qué necesita hacer allí.']]),
  cientifico: g('En ciencia te haces una pregunta, dices lo que crees que pasará, lo pruebas, miras y lo apuntas.', '¿Flota una naranja?', ['Primero digo lo que creo: sí.', 'La meto en agua y miro qué pasa.'], 'Lo compruebo probando', [[/^¿Con qué/, 'Piensa para qué sirve cada aparato: ver, medir, pesar o echar líquido.'], ['', 'Piensa qué te ayuda a saber si algo es verdad.']]),
  arboles: g('Los árboles tienen un tronco duro. Los arbustos son más bajos, con ramas desde el suelo. Las hierbas tienen el tallo blando.', '¿Qué es un naranjo?', ['Es alto.', 'Tiene un tronco de madera.'], 'Es un árbol', [[/comemos/, '¿Crece bajo tierra o por encima?'], [/limones/, 'Mira cómo empieza el nombre.'], ['', 'Imagina la planta entera: por debajo, por el medio y por arriba.']]),
  materiales: g('Cada material es de una manera: duro o blando, flexible o rígido, transparente u opaco. Se elige según para qué se usa.', '¿De qué es mejor una cuchara para la sopa?', ['No puede doblarse ni mojarse.', 'El metal es duro y aguanta el calor.'], 'De metal', [[/sale de|fabrican/, '¿Viene de un animal, de una planta o de una fábrica?'], ['', 'Imagina que lo tocas: ¿se dobla, se rompe, se moja, deja ver?']]),
  mezclar: g('Al mezclar, a veces ves cada parte y a veces no. Se pueden separar con un colador, con un imán o dejando que el agua se evapore.', 'Se te ha caído arroz en la sal', ['El arroz es más grande que la sal.', 'La sal pasa por los agujeros y el arroz no.'], 'Se separan con un colador', [[/separ|sacas/, '¿En qué se diferencian: en el tamaño, en el metal, en que una es agua?'], [/botella/, 'No sabes qué es. ¿Y si es peligroso?'], ['', 'Imagínalo en la cocina de casa. ¿Qué ves después?']]),
  luzSonido: g('La luz puede ser natural, como la del Sol, o artificial, como la de una bombilla. El sonido nace cuando algo vibra.', '¿Por qué suena una cuerda de guitarra?', ['Al tocarla se mueve muy deprisa.', 'Ese temblor es una vibración.'], 'Porque vibra', [[/luz|linterna|Sol|sombra/, '¿De dónde sale la luz y qué se pone delante?'], ['', 'Piensa en ese sonido: ¿es fuerte o suave, fino o grueso?']]),
  construir: g('Para que algo aguante, hace falta una base ancha y piezas bien unidas. Se piensa, se construye, se prueba y se mejora.', 'Tu torre de vasos se cae siempre', ['Abajo solo hay un vaso.', 'Pon más vasos abajo que arriba.'], 'Una base ancha aguanta mejor', [[/primero|hunde/, 'Piensa en cómo trabaja una ingeniera: plan, prueba y mejora.'], ['', 'Piensa cuál se tambalea menos si le das un golpecito.']]),
  aparatos2: g('Las máquinas nos ayudan. Unas van con electricidad y otras con nuestra fuerza. Un robot sigue un programa: órdenes en orden.', '¿Con qué funciona una linterna?', ['No tiene cable.', 'Dentro lleva pilas, que dan electricidad.'], 'Con pilas', [[/haces|se hace|pantalla/, '¿Qué es lo más seguro? Piensa qué diría un adulto de casa.'], ['', 'Imagina que lo usas. ¿Qué hace y qué lo mueve?']]),
  crecer: g('Los seres vivos nacen, crecen, pueden tener crías y mueren. Algunos cambian mucho de forma, como la mariposa o la rana.', '¿Qué era antes esta rana?', ['Salió de un huevo dentro del agua.', 'Tenía cola y no tenía patas.'], 'Un renacuajo', [[/orden/, 'Busca primero el más pequeño.'], [/nace/, '¿Es un mamífero o pone huevos?'], ['', 'Piensa cómo es de pequeño y cómo es de mayor.']]),
};

export const SOCIALES_2 = {
  normas: g('Las normas ayudan a convivir. Todos tenemos derechos, como ir al colegio, y deberes, como respetar a los demás.', 'Dos niños quieren el mismo columpio', ['Si se empujan, nadie se divierte.', 'Pueden hablar y hacer turnos.'], 'Se ponen de acuerdo', 'Piensa qué es justo para todos, no solo para uno.'),
  cielo: g('La Tierra es casi redonda y gira. Cuando nuestro lado mira al Sol, es de día. Cuando no, es de noche. La Luna refleja la luz del Sol.', '¿Dónde está el Sol por la noche?', ['No se ha apagado.', 'La Tierra ha girado y ahora ilumina el otro lado.'], 'Alumbrando el otro lado de la Tierra', 'Imagina una pelota y una linterna. ¿Qué parte de la pelota tiene luz?'),
  meteo: g('El tiempo cambia cada día: sol, nubes, lluvia, viento, frío o calor. El termómetro mide la temperatura en grados.', 'El termómetro marca 35 grados', ['35 es mucho.', 'Hace calor: agua, gorra y sombra.'], 'Hace mucho calor', [[/estación/, 'Dilas en orden, empezando por la primavera.'], [/rambla|tormenta/, 'Busca el sitio donde no hay peligro.'], ['', 'Imagina que sales a la calle ese día. ¿Qué notas?']]),
  senales: g('El triángulo con borde rojo avisa de un peligro. El círculo con borde rojo prohíbe o limita. Se cruza por el paso de peatones, mirando.', 'Un triángulo con el dibujo de unos niños', ['El triángulo avisa.', 'Puede haber niños cruzando cerca de un colegio.'], 'Cuidado: hay niños', [[/señal/, 'Fíjate en la forma y en el color.'], ['', '¿En cuál estás más lejos de los coches y te ven mejor?']]),
  paisajes: g('En un paisaje hay cosas de la naturaleza, como montañas y ríos, y cosas hechas por las personas, como casas y carreteras.', '¿Un faro es de la naturaleza?', ['Lo han construido personas.', 'Está en la costa para avisar a los barcos.'], 'Es algo hecho por las personas', 'Imagina una foto de ese lugar. ¿Qué estaba allí antes y qué han hecho las personas?'),
  pueblo2: g('El ayuntamiento organiza el pueblo o la ciudad: calles, parques, limpieza, policía local. Lo dirige el alcalde o la alcaldesa.', 'Hay un columpio roto en el parque', ['El parque es de todos.', 'De arreglarlo se ocupa el ayuntamiento.'], 'Se avisa al ayuntamiento', 'Piensa a qué se dedica cada persona o para qué sirve cada sitio.'),
  cuidar: g('Las tres erres: reducir es gastar menos, reutilizar es usar otra vez y reciclar es hacer algo nuevo con lo viejo.', 'Tienes un bote de cristal vacío', ['No hace falta tirarlo.', 'Puedes guardar lápices en él.'], 'Lo reutilizas', [[/necesitamos/, '¿Sin qué no podrías vivir?'], ['', '¿Con cuál se gasta menos o se tira menos?']]),
  orientarse: g('Un plano es un dibujo visto desde arriba. Sirve para saber dónde está cada cosa y por dónde se va.', '¿Dónde está la farmacia en el plano?', ['Busca su dibujo.', 'Mira si queda arriba, abajo, a la izquierda o a la derecha.'], 'La encuentras sin perderte', [[/plano. ¿Qué está/, 'Recorre el plano con el dedo hasta ese borde. ¿Qué encuentras primero?'], ['', 'Imagina que lo ves volando, como un pájaro.']]),
  miRegion: g('Vivimos en la Región de Murcia, en España, junto al mar Mediterráneo. Tiene ciudades, huerta, playas y fiestas propias.', '¿Cuál es la capital de la Región?', ['Se llama igual que la Región.', 'Por ella pasa el Segura.'], 'Murcia', 'Tacha primero las que sabes que son de otro sitio.'),
  personas: g('Muchas mujeres y hombres han cambiado cómo vivimos. Lo sabemos por libros, objetos y por lo que cuentan los mayores.', '¿Quién inventó algo para volar en la Región?', ['Nació en Murcia.', 'Se llamaba Juan de la Cierva.'], 'Juan de la Cierva', [[/viajaba|lavaba/, 'Tacha lo que funciona con motor o con electricidad.'], [/preguntas/, '¿Quién vivía ya entonces?'], ['', 'Tacha primero lo que no puede ser de esa época o de esa persona.']]),
  mundo2: g('Tu pueblo está en una región, la región en un país y el país en un continente. España está en Europa.', '¿Dónde está Murcia?', ['Murcia está en España.', 'España está en Europa.'], 'En España, en Europa', 'Imagina un mapa del mundo o un globo. ¿Dónde lo has visto?'),
  huellas: g('Sabemos cómo vivía la gente de antes por lo que dejó: pinturas, castillos, teatros, monedas y vasijas.', 'Encuentran una vasija bajo una calle', ['Alguien la usó hace muchos años.', 'Se estudia y se lleva a un museo.'], 'Es una huella del pasado', 'Piensa si en esa época ya existía cada cosa.'),
};
