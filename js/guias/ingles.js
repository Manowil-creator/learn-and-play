// Guías de Inglés: cómo se enseña cada tema antes de preguntar (el formato se explica en js/guias/mates.js).
// La explicación va en español. r es lo que se escucha en inglés al ver el ejemplo; en medio, «oir» es la frase completa.
import { fichas, numeros, enIngles } from '../temario/ingles.js';
import { rnd, num, banco } from '../temario/util.js';

const EN = { idioma: 'en-GB' };
const QUIEN = 'Mira quién lo hace. ¿Es I, es una sola persona o cosa (he, she, it) o son varias?';
const PASADO = 'Fíjate en cuándo pasó. ¿Es de los verbos que cambian enteros?';
const LEER = 'Lee primero la pregunta y busca esas palabras en el texto. No hace falta entenderlo todo.';
// Pistas de los bancos: [lo que se busca en la pregunta y sus opciones, pista]. La primera que encaja.
export const INGLES = {
  frases1: {
    idea: 'Hay frases que se aprenden enteras, como saludar o dar las gracias. Escúchalas y repítelas en voz alta.',
    ej: { p: '«My name is Leo.»', pasos: ['«Name» es nombre.', '«My name is…» se usa para decir cómo te llamas.'], r: 'My name is Leo.', es: 'Me llamo Leo.' },
    medio: { p: '¿Qué significa «I like milk»?', pasos: ['«Milk» es leche.', '«I like…» se usa para decir lo que te gusta.'], ok: 'Me gusta la leche.', no: ['Es una leche.', 'No me gusta la leche.', 'Buenos días.'], oir: 'I like milk.' },
    pista: 'Busca una palabra que ya conozcas y mira en qué opción está.', quita: true,
    reto: fichas(`
You see your friend in the morning. What do you say? | Good morning! | Good night! | Goodbye! | Sit down! | Por la mañana se dice «good morning».
Your friend gives you a cake. What do you say? | Thank you! | Goodbye! | I am six. | Stand up! | Se dan las gracias.
It is time to go to bed. What do you say? | Good night! | Good morning! | Hello! | Open the book! | Al irse a dormir se dice «good night».`),
  },
  saludos: {
    idea: 'Cuando te preguntan algo, busca la palabra importante: name es nombre, old es edad, colour es color.',
    ej: { p: '— What colour is it?', pasos: ['«Colour» es color.', 'Hay que contestar con un color.'], r: "It's green.", es: 'Es verde.' },
    medio: { p: "— What's your name? — ______", pasos: ['«Name» es nombre.', 'Contesta diciendo cómo te llamas.'], ok: "I'm Sara.", no: ["I'm seven.", "It's red.", 'Goodbye.'], oir: "What's your name? I'm Sara." },
    pista: [[/How are you/, 'Te preguntan cómo estás.'], [/How old/, '«Old» habla de los años que tienes.'], [/your name/, '«Name» es nombre.'], [/What colour/, 'Busca un color.'], [/What is it/, 'Busca una cosa o un animal.'], [/Thank you/, 'Es lo que contestas cuando te dan las gracias.'], [/Hello/, 'Contesta con otro saludo.'], [/sun|frog/, 'Imagínatelo: ¿de qué color es?'], ['', 'Sigue contando: one, two, three…']],
    reto: fichas(`
— ______ — I'm eight. | How old are you? | What's your name? | How are you? | What colour is it? | «I'm eight» dice la edad.
— ______ — It's yellow. | What colour is it? | What is it? | How old are you? | How are you? | «Yellow» es un color.
— ______ — I'm fine, thank you. | How are you? | What's your name? | How old are you? | What is it? | «Fine» dice cómo estás.`),
  },
  numeros: {
    idea: 'Del 1 al 12 cada número tiene su nombre. Del 13 al 19 acaban en -teen.',
    ej: { p: '¿Cómo se dice el 4?', pasos: ['Cuenta en voz alta: one, two, three, four.', 'El cuarto que has dicho es «four».'], r: 'one, two, three, four', es: 'uno, dos, tres, cuatro' },
    medio: { p: '¿Qué número es «six»?', pasos: ['Cuenta: one, two, three, four, five, six.', '¿Cuántos has dicho?'], ok: '6', no: ['5', '7', '10'], oir: 'one, two, three, four, five, six' },
    pista: 'Cuenta en inglés desde el principio y levanta un dedo cada vez.',
    facil: numeros(1, 5),
    reto: () => { const a = rnd(1, 6), b = rnd(1, 5); return num(`${enIngles(a)} + ${enIngles(b)} = ?`, a + b, [a + b + 1, a + b - 1, a], `${a} + ${b} = ${a + b}, «${enIngles(a + b)}».`, { pista: 'Escribe los números con cifras y súmalos.', escribir: false, decir: `${enIngles(a)} plus ${enIngles(b)}`, ...EN }); },
  },
  aAn: {
    idea: '«A» y «an» son un o una. Delante de sonido de vocal se dice «an». Con «I like», lo que te gusta va en plural.',
    ej: { p: "It's ___ egg.", pasos: ['«Egg» empieza con sonido de vocal.', 'Se dice «an».'], r: "It's an egg.", es: 'Es un huevo.' },
    medio: { p: "It's ______ banana.", pasos: ['Di «banana» en voz alta.', 'No empieza con sonido de vocal, así que se dice…'], ok: 'a', no: ['an'], oir: "It's a banana." },
    pista: [[/^It's/, 'Di la palabra en voz alta. ¿Empieza con sonido de vocal, como «apple»?'], [/don't/, 'Hace falta una palabra que diga que no: junta «do» y «not».'], [/These/, '«This» es para uno solo. «These» es para varios.'], [/likes/, 'Con «I» el verbo no lleva -s.'], ['', '¿Es uno o son varios? Mira si la palabra acaba en -s.']],
    reto: fichas(`
I like apples, but I ______ like bananas. | don't | not | am | an | «But» une dos ideas contrarias.
It's ______ orange cat. | an | a | two | am | «Orange» va justo detrás y empieza con sonido de vocal.
I've got ______ apple and ______ ball. | an, a | a, an | a, a | an, an | An apple, a ball.`),
  },
  // Temas añadidos a 6.º en la v3.42
  planesI6: { idea: 'Be going to es para planes y para lo que se ve venir. Will es para promesas, para lo que decides ahora y para lo que crees del futuro.',
    ej: { p: 'Voy a estudiar esta tarde (ya lo tengo pensado)', pasos: ['Es un plan: going to.', 'Con I: I\'m going to.'], r: 'I\'m going to study this afternoon.', es: 'Voy a estudiar esta tarde.' },
    medio: { p: 'It\'s heavy. — Don\'t worry, I ______ help you.', pasos: ['Lo decide en ese momento.', 'Se usa…'], ok: 'will', no: ['am', 'going to', 'did'], oir: 'Don\'t worry, I will help you.' },
    pista: '¿Ya estaba pensado o se le ocurre ahora?', quita: true,
    reto: fichas(`
«She's going to be late.» How do we know? | She is still in bed. | She was late last year. | She likes clocks. | She is early. | Lo vemos venir: por eso going to.
Which sentence is a promise? | I'll always be your friend. | I was your friend. | I'm going to the shop. | Are you my friend? | Una promesa con will.
There ______ be any school in August. | won't | isn't | don't | aren't | Won't be: no habrá.`) },
  mientrasI6: { idea: 'Was o were y un verbo en -ing cuentan lo que estaba pasando. When trae lo que pasó de pronto: I was reading when you called.',
    ej: { p: 'Estaba comiendo cuando llegaste', pasos: ['Lo que duraba: I was eating.', 'Lo que pasó de pronto: you arrived.'], r: 'I was eating when you arrived.', es: 'Estaba comiendo cuando llegaste.' },
    medio: { p: 'We ______ watching TV when the light went out.', pasos: ['Con we, en pasado…', 'No es was, es…'], ok: 'were', no: ['was', 'are', 'did'], oir: 'We were watching TV when the light went out.' },
    pista: '¿Quién es? Con uno solo, was. Con varios o con you, were.', quita: true,
    reto: fichas(`
«They were sleeping at midnight.» What were they doing at twelve at night? | They were in bed. | They were eating. | They were at school. | They were dancing. | Midnight es medianoche.
While Dad ______ painting, the cat jumped on the paint. | was | were | is | did | Dad es uno solo: was.
What was he doing when the bell rang? — He ______. | was drawing | drew bell | draws | is drawing | Se contesta con lo que estaba pasando.`) },
  historiaI6: { idea: 'Para contar la historia se usa el pasado. Muchos verbos cambian: build, built; write, wrote; win, won. Hay que aprenderlos.',
    ej: { p: 'Cervantes escribió un libro famoso', pasos: ['Escribir es write.', 'En pasado cambia: wrote.'], r: 'Cervantes wrote a famous book.', es: 'Cervantes escribió un libro famoso.' },
    medio: { p: 'The queen ______ the war in 1500. (win)', pasos: ['Win no lleva -ed.', 'Cambia a…'], ok: 'won', no: ['winned', 'win', 'wins'], oir: 'The queen won the war in 1500.' },
    pista: 'Di el verbo en presente y busca su pasado en la lista de irregulares.', quita: true,
    reto: fichas(`
Which one is the oldest? | A cave painting | A printed book | A steam train | A computer | Las cuevas se pintaron en la Prehistoria.
The 20th century started in the year… | 1901 | 2000 | 1801 | 2001 | De 1901 a 2000.
The explorers ______ home after three years. | came | come | comed | coming | Come cambia: came.`) },
  cantidadI6: { idea: 'Con cosas que se cuentan: many, a few. Con las que no se cuentan: much, a little. En preguntas y negaciones, any.',
    ej: { p: 'No hay muchos libros', pasos: ['Los libros se cuentan: many.', 'Negativa y varios: there aren\'t.'], r: 'There aren\'t many books.', es: 'No hay muchos libros.' },
    medio: { p: 'We haven\'t got ______ time. Hurry up!', pasos: ['El tiempo no se cuenta.', 'Por eso va…'], ok: 'much', no: ['many', 'a few', 'some'], oir: 'We haven\'t got much time.' },
    pista: '¿Puedes decir uno, dos, tres…? Entonces se cuenta.', quita: true,
    reto: fichas(`
There are a few apples. How many are there? | Three or four | None | Two hundred | A million | A few son unos pocos.
«I've got enough money.» Can I buy it? | Yes, I can. | No, I can't. | I need more. | It's free. | Enough es suficiente.
How ______ rice do we need? — Half a kilo. | much | many | few | long | El arroz no se cuenta por granos: much.`) },
  comoI6: { idea: 'Los adverbios dicen cómo o cada cuánto. Muchos se hacen con -ly: slow, slowly. Good cambia a well y fast no cambia.',
    ej: { p: 'Habla claramente', pasos: ['Claro es clear.', 'Se añade -ly: clearly.'], r: 'Speak clearly.', es: 'Habla claramente.' },
    medio: { p: 'He plays the guitar very ______.', pasos: ['Dice cómo toca.', 'Good cambia a…'], ok: 'well', no: ['good', 'goodly', 'nice'], oir: 'He plays the guitar very well.' },
    pista: '¿Dice cómo es alguien o cómo hace algo? Si es cómo lo hace, busca el adverbio.', quita: true,
    reto: fichas(`
«She rarely eats meat.» How often? | Not often | Every day | Always | Twice a day | Rarely es rara vez.
Tom shouted ______ because someone broke his toy. | angrily | angry | quietly | happily | Angry, angrily.
Which one is NOT an adverb? | friendly | quickly | easily | badly | Friendly acaba en -ly, pero es simpático: un adjetivo.`) },
  saludI6: { idea: 'Para decir qué te duele: I\'ve got a headache, my leg hurts. Para preguntar qué pasa: What\'s the matter?',
    ej: { p: 'Me duele la cabeza', pasos: ['Cabeza es head.', 'Dolor es ache: headache.'], r: 'I\'ve got a headache.', es: 'Me duele la cabeza.' },
    medio: { p: 'My feet ______. These shoes are too small.', pasos: ['Los pies son varios: feet.', 'Doler es…'], ok: 'hurt', no: ['hurts', 'are hurt it', 'ache it'], oir: 'My feet hurt.' },
    pista: 'Busca la parte del cuerpo que aparece en la frase.', quita: true,
    reto: fichas(`
You cut your finger. What do you do first? | Wash it with water | Put sand on it | Go swimming | Nothing for a week | Después, una tirita: a plaster.
Doing exercise makes your ______ stronger. | heart | hat | homework | hair brush | Heart es corazón.
«Take this medicine twice a day.» How many times? | Two | One | Three | Twelve | Twice es dos veces.`) },
  sentirI6: { idea: 'Los que acaban en -ed dicen cómo te sientes: I\'m bored. Los que acaban en -ing dicen cómo es algo: it\'s boring.',
    ej: { p: 'El libro es interesante', pasos: ['Hablo del libro, de cómo es.', 'Acaba en -ing: interesting.'], r: 'The book is interesting.', es: 'El libro es interesante.' },
    medio: { p: 'I\'m ______. I walked twenty kilometres!', pasos: ['Hablo de cómo me siento.', 'Acaba en -ed:…'], ok: 'tired', no: ['tiring', 'boring', 'exciting'], oir: 'I\'m tired. I walked twenty kilometres!' },
    pista: '¿Se habla de una persona que siente o de la cosa que lo provoca?', quita: true,
    reto: fichas(`
The news was ______. Everybody was surprised. | surprising | surprised | tired | bored | La noticia sorprende: surprising.
«He's in a bad mood.» How is he? | A bit angry | Very happy | At the doctor's | Asleep | Mood es humor.
Your friend is crying. What's the best question? | Do you want to talk about it? | Why are you so silly? | Can I have your lunch? | What time is it? | Preguntar con cariño ayuda.`) },
  hablarI6: { idea: 'Si no entiendes, no te calles: Sorry, could you repeat that? What does… mean? How do you say…?',
    ej: { p: '¿Qué significa «cloud»?', pasos: ['Significar es mean.', 'La pregunta lleva does.'], r: 'What does «cloud» mean?', es: '¿Qué significa «cloud»?' },
    medio: { p: 'Sorry, I don\'t ______. Can you repeat it, please?', pasos: ['Pide que se lo repitan.', 'No entiende:…'], ok: 'understand', no: ['like it', 'sleep', 'agree with'], oir: 'Sorry, I don\'t understand.' },
    pista: 'Piensa qué necesitas: que repita, que hable despacio o una palabra.', quita: true,
    reto: fichas(`
«Hang on a minute.» What should you do? | Wait | Run | Shout | Leave | Hang on es espera.
Your friend says: «I lost my dog.» What do you say? | Oh no! I'm sorry to hear that. | Congratulations! | You're welcome. | Me too, I like dogs. | Es una mala noticia.
Which question keeps the conversation going? | Really? What happened next? | Bye. | Yes. | No. | Una pregunta abierta anima a seguir.`) },
  ordenI6: { idea: 'First, then, next, finally ordenan. Although es aunque; however, sin embargo; until, hasta que.',
    ej: { p: 'Primero, lee la pregunta', pasos: ['Primero: first.', 'Una orden: read.'], r: 'First, read the question.', es: 'Primero, lee la pregunta.' },
    medio: { p: '______ I was ill, I went to school.', pasos: ['Estaba malo y aun así fue.', 'Aunque es…'], ok: 'Although', no: ['Because', 'So', 'Then'], oir: 'Although I was ill, I went to school.' },
    pista: '¿La segunda parte sigue, explica o lleva la contraria?', quita: true,
    reto: fichas(`
Put in order: 1 eat it, 2 buy bread, 3 make a sandwich. | 2, 3, 1 | 1, 2, 3 | 3, 1, 2 | 2, 1, 3 | Primero se compra y al final se come.
«I'll wait until five.» When will I leave? | At five | At four | Now | At six in the morning | Until es hasta.
He was hungry. ______, he gave his sandwich to a friend. | However | So | Because | For example | No es lo que se espera: however.`) },
  consejosI6: { idea: 'Should da consejos; could y shall proponen. El verbo que va detrás no cambia y no lleva to.',
    ej: { p: 'Deberías beber agua', pasos: ['Deberías: you should.', 'El verbo, sin to: drink.'], r: 'You should drink water.', es: 'Deberías beber agua.' },
    medio: { p: 'It\'s late. You ______ go to bed now.', pasos: ['Es un buen consejo.', 'Se usa…'], ok: 'should', no: ['shouldn\'t', 'should to', 'are'], oir: 'It\'s late. You should go to bed now.' },
    pista: '¿Es buena o mala idea? Buena, should; mala, shouldn\'t.', quita: true,
    reto: fichas(`
«You could take the bus.» What is it? | A suggestion | An order | A joke | A question about time | Suggestion es sugerencia.
Your friend wants to swim after a big storm. You say: | We should wait. The sea is dangerous. | Go now! | You should run in the water. | Swim alone. | Dangerous es peligroso.
Which one is a plan with a friend? | Let's meet at five. | I was five. | It's five euros. | Five friends. | Let's propone hacer algo juntos.`) },
  igualI6: { idea: 'As tall as es tan alto como. Para comparar dos: -er than o more… than. Para el que más: the -est o the most.',
    ej: { p: 'Mi gato es tan rápido como tu perro', pasos: ['Son iguales: as… as.', 'Rápido, sin cambiar: fast.'], r: 'My cat is as fast as your dog.', es: 'Mi gato es tan rápido como tu perro.' },
    medio: { p: 'This is the ______ interesting book in the library.', pasos: ['Entre todos los libros.', 'Interesting es largo:…'], ok: 'most', no: ['more', 'as', 'best'], oir: 'This is the most interesting book in the library.' },
    pista: '¿Son iguales, se comparan dos o se elige uno entre todos?', quita: true,
    reto: fichas(`
«Ana isn't as old as Leo.» Who is older? | Leo | Ana | They are the same | We can't know | Ana no llega a la edad de Leo.
A train goes at 200 kilometres an hour, a plane at 900 and a car at 120. Which is the slowest? | The car | The train | The plane | The three | The slowest es el más lento.
My house is twice as big as yours. Yours has got 4 rooms. Mine has got ______. | 8 rooms | 4 rooms | 2 rooms | 6 rooms | Twice es dos veces.`) },
  cienciaI6: { idea: 'Muchas palabras de ciencia se parecen al español: energy, planet, experiment. Fíjate en ellas para entender un texto.',
    ej: { p: 'El agua hierve a 100 grados', pasos: ['Hervir es boil.', 'Grados es degrees.'], r: 'Water boils at 100 degrees.', es: 'El agua hierve a 100 grados.' },
    medio: { p: 'Solar panels make electricity from the ______.', pasos: ['Solar viene de sol.', 'En inglés, sol es…'], ok: 'Sun', no: ['Moon', 'sea', 'coal'], oir: 'Solar panels make electricity from the Sun.' },
    pista: 'Busca palabras que se parezcan a las del español.', quita: true,
    reto: fichas(`
A stone sinks and wood ______. | floats | flies | melts | sinks | Float es flotar.
Which of these is a living thing? | A mushroom | A stone | A cloud | A robot | Living es vivo. Mushroom es seta.
Bees help plants because they carry ______. | pollen | plastic | honey bread | batteries | Así nacen los frutos.`) },
  correoI6: { idea: 'A un amigo: Hi, Love, See you soon. A alguien que no conoces: Dear Mrs Hill, I would like…, Yours sincerely.',
    ej: { p: 'Quisiera información (formal)', pasos: ['Quisiera: I would like.', 'Información: some information.'], r: 'I would like some information.', es: 'Quisiera información.' },
    medio: { p: '______ Mrs White, I am writing to say thank you.', pasos: ['Es una carta educada.', 'Empieza con…'], ok: 'Dear', no: ['Hey', 'Bye', 'Yours'], oir: 'Dear Mrs White, I am writing to say thank you.' },
    pista: '¿Quién va a leerlo: un amigo o alguien que no conoces?', quita: true,
    reto: fichas(`
«Please reply by Friday.» What do they want? | An answer before the weekend | A party on Friday | A letter on Sunday | A present | Reply es responder.
Which email is spam? | «You won a car! Send your bank number.» | «Mum: dinner is at eight.» | «School: trip on Tuesday.» | «Leo: thanks for the book.» | Spam es correo basura, y a veces un engaño.
Which sentence is NOT for a letter to the headteacher? | What's up, mate? | Dear Mr Lee, | Thank you for your time. | I would like to ask you a question. | Mate es colega: demasiado informal.`) },
  lugaresI6: { idea: 'Para describir un lugar: dónde está, qué hay y cómo es. It\'s in the north, there are…, it\'s quiet.',
    ej: { p: 'Hay un castillo en la colina', pasos: ['Hay, uno solo: there is.', 'En la colina: on the hill.'], r: 'There is a castle on the hill.', es: 'Hay un castillo en la colina.' },
    medio: { p: 'My village is in the ______. There are mountains and rivers.', pasos: ['No es la ciudad.', 'El campo es…'], ok: 'countryside', no: ['airport', 'kitchen', 'moon'], oir: 'My village is in the countryside.' },
    pista: 'Imagina el lugar: ¿qué se ve delante, detrás y alrededor?', quita: true,
    reto: fichas(`
«It's the most popular place for tourists.» What does it mean? | Many people visit it | Nobody goes there | It is closed | It's a secret | Popular es que gusta a mucha gente.
If Murcia is in the south-east, where is Galicia? | In the north-west | In the south-west | In the east | In the centre | Está en la esquina contraria.
Which place is quiet? | A library | A football match | A playground at break | A concert | Quiet es silencioso.`) },
  quienI6: { idea: 'Who es para personas; which o that, para cosas; where, para lugares. Unen dos ideas en una frase.',
    ej: { p: 'Una enfermera es una persona que cuida', pasos: ['Una persona: a person who.', 'Cuidar: looks after people.'], r: 'A nurse is a person who looks after people.', es: 'Una enfermera es una persona que cuida a la gente.' },
    medio: { p: 'A cinema is a place ______ you watch films.', pasos: ['A place es un lugar.', 'Para lugares se usa…'], ok: 'where', no: ['who', 'which', 'when'], oir: 'A cinema is a place where you watch films.' },
    pista: 'Mira la palabra de delante del hueco: ¿persona, cosa o lugar?', quita: true,
    reto: fichas(`
A thing which tells the time is a ______. | clock | teacher | kitchen | calendar girl | Tell the time es dar la hora.
Which word is it? «A person who steals things.» | thief | chef | nurse | judge | Steal es robar.
The book ______ I bought is about space. | that | who | where | whose | Una cosa: that o which.`) },
  tecnoI6: { idea: 'En internet: password, contraseña; download, descargar; upload, subir; share, compartir. Los datos personales no se comparten.',
    ej: { p: 'No compartas tu contraseña', pasos: ['No compartas: don\'t share.', 'Tu contraseña: your password.'], r: 'Don\'t share your password.', es: 'No compartas tu contraseña.' },
    medio: { p: 'Click on the ______ to open the page.', pasos: ['Se pulsa y lleva a otra página.', 'Enlace es…'], ok: 'link', no: ['drink', 'mouse trap', 'desk'], oir: 'Click on the link to open the page.' },
    pista: 'Piensa qué haces tú cuando usas un ordenador o un móvil.', quita: true,
    reto: fichas(`
Which password is the strongest? | Green7!River_Sock | 12345 | password | ana2015 | Larga y difícil de adivinar.
«This message will disappear.» Is it safe to send anything? | No, someone can take a screenshot. | Yes, it's magic. | Yes, always. | Only at night. | Screenshot es captura de pantalla.
You find news that sounds strange. What do you do? | Look for it in other places | Share it fast | Believe it | Delete the internet | Comparar fuentes es la mejor defensa.`) },
  opinarI6: { idea: 'Para opinar: I think, in my opinion. Para dar la razón: I agree. Para dar un motivo: because.',
    ej: { p: 'No estoy de acuerdo', pasos: ['Agree es un verbo.', 'Se niega con don\'t.'], r: 'I don\'t agree.', es: 'No estoy de acuerdo.' },
    medio: { p: 'I think we should have more trees ______ they give shade.', pasos: ['Shade es sombra.', 'Da un motivo:…'], ok: 'because', no: ['but', 'so', 'or'], oir: 'I think we should have more trees because they give shade.' },
    pista: 'Una opinión convence más si lleva un because.', quita: true,
    reto: fichas(`
Which is a fact? | The Earth is round. | Pizza is the best food. | Mondays are horrible. | Blue is a nice colour. | Un hecho se puede comprobar.
«That's a good point.» What does the person think? | You said something clever. | You are wrong. | Your pencil is good. | You should stop. | Point aquí es argumento.
Someone is speaking in a debate. What should you do? | Listen and wait for your turn | Speak louder | Laugh | Go out | Turn es turno.`) },
  siI6: { idea: 'Con if, el verbo va en presente. En la otra parte va will si hablas del futuro: If you come, I will be happy.',
    ej: { p: 'Si tienes sed, bebe agua', pasos: ['Si: if you\'re thirsty.', 'Es una orden: drink water.'], r: 'If you\'re thirsty, drink water.', es: 'Si tienes sed, bebe agua.' },
    medio: { p: 'If we win, we ______ celebrate.', pasos: ['Pasará después.', 'Se usa…'], ok: 'will', no: ['did', 'are', 'were'], oir: 'If we win, we will celebrate.' },
    pista: 'Busca if: detrás de él no va will.', quita: true,
    reto: fichas(`
If you ______ too fast, you'll fall. | run | will run | ran to | running | Detrás de if, presente.
«If it's Sunday, the shop is closed.» Today it is open. Is it Sunday? | No | Yes | Always | We don't know | En domingo estaría cerrada.
If you add 5 to a number, you get 12. What's the number? | 7 | 17 | 5 | 60 | 12 menos 5.`) },
  perfectoI6: { idea: 'Have o has y el participio cuentan lo vivido, sin decir cuándo: I have been to Rome. Con yesterday se usa el pasado simple.',
    ej: { p: 'He perdido mi libro', pasos: ['Con I: I have.', 'Lose, lost, lost.'], r: 'I have lost my book.', es: 'He perdido mi libro.' },
    medio: { p: 'She ______ never seen snow.', pasos: ['Con she no es have.', 'Es…'], ok: 'has', no: ['have', 'is', 'did'], oir: 'She has never seen snow.' },
    pista: '¿Dice cuándo pasó? Si no lo dice, puede ser have o has.', quita: true,
    reto: fichas(`
«I've already had lunch.» Am I hungry? | Probably not | Yes, very | I'm cooking | I had no food | Already es ya: ya he comido.
Tom moved here in 2020 and he still lives here. Which is correct? | He has lived here since 2020. | He lived here for one day. | He has lived here since six years. | He will live here in 2020. | Since y el año en que empezó.
Look! Someone has ______ my sandwich! | eaten | ate | eat | eating | Eat, ate, eaten.`) },
  phrasalI6: { idea: 'Algunos verbos cambian de significado con una palabrita detrás: look, mirar; look for, buscar; look after, cuidar.',
    ej: { p: 'Enciende la luz', pasos: ['Encender es turn on.', 'La luz: the light.'], r: 'Turn on the light.', es: 'Enciende la luz.' },
    medio: { p: 'It\'s dark and we don\'t need the TV. Turn it ______.', pasos: ['No la necesitan.', 'Apagar es turn…'], ok: 'off', no: ['on', 'up', 'in'], oir: 'We don\'t need the TV. Turn it off.' },
    pista: 'No traduzcas solo el verbo: mira también la palabrita que lleva detrás.', quita: true,
    reto: fichas(`
«My brother and I get on well.» What does it mean? | We are good friends. | We get on a bus. | We are tired. | We fight a lot. | Get on well es llevarse bien.
«Grandma grew up in Lorca.» What does it mean? | She was a child there. | She planted trees there. | She is very tall. | She has never been there. | Grow up es crecer.
«Hurry up!» What do you do? | Go faster | Sit down | Go upstairs | Look at the sky | Hurry up es date prisa.`) },
  sonidosI6: { idea: 'En inglés hay letras que se escriben y no suenan, como la k de knee. Y hay palabras distintas que suenan igual: sea y see.',
    ej: { p: '«Knee» (rodilla)', pasos: ['Empieza por k, pero no suena.', 'Se empieza a decir por la n.'], r: 'knee', es: 'rodilla' },
    medio: { p: 'Which word has got a silent letter?', pasos: ['Una se escribe con w y no suena.', 'Es…'], ok: 'wrong', no: ['went', 'warm', 'wet'], oir: 'wrong' },
    pista: 'Di las palabras en voz alta. No te fíes solo de cómo se escriben.', quita: true,
    reto: fichas(`
«Their» sounds like… | there | three | the ear | tree | Their es su, de ellos; there, allí.
Which word does NOT rhyme? | home | some | come | drum | Home suena con «ou».
«I scream» sounds like… | ice cream | a screen | my cream | nice team | Es un juego de palabras muy conocido.`) },
  culturaI6: { idea: 'El inglés se habla en muchos países, y cada uno tiene sus fiestas, comidas y costumbres.',
    ej: { p: 'La hora del té es famosa en Inglaterra', pasos: ['Té es tea.', 'Famoso es famous.'], r: 'Tea time is famous in England.', es: 'La hora del té es famosa en Inglaterra.' },
    medio: { p: 'The capital of Ireland is ______.', pasos: ['Es una ciudad con un río, el Liffey.', 'Se llama…'], ok: 'Dublin', no: ['London', 'Cardiff', 'Boston'], oir: 'The capital of Ireland is Dublin.' },
    pista: 'Piensa en películas, canciones o deportes de ese país.', quita: true,
    reto: fichas(`
What time is it in London when it is five o'clock in Madrid? | Four o'clock | Six o'clock | Five o'clock | Midnight | En Londres es una hora menos.
«Lift» in the UK is «______» in the USA. | elevator | truck | cookie | subway | Son palabras distintas para el ascensor.
Which sport started in England? | Football | Judo | Basketball | Sumo | Sus reglas se escribieron allí en 1863.`) },
  modismosI6: { idea: 'Un modismo no se traduce palabra por palabra: hay que saber qué quiere decir todo junto.',
    ej: { p: '¿Qué significa «I\'m over the moon»?', pasos: ['No está en la Luna.', 'Está tan contento que flota.'], r: 'I\'m over the moon', es: 'Estoy contentísimo.' },
    medio: { p: 'What has got hands but can\'t clap?', pasos: ['Clap es aplaudir.', 'Tiene agujas, que en inglés son hands:…'], ok: 'A clock', no: ['A monkey', 'A teacher', 'A tree'], oir: 'What has got hands but can\'t clap? A clock.' },
    pista: 'Imagina la escena y piensa qué quiere decir de verdad.', quita: true,
    reto: fichas(`
«Don't let the cat out of the bag.» ¿Qué te piden? | Que guardes un secreto | Que cierres la puerta | Que cuides al gato | Que compres una bolsa | Let out es dejar salir.
What comes once in a minute, twice in a moment, but never in a thousand years? | The letter M | A second | The Moon | A birthday | Busca la letra en minute y en moment.
«When pigs fly!» ¿Cuándo pasará? | Nunca | Mañana | En verano | Pronto | Los cerdos no vuelan.`) },
  // Temas añadidos a 5.º en la v3.41
  eraI5: { idea: 'Was y were son el pasado de am, is y are. Con I, he, she e it, was; con you, we y they, were.',
    ej: { p: 'Estábamos en el parque', pasos: ['Nosotros es we.', 'Con we, el pasado es were.'], r: 'We were in the park.', es: 'Estábamos en el parque.' },
    medio: { p: 'She ______ happy yesterday.', pasos: ['Yesterday dice que es pasado.', 'Con she se usa…'], ok: 'was', no: ['were', 'is', 'did'], oir: 'She was happy yesterday.' },
    pista: 'Busca quién es: ¿uno solo o varios?', quita: true,
    reto: fichas(`
«There was a party last night.» What is true? | The party is over. | The party is now. | The party is tomorrow. | There was no party. | Last night ya pasó.
Tom was ill on Monday, so he ______ at school. | wasn't | was | were | is | So: por eso no estaba.
You and Leo ______ late yesterday. | were | was | are | is | You and Leo sois dos: were.`) },
  ayerI5: { idea: 'Muchos verbos hacen el pasado con -ed: play, played. Para preguntar o negar se usa did, y el verbo vuelve a su forma normal.',
    ej: { p: 'No cociné ayer', pasos: ['Para negar: didn\'t.', 'El verbo queda sin -ed: cook.'], r: 'I didn\'t cook yesterday.', es: 'Ayer no cociné.' },
    medio: { p: 'We ______ in the sea yesterday. (jump)', pasos: ['Yesterday es pasado.', 'Se añade -ed:…'], ok: 'jumped', no: ['jump', 'jumping', 'jumps'], oir: 'We jumped in the sea yesterday.' },
    pista: '¿Hay did o didn\'t en la frase? Entonces el verbo no lleva -ed.', quita: true,
    reto: fichas(`
«She didn't answer the phone.» What happened? | Nobody talked to her on the phone. | She talked for an hour. | She bought a phone. | She is calling now. | Answer es contestar.
I ______ my bag because it was very heavy. | dropped | droped | drop | dropping | Drop dobla la p: dropped.
Did he close the window? — No, he didn't. The window is ______. | open | closed | broken glass | clean | Si no la cerró, está abierta.`) },
  fechasI5: { idea: 'Las fechas usan números de orden: first, second, third, fourth… Los años se leen de dos en dos cifras: 1998, nineteen ninety-eight.',
    ej: { p: 'El 2 de abril', pasos: ['El segundo: second.', 'De abril: of April.'], r: 'It\'s the second of April.', es: 'Es el dos de abril.' },
    medio: { p: 'Friday is the ______ day of the school week.', pasos: ['Monday 1, Tuesday 2… Friday 5.', 'Quinto es…'], ok: 'fifth', no: ['five', 'first', 'fiveth'], oir: 'Friday is the fifth day of the school week.' },
    pista: 'Casi todos acaban en -th. Los tres primeros son especiales.', quita: true,
    reto: fichas(`
If today is the thirty-first of October, tomorrow is ______. | the first of November | the thirty-second of October | the first of October | the thirtieth of October | Octubre tiene 31 días.
How do you say the year 1805? | eighteen oh five | eighteen fifty | eight hundred five | one eight five | El cero se dice «oh».
Which month has got a name with three letters? | May | June | July | March | M, a, y.`) },
  milI5: { idea: 'Thousand es mil y million, millón. Van en singular: three thousand. Los decimales se leen con point.',
    ej: { p: '¿Cómo se dice 2300?', pasos: ['2 miles: two thousand.', '3 cientos: three hundred.'], r: 'two thousand three hundred', es: 'dos mil trescientos' },
    medio: { p: '«five thousand» is…', pasos: ['Five es 5.', 'Thousand son tres ceros:…'], ok: '5000', no: ['500', '50 000', '5 000 000'], oir: 'five thousand' },
    pista: 'Lee por trozos: primero los miles, después los cientos.', quita: true,
    reto: fichas(`
Half of one thousand is… | five hundred | fifty | two thousand | five thousand | Half es la mitad.
«Zero point two five» is the same as… | a quarter | a half | twenty-five | two fifths | 0,25 es un cuarto.
Ten thousand times one hundred is… | one million | one thousand | ten hundred | one hundred thousand | 10 000 por 100.`) },
  trabajosI5: { idea: 'Para preguntar en qué trabaja alguien: What does he do? Se contesta con a o an: He\'s a vet.',
    ej: { p: 'Mi tía es dentista', pasos: ['Mi tía: my aunt.', 'Con los trabajos se pone a: a dentist.'], r: 'My aunt is a dentist.', es: 'Mi tía es dentista.' },
    medio: { p: 'She teaches children. She\'s a ______.', pasos: ['Teach es enseñar.', 'La persona que enseña es…'], ok: 'teacher', no: ['doctor', 'student', 'driver'], oir: 'She\'s a teacher.' },
    pista: 'Busca el verbo: ¿qué hace o qué cuida esa persona?', quita: true,
    reto: fichas(`
He starts work at 5 in the morning and makes bread. He's a ______. | baker | teacher | pilot | nurse | Bread es pan.
She writes articles for a newspaper. She's a ______. | journalist | waiter | gardener | farmer | Newspaper es periódico.
Which person works outdoors? | A gardener | A librarian | A cashier | A dentist | Outdoors es al aire libre.`) },
  describirI5: { idea: 'What does she look like? pregunta por el aspecto. What is she like?, por el carácter.',
    ej: { p: 'Es simpática y lleva gafas', pasos: ['Carácter: she\'s friendly.', 'Aspecto: she wears glasses.'], r: 'She\'s friendly and she wears glasses.', es: 'Es simpática y lleva gafas.' },
    medio: { p: 'He makes me laugh. He\'s ______.', pasos: ['Laugh es reír.', 'Quien hace reír es…'], ok: 'funny', no: ['sad', 'angry', 'boring'], oir: 'He makes me laugh. He\'s funny.' },
    pista: '¿Se puede ver en una foto o es su manera de ser?', quita: true,
    reto: fichas(`
«He's got straight fair hair.» Straight means… | liso | rizado | corto | oscuro | Curly es rizado y fair, rubio.
She always shares her sweets. She's ______. | generous | selfish | lazy | shy | Share es compartir.
Eva is taller than Ana and Ana is taller than Sue. Who is the shortest? | Sue | Ana | Eva | Nobody | La más baja es la última.`) },
  direccionesI5: { idea: 'Para indicar un camino: Go straight on, turn left, turn right, cross the street. El verbo va solo.',
    ej: { p: 'Gira a la izquierda en el banco', pasos: ['Gira: turn.', 'A la izquierda: left. En el banco: at the bank.'], r: 'Turn left at the bank.', es: 'Gira a la izquierda en el banco.' },
    medio: { p: 'Turn ______ (→) at the park.', pasos: ['La flecha va a la derecha.', 'Derecha es…'], ok: 'right', no: ['left', 'straight', 'back'], oir: 'Turn right at the park.' },
    pista: 'Haz el camino con el dedo sobre la mesa.', quita: true,
    reto: fichas(`
You turn right, then right again, then right again, then right again. Where are you looking? | The same way as at the start | Left | Right | Behind | Cuatro giros son una vuelta entera.
«It's a five-minute walk.» How far is it? | Near | Very far | In another country | Under the ground | Cinco minutos andando.
The library is between the bank and the park. The park is on the ______ of the library. | other side from the bank | same side as the bank | roof | inside | Está en medio de los dos.`) },
  preguntasI5: { idea: 'Who, quién; what, qué; where, dónde; when, cuándo; why, por qué; which, cuál; how, cómo. Con how salen más: how old, how far…',
    ej: { p: '¿Por qué corres?', pasos: ['Por qué: why.', 'Con you: are you running.'], r: 'Why are you running?', es: '¿Por qué corres?' },
    medio: { p: '______ is the library? — Next to the school.', pasos: ['La respuesta es un lugar.', 'Para un lugar se usa…'], ok: 'Where', no: ['When', 'Who', 'Why'], oir: 'Where is the library?' },
    pista: 'Lee primero la respuesta: ¿es un lugar, una persona, un momento o un motivo?', quita: true,
    reto: fichas(`
The answer is «By bus». What is the question? | How do you go to school? | Where is your school? | When do you go? | Who is the driver? | By bus dice cómo.
The answer is «Every day». What is the question? | How often do you read? | What do you read? | Why do you read? | Who reads? | How often pregunta cada cuánto.
The answer is «Ana's». What is the question? | Whose is this bag? | Who is Ana? | Where is Ana? | What is this? | Whose pregunta de quién es.`) },
  pedirI5: { idea: 'I\'d like… es más amable que I want… Para pedir algo en una tienda o restaurante, añade please.',
    ej: { p: 'Quisiera una sopa', pasos: ['Quisiera: I\'d like.', 'Una sopa: some soup.'], r: 'I\'d like some soup, please.', es: 'Quisiera una sopa, por favor.' },
    medio: { p: '______ you like some cake?', pasos: ['Se ofrece algo con educación.', 'Se empieza con…'], ok: 'Would', no: ['Do are', 'Are', 'Is'], oir: 'Would you like some cake?' },
    pista: '¿Estás en una tienda o en un restaurante? ¿Pides, pagas u ofreces?', quita: true,
    reto: fichas(`
A sandwich is £3 and a juice is £1.50. How much is it? | £4.50 | £3.50 | £1.50 | £5 | 3 más 1,50.
«For dessert, I'd like…» What can follow? | an ice cream | a fish soup | a blue shirt | a fork | Dessert es postre.
The shirt is too big. You need ______. | a smaller one | a bigger one | a longer one | a cold one | Too big es demasiado grande.`) },
  tengoqueI5: { idea: 'Have to, tener que. Don\'t have to, no hace falta. Mustn\'t, está prohibido. Can, poder; could, podía.',
    ej: { p: 'Tengo que estudiar', pasos: ['Tengo que: I have to.', 'Estudiar: study.'], r: 'I have to study.', es: 'Tengo que estudiar.' },
    medio: { p: 'He ______ go to bed early.', pasos: ['Es una obligación.', 'Con he, have cambia a…'], ok: 'has to', no: ['have to', 'having to', 'haves to'], oir: 'He has to go to bed early.' },
    pista: '¿Es obligatorio, está prohibido, no hace falta o se puede?', quita: true,
    reto: fichas(`
«You don't have to come.» What does it mean? | Puedes venir o no | Está prohibido venir | Tienes que venir | No puedes salir | No es obligatorio.
My baby brother is one. He ______ ride a bike. | can't | has to | mustn't stop | should | Es muy pequeño: no sabe.
At the zoo: You ______ feed the animals. It's bad for them. | mustn't | have to | must | should | Feed es dar de comer.`) },
  mioI5: { idea: 'My, your y her van con un nombre: my bike. Mine, yours y hers van solos: It\'s mine.',
    ej: { p: 'Este gorro es suyo (de él)', pasos: ['Con nombre: his hat.', 'Solo: his.'], r: 'This hat is his.', es: 'Este gorro es suyo.' },
    medio: { p: 'It\'s not your ball. It\'s ______. (mía)', pasos: ['No hay nombre detrás.', 'Va solo:…'], ok: 'mine', no: ['my', 'me', 'I'], oir: 'It\'s not your ball. It\'s mine.' },
    pista: 'Mira si detrás hay un nombre. ¿De quién se habla?', quita: true,
    reto: fichas(`
«Those are their bikes.» Then those bikes are ______. | theirs | their | them | they | Theirs va solo.
Tom gave Ana a present. He gave ______ a book. | her | him | she | hers | A Ana: her.
Can you see Leo and me? — Yes, I can see ______. | you | us | me | them two | A los dos que habláis: you.`) },
  viajesI5: { idea: 'By con los transportes: by bus, by plane. Pero andando es on foot.',
    ej: { p: 'Fui a la playa en tren', pasos: ['Fui: I went.', 'En tren: by train.'], r: 'I went to the beach by train.', es: 'Fui a la playa en tren.' },
    medio: { p: 'We are going to travel ______ boat.', pasos: ['Boat es un transporte.', 'Con transportes se usa…'], ok: 'by', no: ['on foot', 'in the', 'at'], oir: 'We are going to travel by boat.' },
    pista: '¿Dónde pasa: en la estación, en el aeropuerto o de acampada?', quita: true,
    reto: fichas(`
The train leaves at 9.40. It's 9.25. How long do you have to wait? | Fifteen minutes | Forty minutes | An hour | Five minutes | De 9.25 a 9.40.
«A return ticket» is for… | going and coming back | going only | two people | a dog | Return es volver.
You left your passport at home and you are at the airport. You are ______. | in trouble | in time | in the sea | on holiday already | In trouble es en un apuro.`) },
  planetaI5: { idea: 'Para cuidar la Tierra: turn off the lights, recycle, don\'t waste water. We must dice que es importante.',
    ej: { p: 'Debemos plantar árboles', pasos: ['Debemos: we must.', 'Plantar árboles: plant trees.'], r: 'We must plant trees.', es: 'Debemos plantar árboles.' },
    medio: { p: 'Turn off the tap. Don\'t ______ water.', pasos: ['Tap es grifo.', 'Malgastar es…'], ok: 'waste', no: ['drink', 'save', 'find'], oir: 'Don\'t waste water.' },
    pista: '¿Ayuda al planeta o le hace daño?', quita: true,
    reto: fichas(`
Reduce, reuse, ______. | recycle | repeat | return | relax | Son las tres erres.
You use an old jar for your pencils. You ______ the jar. | reuse | break | recycle bin | waste | Reuse es volver a usar.
Which one doesn't make the air dirty? | A bike | A car | A plane | A motorbike | Dirty es sucio.`) },
  tecnoI5: { idea: 'Palabras del ordenador: screen, pantalla; keyboard, teclado; password, contraseña; save, guardar.',
    ej: { p: 'Guarda tu trabajo', pasos: ['Guardar: save.', 'Tu trabajo: your work.'], r: 'Save your work.', es: 'Guarda tu trabajo.' },
    medio: { p: 'You listen to music with ______.', pasos: ['Listen es escuchar.', 'Se ponen en las orejas:…'], ok: 'headphones', no: ['glasses', 'a keyboard', 'a printer'], oir: 'You listen to music with headphones.' },
    pista: 'Piensa para qué se usa cada cosa: ver, escribir, imprimir…', quita: true,
    reto: fichas(`
You get a message: «You won a prize! Give us your password». What do you do? | Delete it and tell an adult | Give the password | Send a photo | Share it | Delete es borrar.
«Battery low.» What do you need? | A charger | A pencil | A ruler | A sandwich | Charger es cargador.
«Upload» is to send a file to the internet. To bring a file to your computer is to ______. | download | upstairs | down | unload it | Up, subir; down, bajar.`) },
  opinarI5: { idea: 'I think… y In my opinion… sirven para opinar. I agree, estoy de acuerdo; I don\'t agree, no lo estoy.',
    ej: { p: 'Creo que tienes razón', pasos: ['Creo que: I think.', 'Tener razón: be right.'], r: 'I think you are right.', es: 'Creo que tienes razón.' },
    medio: { p: 'I ______ with you. It\'s a great film.', pasos: ['Pensáis lo mismo.', 'Estar de acuerdo es…'], ok: 'agree', no: ['am agree', 'agrees', 'don\'t agree'], oir: 'I agree with you. It\'s a great film.' },
    pista: '¿Le gusta o no le gusta? ¿Piensan lo mismo? Busca palabras alegres o tristes.', quita: true,
    reto: fichas(`
«I'm not sure.» What does it mean? | No estoy seguro | No soy yo | Estoy triste | Seguro que sí | Sure es seguro.
Ben says cats are better. Eva says dogs are better. Do they agree? | No, they don't. | Yes, they do. | Yes, they are. | No, they aren't cats. | Piensan cosas distintas.
«It was so exciting that I couldn't sleep.» How did the person feel? | Very excited | Bored | Angry | Ill | Exciting es emocionante.`) },
  mensajesI5: { idea: 'Para entender un texto, mira qué es: carta, receta, cartel o cuento. No hace falta saber todas las palabras.',
    ej: { p: '«First, mix the eggs. Then, add milk.»', pasos: ['First y then ordenan pasos.', 'Hay comida: eggs, milk.'], r: 'It\'s a recipe.', es: 'Es una receta.' },
    medio: { p: '«Open Monday to Friday, 9 to 5.» Is it open on Sunday?', pasos: ['Abre de lunes a viernes.', 'El domingo no está, así que…'], ok: 'No, it isn\'t.', no: ['Yes, it is.', 'Only at night.', 'Yes, at nine.'], oir: 'Open Monday to Friday, nine to five.' },
    pista: 'Lee la pregunta y busca en el texto esa misma palabra o una parecida.', quita: true,
    reto: fichas(`
«Dear Sir or Madam» is the start of… | a formal letter | a joke | a message to your brother | a song | Es «estimado señor o señora».
«See you at half past six at the cinema. Don't be late!» Where are they meeting? | At the cinema | At home | At school | At six o'clock | Meet es quedar.
«Sold out» on a poster means… | there are no more tickets | it's free | it's on sale | it's open | Sold es vendido.`) },
  culturaI5: { idea: 'El inglés se habla en muchos países, y cada uno tiene su comida, sus fiestas y sus costumbres.',
    ej: { p: 'El Reino Unido', pasos: ['Son cuatro países: England, Scotland, Wales y Northern Ireland.', 'La capital es London.'], r: 'London is the capital of the UK.', es: 'Londres es la capital del Reino Unido.' },
    medio: { p: 'In the USA, people pay with ______.', pasos: ['En el Reino Unido, pounds.', 'En Estados Unidos,…'], ok: 'dollars', no: ['pounds', 'euros', 'yen'], oir: 'In the USA, people pay with dollars.' },
    pista: 'Piensa en películas, libros o viajes de ese país.', quita: true,
    reto: fichas(`
It's December. In Sydney, Australia, it's ______. | summer | winter | autumn | spring | Está en el hemisferio sur.
The Statue of Liberty is in ______. | New York | London | Dublin | Sydney | Fue un regalo de Francia.
«Football» in the USA is not the same. They call our football ______. | soccer | basketball | rugby | baseball | Allí, football es otro deporte.`) },
  sonidosI5: { idea: 'En inglés hay letras que no suenan y sonidos que se escriben de varias maneras. La -ed del pasado suena t, d o id.',
    ej: { p: '¿Cómo suena «knife»?', pasos: ['La k no suena.', 'La e final tampoco.'], r: 'knife', es: 'cuchillo' },
    medio: { p: '«Jumped» ends with the sound of…', pasos: ['La e no se dice.', 'Tras p, la -ed suena…'], ok: 't', no: ['d', 'id', 'ed'], oir: 'jumped' },
    pista: 'Toca el altavoz y repítelo en voz alta. No te fíes de cómo se escribe.', quita: true,
    reto: fichas(`
Which word has got a silent «b»? | climb | table | blue | robot | También en lamb y thumb.
«Needed» has got ______ syllables. | two | one | three | four | Tras d, la -ed suena: need-ed.
Which pair sounds the same? | hour, our | hat, hot | live, leave | cat, cut | En hour, la h no suena.`) },
  adivinaI5: { idea: 'En las adivinanzas inglesas una palabra tiene dos significados: hands son manos y también agujas del reloj.',
    ej: { p: 'It has teeth but it can\'t eat', pasos: ['Teeth son dientes.', 'También las púas de un peine.'], r: 'It\'s a comb.', es: 'Es un peine.' },
    medio: { p: 'It has got legs but it can\'t walk.', pasos: ['Legs son patas.', 'Un mueble con patas:…'], ok: 'A table', no: ['A dog', 'A river', 'A bird'], oir: 'It has got legs but it can\'t walk. It\'s a table.' },
    pista: 'Busca la palabra con dos significados: una de persona y otra de cosa.', quita: true,
    reto: fichas(`
What can you catch but not throw? | A cold | A ball | A stone | A hat | Catch a cold es resfriarse.
What has got words but never speaks? | A book | A parrot | A teacher | A radio | Word es palabra.
What gets bigger when you take more away? | A hole | A cake | A bag | A tree | Hole es agujero.`) },
  // Temas añadidos a 4.º en la v3.40
  presentar4: {
    idea: 'I\'m from… dice de qué país eres. La nacionalidad es otra palabra: Spain, Spanish; England, English.',
    ej: { p: 'Eva es de España', pasos: ['El país: Spain.', 'La nacionalidad: Spanish.'], r: 'Eva is Spanish. She\'s from Spain.', es: 'Eva es española. Es de España.' },
    medio: { p: 'Tom is from England. He\'s ______.', pasos: ['England es el país.', 'La nacionalidad es…'], ok: 'English', no: ['England', 'Spanish', 'French'], oir: 'Tom is from England. He\'s English.' },
    pista: '¿Pregunta por el nombre, el país, el idioma o una fecha?', quita: true,
    reto: fichas(`
Yuki lives in Spain, but she was born in Japan. She's ______. | Japanese | Spanish | Japan | English | Born es nacida.
«Hello, my name's Ben and this is my sister Kate.» Who is speaking? | Ben | Kate | A teacher | Their mother | My name's Ben: habla Ben.
A German person is from ______. | Germany | Greece | Italy | France | German es alemán.`),
  },
  semana4: {
    idea: 'On con los días, at con las horas e in con las partes del día. Always, siempre; sometimes, a veces; never, nunca.',
    ej: { p: 'Los viernes a las cinco', pasos: ['Día: on Friday.', 'Hora: at five o\'clock.'], r: 'I play tennis on Friday at five o\'clock.', es: 'Juego al tenis el viernes a las cinco.' },
    medio: { p: 'I get up ______ eight o\'clock.', pasos: ['Eight o\'clock es una hora.', 'Con las horas se usa…'], ok: 'at', no: ['on', 'in', 'by'], oir: 'I get up at eight o\'clock.' },
    pista: '¿Es un día, una hora o una parte del día? ¿Pasa siempre, a veces o nunca?', quita: true,
    reto: fichas(`
I play chess on Mondays and Thursdays. How often do I play? | Twice a week | Once a week | Every day | Never | Twice es dos veces.
School starts at nine and I arrive at ten past nine. I'm ______. | late | early | on time | asleep | Late es tarde.
Today is Friday. Yesterday was ______. | Thursday | Saturday | Wednesday | Sunday | Yesterday es ayer.`),
  },
  hay4: {
    idea: 'There is para uno y there are para varios. Some, al afirmar; any, al negar y al preguntar.',
    ej: { p: 'Hay dos gatos en el jardín', pasos: ['Son dos: there are.', 'En el jardín: in the garden.'], r: 'There are two cats in the garden.', es: 'Hay dos gatos en el jardín.' },
    medio: { p: 'There aren\'t ______ bananas.', pasos: ['Aren\'t dice que no hay.', 'Al negar se usa…'], ok: 'any', no: ['some', 'a', 'much'], oir: 'There aren\'t any bananas.' },
    pista: '¿Hay uno o varios? ¿Se afirma, se niega o se pregunta?', quita: true,
    reto: fichas(`
There is a cat, a dog and two birds. How many animals are there? | Four | Three | Two | Five | 1 + 1 + 2 = 4.
The shop is between the bank and the school. What is next to the school? | The shop | The bank | The park | Nothing | Está en medio: toca a los dos.
There aren't any chairs, so we sit on the ______. | floor | chairs | ceiling | door | Floor es suelo.`),
  },
  dequien4: {
    idea: 'Para decir de quién es algo, se pone primero el dueño con \'s: Leo\'s book es el libro de Leo.',
    ej: { p: 'La mochila de Ana', pasos: ['El dueño va delante: Ana.', 'Se añade \'s y la cosa: bag.'], r: 'This is Ana\'s bag.', es: 'Esta es la mochila de Ana.' },
    medio: { p: 'We have a car. ______ car is red.', pasos: ['El coche es nuestro.', 'Nuestro se dice…'], ok: 'Our', no: ['We', 'Us', 'Their'], oir: 'Our car is red.' },
    pista: 'Busca quién es el dueño. My, your, his, her, its, our, their.', quita: true,
    reto: fichas(`
«Leo's sister's cat» is the cat of… | la hermana de Leo | Leo | el gato de la hermana y de Leo | nadie | Se lee de atrás adelante: el gato de la hermana de Leo.
It's not my pen and it's not your pen. It's Tom's. It's ______ pen. | his | her | our | my | Tom es un chico: his.
«It's» with apostrophe means… | it is | de él | de ellos | it was not | It's cold: hace frío.`),
  },
  ahoraSiempre4: {
    idea: 'Lo que haces siempre va en presente: I read every day. Lo que haces ahora lleva am, is, are y -ing: I\'m reading now.',
    ej: { p: 'Mira, está lloviendo', pasos: ['Look! y now hablan de ahora.', 'Is y el verbo con -ing: is raining.'], r: 'Look! It\'s raining.', es: '¡Mira! Está lloviendo.' },
    medio: { p: 'She ______ to school every day.', pasos: ['Every day es costumbre.', 'Con she, el verbo lleva -s:…'], ok: 'walks', no: ['is walking', 'walk', 'walking'], oir: 'She walks to school every day.' },
    pista: 'Busca la palabra que dice cuándo: now y look, ahora; every day y usually, costumbre.', quita: true,
    reto: fichas(`
Dad usually cooks, but today Mum ______. | is cooking | cooks usually | cook | cooking | Today es una excepción: ahora.
«He's eating an apple.» What is true? | He is eating it now | He eats apples every day | He doesn't like apples | He ate it yesterday | -ing: está pasando.
My cat ______ sleeping under my bed. It's its favourite place. | likes | is liking | like | liking | Like no suele ir en -ing.`),
  },
  numeros1000: {
    idea: 'Hundred es cien. Para lo que sigue se añade and: 245 es two hundred and forty-five.',
    ej: { p: '¿Cómo se dice 310?', pasos: ['3 centenas: three hundred.', 'And y lo que falta: ten.'], r: 'three hundred and ten', es: 'trescientos diez' },
    medio: { p: '¿Qué número es «six hundred and two»?', pasos: ['Six hundred es 600.', 'And two: suma 2. Es el…'], ok: '602', no: ['620', '62', '206'], oir: 'six hundred and two' },
    pista: 'Primero, cuántos cientos. Después, lo que va detrás de and.', quita: true,
    reto: fichas(`
one hundred + two hundred = ? | three hundred | one hundred and two | two hundred and one | twelve hundred | 100 + 200 = 300.
Ten hundreds are one ______. | thousand | million | hundred | ten | Thousand es mil.
What number comes after «one hundred and ninety-nine»? | two hundred | one hundred and ten | one hundred and ninety | two hundred and one | Es 199 y 1 más.`),
  },
  conversar4: {
    idea: 'Si no entiendes algo, no te calles: hay frases para pedir que repitan, preguntar una palabra o ganar tiempo.',
    ej: { p: 'No has oído bien', pasos: ['Empieza con Sorry.', 'Pide que lo repitan: can you repeat that?'], r: 'Sorry, can you repeat that, please?', es: 'Perdona, ¿puedes repetirlo, por favor?' },
    medio: { p: '______ do you say «perro» in English?', pasos: ['Quieres saber cómo se dice.', 'Cómo es…'], ok: 'How', no: ['Who', 'Where', 'When'], oir: 'How do you say this in English?' },
    pista: '¿Pides ayuda, permiso o que repitan? Mira si la respuesta es amable y tiene que ver.', quita: true,
    reto: fichas(`
Your friend speaks very fast. You say: | Can you speak more slowly, please? | Can you speak more? | You are fast food. | Be quiet! | Slowly es despacio.
Two people speak at the same time. You say: | After you. | Before me never. | I'm first and last. | Good night. | After you: tú primero.
You want to change the topic. You say: | By the way… | Bye, by the bus. | On the way home. | No way out. | By the way: por cierto.`),
  },
  salud4: {
    idea: 'What\'s the matter? pregunta qué te pasa. I\'ve got a headache es «me duele la cabeza», y My leg hurts, «me duele la pierna».',
    ej: { p: 'Me duele la barriga', pasos: ['Barriga es stomach.', 'Dolor es ache.'], r: 'I\'ve got a stomach ache.', es: 'Me duele la barriga.' },
    medio: { p: 'My ears ______.', pasos: ['Ears son dos orejas.', 'Con varias cosas, el verbo va sin -s:…'], ok: 'hurt', no: ['hurts', 'hurting', 'is hurt'], oir: 'My ears hurt.' },
    pista: 'Busca la parte del cuerpo en la frase. ¿Es una o son dos?', quita: true,
    reto: fichas(`
I can't hear very well. My ______ hurt. | ears | knees | teeth | eyes | Hear es oír.
You've got a cold. You need a lot of ______. | tissues | ice creams | crayons | tickets | Tissues son pañuelos de papel.
Leo eats fruit, sleeps nine hours and plays sport. He has a ______ life. | healthy | lazy | ill | noisy | Healthy es sana.`),
  },
  normas4: {
    idea: 'Para mandar o pedir, el verbo va solo: Sit down. Para prohibir, delante va Don\'t: Don\'t run.',
    ej: { p: 'No abras la ventana', pasos: ['Abrir es open.', 'Para prohibir, Don\'t delante.'], r: 'Don\'t open the window.', es: 'No abras la ventana.' },
    medio: { p: '______ your book, please. (abre)', pasos: ['Se pide algo: el verbo va solo.', 'Abrir es…'], ok: 'Open', no: ['Opens', 'Opening', 'Don\'t open'], oir: 'Open your book, please.' },
    pista: 'Busca el verbo del cartel: touch, eat, run, walk… ¿Manda o prohíbe?', quita: true,
    reto: fichas(`
«Mind the step!» What do you look at? | The floor | The sky | Your watch | The clock | Step es escalón.
«Children must be with an adult.» Can you go in alone? | No, I can't. | Yes, I can. | Yes, I must. | Only at night. | Alone es solo.
«Out of order» on a machine means… | no funciona | está ordenado | es gratis | es nuevo | Aunque lleva order, quiere decir que está averiado.`),
  },
  natur4: {
    idea: 'Para describir un lugar de la naturaleza, di qué es y qué hay: There is a lake with ducks.',
    ej: { p: 'Un bosque con pájaros', pasos: ['Bosque es forest.', 'Pájaros son birds.'], r: 'There are birds in the forest.', es: 'Hay pájaros en el bosque.' },
    medio: { p: 'Camels live in the ______.', pasos: ['Camels son camellos.', 'Viven donde hay arena:…'], ok: 'desert', no: ['sea', 'forest', 'river'], oir: 'Camels live in the desert.' },
    pista: 'Busca una palabra que conozcas: trees, snow, sand, water…', quita: true,
    reto: fichas(`
It starts in the mountains and goes to the sea. It's a ______. | river | road | tree | lake | Starts es empieza.
Lions live in the ______. | savannah | North Pole | sea | forest in Spain | La sabana está en África.
It's hot, there is no school and we go to the beach. It's ______. | summer | winter | autumn | spring | Hot es calor.`),
  },
  libre4: {
    idea: 'Después de like, love y enjoy, el verbo lleva -ing: I love skating. I\'m good at… es «se me da bien».',
    ej: { p: 'Se me da bien nadar', pasos: ['Se me da bien: I\'m good at.', 'Nadar, con -ing: swimming.'], r: 'I\'m good at swimming.', es: 'Se me da bien nadar.' },
    medio: { p: 'I love ______ books.', pasos: ['Leer es read.', 'Después de love lleva -ing:…'], ok: 'reading', no: ['read', 'reads', 'readed'], oir: 'I love reading books.' },
    pista: 'Mira la palabra de delante: like, love, good at… ¿Qué forma pide?', quita: true,
    reto: fichas(`
I like music, but I can't play an instrument. I like ______ to music. | listening | listen | playing | hearing in | Se escucha: listen to music.
You need a board, 32 pieces and two players. It's ______. | chess | tennis | football | skating | Board es tablero.
Eva is good at maths and Leo is good at art. Who can help you with a drawing? | Leo | Eva | Nobody | Both | Drawing es dibujo.`),
  },
  cuanto4: {
    idea: 'How many es para lo que se cuenta: eggs, apples. How much, para lo que no: milk, bread, money.',
    ej: { p: '¿Cuántas manzanas?', pasos: ['Las manzanas se cuentan: one, two…', 'Se usa how many.'], r: 'How many apples do you want?', es: '¿Cuántas manzanas quieres?' },
    medio: { p: 'How ______ water do you drink?', pasos: ['El agua no se cuenta de una en una.', 'Se usa…'], ok: 'much', no: ['many', 'old', 'often'], oir: 'How much water do you drink?' },
    pista: '¿Puedes decir «one, two, three» con esa palabra?', quita: true,
    reto: fichas(`
We need six eggs and we have four. How many more do we need? | Two | Ten | Four | Six | 6 − 4 = 2.
A bottle of ______. | water | bread | eggs | cheese | Bottle es botella.
A sandwich is three pounds and juice is one pound. How much are two sandwiches and one juice? | Seven pounds | Four pounds | Five pounds | Six pounds | 3 + 3 + 1 = 7.`),
  },
  cartas4: {
    idea: 'Antes de leer, mira qué clase de texto es: un correo, un aviso, un cartel. Eso ya te dice mucho.',
    ej: { p: '«Dear Tom, thank you for the present.»', pasos: ['Dear Tom es el saludo de una carta.', 'Thank you: da las gracias. Present es regalo.'], r: 'Thank you for the present.', es: 'Gracias por el regalo.' },
    medio: { p: '«Party on Sunday at five.» When is the party?', pasos: ['When pregunta cuándo.', 'Busca el día:…'], ok: 'On Sunday', no: ['On Saturday', 'At nine', 'In May'], oir: 'The party is on Sunday at five.' },
    pista: 'Busca en el texto las palabras de la pregunta. No hace falta entenderlo todo.', quita: true,
    reto: fichas(`
«Write back soon!» What does your friend want? | An answer | A present | A photo of a pen | Nothing | Write back es contestar.
«P.S. Bring your swimsuit!» What are you going to do? | Swim | Sleep | Read | Ski | Swimsuit es bañador.
An email from your friend finishes with… | Love, Anna | Dear Anna | To: Anna | Hello, Anna | Es la despedida y quién lo escribe.`),
  },
  lugares4: {
    idea: 'What\'s your town like? pregunta cómo es tu pueblo. No confundas like, «cómo es», con I like, «me gusta».',
    ej: { p: 'Mi pueblo es pequeño y bonito', pasos: ['Pueblo es town.', 'Pequeño, small; bonito, beautiful.'], r: 'My town is small and beautiful.', es: 'Mi pueblo es pequeño y bonito.' },
    medio: { p: 'You can borrow books from the ______.', pasos: ['Borrow es tomar prestado.', 'Los libros se prestan en…'], ok: 'library', no: ['bakery', 'bank', 'station'], oir: 'You can borrow books from the library.' },
    pista: '¿Qué se hace en cada sitio? Busca la palabra clave: bread, letter, match…', quita: true,
    reto: fichas(`
Turn left, then left again. Now turn left one more time. How many times did you turn? | Three | Two | One | Four | Left, left again y one more time.
The museum closes at six. It's half past six. The museum is ______. | closed | open | new | near | Half past six es más tarde.
My flat is on the first floor and Ana's is on the fourth. Who lives higher? | Ana | I do | We live on the same floor | Nobody | Higher es más alto.`),
  },
  sonidosI4: {
    idea: 'En inglés, las mismas letras pueden sonar distinto, y letras distintas, igual. Fíate del oído, no de los ojos.',
    ej: { p: '¿Riman «bread» y «red»?', pasos: ['Se escriben distinto.', 'Di las dos: acaban igual.'], r: 'bread, red', es: 'pan, rojo' },
    medio: { p: 'Which word sounds the same as «son»?', pasos: ['Son es hijo.', 'Suena igual que el sol:…'], ok: 'sun', no: ['soon', 'song', 'sing'], oir: 'son, sun' },
    pista: 'Di las palabras en voz alta y escucha el final o la letra que se pregunta.', quita: true,
    reto: fichas(`
Which word sounds the same as «eye»? | I | he | eight | ice | Se escriben muy distinto.
Which word sounds the same as «right»? | write | ride | rice | ring | La w y la gh no suenan.
Which word doesn't rhyme with «bone»? | gone | phone | stone | alone | Gone lleva una o corta.`),
  },
  culturaI4: {
    idea: 'Aprender inglés es también conocer cómo viven otras personas: sus fiestas, su comida y sus costumbres.',
    ej: { p: 'Merry Christmas en el Reino Unido', pasos: ['El 25 de diciembre se abren los regalos.', 'Los niños cuelgan calcetines: stockings.'], r: 'Children open their presents on Christmas Day.', es: 'Los niños abren los regalos el día de Navidad.' },
    medio: { p: 'Halloween is in ______.', pasos: ['Es la noche del 31.', 'El mes es…'], ok: 'October', no: ['May', 'January', 'July'], oir: 'Halloween is in October.' },
    pista: 'Piensa en películas y cuentos de esos países. Descarta lo que es de aquí.', quita: true,
    reto: fichas(`
It's three o'clock in Spain. In London it's ______ o'clock. | two | four | three | nine | En Inglaterra es una hora menos.
«Fish and chips» is a popular ______ in the UK. | meal | game | song | city | Meal es comida.
In which country is Christmas in summer? | Australia | Ireland | Canada | Scotland | Está en el hemisferio sur.`),
  },
  adivina4: {
    idea: 'En una adivinanza, busca la palabra que tiene dos significados: hands son manos y también manecillas.',
    ej: { p: 'I have teeth but I can\'t eat.', pasos: ['Teeth son dientes.', 'No come: es una cosa con dientes, para el pelo.'], r: 'It\'s a comb.', es: 'Es un peine.' },
    medio: { p: 'I\'m white and cold. I fall from the sky.', pasos: ['White, blanco; cold, frío.', 'Cae del cielo:…'], ok: 'Snow', no: ['Milk', 'A cloud', 'Paper'], oir: 'Snow is white and cold.' },
    pista: 'Lee pista a pista y tacha las respuestas que no cumplen alguna.', quita: true,
    reto: fichas(`
What has a face and two hands but no legs? | A clock | A boy | A doll | A cat | Es otra vez el reloj: clock face es la esfera.
What letter is a drink? | T | B | C | S | Suena igual que tea.
What goes up but never comes down? | Your age | A plane | A ball | The rain | Age es edad.`),
  },
  // Temas añadidos a 3.º en la v3.38
  escuelaI3: {
    idea: 'Las asignaturas son subjects. En inglés se escriben con mayúscula: Maths, Science, Art, Music, P.E.',
    ej: { p: 'My favourite subject is…', pasos: ['Favourite es favorito.', 'Si te gusta dibujar: Art.'], r: 'My favourite subject is Art.', es: 'Mi asignatura favorita es Plástica.' },
    medio: { p: 'We play music in the ______ room.', pasos: ['Hay un aula para cada cosa.', 'Para tocar instrumentos, el aula de…'], ok: 'music', no: ['Maths', 'dining', 'bed'], oir: 'We play music in the music room.' },
    pista: 'Fíjate en la acción: sing, run, draw, read… ¿En qué clase se hace?', quita: true,
    reto: fichas(`
You need a ball and trainers. You have ______. | P.E. | Maths | Art | English | Trainers son zapatillas de deporte.
We use a microscope in ______. | Science | Music | P.E. | Art | Se usa para ver cosas muy pequeñas.
On Monday I have Maths and Art, but not Music. Do I have Music on Monday? | No, I don't. | Yes, I do. | Yes, I am. | No, I'm not. | But not Music: ese día no hay Música.`),
  },
  familiaI3: {
    idea: 'His quiere decir «de él» y her, «de ella». Mira de quién es la cosa, no qué cosa es.',
    ej: { p: 'Tom tiene una bici', pasos: ['Tom es un chico: he.', 'De él se dice his.'], r: 'This is his bike.', es: 'Esta es su bici (de él).' },
    medio: { p: 'Eva has got a dog. ______ dog is big.', pasos: ['Eva es una chica: she.', 'De ella se dice…'], ok: 'Her', no: ['His', 'He', 'She'], oir: 'Her dog is big.' },
    pista: '¿Es de él o de ella? Para el pelo y la altura, busca lo contrario: long y short, old y young.', quita: true,
    reto: fichas(`
My aunt's son is my ______. | cousin | uncle | brother | father | El hijo de mi tía es mi primo.
Tom and Eva have got a cat. It's ______ cat. | their | his | her | my | De ellos se dice their.
Ben is taller than Ana. Who is short? | Ana | Ben | Both | Nobody | Si Ben es más alto, Ana es más baja.`),
  },
  casaI3: {
    idea: 'In es dentro de, on es encima de, under es debajo de y behind, detrás de.',
    ej: { p: '¿Dónde está el gato? Encima de la cama', pasos: ['Encima de es on.', 'Cama es bed.'], r: 'The cat is on the bed.', es: 'El gato está encima de la cama.' },
    medio: { p: 'The toys are ______ the box. (dentro de)', pasos: ['Toys son juguetes.', 'Dentro de se dice…'], ok: 'in', no: ['on', 'under', 'behind'], oir: 'The toys are in the box.' },
    pista: 'Piensa qué haces en cada habitación: sleep, cook, wash, watch TV.', quita: true,
    reto: fichas(`
You wash your hands here. It isn't the kitchen. It's the ______. | bathroom | bedroom | garage | living room | Wash es lavar.
The car is in the ______. | garage | wardrobe | fridge | sink | Car es coche.
The book is under the chair. The chair is ______ the book. | over | in | behind | under | Si el libro está debajo, la silla está encima.`),
  },
  comidaI3: {
    idea: 'I\'d like… es una forma amable de pedir. Al ofrecer algo se dice Would you like…?',
    ej: { p: 'Pides sopa', pasos: ['Empieza con I\'d like.', 'Sopa es soup, y al final, please.'], r: 'I\'d like some soup, please.', es: 'Quiero sopa, por favor.' },
    medio: { p: 'Would you like an apple? — Yes, ______.', pasos: ['Quieres la manzana.', 'Se acepta con…'], ok: 'please', no: ['sorry', 'goodbye', 'no'], oir: 'Yes, please.' },
    pista: '¿Aceptas, dices que no o pides? Breakfast, lunch y dinner van en el orden del día.', quita: true,
    reto: fichas(`
It's one o'clock. It's time for ______. | lunch | breakfast | bed | school bus | Lunch es la comida del mediodía.
You have eaten a lot. You say: | No, thank you. I'm full. | Yes, more please, I'm hungry. | Good morning. | How much is it? | Full es lleno.
Which one is NOT a drink? | bread | milk | juice | water | Bread es pan.`),
  },
  canI3: {
    idea: 'Can es saber o poder hacer algo. Can\'t, no poder. Detrás va el verbo sin cambiar.',
    ej: { p: 'Un pato y el agua', pasos: ['Un pato sabe nadar.', 'He, she, it: can no lleva -s.'], r: 'A duck can swim.', es: 'Un pato sabe nadar.' },
    medio: { p: 'Can a fish walk? — No, it ______.', pasos: ['Walk es andar.', 'Un pez no puede:…'], ok: 'can\'t', no: ['can', 'isn\'t', 'doesn\'t'], oir: 'No, it can\'t.' },
    pista: 'Imagina el animal o el deporte. ¿Puede hacerlo? ¿Se juega (play) o se monta (ride)?', quita: true,
    reto: fichas(`
I can swim and run, but I can't dance. What can't I do? | Dance | Swim | Run | Walk | But I can't dance: bailar no.
You wear a helmet and ______ a bike. | ride | play | read | cook | Helmet es casco.
It can fly, but it isn't a bird. It's a ______. | bat | dog | penguin | fish | Bat es murciélago.`),
  },
  sonidosI3: {
    idea: 'En inglés no se lee como se escribe. Para rimar, escucha cómo acaba la palabra.',
    ej: { p: '¿Qué rima con cat?', pasos: ['Di: cat.', 'Busca otra que acabe igual: hat.'], r: 'cat, hat', es: 'gato, sombrero' },
    medio: { p: 'Which word rhymes with «red»?', pasos: ['Red acaba en -ed.', 'Suena igual al final…'], ok: 'bed', no: ['bad', 'road', 'ride'], oir: 'red, bed' },
    pista: 'Di las palabras en voz alta. No te fíes de las letras.', quita: true,
    reto: fichas(`
Which word rhymes with «blue»? | shoe | blow | bed | book | Se escriben distinto y suenan igual al final.
Which word rhymes with «eight»? | late | light | eat | feet | La «gh» no suena.
Which word has got a silent letter? | lamb | lamp | land | last | La b de lamb no suena.`),
  },
  oficiosI3: {
    idea: 'What does she do? pregunta en qué trabaja. Se contesta con a o an: She\'s a doctor.',
    ej: { p: 'Mi padre trabaja en un restaurante', pasos: ['Restaurante, comida: cook.', 'He\'s a…'], r: 'He\'s a cook.', es: 'Es cocinero.' },
    medio: { p: 'She teaches children. She\'s a ______.', pasos: ['Teach es enseñar.', 'De teach sale…'], ok: 'teacher', no: ['farmer', 'nurse', 'pilot'], oir: 'She\'s a teacher.' },
    pista: 'Busca la palabra que conozcas en la frase: bread, fire, animals, planes…', quita: true,
    reto: fichas(`
He works at night and looks at the stars. He's an ______. | astronomer | actor | artist | uncle | Stars son estrellas.
She works on a ship. She's a ______. | sailor | baker | dentist | farmer | Ship es barco.
Your tooth hurts. You see a ______. | dentist | vet | pilot | singer | Tooth es diente.`),
  },
  ciudadI3: {
    idea: 'Para indicar un camino: Go straight on, turn left, turn right.',
    ej: { p: '¿Dónde está el parque? A la derecha', pasos: ['Girar es turn.', 'Derecha es right.'], r: 'Turn right.', es: 'Gira a la derecha.' },
    medio: { p: 'Go straight on and turn ______. (izquierda)', pasos: ['Straight on es todo recto.', 'Izquierda es…'], ok: 'left', no: ['right', 'back', 'up'], oir: 'Go straight on and turn left.' },
    pista: '¿Qué compras o qué haces allí? Left es izquierda y right, derecha.', quita: true,
    reto: fichas(`
You buy bread at the ______ and medicine at the chemist's. | bakery | bank | museum | station | Baker es panadero y bakery, panadería.
The bank is between the cinema and the park. What is next to the bank? | The cinema | The airport | The school | The beach | Está entre los dos: al lado tiene el cine y el parque.
You turn right, then right, then right, then right. Where are you? | Where I started | At the airport | Far away | On the left | Cuatro giros iguales te devuelven al principio.`),
  },
  tiendaI3: {
    idea: 'How much is it? se usa para una cosa y How much are they?, para varias.',
    ej: { p: 'Preguntas el precio de una gorra', pasos: ['Es una cosa: is it.', 'How much es cuánto.'], r: 'How much is this cap?', es: '¿Cuánto cuesta esta gorra?' },
    medio: { p: 'How much ______ these socks?', pasos: ['Socks son varios.', 'Con varios se usa…'], ok: 'are', no: ['is', 'am', 'do'], oir: 'How much are these socks?' },
    pista: '¿Es una cosa o varias? ¿Hace frío o calor? ¿En qué parte del cuerpo se pone?', quita: true,
    reto: fichas(`
A cap is £4 and a scarf is £6. How much are they together? | Ten pounds | Six pounds | Two pounds | Four pounds | 4 y 6 son 10.
You pay with £10. The book is £7. Your change is ______. | three pounds | seven pounds | ten pounds | two pounds | De 7 a 10 van 3.
It's raining. I'm wearing ______. | a raincoat | sandals | a swimsuit | sunglasses | Rain es lluvia y coat, abrigo.`),
  },
  viajeI3: {
    idea: 'Para decir cómo vas: by bus, by car, by train. Andando es on foot.',
    ej: { p: 'Voy al cole en tren', pasos: ['Go to school.', 'En tren es by train.'], r: 'I go to school by train.', es: 'Voy al colegio en tren.' },
    medio: { p: 'We go to the island ______ ship.', pasos: ['Island es isla.', 'Con los transportes se usa…'], ok: 'by', no: ['on', 'in', 'at'], oir: 'We go to the island by ship.' },
    pista: '¿Va por tierra, por agua o por aire? Piensa qué llevas a ese sitio.', quita: true,
    reto: fichas(`
It has got wings and it flies, but it isn't a bird. It's a ______. | plane | train | ship | bus | Wings son alas.
Which is the slowest? | a bike | a plane | a train | a racing car | Slowest: el más lento.
There is a lot of sand and no water. It's a ______. | desert | river | forest | lake | Sand es arena.`),
  },
  animalesI3: {
    idea: 'It\'s got… dice lo que tiene un animal: It\'s got wings. It can… dice lo que sabe hacer.',
    ej: { p: 'Describe un pez', pasos: ['Tiene aletas: fins.', 'Sabe nadar: swim.'], r: 'It\'s got fins and it can swim.', es: 'Tiene aletas y sabe nadar.' },
    medio: { p: 'It\'s black and white and it gives milk. It\'s a ______.', pasos: ['Milk es leche.', 'Da leche la…'], ok: 'cow', no: ['zebra', 'penguin', 'panda'], oir: 'It\'s a cow.' },
    pista: 'Junta las pistas: el color, las patas (legs), si vuela (fly) o si nada (swim).', quita: true,
    reto: fichas(`
It's a bird, it can swim, but it can't fly. It's a ______. | penguin | parrot | eagle | bat | El pingüino es un ave que no vuela.
It's got eight arms and it lives in the sea. It's an ______. | octopus | elephant | eagle | ant | Octopus es pulpo.
An elephant is big. A whale is ______. | bigger | smaller | shorter | lighter | La ballena es más grande.`),
  },
  fechasI3: {
    idea: '1st es first, 2nd es second, 3rd es third. Después, casi siempre se añade -th: fourth, sixth.',
    ej: { p: '¿Qué día es 4th July?', pasos: ['4th es fourth: el cuarto.', 'July es julio.'], r: 'The fourth of July.', es: 'El 4 de julio.' },
    medio: { p: 'After «sixth» comes ______.', pasos: ['Sixth es sexto.', 'Después del seis va el siete:…'], ok: 'seventh', no: ['fifth', 'seven', 'second'], oir: 'sixth, seventh' },
    pista: 'Cuenta los meses o los puestos desde el principio.', quita: true,
    reto: fichas(`
What's the last month of the year? | December | January | November | June | Last es último.
Three runners: Ana, Ben and Leo. Leo is last. He is ______. | third | first | second | fourth | Son tres: el último es el tercero.
Spring comes after ______. | winter | summer | autumn | July | Después del invierno va la primavera.`),
  },
  culturaI3: {
    idea: 'El inglés se habla en muchos países: Reino Unido, Irlanda, Estados Unidos, Canadá, Australia…',
    ej: { p: '¿Qué es the UK?', pasos: ['Son las letras de United Kingdom.', 'Allí están Inglaterra, Escocia, Gales e Irlanda del Norte.'], r: 'The United Kingdom', es: 'El Reino Unido' },
    medio: { p: 'The capital of the UK is ______.', pasos: ['Allí está el Big Ben.', 'La ciudad es…'], ok: 'London', no: ['Dublin', 'Paris', 'Rome'], oir: 'London is the capital of the UK.' },
    pista: 'Piensa en lo que has visto en cuentos, películas o fotos de ese país.', quita: true,
    reto: fichas(`
A man in a kilt is playing the bagpipes. He is from ______. | Scotland | Spain | Australia | Italy | La gaita y la falda de cuadros son típicas de Escocia.
On 4th July there is a big party in ______. | the USA | the UK | Ireland | Spain | Es el Día de la Independencia de Estados Unidos.
It's Christmas Day in Australia. What's the weather like? | Hot | Snowy | Freezing | Cold and dark | Allí en diciembre es verano.`),
  },
  // Temas añadidos a 1.º en la v3.36
  colores1: {
    idea: 'What colour is it? pregunta de qué color es. Se contesta It\'s red, It\'s blue…',
    ej: { p: 'What colour is an orange?', pasos: ['Una naranja es de color naranja.', 'En inglés la fruta y el color se llaman igual.'], r: "It's orange.", es: 'Es naranja.' },
    medio: { p: "What colour is milk? It's ______.", pasos: ['Milk es leche.', 'La leche es blanca. Blanco es…'], ok: 'white', no: ['black', 'red', 'green'], oir: "Milk is white." },
    pista: [[/colour/, 'Imagina la cosa. ¿De qué color es?'], ['', 'Dibújala con el dedo. ¿Es redonda o tiene lados?']],
    reto: fichas(`
Yellow and blue make ______. | green | red | white | black | Amarillo y azul dan verde.
Red and yellow make ______. | orange | green | blue | black | Rojo y amarillo dan naranja.
Which one is blue and big? | the sea | a tomato | a banana | the sun | Sea es el mar.`),
  },
  cuerpo1: {
    idea: 'Di las partes del cuerpo mientras las tocas: head, eyes, ears, nose, mouth, hands, feet.',
    ej: { p: 'I see with my…', pasos: ['See es ver.', 'Vemos con los ojos.'], r: 'I see with my eyes.', es: 'Veo con mis ojos.' },
    medio: { p: 'I clap my ______.', pasos: ['Clap es dar palmadas.', 'Se hace con las manos, que son…'], ok: 'hands', no: ['ears', 'eyes', 'feet'], oir: 'I clap my hands.' },
    pista: [[/see/, 'See es ver.'], [/hear/, 'Hear es oír.'], [/smell/, 'Smell es oler.'], [/eat/, 'Eat es comer.'], [/walk/, 'Walk es andar.'], ['', 'Toca tu cuerpo y cuenta cuántos tienes.']],
    reto: fichas(`
An elephant has got a long ______. | nose | ear | foot | eye | Su trompa es una nariz muy larga.
A rabbit has got long ______. | ears | noses | hands | mouths | Los conejos tienen orejas largas.
You put your hat on your ______. | head | foot | hand | nose | Hat es sombrero.`),
  },
  familia1: {
    idea: 'This is my… sirve para presentar a alguien: This is my mother, This is my brother.',
    ej: { p: 'Presentas a tu abuelo', pasos: ['Empieza con This is my.', 'Abuelo es grandfather.'], r: 'This is my grandfather.', es: 'Este es mi abuelo.' },
    medio: { p: 'This is my ______. (mi papá)', pasos: ['Papá se puede decir de dos formas: father o…', 'La corta es…'], ok: 'dad', no: ['mum', 'sister', 'cat'], oir: 'This is my dad.' },
    pista: [[/Who/, 'Who quiere decir «quién». Busca una persona.'], [/^(She|He)/, 'She es ella y he, él.'], ['', 'Fíjate en la pista en español. Mum y mother empiezan igual. Dad y father son la misma persona.']],
    reto: fichas(`
My mother's mother is my ______. | grandmother | sister | father | brother | La madre de mi madre es mi abuela.
I've got one brother and one sister. How many children are we? | Three | Two | One | Four | Tú también cuentas: tres.
A small child who can't walk is a ______. | baby | teacher | father | woman | Baby es bebé.`),
  },
  permiso1: {
    idea: 'Can I…? sirve para pedir permiso. Y se acaba con please, que es «por favor».',
    ej: { p: '«Can I play?»', pasos: ['«Can I» es ¿puedo?', '«Play» es jugar.'], r: 'Can I play?', es: '¿Puedo jugar?' },
    medio: { p: '¿Qué significa «Can I have some water, please?»?', pasos: ['«Water» es agua.', '«Please» es por favor.'], ok: '¿Me das agua, por favor?', no: ['Aquí tienes agua.', 'No me gusta el agua.', 'Hasta mañana.'], oir: 'Can I have some water, please?' },
    pista: 'Busca una palabra que conozcas: play, pencil, help, hands…', quita: true,
    reto: fichas(`
You want to play. What do you say? | Can I play, please? | Goodbye! | It's red. | I'm six. | Pides permiso con «Can I…?».
Your friend says: «Can I have a pencil?» You say: | Here you are. | Good night. | I'm fine. | It's a cat. | Le das el lápiz: «aquí tienes».
You break a toy. What do you say? | I'm sorry. | Happy birthday! | Let's play! | Thank you. | Pides perdón.`),
  },
  cuantos1: {
    idea: 'How many…? pregunta cuántos hay. Se contesta con un número.',
    ej: { p: 'How many legs has a cat got?', pasos: ['Legs son patas.', 'Un gato tiene 4.'], r: 'Four legs.', es: 'Cuatro patas.' },
    medio: { p: 'How many noses have you got?', pasos: ['Nose es nariz.', 'Tienes una: en inglés…'], ok: 'One', no: ['Two', 'Three', 'Ten'], oir: 'I have got one nose.' },
    pista: [[/How many/, 'Imagínalo y cuenta con los dedos en inglés: one, two, three…'], [/One cat/, 'Hay más de uno. ¿Qué letra falta?'], ['', 'Cuenta con los dedos en inglés.']],
    reto: fichas(`
Two cats. How many ears? | Four | Two | Six | One | Cada gato tiene dos orejas.
Three birds. How many legs? | Six | Three | Two | Four | Cada pájaro tiene dos patas.
Five and five is ______. | ten | five | nine | seven | Cinco y cinco son diez.`),
  },
  dias1: {
    idea: 'Los días acaban en -day: Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday.',
    ej: { p: 'After Monday comes…', pasos: ['Monday es lunes.', 'Después va el martes.'], r: 'After Monday comes Tuesday.', es: 'Después del lunes va el martes.' },
    medio: { p: "Take your hat and your coat. It's ______.", pasos: ['Coat es abrigo.', 'Te abrigas porque hace frío: it\'s…'], ok: 'cold', no: ['hot', 'sunny', 'Monday'], oir: "It's cold." },
    pista: [[/day/, 'Di los días en orden, como una canción.'], [/sleep/, 'Piensa cuándo te acuestas.'], ['', 'Imagina que estás allí. ¿Hace frío, calor, sol o llueve?']],
    reto: fichas(`
Today is Friday. Tomorrow is ______. | Saturday | Thursday | Monday | Friday | Tomorrow es mañana.
Which day has no school? | Sunday | Monday | Tuesday | Friday | El domingo no hay cole.
It's snowy. What do you wear? | A coat | A swimsuit | Sandals | Sunglasses only | Con nieve te pones un abrigo.`),
  },
  fiestasI1: {
    idea: 'Happy quiere decir feliz: Happy birthday! En Navidad se dice Merry Christmas!',
    ej: { p: 'Es el primer día del año', pasos: ['Año nuevo es New Year.', 'Delante va Happy.'], r: 'Happy New Year!', es: '¡Feliz año nuevo!' },
    medio: { p: '______ birthday, Leo!', pasos: ['Birthday es cumpleaños.', 'Feliz se dice…'], ok: 'Happy', no: ['Sorry', 'Good', 'Night'], oir: 'Happy birthday, Leo!' },
    pista: 'Piensa en esa fiesta. ¿Qué ves y qué se dice?',
    reto: fichas(`
You blow out candles on your ______. | birthday | bed | school | rain | Candles son velas.
A Christmas ______ has got lights and a star. | tree | egg | car | hat | Tree es árbol.
You get a present. What do you say? | Thank you! | Goodbye! | Sorry! | Good night! | Se dan las gracias.`),
  },
  numeros20: {
    idea: 'Del 13 al 19 los números acaban en -teen: fourteen, sixteen, nineteen. El 20 es twenty.',
    ej: { p: '¿Cómo se dice 16?', pasos: ['6 es six.', 'Se añade -teen.'], r: 'sixteen', es: 'Es el 16.' },
    medio: { p: '¿Qué número es «fourteen»?', pasos: ['Four es 4.', 'Con -teen es diez más: el…'], ok: '14', no: ['4', '40', '15'], oir: 'fourteen' },
    pista: 'Busca un número pequeño al principio: six, seven, eight…',
    facil: numeros(1, 12),
    reto: () => { const a = rnd(11, 18); return num(`${enIngles(a)} + one = ?`, a + 1, [a, a + 2, a - 1], `${a} + 1 = ${a + 1}.`, { pista: 'Escribe primero el número con cifras.', decir: `${enIngles(a)} plus one`, ...EN }); },
  },
  // Temas añadidos a 2.º en la v3.35
  clase2: {
    idea: 'En clase se repiten las mismas órdenes. Busca la acción: listen es escuchar, look es mirar, write es escribir.',
    ej: { p: '«Open your book, please.»', pasos: ['«Open» es abrir y «book» es libro.', '«Please» es por favor.'], r: 'Open your book, please.', es: 'Abre tu libro, por favor.' },
    medio: { p: '¿Qué significa «Look at me»?', pasos: ['«Look» es mirar.', '«Me» quiere decir «a mí».'], ok: 'Mírame.', no: ['Escúchame.', 'Siéntate.', 'Ven aquí.'], oir: 'Look at me.' },
    pista: 'Busca la palabra de la acción. ¿Qué te piden que hagas?', quita: true,
    reto: fichas(`
You don't understand your teacher. What do you say? | Can you repeat, please? | Goodbye! | Line up. | It's a star. | Pides que lo repita.
The teacher says: «Put your hand up.» What do you do? | I raise my hand | I close the door | I sit down | I open my book | Hand es mano y up, arriba.
The class is very noisy. What does the teacher say? | Be quiet, please. | Colour the star. | Write your name. | Come here. | Quiet quiere decir «en silencio».`),
  },
  gustos2: {
    idea: 'Do you like…? pregunta si algo te gusta. Se contesta Yes, I do o No, I don\'t.',
    ej: { p: '— Do you like bananas?', pasos: ['Pregunta si te gustan los plátanos.', 'Si te gustan: Yes, I do.'], r: 'Yes, I do. I like bananas.', es: 'Sí. Me gustan los plátanos.' },
    medio: { p: '— Do you like milk? — No, I ______.', pasos: ['Dice que no: No.', 'Con do, el no se dice…'], ok: "don't", no: ['do', 'am', 'like'], oir: "Do you like milk? No, I don't." },
    pista: [[/Do you like/, 'Mira si dice Yes o No.'], [/you like milk/, '¿Con qué palabra empiezan estas preguntas?'], [/favourite/, 'Favourite es favorito. Mira si habla de un color o de una comida.'], [/Yuck/, '«Yuck!» es lo que dices cuando algo te da asco.'], [/thirsty/, 'Thirsty es tener sed.'], [/hungry/, 'Hungry es tener hambre.'], ['', 'Piensa cuál se come como fruta y cuál se bebe.']],
    reto: fichas(`
Leo likes apples and bananas. What does Leo like? | Fruit | Fish | Meat | Milk | Apples y bananas son frutas.
I don't like milk. I like water and juice. What don't I like? | Milk | Water | Juice | Fruit | I don't like quiere decir «no me gusta».
— Can I have some bread, please? — ______ | Here you are. | I'm seven. | It's blue. | Good night. | Here you are es «aquí tienes».`),
  },
  sonidos2: {
    idea: 'Dos palabras riman si acaban sonando igual, aunque se escriban distinto. Dilas en voz alta.',
    ej: { p: 'Which word rhymes with «cake»? Snake, dog, milk', pasos: ['Di el final de cake.', 'Snake acaba igual.'], r: 'cake, snake', es: 'Tarta y serpiente riman en inglés.' },
    medio: { p: 'Which word rhymes with «moon»?', pasos: ['Moon tiene un sonido largo, como una u.', 'Busca otra que acabe igual.'], ok: 'spoon', no: ['sun', 'man', 'star'], oir: 'moon, spoon' },
    pista: q => /starts/.test(q.prompt) ? 'Starts es «empieza». Alarga el primer sonido de cada palabra.' : 'Rhymes es «rima». Di solo el final de cada palabra.',
    reto: banco(`
Which word does NOT rhyme with «cat»? | cake | hat | bat | rat | Cake acaba de otra manera.
Which word rhymes with «blue»? | two | red | bus | blow | Se escriben distinto, pero suenan igual al final.
Which word rhymes with «bear»? | chair | ear | beach | red | Bear y chair acaban igual al decirlas.`),
  },
  describe2: {
    idea: 'En inglés, cómo es va delante de la cosa: a red ball, a big dog. Y nunca lleva -s: blue eyes.',
    ej: { p: 'un gato pequeño', pasos: ['Pequeño es small y gato, cat.', 'Primero small y después cat.'], r: "It's a small cat.", es: 'Es un gato pequeño.' },
    medio: { p: "It's a ______. (una casa verde)", pasos: ['Verde es green y casa, house.', 'El color va delante.'], ok: 'green house', no: ['house green', 'green houses', 'house'], oir: "It's a green house." },
    pista: [[/\(/, 'Recuerda: primero cómo es, después qué es.'], [/An elephant|A mouse/, 'Imagina el animal a tu lado. ¿Es grande o pequeño?'], [/two/, 'Hay varios. ¿Qué letra se añade?'], ['', 'Busca una palabra que conozcas en la pista del animal: legs son patas y wings, alas.']],
    reto: fichas(`
Choose the correct one: (dos coches rojos) | two red cars | two reds cars | two cars red | two red car | La -s va solo en cars.
It's big and grey. It's got a long nose. What is it? | An elephant | A mouse | A duck | A snake | Grey es gris y nose, nariz.
It's small and green and it can jump. What is it? | A frog | A horse | A cow | A fish | Jump es saltar.`),
  },
  tiempo2: {
    idea: 'What\'s the weather like? pregunta qué tiempo hace. Se contesta con It\'s: It\'s sunny, It\'s cold.',
    ej: { p: "What's the weather like? (viento)", pasos: ['Viento es wind.', 'Con -y: windy.'], r: "It's windy.", es: 'Hace viento.' },
    medio: { p: "What's the weather like? It's ______. (nubes)", pasos: ['Nube es cloud.', 'Se añade -y al final.'], ok: 'cloudy', no: ['sunny', 'rainy', 'hot'], oir: "What's the weather like? It's cloudy." },
    pista: [[/winter|summer/, 'Winter es la estación del frío y summer, la de la playa.'], [/umbrella/, 'Umbrella es lo que te tapa cuando te mojas.'], [/snow/, 'Snow es nieve. ¿Qué haces con ella?'], [/morning|moon|sleep|night/, 'Piensa si pasa de día o de noche.'], [/Put on|go to/, 'Cold es frío y hot, calor.'], ['', 'Busca la palabra que se parece: sun, rain.']],
    reto: fichas(`
I'm wearing a coat, a hat and gloves. What's the weather like? | It's cold. | It's hot. | It's sunny. | It's Monday. | Abrigo, gorro y guantes: hace frío.
It's sunny and hot. What do you need? | Sunglasses | An umbrella | Gloves | A coat | Son gafas de sol.
Leaves are brown and fall from the trees. What season is it? | Autumn | Summer | Spring | Night | En otoño caen las hojas.`),
  },
  rutina2: {
    idea: 'Para contar tu día se empieza por I: I get up, I have breakfast, I go to school.',
    ej: { p: '«I have breakfast.»', pasos: ['«Breakfast» es el desayuno.', '«I have» aquí quiere decir «tomo».'], r: 'I have breakfast.', es: 'Desayuno.' },
    medio: { p: '¿Qué significa «I wash my face»?', pasos: ['«Wash» es lavar.', '«Face» es la cara.'], ok: 'Me lavo la cara.', no: ['Me lavo las manos.', 'Me levanto.', 'Voy al colegio.'], oir: 'I wash my face.' },
    pista: 'Busca una palabra que conozcas: school, teeth, hands, bed, friends…', quita: true,
    reto: fichas(`
What do you do first in the morning? | I get up. | I go to bed. | I have dinner. | I do my homework. | Lo primero es levantarse.
What do you do after breakfast? | I brush my teeth. | I get up. | I go to bed. | I have dinner. | Después de desayunar te cepillas los dientes.
What do you do last? | I go to bed. | I have lunch. | I go to school. | I have breakfast. | Last es «lo último».`),
  },
  meses2: {
    idea: 'En inglés los días y los meses se escriben con mayúscula: Monday, January. Apréndelos en orden, como una canción.',
    ej: { p: 'Sunday, Monday, ______.', pasos: ['Sunday es domingo y Monday, lunes.', 'Después del lunes va el martes.'], r: 'Sunday, Monday, Tuesday.', es: 'Domingo, lunes, martes.' },
    medio: { p: 'June, July, ______.', pasos: ['June es junio y July, julio.', 'Después de julio va agosto, que es…'], ok: 'August', no: ['April', 'March', 'Monday'], oir: 'June, July, August.' },
    pista: [[/Christmas/, 'Es el último mes del año.'], [/school/, 'Es el otro día del fin de semana.'], [/ball|sides|clock/, 'Dibújala. ¿Es redonda? ¿Cuántos lados tiene?'], ['', 'Di los días o los meses en orden, desde el principio.']],
    reto: fichas(`
Which month is before March? | February | April | May | January | Before es antes: enero, febrero, marzo.
How many days are there in a week? | Seven | Five | Ten | Twelve | Una semana tiene siete días.
How many months are there in a year? | Twelve | Ten | Seven | Four | Un año tiene doce meses.`),
  },
  notas2: {
    idea: 'Cada fiesta y cada nota tiene sus frases: Happy birthday!, Merry Christmas!, Dear… para empezar una carta.',
    ej: { p: 'Es el cumpleaños de una amiga', pasos: ['Birthday es cumpleaños.', 'Happy es feliz.'], r: 'Happy birthday!', es: '¡Feliz cumpleaños!' },
    medio: { p: '«______ Ana, thank you for the book.» ¿Cómo empieza la carta?', pasos: ['Le escribes a Ana y quieres decir «querida».', 'En una carta en inglés eso es…'], ok: 'Dear', no: ['Bye', 'Love', 'Happy'], oir: 'Dear Ana, thank you for the book.' },
    pista: [[/25th|31st|1st/, 'Mira la fecha. ¿Qué se celebra ese día?'], [/letter/, 'Start es empezar y finish, acabar.'], [/birthday card/, 'Una birthday card se da en un cumpleaños.'], [/running/, 'No running prohíbe algo. ¿Qué acción es?'], [/people speak/, 'Piensa en Londres.'], ['', 'Piensa para qué sirve ese papel.']],
    reto: fichas(`
«Happy birthday, Sara! Love, Tom.» Who writes the card? | Tom | Sara | Love | Happy | Quien escribe pone su nombre al final.
«Party on Friday at 6. Bring a cake!» What do you bring? | A cake | A party | A Friday | A six | Bring es traer.
Which day comes first in the year? | New Year's Day | Christmas Day | Halloween | New Year's Eve | Es el 1 de enero.`),
  },
  numeros50: {
    idea: 'Twenty es 20, thirty es 30, forty es 40 y fifty es 50. Para los demás, une las dos partes: thirty-two.',
    ej: { p: '¿Cómo se dice 43?', pasos: ['40 es forty.', '3 es three. Se unen: forty-three.'], r: 'forty-three', es: 'Es el 43.' },
    medio: { p: '¿Qué número es «twenty-six»?', pasos: ['Twenty es 20.', 'Six es 6. Juntos son…'], ok: '26', no: ['62', '16', '36'], oir: 'twenty-six' },
    pista: 'Escucha primero la decena: twenty, thirty, forty o fifty. Después la unidad.',
    facil: numeros(20, 29),
    reto: () => { const a = rnd(1, 4) * 10 + rnd(1, 4), b = 5; return num(`${enIngles(a)} + five = ?`, a + b, [a + b + 10, a + b - 1, a], `${a} + 5 = ${a + b}.`, { pista: 'Escribe primero el número con cifras.', decir: `${enIngles(a)} plus five`, ...EN }); },
  },
  toBe: {
    idea: 'El verbo «to be» cambia según quién: I am, he/she/it is, you/we/they are.',
    ej: { p: 'My sister ___ happy.', pasos: ['«My sister» es una sola: ella, she.', 'Con «she» se dice «is».'], r: 'My sister is happy.', es: 'Mi hermana está contenta.' },
    medio: { p: 'We ______ in the park.', pasos: ['«We» es nosotros.', 'Con you, we y they se dice…'], ok: 'are', no: ['is', 'am'], oir: 'We are in the park.' },
    pista: QUIEN,
    reto: fichas(`
My mum and I ______ at home. | are | am | is | be | «My mum and I» somos nosotros: we are.
Where ______ your shoes? | are | is | am | be | «Your shoes» son varios: are.
I ______ not tired, but Leo ______ tired. | am, is | is, am | am, are | are, is | I am, he is.`),
  },
  puedoHay: {
    idea: '«Can» dice lo que alguien sabe hacer. «There is» es hay uno y «there are» es hay varios. In es dentro, on encima y under debajo.',
    ej: { p: 'There ___ two dogs.', pasos: ['Hay dos: son varios.', 'Con varios se dice «are».'], r: 'There are two dogs.', es: 'Hay dos perros.' },
    medio: { p: 'The cat is ______ the box. (dentro)', pasos: ['In es dentro, on encima, under debajo.', 'Buscas «dentro».'], ok: 'in', no: ['on', 'under'], oir: 'The cat is in the box.' },
    pista: [[/^There/, 'Cuenta cuántas cosas hay: una o varias.'], [/dentro|debajo|encima/, 'Mira tu mesa: on the table, under the table, in the bag.'], [/Who.*Where|Where.*Who/, 'Mira la respuesta. ¿Dice una persona o un sitio?'], [/He .*She|She .*He/, '¿Es un chico, una chica o son varios?'], [/Can you/, 'Contesta con la misma palabra de la pregunta.'], [/fish|bird/, 'Piensa qué sabe hacer ese animal.'], ['', 'Lee la frase entera con cada opción.']],
    reto: fichas(`
There ______ a dog and two cats ______ the sofa. | is, on | are, on | is, to | am, in | Lo primero es uno: there is. Encima: on.
Penguins are birds, but they ______ fly. | can't | can | is | are | Los pingüinos son aves y no vuelan.
______ there any milk? — No, there isn't. | Is | Are | Can | Has | La respuesta repite el verbo: isn't, is.`),
  },
  frases2: {
    idea: 'Para entender una frase, busca quién, qué hace y dónde. No hace falta traducir palabra por palabra.',
    ej: { p: '«The cat is under the table.»', pasos: ['¿Quién? The cat, el gato.', '¿Dónde? Under the table, debajo de la mesa.'], r: 'The cat is under the table.', es: 'El gato está debajo de la mesa.' },
    medio: { p: '¿Qué significa «She has got a bike»?', pasos: ['«She» es ella.', '«Has got» es tiene.', '«A bike» es una bici.'], ok: 'Ella tiene una bici.', no: ['Él tiene una bici.', 'Ella quiere una bici.', 'Hay una bici.'], oir: 'She has got a bike.' },
    pista: 'Busca una palabra que ya conozcas y mira en qué opción está.', quita: true,
    reto: fichas(`
Your friend can't find the ball. What do you say? | It's under the chair. | I can swim. | She is seven. | It's hot today. | Le dices dónde está.
You want to play with Ana. What do you say? | Let's play! | I'm tired. | Goodbye! | Sit down! | «Let's» propone hacer algo juntos.
Your friend can't open the box. What do you say? | Can I help you? | I have got a cat. | It's red. | Good night! | Ofreces ayuda.`),
  },
  haveGot: {
    idea: '«Have got» es tener. Con he, she o it cambia a «has got».',
    ej: { p: 'My dad ___ a red car.', pasos: ['«My dad» es uno solo: él, he.', 'Con «he» se dice «has got».'], r: 'My dad has got a red car.', es: 'Mi padre tiene un coche rojo.' },
    medio: { p: 'They ______ two cats.', pasos: ['«They» son varios.', 'Solo he, she, it llevan «has». Se dice…'], ok: 'have got', no: ['has got', 'is got'], oir: 'They have got two cats.' },
    pista: QUIEN,
    reto: fichas(`
______ she got a brother? — Yes, she has. | Has | Have | Is | Does | La respuesta repite el verbo: has.
I ______ got a dog, but my cousin ______ got a cat. | have, has | has, have | have, have | has, has | I have, my cousin (he o she) has.
We ______ got any milk. We need some. | haven't | hasn't | have | aren't | Falta leche: haven't got.`),
  },
  lectura1: {
    idea: LEER,
    ej: { p: 'How old is Ben? «Ben is eight. He likes fish.»', pasos: ['«How old» pregunta los años.', 'Busca un número en el texto: eight.'], r: 'Ben is eight.', es: 'Ben tiene ocho años.' },
    medio: { p: '«Mia has got a red bike.» What colour is the bike?', pasos: ['«What colour» pregunta el color.', 'Busca un color en el texto.'], ok: 'Red', no: ['Blue', 'Mia', 'Big'], oir: 'Mia has got a red bike.' },
    pista: 'Vuelve al texto y busca las palabras de la pregunta.',
  },
  rutinas: {
    idea: 'Para lo que haces siempre se usa el verbo tal cual. Con he, she o it se le añade -s o -es.',
    ej: { p: 'She ___ football. (play)', pasos: ['«She» es ella.', 'Con «she» el verbo lleva -s: plays.'], r: 'She plays football.', es: 'Ella juega al fútbol.' },
    medio: { p: 'They ______ milk every day. (drink)', pasos: ['«They» son varios.', 'Solo he, she, it llevan -s. Se dice…'], ok: 'drink', no: ['drinks', 'drinking'], oir: 'They drink milk every day.' },
    pista: 'Mira quién lo hace. Si puedes cambiarlo por he, she o it, el verbo lleva -s.',
    reto: fichas(`
My brother ______ up at eight and I ______ up at seven. | gets, get | get, gets | gets, gets | get, get | Él: gets. Yo: get.
Ana and Leo ______ to school by bus, but Tom ______. | go, walks | goes, walk | go, walk | goes, walks | Ana y Leo son varios: go. Tom es uno: walks.
Our cat ______ fish and ______ on my bed. | eats, sleeps | eat, sleep | eats, sleep | eating, sleeping | El gato es «it»: los dos verbos llevan -s.`),
  },
  preguntas3: {
    idea: 'Para preguntar y para decir que no se usa «do». Con he, she o it es «does». At va con las horas, on con los días e in con los meses.',
    ej: { p: '___ she like fish?', pasos: ['«She» es ella: hace falta «does».', 'Detrás, el verbo ya no lleva -s.'], r: 'Does she like fish?', es: '¿Le gusta el pescado?' },
    medio: { p: 'I play tennis ______ Fridays.', pasos: ['«Fridays» son días de la semana.', 'Horas, at. Meses, in. Días…'], ok: 'on', no: ['at', 'in'], oir: 'I play tennis on Fridays.' },
    pista: [[/o'clock|Mondays|June/, 'Piensa si es una hora, un día o un mes. Cada uno lleva su palabra.'], [/doesn't|Does /, 'Mira quién lo hace. Con he, she, it se usa la forma larga, con -es.'], [/ Does|Does$/, 'Mira quién lo hace. Con he, she, it se usa la forma larga, con -es.'], [/Where|When|How many/, 'Lee la respuesta: ¿dice un sitio, un momento o una cantidad?'], [/This is/, '¿De quién es: de un chico o de una chica?'], ['', '¿La frase afirma, niega o pregunta? «Some» es para afirmar o pedir; «any», para negar o preguntar.']],
    reto: fichas(`
______ your brother ______ to school on Saturday? | Does, go | Do, goes | Does, goes | Do, go | Con «does» el verbo ya no lleva -s.
My party is ______ Friday ______ five o'clock. | on, at | at, on | in, at | on, in | Días con on y horas con at.
There aren't ______ apples, but there are ______ bananas. | any, some | some, any | any, any | a, some | En la negativa, any. En la afirmativa, some.`),
  },
  frases3: {
    idea: 'La primera palabra dice mucho: what es qué, where es dónde, how much es cuánto cuesta y do you…? pregunta si haces algo.',
    ej: { p: '«How much is it?»', pasos: ['«How much» es cuánto.', 'Se usa para preguntar el precio.'], r: 'How much is it?', es: '¿Cuánto cuesta?' },
    medio: { p: '¿Qué significa «What time do you get up?»?', pasos: ['«What time» es a qué hora.', '«Get up» es levantarse.'], ok: '¿A qué hora te levantas?', no: ['¿Dónde te levantas?', '¿A qué hora comes?', '¿Qué haces?'], oir: 'What time do you get up?' },
    pista: 'Busca una palabra que ya conozcas y mira en qué opción está.', quita: true,
    reto: fichas(`
You are in a shop. You want to know the price. | How much is it? | What time is it? | Whose is it? | Where is it? | «How much» pregunta el precio.
Your friend is in the kitchen with flour and eggs. | What are you cooking? | What time is it? | Do you like football? | How old are you? | Preguntas por lo que está haciendo.
You find a hat on the floor. | Whose hat is this? | How much hat is it? | What time is the hat? | Who is this hat? | «Whose» pregunta de quién es.`),
  },
  numeros100: {
    idea: 'De 20 en adelante: primero la decena, que acaba en -ty, y después la unidad: 43 es forty-three.',
    ej: { p: '¿Cómo se dice el 52?', pasos: ['50 es «fifty».', '2 es «two».'], r: 'fifty-two', es: '52' },
    medio: { p: '¿Cómo se dice el 37?', pasos: ['30 es «thirty».', '7 es…'], ok: 'thirty-seven', no: ['thirteen-seven', 'seventy-three', 'thirty-six'], oir: 'thirty-seven' },
    pista: 'La primera palabra es la decena: twenty, thirty, forty, fifty… Mira a qué número se parece.',
    facil: numeros(13, 20),
    reto: () => { const a = rnd(2, 6) * 10, b = rnd(1, 9), c = rnd(1, 3) * 10; return num(`${enIngles(a + b)} + ${enIngles(c)} = ?`, a + b + c, [a + b + c + 10, a + b - c, a + b + c + 1], `${a + b} + ${c} = ${a + b + c}, «${enIngles(a + b + c)}».`, { pista: 'Escribe los números con cifras y súmalos.', escribir: false, decir: `${enIngles(a + b)} plus ${enIngles(c)}`, ...EN }); },
  },
  plurales: {
    idea: 'Para decir varios se añade -s. Si acaba en s, x, ch o sh se añade -es. Unos pocos cambian enteros.',
    ej: { p: 'One box, two ___.', pasos: ['«Box» acaba en x.', 'Se añade -es.'], r: 'one box, two boxes', es: 'una caja, dos cajas' },
    medio: { p: 'One party, two ______.', pasos: ['«Party» acaba en consonante + y.', 'La y cambia a -ies.'], ok: 'parties', no: ['partys', 'party', 'partyes'], oir: 'one party, two parties' },
    pista: q => /^One (child|foot|tooth|man|woman|mouse|sheep|fish|person),/.test(q.prompt) ? 'Esta no sigue la regla: es de las que cambian o se quedan igual. ¿Cuál te suena?' : /y,/.test(q.prompt) ? 'Acaba en consonante + y. ¿Qué le pasa a la y?' : /(x|s|ch),/.test(q.prompt) ? 'Di el final en voz alta. Hace falta una vocal para poder pronunciarlo.' : /(f|fe),/.test(q.prompt) ? 'La f cambia de letra en el plural.' : 'Mira en qué letra acaba. ¿Le pasa algo especial?',
    reto: fichas(`
The ______ are brushing their ______. | children, teeth | childs, tooths | children, tooths | child, teeth | Child, children. Tooth, teeth.
Two ______ and three ______ are in the garden. | women, babies | womans, babys | women, babys | woman, babies | Woman, women. Baby, babies.
There are five ______ in the kitchen and one ______. | mice, mouse | mouses, mouse | mice, mice | mouse, mice | Mouse es uno. Mice son varios.`),
  },
  ahora: {
    idea: 'Para lo que está pasando ahora: am, is o are, y el verbo acabado en -ing.',
    ej: { p: 'Look! The dog ___. (run)', pasos: ['«The dog» es uno: is.', 'El verbo acaba en -ing: running.'], r: 'Look! The dog is running.', es: '¡Mira! El perro está corriendo.' },
    medio: { p: 'We ______ lunch now. (eat)', pasos: ['Con «we» se usa «are».', 'Eat con -ing: eating. Junta los dos.'], ok: 'are eating', no: ['is eating', 'eat', 'are eat'], oir: 'We are eating lunch now.' },
    pista: 'Hacen falta dos piezas: am, is o are según quién sea, y el verbo con -ing.',
    reto: fichas(`
I usually ______ milk, but now I ______ juice. | drink, am drinking | am drinking, drink | drink, drink | drinks, am drinking | Lo de siempre: drink. Lo de ahora: am drinking.
______ they ______ TV now? — No, they aren't. | Are, watching | Do, watching | Are, watch | Is, watching | La respuesta repite el verbo: aren't, are.
Be quiet! The baby ______. | is sleeping | sleeps every day | are sleeping | sleep | Está pasando ahora: is sleeping.`),
  },
  horas: {
    idea: "O'clock es en punto. Half past es y media, quarter past es y cuarto y quarter to es menos cuarto.",
    ej: { p: 'What time is it?', fig: ['reloj', 4, 30], pasos: ['La aguja larga está abajo: y media, half past.', 'Ha pasado el 4: four.'], r: "It's half past four.", es: 'Son las cuatro y media.' },
    medio: { p: 'What time is it?', fig: ['reloj', 9, 15], pasos: ['La larga está en el 3: y cuarto, quarter past.', 'Ha pasado el 9: nine.'], ok: "It's quarter past nine.", no: ["It's quarter to nine.", "It's half past nine.", "It's nine o'clock."], oir: "It's quarter past nine." },
    pista: 'Mira la aguja larga. «Past» es después de la hora y «to» es lo que falta para la siguiente.',
    reto: fichas(`
School starts at nine o'clock. It's quarter to nine. | You have fifteen minutes. | You are late. | You have one hour. | You have thirty minutes. | Quarter to nine: faltan 15 minutos.
It's half past six. In one hour it will be… | half past seven | seven o'clock | half past five | quarter past six | Una hora más: half past seven.
Which one is 10:45? | Quarter to eleven | Quarter past ten | Quarter to ten | Half past ten | Faltan 15 minutos para las once.`),
  },
  lectura2: {
    idea: LEER,
    ej: { p: 'When does Tom swim? «Tom swims on Mondays.»', pasos: ['«When» pregunta cuándo.', 'Busca un día o una hora: on Mondays.'], r: 'Tom swims on Mondays.', es: 'Tom nada los lunes.' },
    medio: { p: '«It is raining, so Ana is reading in her bedroom.» Where is Ana?', pasos: ['«Where» pregunta dónde.', 'Busca un sitio en el texto.'], ok: 'In her bedroom', no: ['In the rain', 'Reading', 'At school'], oir: 'It is raining, so Ana is reading in her bedroom.' },
    pista: 'Mira la primera palabra: what es qué, who es quién, where dónde, when cuándo y why por qué. Búscalo en el texto.',
  },
  comparar: {
    idea: 'Para comparar dos cosas, los adjetivos cortos llevan -er y los largos llevan «more» delante. Después va «than».',
    ej: { p: 'A lion is ___ than a cat. (big)', pasos: ['«Big» es corto: lleva -er.', 'Dobla la g: bigger.'], r: 'A lion is bigger than a cat.', es: 'Un león es más grande que un gato.' },
    medio: { p: 'This film is ______ than that one. (interesting)', pasos: ['«Interesting» es largo.', 'Los largos no llevan -er, llevan…'], ok: 'more interesting', no: ['interesting', 'most interesting'], oir: 'This film is more interesting than that one.' },
    pista: q => /\((good|bad)\)/.test(q.prompt) ? 'Es de los que cambian enteros. No lleva -er ni «more».' : '¿El adjetivo es corto o largo? Los cortos cambian al final. Los largos piden una palabra delante.',
    reto: fichas(`
Tom is 8 and Ana is 10. Ana is ______ Tom. | older than | younger than | the oldest | old than | Tiene más años: older than.
A car is ______ than a bike, but a bike is ______. | faster, cheaper | fast, cheap | faster, cheap than | more fast, cheaper | Los dos son cortos: -er.
My soup is not ______ hot ______ yours. | as, as | more, than | as, than | so, than | «Not as… as» es «no tan… como».`),
  },
  reglasPasado: {
    idea: '«Must» es debes y «mustn\'t» es está prohibido. Para el pasado: was, were y verbos con -ed.',
    ej: { p: 'We ___ tennis yesterday. (play)', pasos: ['«Yesterday» es ayer: ya pasó.', 'Se añade -ed: played.'], r: 'We played tennis yesterday.', es: 'Ayer jugamos al tenis.' },
    medio: { p: 'She ______ at home last night.', pasos: ['«Last night» ya pasó.', 'El pasado de «is» es…'], ok: 'was', no: ['is', 'were', 'are'], oir: 'She was at home last night.' },
    pista: [[/mustn't/, 'Piensa en la norma: ¿hay que hacerlo o está prohibido?'], [/was.*were|were.*was/, 'Ya pasó. ¿Es uno o son varios?'], [/watched|helped/, 'Ya pasó. ¿Qué se le añade al verbo?'], [/Did you/, 'Contesta con la misma palabra de la pregunta.'], [/always/, 'Va cada noche a las nueve. ¿Cuántas veces va tarde?'], [/between|next/, 'Imagina la calle: ¿está al lado de una cosa o en medio de dos?'], [/first|second|twelve/, 'Fíjate en si es para contar (two) o para ordenar (el segundo).'], ['', 'Una de las opciones sirve igual para «rápido» y para «rápidamente».']],
    reto: fichas(`
Yesterday it ______ sunny and we ______ in the garden. | was, played | is, played | was, play | were, played | Los dos verbos van en pasado.
______ you at school yesterday? — No, I ______. | Were, wasn't | Was, weren't | Did, wasn't | Were, didn't | You were, I was.
You ______ run in the corridor. You ______ walk. | mustn't, must | must, mustn't | can, can't | must, must | Correr está prohibido y hay que andar.`),
  },
  frases4: {
    idea: 'En una frase larga, busca primero el verbo y si habla de ahora o de ayer.',
    ej: { p: '«We played football last Sunday.»', pasos: ['«Played» acaba en -ed: ya pasó.', '«Last Sunday» es el domingo pasado.'], r: 'We played football last Sunday.', es: 'Jugamos al fútbol el domingo pasado.' },
    medio: { p: "¿Qué significa «You mustn't eat here»?", pasos: ["«Mustn't» es no debes.", '«Eat here» es comer aquí.'], ok: 'No debes comer aquí.', no: ['Debes comer aquí.', 'No comiste aquí.', '¿Quieres comer aquí?'], oir: "You mustn't eat here." },
    pista: 'Busca una palabra que ya conozcas y mira en qué opción está.', quita: true,
    reto: fichas(`
Your friend says: "I've got a headache." What do you say? | Drink some water and rest. | Turn left at the park. | She is the tallest. | Yes, I did. | Le duele la cabeza: le das un consejo.
A tourist asks: "Where is the bank?" | It's next to the school. | It's half past two. | I was at home. | It's bigger than a horse. | Pregunta dónde está.
Your aunt asks: "Would you like some cake?" | Yes, please. | Yes, I am. | Yes, I did. | At the park. | «Would you like» ofrece algo.`),
  },
  elMas: {
    idea: 'Para decir «el más» de todos: los cortos, «the» y -est. Los largos, «the most» delante.',
    ej: { p: 'The giraffe is ___ animal. (tall)', pasos: ['«Tall» es corto.', 'The + tall + est.'], r: 'The giraffe is the tallest animal.', es: 'La jirafa es el animal más alto.' },
    medio: { p: 'It is ______ car of all. (expensive)', pasos: ['«Expensive» es largo.', 'Los largos llevan delante…'], ok: 'the most expensive', no: ['more expensive', 'expensive', 'the more expensive'], oir: 'It is the most expensive car of all.' },
    pista: q => /\((good|bad)\)/.test(q.prompt) ? 'Es de los que cambian enteros. No es el de comparar dos: es el de todos.' : 'Es el más de todos, no de dos. Hace falta «the». ¿El adjetivo es corto o largo?',
    reto: fichas(`
Ana is taller than Leo. Leo is taller than Tom. Who is the tallest? | Ana | Leo | Tom | We don't know | Ana gana a Leo, y Leo gana a Tom.
This is ______ day of my life! I am so happy. | the best | the worst | better | good | Está muy contento: the best.
The cheetah is ______ than the lion. It is ______ land animal. | faster, the fastest | the fastest, faster | fast, fastest | faster, faster | Entre dos, faster. De todos, the fastest.`),
  },
  lectura3: {
    idea: 'La respuesta no siempre está con las mismas palabras. Busca la frase que habla de lo mismo y piensa qué quiere decir.',
    ej: { p: 'Why was Leo late? «Leo missed the bus, so he walked to school.»', pasos: ['«Why» pregunta por qué.', '«So» une la causa y lo que pasó: perdió el autobús.'], r: 'Leo missed the bus.', es: 'Leo perdió el autobús.' },
    medio: { p: '«Eva took her umbrella because the sky was grey.» Why did she take it?', pasos: ['«Because» dice el porqué.', '«The sky was grey»: había nubes.'], ok: 'She thought it might rain', no: ['She was hot', 'It was sunny', 'She was at home'], oir: 'Eva took her umbrella because the sky was grey.' },
    pista: [[/^Why/, 'Vuelve al texto. Busca palabras como because, so o but: suelen llevar a la respuesta.'], ['', 'Vuelve al texto y busca las palabras de la pregunta.']],
  },
  irregulares: {
    idea: 'Algunos verbos muy usados no llevan -ed en pasado: cambian enteros. Se aprenden usándolos en frases.',
    ej: { p: 'We ___ to the park yesterday. (go)', pasos: ['«Yesterday»: ya pasó.', '«Go» cambia entero: went.'], r: 'We went to the park yesterday.', es: 'Ayer fuimos al parque.' },
    medio: { p: 'I ______ a film last night. (see)', pasos: ['«Last night»: ya pasó.', '«See» cambia entero: …'], ok: 'saw', no: ['see', 'sees', 'seeing'], oir: 'I saw a film last night.' },
    pista: PASADO,
    reto: fichas(`
Did you ______ to the zoo? — Yes, and we ______ a lion. | go, saw | went, saw | go, see | went, see | Con «did» el verbo no cambia. En la respuesta, saw.
She ______ a cake and we ______ it all. | made, ate | make, eat | made, eat | makes, ate | Make, made. Eat, ate.
I didn't ______ milk, I ______ water. | drink, drank | drank, drink | drink, drink | drank, drank | Con «didn't» el verbo no cambia. Después, drank.`),
  },
  pasadoPlanes: {
    idea: 'Preguntas en pasado: «did» y el verbo sin cambiar. Planes: «be going to». Much es para lo que no se cuenta y many para lo que se cuenta.',
    ej: { p: '___ you ___ the film? (see)', pasos: ['Pregunta en pasado: «did».', 'Con «did» el verbo no cambia: see.'], r: 'Did you see the film?', es: '¿Viste la película?' },
    medio: { p: 'How ______ books have you got?', pasos: ['Los libros se pueden contar: uno, dos, tres.', 'Con lo que se cuenta se usa…'], ok: 'many', no: ['much'], oir: 'How many books have you got?' },
    pista: [[/^How/, '¿Se puede contar uno a uno, o no?'], [/^Did she|^We didn't/, 'Con «did» y «didn\'t» el pasado ya está dicho. ¿Cambia el verbo?'], [/going (to )?(play|_)/, 'Es un plan: am, is o are + going to + verbo tal cual.'], [/^______ you see/, 'La respuesta te da la pista: usa la misma palabra.'], [/because.*so|so.*because/, '¿Lo que falta dice el porqué, lo que pasó después o algo contrario?'], [/a mí|a ellos|mío/, 'Fíjate en el sitio: ¿va detrás del verbo o va solo, sin nombre detrás?'], [/well/, 'Dice cómo canta, no cómo es ella.'], [/enough/, 'No se la puede comer. ¿Está bien o se pasa?'], ['', 'Ya pasó. ¿El verbo lleva -ed o cambia entero?']],
    reto: fichas(`
I ______ going to swim because it ______ too cold. | am not, is | not, is | am not, are | don't, was | Plan en negativo: am not going to.
How ______ milk and how ______ eggs do we need? | much, many | many, much | much, much | many, many | La leche no se cuenta. Los huevos, sí.
He was tired, ______ he went to bed, ______ he didn't sleep. | so, but | but, so | because, so | so, because | So da el resultado y but, lo contrario.`),
  },
  frases5: {
    idea: 'Mira el verbo para saber cuándo pasa: went ya pasó, going to es un plan, is es ahora.',
    ej: { p: '«I am going to visit my cousins.»', pasos: ['«I am going to» es voy a.', '«Visit my cousins» es visitar a mis primos.'], r: 'I am going to visit my cousins.', es: 'Voy a visitar a mis primos.' },
    medio: { p: "¿Qué significa «We didn't go to the beach»?", pasos: ["«Didn't» es no, en pasado.", '«Go to the beach» es ir a la playa.'], ok: 'No fuimos a la playa.', no: ['No vamos a ir a la playa.', 'Fuimos a la playa.', 'No nos gusta la playa.'], oir: "We didn't go to the beach." },
    pista: 'Mira si habla de ayer, de ahora o de un plan. Eso descarta alguna opción.', quita: true,
    reto: fichas(`
Your friend speaks too fast and you don't understand. | Could you repeat that, please? | It's too expensive. | We had a great time. | Be careful! | Le pides que lo repita.
A child is running near the swimming pool. | Be careful! | You are right. | I forgot my homework. | It's too expensive. | Le avisas de un peligro.
Your friend asks: "How was your holiday?" | We had a great time. | I am going to swim. | There aren't many chairs. | Yes, I am. | Cuentas cómo fue.`),
  },
  futuro: {
    idea: '«Will» es para lo que pasará. «Should» es para dar consejos. Because dice el porqué y so, lo que pasó por eso.',
    ej: { p: 'You look tired. You ___ rest.', pasos: ['Es un consejo.', 'Los consejos se dan con «should».'], r: 'You should rest.', es: 'Deberías descansar.' },
    medio: { p: 'Tomorrow it ______ be sunny.', pasos: ['«Tomorrow» es mañana.', 'Para lo que pasará se usa…'], ok: 'will', no: ['was', 'did', 'should'], oir: 'Tomorrow it will be sunny.' },
    pista: [[/tea ______ milk/, 'Te dan a elegir.'], [/while|While/, 'Las dos cosas pasan a la vez.'], [/doing when|phone rang|started to/, 'Estaba pasando algo cuando pasó otra cosa. Mira quién lo hacía.'], [/open the window/, 'Preguntas si es buena idea hacerlo.'], [/shouldn't|Should/, 'Es un consejo. ¿Es bueno o malo hacerlo?'], [/because/, '¿Lo que falta dice el porqué, el resultado o algo contrario?'], [/Then/, 'Está contando en orden lo que hicieron.'], [/ago/, 'Busca la palabra que quiere decir «hace» y va al final.'], ['', 'Busca la palabra que dice cuándo. ¿Ya pasó o va a pasar?']],
    reto: fichas(`
It ______ rain tomorrow, ______ take your coat. | will, so | will, because | was, so | should, but | Lo de mañana, will. El resultado, so.
You ______ go to bed late ______ you have an exam tomorrow. | shouldn't, because | should, because | shouldn't, but | will, so | Es un mal plan: shouldn't. El porqué: because.
We ______ playing in the park when it ______ to rain. | were, started | was, started | were, starting | are, started | Lo que duraba: were playing. Lo que pasó de repente: started.`),
  },
  frases6: {
    idea: 'Hay frases hechas que no se traducen palabra por palabra. Piensa en qué momento las dirías.',
    ej: { p: "«Don't give up!»", pasos: ['No es «no des arriba».', 'Se dice a alguien que está a punto de dejarlo.'], r: "Don't give up!", es: '¡No te rindas!' },
    medio: { p: '¿Qué significa «You should sleep more»?', pasos: ['«Should» da un consejo: deberías.', '«Sleep more» es dormir más.'], ok: 'Deberías dormir más.', no: ['Dormirás más.', 'Has dormido más.', '¿Quieres dormir más?'], oir: 'You should sleep more.' },
    pista: 'Busca una palabra que conozcas y piensa en qué momento se diría.', quita: true,
    reto: fichas(`
Your friend lost the match and is sad. | Don't give up! | It is made of wood. | It will be sunny. | I have already finished. | Le das ánimos.
"I'm sorry, I broke your pencil." | It doesn't matter. | I was sleeping. | That is the boy. | I will be ten. | Quitas importancia.
Your teacher asks: "Where is your homework?" | I haven't finished it yet. | I'm looking forward to it. | It will be sunny. | Have you ever ridden a horse? | «Not… yet» es «todavía no».`),
  },
  lectura4: {
    idea: 'En los textos largos, lee primero la pregunta. Después busca el dato y comprueba que tu respuesta encaja con todo el texto.',
    ej: { p: 'What does «huge» mean? «The whale was huge, longer than a bus.»', pasos: ['No conoces «huge», pero hay una ayuda al lado.', '«Longer than a bus»: más larga que un autobús.'], r: 'The whale was huge.', es: 'La ballena era enorme.' },
    medio: { p: '«Nora put on her boots and took her umbrella.» What was the weather like?', pasos: ['No lo dice directamente.', 'Botas y paraguas: piensa cuándo se usan.'], ok: 'Rainy', no: ['Sunny', 'Hot', 'Windy'], oir: 'Nora put on her boots and took her umbrella.' },
    pista: 'Vuelve al texto y lee la frase de antes y la de después.',
  },
};
