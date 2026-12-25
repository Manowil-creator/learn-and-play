// Para la familia (v3.26): cada tema dicho con palabras de casa y una idea para practicarlo sin pantalla.
// Una línea por tema: guía | qué es | qué hacer en casa. Al añadir un tema al temario hay que añadir aquí el suyo (lo comprueba tests/familia.test.mjs).
const banco = t => Object.fromEntries(t.trim().split('\n').map(l => { const [id, que, idea] = l.split('|').map(x => x.trim()); return [id, { que, idea }]; }));

export const CASA = {
  ingles: banco(`
planesI6 | hablar de planes en inglés | Contaos los planes del fin de semana: «I'm going to…».
mientrasI6 | contar qué estaba haciendo, en inglés | Preguntad: «What were you doing at six?».
historiaI6 | contar historia en inglés | Que cuente en inglés tres cosas de un personaje famoso.
cantidadI6 | hablar de cantidades en inglés | Mirad la nevera: «There isn't much milk».
comoI6 | decir cómo y cada cuánto, en inglés | Dad órdenes: «Walk slowly», «Sing loudly».
saludI6 | hablar de salud en inglés | Jugad a los médicos: «What's the matter?».
sentirI6 | hablar de sentimientos en inglés | En la cena, una frase cada uno: «Today I felt…».
hablarI6 | arreglárselas en una conversación en inglés | Hablad un minuto en inglés sin pasar al español.
ordenI6 | ordenar y unir ideas en inglés | Que diga una receta con «first», «then» y «finally».
consejosI6 | dar consejos en inglés | Contadle un problema inventado: «You should…».
igualI6 | comparar en inglés | Comparad a la familia: «I'm as tall as…».
cienciaI6 | palabras de ciencia en inglés | Ved un vídeo corto de ciencia en inglés con subtítulos.
correoI6 | escribir cartas y correos en inglés | Escribid una postal en inglés a un familiar.
lugaresI6 | describir lugares en inglés | Que describa una foto de vacaciones en inglés.
quienI6 | explicar una palabra con otras, en inglés | Jugad al tabú: «It's a thing which…».
tecnoI6 | hablar de internet en inglés | Buscad en su móvil palabras inglesas y traducidlas.
opinarI6 | dar su opinión en inglés | Después de una película: «In my opinion…».
siI6 | las frases con «if» | Seguid la cadena: «If it rains, I'll…».
perfectoI6 | contar en inglés lo que ha vivido | Preguntad: «Have you ever seen a snake?».
phrasalI6 | verbos ingleses de dos palabras | Dad órdenes: «Stand up», «Turn off the light».
sonidosI6 | los sonidos del inglés | Cantad juntos una canción en inglés leyendo la letra.
culturaI6 | los países donde se habla inglés | Preparad un desayuno inglés o irlandés.
modismosI6 | los dichos y adivinanzas en inglés | Que os ponga a prueba con una adivinanza en inglés.
eraI5 | decir cómo era o dónde estaba, en inglés | Preguntad: «Where were you at five o'clock?».
ayerI5 | contar lo que hizo ayer, en inglés | En la cena, cada uno dice una cosa: «I played», «I watched».
fechasI5 | las fechas en inglés | Que diga en inglés los cumpleaños de la familia.
milI5 | los números grandes en inglés | Leed en inglés el precio de coches o casas.
trabajosI5 | los trabajos en inglés | Que diga en qué trabaja cada uno: «My aunt is a nurse».
describirI5 | describir personas en inglés | Jugad al «¿Quién es quién?» en inglés.
direccionesI5 | indicar un camino en inglés | De vuelta a casa, que os guíe: «Turn left», «Go straight on».
preguntasI5 | hacer preguntas en inglés | Que entreviste en inglés a su muñeco o a un hermano.
pedirI5 | pedir en una tienda o restaurante en inglés | Jugad a los camareros en la cena.
tengoqueI5 | decir lo que tiene que hacer, en inglés | Escribid las tareas de casa: «I have to make my bed».
mioI5 | decir de quién es algo en inglés | Recoged la ropa: «Is this yours?», «No, it's hers».
viajesI5 | hablar de viajes en inglés | Preparad un viaje inventado: cómo vais y qué lleváis.
planetaI5 | hablar del planeta en inglés | Poned en los interruptores un cartel: «Turn off the lights».
tecnoI5 | las palabras del ordenador en inglés | Poned un rato el móvil o un juego en inglés.
opinarI5 | dar su opinión en inglés | Después de una película: «I think it was…».
mensajesI5 | leer textos en inglés | Seguid juntos una receta fácil en inglés.
culturaI5 | países donde se habla inglés | Buscad en el mapa cinco países donde se habla inglés.
sonidosI5 | la pronunciación del inglés | Poned una canción con la letra y buscad letras que no suenan.
adivinaI5 | adivinanzas en inglés | Que os ponga una adivinanza en inglés y os dé pistas.
presentar4 | presentarse y decir de dónde es en inglés | Elegid un famoso y que lo presente: «He's from France. He's French».
semana4 | contar su semana en inglés | Con el horario delante: «On Mondays I play football».
hay4 | decir qué hay en un sitio en inglés | Mirad una foto: «There are two dogs», «There isn't any snow».
dequien4 | decir de quién son las cosas en inglés | Al recoger la ropa: «Whose is this?», «It's Dad's».
ahoraSiempre4 | lo que hace ahora y lo que hace siempre, en inglés | Preguntad por sorpresa: «What are you doing?». Y luego: «What do you do on Sundays?».
numeros1000 | los números hasta 999 en inglés | Leed en inglés los números de los portales o de las matrículas.
conversar4 | seguir una conversación en inglés | Hablad dos minutos en inglés. Si se atasca, que pida ayuda en inglés.
salud4 | decir qué le duele en inglés | Jugad a los médicos: «What's the matter?», «I've got a headache».
normas4 | entender carteles y normas en inglés | Haced un cartel en inglés para su cuarto: «Please, close the door».
natur4 | hablar de la naturaleza en inglés | En el campo o en la playa, que nombre en inglés cinco cosas que vea.
libre4 | hablar de sus aficiones en inglés | Que diga tres cosas que se le dan bien: «I'm good at swimming».
cuanto4 | cantidades y recetas en inglés | Haced un bocadillo diciendo en inglés lo que hace falta: «two slices of bread».
cartas4 | leer correos y avisos en inglés | Dejadle una nota corta en inglés en la nevera y que os conteste.
lugares4 | describir su pueblo o su ciudad en inglés | De paseo, que haga de guía: «This is the library. It's old and beautiful».
sonidosI4 | cómo suena el inglés | Buscad parejas que suenen igual: «sea» y «see», «two» y «too».
culturaI4 | fiestas y costumbres de otros países | Preparad tortitas el Pancake Day y contad de dónde viene.
adivina4 | adivinanzas en inglés | Que os ponga una adivinanza en inglés durante la cena.
escuelaI3 | las asignaturas en inglés | Al salir del cole, que diga qué ha tenido hoy: «Maths, English and P.E.».
familiaI3 | hablar de la familia en inglés | Con fotos, que describa a alguien: «She's my aunt. She's got curly hair».
casaI3 | la casa en inglés | Esconded un juguete y que diga dónde está: «It's under the bed».
comidaI3 | pedir comida en inglés | Jugad al restaurante: «What would you like?», «I'd like some soup, please».
canI3 | decir qué sabe hacer en inglés | Turnaos: «I can swim», «I can't ski». ¿Quién dice más?
sonidosI3 | las rimas en inglés | Escuchad una canción en inglés y buscad dos palabras que rimen.
oficiosI3 | los trabajos en inglés | Por la calle, que diga en inglés los trabajos que ve.
ciudadI3 | indicar un camino en inglés | De camino al cole, que os guíe: «Turn left», «Go straight on».
tiendaI3 | comprar y vestirse en inglés | Al vestirse, que diga lo que lleva: «I'm wearing blue socks».
viajeI3 | los transportes en inglés | Que cuente cómo va cada uno al trabajo o al cole: «by car», «on foot».
animalesI3 | describir animales en inglés | Pensad un animal y dad pistas en inglés: «It's got four legs».
fechasI3 | las fechas en inglés | Que diga en inglés los cumpleaños de la familia: «My birthday is on 5th May».
culturaI3 | los países donde se habla inglés | Buscad en un mapa tres países donde se hable inglés.
colores1 | los colores y las formas en inglés | Jugad a buscar por casa algo «red», algo «blue» y algo «round».
cuerpo1 | las partes del cuerpo en inglés | En el baño, tocad y decid: «head», «nose», «hands». Cada vez más deprisa.
familia1 | presentar a la familia en inglés | Con una foto delante, que diga quién es cada uno: «This is my mother».
permiso1 | pedir las cosas en inglés | En la merienda, que pida algo en inglés: «Can I have some water, please?».
cuantos1 | contar cosas en inglés | Preguntad «How many…?» con cucharas, zapatos o peluches.
dias1 | los días y el tiempo en inglés | Cada mañana, que diga el día y si hace sol o llueve: «It's Monday», «It's sunny».
fiestasI1 | las fiestas en inglés | Cantad «Happy birthday» en el próximo cumpleaños de la familia.
numeros20 | los números hasta 20 en inglés | Contad en inglés los pasos hasta el portal, de 1 a 20.
frases1 | las primeras frases en inglés | Daos los buenos días y las gracias en inglés durante el desayuno.
saludos | presentarse y saludar en inglés | Jugad a que os conocéis por primera vez: «What's your name?», «How old are you?».
numeros | los números en inglés | Contad en inglés los escalones, los cubiertos o los coches rojos que veáis.
aAn | decir «a» o «an» y lo que le gusta en inglés | Mientras coméis, que diga lo que le gusta: «I like apples», «I like pasta».
toBe | usar «am», «is» y «are» | Que describa a la familia en inglés: «My brother is tall», «We are happy».
puedoHay | decir qué sabe hacer y dónde están las cosas en inglés | Esconded un juguete y que diga dónde está: «in the box», «on the table», «under the bed».
frases2 | entender frases cortas en inglés | Poned cinco minutos de unos dibujos que ya conozca, en inglés, y que cuente qué ha pasado.
haveGot | decir lo que tiene en inglés | Que cuente lo que hay en su mochila: «I've got a pencil», «I've got two books».
lectura1 | leer textos cortos en inglés | Leed juntos un cuento fácil en inglés y que señale en el dibujo lo que entiende.
rutinas | contar en inglés lo que hace cada día | Antes de dormir, que diga tres cosas que hace siempre: «I get up», «I have breakfast», «I go to school».
preguntas3 | hacer preguntas en inglés | Jugad a las entrevistas: por turnos, tres preguntas que empiecen por «Do you like…?».
frases3 | preguntar qué, dónde y cuánto en inglés | Montad una tienda con cosas de casa y que pregunte «How much is it?».
numeros100 | los números hasta 100 en inglés | Que lea en inglés los números de las matrículas o de los portales, de dos en dos cifras.
plurales | los plurales en inglés | Al guardar la compra, que nombre lo que hay de varios: «two boxes», «three tomatoes».
ahora | contar en inglés lo que está pasando | Mirad por la ventana y que diga qué hace la gente: «She is running», «He is eating».
horas | decir la hora en inglés | Preguntadle la hora en inglés tres veces al día: «What time is it?».
lectura2 | leer textos y encontrar un dato en inglés | Buscad una receta o un anuncio en inglés y que encuentre un número y una palabra que conozca.
comparar | comparar en inglés | Poned dos cosas juntas y que compare: «The red car is bigger than the blue car».
reglasPasado | las normas y lo que hizo ayer en inglés | Que escriba dos normas de casa con «must» y cuente algo de ayer con «I played» o «I watched».
frases4 | entender frases más largas en inglés | Escuchad una canción en inglés con la letra delante y buscad juntos tres frases que entienda.
elMas | decir «el más» en inglés | Haced los récords de la familia: «the tallest», «the funniest», «the fastest».
lectura3 | entender textos en inglés aunque no lo digan todo | Que lea una página en inglés y la cuente en español con sus palabras.
irregulares | los pasados irregulares en inglés | En la cena, que diga tres cosas de hoy con «I went», «I ate» y «I saw».
pasadoPlanes | hablar en inglés de ayer y de los planes | Que cuente el plan del fin de semana: «I'm going to…», y pregunte por el vuestro.
frases5 | distinguir pasado, presente y planes en inglés | Decidle una frase en inglés y que responda si ya pasó, pasa ahora o es un plan.
lectura4 | leer textos largos en inglés | Que elija un tema que le guste y lea en inglés un párrafo cada día, sin traducir cada palabra.
futuro | dar consejos y hablar del futuro en inglés | Contadle un problema sencillo y que os aconseje: «You should…».
frases6 | las frases hechas en inglés | Elegid una expresión a la semana, como «Don't give up!», y usadla cuando venga bien.
clase2 | las órdenes de clase en inglés | Jugad a «Simon says» con órdenes de clase: «Stand up», «Look at the door», «Put your hand up».
gustos2 | decir en inglés qué comida le gusta | En la compra, preguntadle «Do you like…?» y que conteste «Yes, I do» o «No, I don't».
sonidos2 | las rimas y los sonidos del inglés | Decid una palabra corta, como «cat», y buscad entre todos otras que acaben igual.
describe2 | decir en inglés cómo es algo | Jugad al veo, veo: «It's a big red car», «It's a small dog».
tiempo2 | el tiempo que hace, en inglés | Cada mañana, que mire por la ventana y diga «It's sunny» o «It's cold».
rutina2 | contar su día en inglés | Mientras se prepara, que diga lo que hace: «I get up», «I brush my teeth».
meses2 | los días, los meses y las formas en inglés | Que diga en inglés qué día es hoy y en qué mes cae el cumpleaños de cada uno.
notas2 | las fiestas y las notas en inglés | Que escriba una tarjeta de cumpleaños o una nota corta en inglés para alguien de la familia.
numeros50 | los números hasta 50 en inglés | Jugad al bingo cantando los números en inglés, del 20 al 50.
`),
  maths: banco(`
potencias6 | las potencias: cuadrados y cubos | Doblad un papel por la mitad cinco veces y contad los cuadros: 2, 4, 8, 16, 32.
enteros6 | los números negativos | Mirad el congelador, los garajes del ascensor o el tiempo en la nieve.
fracComp6 | comparar y sumar fracciones distintas | Con dos vasos iguales: ¿hay más en medio vaso o en un tercio? ¿Y juntos?
fracMul6 | multiplicar y repartir fracciones | Haced una receta para el doble de personas y otra para la mitad.
simplifica6 | simplificar fracciones y pasarlas a decimales | Que diga de otra forma 0,5 kilos, 0,25 litros y 0,75 kilos.
divDec6 | multiplicar y dividir con decimales | Calculad cuántos vasos de 0,2 litros salen de una botella.
porcen6 | subidas, descuentos e impuestos | Buscad el IVA en un tique y comprobad si está bien calculado.
divis6 | problemas de múltiplos y divisores | Preparad bolsas iguales con galletas y nueces sin que sobre nada.
combinadas6 | el orden de las cuentas largas | Haced la misma cuenta en dos calculadoras: ¿dan lo mismo?
mental6 | trucos para calcular de cabeza | En la compra, que calcule de cabeza cuánto cuestan tres de algo.
magnitud6 | calcular a ojo con números grandes | ¿Cuántos segundos ha vivido? Primero a ojo y después con calculadora.
problemas6 | resolver problemas por partes | Que calcule cuánto cuesta un viaje en coche entre todos.
ecuacion6 | encontrar un número que falta | Jugad a «pienso un número»: lo doblo, sumo tres y da once.
patrones6 | encontrar la regla de una serie | Haced torres de vasos y adivinad cuántos hacen falta para diez pisos.
intereses6 | ahorrar y pedir prestado | Calculad cuánto se paga de más al comprar algo a plazos.
logica6 | pensar retos de lógica | Uno propone un acertijo y los demás solo pueden preguntar sí o no.
areas6 | la superficie de triángulos y rombos | Doblad una servilleta en diagonal: ¿qué parte ocupa?
angulos6 | ángulos que se completan | Que diga qué ángulo forman las agujas del reloj a varias horas.
cuerpos6 | prismas, pirámides y cilindros | Desmontad una caja de cereales y mirad sus caras.
volumen6 | cuánto cabe en una caja | Medid una caja de zapatos y calculad su volumen.
unidades6 | cambiar unidades de medida | Que ordene la despensa de lo que menos pesa a lo que más.
semejanza6 | ampliar dibujos y usar escalas | Dibujad el plano de su cuarto: un centímetro por cada 50.
coord6 | mover puntos y figuras | Jugad a los barcos y moved uno tres casillas a la derecha.
propor6 | saber si dos cosas son proporcionales | Si dos tardan una hora en recoger, ¿cuánto tardan cuatro?
graficos6 | leer y elegir gráficos | Buscad un gráfico en las noticias y que os lo explique.
media6 | medias, medianas y muestras | Calculad la edad media de la familia. ¿Alguien tiene esa edad?
azar6 | la probabilidad | Tirad dos dados treinta veces y apuntad qué suma sale más.
algoritmo6 | programas con repeticiones | Que escriba las órdenes para poner la mesa sin repetir líneas.
consumo6 | comparar ofertas | En el súper, que busque el precio por kilo de tres marcas.
horas6 | cuentas con horas y velocidad | Antes de un viaje, que calcule a qué hora llegaréis.
contar6 | contar todas las posibilidades | ¿De cuántas maneras podéis sentaros a la mesa?
millones5 | leer números muy grandes | Buscad en internet cuántos habitantes tienen tres ciudades y ordenadlas.
redondear5 | redondear y calcular a ojo | En el súper, que diga antes de llegar a la caja cuánto va a salir más o menos.
milesimas5 | los decimales | Pesad fruta en la balanza del súper y leed todos los decimales.
combinadas5 | el orden de las cuentas | Escribid 2 + 3 × 4 y probad con la calculadora del móvil. ¿Qué hace primero?
mental5 | trucos para calcular de cabeza | En el coche, preguntad 18 × 50 o 45 ÷ 5 y que explique el truco.
divisores5 | los divisores de un número | Con 24 garbanzos, buscad todas las formas de hacer montones iguales.
primos5 | los números primos | Escribid del 1 al 50 y tachad los de cada tabla. Los que quedan son primos.
mixtas5 | fracciones mayores que 1 | Con pizzas partidas en trozos: «si comemos 11 trozos de 8, ¿cuánta pizza es?».
fracDe5 | calcular una parte de una cantidad | «Hemos hecho 3/4 de los 200 km. ¿Cuántos llevamos?».
decPor5 | multiplicar y repartir con decimales | Mirad el precio de un yogur y que calcule cuánto cuestan seis.
problemas5 | problemas de varios pasos | Que calcule lo que cuesta una tarde de cine para toda la familia, con palomitas.
patrones5 | descubrir la regla de una serie | Buscad en una piña o en un girasol las espirales y contadlas.
incognita5 | averiguar un número escondido | «Pienso un número, lo multiplico por 3, sumo 4 y sale 19». Por turnos.
romanos5 | los números romanos y los siglos | Leed el año o el siglo en las placas de los edificios antiguos.
logica5 | los acertijos | Poned un acertijo en la cena. No vale dar la solución hasta el postre.
angulos5 | medir ángulos | Buscad en casa ángulos rectos, agudos y obtusos: tijeras, puertas, relojes.
circulo5 | el radio y el diámetro | Medid el diámetro de tres platos y que diga el radio.
poligonos5 | los triángulos y los cuadriláteros | Buscad triángulos en grúas, puentes y tejados. ¿De qué clase son?
cuerpos5 | los cuerpos geométricos | Desmontad una caja de cereales y mirad qué figuras salen.
unidades5 | cambiar de unidad | Al cocinar: «¿cuántos mililitros son medio litro?».
coordenadas5 | las coordenadas | Jugad a hundir la flota.
giros5 | girar y ampliar figuras | Ampliad un dibujo pequeño con una cuadrícula al doble.
compuesta5 | áreas y perímetros | Medid su cuarto: ¿cuántos metros de borde y cuántos cuadrados de suelo?
graficos5 | los gráficos y las encuestas | Que haga una encuesta a la familia y la dibuje con barras.
moda5 | la media, la moda y el rango | Apuntad los minutos que tardáis en ir al cole una semana y calculad la media.
probable5 | calcular probabilidades | Tirad dos dados muchas veces: ¿qué suma sale más?
compra5 | comparar precios | En el súper, mirad en la etiqueta el precio por kilo de dos marcas.
algoritmo5 | seguir y crear programas | Que escriba los pasos para hacer un sándwich y seguidlos al pie de la letra.
sexag5 | sumar minutos y segundos | Sumad lo que duran tres canciones.
superficie5 | las unidades de superficie | Dibujad con tiza un metro cuadrado en el suelo.
escalas5 | mapas y proporciones | Que adapte una receta de 4 personas a los que sois en casa.
combinar5 | contar todas las posibilidades | ¿Cuántos conjuntos distintos puede hacer con 3 camisetas y 4 pantalones?
descomponer4 | qué vale cada cifra de un número grande | Leed los kilómetros del coche y preguntad cuánto vale cada cifra.
sumar4 | sumas y restas con números grandes | Sumad los precios de dos muebles de un folleto y calculad la diferencia.
propiedades4 | trucos para multiplicar y sumar | Preguntad 6 × 14 y que lo parta: 6 × 10 y 6 × 4.
prueba4 | comprobar una división | Al repartir galletas, que compruebe: lo de cada uno, por cuántos sois, más lo que sobra.
mental4 | calcular de cabeza | De camino al cole, tres cuentas de cabeza y que diga cómo las ha hecho.
ordenFrac4 | comparar fracciones | Con la pizza: ¿qué es más, un cuarto o un octavo?
estimar4 | saber si un resultado puede ser | En el súper, que diga a ojo cuánto va a costar todo antes de pagar.
rectas4 | rectas paralelas y perpendiculares | En la calle, buscad líneas que nunca se juntan y esquinas rectas.
patrones4 | descubrir la regla de una serie | Turnaos: uno dice cuatro números y el otro adivina el siguiente.
romanos4 | los números romanos | Buscad números romanos en relojes, iglesias y tomos de libros.
logica4 | acertijos de pensar | Poneos un acertijo en la sobremesa y dejad tiempo para pensar.
figuras4 | las clases de polígonos | Buscad por casa figuras de tres, cuatro, cinco y seis lados.
cuerpos4 | prismas y pirámides | Desmontad una caja de cartón y contad sus caras.
perimetro4 | medir el borde de las cosas | Medid el borde de una mesa y de una alfombra. ¿Cuál gana?
gastos4 | lo que entra, lo que sale y lo que se guarda | Que apunte su paga y sus gastos durante un mes.
duracion4 | calcular cuánto dura algo | Preguntad: «Son las seis y diez y la peli dura hora y media, ¿a qué hora acaba?».
compara4 | comparar medidas | Buscad en la cocina qué pesa más: 1 kilo y medio o 1200 gramos.
tablas4 | tablas y gráficos | Apuntad una semana qué fruta come cada uno y haced un gráfico.
azar4 | lo más y lo menos probable | Meted botones de dos colores en una bolsa y adivinad cuál saldrá.
incognita4 | encontrar el número que falta | Pensad un número: «le sumo 8 y me da 20». ¿Cuál es?
robot4 | arreglar una lista de órdenes | Escribid cómo se hace un bocadillo con un error y que lo encuentre.
plano4 | seguir caminos en un plano | Dibujad un plano de casa y esconded un tesoro.
datos4 | entender un problema | Contadle un problema con un dato que sobre y que diga cuál es.
mover4 | reflejar y mover figuras | Doblad un papel con pintura fresca y mirad la figura que sale.
cubos4 | contar cubos, también los que no se ven | Haced una torre con dados y contad los escondidos.
combinar4 | de cuántas maneras se puede elegir | Con tres camisetas y dos pantalones, ¿cuántos conjuntos salen?
leer9999 | los números hasta 9999 | Que lea en voz alta matrículas, años y los precios de los coches en los anuncios.
orden4 | ordenar números grandes | Buscad el año en que nacisteis todos y ordenadlos en una línea.
grupos3 | entender qué es multiplicar | Haced filas iguales de garbanzos y que diga la multiplicación.
queCuenta3 | elegir la cuenta de un problema | Al hacer la compra, inventad un problema y que diga solo qué cuenta haría.
inversas | la multiplicación y la división como contrarias | Decid «6 por 7, 42» y que conteste «42 entre 6, 7».
division3 | repartir y saber qué sobra | Repartid 17 galletas entre 5 platos: ¿cuántas van y cuántas sobran?
mental3 | calcular de cabeza | En el coche, sumas de 10 en 10 y de 100 en 100, sin papel.
redondeo3 | redondear | En el súper, que calcule más o menos cuánto costará todo antes de llegar a la caja.
series3 | seguir series de números | Subid las escaleras contando de 3 en 3, y bajad hacia atrás.
fraccion3 | las fracciones | Al cortar una pizza, que diga qué parte coge y qué parte queda.
poligonos | los polígonos | Buscad señales de tráfico y que diga cuántos lados tienen.
litros | medir litros, kilos y metros | Mirad las etiquetas de la nevera: ¿cuántos gramos?, ¿cuántos mililitros?
compras3 | usar euros y céntimos | Que pague algo pequeño en la tienda y compruebe el cambio.
duracion | calcular cuánto dura algo | Antes de una película, mirad a qué hora empieza y que calcule cuándo acaba.
moda3 | leer un gráfico | Apuntad los colores de 20 coches y dibujad las barras. ¿Cuál es la moda?
azar3 | lo seguro, lo posible y lo imposible | Con un dado, que diga algo seguro, algo posible y algo imposible.
igual3 | entender el signo igual | Escribid 4 × 5 = 12 + ? y que busque el número.
mover3 | seguir y deshacer un camino | En casa, que os dé órdenes para llegar a la cocina y volver.
ejes | la simetría | Doblad un papel, recortad una figura y abridlo. ¿Dónde está el eje?
bucles3 | las órdenes que se repiten | Inventad un baile con la orden «repite 3 veces».
parteDe | la mitad, un tercio, un cuarto | Repartid 12 fresas: que aparte la mitad, un tercio y un cuarto.
doble3 | los problemas de dos cuentas | Que calcule cuánto cuestan 3 zumos y cuánto sobra de 10 euros.
masMenos | decir quién tiene más o menos | Repartid uvas en dos platos y que diga dónde hay más, antes de contarlas.
amigos10 | las parejas que hacen 10 | Decid un número y que levante los dedos que faltan para 10.
posicion | encima, debajo, izquierda y derecha | Esconded un juguete y dad pistas: «está debajo de algo», «a la derecha de la puerta».
series1 | seguir una serie | Haced una fila con cuchara, tenedor, cuchara… y que ponga la siguiente.
cuerpos1 | las formas de las cosas | Buscad en la cocina algo con forma de esfera, de cubo y de cilindro.
ordinales1 | primero, segundo, tercero… | En una carrera por el pasillo o con coches, que diga quién llega primero, segundo y tercero.
hasta99 | los números hasta 99 | Haced montones de 10 garbanzos y contad de diez en diez.
sumar99 | sumar y restar hasta 99 | Con paquetes de 10 palillos y palillos sueltos, sumad 23 y 14.
igual1 | entender el signo igual | Poned 5 pinzas a un lado y 3 al otro. Que ponga las que faltan para que haya lo mismo.
comparaMide | comparar lo largo, lo que pesa y lo que cabe | Medid la mesa con palmos, primero los suyos y después los vuestros. ¿Por qué no sale igual?
votos | contar votos | Votad la película del viernes con garbanzos y que diga cuál ha ganado.
pasos1 | seguir pasos en orden | Que os dé órdenes para ponerle mermelada al pan, y cumplidlas al pie de la letra.
dobles1 | los dobles y las mitades | Poned los mismos dedos cada uno y que diga cuántos hay entre los dos.
falta1 | averiguar lo que falta | Poned 8 canicas, esconded unas cuantas y que diga cuántas faltan.
sumar10 | sumar hasta 10 | Al poner la mesa, preguntad: hay 4 tenedores y pongo 3 más, ¿cuántos hay?
restar10 | restar hasta 10 | Con 10 galletas o garbanzos, quitad unos cuantos y que diga cuántos quedan.
contar | contar | Que cuente las cucharas, los calcetines o los escalones haciendo grupos de 5.
vecino | el número de antes y el de después | En el ascensor o por la calle, señalad un número y que diga el de antes y el de después.
formas | reconocer figuras | Buscad por casa tres círculos, tres rectángulos y un triángulo.
sumar20 | sumar hasta 20 | Tirad tres dados y que sume los puntos llegando primero a 10.
restar20 | restar hasta 20 | Abrid un cuento antes de la página 20 y que calcule cuántas faltan para llegar a ella.
mayor | saber qué número es mayor | Sacad dos cartas cada uno, formad un número y que diga cuál gana.
serie | seguir una serie de números | Subid la escalera contando de 2 en 2 y, otro día, de 5 en 5.
reloj1 | leer la hora en punto | Avisadle cuando sea la hora en punto y que la lea en un reloj de agujas.
dinero1 | contar monedas y billetes | Que cuente las monedas de vuestro monedero empezando por las que más valen.
problemas1 | problemas de sumar y restar | Inventad problemas con la merienda: éramos 5 y se han ido 2, ¿cuántos vasos hacen falta?
sumar100 | sumar llevando hasta 100 | Que sume lo que cuestan dos cosas de la compra, en euros enteros.
restar100 | restar llevando hasta 100 | Que calcule cuántas páginas le faltan para acabar un libro.
decenas | decenas y unidades | Haced montones de 10 con macarrones: cuántos montones y cuántos sueltos.
dobles | el doble y la mitad | Que reparta por la mitad la fruta y calcule el doble de los platos que hay en la mesa.
reloj2 | leer la hora en punto y media | Decidle a qué hora es el baño o la cena y que avise mirando el reloj de agujas.
lados | contar los lados de las figuras | Dad un paseo y que busque señales de tráfico: cuántos lados tiene cada una.
hasta999 | sumar y restar hasta 999 | Que sume los kilómetros de dos viajes o las páginas de dos libros gordos.
cifras | cuánto vale cada cifra | Con tres cartas del 1 al 9, que forme el número más grande y el más pequeño que pueda.
mayor3 | comparar números de tres cifras | Que ordene de menor a mayor los precios de tres cosas de un folleto.
tabla1 | las tablas del 2, el 5 y el 10 | Contad pares de zapatos, dedos de las manos o monedas de 10 céntimos y que diga la multiplicación.
dinero2 | euros y céntimos | Dadle un puñado de monedas y que prepare justo lo que cuesta el pan.
reloj3 | leer y cuarto, y media y menos cuarto | Preguntadle la hora en un reloj de agujas cuando sean y cuarto o menos cuarto.
medidas1 | con qué se mide cada cosa | Que mida la mesa con un metro y pese la fruta en la balanza de la cocina.
barras | leer un gráfico | Haced una votación en casa sobre la cena y que dibuje una barra por cada plato.
tablas | las tablas de multiplicar | Dos minutos en el coche: tres preguntas de la tabla que más le cueste, y mañana otra vez.
sumar999 | sumar llevando con números grandes | Que sume en un papel el ticket de tres cosas, sin mirar el total, y luego lo compruebe.
restar999 | restar llevando con números grandes | Que calcule cuánto falta para una meta: pasos, páginas o cromos de la colección.
dividir | dividir para repartir | Que reparta las cartas o las uvas en partes iguales y diga antes cuántas tocan.
problemas2 | saber si hay que multiplicar o dividir | En la compra: si un paquete trae 6, ¿cuántos hay en 4 paquetes? ¿Y si los repartimos entre 3?
multiplicar | multiplicar por una cifra | Que calcule cuánto cuestan 6 menús o 4 entradas del mismo precio.
fraccion | qué es una fracción | Cortad la pizza o la tortilla en partes iguales y que diga qué fracción se come cada uno.
perimetro | medir el borde de una figura | Que mida con una cinta el borde de la mesa o de su cama.
reloj4 | leer cualquier hora en un reloj de agujas | Que diga la hora exacta cada vez que salgáis de casa.
cuerpos | reconocer cubos, cilindros y esferas | Que encuentre en la cocina un cilindro, una esfera y un prisma, y cuente sus caras.
medidas | pasar de una unidad de medida a otra | Mientras cocináis, que pase los gramos a kilos y los centímetros a metros.
barras2 | comparar datos en un gráfico | Buscad un gráfico en un periódico y que diga cuánto más tiene una barra que otra.
problemas3 | problemas de dos pasos | Contadle vuestras cuentas: tenía 30 €, gasté 12 y luego 5, ¿cuánto me queda? Que explique cada paso.
divResto | dividir cuando sobra algo | Que reparta 17 cosas entre 5 y diga cuántas tocan y cuántas sobran.
fraccionDe | calcular la fracción de una cantidad | Preguntadle cuánto son dos tercios de una docena de huevos.
angulos | distinguir ángulos | Con la esquina de un folio, que busque por casa ángulos rectos, más cerrados y más abiertos.
redondeo | redondear | Antes de pagar, que redondee los precios y diga cuánto costará todo más o menos.
problemas4 | problemas con un paso escondido | Que calcule las vueltas de comprar varias cosas iguales: 4 cuadernos de 3 € pagando con 20 €.
decimas | los números con décimas | Que mida su lápiz con una regla y lo diga con coma: 14,5 centímetros.
cambio | calcular las vueltas | Al comprar el pan, que diga antes cuánto os tienen que devolver.
cuadros | medir lo que ocupa una figura | Que calcule cuántas baldosas tiene el suelo del baño sin contarlas de una en una.
triangulos | los tipos de triángulos | Que haga triángulos con palillos: con los tres lados iguales, con dos y con ninguno.
digital | la hora en el reloj digital de 24 horas | Que lea la hora del móvil o de un horario de tren y la diga como se dice en casa.
dividir2 | dividir números más grandes | Que calcule cuánto toca a cada uno al repartir entre 6 una cuenta de 84 €.
moda | encontrar el dato que más se repite | Que apunte de qué color son los primeros 20 coches que pasan y diga cuál gana.
decMayor | comparar números con decimales | En el supermercado, que diga qué cuesta menos: 3,45 € o 3,7 €.
decSuma | sumar y restar con decimales | Que sume dos precios del ticket en un papel, con la coma debajo de la coma.
decDiez | multiplicar y dividir por 10 y por 100 | Que calcule lo que costarían 10 y 100 barras de pan.
equivalentes | las fracciones que valen lo mismo | Doblad un folio por la mitad y luego otra vez: que vea que 1/2 y 2/4 son lo mismo.
fracSuma | sumar fracciones con el mismo denominador | Con una pizza en 8 trozos, que sume lo que habéis comido entre dos.
multiplos | los múltiplos y los divisores | Que busque todas las formas de colocar 12 vasos en filas iguales.
multiplicar2 | multiplicar por dos cifras | Que calcule cuántas horas tienen 14 días y os explique cómo lo ha hecho.
porcentajes | los porcentajes | Mirad juntos el tanto por ciento de batería del móvil: qué quiere decir y cuánto falta.
tresFormas | pasar de fracción a decimal y a porcentaje | Cuando salga «la mitad» o «un cuarto», que lo diga de las otras dos maneras: 0,5 y 50 %.
area | calcular el área | Que mida su habitación y calcule cuántos metros cuadrados tiene.
dividir3 | dividir entre dos cifras | Que calcule cuánto cuesta cada mes algo que vale 180 € al año.
media | calcular la media | Que apunte cuánto duerme cinco noches y calcule la media.
potencias | las potencias | Doblad un papel y que cuente las capas: 2, 4, 8, 16. ¿Cuántas habrá al siguiente doblez?
tiempo | sumar horas y minutos | Que calcule a qué hora acabará la película si empieza a las 17:45.
proporcion | calcular en proporción | Que adapte una receta de 4 personas para 6.
rebajas | calcular descuentos | Buscad algo rebajado y que diga cuánto os ahorráis y cuánto se paga.
decMultiplicar | multiplicar con decimales | Que calcule lo que cuestan 3 kilos de fruta mirando el precio por kilo.
negativos | los números bajo cero | Mirad el tiempo en ciudades frías y que diga cuántos grados hay de diferencia con la vuestra.
orden | el orden de las operaciones | Que haga 4 + 3 × 5 y os explique por qué no da 35.
fracDistinta | sumar fracciones distintas | Con una taza de medir, que junte media taza y un tercio y piense cuánto es.
raices | los números cuadrados | Con piezas iguales, que haga cuadrados de 4, 9 y 16 y diga cuánto mide el lado.
circulo | medir círculos | Que rodee un plato con un hilo, lo mida y lo divida entre el ancho del plato: sale algo más de 3.
volumen | calcular cuánto cabe | Que llene una caja con piezas iguales contando solo una capa y el número de capas.
escalas | usar la escala de un plano | Que mida en un mapa la distancia entre dos sitios y calcule la real con la escala.
probabilidad | la probabilidad | Meted en una bolsa 2 fichas rojas y 3 azules: que diga qué es más fácil sacar y lo compruebe 20 veces.
datos | la media, la moda y el rango | Que apunte los goles o los puntos de cinco partidos y saque la media y el que más se repite.
angulosTri | los ángulos de un triángulo | Que recorte un triángulo de papel, le corte las tres puntas y las junte: forman una línea recta.
mcmMcd | los múltiplos y divisores comunes | Si uno riega cada 4 días y otro cada 6, que calcule cuándo coincidiréis.
mental | calcular de cabeza | De camino al cole, decid un número y que sume 10 o 9 sin escribir.
leer100 | leer y escribir números hasta 100 | Que lea en voz alta los portales y luego escriba uno con letras.
igualdad | comparar números y completar igualdades | Con garbanzos, poned montones a los dos lados de un folio y que los deje iguales.
medir | medir con la regla | Medid juntos cinco cosas de casa. Primero, que diga cuánto cree que miden.
calendario | usar el calendario | Que tache los días y cuente cuántos faltan para algo que espera con ganas.
pictograma | leer un gráfico de dibujos | Votad la cena del viernes: un círculo por voto. Que cuente los votos y diga qué gana.
patrones | seguir una serie de figuras | Haced un collar o una fila de cubiertos que se repita y que siga la serie.
ordinales | primero, segundo, tercero… | En la cola del supermercado, preguntad en qué puesto vais y cuántos hay delante.
centenas | los números hasta 999 | Buscad números de tres cifras en etiquetas y que diga centenas, decenas y unidades.
llevar999 | sumar y restar llevando | Una suma al día con lápiz y papel, y que os explique qué hace con «la que se lleva».
queCuenta | saber si un problema es de sumar o de restar | Contadle un problema con cosas de casa y que diga solo si suma o resta, y por qué.
compras | pagar y contar el cambio | Dejad que pague algo pequeño con un billete y que diga antes cuánto le devolverán.
cuerpos2 | los cuerpos: cubo, esfera, cilindro… | Buscad por la cocina un cilindro, una esfera y un cono.
mover | seguir y dar indicaciones | Esconded algo y guiadle: «tres pasos adelante, gira a la derecha». Luego, al revés.
medios | medio y cuarto, de litro y de kilo | Llenad una botella de un litro con vasos y que cuente cuántos caben.
estimar | calcular más o menos | Antes de pagar, que diga más o menos cuánto costará todo.
grupos | entender qué es multiplicar | Poned 3 platos con 4 galletas y que diga cuántas hay sin contarlas de una en una.
azar | lo seguro, lo posible y lo imposible | Meted pinzas de dos colores en una bolsa y que diga cuál es más fácil que salga.
simetria | las figuras que se doblan y coinciden | Doblad un papel, recortad una forma y abridlo.
repartir | repartir a partes iguales | Que reparta las uvas o los cromos entre todos y diga si sobra alguno.
dosPasos | los problemas con dos cuentas | Que os cuente con sus palabras qué pasa primero y qué pasa después, antes de calcular.
`),
  lengua: banco(`
tiempos6 | los tiempos simples y compuestos | Contad algo de hoy con «he», «había» y «habré».
subjuntivo6 | usar bien el subjuntivo | Pedid deseos por turnos: «Ojalá…», «Quiero que…».
clases6 | las clases de palabras | Leed un titular y que diga qué es cada palabra.
modalidad6 | preguntar, mandar, dudar o desear | Decid «ya vienes» como pregunta, como orden y como alegría.
tildes6 | las tildes difíciles | Buscad en un periódico cinco palabras acabadas en -mente.
parejas6 | «a ver» o «haber» y otras parejas | Que revise un mensaje vuestro y encuentre fallos.
ortografia6 | escribir palabras difíciles | Dictaos por turnos tres palabras que cuesten.
puntuacion6 | la raya, el paréntesis y el punto y coma | Escribid juntos una conversación corta con rayas.
lexico6 | prefijos, siglas y palabras precisas | Durante la cena está prohibido decir «cosa».
cohesion6 | unir bien las ideas de un texto | Que cuente su día usando «sin embargo» y «por eso».
correcto6 | frases que se dicen mal | Jugad a cazar «detrás mío» o «habían muchos».
predicado6 | las partes del predicado | Decid un verbo y que lo complete con qué, a quién y dónde.
origen6 | de dónde vienen las palabras | Buscad el origen de vuestros apellidos o de vuestro pueblo.
inferir6 | entender lo que no se dice | Parad una película y preguntad: ¿por qué ha hecho eso?
escuchar6 | escuchar con atención | Oíd una noticia y que os la resuma en dos frases.
exponer6 | explicar un tema | Que os explique en tres minutos algo que le guste.
debatir6 | debatir con razones | Elegid un tema de casa y que defienda lo contrario de lo que piensa.
bulos6 | descubrir noticias falsas | Cuando llegue una noticia rara, comprobadla juntos.
formal6 | escribir una carta formal | Escribid juntos al ayuntamiento con una petición real.
asertivo6 | decir las cosas con respeto | Ensayad cómo decir que no a un amigo.
respeto6 | hablar sin discriminar | Hablad de alguna frase hecha que pueda doler.
chats6 | escribir en chats y redes | Leed un mensaje en voz alta con tres tonos distintos.
narrador6 | quién cuenta una historia | Que cuente «Caperucita» como si fuera el lobo.
versos6 | medir versos | Contad las sílabas del estribillo de una canción.
teatro6 | teatro y cine | Representad una escena de su libro preferido.
comunicacion6 | las partes de la comunicación | Decid algo solo con gestos y que lo adivine.
lenguas6 | las lenguas de España y del mundo | Aprended a decir «gracias» en cinco lenguas.
clasicos6 | grandes obras y autores | Id a la biblioteca a por un clásico adaptado.
reglasTilde5 | las reglas de las tildes | Buscad en un cartel tres palabras con tilde y que explique por qué la llevan.
nombres5 | las clases de nombres | Decid por turnos nombres de cosas que no se pueden tocar.
pronombres5 | los pronombres | Contad algo sin decir ningún nombre y que adivine de quién habláis.
adverbios5 | adverbios y preposiciones | Haced algo «despacio», «lejos» o «mal» y que adivine la palabra.
tiempos5 | los tiempos del verbo | Preguntad qué hacía a los 4 años y qué hizo ayer. ¿Notáis la diferencia?
familias5 | las familias de palabras | ¿Quién encuentra más palabras de la familia de «sol» o de «pan»?
puntuacion5 | los signos de puntuación | Leed «Vamos a comer niños» y buscad dónde falta la coma.
letras5 | palabras difíciles de escribir | Poned en la nevera la palabra difícil de la semana.
diccionario5 | usar el diccionario | Abrid el diccionario al azar y aprended una palabra rara.
intencion5 | qué se quiere decir con una frase | Decid «qué bien» con cinco tonos distintos.
nucleo5 | el sujeto y el predicado | Uno dice un sujeto muy raro y otro lo termina con un verbo.
enlaces5 | unir bien las ideas | Contad el día usando «primero», «sin embargo» y «por último».
neologismos5 | palabras nuevas y antiguas | Preguntad a los abuelos por palabras que ya no se usan.
inferir5 | leer entre líneas | En una película, parad y preguntad: «¿qué está pensando de verdad?».
escuchar5 | escuchar con atención | Poned un aviso o una noticia de la radio y haced dos preguntas.
tipos5 | los tipos de textos | Buscad por casa cinco textos distintos: receta, factura, cuento, prospecto.
argumentar5 | convencer con razones | Si quiere algo, que os dé tres razones buenas.
noticia5 | las noticias | Que escriba el titular del día de la familia.
resumen5 | resumir | Después de leer un capítulo, que lo cuente en dos frases.
generos5 | cuentos, poemas y teatro | Representad juntos una escena de un cuento.
registro5 | hablar según con quién | Que llame él para pedir una cita o una pizza.
buscarCitar5 | buscar información | Ante una duda, buscadla en dos sitios y comparad.
oral5 | hablar en público | Que ensaye su exposición delante de la familia.
lenguas5 | las lenguas y el respeto | Aprended a decir «gracias» en gallego, catalán, euskera y lengua de signos.
poesia5 | los poemas | Escribid juntos un poema de cuatro versos que rimen.
clasicos5 | mitos y libros famosos | Leed un mito griego o un trozo adaptado de Don Quijote.
inferir4 | entender lo que un texto no dice | Leed un cuento juntos y preguntad: «¿Cómo lo sabes, si no lo pone?».
escuchar4 | escuchar y sacar conclusiones | Oíd una noticia de la radio y que os cuente lo más importante.
adjetivo4 | los adjetivos | Describid una comida con tres adjetivos sin repetir ninguno.
signos4 | los signos de puntuación | Leed un diálogo de un cuento, cada uno con la voz de un personaje.
reglas4 | las reglas de b, v, g, j y h | Haced una lista en la nevera con las palabras que más se le resisten.
varios4 | palabras con varios significados | Buscad dos significados para «banco», «hoja», «planta» y «copa».
exponer4 | textos que explican algo | Elegid un animal en un libro o una enciclopedia y que os cuente tres datos.
parrafos4 | escribir en párrafos | Que escriba tres párrafos sobre su fin de semana: viernes, sábado y domingo.
comunicar4 | adaptar cómo habla a cada persona | Que pida lo mismo de dos maneras: a su primo y a la directora.
hablas4 | las distintas formas de hablar | Preguntad a los abuelos por palabras de su pueblo.
xs4 | palabras con x o con s | Buscad en el súper palabras con x en las etiquetas.
acento4 | palabras agudas, llanas y esdrújulas | Llamad a los de casa «gritando» su nombre: ¿qué sílaba suena más?
quien4 | el sujeto y el predicado | Uno dice quién y otro dice qué hace. Salen frases muy graciosas.
verbo4 | los verbos | Decid una frase de hoy y que la pase a ayer y a mañana.
resumir4 | resumir | Después de una película, que la cuente en tres frases.
personajes4 | personajes, tema y argumento | Preguntad quién era el malo y qué quería, y si él habría hecho lo mismo.
poemas4 | los poemas | Aprended juntos un poema corto y recitadlo.
opinar4 | distinguir hechos de opiniones | En la cena, cada uno dice un hecho y una opinión. Los demás adivinan cuál es cuál.
fiable4 | saber si una información es de fiar | Ante un vídeo sorprendente, buscadlo juntos en otros dos sitios.
planear4 | planear, escribir y revisar | Antes de escribir, que haga una lista de ideas. Al acabar, que lo lea en voz alta.
imagenes4 | leer carteles, cómics y tablas | Mirad juntos el horario del autobús o el folleto de un museo.
dichos4 | refranes y frases hechas | Elegid un refrán de la semana y usadlo cuando venga a cuento.
prestamos4 | de dónde vienen las palabras | Buscad el origen de «chocolate», «sofá» o «aceituna».
juegoPal4 | jugar con las palabras | Jugad en el coche a encadenar palabras o a buscar palíndromos.
ideaPrincipal | encontrar la idea principal | Tras leer un cuento o una noticia, que lo cuente en una sola frase.
escuchar3 | escuchar y entender | Escuchad una noticia de la radio y que diga qué ha pasado y dónde.
diccionario | usar el diccionario | Elegid una palabra rara al día y buscadla juntos.
comas | los signos de puntuación | Dictadle la lista de la compra en una frase, con sus comas.
concordar | que las palabras vayan de acuerdo | Decid «zapatos» y que añada un color: «rojos». Después, «camisa».
describir3 | describir | Que describa un objeto sin decir su nombre y los demás lo adivinen.
gue3 | escribir gu y gü | Buscad en casa y en la calle palabras con gue, gui, güe y güi.
finalDZ | las palabras acabadas en d y en z | Decid «luz» y que conteste «luces». Después, «red», «pez», «pared».
partir | dividir palabras en sílabas | Dad palmadas con los nombres de toda la familia.
narracion3 | las partes de un cuento | Inventad un cuento entre todos: uno empieza, otro pone el problema y otro lo acaba.
conectores3 | unir ideas | Que cuente su día usando «primero», «después», «porque» y «al final».
textos3 | los tipos de textos | Mirad el buzón: ¿qué es un anuncio, qué es una carta y qué es un aviso?
poemas3 | los poemas y el teatro | Leed un diálogo de un cuento poniendo una voz a cada personaje.
intencion3 | para qué decimos las cosas | Decid la misma frase como orden, como pregunta y como deseo.
repetir3 | escribir sin repetir | Leed juntos algo que haya escrito y tachad las palabras repetidas.
buscar3 | buscar información | Buscad juntos una duda suya en dos sitios y comparad lo que dicen.
hablar3 | hablar y ponerse de acuerdo | Elegid la película por turnos: cada uno da una razón antes de votar.
refranes3 | los refranes | Que pregunte a los abuelos su refrán favorito y qué quiere decir.
lenguas3 | las lenguas de España | Escuchad una canción en gallego, catalán o euskera.
resumir3 | resumir | Que cuente una película en tres frases.
metaforas3 | las comparaciones | Jugad a completar: «Tan alto como…», «Brilla como…».
vocales | las vocales | Decid palabras alargando la vocal, «saaal», y que diga cuál suena.
pbd | no confundir p, b y d | Dibujad la letra con el dedo en la espalda y que adivine cuál es.
formar | juntar sílabas | Decid una palabra a trozos, «ca… mi… sa», y que la junte.
escuchar1 | entender lo que oye | Contadle algo del día en dos frases y preguntadle quién salía y qué pasó.
cortesia | saludar, pedir y escuchar | En la mesa, un juego: quien pida algo sin «por favor» se levanta a por la servilleta.
digrafos | las letras ch, ll y ñ | Buscad en un cuento palabras con ch, ll y ñ, y rodeadlas con el dedo.
unoVarios | decir uno o varios | Al guardar la compra, decid «un tomate» y que conteste «tres tomates».
accion1 | las palabras que nombran y las de acción | Jugad a la mímica: uno hace una acción y los demás la dicen.
signos1 | preguntar y sorprenderse | Leed la misma frase como pregunta, como sorpresa y normal.
orden1 | contar en orden | Antes de dormir, que cuente qué hizo primero, después y al final.
textos1 | para qué sirve lo escrito | Haced juntos la lista de la compra y que la lea en la tienda.
cuentos1 | los cuentos | Leed un cuento cada noche y parad a la mitad: ¿qué pasará ahora?
adivinanzas | las adivinanzas | Contad una adivinanza en el coche y que invente otra.
compuestas | las palabras hechas con dos | Buscad por casa palabras dobles, como abrelatas, paraguas o lavaplatos.
silabas | separar en sílabas | Dad palmadas con los nombres de la familia: una por cada golpe de voz.
letra | con qué letra empieza una palabra | Jugad al veo, veo con la primera letra.
contrarios | las palabras contrarias | Uno dice una palabra y el otro la contraria: alto, bajo; lleno, vacío.
rimas | las rimas | Inventad rimas con los nombres de la familia, aunque sean disparatadas.
articulos | usar el, la, los, las | Al guardar la compra, que nombre cada cosa con su palabra delante: el pan, las peras.
lectura | entender lo que lee | Leed juntos diez minutos y que cuente con sus palabras qué ha pasado y por qué.
mayusculas | las mayúsculas y el punto | Que escriba la lista de invitados o una nota para la nevera y repase mayúsculas y puntos.
caQui | escribir ca, que, qui, co, cu | Que escriba en la lista de la compra queso, café, calabaza y mantequilla.
ordenar | construir frases con sentido | Escribid una frase, recortad las palabras y que la ordene.
plurales | los plurales | Decid una palabra y que diga varios: un pez, dos peces; una luz, dos luces.
cz | escribir con c o con z | Que escriba cinco cosas de la cocina con za, zo, zu, ce o ci: azúcar, taza, cereza.
gu | escribir ga, gue, gui, go, gu | Que busque en un cuento tres palabras con gue o gui y las copie.
alfabeto | el orden alfabético | Que ordene por la letra inicial los cuentos o los nombres de la familia.
femeninos | el masculino y el femenino | Decid un oficio o un animal y que diga su pareja: actor, actriz; caballo, yegua.
sinonimos | las palabras que significan lo mismo | Que cambie una palabra de una frase por otra que diga casi lo mismo.
tiposFrase | distinguir preguntas, exclamaciones y negaciones | Decid la misma frase preguntando, con sorpresa y con «no», y que adivine cuál es.
mn | escribir m delante de p y b | Dictadle cinco palabras: tambor, campo, bombilla, invierno, sombrero.
rr | escribir r o rr | Que busque por casa cosas con el sonido fuerte de la r y las escriba: jarra, radio, perro.
clases | distinguir nombres, adjetivos y verbos | Mirad una foto: que diga tres cosas que se ven, cómo son y qué hacen.
tonica | encontrar la sílaba que suena más fuerte | Decid los nombres de la familia alargando la sílaba que suena más fuerte: Paaablo, Marííía.
gj | escribir con g o con j | Haced una lista en la nevera con las que falla, como «coger» o «jirafa», y preguntad una al día.
familias | las familias de palabras | A partir de «pan», «flor» o «mar», ver quién saca más palabras de la misma familia.
persona | decir bien el verbo según la persona | Elegid un verbo y que lo diga con yo, tú, ella, nosotros, vosotras y ellos.
tiempos | el pasado, el presente y el futuro | En la cena, que diga algo de ayer, algo de hoy y algo de mañana.
bv | escribir con b o con v | Que cuente por escrito qué hacía de pequeño: jugaba, cantaba, soñaba. Todas esas van con b.
colectivos | las palabras que nombran grupos | Preguntadle cómo se llama un grupo de ovejas, de peces, de árboles o de músicos.
h | escribir con h | Que busque en la cocina y en el baño palabras con h y haga una lista: huevo, harina, higo.
prefijos | cambiar el significado con un trozo de palabra | Jugad a deshacer: hacer, deshacer; ordenar, desordenar; leer, releer.
determinantes | las palabras que acompañan al nombre | Que señale cosas cercanas y lejanas: este vaso, ese libro, aquel árbol.
lly | escribir con ll o con y | Dictadle tres frases cortas con lluvia, silla, yogur, calle y ayer.
tildes | poner las tildes | Que busque en un cartel o en un envase tres palabras con tilde y explique por qué la llevan.
acento | distinguir agudas, llanas y esdrújulas | Decid palabras de la cena y que diga dónde suena más fuerte: jamón, tomate, plátano.
diptongos | las vocales que van juntas o separadas | Dad palmadas con «cielo» y con «poeta» y que diga en cuál se separan las vocales.
sujeto | encontrar quién hace la acción | Leed una frase de un cuento y que diga quién lo hace y qué se cuenta de él.
ortografia | escribir sin faltas las palabras que se confunden | Que escriba un mensaje a un familiar y lo repase con vosotros antes de enviarlo.
diacritica | las tildes que distinguen palabras | Que escriba dos frases con «tú» y «tu», y otras dos con «él» y «el».
homofonos | las palabras que suenan igual | Que invente una frase con hay, ahí y ay.
relato | usar bien los verbos al contar algo | Que cuente qué estaba haciendo cuando pasó algo gracioso.
dichos | las frases hechas | Usad una frase hecha al día y que adivine qué quiere decir.
modos | los modos del verbo | Que diga algo que ha pasado, algo que desea con «ojalá» y una orden.
oracion | las partes de la oración | Decid una frase y que responda: ¿qué?, ¿a quién?, ¿cuándo? y ¿dónde?
conectores | unir ideas al escribir | Que explique por qué quiere algo usando «porque», «además» y «sin embargo».
literatura | los tipos de textos literarios | Leed un poema y un trozo de teatro en voz alta y que diga en qué se notan.
puntos | las mayúsculas y los puntos | Que escriba dos frases sobre su día y las repaséis juntos: mayúsculas y puntos.
nombres | las palabras que nombran | Jugad a decir un nombre de persona, un animal, una cosa y un lugar con la misma letra.
trabadas | palabras con pl, br, tr… | Buscad en casa cosas que lleven dos letras pegadas, como plato, libro o cuadro.
escuchar | entender lo que oye | Leedle un cuento corto y preguntadle quién sale, qué pasa y cómo acaba.
textos | para qué sirve cada texto | Buscad en casa una receta, una lista, una carta y un cartel, y que diga para qué son.
campos | agrupar palabras | Decid tres palabras de un grupo y una que no pega. Que encuentre la intrusa.
comoEs | describir | Que describa a alguien de la familia sin decir el nombre, y los demás adivinan.
cuando | los verbos: ayer, hoy y mañana | En la cena, que cuente algo que hizo ayer y algo que hará mañana.
enlaces | contar las cosas en orden | Que explique cómo se hace un bocadillo con «primero», «después» y «al final».
hablar | escuchar y hablar con respeto | En la mesa, por turnos: uno habla y los demás escuchan sin interrumpir.
cuentos | los cuentos, los poemas y el teatro | Inventad un cuento entre todos: uno el principio, otro el problema y otro el final.
diminutivos | las palabras con -ito, -ico y -azo | Coged un objeto de la mesa y decidlo en pequeño y en grande: «platito», «platazo».
dosSentidos | las palabras con dos significados | Buscad palabras con dos significados, como «banco» u «hoja», y haced un dibujo de cada uno.
`),
  natura: banco(`
sistemas6 | cómo trabajan juntas las partes del cuerpo | Tomaos el pulso antes y después de subir escaleras.
celulas6 | células, tejidos y órganos | Mirad la piel fina de una cebolla con una lupa.
adolescencia6 | los cambios de la adolescencia | Contadle cómo lo vivisteis vosotros y dejad que pregunte.
relaciones6 | las relaciones sanas | Hablad de qué hace un buen amigo y qué no.
dieta6 | comer sano y cuidar el planeta | Que prepare el menú de un día con productos de temporada.
adicciones6 | prevenir adicciones | Ensayad cómo decir que no cuando insisten.
emergencias6 | saber actuar en una emergencia | Simulad una llamada al 112: dónde, qué y cuántos.
salud6 | las enfermedades y la salud mental | Preguntaos cada noche: ¿cómo te has sentido hoy?
genes6 | los genes y la evolución | Comparad fotos: ¿en qué se parece a cada abuelo?
fuerzas6 | las fuerzas y el rozamiento | Empujad una caja sobre baldosas y sobre una alfombra.
densidad6 | por qué las cosas flotan | Meted un huevo en agua dulce y en agua con mucha sal.
circuitos6 | los circuitos eléctricos | Buscad en casa qué se apaga al bajar cada interruptor del cuadro, con un adulto.
centrales6 | de dónde viene la electricidad | Mirad en la factura de dónde sale la energía.
metodo6 | hacer buenos experimentos | Plantad dos lentejas iguales: una con luz y otra sin luz.
robots6 | los robots y sus sensores | Buscad aparatos de casa que noten algo y actúen solos.
prototipo6 | inventar y mejorar | Con cartón, haced un soporte para el móvil y mejoradlo.
datosDigitales6 | buscar y ordenar información | Ordenad juntos las fotos en carpetas con nombre y fecha.
profesiones6 | profesiones de ciencia | Que entreviste a alguien sobre su trabajo.
volar6 | cómo vuelan los aviones y cohetes | Haced tres aviones de papel y medid cuál llega más lejos.
ia6 | la inteligencia artificial | Haced una pregunta a una IA y comprobad si acierta.
cientificos6 | grandes científicas y científicos | Elegid uno y contad su vida en un minuto.
digestion5 | la digestión y la respiración | Masticad pan un minuto: ¿por qué empieza a saber dulce?
sangre5 | el corazón y los riñones | Tomaos el pulso sentados y después de subir la escalera.
relacion5 | los sentidos y el cerebro | Dejad caer una regla y que la coja al vuelo: así se ven los reflejos.
nacer5 | cómo empieza la vida | Contadle cómo fue su nacimiento o su llegada a la familia.
pubertad5 | los cambios del cuerpo al crecer | Contadle cómo os sentíais a su edad. Que sepa que puede preguntar.
menus5 | comer bien y leer etiquetas | En el súper, comparad el azúcar de dos cereales.
drogas5 | decir no al tabaco y al alcohol | Ensayad cómo decir que no cuando otros insisten.
descanso5 | dormir bien y usar menos pantallas | Dejad todos los móviles fuera del cuarto por la noche.
enfermedades5 | cómo no ponerse enfermo | Repasad juntos su cartilla de vacunas.
densidad5 | la masa, el volumen y flotar | Probad qué frutas flotan en un barreño, con piel y sin piel.
formasEnergia5 | las formas de energía | Elegid un aparato y decid qué energía entra y cuál sale.
renovables5 | las energías renovables | En un viaje, contad molinos de viento y paneles solares.
circuitos5 | los circuitos eléctricos | Abrid una linterna y seguid el camino desde la pila hasta la bombilla.
fases5 | cómo se investiga | Haced tres aviones de papel distintos y medid cuál llega más lejos.
diseno5 | inventar y mejorar | Con pajitas y cinta, construid un puente que aguante un libro.
accidentes5 | evitar accidentes | Buscad peligros por casa y arreglad uno.
ordenador5 | trabajar con el ordenador | Ordenad juntos las carpetas y haced una copia de las fotos.
electroiman5 | la electricidad y los imanes | Buscad qué aparatos de casa llevan imanes: altavoz, timbre, motor.
vuelo5 | por qué vuelan los aviones | Soplad por encima de una tira de papel: ¿sube o baja?
hitos5 | los grandes descubrimientos | Elegid un invento y pensad cómo sería un día sin él.
animales4 | cómo comen, nacen y viven los animales | Elegid un animal y pensad para qué le sirve cada parte del cuerpo.
plantas4 | cómo viven las plantas | Plantad una lenteja o una alubia y medidla cada semana.
redes4 | cómo dependen unos seres vivos de otros | En el campo, pensad quién se come a quién.
biodiver4 | cuidar la variedad de seres vivos | Poned en la ventana una planta con flores y contad qué insectos vienen.
regalos4 | lo que nos da la naturaleza | En la mesa, pensad de qué planta o animal sale cada cosa.
estudio4 | aprender a estudiar | Que os explique la lección como si fuera el maestro.
emociones4 | entender y calmar las emociones | Contad cada uno un momento bueno y uno difícil del día.
huesos4 | los huesos y los músculos | Tocaos el codo, las costillas y la rodilla y decid qué hacen.
microbios4 | los microbios | Lavaos las manos juntos cantando una canción entera.
maquinas4 | las máquinas simples | Buscad en la cocina tres palancas: tijeras, cascanueces, abrelatas.
imanes4 | los imanes y las fuerzas | Con un imán de la nevera, probad qué cosas de casa atrae.
cambios4 | los cambios de la materia | Haced hielo y luego un bizcocho: ¿qué se puede deshacer?
conducir4 | el calor y los materiales | Tocad una cuchara de metal y otra de madera. ¿Cuál parece más fría?
instrumentos4 | medir e investigar | Apuntad la temperatura de la calle una semana y buscad qué cambia.
proyecto4 | inventar y construir | Con cartón y cinta, construid algo que resuelva un lío de casa.
bloques4 | programar con bloques | Dadle órdenes de robot para llegar a la puerta: «avanza 3, gira».
digital4 | usar bien los aparatos digitales | Cread juntos una contraseña larga que solo sepáis vosotros.
luz4 | la luz, las sombras y el sonido | Haced sombras con las manos en la pared y acercadlas a la luz.
inventoras4 | personas que hicieron ciencia | Elegid un invento de casa y buscad quién lo hizo.
nutricion3 | cómo usa el cuerpo la comida | Mirad la etiqueta de los cereales y buscad cuánto azúcar llevan.
vertebrados3 | los grupos de animales | Decid un animal y que diga si es mamífero, ave, reptil, anfibio o pez.
invertebrados3 | los animales sin huesos | Levantad una piedra del campo, mirad qué hay y volved a ponerla.
plantas3 | cómo viven las plantas | Tapad media hoja de una planta con cartulina y mirad qué pasa en una semana.
cientifico3 | investigar | Probad qué papel absorbe más agua: servilleta, folio o papel de cocina.
emociones3 | poner nombre a lo que siente | En la cena, cada uno cuenta un momento bueno y uno malo del día.
fuerzas3 | las fuerzas y los imanes | Con un imán de la nevera, que busque qué se pega y qué no.
materia3 | sólidos, líquidos y gases | Hinchad un globo y pasad agua de un vaso alto a uno bajo. ¿Qué cambia?
cambios3 | los cambios de las cosas | En la cocina, que diga si cada cambio puede volver atrás o no.
energia3 | la energía | Que revise la casa y apague lo que nadie esté usando.
cadenas3 | quién come a quién | Inventad una cadena de tres seres vivos que vivan cerca de casa.
programar3 | dar órdenes a un ordenador | Escribid juntos los pasos para hacer un sándwich, sin saltarse ninguno.
disenar3 | diseñar y construir | Haced un puente de papel que aguante un coche de juguete.
termometro3 | el calor | Poned una cuchara de metal y una de madera en agua templada y tocadlas.
sabias3 | los grandes descubrimientos | Elegid una científica y buscad qué descubrió.
siento1 | decir lo que siente | Poned caras delante del espejo y adivinad: contento, triste, enfadado o con miedo.
plantas1 | las partes de una planta | Plantad una judía en un vaso con algodón y mirad qué sale primero.
comida1 | de dónde viene la comida | En la compra, que diga si cada cosa viene de una planta o de un animal.
mirar1 | mirar y probar como en la ciencia | En la bañera, que diga qué flotará y lo compruebe.
animales1 | cómo son los animales | Pensad en un animal y que lo adivine preguntando por pelo, plumas y patas.
materiales1 | de qué están hechas las cosas | Con los ojos cerrados, que toque un objeto y diga si es de madera, metal o tela.
luz1 | la luz, la sombra y los sonidos | Haced animales de sombra en la pared con una linterna.
cuidar1 | cuidar de los animales y las plantas | Que se encargue de regar una planta o de poner agua a la mascota.
aparatos1 | usar los aparatos con cuidado | Recorred la casa y que señale qué puede usar solo y qué no.
mezcla1 | mezclar y derretir | Haced una macedonia y dejad un hielo en un plato para ver qué pasa.
nacer1 | cómo nacen los seres vivos | Contadle cómo era de bebé, con fotos.
sentidos | los cinco sentidos | Con los ojos tapados, que adivine un alimento por el olor, el tacto o el sabor.
vivos | qué está vivo y qué no | En un paseo, que señale tres seres vivos y tres cosas que no lo son.
higiene | los hábitos sanos | Que prepare un dibujo con lo que hace antes de comer y antes de dormir.
casas | dónde viven los animales | Buscad en el parque un nido, una telaraña o un hormiguero y que diga quién vive ahí.
animales | los grupos de animales | Jugad a adivinar un animal con preguntas: ¿tiene plumas?, ¿pone huevos?, ¿vive en el agua?
comida | qué comen los animales | Que diga qué come cada animal que conozca y si es carnívoro, herbívoro u omnívoro.
plantas | las partes de las plantas | Plantad una lenteja en algodón húmedo y que dibuje cada día qué parte ha salido.
agua | el hielo, el agua y el vapor | Dejad un hielo en un plato y que apunte cuánto tarda en ser agua.
vertebrados | los animales con y sin huesos | En la pescadería, que diga cuáles tienen huesos y cuáles no: sardina, gamba, mejillón.
cuerpo | los órganos del cuerpo | Que se busque el pulso, corra un minuto y lo cuente otra vez.
salud | los animales y los hábitos sanos | Que haga el menú de un día con fruta, verdura y agua, y explique por qué.
reinos | los grupos de seres vivos | Cuando salgan champiñones para comer, que explique por qué no son plantas.
maquinas | las máquinas sencillas y los imanes | Que busque en casa una palanca, una rueda y una cuña, y pruebe un imán en cinco objetos.
ecosistemas | cómo dependen unos seres vivos de otros | Que invente una cadena de quién come a quién con animales de vuestra zona.
calor | el calor y los cambios de estado | Meted una cuchara de metal y otra de madera en agua templada: ¿cuál se calienta antes?
fuerzas | las fuerzas, la luz y el sonido | Haced rodar una pelota por la alfombra y por el suelo, y que explique por qué una llega más lejos.
investigar | hacer un experimento | Que compruebe si un pañuelo se seca antes al sol o a la sombra, cambiando solo eso.
aparatos | cómo trabaja el cuerpo por dentro | Que cuente el viaje de un bocado de la cena, desde la boca hasta la sangre.
celulas | las células y las mezclas | Mezclad agua con sal y agua con arena, y que diga en cuál se ven las partes.
bienestar | cuidar cómo se siente | Reservad un rato para que cada uno cuente lo mejor y lo más difícil del día.
auxilios | qué hacer en una emergencia | Ensayad una llamada al 112, sin marcar: qué ha pasado, dónde y quién necesita ayuda.
cuerpo6 | el cuerpo por dentro y los cambios al crecer | Dejad claro que puede preguntaros lo que quiera sobre los cambios de su cuerpo.
electricidad | la electricidad y los cambios de la materia | Abrid juntos una linterna sin encender y que explique por dónde pasa la corriente. Los enchufes no se tocan.
planeta | las capas de la Tierra y los volcanes | Con un huevo duro partido, que explique las tres capas de la Tierra.
energia | las fuentes de energía | Que busque en casa qué gasta energía y diga de dónde puede venir.
comer2 | comer, dormir y moverse bien | Que os ayude a preparar una cena con verdura, algo de proteína y fruta.
emociones | poner nombre a lo que siente | Antes de dormir, contad cada uno un momento bueno y uno malo del día.
adaptarse | cómo se adaptan los animales y cómo cuidarlos | En un paseo, elegid un animal y pensad para qué le sirve cada parte del cuerpo.
cientifico | hacer un pequeño experimento | Con agua en un barreño, que diga qué cree que flotará, lo pruebe y lo apunte.
arboles | distinguir árboles, arbustos y hierbas | En el parque, buscad un árbol, un arbusto y una hierba, y tocad el tallo.
materiales | cómo son los materiales | Que busque en casa algo duro, algo flexible y algo transparente.
mezclar | mezclar y separar cosas | Mezclad arroz y garbanzos y que piense cómo separarlos con lo que hay en la cocina.
luzSonido | la luz, las sombras y el sonido | Con una linterna, haced sombras en la pared y mirad cuándo crecen.
construir | construir cosas que aguanten | Haced un puente de papel entre dos libros y probad cuántas monedas aguanta.
aparatos2 | los aparatos y usarlos con cuidado | Que haga una lista de lo que se enchufa en casa y acordad juntos los ratos de pantalla.
crecer | cómo crecen los animales y las plantas | Mirad fotos de cuando era bebé y ordenadlas. También podéis plantar una lenteja.
`),
  sociales: banco(`
edadModerna6 | reyes e imperio en la Edad Moderna | Buscad un edificio de los siglos XVI a XVIII cerca de casa.
america6 | América antes y después de 1492 | Mirad la nevera: ¿qué alimentos vinieron de América?
siglo19 | las revoluciones y las primeras fábricas | Visitad una mina, un molino o una fábrica antigua.
sigloXX6 | la República, la Guerra Civil y la dictadura | Preguntad a la persona más mayor de la familia qué recuerda.
transicion6 | cómo llegó la democracia | Que pregunte en casa quién votó en 1978.
mundo20 | las guerras mundiales y la paz | Leed juntos unas páginas del diario de Ana Frank.
arteModerno6 | el arte de Velázquez a Salzillo | Visitad el Museo Salzillo o miradlo en internet.
arteHoy6 | el arte de Goya a hoy | Que haga un retrato vuestro al estilo cubista.
fuentes6 | investigar el pasado | Mirad una foto antigua: ¿quién, cuándo y dónde?
mujeres6 | la lucha de las mujeres por sus derechos | Que pregunte a su abuela qué no la dejaban hacer.
universo6 | el universo | Una noche clara, buscad la Vía Láctea lejos de las farolas.
instituciones6 | cómo funciona la Unión Europea | Buscad carteles con la bandera de Europa en obras cercanas.
constitucion6 | la Constitución y los tres poderes | Con una noticia, decid si habla de leyes, de gobierno o de jueces.
participar6 | participar en democracia | Votad en casa el plan del domingo y explicad las razones.
paz6 | los derechos humanos y la paz | Elegid un derecho y pensad cómo sería vivir sin él.
climatico6 | frenar el cambio climático | Elegid juntos un cambio para gastar menos energía.
climasMundo6 | los climas del mundo | Mirad qué tiempo hace hoy en cinco ciudades lejanas.
placas6 | volcanes y terremotos | Decidid dónde os pondríais en casa si hubiera un terremoto.
piramides6 | cuánta gente hay y de qué edad | Contad en vuestra calle cuántos niños y cuántos mayores hay.
mercado6 | el trabajo y los precios | Enseñadle una nómina o una factura y explicadla.
desigualdad6 | el reparto de la riqueza y los límites del planeta | Leed las etiquetas de la ropa: ¿dónde se hizo?
sectores6 | de qué se vive en la Región | Seguid el camino de un limón hasta la mesa.
patrimonio6 | cuidar el patrimonio | Que haga de guía en un monumento de vuestra zona.
internet6 | la seguridad en internet | Revisad juntos los permisos de sus aplicaciones.
geoEuropa6 | ríos, montañas y capitales de Europa | Jugad a decir un país y acertar su capital.
espacio5 | el espacio y las estrellas | Una noche sin luces cerca, buscad la Osa Mayor.
movTierra5 | el día, la noche y las estaciones | Con una naranja y una linterna, haced el día y la noche.
minerales5 | las rocas y los minerales | Recoged tres piedras distintas y comparadlas: ¿cuál raya a cuál?
modelado5 | cómo cambia el paisaje | En la playa o en el río, buscad qué ha hecho el agua.
planisferio5 | el mapa del mundo | Poned un mapa en la pared y marcad de dónde vienen las noticias.
relieve5 | los ríos y las montañas | En un viaje, que diga qué ríos cruzáis.
climasEsp5 | los climas de España | Comparad el tiempo de hoy en Lorca y en Bilbao.
andalus5 | la época de al-Ándalus | Visitad el museo de Santa Clara, en Murcia, o un castillo cercano.
reinos5 | los reinos medievales | Elegid un castillo de la Región e id a verlo.
viajes5 | los viajes de 1492 | En la cocina, separad lo que vino de América: tomate, patata y chocolate.
arteMedieval5 | el arte medieval | Entrad en una iglesia antigua y mirad cómo son los arcos.
castillos5 | los castillos | Dibujad un castillo con todas sus partes y poned los nombres.
derechos5 | los derechos y los deberes | Escribid tres derechos y tres deberes de vuestra casa.
estado5 | quién gobierna y cómo | En las noticias, que diga si hablan del Congreso, del Gobierno o de los jueces.
autonomia5 | el ayuntamiento y la comunidad | Avisad juntos al ayuntamiento de algo que esté roto en la calle.
poblacion5 | la población y las migraciones | Preguntad quién de la familia se fue a vivir a otro lugar y por qué.
economia5 | las empresas y el trabajo | Contadle en qué trabajáis y para qué sirve.
impuestos5 | los impuestos | Mirad un tique y buscad cuánto es de IVA.
consumo5 | los anuncios y las compras | Mirad un anuncio y buscad el truco.
sostenible5 | cuidar el planeta | Una semana sin tirar comida: ¿lo conseguís?
igualdad5 | la igualdad | Mirad un catálogo de juguetes. ¿Qué dice de chicos y chicas?
culturas5 | las distintas culturas | Escuchad flamenco juntos y buscad de dónde viene.
huella5 | la huella digital | Buscad vuestros nombres en internet y mirad qué sale.
siglos5 | los siglos y la historia | Haced una línea del tiempo en el pasillo con papel y pinzas.
ciudad5 | cómo es una buena ciudad | De paseo, que diga tres cosas que cambiaría en el barrio.
mujeres5 | mujeres que hicieron historia | Buscad una calle con nombre de mujer y averiguad quién fue.
mapas4 | leer mapas y orientarse | En un viaje, que siga el camino en un mapa y calcule la distancia.
atmosfera4 | el aire y el tiempo | Mirad juntos el parte del tiempo y comprobad si acierta.
agua4 | el ciclo del agua y los ríos | Tapad un vaso con agua caliente y mirad las gotas de la tapa. Hacedlo vosotros, que quema.
climas4 | los climas del mundo | Elegid un lugar del mapa y decidid qué ropa llevaríais.
poblacion4 | por qué cambia la población | Contad de dónde viene la familia: abuelos, bisabuelos, primos.
sectores4 | los trabajos y sus sectores | Elegid algo de la nevera y pensad quién ha trabajado para que llegue.
gobierno4 | quién gobierna y cómo se elige | El día de elecciones, que os acompañe a votar.
servicios4 | los servicios públicos | De paseo, contad lo que se paga entre todos: farolas, bancos, colegios.
espacios4 | cuidar lo natural y lo antiguo | Visitad un castillo, un museo o un parque natural cercano.
europa4 | los países de Europa | Jugad a países y capitales con un mapa.
linea4 | la línea del tiempo | Haced la línea del tiempo de la familia con fotos.
piedra4 | la Prehistoria | Imaginad un día sin luz, sin grifo y sin tiendas. ¿Qué haríais primero?
iberos4 | íberos, celtas, fenicios y griegos | Buscad la Dama de Elche o un poblado íbero que se pueda visitar cerca.
roma4 | los romanos | Visitad el Teatro Romano de Cartagena o buscad fotos.
huellas4 | cómo se sabe lo que pasó | Que entreviste a una persona mayor sobre su escuela.
igualdad4 | la igualdad | Haced una lista de las tareas de casa y mirad si están bien repartidas.
calentar4 | el cambio climático | Elegid un viaje de la semana que podáis hacer andando.
sostenible4 | gastar menos y reciclar | Que sea el jefe del reciclaje durante una semana.
trafico4 | moverse con seguridad | De camino al cole, que diga qué significa cada señal.
enRed4 | convivir en internet | Preguntad qué haría si alguien se burla de otro en un grupo.
convivir4 | respetar y resolver problemas | Ante una pelea, que cada uno diga lo que quiere y proponga una idea.
egipto4 | Egipto, Grecia y los primeros escritos | Inventad una escritura con dibujos y mandaos un mensaje secreto.
arte4 | el arte antiguo | Pintad con tierra mojada y los dedos, como en las cuevas.
argar4 | los restos antiguos de la Región | Buscad en el mapa La Bastida, en Totana, y mirad si hay visitas.
globo3 | el globo y los mapas | En un globo o en un mapa, que señale España, el ecuador y un océano.
solar3 | el sistema solar | Con una linterna y una pelota, jugad a hacer el día y la noche.
relieve3 | las formas del terreno | En el próximo viaje, que nombre lo que ve: llanura, colina, valle, cabo.
rocas3 | las rocas | Coged tres piedras distintas y comparad el color, el peso y la dureza.
aguas3 | el agua del planeta | Contad cuántas veces se abre el grifo en una tarde.
catastrofes3 | qué hacer en una emergencia | Decidid un punto de encuentro de la familia y repasad el 112.
productos3 | de dónde salen los productos | En la mesa, que explique de qué está hecho el pan, el queso o el aceite.
poblacion3 | la gente de su pueblo | Preguntad a los mayores de dónde vino la familia.
vial3 | las señales de tráfico | De paseo, que explique cada señal por su forma y su color.
derechos3 | los derechos y los deberes | Escribid juntos tres normas de casa y votadlas.
siglos3 | medir el tiempo de la historia | Haced una línea del tiempo con los nacimientos de la familia.
internet3 | usar bien internet | Repasad juntos qué datos no se dan nunca y a quién avisar.
consumo3 | comprar con cabeza | Antes de comprar algo, preguntadle: ¿es necesidad o capricho?
clima3 | el tiempo y el clima | Apuntad la temperatura una semana y haced un gráfico.
espana3 | cómo se organiza España | En un mapa, que busque la Región de Murcia y sus vecinas.
prehistoria3 | la Prehistoria | Pintad animales en papel de estraza arrugado, como en una cueva.
escuela1 | la vida en el cole | Preguntadle quién le ha ayudado hoy en el cole y a quién ha ayudado.
antes1 | ayer, hoy y mañana | En la cena, cada uno dice algo de ayer y algo que hará mañana.
cielo1 | el día y la noche | Salid a mirar la Luna y que dibuje qué forma tiene.
iguales1 | respetar a todos | Hablad de tres cosas en las que sois distintos y tres en las que os parecéis.
oficios1 | los oficios | Por la calle, que nombre los trabajos que ve y diga a quién ayudan.
transportes1 | los transportes | Contad en un paseo cuántas bicis, autobuses y coches veis.
reciclar1 | reciclar y no gastar | Que sea quien lleve cada cosa a su cubo durante una semana.
paisajes1 | la playa, la montaña y la ciudad | Mirad por la ventana y que diga qué es de la naturaleza y qué no.
fiestas1 | las fiestas | Preparad algo de la próxima fiesta: un adorno, una canción o una receta.
murcia1 | su pueblo y su Región | Que se aprenda el nombre de su calle, su pueblo y su Región.
familia | la familia y las normas de clase | Dibujad juntos el árbol de la familia y que diga quién es hermano o abuela de quién.
estaciones | los días, los meses y las estaciones | Que marque cada día en un calendario y diga qué mes viene después.
vial | ir seguro por la calle | De camino al colegio, que os diga cuándo y por dónde se puede cruzar.
barrio | los sitios del barrio | Id juntos a la biblioteca y que cuente para qué sirven tres sitios por los que paséis.
oficios | los oficios y los transportes | Que pregunte a un familiar en qué consiste su trabajo y luego lo cuente.
antes | cómo se vivía antes | Que pregunte a una persona mayor a qué jugaba a su edad.
reciclaje | reciclar y saber de dónde vienen las cosas | Que se encargue una semana de separar los envases, el papel y el vidrio.
tierra | la Tierra y los paisajes | Con una linterna y una pelota, que explique por qué se hace de noche.
planos | leer un plano | Que dibuje el plano de su habitación visto desde arriba.
tiempo | el tiempo, el clima y el ciclo del agua | Que apunte una semana si hace sol, lluvia o viento.
municipio | el ayuntamiento y los tipos de trabajo | Que averigüe quién es el alcalde o la alcaldesa y qué servicios da vuestro municipio.
comunidades | las comunidades autónomas | Que sitúe en un mapa de España dónde vivís y los sitios donde habéis estado.
region | la Región de Murcia | Elegid en un mapa de la Región un sitio que no conozcáis y que busque qué hay allí.
relieve | los ríos y las montañas | En un mapa, que siga con el dedo un río desde donde nace hasta el mar.
antigua | la Prehistoria, los íberos y los romanos | Visitad un museo o un yacimiento cercano, o buscad fotos, y que diga quién lo hizo.
edades | el orden de la historia | Que ponga en orden cinco tarjetas: cueva, romano, castillo, carabela y tren.
dinero | usar bien el dinero | Dadle un presupuesto pequeño para la merienda y que decida qué comprar.
solar | el Sistema Solar | Buscad la Luna varias noches y que dibuje cómo cambia.
media | la Edad Media | Buscad un castillo cercano y que explique para qué servían las murallas.
fuentes | cómo sabemos lo que pasó | Con una foto antigua de la familia, que diga qué cosas del pasado se pueden saber.
gobierno | las leyes y quién gobierna | Cuando salga una noticia de una ley, que explique quién las hace y quién las aplica.
mapa | orientarse en un mapa | Que os guíe en un paseo diciendo norte, sur, este y oeste.
moderna | la historia desde 1492 | Que elija un invento, como la imprenta o el tren, y cuente qué cambió.
economia | en qué se trabaja en la Región de Murcia | Que mire tres etiquetas de la nevera y diga quién cultivó, quién fabricó y quién vendió.
europa | la Unión Europea | Que busque en casa productos de otros países de Europa y los sitúe en el mapa.
cambio | el cambio climático | Que proponga un cambio en casa para gastar menos energía y lo sigáis una semana.
normas | las normas y los acuerdos | Decidid entre todos tres normas de casa y ponedlas en la nevera.
cielo | el día, la noche y la Luna | Mirad la Luna varias noches seguidas y que dibuje cómo cambia.
meteo | el tiempo que hace | Que apunte durante una semana el tiempo y la temperatura.
senales | las señales y la calle | De camino al cole, que os diga qué significa cada señal y cuándo se puede cruzar.
paisajes | los paisajes | Desde el coche o en un paseo, buscad tres cosas de la naturaleza y tres hechas por personas.
pueblo2 | cómo funciona su pueblo o ciudad | Pasad por el ayuntamiento y que piense qué arreglaría si fuera alcalde o alcaldesa.
cuidar | gastar menos y reutilizar | Buscad algo que ibais a tirar y convertidlo en otra cosa.
orientarse | usar un plano | Dibujad juntos un plano de casa y esconded un tesoro marcado con una X.
miRegion | la Región de Murcia | Buscad en un mapa vuestro pueblo, el río Segura y el Mar Menor.
personas | personas importantes de la historia | Que pregunte a una persona mayor de la familia cómo era su escuela, y lo dibuje.
mundo2 | su país y el mundo | Buscad en un mapa o en un globo España, Portugal y un país que le guste.
huellas | lo que queda del pasado | Visitad un castillo o un museo cercano y que elija el objeto que más le guste.
`),
};
export const casaDe = (materia, id) => (Object.hasOwn(CASA, materia) && Object.hasOwn(CASA[materia], id) && CASA[materia][id]) || null;
