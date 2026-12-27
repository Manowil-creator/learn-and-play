// Lecturas de Lengua: cuatro textos por nivel, ocho en los dos de 2.º y catorce en los dos de 1.º, con los de lengua-mas1.js (dos niveles por curso, 76 en total), cada uno con preguntas de encontrar, de entender y de pensar.
// «# texto» y debajo sus preguntas. Si la respuesta está escrita, la explicación cita la frase entre «» y la pista la marca en el texto.
import { lecturas } from './util.js';
import { LEE_1, LEE_2 } from './lengua-mas1.js';
import { LEE_9, LEE_10 } from './lengua-mas4.js';
import { LEE_11, LEE_12 } from './lengua-mas5.js';
import { LEE_5, LEE_6, LEE_7, LEE_8 } from './lengua-mas3.js';

export const LECTURAS = [
  // Nivel 1 (1.º)
  lecturas(`
# El sol sale. Lola abre la ventana. Un pájaro canta en el árbol.
¿Qué abre Lola? | La ventana | La puerta | Un libro | Una caja | El texto dice «Lola abre la ventana».
¿Quién canta? | Un pájaro | Lola | El sol | Un gato | «Un pájaro canta en el árbol».
¿Cuándo pasa esto? | Por la mañana | Por la noche | A la hora de cenar | En la siesta | El sol está saliendo: empieza el día.
# Paco es un pez rojo. Vive en una pecera. Come poco y nada mucho.
¿Qué es Paco? | Un pez | Un perro | Un niño | Un pato | «Paco es un pez rojo».
¿Dónde vive? | En una pecera | En el mar | En un río | En una jaula | «Vive en una pecera».
¿Qué hace mucho? | Nadar | Comer | Dormir | Cantar | «Come poco y nada mucho».
# Mamá compra pan. Papá compra tomates. En casa, Nico hace un bocadillo.
¿Qué compra mamá? | Pan | Tomates | Queso | Leche | «Mamá compra pan».
¿Quién hace el bocadillo? | Nico | Mamá | Papá | La abuela | «Nico hace un bocadillo».
¿Qué puede llevar el bocadillo? | Tomate | Sopa | Helado | Arroz | Han comprado pan y tomates.
# Luna, luna, luna llena, / ilumina la verbena. / Luna, luna, luna nueva, / te has metido en una cueva.
¿De qué habla el poema? | De la luna | Del sol | De un gato | De una flor | Lo repite muchas veces: luna.
¿Qué palabra rima con «nueva»? | cueva | luna | llena | verbena | Nueva y cueva acaban en -ueva.
¿Se ve la luna nueva? | No, está escondida | Sí, enorme | Sí, y es verde | Solo de día | Dice que «te has metido en una cueva»: no se ve.` + LEE_1),
  // Nivel 2 (1.º)
  lecturas(`
# Ana tiene un gato negro. Se llama Tino. A Tino le gusta dormir en la cama de Ana.
¿De qué color es el gato? | Negro | Blanco | Gris | Marrón | Lo dice al principio: «un gato negro».
¿Cómo se llama el gato? | Tino | Ana | Leo | Nino | El texto dice «Se llama Tino».
¿Dónde le gusta dormir al gato? | En la cama de Ana | En el sofá | En el jardín | En una caja | Lo dice la última frase.
# Hoy llueve. Hugo se pone las botas y coge el paraguas. Salta en un charco y se ríe.
¿Qué tiempo hace? | Llueve | Hace sol | Nieva | Hace viento | La primera frase dice «Hoy llueve».
¿Qué se pone Hugo en los pies? | Las botas | Los patines | Las sandalias | Nada | «Hugo se pone las botas».
¿Dónde salta Hugo? | En un charco | En la cama | En la nieve | En la piscina | «Salta en un charco».
# La abuela hace una tarta de manzana. Marta pone la mesa. El perro Coco mira la tarta con ganas.
¿Quién hace la tarta? | La abuela | Marta | Coco | El abuelo | La primera frase dice quién.
¿Quién es Coco? | El perro | La abuela | Un niño | El gato | «El perro Coco».
¿De qué es la tarta? | De manzana | De chocolate | De fresa | De queso | «Una tarta de manzana».
# En la granja hay una vaca y tres gallinas. Por la mañana, Iker recoge los huevos.
¿Cuántas gallinas hay? | Tres | Una | Dos | Cuatro | «Tres gallinas».
¿Cuándo recoge los huevos Iker? | Por la mañana | Por la noche | Por la tarde | El domingo | Lo dice la segunda frase.
¿Qué recoge Iker? | Los huevos | La leche | Las flores | Las manzanas | «Iker recoge los huevos».` + LEE_2),
  // Nivel 3 (2.º)
  lecturas(`
# Berta plantó una semilla en un vaso de yogur. Cada día la regaba un poco. El lunes no salió nada. El jueves tampoco. El domingo vio una punta verde y gritó tan fuerte que despertó a toda la casa.
¿Qué plantó Berta? | Una semilla | Un árbol | Una flor | Un yogur | «Berta plantó una semilla».
¿Cuándo salió la planta? | El domingo | El lunes | El jueves | El sábado | «El domingo vio una punta verde».
¿Por qué gritó? | De alegría | De miedo | De dolor | De enfado | Llevaba días esperando y por fin salió.
# PARA HACER UN BARCO DE CORCHO. Necesitas medio corcho, un palillo y un papel. Primero, corta una vela de papel. Después, pincha la vela en el palillo. Por último, clava el palillo en el corcho. ¡Ya flota!
¿Qué se hace primero? | Cortar la vela | Clavar el palillo | Ponerlo en el agua | Pinchar la vela | «Primero, corta una vela de papel».
¿Para qué sirve el papel? | Para la vela | Para envolver | Para dibujar | Para secar | Con él se corta la vela.
¿Qué tipo de texto es? | Unas instrucciones | Un cuento | Una carta | Un poema | Dice qué necesitas y los pasos en orden.
# El caracol lleva la casa a cuestas. Cuando hace calor, se esconde dentro y tapa la puerta. Cuando llueve, sale a pasear y a comer hojas tiernas. Deja un camino que brilla.
¿Cuándo sale el caracol? | Cuando llueve | Cuando hace calor | Cuando hay ruido | Nunca | «Cuando llueve, sale a pasear».
¿Qué es «la casa» del caracol? | Su concha | Un árbol | Una cueva | Una flor | La lleva encima: es la concha.
¿Qué come? | Hojas tiernas | Hormigas | Pan | Arena | «A comer hojas tiernas».
# Querido abuelo: En el cole hemos hecho una huerta. Yo riego las lechugas los martes. Una ya es más grande que mi cabeza. Cuando vengas, te haré una ensalada. Un beso, Irene.
¿Quién escribe la carta? | Irene | El abuelo | La maestra | Una lechuga | Quien escribe firma al final.
¿Qué hace los martes? | Regar las lechugas | Comer ensalada | Ver al abuelo | Pintar | «Yo riego las lechugas los martes».
¿Qué le promete al abuelo? | Una ensalada | Una tarta | Un dibujo | Una maceta | «Te haré una ensalada».
# EXCURSIÓN AL MAR. Viernes 8 de mayo. Salimos del colegio a las 9. Hay que llevar gorra, agua y un bocadillo. Volvemos a las 4.
¿Qué día es la excursión? | El viernes | El lunes | El sábado | El domingo | «Viernes 8 de mayo».
¿Qué hay que llevar? | Gorra, agua y un bocadillo | Un abrigo | Los libros | Un balón | «Hay que llevar gorra, agua y un bocadillo».
¿Para qué sirve este texto? | Para avisar de algo | Para hacer reír | Para enseñar a cocinar | Para contar un cuento | Dice cuándo, dónde y qué llevar.
# Un ratón vivía en un piano. De día dormía sobre las teclas blancas. De noche corría de un lado a otro y sonaba una música rara. Los vecinos creían que era un fantasma.
¿Dónde vivía el ratón? | En un piano | En una cueva | En un queso | En un zapato | «Un ratón vivía en un piano».
¿Por qué sonaba música? | Porque corría sobre las teclas | Porque había una radio | Porque cantaba | Porque llamaban a la puerta | Al correr pisaba las teclas.
¿Había un fantasma de verdad? | No, era el ratón | Sí, muy grande | Sí, y tocaba bien | No se sabe | Los vecinos no sabían que era el ratón.
# Blanca por dentro, / verde por fuera. / Si quieres que te lo diga, / espera.
¿Qué tipo de texto es? | Una adivinanza | Una receta | Una carta | Un aviso | Te da pistas para que adivines.
¿De qué color es por fuera? | Verde | Blanca | Roja | Negra | «Verde por fuera».
¿Cuál es la respuesta? Fíjate en el final. | La pera | La fresa | El plátano | La naranja | En «espera» se esconde «es pera».
# El camaleón mueve cada ojo por su lado: puede mirar arriba y abajo a la vez. Caza insectos con una lengua larga y pegajosa. Anda muy despacio para que no lo vean.
¿Con qué caza insectos? | Con la lengua | Con las patas | Con la cola | Con los ojos | «Una lengua larga y pegajosa».
¿Por qué anda despacio? | Para que no lo vean | Porque está cansado | Porque tiene frío | Porque está enfermo | «Muy despacio para que no lo vean».
¿Qué tienen de especial sus ojos? | Se mueven cada uno por su lado | Brillan de noche | Son de cristal | No ven | «Mueve cada ojo por su lado».`),
  // Nivel 4 (2.º)
  lecturas(`
# En el campamento, Saúl no podía dormir. Oía «uh, uh» fuera de la tienda. Se tapó hasta los ojos. Su monitora encendió la linterna y señaló una rama: un búho los miraba muy tranquilo. Saúl se rio y le dio las buenas noches.
¿Qué hacía el ruido? | Un búho | El viento | Un lobo | La monitora | En la rama, «un búho los miraba muy tranquilo».
¿Cómo se sentía Saúl al principio? | Asustado | Aburrido | Enfadado | Contento | Se tapó hasta los ojos.
¿Qué cambió al ver al búho? | Que se le pasó el miedo | Que tuvo más miedo | Que se marchó a casa | Que lloró | Se rio y le dio las buenas noches.
# BIBLIOTECA DEL BARRIO. Abierta de lunes a viernes, de 4 a 8 de la tarde. Puedes llevarte tres libros durante dos semanas. Los sábados a las 11 hay cuentacuentos. No se puede comer dentro.
¿Cuántos libros te puedes llevar? | Tres | Dos | Ocho | Once | «Puedes llevarte tres libros».
¿Qué hay los sábados? | Cuentacuentos | Merienda | Un taller de cocina | Nada, está cerrada | «Los sábados a las 11 hay cuentacuentos».
Es martes y son las 10 de la mañana. ¿Está abierta? | No, abre por la tarde | Sí, siempre | Sí, hasta las 11 | No, los martes cierra | De lunes a viernes abre de 4 a 8 de la tarde.
# Las hormigas trabajan en equipo. Unas buscan comida y dejan un olor en el suelo. Las demás siguen ese olor y llegan al mismo sitio. Por eso las vemos caminar en fila.
¿Por qué van en fila? | Porque siguen un olor | Porque se lo mandan | Porque ven muy lejos | Porque hace frío | «Las demás siguen ese olor».
¿Qué dejan en el suelo? | Un olor | Migas | Agua | Hojas | Unas buscan comida «y dejan un olor en el suelo».
¿Qué título le va mejor? | Cómo se guían las hormigas | Los animales del mar | Mi hormiga Lola | Una fila en el cine | Todo el texto explica cómo encuentran el camino.
# La zorra vio unas uvas muy altas. Saltó una vez, dos veces, tres veces, y no llegó. Entonces se fue diciendo: «Bah, seguro que están verdes». Un cuervo que la miraba se echó a reír.
¿Por qué dijo que estaban verdes? | Porque no pudo cogerlas | Porque las probó | Porque las vio verdes de cerca | Porque se lo dijo el cuervo | Era una excusa: no llegaba.
¿Cuántas veces saltó? | Tres | Una | Dos | Diez | «Una vez, dos veces, tres veces».
¿Por qué se rio el cuervo? | Porque vio que era una excusa | Porque quería uvas | Porque la zorra se cayó | Porque tenía frío | La había visto saltar sin llegar.
# Nadia encontró un guante rojo en el patio. Preguntó en su clase y nadie lo había perdido. Entonces hizo un cartel: «He encontrado un guante. Está en la clase de 2.º B». Al día siguiente vino un niño pequeño con una mano fría.
¿Qué encontró Nadia? | Un guante | Un gorro | Un zapato | Un cartel | «Encontró un guante rojo».
¿Para qué hizo el cartel? | Para encontrar al dueño | Para decorar | Para vender el guante | Para jugar | Quería que lo supiera quien lo había perdido.
¿De quién era seguramente el guante? | Del niño pequeño | De Nadia | De la maestra | De nadie | Vino con una mano fría: le faltaba un guante.
# CÓMO PLANTAR UNA JUDÍA. 1. Moja un trozo de algodón. 2. Mételo en un vaso. 3. Pon la judía encima. 4. Deja el vaso cerca de la ventana. 5. Echa un poco de agua cada dos días.
¿Qué se moja primero? | El algodón | La judía | La ventana | La mano | «Moja un trozo de algodón».
¿Por qué se deja cerca de la ventana? | Porque necesita luz | Para que se vea bonito | Para que se caiga | Porque huele | Las plantas necesitan luz para crecer.
¿Cada cuánto se echa agua? | Cada dos días | Cada hora | Una vez al mes | Nunca | «Un poco de agua cada dos días».
# Antes, en muchos pueblos no había agua en las casas. La gente iba a la fuente con cántaros. Allí hablaban y se contaban las noticias. Hoy abrimos el grifo y ya está.
¿Adónde iban a por agua? | A la fuente | Al supermercado | Al mar | A la piscina | «La gente iba a la fuente».
¿Qué más hacían en la fuente? | Hablar | Dormir | Cocinar | Ver la tele | «Allí hablaban y se contaban las noticias».
¿De qué habla el texto? | De cómo se conseguía el agua antes | De cómo nadan los peces | De un viaje en barco | De una tormenta | Compara lo de antes con lo de hoy.
# —¿Me dejas tu paraguas? —dijo la rana. / —¡Si a ti te gusta mojarte! —contestó el sapo. / —A mí sí, pero mi pastel se está deshaciendo.
¿Quién pide el paraguas? | La rana | El sapo | El pastel | La lluvia | «Dijo la rana».
¿Para qué lo quiere? | Para tapar el pastel | Para no mojarse | Para jugar | Para volar | «Mi pastel se está deshaciendo».
¿Qué tiempo hace? | Está lloviendo | Hace sol | Está nevando | Hay niebla | Piden un paraguas y el pastel se moja.`),
  // Nivel 5 (3.º)
  lecturas(`
# Tras la tormenta apareció un patito en la acequia. Aitana y su primo buscaron a la madre durante una hora. Al final oyeron un «cua» entre las cañas. Dejaron al patito en la orilla y se alejaron sin hacer ruido. La pata salió, lo miró y los dos se fueron nadando.
¿Dónde estaba la madre? | Entre las cañas | En casa de Aitana | En el árbol | En la carretera | «Oyeron un «cua» entre las cañas».
¿Por qué se alejaron sin hacer ruido? | Para no asustar a la pata | Porque tenían prisa | Porque era de noche | Porque se aburrían | Con ruido, la pata no habría salido.
¿Qué es una acequia? | Un canal de riego | Un tipo de pato | Un puente | Una tormenta | Lleva agua a los campos. Por allí nadan los patos.
# Los pulpos tienen tres corazones y la sangre azul. No tienen ni un hueso, así que caben por agujeros muy pequeños. Si se asustan, sueltan una nube de tinta y escapan. También cambian de color en un momento.
¿Por qué caben por agujeros pequeños? | Porque no tienen huesos | Porque son diminutos | Porque tienen tinta | Porque son azules | «No tienen ni un hueso».
¿Para qué usan la tinta? | Para escapar | Para escribir | Para comer | Para cambiar de color | «Sueltan una nube de tinta y escapan».
¿Cuántos corazones tienen? | Tres | Uno | Dos | Ocho | «Los pulpos tienen tres corazones».
# ENSALADA MURCIANA. Escurre un bote de tomate pelado y córtalo en trozos. Añade cebolla tierna, un huevo duro, atún y aceitunas negras. Alíñala con aceite y sal. Déjala un rato en la nevera: fría está más rica. Pide ayuda a un adulto para cortar.
¿Qué se hace antes de cortar el tomate? | Escurrirlo | Freírlo | Congelarlo | Pintarlo | «Escurre un bote de tomate pelado».
¿Por qué se mete en la nevera? | Porque fría está más rica | Para que se cueza | Para que crezca | Para tirarla después | «Fría está más rica».
¿Qué parte no debes hacer solo? | Cortar | Echar la sal | Poner las aceitunas | Comer | «Pide ayuda a un adulto para cortar».
# El viento es un niño / que corre y que canta, / que tira sombreros / y nunca se cansa. / De noche se duerme / debajo de un puente, / y sueña que el río / le peina la frente.
¿Con quién se compara el viento? | Con un niño | Con un sombrero | Con un puente | Con un pez | «El viento es un niño».
¿Qué quiere decir que «se duerme»? | Que deja de soplar | Que hace mucho ruido | Que se rompe | Que llueve | Por la noche hay calma.
¿Qué palabra rima con «puente»? | frente | río | noche | canta | Puente y frente acaban en -ente.` + LEE_5),
  // Nivel 6 (3.º)
  lecturas(`
# Los murciélagos son mamíferos que vuelan. Salen de noche a cazar insectos y se orientan con el sonido: gritan y escuchan el eco. De día duermen boca abajo en cuevas.
¿Cómo se orientan los murciélagos? | Con el sonido | Con la luz | Con el olfato | Con las estrellas | Gritan y escuchan el eco.
¿Cuándo duermen? | De día | De noche | En invierno | Nunca | «De día duermen boca abajo».
¿De qué trata el texto? | De cómo viven los murciélagos | De las cuevas de España | De los insectos | De los pájaros | Todas las frases hablan de los murciélagos.
# Nora quería una bici nueva. En vez de pedirla, limpió la suya, le arregló el freno con su abuelo y la pintó de rojo. Al día siguiente todos le preguntaron dónde la había comprado.
¿Qué hizo Nora? | Arregló su bici vieja | Compró una bici | Pidió una bici | Perdió la bici | La limpió, la arregló y la pintó.
¿Quién le ayudó? | Su abuelo | Su madre | Un amigo | Nadie | «Con su abuelo».
¿Por qué creían que la bici era nueva? | Porque había quedado muy bien | Porque era muy cara | Porque lo dijo Nora | Porque tenía etiqueta | No lo dice, pero se entiende: parecía recién comprada.
# INVITACIÓN. Te invito a mi fiesta el sábado 12 a las cinco de la tarde, en la piscina municipal. Trae bañador y toalla. Avísame antes del jueves. Omar.
¿Qué hay que llevar? | Bañador y toalla | Un regalo | Comida | Un balón | «Trae bañador y toalla».
¿Quién celebra la fiesta? | Omar | La piscina | Un amigo de Omar | No se sabe | Omar firma la invitación.
¿Hasta cuándo se puede avisar? | Hasta el miércoles | Hasta el sábado | Hasta el domingo | Hasta el viernes | «Antes del jueves»: el miércoles es el último día.
# Un cuervo con sed encontró una jarra con poca agua. Su pico no llegaba. Entonces echó piedras dentro, una a una, hasta que el agua subió y pudo beber.
¿Qué problema tenía el cuervo? | No llegaba al agua | No sabía volar | La jarra estaba vacía | Tenía hambre | «Su pico no llegaba».
¿Para qué echó piedras? | Para que subiera el agua | Para romper la jarra | Para jugar | Para esconderla | Las piedras ocupan sitio y el agua sube.
¿Qué nos enseña la historia? | Pensando se resuelven problemas | Hay que beber deprisa | Las piedras son bonitas | Los cuervos son malos | El cuervo usó su ingenio.` + LEE_6),
  // Nivel 7 (4.º)
  lecturas(`
# En el siglo XIX, a Sierra Espuña casi no le quedaban árboles. Cuando llovía fuerte, el agua bajaba sin freno y causaba riadas. Desde 1889, el ingeniero Ricardo Codorníu y sus compañeros plantaron miles de árboles. Las raíces sujetaron la tierra. Hoy es uno de los bosques más visitados de la Región de Murcia.
¿Por qué había riadas? | Porque no había árboles que frenaran el agua | Porque había demasiados pinos | Porque no llovía | Porque se rompió una presa | «El agua bajaba sin freno».
¿Qué hicieron las raíces? | Sujetar la tierra | Secar el río | Dar fruta | Mover las piedras | «Las raíces sujetaron la tierra».
¿Qué idea resume el texto? | Plantar árboles cambió la sierra | Los pinos son altos | Codorníu era ingeniero | Hoy llueve menos | Cuenta cómo estaba antes, qué se hizo y cómo está ahora.
# Martín encontró un estuche en el patio. Dentro había rotuladores caros, justo los que quería. Lo guardó en su mochila. En clase vio que Rocío buscaba algo debajo de la mesa, con los ojos rojos. Martín se quedó quieto un momento. Luego abrió la cremallera.
¿Qué va a hacer Martín? | Devolver el estuche | Pintar | Esconderlo mejor | Irse a casa | Abre la mochila al ver a Rocío buscar.
¿Cómo está Rocío? | Triste | Enfadada con Martín | Aburrida | Dormida | Tiene «los ojos rojos»: ha llorado.
¿Por qué se quedó quieto? | Porque dudaba | Porque tenía sueño | Porque no la veía | Porque sonó el timbre | Quería los rotuladores, pero no eran suyos.
# TRES AVISOS DEL TREN. Tren a Lorca: vía 2, sale a las 10:15. Tren a Cartagena: vía 4, con 20 minutos de retraso; salida prevista a las 10:30. Tren a Alicante: vía 1, sale a las 10:40. Por seguridad, no cruce las vías: use el paso inferior.
¿A qué hora tenía que haber salido el de Cartagena? | A las 10:10 | A las 10:30 | A las 10:50 | A las 10:15 | Sale a las 10:30 con 20 minutos de retraso: 10:30 menos 20 minutos.
Vas a Alicante. ¿A qué vía vas? | A la 1 | A la 2 | A la 4 | A la 3 | «Tren a Alicante: vía 1».
¿Qué es el «paso inferior»? | Un túnel bajo las vías | Un puente | Un tren pequeño | Una taquilla | Inferior quiere decir que está debajo.
# Los camaleones no cambian de color solo para esconderse. Lo hacen, sobre todo, para mostrar cómo están: un macho enfadado se pone muy vivo, y uno que se rinde, oscuro. También pueden oscurecerse cuando tienen frío, porque los colores oscuros guardan mejor el calor.
¿Qué creencia corrige el texto? | Que solo cambian de color para esconderse | Que los camaleones existen | Que hace calor por la mañana | Que son lentos | «No cambian de color solo para esconderse».
¿Por qué se oscurecen cuando tienen frío? | Para calentarse | Para dormir | Para asustar | Para comer | «Los colores oscuros guardan mejor el calor».
¿Qué quiere decir aquí «muy vivo»? | De colores fuertes | Que respira | Que es listo | Que es joven | Habla del color, no de la vida.` + LEE_7),
  // Nivel 8 (4.º)
  lecturas(`
# La Tamarilla, una burra vieja, llevaba cada día cántaros de agua. Uno tenía una grieta y perdía la mitad. «No sirvo», se quejaba el cántaro. El aguador le dijo: «Mira tu lado del camino». Estaba lleno de flores: las había regado él, gota a gota, sin saberlo.
¿De qué se quejaba el cántaro? | De que perdía agua | De que pesaba mucho | De la burra | De las flores | «Uno tenía una grieta y perdía la mitad».
¿Por qué había flores en ese lado? | Porque caía agua cada día | Porque las plantó la burra | Porque era primavera | Porque el aguador las compró | El agua que se perdía las regaba.
¿Qué enseña el cuento? | Un defecto también puede traer algo bueno | Hay que tirar lo roto | Las burras son listas | El agua sobra | El cántaro creía que no servía, y daba vida al camino.
# ¿Pantallas en el recreo? Creo que no. Primero, en el recreo hablamos y nos movemos, y con un móvil cada uno mira el suyo. Además, no todos tienen, y eso deja a gente fuera. Es verdad que algunos juegos son divertidos, pero para eso queda la tarde. (Vega, 4.º B)
¿Qué opina Vega? | Que no debe haber pantallas en el recreo | Que debe haber más pantallas | Que da igual | Que no haya recreo | Lo dice al principio: «Creo que no».
¿Cuál es una de sus razones? | Que no todos tienen móvil | Que los móviles pesan | Que son caros de arreglar | Que hace sol | «No todos tienen, y eso deja a gente fuera».
¿Qué reconoce del otro lado? | Que algunos juegos son divertidos | Que los móviles son malos | Que la tarde es corta | Nada | «Es verdad que algunos juegos son divertidos».
# En 1888, el marino Isaac Peral, de Cartagena, botó un submarino que se movía con electricidad y podía lanzar torpedos bajo el agua. Casi todas las pruebas salieron bien, pero el Gobierno abandonó el proyecto. Más de un siglo después, el submarino se puede visitar en un museo de su ciudad.
¿Qué tenía de nuevo su submarino? | Se movía con electricidad | Era de madera | Volaba | Era el más grande | «Se movía con electricidad».
¿Qué pasó con el proyecto? | Se abandonó | Se vendió a Francia | Se hundió en la prueba | Nunca se probó | «El Gobierno abandonó el proyecto».
¿Qué significa aquí «botó»? | Puso el barco en el agua | Dio botes | Lo tiró a la basura | Votó en unas elecciones | Botar un barco es echarlo al agua por primera vez.
# DIARIO DE UNA GOTA. Lunes: estoy en el mar y el sol me calienta. Martes: ¡floto! Ahora soy vapor. Miércoles: hace frío aquí arriba y me junto con otras. Jueves: pesamos demasiado y caemos sobre una montaña. Viernes: bajo por un río. ¿Adivinas adónde voy?
¿Quién cuenta la historia? | Una gota de agua | El sol | Un río | Una montaña | El título lo dice: «DIARIO DE UNA GOTA».
¿Qué es «pesamos demasiado y caemos»? | La lluvia | El viento | La niebla | El río | Las gotas caen de la nube.
¿Adónde va la gota? | Al mar, otra vez | A la Luna | A una botella | Al desierto | Los ríos acaban en el mar, donde empezó.` + LEE_8),
  // Nivel 9 (5.º)
  lecturas(`
# El plástico puede tardar cientos de años en deshacerse. Cuando llega al mar se rompe en trozos diminutos que los peces confunden con comida. Por eso, reducir los envases de usar y tirar es más eficaz que limpiar las playas después.
¿Qué idea defiende el texto? | Es mejor usar menos plástico que limpiarlo después | Hay que comer menos pescado | Las playas están limpias | El plástico desaparece pronto | Está en la última frase.
¿Por qué comen plástico los peces? | Porque lo confunden con comida | Porque les gusta | Porque no hay comida | Porque flota | Son trozos diminutos.
¿Qué significa aquí «más eficaz»? | Que funciona mejor | Que es más caro | Que es más rápido de decir | Que es más antiguo | Algo eficaz consigue lo que se busca.
¿Qué tipo de texto es? | Informa y da una opinión | Es un cuento | Es una receta | Es una carta | Da datos y acaba con una idea que defiende.
# Sara miró el reloj por tercera vez. Los demás ya calentaban en el campo. Apretó la bolsa de deporte y volvió a asomarse a la carretera: ni rastro del autobús.
¿Cómo se siente Sara? | Nerviosa | Aburrida | Contenta | Enfadada con un amigo | Mira el reloj muchas veces y aprieta la bolsa.
¿Qué está esperando? | El autobús | A sus padres | Una llamada | Un partido en la tele | «Ni rastro del autobús».
¿Adónde quiere llegar? | A un partido | Al colegio | A una fiesta | Al médico | Los demás ya calientan en el campo.
¿Qué significa «ni rastro»? | Que no se ve | Que está cerca | Que llega tarde siempre | Que está roto | No hay ninguna señal de él.
# En 1928, Alexander Fleming volvió de vacaciones y vio que un moho había crecido en una de sus placas de laboratorio. Alrededor del moho, las bacterias habían muerto. En lugar de tirarla, se preguntó por qué. Así descubrió la penicilina, que ha salvado millones de vidas.
¿Qué mató a las bacterias? | El moho | El calor | Fleming | Las vacaciones | Murieron alrededor del moho.
¿Qué fue lo decisivo? | Que se preguntó por qué | Que se fue de vacaciones | Que tiró la placa | Que limpió el laboratorio | La curiosidad convirtió un accidente en un descubrimiento.
¿Qué es la penicilina? | Un medicamento | Un moho venenoso | Una bacteria | Una placa | «Ha salvado millones de vidas».
¿Qué tipo de texto es? | Narra un hecho real | Un cuento de hadas | Un anuncio | Unas instrucciones | Cuenta algo que pasó, con fecha y nombre.
# La ropa barata tiene un precio que no sale en la etiqueta. Para hacer una sola camiseta de algodón se gastan unos 2700 litros de agua. Muchas prendas se usan pocas veces y acaban en la basura. Arreglarlas, heredarlas o intercambiarlas alarga su vida y ahorra agua.
¿Qué quiere decir «un precio que no sale en la etiqueta»? | Que daña el medio ambiente | Que está rebajada | Que la tienda se equivoca | Que no se sabe cuánto cuesta | El texto habla del agua que se gasta y de la basura.
¿Qué propone el texto? | Usar la ropa más tiempo | Comprar más camisetas | No llevar algodón nunca | Lavar menos | «Arreglarlas, heredarlas o intercambiarlas alarga su vida».
¿Para qué da el dato de los litros? | Para que veamos cuánta agua se gasta | Para contar una anécdota | Para vender agua | Para asustar a los niños | Un dato apoya la idea que se defiende.` + LEE_9),
  // Nivel 10 (5.º)
  lecturas(`
# Cada jueves, siete personas se sentaban a hablar de agua. No hacían falta largos papeles: escuchaban a los regantes y decidían pronto, ese día o en la reunión siguiente. Así trabaja desde hace siglos el Consejo de Hombres Buenos de la Huerta de Murcia. En 2009, la UNESCO lo nombró Patrimonio Cultural de la Humanidad, junto al Tribunal de las Aguas de Valencia.
¿Qué problemas resuelve el Consejo? | Los del riego | Los del tráfico | Los de la escuela | Los del mar | Las personas que escucha son regantes.
¿Qué lo hace distinto de otros tribunales? | Se resuelve hablando y muy pronto | Tiene muchos papeles | Está en Valencia | Solo juzga a niños | «Escuchaban a los regantes y decidían pronto».
¿Por qué crees que es Patrimonio? | Porque es una tradición valiosa que sigue viva | Porque es un edificio bonito | Porque da dinero | Porque es nuevo | Existe «desde hace siglos» y todavía sirve.
# El faro se apagaba a las siete, y a las siete y un minuto Elvira ya estaba en la playa. Buscaba botellas. No por el cristal: por si alguna traía carta. En once años había encontrado ocho corchos, una bota y ningún mensaje. Aquella mañana, al fin, fue ella quien escribió uno.
¿Qué buscaba Elvira? | Un mensaje | Cristales de colores | Una bota | Conchas | Busca botellas «por si alguna traía carta».
¿Qué cambia al final? | Decide escribir ella el mensaje | Encuentra una carta | Se va del faro | Deja de ir a la playa | «Fue ella quien escribió uno».
¿Qué palabra la describe mejor? | Paciente | Miedosa | Presumida | Vaga | Lleva once años buscando.
# NOTICIA. Un flamenco anillado en 1990 ha vuelto a las Salinas de San Pedro del Pinatar. Un grupo de voluntarios leyó el número de su anilla con un telescopio. «Es como saludar a un viejo amigo», cuenta una de ellas. Las anillas permiten saber cuánto viven las aves y adónde viajan. (Texto inventado para leer.)
¿Quién vio la anilla? | Un grupo de voluntarios | Un periodista | Un pescador | Nadie | «Un grupo de voluntarios leyó el número».
¿Para qué sirven las anillas? | Para conocer la vida y los viajes de las aves | Para adornarlas | Para que no vuelen | Para venderlas | «Permiten saber cuánto viven las aves y adónde viajan».
¿Qué parte es una opinión o un sentimiento? | «Es como saludar a un viejo amigo» | Leyeron la anilla con un telescopio | Se anilló en 1990 | Es un flamenco | Lo demás son datos que se pueden comprobar.
# Me llamo eco y no tengo boca, / contesto siempre y no sé pensar. / Vivo en la cueva, vivo en la roca, / y si te callas, me echo a callar. / No soy tu amigo ni tu enemigo: / soy lo que dices, y va contigo.
¿Quién habla en el poema? | El eco | Una cueva | Un amigo | Un loro | «Me llamo eco».
¿Por qué dice «si te callas, me echo a callar»? | Porque el eco solo repite | Porque está enfadado | Porque tiene sueño | Porque es tímido | Sin voz no hay nada que repetir.
¿Qué recurso se usa al hacer hablar al eco? | Una personificación | Una comparación | Una definición | Una enumeración | Se trata a una cosa como si fuera una persona.` + LEE_10),
  // Nivel 11 (6.º)
  lecturas(`
# Dormimos cada vez menos. A los 11 años se recomiendan entre 9 y 12 horas, pero muchos chicos se acuestan tarde por las pantallas. Dormir poco no solo da sueño: cuesta más recordar lo estudiado y estamos de peor humor. Una medida sencilla es dejar el móvil fuera del dormitorio. No cuesta dinero y se nota en pocos días.
¿Cuál es la idea principal? | Dormir bien importa y se puede mejorar | Los móviles son caros | Estudiar da sueño | El dormitorio debe estar ordenado | Los datos y la medida final apoyan esa idea.
¿Qué consecuencia de dormir poco se cita? | Cuesta más recordar lo estudiado | Se crece más deprisa | Se tiene más hambre | Se ve peor | «Cuesta más recordar lo estudiado».
¿Qué recurso usa para convencer? | Da datos y propone una solución fácil | Cuenta un cuento | Pone un poema | Insulta a quien no duerme | Primero los datos y al final la medida.
# Carmen Conde nació en Cartagena en 1907. Fue maestra y poeta. En los años treinta ayudó a crear la Universidad Popular de Cartagena, que tenía clases gratis y una biblioteca. En 1979 ocupó un sillón en la Real Academia Española: era la primera mujer que lo conseguía, más de dos siglos y medio después de que se fundara.
¿Qué ofrecía la Universidad Popular? | Clases gratis y libros | Clases muy caras | Solo poesía | Viajes en barco | «Tenía clases gratis y una biblioteca».
¿Qué quiere destacar la última frase? | Cuánto tardaron en admitir a una mujer | Que la Academia es nueva | Que era muy mayor | Que vivía lejos | La Academia tenía ya más de 250 años.
¿Qué tipo de texto es? | Una biografía | Un cuento | Una receta | Un anuncio | Cuenta la vida de una persona real, con fechas.
# —¿Y si nos descubren? —susurró Dani. —Nadie sube al desván —contestó Olga, aunque miró dos veces la escalera. Abrieron el baúl. No había oro: había cartas atadas con una cinta y una foto de dos niños iguales. Olga le dio la vuelta y leyó: «Los gemelos, 1931». —Pero el bisabuelo decía que era hijo único —dijo Dani.
¿Qué misterio plantea el texto? | El bisabuelo tenía un hermano y lo ocultó | El oro ha desaparecido | Dani se ha perdido | La escalera está rota | Decía que era hijo único, pero en la foto hay gemelos.
¿Cómo sabemos que Olga también está nerviosa? | Mira dos veces la escalera | Lo dice ella | Grita | Se ríe | Dice que nadie sube, pero «miró dos veces la escalera».
¿Qué género es? | Narrativo | Teatro | Poesía | Instructivo | Un narrador cuenta lo que pasa e incluye diálogo.
# ¿Zoo sí o zoo no? A FAVOR: algunos zoos crían especies en peligro y las devuelven a la naturaleza; además, investigan y enseñan. EN CONTRA: los animales viven en espacios pequeños y algunos repiten gestos por aburrimiento. Quizá la pregunta no sea si debe haber zoos, sino cuáles cuidan de verdad a sus animales.
¿Cuál es un argumento a favor? | Crían especies en peligro | Son divertidos | Hay helados | Los animales se aburren | «Algunos zoos crían especies en peligro».
¿Qué postura tiene quien escribe? | Que depende de cómo sea cada zoo | Que hay que cerrarlos todos | Que todos son buenos | No le interesan los animales | Lo dice en la última frase.
¿Para qué usa la palabra «quizá»? | Para proponer algo sin darlo por seguro | Para dar una orden | Para contar un hecho | Para despedirse | «Quizá» expresa posibilidad.` + LEE_11),
  // Nivel 12 (6.º)
  lecturas(`
# Un estudio dice que los niños que desayunan sacan mejores notas. ¿Entonces desayunar te hace aprobar? No tan deprisa. Puede que quienes desayunan también duerman más, o tengan más ayuda en casa. Que dos cosas vayan juntas no prueba que una cause la otra. Aun así, desayunar sienta bien: solo que ese dato, por sí solo, no lo demuestra todo.
¿Qué error quiere evitar el texto? | Pensar que ir juntas es lo mismo que causar | Desayunar poco | Estudiar demasiado | Leer estudios | «Que dos cosas vayan juntas no prueba que una cause la otra».
¿Qué otra explicación da? | Que quizá también duerman más | Que el estudio es falso | Que las notas no importan | Que desayunan chocolate | «Puede que quienes desayunan también duerman más».
¿Qué significa «No tan deprisa»? | Que hay que pensarlo antes de concluir | Que hay que comer despacio | Que se lee rápido | Que falta tiempo | Avisa de que la conclusión es precipitada.
# ACTO ÚNICO. (Una parada de autobús. Llueve. DOÑA PURA tiene paraguas; TEO, no.) TEO.— ¿Tardará mucho? DOÑA PURA.— Lo que tarda en secarse un charco. (Pausa. Acerca el paraguas a TEO sin mirarle.) TEO.— Gracias. DOÑA PURA.— No es por ti. Es que me pesa menos con los dos debajo.
¿Cómo es en realidad Doña Pura? | Amable, aunque lo disimula | Mala | Muy habladora | Miedosa | Comparte el paraguas y pone una excusa.
¿Para qué sirven los paréntesis? | Dicen qué se ve y qué hacen los personajes | Son pensamientos | Son errores | Los lee Teo en voz alta | Se llaman acotaciones.
¿Qué género literario es? | Teatro | Poesía | Novela | Noticia | Está escrito para representarse: diálogos, acotaciones y acto.
# El Mar Menor es una laguna salada de poca profundidad. Durante décadas le llegaron abonos de los campos y otros vertidos. Las algas crecieron y taparon la luz. En octubre de 2019, el agua se quedó sin oxígeno y muchos peces aparecieron muertos. En 2022, tras reunirse más de 600 000 firmas, una ley le dio derechos propios: cualquier persona puede defenderlo ante un juez.
¿Qué hizo crecer las algas? | Los abonos que llegaron al agua | La falta de sal | Los peces | Las firmas | «Le llegaron abonos de los campos».
Pon en orden lo que pasó. | Abonos, algas, peces muertos, ley | Ley, algas, abonos, peces muertos | Peces muertos, ley, abonos, algas | Algas, ley, peces muertos, abonos | El texto va de la causa a la consecuencia, y acaba en 2022.
¿Qué demuestra lo de las firmas? | Que la gente participó para protegerlo | Que hay muchos peces | Que la ley es antigua | Que nadie se interesó | Se reunieron más de medio millón.
# A LA ATENCIÓN DEL AYUNTAMIENTO. Somos la clase de 6.º A. En la calle del colegio no hay paso de peatones y cada mañana cruzan unos 200 alumnos. Pedimos que se pinte uno y se ponga una señal. Hemos contado los coches durante una semana y adjuntamos los datos. Quedamos a la espera de su respuesta. Un saludo.
¿Qué pide la carta? | Un paso de peatones y una señal | Un colegio nuevo | Más coches | Un semáforo para bicis | «Pedimos que se pinte uno y se ponga una señal».
¿Por qué adjuntan datos? | Para demostrar que hace falta | Para hacer deberes | Para que sea más larga | Porque se aburrían | Los datos dan fuerza a lo que piden.
¿Cómo es el tono? | Formal y respetuoso | Enfadado | De broma | Misterioso | Usa fórmulas como «Quedamos a la espera de su respuesta».` + LEE_12),
];
