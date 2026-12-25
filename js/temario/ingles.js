// Inglés de 1.º a 6.º: 12 niveles, dos por curso, con frases, diálogos, gramática y lecturas,
// y el curso de cada una de las palabras de data/*.json.
import { rnd, pick, shuffle, pares, may, mc, banco, lecturas } from './util.js';
import { MIN, DES, EXT } from './segundo.js';

// Curso en el que se presenta cada palabra (lo que no está en la lista es de 4.º)
const CURSO_PALABRAS = {
  1: 'dog,cat,bird,fish,horse,duck,lion,frog,apple,banana,milk,water,egg,cake,pizza,bread,red,blue,green,yellow,one,two,three,four,five,big,small,happy,sad,mother,father,sister,brother,baby,family,house,head,arm,leg,hand,foot,mouth,book,pencil,bag,school,sun,moon,star,car,bus,ball,cow,pig,hat,shoes,run,jump,Christmas,Santa,tree,flower,eyes,nose,ears,friend',
  2: 'monkey,elephant,rabbit,bear,cheese,orange,carrot,grandmother,grandfather,garden,hair,teeth,finger,door,window,table,chair,bed,key,teacher,desk,read,write,sing,dance,eat,drink,sleep,play,swim,draw,sheep,goat,mouse,train,plane,bike,boat,shirt,dress,socks,coat,hot,cold,up,down,day,night,present,snow,snowman,bell,hero,fly,sunny,rainy,football,tired,hungry,beach,sea,park,shop,babies',
  3: 'strawberry,knee,back,heart,love,kitchen,bedroom,bathroom,stairs,roof,listen,speak,question,answer,truck,road,helicopter,trousers,skirt,gloves,scarf,jumper,pyjamas,doctor,farmer,nurse,cook,driver,cloudy,windy,snowy,rainbow,Monday,Tuesday,Wednesday,Thursday,Friday,Saturday,Sunday,today,birthday,basketball,tennis,swimming,running,dancing,team,fast,slow,strong,open,closed,angry,scared,thirsty,river,mountain,street,zoo,cinema,guitar,piano,drum,song,shark,turtle,crab,barn,tractor,candle,leaf,seeds',
  5: 'lighthouse,shell,wave,telescope,orbit,astronaut,comet,concert,band,melody,trumpet,violin,flute,proud,shy,reindeer,sleigh,elf,family dinner,nutrition,interaction,living things,energy,power,shield,cape',
  6: 'gravity,universe,rhythm,reproduction',
};
const DE = new Map(Object.entries(CURSO_PALABRAS).flatMap(([c, l]) => l.split(',').map(w => [w, +c])));
export const cursoPalabra = en => DE.get(en) || 4;
export const PALABRAS_CON_CURSO = [...DE.keys()];
// Curso de un tema: el de la mediana de sus palabras
export const cursoTema = words => { const l = words.map(w => cursoPalabra(w.en)).sort((a, b) => a - b); return l[Math.floor((l.length - 1) / 2)]; };

// Orden para la misión diaria: lo que toca repasar, lo nuevo de su curso, lo de cursos anteriores y, al final, lo ya sabido.
// Lo de cursos superiores solo sale si no queda otra cosa. El repaso ocupa como mucho el 60 %.
export function elegirPalabras(words, mastery, curso, total, ahora = Date.now()) {
  const vistas = new Set(), todas = shuffle(words).filter(w => !vistas.has(w.en) && vistas.add(w.en));
  const nota = w => { const m = mastery[w.en], c = cursoPalabra(w.en); return m ? (m.due <= ahora ? 0 : m.level < 3 ? 3 : 4) : c === curso ? 1 : c < curso ? 2 + (curso - c) / 10 : 5 + c; };
  const orden = todas.map(w => [nota(w), w]).sort((a, b) => a[0] - b[0]), repaso = orden.filter(x => x[0] === 0), resto = orden.filter(x => x[0] !== 0);
  const n = Math.min(repaso.length, Math.ceil(total * .6)), l = [...repaso.slice(0, n), ...resto].slice(0, total);
  return shuffle([...l, ...repaso.slice(n, n + total - l.length)].map(x => x[1]));
}

const EN = { idioma: 'en-GB' };
// Frases con su significado: se escuchan, se leen y se traducen
const frases = s => { const l = s.trim().split('\n').map(x => x.split('|').map(y => y.trim())); const f = () => { const [en, sp] = pick(l), o = shuffle(l.filter(x => x[0] !== en && x[1] !== sp)).slice(0, 3); return pick([
  () => ({ prompt: 'Escucha. ¿Qué significa?', correct: sp, options: [sp, ...o.map(x => x[1])], why: `Ha dicho: «${en}»`, decir: en, oir: true, ...EN }),
  () => ({ prompt: `¿Qué significa «${en}»?`, correct: sp, options: [sp, ...o.map(x => x[1])], why: `«${en}» = «${sp}»`, decir: en, ...EN }),
  () => ({ prompt: `¿Cómo se dice «${sp}»?`, correct: en, options: [en, ...o.map(x => x[0])], why: `«${sp}» = «${en}»`, decir: en, ...EN, alFinal: true, ...(en.split(' ').length > 2 && en.split(' ').length < 9 && Math.random() < .5 ? { ordena: '=' + en } : {}) }),
])(); }; return f; };
// Fichas en inglés: al responder se escucha la frase completa
export const fichas = s => { const f = banco(s); return () => { const q = f(), full = q.prompt.includes('___') ? ((l = q.correct.split(', ')) => q.prompt.replace(/_+/g, () => l.length > 1 && q.prompt.split(/_+/).length > 2 ? l.shift() : q.correct))().replace(/\s+/g, ' ').replace(/\s*\(.*?\)\s*$/, '') : q.correct; return { ...q, decir: /[áéíóúñ¿¡]/i.test(full) ? undefined : full, ...EN, alFinal: true }; }; };
const lee = s => { const f = lecturas(s); return () => { const q = f(); return { ...q, decir: q.lee, ...EN }; }; };

const NUM = 'zero,one,two,three,four,five,six,seven,eight,nine,ten,eleven,twelve,thirteen,fourteen,fifteen,sixteen,seventeen,eighteen,nineteen'.split(','), DEC = ',,twenty,thirty,forty,fifty,sixty,seventy,eighty,ninety'.split(',');
export const enIngles = n => n < 20 ? NUM[n] : n === 100 ? 'one hundred' : DEC[Math.floor(n / 10)] + (n % 10 ? '-' + NUM[n % 10] : '');
export const numeros = (lo, hi) => () => { const n = rnd(lo, hi), v = [n + 1, n - 1, n + 10, n - 10, n + 2, (n % 10) * 10 + Math.floor(n / 10), n - 2, n + 3].filter(x => x >= lo && x <= hi && x !== n), t = rnd(0, 2), w = enIngles(n), b = { why: `${n} se dice «${w}».`, decir: w, ...EN }; return t === 0 ? mc('Escucha. ¿Qué número es?', String(n), v.map(String), b.why, { ...b, oir: true }) : t === 1 ? mc(`¿Qué número es «${w}»?`, String(n), v.map(String), b.why, b) : mc(`¿Cómo se dice el ${n}?`, w, v.map(enIngles), b.why, { ...b, alFinal: true }); };
const hora = () => { const h = rnd(1, 12), m = pick([0, 15, 30, 45]), t = (h, m) => m === 0 ? `It's ${NUM[h]} o'clock.` : m === 15 ? `It's quarter past ${NUM[h]}.` : m === 30 ? `It's half past ${NUM[h]}.` : `It's quarter to ${NUM[h % 12 + 1]}.`; return mc('What time is it?', t(h, m), [t(h % 12 + 1, m), t(h, (m + 30) % 60), t(h, (m + 15) % 60), t((h + 10) % 12 + 1, m)], m === 30 ? 'Half past = y media.' : m === 15 ? 'Quarter past = y cuarto.' : m === 45 ? 'Quarter to = menos cuarto, y se dice la hora que viene.' : "O'clock = en punto.", { fig: ['reloj', h, m], decir: t(h, m), ...EN, alFinal: true }); };
const PLUR = pares('dog,dogs;cat,cats;box,boxes;bus,buses;baby,babies;child,children;foot,feet;tooth,teeth;man,men;woman,women;mouse,mice;sheep,sheep;fish,fish;city,cities;watch,watches;leaf,leaves;person,people;story,stories;knife,knives');
const REGLA = { box: 'acaba en x: -es', bus: 'acaba en s: -es', watch: 'acaba en ch: -es', baby: 'la y cambia a -ies', city: 'la y cambia a -ies', story: 'la y cambia a -ies', leaf: 'la f cambia a -ves', knife: 'la f cambia a -ves', dog: 'se añade -s', cat: 'se añade -s' };
const plural = () => { const [s, p] = pick(PLUR); return mc(`One ${s}, two ______.`, p, [s + 's', s + 'es', s, s.replace(/y$/, 'i') + 'es', s + 'en'].filter(x => x !== 'fishes' && x !== 'persons'), `One ${s}, two ${p}: ${REGLA[s] || 'es un plural irregular'}.`, { decir: `one ${s}, two ${p}`, ...EN, alFinal: true, teclea: true }); };
// Pasados irregulares más usados, siempre dentro de una frase que ya dice cuándo pasó: verbo, pasado, -s, -ing, significado y dos frases
const IRR = `
go|went|goes|going|ir|We ___ to the beach last summer.|He ___ to bed early last night.
see|saw|sees|seeing|ver|I ___ a rainbow yesterday.|She ___ a film last Friday.
eat|ate|eats|eating|comer|We ___ pizza last night.|The dog ___ my sandwich yesterday.
have|had|has|having|tener|I ___ a cold last week.|She ___ a party last Saturday.
make|made|makes|making|hacer|Grandma ___ a cake yesterday.|We ___ a snowman last winter.
come|came|comes|coming|venir|My cousins ___ to my house last Sunday.|He ___ home late yesterday.
take|took|takes|taking|coger, llevar|She ___ the bus yesterday.|I ___ my umbrella this morning because it was raining.
write|wrote|writes|writing|escribir|I ___ a letter last week.|He ___ a story yesterday.
drink|drank|drinks|drinking|beber|I ___ two glasses of water an hour ago.|The cat ___ all the milk last night.
run|ran|runs|running|correr|We ___ in the park yesterday.|The dog ___ after the ball last Sunday.
buy|bought|buys|buying|comprar|Dad ___ a new bike last month.|I ___ a present for my sister yesterday.
get|got|gets|getting|recibir, conseguir|I ___ a book for my last birthday.|She ___ a letter yesterday.`.trim().split('\n').map(x => x.split('|'));
const irregular = () => { const [v, p, z, ing, s, ...fr] = pick(IRR), f = pick(fr); return mc(`${f.replace('___', '______')} (${v})`, p, [v, z, ing], `Ya pasó, y «${v}» (${s}) es irregular: ${v}, ${p}.`, { decir: f.replace('___', p), ...EN, alFinal: true, teclea: true }); };
const ADJ = pares('tall,taller,the tallest;small,smaller,the smallest;fast,faster,the fastest;old,older,the oldest;big,bigger,the biggest;hot,hotter,the hottest;happy,happier,the happiest;easy,easier,the easiest;good,better,the best;bad,worse,the worst;beautiful,more beautiful,the most beautiful;expensive,more expensive,the most expensive;dangerous,more dangerous,the most dangerous;interesting,more interesting,the most interesting');
const comparativo = () => { const [a, b, c] = pick(ADJ), l = [a, c, a.length > 7 ? 'as ' + a : 'more ' + a]; return mc(`This one is ______ than that one. (${a})`, b, [...l, 'most ' + a], a.length > 7 ? 'Los adjetivos largos usan «more»… than.' : b === 'better' || b === 'worse' ? `Es irregular: ${a}, ${b}.` : `Los adjetivos cortos añaden -er: ${b}.`, { decir: `This one is ${b} than that one.`, ...EN, alFinal: true, teclea: true }); };
const superlativo = () => { const [a, b, c] = pick(ADJ); return mc(`It is ______ of all. (${a})`, c, [b, a, 'the ' + b, ...(a.length > 7 ? [] : [`the most ${a}`])], a.length > 7 ? 'Los adjetivos largos usan «the most».' : c === 'the best' || c === 'the worst' ? `Es irregular: ${a}, ${b}, ${c}.` : `Los adjetivos cortos usan «the» y añaden -est: ${c}.`, { decir: `It is ${c} of all.`, ...EN, alFinal: true }); };
const SUJ = [['I', 0, 'am'], ['You', 1, 'are'], ['He', 2, 'is'], ['She', 2, 'is'], ['It', 2, 'is'], ['We', 1, 'are'], ['They', 1, 'are'], ['My dad', 2, 'is'], ['Tom and Ana', 1, 'are'], ['The cats', 1, 'are'], ['My sister', 2, 'is']];
const toBe = () => { const [s, , v] = pick(SUJ), c = pick(s === 'It' || s === 'The cats' ? ['happy', 'small', 'black'] : ['happy', 'tired', 'at school', 'in the park', 'hungry']); return mc(`${s} ______ ${c}.`, v, ['am', 'is', 'are', 'be'], `I am, he/she/it is, you/we/they are: ${s} ${v}.`, { decir: `${s} ${v} ${c}.`, ...EN, alFinal: true }); };
const haveGot = () => { const [s, k] = pick(SUJ.filter(x => x[0] !== 'It')), o = pick(['a ball', 'big eyes', 'a red toy', 'two friends']), v = k === 2 ? 'has got' : 'have got'; return mc(`${s} ______ ${o}.`, v, ['have got', 'has got', 'is got', 'are got'], `He, she, it: has got. Los demás: have got. ${s} ${v} ${o}.`, { decir: `${s} ${v} ${o}.`, ...EN, alFinal: true }); };
const VERB3 = pares('play,plays,playing;eat,eats,eating;watch,watches,watching;go,goes,going;read,reads,reading;study,studies,studying;live,lives,living;swim,swims,swimming;write,writes,writing;like,likes,liking');
const COMPL = { play: 'football', eat: 'fruit', watch: 'TV', go: 'to school', read: 'books', study: 'English', live: 'in Spain', swim: 'in the sea', write: 'stories', like: 'music' };
const presente = () => { const [s, k] = pick(SUJ.filter(x => x[0] !== 'It' && x[0] !== 'The cats')), [v, z, g] = pick(VERB3), c = k === 2 ? z : v; const cola = v === 'live' || v === 'like' ? '' : ' every day'; return mc(`${s} ______ ${COMPL[v]}${cola}.`, c, [v, z, g, 'is ' + v], `Con he, she, it el verbo lleva -s o -es. ${s}: ${c}.`, { decir: `${s} ${c} ${COMPL[v]}${cola}.`, ...EN, alFinal: true, teclea: true }); };
const continuo = () => { const [s, , b] = pick(SUJ.filter(x => x[0] !== 'It' && x[0] !== 'The cats')), [v, z, g] = pick(VERB3.filter(x => x[0] !== 'like' && x[0] !== 'live')), c = `${b} ${g}`; const mira = /^(I|You|We)$/.test(s) ? '' : 'Look! '; return mc(`${mira}${s} ______ ${COMPL[v]} now.`, c, [z, v, `${b} ${v}`, g, `${b === 'is' ? 'are' : 'is'} ${g}`], `Para lo que pasa ahora: am, is o are + verbo en -ing: ${c}.`, { decir: `${s} ${c} ${COMPL[v]} now.`, ...EN, alFinal: true }); };

const F1 = frases(`
Hello! | ¡Hola!
Goodbye! | ¡Adiós!
Good morning. | Buenos días.
Good night. | Buenas noches.
Thank you. | Gracias.
Please. | Por favor.
My name is Leo. | Me llamo Leo.
I am six. | Tengo seis años.
It is a cat. | Es un gato.
I like pizza. | Me gusta la pizza.
Sit down, please. | Siéntate, por favor.
Stand up. | Ponte de pie.
Open the book. | Abre el libro.
The ball is red. | La pelota es roja.
This is my mother. | Esta es mi madre.`);
const D1 = fichas(`
— Hello! — ______! | Hi | Bye | Please | Red | Hi y hello quieren decir «hola».
— How are you? — I'm ______. | fine | six | blue | a dog | How are you? = ¿Cómo estás? Fine = bien.
— What's your name? — ______ | My name is Ana. | I'm six. | It's blue. | Yes, I do. | Pregunta cómo te llamas.
— How old are you? — ______ | I'm seven. | I'm Leo. | I'm fine. | It's a cat. | Pregunta cuántos años tienes.
— What colour is it? — ______ | It's green. | It's a dog. | I'm five. | It's big. | Pregunta de qué color es.
— What is it? — It's ______. | a dog | five | fine | hello | Pregunta qué es.
— Thank you! — ______ | You're welcome. | Good night. | I'm six. | It's red. | You're welcome = de nada.
The sun is ______. | yellow | blue | green | sad | El sol es amarillo.
A frog is ______. | green | red | blue | one | Las ranas son verdes.
One, two, three, ______. | four | five | one | red | Después de three va four.`);
const G1 = fichas(`
It's ______ apple. | an | a | two | is | Delante de sonido de vocal se dice an.
It's ______ dog. | a | an | two | am | Delante de sonido de consonante se dice a.
It's ______ elephant. | an | a | is | two | Elephant empieza por sonido de vocal: an.
It's ______ egg. | an | a | am | three | Egg empieza por sonido de vocal: an.
It's ______ cat. | a | an | is | two | Cat empieza por sonido de consonante: a.
I like ______. | cats | cat | a cats | an cat | Lo que nos gusta en general va en plural.
Two ______. | dogs | dog | a dog | doges | Con más de uno se añade -s.
Three ______. | books | book | a book | bookes | Con más de uno se añade -s.
I ______ milk. (me gusta) | like | likes | am | is | I like = me gusta.
I ______ like fish. (no me gusta) | don't | not | isn't | no | I don't like = no me gusta.
______ is my brother. | This | These | Am | An | This is = este es.`);
const F2 = frases(`
I can swim. | Sé nadar.
I can't fly. | No puedo volar.
The cat is under the table. | El gato está debajo de la mesa.
The book is on the chair. | El libro está encima de la silla.
There is a dog in the garden. | Hay un perro en el jardín.
There are two birds. | Hay dos pájaros.
I have got a bike. | Tengo una bici.
She has got long hair. | Ella tiene el pelo largo.
He is my friend. | Él es mi amigo.
We are happy. | Estamos contentos.
Are you tired? | ¿Estás cansado?
Where is my bag? | ¿Dónde está mi mochila?
Let's play! | ¡Vamos a jugar!
It's hot today. | Hoy hace calor.
Can you help me? | ¿Puedes ayudarme?`);
const G2 = fichas(`
A bird can ______. | fly | read | drive | write | Los pájaros pueden volar.
A fish ______ walk. | can't | can | is | has | Los peces no pueden andar.
— Can you swim? — Yes, I ______. | can | am | do | have | Se responde con la misma palabra: can.
There ______ a cat on the bed. | is | are | am | have | Una sola cosa: there is.
There ______ three books. | are | is | am | has | Varias cosas: there are.
The ball is ______ the box. (dentro) | in | on | under | to | In = dentro.
The cat is ______ the table. (debajo) | under | on | in | at | Under = debajo.
The book is ______ the desk. (encima) | on | in | under | of | On = encima.
______ is your teacher? — She is Miss Green. | Who | Where | What | How | Who pregunta por una persona.
______ is my pencil? — On the desk. | Where | Who | How | What | Where pregunta por un lugar.
Leo is a boy. ______ is seven. | He | She | It | They | Un chico: he.
Ana is a girl. ______ is eight. | She | He | It | We | Una chica: she.
Leo and Ana are friends. ______ are eight. | They | He | She | It | Más de uno: they.`);
const L2 = lee(`
# This is Tim. He is seven. He has got a big dog. The dog is brown. Tim and his dog play in the park.
How old is Tim? | Seven | Six | Eight | Ten | «He is seven».
What colour is the dog? | Brown | Black | White | Big | «The dog is brown».
Where do they play? | In the park | In the house | At school | In the sea | «Play in the park».
# My bedroom is blue. There is a bed and a small table. There are ten books on the table. My cat is under the bed.
Where is the cat? | Under the bed | On the table | In the garden | On the bed | Under = debajo.
How many books are there? | Ten | Two | One | Seven | «There are ten books».
What colour is the bedroom? | Blue | Red | Green | White | «My bedroom is blue».
# I have got a small garden. There are red flowers and one big tree. A green frog lives next to the water. I like the frog!
Where does the frog live? | Next to the water | In the tree | In the house | Under the bed | «Next to the water».
How many trees are there? | One | Two | Red | Ten | «One big tree».
What colour are the flowers? | Red | Green | Blue | Yellow | «There are red flowers».
# Hello! I'm Lucy. My brother is a baby. He can't walk, but he can laugh. My sister can swim and ride a bike.
Who is a baby? | Her brother | Her sister | Lucy | Her dog | «My brother is a baby».
What can the baby do? | Laugh | Walk | Swim | Ride a bike | «He can laugh».
Who can swim? | Her sister | Her brother | The baby | Nobody | «My sister can swim».`);
const F3 = frases(`
What are you doing? | ¿Qué estás haciendo?
I am reading a book. | Estoy leyendo un libro.
She is eating an apple. | Ella está comiendo una manzana.
I get up at seven o'clock. | Me levanto a las siete.
He goes to school by bus. | Él va al colegio en autobús.
Do you like carrots? | ¿Te gustan las zanahorias?
I don't like cheese. | No me gusta el queso.
How much is it? | ¿Cuánto cuesta?
What time is it? | ¿Qué hora es?
It's raining. | Está lloviendo.
My birthday is in May. | Mi cumpleaños es en mayo.
I want some water. | Quiero un poco de agua.
They live in a small house. | Viven en una casa pequeña.
Whose hat is this? | ¿De quién es este sombrero?
She doesn't eat meat. | Ella no come carne.`);
const G3 = fichas(`
______ you like pizza? — Yes, I do. | Do | Does | Are | Is | Con you se pregunta con do.
______ she like music? — Yes, she does. | Does | Do | Is | Are | Con he, she, it se pregunta con does.
He ______ like fish. | doesn't | don't | isn't | aren't | Con he, she, it: doesn't.
We ______ go to school on Sunday. | don't | doesn't | isn't | aren't | Con we: don't.
I get up ______ seven o'clock. | at | in | on | to | Con las horas se usa at.
I play football ______ Mondays. | on | in | at | of | Con los días se usa on.
My birthday is ______ June. | in | on | at | to | Con los meses se usa in.
______ do you live? — In Madrid. | Where | When | Who | What | Where = dónde.
______ is your birthday? — In May. | When | Where | Who | How | When = cuándo.
______ apples are there? — Five. | How many | How much | How old | Where | How many = cuántos.
This is Ana. This is ______ bag. | her | his | my | he | De ella: her.
This is Tom. This is ______ bike. | his | her | its | she | De él: his.
Can I have ______ water, please? | some | a | an | many | El agua no se cuenta: some.
There isn't ______ milk. | any | some | a | many | En frases negativas: any.
Are there ______ eggs? | any | a | an | much | En preguntas: any.`);
const L3 = lee(`
# Sara gets up at eight o'clock on Saturdays. She has breakfast with her brother. Then she plays basketball in the park. In the afternoon she reads or draws. She doesn't watch TV in the morning.
What does Sara do in the park? | She plays basketball | She reads | She draws | She watches TV | «She plays basketball in the park».
What time does she get up? | At eight | At seven | At nine | At ten | «At eight o'clock».
When does she read? | In the afternoon | In the morning | At night | At breakfast | «In the afternoon she reads or draws».
# It is a windy day. Two children are flying a kite on the beach. A dog is running in the sand. Their father is sleeping under a big hat.
Who is sleeping? | The father | The dog | The children | The mother | «Their father is sleeping».
What are the children doing? | Flying a kite | Swimming | Running | Eating | Flying a kite = volando una cometa.
What is the weather like? | Windy | Snowy | Rainy | Foggy | «It is a windy day».
# Tom's school starts at nine. He walks to school with his friend Ali. They like science, but they don't like getting up early. After school Tom goes to the library and Ali plays the drums.
How does Tom go to school? | He walks | By bus | By car | By bike | «He walks to school».
What does Ali do after school? | He plays the drums | He goes to the library | He sleeps | He gets up | «Ali plays the drums».
What don't they like? | Getting up early | Science | The library | Walking | «They don't like getting up early».
# FRUIT SALAD. You need two apples, a banana and an orange. Wash the apples. Cut the fruit with an adult. Put it in a bowl. Add some orange juice. Eat it cold!
What do you do first? | Wash the apples | Add juice | Eat it | Cut the banana | «Wash the apples».
How many apples do you need? | Two | One | Three | Four | «You need two apples».
What kind of text is it? | A recipe | A letter | A song | A story | Dice qué necesitas y los pasos.`);
const F4 = frases(`
I always brush my teeth. | Siempre me lavo los dientes.
I never drink coffee. | Nunca bebo café.
You must listen to the teacher. | Debes escuchar al profesor.
You mustn't run here. | No debes correr aquí.
I was at home yesterday. | Ayer estuve en casa.
We played football last Sunday. | Jugamos al fútbol el domingo pasado.
An elephant is bigger than a horse. | Un elefante es más grande que un caballo.
She is the tallest girl in the class. | Ella es la chica más alta de la clase.
There were many people. | Había mucha gente.
Would you like a sandwich? | ¿Quieres un bocadillo?
What's the matter? | ¿Qué te pasa?
I've got a headache. | Me duele la cabeza.
The bank is next to the school. | El banco está al lado del colegio.
Turn left at the park. | Gira a la izquierda en el parque.
How often do you swim? | ¿Con qué frecuencia nadas?`);
const G4 = fichas(`
I ______ go to bed late. I go at nine every night. | never | always | often | usually | Si va todas las noches a las nueve, nunca se acuesta tarde.
You ______ cross when the light is red. | mustn't | must | can | are | Mustn't = no debes, está prohibido.
You ______ wear a helmet on your bike. | must | mustn't | can't | don't | Must = debes.
I ______ at school yesterday. | was | were | am | is | Pasado de am: was.
They ______ in the park yesterday. | were | was | are | is | Pasado de are: were.
There ______ a storm last night. | was | were | is | are | Una tormenta, en pasado: was.
We ______ TV last night. | watched | watch | watches | watching | En pasado se añade -ed.
She ______ her friend yesterday. | helped | help | helps | helping | En pasado se añade -ed.
Did you play tennis? — Yes, I ______. | did | do | was | played | En pasado se responde con did.
The cinema is ______ the bank and the park. | between | next | under | on | Between = entre dos cosas.
The shop is next ______ the school. | to | of | at | in | Next to = al lado de.
Today is the ______ of May. (1) | first | one | once | third | Las fechas usan ordinales: first.
My class is on the ______ floor. (2) | second | two | twice | third | Ordinal de two: second.
She is ______ years old. (12) | twelve | twenty | two | twelfth | Doce = twelve. Twelfth es «duodécimo».
He runs ______. (rápido) | fast | quick | slowly | faster than | Fast sirve igual como adverbio.`);
const L4 = lee(`
# Last Saturday, Ben and his grandmother visited the zoo. The monkeys were funny, but Ben liked the penguins best. It rained in the afternoon, so they looked at the fish inside.
Which animals did Ben like best? | The penguins | The monkeys | The fish | The lions | «Ben liked the penguins best».
Why did they go inside? | Because it rained | Because it was late | Because Ben was tired | Because it was hot | «It rained…, so they looked at the fish inside».
Who went with Ben? | His grandmother | His sister | His teacher | His father | «Ben and his grandmother».
# The blue whale is the biggest animal in the world. It is longer than two buses. It eats very small animals called krill. It must come up to breathe because it isn't a fish.
What is the biggest animal? | The blue whale | The elephant | The bus | The shark | Biggest = el más grande.
What does it eat? | Very small animals | Big fish | Plants | People | Krill: animales muy pequeños.
Why does it come up? | To breathe | To eat | To sleep | To play | Breathe = respirar. Es un mamífero.
# Yesterday Emma lost her keys. She looked in her bag, under the sofa and in the kitchen. They weren't there. Then she heard a noise: the dog had them in his mouth!
What did Emma lose? | Her keys | Her bag | Her dog | Her phone | «Emma lost her keys».
Where were the keys? | In the dog's mouth | In the bag | Under the sofa | In the kitchen | «The dog had them in his mouth».
What did she hear? | A noise | A song | The phone | A car | «She heard a noise».
# SWIMMING POOL RULES. You must have a shower before you swim. You mustn't run near the water. Children under eight must be with an adult. The pool closes at seven o'clock.
What must you do before you swim? | Have a shower | Run | Eat | Close the pool | «You must have a shower before you swim».
Who must be with an adult? | Children under eight | Everybody | The teacher | Nobody | «Children under eight must be with an adult».
What time does it close? | At seven | At eight | At six | At ten | «The pool closes at seven o'clock».`);
const F5 = frases(`
I went to the beach last summer. | El verano pasado fui a la playa.
We didn't see the film. | No vimos la película.
What did you eat? | ¿Qué comiste?
I am going to visit my cousins. | Voy a visitar a mis primos.
Are you going to come? | ¿Vas a venir?
How much money have you got? | ¿Cuánto dinero tienes?
There aren't many chairs. | No hay muchas sillas.
He was sad because he lost his dog. | Estaba triste porque perdió a su perro.
It's too expensive. | Es demasiado caro.
Could you repeat that, please? | ¿Podrías repetirlo, por favor?
I think you are right. | Creo que tienes razón.
We had a great time. | Lo pasamos genial.
She wants to be a scientist. | Ella quiere ser científica.
Be careful! | ¡Ten cuidado!
I forgot my homework. | Se me olvidaron los deberes.`);
const G5 = fichas(`
I ______ to the park yesterday. | went | go | goes | going | Go es irregular: went.
______ you see the film? — Yes, I did. | Did | Do | Was | Have | Preguntas en pasado: did.
Did she ______ the letter? | write | wrote | writes | writing | Después de did, el verbo no cambia.
We didn't ______ the bus. | take | took | taking | takes | Después de didn't, el verbo no cambia.
I am going ______ a cake tomorrow. | to make | make | making | made | Planes: be going to + verbo.
They ______ going to play tomorrow. | are | is | am | be | They are going to.
How ______ sugar do you want? | much | many | some | any | El azúcar no se cuenta: much.
How ______ brothers have you got? | many | much | some | any | Los hermanos se cuentan: many.
I was hungry, ______ I ate a sandwich. | so | because | but | or | So = así que.
I ate a sandwich ______ I was hungry. | because | so | but | or | Because = porque.
I like tea, ______ I don't like coffee. | but | so | because | or | But = pero.
This soup is ______ hot. I can't eat it. | too | enough | much | many | Too = demasiado.
He gave ______ a present. (a mí) | me | I | my | mine | Después del verbo: me.
I saw ______ at the park. (a ellos) | them | they | their | theirs | Después del verbo: them.
This book is ______. (mío) | mine | my | me | I | Mine va solo, sin el nombre detrás.
She can sing very ______. | well | good | nice | better than | Well = bien. Good = bueno.`);
const L5 = lee(`
# Last summer, Nadia's family drove to the mountains. On the second day, their car broke down in a tiny village. They waited for three days, but they weren't bored: a farmer taught them to make cheese. Now they want to go back.
Why did they stay in the village? | Their car broke down | They were lost | It was snowing | They bought a house | Broke down = se averió.
What did they learn? | To make cheese | To drive | To climb | To fix cars | «A farmer taught them to make cheese».
How did they feel about the village? | They liked it | They hated it | They were bored | They were afraid | Quieren volver: les gustó.
# Dear Max, I'm sorry I missed your party. I had a terrible cold and I couldn't get out of bed. I'm much better now. Are you free on Friday? I'm going to bring you your present! Love, Eva.
Why didn't Eva go to the party? | She was ill | She forgot | She was angry | She was on holiday | Cold = resfriado.
What is she going to do on Friday? | Give Max his present | Have a party | Stay in bed | Buy a present | «I'm going to bring you your present».
What kind of text is it? | A letter | A recipe | A story | An advert | Empieza con «Dear Max» y acaba con su firma.
# Mary Anning was born in England in 1799. Her family was poor, so she looked for fossils on the beach and sold them. When she was about twelve, she and her brother found the skeleton of a huge sea animal. Scientists learnt a lot from her work.
Why did she sell fossils? | Because her family was poor | Because she hated them | Because they were heavy | Because she was famous | «Her family was poor, so she looked for fossils».
What did she find with her brother? | The skeleton of a sea animal | A treasure | A boat | A new beach | «The skeleton of a huge sea animal».
What kind of text is it? | A biography | A recipe | An advert | A letter | Cuenta la vida de una persona real.
# Next weekend our class is going to clean the beach. We are going to meet at ten o'clock at the bus stop. Bring gloves, a hat and a bottle of water. There aren't any shops there, so bring some food too.
What are they going to do? | Clean the beach | Go shopping | Play a match | Visit a farm | «Our class is going to clean the beach».
Why should they bring food? | Because there aren't any shops | Because it is cheap | Because it is cold | Because they are late | «There aren't any shops there».
Where are they going to meet? | At the bus stop | At the beach | At school | At the shop | «At the bus stop».`);
const F6 = frases(`
I will help you. | Te ayudaré.
It will be sunny tomorrow. | Mañana hará sol.
You should drink more water. | Deberías beber más agua.
I have never been to London. | Nunca he estado en Londres.
Have you ever ridden a horse? | ¿Has montado alguna vez a caballo?
I was sleeping when you called. | Estaba durmiendo cuando llamaste.
If it rains, we will stay at home. | Si llueve, nos quedaremos en casa.
That is the boy who won the race. | Ese es el chico que ganó la carrera.
I have already finished. | Ya he terminado.
She hasn't arrived yet. | Ella todavía no ha llegado.
What would you like to be? | ¿Qué te gustaría ser?
It is made of wood. | Está hecho de madera.
I'm looking forward to it. | Tengo muchas ganas.
Don't give up! | ¡No te rindas!
It doesn't matter. | No importa.`);
const G6 = fichas(`
I think it ______ tomorrow. | will rain | rained | raining | was raining | Para predecir el futuro: will + verbo.
Don't worry, I ______ help you. | will | am | did | have | Cuando te ofreces a ayudar: will.
You look ill. You ______ see a doctor. | should | shouldn't | did | are | Should = deberías.
You ______ eat so many sweets. | shouldn't | should | aren't | haven't | Shouldn't = no deberías.
I ______ watching TV when the phone rang. | was | were | am | did | Pasado continuo: was + -ing.
They ______ playing when it started to rain. | were | was | are | did | Con they: were + -ing.
Next year I ______ in 1.º ESO. | will be | was | am being | were | Next year es futuro: will + verbo.
______ you come to my party? — Yes, I will. | Will | Did | Were | Are | Se responde con la misma palabra: will.
We ______ be late. We have lots of time. | won't | will | didn't | aren't | Won't = will not.
She ______ be ten next month. | will | did | was | has | Next month es futuro: will.
You ______ brush your teeth before bed. | should | shouldn't | did | were | Should = deberías. Sirve para dar consejos.
______ I open the window? It's hot. | Should | Did | Was | Am | Should I…? pide un consejo u opinión.
We ______ make noise in the library. | shouldn't | should | will | are | Shouldn't = no deberíamos.
I like tennis, ______ my brother likes football. | but | because | so | or | But une dos ideas distintas.
Take an umbrella ______ it is raining. | because | so | but | or | Because dice por qué.
It was late, ______ we went home. | so | because | but | or | So dice lo que pasó por eso.
First we made the cake. ______ we ate it. | Then | Because | But | Or | Then = después. Sirve para contar en orden.
Do you want tea ______ milk? | or | but | so | because | Or = o. Da a elegir.
______ I was reading, my cat was sleeping. | While | So | But | Or | While = mientras: dos cosas a la vez.
What ______ you doing when I called? | were | was | did | are | Con you, en pasado: were + -ing.
We met five years ______. | ago | before that | since | for | Ago = hace, y va al final.`);
const L6 = lee(`
# Have you ever wondered why we see lightning before we hear thunder? They happen at the same moment, but light travels much faster than sound. If you count the seconds between them and divide by three, you will know how many kilometres away the storm is.
Why do we see lightning first? | Light is faster than sound | It happens before thunder | Thunder is louder | Our eyes are bigger | «Light travels much faster than sound».
You count nine seconds. How far is the storm? | About three kilometres | About nine kilometres | About one kilometre | About thirty kilometres | 9 ÷ 3 = 3 kilómetros.
What does «thunder» mean? | Trueno | Relámpago | Lluvia | Viento | Se oye después de la luz.
# Mia had been afraid of the sea since she was little. This year, her cousin Ravi taught her to float in a swimming pool first. In August, she put one foot in the water, then two. When the wave came, she didn't run. She laughed.
How did Mia change? | She stopped being afraid | She learnt to run | She left the beach | She became angry | Al final se ríe con la ola.
What did Ravi do? | He helped her step by step | He pushed her into the sea | He laughed at her | He stayed at home | Primero la piscina, después el mar.
Where did she learn to float? | In a swimming pool | In the sea | In a river | At school | «In a swimming pool first».
# Should children have homework every day? Leo thinks they shouldn't. "We need time to play and rest," he says. Amy doesn't agree. "A little homework helps you remember," she says. Their teacher has an idea: only ten minutes a day, and never at weekends.
What does Leo think? | Children need time to rest | Homework is easy | Weekends are boring | Teachers are wrong | «We need time to play and rest».
What does «agree» mean? | Estar de acuerdo | Enfadarse | Descansar | Recordar | Amy opina otra cosa: «doesn't agree».
What is the teacher's idea? | A short homework, not at weekends | No homework at all | Homework at weekends | More homework | «Only ten minutes a day, and never at weekends».
# In the future, we will probably use less plastic. Some shops already sell food without bags, and people bring their own boxes. If everyone does it, there will be less rubbish in the sea. It isn't difficult: you should start with one small change.
What do some people bring to the shop? | Their own boxes | More plastic | Food | Rubbish | «People bring their own boxes».
What will happen if everyone does it? | There will be less rubbish | Shops will close | Food will be expensive | The sea will be cold | «There will be less rubbish in the sea».
What advice does the writer give? | Start with a small change | Stop eating | Buy more bags | Never go shopping | «You should start with one small change».`);

// Cada tema: [nombre, preguntas, su guía en js/guias/]
// Temas añadidos a 3.º en la v3.38
const ESCUELA3 = fichas(`
We learn about animals and plants in ______. | Science | Maths | Music | P.E. | Science es Ciencias.
We add and subtract numbers in ______. | Maths | Art | English | Music | Add es sumar y subtract, restar.
We run and jump in ______. | P.E. | Art | Maths | Science | P.E. es Educación Física.
We draw and paint in ______. | Art | P.E. | Science | Maths | Draw es dibujar y paint, pintar.
We sing songs in ______. | Music | Maths | Science | P.E. | Sing es cantar.
What's your favourite subject? — My favourite subject is ______. | English | Monday | pizza | blue | Subject es asignatura.
We read books in the ______. | library | gym | kitchen | bathroom | Library es biblioteca. Librería es bookshop.
We play in the ______ at break time. | playground | classroom | library | office | Playground es el patio.
We have lunch in the ______. | canteen | library | corridor | gym | Canteen es comedor.
Do you have Maths today? — Yes, I ______. | do | does | am | have got | Se contesta con el mismo auxiliar: do.`);
const FAMILIA3 = fichas(`
My mother's brother is my ______. | uncle | aunt | cousin | grandfather | Uncle es tío.
My father's sister is my ______. | aunt | uncle | cousin | grandmother | Aunt es tía.
My uncle's daughter is my ______. | cousin | sister | aunt | mother | Cousin es primo o prima.
She has got ______ hair. (rizado) | curly | long | straight | short | Curly es rizado.
He has got ______ hair. (liso) | straight | curly | long | red | Straight es liso.
My grandad is 70. He is ______. | old | young | new | small | Old es mayor. Young es joven.
Eva is 1.20 m and Leo is 1.50 m. Leo is ______. | tall | short | old | thin | Tall es alto y short, bajo.
He can't see well. He wears ______. | glasses | gloves | a belt | boots | Glasses son gafas.
Sara loves her cat. ______ cat is black. | Her | His | My | Your | Her: de ella. His: de él.
Tom has got a sister. ______ sister is five. | His | Her | Its | Their | His: de él.
What does she look like? — She ______ | is tall. | likes pizza. | is at home. | is in May. | Pregunta cómo es por fuera.`);
const CASA3 = fichas(`
I sleep in my ______. | bedroom | kitchen | garage | bathroom | Bed es cama y bedroom, dormitorio.
Dad is cooking in the ______. | kitchen | bathroom | bedroom | garden | Cook es cocinar.
I have a shower in the ______. | bathroom | living room | kitchen | garage | Shower es ducha.
We watch TV in the ______. | living room | bathroom | garage | garden | Living room es salón.
There are flowers in the ______. | garden | fridge | bathroom | wardrobe | Garden es jardín.
The milk is in the ______. | fridge | bed | sofa | lamp | Fridge es nevera.
My clothes are in the ______. | wardrobe | oven | sink | fridge | Wardrobe es armario.
The cat is ______ the table. (debajo de) | under | on | in | behind | Under es debajo de.
The ball is ______ the door. (detrás de) | behind | in front of | on | under | Behind es detrás de.
The lamp is ______ the sofa. (al lado de) | next to | under | in | behind | Next to es al lado de.
There ______ two bedrooms in my house. | are | is | am | has | Son dos: there are.`);
const COMIDA3 = fichas(`
What would you like? — I'd like ______, please. | a sandwich | Monday | a pencil case | sunny | I'd like es «me gustaría» o «quiero».
Would you like some juice? — Yes, ______. | please | sorry | goodbye | hello | Para aceptar: Yes, please.
Would you like more rice? — No, ______. | thank you | please | sorry | hello | Para decir que no: No, thank you.
In the morning I have ______. | breakfast | dinner | lunch | supper | Breakfast es desayuno.
In the evening we have ______. | dinner | breakfast | a break | school | Dinner es cena.
Carrots and tomatoes are ______. | vegetables | drinks | sweets | meat | Vegetables son verduras.
Water and milk are ______. | drinks | fruit | meat | vegetables | Drinks son bebidas.
I'm ______. I want a sandwich. | hungry | thirsty | tired | cold | Hungry: con hambre.
I'm ______. I want some water. | thirsty | hungry | hot dog | sad | Thirsty: con sed.
There ______ some bread on the table. | is | are | am | have | Bread no se cuenta: is.
Apples are good for you. They are ______. | healthy | noisy | dangerous | wooden | Healthy es sano.`);
const CAN3 = fichas(`
A fish can ______. | swim | fly | read | talk | Swim es nadar.
A bird can ______. | fly | drive | write | cook | Fly es volar.
A baby can't ______. | drive a car | cry | sleep | drink milk | Can't es no puede.
Can you ride a bike? — Yes, I ______. | can | am | do | have | Se contesta con can.
Can penguins fly? — No, they ______. | can't | aren't | don't like | haven't | Los pingüinos nadan, pero no vuelan.
She can ______ the guitar. | play | ride | read | swim | Tocar un instrumento es play.
I can ______ a horse. | ride | play | drive | fly | Montar a caballo es ride.
We play ______ with a ball and our feet. | football | tennis | chess | cards | Foot es pie.
You need a racket to play ______. | tennis | football | basketball | chess | Racket es raqueta.
In my free time I like ______. | reading | read to | books read | am reading | Después de like: verbo en -ing.`);
const OFICIO3 = fichas(`
A ______ works in a hospital. | nurse | farmer | pilot | baker | Nurse es enfermera o enfermero.
A ______ flies planes. | pilot | cook | vet | singer | Pilot es piloto.
A ______ helps sick animals. | vet | dentist | driver | builder | Vet es veterinaria o veterinario.
A ______ puts out fires. | firefighter | teacher | baker | waiter | Fire es fuego.
A ______ makes bread. | baker | farmer | nurse | painter | Bread es pan.
A ______ grows vegetables. | farmer | pilot | dentist | actor | Grow es cultivar.
A ______ builds houses. | builder | singer | cook | teacher | Build es construir.
What does she do? — She's a ______. | doctor | tall | kitchen | Tuesday | What does she do? pregunta en qué trabaja.
A teacher works in a ______. | school | farm | ship | bakery | School es colegio.
What do you want to be? — I want to be ______. | an artist | in London | nine | hungry | Quiero ser…
He ______ a bus. | drives | flies | rides | sails | Conducir un autobús es drive.`);
const CIUDAD3 = fichas(`
You buy medicine at the ______. | chemist's | bakery | library | cinema | Medicine son medicinas.
You see films at the ______. | cinema | museum | bank | chemist's | Film es película.
You see old things at the ______. | museum | supermarket | bus stop | bank | Old things son cosas antiguas.
You wait for the bus at the ______. | bus stop | airport | park | bakery | Bus stop es parada de autobús.
You take a plane at the ______. | airport | station | cinema | school | Plane es avión.
Where is the bank? — Go ______. (todo recto) | straight on | left | right | back | Straight on es todo recto.
______ left at the park. | Turn | Go to | Play | Open | Turn es girar.
Excuse me, ______ is the station? | where | who | when | what | Where pregunta dónde.
The park is ______ the school. (enfrente de) | opposite | under | in | between | Opposite es enfrente de.
You buy fruit at the ______. | market | cinema | hospital | library | Market es mercado.
Cross the ______ at the green light. | street | river | table | bed | Street es calle.`);
const TIENDA3 = fichas(`
Can I help you? — Yes, I'd like ______. | a T-shirt | at home | on Monday | tall | Can I help you? es «¿le puedo ayudar?».
______ is it? — It's five pounds. | How much | How many | How old | How tall | How much pregunta el precio.
How much are the shoes? — ______ twenty pounds. | They're | It's | He's | I'm | Shoes son varios: they're.
In the UK people pay with ______. | pounds | euros only | dollars | leaves | La libra es la moneda del Reino Unido.
It's cold. I'm wearing a ______. | scarf | swimsuit | T-shirt | cap for the sun | Scarf es bufanda.
It's sunny. I'm wearing ______. | sunglasses | gloves | a scarf | a coat | Sunglasses son gafas de sol.
I wear ______ on my feet. | socks | gloves | a hat | a shirt | Socks son calcetines.
I wear ______ on my hands. | gloves | socks | trousers | boots | Gloves son guantes.
These trousers are too ______. I need a big size. | small | big | long ago | cheap | Too small: demasiado pequeños.
What are you wearing? — I'm wearing ______. | a blue skirt | in the park | very well | at seven | Wear es llevar puesto.
Here's your change. — ______ | Thank you. | Good night. | I'm nine. | It's a cat. | Change es el cambio.`);
const VIAJE3 = fichas(`
I go to school ______ bus. | by | in the | with | at | Con los transportes: by bus, by car, by train.
I go to school ______ foot. | on | by | in | with | Andando se dice on foot.
A ______ has got two wheels and no engine. | bike | car | train | plane | Wheels son ruedas y engine, motor.
A ______ travels on water. | ship | train | bus | bike | Ship es barco.
A ______ travels on rails. | train | plane | ship | taxi | Rails son raíles.
A plane is ______ than a car. | faster | slower | smaller | shorter | Faster: más rápido.
How do you go to school? — ______ | By car. | At nine. | With my book. | It's Monday. | How pregunta cómo.
We are going to the beach. We need ______. | a towel | a snowman | boots for snow | a desk | Towel es toalla.
In the mountains we can see ______. | snow | the sea floor | sharks | a classroom | Snow es nieve.
Frogs live near the ______. | river | desert | road | roof | River es río.
A lion lives in ______. | Africa | the sea | my kitchen | the sky | África también se escribe con mayúscula.`);
const ANIMAL3 = fichas(`
It's grey and big. It's got a long nose. It's ______. | an elephant | a mouse | a parrot | a snake | Grey es gris.
It's got eight legs. It's ______. | a spider | a cat | a bird | a fish | Eight es ocho.
It's long and it hasn't got legs. It's ______. | a snake | a horse | a duck | a frog | Hasn't got es no tiene.
It's green and it can jump. It's ______. | a frog | a cow | a shark | a bear | Jump es saltar.
A giraffe has got a long ______. | neck | tail feather | wing | shell | Neck es cuello.
A bird has got two ______. | wings | tails | noses | horns | Wings son alas.
A tortoise has got a hard ______. | shell | wing | feather | fin | Shell es caparazón.
Cows eat ______. | grass | meat | fish | bread | Grass es hierba.
Lions eat ______. | meat | grass | leaves | flowers | Meat es carne.
A rabbit is ______ than a horse. | smaller | bigger | taller | longer | Smaller: más pequeño.
Bats sleep in the ______ and fly at night. | day | night | evening school | winter sea | Day es día.`);
const FECHA3 = fichas(`
The first month of the year is ______. | January | March | June | December | Month es mes.
The second month is ______. | February | January | April | May | Second es segundo.
The third letter of the alphabet is ______. | C | B | D | A | Third es tercero.
The day after the fourth is the ______. | fifth | third | sixth | first | Fifth es quinto.
Christmas is in ______. | December | August | May | March | Christmas es Navidad.
In Spain, summer is hot. It's in ______. | July | January | February | November | Summer es verano.
Leaves fall from the trees in ______. | autumn | spring | summer | July | Autumn es otoño.
1st is ______. | first | one | once | third | 1st es first.
2nd is ______. | second | two | twice | first | 2nd es second.
My birthday is ______ 5th May. | on | in | at | by | Con un día concreto: on.`);
const SONIDO3 = fichas(`
Which word rhymes with «cake»? | lake | cat | milk | clock | Cake y lake acaban igual.
Which word rhymes with «tree»? | sea | tea bag | train | red | Suenan igual al final, aunque se escriben distinto.
Which word rhymes with «moon»? | spoon | man | mouse | book | Moon es luna y spoon, cuchara.
Which word rhymes with «night»? | light | nine | neck | nut | La «gh» no suena.
Which word rhymes with «bear»? | chair | ear | beer mat | bed | Se escriben distinto y suenan igual al final.
Which word starts with the sound of «ship»? | shoe | chip | sun | jam | Sh suena como al pedir silencio.
Which word starts with the sound of «cheese»? | chair | sheep | key | juice | Ch suena como en «chocolate».
Which word starts with a silent letter? | knife | kite | king | kitchen | La k de knife no suena.
Which word starts with the sound of «three»? | thumb | tree | two | tea | Pon la lengua entre los dientes.`);
const CULTURA3 = fichas(`
Big Ben is in ______. | London | Paris | New York | Dublin | Big Ben es la campana de una torre muy famosa.
What colour are London's famous buses? | Red | Green | Yellow | Blue | Muchos tienen dos pisos.
In the UK, cars drive on the ______. | left | right | pavement | grass | Al revés que en España.
People speak English in ______. | Australia | Italy | Portugal | Greece | También en Irlanda, Canadá o Nueva Zelanda.
The Statue of Liberty is in ______. | New York | London | Sydney | Madrid | Está en Estados Unidos.
Kangaroos live in ______. | Australia | Scotland | Canada | Ireland | Viven en Australia y cerca de allí.
Saint Patrick's Day is a big party in ______. | Ireland | Spain | Australia only | Italy | Es el 17 de marzo y la gente se viste de verde.
Pancake Day is before Easter. People eat ______. | pancakes | turkey | paella | soup | Pancakes son tortitas.
Bonfire Night in the UK is in ______. | November | June | April | August | Es el 5 de noviembre, con hogueras y fuegos artificiales.`);
// Temas añadidos a 1.º en la v3.36
const COLORES1 = fichas(`
What colour is a banana? It's ______. | yellow | blue | pink | black | Los plátanos son amarillos.
What colour is grass? It's ______. | green | red | white | pink | Grass es hierba.
What colour is snow? It's ______. | white | green | red | brown | Snow es nieve.
What colour is a tomato? It's ______. | red | blue | black | white | Los tomates maduros son rojos.
What colour is the sky on a sunny day? It's ______. | blue | green | pink | brown | Sky es cielo.
It's round. It's a ______. | circle | square | triangle | dog | Round es redondo.
It's got three sides. It's a ______. | triangle | circle | square | ball | Three es tres: tres lados.
A window is often a ______. | square | circle | triangle | cat | Square es cuadrado.`);
const CUERPO1 = fichas(`
I see with my ______. | eyes | ears | hands | feet | Eyes son los ojos.
I hear with my ______. | ears | eyes | nose | legs | Ears son las orejas.
I smell with my ______. | nose | mouth | hands | feet | Nose es la nariz.
I eat with my ______. | mouth | ears | nose | feet | Mouth es la boca.
I walk with my ______. | feet | hands | eyes | ears | Feet son los pies.
I've got two ______. | hands | nose | mouth | head | Tenemos dos manos: hands.
I've got one ______. | nose | eyes | ears | hands | Solo tenemos una nariz.
Touch your ______! (la cabeza) | head | foot | hand | mouth | Head es cabeza.
I've got ten ______. | fingers | eyes | ears | mouths | Fingers son los dedos de las manos.`);
const FAMILIA1 = fichas(`
This is my ______. (mi madre) | mother | father | brother | dog | Mother es madre. También se dice mum.
This is my ______. (mi padre) | father | mother | sister | cat | Father es padre. También se dice dad.
This is my ______. (mi hermana) | sister | brother | father | bird | Sister es hermana.
This is my ______. (mi hermano) | brother | sister | mother | fish | Brother es hermano.
This is my ______. (mi abuela) | grandmother | brother | father | teacher | Grandmother es abuela. También se dice grandma.
She is my mother. She is a ______. | woman | man | boy | dog | Woman es mujer.
He is my brother. He is a ______. | boy | girl | mother | cat | Boy es chico.
— Who is this? — ______ | It's my mum. | It's blue. | I'm six. | It's a pen. | Who pregunta quién es.`);
const PERMISO1 = frases(`
Can I play, please? | ¿Puedo jugar, por favor?
Can I have a pencil? | ¿Me das un lápiz?
Yes, of course. | Sí, claro.
I'm sorry. | Lo siento.
Can you help me? | ¿Me ayudas?
Here you are. | Aquí tienes.
Listen! | ¡Escucha!
Wash your hands. | Lávate las manos.
Let's play! | ¡Vamos a jugar!
See you tomorrow. | Hasta mañana.
It's my turn. | Me toca a mí.`);
const CUANTOS1 = fichas(`
How many legs has a dog got? | Four | Two | Six | One | Four es cuatro.
How many legs has a bird got? | Two | Four | Three | Ten | Two es dos.
How many eyes have you got? | Two | One | Four | Five | Eyes son ojos.
How many days are there in a week? | Seven | Five | Ten | Two | Days son días y week, semana.
How many wheels has a bike got? | Two | Four | Three | Six | Wheels son ruedas y bike, bici.
How many wheels has a car got? | Four | Two | One | Ten | Car es coche.
One cat, two ______. | cats | cat | cates | dog | Si hay varios, se añade -s.
One and one is ______. | two | three | one | four | Uno y uno son dos.
Two and three is ______. | five | four | six | two | Dos y tres son cinco.
Ten, nine, eight, ______! | seven | six | ten | one | Vamos hacia atrás.`);
const DIAS1 = fichas(`
Monday, ______, Wednesday. | Tuesday | Sunday | Friday | Saturday | Lunes, martes, miércoles.
Friday, ______, Sunday. | Saturday | Monday | Tuesday | Thursday | Viernes, sábado, domingo.
After Sunday comes ______. | Monday | Friday | Tuesday | Saturday | Después del domingo va el lunes.
Look! The sun is in the sky. It's ______. | sunny | rainy | night | cold | Sunny viene de sun, sol.
Take your umbrella! It's ______. | rainy | sunny | hot | blue | Umbrella es paraguas.
Brrr! It's ______. | cold | hot | sunny | green | Cold es frío.
I'm at the beach. It's ______! | hot | cold | snowy | night | Beach es playa.
I sleep at ______. | night | school | sun | morning | Dormimos por la noche: at night.`);
const FIESTASI1 = fichas(`
It's your birthday! What do people say? | Happy birthday! | Good night! | Goodbye! | Sorry! | Es «feliz cumpleaños».
It's 25th December. What do you say? | Merry Christmas! | Happy birthday! | Good night! | Please! | Christmas es Navidad.
On Halloween you see a ______. | pumpkin | beach | bike | fish | Pumpkin es calabaza.
At a birthday party there is a ______. | cake | bed | school | bus | Cake es tarta.
Father Christmas brings ______. | presents | rain | homework | shoes | Presents son regalos.
What colour is Father Christmas's coat? | Red | Blue | Green | Black | Va de rojo.
Easter in the UK: children look for ______. | eggs | cars | hats | books | En Pascua buscan huevos de chocolate.`);
// Temas añadidos a 2.º en la v3.35
const CLASE2 = frases(`
Listen, please. | Escucha, por favor.
Look at the board. | Mira la pizarra.
Close the door. | Cierra la puerta.
Put your hand up. | Levanta la mano.
Write your name. | Escribe tu nombre.
Colour the star. | Colorea la estrella.
Come here, please. | Ven aquí, por favor.
Line up. | Poneos en fila.
Be quiet, please. | Silencio, por favor.
Can I go to the toilet? | ¿Puedo ir al baño?
I'm sorry. | Lo siento.
I don't understand. | No lo entiendo.
Can you repeat, please? | ¿Puedes repetir, por favor?`);
const GUSTOS2 = fichas(`
— Do you like apples? — Yes, I ______. | do | am | can | like | Se contesta con la misma palabra: do.
— Do you like fish? — No, I ______. | don't | not | isn't | am not | Para decir que no: I don't.
______ you like milk? | Do | Are | Is | Have | La pregunta empieza por Do.
I ______ pizza. It's my favourite food! | like | don't like | am | can | Si es tu comida favorita, te gusta: like.
I ______ carrots. Yuck! | don't like | like | am | can | «Yuck!» quiere decir «¡qué asco!».
— What's your favourite colour? — ______ | It's blue. | It's a dog. | I'm seven. | Yes, I do. | Pregunta por un color.
— What's your favourite food? — ______ | It's pizza. | It's green. | I'm fine. | It's Monday. | Pregunta por una comida.
Can I have some ______, please? I'm thirsty. | water | bread | cheese | a book | Thirsty quiere decir que tienes sed.
I'm hungry. Can I have a ______? | sandwich | pencil | chair | car | Hungry quiere decir que tienes hambre.
Which one is a fruit? | banana | bread | milk | cheese | Banana es una fruta.
Which one is a drink? | juice | cake | egg | rice | Juice es zumo: se bebe.`);
const TIEMPOI = fichas(`
— What's the weather like? — It's ______. (sol) | sunny | rainy | cold | snowy | Sun es sol y sunny, soleado.
— What's the weather like? — It's ______. (lluvia) | rainy | sunny | hot | windy | Rain es lluvia y rainy, lluvioso.
It's ______. Take your umbrella. | raining | sunny | hot | Monday | Umbrella es paraguas.
It's very cold. Put on your ______. | coat | T-shirt | sunglasses | swimsuit | Coat es abrigo.
It's very hot. Let's go to the ______! | beach | bed | snow | classroom | Beach es playa.
In winter it is ______. | cold | hot | green | funny | Winter es invierno.
In summer it is ______. | hot | cold | snowy | sad | Summer es verano.
I sleep at ______. | night | morning | noon | lunch | At night quiere decir «por la noche».
Good ______! It's 8 o'clock and I'm going to school. | morning | night | evening | bye | Por la mañana: good morning.
There is white snow. I can make a ______. | snowman | sandcastle | cake | boat | Snowman es muñeco de nieve.
It's dark and the moon is in the sky. It's ______. | night | day | morning | summer | La luna se ve sobre todo de noche.`);
const DESCRIBE2 = fichas(`
It's a ______. (una pelota roja) | red ball | ball red | red balls | ball | En inglés el color va delante.
It's a ______. (un perro grande) | big dog | dog big | small dog | dogs big | En inglés, cómo es va delante: big dog.
I've got ______. (ojos azules) | blue eyes | eyes blue | blues eyes | a blue eye | Blue va delante y no lleva -s.
An elephant is ______. | big | small | a bird | blue | Los elefantes son grandes.
A mouse is ______. | small | big | tall | a fish | Los ratones son pequeños.
She's got ______. (pelo largo) | long hair | hair long | short hair | long hairs | Long es largo y va delante.
One dog, two ______. | dogs | dog | doges | dogies | Para varios se añade -s.
It's got four legs and it says «miaow». It's a ______. | cat | dog | bird | fish | Miaow es miau.
It's yellow and it says «quack». It's a ______. | duck | cow | horse | cat | Los patos dicen quack.
It's got two wings and it can fly. It's a ______. | bird | rabbit | horse | pig | Wings son alas.
It's long and it's got no legs. It's a ______. | snake | cat | horse | chicken | Snake es serpiente.`);
const RUTINA2 = frases(`
I get up. | Me levanto.
I have breakfast. | Desayuno.
I brush my teeth. | Me cepillo los dientes.
I wash my hands. | Me lavo las manos.
I go to school. | Voy al colegio.
I have lunch. | Como al mediodía.
I play with my friends. | Juego con mis amigos.
I do my homework. | Hago los deberes.
I have dinner. | Ceno.
I read a story. | Leo un cuento.
I go to bed. | Me voy a la cama.`);
const SONIDOS2 = banco(`
Which word rhymes with «cat»? | hat | dog | cup | sun | Cat y hat acaban igual.
Which word rhymes with «dog»? | frog | cat | pig | duck | Dog y frog acaban igual.
Which word rhymes with «sun»? | run | sea | moon | sit | Sun y run acaban igual.
Which word rhymes with «red»? | bed | blue | book | ball | Red y bed acaban igual.
Which word rhymes with «car»? | star | cat | bus | train | Car y star acaban igual.
Which word rhymes with «ten»? | pen | two | tin | nine | Ten y pen acaban igual.
Which word rhymes with «big»? | pig | bag | dog | small | Big y pig acaban igual.
Which word starts like «sun»? | sea | shoe | cat | zoo | Sun y sea empiezan con el mismo sonido.
Which word starts like «fish»? | four | three | wish | dish | Fish y four empiezan con f.
Which word starts like «ship»? | shoe | sun | car | chair | Ship y shoe empiezan con sh, como cuando pides silencio.
Which word starts like «chair»? | cheese | shoe | car | key | Chair y cheese empiezan con ch.`);
const sonidos2 = () => ({ ...SONIDOS2(), ...EN, oir: false });
const NOTAS2 = fichas(`
What do you write on a birthday card? | Happy birthday! | Good night! | Sit down! | I'm fine. | Es ¡feliz cumpleaños!
What do people say on 25th December? | Merry Christmas! | Happy birthday! | Good morning! | Happy Halloween! | Es ¡feliz Navidad!
What do children say on 31st October at the door? | Trick or treat! | Merry Christmas! | Good night! | Thank you! | Es «truco o trato», en Halloween.
What do people say on 1st January? | Happy New Year! | Happy birthday! | Goodbye! | Happy Halloween! | Es ¡feliz año nuevo!
How do you start a letter to Tom? | Dear Tom, | Bye, Tom | Love, Tom | I'm Tom | Dear quiere decir «querido».
How do you finish a letter to your grandma? | Love, Ana | Dear Ana | Hello, Ana | What's Ana? | Love, al final, es «con cariño».
«Milk, bread, eggs, apples.» What is it? | A shopping list | A birthday card | A story | A song | Shopping list es lista de la compra.
«Party! Saturday, 5 o'clock. Please come!» What is it? | An invitation | A shopping list | A story | A menu | Te invitan a una fiesta: party.
Where do many people speak English? | In the United Kingdom | In Portugal | In Italy | In France | También en Irlanda, Estados Unidos o Australia.
«No running!» What can't you do? | Run | Walk | Sit | Listen | No running quiere decir «prohibido correr».`);
const MESES2 = fichas(`
Monday, Tuesday, ______. | Wednesday | Sunday | Friday | January | Lunes, martes, miércoles.
Thursday, Friday, ______. | Saturday | Monday | Tuesday | March | Jueves, viernes, sábado.
January, February, ______. | March | May | Sunday | July | Enero, febrero, marzo.
April, May, ______. | June | August | Monday | January | Abril, mayo, junio.
October, November, ______. | December | September | Friday | March | Octubre, noviembre, diciembre.
Christmas is in ______. | December | August | June | April | Navidad es en diciembre.
There is no school on Saturday and ______. | Sunday | Monday | Tuesday | May | El fin de semana son el sábado y el domingo.
A ball is a ______. | sphere | square | cube | triangle | Sphere es esfera.
It's got three sides. It's a ______. | triangle | circle | square | star | Sides son lados: el triángulo tiene tres.
It's got four sides, all the same. It's a ______. | square | circle | triangle | star | Es el cuadrado.
A clock is often a ______. | circle | triangle | star | month | Circle es círculo.`);
export const INGLES = [
  { nombre: 'Saludos, colores, mi cuerpo y números', temas: [['frases útiles', F1, 'frases1', MIN], ['saludos y preguntas', D1, 'saludos', MIN], ['números', numeros(1, 10), 'numeros', MIN], ['colores y formas', COLORES1, 'colores1', MIN], ['mi cuerpo', CUERPO1, 'cuerpo1', MIN], ['mi familia', FAMILIA1, 'familia1', MIN]] },
  { nombre: 'Pedir, contar y lo que me gusta', temas: [['frases útiles', F1, 'frases1', MIN], ['saludos y preguntas', D1, 'saludos', MIN], ['números', numeros(1, 12), 'numeros', MIN], ['pedir y ayudar', PERMISO1, 'permiso1', MIN], ['how many…?', CUANTOS1, 'cuantos1', MIN], ['los días y el tiempo', DIAS1, 'dias1', MIN], ['a, an, me gusta', G1, 'aAn', MIN], ['las fiestas', FIESTASI1, 'fiestasI1', DES], ['números hasta 20', numeros(11, 20), 'numeros20', EXT]] },
  { nombre: 'En clase, gustos, am, is, are', temas: [['frases útiles', F2, 'frases2', MIN], ['números', numeros(1, 20), 'numeros', MIN], ['en clase, en inglés', CLASE2, 'clase2', MIN], ['am, is, are', toBe, 'toBe', MIN], ['can, there is, in/on', G2, 'puedoHay', MIN], ['do you like…?', GUSTOS2, 'gustos2', MIN], ['mi día', RUTINA2, 'rutina2', MIN], ['rimas y sonidos', sonidos2, 'sonidos2', DES]] },
  { nombre: 'Tengo, cómo es y el tiempo que hace', temas: [['have got', haveGot, 'haveGot', MIN], ['can, there is, in/on', G2, 'puedoHay', MIN], ['frases útiles', F2, 'frases2', MIN], ['big dog, blue eyes', DESCRIBE2, 'describe2', MIN], ['sol, lluvia, día y noche', TIEMPOI, 'tiempo2', MIN], ['lectura', L2, 'lectura1', MIN], ['días, meses y formas', MESES2, 'meses2', MIN], ['fiestas y notas', NOTAS2, 'notas2', MIN], ['números hasta 50', numeros(20, 50), 'numeros50', EXT]] },
  { nombre: 'Lo que hago cada día, mi casa y mi familia', temas: [['rutinas (-s)', presente, 'rutinas', MIN], ['do, does, preguntas', G3, 'preguntas3', MIN], ['frases útiles', F3, 'frases3', MIN], ['números', numeros(20, 100), 'numeros100', MIN], ['plurales', plural, 'plurales', MIN], ['las asignaturas y el cole', ESCUELA3, 'escuelaI3', MIN], ['mi familia y cómo es', FAMILIA3, 'familiaI3', MIN], ['mi casa', CASA3, 'casaI3', MIN], ['pedir de comer', COMIDA3, 'comidaI3', MIN], ['can, can\'t y deportes', CAN3, 'canI3', MIN], ['rimas y sonidos', SONIDO3, 'sonidosI3', DES]] },
  { nombre: 'Lo que hago ahora, la hora y la ciudad', temas: [['lo que pasa ahora (-ing)', continuo, 'ahora', MIN], ['la hora', hora, 'horas', MIN], ['do, does, preguntas', G3, 'preguntas3', MIN], ['frases útiles', F3, 'frases3', MIN], ['lectura', L3, 'lectura2', MIN], ['los trabajos', OFICIO3, 'oficiosI3', MIN], ['la ciudad y el camino', CIUDAD3, 'ciudadI3', MIN], ['comprar y vestirse', TIENDA3, 'tiendaI3', MIN], ['viajar', VIAJE3, 'viajeI3', MIN], ['animales: cómo son', ANIMAL3, 'animalesI3', MIN], ['fechas y puestos', FECHA3, 'fechasI3', DES], ['países donde se habla inglés', CULTURA3, 'culturaI3', EXT]] },
  { nombre: 'Más grande que y must', temas: [['comparar (-er, more)', comparativo, 'comparar'], ['must, was, -ed', G4, 'reglasPasado'], ['frases útiles', F4, 'frases4'], ['plurales', plural, 'plurales']] },
  { nombre: 'El más grande y el pasado', temas: [['el más… (-est, most)', superlativo, 'elMas'], ['must, was, -ed', G4, 'reglasPasado'], ['frases útiles', F4, 'frases4'], ['lectura', L4, 'lectura3']] },
  { nombre: 'Verbos irregulares en pasado', temas: [['pasados irregulares', irregular, 'irregulares'], ['pasado, planes y conectores', G5, 'pasadoPlanes'], ['frases útiles', F5, 'frases5'], ['lectura', L4, 'lectura3']] },
  { nombre: 'Planes, cantidades y porqués', temas: [['pasado, planes y conectores', G5, 'pasadoPlanes'], ['pasados irregulares', irregular, 'irregulares'], ['frases útiles', F5, 'frases5'], ['lectura', L5, 'lectura4']] },
  { nombre: 'Futuro, consejos y conectores', temas: [['will, should y conectores', G6, 'futuro'], ['frases útiles', F6, 'frases6'], ['pasados irregulares', irregular, 'irregulares'], ['lectura', L5, 'lectura4']] },
  { nombre: 'Frases largas y lectura', temas: [['will, should y conectores', G6, 'futuro'], ['frases útiles', F6, 'frases6'], ['lectura', L6, 'lectura4'], ['comparar (-er, more)', comparativo, 'comparar']] },
];
