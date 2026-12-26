// El viaje del inglés (v4.12): un cuento seguido en el faro del valle, con seis capítulos por curso.
// Cada capítulo: # id | título | en español | dibujos de la escena | guía de js/guias/ingles.js que mejor le va | lo que sabrá hacer | sus palabras (de data/*.json)
// Después, el diálogo: quién | en inglés | en español. S es el niño: sus frases son las que dice al final, en «Ahora hablas tú».
// Y dos preguntas: ? | pregunta | correcta | falsa | falsa | explicación. En 1.º y 2.º, en español.
// Entre los seis capítulos de un curso están todas las palabras de ese curso, una vez cada una (tests/viaje.test.mjs lo comprueba).
export const GENTE = { E: ['Emma', 'woman-pilot'], P: ['Pip', 'parrot'], S: ['Star', ''], F: ['Captain Fog', 'man-beard'], G: ['Grandma Rose', 'old-woman'], N: ['Nora', 'girl'], D: ['Doctor Lee', 'health-worker'] };

const TEXTO = `
# 1a | Hello, lighthouse! | ¡Hola, faro! | own:lighthouse, star, parrot | frases1 | saludar y decir cómo me llamo | friend,family,house,star,sun,moon,book,pencil,bag,school
E | Hello! I am Emma. | ¡Hola! Soy Emma.
S | Hello, Emma! | ¡Hola, Emma!
E | What's your name? | ¿Cómo te llamas?
S | My name is Star. | Me llamo Star.
P | Hello, Star! I am Pip. | ¡Hola, Star! Soy Pip.
S | Hello, Pip! You are my friend. | ¡Hola, Pip! Eres mi amigo.
E | This is my house. Welcome! | Esta es mi casa. ¡Te doy la bienvenida!
? | ¿Quién vive en el faro? | Emma | Un león | Papá Noel | Emma dice: «This is my house».
? | ¿Cómo se llama el loro? | Pip | Star | Sun | Dice: «I am Pip».
# 1b | The colour lamps | Las lámparas de colores | rainbow, light-bulb, parrot | colores1 | decir colores y contar hasta cinco | red,blue,green,yellow,one,two,three,four,five,ball,hat
E | Look! Five lamps. | ¡Mira! Cinco lámparas.
S | One, two, three, four, five! | ¡Uno, dos, tres, cuatro, cinco!
E | What colour is it? | ¿De qué color es?
S | It is red. | Es roja.
P | Yellow! My hat is yellow. | ¡Amarillo! Mi gorro es amarillo.
E | And the ball? | ¿Y la pelota?
S | The ball is blue. | La pelota es azul.
? | ¿Cuántas lámparas hay? | Cinco | Tres | Dos | «Five lamps» son cinco lámparas.
? | ¿De qué color es el gorro de Pip? | Amarillo | Rojo | Verde | «My hat is yellow».
# 1c | Who is there? | ¿Quién anda ahí? | dog-face, frog, duck | numeros | preguntar qué es y decir animales | dog,cat,bird,fish,frog,lion,duck,horse,cow,pig,tree,flower
P | What is it? Is it a lion? | ¿Qué es? ¿Es un león?
S | No! It is a dog. | ¡No! Es un perro.
E | The dog is small. | El perro es pequeño.
P | And in the tree? | ¿Y en el árbol?
S | It is a cat. | Es un gato.
E | One dog and one cat. | Un perro y un gato.
S | And two green frogs! | ¡Y dos ranas verdes!
? | ¿Qué cree Pip que es el perro? | Un león | Un pato | Una vaca | Pip pregunta: «Is it a lion?».
? | ¿Dónde está el gato? | En el árbol | En la casa | En el agua | «In the tree» es en el árbol.
# 1d | Simon says | Simón dice | flexed-biceps, own:lighthouse, person-running | cuerpo1 | decir las partes de mi cuerpo y moverme | head,arm,leg,hand,foot,mouth,eyes,ears,nose,run,jump
E | Let's play! Touch your nose. | ¡A jugar! Tócate la nariz.
S | This is my nose. | Esta es mi nariz.
E | Now jump! | ¡Ahora salta!
S | I can jump! | ¡Sé saltar!
P | Look at my foot! | ¡Mirad mi pie!
E | Pip, you have big feet. | Pip, tienes los pies grandes.
S | I have two hands. | Tengo dos manos.
? | ¿Qué hay que tocarse primero? | La nariz | La cabeza | El pie | «Touch your nose».
? | ¿Quién tiene los pies grandes? | Pip | Emma | Star | Emma dice: «Pip, you have big feet».
# 1e | Pip is hungry | Pip tiene hambre | red-apple, banana, parrot | aAn | decir lo que me gusta y pedir por favor | apple,banana,egg,milk,bread,cake,pizza,water,happy,sad
E | Pip is sad. He wants food. | Pip está triste. Quiere comida.
S | Do you like apples? | ¿Te gustan las manzanas?
P | No, I don't like apples. | No, no me gustan las manzanas.
S | I like bananas. | Me gustan los plátanos.
P | Yes! A banana, please. | ¡Sí! Un plátano, por favor.
S | Here you are. | Aquí tienes.
P | Thank you! I am happy. | ¡Gracias! Estoy contento.
? | ¿Qué quiere comer Pip? | Un plátano | Una manzana | Pan | Pip pide: «A banana, please».
? | ¿Cómo está Pip al final? | Contento | Triste | Con sueño | «I am happy».
# 1f | Merry Christmas! | ¡Feliz Navidad! | christmas-tree, santa-claus, own:family | fiestasI1 | presentar a mi familia y felicitar | mother,father,sister,brother,baby,Christmas,Santa,car,bus,shoes,big,small
E | It is Christmas! Who is in the car? | ¡Es Navidad! ¿Quién va en el coche?
S | This is my mother. | Esta es mi madre.
E | And the small baby? | ¿Y el bebé pequeño?
S | This is my brother. | Este es mi hermano.
P | Look! Big red shoes. | ¡Mirad! Unos zapatos rojos grandes.
E | It is Santa! | ¡Es Papá Noel!
S | Merry Christmas, Santa! | ¡Feliz Navidad, Papá Noel!
? | ¿Quién es el bebé? | El hermano de Star | El amigo de Pip | Papá Noel | «This is my brother».
? | ¿De quién son los zapatos rojos? | De Papá Noel | De Emma | De Pip | Emma dice: «It is Santa!».
# 2a | The word school | La escuela de palabras | teacher, own:desk, pencil | clase2 | entender y pedir cosas en clase | read,write,teacher,desk,door,window,table,chair,sing,draw,finger
E | Good morning, class! Sit down, please. | ¡Buenos días, clase! Sentaos, por favor.
S | Good morning, Emma! | ¡Buenos días, Emma!
E | Open your book and read. | Abre el libro y lee.
S | Can I have a pencil, please? | ¿Me das un lápiz, por favor?
E | Yes, it is on the desk. | Sí, está en el pupitre.
P | I can't write. I can sing! | No sé escribir. ¡Sé cantar!
S | Can you help me, please? | ¿Me ayudas, por favor?
E | Of course! | ¡Claro!
? | ¿Dónde está el lápiz? | En el pupitre | En la puerta | En la silla | «It is on the desk».
? | ¿Qué sabe hacer Pip? | Cantar | Escribir | Dibujar | «I can sing!».
# 2b | A garden of friends | Un jardín de amigos | bear, elephant, own:lighthouse | toBe | decir cómo está alguien y dónde está | bear,monkey,elephant,rabbit,sheep,goat,mouse,garden,up,down,tired
E | There are animals in the garden! | ¡Hay animales en el jardín!
S | Where is the monkey? | ¿Dónde está el mono?
P | Look up! It is in the tree. | ¡Mira arriba! Está en el árbol.
S | The elephant is very big. | El elefante es muy grande.
E | The mouse is on the elephant. | El ratón está encima del elefante.
P | The bear isn't happy. | El oso no está contento.
S | He is tired. Good night, bear! | Está cansado. ¡Buenas noches, oso!
? | ¿Dónde está el ratón? | Encima del elefante | En el árbol | Debajo de la mesa | «On the elephant» es encima del elefante.
? | ¿Qué le pasa al oso? | Está cansado | Tiene hambre | Tiene frío | «He is tired».
# 2c | The night of the light | La noche de la luz | crescent-moon, bed, key | rutina2 | contar lo que hago cada día | day,night,eat,drink,sleep,bed,play,teeth,hair,hungry,key
E | It is night. Time for bed! | Es de noche. ¡A la cama!
S | I brush my teeth at night. | Por la noche me lavo los dientes.
P | I eat, I drink and I sleep. | Como, bebo y duermo.
E | Oh no! Where is the key? | ¡Oh, no! ¿Dónde está la llave?
S | It is under the bed! | ¡Está debajo de la cama!
E | Thank you! Now I can turn on the light. | ¡Gracias! Ahora puedo encender la luz.
S | Good night, Emma! | ¡Buenas noches, Emma!
? | ¿Dónde estaba la llave? | Debajo de la cama | En la puerta | En el jardín | «Under the bed» es debajo de la cama.
? | ¿Para qué quiere Emma la llave? | Para encender la luz | Para dormir | Para comer | «Now I can turn on the light».
# 2d | Snow at the lighthouse | Nieve en el faro | snowman, coat, snowflake | tiempo2 | decir qué tiempo hace y qué ropa llevo | hot,cold,sunny,rainy,shirt,dress,coat,socks,snow,snowman
E | What's the weather like today? | ¿Qué tiempo hace hoy?
S | It is very cold. | Hace mucho frío.
P | Look! Snow! | ¡Mirad! ¡Nieve!
E | Put on your coat and your socks. | Ponte el abrigo y los calcetines.
S | I have got a red coat. | Tengo un abrigo rojo.
P | I haven't got a coat! | ¡Yo no tengo abrigo!
S | Let's make a snowman! | ¡Vamos a hacer un muñeco de nieve!
? | ¿Qué tiempo hace? | Hace frío y nieva | Hace calor | Llueve | «It is very cold» y «Snow!».
? | ¿Quién no tiene abrigo? | Pip | Emma | Star | Pip dice: «I haven't got a coat!».
# 2e | A day at the beach | Un día en la playa | beach-with-umbrella, sailboat, bicycle | puedoHay | decir lo que sé hacer y proponer planes | beach,sea,boat,train,plane,bike,swim,fly,football,park,shop
E | It is sunny. Let's go to the beach! | Hace sol. ¡Vamos a la playa!
S | Can we go by bike? | ¿Podemos ir en bici?
E | Yes! It is near the park. | ¡Sí! Está cerca del parque.
P | I can fly. I can't swim. | Sé volar. No sé nadar.
S | I can swim in the sea. | Sé nadar en el mar.
E | There is a small boat. | Hay un barco pequeño.
S | Let's play football! | ¡Vamos a jugar al fútbol!
? | ¿Cómo van a la playa? | En bici | En tren | En avión | Star pregunta: «Can we go by bike?» y Emma dice que sí.
? | ¿Qué no sabe hacer Pip? | Nadar | Volar | Hablar | «I can't swim».
# 2f | Pip's birthday | El cumpleaños de Pip | wrapped-gift, birthday-cake, parrot | describe2 | dar un regalo y dar las gracias | present,bell,dance,orange,cheese,carrot,grandmother,grandfather,babies,hero
E | Today is Pip's birthday! | ¡Hoy es el cumpleaños de Pip!
S | Happy birthday, Pip! | ¡Feliz cumpleaños, Pip!
P | Thank you! Have you got a present? | ¡Gracias! ¿Tienes un regalo?
S | Yes! It is a small bell. | ¡Sí! Es una campana pequeña.
P | I love it! Listen: ding, ding! | ¡Me encanta! Escuchad: ¡din, din!
E | My grandmother has got a big cheese cake. | Mi abuela tiene una gran tarta de queso.
S | Do you want to dance? | ¿Quieres bailar?
P | Yes! You are my hero, Star. | ¡Sí! Eres mi héroe, Star.
? | ¿Qué le regala Star a Pip? | Una campana | Una naranja | Un sombrero | «It is a small bell».
? | ¿De qué es la tarta? | De queso | De zanahoria | De naranja | «Cheese cake» es tarta de queso.
# 3a | The lighthouse diary | El diario del faro | calendar, birthday-cake, woman-pilot | rutinas | contar mi semana y hacer preguntas | Monday,Tuesday,Wednesday,Thursday,Friday,Saturday,Sunday,today,birthday,question,answer,listen,speak
E | I write in my diary every day. | Escribo en mi diario todos los días.
S | What do you do on Mondays? | ¿Qué haces los lunes?
E | On Mondays I clean the big lamp. | Los lunes limpio la lámpara grande.
P | On Saturdays I speak to the birds. | Los sábados hablo con los pájaros.
S | I have got a question. | Tengo una pregunta.
E | Good! I love questions. | ¡Bien! Me encantan las preguntas.
S | When is your birthday? | ¿Cuándo es tu cumpleaños?
E | It's on Sunday. Come to my party! | Es el domingo. ¡Ven a mi fiesta!
? | When does Emma clean the lamp? | On Mondays | On Saturdays | On Sundays | «On Mondays I clean the big lamp».
? | What is on Sunday? | Emma's birthday | Pip's birthday | School | Habla de su cumpleaños: «It's on Sunday».
# 3b | The big storm | La gran tormenta | cloud-with-lightning-and-rain, candle, own:lighthouse | casaI3 | decir dónde está cada cosa de la casa | kitchen,bedroom,bathroom,stairs,roof,scared,cloudy,windy,snowy,rainbow,candle
P | It's dark and windy. I'm scared! | Está oscuro y hace viento. ¡Tengo miedo!
S | Don't worry, Pip. | No te preocupes, Pip.
E | The lamp is off. We need candles. | La lámpara está apagada. Necesitamos velas.
S | Where are the candles? | ¿Dónde están las velas?
E | They are in the kitchen, next to the window. | Están en la cocina, al lado de la ventana.
S | I can see water on the stairs! | ¡Veo agua en las escaleras!
E | There's a hole in the roof! | ¡Hay un agujero en el tejado!
P | Look! The storm is over. A rainbow! | ¡Mirad! La tormenta ha pasado. ¡Un arcoíris!
? | Where are the candles? | In the kitchen | In the bedroom | On the roof | «They are in the kitchen».
? | Why is there water on the stairs? | There's a hole in the roof | It's in the sea | Pip is thirsty | «There's a hole in the roof!».
# 3c | Help at the farm | Ayuda en la granja | tractor, farmer, strawberry | canI3 | ofrecer ayuda y decir lo que puedo hacer | barn,tractor,farmer,seeds,leaf,river,mountain,strawberry,strong,thirsty,truck
E | The farmer needs our help today. | El granjero necesita hoy nuestra ayuda.
S | What can we do? | ¿Qué podemos hacer?
E | We can plant strawberry seeds. | Podemos plantar semillas de fresa.
P | I can't drive the tractor! | ¡Yo no sé conducir el tractor!
S | I can carry the water. | Puedo llevar el agua.
E | You are very strong, Star. | Eres muy fuerte, Star.
S | The plants are thirsty. | Las plantas tienen sed.
E | Good work! Now we wait for the sun. | ¡Buen trabajo! Ahora esperamos al sol.
? | What do they plant? | Strawberry seeds | Apple trees | Carrots | «We can plant strawberry seeds».
? | Who carries the water? | Star | The farmer | Pip | Star dice: «I can carry the water».
# 3d | Lost in the city | Perdidos en la ciudad | cityscape, bus, helicopter | ciudadI3 | preguntar por un sitio y dar las gracias | street,cinema,zoo,road,driver,helicopter,doctor,nurse,cook,open,closed
P | This city is very big. Where are we? | Esta ciudad es muy grande. ¿Dónde estamos?
S | Excuse me. Where is the zoo? | Perdone. ¿Dónde está el zoo?
N | Go straight on. It's next to the cinema. | Sigue recto. Está al lado del cine.
S | Is it open today? | ¿Está abierto hoy?
N | No, it's closed on Mondays. | No, cierra los lunes.
P | Oh no! And the cinema? | ¡Oh, no! ¿Y el cine?
N | The cinema is open. I'm Nora. | El cine está abierto. Soy Nora.
S | Thank you, Nora. Come with us! | Gracias, Nora. ¡Ven con nosotros!
? | Why can't they go to the zoo? | It's closed | It's very big | It's raining | «It's closed on Mondays».
? | Where is the zoo? | Next to the cinema | In the park | Near the sea | «It's next to the cinema».
# 3e | Two teams | Dos equipos | basketball, scarf, tennis | tiendaI3 | comprar ropa y preguntar el precio | trousers,gloves,pyjamas,skirt,jumper,scarf,back,knee,team,basketball,tennis,swimming,running
N | We've got a basketball match. Let's buy team jumpers! | Tenemos un partido de baloncesto. ¡Vamos a comprar jerséis de equipo!
S | How much is this jumper? | ¿Cuánto cuesta este jersey?
N | It's ten pounds. | Cuesta diez libras.
S | Can I try it on, please? | ¿Me lo puedo probar, por favor?
N | Yes, of course. It's your size. | Sí, claro. Es tu talla.
P | These gloves are for my feet! | ¡Estos guantes son para mis pies!
S | We are a great team. | Somos un gran equipo.
E | Run, Star! My knee hurts, but I can shout. | ¡Corre, Star! Me duele la rodilla, pero puedo animar.
? | How much is the jumper? | Ten pounds | Two pounds | Twenty pounds | «It's ten pounds».
? | What does Pip put on his feet? | Gloves | Socks | Shoes | «These gloves are for my feet!».
# 3f | The sea concert | El concierto del mar | guitar, shark, musical-notes | ahora | contar lo que está pasando ahora | guitar,piano,drum,song,dancing,shark,turtle,crab,fast,slow,angry,heart,love
E | Listen! Who is playing the drum? | ¡Escuchad! ¿Quién está tocando el tambor?
S | The crab is playing the drum. | El cangrejo está tocando el tambor.
P | And the turtle is dancing. She is very slow. | Y la tortuga está bailando. Es muy lenta.
S | Is the shark angry? | ¿Está enfadado el tiburón?
E | No, he's singing. He sings with his heart. | No, está cantando. Canta con el corazón.
P | I love this song! | ¡Me encanta esta canción!
S | We are all singing together! | ¡Estamos todos cantando juntos!
? | What is the crab doing? | Playing the drum | Dancing | Swimming | «The crab is playing the drum».
? | How does the shark sing? | With his heart | Very fast | He is angry | «He sings with his heart».
# 4a | New neighbours | Vecinos nuevos | firefighter, pilot, singer | presentar4 | presentarme y preguntar por el trabajo | firefighter,police officer,singer,pilot,artist,builder,brave,save
E | New people are moving to the valley. | Gente nueva se muda al valle.
S | Nice to meet you. Where are you from? | Mucho gusto. ¿De dónde eres?
N | We're from Ireland. My mum is a firefighter. | Somos de Irlanda. Mi madre es bombera.
S | What does your dad do? | ¿En qué trabaja tu padre?
N | He's a builder. He can mend the roof! | Es albañil. ¡Puede arreglar el tejado!
P | I'm a singer. Everybody knows me. | Yo soy cantante. Todo el mundo me conoce.
S | Firefighters are very brave. | Los bomberos son muy valientes.
N | Yes! They save people every day. | ¡Sí! Salvan a gente todos los días.
? | Where is Nora from? | Ireland | Spain | Scotland | «We're from Ireland».
? | What does Nora's dad do? | He's a builder | He's a pilot | He's a singer | «He's a builder».
# 4b | The old map | El mapa antiguo | world-map, classical-building, bridge-at-night | hay4 | describir un pueblo y decir qué hay | hospital,library,museum,market,bakery,post office,swimming pool,bridge
N | I found an old map in the library. | He encontrado un mapa antiguo en la biblioteca.
S | Is there a museum in this town? | ¿Hay un museo en este pueblo?
N | Yes, there is. It's opposite the market. | Sí, lo hay. Está enfrente del mercado.
E | There weren't any bakeries when I was little. | No había panaderías cuando yo era pequeña.
S | What is this red cross? | ¿Qué es esta cruz roja?
E | It's under the old bridge. How strange! | Está debajo del puente viejo. ¡Qué raro!
S | There must be something there. | Allí tiene que haber algo.
P | I hope it's a cake. | Espero que sea una tarta.
? | Where did Nora find the map? | In the library | In the museum | Under the bridge | «I found an old map in the library».
? | Where is the red cross? | Under the old bridge | Opposite the market | In the hospital | «It's under the old bridge».
# 4c | Whose mask is this? | ¿De quién es esta máscara? | performing-arts, station, magnifying-glass-tilted-left | dequien4 | preguntar de quién es algo | mask,station,wheel,surprised,excited,stone,yesterday
N | Look under this stone! It's a mask. | ¡Mira debajo de esta piedra! Es una máscara.
S | Whose mask is it? | ¿De quién es la máscara?
P | It isn't mine. It hasn't got feathers. | No es mía. No tiene plumas.
E | It's Captain Fog's. He was at the station yesterday. | Es del capitán Fog. Ayer estaba en la estación.
S | Is he a bad man? | ¿Es un hombre malo?
E | No, but he is very lonely. | No, pero está muy solo.
S | Let's give it back to him. | Vamos a devolvérsela.
? | Whose mask is it? | Captain Fog's | Pip's | Nora's | «It's Captain Fog's».
? | Where was he yesterday? | At the station | At school | On the bridge | «He was at the station yesterday».
# 4d | Lost in the forest | Perdidos en el bosque | evergreen-tree, compass, cloud-with-rain | natur4 | hablar de las estaciones y la naturaleza | spring,summer,winter,storm,forest,lake,grow
F | Who's there? Nobody comes to my forest. | ¿Quién anda ahí? A mi bosque no viene nadie.
S | We've got your mask, Captain Fog. | Tenemos su máscara, capitán Fog.
F | Thank you. In winter this place is very quiet. | Gracias. En invierno este sitio es muy tranquilo.
S | Is it warmer in spring? | ¿Hace más calor en primavera?
F | Yes, and beautiful flowers grow by the lake. | Sí, y crecen flores preciosas junto al lago.
N | A storm is coming. We must go! | Viene una tormenta. ¡Tenemos que irnos!
S | Come with us to the lighthouse. | Venga con nosotros al faro.
F | Me? Really? I'd love to. | ¿Yo? ¿De verdad? Me encantaría.
? | What grows by the lake? | Flowers | Apples | Trees | «Beautiful flowers grow by the lake».
? | Why must they go? | A storm is coming | It's very late | Fog is angry | «A storm is coming».
# 4e | Holiday plans | Planes de vacaciones | desert-island, person-climbing, bicycle | libre4 | hablar de mi tiempo libre y quedar con alguien | holiday,tomorrow,climbing,skating,cycling,boxing,island,sand
N | Tomorrow is a holiday! What shall we do? | ¡Mañana es fiesta! ¿Qué hacemos?
S | Do you like climbing? | ¿Te gusta escalar?
N | Yes, but I prefer cycling. | Sí, pero prefiero ir en bici.
F | I know an island with white sand. | Conozco una isla de arena blanca.
S | How often do you go there? | ¿Cada cuánto vas allí?
F | Never. I don't like going alone. | Nunca. No me gusta ir solo.
S | Let's meet at nine o'clock. | Quedamos a las nueve en punto.
P | Nine? Birds get up at five! | ¿A las nueve? ¡Los pájaros se levantan a las cinco!
? | What does Nora prefer? | Cycling | Climbing | Skating | «I prefer cycling».
? | Why does Fog never go to the island? | He doesn't like going alone | It's very far | He can't swim | «I don't like going alone».
# 4f | The whale and the stars | La ballena y las estrellas | spouting-whale, rocket, ringed-planet | ahoraSiempre4 | contar lo que hago siempre y lo que pasa ahora | whale,dolphin,octopus,planet,rocket,Mars,earth,tongue
S | The whale is singing right now! | ¡La ballena está cantando ahora mismo!
F | She sings every summer. She is saying hello. | Canta todos los veranos. Está saludando.
N | Look! What is that light in the sky? | ¡Mirad! ¿Qué es esa luz del cielo?
S | Is it a planet or a rocket? | ¿Es un planeta o un cohete?
E | It's Mars. It's smaller than the Earth. | Es Marte. Es más pequeño que la Tierra.
P | Do birds live on Mars? | ¿Viven pájaros en Marte?
S | I want to go to space one day. | Quiero ir al espacio algún día.
F | First, let's light the lamp together. | Primero, vamos a encender la lámpara juntos.
? | When does the whale sing? | Every summer | Every winter | Every Monday | «She sings every summer».
? | What is the light in the sky? | Mars | A rocket | The Moon | «It's Mars».
# 5a | A letter from far away | Una carta de muy lejos | envelope, luggage, world-map | direccionesI5 | preparar un viaje y pedir indicaciones | suitcase,ticket,passport,airport,map,hotel,camera,compass,tent,desert
E | My grandma sent me a letter. She needs a new lamp. | Mi abuela me ha mandado una carta. Necesita una lámpara nueva.
S | Where does she live? | ¿Dónde vive?
E | Across the desert, in another lighthouse. | Al otro lado del desierto, en otro faro.
S | I'm packing my suitcase! | ¡Estoy haciendo la maleta!
N | Don't forget your passport and your ticket. | No olvides el pasaporte ni el billete.
S | How do we get to the airport? | ¿Cómo se va al aeropuerto?
E | Take the second street on the left. | Toma la segunda calle a la izquierda.
P | An airport? I've got my own wings! | ¿Un aeropuerto? ¡Yo tengo mis propias alas!
? | What does Grandma need? | A new lamp | A passport | A camera | «She needs a new lamp».
? | How do they get to the airport? | The second street on the left | The first street on the right | Straight on | «Take the second street on the left».
# 5b | The captain's story | La historia del capitán | ship, anchor, own:lighthouse | eraI5 | contar cómo era algo antes | ship,anchor,wave,shell,lighthouse,cape,shield,power,proud,shy
F | We can't fly today. Let's take my ship. | Hoy no podemos volar. Vamos en mi barco.
S | Were you a real captain? | ¿Era usted capitán de verdad?
F | Yes, I was. My ship was the fastest. | Sí. Mi barco era el más rápido.
S | Why did you stop? | ¿Por qué lo dejó?
F | One night there was no light. I hit a rock. | Una noche no había luz. Choqué con una roca.
E | That was the night my lamp broke. | Fue la noche en que se rompió mi lámpara.
S | It wasn't your fault. | No fue culpa suya.
F | Thank you. I was too shy to say it. | Gracias. Me daba vergüenza decirlo.
? | Why did Fog hit a rock? | There was no light | There were big waves | He was asleep | «One night there was no light».
? | How was his ship? | It was the fastest | It was slow | It was new | «My ship was the fastest».
# 5c | Seasick! | ¡Mareados en el barco! | health-worker, pill, face-with-thermometer | tengoqueI5 | decir qué me duele y entender al médico | medicine,headache,fever,sneeze,plaster,ambulance,toothbrush,soap,thermometer,germs,bone,vaccine
N | I've got a headache and I feel sick. | Me duele la cabeza y estoy mareada.
S | Have you got a fever? | ¿Tienes fiebre?
D | Let me see. The thermometer says thirty-eight. | Déjame ver. El termómetro marca treinta y ocho.
S | Does she have to take medicine? | ¿Tiene que tomar una medicina?
D | Yes, and she has to rest and drink water. | Sí, y tiene que descansar y beber agua.
P | Achoo! I'm sneezing too! | ¡Achís! ¡Yo también estornudo!
S | You must wash your hands with soap. | Tienes que lavarte las manos con jabón.
P | I haven't got hands, doctor! | ¡Yo no tengo manos, doctora!
? | What is the matter with Nora? | She's got a headache | She's broken a bone | She's hungry | «I've got a headache».
? | What does Nora have to do? | Rest and drink water | Run and jump | Go to school | «She has to rest and drink water».
# 5d | The robot island | La isla de los robots | robot, laptop, locked-with-key | tecnoI5 | dar instrucciones y hablar de aparatos | computer,laptop,keyboard,phone,password,battery,printer,message,headphones,robot,website,video
S | Who are you? Are you a robot? | ¿Quién eres? ¿Eres un robot?
N | Its battery is low. It can't answer. | Le queda poca batería. No puede contestar.
S | Let's look for a plug. | Vamos a buscar un enchufe.
N | It works! There's a message on the screen. | ¡Funciona! Hay un mensaje en la pantalla.
F | It says: "Type the password". | Dice: «Escribe la contraseña».
S | Never tell anyone your password. | Nunca le digas a nadie tu contraseña.
E | Try "friend". It opens every door. | Prueba con «friend». Abre todas las puertas.
P | Next time, just ask a parrot! | La próxima vez, ¡preguntad a un loro!
? | Why can't the robot answer? | Its battery is low | It's angry | It can't hear | «Its battery is low».
? | What does the screen ask for? | The password | A ticket | A song | «Type the password».
# 5e | The best band | La mejor banda | violin, trumpet, deer | opinarI5 | dar mi opinión y decir por qué | violin,trumpet,flute,concert,band,melody,elf,reindeer,sleigh,family dinner
N | This town has a winter concert tonight. | Este pueblo tiene esta noche un concierto de invierno.
S | Which instrument do you prefer? | ¿Qué instrumento prefieres?
N | I think the violin is more beautiful. | Creo que el violín es más bonito.
F | I don't agree. The trumpet is better! | No estoy de acuerdo. ¡La trompeta es mejor!
S | In my opinion, we need both. | En mi opinión, necesitamos los dos.
E | Good idea. Every band needs different sounds. | Buena idea. Toda banda necesita sonidos distintos.
P | And a singer with feathers! | ¡Y un cantante con plumas!
S | That was the best concert ever! | ¡Ha sido el mejor concierto del mundo!
? | What does Fog prefer? | The trumpet | The violin | The flute | «The trumpet is better!».
? | What does Star think? | They need both | The violin is bad | The band is boring | «In my opinion, we need both».
# 5f | The other lighthouse | El otro faro | telescope, own:lighthouse, old-woman | irregulares | contar un viaje que ya pasó | astronaut,comet,telescope,orbit,nutrition,interaction,living things,energy
G | You came! I saw your ship with my telescope. | ¡Habéis venido! Vi vuestro barco con mi telescopio.
S | We brought you a new lamp. | Le hemos traído una lámpara nueva.
G | How wonderful! What did you see on the way? | ¡Qué maravilla! ¿Qué visteis por el camino?
S | We met a robot and heard a concert. | Conocimos a un robot y oímos un concierto.
E | Grandma, why did you build it here? | Abuela, ¿por qué lo construiste aquí?
G | To help living things: ships, birds and people. | Para ayudar a los seres vivos: barcos, pájaros y personas.
S | Look! There is a comet! | ¡Mirad! ¡Hay un cometa!
G | It comes back every seventy years. So do good friends. | Vuelve cada setenta años. Los buenos amigos también vuelven.
? | How did Grandma see the ship? | With her telescope | With her camera | From the ship | «I saw your ship with my telescope».
? | What did they bring? | A new lamp | A robot | A comet | «We brought you a new lamp».
# 6a | The secret room | La habitación secreta | old-key, scroll, castle | planesI6 | contar mis planes y hacer promesas | detective,clue,footprints,scroll,castle,king,queen
P | There are footprints on the lighthouse stairs! | ¡Hay huellas en las escaleras del faro!
S | We're going to follow them. | Vamos a seguirlas.
N | They stop at this wall. It's a clue! | Se paran en esta pared. ¡Es una pista!
S | I'll push the stone. | Yo empujaré la piedra.
E | A secret room! And an old scroll. | ¡Una habitación secreta! Y un pergamino antiguo.
N | It says: "The queen's light is in the castle". | Dice: «La luz de la reina está en el castillo».
S | We'll find it, I promise. | La encontraremos, lo prometo.
E | Then you're going to need good shoes. | Entonces vais a necesitar buenos zapatos.
? | What do they find in the room? | An old scroll | A king | A pair of shoes | «A secret room! And an old scroll».
? | Where is the queen's light? | In the castle | Under the stairs | On the ship | «The queen's light is in the castle».
# 6b | What were you doing? | ¿Qué estabas haciendo? | volcano, dragon, pirate-flag | mientrasI6 | contar lo que estaba pasando | crown,sword,jewel,pirate,dragon,lightning,volcano
N | Last night I heard a noise in the castle. | Anoche oí un ruido en el castillo.
S | What were you doing? | ¿Qué estabas haciendo?
N | I was looking at the old king's crown. | Estaba mirando la corona del antiguo rey.
F | I was sleeping when I saw the lightning. | Yo estaba durmiendo cuando vi el relámpago.
S | Somebody was looking for the jewel. | Alguien estaba buscando la joya.
P | It was me. I was dreaming about dragons! | Fui yo. ¡Estaba soñando con dragones!
S | You were talking in your sleep, Pip! | ¡Hablabas en sueños, Pip!
? | What was Nora doing? | Looking at the crown | Sleeping | Running | «I was looking at the old king's crown».
? | Who made the noise? | Pip | A pirate | A dragon | Pip dice: «It was me».
# 6c | The queen's recipe | La receta de la reina | cooking, butter, bowl-with-spoon | cantidadI6 | pedir cantidades y seguir una receta | salt,butter,knife,spoon,bowl,pan,onion
E | The scroll has got a recipe on the back. | El pergamino tiene una receta por detrás.
S | How much butter do we need? | ¿Cuánta mantequilla necesitamos?
E | Not much. Just one spoon. | No mucha. Solo una cucharada.
N | And how many onions? | ¿Y cuántas cebollas?
S | There aren't enough onions. | No hay suficientes cebollas.
F | I'll buy some. Don't burn the pan! | Yo compraré. ¡No queméis la sartén!
S | Too much salt! I need some water. | ¡Demasiada sal! Necesito agua.
P | It's a clue: "Too much of anything is bad". | Es una pista: «Todo en exceso es malo».
? | How much butter do they need? | One spoon | Two bowls | A lot | «Just one spoon».
? | What is wrong with the food? | Too much salt | Not enough butter | It's cold | «Too much salt!».
# 6d | The bees know | Las abejas lo saben | honeybee, honey-pot, butterfly | ordenI6 | contar algo en orden: primero, después, al final | garlic,potato,tomato,rice,honey,bee,butterfly
N | The next clue is about bees. | La siguiente pista habla de abejas.
S | First, we have to find the garden. | Primero, tenemos que encontrar el jardín.
E | Then follow the butterflies. They love the same flowers. | Después, seguid a las mariposas. Les gustan las mismas flores.
S | After that, we'll look for the honey. | Después de eso, buscaremos la miel.
F | Be careful! Bees work hard although they are small. | ¡Cuidado! Las abejas trabajan mucho aunque son pequeñas.
N | There's a glass box behind the tomatoes! | ¡Hay una caja de cristal detrás de los tomates!
S | Finally! This is part of the lamp. | ¡Por fin! Es una parte de la lámpara.
? | What do they have to do first? | Find the garden | Eat the honey | Follow Pip | «First, we have to find the garden».
? | Where is the glass box? | Behind the tomatoes | Under the potatoes | In the lamp | «Behind the tomatoes».
# 6e | Clean energy | Energía limpia | wind-face, recycling-symbol, high-voltage | cienciaI6 | explicar cómo cuidar el planeta | recycle,rubbish,factory,plant,electricity,wind
N | The old lamp uses too much electricity. | La lámpara vieja gasta demasiada electricidad.
S | We could use the wind. | Podríamos usar el viento.
F | There's an empty factory with a windmill. | Hay una fábrica vacía con un molino.
S | If we clean it, it will work. | Si la limpiamos, funcionará.
E | Let's recycle the glass and pick up the rubbish. | Reciclemos el cristal y recojamos la basura.
P | I'll recycle my jokes! | ¡Yo reciclaré mis chistes!
S | Small changes make a big difference. | Los cambios pequeños consiguen mucho.
? | What does Star want to use? | The wind | The sun | More electricity | «We could use the wind».
? | What will happen if they clean the factory? | It will work | It will close | It will rain | «If we clean it, it will work».
# 6f | The new keeper | Quien cuida la luz | own:lighthouse, polar-bear, star | consejosI6 | dar consejos y despedirme en inglés | ice,polar bear,gravity,universe,rhythm,reproduction
E | The queen's lamp is ready. Turn it on, Star! | La lámpara de la reina está lista. ¡Enciéndela, Star!
S | It's brighter than the stars! | ¡Brilla más que las estrellas!
F | Even the polar bears on the ice can see it. | Hasta los osos polares la ven desde el hielo.
E | I think you should be the new keeper. | Creo que deberías cuidar tú el faro.
S | What should I do first? | ¿Qué debería hacer primero?
E | You should welcome everybody, like I did. | Deberías dar la bienvenida a todos, como hice yo.
P | Someone's at the door! | ¡Hay alguien en la puerta!
S | Hello! Welcome to the lighthouse! | ¡Hola! ¡Os doy la bienvenida al faro!
? | Who should be the new keeper? | Star | Pip | Captain Fog | «You should be the new keeper».
? | What is Emma's advice? | Welcome everybody | Close the door | Sleep more | «You should welcome everybody».
`;

export const CAPITULOS = TEXTO.trim().split(/\n?# /).slice(1).map(t => {
  const [cab, ...l] = t.trim().split('\n').map(x => x.split('|').map(y => y.trim())), [id, en, es, dibujos, guia, puedo, palabras] = cab;
  return {
    id, curso: +id[0], n: id.charCodeAt(1) - 96, en, es, dibujos: dibujos.split(', '), guia, puedo, palabras: palabras.split(','),
    dialogo: l.filter(x => x[0] !== '?').map(([quien, en, es]) => ({ quien, en, es })),
    preguntas: l.filter(x => x[0] === '?').map(([, prompt, correct, a, b, why]) => ({ prompt, correct, options: [correct, a, b], why })),
  };
});
export const capitulosDe = curso => CAPITULOS.filter(c => c.curso === +curso);
