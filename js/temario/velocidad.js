// Lo que se lee de un vistazo en la Lectura diaria (v4.34), en tres grupos: 1.º, 2.º y 3.º, y de 4.º a 6.º.
// PALABRAS: grupos de palabras que se confunden al leer deprisa. FRASES: la frase | la pregunta | la respuesta | otras dos.
const grupos = s => s.trim().split('\n').map(x => x.trim().split(' '));
const frases = s => s.trim().split('\n').map(x => { const [frase, prompt, ...options] = x.split('|').map(y => y.trim()); return { frase, prompt, correct: options[0], options }; });

export const PALABRAS = [grupos(`
casa cosa capa caza
pato gato rato dato
mesa misa masa pesa
luna lona lana lupa
pala bala sala tala
dedo dado codo todo
pino vino pipa piña
mano mono moño mapa
boca bota bola loca
sapo sopa saco sano
rosa risa ropa roca
nube nudo nuca nunca
tren tres tras traje
pan pez paz par
sol sal son sur
bebé debe dedo bebo
foca foto fosa foco
vaca vaso vela vara
lobo bolo lodo loro
silla sello silbo sigla
perro pero puerro perra
moto mota nota rota
pera para pesa pelo
cama cana cara cala
nido niño nada nudo
barco barro banco blanco
torre corre torta toro
uva uña una ola`), grupos(`
blanco banco barco bronce
playa plaza placa plata
globo golpe globos gloria
brazo trazo brasa abrazo
cuento cuenta cuerno puente
primo prisa plomo primero
fresa frase fresca freno
puerta puerto huerta puerco
camino camión camisa cocina
planta plancha pantalla palanca
tigre trigo triste tierra
sombra sobra siembra sombrero
pradera primera pared piedra
regla reglas negra regalo
grillo brillo grito gritos
paloma pomada palmera palma
dragón tragón ratón cartón
cabra cobra cabaña cabeza
estrella estrecha estrena escuela
ventana ventaja ventanas venta
cuadro cuarto cuatro cuadra
semilla sencilla semana sombrilla
trabajo trabajos trapecio tablero
espejo espeso esponja especie
naranja naranjo granja naranjas
pájaro pájara jarra pijama
hombre hambre hombro nombre
lluvia lluvias llave novia`), grupos(`
comprobar comprar comparar compartir
aprender emprender prender comprender
experiencia existencia experimento excelencia
conversación conservación conversión observación
atención intención tensión tentación
producto producción conducto protector
adaptar adoptar aceptar apartar
infectar infestar inyectar insertar
prejuicio perjuicio prefijo perfecto
relevante relajante relevo elegante
absorber absolver observar abstener
especie especia espacio espeso
respeto respecto reflejo repleto
desecho deshecho despacho derecho
estático estético elástico escéptico
inventar inventor invertir intentar
corriente creciente cociente corrientes
actitud aptitud altitud amplitud
costumbre certidumbre cumbre costura
transporte transparente trasplante transformar
personaje porcentaje peregrinaje personajes
revolver resolver devolver remover
submarino subterráneo submarinos subasta
distinto distante instinto distintivo
estación estaciones estacionar extensión
literatura literario temperatura criatura
diferente diferencia deferente indiferente
horizonte horizontal horóscopo orientar`)];

export const FRASES = [frases(`
El gato duerme en la cama. | ¿Dónde duerme? | En la cama | En la mesa | En el patio
Ana come una pera. | ¿Qué come? | Una pera | Una uva | Un pan
El pato nada en el río. | ¿Qué hace el pato? | Nada | Come | Vuela
Papá lava el coche. | ¿Qué lava? | El coche | El perro | La ropa
Hoy hace mucho sol. | ¿Qué tiempo hace? | Hace sol | Llueve | Nieva
La vaca come hierba. | ¿Quién come? | La vaca | El toro | La cabra
Mi gorro es azul. | ¿De qué color es? | Azul | Rojo | Verde
Leo tiene seis años. | ¿Cuántos años tiene? | Seis | Siete | Cinco
La luna sale de noche. | ¿Cuándo sale? | De noche | De día | Por la tarde
El pez vive en el mar. | ¿Dónde vive? | En el mar | En el río | En casa
Eva salta en el patio. | ¿Qué hace Eva? | Salta | Canta | Pinta
El perro busca su pelota. | ¿Qué busca? | Su pelota | Su hueso | Su cama
La sopa está fría. | ¿Cómo está? | Fría | Rica | Salada
Mi tío toca la flauta. | ¿Quién toca? | Mi tío | Mi primo | Mi tía
Hay dos patos en el lago. | ¿Cuántos hay? | Dos | Tres | Doce
El tren es muy largo. | ¿Cómo es el tren? | Largo | Lento | Viejo`), frases(`
La niña guardó las llaves debajo del felpudo. | ¿Dónde están las llaves? | Debajo del felpudo | Debajo de la mesa | En el bolsillo
El jueves iremos al zoo con los abuelos. | ¿Cuándo irán? | El jueves | El viernes | El lunes
Mi hermana pequeña perdió un zapato en la playa. | ¿Qué perdió? | Un zapato | Un sombrero | Un cubo
El panadero se levanta a las cuatro. | ¿A qué hora se levanta? | A las cuatro | A las cinco | A las siete
La tortuga cruzó el jardín muy despacio. | ¿Cómo cruzó? | Despacio | Deprisa | De lado
Marcos lee un cuento de piratas en el sofá. | ¿De qué es el cuento? | De piratas | De dragones | De fantasmas
Después de la lluvia salió el arcoíris. | ¿Qué salió? | El arcoíris | El sol | Un caracol
El zorro escondió la comida bajo las hojas. | ¿Quién escondió comida? | El zorro | El lobo | La ardilla
La carta llegó dos días tarde. | ¿Cuándo llegó? | Dos días tarde | Dos días antes | Doce días tarde
Mi abuelo cultiva tomates y pimientos. | ¿Qué cultiva? | Tomates y pimientos | Patatas y pimientos | Tomates y pepinos
El autobús número siete va al centro. | ¿Qué número va al centro? | El siete | El seis | El diecisiete
Paula nunca olvida regar las plantas. | ¿Qué hace Paula? | Las riega siempre | Se olvida de regarlas | Las riega a veces
El búho duerme de día y caza de noche. | ¿Cuándo caza? | De noche | De día | Al mediodía
Pusieron un puente de madera sobre el arroyo. | ¿De qué es el puente? | De madera | De piedra | De hierro
A Óscar le gusta más el verano que el invierno. | ¿Qué prefiere? | El verano | El invierno | La primavera
La película empieza dentro de diez minutos. | ¿Cuánto falta? | Diez minutos | Dos minutos | Una hora`), frases(`
Aunque llovía a cántaros, el partido no se suspendió. | ¿Qué pasó con el partido? | Se jugó | Se suspendió | Se retrasó
La biblioteca abre todos los días excepto los miércoles. | ¿Cuándo cierra? | Los miércoles | Los martes | Los domingos
El explorador encontró la cueva antes de que anocheciera. | ¿Cuándo la encontró? | Todavía de día | De madrugada | Ya de noche
Ninguno de los pasajeros había olvidado su billete. | ¿Quién tenía billete? | Todos | Ninguno | Solo algunos
El científico repitió el experimento por tercera vez. | ¿Cuántas veces lo hizo? | Tres | Dos | Una
Irene llegó la penúltima, justo delante de su primo. | ¿Quién llegó el último? | Su primo | Irene | Su hermano
El museo exhibe monedas romanas halladas en un pozo. | ¿Dónde estaban? | En un pozo | En un barco | En una tumba
Si hubiera traído el mapa, no nos habríamos perdido. | ¿Trajo el mapa? | No | Sí | No se sabe
La directora aplazó la reunión hasta el lunes. | ¿Qué hizo con la reunión? | La retrasó | La anuló | La adelantó
El río, casi seco en verano, se desborda en otoño. | ¿Cuándo se desborda? | En otoño | En verano | En invierno
Todos aplaudieron menos el hermano del pianista. | ¿Quién no aplaudió? | El hermano | El pianista | El público
La ballena puede pasar una hora sin salir a respirar. | ¿Cuánto aguanta? | Una hora | Un minuto | Un día
Compraron la bicicleta roja porque la azul era más cara. | ¿Cuál era más barata? | La roja | La azul | Las dos igual
Desde la torre apenas se distinguía el puerto. | ¿Cómo se veía el puerto? | Casi no se veía | Muy bien | De ningún modo
Vera entrena los lunes y Pablo, al día siguiente. | ¿Cuándo entrena Pablo? | Los martes | Los lunes | Los miércoles
El testigo negó haber visto al ladrón. | ¿Qué dijo el testigo? | Que no lo vio | Que lo vio | Que era él`)];
