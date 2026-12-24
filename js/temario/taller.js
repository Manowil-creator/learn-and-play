// Taller «Escribir y hablar»: por materia y curso, cuatro tareas de escribir y tres de hablar. Es voluntario y no cuenta para subir de nivel.
// Una por línea. dictado | frase
//   texto | título | qué se pide | palabras mínimas | palabras que tiene que usar, con / si vale una de varias | principios para empezar | modelo
//   lee | título | texto para leer en voz alta          cuenta | título | qué contar, en puntos separados por ; | ejemplo
const taller = t => t.trim().split(/\n(?=# )/).map(c => {
  const l = c.split('\n').slice(1).map(x => x.split('|').map(y => y.trim())).map(([tipo, titulo, a, b, usa, ini, modelo]) => ({
    dictado: { tipo, titulo: 'Dictado', frase: titulo },
    texto: { tipo, titulo, pide: a, min: +b, usa: usa ? usa.split(',').map(x => x.trim()) : [], ayuda: ini ? ini.split(';').map(x => x.trim()) : [], modelo },
    lee: { tipo, titulo, frase: a },
    cuenta: { tipo, titulo, puntos: (a || '').split(';').map(x => x.trim()), modelo: b },
  })[tipo]);
  return { escribir: l.filter(x => x.tipo === 'dictado' || x.tipo === 'texto'), hablar: l.filter(x => x.tipo === 'lee' || x.tipo === 'cuenta') };
});

export const TALLER = {
  lengua: taller(`# 1.º
dictado | La luna sale.
dictado | Mi perro come pan.
texto | Mi animal | Escribe cómo es un animal que te gusta. | 4 | es | Mi animal es; Es grande; Tiene | Mi gato es negro. Tiene la cola larga.
texto | Lo que hago hoy | Escribe una cosa que haces hoy. | 4 | | Hoy voy; Hoy juego; Hoy como | Hoy juego con mi prima en el patio.
lee | Lee como si llovieran gotas | Plin, plan, plin, plan, las gotas vienen y van.
cuenta | Así soy yo | Di tu nombre; Di cuántos años tienes; Di qué te gusta hacer | Me llamo Leo. Tengo seis años. Me gusta correr.
cuenta | Mi habitación | Di qué hay; Di de qué color es; Di qué te gusta más | En mi habitación hay una cama azul. Lo que más me gusta es mi osito.
# 2.º
dictado | El queso está en la mesa.
dictado | ¿Dónde está mi zapato?
texto | Una nota para casa | Deja una nota: di dónde estás y a qué hora vuelves. | 8 | estoy/voy, vuelvo | Mamá, estoy; Papá, voy; Vuelvo a las | Papá, estoy en casa de Ana. Vuelvo a las seis. Un beso.
texto | ¿Y qué pasó después? | Sigue la historia: «Un día encontré un huevo azul muy grande». | 10 | después/luego/entonces | Entonces se movió; Después salió; Al final | Entonces se movió. Después salió un dragón pequeño y me lamió la mano.
lee | Lee cambiando la voz | —¿Quién anda ahí? —gritó el gigante. —Soy yo, el ratón —dijo una voz muy bajita.
cuenta | Cómo se hace un bocadillo | Di qué necesitas; Di qué haces primero; Di qué haces después | Necesito pan y queso. Primero abro el pan. Después pongo el queso y lo cierro.
cuenta | Mi mejor día | Di dónde estabas; Di con quién; Di por qué te gustó | Mi mejor día fue en la playa con mis primos, porque hicimos un castillo enorme.
# 3.º
dictado | Los niños recogieron las hojas del jardín.
texto | Describe a una persona | Di cómo es por fuera y cómo es por dentro. | 20 | es, tiene, también/además | Mi vecina es; Tiene el pelo; Además, es muy | Mi tía Paqui es alta y tiene el pelo corto. Siempre lleva unas gafas rojas. Además, es muy divertida y también un poco despistada.
texto | Instrucciones de un juego | Explica un juego del patio para alguien que no lo conoce. | 20 | primero, después/luego, al final/por último | Para jugar hacen falta; Primero; Al final gana | Para jugar al pañuelo hacen falta dos equipos. Primero, cada niño recibe un número. Después, alguien dice uno en alto. Al final gana quien coge más veces el pañuelo.
texto | Una postal | Escribe a un amigo desde un lugar de la Región de Murcia que te guste. | 18 | querido/querida/hola, un beso/un abrazo/adiós | Hola, Marta; Estoy en; Un abrazo | Hola, Marta: Estoy en Águilas con mi familia. El agua está fría, pero no quiero salir. He visto un cangrejo. Un abrazo, Nico.
lee | Lee como en la radio | Atención, atención. Esta tarde habrá tormenta en la costa. Se recomienda no acercarse a las ramblas.
cuenta | Cuenta un cuento que conozcas | Di quién es el protagonista; Di qué problema tiene; Di cómo se arregla | Es un conejo que se perdió. Tenía miedo, pero siguió el olor de su casa y volvió.
cuenta | Recomienda un libro | Di cómo se llama; Di de qué trata, sin contar el final; Di a quién le puede gustar | Se llama El faro. Trata de una niña que vive sola con su abuelo. Le gustará a quien le guste el mar.
# 4.º
dictado | Mi hermano cantaba mientras recogíamos la habitación.
texto | Una anécdota | Cuenta algo divertido o raro que te haya pasado. | 30 | un día/ayer/el verano, entonces/de repente, al final | El verano pasado; De repente; Al final | El verano pasado fui a pescar con mi abuelo. De repente, algo tiró fuerte de la caña. Pensábamos que era un pez enorme. Al final sacamos una bota llena de algas, y nos reímos toda la tarde.
texto | Una noticia del cole | Cuenta algo que haya pasado: qué, quién, cuándo y dónde. | 25 | el/la, en, porque/para | El martes pasado; En el patio; Los alumnos de | El martes pasado, los alumnos de 4.º plantaron veinte árboles en el patio del colegio. Lo hicieron para tener sombra en verano. La directora dijo que cada clase cuidará de uno.
texto | ¿Mascota en clase? | Di tu opinión y da dos razones. | 25 | creo/pienso/opino, porque, además/también | Creo que; En primer lugar; Además | Creo que tener un pez en clase es buena idea, porque aprenderíamos a cuidarlo. Además, mirar cómo nada nos calmaría mucho antes de los exámenes.
lee | Lee con calma y con pausas | El río bajaba despacio. En la orilla, una garza esperaba sin moverse. De pronto, ¡zas!, el agua se rompió en mil trozos.
cuenta | Explica cómo se hace algo | Di qué hace falta; Di los pasos en orden; Da un consejo | Para plantar judías hace falta un vaso, algodón y agua. Primero se moja el algodón. Luego se pone la judía. Mi consejo es no echar demasiada agua.
cuenta | Un lugar de la Región de Murcia | Di dónde está; Di qué se puede ver; Di por qué lo recomiendas | Sierra Espuña está cerca de Alhama y Totana. Hay pinos y senderos. Lo recomiendo porque en verano se está fresco.
# 5.º
dictado | Había un árbol tan alto que nadie veía su última rama.
texto | Empieza un cuento de misterio | Escribe solo el principio: lugar, personaje y algo extraño. | 40 | era/había/estaba, cuando/de repente, pero | La casa estaba; Nadie había entrado; De repente | La casa del final de la calle estaba vacía desde hacía años. Eso decían todos. Pero aquella noche, cuando Lía volvía de entrenar, vio una luz en la ventana de arriba. Se detuvo. De repente, la luz hizo tres guiños, como si la llamara.
texto | Resume | Resume en pocas frases un libro, una película o algo que hayas estudiado, con tus palabras. | 30 | trata/cuenta/explica, primero/al principio, al final/por último | Trata de; Al principio; Por último | El texto explica cómo se forma la lluvia. Al principio, el sol calienta el agua y esta sube como vapor. Arriba se enfría y forma nubes. Por último, las gotas pesan demasiado y caen.
texto | Una carta para pedir algo | Escribe al ayuntamiento para proponer una mejora en tu barrio. | 40 | me llamo/soy/somos, porque/ya que, propongo/pedimos/pido, gracias/un saludo | Buenos días; Me llamo; Propongo que; Un saludo | Buenos días: Me llamo Omar y vivo junto al parque. Por la tarde no se puede jugar, porque no hay luz. Propongo que se ponga una farola cerca de las canastas. Así podríamos usarlo también en invierno. Gracias por su atención. Un saludo.
lee | Lee un poema sin correr | Me llamo eco y no tengo boca, contesto siempre y no sé pensar. Vivo en la cueva, vivo en la roca, y si te callas, me echo a callar.
cuenta | Defiende tu opinión | Di qué opinas sobre los deberes; Da dos razones; Responde a quien piensa lo contrario | Creo que debe haber pocos deberes. Ayudan a repasar, pero también necesitamos jugar. Hay quien dice que sin ellos no se aprende, y yo creo que basta con diez minutos.
cuenta | Una entrevista | Piensa tres preguntas para una persona mayor; Házselas; Cuenta qué te ha sorprendido | ¿A qué jugabas? ¿Cómo ibas al colegio? ¿Qué echas de menos? Me sorprendió que iba andando cinco kilómetros.
# 6.º
dictado | Aunque el camino era difícil, ninguno de los excursionistas se rindió.
texto | Un texto de opinión | ¿Debería haber un día sin móvil a la semana? Da tu opinión, dos razones y una conclusión. | 60 | en primer lugar/primero, además/en segundo lugar, sin embargo/aunque/pero, en conclusión/por eso/en resumen | En mi opinión; En primer lugar; Además; En conclusión | En mi opinión, un día sin móvil a la semana nos vendría bien. En primer lugar, hablaríamos más con quienes tenemos al lado. Además, descansaríamos la vista y dormiríamos mejor. Hay quien dice que el móvil hace falta para avisar en casa. Es cierto; sin embargo, para eso basta una llamada. En conclusión, no se trata de prohibirlo, sino de recordar que se puede vivir sin mirarlo cada cinco minutos.
texto | Una escena de teatro | Dos personajes discuten por algo pequeño. Pon el nombre delante de lo que dice cada uno y una acotación entre paréntesis. | 40 | ( , ) | (Una cocina.); ANA.; LUIS. | (Una cocina. Queda una sola croqueta.) ANA. Es mía. LUIS. Tú ya te has comido cinco. ANA. ¿Las has contado? LUIS. Alguien tiene que hacerlo. (Entra el gato y se la lleva.) ANA. Bueno. Problema resuelto. LUIS. ¿Y si hacemos más?
texto | Explica un tema | Explica algo que sepas bien a alguien de 3.º: qué es, un ejemplo y por qué importa. | 50 | es/son, por ejemplo, porque/por eso | ¿Sabes qué es; Por ejemplo; Es importante porque | ¿Sabes qué es un ecosistema? Es un lugar con los seres vivos que viven en él, y todos dependen unos de otros. Por ejemplo, en una charca hay algas, insectos, ranas y garzas. Si desaparecen los insectos, las ranas pasan hambre y las garzas también. Es importante conocerlo porque, cuando estropeamos una parte, notan el golpe todas.
lee | Lee para convencer | No pedimos nada imposible. Pedimos una calle con árboles, un banco a la sombra y un sitio para jugar. ¿Es mucho? Yo creo que no.
cuenta | Una exposición de un minuto | Presenta el tema; Da tres datos en orden; Cierra con una idea final | Voy a hablar del Mar Menor. Es una laguna salada. Lo separa del mar La Manga. En 2022 una ley le dio derechos. Cuidarlo depende de todos.
cuenta | Debate con alguien de casa | Elegid una pregunta: ¿es mejor vivir en el campo o en la ciudad?; Defiende una respuesta un minuto; Cambia de lado y defiende la otra | Yo prefiero el campo porque hay silencio. Ahora cambio: la ciudad tiene cines, hospitales y autobuses.`),
  ingles: taller(`# 1.º
dictado | It is a cat.
texto | My name | Escribe cómo te llamas. | 4 | my name | My name is | My name is Leo.
texto | I like… | Escribe algo que te gusta. | 3 | i like | I like; I like my | I like pizza.
texto | My toy | Di de qué color es un juguete tuyo. | 4 | is | My ball is; My car is | My ball is red.
lee | Say hello | Hello! How are you? I'm fine, thank you.
lee | Count to five | One, two, three, four, five!
cuenta | Tell us about you | Di «Hello!»; Di tu nombre con «My name is…»; Di algo que te gusta con «I like…» | Hello! My name is Ana. I like dogs.
# 2.º
dictado | I have got a red ball.
texto | My pet | Escribe dos frases de un animal. | 7 | is, can/has got | It is a; It has got; It can | It is a dog. It has got big ears. It can run.
texto | My room | Escribe qué hay en tu habitación. | 6 | there is/there are | There is a; There are two | There is a bed. There are two chairs.
texto | I can, I can't | Escribe algo que sabes hacer y algo que no. | 6 | i can, can't/cannot | I can; I can't | I can swim. I can't fly!
lee | Sing the weather | It's sunny, it's sunny, let's play in the park. It's raining, it's raining, come home, it's dark.
lee | A little talk | What's your name? My name is Tom. How old are you? I'm seven.
cuenta | My family | Di quién hay en tu familia; Di cómo es alguien; Di qué sabe hacer | This is my mother. She is tall. She can cook.
# 3.º
dictado | She plays football every day.
texto | My day | Escribe tres cosas que haces cada día y a qué hora. | 14 | i get up, at, then/after | I get up at; Then I; After school I | I get up at eight o'clock. Then I have breakfast. After school I play in the park.
texto | A friend | Presenta a un amigo o una amiga. Recuerda la -s con he y she. | 14 | he/she, likes, has got | My friend is; She likes; He has got | My friend is called Sara. She has got brown hair. She likes music and she plays the drums.
texto | A postcard | Escribe una postal corta desde la playa. | 14 | dear, love/bye | Dear; I'm at the beach; It's | Dear Grandma, I'm at the beach. It's hot and sunny. I'm eating an ice cream. Love, Nico.
lee | A shop | Good morning! Can I have two apples, please? Yes, of course. Here you are. Thank you!
lee | Read a story | Tom gets up at eight o'clock. He walks to school with his friend Ali. They like science.
cuenta | What are they doing? | Mira a tu alrededor; Di qué hace una persona con «is …-ing»; Di qué estás haciendo tú | My mother is reading. My brother is playing. I am speaking English!
# 4.º
dictado | My house is bigger than your house.
texto | Compare | Compara dos animales o dos ciudades. | 16 | than, but | A whale is; than; but | A whale is bigger than a shark. A shark is more dangerous than a whale, but both are fast.
texto | School rules | Escribe tres normas para tu clase. | 12 | must, mustn't/must not | You must; You mustn't | You must listen to your teacher. You mustn't run in the classroom. You must be kind.
texto | Yesterday | Escribe qué hiciste ayer. | 16 | yesterday, was/were, played/visited/watched/went | Yesterday I; It was | Yesterday I visited my grandmother. We played cards and watched a film. It was great fun.
lee | At the zoo | Last Saturday, Ben and his grandmother visited the zoo. The monkeys were funny.
lee | Ask the way | Excuse me, where is the library? Go straight on and turn left. It is next to the park.
cuenta | My favourite place | Di dónde está; Di qué hay; Compáralo con otro sitio | My favourite place is the beach. There are small fish. It is quieter than the city.
# 5.º
dictado | We went to the mountains last summer.
texto | A trip | Cuenta un viaje en pasado: dónde, con quién y qué pasó. | 25 | went, because, was/were | Last summer we went; It was; because | Last summer we went to Cazorla because my father loves the mountains. We saw a deer near the river. It was very quiet. On the last day I didn't want to go home.
texto | My plans | Escribe qué vas a hacer el fin de semana. | 18 | going to, on | On Saturday I'm going to; On Sunday we are going to | On Saturday I'm going to play a match. On Sunday we are going to visit my cousins and make a cake.
texto | An email | Escribe a un amigo inglés: preséntate y hazle dos preguntas. | 25 | hi/dear/hello, ? | Hi Max; I live in; Do you; What is your | Hi Max! I'm Irene and I live in Murcia. It is very hot here. I like painting and I play chess. Do you play any sports? What is your favourite food? Write soon, Irene.
lee | A small adventure | Their car broke down in a tiny village. They waited for three days, but they weren't bored.
lee | At the doctor's | What's the matter? I've got a headache. You should drink some water and rest.
cuenta | Yesterday in one minute | Di qué hiciste por la mañana; Di qué hiciste por la tarde; Di qué fue lo mejor | In the morning I went to school. In the afternoon I drew a map. The best thing was the ice cream.
# 6.º
dictado | If it rains tomorrow, we will stay at home.
texto | Good advice | Un amigo está nervioso por un examen. Dale tres consejos. | 25 | should, shouldn't, because | You should; You shouldn't; because | You should sleep well because your brain needs rest. You should study a little every day. You shouldn't look at your phone all night. Don't worry, you will be fine!
texto | In the future | Escribe cómo crees que será tu ciudad en 2050. | 25 | will, won't/will not, there will be | In 2050; There will be; People won't | In 2050 my city will be greener. There will be more trees and fewer cars. People won't use plastic bags. I think we will travel by electric bus.
texto | My opinion | ¿Es mejor leer un libro o ver la película? Da tu opinión y dos razones. | 30 | i think, because, however/but | I think; First; However | I think reading the book is better because you can imagine the characters. First, books have more details. However, films are great when you want to relax with your family. My advice is to read first and watch later.
lee | Light and sound | We see lightning before we hear thunder because light travels much faster than sound.
lee | Persuade us | Small changes matter. Bring your own bag, turn off the lights and tell a friend. We can do it!
cuenta | A one-minute talk | Presenta tu tema con «Today I'm going to talk about…»; Da dos datos; Acaba con «Thank you for listening» | Today I'm going to talk about whales. The blue whale is the biggest animal in the world. It eats very small animals. Thank you for listening.`),
};
