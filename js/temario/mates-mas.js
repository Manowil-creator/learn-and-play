// Más preguntas de los temas cortos de Matemáticas (v4.29), para que cada uno tenga al menos 40.
// TEXTOS: escritas una a una, con el formato explicado en lengua-mas1.js. CUENTAS: listas fijas que salen de recorrer números.
import { pick, mc, num, es, may, conservaTema } from './util.js';
import { fichas } from './lengua-mas.js';
import { conAyuda } from './mates-ayudas.js';

const HORA = ['las doce', 'la una', 'las dos', 'las tres', 'las cuatro', 'las cinco', 'las seis', 'las siete', 'las ocho', 'las nueve', 'las diez', 'las once'];
const son = h => `${h % 12 === 1 ? 'Es' : 'Son'} ${HORA[h % 12]}`;
const de = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
const horas = (h, m = 'en punto') => may(`${HORA[(h + 12) % 12]} ${m}`);
const mcd = (a, b) => b ? mcd(b, a % b) : a;

export const TEXTOS = {
  formas: `
> Círculo; Cuadrado; Triángulo; Rectángulo | El círculo es redondo. El triángulo tiene 3 lados. El cuadrado, 4 iguales. El rectángulo, 2 largos y 2 cortos. | ¿Qué forma tiene %1?
una moneda | Círculo
la rueda de una bici | Círculo
un plato visto desde arriba | Círculo
una puerta | Rectángulo
un billete | Rectángulo
una hoja de papel | Rectángulo
la cara de un dado | Cuadrado
una casilla del ajedrez | Cuadrado
una porción de pizza | Triángulo
la vela de un barco pequeño | Triángulo
un botón redondo | Círculo
la pantalla de un móvil | Rectángulo
la señal de ceda el paso | Triángulo
> Círculo; Cuadrado; Triángulo; Rectángulo | Cuenta los lados y mira si son iguales. | ¿Qué figura %1?
tiene 3 lados | Triángulo
no tiene ninguna esquina | Círculo
tiene 4 lados iguales y las 4 esquinas rectas | Cuadrado
tiene 2 lados largos y 2 cortos | Rectángulo
tiene 3 esquinas | Triángulo
puede rodar | Círculo
> Sí; No | Dibújalo y cuenta los lados. | %1. ¿Es verdad?
Un triángulo tiene 3 lados | Sí
Un cuadrado tiene 3 esquinas | No
Un círculo tiene esquinas | No
Un rectángulo tiene 4 esquinas | Sí
Un cuadrado grande y uno pequeño son cuadrados los dos | Sí
Si giras un triángulo, deja de ser un triángulo | No
> x | Las figuras están en todas las cosas que ves.
¿Cuántos lados tiene un cuadrado? | 4 | 3 | 5 | 2
¿Cuántas esquinas tiene un triángulo? | 3 | 4 | 2 | 5
¿Cuántos lados tiene un rectángulo? | 4 | 3 | 2 | 6
Juntas dos cuadrados iguales, uno al lado del otro. ¿Qué figura sale? | Un rectángulo | Un círculo | Un triángulo
Doblas un cuadrado de papel de esquina a esquina. ¿Qué figura ves? | Un triángulo | Un círculo | Un cuadrado
Haces una figura con 3 palillos. ¿Cuál es? | Un triángulo | Un cuadrado | Un círculo
Haces una figura con 4 palillos iguales y esquinas rectas. ¿Cuál es? | Un cuadrado | Un triángulo | Un círculo
Una casa dibujada tiene un tejado con 3 lados. ¿Qué figura es el tejado? | Un triángulo | Un círculo | Un cuadrado
El sol de un dibujo es redondo. ¿Qué figura es? | Un círculo | Un triángulo | Un cuadrado
¿Cuál de estas cosas es redonda? | Una galleta redonda | Un libro | Una puerta | Una caja
Un cuadrado y un triángulo. ¿Cuántos lados hay en total? | 7 | 6 | 8 | 5
Dos triángulos. ¿Cuántos lados hay en total? | 6 | 3 | 5 | 8`,
  cuerpos1: `
> Esfera; Cubo; Cilindro; Cono | La esfera es redonda. El cubo tiene caras cuadradas. El cilindro es como una lata. El cono acaba en punta. | ¿Qué forma tiene %1?
una pelota de tenis | Esfera
un cubito de hielo cuadrado | Cubo
un vaso recto | Cilindro
un cono de tráfico | Cono
una bola de helado | Esfera
un rollo de cocina | Cilindro
el gorro de un mago | Cono
una caja de regalo con todas las caras cuadradas | Cubo
una pila redonda y alargada | Cilindro
una pompa de jabón | Esfera
un tambor | Cilindro
un globo terráqueo | Esfera
> Esfera; Cubo; Cilindro; Cono | Piensa en una pelota, un dado, una lata y un cucurucho. | ¿Qué forma %1?
rueda hacia todos los lados | Esfera
tiene 6 caras cuadradas | Cubo
tiene un círculo arriba y otro abajo | Cilindro
tiene un círculo abajo y una punta arriba | Cono
no tiene ninguna parte plana | Esfera
> Rueda; No rueda | Lo que tiene una parte curva puede rodar. | Empujas %1. ¿Rueda o no rueda?
una canica | Rueda
un dado | No rueda
una lata tumbada | Rueda
una caja de zapatos | No rueda
> x | Toca los objetos de casa: unos ruedan y otros no.
¿Con qué es más fácil hacer una torre? | Con cubos | Con pelotas | Con conos
Pisas la arena con la base de una lata. ¿Qué marca queda? | Un círculo | Un cuadrado | Un triángulo
Pisas la arena con un dado grande. ¿Qué marca queda? | Un cuadrado | Un círculo | Un triángulo
¿Cuántas caras tiene un dado? | 6 | 4 | 3 | 10
¿Qué cosa NO es redonda como una pelota? | Un ladrillo | Una naranja | Una canica | La Luna
Pones una bola en una rampa. ¿Qué pasa? | Baja rodando | Se queda quieta | Sube sola
Pones un cubo en una rampa muy suave. ¿Qué puede pasar? | Se queda o resbala, pero no rueda | Rueda como una pelota | Sube solo
¿Qué forma es mejor para una rueda? | Redonda | Cuadrada | En punta
La punta de un lápiz afilado, ¿a qué se parece? | A un cono | A un cubo | A una esfera`,
  reloj1: `
> Por la mañana; Por la tarde; Por la noche | El día empieza con la mañana, sigue la tarde y acaba con la noche. | ¿Cuándo haces esto normalmente: %1?
desayunar | Por la mañana
merendar | Por la tarde
cenar | Por la noche
entrar en el colegio | Por la mañana
mirar las estrellas | Por la noche
> x | La aguja corta dice la hora. La larga, en el 12, dice «en punto».
¿Qué aguja del reloj dice la hora? | La corta | La larga | Ninguna
Cuando es una hora en punto, ¿adónde señala la aguja larga? | Al 12 | Al 6 | Al 3 | Al 1
¿Qué aguja va más deprisa? | La larga | La corta | Las dos igual
¿Hasta qué número llega un reloj de agujas? | 12 | 10 | 20 | 7`,
  comparaMide: `
> Una regla; Una balanza; Un reloj; Un termómetro; Una jarra con rayas | Cada cosa se mide con su aparato. | ¿Qué necesitas para saber %1?
cuánto mide tu lápiz | Una regla
cuánto pesan tres tomates | Una balanza
cuánto dura el recreo | Un reloj
si tienes fiebre | Un termómetro
cuánta leche echas en el bizcocho | Una jarra con rayas
> El primero; El segundo | Más medidas iguales quiere decir más grande. | Dos cosas, una detrás de otra: %1. ¿Cuál es más largo?
un lápiz de 8 clips y un boli de 6 clips | El primero
un pasillo de 9 pasos y otro de 12 pasos | El segundo
un banco de 10 palmos y otro de 7 palmos | El primero
> x | Para comparar hay que medir siempre con la misma medida y empezar en el mismo sitio.
¿Cuál de estos animales es más alto? | Una jirafa | Un perro | Una oveja | Un gato
¿Cuál de estas cosas es más ancha? | Una carretera | Una puerta | Un lápiz | Una cinta
¿Cuál de estas cosas pesa menos? | Una pluma | Un zapato | Un plato | Una pelota
¿En cuál de estas cosas hay más agua? | En una piscina llena | En un cubo | En un vaso | En un charco
Ana mide más que Leo. ¿Quién es más bajo? | Leo | Ana | Son iguales
La mochila de Sara pesa más que la de Hugo. ¿Cuál pesa menos? | La de Hugo | La de Sara | Pesan igual
En una balanza de platos, un plato baja. ¿Qué tiene ese plato? | Lo que pesa más | Lo que pesa menos | Nada
La balanza de platos se queda recta. ¿Qué quiere decir? | Que pesan igual | Que está rota | Que no hay nada
Una botella llena 4 vasos y un cubo llena 20. ¿Dónde cabe más? | En el cubo | En la botella | Cabe igual
Tres lápices: uno largo, uno mediano y uno corto. ¿Cuál va en medio si los ordenas? | El mediano | El largo | El corto
Mides la mesa con tu mano y papá, con la suya. ¿Quién cuenta más manos? | Yo, que tengo la mano pequeña | Papá, que la tiene grande | Los dos igual
¿Cuál de estas cosas dura más? | Las vacaciones de verano | Un partido | Una canción | Un aplauso
¿Cuál de estas cosas tarda menos? | Parpadear | Ducharse | Comer | Dormir la siesta
Una caja grande está vacía y una pequeña está llena de piedras. ¿Cuál pesa más? | La pequeña con piedras | La grande vacía | Pesan igual
El cordón rojo mide 5 dedos y el azul mide 9. ¿Cuál es más corto? | El rojo | El azul | Miden igual
Un globo grande y una piedra pequeña. ¿Qué pesa más? | La piedra | El globo | Pesan igual
Para llenar un cubo echas 6 jarras. Quieres llenar medio cubo. ¿Cuántas jarras echas? | 3 | 6 | 12 | 2
Echas un vaso de agua en un plato ancho. ¿Hay más agua que antes? | No, hay la misma | Sí, hay más | Sí, el doble
Un tren tiene 5 vagones y otro tiene 8 iguales. ¿Cuál es más largo? | El de 8 vagones | El de 5 vagones | Son iguales
¿Cuál de estas cosas cabe en una caja de cerillas? | Una moneda | Un zapato | Un plato | Un balón`,
  pasos1: `
> x | Las órdenes se hacen en orden, una detrás de otra.
Para hacer un zumo de naranja, ¿qué va primero? | Cortar la naranja | Beberlo | Exprimirla | Fregar el vaso
Para cruzar la calle, ¿qué haces primero? | Parar y mirar | Cruzar | Llegar al otro lado
Para lavarte los dientes, ¿qué va al final? | Enjuagarte la boca | Poner la pasta | Coger el cepillo
Para mandar una carta, ¿qué va antes de cerrar el sobre? | Meter la carta | Echarla al buzón | Que llegue
Para ponerte el abrigo, ¿qué va después de meter los brazos? | Abrocharlo | Cogerlo | Guardarlo
Para dormir, ¿qué haces antes de acostarte? | Ponerme el pijama | Soñar | Despertarme
Para pintar un dibujo, ¿qué va primero? | Dibujarlo | Pintarlo | Colgarlo
Orden: «Repite 2 veces: un salto». ¿Cuántos saltos das? | 2 | 1 | 3 | 4
Orden: «Repite 4 veces: una palmada». ¿Cuántas palmadas das? | 4 | 1 | 5 | 2
Orden: «Repite 2 veces: dos pasos». ¿Cuántos pasos das? | 4 | 2 | 3 | 6
Orden: «Repite 3 veces: dos palmadas». ¿Cuántas palmadas das? | 6 | 3 | 5 | 2
Orden: «Da 3 pasos y luego 2 más». ¿Cuántos pasos das? | 5 | 3 | 2 | 6
Orden: «Avanza 4 pasos y vuelve 1 atrás». ¿A cuántos pasos estás del principio? | 3 | 4 | 5 | 1
Orden: «Si es rojo, para. Si es verde, pasa». Está verde. ¿Qué haces? | Pasar | Parar | Sentarme
Orden: «Si es rojo, para. Si es verde, pasa». Está rojo. ¿Qué haces? | Parar | Pasar | Correr
Orden: «Si hace frío, ponte el gorro». Hace frío. ¿Qué haces? | Me pongo el gorro | Me quito el abrigo | Nada
Orden: «Salta hasta que suene la campana». Suena la campana. ¿Qué haces? | Dejo de saltar | Salto más | Empiezo a saltar
Orden: «Da una vuelta entera». ¿Adónde miras al final? | Adonde miraba antes | Al otro lado | Al techo
Un robot repite: paso, giro, paso, giro… Acaba de girar. ¿Qué toca ahora? | Paso | Giro | Nada
Un robot repite: rojo, rojo, azul, rojo, rojo… ¿Qué toca ahora? | Azul | Rojo | Verde
Un robot repite: salto, palmada, vuelta, salto, palmada… ¿Qué toca ahora? | Vuelta | Salto | Palmada
El robot debe ir a la casa, que está 3 pasos delante, y solo da 2. ¿Qué le falta? | 1 paso | 2 pasos | 3 pasos
El robot ha ido a la izquierda y la flor estaba a la derecha. ¿Qué cambias? | El lado | El color | El número de robots
El robot da 5 pasos y solo tenía que dar 4. ¿Qué cambias? | Le quito 1 paso | Le pongo 1 paso más | Le cambio el color
Estas órdenes están mal: «Cierra la puerta. Entra en casa». ¿Cuál va primero? | Entra en casa | Cierra la puerta
Estas órdenes están mal: «Come el huevo. Pela el huevo». ¿Cuál va primero? | Pela el huevo | Come el huevo
¿Qué orden entiende mejor un robot? | Avanza 3 pasos | Vete por ahí | Haz algo | Ve un poquito
Quieres dar 6 palmadas con una orden corta. ¿Cuál vale? | Repite 6 veces: palmada | Repite 2 veces: palmada | Da una palmada
Para hacer la mochila, ¿qué va antes de cerrarla? | Meter los libros | Ponérmela | Salir de casa
Para poner la mesa, ¿qué va antes de los platos? | El mantel | El postre | La siesta
Para jugar a un juego nuevo, ¿qué haces primero? | Aprender las reglas | Ganar | Guardar el juego
Orden: «Toca tu nariz, tu oreja y tu pie». ¿Qué tocas en segundo lugar? | La oreja | La nariz | El pie`,
  lados: `
> Triángulo; Cuadrado; Pentágono; Hexágono; Octógono; Círculo | Cuenta los lados: 3, 4, 5, 6 u 8. El círculo no tiene ninguno. | ¿Cómo se llama la figura que %1?
tiene 5 lados | Pentágono
tiene 6 lados | Hexágono
tiene 8 lados | Octógono
tiene 3 lados | Triángulo
tiene 4 lados iguales y 4 esquinas rectas | Cuadrado
no tiene lados rectos | Círculo
es como una celda de un panal | Hexágono
es como la señal de stop | Octógono
> x | Cada esquina se llama vértice. Hay tantos vértices como lados.
¿Cuántos vértices tiene un triángulo? | 3 | 4 | 2 | 6
¿Cuántos vértices tiene un pentágono? | 5 | 6 | 4 | 3
¿Cuántos vértices tiene un hexágono? | 6 | 5 | 8 | 4
¿Cuántos vértices tiene un rectángulo? | 4 | 2 | 3 | 6
¿Cuántos lados iguales tiene un cuadrado? | 4 | 2 | 3 | 1
¿Cómo se llama la esquina de una figura? | Vértice | Lado | Centro | Borde
¿Cómo se llama cada línea recta del borde de una figura? | Lado | Vértice | Punta | Centro
¿Qué tienen igual un cuadrado y un rectángulo? | Tienen 4 lados y 4 esquinas rectas | Todos los lados iguales | Son redondos
¿Qué tienen distinto un cuadrado y un rectángulo alargado? | El rectángulo tiene lados largos y cortos | El cuadrado tiene 5 lados | El rectángulo tiene 3 esquinas
Un rombo tiene los 4 lados iguales. ¿En qué se diferencia del cuadrado? | No tiene las esquinas rectas | Tiene 5 lados | Es redondo
Con 5 palillos haces una figura cerrada, un palillo por lado. ¿Cuál es? | Un pentágono | Un cuadrado | Un triángulo | Un hexágono
Con 6 palillos iguales haces dos figuras iguales separadas. ¿Cuáles son? | Dos triángulos | Dos cuadrados | Dos círculos
Con 8 palillos haces dos figuras iguales separadas. ¿Cuáles son? | Dos cuadrados | Dos triángulos | Dos pentágonos
Cortas un rectángulo por la mitad, de lado a lado. ¿Qué puede salir? | Dos figuras de 4 lados | Dos círculos | Dos pentágonos
Un triángulo y un cuadrado. ¿Cuántos lados suman? | 7 | 6 | 8 | 9
Un pentágono y un triángulo. ¿Cuántos lados suman? | 8 | 7 | 9 | 15
Dos hexágonos. ¿Cuántos lados suman? | 12 | 6 | 10 | 16
Tres triángulos separados. ¿Cuántos lados suman? | 9 | 6 | 3 | 12
Un hexágono pierde un lado y se cierra. ¿Qué figura queda? | Un pentágono | Un octógono | Un cuadrado
¿Cuál de estas figuras tiene más lados? | El octógono | El hexágono | El pentágono | El cuadrado
¿Cuál de estas figuras tiene menos lados? | El triángulo | El cuadrado | El hexágono | El octógono
Una ventana tiene 2 lados largos y 2 cortos. ¿Qué forma tiene? | Rectángulo | Triángulo | Pentágono | Cuadrado
Una cometa tiene 4 lados. ¿Cuántos vértices tiene? | 4 | 3 | 5 | 8
Una figura está abierta y le falta un lado. ¿Es un triángulo? | No, tiene que estar cerrada | Sí, siempre
¿Pueden tener distinto tamaño dos triángulos? | Sí, y los dos son triángulos | No, todos son iguales`,
  medidas1: `
> Centímetros; Metros; Kilómetros; Kilos; Litros; Horas | Longitud: centímetros, metros o kilómetros. Peso: kilos. Líquidos: litros. Tiempo: horas. | ¿Qué unidad usas para %1?
lo que mide tu goma de borrar | Centímetros
lo largo que es un campo de fútbol | Metros
lo lejos que está otra ciudad | Kilómetros
lo que pesas tú | Kilos
el agua de una bañera | Litros
lo que dura una noche | Horas
la gasolina de un coche | Litros
lo que pesa un saco de patatas | Kilos
lo alta que es una casa | Metros
> x | 1 metro son 100 centímetros. 1 kilo son 1000 gramos. 1 hora son 60 minutos.
¿Cuántos centímetros son 2 metros? | 200 | 20 | 2 | 100
¿Cuántos centímetros son 3 metros? | 300 | 30 | 3 | 103
¿Cuántos centímetros hay en medio metro? | 50 | 5 | 100 | 20
¿Cuántos días tienen 2 semanas? | 14 | 7 | 12 | 10
¿Cuántos minutos tiene media hora? | 30 | 60 | 15 | 50
¿Cuántos minutos son 2 horas? | 120 | 60 | 100 | 200
¿Cuántas estaciones tiene un año? | 4 | 12 | 7 | 2
¿Cuántas horas tiene medio día? | 12 | 24 | 6 | 10
¿Cuál de estos puede medir 150 centímetros de alto? | Una niña | Un lápiz | Un edificio | Una hormiga
¿Cuánto mide más o menos una puerta de alta? | 2 metros | 2 centímetros | 20 metros | 2 kilómetros
¿Cuánto pesa más o menos un gato grande? | 5 kilos | 50 kilos | 500 kilos | Medio gramo
¿Cuánto mide más o menos tu dedo? | 5 centímetros | 5 metros | 50 centímetros | 1 metro
¿Cuánta agua cabe en un vaso normal? | Menos de un litro | Diez litros | Cien litros | Cinco litros
Leo mide 1 metro y 20 centímetros. ¿Cuántos centímetros mide? | 120 | 20 | 102 | 210
Una cuerda mide 100 centímetros y otra, 1 metro. ¿Cuál es más larga? | Miden igual | La primera | La segunda
Un paquete de azúcar pesa 1 kilo. ¿Cuánto pesan 4 paquetes? | 4 kilos | 1 kilo | 14 kilos | 40 kilos
Una jarra tiene 2 litros. ¿Cuántas jarras llenan un cubo de 10 litros? | 5 | 8 | 12 | 2
¿Qué es más largo, 1 metro o 80 centímetros? | 1 metro | 80 centímetros | Son iguales
¿Qué dura más, 1 hora o 50 minutos? | 1 hora | 50 minutos | Duran igual
¿Con qué mides lo que tardas en correr una vuelta? | Con un cronómetro | Con una regla | Con una balanza | Con una jarra
¿Con qué mides el largo de la clase? | Con una cinta métrica | Con una balanza | Con un reloj | Con un termómetro
Una mesa mide 90 centímetros. ¿Cuánto le falta para 1 metro? | 10 centímetros | 20 centímetros | 1 centímetro | 90 centímetros`,
  cuerpos2: `
> Cubo; Esfera; Cilindro; Cono; Pirámide | Mira si rueda, si acaba en punta y qué forma tienen sus caras. | ¿Qué cuerpo %1?
no tiene ninguna cara plana | Esfera
tiene 6 caras cuadradas iguales | Cubo
tiene dos círculos iguales, uno a cada lado | Cilindro
tiene un círculo y una punta | Cono
tiene caras con forma de triángulo que acaban en punta | Pirámide
> Cubo; Esfera; Cilindro; Cono; Pirámide | Piensa en sus caras y en si rueda. | ¿A qué cuerpo se parece %1?
la Luna | Esfera
una vela recta | Cilindro
el tejado de una torre redonda acabado en punta | Cono
la tumba de un faraón | Pirámide
un cubito de caldo cuadrado | Cubo
> x | Las caras planas se apoyan. Las partes curvas ruedan.
¿Cuántas puntas o vértices tiene un cubo? | 8 | 6 | 4 | 12
¿Cuántas puntas tiene un cono? | 1 | 0 | 2 | 4
¿Cuántos vértices tiene una esfera? | 0 | 1 | 2 | 4
¿Cuántos círculos tiene un cilindro? | 2 | 1 | 0 | 4
¿Cuál de estos cuerpos se puede apilar mejor? | El cubo | La esfera | El cono
Pones una lata de pie. ¿Rueda? | No, está sobre su cara plana | Sí, siempre rueda
Tumbas una lata. ¿Rueda? | Sí, sobre su parte curva | No, nunca rueda
Pones un cubo encima de otro igual. ¿Cuál de estas cosas parece? | Una caja alargada | Una esfera | Un cono
Mojas en pintura la cara de un dado y la pones en un papel. ¿Qué sale? | Un cuadrado | Un círculo | Un triángulo
Mojas en pintura la base de un cono y la pones en un papel. ¿Qué sale? | Un círculo | Un triángulo | Un cuadrado
Mojas en pintura un lado de una pirámide. ¿Qué sale? | Un triángulo | Un círculo | Un óvalo
Miras una lata desde arriba. ¿Qué ves? | Un círculo | Un triángulo | Un cuadrado
¿Cuál de estos objetos tiene forma de cilindro? | Un bote de tomate | Un dado | Un balón | Un libro
¿Cuál de estos objetos tiene forma de esfera? | Una canica | Una caja | Una lata | Un ladrillo`,
  medios: `
> x | Dos medios hacen uno entero. Cuatro cuartos hacen uno entero.
¿Cuántos medios kilos hacen un kilo? | 2 | 4 | 1 | 3
¿Cuántos cuartos de litro hacen un litro? | 4 | 2 | 3 | 8
¿Cuántos cuartos hacen un medio? | 2 | 4 | 1 | 3
¿Cuántos medios litros hacen 2 litros? | 4 | 2 | 3 | 6
¿Cuántos medios kilos hacen 3 kilos? | 6 | 3 | 5 | 4
¿Cuántos cuartos de kilo hacen 2 kilos? | 8 | 4 | 6 | 2
Partes una pizza en 4 trozos iguales. ¿Qué es cada trozo? | Un cuarto | Un medio | Una pizza entera
Partes una manzana en 2 trozos iguales. ¿Qué es cada trozo? | Media manzana | Un cuarto de manzana | Una manzana entera
Partes una tarta en 4 trozos iguales y te comes 2. ¿Cuánto comes? | Media tarta | Un cuarto de tarta | La tarta entera
Partes una tarta en 4 trozos iguales y te comes 1. ¿Cuánto queda? | Tres cuartos | Un cuarto | La mitad
Partes un bocadillo en 2 trozos, uno grande y otro pequeño. ¿Son dos medios? | No, los medios son iguales | Sí, porque hay dos trozos
Medio litro de agua más medio litro de agua. ¿Cuánto es? | 1 litro | 2 litros | Medio litro
Un cuarto de kilo más un cuarto de kilo. ¿Cuánto es? | Medio kilo | 1 kilo | Un cuarto de kilo
Medio kilo más un cuarto de kilo. ¿Cuánto es? | Tres cuartos de kilo | 1 kilo | Medio kilo
Tienes 1 kilo de arroz y gastas medio. ¿Cuánto queda? | Medio kilo | Un cuarto de kilo | 1 kilo
Tienes 1 litro de leche y bebes un cuarto. ¿Cuánto queda? | Tres cuartos de litro | Medio litro | Un cuarto de litro
¿Qué es más: medio litro o un cuarto de litro? | Medio litro | Un cuarto de litro | Es lo mismo
¿Qué es más: tres cuartos de kilo o medio kilo? | Tres cuartos de kilo | Medio kilo | Es lo mismo
¿Qué es más: dos medios litros o un litro? | Es lo mismo | Dos medios litros | Un litro
¿Cuánto es la mitad de 10 fresas? | 5 | 2 | 10 | 20
¿Cuánto es la mitad de 12 huevos? | 6 | 4 | 3 | 12
¿Cuánto es la mitad de 20 cromos? | 10 | 5 | 2 | 20
¿Cuánto es la cuarta parte de 8 uvas? | 2 | 4 | 8 | 1
¿Cuánto es la cuarta parte de 12 galletas? | 3 | 4 | 6 | 2
¿Cuánto es la cuarta parte de 20 canicas? | 5 | 10 | 4 | 2
Media docena de huevos, ¿cuántos huevos son? | 6 | 12 | 2 | 10
Media hora, ¿cuántos minutos son? | 30 | 15 | 60 | 50
Un cuarto de hora, ¿cuántos minutos son? | 15 | 30 | 4 | 25
Una botella está llena hasta la mitad. ¿Cuánto falta para llenarla? | La otra mitad | Un cuarto | Nada
¿Cuál de estas cosas puede pesar un cuarto de kilo? | Un paquete de café | Un perro | Una bici | Un coche
Repartes un litro de zumo en 4 vasos iguales. ¿Cuánto hay en cada vaso? | Un cuarto de litro | Medio litro | Un litro`,
  simetria: `
> Tiene dos mitades iguales; No tiene dos mitades iguales | Imagina una línea de arriba abajo por el centro. | Doblas %1 por el centro, de arriba abajo. ¿Qué pasa?
la letra M | Tiene dos mitades iguales
la letra G | No tiene dos mitades iguales
la letra T | Tiene dos mitades iguales
la letra R | No tiene dos mitades iguales
la letra O | Tiene dos mitades iguales
la letra J | No tiene dos mitades iguales
la letra V | Tiene dos mitades iguales
el dibujo de un vaso sin asa | Tiene dos mitades iguales
el dibujo de una cara mirando de frente | Tiene dos mitades iguales
el dibujo de un pez visto de lado | No tiene dos mitades iguales
el número 5 | No tiene dos mitades iguales
el número 0 | Tiene dos mitades iguales
> x | En una figura simétrica, un lado es como el reflejo del otro.
Doblas un papel, pintas una mancha en un lado y lo aprietas. ¿Qué sale en el otro lado? | La misma mancha, al revés | Nada | Un cuadrado
Media mariposa tiene 3 puntos en su ala. ¿Cuántos puntos tiene la mariposa entera, si es simétrica? | 6 | 3 | 9 | 4
Media casa simétrica tiene 2 ventanas. ¿Cuántas tiene la casa entera? | 4 | 2 | 3 | 6
Un lado de una figura simétrica es rojo y verde. ¿De qué colores es el otro? | Rojo y verde | Solo azul | Blanco
¿Cómo se llama la línea por la que doblas una figura simétrica? | Eje de simetría | Lado | Borde | Esquina
Te miras al espejo y levantas la mano derecha. ¿Qué lado del espejo la levanta? | El mismo lado, enfrente de tu mano | El lado contrario | Ninguno
¿Cuál de estas cosas tiene dos mitades iguales? | Unas gafas | Un zapato | Una tetera | Un guante
¿Cuál de estas cosas NO tiene dos mitades iguales? | Un zapato | Un plato redondo | Una camiseta lisa | Un corazón
Doblas un cuadrado de papel por la mitad y cortas un pico del doblez. Al abrirlo, ¿qué hay? | Un agujero igual por los dos lados | Dos papeles | Nada
Dibujas medio árbol pegado al eje. ¿Qué te falta para acabarlo? | La otra mitad, como en un espejo | Otro árbol entero | Nada
¿Se puede doblar un círculo por muchos sitios y que coincida? | Sí, siempre que pase por el centro | No, solo por uno | No, nunca coincide
Un muñeco simétrico tiene un botón en el eje. ¿Cuántos botones ves en total? | 1 | 2 | 0 | 4`,
  cuerpos: `
> Cubo; Esfera; Cilindro; Cono; Pirámide; Prisma | Mira si rueda, cuántas bases tiene y si acaba en punta. | ¿Qué cuerpo %1?
tiene dos bases iguales y las otras caras son rectángulos | Prisma
tiene una base y todas las demás caras son triángulos | Pirámide
rueda en cualquier dirección | Esfera
tiene dos bases redondas | Cilindro
tiene una base redonda y una punta | Cono
> Paralelas; Perpendiculares | Paralelas: nunca se juntan. Perpendiculares: se cruzan con esquinas rectas. | ¿Cómo son %1?
los dos raíles de una vía recta | Paralelas
las líneas de una cruz | Perpendiculares
las dos orillas de una calle recta | Paralelas
las cuerdas de una guitarra | Paralelas
los brazos de una letra L | Perpendiculares
los renglones del cuaderno | Paralelas
el suelo y una pared recta | Perpendiculares
las líneas de un signo más | Perpendiculares
> x | Caras, aristas y vértices sirven para describir un cuerpo.
¿Qué son las caras de un cubo? | Sus lados planos | Sus esquinas | Sus líneas | Su interior
¿Qué es una arista? | La línea donde se juntan dos caras | Una esquina | Una cara | Un círculo
¿Qué es un vértice en un cubo? | Una esquina | Una cara | Una línea larga | El centro
¿Qué forma tienen las caras de los lados de una pirámide? | Triángulos | Círculos | Cuadrados | Óvalos
¿Qué cuerpo es una caja de cereales? | Un prisma | Una pirámide | Un cono | Una esfera
¿Cuántas aristas rectas tiene un cilindro? | 0 | 2 | 4 | 12
¿Cuántas caras tiene una caja de zapatos? | 6 | 4 | 8 | 12
Pegas dos cubos iguales por una cara. ¿Qué cuerpo sale? | Un prisma alargado | Una pirámide | Una esfera | Un cono
¿Cuál de estos cuerpos no puede rodar? | La pirámide | El cono | El cilindro | La esfera
Dos calles que se cruzan formando una cruz, ¿cuántas esquinas rectas forman? | 4 | 2 | 1 | 8
Dos rectas están siempre a 3 cuadraditos una de otra. ¿Se cortarán? | No, son paralelas | Sí, muy lejos | Sí, en dos puntos
Con palillos y bolas de plastilina haces un cubo. ¿Cuántas bolas necesitas? | 8 | 6 | 12 | 4
Con palillos y bolas de plastilina haces un cubo. ¿Cuántos palillos necesitas? | 12 | 8 | 6 | 4
Una pirámide tiene la base cuadrada. ¿Cuántos triángulos tiene? | 4 | 3 | 5 | 1`,
  poligonos: `
> Triángulo; Cuadrilátero; Pentágono; Hexágono; Octógono | 3 lados, triángulo; 4, cuadrilátero; 5, pentágono; 6, hexágono; 8, octógono. | ¿Cómo se llama un polígono con %1?
3 vértices | Triángulo
4 vértices | Cuadrilátero
5 vértices | Pentágono
6 vértices | Hexágono
8 vértices | Octógono
> Es un polígono; No es un polígono | Un polígono es una figura cerrada con todos los lados rectos. | ¿Es un polígono %1?
un círculo | No es un polígono
un rombo | Es un polígono
una figura abierta con tres lados | No es un polígono
una figura cerrada con siete lados rectos | Es un polígono
un corazón con curvas | No es un polígono
> x | En un polígono hay los mismos lados que vértices y que ángulos.
¿Qué figura tiene los 4 lados iguales, pero no las esquinas rectas? | Rombo | Rectángulo | Triángulo | Círculo
¿Qué es el perímetro de un polígono? | Lo que mide todo su borde | Lo que hay dentro | Su número de lados | Su color
Un cuadrado tiene lados de 3 cm. ¿Cuántos centímetros mide su perímetro? | 12 | 9 | 6 | 7
Un triángulo tiene lados de 4, 5 y 6 cm. ¿Cuántos centímetros mide su perímetro? | 15 | 9 | 11 | 20
Un hexágono tiene todos los lados de 2 cm. ¿Cuántos centímetros mide su perímetro? | 12 | 8 | 6 | 10
Cortas un cuadrado por la mitad, con un corte igual de largo que un lado. ¿Qué sale? | Dos rectángulos | Dos círculos | Dos pentágonos
Juntas dos triángulos iguales con una esquina recta. ¿Cuál de estas figuras puedes formar? | Un rectángulo | Un círculo | Un octógono
Cortas una esquina de un cuadrado. ¿Cuántos lados tiene ahora? | 5 | 4 | 3 | 6
Cortas una esquina de un triángulo. ¿Cuántos lados tiene ahora? | 4 | 3 | 2 | 6
¿Cuál de estas figuras tiene curvas? | El círculo | El rombo | El pentágono | El hexágono
¿Cuál es el polígono con menos lados que puede haber? | El triángulo | El cuadrado | El pentágono
¿Puede haber un polígono de 2 lados? | No, no se podría cerrar | Sí, muy pequeño
¿Qué polígono ves en un panal de abejas? | Hexágono | Triángulo | Octógono | Pentágono`,
  ejes: `
> Una simetría; Una traslación | Simetría: como en un espejo. Traslación: se mueve sin girar ni cambiar. | ¿Qué es esto: %1?
la huella de un sello, repetida en fila | Una traslación
una montaña reflejada en un lago | Una simetría
un ascensor que sube recto | Una traslación
las dos alas de una mariposa | Una simetría
un cajón que se abre | Una traslación
una mancha de pintura al doblar el papel | Una simetría
una cenefa con la misma flor una y otra vez | Una traslación
> Uno; Dos; Tres; Cuatro; Ninguno; Muchísimos | Busca por cuántas líneas se puede doblar y que coincida. | ¿Cuántos ejes de simetría tiene %1?
la letra A | Uno
la letra H | Dos
un triángulo equilátero | Tres
un círculo | Muchísimos
la letra F | Ninguno
un corazón | Uno
un rombo que no es cuadrado | Dos
> x | Una figura simétrica se puede doblar por su eje y las dos partes coinciden.
Un punto está a 2 cuadraditos del eje. ¿A cuántos cuadraditos está su simétrico? | 2 | 4 | 1 | 0
Trasladas un triángulo 5 cuadraditos a la derecha. ¿Qué tamaño tiene? | El mismo | Es más grande | Es más pequeño
Trasladas un cuadrado 3 cuadraditos y luego 4 más hacia el mismo lado. ¿Cuántos se ha movido? | 7 | 3 | 4 | 12
Trasladas una flecha que apunta hacia arriba. ¿Hacia dónde apunta después? | Hacia arriba | Hacia abajo | Hacia un lado
Reflejas en un espejo de pie una flecha que apunta a la derecha. ¿Hacia dónde apunta? | Hacia la izquierda | Hacia la derecha | Hacia arriba
Media figura tiene 4 cuadraditos pintados a un lado del eje. ¿Cuántos tiene la figura entera? | 8 | 4 | 6 | 2
¿Cuál de estas letras tiene un eje de simetría tumbado, de lado a lado? | B | F | G | J
¿Cuál de estas palabras se lee igual en un espejo de pie? | OTTO | LUNA | PERA | LUZ
¿Cuál de estas señales tiene un eje de simetría? | Ceda el paso | Una flecha torcida | Una letra R
Un dibujo y su simétrico, ¿tienen los mismos lados? | Sí, los mismos | No, uno más | No, la mitad
¿Qué pasa si doblas un rectángulo alargado por su diagonal? | Las partes no coinciden | Las partes coinciden | Sale un círculo
Dibujas un eje y un lado de una torre de 6 de alto. ¿Cómo de alto es el otro lado? | 6 | 3 | 12 | 5
Mueves una ficha de damas de una casilla a otra sin girarla. ¿Qué movimiento es? | Una traslación | Una simetría | Un giro
¿Qué movimiento hacen las agujas del reloj? | Un giro | Una traslación | Una simetría
¿Cuántas veces puedes trasladar una figura? | Todas las que quieras | Solo una | Ninguna
Un eje parte una cara dibujada de frente. ¿Qué parte del dibujo está justo en el eje? | La nariz | Una oreja | Un ojo
¿Cuál de estos números tiene dos ejes de simetría? | 8 | 3 | 5 | 7
Reflejas un número 3 en un espejo de pie. ¿Se ve igual? | No, se ve al revés | Sí, igual`,
  rectas4: `
> Paralelas; Perpendiculares; Oblicuas | Paralelas: no se cortan. Perpendiculares: se cortan en ángulo recto. Oblicuas: se cortan, pero sin ángulo recto. | ¿Cómo son estas líneas: %1?
los peldaños de una escalera de mano | Paralelas
el mástil recto de un barco y el horizonte | Perpendiculares
las líneas de una letra X | Oblicuas
las líneas de una letra T | Perpendiculares
los carriles de una piscina | Paralelas
las líneas de una letra V | Oblicuas
los lados cortos de una puerta | Paralelas
las agujas del reloj a las nueve en punto | Perpendiculares
las agujas del reloj a la una en punto | Oblicuas
> Recta; Semirrecta; Segmento | La recta no tiene principio ni fin; la semirrecta tiene principio; el segmento, los dos. | ¿Qué es una línea recta que %1?
va del punto A al punto B y se para | Segmento
no empieza ni acaba nunca | Recta
sale del punto A y no acaba | Semirrecta
> Ángulo agudo; Ángulo recto; Ángulo obtuso; Ángulo llano | Agudo: menos de 90 grados. Recto: 90. Obtuso: más de 90. Llano: 180. | ¿Cómo se llama un ángulo de %1 grados?
30 | Ángulo agudo
90 | Ángulo recto
120 | Ángulo obtuso
180 | Ángulo llano
75 | Ángulo agudo
> x | Las rectas y los ángulos están en calles, muebles y relojes.
¿Cuántos ángulos rectos forman dos rectas perpendiculares al cruzarse? | 4 | 2 | 1 | 3
¿En cuántos puntos se cortan dos rectas paralelas? | 0 | 1 | 2 | 4
¿En cuántos puntos se cortan dos rectas perpendiculares? | 1 | 0 | 2 | 4
¿Cuántos pares de lados paralelos tiene un rectángulo? | 2 | 1 | 4 | 0
¿Cuántos pares de lados paralelos tiene un trapecio? | 1 | 2 | 0 | 4
¿Con qué instrumento mides los grados de un ángulo? | Con el transportador | Con el compás | Con la balanza | Con el reloj
La calle A es paralela a la B, y la B es paralela a la C. ¿Cómo son la A y la C? | Paralelas | Perpendiculares | Oblicuas
La calle A es perpendicular a la B y la C es paralela a la B. ¿Cómo son la A y la C? | Perpendiculares | Paralelas | Oblicuas
Dos rectas paralelas están a 4 cm. ¿A cuántos centímetros están un poco más adelante? | 4 | 8 | 0 | 2
¿Cómo se llama el punto donde se juntan los dos lados de un ángulo? | Vértice | Centro | Radio | Arco
Si alargas los lados de un ángulo, ¿qué le pasa al ángulo? | Mide lo mismo | Se hace más grande | Se hace más pequeño
¿Cuántos segmentos hay en el borde de un pentágono? | 5 | 4 | 6 | 1
¿Qué dibujas deslizando la escuadra sobre el cartabón? | Rectas paralelas | Un círculo | Una curva
¿Cuál de estas letras tiene dos líneas paralelas? | H | L | T | V
¿Cuál de estas letras tiene dos líneas perpendiculares? | L | V | X | O`,
  logica4: `
> x | Lee despacio, apunta lo que sabes y prueba.
Pienso un número. Le sumo 5 y sale 12. ¿Cuál es? | 7 | 17 | 5 | 8
Pienso un número, lo multiplico por 3 y sale 27. ¿Cuál es? | 9 | 24 | 30 | 6
Soy impar, mayor que 10 y menor que 14, y no soy el 11. ¿Quién soy? | 13 | 12 | 15 | 9
Tengo dos cifras que suman 5. Soy mayor que 40 y acabo en 1. ¿Quién soy? | 41 | 14 | 50 | 32
Soy el doble de 8 y la mitad de 32. ¿Quién soy? | 16 | 8 | 24 | 64
Si ayer fue lunes, ¿qué día es mañana? | Miércoles | Martes | Jueves | Domingo
Si mañana es viernes, ¿qué día fue ayer? | Miércoles | Jueves | Martes | Sábado
Hoy es jueves. ¿Qué día será dentro de 8 días? | Viernes | Jueves | Sábado | Miércoles
Eva tiene más cromos que Leo, y Leo más que Omar. ¿Quién tiene más? | Eva | Leo | Omar
En una carrera, Ana llega antes que Hugo y después que Sara. ¿Quién gana? | Sara | Ana | Hugo
Tengo 3 hermanas y cada una tiene un hermano, que soy yo. ¿Cuántos hijos somos? | 4 | 6 | 3 | 7
Hay 5 pájaros en una rama y se van 2. Luego vuelve 1. ¿Cuántos hay? | 4 | 3 | 2 | 6
Un padre tiene 30 años más que su hija. La hija tiene 9. ¿Cuántos tiene el padre? | 39 | 21 | 30 | 40
Dentro de 4 años tendré 13. ¿Cuántos años tengo? | 9 | 17 | 10 | 8
En un garaje hay coches y motos: 3 vehículos y 10 ruedas. ¿Cuántos coches hay? | 2 | 1 | 3 | 0
En un corral hay 4 animales, gallinas y ovejas, y 12 patas. ¿Cuántas ovejas hay? | 2 | 1 | 3 | 4
Pones una farola cada 10 metros en una calle de 40, también en las dos puntas. ¿Cuántas farolas hay? | 5 | 4 | 6 | 3
Subes del piso 1 al 4. ¿Cuántos pisos subes? | 3 | 4 | 5 | 2
Un reloj da una campanada por hora: a las 3, tres. ¿Cuántas da entre la 1, las 2 y las 3 juntas? | 6 | 3 | 5 | 9
Todos los perros de la calle ladran. Tor es un perro de la calle. ¿Qué sabes? | Que Tor ladra | Que Tor muerde | Que Tor es negro | Nada
Algunos niños de la clase nadan. Iker es de la clase. ¿Qué sabes? | Puede que nade o puede que no | Seguro que nada | Seguro que no nada
Tres amigos se dan un abrazo, cada uno con todos. ¿Cuántos abrazos hay? | 3 | 6 | 9 | 2
Tienes 2 camisetas y 3 pantalones. ¿De cuántas formas te vistes? | 6 | 5 | 3 | 8
¿Qué número sigue? 1, 2, 4, 7, 11… | 16 | 15 | 14 | 22
¿Qué número sigue? 50, 45, 41, 38… | 36 | 35 | 37 | 34
Tres cajas pesan lo mismo que 12 kilos. ¿Cuántos kilos pesan 2 cajas? | 8 | 4 | 6 | 10
Una manzana pesa como 2 ciruelas. ¿Cuántas ciruelas pesan como 3 manzanas? | 6 | 5 | 3 | 2
Un libro tiene las páginas 10 a 15 rotas. ¿Cuántas páginas están rotas? | 6 | 5 | 10 | 15
Leo está en el centro de una fila de 9 niños. ¿Cuántos tiene delante? | 4 | 5 | 9 | 3
En una fila, Nora es la quinta por delante y la quinta por detrás. ¿Cuántos hay? | 9 | 10 | 5 | 11
Un pastel se corta con 2 cortes rectos que se cruzan. ¿Cuántos trozos salen? | 4 | 2 | 3 | 8
Con las cifras 3, 7 y 1, ¿cuál es el número más grande que puedes hacer? | 731 | 713 | 371 | 137`,
  triangulos: `
> Equilátero; Isósceles; Escaleno | Equilátero: tres lados iguales. Isósceles: dos. Escaleno: ninguno. | ¿Qué triángulo tiene lados de %1?
5, 5 y 5 cm | Equilátero
4, 4 y 6 cm | Isósceles
3, 5 y 7 cm | Escaleno
8, 8 y 3 cm | Isósceles
6, 7 y 9 cm | Escaleno
> Agudo; Recto; Obtuso; Llano | Agudo: menos de 90 grados. Recto: 90. Obtuso: entre 90 y 180. Llano: 180. | ¿Qué clase de ángulo mide %1 grados?
45 | Agudo
90 | Recto
135 | Obtuso
180 | Llano
100 | Obtuso
89 | Agudo
> x | En un círculo el diámetro mide dos radios. Los ángulos de un triángulo suman 180 grados.
¿Cuántos grados suman los tres ángulos de un triángulo? | 180 | 90 | 360 | 100
¿Cuántos ángulos tiene un triángulo? | 3 | 4 | 2 | 6
¿Cuántas diagonales tiene un rectángulo? | 2 | 4 | 1 | 0
¿Cuántos grados giras si das media vuelta? | 180 | 90 | 360 | 45
¿Cuántos grados giras si das un cuarto de vuelta? | 90 | 180 | 45 | 25
¿Cuántos ángulos rectos hacen una vuelta completa? | 4 | 2 | 3 | 1
¿Cuántos ángulos rectos caben en un ángulo llano? | 2 | 1 | 4 | 3
El radio de un círculo mide 3 cm. ¿Cuántos centímetros mide el diámetro? | 6 | 3 | 9 | 1
El diámetro de un plato mide 20 cm. ¿Cuántos centímetros mide el radio? | 10 | 40 | 20 | 5
¿Cómo se llama el borde del círculo? | Circunferencia | Radio | Diámetro | Vértice
¿Cómo se llama el punto de en medio del círculo? | Centro | Vértice | Arco | Lado
Un triángulo equilátero tiene 15 cm de perímetro. ¿Cuántos centímetros mide cada lado? | 5 | 3 | 15 | 45
Un triángulo isósceles tiene dos lados de 7 cm y uno de 4. ¿Cuántos centímetros mide su perímetro? | 18 | 11 | 14 | 28
Un triángulo tiene un ángulo recto. ¿Cómo se llama? | Rectángulo | Equilátero | Redondo | Llano
Con tres palillos iguales, ¿qué triángulo haces? | Equilátero | Isósceles | Escaleno
¿Cuántos ejes de simetría tiene un triángulo escaleno? | 0 | 1 | 2 | 3
Cortas un cuadrado por una diagonal. ¿Qué triángulos salen? | Dos iguales, con dos lados iguales cada uno | Dos con los tres lados iguales | Dos distintos
¿Cuántos radios puedes dibujar en un círculo? | Todos los que quieras | Solo 1 | Solo 2 | Solo 4
A las seis en punto, ¿qué ángulo forman las agujas del reloj? | Llano | Recto | Agudo | Ninguno
La esquina de un libro, ¿qué ángulo forma? | Recto | Agudo | Obtuso | Llano`,
  figuras4: `
> Regular; Irregular | Regular: todos los lados y todos los ángulos iguales. | ¿Es regular o irregular %1?
un cuadrado | Regular
un rectángulo alargado | Irregular
un triángulo con lados de 3, 4 y 5 cm | Irregular
una celda de panal con todo igual | Regular
> x | Los polígonos se nombran por su número de lados.
¿Cuántas diagonales tiene un pentágono? | 5 | 4 | 3 | 10
¿Cuántas diagonales salen de un vértice de un cuadrado? | 1 | 2 | 0 | 4
¿Cuántos lados tiene un heptágono? | 7 | 6 | 8 | 5
¿Cuántos lados tiene un decágono? | 10 | 12 | 8 | 9
¿Qué cuadrilátero tiene todos los lados y ángulos iguales? | El cuadrado | El rombo | El trapecio | El rectángulo
¿Qué tienen en común el cuadrado y el rombo? | Los cuatro lados iguales | Los cuatro ángulos rectos | Ningún lado paralelo
¿Qué tienen en común el cuadrado y el rectángulo? | Los cuatro ángulos rectos | Los cuatro lados iguales siempre | Ningún ángulo recto
¿Un cuadrado es también un cuadrilátero? | Sí, tiene cuatro lados | No, es otra cosa
¿Todos los cuadriláteros son cuadrados? | No, hay rombos, rectángulos y más | Sí, todos
¿Cuál de estas figuras NO es un cuadrilátero? | Pentágono | Trapecio | Rombo | Rectángulo
Un polígono regular de 5 lados tiene un lado de 4 cm. ¿Cuántos centímetros mide el perímetro? | 20 | 9 | 16 | 25
Un hexágono regular tiene 30 cm de perímetro. ¿Cuántos centímetros mide cada lado? | 5 | 6 | 24 | 3
Partes un hexágono regular desde el centro hasta sus vértices. ¿Cuántos triángulos salen? | 6 | 3 | 5 | 12
Juntas dos triángulos equiláteros iguales por un lado. ¿Qué figura sale? | Un rombo | Un cuadrado | Un trapecio | Un pentágono
Cortas un pentágono con una diagonal. ¿Qué sale? | Un triángulo y un cuadrilátero | Dos triángulos | Dos pentágonos
¿Qué polígono tiene tantos lados como dedos hay en una mano? | Pentágono | Hexágono | Cuadrado | Octógono
¿Qué polígono tiene el doble de lados que un triángulo? | Hexágono | Pentágono | Cuadrado | Octógono
¿Qué polígono tiene el doble de lados que un cuadrado? | Octógono | Hexágono | Pentágono | Triángulo
Una señal de stop es un polígono regular. ¿Cuántos lados iguales tiene? | 8 | 6 | 5 | 10
¿Puede un polígono tener más vértices que lados? | No, tiene los mismos | Sí, uno más | Sí, el doble`,
  cuerpos4: `
> Prisma; Pirámide; Cilindro; Cono; Esfera | Prisma y pirámide tienen todas las caras planas. Los otros tres son cuerpos redondos. | ¿Qué cuerpo es %1?
una tienda de campaña con un triángulo delante y otro igual detrás | Prisma
un silo recto con techo plano y redondo | Cilindro
una caja de bombones hexagonal | Prisma
un embudo sin tubo | Cono
> Cuerpo redondo; Poliedro | Un poliedro tiene todas las caras planas. | ¿Es un cuerpo redondo o un poliedro %1?
el cilindro | Cuerpo redondo
el prisma | Poliedro
la esfera | Cuerpo redondo
la pirámide | Poliedro
el cubo | Poliedro
el cono | Cuerpo redondo
> x | El nombre de un prisma o de una pirámide lo da la forma de su base.
¿Cuántas caras laterales tiene una pirámide de base pentagonal? | 5 | 6 | 4 | 10
¿Cuántas bases tiene un prisma? | 2 | 1 | 0 | 6
¿Cuántas bases tiene una pirámide? | 1 | 2 | 0 | 4
Un prisma tiene bases con 5 lados. ¿Cómo se llama? | Prisma pentagonal | Prisma triangular | Pirámide pentagonal | Prisma hexagonal
Una pirámide tiene 4 caras en total. ¿Cómo es su base? | Un triángulo | Un cuadrado | Un pentágono | Un círculo
En el desarrollo de un cubo, ¿cuántos cuadrados hay? | 6 | 4 | 5 | 8
En el desarrollo de un prisma triangular, ¿cuántos triángulos hay? | 2 | 1 | 3 | 4
En el desarrollo de un prisma triangular, ¿cuántos rectángulos hay? | 3 | 2 | 4 | 6
¿Qué hay en el desarrollo de un cilindro? | Un rectángulo y dos círculos | Dos rectángulos | Tres círculos
¿Qué cara de una pirámide es distinta de las otras, si no es de base triangular? | La base | La de delante | Ninguna
¿Cómo se llama la punta de arriba de una pirámide? | Vértice | Arista | Base | Cara`,
  mover4: `
> Se traslada; Se refleja; Gira | Trasladar es mover recto. Reflejar, dar la vuelta como en un espejo. Girar, dar vueltas alrededor de un punto. | ¿Qué movimiento hace %1?
un vagón en una vía recta | Se traslada
el aspa de un molino | Gira
una puerta que se abre | Gira
tu cara en el espejo | Se refleja
una caja en una cinta transportadora recta | Se traslada
el paisaje en el agua de un lago | Se refleja
> A2; A3; B1; B2; B4; C1; C2; C3; C4; D1; D3 | La letra dice la columna y el número, la fila. A la derecha sube la letra; hacia abajo sube el número. | Las columnas van de la A a la D y las filas, de 1 a 4 hacia abajo. ¿Adónde llega una ficha %1?
que sale de A1 y baja 2 | A3
que sale de A1 y va 1 a la derecha | B1
que sale de C4 y sube 3 | C1
que sale de D3 y va 2 a la izquierda | B3 | B2 | C3 | D1 | Dos columnas antes de la D está la B. La fila no cambia.
que sale de B2 y va 1 a la derecha y 2 abajo | C4
que sale de A4 y va 2 a la derecha y sube 2 | C2
que sale de D1 y va 1 a la izquierda y baja 2 | C3
> x | Al trasladar o reflejar, una figura no cambia de tamaño ni de forma.
Trasladas una figura y luego la vuelves a trasladar al mismo sitio de antes. ¿Qué ha cambiado? | Nada | El tamaño | La forma
Reflejas una figura dos veces en el mismo espejo. ¿Cómo queda? | Como al principio | Al revés | Más pequeña
Trasladas un cuadrado de 5 cm de lado. ¿Cuántos centímetros mide su lado ahora? | 5 | 10 | 0 | 25
Un punto está a 4 casillas del eje. ¿A cuántas casillas está de su reflejo? | 8 | 4 | 2 | 0
Un punto está justo en el eje. ¿Dónde está su reflejo? | En el mismo sitio | Al otro lado | No tiene
Escribes «p» y la reflejas en un espejo de pie. ¿Qué letra parece? | q | b | d | p
Escribes «b» y la reflejas en un espejo tumbado debajo. ¿Qué letra parece? | p | d | q | b
¿Cuál de estas letras se ve igual en un espejo de pie? | M | N | R | S
Una flecha señala abajo y tiene un espejo de pie al lado. ¿Adónde señala el reflejo? | Abajo | Arriba | A la izquierda
Giras media vuelta una flecha que señala arriba. ¿Adónde señala? | Abajo | Arriba | A la derecha
Giras un cuarto de vuelta, como el reloj, una flecha que señala arriba. ¿Adónde señala? | A la derecha | A la izquierda | Abajo
Trasladas una figura 3 a la derecha y 3 a la izquierda. ¿Dónde queda? | Donde estaba | 6 a la derecha | 3 a la izquierda
¿Cuántos ejes de simetría tiene un pentágono regular? | 5 | 1 | 2 | 10
¿Cuántos ejes de simetría tiene un hexágono regular? | 6 | 3 | 2 | 1
Una cenefa repite el dibujo cada 4 casillas. ¿A cuántas casillas está el tercer dibujo del primero? | 8 | 4 | 12 | 3
¿Qué le pasa al perímetro de una figura al reflejarla? | No cambia | Se dobla | Se hace la mitad
¿Qué usas para comprobar que una figura es simétrica? | Un espejo o doblar el papel | Una balanza | Un reloj
Una letra E mira a la derecha. En un espejo de pie, ¿adónde mira? | A la izquierda | A la derecha | Hacia arriba`,
  logica5: `
> x | Dibuja, haz una tabla o prueba con números más pequeños.
Pienso un número, lo doblo y le sumo 6. Sale 20. ¿Cuál es? | 7 | 13 | 14 | 10
Tres números seguidos suman 24. ¿Cuál es el del medio? | 8 | 7 | 9 | 12
Dos números suman 30 y uno es el doble del otro. ¿Cuál es el pequeño? | 10 | 15 | 20 | 5
Dos números suman 20 y se diferencian en 4. ¿Cuál es el mayor? | 12 | 16 | 10 | 8
En un corral hay gallinas y conejos: 10 cabezas y 28 patas. ¿Cuántos conejos hay? | 4 | 6 | 5 | 8
En un aparcamiento hay coches y motos: 8 vehículos y 26 ruedas. ¿Cuántos coches hay? | 5 | 3 | 6 | 4
¿Cuántos cuadrados hay en un tablero de 3 por 3, contando de todos los tamaños? | 14 | 9 | 10 | 13
Un nenúfar dobla su tamaño cada día y tapa el estanque el día 20. ¿Qué día tapaba la mitad? | El día 19 | El día 10 | El día 15 | El día 18
En un cajón a oscuras hay calcetines rojos, azules y verdes. ¿Cuántos sacas para tener seguro dos iguales? | 4 | 3 | 2 | 6
En una carrera adelantas al último. ¿Es posible? | No, si es el último nadie va detrás | Sí, y vas primero | Sí, y vas penúltimo
Un tronco se corta en 6 trozos. Cada corte tarda 2 minutos. ¿Cuántos minutos tarda? | 10 | 12 | 6 | 8
Hay 10 farolas en fila separadas 5 metros. ¿Cuántos metros hay de la primera a la última? | 45 | 50 | 40 | 55
Un libro abierto muestra dos páginas que suman 81. ¿Cuál es la mayor? | 41 | 40 | 42 | 80
¿Qué número sigue? 1, 4, 9, 16, 25… | 36 | 30 | 35 | 34
¿Qué número sigue? 2, 6, 12, 20, 30… | 42 | 40 | 36 | 44
¿Qué número sigue? 1, 1, 2, 3, 5, 8… | 13 | 11 | 10 | 16
Ningún pez tiene pelo. Coco tiene pelo. ¿Qué sabes de Coco? | Que no es un pez | Que es un pez | Que es un perro
Si llueve, llevo botas. Hoy no llevo botas. ¿Qué sabes? | Que no llueve | Que llueve | Que hace frío
Si llueve, llevo botas. Hoy llevo botas. ¿Qué sabes? | Nada seguro: puedo llevarlas por gusto | Que llueve seguro | Que no llueve
Ana, Leo y Eva tienen un perro, un gato y un pez. Ana no tiene perro ni pez. ¿Qué tiene Ana? | Un gato | Un perro | Un pez
Ana, Leo y Eva tienen un perro, un gato y un pez. Ana tiene el gato y Leo no tiene el pez. ¿Quién tiene el pez? | Eva | Leo | Ana
Con jarras de 3 y 5 litros, llenas la de 3 y la echas en la de 5. ¿Cuántos litros caben aún en la de 5? | 2 | 5 | 3 | 1
Cinco amigos se saludan una vez cada uno con todos. ¿Cuántos saludos hay? | 10 | 20 | 5 | 25
Un caracol sube 4 metros de día y baja 3 de noche. El muro mide 6. ¿Qué día llega arriba? | El día 3 | El día 6 | El día 2 | El día 4
Juan es el padre de Eva. Eva es la madre de Leo. ¿Qué es Juan de Leo? | Su abuelo | Su tío | Su hermano | Su primo
Tres gatos cazan 3 ratones en 3 minutos. ¿Cuántos gatos cazan 100 ratones en 100 minutos? | 3 | 100 | 33 | 9
Una balanza está en equilibrio: 2 peras pesan como 6 fresas. ¿Cuántas fresas pesan como 1 pera? | 3 | 4 | 12 | 2
Un reloj se atrasa 5 minutos cada hora. ¿Cuántos minutos se atrasa en 6 horas? | 30 | 11 | 25 | 60
¿Cuántos cortes rectos hacen falta, como mínimo, para partir una tarta redonda en 6 porciones iguales? | 3 | 6 | 5 | 2
Tengo 5 monedas que suman 1 € y son todas iguales. ¿De cuántos céntimos es cada una? | 20 | 10 | 50 | 5
El 1 de mayo es lunes. ¿Qué día de la semana es el 15 de mayo? | Lunes | Martes | Domingo | Viernes
Un número es múltiplo de 3 y de 4, y está entre 30 y 40. ¿Cuál es? | 36 | 33 | 32 | 39`,
  circulo5: `
> x | El diámetro son dos radios.
¿Cómo se llama el segmento que une dos puntos de la circunferencia sin pasar por el centro? | Cuerda | Radio | Diámetro | Sector`,
  poligonos5: `
> Acutángulo; Rectángulo; Obtusángulo | Mira el ángulo mayor: menos de 90 grados, 90 o más de 90. | ¿Qué clase de triángulo tiene ángulos de %1 grados?
60, 60 y 60 | Acutángulo
30, 60 y 90 | Rectángulo
20, 30 y 130 | Obtusángulo
70, 60 y 50 | Acutángulo
45, 45 y 90 | Rectángulo
> Se puede; No se puede | Los dos lados cortos juntos tienen que medir más que el largo. | ¿Se puede hacer un triángulo con lados de %1 cm?
3, 4 y 5 | Se puede
1, 2 y 6 | No se puede
5, 5 y 9 | Se puede
4, 4 y 8 | No se puede
7, 8 y 10 | Se puede
> Cuadrado; Rectángulo; Rombo; Romboide; Trapecio; Trapezoide | Fíjate en los lados paralelos, en si son iguales y en los ángulos rectos. | ¿Qué cuadrilátero %1?
tiene cuatro lados iguales y cuatro ángulos rectos | Cuadrado
tiene cuatro ángulos rectos y lados iguales solo de dos en dos | Rectángulo
tiene cuatro lados iguales y ningún ángulo recto | Rombo
tiene solo un par de lados paralelos | Trapecio
no tiene ningún lado paralelo a otro | Trapezoide
> x | Los tres ángulos de un triángulo suman 180 grados. Los cuatro de un cuadrilátero, 360.
Un triángulo tiene ángulos de 50 y 60 grados. ¿Cuántos grados mide el tercero? | 70 | 80 | 110 | 60
Un triángulo tiene ángulos de 90 y 35 grados. ¿Cuántos grados mide el tercero? | 55 | 65 | 45 | 125
Un cuadrilátero tiene tres ángulos rectos. ¿Cuántos grados mide el cuarto? | 90 | 180 | 45 | 100
Un cuadrilátero tiene ángulos de 100, 100 y 80 grados. ¿Cuántos grados mide el cuarto? | 80 | 100 | 60 | 180
¿Cuántos grados mide cada ángulo de un triángulo equilátero? | 60 | 90 | 45 | 180
¿Cuántos triángulos salen al trazar una diagonal en un cuadrilátero? | 2 | 1 | 4 | 3
¿Cuántas diagonales tiene un hexágono? | 9 | 6 | 12 | 3
¿Qué es la altura de un triángulo? | La línea perpendicular de un vértice al lado de enfrente | Su lado más largo | La mitad de la base
¿Un cuadrado es un rectángulo? | Sí, tiene cuatro ángulos rectos | No, nunca
¿Puede un triángulo rectángulo ser isósceles? | Sí, con dos lados iguales en el ángulo recto | No, nunca
¿Puede un triángulo tener dos ángulos obtusos? | No, sumarían más de 180 grados | Sí, si es muy grande
¿Cómo se cortan las diagonales de un rombo? | Perpendiculares | Paralelas | No se cortan
¿Cuántos lados iguales tiene al menos un triángulo isósceles? | 2 | 3 | 1 | 0`,
  cuerpos5: `
> Tetraedro; Cubo; Octaedro; Dodecaedro; Icosaedro | Solo hay cinco poliedros regulares: de 4, 6, 8, 12 y 20 caras. | ¿Qué poliedro regular tiene %1?
4 triángulos | Tetraedro
6 cuadrados | Cubo
8 triángulos | Octaedro
12 pentágonos | Dodecaedro
20 triángulos | Icosaedro
> x | Un prisma con base de tantos lados tiene dos caras más, y el doble de vértices.
¿Cuántas aristas tiene una pirámide pentagonal? | 10 | 5 | 6 | 15
¿Cuántos vértices tiene una pirámide hexagonal? | 7 | 6 | 12 | 8
¿Cuántos vértices tiene un prisma pentagonal? | 10 | 5 | 7 | 15
¿Cuántas aristas tiene un prisma hexagonal? | 18 | 12 | 6 | 8
¿Qué forma tienen las caras laterales de un prisma recto? | Rectángulos | Triángulos | Círculos
¿Qué forma tienen las caras laterales de una pirámide? | Triángulos | Rectángulos | Círculos
¿Qué cuerpo sale al girar media circunferencia alrededor de su diámetro? | Una esfera | Un cono | Un cilindro
Cortas un cilindro por la mitad, paralelo a las bases. ¿Qué forma tiene el corte? | Un círculo | Un rectángulo | Un triángulo
Miras un cilindro de pie justo de lado. ¿Qué forma ves? | Un rectángulo | Un círculo | Un triángulo
Miras un cono de pie justo de lado. ¿Qué forma ves? | Un triángulo | Un círculo | Un cuadrado
Miras una pirámide de base cuadrada desde arriba. ¿Qué contorno ves? | Un cuadrado | Un triángulo | Un círculo
¿Cuántos cubos pequeños hay en un cubo de 2 por 2 por 2? | 8 | 6 | 4 | 12
¿Cuántos cubos pequeños hay en un cubo de 3 por 3 por 3? | 27 | 9 | 18 | 12
¿Cómo se llama un prisma con las seis caras rectangulares? | Ortoedro | Tetraedro | Cono | Pirámide
¿Qué parte de una esfera va del centro a la superficie? | El radio | La arista | La base | El vértice
¿Cómo se llama la mitad de una esfera? | Semiesfera | Semicono | Cilindro | Sector`,
  superficie5: `
> x | Al pasar de una unidad cuadrada a la siguiente se multiplica o se divide por 100.
¿Qué unidad usarías para la superficie de un país? | El kilómetro cuadrado | El centímetro cuadrado | El litro | El metro
¿Qué unidad usarías para la superficie de un sello? | El centímetro cuadrado | El kilómetro cuadrado | La hectárea | El kilo
¿Qué unidad usarías para un campo de limoneros? | La hectárea | El centímetro cuadrado | El litro | El gramo`,
  potencias: `
> x | La base es el número que se repite; el exponente dice cuántas veces.
En 5³, ¿cuál es la base? | 5 | 3 | 15 | 125
En 5³, ¿cuál es el exponente? | 3 | 5 | 15 | 125
¿Cómo se escribe «siete al cuadrado» con números? | 7² | 7³ | 2⁷ | 7 × 2
¿Cómo se escribe «cuatro al cubo» con números? | 4³ | 4² | 3⁴ | 4 × 3
¿Cómo se escribe 6 × 6 × 6 en forma de potencia? | 6³ | 3⁶ | 6 × 3 | 6²
¿Cómo se escribe 2 × 2 × 2 × 2 en forma de potencia? | 2⁴ | 4² | 2 × 4 | 2³
¿Qué potencia es mayor, 2³ o 3²? | 3² | 2³ | Son iguales
¿Qué potencia es mayor, 2⁵ o 5²? | 2⁵ | 5² | Son iguales
¿Qué relación hay entre 2⁴ y 4²? | Valen lo mismo | La primera vale más | La segunda vale más
¿Cuánto vale cualquier potencia de base 1? | 1 | 0 | El exponente | 10
Un cuadrado tiene 7 filas de 7 baldosas. ¿Cuántas baldosas hay? | 49 | 14 | 77 | 28
Hay 3 cajas, con 3 bolsas en cada una y 3 canicas en cada bolsa. ¿Cuántas canicas hay? | 27 | 9 | 12 | 33`,
  logica6: `
> x | Prueba, descarta y comprueba que se cumple todo.
Pienso un número, le resto 3, lo multiplico por 4 y sale 20. ¿Cuál es? | 8 | 5 | 2 | 17
La suma de cuatro números seguidos es 50. ¿Cuál es el menor? | 11 | 12 | 10 | 14
Un padre tiene 40 años y su hijo, 10. ¿Dentro de cuántos años tendrá el doble que el hijo? | 20 | 10 | 30 | 15
En una granja hay 20 animales, gallinas y cerdos, y 56 patas. ¿Cuántos cerdos hay? | 8 | 12 | 10 | 14
Un libro y un lápiz cuestan 12 €. El libro cuesta 10 € más que el lápiz. ¿Cuántos euros cuesta el lápiz? | 1 | 2 | 10 | 0
Si 3 pintores pintan una valla en 6 horas, ¿cuántas horas tardan 6 pintores al mismo ritmo? | 3 | 12 | 6 | 2
Si 4 grifos llenan un depósito en 9 horas, ¿cuántas horas tardan 3 grifos iguales? | 12 | 6 | 9 | 7
¿Cuántas veces sale la cifra 5 al escribir los números del 1 al 50? | 6 | 5 | 15 | 10
¿Cuántos números de dos cifras tienen las dos iguales? | 9 | 10 | 11 | 90
¿Qué número sigue? 3, 6, 11, 18, 27… | 38 | 36 | 37 | 40
¿Qué número sigue? 1, 3, 7, 15, 31… | 63 | 47 | 62 | 60
¿Qué número sigue? 100, 81, 64, 49… | 36 | 34 | 35 | 25
Hay 3 interruptores y solo uno enciende la bombilla del cuarto de al lado. Entras una vez. ¿Qué te ayuda, además de la luz? | El calor de la bombilla | El color de la pared | El ruido | El olor
Hay 9 monedas iguales y una pesa menos. ¿Cuántas pesadas en una balanza de platos bastan? | 2 | 3 | 4 | 9
Luis dice: «Ana miente». Ana dice: «Los dos decimos la verdad». ¿Quién miente? | Ana | Luis | Los dos | Ninguno
Todos los A son B. Todos los B son C. ¿Qué sabes de los A? | Que todos son C | Que ninguno es C | Que solo algunos son C
Algunos A son B. ¿Es seguro que todos los B sean A? | No, puede haber otros B | Sí, siempre
Dos amigos cruzan juntos un puente, al paso del más lento. Uno solo tardaría 5 minutos y el otro, 10. ¿Cuánto tardan? | 10 minutos | 15 minutos | 5 minutos | 7 minutos
Un reloj da 3 campanadas en 4 segundos. ¿Cuántos segundos tarda en dar 6 al mismo ritmo? | 10 | 8 | 12 | 6
Un tren de 100 metros cruza un túnel de 400 metros. ¿Cuántos metros avanza hasta salir del todo? | 500 | 400 | 300 | 100
A la mitad de un número le sumo 5 y sale 17. ¿Cuál es el número? | 24 | 12 | 34 | 22
Un tercio de un número es 15. ¿Cuánto es la mitad del número? | 22,5 | 45 | 30 | 7,5
Una caja con 6 bolas pesa 100 gramos y con 4 bolas, 70. ¿Cuántos gramos pesa cada bola? | 15 | 30 | 10 | 17
El 1 de marzo es martes. ¿Qué día de la semana es el 1 de abril? | Viernes | Jueves | Martes | Sábado
Tienes dos cuerdas que tardan 1 hora en arder cada una. Enciendes una por las dos puntas. ¿Cuántos minutos tarda? | 30 | 60 | 15 | 45
Sumas todos los números del 1 al 10. ¿Cuánto da? | 55 | 45 | 50 | 100
Sumas los números impares 1, 3, 5, 7 y 9. ¿Cuánto da? | 25 | 24 | 20 | 30
¿Cuántos rectángulos hay en una fila de 3 casillas, contando de todos los tamaños? | 6 | 3 | 4 | 5
En una clase de 25, 15 hacen fútbol, 12 hacen música y 5 hacen las dos cosas. ¿Cuántos no hacen ninguna? | 3 | 0 | 5 | 2
En una mesa redonda hay 6 sillas numeradas por orden. ¿Cuál está enfrente de la 2? | La 5 | La 4 | La 6 | La 3
Se cortan las 8 esquinas de un cubo. ¿Cuántas caras tiene ahora el cuerpo? | 14 | 6 | 8 | 12`,
  circulo: `
> x | La circunferencia mide su diámetro por 3,14.
¿Qué es el número π? | Las veces que cabe el diámetro en la circunferencia | El radio de un círculo | Un número igual a 4
¿Cuánto vale π, más o menos? | 3,14 | 2,14 | 31,4 | 4,13`,
  mcmMcd: `
> x | El mínimo común múltiplo sirve para saber cuándo coinciden; el máximo común divisor, para hacer grupos iguales lo más grandes posible.
Un autobús pasa cada 6 minutos y otro cada 8. Salen juntos. ¿Dentro de cuántos minutos vuelven a coincidir? | 24 | 14 | 48 | 12
Una luz parpadea cada 4 segundos y otra cada 6. ¿Cada cuántos segundos parpadean a la vez? | 12 | 10 | 24 | 2
Ana va a la piscina cada 3 días y Leo cada 5. Hoy coinciden. ¿Dentro de cuántos días volverán a coincidir? | 15 | 8 | 30 | 2
Tienes 12 rosas y 18 claveles. ¿Cuántos ramos iguales puedes hacer como mucho, sin que sobre nada? | 6 | 3 | 12 | 36
Tienes cuerdas de 20 y 30 metros y quieres trozos iguales lo más largos posible. ¿Cuántos metros mide cada trozo? | 10 | 5 | 60 | 2
Repartes 24 lápices y 16 gomas en bolsas iguales. ¿Cuántas bolsas haces como mucho? | 8 | 4 | 48 | 40
Un faro se enciende cada 10 segundos y otro cada 15. ¿Cada cuántos segundos se encienden a la vez? | 30 | 25 | 150 | 5
¿Cuál es el máximo común divisor de dos números primos distintos? | 1 | 0 | El mayor | Su producto
Un número es múltiplo de otro. ¿Cuál es su mínimo común múltiplo? | El mayor de los dos | El menor de los dos | 1
¿Cuál es el menor número que se puede dividir entre 2, 3 y 4? | 12 | 24 | 9 | 6`,
  cuerpos6: `
> x | En un poliedro como estos, caras más vértices es igual a aristas más 2.
Un poliedro tiene 6 caras y 8 vértices. ¿Cuántas aristas tiene? | 12 | 14 | 10 | 16
Un poliedro tiene 5 caras y 9 aristas. ¿Cuántos vértices tiene? | 6 | 5 | 4 | 14
Un poliedro tiene 8 caras y 6 vértices. ¿Cuántas aristas tiene? | 12 | 14 | 10 | 48
Un poliedro tiene 7 vértices y 12 aristas. ¿Cuántas caras tiene? | 7 | 5 | 19 | 6
¿Qué sale al desarrollar un prisma triangular? | Dos triángulos y tres rectángulos | Tres triángulos | Dos círculos y un rectángulo
¿Qué sale al desarrollar un cono? | Un círculo y un sector circular | Dos círculos | Un cuadrado y un círculo
¿Qué cuerpo NO se puede desarrollar en un papel plano sin arrugas? | La esfera | El cubo | El cilindro | El cono
Pintas un cubo de 3 por 3 por 3 y lo separas en cubitos. ¿Cuántos no tienen pintura? | 1 | 0 | 6 | 9
Pintas un cubo de 3 por 3 por 3 y lo separas en cubitos. ¿Cuántos tienen 3 caras pintadas? | 8 | 12 | 6 | 1`,
};

const n = (p, c, f, w, x) => num(p, c, f, w, x);
export const CUENTAS = {
  contar: [
    ...[[2, 2], [3, 2], [4, 2], [5, 2], [2, 3], [3, 3], [4, 3], [5, 3], [5, 1], [4, 1], [6, 1], [6, 2], [7, 2], [7, 1]].map(([a, b]) => n('¿Cuántos cuadraditos hay?', a * b, [a * b + 1, a * b - 1, a * b + 2], `Cuéntalos de uno en uno: hay ${a * b}.`, { fig: ['cuadricula', a, b] })),
    ...[[1, 1, 1], [1, 1, 1, 1, 1], [1, 1, 1, 1, 1, 1], [2, 2, 2, 2], [2, 2]].map(l => n('¿Cuántas monedas hay?', l.length, [l.length + 1, l.length - 1, l.length + 2], `Señala cada moneda y cuenta: hay ${l.length}.`, { fig: ['monedas', ...l] })),
    ...[[1, 2, 1], [2, 1, 1, 1], [2, 1, 2, 1, 2], [1, 1, 1, 2, 1, 1], [2, 2, 1, 2, 2]].map(l => { const k = l.filter(x => x === 1).length; return n('¿Cuántas monedas de 1 € hay?', k, [k + 1, l.length + 1, k + 2], `Cuenta solo las que tienen un 1: hay ${k}.`, { fig: ['monedas', ...l] }); }),
    ...[[3, 5], [6, 2], [7, 4], [8, 6]].map(([a, b]) => n('Cada círculo es una canica. ¿Cuántas canicas tiene Ana?', a, [a + 1, a - 1, b], `Mira solo la fila de Ana: hay ${a}.`, { fig: ['pictograma', 'Ana', a, 'Leo', b] })),
  ],
  vecino: de(2, 9).map(a => n(`¿Qué número va entre el ${a} y el ${a + 2}?`, a + 1, [a, a + 2, a + 3], `En orden: ${a}, ${a + 1}, ${a + 2}.`)),
  amigos10: de(1, 9).map(a => n(`Levantas ${a} ${a === 1 ? 'dedo' : 'dedos'} de las manos. ¿Cuántos faltan para tener 10 levantados?`, 10 - a, [a, 11 - a, 9 - a], `${a} y ${10 - a} hacen 10.`)),
  reloj1: [
    ...de(1, 11).map(h => mc(`${son(h)} en punto. ¿Qué hora será dentro de una hora?`, horas(h + 1), [horas(h - 1), horas(h), horas(h + 2)], `Después de ${HORA[h % 12]} van ${HORA[(h + 1) % 12]}.`)),
    ...de(2, 11).map(h => n(`${son(h)} en punto. ¿A qué número señala la aguja corta?`, h, [12, h + 1, h - 1], `La aguja corta dice la hora: señala al ${h}.`)),
  ],
  reloj2: [
    ...de(1, 11).map(h => mc(`${son(h)} y media. ¿Qué hora será dentro de media hora?`, horas(h + 1), [horas(h), horas(h + 1, 'y media'), horas(h + 2)], `A ${HORA[h % 12]} y media le faltan 30 minutos para ${HORA[(h + 1) % 12]}.`)),
    ...de(2, 9).map(h => mc(`${son(h)} en punto. ¿Qué hora era hace una hora?`, horas(h - 1), [horas(h + 1), horas(h), horas(h - 1, 'y media')], `Antes de ${HORA[h]} ${h === 2 ? 'va' : 'van'} ${HORA[h - 1]}.`)),
  ],
  dinero1: [
    ...[[5, 2], [5, 3], [5, 1], [10, 4], [10, 7], [10, 2], [8, 3], [6, 2]].map(([a, b]) => n(`Tienes ${a} € y gastas ${b} €. ¿Cuántos euros te quedan?`, a - b, [a + b, a - b + 1, a - b - 1], `${a} − ${b} = ${a - b}. Te quedan ${a - b} €.`)),
    ...[[2, 3], [4, 1], [5, 2], [3, 3], [6, 4], [2, 7], [1, 8]].map(([a, b]) => n(`Un globo cuesta ${a} € y un cuento, ${b} €. ¿Cuántos euros cuestan los dos?`, a + b, [a, b, a + b + 1], `${a} + ${b} = ${a + b}. Cuestan ${a + b} €.`)),
    ...[2, 3, 4, 5].map(a => n(`Tienes ${a} monedas de 2 €. ¿Cuántos euros tienes?`, 2 * a, [a, 2 * a + 1, 2 * a - 2], `Cuenta de dos en dos: ${de(1, a).map(x => 2 * x).join(', ')}.`)),
    ...[[3, 5], [6, 10], [1, 5], [8, 10], [2, 5], [7, 10]].map(([a, b]) => n(`Tienes ${a} € y quieres un juguete de ${b} €. ¿Cuántos euros te faltan?`, b - a, [a, b, b - a + 1], `De ${a} a ${b} van ${b - a}.`)),
  ],
  dobles1: [
    ...de(2, 10).map(a => n(`Ana tiene ${a} cromos y Leo tiene el doble. ¿Cuántos tiene Leo?`, 2 * a, [a, 2 * a + 1, a + 2], `El doble de ${a} es ${a} + ${a} = ${2 * a}.`)),
    ...de(1, 8).map(a => n(`¿Cuál es la mitad de ${2 * a}?`, a, [a + 1, 2 * a, a - 1], `${a} y ${a} son ${2 * a}.`)),
    ...de(2, 9).map(a => n(`¿Cuál es el doble de ${a}?`, 2 * a, [a + 2, 2 * a - 1, a], `${a} + ${a} = ${2 * a}.`)),
    ...de(3, 5).map(a => n(`${a} + ${a} son ${2 * a}. ¿Cuánto son ${a} + ${a + 1}?`, 2 * a + 1, [2 * a, 2 * a + 2, a + 1], `Uno más que ${2 * a}: ${2 * a + 1}.`)),
  ],
  tabla1: [
    ...[3, 4, 6, 7, 9].map(a => n(`Cada niño tiene 2 manos. ¿Cuántas manos tienen ${a} niños?`, 2 * a, [a + 2, 2 * a + 2, a], `2 × ${a} = ${2 * a}.`)),
    ...[2, 3, 5, 6, 8].map(a => n(`Cada mano tiene 5 dedos. ¿Cuántos dedos hay en ${a} manos?`, 5 * a, [a + 5, 5 * a + 5, 5 * a - 5], `5 × ${a} = ${5 * a}.`)),
    ...[2, 4, 7, 9].map(a => n(`Cada caja tiene 10 pinturas. ¿Cuántas pinturas hay en ${a} cajas?`, 10 * a, [a + 10, 10 * a + 10, 100 * a], `10 × ${a} = ${10 * a}.`)),
  ],
  repartir: [
    ...[[12, 3], [16, 4], [18, 3], [20, 5], [10, 2], [15, 5]].map(([a, b]) => n(`${b} amigos se reparten ${a} fresas a partes iguales. ¿Cuántas come cada uno?`, a / b, [a - b, a / b + 1, a / b - 1], `${b} × ${a / b} = ${a}.`)),
    ...[[7, 2], [11, 5], [13, 4], [10, 3]].map(([a, b]) => n(`Repartes ${a} caramelos entre ${b} niños a partes iguales, todos los que puedas. ¿Cuántos sobran?`, a % b, [Math.floor(a / b), a % b + 1, b], `Tocan a ${Math.floor(a / b)} y ${a % b === 1 ? 'sobra 1' : `sobran ${a % b}`}.`)),
  ],
  fraccion: [
    ...[[1, 2, 'Un medio'], [1, 3, 'Un tercio'], [1, 4, 'Un cuarto'], [3, 4, 'Tres cuartos'], [2, 3, 'Dos tercios'], [2, 5, 'Dos quintos'], [5, 6, 'Cinco sextos'], [3, 8, 'Tres octavos']].map(([a, b, t], _, l) => mc(`¿Cómo se escribe «${t.toLowerCase()}» con números?`, `${a}/${b}`, [`${b}/${a}`, ...l.map(x => `${x[0]}/${x[1]}`)], `Arriba, las partes que se cogen; abajo, en cuántas se divide: ${a}/${b}.`)),
    ...[[8, 3], [6, 1], [4, 3], [5, 2], [10, 7]].map(([b, a]) => mc(`Partes una pizza en ${b} trozos iguales y comes ${a}. ¿Qué fracción has comido?`, `${a}/${b}`, [`${b - a}/${b}`, `${b}/${a}`, `${a}/${b + a}`], `Has comido ${a} de ${b} trozos: ${a}/${b}.`)),
  ],
  cuadros: [
    ...[[3, 12], [4, 20], [5, 30], [6, 42], [3, 24], [7, 28], [8, 40]].map(([a, t]) => n(`Un rectángulo ocupa ${t} cuadraditos y tiene ${a} filas iguales. ¿Cuántos cuadraditos hay en cada fila?`, t / a, [t - a, t / a + 1, a], `${a} × ${t / a} = ${t}.`)),
    ...[3, 4, 5, 6, 7, 8, 9].map(a => n(`Un cuadrado tiene ${a} cuadraditos en cada lado. ¿Cuántos ocupa en total?`, a * a, [4 * a, 2 * a, a * a + a], `${a} filas de ${a}: ${a} × ${a} = ${a * a}.`)),
    ...[[12, 3], [20, 6], [15, 5], [30, 8]].map(([a, b]) => n(`Una figura ocupa ${a} cuadraditos enteros y ${b * 2} medios cuadraditos. ¿Cuánto ocupa en total?`, a + b, [a + 2 * b, a, a - b], `Dos medios hacen uno: ${2 * b} medios son ${b}. ${a} + ${b} = ${a + b}.`)),
  ],
  potencias: [
    ...[[2, 6], [3, 4], [10, 2], [10, 5], [6, 3], [20, 2], [13, 2], [15, 2]].map(([a, e]) => { const c = a ** e, s = ' ¹²³⁴⁵⁶'[e]; return n(`¿Cuánto es ${a}${s}?`, c, [a * e, c + a, c * 2], `Es ${Array(e).fill(a).join(' × ')} = ${es(c)}.`); }),
    ...[3, 5, 6, 9].map(a => n(`¿Cuánto es ${a}² + 1?`, a * a + 1, [2 * a + 1, a * a, (a + 1) ** 2], `${a}² = ${a * a}, y 1 más son ${a * a + 1}.`)),
  ],
  circulo5: de(3, 9).map(r => n(`Una circunferencia tiene ${r} cm de radio. ¿Cuántos centímetros mide la cuerda más larga posible?`, 2 * r, [r, 3 * r, r + 2], `La cuerda más larga es el diámetro: 2 × ${r} = ${2 * r} cm.`)),
  superficie5: [
    ...[2, 5, 8].map(a => n(`¿Cuántos centímetros cuadrados son ${a} dm²?`, 100 * a, [10 * a, 1000 * a, a], `1 dm² son 100 cm²: ${a} × 100 = ${100 * a}.`)),
    ...[[6, 4], [8, 5], [12, 3], [20, 10], [15, 6]].map(([a, b]) => n(`Una habitación mide ${a} m de largo y ${b} m de ancho. ¿Cuántos metros cuadrados tiene?`, a * b, [a + b, 2 * (a + b), a * b + 10], `${a} × ${b} = ${a * b} m².`)),
    ...[[20, 4], [30, 6], [48, 8]].map(([s, l]) => n(`Una alfombra tiene ${s} m² y mide ${l} m de largo. ¿Cuántos metros mide de ancho?`, s / l, [s - l, s / l + 1, l], `${l} × ${s / l} = ${s}.`)),
  ],
  combinar5: [
    ...[[3, 4], [5, 2], [6, 3], [4, 4], [7, 2]].map(([a, b]) => n(`Tienes ${a} camisetas y ${b} pantalones. ¿De cuántas formas te puedes vestir?`, a * b, [a + b, a * b + a, 2 * a * b], `Cada camiseta va con ${b} pantalones: ${a} × ${b} = ${a * b}.`)),
    ...[[3, 2], [2, 5], [4, 3]].map(([a, b]) => n(`De casa al parque hay ${a} caminos y del parque al cole, ${b}. ¿Cuántas rutas hay de casa al cole por el parque?`, a * b, [a + b, a * b + 1, a * b - 1], `${a} × ${b} = ${a * b}.`)),
    ...[2, 3, 4].map(k => n(`Lanzas una moneda ${k} veces y apuntas cara o cruz en orden. ¿Cuántos resultados distintos puede haber?`, 2 ** k, [2 * k, 2 ** k + 2, k * k + 1], `Cada tirada dobla las posibilidades: ${Array(k).fill(2).join(' × ')} = ${2 ** k}.`)),
    ...[[3, 2, 'helados de 2 bolas distintas, sin importar el orden, con 3 sabores', 3], [4, 2, 'parejas distintas con 4 niños', 6], [5, 2, 'parejas distintas con 5 niños', 10], [6, 2, 'parejas distintas con 6 niños', 15]].map(([a, , t, c]) => n(`¿Cuántos ${t}, puedes hacer?`.replace('Cuántos parejas', 'Cuántas parejas').replace(', puedes', ' puedes'), c, [a * 2, a * a, a], `Haz una lista en orden y no repitas: salen ${c}.`)),
    ...[3, 4].map(k => n(`¿De cuántas maneras se pueden colocar ${k} libros distintos en un estante?`, k === 3 ? 6 : 24, [k, k * k, k * 2 + 1], `Para el primer sitio hay ${k} libros, para el siguiente uno menos, y así: ${de(1, k).reverse().join(' × ')} = ${k === 3 ? 6 : 24}.`)),
  ],
  fracDistinta: [[3, 4, 1, 2], [2, 3, 1, 2], [4, 5, 1, 2], [3, 4, 2, 3], [5, 6, 1, 4], [2, 3, 2, 5]].map(([a, b, c, d]) => { const m = b * d / mcd(b, d), x = a * m / b, y = c * m / d, r = x - y; return mc(`${a}/${b} − ${c}/${d} = ?`, `${r}/${m}`, [`${r + 1}/${m}`, `${x + y}/${m}`, `${r}/${b + d}`, `${r + 2}/${m}`].filter(f => { const [p, q] = f.split('/'); return p * m !== r * q; }), `Con denominador ${m}: ${x}/${m} − ${y}/${m} = ${r}/${m}.`); }),
  raices: [
    ...[[13, 169], [15, 225], [20, 400], [30, 900]].map(([a, c]) => n(`¿Qué número, multiplicado por sí mismo, da ${c}?`, a, [a + 1, a - 1, a + 2], `${a} × ${a} = ${c}.`)),
    ...[3, 5, 6, 7, 8, 9, 10, 11, 12].map(a => n(`Un cuadrado tiene ${a * a} cm² de área. ¿Cuántos centímetros mide su lado?`, a, [a * a / 4, 2 * a, a + 1], `${a} × ${a} = ${a * a}.`, { escribir: true })),
    ...[4, 5, 6, 8, 9, 10].map(a => n(`${a * a} alumnos forman un cuadrado con las mismas filas que columnas. ¿Cuántas filas hay?`, a, [a + 1, a - 1, 2 * a], `${a} filas de ${a} son ${a * a}.`)),
    ...[[2, 8], [3, 27], [4, 64], [5, 125], [10, 1000]].map(([a, c]) => n(`Un cubo está hecho con ${c} cubitos. ¿Cuántos cubitos tiene en cada arista?`, a, [a + 1, a * a, a + 2], `${a} × ${a} × ${a} = ${c}.`)),
    ...[[20, 4, 5], [40, 6, 7], [70, 8, 9], [90, 9, 10], [110, 10, 11]].map(([x, a, b]) => mc(`¿Entre qué dos números seguidos está el que, multiplicado por sí mismo, da ${x}?`, `Entre ${a} y ${b}`, [`Entre ${a - 1} y ${a}`, `Entre ${b} y ${b + 1}`, `Entre ${b + 1} y ${b + 2}`], `${a} × ${a} = ${a * a} y ${b} × ${b} = ${b * b}. ${x} está en medio.`)),
  ],
  circulo: [
    ...[6, 7, 8, 9, 20].map(r => n(`Un círculo tiene ${r} cm de radio. ¿Cuántos centímetros mide su diámetro?`, 2 * r, [r, r + 2, 3 * r], `El diámetro son dos radios: 2 × ${r} = ${2 * r} cm.`)),
    ...[2, 5, 10, 20, 100].map(d => n(`Una rueda tiene ${d} cm de diámetro. ¿Cuántos centímetros mide su circunferencia? (Usa π = 3,14)`, Math.round(d * 314) / 100, [Math.round(d * 628) / 100, d * 3, d + 3.14], `${d} × 3,14 = ${es(Math.round(d * 314) / 100)} cm.`)),
    ...[1, 2, 3, 4, 5, 6, 10].map(r => n(`Una fuente redonda tiene ${r} m de radio. ¿Cuántos metros hay que andar para rodearla? (Usa π = 3,14)`, Math.round(r * 628) / 100, [Math.round(r * 314) / 100, 2 * r, r * 4], `Diámetro: ${2 * r} m. ${2 * r} × 3,14 = ${es(Math.round(r * 628) / 100)} m.`)),
    ...[[31.4, 10], [62.8, 20], [6.28, 2], [314, 100], [9.42, 3]].map(([c, d]) => n(`Una circunferencia mide ${es(c)} cm. ¿Cuántos centímetros mide su diámetro? (Usa π = 3,14)`, d, [d / 2, d * 2, d + 1], `${es(c)} ÷ 3,14 = ${d} cm.`)),
    ...[[2, 10], [1, 100], [2, 50], [1, 20]].map(([m, k]) => n(`Una rueda avanza ${m} m en cada vuelta. ¿Cuántos metros avanza en ${k} vueltas?`, m * k, [m + k, m * k * 2, k / 2], `${m} × ${k} = ${m * k} m.`)),
    ...[12, 14, 18, 30, 50].map(d => n(`Una rueda tiene ${d} cm de diámetro. ¿Cuántos centímetros mide su radio?`, d / 2, [d, 2 * d, d / 2 + 2], `El radio es la mitad del diámetro: ${d} ÷ 2 = ${d / 2} cm.`)),
    ...[[4, 'la mitad', 2], [4, 'el doble', 8], [6, 'el triple', 18]].map(([d, t, c]) => n(`Un plato tiene ${d} cm de radio y otro, ${t}. ¿Cuántos centímetros de radio tiene el otro?`, c, [d, c + 1, d + 2], `${may(t)} de ${d} es ${c}.`)),
  ],
  escalas: [
    ...[[100, 6, 6], [200, 10, 5], [1000, 50, 5], [500, 20, 4]].map(([e, m, c]) => n(`En un plano a escala 1:${e}, ¿cuántos centímetros mide algo que en la realidad mide ${m} m?`, c, [m, c * 10, c + 1], `${m} m son ${es(m * 100)} cm. ${es(m * 100)} ÷ ${e} = ${c} cm.`)),
    ...[[100000, 3, 3], [100000, 7, 7], [50000, 4, 2], [200000, 5, 10]].map(([e, c, k]) => n(`En un mapa a escala 1:${es(e)}, dos pueblos están a ${c} cm. ¿Cuántos kilómetros los separan?`, k, [k * 10, k + 1, c * 5], `${c} × ${es(e)} = ${es(c * e)} cm, que son ${k} km.`)),
    ...[[2, 6], [3, 5]].map(([k, l]) => n(`Una maqueta agranda un insecto a escala ${k}:1. La pata real mide ${l} mm. ¿Cuántos milímetros mide en la maqueta?`, k * l, [l, k + l, k * l * 10], `Es ${k} veces más grande: ${k} × ${l} = ${k * l} mm.`)),
  ],
  probabilidad: [
    ...[[1, 'un 4', '1 de 6'], [3, 'un número par', '3 de 6'], [2, 'un número mayor que 4', '2 de 6'], [5, 'un número distinto de 1', '5 de 6'], [4, 'un número menor que 5', '4 de 6']].map(([k, t, c]) => mc(`Tiras un dado. ¿Qué probabilidad hay de sacar ${t}?`, c, ['1 de 6', '2 de 6', '3 de 6', '4 de 6', '5 de 6'], `De las 6 caras, ${k === 1 ? 'vale 1' : `valen ${k}`}: ${c}.`)),
    mc('Lanzas una moneda. ¿Qué probabilidad hay de que salga cara?', '1 de 2', ['1 de 1', '2 de 2', '1 de 4'], 'Hay dos resultados posibles y uno vale.'),
    mc('En una baraja de 40 cartas hay 10 de oros. ¿Qué probabilidad hay de sacar oros?', '10 de 40', ['1 de 10', '10 de 30', '40 de 10'], 'Hay 10 cartas que valen de 40. Es lo mismo que 1 de 4.'),
  ],
  mcmMcd: [
    ...[[2, 5], [3, 4], [4, 10], [6, 9], [5, 10], [6, 10], [8, 12], [9, 12]].map(([a, b]) => { const m = a * b / mcd(a, b); return n(`¿Cuál es el primer número que sale en la tabla del ${a} y también en la del ${b}?`, m, [a * b === m ? 2 * m : a * b, a + b, m + a], `${a} × ${m / a} = ${m} y ${b} × ${m / b} = ${m}.`); }),
    ...[[8, 12], [10, 25], [14, 21], [9, 15], [18, 24], [16, 40]].map(([a, b]) => { const d = mcd(a, b); return n(`¿Cuál es el número más grande que divide a ${a} y a ${b} sin que sobre nada?`, d, [d * 2, 1, a], `${a} = ${d} × ${a / d} y ${b} = ${d} × ${b / d}.`); }),
  ],
  cuerpos6: [
    ...[4, 7].map(k => n(`La base de una pirámide tiene ${k} lados. ¿Cuántas aristas tiene la pirámide?`, 2 * k, [k, k + 1, 3 * k], `${k} en la base y ${k} que suben a la punta: ${2 * k}.`)),
    ...[3, 5, 6, 8].map(k => n(`La base de un prisma tiene ${k} lados. ¿Cuántas aristas tiene el prisma?`, 3 * k, [2 * k, k + 2, 4 * k], `${k} en cada base y ${k} que las unen: 3 × ${k} = ${3 * k}.`)),
    ...[[2, 3, 4], [5, 2, 3], [4, 4, 2], [6, 5, 1]].map(([a, b, c]) => n(`¿Cuántos cubitos hay en una caja de ${a} de largo, ${b} de ancho y ${c} de alto?`, a * b * c, [a + b + c, a * b, a * b * c + a], `${a} × ${b} × ${c} = ${a * b * c}.`)),
    ...[2, 3, 5].map(l => n(`Un cubo tiene aristas de ${l} cm. ¿Cuántos centímetros suman todas sus aristas?`, 12 * l, [6 * l, 8 * l, l * l * l], `Tiene 12 aristas: 12 × ${l} = ${12 * l} cm.`)),
  ],
  contar6: [
    ...[[3, 4], [5, 6], [4, 5]].map(([a, b]) => n(`Para montar un robot puedes elegir entre ${a} cabezas, ${b} cuerpos y 2 colores. ¿Cuántos robots distintos salen?`, 2 * a * b, [a + b + 2, a * b, 2 * (a + b)], `${a} × ${b} × 2 = ${2 * a * b}.`)),
    ...[[2, 4], [2, 5], [3, 3], [3, 2]].map(([a, k]) => n(`Una clave tiene ${k} signos y cada uno puede ser ${a === 2 ? '0 o 1' : 'A, B o C'}. ¿Cuántas claves hay?`, a ** k, [a * k, a ** k + a, k ** a + 1], `${Array(k).fill(a).join(' × ')} = ${a ** k}.`)),
    ...[7, 8, 10].map(a => n(`${a} amigos se dan la mano, cada uno con todos los demás. ¿Cuántos apretones hay?`, a * (a - 1) / 2, [a * (a - 1), a * a, a * 2], `${a} × ${a - 1} ÷ 2 = ${a * (a - 1) / 2}, porque cada apretón es de dos.`)),
    ...[[3, 20], [6, 50]].map(([k, m]) => n(`¿Cuántos múltiplos de ${k} hay del 1 al ${m}?`, Math.floor(m / k), [Math.floor(m / k) + 1, m - k, k], `${k} × ${Math.floor(m / k)} = ${k * Math.floor(m / k)}, y el siguiente ya se pasa de ${m}.`)),
    ...[[15, 40], [7, 30], [100, 150]].map(([a, b]) => n(`¿Cuántos números hay del ${a} al ${b}, contando los dos?`, b - a + 1, [b - a, b - a + 2, b + a], `${b} − ${a} + 1 = ${b - a + 1}. Se suma 1 para contar también el primero.`)),
    ...[[4, 2], [5, 2], [5, 3]].map(([a, k]) => { const c = k === 2 ? a * (a - 1) : a * (a - 1) * (a - 2); return n(`En una carrera de ${a} corredores, ¿de cuántas maneras se pueden repartir ${k === 2 ? 'el oro y la plata' : 'el oro, la plata y el bronce'}?`, c, [a * k, c / 2, a ** k], `${de(a - k + 1, a).reverse().join(' × ')} = ${c}.`); }),
    ...[[12, 8, 3], [20, 15, 5]].map(([a, b, c]) => n(`A ${a} niños les gusta el fútbol, a ${b} el baile y a ${c} de ellos, las dos cosas. ¿A cuántos les gusta al menos una?`, a + b - c, [a + b, a + b + c, a - c + b - c], `Los de las dos cosas se cuentan una sola vez: ${a} + ${b} − ${c} = ${a + b - c}.`)),
  ],
};

export const IDS = [...new Set([...Object.keys(TEXTOS), ...Object.keys(CUENTAS)])];
// Todas las preguntas añadidas a un tema
export const lista = id => [...(TEXTOS[id] ? fichas(TEXTOS[id]).map(x => ({ ...x, texto: true })) : []), ...(CUENTAS[id] || [])].map(q => conAyuda(id, q));
// cuantas: las que ya tenía el tema, para que todas salgan más o menos lo mismo
const TENIA = { vecino: 38, amigos10: 39, reloj2: 24, tabla1: 27, repartir: 35, fraccion: 28, cuadros: 25, cuerpos2: 18, simetria: 16, poligonos: 18, figuras4: 17, cuerpos4: 21, potencias: 17, circulo5: 39, cuerpos5: 19, superficie5: 28, combinar5: 25, fracDistinta: 38, escalas: 32, probabilidad: 36, mcmMcd: 20, cuerpos6: 20, contar6: 20, formas: 4, lados: 7, circulo: 6 };
export const conMas = conservaTema((f, id) => {
  if (!IDS.includes(id)) return f;
  const l = lista(id), cuantas = TENIA[id] || 12;
  const g = () => { if (Math.random() >= l.length / (l.length + cuantas)) return f(); const x = pick(l); if (!x.texto) return { ...x };
    const { texto, pool, prompt, correct, why, ...mas } = x; return mc(prompt, correct, pool, why, mas); };
  if (f.fichas) g.fichas = f.fichas;
  return g;
});
