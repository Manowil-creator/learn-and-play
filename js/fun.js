import { addStars as _addStars, cursoActual, load, save } from './progress.js';
import { sfx, haptic, isMuted, setMuted, unlock, isHapticOn, setHaptic, motor, musica, preparaMoto, revoluciones, hayMusica, setMusica } from './audio.js';
import { icon, artPath } from './art.js';
import { KENNEY_ANIMALS } from './kenney-animals.js';
import { KENNEY_GAMES } from './kenney-games.js';
import { buildShot, routePos, classify, potencia, vuelo, salto, manos, parada, planPortero, zonaDe, lejos, marcador, TIEMPO_GESTO, REPOSO, VEL, ALCANCE, CINCO, cincoDe } from './trayectoria.js';
import { OBSTACULOS, mundoDe, newMoto, stepMoto, medallas, tiempoMedalla, faltaCaer, TRUCOS, PAGA_TRUCO, SUELTA, KMH, MAX_CAIDAS, juntos } from './moto.js';
import { creaPelea, JUGADAS } from './moto-trampas.js';
import { pierde as pierdeCasco, gana as ganaCascoMio } from './moto-cascos.js';
import { makeScene, casco, viste } from './moto-escena.js';
import { CORREDORES, nuevosRivales, correnRivales, mandos, puesto, clasificacion, rebufo, ventaja } from './moto-rivales.js';
import { lee as leeMoto, saldo, aspecto, montada, vestida, puedeMejorar, ganaCasco, PREMIO } from './moto-prendas.js';
import { esJefe as esJefeMoto, jefeDe as jefeMoto, nuevoJefe, pasoJefe, marea, PAGA_TRAMPA } from './moto-jefes.js';
import { garaje, DE_MOTO, MONEDA } from './moto-garaje.js';
import { constructor as constructorPistas } from './moto-constructor.js';
import { paraCorrer, apuntaTiempo } from './moto-pistas.js';
import { EQUIPOS as MOTEROS, RONDAS, nuevaGrabacion, graba, repite, avanza, nuevoDuelo, quien, pantalla, apunta, sigue, campeon } from './moto-dos.js';
import { apuntaLiga, textoLiga, ligaDe, LIGAS, PREMIO_SUBIR } from './moto-liga.js';
import { abreLinea } from './moto-sala.js';
import { PREMIO_COPA } from './moto-linea.js';
import { nuevaEscuela, avanzaEscuela, DICE, FIN } from './moto-escuela.js';
import { guiaHtml, pintaGuia } from './moto-guia.js';
import { mapa, mapaMoto, MERCADOS, CHARCAS, MARES as MARES_MAPA, ISLAS, PRADOS, SALAS, ESCENARIOS, CUARTOS, totalMedallas, ESTRELLA } from './moto-mapa.js';
import { rivalSVG } from './rivales.js';
import { speak } from './speech.js';
import { nivel as nivelRana, campo, boca, camino, medallas as medallasRana, abiertas as abiertasRana, apuntaMedallas as apuntaMedallasRana, premio as premioRana, mundoDe as mundoRana, MUNDOS as MUNDOS_RANA, TOTAL as TOTAL_RANA, AYUDA as AYUDA_RANA, CON_AYUDA } from './rana.js';
import { gorroDe } from './rana.js';
import { creaMesa } from './rana-mesa.js';
import { creaDueloRana } from './rana-duelo.js';
import { pintaGorro, armario } from './rana-gorros.js';
import { unidad, fruta, PULPA, burbuja, brillo, bola, porteria, portero, posePortero, levanta, tocaCuerpo, guantes, guantesEn, escenaMercado, escenaMar, escenaBosque, escenaConcierto, escenaCharca, escenaJuguetes, escenaEstadio } from './escenarios.js';
import { FRUTAS, TALLA, REGALO, GIGANTE, HUECO, PUNTOS_ESTRELLA, oleada, premioCombo, record, apuntaRecord, final, TODAS, MUNDOS, PANTALLAS, mundoDe as mercadoDe, titulo, marcador as marcaMeta, cumplida, oleadaDe, medallas as medallasFruta, abiertas, apuntaMedallas } from './frutas.js';
import { FILOS, filos, filoDe, ponFilo, suma as medallasDe, JEFES, clave } from './frutas.js';
import { esJefe, creaJefe, avanzaJefe, cuentaFruta, pega, bombaDe, pintaJefe, pintaVida, RADIO } from './fruta-jefes.js';
import { pintaFilo, muestra } from './fruta-filos.js';
import { armario as abreArmario } from './armario.js';
import { MUNDOS as MARES, mundoDe as marDe, PANTALLAS as PANTALLAS_BUR, ESPECIALES, AYUDA as AYUDA_BUR, MAS, RAYO, titulo as tituloBur, marcador as marcaBur, crea as creaBur, avanza as avanzaBur, toca as tocaBur, acierto as aciertoBur, premio as premioBur, record as recordBur, medallas as medallasBur, abiertas as abiertasBur, apuntaMedallas as apuntaMedallasBur, apuntaRecord as apuntaRecordBur } from './burbujas.js';
import { pintaBurbuja, pezDe } from './burbujas-dibujo.js';
import { MUNDOS as MUNDOS_MEM, PANTALLAS as PANTALLAS_MEM, AYUDA as AYUDA_MEM, mundoDe as mundoMem, titulo as tituloMem, topes as topesMem, medallasCon as medallasConMem, premio as premioMem, crea as creaMem, toca as tocaMem, tapa as tapaMem, acabado as acabadoMem, ayuda as ayudaMem, reparte as reparteMem, medallas as medallasMem, abiertas as abiertasMem, apuntaMedallas as apuntaMedallasMem } from './memoria.js';
import { MUNDOS as MUNDOS_BOL, PANTALLAS as PANTALLAS_BOL, AYUDA as AYUDA_BOL, PISTA as PISTA_BOL, mundoDe as mundoBol, titulo as tituloBol, crea as creaBol, pasan as pasanBol, mueve as mueveBol, deshaz as deshazBol, tapada as tapadaBol, faltan as faltanBol, cerrado as cerradoBol, acabado as acabadoBol, atascado as atascadoBol, pista as pistaBol, topes as topesBol, medallasCon as medallasConBol, premio as premioBol, medallas as medallasBol, abiertas as abiertasBol, apuntaMedallas as apuntaMedallasBol } from './bolas.js';
import { pintaBola as bolaMapa, pintaTapada, pintaCandado, pintaFlecha, sitios as sitiosBol, escenaBolas, COLORES as COLORES_BOL } from './bolas-dibujo.js';
import * as Si from './simon.js';
import * as Fi from './fichas.js';
import { creaDuelo, campo as campoDe, cual as cualDe, dentro as dentroDe } from './fruta-duelo.js';
import { MUNDOS as MUNDOS_PU, PANTALLAS as PANTALLAS_PU, AYUDA as AYUDA_PU, MAX as MAX_PU, mundoDe as mundoPu, titulo as tituloPu, crea as creaPu, avanza as avanzaPu, puestoDe as puestoPu, medallasDe as medallasDePu, estrellasDe as estrellasPu, pistaDuelo, ganaDuelo, medallas as medallasPu, abiertas as abiertasPu, apuntaMedallas as apuntaMedallasPu } from './puentes.js';
import { escenaPuentes, camara as camaraPu } from './puentes-dibujo.js';
import { hayEjercicio, dejarEjercicio, ejercicio } from './entre.js';
import { avisa, JUSTO } from './voz.js';
import { cuentaTiempo } from './premio.js';
import { ENTRADAS, entradaHtml, tocaEntrada, apuntaEntrada } from './entradas.js';
import { abierto, encendido, apuntaPartida, cambia } from './experto.js';
import { retos, cargarPalabras, guardarRetos, apuntar, reglaMates, reglaPalabras, familias, parejasMates, parejasPalabras, misionFicha, trozos, deletreable, palabrasDe } from './retos.js';
const RAF=typeof window!=='undefined'?window.requestAnimationFrame.bind(window):cb=>setTimeout(cb,16); // el original: la pausa lo envuelve
let _autoPause=null;if(typeof document!=='undefined')document.addEventListener('visibilitychange',()=>{if(document.hidden&&_autoPause)_autoPause()});
// Gancho de los campeonatos: copa.js lo rellena para enterarse del resultado de cada partida.
// vel = velocidad de los juegos en esa ronda (1 = normal); moto = pantalla máxima de Motocross; rana = pantalla de la rana.
export const copaHook={fn:null,vel:1,moto:3,rana:2};let _game='',_exp=false,_boton=()=>{};
// _exp: en esta partida hay retos (nivel experto encendido y fuera de los campeonatos). Sin él, los juegos van limpios: ni números ni preguntas.
const SIN_PREGUNTAS=new Set(['Ajedrez','Damas']); // ni preguntas entre partidas ni cuentan para la siguiente
// cuenta = false: aún no es una partida entera (las pantallas de la rana)
export const enExperto=()=>_exp;
export function addStars(n,g,cuenta=true){guardarRetos();_addStars(n,g||_game);const r=load();apuntaPartida(r,_game,n);save(r);if(cuenta&&!SIN_PREGUNTAS.has(_game))dejarEjercicio();_boton();sfx('win');haptic(40);if(copaHook.fn)copaHook.fn(n);return r}

export function shell(app,title,icon,back){
  _game=title;_exp=!copaHook.fn&&encendido(load(),title);
  app.innerHTML=`<section class="mission"><div class="mission-head"><h2>${icon} ${title}</h2><div class="game-tools"><button id="exit-game">✕ Salir</button></div></div>
  <div style="position:relative;width:100%;height:min(74vh,660px);border-radius:1.5rem;overflow:hidden;box-shadow:0 18px 40px rgba(20,33,61,.25);background:#1d1440;touch-action:none;user-select:none;-webkit-user-select:none">
  <canvas id="cv" role="img" aria-label="${title}" style="width:100%;height:100%;display:block"></canvas>
  <div id="hud" style="position:absolute;top:12px;left:50%;transform:translateX(-50%);background:#1d1440;color:#ffd23f;font-family:'Lilita One',system-ui;font-size:1.25rem;padding:.4rem 1.1rem;border-radius:999px;border:3px solid #ffd23f;line-height:1.15;text-align:center;text-wrap:balance;width:max-content;max-width:calc(100% - 164px);box-sizing:border-box"></div>
  <button id="start" style="position:absolute;left:50%;top:62%;transform:translate(-50%,-50%);background:#4ee06b;color:#1d1440;border:4px solid #1d1440;border-radius:999px;font-family:'Lilita One',system-ui;font-size:1.8rem;white-space:nowrap;padding:.7rem 2.4rem;box-shadow:0 6px 0 #1d1440;cursor:pointer">▶ Empezar</button>
  <button id="exit-fs" aria-label="Salir del juego" style="position:absolute;top:12px;left:12px;z-index:6;min-width:52px;min-height:52px;border-radius:50%;background:rgba(29,20,64,.85);color:#ffd23f;border:3px solid #ffd23f;font-size:1.3rem;font-family:'Lilita One',system-ui;cursor:pointer">✕</button>
  </div></section>`;
  const box=app.querySelector('#cv').parentElement;box.classList.add('lp-fs');
  const mb=document.createElement('button');mb.id='mute-btn';mb.setAttribute('aria-label','Sonido');
  const paintMute=()=>{mb.innerHTML=`<img src="${artPath('speaker-high-volume')}" alt="" draggable="false" style="width:28px;height:28px;display:block;margin:auto;${isMuted()?'filter:grayscale(1);opacity:.45':''}">${isMuted()?'<span aria-hidden="true" style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:#ff4d5e;font-size:1.6rem;font-weight:900">✕</span>':''}`;mb.setAttribute('aria-pressed',isMuted()?'true':'false')};
  mb.style.cssText='position:absolute;right:calc(12px + env(safe-area-inset-right));top:calc(12px + env(safe-area-inset-top));z-index:7;width:46px;height:46px;border-radius:50%;border:3px solid #fff;background:rgba(29,20,64,.6);color:#fff;padding:0;cursor:pointer';
  paintMute();
  mb.onclick=e=>{e.stopPropagation();setMuted(!isMuted());paintMute();sfx('click')};box.appendChild(mb);
  box.addEventListener('click',unlock,{once:true}); // iOS exige un gesto para activar el audio
  // Pausa: congela los fotogramas mientras el menú o el tutorial están abiertos (los juegos limitan dt, así que al seguir no dan saltos)
  let paused=false;const queue=[];
  window.requestAnimationFrame=cb=>(paused&&box.isConnected)?(queue.push(cb),0):RAF(cb);
  const hold=v=>{paused=v;if(!v)queue.splice(0).forEach(cb=>RAF(cb))};
  const pauseMenu=document.createElement('div');pauseMenu.className='lp-pause';pauseMenu.hidden=true;box.appendChild(pauseMenu);
  const mi=slug=>`<img src="${artPath(slug)}" alt="" draggable="false">`;
  function setPaused(v){hold(v);pauseMenu.hidden=!v;if(v)drawMenu()}
  function drawMenu(){pauseMenu.innerHTML=`<h3>Pausa</h3><button id="pz-go">▶ Seguir jugando</button><button id="pz-how">${mi('red-question-mark')} Cómo se juega</button><button id="pz-snd">${mi('speaker-high-volume')} Sonido: ${isMuted()?'no':'sí'}</button>${title==='Motocross'||title==='Carreras de coches'?`<button id="pz-mus">${mi('speaker-high-volume')} Música: ${hayMusica()?'sí':'no'}</button>`:''}<button id="pz-vib">${mi('mobile-phone')} Vibración: ${isHapticOn()?'sí':'no'}</button><button id="pz-out">${mi('door')} Salir</button>`;
    const q=s=>pauseMenu.querySelector(s);q('#pz-go').onclick=()=>setPaused(false);q('#pz-how').onclick=()=>{pauseMenu.hidden=true;tutorial(true)};
    q('#pz-snd').onclick=()=>{setMuted(!isMuted());paintMute();drawMenu()};if(q('#pz-mus'))q('#pz-mus').onclick=()=>{setMusica(!hayMusica());drawMenu()};q('#pz-vib').onclick=()=>{setHaptic(!isHapticOn());drawMenu()};q('#pz-out').onclick=()=>{hold(false);goBack()}}
  const pb=document.createElement('button');pb.id='pause-btn';pb.setAttribute('aria-label','Pausa');pb.innerHTML='<span class="lp-pause-bars" aria-hidden="true"><i></i><i></i></span>';pb.style.cssText=mb.style.cssText.replace(/right:calc\(12px/,'right:calc(70px');pb.onclick=e=>{e.stopPropagation();setPaused(true)};box.appendChild(pb);
  _autoPause=()=>{if(box.isConnected&&!paused)setPaused(true)};
  const TUT={"Ajedrez": "Toca una pieza blanca y luego el círculo verde donde quieres moverla. Si es tu primera vez, empieza por Aprende paso a paso.", "Damas": "Toca una de tus fichas y luego el círculo donde quieres moverla. Salta sobre las moradas para comerlas.", "Corta la fruta": "Cumple la meta de cada pantalla: los corazones que te queden son tus medallas. Desliza el dedo para cortar la fruta: varias de un tajo dan puntos de más. El hielo lo frena todo, el racimo suelta uvas y la sandía gigante pide cinco cortes. Con «2 jugadores», cada uno corta en su lado. ¡Cuidado con las bombas!", "Burbujas": "Cumple la meta de cada pantalla antes de que se acabe el tiempo: los corazones que te queden son tus medallas. Toca las burbujas con estrella y no toques las bombas. La gigante suelta cuatro estrellas, la helada pide dos toques, el rayo explota lo que tiene cerca y el reloj da segundos. En «Contrarreloj», a por tu récord.", "Memoria de animales": "Toca las cartas y encuentra las parejas iguales con pocos movimientos.", "Simón dice": "Mira la secuencia de colores y repítela en el mismo orden.", "Alimenta a la rana": "Desliza el dedo sobre la cuerda para cortarla y que el caramelo llegue a la rana. Las estrellas que cojas son tus medallas. Toca la burbuja para explotarla y el ventilador para soplar. La seta hace rebotar y las zarzas pinchan.", "Ordena las bolas": "Toca un tubo y luego otro para mover las bolas. Cada tubo, de un solo color.", "2048": "Desliza para mover los números. Junta los iguales hasta llegar a 2048.", "Penaltis": "Desliza rápido del balón a la portería, ¡el tiempo corre! Cambia de sitio, que el portero aprende. Con 2 jugadores, el portero elige en secreto una zona, pasa el móvil y el otro chuta.", "Motocross": "Con mucho GAS se levanta la rueda. En el aire, con gas sube el morro y sin gas baja. ¡Pon la flecha en lo verde con ATRÁS y ADELANTE para caer bien! Haz caso a los carteles azules y llega a la META. En el aire, mantén TRUCO y suéltalo antes de caer: cada vez sale uno distinto.", "Carreras de coches": "El coche acelera solo: gira con las flechas. En las curvas, mantén DERRAPE y la flecha; cuando salgan chispas, suelta y tendrás un turbo. Si pulsas DERRAPE sin girar, frenas. Entra rápido en las rampas y pulsa TRUCO en el aire. Sube al podio para abrir el siguiente circuito.", "Carrera de puentes": "Mueve el joystick, recoge fichas azules y cruza el río antes que tus rivales."};
  // Cómo se juega en el nivel experto, con retos
  const TUT_EXP={"Corta la fruta": "Desliza el dedo para cortar la fruta, sin tocar las bombas. Entre oleadas sale un reto: corta solo la fruta que diga el cartel: vale el triple.", "Burbujas": "Lee la pregunta de arriba y toca la burbuja con la respuesta. Las estrellas también suman. Las bombas restan.", "Memoria de animales": "Cada pareja son dos cartas que dicen lo mismo: el dibujo y su palabra en inglés, o la cuenta y su resultado.", "Simón dice": "Mira los colores y repítelos en el mismo orden. ¡Ojo! A veces no se encienden: te los dirán en inglés.", "Alimenta a la rana": "Desliza el dedo sobre la cuerda para cortarla y que el caramelo llegue a la rana. Por el camino, recoge los trozos de la palabra en inglés.", "Ordena las bolas": "Toca un tubo y luego otro para mover las bolas. En cada tubo van las que valen lo mismo. ¡Hay dos familias del mismo color: lee las bolas!", "2048": "Desliza para mover los números y junta los iguales. Resuelve la misión de arriba y fabrica esa ficha para ganar más puntos.", "Penaltis": "Chuta a la zona de la respuesta correcta: desliza rápido desde el balón, porque solo tienes un momento. Si aciertas, ¡el portero se tira al otro lado!", "Motocross": "Con mucho GAS se levanta la rueda. En el aire, con gas sube el morro y sin gas baja. ¡Pon la flecha en lo verde con ATRÁS y ADELANTE para caer bien! Haz caso a los carteles azules y llega a la META. En el aire, mantén TRUCO y suéltalo antes de caer: cada vez sale uno distinto. Las monedas te dan las letras de una palabra en inglés.", "Carreras de coches": "Gira con las flechas y mantén DERRAPE en las curvas; con chispas, suelta y tendrás un turbo. Cuando salga una pregunta, pasa por debajo de la respuesta: si aciertas, turbo lleno.", "Carrera de puentes": "Mueve el joystick, recoge fichas azules y cruza el río antes que tus rivales. La respuesta correcta te da 4 fichas de golpe."};
  function tutorial(force){
    // La entrada: el gesto dibujado, una frase y «Jugar», que ya empieza la partida (en ajedrez y damas, lleva a su menú)
    // La moto enseña con su escuela; en Pausa y en los campeonatos salen los mandos dibujados con la moto de verdad
    if(title==='Motocross'&&!_exp){if(!force&&!(copaHook.fn&&tocaEntrada(title)))return;const d=document.createElement('div');d.className='lp-tut con-guia';d.innerHTML=`<h3>Cómo se lleva la moto</h3>${guiaHtml()}<button>¡Entendido!</button>`;box.appendChild(d);hold(true);pintaGuia(d,aspecto(motoGuardado().puesto));
      d.querySelector('button').onclick=()=>{d.remove();hold(false);if(!force)apuntaEntrada(title)};return}
    if(title==='Carreras de coches'&&!force&&!_exp&&!copaHook.fn)return; // los coches también tienen su escuela
    if(!force&&!_exp){if(!tocaEntrada(title))return;const f=ENTRADAS[title].f,d=document.createElement('div');d.className='lp-tut con-dibujo';d.innerHTML=`${entradaHtml(title)}<h3>${title}</h3><p>${f}</p><button class="ya-juego">▶ Jugar</button>`;box.appendChild(d);hold(true);avisa([f],JUSTO);
      d.querySelector('button').onclick=()=>{d.remove();hold(false);apuntaEntrada(title);if(startBtn.style.display!=='none')startBtn.click()};return}
    const clave=_exp?title+' experto':title,tt=_exp&&TUT_EXP[title]||TUT[title];if(!tt)return;let seen={};try{seen=JSON.parse(localStorage.getItem('learn-and-play-tut')||'{}')}catch{}
    if(!force&&seen[clave]>=1)return;
    const d=document.createElement('div');d.className='lp-tut con-dibujo';d.innerHTML=`${entradaHtml(title)}<p class="largo">${tt}</p><button>¡Entendido!</button>`;box.appendChild(d);hold(true);
    d.querySelector('button').onclick=()=>{d.remove();hold(false);seen[clave]=1;try{localStorage.setItem('learn-and-play-tut',JSON.stringify(seen))}catch{}}}
  // El tiempo de juego (premio.js): se gasta con el juego abierto y sin pausa. Al acabarse se termina la partida y, al ir a empezar otra, sale la pantalla de parar
  const tiempo=cuentaTiempo({caja:()=>box,vivo:()=>box.isConnected,corre:()=>!paused&&!box.querySelector('.entre'),alAcabar:x=>{hold(true);avisa([x.titulo,x.texto],JUSTO)},
    acaba:ir=>{hold(false);goBack();if(ir)dispatchEvent(new CustomEvent('lp-ve',{detail:ir}))}});
  if(tiempo.deja())tutorial(false);
  if(!document.getElementById('lp-fs-css')){const s=document.createElement('style');s.id='lp-fs-css';
    s.textContent='#hud:empty{display:none}@media(max-width:420px){.lp-fs #hud{font-size:1.1rem!important;padding:.4rem .8rem!important;border-radius:1.4rem!important}}.lp-fs{position:fixed!important;inset:0;width:100vw!important;height:100vh!important;height:100dvh!important;border-radius:0!important;box-shadow:none!important;z-index:99990}.lp-fs #exit-fs{display:flex!important;align-items:center;justify-content:center;top:calc(12px + env(safe-area-inset-top))!important;left:calc(12px + env(safe-area-inset-left))!important}.lp-fs #hud{top:calc(12px + env(safe-area-inset-top))!important}';document.head.append(s)}
  const goBack=()=>{guardarRetos();if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});back()};
  app.querySelector('#exit-game').onclick=goBack;
  app.querySelector('#exit-fs').onclick=goBack;
  const startBtn=app.querySelector('#start');
  // Nivel experto: el botón aparece cuando se ha abierto y solo se ve con la partida parada (el estilo lo esconde a la vez que el de empezar)
  const be=document.createElement('button');be.className='lp-experto';box.appendChild(be);
  _boton=()=>{be.hidden=!!copaHook.fn||!abierto(load(),title);be.setAttribute('aria-pressed',_exp?'true':'false');be.textContent=_exp?'Nivel experto: con retos':'Nivel experto: no'};_boton();
  be.onclick=e=>{e.stopPropagation();const p=load();_exp=cambia(p,title);save(p);sfx('click');_boton();if(_exp){cargarPalabras();tutorial(false)}};
  // Preguntas entre partidas (entre.js dice cuándo tocan): se intercepta el botón de empezar antes de que llegue al juego
  const alPlan=()=>{goBack();dispatchEvent(new Event('lp-plan'))};box._plan=alPlan;
  box._deja=()=>tiempo.deja();
  box.addEventListener('click',e=>{const pulsa=startBtn.contains(e.target)?startBtn:e.target.closest?.('.moto-linea');if(!pulsa)return;if(!tiempo.deja()){e.stopPropagation();return}if(SIN_PREGUNTAS.has(title)||!hayEjercicio())return;e.stopPropagation();unlock();ejercicio(box,()=>pulsa.click(),goBack,alPlan)},true);
  startBtn.addEventListener('click',()=>{
    const box=app.querySelector('#cv').parentElement; if(box.requestFullscreen)box.requestFullscreen().catch(()=>{});
    if(screen.orientation&&screen.orientation.lock)screen.orientation.lock('landscape').catch(()=>{});
    setTimeout(resize,350);
  });
  const cv=app.querySelector('#cv'),ctx=cv.getContext('2d');
  function resize(){const r=cv.parentElement.getBoundingClientRect(),W=Math.round(r.width*devicePixelRatio),H=Math.round(r.height*devicePixelRatio);
    if(W&&H&&(cv.width!==W||cv.height!==H)){cv.width=W;cv.height=H;cv.dispatchEvent(new Event('lp-resize'))}}
  resize();if(window.ResizeObserver)new ResizeObserver(resize).observe(box);else addEventListener('resize',resize);
  return{cv,ctx,hud:app.querySelector('#hud'),start:app.querySelector('#start')};
}

// Imágenes en canvas: Fluent Flat local (assets/fluent) y sprites Kenney CC0 embebidos.
// Si aún no han cargado, el dibujo propio de reserva mantiene el juego jugable.
const _imgCache = new Map();
function imgOf(src){let im=_imgCache.get(src);if(!im){im=new Image();im.src=src;_imgCache.set(src,im)}return im}
function drawImg(ctx,src,x,y,w,h,rot=0){
  const im=imgOf(src);if(!im.complete||!im.naturalWidth)return false;
  ctx.save();ctx.translate(x,y);if(rot)ctx.rotate(rot);ctx.drawImage(im,-w/2,-h/2,w,h);ctx.restore();return true;
}
const fluentImg=(ctx,slug,x,y,size,rot=0)=>drawImg(ctx,artPath(slug),x,y,size,size,rot);

// Dibujos propios en canvas para estados que los packs no dan (rana, mitades, corredores)
export function drawStarShape(ctx,x,y,r,col='#ffd23f'){
  ctx.save();ctx.translate(x,y);ctx.beginPath();
  for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*.45:r;
    ctx[i?'lineTo':'moveTo'](Math.cos(a)*rr,Math.sin(a)*rr)}
  ctx.closePath();ctx.fillStyle=col;ctx.fill();ctx.lineWidth=r*.12;ctx.strokeStyle='#1d1440';ctx.stroke();ctx.restore();
}
function drawBombShape(ctx,x,y,r,rot=0){
  if(!fluentImg(ctx,'bomb',x,y,r*2.5,rot)){ctx.save();ctx.translate(x,y);ctx.fillStyle='#212529';
    ctx.beginPath();ctx.arc(0,0,r,0,7);ctx.fill();ctx.restore()}
}
function drawCandyShape(ctx,x,y,r,rot=0){
  if(!fluentImg(ctx,'candy',x,y,r*2.6,rot)){ctx.save();ctx.translate(x,y);ctx.fillStyle='#ff4d6d';
    ctx.beginPath();ctx.arc(0,0,r,0,7);ctx.fill();ctx.restore()}
}
function drawFrogShape(ctx,x,y,s,state='idle',t=0,gorro=''){
  // state: idle | open (boca abierta, lengua fuera) | eat (ojos felices, mejillas)
  ctx.save();ctx.translate(x,y);ctx.scale(s,s);
  const bob=state==='eat'?Math.abs(Math.sin(t*14))*8:Math.sin(t*2.2)*2.5;
  ctx.translate(0,-bob);
  // Patas
  ctx.fillStyle='#2d9d4e';
  [-1,1].forEach(sd=>{ctx.beginPath();ctx.ellipse(sd*62,34,34,17,sd*.35,0,7);ctx.fill();
    ctx.strokeStyle='rgba(29,20,64,.5)';ctx.lineWidth=3;ctx.stroke();
    for(let i=0;i<3;i++){ctx.beginPath();ctx.arc(sd*(84+i*4),44-i*7,7,0,7);ctx.fillStyle='#2d9d4e';ctx.fill()}});
  // Cuerpo
  const g=ctx.createRadialGradient(-18,-28,12,0,0,86);g.addColorStop(0,'#8ce99a');g.addColorStop(1,'#37b24d');
  ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(0,2,72,60,0,0,7);ctx.fill();
  ctx.lineWidth=4;ctx.strokeStyle='rgba(29,20,64,.55)';ctx.stroke();
  // Barriga
  ctx.fillStyle='#e6fcf5';ctx.beginPath();ctx.ellipse(0,30,42,30,0,0,7);ctx.fill();
  // Lengua
  const lengua=()=>{
    ctx.strokeStyle='#ff6b9d';ctx.lineWidth=13;ctx.lineCap='round';
    ctx.beginPath();ctx.moveTo(0,-6);ctx.quadraticCurveTo(6,-58,0,-96);ctx.stroke();
    ctx.fillStyle='#ff8fab';ctx.beginPath();ctx.arc(0,-100,13,0,7);ctx.fill();
  };
  if(state==='open'&&!gorro)lengua();
  // Boca
  if(state==='open'){
    ctx.fillStyle='#7f1d3a';ctx.beginPath();ctx.ellipse(0,-2,30,22,0,0,7);ctx.fill();
    ctx.fillStyle='#ff8fab';ctx.beginPath();ctx.ellipse(0,8,19,10,0,0,7);ctx.fill();
  }else if(state==='eat'){
    ctx.strokeStyle='#1d1440';ctx.lineWidth=5;ctx.lineCap='round';
    ctx.beginPath();ctx.arc(0,-12,26,.25*Math.PI,.75*Math.PI);ctx.stroke();
  }else{
    ctx.strokeStyle='#1d1440';ctx.lineWidth=5;ctx.lineCap='round';
    ctx.beginPath();ctx.arc(0,-16,30,.2*Math.PI,.8*Math.PI);ctx.stroke();
  }
  // Mejillas
  ctx.fillStyle='rgba(255,143,171,.75)';
  [-1,1].forEach(sd=>{ctx.beginPath();ctx.arc(sd*46,-2,11,0,7);ctx.fill()});
  // Ojos saltones
  [-1,1].forEach(sd=>{
    ctx.fillStyle='#37b24d';ctx.beginPath();ctx.arc(sd*34,-56,21,0,7);ctx.fill();
    ctx.lineWidth=3.5;ctx.strokeStyle='rgba(29,20,64,.55)';ctx.stroke();
    ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(sd*34,-58,16,0,7);ctx.fill();
    if(state==='eat'){
      ctx.strokeStyle='#1d1440';ctx.lineWidth=4.5;ctx.lineCap='round';
      ctx.beginPath();ctx.arc(sd*34,-52,9,Math.PI*1.08,Math.PI*1.92);ctx.stroke();
    }else{
      ctx.fillStyle='#1d1440';ctx.beginPath();ctx.arc(sd*34,-62,7.5,0,7);ctx.fill();
      ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(sd*31,-65,2.6,0,7);ctx.fill();
    }
  });
  if(gorro)pintaGorro(ctx,gorro,t,state==='open');
  ctx.restore();
}
// Respuesta de un reto dentro del juego: un dibujo o un texto que se encoge si no cabe
function drawOp(ctx,o,x,y,size,max=1e9,col='#fff'){
  if(o.art){const z=Math.min(size*1.9,max);if(!fluentImg(ctx,o.art,x,y,z))drawStarShape(ctx,x,y,z*.3);return}
  ctx.font=`${size}px 'Lilita One',system-ui`;const k=Math.min(1,max/ctx.measureText(o.t).width);text(ctx,o.t,x,y+size*k*.35,size*k,col);
}
// Cartel con una respuesta (portería y carretera). estado: undefined = sin responder, true = era esta, false = no era
export function letrero(ctx,o,x,y,w,h,u,estado){
  ctx.fillStyle='rgba(20,10,60,.3)';ctx.beginPath();ctx.roundRect(x-w/2,y-h/2+4*u,w,h,12*u);ctx.fill();
  ctx.fillStyle=estado===true?'#2fbf5b':estado===false?'#8a86a3':o.art?'#eef4ff':'#2b59c3';ctx.beginPath();ctx.roundRect(x-w/2,y-h/2,w,h,12*u);ctx.fill();ctx.lineWidth=3.5*u;ctx.strokeStyle='#fff';ctx.stroke();
  drawOp(ctx,o,x,y,o.art?h*.46:Math.min(h*.6,30*u),w-14*u);
}
function drawHeartShape(ctx,x,y,r,col='#ff4d6d'){
  ctx.save();ctx.translate(x,y);ctx.fillStyle=col;ctx.beginPath();
  ctx.moveTo(0,r*.95);
  ctx.bezierCurveTo(-r*1.5,r*.05,-r*.85,-r*1.05,0,-r*.35);
  ctx.bezierCurveTo(r*.85,-r*1.05,r*1.5,r*.05,0,r*.95);
  ctx.fill();ctx.lineWidth=r*.14;ctx.strokeStyle='rgba(29,20,64,.5)';ctx.stroke();ctx.restore();
}

export function text(ctx,t,x,y,size,col='#fff'){ctx.font=`${size}px 'Lilita One',system-ui`;ctx.textAlign='center';ctx.lineJoin='round';
  ctx.lineWidth=Math.max(2,size*.16);ctx.strokeStyle='#1d1440';ctx.strokeText(t,x,y);ctx.fillStyle=col;ctx.fillText(t,x,y)}

// Efectos compartidos: partículas (burst), anillos (aro), confeti (fiesta) y textos flotantes (pop). draw() se llama cada fotograma.
export function fxMake(){const ps=[],D=()=>devicePixelRatio;return{
  burst(x,y,c,n=14,v=420){const d=D();for(let k=0;k<n;k++){const a=Math.random()*6.28,s=(.3+Math.random())*v*d;ps.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,r:(2+Math.random()*4)*d,c,t:0})}},
  aro(x,y,r,c='#fff'){ps.push({x,y,aro:r,c,t:0})},
  fiesta(w,n=70){const d=D(),cols=['#ffd23f','#ff5d6c','#3fa7ff','#5fd068','#b67bff','#ff8fc7'];for(let k=0;k<n;k++)ps.push({x:Math.random()*w,y:-Math.random()*220*d,vx:(Math.random()-.5)*90*d,vy:(150+Math.random()*170)*d,papel:(5+Math.random()*5)*d,g:Math.random()*6,c:cols[k%6],t:0,fin:3})},
  pop(x,y,s,c='#ffd23f'){ps.push({x,y,s,c,t:0});sfx(String(s)[0]==='-'?'bad':'good')},
  clear(){ps.length=0},
  draw(ctx,dt){const d=D();for(let i=ps.length-1;i>=0;i--){const p=ps[i],T=p.fin||.8;p.t+=dt;if(p.t>T){ps.splice(i,1);continue}
    ctx.globalAlpha=Math.min(1,(1-p.t/T)*(p.fin?4:1));
    if(p.s!==undefined){const k=p.t<.14?.6+p.t/.14*.55:p.t<.22?1.15-(p.t-.14)/.08*.15:1;text(ctx,p.s,p.x,p.y-p.t*80*d,28*d*k,p.c)}
    else if(p.aro){ctx.strokeStyle=p.c;ctx.lineWidth=5*d*(1-p.t/T);ctx.beginPath();ctx.arc(p.x,p.y,p.aro*(1+p.t*1.5),0,7);ctx.stroke()}
    else if(p.papel){p.x+=(p.vx+Math.sin(p.t*5+p.g)*60*d)*dt;p.y+=p.vy*dt;ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.g+p.t*4);ctx.scale(1,Math.cos(p.t*9+p.g));ctx.fillStyle=p.c;ctx.fillRect(-p.papel,-p.papel*.55,p.papel*2,p.papel*1.1);ctx.restore()}
    else{p.vy+=700*d*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;ctx.fillStyle=p.c;ctx.beginPath();ctx.arc(p.x,p.y,p.r*(1-p.t/T*.5),0,7);ctx.fill()}}ctx.globalAlpha=1}}}

// Un solo bucle por juego: también anima el escenario antes de empezar y al terminar. Se para solo al salir del juego.
export function bucle(cv,paso){let u=performance.now();const tick=now=>{if(!cv.isConnected)return;const dt=Math.min(.04,Math.max(0,(now-u)/1000))*copaHook.vel;u=now;paso(dt,now);requestAnimationFrame(tick)};
  paso(0,u);requestAnimationFrame(tick);cv.addEventListener('lp-resize',()=>paso(0,performance.now()))}
// Cartel de inicio y de fin, encima del botón de empezar (que está al 62 % de la altura)
function cartel(ctx,w,h,titulo,sub,now,ancho=w*.9){const u=unidad(w,h),y=h*.5-62*u;ctx.fillStyle='rgba(29,20,64,.38)';ctx.fillRect(0,0,w,h);let s=50*u;ctx.font=`${s}px 'Lilita One',system-ui`;s*=Math.min(1,ancho/ctx.measureText(titulo).width);
  ctx.save();ctx.translate(w/2,y);ctx.scale(1+Math.sin(now/420)*.025,1+Math.sin(now/420)*.025);text(ctx,titulo,0,0,s,'#ffd23f');ctx.restore();
  let z=21*u;ctx.font=`${z}px 'Lilita One',system-ui`;z*=Math.min(1,ancho*1.044/ctx.measureText(sub).width);text(ctx,sub,w/2,y+34*u,z)}
export const nota=(f,dur=.22,vol=.12)=>{if(isMuted())return;try{const a=unlock();if(!a)return;const o=a.createOscillator(),g=a.createGain();o.type='triangle';o.frequency.value=f;o.connect(g);g.connect(a.destination);g.gain.setValueAtTime(vol,a.currentTime);g.gain.exponentialRampToValueAtTime(.001,a.currentTime+dur);o.start();o.stop(a.currentTime+dur)}catch(e){}};

function solFruta(ctx,it,r,now,u,col){ctx.save();ctx.globalCompositeOperation='lighter';ctx.strokeStyle=col;ctx.lineWidth=5*u;for(let i=0;i<8;i++){const a=now/500+i*.785;ctx.beginPath();ctx.moveTo(it.x+Math.cos(a)*r*1.1,it.y+Math.sin(a)*r*1.1);ctx.lineTo(it.x+Math.cos(a)*r*1.5,it.y+Math.sin(a)*r*1.5);ctx.stroke()}ctx.restore()}
// Una fruta, una especial o una bomba, con sus cortes. La usan el juego y el duelo
function pintaFruta(ctx,it,now,u,reloj){const r=42*u*(TALLA[it.e]||1);
  if(it.bomb){const k=.5+.5*Math.sin(now/70);ctx.fillStyle=`rgba(255,60,60,${.18+.2*k})`;ctx.beginPath();ctx.arc(it.x,it.y,r*1.25,0,7);ctx.fill();drawBombShape(ctx,it.x,it.y,r*.92,it.rot);return}
  if(it.e==='dorada')solFruta(ctx,it,r,now,u,'rgba(255,220,90,.55)');if(it.e==='hielo')solFruta(ctx,it,r,now,u,'rgba(150,225,255,.6)');
  const t=it.e==='gigante'?Math.max(0,1-(reloj-it.toque)/.15)*(it.toque>=0):0;fruta(ctx,it.e==='gigante'?'sandia':it.e,it.x+t*Math.sin(now/12)*6*u,it.y,r,it.rot);
  it.cortes.forEach(a=>{ctx.save();ctx.translate(it.x,it.y);ctx.rotate(it.rot+a);ctx.fillStyle='#e9ffd9';ctx.beginPath();ctx.ellipse(0,0,r*.88,r*.13,0,0,7);ctx.fill();ctx.fillStyle=PULPA[it.e]||PULPA.sandia;ctx.beginPath();ctx.ellipse(0,0,r*.82,r*.085,0,0,7);ctx.fill();ctx.restore()});
  if(it.e==='gigante')text(ctx,String(GIGANTE-it.golpes),it.x,it.y+16*u,46*u,'#ffd23f');
  if(it.et)drawOp(ctx,{t:it.et},it.x,it.y,31*u,96*u)}
// Corta la fruta: un solo gesto, deslizar. Qué sale en cada oleada, los combos y el récord están en frutas.js
export function fruitSlice(app,back){ // en el mapa (pantalla n) hay una meta; pantalla 0 es «Sin fin», que es también lo que se juega en los campeonatos
  const{cv,ctx,hud,start}=shell(app,'Corta la fruta',icon('watermelon'),back);
  const esc=escenaMercado(),fx=fxMake(),dedos=new Map(); // cada dedo lleva su propio corte: { x, y, trail, n: frutas del combo, tc: cuándo fue la última }
  let items=[],halves=[],manchas=[],score=0,lives=3,running=false,shake=0,lento=0,frio=0,fin=null,reto=null,vez=0,tocaReto=false,reloj=0,ola=0,cola=[],to=0,descanso=0,limpia=true,rec=record(load()),pantalla=copaHook.fn?0:abiertas(load()),hecho={},gana=0,fallos=0,dos=false,duelo=null,jefe=null,filo=filoDe(load()),nuevo=null;const box=cv.parentElement,META=()=>PANTALLAS[pantalla-1],mundo=()=>pantalla?mercadoDe(pantalla):0;const R=retos(cv.parentElement);
  const D=()=>devicePixelRatio,U=()=>unidad(cv.width,cv.height),radio=(it,u)=>42*u*(TALLA[it.e]||1);
  const showHud=()=>{hud.textContent=jefe?jefe.fase==='mareado'?`¡Ahora! ¡Córta${lo()}!`:jefe.fase==='ataca'?`Corta fruta para marear${lo()}`:jefe.J.n:pantalla?marcaMeta(META(),hecho):`${score} pts · Oleada ${ola.n}`};
  function siguiente(){const n=(ola.n||0)+1;ola=pantalla?oleadaDe(pantalla,n,Math.random,fallos):oleada(n);cola=ola.salidas.slice();to=0;limpia=true;descanso=1.9;showHud()}
  const suma=(k,n=1)=>{hecho[k]=(hecho[k]||0)+n};
  function lanza(s){const w=cv.width,h=cv.height,u=U(),g=s.e==='gigante',x=Math.max(40*u,Math.min(w-40*u,w*s.c+s.k*Math.min(w*.2,120*u)));
    items.push({x,y:h+(g?90:60)*u,vx:(w/2-w*s.c)*.28,vy:-h*(g?.64:s.alto),g:g?.3:1,e:s.e,bomb:s.e==='bomba',golpes:0,toque:-1,cortes:[],rot:g?0:Math.random()*6,vr:g?.5:(Math.random()-.5)*5})}
  // Con un jefe no hay oleadas: lanza él (fruta-jefes.js)
  const lo=()=>jefe.J.ella?'la':'lo',tumbado=()=>cv.width>cv.height,UJ=()=>U()*(tumbado()?.85:1),JX=()=>cv.width*jefe.x,JY=()=>cv.height*(jefe.y+(tumbado()?.08:0)); // tumbado, más abajo y más pequeño: arriba está el marcador
  function avanzaDeJefe(q){const f=jefe.fase;avanzaJefe(jefe,q).forEach(l=>{items.push({x:l.x*cv.width,y:JY(),vx:l.vx*cv.width,vy:l.vy*cv.height,g:.6,e:l.e,bomb:l.e==='bomba',duro:l.duro,cortes:[],golpes:0,toque:-1,rot:Math.random()*6,vr:(Math.random()-.5)*5,libre:reloj+.12});if(l.e==='bomba')sfx('whoosh')});
    if(f!==jefe.fase)showHud();if(jefe.fase==='fin'&&jefe.t>1.5)hecho[clave(META())]=1}
  function tocaJefe(ax,ay,bx,by,ang){const u=U(),cerca=(x,y,r)=>{const dx=bx-ax,dy=by-ay,k=Math.max(0,Math.min(1,((x-ax)*dx+(y-ay)*dy)/(dx*dx+dy*dy||1)));return Math.hypot(x-ax-k*dx,y-ay-k*dy)<r},x=JX(),y=JY(),b=bombaDe(jefe),j=UJ(),RJ=RADIO*j;
    if(b&&cerca(x+b[0]*j,y+b[1]*j,30*j)){jefe.orbita=false;return quemado(x+b[0]*j,y+b[1]*j,u)}
    if(!cerca(x,y,RJ))return false;const r=pega(jefe);if(!r)return false;
    if(r==='escudo'){sfx('bad');fx.pop(x,y-RJ,'¡Aún no!','#bfeaff');return false}
    const it={x,y,vx:0,vy:-cv.height*.2,e:jefe.J.e};score++;sfx('pop');nota(330+30*(jefe.max-jefe.vida),.18,.1);haptic(15);mancha({x:x+(Math.random()-.5)*90*u,y:y+(Math.random()-.5)*70*u},u,PULPA[it.e]);
    if(r==='golpe')return false;shake=.25;haptic(40);fx.aro(x,y,130*u,PULPA[it.e]);
    if(r==='ronda'){fx.pop(x,y,'¡Muy bien!','#4ee06b');showHud();return false}
    score+=20;items=[];shake=.5;sfx('crash');setTimeout(()=>sfx('win'),350);[0,1,2].forEach(i=>[-1,1].forEach(side=>halves.push({x:x+side*30*u,y,vx:side*(90+i*120)*u,vy:-cv.height*(.25+i*.14),rot:ang+i,vr:side*3,e:it.e,side,r:(RADIO-i*18)*j})));fx.burst(x,y,PULPA[it.e],60,900);fx.burst(x,y,'#ffd23f',30,700);fx.fiesta(cv.width,80);return false}
  function quemado(x,y,u){sfx('crash');haptic(60);lives--;limpia=false;score=Math.max(0,score-5);shake=.35;fx.burst(x,y,'#ff4d5e',18,520);fx.burst(x,y,'#ffd23f',12,420);fx.aro(x,y,50*u,'#ff9f1c');fx.pop(x,y,'-5','#ff4d5e');return lives<=0}
  function marea(u){items=items.filter(it=>{if(it.bomb)fx.burst(it.x,it.y,'#fff',12,260);return!it.bomb});fx.pop(JX(),JY()-RADIO*UJ(),jefe.J.ella?'¡Mareada!':'¡Mareado!','#ffd23f');sfx('good')}
  // Reto entre oleadas (nivel experto): fruta con números o palabras; hay que cortar solo la que cumple la regla. No quita vidas.
  function empiezaReto(){const g=vez++%2?reglaPalabras(R.curso):reglaMates(R.nivel('maths'));reto={g,n:9,t:1.7,bien:0,orden:[...Array(9).keys()].map(v=>[Math.random(),v]).sort((a,b)=>a[0]-b[0]).map(v=>v[1])};R.html(`<span>Corta <b>${g.texto}</b></span>`);if(!isMuted()){if(g.decir)speak(g.decir);else if(R.curso<=2)speak('Corta '+g.texto,'es-ES')}}
  function lanzaReto(){const w=cv.width,h=cv.height,u=U(),si=reto.orden[reto.n-1]<5,x=w*(.5+(reto.n%2?-1:1)*(.08+Math.random()*.26));reto.n--;
    items.push({x,y:h+60*u,vx:(w/2-x)*(.1+Math.random()*.3),vy:-h*(1.16+Math.random()*.14),g:1,e:FRUTAS[Math.floor(Math.random()*FRUTAS.length)],cortes:[],rot:0,vr:0,si,et:si?reto.g.si():reto.g.no()})}
  function avanza(dt,q){
    if(jefe){avanzaDeJefe(q);return}
    if(reto){reto.t-=dt;if(reto.t<=0&&reto.n>0){reto.t=.95;lanzaReto()}
      if(!reto.n&&!items.length){fx.pop(cv.width/2,cv.height*.4,reto.bien?`¡Reto! ${reto.bien} bien`:'¡A la próxima!','#4ee06b');reto=null;R.quita();siguiente()}return}
    if(descanso>0){descanso-=dt;return}
    to+=q;while(cola.length&&cola[0].t<=to)lanza(cola.shift());
    if(cola.length||items.length)return;
    suma('ola');
    if(limpia){const cura=lives<3;if(cura)lives++;score+=3;fx.pop(cv.width/2,cv.height*.62,cura?'¡Oleada perfecta! +3 y un corazón':'¡Oleada perfecta! +3','#4ee06b')}
    if(_exp)empiezaReto();else siguiente();
  }
  function paso(dt,now){
    if(duelo){duelo.paso(dt,now);return}
    const w=cv.width,h=cv.height,u=U();reloj+=dt;
    ctx.save();if(shake>0){shake=Math.max(0,shake-dt);const s=48*u*shake;ctx.translate((Math.random()-.5)*s,(Math.random()-.5)*s)}
    esc.fondo(ctx,w,h,mundo());
    // Manchas de zumo que resbalan por la madera y se borran
    manchas=manchas.filter(m=>{m.t+=dt;if(m.t>5)return false;ctx.globalAlpha=.5*Math.min(1,(5-m.t)/2);ctx.fillStyle=m.c;m.g.forEach(([x,y,r],i)=>{ctx.beginPath();ctx.arc(m.x+x,m.y+y,r,0,7);ctx.fill();if(i%3===0){ctx.beginPath();ctx.roundRect(m.x+x-r*.3,m.y+y,r*.6,r+Math.min(1,m.t)*r*2.6,r*.3);ctx.fill()}});ctx.globalAlpha=1;return true});
    if(!running){const t=now/1000;if(pantalla&&esJefe(pantalla)&&!gana&&!dos)pintaJefe(ctx,creaJefe(pantalla),w*(w>h?.86:.5),h*(w>h?.6:.29),u*(w>h?.85:1),t);else{const l=MUNDOS[mundo()].e?[...FRUTAS.slice(1),MUNDOS[mundo()].e]:FRUTAS;l.forEach((f,i)=>{const a=t*.5+i*Math.PI*2/7;fruta(ctx,f,w/2+Math.cos(a)*Math.min(w*.4,300*u),h*.47+Math.sin(a)*h*.3,34*u,Math.sin(t+i)*.4)})}}
    else{
      if(jefe&&jefe.fase!=='fin'){const x=JX(),y=JY(),b=bombaDe(jefe),u=UJ();pintaJefe(ctx,jefe,x,y,u,now/1000);if(jefe.fase!=='llega')pintaVida(ctx,jefe,x,y+(RADIO+12)*u,u);if(b){const q=2+Math.sin(now/90)*.2;ctx.fillStyle='rgba(255,60,60,.3)';ctx.beginPath();ctx.arc(x+b[0]*u,y+b[1]*u,q*14*u,0,7);ctx.fill();drawBombShape(ctx,x+b[0]*u,y+b[1]*u,24*u,now/400)}}
      if(lento>0)lento-=dt;if(frio>0)frio-=dt;const q=dt*(lento>0?.4:reto?.7:1);
      dedos.forEach(d=>{if(d.n&&reloj-d.tc>HUECO)cierraCombo(d)});
      avanza(dt,q);
      let pierde=false;
      items=items.filter(it=>{it.vy+=h*1.15*it.g*q;it.x+=it.vx*q;it.y+=it.vy*q;it.rot+=q*it.vr;pintaFruta(ctx,it,now,u,reloj);
        if(it.y>h+radio(it,u)*2&&it.vy>0){if(!it.et&&!it.bomb&&!REGALO.has(it.e)&&!ola.lluvia&&!jefe){lives--;limpia=false;fx.pop(Math.max(50*u,Math.min(w-50*u,it.x)),h-30*u,'-1','#ff4d5e');if(lives<=0)pierde=true}return false}
        return true});
      halves=halves.filter(hf=>{hf.vy+=h*1.15*q;hf.x+=hf.vx*q;hf.y+=hf.vy*q;hf.rot+=hf.vr*q;fruta(ctx,hf.e,hf.x,hf.y,hf.r,hf.rot,hf.side);return hf.y<h+hf.r*2.2});
      hecho.puntos=score;if(pierde)end();else if(pantalla&&cumplida(META(),hecho))end(true);
    }
    esc.frente(ctx,w,h,mundo());
    if(running){ // vidas en corazones
      for(let i=0;i<3;i++){ctx.globalAlpha=i<lives?1:.35;drawHeartShape(ctx,w/2+(i-1)*30*u,68*u,12*u,i<lives?'#ff4d6d':'#6b5a7a')}ctx.globalAlpha=1;
      if(pantalla){const l=Object.keys(META()).filter(k=>TODAS.includes(k)||k==='gigante');l.forEach((k,i)=>fruta(ctx,k==='gigante'?'sandia':k,w/2+(i?74:-74)*u,70*u,15*u))} // lo que hay que cortar, dibujado
      if(frio>0){ctx.fillStyle=`rgba(120,205,255,${.26*Math.min(1,frio*2)})`;ctx.fillRect(0,0,w,h)}
      if(jefe&&jefe.fase==='llega'){const k=Math.min(1,jefe.t*3)*Math.min(1,(2.2-jefe.t)*4);ctx.globalAlpha=Math.max(0,k);text(ctx,`¡${jefe.J.n}!`,w/2,h*.74,44*u*(.7+.3*k),'#ffd23f');drawOp(ctx,{t:`Corta la fruta que lanza para marear${lo()}`},w/2,h*.74+28*u,21*u,w*.92);ctx.globalAlpha=1}
      if(!reto&&!jefe&&descanso>0&&descanso<1.7){const k=Math.min(1,(1.7-descanso)*6)*Math.min(1,descanso*5);ctx.globalAlpha=k;text(ctx,ola.lluvia?'¡Lluvia de fruta!':`Oleada ${ola.n}`,w/2,h*.44,46*u*(.7+.3*k),'#ffd23f');
        const t=ola.lluvia?'Sin bombas. ¡Córtalo todo!':ola.n>1?'':pantalla?titulo(META()):'¡Corta varias de un tajo!';if(t)drawOp(ctx,{t},w/2,h*.44+26*u,22*u,w*.92);ctx.globalAlpha=1}}
    dedos.forEach(({trail})=>pintaFilo(ctx,trail,u,now,filo));
    fx.draw(ctx,dt);ctx.restore();
    if(dos){cartel(ctx,w,h,'Rojo contra Azul','Un combo de 3 le lanza una bomba al otro',now);return}
    if(!running&&pantalla){cartel(ctx,w,h,fin||`Pantalla ${pantalla} · ${MUNDOS[mundo()].n}`,fin?(gana?nuevo?nuevo.n:`${gana} de 3 medallas`:jefe?`Le quedaban ${jefe.vida} ${jefe.vida===1?'golpe':'golpes'}`:`${marcaMeta(META(),hecho)}`):titulo(META()),now);
      if(gana)for(let i=0;i<3;i++)drawStarShape(ctx,w/2+(i-1)*52*u,h*.5-(i===1?128:120)*u,(i===1?25:21)*u,i<gana?'#ffd23f':'#6b5a7a')}
    else if(!running)cartel(ctx,w,h,fin?fin:'¡Corta la fruta!',fin?`${score} puntos · Tu récord: ${rec.max}`:rec.max?`Tu récord: ${rec.max} puntos · Oleada ${rec.ola}`:'Desliza el dedo · Varias de un tajo dan combo',now);
  }
  function end(ok=false){if(!running)return;running=false;dedos.forEach(cierraCombo);dedos.clear();reto=null;R.quita();items=[];halves=[];cola=[];
    const p=load();gana=0;if(pantalla){fallos=ok?0:fallos+1;if(ok){gana=lives;nuevo=apuntaMedallas(p,pantalla,gana);filo=filoDe(p);if(nuevo)sfx('win')}fin=ok?(nuevo?'¡Filo nuevo!':jefe?`¡Adiós, ${jefe.J.n}!`:pantalla===PANTALLAS.length?'¡Has pasado el mapa!':'¡Conseguido!'):'¡Casi! Prueba otra vez'}else{const nuevo=apuntaRecord(p,score,ola.n);rec=record(p);fin=final(score,nuevo)}save(p);const stars=Math.max(1,Math.floor(score/PUNTOS_ESTRELLA));if(pantalla?ok:score)fx.fiesta(cv.width,ok?110:70);try{addStars(stars)}catch(e){}hud.textContent=`★ ${score} pts\u00a0· +${stars} ${stars===1?'estrella':'estrellas'}`;start.textContent=gana&&pantalla<PANTALLAS.length?'▶ Siguiente':'▶ Otra vez';start.style.display='block';pon()}
  // Dos jugadores en el mismo móvil (fruta-duelo.js). Al acabar se queda el resultado de cada uno en su lado
  function empiezaDuelo(){fin=null;hud.textContent='';start.style.display='none';running=true;box.classList.remove('fruta-fin');box.classList.add('fruta-dos');pon();
    duelo=creaDuelo(cv,ctx,{text,fxMake,pintaFruta,pintaFilo,nota,estrella:drawStarShape},()=>{running=false;box.classList.replace('fruta-dos','fruta-fin');try{addStars(2)}catch(e){}start.textContent='▶ Revancha';start.style.display='block';pon()})}
  start.onclick=()=>{if(dos){empiezaDuelo();return}if(gana&&pantalla<PANTALLAS.length)pantalla++;gana=0;hecho={};fin=null;reto=null;R.quita();items=[];halves=[];manchas=[];dedos.clear();shake=lento=frio=0;score=0;lives=3;ola=0;nuevo=null;jefe=pantalla&&esJefe(pantalla)?creaJefe(pantalla,fallos):null;running=true;fx.clear();start.style.display='none';pon();if(jefe){ola={n:1};descanso=0;showHud()}else siguiente()};
  // Mapa y «Sin fin»: solo con la partida parada y fuera de los campeonatos
  const menu=document.createElement('div');menu.className='moto-menu con-pistas';menu.innerHTML=`<button><span>Mapa</span><b></b>${ESTRELLA}</button><button><span></span></button><button><span></span></button><button>Filos</button>`;menu.onclick=e=>e.stopPropagation();if(!copaHook.fn)box.appendChild(menu);
  const[plano,otro,par,mano]=menu.children;
  mano.onclick=()=>{sfx('click');abreArmario(box,{titulo:'Filos',que:'Tu filo',medallas:()=>medallasDe(load()),cosas:[{id:'',n:'Clásico'},...FILOS],mias:()=>filos(load()).map(f=>f.id),lleva:()=>filoDe(load()),pon:id=>{const p=load();if(!ponFilo(p,id))return false;save(p);filo=id;return true},
    pinta:(c,id,t,w,h,grande)=>{const r=Math.min(w,h)*(grande?.2:.3);fruta(c,FRUTAS[grande?Math.floor(t/2)%7:0],w/2,h*.55,r,grande?t:.3);muestra(c,id,w,h,t,grande?Math.min(w,h)/190:w/190)}})};
  function pon(){menu.style.display=running?'none':'';plano.querySelector('b').textContent=totalMedallas({med:medallasFruta(load())});otro.firstChild.textContent=pantalla?'Sin fin':'Pantallas';par.firstChild.textContent=dos?'1 jugador':'2 jugadores';plano.style.display=otro.style.display=mano.style.display=dos?'none':'';box.classList.toggle('en-duelo',dos)}
  function irA(n){dos=false;duelo=null;box.classList.remove('fruta-fin');if(n!==pantalla)fallos=0;pantalla=n;fin=nuevo=jefe=null;gana=0;hud.textContent='';start.textContent='▶ Empezar';pon()}
  plano.onclick=()=>{sfx('click');const p=load();mapa(box,{max:abiertas(p),med:medallasFruta(p)},pantalla||abiertas(p),irA,{total:PANTALLAS.length,ambiente:MERCADOS,zona:i=>mercadoDe(i+1),jefe:esJefe,fondo:'#f3d9a4',yo:c=>{c.width=116;c.height=104;fruta(c.getContext('2d'),'sandia',58,58,42)}})};
  otro.onclick=()=>{sfx('click');irA(pantalla?0:abiertas(load()))};par.onclick=()=>{sfx('click');const v=!dos;irA(pantalla);dos=v;pon()};pon();
  // El combo se cierra cuando ese dedo pasa un momento sin cortar nada, o al levantarlo
  function cierraCombo(d){const x=premioCombo(d.n);if(d.n>1)suma('combo');if(d.n>2)suma('combo3');if(x){score+=x;if(running)showHud();fx.pop(d.cx,d.cy-24*U(),`¡Combo x${d.n}! +${x}`)}d.n=0}
  function parte(it,ang,u,e=it.e){const c=Math.cos(ang),s=Math.sin(ang),r=radio(it,u);
    [-1,1].forEach(side=>halves.push({x:it.x+side*c*9*u,y:it.y+side*s*9*u,vx:it.vx*.5+side*c*190*u,vy:it.vy*.45+side*s*120*u,rot:ang,vr:side*(2.2+Math.random()*2),e,side,r}))}
  function mancha(it,u,col,z=1){const g=[];for(let i=0;i<9;i++){const a=Math.random()*6.28,q=Math.random()*38*u*z;g.push([Math.cos(a)*q,Math.sin(a)*q,(5+Math.random()*13)*u*z])}manchas.push({x:it.x,y:it.y,c:col,g,t:0});if(manchas.length>12)manchas.shift();fx.burst(it.x,it.y,col,14*z,460)}
  // El corte se comprueba a lo largo de todo el trazo (antes solo en el punto final: los deslizamientos rápidos atravesaban la fruta)
  function cut(d,ax,ay,bx,by){const u=U(),ang=Math.atan2(by-ay,bx-ax)-Math.PI/2,nuevas=[];let pierde=false,corta=0,mareado=false;
    items=items.filter(it=>{const dx=bx-ax,dy=by-ay,l2=dx*dx+dy*dy||1,k=Math.max(0,Math.min(1,((it.x-ax)*dx+(it.y-ay)*dy)/l2));
      if(reloj<it.libre||Math.hypot(it.x-(ax+k*dx),it.y-(ay+k*dy))>=radio(it,u)+10*u)return true;
      if(it.bomb){if(quemado(it.x,it.y,u))pierde=true;return false}
      if(it.duro>0){it.duro--;it.libre=reloj+.14;it.cortes.push(ang+Math.PI/2-it.rot);it.vy=-cv.height*.24;sfx('land');fx.burst(it.x,it.y,'#fff4df',6,260);return true}
      if(it.et){apuntar({materia:reto?reto.g.materia:'maths'},it.si);if(it.si){score+=3;if(reto){reto.bien++;if(reto.g.materia==='ingles'&&!isMuted())speak(it.et)}fx.pop(it.x,it.y-30*u,`¡${it.et}! +3`,'#4ee06b')}else{score=Math.max(0,score-2);haptic(30);fx.pop(it.x,it.y-30*u,`-2 · ${it.et} no`,'#ff4d5e');sfx('bad');if(reto)R.html(`<span>Corta <b>${reto.g.texto}</b>: ${reto.g.porque}</span>`,'mal')}
        parte(it,ang,u);mancha(it,u,PULPA[it.e]);return false}
      if(it.e==='gigante'){if(it.toque>=0&&reloj-it.toque<.16)return true; // cada pasada cuenta una vez
        it.toque=reloj;it.golpes++;score++;corta++;mancha(it,u,PULPA.sandia);if(it.golpes<GIGANTE){it.cortes.push(ang+Math.PI/2-it.rot);it.vy=Math.min(it.vy,-cv.height*(it.y>cv.height*.3?.13:0));return true}
        score+=5;suma('gigante');shake=.2;haptic(40);fx.aro(it.x,it.y,110*u,'#ff4d6d');fx.burst(it.x,it.y,'#ff4d6d',40,760);fx.pop(it.x,it.y,'¡Sandía gigante! +5');parte(it,ang,u,'sandia');return false}
      score+=it.e==='dorada'?5:1;suma(it.e);corta++;d.n++;d.tc=reloj;d.cx=it.x;d.cy=it.y;mancha(it,u,PULPA[it.e],it.e==='uva'?.5:1);
      if(it.e==='racimo'){for(let i=0;i<5;i++)nuevas.push({x:it.x+(i-2)*14*u,y:it.y,vx:(i-2)*95*u,vy:-cv.height*(.5+(i%2)*.09),g:1,e:'uva',cortes:[],rot:0,vr:3,libre:reloj+.18});fx.pop(it.x,it.y,'¡Racimo!','#d9a6ff');return false}
      if(it.e==='hielo'){lento=frio=3.5;fx.aro(it.x,it.y,70*u,'#bfeaff');fx.pop(it.x,it.y,'¡Todo despacio!','#bfeaff')}
      if(it.e==='dorada'){fx.aro(it.x,it.y,60*u,'#ffd23f');fx.pop(it.x,it.y,'¡Fruta de oro! +5')}
      if(jefe&&cuentaFruta(jefe))mareado=true;
      parte(it,ang,u);return false});
    if(mareado)marea(u);else if(jefe&&running&&tocaJefe(ax,ay,bx,by,ang))pierde=true;
    items.push(...nuevas);
    if(corta){sfx('pop');haptic(10);if(d.n>1)nota(440*2**(Math.min(12,d.n*2)/12),.18,.1)}
    if(running)showHud();if(pierde)end()}
  const punto=e=>{const r=cv.getBoundingClientRect(),d=D();return[(e.clientX-r.left)*d,(e.clientY-r.top)*d]};
  const dedo=(e,x,y)=>{const d={x,y,trail:[{x,y,t:performance.now()}],n:0,tc:0};dedos.set(e.pointerId,d);return d};
  cv.onpointerdown=e=>{if(duelo)duelo.baja(e.pointerId,...punto(e));else if(running)dedo(e,...punto(e))};
  cv.onpointermove=e=>{if(!running)return;const[x,y]=punto(e);if(duelo){duelo.mueve(e.pointerId,x,y);return}const d=dedos.get(e.pointerId);if(!d){dedo(e,x,y);return}
    d.trail.push({x,y,t:performance.now()});const ax=d.x,ay=d.y;d.x=x;d.y=y;cut(d,ax,ay,x,y)};
  cv.onpointerup=cv.onpointerleave=cv.onpointercancel=e=>{if(duelo){duelo.sube(e.pointerId);return}const d=dedos.get(e.pointerId);if(!d)return;if(running)cierraCombo(d);dedos.delete(e.pointerId)};
  bucle(cv,paso);
}

// Burbujas: un solo gesto, tocar. Las pantallas, qué hace cada burbuja y el récord están en burbujas.js
export function bubbles(app,back){ // en el mapa (pantalla n) hay una meta y tres corazones; pantalla 0 es la contrarreloj. En los campeonatos, la partida clásica de 30 segundos
  const{cv,ctx,hud,start}=shell(app,'Burbujas',icon('bubbles'),back),esc=escenaMar(fluentImg),fx=fxMake(),box=cv.parentElement,D={img:fluentImg,estrella:drawStarShape,bomba:drawBombShape};
  let s=null,running=false,flash=0,fin=null,espera=0,sinBuena=0,extra=0,gana=0,fallos=0,peces=[],rayos=[],rec=recordBur(load()),pantalla=copaHook.fn?0:abiertasBur(load());const R=retos(box,{n:4});
  const META=()=>PANTALLAS_BUR[pantalla-1].m,mundo=()=>pantalla?marDe(pantalla):0;
  const pinta=(it,u,t)=>{const x=it.x*u,y=it.y*u,r=it.r*u;pintaBurbuja(ctx,it,x,y,r,t,D);if(it.op)drawOp(ctx,it.op,x,y,r*.72,r*(it.op.art?1.25:1.7))};
  function end(){running=false;R.quita();const score=s.puntos,p=load();gana=0;
    if(pantalla){const ok=s.fin==='gana';fallos=ok?0:fallos+1;if(ok){gana=s.vidas;apuntaMedallasBur(p,pantalla,gana);save(p)}fin=ok?pantalla===PANTALLAS_BUR.length?'¡Has pasado el mapa!':'¡Conseguido!':s.fin==='tiempo'?'¡Se acabó el tiempo!':'¡Casi! Prueba otra vez'}
    else if(copaHook.fn)fin=score>=35?'¡Puntería total!':'¡Buen chapuzón!';
    else{const nuevo=apuntaRecordBur(p,score);save(p);rec=recordBur(p);fin=nuevo?'¡Nuevo récord!':score>=60?'¡Puntería total!':'¡Buen chapuzón!'}
    const stars=premioBur(s);if(!pantalla||gana)fx.fiesta(cv.width,gana?110:70);addStars(stars);hud.textContent=`★ ${score} pts\u00a0· +${stars} ${stars===1?'estrella':'estrellas'}`;start.textContent=gana&&pantalla<PANTALLAS_BUR.length?'▶ Siguiente':'▶ Otra vez';start.style.display='block';pon()}
  const showHud=()=>{const seg=Math.ceil(Math.max(0,s.queda));hud.textContent=pantalla?marcaBur(META(),META().seguidas?{seguidas:s.racha}:s.hecho):`${s.puntos} pts · ${seg}s${s.racha>=3?' · combo x'+s.racha:''}`};
  function preguntas(dt,W,H){ // nivel experto: burbujas con respuestas; la buena sale como mucho cada tres
    if(!R.q){espera-=dt;if(espera<=0){R.nueva();sinBuena=2;s.sale=Math.min(s.sale,.2)}}
    if(s.sale>dt||!R.q||(sinBuena<2&&Math.random()>=.6))return;
    const buena=sinBuena>=2||Math.random()<.4,o=buena?R.q.ops.find(o=>o.ok):R.q.ops.filter(o=>!o.ok)[Math.floor(Math.random()*3)]||R.q.ops[0],r=47,lvl=Math.min(1,s.t/30);sinBuena=o.ok?0:sinBuena+1;s.sale=.62-.2*lvl;
    let x=W*(.1+Math.random()*.8);for(let k=0;k<8&&s.items.some(it=>it.op&&it.y>H*.72&&Math.abs(it.x-x)<r*2.1);k++)x=W*(.1+Math.random()*.8);
    s.items.push({e:'op',op:o,x,y:H+r,r,v:118+lvl*60,ph:Math.random()*6,vx:0,t:0})}
  function paso(dt,now){
    const w=cv.width,h=cv.height,u=unidad(w,h),t=now/1000,W=w/u,H=h/u;esc.fondo(ctx,w,h,t,mundo());
    if(!running){const e=pantalla?Object.keys(ESPECIALES).find(k=>ESPECIALES[k]===pantalla)||Object.keys(META()).find(k=>ESPECIALES[k])||'estrella':'dorada';
      [w>h?[.25,.62,36,'estrella']:[.16,.66,36,'estrella'],w>h?[.86,.4,54,e]:[.8,.27,54,e],[.1,.76,26,'bomba'],[.9,.76,32,'estrella']].forEach(([x,y,r,e],i)=>{if(pantalla!==1||e!=='bomba')pinta({e,x:W*x+Math.sin(t+i)*8,y:H*y+Math.cos(t*1.3+i)*10,r,ph:i,t:t%9},u,t)});fx.draw(ctx,dt);
      if(!pantalla){cartel(ctx,w,h,fin||'¡A por las burbujas!',fin?copaHook.fn?`${s.puntos} puntos`:`${s.puntos} puntos · Tu récord: ${rec}`:_exp?'Toca la burbuja con la respuesta · Las estrellas también suman':copaHook.fn?'Toca las estrellas · Las doradas valen 3':rec?`Tu récord: ${rec} puntos`:`Coge relojes: dan ${MAS} segundos`,now);return}
      cartel(ctx,w,h,fin||`Pantalla ${pantalla} · ${MARES[mundo()].n}`,fin?gana?`${gana} de 3 medallas`:marcaBur(META(),s.hecho):tituloBur(META()),now,w>h?w-300*devicePixelRatio:w*.9); // tumbado, sin meterse debajo del menú
      if(gana)for(let i=0;i<3;i++)drawStarShape(ctx,w/2+(i-1)*52*u,h*.5-(i===1?128:120)*u,(i===1?25:21)*u,i<gana?'#ffd23f':'#6b5a7a');return}
    if(_exp)preguntas(dt,W,H);
    avanzaBur(s,dt,W,H);
    peces=peces.filter(p=>{p.t+=dt;p.x+=p.d*(120+p.t*420)*u*dt;p.y+=Math.sin(p.t*9)*50*u*dt;ctx.save();ctx.translate(p.x,p.y);if(p.d>0)ctx.scale(-1,1);fluentImg(ctx,p.s,0,0,62*u,Math.sin(p.t*14)*.12);ctx.restore();return p.x>-60*u&&p.x<w+60*u});
    s.items.forEach(it=>pinta(it,u,t));
    rayos=rayos.filter(l=>{l.t+=dt;if(l.t>.25)return false;ctx.strokeStyle=`rgba(255,246,140,${1-l.t*4})`;ctx.lineWidth=5*u;ctx.lineJoin='round';ctx.beginPath();for(let i=0;i<=6;i++){const k=i/6,q=i%6?(Math.random()-.5)*26*u:0;ctx.lineTo(l.a+(l.c-l.a)*k+q,l.b+(l.d-l.b)*k+q)}ctx.stroke();return true});
    ctx.fillStyle='rgba(29,20,64,.6)';ctx.beginPath();const by=Math.max(62*u,57*devicePixelRatio);ctx.roundRect(w/2-90*u,by,180*u,10*u,5*u);ctx.fill();ctx.fillStyle=s.queda<8?'#ff5d6c':'#5fe08a';ctx.beginPath();ctx.roundRect(w/2-88*u,by+2*u,Math.max(6*u,176*u*Math.max(0,s.queda)/s.total),6*u,3*u);ctx.fill();
    if(pantalla){for(let i=0;i<3;i++){ctx.globalAlpha=i<s.vidas?1:.45;drawHeartShape(ctx,w/2+(i-1)*30*u,by+28*u,11*u,i<s.vidas?'#ff4d6d':'#6b5a7a')}ctx.globalAlpha=1;Object.keys(META()).filter(k=>k!=='puntos'&&k!=='seguidas').forEach((k,i)=>pinta({e:k,x:W/2+(i?76:-76),y:by/u+28,r:17,ph:0,t:0},u,t)); // lo que hay que tocar, dibujado
      if(s.t<3.2){const k=Math.min(1,s.t*5)*Math.min(1,(3.2-s.t)*4);ctx.globalAlpha=k;const l=w>h?[tituloBur(META())]:tituloBur(META()).split(/ (?=y )/);l.forEach((t,i)=>drawOp(ctx,{t},w/2,h*.42-(l.length-1-i)*38*u,34*u*(.7+.3*k),w*.9,'#ffd23f'));if(AYUDA_BUR[pantalla])drawOp(ctx,{t:AYUDA_BUR[pantalla]},w/2,h*.42+38*u,22*u,w*.92);ctx.globalAlpha=1}}
    fx.draw(ctx,dt);
    if(flash>0){flash-=dt;ctx.fillStyle=`rgba(255,77,94,${Math.max(0,flash)*.7})`;ctx.fillRect(0,0,w,h)}
    showHud();if(s.fin)end();
  }
  start.onclick=()=>{if(gana&&pantalla<PANTALLAS_BUR.length)pantalla++;gana=0;fin=null;peces=[];rayos=[];fx.clear();flash=espera=extra=0;R.quita();s=creaBur(copaHook.fn?'clasica':pantalla?'mapa':'reloj',pantalla,fallos);running=true;start.style.display='none';pon();showHud()};
  // Mapa y contrarreloj: solo con la partida parada y fuera de los campeonatos
  const menu=document.createElement('div');menu.className='moto-menu';menu.innerHTML=`<button><span>Mapa</span><b></b>${ESTRELLA}</button><button></button>`;menu.onclick=e=>e.stopPropagation();if(!copaHook.fn)box.appendChild(menu);
  const[plano,otro]=menu.children;
  function pon(){menu.style.display=running?'none':'';plano.querySelector('b').textContent=totalMedallas({med:medallasBur(load())});otro.textContent=pantalla?'Contrarreloj':'Pantallas'}
  function irA(n){if(n!==pantalla)fallos=0;pantalla=n;fin=null;gana=0;hud.textContent='';start.textContent='▶ Empezar';fx.clear();pon()}
  plano.onclick=()=>{sfx('click');const p=load();mapa(box,{max:abiertasBur(p),med:medallasBur(p)},pantalla||abiertasBur(p),irA,{total:PANTALLAS_BUR.length,ambiente:MARES_MAPA,zona:i=>marDe(i+1),fondo:'#7fd3ea',yo:c=>{c.width=116;c.height=104;const x=c.getContext('2d'),it={e:'estrella',ph:0,t:0};pintaBurbuja(x,it,58,54,42,0,{...D,img:()=>false})}})};
  otro.onclick=()=>{sfx('click');irA(pantalla?0:abiertasBur(load()))};pon();
  bucle(cv,paso);
  const COLOR={dorada:'#ffd23f',hielo:'#bfeaff',rayo:'#fff6a0',pez:'#ffb37a',cambia:'#d9a6ff',reloj:'#8ff0b0'};
  cv.onpointerdown=e=>{if(!running)return;const q=cv.getBoundingClientRect(),d=devicePixelRatio,x=(e.clientX-q.left)*d,y=(e.clientY-q.top)*d,u=unidad(cv.width,cv.height),W=cv.width/u,r=tocaBur(s,x/u,y/u,W);
    if(!r){fx.aro(x,y,8*d,'rgba(255,255,255,.7)');return}
    const{it}=r,X=it.x*u,Y=it.y*u;
    if(it.op){const ok=it.op.ok;R.responde(ok);espera=ok?1:2.3;haptic(ok?15:35);aciertoBur(s,ok,extra<10);
      if(ok){extra++;sfx('coin');fx.burst(X,Y,'#4ee06b',22,480);fx.pop(X,Y,'¡Bien! +3','#4ee06b')}else{fx.burst(X,Y,'#ff9f1c',12,360);fx.pop(X,Y,'-1','#ff4d5e')}
      s.items=s.items.filter(o=>{if(o.op)fx.aro(o.x*u,o.y*u,o.r*u*.8,'rgba(255,255,255,.7)');return!o.op});return}
    if(r.que==='grieta'){sfx('land');haptic(12);fx.burst(X,Y,'#e6f8ff',9,300);return}
    fx.aro(X,Y,it.r*u,COLOR[it.e]||'#fff');
    if(r.que==='bomba'){flash=.5;haptic(50);sfx('crash');fx.burst(X,Y,'#ff4d5e',16,520);fx.pop(X,Y,'-3','#ff4d5e');return}
    sfx('pop');haptic(10);if(s.racha>2)nota(392*2**(Math.min(14,s.racha-2)/12),.16,.08);fx.burst(X,Y,COLOR[it.e]||'#d9f7ff',it.e==='grande'?30:14,it.e==='grande'?600:420);
    const pez=o=>{if(o.e==='pez')peces.push({s:pezDe(o),x:o.x*u,y:o.y*u,d:o.x*2<W?1:-1,t:0})};pez(it);
    if(it.e==='rayo'){haptic(35);sfx('coin');fx.aro(X,Y,RAYO*u*.6,'#fff6a0');r.otras.forEach(o=>{rayos.push({a:X,b:Y,c:o.x*u,d:o.y*u,t:0});fx.burst(o.x*u,o.y*u,COLOR[o.e]||'#d9f7ff',8,380);pez(o)})}
    fx.pop(X,Y,it.e==='reloj'?`¡+${MAS} segundos!`:it.e==='pez'?`¡Libre! +${r.pts}`:it.e==='rayo'&&r.otras.length>1?`¡Zas! +${r.pts}`:'+'+r.pts,COLOR[it.e]||'#fff')};
}

// Memoria de animales: en el mapa (tablero n), los animales de cada mundo. En los campeonatos y en el nivel experto, las seis parejas clásicas,
// con sprites Kenney Animal Pack Remastered (CC0, ver creditos.html)
export function emojiMemory(app,back){
  const{cv,ctx,hud,start}=shell(app,'Memoria de animales',icon('brain'),back),esc=escenaBosque(),mar=escenaMar(fluentImg),box=cv.parentElement;
  const animals=KENNEY_ANIMALS.map(a=>{const img=new Image();img.src=a.src;return{...a,img}});
  const TONO={dog:'#ffe3c2',bear:'#f6d5b5',duck:'#fff3b8',elephant:'#d6e8f7',frog:'#d3f5cf',rabbit:'#fbdcea'};
  let cards=[],open=[],matched=0,moves=0,running=false,lock=0,fin=null,t0=0,partida=-1,s=null,tablero=copaHook.fn?0:abiertasMem(load()),gana=0,mira=0,avisoT=0,pilla=0,antes=[];const R=retos(cv.parentElement);
  const fx=fxMake();
  const enMapa=()=>tablero>0&&!_exp,mundo=()=>enMapa()?mundoMem(tablero):1;
  // Dos cartas iguales, con el nombre del animal en inglés. En el nivel experto son distintas: dibujo y palabra, o cuenta y resultado
  let conR=false;
  function parejas(){conR=_exp;if(!conR)return animals.map(a=>({id:a.id,a:{animal:a,pie:a.id},b:{animal:a,pie:a.id},dice:`¡${a.label[0].toUpperCase()+a.label.slice(1)} = ${a.id}!`,palabra:a.id}));
    const n=partida++;
    if(n%2)return parejasMates(R.nivel('maths')).map(p=>({...p,materia:'maths'}));
    if(!R.palabras.length||(R.curso<=2&&n===0))return animals.map(a=>({id:a.id,a:{animal:a},b:{t:a.id,voz:true},dice:`${a.label} = ${a.id}`,materia:'ingles',palabra:a.id}));
    return parejasPalabras(R.palabras,R.curso).map(p=>({...p,materia:'ingles'}))}
  function deal(){mira=avisoT=pilla=0;if(enMapa()){s=creaMem(tablero,{antes});antes=[...new Set(s.cartas.map(c=>c.id))];cards=s.cartas;cards.forEach(c=>Object.assign(c,{a:{id:c.id},c:{},giro:0,salto:0,mal:0}));open=[];moves=0;lock=0;return}
    s=null;cards=parejas().flatMap(p=>[{a:p,c:p.a},{a:p,c:p.b}]).map(c=>({...c,k:Math.random()})).sort((p,q)=>p.k-q.k).map(c=>({...c,up:false,done:false,giro:0,salto:0,mal:0}));open=[];matched=0;moves=0;lock=0}
  function drawAnimal(a,x,y,s){if(a.img.complete&&a.img.naturalWidth){const k=Math.min(s/a.img.naturalWidth,s/a.img.naturalHeight),w=a.img.naturalWidth*k,h=a.img.naturalHeight*k;ctx.drawImage(a.img,x-w/2,y-h/2,w,h)}else drawStarShape(ctx,x,y,s*.32)}
  const FONDO=['#fff0c9','#dff3cf','#d5effb','#ffe3bd'],negros={};
  function sombra(art,x,y,z){let n=negros[art];if(!n){const im=imgOf(artPath(art));if(!im.complete||!im.naturalWidth)return;n=negros[art]=document.createElement('canvas');n.width=n.height=160;const k=n.getContext('2d');k.drawImage(im,0,0,160,160);k.globalCompositeOperation='source-in';k.fillStyle='#3b2f63';k.fillRect(0,0,160,160)}ctx.drawImage(n,x-z/2,y-z/2,z,z)}
  function carta(c,x,y,cw,ch,u){ // giro 0 = dorso, 1 = animal
    const g=Math.max(.04,Math.abs(Math.cos(c.giro*Math.PI))),cara=c.giro>.5,r=cw*.15,sal=Math.sin(Math.min(1,c.salto)*Math.PI);
    ctx.save();ctx.translate(x+cw/2+(c.mal>0?Math.sin(c.mal*40)*5*u:0),y+ch/2-sal*16*u);
    ctx.fillStyle='rgba(10,50,30,.3)';ctx.beginPath();ctx.ellipse(0,ch*.53+sal*16*u,cw*.45*g,ch*.06,0,0,7);ctx.fill();
    ctx.scale(g*(1+sal*.06),1+sal*.06);ctx.fillStyle='#fff';ctx.beginPath();ctx.roundRect(-cw/2,-ch/2,cw,ch,r);ctx.fill();
    ctx.lineWidth=2.5*u;ctx.strokeStyle=c.done?'#2fbf5b':'rgba(29,20,64,.6)';ctx.stroke();
    const m=cw*.07;ctx.beginPath();ctx.roundRect(-cw/2+m,-ch/2+m,cw-2*m,ch-2*m,r*.7);
    if(cara){ctx.fillStyle=c.lupa?'#ffe48a':c.animal?c.sombra?'#e9e4f5':FONDO[mundo()]:TONO[c.a.id]||(c.c.t?'#dcefff':'#fff3dc');ctx.fill();if(c.lupa)fluentImg(ctx,'magnifying-glass-tilted-left',0,0,cw*.62);else if(c.animal){if(c.sombra)sombra(c.animal.art,0,-ch*.07,cw*.66);else fluentImg(ctx,c.animal.art,0,-ch*.07,cw*.66);if(!c.sombra||c.done)text(ctx,c.animal.id.toUpperCase(),0,ch*.39,Math.min(cw*.15,ch*.13,cw*1.25/c.animal.id.length),'#fff');else text(ctx,'?',0,ch*.39,cw*.17,'#fff')}else if(c.c.animal)drawAnimal(c.c.animal,0,c.c.pie?-ch*.07:0,cw*(c.c.pie?.7:.76));else drawOp(ctx,c.c,0,0,c.c.art?cw*.4:cw*.32,cw*.82);if(c.done){ctx.lineWidth=4*u;ctx.strokeStyle='#4ee06b';ctx.stroke()}if(c.c.pie)text(ctx,c.c.pie.toUpperCase(),0,ch*.39,Math.min(cw*.15,ch*.13),'#fff')}
    else{const gr=ctx.createLinearGradient(0,-ch/2,0,ch/2);gr.addColorStop(0,'#ffb347');gr.addColorStop(1,'#f0742e');ctx.fillStyle=gr;ctx.fill();ctx.save();ctx.clip();ctx.strokeStyle='rgba(255,255,255,.2)';ctx.lineWidth=cw*.06;for(let i=-6;i<7;i++){ctx.beginPath();ctx.moveTo(i*cw*.2-ch/2,-ch/2);ctx.lineTo(i*cw*.2+ch/2,ch/2);ctx.stroke()}ctx.restore();
      const p=cw*.13;ctx.fillStyle='#fff6e0';ctx.beginPath();ctx.ellipse(0,p*.7,p*1.25,p,0,0,7);ctx.fill();[[-1.35,-.35],[-.5,-1.1],[.5,-1.1],[1.35,-.35]].forEach(([a,b])=>{ctx.beginPath();ctx.ellipse(a*p,b*p,p*.42,p*.55,a*.25,0,7);ctx.fill()})} // huella
    ctx.restore()}
  const di=(t,seg)=>{avisoT=seg;hud.textContent=t};
  function paso(dt,now){
    const w=cv.width,h=cv.height,u=unidad(w,h),M=mundo();if(M===2)mar.fondo(ctx,w,h,now/1000,0);else esc.fondo(ctx,w,h,now/1000,M);
    const gap=(cards.length>16?8:12)*u,top=66*u,g=reparteMem(cards.length,w,h-top,gap);
    cards.forEach((c,i)=>{const q=g.sitios[c.sitio??i],k0=c.x===undefined||!running?1:Math.min(1,dt*6);c.x=(c.x??0)+(q[0]-(c.x??0))*k0;c.y=(c.y??0)+(top+q[1]-(c.y??0))*k0;c.w=g.w;c.h=g.h;if(s){c.up=c.vista||(mira>0&&!c.lupa);c.done=c.hecha}
      const meta=c.up||c.done?1:0;c.giro+=Math.sign(meta-c.giro)*Math.min(Math.abs(meta-c.giro),dt*4.5);if(c.salto>0&&c.salto<1)c.salto+=dt*2;if(c.mal>0)c.mal-=dt;
      const e=running?Math.min(1,Math.max(0,(now-t0)/1000*2.6-i*(1.08/cards.length))):1,k=1-Math.pow(1-e,3);if(c.lupa&&c.done)ctx.globalAlpha=.35;carta(c,c.x,c.y+(1-k)*(h-c.y),g.w,g.h,u);ctx.globalAlpha=1});
    if(mira>0)mira-=dt;if(avisoT>0&&(avisoT-=dt)<=0&&running)marca();
    if(lock>0){lock-=dt;if(lock<=0){if(s){const r=s.mueve?null:tapaMem(s);if(r){s.mueve=s.cierra=true;lock=1.1;pilla={t:1.1,l:r};di('¡El mapache ha cambiado dos cartas!',2);sfx('land');r.forEach(c=>c.salto=.01)}else{s.mueve=s.cierra=false;if(ayudaMem(s)){mira=1.9;di('¡Una ayudita! Míralas bien',1.9);sfx('good')}}}else{open.forEach(o=>o.up=false);open=[]}}}
    if(pilla&&pilla.t>0){pilla.t-=dt;const[a,b]=pilla.l,z=g.w*.62,x=(a.x+b.x+g.w)/2,y=(a.y+b.y+g.h)/2;fluentImg(ctx,'raccoon',x,y+Math.sin(now/70)*4*u,z*Math.min(1,pilla.t*4,(1.1-pilla.t)*6),Math.sin(now/90)*.16)}
    fx.draw(ctx,dt);
    if(!running&&fin!=='espera'){const mapa=enMapa();
      cartel(ctx,w,h,fin||(mapa?`Tablero ${tablero} · ${MUNDOS_MEM[M].n}`:'¡Busca las parejas!'),fin?gana?gana===3?`${moves} intentos · 3 de 3 medallas`:`${moves} intentos · Para 3 medallas: ${topesMem(tablero)[0]} o menos`:`${moves} movimientos`:mapa?AYUDA_MEM[tablero]||tituloMem(tablero):_exp?'Une cada dibujo con su palabra, o cada cuenta con su resultado':'Encuentra los 6 animales repetidos',now,w>h&&mapa?w-300*devicePixelRatio:w*.9);
      if(gana)for(let i=0;i<3;i++)drawStarShape(ctx,w/2+(i-1)*52*u,h*.5-(i===1?117:112)*u,(i===1?20:17)*u,i<gana?'#ffd23f':'#6b5a7a')}
    if(!running&&fin!=='espera')pon();
  }
  const marca=()=>{if(avisoT>0)return;const m=medallasConMem(tablero,moves);hud.textContent=`${moves} ${moves===1?'intento':'intentos'}\u00a0· ${m} de 3 ★`}; // las medallas que se llevaría ahora
  function acaba(){running=false;fin='espera';fx.fiesta(cv.width);setTimeout(()=>{if(!cv.isConnected)return;gana=medallasConMem(tablero,moves);const p=load();apuntaMedallasMem(p,tablero,gana);save(p);fin=gana===3?'¡Memoria de elefante!':'¡Las has encontrado!';const stars=premioMem(tablero,moves);addStars(stars);hud.textContent=`+${stars} ${stars===1?'estrella':'estrellas'}`;start.textContent=tablero<PANTALLAS_MEM.length?'▶ Siguiente':'▶ Otra vez';start.style.display='block'},900)}
  function tocaMapa(c){ // en el mapa manda memoria.js
    if(mira>0)return;const r=tocaMem(s,c),u=unidad(cv.width,cv.height),X=c.x+c.w/2,Y=c.y+c.h/2;if(!r)return;sfx('click');haptic(8);moves=s.intentos;marca();
    if(r==='lupa'){c.salto=.01;mira=2.2;di('¡Míralas bien!',2.2);sfx('coin');fx.aro(X,Y,c.w*.6,'#ffd23f');return}
    if(r==='falla'){lock=.95;s.abiertas.forEach(o=>o.mal=.5);return}
    if(r==='grupo'){const l=cards.filter(o=>o.id===c.id);l.forEach(o=>{o.salto=.01;fx.burst(o.x+o.w/2,o.y+o.h/2,'#ffd23f',16,420);fx.aro(o.x+o.w/2,o.y+o.h/2,o.w*.5,'#4ee06b')});const a=c.animal;fx.pop(cv.width/2,120*u,`¡${a.es[0].toUpperCase()+a.es.slice(1)} = ${a.id}!`,'#4ee06b');if(a.voz&&!isMuted())speak(a.id);if(acabadoMem(s))acaba()}}
  start.onclick=()=>{if(enMapa()&&gana&&tablero<PANTALLAS_MEM.length)tablero++;gana=0;fin=null;deal();fx.clear();running=true;t0=performance.now();start.style.display='none';if(s){avisoT=0;marca()}else hud.textContent='0 movimientos';pon()};
  const menu=document.createElement('div');menu.className='moto-menu';menu.innerHTML=`<button><span>Mapa</span><b></b>${ESTRELLA}</button>`;menu.onclick=e=>e.stopPropagation();if(!copaHook.fn)box.appendChild(menu);
  let medido='';function pon(){menu.style.display=running||!enMapa()?'none':'';const k=`${enMapa()}|${gana}|${tablero}`;if(k===medido)return;medido=k;menu.querySelector('b').textContent=totalMedallas({med:medallasMem(load())});if(!running&&!fin&&!!s!==enMapa())deal()}
  function irA(n){tablero=n;fin=null;gana=0;hud.textContent='';start.textContent='▶ Empezar';fx.clear();deal();pon()}
  menu.firstChild.onclick=()=>{sfx('click');const p=load();mapa(box,{max:abiertasMem(p),med:medallasMem(p)},tablero,irA,{total:PANTALLAS_MEM.length,ambiente:PRADOS,zona:i=>mundoMem(i+1),fondo:'#a9dca0',yo:c=>{c.width=c.height=104;const im=imgOf(artPath('monkey-face')),f=()=>c.getContext('2d').drawImage(im,8,4,88,88);im.complete&&im.naturalWidth?f():im.addEventListener('load',f,{once:true})}})};
  deal();pon();bucle(cv,paso);
  cv.onpointerdown=e=>{if(!running||lock>0)return;const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)*devicePixelRatio,y=(e.clientY-r.top)*devicePixelRatio,u=unidad(cv.width,cv.height);
    const c=cards.find(c=>!c.up&&!c.done&&x>c.x&&x<c.x+c.w&&y>c.y&&y<c.y+c.h);if(!c)return;if(s){tocaMapa(c);return}
    c.up=true;open.push(c);sfx('click');haptic(8);if(c.c.voz&&!isMuted())speak(c.c.t);
    if(open.length===2){moves++;hud.textContent=moves+(moves===1?' movimiento':' movimientos');
      if(open[0].a.id===open[1].a.id){const id=c.a.id;open.forEach(o=>{o.done=true;o.salto=.01;fx.burst(o.x+o.w/2,o.y+o.h/2,'#ffd23f',16,420);fx.aro(o.x+o.w/2,o.y+o.h/2,o.w*.5,'#4ee06b')});fx.pop(cv.width/2,120*u,c.a.dice,'#4ee06b');if(conR)apuntar({materia:c.a.materia},true);if(!isMuted()&&c.a.palabra)speak(id);matched++;open=[];
        if(matched===cards.length/2){running=false;fin='espera';const stars=moves<=(conR?12:10)?5:moves<=(conR?17:14)?4:3; // con cartas distintas, un poco más de margen
          fx.fiesta(cv.width);setTimeout(()=>{if(!cv.isConnected)return;fin='¡Memoria de elefante!';addStars(stars);hud.textContent=`★ ${moves} movimientos\u00a0· +${stars} estrellas`;start.textContent='▶ Otra vez';start.style.display='block'},900)}}
      else{lock=.95;open.forEach(o=>o.mal=.5)}}};
}

// Simón dice sencillo
// Menú de los juegos con mapa y partida sin fin: solo con la partida parada y fuera de los campeonatos
function menuMapa(box,abre,cambia){const m=document.createElement('div');m.className='moto-menu';m.innerHTML=`<button><span>Mapa</span><b></b>${ESTRELLA}</button><button></button>`;m.onclick=e=>e.stopPropagation();const[a,b]=m.children;a.onclick=()=>{sfx('click');abre()};b.onclick=()=>{sfx('click');cambia()};if(!copaHook.fn)box.appendChild(m);
  let k0='';return{pon(oculto,medallas,otro){const k=`${oculto}|${otro}`;if(k===k0)return;k0=k;m.style.display=oculto?'none':'';a.querySelector('b').textContent=totalMedallas({med:medallas(load())});b.textContent=otro}}}
const yoDe=art=>c=>{c.width=c.height=104;const im=imgOf(artPath(art)),f=()=>c.getContext('2d').drawImage(im,8,4,88,88);im.complete&&im.naturalWidth?f():im.addEventListener('load',f,{once:true})};
export function simon(app,back){
  const{cv,ctx,hud,start}=shell(app,'Simón dice',icon('music'),back),esc=escenaConcierto(),box=cv.parentElement;
  const cols=['#ff4d5e','#2f9bff','#3ddc6a','#ffd23f','#b45cff','#ff8a1f'],osc=['#a81e35','#1257ab','#138a3c','#c08a00','#6a1fb0','#b04e00'],arte=['star','red-heart','musical-note','balloon','crown','bell'],EN=['red','blue','green','yellow'],curso=+cursoActual(),NOTA=[392,494,587,784,659,880];
  let seq=[],step=0,running=false,showing=false,voz=false,dicho='',lit=-1,brillos=[0,0,0,0,0,0],golpe=0,fin=null,partida=0;const fx=fxMake();
  // En el mapa mandan las reglas de simon.js: s es su estado. nivel 0 es la partida sin fin, la de siempre: la de los campeonatos y el nivel experto
  let s=null,nivel=copaHook.fn?0:Si.abiertas(load()),gana=0,fallos=0,rec=Si.record(load()),rot=0,rotA=0,batido=false;const enMapa=()=>nivel>0&&!_exp,N=()=>s?Si.botones(s):4;
  const geo=()=>{const w=cv.width,h=cv.height,u=unidad(w,h);return{x:w/2,y:h/2+24*u,R:Math.min(w*.44,(h-86*u)/2),u}};
  // Botón i: cuarto de anillo. 0 arriba izq., 1 arriba der., 2 abajo izq., 3 abajo der.
  const ANG4=[Math.PI,Math.PI*1.5,Math.PI*.5,0],ANG=i=>(N()===6?Math.PI*(i/3-.5):ANG4[i])+rot,ancho=()=>Math.PI*2/N();
  function paso(dt,now){
    const w=cv.width,h=cv.height,{x,y,R,u}=geo();golpe=Math.max(0,golpe-dt*2.2);
    esc.fondo(ctx,w,h,now/1000,lit>=0?cols[lit]:null,golpe,s?Si.mundoDe(nivel):0);rot+=(rotA-rot)*Math.min(1,dt*6);const arco=ancho(),peq=N()===6?.8:1;
    ctx.fillStyle='rgba(0,0,0,.4)';ctx.beginPath();ctx.ellipse(x,y+R*.12,R*1.08,R*1.05,0,0,7);ctx.fill();ctx.fillStyle='#17102e';ctx.beginPath();ctx.arc(x,y,R*1.05,0,7);ctx.fill();ctx.lineWidth=3*u;ctx.strokeStyle='#8f75d6';ctx.stroke();
    cols.slice(0,N()).forEach((c,i)=>{brillos[i]+=((lit===i?1:0)-brillos[i])*Math.min(1,dt*16);const b=brillos[i],a=ANG(i),m=a+arco/2,s=.045,ox=Math.cos(m)*R*.035*(1-b*.6),oy=Math.sin(m)*R*.035*(1-b*.6);
      const forma=(dy)=>{ctx.beginPath();ctx.arc(x+ox,y+oy+dy,R*.94,a+s,a+arco-s);ctx.arc(x+ox,y+oy+dy,R*.36,a+arco-s*2.4,a+s*2.4,true);ctx.closePath()};
      forma(R*.05*(1-b));ctx.fillStyle=osc[i];ctx.fill();forma(0);const g=ctx.createRadialGradient(x,y,R*.2,x,y,R);g.addColorStop(0,b>.3?'#fff':c);g.addColorStop(b>.3?.6:.5,c);g.addColorStop(1,b>.3?c:osc[i]);ctx.globalAlpha=.72+.28*b;ctx.fillStyle=g;ctx.fill();ctx.globalAlpha=1;
      if(b>.05){ctx.save();ctx.globalCompositeOperation='lighter';ctx.globalAlpha=b*.55;const cx=x+Math.cos(m)*R*.65,cy=y+Math.sin(m)*R*.65,hg=ctx.createRadialGradient(cx,cy,0,cx,cy,R*.95);hg.addColorStop(0,c);hg.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=hg;ctx.fillRect(cx-R,cy-R,R*2,R*2);ctx.restore()}
      const ix=x+Math.cos(m)*R*.65,iy=y+Math.sin(m)*R*.65,z=R*(.3+b*.09)*peq;ctx.fillStyle='rgba(255,255,255,.9)';ctx.beginPath();ctx.arc(ix,iy,z*.68,0,7);ctx.fill();fluentImg(ctx,arte[i],ix,iy-(_exp?z*.12:0),z*(_exp?.82:1));
      if(_exp&&!voz&&(curso<=2||seq.length<5))text(ctx,EN[i],ix,iy+z*.56,R*.115)}); // el nombre en inglés; en las rondas de voz se esconde
    if(voz&&showing&&dicho){ctx.fillStyle='rgba(20,10,50,.8)';ctx.beginPath();ctx.roundRect(x-R*.72,y-R*.98,R*1.44,R*.46,R*.14);ctx.fill();text(ctx,dicho,x,y-R*.64,R*.34,'#fff')}
    ctx.fillStyle='#2a1a56';ctx.beginPath();ctx.arc(x,y,R*.3,0,7);ctx.fill();ctx.lineWidth=4*u;ctx.strokeStyle='#ffd23f';ctx.stroke();
    if(running){text(ctx,String(seq.length),x,y+R*.07,R*.26,'#ffd23f');text(ctx,showing?(voz?'ESCUCHA':'MIRA'):s&&s.P.reves?'AL REVÉS':'TOCA',x,y+R*.2,R*(!showing&&s&&s.P.reves?.085:.1),showing?'#90e0ef':'#4ee06b');
      if(!showing&&step>0)for(let i=0;i<seq.length;i++){const a=-Math.PI/2+i/seq.length*6.283;ctx.fillStyle=i<step?'#4ee06b':'rgba(255,255,255,.3)';ctx.beginPath();ctx.arc(x+Math.cos(a)*R*.255,y+Math.sin(a)*R*.255,Math.min(3.4*u,R*.5/seq.length),0,7);ctx.fill()}}
    if(running&&s)for(let i=0;i<Si.VIDAS;i++){ctx.globalAlpha=i<s.vidas?1:.45;const k=i-1;drawHeartShape(ctx,w>h?x-R-44*u:w/2+k*38*u,w>h?y+k*38*u:y-R-34*u,14*u,i<s.vidas?'#ff4d6d':'#6b5a7a')}ctx.globalAlpha=1;
    fx.draw(ctx,dt);
    if(!running&&fin!=='espera'){
      cartel(ctx,w,h,fin||(s?`Canción ${nivel} · ${Si.MUNDOS[Si.mundoDe(nivel)].n}`:'¡Simón dice!'),s?fin?gana?`${gana} de 3 medallas`:'La próxima irá más despacio':Si.AYUDA[nivel]||Si.titulo(nivel):fin?`Has llegado al nivel ${seq.length}${copaHook.fn||_exp?'':` · Tu récord: ${rec}`}`:_exp?'Repite los colores: red, blue, green, yellow':rec&&!copaHook.fn?`Tu récord: nivel ${rec}`:'Mira la música de colores y repítela',now,w>h&&!copaHook.fn?w-300*devicePixelRatio:w*.9);
      if(gana)for(let i=0;i<3;i++)drawStarShape(ctx,w/2+(i-1)*52*u,h*.5-(i===1?117:112)*u,(i===1?20:17)*u,i<gana?'#ffd23f':'#6b5a7a');pon()}
  }
  const enciende=(i,ms)=>{lit=i;golpe=1;nota(NOTA[i],.3);setTimeout(()=>{if(lit===i)lit=-1},ms)};
  // La secuencia espera si el juego está en pausa: los turnos van con los fotogramas
  // En el nivel experto, desde la ronda 4, una sí y otra no: los colores no se encienden, se dicen (y se escriben) en inglés
  function show(){showing=true;voz=_exp&&seq.length>=4&&seq.length%2===0;dicho='';const mia=partida;let i=0,falta=voz?.7:.05;hud.textContent=voz?'¡En inglés! Escucha y lee':'Mira…';let u0=performance.now();const toca=()=>{showing=false;step=0;hud.textContent=s?`${s.P.reves?'Ahora al revés':'Tu turno'} · ${seq.length} de ${s.meta}`:'Tu turno · nivel '+seq.length},luz=()=>s?Si.ritmo(s):{luz:Math.max(180,330-seq.length*12),paso:Math.max(300,560-seq.length*22)};let girado=false;
    const tick=now=>{if(!cv.isConnected||!running||mia!==partida)return;falta-=Math.min(.05,(now-u0)/1000);u0=now;
      if(falta<=0){if(i>=seq.length){lit=-1;dicho='';if(s&&s.P.giro&&!girado){girado=true;rotA+=ancho()*(1+Math.floor(Math.random()*(N()-1)))*(Math.random()<.5?-1:1);hud.textContent='¡Gira!';sfx('click');falta=.95;requestAnimationFrame(tick);return}toca();return}
        if(voz){if(dicho){dicho='';falta=.14;requestAnimationFrame(tick);return}dicho=EN[seq[i++]];nota(330,.12,.05);if(!isMuted())speak(dicho);falta=.95;requestAnimationFrame(tick);return}
        const k=luz();enciende(seq[i++],k.luz);falta=k.paso/1000}
      requestAnimationFrame(tick)};requestAnimationFrame(tick)}
  start.onclick=()=>{if(enMapa()){if(gana&&nivel<Si.PANTALLAS.length)nivel++;prepara();seq=s.seq}else{s=null;rot=rotA=0;seq=[Math.floor(Math.random()*4)]}gana=0;fin=null;batido=false;running=true;pon();partida++;const mia=partida;fx.clear();running=true;showing=true;voz=false;dicho='';lit=-1;start.style.display='none';setTimeout(()=>{if(mia===partida)show()},450)};
  function prepara(){s=enMapa()?Si.crea(nivel,{fallos}):null;rot=rotA=0;step=0}
  const menu=menuMapa(box,()=>{const p=load();mapa(box,{max:Si.abiertas(p),med:Si.medallas(p)},nivel||Si.abiertas(p),irA,{total:Si.PANTALLAS.length,ambiente:ESCENARIOS,zona:i=>Si.mundoDe(i+1),fondo:'#cfa3ea',yo:yoDe('musical-note')})},()=>irA(nivel?0:Si.abiertas(load())));
  function pon(){menu.pon(running||_exp,Si.medallas,nivel?'Sin fin':'Canciones');if(!running&&!fin&&!!s!==enMapa())prepara()}
  function irA(n){if(n!==nivel)fallos=0;nivel=n;fin=null;gana=0;hud.textContent='';start.textContent='▶ Empezar';fx.clear();prepara();pon()}
  prepara();pon();bucle(cv,paso);
  function acaba(ok){running=false;fin='espera';if(ok)fx.fiesta(cv.width);setTimeout(()=>{if(!cv.isConnected)return;gana=ok?s.vidas:0;fallos=ok?0:fallos+1;if(ok){const p=load();Si.apuntaMedallas(p,nivel,gana);save(p)}fin=ok?'¡Qué ritmo!':'¡Casi, casi!';const stars=Si.premio(s);addStars(stars);hud.textContent=`+${stars} ${stars===1?'estrella':'estrellas'}`;start.textContent=ok&&nivel<Si.PANTALLAS.length?'▶ Siguiente':'▶ Otra vez';start.style.display='block'},ok?900:700)}
  function tocaMapa(idx,g){const era=Si.espera(s),r=Si.toca(s,idx),otra=ms=>{showing=true;const mia=partida;setTimeout(()=>{if(mia===partida&&running)show()},ms)};step=r==='ronda'||r==='gana'?0:s.paso;
    if(r==='bien')return;if(r==='ronda'){fx.pop(g.x,100*g.u,`¡${s.seq.length-1} de ${s.meta}!`);fx.aro(g.x,g.y,g.R,'#ffd23f');otra(800);return}
    if(r==='gana'){fx.aro(g.x,g.y,g.R,'#4ee06b');sfx('coin');acaba(true);return}
    fx.burst(g.x,g.y,'#ff4d5e',26,560);sfx('bad');haptic(60);setTimeout(()=>{if(cv.isConnected)enciende(era,420)},260);if(r==='falla'){hud.textContent='Era este. Mira otra vez';otra(1300)}else acaba(false)}
  cv.onpointerdown=e=>{if(!running||showing)return;const r=cv.getBoundingClientRect(),g=geo(),dx=(e.clientX-r.left)*devicePixelRatio-g.x,dy=(e.clientY-r.top)*devicePixelRatio-g.y,l=Math.hypot(dx,dy);
    if(l<g.R*.3||l>g.R*1.12)return;const V=Math.PI*2,an=Math.atan2(dy,dx),idx=Array.from({length:N()},(_,i)=>i).find(i=>(((an-ANG(i))%V)+V)%V<ancho())??0,m=ANG(idx)+ancho()/2,px=g.x+Math.cos(m)*g.R*.65,py=g.y+Math.sin(m)*g.R*.65;
    haptic(12);fx.burst(px,py,cols[idx],12,380);enciende(idx,220);if(s){tocaMapa(idx,g);return}
    if(idx===seq[step]){step++;if(step===seq.length){if(voz)apuntar({materia:'ingles'},true);else if(_exp&&seq.length<4&&!isMuted())speak(EN[idx]);showing=true;const mia=partida;seq.push(Math.floor(Math.random()*4));const nuevo=!copaHook.fn&&!_exp&&rec>0&&!batido&&seq.length>rec;if(nuevo){batido=true;sfx('coin');fx.fiesta(cv.width,50)}fx.pop(g.x,100*g.u,nuevo?'¡Nuevo récord!':'¡Nivel '+seq.length+'!');fx.aro(g.x,g.y,g.R,'#ffd23f');hud.textContent='Nivel '+seq.length;setTimeout(()=>{if(mia===partida)show()},800)}}
    else{fx.burst(g.x,g.y,'#ff4d5e',30,600);sfx('bad');haptic(60);running=false;if(voz)fx.pop(g.x,g.y-g.R*.5,'Era '+EN[seq[step]],'#fff');const stars=Math.max(1,seq.length-1);if(!copaHook.fn&&!_exp){const p=load();Si.apuntaRecord(p,seq.length);save(p);rec=Si.record(p)}fin=batido?'¡Nuevo récord!':seq.length>5?'¡Qué memoria!':'¡Casi, casi!';addStars(stars);hud.textContent=`★ Nivel ${seq.length}\u00a0· +${stars} estrellas`;start.textContent='▶ Otra vez';start.style.display='block'}};
}

// Alimenta a la rana: cortar cuerdas, explotar burbujas, soplar y soltar del imán. La física, el mapa y las medallas están en rana.js; las pantallas, en rana-niveles.js
export function cutRope(app,back){
  const{cv,ctx,hud,start}=shell(app,'Alimenta a la rana',icon('candy'),back),esc=escenaCharca(),box=cv.parentElement,fx=fxMake();
  const DIBUJOS={rana:drawFrogShape,estrella:drawStarShape,caramelo:drawCandyShape,text,nota,fxMake,pintaFilo},M=creaMesa(ctx,esc,fx,DIBUJOS); // la charca: física, dibujo y gestos (rana-mesa.js)
  let n=copaHook.fn?copaHook.rana:abiertasRana(load()),N,s,G,running=false,won=false,fin=null,gana=0,got=0,fallos=0,pasadas=0,toco=false,hearts=[],espera=0,sig=null,pal=null,palNivel=0,guia=null,gorro=gorroDe(load()),nuevo=null,dos=false,duelo=null;
  const dedos=new Map(),R=retos(box); // cada dedo lleva su propio trazo: { x, y, trail }
  const mundo=()=>mundoRana(n),{X,Y}=M;
  // En el nivel experto, las tres estrellas llevan los trozos de una palabra en inglés; la misma hasta pasar de pantalla
  function palabra(){if(!_exp||!R.palabras.length)return;if(!pal||palNivel!==n){const l=palabrasDe(R.palabras,R.curso,w=>deletreable(w)&&(R.curso>2||w.en.length<=5)&&(!pal||w.en!==pal.w.en));const w=l[Math.floor(Math.random()*l.length)];pal={w,t:trozos(w.en)};palNivel=n}pinta()}
  const pinta=()=>{if(running&&pal)R.html(`<img src="${artPath(pal.w.art)}" alt=""><span class="trozos">${pal.t.map((x,i)=>`<i class="${s.estrellas[i]&&s.estrellas[i].got?'si':''}">${s.estrellas[i]&&s.estrellas[i].got?x:'_'.repeat(x.length)}</i>`).join('')}</span>`)};
  // La ayuda va en el marcador, donde no tapa nada, hasta que el niño hace algo
  const marca=()=>{hud.textContent=!running?'':!toco&&AYUDA_RANA[n]?AYUDA_RANA[n]:`Pantalla ${n} · ★ ${got} de 3`};
  function setup(){G=campo(cv.width,cv.height,54*devicePixelRatio);N=nivelRana(n,G.vertical);s=M.pon(N,G);s.w=cv.width;s.h=cv.height;won=false;got=0;toco=false;espera=0;sig=null;guia=fallos>=CON_AYUDA?camino(N,G.vertical):null}
  const luego=(seg,f)=>{espera=seg;sig=f};
  function come(u){won=true;M.eatT=1.2;M.salto=1;haptic(40);const b=boca(s),rx=X(s.rana.x),ry=Y(s.rana.y);fx.burst(X(b.x),Y(b.y),'#ff8fab',18,420);fallos=0;pasadas++;
    for(let k=0;k<8;k++)hearts.push({x:rx+(Math.random()-.5)*150*u,y:ry-30*u,life:1+Math.random()});
    if(!copaHook.fn){const p=load();nuevo=apuntaMedallasRana(p,n,got);save(p)}
    const pts=got+2;addStars(pts,'',pasadas%3===0); // tres pantallas cuentan como una partida
    if(got===3)fx.fiesta(cv.width,60);if(pal){if(got===3)apuntar({materia:'ingles'},true);R.aviso(`${pal.w.en} = ${pal.w.es}`,true,1.5);if(!isMuted())speak(pal.w.en)}
    hud.textContent=`¡Ñam! ${got} de 3 estrellas · +${pts}`;
    luego(1.5,()=>{running=false;gana=premioRana(got);if(nuevo){gorro=nuevo.id;M.salto=1;sfx('win');fx.fiesta(cv.width,60)}fin=nuevo?'¡Gorro nuevo!':n===TOTAL_RANA?'¡Has pasado el mapa!':got===3?'¡Perfecto!':'¡Ñam, qué rico!';start.textContent=n<TOTAL_RANA&&!copaHook.fn?'▶ Siguiente':'▶ Otra vez';start.style.display='block';hud.textContent='';dedos.clear();R.quita();pon()})}
  function falla(r,u){fallos++;const x=X(s.c.x),y=Y(s.c.y);if(r==='pincha'){sfx('crash');haptic(40);fx.burst(x,y,'#ff4d6d',22,420)}else if(r==='cae'&&s.c.y>s.H*.9){sfx('splash');fx.burst(x,cv.height*.95,'#bdf0ff',20,480)}else sfx('bad');
    hud.textContent=r==='pincha'?'¡Ay, pincha! Prueba otra vez':r==='sube'?'¡Se fue volando! Prueba otra vez':s.c.y>s.H*.9?'¡Al agua! Prueba otra vez':'¡Se escapó! Prueba otra vez';luego(.9,()=>{setup();pinta();marca()})}
  // La mano enseña el gesto en la primera pantalla de cada pieza
  function mano(u,t){if(won||sig)return;const k=(t*.8)%1;let x,y;
    if(n===1&&!toco){x=X(s.c.x)+(k-.5)*130*u;y=Y((s.cuerdas[0].ay+s.c.y)/2)}
    else if(n===6&&s.burbuja){x=X(s.c.x);y=Y(s.c.y)+Math.sin(t*7)*5*u}
    else if(n===21&&s.sujeto){x=X(s.sujeto.x);y=Y(s.sujeto.y)+Math.sin(t*7)*5*u}
    else if(n===11&&s.ventiladores[0].t<0){x=X(s.ventiladores[0].x);y=Y(s.ventiladores[0].y)+Math.sin(t*7)*5*u}else return;
    ctx.globalAlpha=n===1?Math.sin(k*Math.PI):1;fluentImg(ctx,'index-pointing-up',x,y+26*u,50*u);ctx.globalAlpha=1}
  function paso(dt,now){
    if(duelo){duelo.paso(dt,now);return}
    const w=cv.width,h=cv.height,t=now/1000;
    if(s.w!==w||s.h!==h){if(sig&&won){const e=espera,f=sig,g=got;setup();won=true;got=g;luego(e,f)}else{setup();if(running){marca();pinta()}}} // giró el móvil: se recoloca la pantalla
    const u=G.k/3.9;
    if(espera>0){espera-=dt;if(espera<=0&&sig){const f=sig;sig=null;f()}}
    if(running&&!won&&!sig){const r=M.avanza(dt*(guia?.8:1),(i,x,y)=>{got++;marca();fx.pop(x,y,pal?pal.t[i]:'+1');pinta()});if(r==='come')come(u);else if(r)falla(r,u)}
    esc.fondo(ctx,w,h,t,mundo());
    M.pinta(h,t,dt,{guia:!won&&running?guia:null,atenta:running&&!won,oculto:won||!!(sig&&running),gorro,texto:pal&&running?i=>pal.t[i]:null});
    hearts=hearts.filter(q=>{q.y-=95*u*dt;q.life-=dt;ctx.globalAlpha=Math.min(1,Math.max(0,q.life)*1.6);drawHeartShape(ctx,q.x,q.y,13*u,'#ff5d8f');ctx.globalAlpha=1;return q.life>0});
    if(running)mano(u,t);
    dedos.forEach(d=>pintaFilo(ctx,d.trail,u,now));
    fx.draw(ctx,dt);
    if(dos){cartel(ctx,w,h,'Rojo contra Azul','Con tres estrellas salpicas de barro al otro',now);return}
    if(running&&!pal)palabra(); // las palabras pueden llegar con la partida empezada
    if(!running){const z=unidad(w,h);cartel(ctx,w,h,fin||`Pantalla ${n} · ${MUNDOS_RANA[mundo()].n}`,fin?nuevo?nuevo.n:`${got} de 3 estrellas`:AYUDA_RANA[n]||'Da el caramelo a la rana',now,w>h?Math.min(w*.9,w-290*w/(cv.clientWidth||w)):w*.9);
      if(gana)for(let i=0;i<3;i++)drawStarShape(ctx,w/2+(i-1)*52*z,h*.5-(i===1?128:120)*z,(i===1?25:21)*z,i<got?'#ffd23f':'#6b5a7a')}
  }
  // Dos jugadores en el mismo móvil (rana-duelo.js). Al acabar se queda el resultado de cada uno en su lado
  function empiezaDuelo(){fin=null;hud.textContent='';start.style.display='none';running=true;box.classList.remove('fruta-fin');box.classList.add('fruta-dos');pon();
    duelo=creaDueloRana(cv,ctx,DIBUJOS,()=>{running=false;box.classList.replace('fruta-dos','fruta-fin');try{addStars(2)}catch(e){}start.textContent='▶ Revancha';start.style.display='block';pon()})}
  start.onclick=()=>{if(dos){empiezaDuelo();return}if(gana&&n<TOTAL_RANA&&!copaHook.fn){n++;fallos=0}empieza()};
  function empieza(){gana=0;fin=nuevo=null;setup();fx.clear();hearts=[];running=true;start.style.display='none';pal=null;palabra();marca();pon()}
  // Mapa y repetir: solo con la partida parada y fuera de los campeonatos
  const menu=document.createElement('div');menu.className='moto-menu con-pistas';menu.innerHTML=`<button><span>Mapa</span><b></b>${ESTRELLA}</button><button>Gorros</button><button></button><button>Repetir</button>`;menu.onclick=e=>e.stopPropagation();if(!copaHook.fn)box.appendChild(menu);
  const[plano,ropa,par,otra]=menu.children;par.onclick=()=>{sfx('click');if(dos){irA(n);return}dos=true;fallos=0;gana=0;fin=nuevo=null;setup();hud.textContent='';start.textContent='▶ Empezar';pon()};ropa.onclick=()=>{sfx('click');armario(box,load,save,drawFrogShape,g=>{gorro=g})};
  function pon(){menu.style.display=running?'none':'';plano.querySelector('b').textContent=totalMedallas({med:medallasRana(load())});otra.style.display=gana&&n<TOTAL_RANA&&!dos?'':'none';par.textContent=dos?'1 jugador':'2 jugadores';plano.style.display=ropa.style.display=dos?'none':'';box.classList.toggle('en-duelo',dos)}
  function irA(k){dos=false;duelo=null;box.classList.remove('fruta-fin','fruta-dos');hud.textContent='';n=k;fallos=0;fin=nuevo=null;gana=0;setup();start.textContent='▶ Empezar';pon()}
  plano.onclick=()=>{sfx('click');const p=load();mapa(box,{max:abiertasRana(p),med:medallasRana(p)},n,irA,{total:TOTAL_RANA,ambiente:CHARCAS,zona:i=>mundoRana(i+1),fondo:'#8fd6e8',yo:c=>{c.width=116;c.height=104;drawFrogShape(c.getContext('2d'),58,82,gorro?.44:.56,'idle',0,gorro)}})};
  otra.onclick=()=>{sfx('click');empieza()};
  setup();pon();bucle(cv,paso);
  const punto=e=>{const r=cv.getBoundingClientRect(),d=devicePixelRatio;return[(e.clientX-r.left)*d,(e.clientY-r.top)*d]};
  const dedo=(e,x,y)=>dedos.set(e.pointerId,{x,y,trail:[{x,y,t:performance.now()}]}),hizo=()=>{if(!toco){toco=true;marca()}};
  cv.onpointerdown=e=>{if(!running)return;const[x,y]=punto(e);if(duelo){duelo.baja(e.pointerId,x,y);return}dedo(e,x,y);if(won||sig)return;
    if(M.toca(x,y))hizo()};
  cv.onpointermove=e=>{if(!running||(e.pointerType==='mouse'&&!e.buttons))return;const[x,y]=punto(e),d=dedos.get(e.pointerId);if(duelo){duelo.mueve(e.pointerId,x,y);return}if(!d){dedo(e,x,y);return}
    d.trail.push({x,y,t:performance.now()});
    if(!won&&!sig&&M.corta(d.x,d.y,x,y))hizo();
    d.x=x;d.y=y};
  cv.onpointerup=cv.onpointerleave=cv.onpointercancel=e=>{dedos.delete(e.pointerId);if(duelo)duelo.sube(e.pointerId)};
}

// Ordena las bolas (estilo Ball Sort)
export function ballSort(app,back){
  const{cv,ctx,hud,start}=shell(app,'Ordena las bolas',icon('tube'),back),esc=escenaBolas(),box=cv.parentElement;
  const cols=['#ff4d5e','#2f9bff','#36cf62','#ffc928'];
  let tubes=[],sel=-1,moves=0,running=false,fin=null,vuelos=[],alza=0,nope={i:-1,t:0};const hist=[],fx=fxMake(),R=retos(cv.parentElement);
  // En el mapa mandan las reglas de bolas.js: s es su estado. Los campeonatos y el nivel experto siguen con la partida de cuatro colores
  let s=null,nivel=copaHook.fn?0:abiertasBol(load()),gana=0,guia=null,avisoT=0;const enMapa=()=>nivel>0&&!_exp,CLASICO=[4,4,4,4,4,4];
  // Bolas 0-15: cuatro colores de cuatro. En el nivel experto llevan texto y van juntas las que valen lo mismo; dos familias comparten color: hay que leerlas.
  let conR=_exp,fam=familias(R.nivel('maths')),partida=0,rojo=2;const G=b=>b>>2,col=b=>cols[conR&&G(b)===3?rojo:G(b)],et=b=>fam[G(b)].l[b&3];
  const lleno=t=>t.length===4&&t.every(b=>G(b)===G(t[0]));
  function deal(){
    guia=null;avisoT=0;sel=-1;hist.length=0;vuelos=[];fx.clear();moves=0;if(enMapa()){conR=false;s=creaBol(nivel);tubes=s.tubos;return}s=null;
    conR=_exp;if(conR)fam=familias(R.nivel('maths'),partida++%2===1);rojo=Math.floor(Math.random()*3);
    do{const balls=[];cols.forEach((c,i)=>{for(let k=0;k<4;k++)balls.push(i*4+k)});
      for(let i=balls.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[balls[i],balls[j]]=[balls[j],balls[i]]}
      tubes=[];for(let t=0;t<4;t++)tubes.push(balls.slice(t*4,t*4+4));}while(tubes.some(lleno));
    tubes.push([]);tubes.push([]);sel=-1;moves=0;hist.length=0;vuelos=[];fx.clear();
  }
  const geom=()=>{const g=sitiosBol(cv.width,cv.height,devicePixelRatio,s?s.cabe:CLASICO,!!s);g.cx=i=>g.T[i].x;g.cy=(i,j)=>g.T[i].base-g.b*.36-(j+.5)*g.b;return g}; // caben cuatro dentro del tubo y una levantada por encima
  const pintaBola=(x,y,r,c)=>{if(s){tapadaBol(s,c)?pintaTapada(ctx,x,y,r):bolaMapa(ctx,x,y,r,G(c));return}bola(ctx,x,y,r,col(c));if(conR)drawOp(ctx,{t:et(c)},x,y,r*.74,r*1.8)};
  function paso(dt,now){
    const w=cv.width,h=cv.height,g=geom(),{b,tw,u}=g,suelo=g.filas.at(-1).y;esc(ctx,w,h,now/1000,suelo+6*u,s?mundoBol(nivel):0);if(avisoT>0&&(avisoT-=dt)<=0&&running)marca();
    alza+=((sel>=0?1:0)-alza)*Math.min(1,dt*16);nope.t=Math.max(0,nope.t-dt);vuelos=vuelos.filter(v=>{v.t+=dt;if(v.t>=v.dur){sfx('land');return false}return true});
    g.filas.forEach(({x0,x1,y},k)=>{const an=x1-x0;if(y===suelo){ctx.fillStyle='rgba(60,25,5,.28)';ctx.beginPath();ctx.ellipse((x0+x1)/2,y+12*u,an*.56,10*u,0,0,7);ctx.fill()}
      ctx.fillStyle='#a86632';ctx.beginPath();ctx.roundRect(x0-18*u,y-b*1.5,an+36*u,11*u,5*u);ctx.fill()}); // soporte, por detrás
    tubes.forEach((tube,i)=>{const{y0,th}=g.T[i],x=g.cx(i)-tw/2+(nope.i===i?Math.sin(nope.t*45)*5*u*(nope.t>0):0),on=sel===i,ok=lleno(tube)&&!vuelos.some(v=>v.a===i);
      const forma=()=>{ctx.beginPath();ctx.moveTo(x,y0);ctx.lineTo(x,y0+th-tw*.42);ctx.quadraticCurveTo(x,y0+th,x+tw/2,y0+th);ctx.quadraticCurveTo(x+tw,y0+th,x+tw,y0+th-tw*.42);ctx.lineTo(x+tw,y0)};
      forma();ctx.fillStyle=ok?'rgba(190,255,205,.6)':on?'rgba(255,243,190,.6)':'rgba(255,255,255,.34)';ctx.fill();
      tube.forEach((c,j)=>{if(vuelos.some(v=>v.a===i&&v.j===j))return;const arriba=on&&j===tube.length-1;pintaBola(g.cx(i)+(x+tw/2-g.cx(i)),arriba?g.cy(i,j)+(y0-b*.62-g.cy(i,j))*alza+Math.sin(now/220)*2*u:g.cy(i,j),b*.48,c)});
      ctx.fillStyle='rgba(255,255,255,.5)';ctx.beginPath();ctx.roundRect(x+tw*.1,y0+b*.35,tw*.09,th*.62,tw*.05);ctx.fill();if(s&&cerradoBol(s,i)){forma();ctx.fillStyle='rgba(29,20,64,.45)';ctx.fill()}
      forma();ctx.lineWidth=(on?5:3.4)*u;ctx.strokeStyle=on?'#ffb703':ok?'#22a350':'rgba(255,255,255,.95)';ctx.stroke();
      ctx.fillStyle=on?'#ffd23f':'#fff';ctx.beginPath();ctx.roundRect(x-5*u,y0-4*u,tw+10*u,8*u,4*u);ctx.fill();ctx.lineWidth=1.5*u;ctx.strokeStyle='rgba(29,20,64,.4)';ctx.stroke();
      if(ok){ctx.fillStyle='#c98b4c';ctx.beginPath();ctx.roundRect(x+tw*.1,y0-17*u,tw*.8,22*u,5*u);ctx.fill();ctx.strokeStyle='#7d4f27';ctx.lineWidth=2*u;ctx.stroke();if(!gana)drawStarShape(ctx,x+tw/2,y0-24*u,11*u)}
      if(s&&cerradoBol(s,i))pintaCandado(ctx,x+tw/2,y0+th*.5,b*.72,faltanBol(s))}); // tapón de corcho y candado
    g.filas.forEach(({x0,x1,y})=>{const an=x1-x0;ctx.fillStyle='#c98247';ctx.beginPath();ctx.roundRect(x0-18*u,y-tw*.24,an+36*u,tw*.24+8*u,7*u);ctx.fill();ctx.strokeStyle='rgba(84,42,15,.6)';ctx.lineWidth=2.5*u;ctx.stroke();ctx.fillStyle='rgba(255,225,180,.45)';ctx.fillRect(x0-13*u,y-tw*.24+3*u,an+26*u,3*u)});
    if(running&&guia&&!vuelos.length){const q=guia[sel===guia[0]?1:0];pintaFlecha(ctx,g.cx(q),g.T[q].y0-b*.18,b*.72,now)}
    vuelos.forEach(v=>{const de=g.cy(v.de,v.dj);if(v.t<0){pintaBola(g.cx(v.de),de,b*.48,v.c);return}const k=v.t/v.dur,xa=g.cx(v.de),xb=g.cx(v.a),ha=g.T[v.de].y0-b*.75,hb=g.T[v.a].y0-b*.75;let x,y; // sube, cruza en arco y cae
      if(k<.2){x=xa;y=(v.n?de:ha)+(ha-(v.n?de:ha))*k/.2}else if(k<.62){const q=(k-.2)/.42;x=xa+(xb-xa)*q;y=ha+(hb-ha)*q-Math.sin(q*Math.PI)*b*.35}else{const q=(k-.62)/.38;x=xb;y=hb+(g.cy(v.a,v.j)-hb)*q*q}pintaBola(x,y,b*.48,v.c)});
    fx.draw(ctx,dt);if(!running&&fin!=='espera'){const t=s&&topesBol(s);
      cartel(ctx,w,h,fin||(s?`Nivel ${nivel} · ${MUNDOS_BOL[mundoBol(nivel)].n}`:'¡Ordena las bolas!'),fin?gana&&gana<3?`${moves} movimientos · Para 3 medallas: ${t[0]} o menos`:s?`${moves} movimientos · 3 de 3 medallas`:`En ${moves} movimientos`:s?AYUDA_BOL[nivel]||tituloBol(nivel):_exp?'En cada tubo, las que valen lo mismo. ¡Lee las bolas!':'Toca un tubo y luego otro · Junta los colores',now,w>h&&s?w-300*devicePixelRatio:w*.9);
      if(gana)for(let i=0;i<3;i++)drawStarShape(ctx,w/2+(i-1)*52*u,h*.5-(i===1?117:112)*u,(i===1?20:17)*u,i<gana?'#ffd23f':'#6b5a7a');pon()}
    ub.style.display=running?'':'none';pb.style.display=running&&s?'':'none';
  }
  const ub=document.createElement('button');ub.textContent='↶ Deshacer';ub.style.cssText="position:absolute;left:calc(14px + env(safe-area-inset-left));bottom:calc(14px + env(safe-area-inset-bottom));z-index:6;padding:.6rem .9rem;border-radius:1.2rem;background:#ffd23f;border:3px solid #fff;font-family:'Lilita One',system-ui;color:#1d1440";
  const pb=document.createElement('button');pb.textContent='Pista';pb.className='bolas-pista';box.append(ub,pb);
  const di=(t,seg=2.4)=>{avisoT=seg;hud.textContent=t},marca=()=>{if(avisoT<=0)hud.textContent=s?`${s.mov} ${s.mov===1?'movimiento':'movimientos'}\u00a0· ${medallasConBol(s,s.mov)} de 3 ★`:`${moves} ${moves===1?'movimiento':'movimientos'}`};
  const vuela=(de,a,n,dj0,j0)=>{for(let k=0;k<n;k++)vuelos.push({de,a,j:j0+k,dj:dj0-k,n:k,c:tubes[a][j0+k],t:-k*.09,dur:.42})};
  ub.onclick=()=>{if(!running||vuelos.length)return;if(s){const m=s.hist.at(-1);if(!m)return;const j0=tubes[m.a].length,dj=tubes[m.b].length-1;deshazBol(s);sel=-1;guia=null;avisoT=0;vuela(m.b,m.a,m.n,dj,j0);sfx('click');marca();return}const m=hist.pop();if(!m)return;const j0=tubes[m.f].length,dj=tubes[m.t].length-1;for(let k=0;k<m.n;k++)tubes[m.f].push(tubes[m.t].pop());sel=-1;vuela(m.t,m.f,m.n,dj,j0);sfx('click')};
  // La pista vuelve atrás si por ahí ya no se podía y señala el siguiente movimiento. Cuesta 3, pero es gratis si no queda ninguno
  pb.onclick=()=>{if(!running||!s||vuelos.length||guia)return;const gratis=atascadoBol(s),r=pistaBol(s);if(!r.va)return;for(let i=0;i<r.atras;i++)deshazBol(s);if(!gratis)s.mov+=PISTA_BOL;sel=-1;guia=r.va;sfx('good');di(r.atras?'Por ahí no salía: he vuelto atrás':gratis?'Sigue la flecha':`Sigue la flecha · +${PISTA_BOL} movimientos`)};
  const celebra=(i,ball)=>setTimeout(()=>{if(!cv.isConnected||!tubes[i])return;const q=geom(),{y0,th}=q.T[i];fx.burst(q.cx(i),y0+th/2,s?COLORES_BOL[G(ball)]:col(ball),18,420);fx.aro(q.cx(i),y0,q.tw*.6,'#ffd23f');fx.pop(q.cx(i),y0-20*q.u,conR?`¡${fam[G(ball)].n}!`:'¡Tubo!','#4ee06b');if(conR)apuntar({materia:partida%2?'maths':'ingles'},true)},600);
  function pasa(a,b){ // un movimiento en el mapa
    const dj=tubes[a].length-1,j0=tubes[b].length,ball=tubes[a][dj],cerca=faltanBol(s),n=mueveBol(s,a,b);moves=s.mov;vuela(a,b,n,dj,j0);sel=-1;guia=null;avisoT=0;marca();if(lleno(tubes[b]))celebra(b,ball);
    if(cerca&&!faltanBol(s)){const S=s;setTimeout(()=>{if(!cv.isConnected||s!==S||!running)return;const q=geom(),i=s.cierre.i;fx.burst(q.cx(i),q.T[i].y0+q.T[i].th/2,'#ffc928',22,460);sfx('coin');di('¡Candado abierto! Otro tubo para ti')},700)}
    if(acabadoBol(s)){running=false;fin='espera';setTimeout(()=>{if(!cv.isConnected)return;moves=s.mov;gana=medallasConBol(s,moves);const p=load();apuntaMedallasBol(p,nivel,gana);save(p);fin='¡Todo ordenado!';fx.fiesta(cv.width);const stars=premioBol(s,moves);addStars(stars);hud.textContent=`+${stars} estrellas`;start.textContent=nivel<PANTALLAS_BOL.length?'▶ Siguiente':'▶ Otra vez';start.style.display='block'},1200)}
    else if(atascadoBol(s))di('Sin salida: deshaz o pide una pista',6)}
  start.onclick=()=>{if(enMapa()&&gana&&nivel<PANTALLAS_BOL.length)nivel++;gana=0;deal();running=true;fin=null;start.style.display='none';marca();pon()};
  const menu=document.createElement('div');menu.className='moto-menu';menu.innerHTML=`<button><span>Mapa</span><b></b>${ESTRELLA}</button>`;menu.onclick=e=>e.stopPropagation();if(!copaHook.fn)box.appendChild(menu);
  let medido='';function pon(){menu.style.display=running||!enMapa()?'none':'';const k=`${enMapa()}|${gana}|${nivel}|${running}`;if(k===medido)return;medido=k;menu.querySelector('b').textContent=totalMedallas({med:medallasBol(load())});if(!running&&!fin&&!!s!==enMapa())deal()}
  function irA(n){nivel=n;fin=null;gana=0;hud.textContent='';start.textContent='▶ Empezar';deal();pon()}
  menu.firstChild.onclick=()=>{sfx('click');const p=load();mapa(box,{max:abiertasBol(p),med:medallasBol(p)},nivel,irA,{total:PANTALLAS_BOL.length,ambiente:SALAS,zona:i=>mundoBol(i+1),fondo:'#9bdde8',yo:c=>{c.width=c.height=104;bolaMapa(c.getContext('2d'),52,50,40,3)}})};
  deal();pon();bucle(cv,paso);
  cv.onpointerdown=e=>{if(!running||vuelos.some(v=>v.t<.2))return;const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)*devicePixelRatio,y=(e.clientY-r.top)*devicePixelRatio,g=geom();let idx=-1;
    tubes.forEach((t,i)=>{const dy=g.T[i].base-g.b*2.6-y;if(Math.abs(x-g.cx(i))<(g.tw+g.gap)/2&&(!s||Math.abs(dy)<g.paso/2))idx=i});
    if(idx<0)return;haptic(8);
    if(s&&cerradoBol(s,idx)){const k=faltanBol(s);di(k===1?'Completa un tubo para abrirlo':`Completa ${k} tubos para abrirlo`);nope={i:idx,t:.3};sfx('bad');return}
    if(sel<0){if(tubes[idx].length&&!lleno(tubes[idx])){sel=idx;alza=0;sfx('click')}else nope={i:idx,t:.3};return}
    if(sel===idx){sel=-1;return}
    if(s){if(pasanBol(s,sel,idx))pasa(sel,idx);else if(tubes[idx].length&&!lleno(tubes[idx])){nope={i:idx,t:.25};sel=idx;alza=0;sfx('click')}else nope={i:idx,t:.3};return}
    const from=tubes[sel],to=tubes[idx],ball=from[from.length-1];
    if(to.length<4&&(!to.length||G(to[to.length-1])===G(ball))){
      // Mover todas las iguales de arriba que quepan
      const dj=from.length-1,j0=to.length;let n=0;while(from.length&&G(from[from.length-1])===G(ball)&&to.length<4){to.push(from.pop());n++}
      moves++;hud.textContent=moves+(moves===1?' movimiento':' movimientos');hist.push({f:sel,t:idx,n});vuela(sel,idx,n,dj,j0);sel=-1;
      if(lleno(to))celebra(idx,ball);
      if(tubes.every(t=>!t.length||lleno(t))){running=false;fin='espera';const stars=moves<=14?6:moves<=20?5:4; // vale completarlos en cualquier tubo
        setTimeout(()=>{if(!cv.isConnected)return;fin='¡Todo ordenado!';fx.fiesta(cv.width);addStars(stars);hud.textContent=`★ ¡Ordenado en ${moves}! +${stars} estrellas`;start.textContent='▶ Otra vez';start.style.display='block'},1200)}
    }else if(to.length&&to.length<4&&col(to[to.length-1])===col(ball)){ // mismo color, otra familia: se explica
      const vale=b=>{const n=fam[G(b)].n;return et(b)===n?n:/^[a-z]/.test(n)?`${et(b)}: ${n}`:`${et(b)} = ${n}`};R.aviso(`${vale(ball)} · ${vale(to[to.length-1])}`,false,2.6);sfx('bad');nope={i:idx,t:.3};sel=-1;
    }else if(tubes[idx].length&&!lleno(tubes[idx])){nope={i:idx,t:.25};sel=idx;alza=0;sfx('click')}else nope={i:idx,t:.3};
  };
}

// 2048 sencillo
export function game2048(app,back){
  const{cv,ctx,hud,start}=shell(app,'2048',icon('numbers'),back),esc=escenaJuguetes(),box=cv.parentElement;
  let grid=[],score=0,running=false,won=false,fin=null,movs=[],nac=[],ta=9,sig=null,mision=0,sale=0;const fx=fxMake(),ANIM=.12,R=retos(cv.parentElement);
  // En el mapa mandan las reglas de fichas.js: s es su estado. nivel 0 es la partida sin fin, la de siempre: la de los campeonatos y el nivel experto
  let s=null,nivel=copaHook.fn?0:Fi.abiertas(load()),gana=0,barre=0,rec=Fi.record(load()),batido=false;const enMapa=()=>nivel>0&&!_exp,L=()=>s?s.l:4,DEMO=[2,0,0,4,0,8,16,0,0,64,32,0,128,0,0,256];
  // Misión del nivel experto: una cuenta cuya respuesta es la ficha que hay que fabricar
  function nuevaMision(){if(!_exp)return;const max=Math.max(...grid,4),l=[8,16,32,64,128,256,512].filter(v=>v<=max*2&&v!==mision);mision=l[Math.floor(Math.random()*l.length)]||16;const t=misionFicha(R.nivel('maths'),mision);R.pon({materia:'maths',prompt:`Fabrica: ${t}`,solucion:`${t} = ${mision}`,decir:'Fabrica '+t.replace('−','menos'),voz:false,ops:[]})}
  const palette={1:'#ff8fe0',2:'#7cc8ff',4:'#5fd6b4',8:'#8ddb5a',16:'#ffd23f',32:'#ffa63d',64:'#ff7a59',128:'#ff5d8f',256:'#d666ff',512:'#8f6bff',1024:'#4f7bff',2048:'#ffb703'};
  const marcaPts=()=>{const v=copaHook.fn||_exp;if(!v&&rec&&!batido&&score>rec){batido=true;sfx('coin');fx.pop(cv.width/2,cv.height*.3,'¡Nuevo récord!','#ffd23f')}hud.textContent=score+' pts'+(v||!rec?'':`\u00a0· Récord ${Math.max(rec,score)}`)};
  function add(){const empty=[];grid.forEach((v,i)=>{if(!v)empty.push(i)});if(empty.length){const i=empty[Math.floor(Math.random()*empty.length)];grid[i]=Math.random()<.9?2:4;nac.push({i,k:'nueva'})}}
  function geo(){const w=cv.width,h=cv.height,u=unidad(w,h),s=Math.min(w-40*u,h-92*u);return{s,cell:s/L(),gap:8*u,x0:(w-s)/2,y0:h>w?(h-s)/2:66*u,u}}
  function ficha(v,cx,cy,k,g,now){ // bloque de juguete con carita; más contento cuanto más grande
    const z=(g.cell-g.gap)*k,r=z*.2;if(v<0){piedra(v,cx,cy,z);return}const c=palette[v]||'#3c3a5a';ctx.save();ctx.translate(cx,cy);
    ctx.fillStyle='rgba(29,20,64,.3)';ctx.beginPath();ctx.roundRect(-z/2,-z/2+z*.07,z,z,r);ctx.fill();ctx.fillStyle=c;ctx.beginPath();ctx.roundRect(-z/2,-z/2,z,z,r);ctx.fill();
    ctx.fillStyle='rgba(20,10,60,.2)';ctx.beginPath();ctx.roundRect(-z/2,z*.33,z,z*.17,[0,0,r,r]);ctx.fill();ctx.fillStyle='rgba(255,255,255,.38)';ctx.beginPath();ctx.roundRect(-z*.4,-z*.44,z*.8,z*.13,z*.06);ctx.fill();
    if(v>=2048){ctx.lineWidth=z*.05;ctx.strokeStyle='#fff';ctx.beginPath();ctx.roundRect(-z/2,-z/2,z,z,r);ctx.stroke()}
    const n=Math.log2(v),pest=(now/1000+n*.7)%3.4<.12;ctx.fillStyle='#1d1440';[-1,1].forEach(q=>{ctx.beginPath();ctx.ellipse(q*z*.16,-z*.15,z*.045,pest?z*.008:z*.06,0,0,7);ctx.fill()});
    ctx.strokeStyle='#1d1440';ctx.lineWidth=z*.03;ctx.lineCap='round';ctx.beginPath();ctx.arc(0,-z*.13,z*(.05+Math.min(8,n)*.004),.15*Math.PI,.85*Math.PI);if(n>=6){ctx.closePath();ctx.fillStyle='#b3264f';ctx.fill()}ctx.stroke();
    ctx.fillStyle='rgba(255,90,130,.4)';[-1,1].forEach(q=>{ctx.beginPath();ctx.arc(q*z*.29,-z*.07,z*.05,0,7);ctx.fill()});
    if(v===Fi.COMODIN)drawStarShape(ctx,0,z*.29,z*.17*(1+Math.sin(now/200)*.1),'#ffe14d');else text(ctx,String(v),0,z*.33,z*(v<100?.4:v<1000?.34:.27));ctx.restore()}
  function piedra(v,x,y,z){ctx.save();ctx.translate(x,y);const pts=[[-.46,.1],[-.4,-.28],[-.12,-.46],[.24,-.43],[.46,-.14],[.43,.28],[.18,.46],[-.28,.44]],f=dy=>{ctx.beginPath();pts.forEach(([a,b])=>ctx.lineTo(a*z,b*z+dy));ctx.closePath()};f(z*.06);ctx.fillStyle='rgba(29,20,64,.3)';ctx.fill();f(0);ctx.fillStyle='#98929f';ctx.fill();ctx.lineWidth=z*.045;ctx.strokeStyle='#5d5769';ctx.lineJoin='round';ctx.stroke();ctx.fillStyle='rgba(255,255,255,.35)';ctx.beginPath();ctx.ellipse(-z*.12,-z*.25,z*.17,z*.07,-.4,0,7);ctx.fill();if(v===Fi.ROTA){ctx.strokeStyle='#2f2a3a';ctx.lineWidth=z*.05;ctx.beginPath();[[.05,-.43],[-.06,-.12],[.13,.04],[-.02,.43]].forEach(([a,b])=>ctx.lineTo(a*z,b*z));ctx.moveTo(.13*z,.04*z);ctx.lineTo(.42*z,.1*z);ctx.stroke()}ctx.restore()}
  function paso(dt,now){
    const w=cv.width,h=cv.height,g=geo(),{s:lado,cell,gap,x0,y0,u}=g;esc.fondo(ctx,w,h,now/1000,enMapa()&&s?Fi.mundoDe(nivel):0);ta+=dt;if(barre>0&&(barre-=dt)<=0)limpia();if(sale>0&&running){sale-=dt;if(sale<=0)nuevaMision()}if(sig&&ta>=ANIM){const f=sig;sig=null;f()}
    ctx.fillStyle='rgba(29,20,64,.25)';ctx.beginPath();ctx.roundRect(x0-gap*1.4,y0-gap*.4,lado+gap*2.8,lado+gap*2.6,20*u);ctx.fill();ctx.fillStyle='#fff8ec';ctx.beginPath();ctx.roundRect(x0-gap*1.4,y0-gap*1.4,lado+gap*2.8,lado+gap*2.8,20*u);ctx.fill();ctx.strokeStyle='#ff9f1c';ctx.lineWidth=5*u;ctx.stroke();
    const l=L(),C=i=>[x0+(i%l+.5)*cell,y0+(Math.floor(i/l)+.5)*cell];for(let i=0;i<l*l;i++){const[a,b]=C(i);ctx.fillStyle='rgba(120,100,170,.14)';ctx.beginPath();ctx.roundRect(a-(cell-gap)/2,b-(cell-gap)/2,cell-gap,cell-gap,(cell-gap)*.2);ctx.fill()}
    if(ta<ANIM){const k=1-Math.pow(1-ta/ANIM,2);movs.forEach(m=>{const[a,b]=C(m.de),[c,d]=C(m.a);ficha(m.v,a+(c-a)*k,b+(d-b)*k,1,g,now)})}
    else grid.forEach((v,i)=>{if(!v)return;const n=nac.find(q=>q.i===i),q=(ta-ANIM)/.16,k=!n||q>=1?1:n.k==='nueva'?.2+.8*q:1+Math.sin(q*Math.PI)*.2,[a,b]=C(i);ficha(v,a,b,k,g,now)});
    if(running&&w>h*1.5){const max=Math.max(...grid,2),meta=s?s.P.m:Math.min(2048,max*2),px=(x0-gap*1.4)*.52+10*u;text(ctx,'Consigue el',px,h*.3,17*u);ficha(meta,px,h*.46,.95*L()/4,g,now)} // próxima meta, si hay sitio
    fx.draw(ctx,dt);if(!running&&fin!=='espera'){
      cartel(ctx,w,h,fin||(s?`Tablero ${nivel} · ${Fi.MUNDOS[Fi.mundoDe(nivel)].n}`:'¡Junta los iguales!'),s?fin?`${gana} de 3 medallas`:Fi.AYUDA[nivel]||Fi.titulo(nivel):fin?`${score} puntos${copaHook.fn||_exp?'':` · Tu récord: ${rec}`}`:_exp?'Resuelve la misión y fabrica esa ficha · ¿Llegas a 2048?':rec&&!copaHook.fn?`Tu récord: ${rec} puntos`:'Desliza y junta los iguales · ¿Llegas a 2048?',now,w>h&&!copaHook.fn?w-300*devicePixelRatio:w*.9);
      if(gana)for(let i=0;i<3;i++)drawStarShape(ctx,w/2+(i-1)*52*u,h*.5-(i===1?117:112)*u,(i===1?20:17)*u,i<gana?'#ffd23f':'#6b5a7a');pon()}
  }
  // Una fila hacia su principio: valores nuevos y de dónde viene cada ficha (para animarla)
  function slide(idx){const c=idx.filter(i=>grid[i]),out=[];
    for(let k=0;k<c.length;k++){const a=idx[out.length],v=grid[c[k]];movs.push({v,de:c[k],a});if(k+1<c.length&&grid[c[k+1]]===v){movs.push({v,de:c[k+1],a});out.push(v*2);score+=v*2;nac.push({i:a,k:'suma',v:v*2});k++}else out.push(v)}
    while(out.length<4)out.push(0);return out}
  // Fin de partida solo si no quedan huecos NI fusiones posibles (antes terminaba al llenarse el tablero)
  function canMove(){if(grid.includes(0))return true;for(let i=0;i<16;i++){if(i%4<3&&grid[i]===grid[i+1])return true;if(i<12&&grid[i]===grid[i+4])return true}return false}
  const marca=()=>{hud.textContent=`Fabrica ${s.P.m}\u00a0· ${Fi.medallasCon(s)} de 3 ★`},sitio=i=>{const g=geo();return[g.x0+(i%L()+.5)*g.cell,g.y0+(Math.floor(i/L())+.5)*g.cell,g]};
  function limpia(){const f=Fi.barre(s);grid=s.g;nac=[];f.forEach(q=>{const[x,y]=sitio(q.i);fx.burst(x,y,palette[q.v]||'#98929f',10,360)});sfx('land');haptic(30);marca()} // la escoba
  function mueveMapa(dir){if(barre>0)return;const antes=s.g.slice(),r=Fi.mueve(s,dir);if(!r){haptic(6);return}
    movs=[...r.movs,...antes.flatMap((v,i)=>v<0?[{v,de:i,a:i}]:[])];nac=[...r.sumas.map(q=>({...q,k:'suma'})),...(r.nueva>=0?[{i:r.nueva,k:'nueva'}]:[])];grid=s.g;ta=0;sfx('click');
    sig=()=>{r.sumas.forEach(q=>{const[x,y,g]=sitio(q.i);fx.burst(x,y,palette[q.v]||'#ffd23f',8,260);if(q.v>=16)fx.pop(x,y-g.cell*.3,String(q.v))});r.rotas.forEach(i=>{const[x,y]=sitio(i);fx.burst(x,y,'#98929f',grid[i]<0?6:20,320);sfx('land')});
      if(r.sumas.length)nota(330+Math.log2(Math.max(...r.sumas.map(q=>q.v)))*70,.16,.09);
      if(Fi.acabado(s)){running=false;fin='espera';fx.fiesta(cv.width);sfx('coin');setTimeout(()=>{if(!cv.isConnected)return;gana=Fi.medallasCon(s);const p=load();Fi.apuntaMedallas(p,nivel,gana);save(p);fin=`¡Fabricada la ${s.P.m}!`;const stars=Fi.premio(s);addStars(stars);hud.textContent=`+${stars} estrellas`;start.textContent=nivel<Fi.PANTALLAS.length?'▶ Siguiente':'▶ Otra vez';start.style.display='block'},1100)}
      else if(!Fi.puede(s)){barre=1.1;hud.textContent='Sin sitio: ¡pasa la escoba!'}}}
  function move(dir){
    if(sig){const f=sig;sig=null;f();if(!running)return} // un gesto rápido no se pierde: se cierra la animación anterior
    if(s){mueveMapa(dir);return}
    const before=grid.join(','),nuevo=grid.slice();movs=[];nac=[];
    for(let i=0;i<4;i++){
      const idx=dir==='left'?[0,1,2,3].map(c=>i*4+c):dir==='right'?[3,2,1,0].map(c=>i*4+c):dir==='up'?[0,1,2,3].map(r=>r*4+i):[3,2,1,0].map(r=>r*4+i);
      const out=slide(idx);idx.forEach((j,k)=>nuevo[j]=out[k]);
    }
    if(nuevo.join(',')===before){haptic(6);return}
    grid=nuevo;ta=0;const sumas=nac.slice();add();marcaPts();sfx('click');
    sig=()=>{const g=geo();sumas.forEach(q=>{const x=g.x0+(q.i%4+.5)*g.cell,y=g.y0+(Math.floor(q.i/4)+.5)*g.cell;fx.burst(x,y,palette[q.v]||'#ffd23f',8,260);if(q.v>=16)fx.pop(x,y-g.cell*.3,'+'+q.v)});const hecha=R.q&&sumas.find(q=>q.v===mision);if(hecha){R.responde(true,1.6);score+=mision*2;sale=1.7;sfx('coin');fx.pop(g.x0+g.s/2,g.y0+g.s*.35,`¡Misión! +${mision*2}`,'#4ee06b');marcaPts()}
      if(sumas.length)nota(330+Math.log2(Math.max(...sumas.map(q=>q.v)))*70,.16,.09);
      if(grid.includes(2048)&&!won){won=true;fx.fiesta(cv.width,90);hud.textContent='¡2048! '+score+' pts';addStars(8)}
      else if(!canMove()){running=false;R.quita();const stars=Math.max(1,Math.floor(score/300));if(!copaHook.fn&&!_exp){const p=load();Fi.apuntaRecord(p,score);save(p);batido=batido||rec>0&&score>rec;rec=Fi.record(p)}fin=batido?'¡Nuevo récord!':score>=1500?'¡Gran suma!':'¡Buen intento!';addStars(stars);
        hud.textContent=`★ ${score} pts\u00a0· +${stars} estrellas`;start.textContent='▶ Otra vez';start.style.display='block'}};
  }
  const menu=menuMapa(box,()=>{const p=load();mapa(box,{max:Fi.abiertas(p),med:Fi.medallas(p)},nivel||Fi.abiertas(p),irA,{total:Fi.PANTALLAS.length,ambiente:CUARTOS,zona:i=>Fi.mundoDe(i+1),fondo:'#a8dcf2',yo:yoDe('star')})},()=>irA(nivel?0:Fi.abiertas(load())));
  function prepara(){s=enMapa()?Fi.crea(nivel):null;grid=s?s.g:DEMO.slice();movs=[];nac=[];sig=null;ta=ANIM;barre=0}
  function pon(){menu.pon(running||_exp,Fi.medallas,nivel?'Sin fin':'Tableros');if(!running&&!fin&&!!s!==enMapa())prepara()}
  function irA(n){nivel=n;fin=null;gana=0;hud.textContent='';start.textContent='▶ Empezar';fx.clear();prepara();pon()}
  start.onclick=()=>{fx.clear();batido=false;if(enMapa()){if(gana&&nivel<Fi.PANTALLAS.length)nivel++;gana=0;fin=null;prepara();running=true;start.style.display='none';marca();pon();return}gana=0;fin=null;s=null;running=true;pon();won=false;grid=Array(16).fill(0);score=0;nac=[];movs=[];sig=null;add();add();ta=ANIM;running=true;start.style.display='none';marcaPts();mision=0;sale=0;nuevaMision()};
  prepara();pon();bucle(cv,paso);
  let sx=0,sy=0;
  cv.onpointerdown=e=>{sx=e.clientX;sy=e.clientY};
  cv.onpointerup=e=>{if(!running)return;const dx=e.clientX-sx,dy=e.clientY-sy;
    if(Math.max(Math.abs(dx),Math.abs(dy))<24)return;
    move(Math.abs(dx)>Math.abs(dy)?(dx>0?'right':'left'):(dy>0?'down':'up'))};
}

// Dibujos deportivos propios
function drawBallShape(ctx,x,y,r,rot=0){
  if(!fluentImg(ctx,'soccer-ball',x,y,r*2.15,rot)){ctx.save();ctx.translate(x,y);ctx.fillStyle='#fff';
    ctx.beginPath();ctx.arc(0,0,r,0,7);ctx.fill();ctx.lineWidth=r*.09;ctx.strokeStyle='#1d1440';ctx.stroke();ctx.restore()}
}

// Penaltis: un deslizamiento rápido para chutar. Un jugador contra la máquina, o dos que se pasan el móvil: uno elige en secreto una de las cinco zonas y el otro chuta
const EQUIPOS=[{n:'Rojo',c:'#e5383b'},{n:'Azul',c:'#2b7fff'}];
export function penalties(app,back){
  const{cv,ctx,hud,start}=shell(app,'Penaltis',icon('soccer'),back),esc=escenaEstadio(),caja=cv.parentElement;
  let shk=0,shots=0,goals=0,running=false,ball=null,salta=null,x0=0,msg='',mt=0,tiro=null,res=[],previas=[],golpe=null,fiesta=0,estela=[],fin=null,carteles=null,sueloCarteles=null,tabla=null,fase='',marca=null,quien=0;const fx=fxMake(),R=retos(caja);
  // tabla = [goles y fallos del rojo, del azul] en el modo de dos jugadores; null contra la máquina
  // Panel del modo de dos: fase 'marca' (el portero elige zona; marca = su número en CINCO), 'pasa' (tapa la pantalla mientras cambia de manos) y 'chuta'
  const panel=document.createElement('div');panel.className='lp-turno';panel.hidden=true;caja.appendChild(panel);
  function ponFase(f){fase=f;const P=EQUIPOS[para()],C=EQUIPOS[quien];panel.hidden=f!=='marca'&&f!=='pasa';panel.className='lp-turno '+f;if(panel.hidden)return;
    panel.style.setProperty('--eq',(f==='marca'?P:C).c);
    panel.innerHTML=f==='marca'?`<p><b>${P.n}, eres el portero.</b> ¡Que no mire ${C.n}! <span>Toca la zona que vas a parar.</span></p><button disabled>¡Listo!</button>`:`<h3>Pasa el móvil a ${C.n}</h3><p>${P.n} ya ha elegido dónde se tira. ¡No se lo digas!</p><button>Soy ${C.n}: ¡a chutar!</button>`;
    panel.querySelector('button').onclick=e=>{e.stopPropagation();sfx('click');if(f==='marca'&&marca!==null){salta=null;ponFase('pasa')}else if(f==='pasa')ponFase('chuta')}}
  function elige(p){const z=cincoDe({X:aX(p.x),Y:aY(p.y)});if(z===marca)return;marca=z;sfx('click');lanza(CINCO[z].X,CINCO[z].Y,VEL*2);panel.querySelector('span').textContent=`Vas ${CINCO[z].n}. Puedes cambiar.`;panel.querySelector('button').disabled=false}
  // Dónde se tira dentro de su zona: a por el balón si va allí; si no, a un punto donde el cuerpo no lo tape, para que un gol no parezca una parada
  function dondeVa(b){const c=CINCO[marca];if(cincoDe(b)===marca)return{X:Math.max(-.92,Math.min(.92,b.X)),Y:Math.max(.08,Math.min(.95,b.Y))};
    const{gy,gw,gh}=zona(),H=Math.min(gh*.74,gw*.5),lado=Math.sign(c.X)||-Math.sign(b.X);
    for(const x of[0,.12,.24])for(const y of[0,.18,-.14]){const o={X:c.X+lado*x,Y:c.Y+y};if(!tocaCuerpo(posePortero(pX(o.X),pY(o.Y),pX(x0),gy+gh,H,1),pX(b.X),pY(b.Y),17*devicePixelRatio))return o}
    return c}
  function zonas(d,now){ // las cinco zonas: al elegir, al chutar (sin pistas) y, tras el tiro, la que había elegido el portero
    const{gx,gy,gw,gh}=zona(),fin=ball&&ball.done;ctx.save();ctx.beginPath();ctx.rect(gx,gy,gw,gh);ctx.clip();
    CINCO.forEach((c,i)=>{const x=pX(c.x0),y=pY(c.y1),a=pX(c.x1)-x,l=pY(c.y0)-y,m=4*d,suya=i===marca&&(fase==='marca'||fin);
      if(suya){ctx.fillStyle=fin?ball.kind==='gol'?'rgba(255,77,94,.3)':'rgba(78,224,107,.38)':`rgba(255,210,63,${.36+.08*Math.sin(now/200)})`;ctx.beginPath();ctx.roundRect(x+m,y+m,a-2*m,l-2*m,10*d);ctx.fill()}
      ctx.beginPath();ctx.roundRect(x+m,y+m,a-2*m,l-2*m,10*d);ctx.lineWidth=5*d;ctx.strokeStyle='rgba(29,20,64,.6)';ctx.stroke();ctx.lineWidth=2.5*d;ctx.strokeStyle=suya?'#ffd23f':'rgba(255,255,255,.85)';ctx.stroke()});ctx.restore()}
  const dos=document.createElement('button');dos.className='lp-dos';dos.textContent='2 jugadores';dos.hidden=!!copaHook.fn;caja.appendChild(dos);
  dos.onclick=e=>{e.stopPropagation();tabla=[[],[]];start.click()}; // pasa por el botón de empezar: pantalla completa y preguntas entre partidas
  const para=()=>1-quien; // quien = el que chuta; no cambia hasta el siguiente tiro
  // En el nivel experto, tres carteles, uno por zona de la portería. Chutar al correcto engaña al portero, que se tira a otro lado.
  const pregunta=()=>{if(!_exp||tabla)carteles=null;else if(!R.q)carteles={ops:R.nueva().ops,visto:false}},ladoDe=x=>{const{gx,gw}=zona();return Math.max(0,Math.min(2,Math.floor((x-gx)/(gw/3))))};
  function reset(){ball=null;salta=null;msg='';golpe=null;estela=[];tiro=null;marca=null;quien=tabla?marcador(tabla).turno:0;ponFase(tabla?'marca':'')}
  const zona=()=>{const w=cv.width,h=cv.height;return{w,h,gx:w*.14,gy:h*.16,gw:w*.72,gh:h*.46}};
  const aX=x=>{const{gx,gw}=zona();return(x-gx)/gw*2-1},aY=y=>{const{gy,gh}=zona();return(gy+gh-y)/gh},pX=X=>{const{gx,gw}=zona();return gx+gw*(X+1)/2},pY=Y=>{const{gy,gh}=zona();return gy+gh-gh*Y};
  const impulso=()=>salta&&salta.t>=0?salto(salta.t,salta.dist,salta.vel):0; // 0 en reposo, 1 estirado del todo
  function lanza(X,Y,vel,espera=0){const dist=lejos({X:x0,Y:REPOSO},{X,Y});salta={X,Y,vel,dist,dur:dist/vel,t:-espera,cae:0}}
  function pose(){ // el dibujo sale de las mismas manos que cuentan para parar
    const{w,gy,gw,gh}=zona(),suelo=gy+gh,H=Math.min(gh*.74,gw*.5),e=impulso(),m=salta?manos(x0,salta,e):{X:x0,Y:REPOSO};let x=pX(m.X),y=pY(m.Y);
    if(ball&&ball.fija&&salta){const k=Math.min(1,ball.fin*14);x+=(ball.fija.x-x)*k;y+=(ball.fija.y-y)*k}
    const P=posePortero(x,y,pX(x0),suelo,H,e);if(salta&&salta.cae){const c=Math.max(0,Math.min(suelo-Math.max(P.py,P.hy+H*.12),salta.cae*salta.cae*gh*3.2));P.py+=c;P.hy+=c}
    const v=ball&&ball.done&&(ball.kind==='atrapa'||ball.kind==='despeja')?Math.max(0,Math.min(1,(ball.fin-.6)/.25)):0;return v?levanta(P,suelo,v):P}
  function draw(dt,now){
    const{w,h,gx,gy,gw,gh}=zona(),d=devicePixelRatio,suelo=gy+gh;
    ctx.save();if(shk>0){shk=Math.max(0,shk-dt);const s=42*d*shk;ctx.translate((Math.random()-.5)*s,(Math.random()-.5)*s)}
    esc.fondo(ctx,w,h,now/1000,fiesta>0);porteria(ctx,gx,gy,gw,gh,d,golpe);
    if(running&&carteles){const y=(suelo+h*.86-30*d)/2+2*d,z=Math.min(h*.86-30*d-suelo-8*d,52*d);ctx.strokeStyle='rgba(255,255,255,.55)';ctx.lineWidth=2.5*d;ctx.setLineDash([9*d,9*d]);[1,2].forEach(i=>{ctx.beginPath();ctx.moveTo(gx+gw*i/3,gy);ctx.lineTo(gx+gw*i/3,suelo);ctx.stroke()});ctx.setLineDash([]);
      sueloCarteles=()=>carteles.ops.forEach((o,i)=>letrero(ctx,o,gx+gw*(i+.5)/3,y,gw*.3,z,d,carteles.visto?o.ok:undefined))}
    if(tabla&&running)zonas(d,now);
    const P=pose();ctx.fillStyle='rgba(0,40,20,.32)';ctx.beginPath();ctx.ellipse(P.cx,suelo+4*d,P.H*(.34+.2*P.e),P.H*.06,0,0,7);ctx.fill();
    const color=tabla&&running?EQUIPOS[para()].c:'#ff7a1a',K=ball&&ball.done?ball.kind:'';portero(ctx,P,color,now/1000,K==='gol'?'gol':K?(P.en_pie||K==='ancho'||K==='alto'||K==='poste'?'para':'vuela'):salta?'vuela':'listo');
    if(running&&carteles)sueloCarteles(); // delante del portero, para que no los tape
    if(ball){ // sombra en el césped, estela y balón
      const k=ball.done?1:ball.t/ball.T,sy=h*.885+(suelo-h*.885)*k;ctx.fillStyle='rgba(0,40,20,.35)';ctx.beginPath();ctx.ellipse(ball.x,Math.max(sy,ball.y+ball.r*.9),ball.r*.95,ball.r*.3,0,0,7);ctx.fill();
      estela.forEach((p,i)=>{ctx.globalAlpha=i/estela.length*.35;ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(p[0],p[1],p[2]*(.4+.6*i/estela.length),0,7);ctx.fill()});ctx.globalAlpha=1;
      drawBallShape(ctx,ball.x,ball.y,ball.r,ball.rot);if(ball.kind==='atrapa')guantes(ctx,P,color,now/1000)}
    else{ctx.fillStyle='rgba(0,40,20,.35)';ctx.beginPath();ctx.ellipse(w/2,h*.86+28*d,28*d,8*d,0,0,7);ctx.fill();drawBallShape(ctx,w/2,h*.86,30*d)}
    if(tiro&&!ball){ // rastro del dedo y tiempo que queda para chutar; no se enseña a dónde irá el balón
      const q=1-tiro.t/TIEMPO_GESTO;ctx.lineCap='round';ctx.lineJoin='round';ctx.strokeStyle='rgba(255,255,255,.55)';ctx.lineWidth=7*d;ctx.beginPath();tiro.path.forEach((p,i)=>i?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y));ctx.stroke();
      ctx.lineWidth=7*d;ctx.strokeStyle='rgba(29,20,64,.45)';ctx.beginPath();ctx.arc(w/2,h*.86,39*d,0,7);ctx.stroke();ctx.strokeStyle=q>.45?'#4ee06b':q>.2?'#ffd23f':'#ff4d5e';ctx.beginPath();ctx.arc(w/2,h*.86,39*d,-Math.PI/2,-Math.PI/2+Math.max(0,q)*Math.PI*2);ctx.stroke()}
    if(running){if(tabla)dibujaDos(w,h,d,suelo);else for(let i=0;i<5;i++)punto(w/2+(i-2)*30*d,72*d,11*d,res[i],d)}
    if(msg){mt+=dt;const k=mt<.16?mt/.16*1.2:mt<.26?1.2-(mt-.16)*2:1,maxW=w*.9;ctx.font=`${50*d}px 'Lilita One',system-ui`;const s=50*d*Math.min(1,maxW/ctx.measureText(msg).width);text(ctx,msg,w/2,h*(carteles?.93:.8),Math.max(1,s*k),msg==='¡GOOOL!'?'#ffd23f':'#fff')}
    fx.draw(ctx,dt);if(!running)cartel(ctx,w,h,fin?fin.t:'¡Penaltis!',fin?fin.s:_exp?'Chuta a la zona de la respuesta correcta':'Desliza rápido hacia la portería',now);
    ctx.restore();
  }
  function punto(x,y,r,v,d){ctx.fillStyle=v===undefined?'rgba(29,20,64,.6)':v?'#36cf62':'#ff4d5e';ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();ctx.lineWidth=2.5*d;ctx.strokeStyle='#fff';ctx.stroke();if(v===undefined)return;
    const u=r/11;ctx.lineCap='round';ctx.lineWidth=3*d;ctx.beginPath();if(v){ctx.moveTo(x-5*u,y);ctx.lineTo(x-u,y+4*u);ctx.lineTo(x+5*u,y-4*u)}else{ctx.moveTo(x-4*u,y-4*u);ctx.lineTo(x+4*u,y+4*u);ctx.moveTo(x+4*u,y-4*u);ctx.lineTo(x-4*u,y+4*u)}ctx.stroke()}
  function dibujaDos(w,h,d,suelo){
    const T=marcador(tabla),ini=Math.max(0,Math.max(tabla[0].length,tabla[1].length)-5);
    tabla.forEach((l,j)=>{const cx=w/2+(j?74:-74)*d;ctx.fillStyle=EQUIPOS[j].c;ctx.beginPath();ctx.roundRect(cx-64*d,60*d,128*d,25*d,13*d);ctx.fill();for(let i=0;i<5;i++)punto(cx+(i-2)*24*d,72.5*d,8.5*d,l[ini+i],d)});
    if(fase!=='chuta'||msg||ball)return;const t=(T.subita?'Muerte súbita. ':'')+`¡Chuta ${EQUIPOS[quien].n}!`,z=26*d;ctx.font=`${z}px 'Lilita One',system-ui`;text(ctx,t,w/2,w>h?suelo+(h*.86-30*d-suelo)*.5:h*.7,z*Math.min(1,w*.92/ctx.measureText(t).width))}
  function paso(dt,now){
    const{w,h,gx,gy,gw,gh}=zona(),d=devicePixelRatio;fiesta=Math.max(0,fiesta-dt);if(golpe)golpe.t+=dt;
    if(!salta)x0=Math.sin(now/650)*.1; // el portero se mueve mientras espera
    if(tiro&&!ball){tiro.t+=dt/copaHook.vel;if(tiro.t>=TIEMPO_GESTO)suelta()} // se acabó el tiempo: sale con lo que llevas
    if(salta){if(!(ball&&ball.kind==='gol'))salta.t+=dt;if(ball&&ball.done){if(ball.fin>.22)salta.cae+=dt}}
    if(ball&&!ball.done){
      ball.t+=dt;const q=Math.min(1,ball.t/ball.T),P=routePos(ball.R,ball.R.len*(1-Math.pow(1-q,1.2))),ox=ball.x,oy=ball.y;ball.x=P.x;ball.y=P.y;if(dt>0){ball.vx=(ball.x-ox)/dt;ball.vy=(ball.y-oy)/dt}ball.r=(30-13*q)*d;ball.rot+=dt*9;estela.push([ball.x,ball.y,ball.r]);if(estela.length>12)estela.shift();
      if(q>=1)llega(w,gx,gy,gw,gh,d);
    }else if(ball){ // después del chut: se queda en las manos, cae de la red, rebota en el portero o se pierde
      ball.fin+=dt;estela=[];
      if(ball.kind==='atrapa'){const P=pose(),v=P.en_pie,m=guantesEn(P,now/1000)[1],x=P.hx+P.ux*ball.r*.8,y=P.hy+P.uy*ball.r*.8;ball.x=x+(m[0]-x)*v;ball.y=y+(m[1]-ball.r*1.1-y)*v}
      else{const suelo=gy+gh-ball.r*.7;ball.vy+=1150*d*dt;ball.x+=ball.vx*dt;ball.y+=ball.vy*dt;ball.rot+=ball.vx*dt/(40*d);if(ball.y>suelo&&ball.vy>0){ball.y=suelo;ball.vy*=-.45;ball.vx*=.7}}}
    draw(dt,now);
  }
  function llega(w,gx,gy,gw,gh,d){
    const b={X:aX(ball.x),Y:aY(ball.y)},m=salta?manos(x0,salta,impulso()):{X:x0,Y:REPOSO};let kind=classify(ball.x,ball.y,gx,gy,gw,gh,d);const dentro=kind==='gol';
    if(dentro&&tabla)kind=cincoDe(b)!==marca?'gol':ball.pot<.8?'atrapa':'despeja'; // cuenta la zona, sin más
    else if(dentro)kind=parada(b,m,ball.pot,ALCANCE)||(tocaCuerpo(pose(),ball.x,ball.y,ball.r*.6)?'despeja':'gol');
    const gol=kind==='gol',P=pose();ball.done=true;ball.fin=0;ball.kind=kind;mt=0;
    if(gol){shk=.3;fiesta=2;msg='¡GOOOL!';golpe={x:ball.x,y:ball.y,t:0};ball.vx=0;ball.vy=0;sfx('win');haptic(60);fx.fiesta(w,60);['#ffd23f','#ff8fc7','#90e0ef','#4ee06b'].forEach(c=>fx.burst(ball.x,ball.y,c,12,560));if(Math.abs(b.X)>.7&&b.Y>.65)fx.pop(Math.max(120*d,Math.min(w-120*d,ball.x)),ball.y+34*d,'¡Por la escuadra!')}
    else if(kind==='atrapa'||kind==='despeja'){ball.fija=tabla||kind==='atrapa'||parada(b,m,ball.pot,.25)?{x:ball.x,y:ball.y}:null;msg=kind==='atrapa'?'¡La atrapa el portero!':'¡Paradón!';sfx('bad');haptic(30);fx.aro(ball.x,ball.y,26*d);fx.burst(ball.x,ball.y,'#fff',10,300);ball.vx=(Math.sign(ball.x-P.cx)||1)*(180+240*ball.pot)*d;ball.vy=-170*d}
    else{msg=kind==='poste'?'¡Al poste!':kind==='alto'?'¡Por encima del larguero!':'¡Fuera!';sfx('bad');if(kind==='poste'){haptic(40);fx.aro(ball.x,ball.y,22*d);fx.burst(ball.x,ball.y,'#fff',8,260);ball.vx*=-.25;ball.vy=60*d}else{ball.vx*=.5;ball.vy*=.4}}
    if(tabla){tabla[quien].push(gol);pintaHud();setTimeout(()=>{if(!cv.isConnected)return;const T=marcador(tabla);if(T.fin)finDos(T);reset()},2000);return}
    shots++;if(gol)goals++;previas.push(zonaDe(b));res.push(gol);
    let acierto=true;if(dentro&&R.q){const o=carteles.ops[ladoDe(ball.x)];acierto=o.ok;carteles.visto=true;R.responde(o.ok);fx.pop(ball.x,gy+gh*.62,o.ok?'¡Respuesta correcta!':'No era esa',o.ok?'#4ee06b':'#ff9f1c')}
    hud.textContent=`Penalti ${Math.min(shots+1,5)}/5 · Goles ${goals}`;
    setTimeout(()=>{if(!cv.isConnected)return;
      if(shots>=5){running=false;R.quita();const stars=Math.max(1,goals*2);fin={t:goals>=4?'¡Eres un crack!':goals>=2?'¡Buena tanda!':'¡A entrenar!',s:`${goals} de 5 goles`};addStars(stars);
        hud.textContent=`Final: ${goals}/5 goles\u00a0· +${stars} estrellas`;
        start.textContent='▶ Otra tanda';start.style.display='block'}
      reset();if(running)pregunta();
    },!acierto?2500:gol?1350:1800);
  }
  const pintaHud=()=>{const{g}=marcador(tabla);hud.textContent=`Rojo ${g[0]} · Azul ${g[1]}`};
  function finDos(T){running=false;fin={t:T.gana===null?'¡Empate!':`¡Gana ${EQUIPOS[T.gana].n}!`,s:`Rojo ${T.g[0]} · Azul ${T.g[1]}`};fiesta=3;fx.fiesta(cv.width,90);addStars(2);hud.textContent='+2 estrellas';tabla=null;start.textContent='▶ 1 jugador';start.style.display='block';dos.textContent='Revancha'}
  start.onclick=()=>{shots=0;goals=0;res=[];previas=[];fin=null;fx.clear();reset();running=true;R.quita();pregunta();start.style.display='none';if(tabla)pintaHud();else hud.textContent='Penalti 1/5 · Goles 0'};
  bucle(cv,paso);
  function suelta(){const p=tiro.path,secs=tiro.t;tiro=null;if(!running||ball)return;
    if((p[p.length-1].y-p[0].y)/devicePixelRatio>-36){if(secs>=TIEMPO_GESTO){fx.pop(cv.width/2,cv.height*.74,'¡Más rápido!');haptic(10)}return} // hay que deslizar hacia arriba
    shoot(p,secs)}
  function shoot(p,secs){const{w,h,gy,gw,gh}=zona(),d=devicePixelRatio,by=h*.86,pot=potencia(p,secs,by-gy-gh);
    // Más fuerte llega antes, pero se desvía más
    const Q=buildShot(p,w/2,by,gy+gh,gy-70*d,w,{x:gw*(.012+.035*pot*pot),y:gh*(.02+.06*pot*pot),rnd:Math.random}),b={X:aX(Q.T.x),Y:aY(Q.T.y)};
    ball={x:w/2,y:by,r:30*d,R:Q,T:vuelo(pot),pot,t:0,rot:0,vx:0,vy:0,done:false,fin:0};
    if(!tabla){const k=planPortero(b,{tiros:shots,previas,reto:carteles?carteles.ops[ladoDe(Q.T.x)].ok:null});lanza(k.X,k.Y,VEL,k.espera)}
    else{const o=dondeVa(b),q=lejos({X:x0,Y:REPOSO},o);lanza(o.X,o.Y,Math.max(VEL,q/(ball.T*.7)),ball.T*.18)} // se tira a su zona y siempre llega a tiempo
    msg='';sfx('pop');haptic(15);fx.burst(w/2,h*.89,'#4bb35a',8,220)}
  const pt=e=>{const r=cv.getBoundingClientRect(),d=devicePixelRatio;return{x:(e.clientX-r.left)*d,y:(e.clientY-r.top)*d}};
  cv.onpointerdown=e=>{if(!running)return;const p=pt(e);if(fase==='marca'){elige(p);return}if(ball||tiro||fase==='pasa')return;tiro={id:e.pointerId,t:0,path:[p]};try{cv.setPointerCapture(e.pointerId)}catch{}};
  cv.onpointermove=e=>{if(running&&fase==='marca'&&e.buttons)elige(pt(e));if(tiro&&e.pointerId===tiro.id)tiro.path.push(pt(e))};
  cv.onpointercancel=e=>{if(tiro&&e.pointerId===tiro.id)tiro=null};
  cv.onpointerup=e=>{if(!tiro||e.pointerId!==tiro.id)return;tiro.path.push(pt(e));suelta()};
}

// Motocross por pantallas: equilibrio, rampas, zonas de habilidad y meta (física en moto.js, dibujo en moto-escena.js)
const MOTO_KEY='learn-and-play-moto',motoKey=()=>{const p=localStorage.getItem('learn-and-play-profile');return MOTO_KEY+(p?'-'+p:'')};
function motoGuardado(){try{return leeMoto(JSON.parse(localStorage.getItem(motoKey())||'{}'))}catch{return leeMoto({})}}
export function hillMoto(app,back){
  const guardado=motoGuardado(),guarda=()=>{try{localStorage.setItem(motoKey(),JSON.stringify(guardado))}catch{}};
  // Los mandos cambiaron en la 3.10: la primera vez se vuelve a enseñar cómo se juega.
  try{if(!localStorage.getItem(motoKey())){const v=JSON.parse(localStorage.getItem('learn-and-play-tut')||'{}');delete v.Motocross;localStorage.setItem('learn-and-play-tut',JSON.stringify(v));guarda()}}catch{}
  const{cv,ctx,hud,start}=shell(app,'Motocross',icon('moto'),back);
  let nivel=copaHook.fn?Math.min(copaHook.moto,guardado.max):guardado.max;
  // propia: la pista hecha por el niño que se está corriendo (moto-pistas.js); obra: el constructor está abierto y la portada descansa
  let propia=null,obra=false;const P=()=>propia||nivel,donde=()=>propia?propia.nombre:conJefe()?`Pantalla ${nivel}: ¡jefe ${jefeMoto(nivel).corto}!`:`Pantalla ${nivel}: ${mundoDe(nivel).n.toLowerCase()}`;
  // Cada cinco pantallas, un jefe en lugar de los tres rivales (moto-jefes.js). Ni a dos, ni en pistas propias, ni en campeonatos. perdidas: cada derrota lo afloja
  const conJefe=()=>!propia&&!D&&!copaHook.fn&&esJefeMoto(nivel),perdidas={},losOtros=o=>conJefe()?[nuevoJefe(nivel,{fallos:perdidas[nivel]||0})]:nuevosRivales(P(),{liga:conLiga()?ligaDe(guardado.liga):0,...o});
  // La liga (moto-liga.js): en las pantallas del camino y en línea. L: la carrera en línea en marcha (moto-linea.js), con su reloj propio
  const conLiga=()=>!propia&&!D&&!copaHook.fn&&!conJefe();let L=null,sala=null,rebT=0;
  const nueva=()=>newMoto(P(),D?null:montada(guardado)); // a dos corren con la misma moto, sin mejoras
  let D=null,s=nueva(),running=false,last=performance.now(),warnT=0,fin=false;const fx=fxMake(),escena=makeScene();let res=null;
  // Carrera: tres rivales con la misma física, semáforo de salida, motor y música
  let piel=vestida(guardado),rivales=[],cuenta=0,reloj=0,aviso='',avisoT=0;const ruge=motor(),son=musica();
  const parrilla=()=>{rivales=losOtros({facil:!!copaHook.fn});rivales.forEach(q=>q.delante=false);cuenta=0;reloj=0;avisoT=0;
    // Todos comparten los troncos y, desde la segunda pantalla, también hay empujones y jugadas (moto-trampas.js). Ni a dos, que se repite la carrera tal cual, ni con jefes ni en campeonatos
    pelea=null;if(!D){juntos(s,...rivales.map(q=>q.s));if(!copaHook.fn&&!conJefe()&&(propia||nivel>1))pelea=creaPelea(s,rivales,{maquina:true})}};
  let pelea=null;const di=t=>{aviso=t;avisoT=1.5};
  // El botón de la pelea: sale solo cuando se puede usar
  const juega=()=>{if(!running||!pelea)return;const a=L?L.haz():pelea.haz(reloj);if(!a)return;const r=rivales.find(q=>q.id===a.a);haptic(30);sfx(a.q==='empujon'?'land':'pop');if(a.q==='globo')di('¡Globo para '+r.corto+'!');else if(a.q==='empujon'){escena.evento('empujado',r.s);di('¡Empujas a '+r.corto+'!')}else di('¡Charco en el camino!')};
  function loDeOtro(r,e){if(e==='tira')di('¡'+r.corto+' deja un charco!');else if(e==='empuja')di('¡'+r.corto+' te empuja!');else if(e==='mojado'||e==='empujado'||e==='trampa-mal'){escena.evento(e==='trampa-mal'?'salpica-charco':e,r.s);if(Math.abs(r.s.x-s.x)<1200){sfx(e==='empujado'?'land':'splash');if(e!=='empujado')di(e==='mojado'?'¡Has mojado a '+r.corto+'!':'¡'+r.corto+' pisa un charco!')}}}
  parrilla();
  const input={gas:false,fwd:false,lean:false,turbo:false,truco:false,rebufo:false};
  // En el nivel experto, cada dos monedas se descubre una letra de la palabra del dibujo; completarla llena el turbo
  const R=retos(cv.parentElement);let pal=null,mon=0,sigPal=0;
  function palabra(){if(!_exp||!R.palabras.length)return;const l=palabrasDe(R.palabras,R.curso,w=>deletreable(w)&&w.en.length<=(R.curso>2?7:5)&&(!pal||w.en!==pal.en));pal=l[Math.floor(Math.random()*l.length)];mon=0;letras()}
  const letras=()=>{const k=Math.floor(mon/2);R.html(`<img src="${artPath(pal.art)}" alt=""><span class="trozos">${[...pal.en].map((c,i)=>`<i class="${i<k?'si':''}">${i<k?c:'_'}</i>`).join('')}</span>`)};
  function moneda(x,y,d){if(!pal||sigPal>0)return;mon++;if(mon%2)return;
    if(mon/2<pal.en.length){letras();return}
    apuntar({materia:'ingles'},true);R.aviso(`${pal.en} = ${pal.es}`,true,2.4);if(!isMuted())speak(pal.en);s.turbo=100;s.score+=50;sigPal=2.5;fx.pop(x,y-88*d,`¡${pal.en}! Turbo lleno`,'#4ee06b')}
  const SUPERADO={piedras:'¡Piedras superadas!',troncos:'¡Troncos superados!',barrera:'¡Barrera superada!',neumaticos:'¡Neumáticos superados!',barriles:'¡Barriles superados!',paja:'¡Paja superada!',coche:'¡Coche superado!',agua:'¡Foso superado!',barro:'¡Foso superado!',conos:'¡Conos superados!',cajas:'¡Cajas superadas!',autobus:'¡Autobús superado!',muneco:'¡Muñeco superado!',bloques:'¡Hielo superado!',cactus:'¡Cactus superado!',huesos:'¡Huesos superados!',calabazas:'¡Calabazas superadas!',hoguera:'¡Hoguera superada!',grieta:'¡Grieta superada!',arenas:'¡Arenas superadas!',lava:'¡Lava superada!'};
  const tiempo=t=>`${Math.floor(t/60)}:${String(Math.floor(t%60)).padStart(2,'0')}`;
  function marcadores(){
    const w=cv.width,h=cv.height,d=devicePixelRatio;if(D)text(ctx,MOTEROS[quien(D)].n,44*d,146*d,18*d,'#fff');
    const bw=Math.min(w*.3,250*d),bx=w/2-bw/2+24*d,by=62*d;
    const bar=(yy,val,col,label)=>{ctx.fillStyle='rgba(29,20,64,.75)';ctx.beginPath();ctx.roundRect(bx,yy,bw,15*d,8*d);ctx.fill();
      ctx.fillStyle=col;if(val>3){ctx.beginPath();ctx.roundRect(bx+3*d,yy+3*d,(bw-6*d)*Math.min(1,val/100),9*d,5*d);ctx.fill()}
      ctx.font=`${14*d}px 'Lilita One',system-ui`;ctx.textAlign='right';ctx.lineJoin='round';ctx.lineWidth=3*d;ctx.strokeStyle='#1d1440';ctx.strokeText(label,bx-8*d,yy+13*d);ctx.fillStyle='#fff';ctx.fillText(label,bx-8*d,yy+13*d)};
    bar(by,100*s.dist/s.metaX,'#4ee06b','Meta');bar(by+22*d,s.turbo,'#ff9f1c','Turbo');
    // Dónde va cada uno en el camino a la meta, y el puesto en grande
    const punto=(x,r0,col)=>{ctx.beginPath();ctx.arc(bx+bw*Math.max(0,Math.min(1,x/s.metaX)),by+7.5*d,r0*d,0,7);ctx.fillStyle=col;ctx.fill();ctx.lineWidth=2.4*d;ctx.strokeStyle='#1d1440';ctx.stroke()};
    rivales.forEach(q=>punto(q.s.x,6.5,(q.piel||aspecto(q)).c));punto(s.x,9,'#fff');
    text(ctx,puesto(s,rivales)+'.º',44*d,(copaHook.fn&&w<h?158:114)*d,38*d,['#ffd23f','#e8edf3','#ffb27a','#fff'][puesto(s,rivales)-1]);
    const J=rivales[0]?.jefe?rivales[0]:null;ctx.textAlign='center';
    if(cuenta>2.4&&J)presenta(J,w,h,d);
    else if(cuenta>0){const n=Math.min(3,Math.ceil(cuenta/.8)),k=1+.35*(cuenta/.8%1);if(L&&cuenta>2.4)text(ctx,`Carrera ${L.num} de 3`,w/2,h*.38,44*d,'#ffd23f');else text(ctx,String(n),w/2,h*.42,86*d*k,['#4ee06b','#ffd23f','#ff4d5e'][n-1])}
    else if(reloj<.8)text(ctx,'¡YA!',w/2,h*.42,86*d,'#4ee06b');
    else if(avisoT>0&&!s.crash&&!warnT)text(ctx,aviso,w/2,h*.34,28*d,'#90e0ef');
    if(warnT>0)text(ctx,'¡Suelta gas, te caes!',w/2,h*.36,32*d,'#ff4d5e');
    if(s.air&&s.truco&&s.truco.sigue&&faltaCaer(s)<SUELTA+.12)text(ctx,'¡SUELTA!',w/2,h*.36,44*d,'#ff4d5e');
    else if(s.air&&!warnT&&!s.truco&&!s.hechos.length&&guardado.tru+s.trucos<3&&faltaCaer(s)>.6)text(ctx,'Mantén TRUCO y suelta antes de caer',w/2,h*.36,Math.min(24*d,w/22),'#ff8fc7');
    if(s.crash&&s.crash.t>.25)text(ctx,s.reason,w/2,h*.36,38*d,'#ffd23f');
    if(L&&s.over){const p=puesto(s,rivales);text(ctx,p===1?'¡Has llegado el primero!':`¡Has llegado! ${p}.º puesto`,w/2,h*.34,36*d,'#ffd23f');text(ctx,'Esperando a los demás…',w/2,h*.34+36*d,21*d)}
  }
  // Antes de salir se ve al jefe y cómo ganarle
  function presenta(J,w,h,d){const alto=w<h,u=d*(alto?Math.min(1,w/(390*d)):Math.min(1.1,h/(390*d))),y=h*(alto?.3:.34),x=alto?w/2:w*.3;
    ctx.fillStyle='rgba(29,20,64,.82)';ctx.beginPath();ctx.roundRect(w/2-(alto?178:300)*u,y-(alto?92:74)*u,(alto?356:600)*u,(alto?300:168)*u,22*u);ctx.fill();cabeza(aspecto(J),x-(alto?0:30)*u,y+(alto?-22:14)*u,2.7*u);
    const tx=alto?w/2:w/2+86*u,ty=y+(alto?66:-34)*u;text(ctx,J.n,tx,ty,30*u,'#ffd23f');text(ctx,J.reto,tx,ty+32*u,20*u,'#ff8fc7');text(ctx,'Haz trucos al saltar: lo marean',tx,ty+68*u,19*u);text(ctx,`Pulsa ATRÁS para pasar sobre ${J.id==='faraon'||J.id==='yeti'?'la':'el'} ${J.que}`,tx,ty+96*u,(alto?17:18)*u,'#90e0ef')}
  function cabeza(p,x,y,z){ctx.save();ctx.translate(x,y);ctx.scale(z,z);viste(p);casco(ctx,0,0,0);ctx.restore()}
  // La portada: la moto corre sola por la pantalla elegida, con sus rivales
  let demo=null;const ALTO=()=>cv.width<cv.height?'72%':'84%',quieto=matchMedia('(prefers-reduced-motion:reduce)').matches,DI={gas:true};
  function portada(dt){
    if(!demo||demo.s.over||demo.n!==P()){demo={n:P(),s:newMoto(P()),t:0,rs:losOtros({facil:true})};juntos(demo.s,...demo.rs.map(q=>q.s));for(let k=0;k<150;k++)rueda(1/60)}
    if(!quieto)rueda(dt);escena.draw(ctx,cv.width,cv.height,demo.s,DI,dt,!quieto,piel,demo.rs);
    const w=cv.width,h=cv.height,d=devicePixelRatio,alto=w<h,g=ctx.createLinearGradient(0,0,0,h*.42);g.addColorStop(0,'rgba(29,20,64,.62)');g.addColorStop(1,'rgba(29,20,64,0)');ctx.fillStyle=g;ctx.fillRect(0,0,w,h*.42);
    const baja=alto&&!novato()?Math.max(0,226*d-h*.225):0;ctx.save();ctx.translate(w/2,h*(alto?.225:.155)+baja);ctx.rotate(-.035);text(ctx,'MOTOCROSS',0,0,(alto?50:58)*d,'#ffd23f');ctx.restore();
    text(ctx,donde(),w/2,h*(alto?.29:.27)+baja,(alto?22:24)*d);if(alto)text(ctx,'Gira el móvil para verlo mejor',w/2,h*.33+baja,17*d,'#90e0ef');
    if(conLiga()&&!novato())text(ctx,textoLiga(guardado.liga),w/2,h*(alto?.33:.27)+baja+30*d,18*d,LIGAS[ligaDe(guardado.liga)].c);
  }
  function rueda(dt){const q=demo;Object.assign(DI,{lean:false,fwd:false,turbo:false,truco:false},mandos({s:q.s,ritmo:.9,malo:false,pinta:0},q.s.x));if(q.s.hits)q.s.hits=1;q.t+=dt;for(const e of stepMoto(q.s,DI,dt))escena.evento(e,q.s);for(const{r:o,e}of correnRivales(q.rs,q.s.x,dt,q.t))escena.evento(e,o.s)}
  // La escuela: un recorrido que se para a enseñar cada mando (reglas en moto-escuela.js)
  let E=null,luz='';const novato=()=>!copaHook.fn&&!guardado.esc&&guardado.max===1&&!guardado.med[1];
  const cartel=document.createElement('div');cartel.className='moto-di';cartel.hidden=true;cartel.setAttribute('aria-live','polite');const dedo=document.createElement('img');dedo.className='moto-dedo';dedo.src=artPath('index-pointing-up');dedo.alt='';dedo.hidden=true;cv.parentElement.append(cartel,dedo);
  const decir=t=>{cartel.textContent=t;cartel.hidden=!t;if(t)avisa([t],JUSTO)};
  function escuela(){propia=null;E=nuevaEscuela();s=E.s;rivales=[];preparaMoto();warnT=0;fin=false;Object.keys(input).forEach(k=>input[k]=false);fx.clear();escena.reset();running=true;elegir();start.style.display='none';decir(DICE.gas[1])}
  function acabaEscuela(bien){E=null;running=false;ilumina('');decir('');guardado.esc=1;guarda();demo=null;escena.reset();s=nueva();hud.textContent='';start.style.display='block';elegir();if(bien){sfx('win');fx.fiesta(cv.width);decir(FIN);setTimeout(()=>{if(!running&&cartel.textContent===FIN)decir('')},4200)}}
  // Se enciende el botón que toca; mientras la moto espera, los demás se apagan
  function ilumina(q,espera){const k=q+(espera?'!':'');if(k===luz)return;luz=k;const suelta=q.startsWith('no-'),id=(suelta?q.slice(3):q).replace('truco','turbo');
    for(const[n,b]of Object.entries(MANDO)){b.classList.toggle('moto-pide',n===id&&!suelta);b.classList.toggle('moto-suelta',n===id&&suelta);b.classList.toggle('moto-apaga',!!espera&&n!==id)}
    dedo.hidden=!id||suelta;if(id){const b=MANDO[id];dedo.style.left=b.offsetLeft+b.offsetWidth*.5+'px';dedo.style.top=b.offsetTop-b.offsetHeight*.06+'px'}}
  function clase(dt,p,d){const antes=E.s;for(const e of avanzaEscuela(E,input,dt)){if(e==='di'){decir(DICE[E.paso][1]);if(E.paso==='bien')sfx('coin')}else if(E.s===antes)efectos(e,p.x,p.y,d)}
    if(E.s!==antes){s=E.s;escena.reset()}ponTruco(s.air);ilumina(E.luz,!!E.pide);ruge.pon(revoluciones(s.v,580,input.gas||s.turboOn,s.air),input.gas,s.crash||s.meta||E.pide?0:1);if(E.fin)acabaEscuela(true)}
  // Dos jugadores por turnos (reglas en moto-dos.js). fase: pasa (cambio de turno), ronda o final
  let fase='',cinta=null,volver=1;const vestido=i=>aspecto({...guardado.puesto,color:MOTEROS[i].color,rueda:'nor',dorsal:String(i+1)});
  function duelo(){volver=D?volver:nivel;D=nuevoDuelo(volver,guardado.max);turno('pasa')}
  function solo(){D=null;fase='';piel=vestida(guardado);nivel=volver;fin=false;hud.textContent='';pon()}
  // Prepara la moto de quien corre ahora y enseña la pantalla entre carreras
  function turno(f){fase=f;fin=false;nivel=pantalla(D);if(f!=='final')piel=vestido(quien(D));
    s=nueva();rivales=[];cuenta=0;reloj=0;avisoT=0;escena.reset();hud.textContent=f==='final'?'+2 estrellas':`Ronda ${D.ronda+1} de ${RONDAS}`;
    start.textContent=f==='final'?'▶ Revancha':f==='ronda'?`▶ Ronda ${D.ronda+2}`:'▶ ¡Vamos allá!';start.style.top=cv.width<cv.height?'62%':'60%';start.style.display='block';elegir()}
  function finTurno(){running=false;const f=apunta(D,s);if(f==='final'){const g=campeon(D);piel=vestido(g===null?0:g);fx.fiesta(cv.width);addStars(2)}else if(f==='ronda')sfx('win');turno(f)}
  // Al salir: el primero corre contra los tres rivales; el segundo, contra la carrera del primero
  function salida(){if(fase==='final'){duelo();return false}if(fase==='ronda'){sigue(D);turno('pasa')}
    if(D.turno)rivales=[repite(cinta,1-quien(D))].map(q=>({...q,piel:vestido(1-quien(D))}));else{parrilla();cinta=nuevaGrabacion(P())}return true}
  function entreTurnos(){
    const w=cv.width,h=cv.height,d=devicePixelRatio,alto=w<h,u=d*(alto?Math.min(1,w/(390*d)):Math.min(1.1,w/(844*d),h/(390*d))),yo=quien(D);
    ctx.fillStyle='rgba(29,20,64,.6)';ctx.fillRect(0,0,w,h);
    // Una ficha por jugador: casco, rondas ganadas y su última carrera
    MOTEROS.forEach((q,i)=>{const x=w/2+(i?1:-1)*(alto?88:300)*u,y=alto?h*.15:h*.2,c=D.corre[i],toca=fase==='pasa'?i===yo:fase==='ronda'?i===D.ultimo:i===campeon(D);
      ctx.globalAlpha=toca||fase==='final'&&campeon(D)===null||fase==='ronda'&&D.ultimo===null?1:.62;ctx.fillStyle=q.c;ctx.beginPath();ctx.roundRect(x-76*u,y,152*u,176*u,18*u);ctx.fill();ctx.lineWidth=(toca?6:3)*u;ctx.strokeStyle=toca?'#ffd23f':'#1d1440';ctx.stroke();
      ctx.save();ctx.translate(x-3*u,y+50*u);ctx.scale(1.65*u,1.65*u);viste(vestido(i));casco(ctx,0,0,0);ctx.restore();
      text(ctx,q.n,x,y+104*u,25*u);for(let k=0;k<2;k++)drawStarShape(ctx,x+(k?17:-17)*u,y+126*u,13*u,k<D.puntos[i]?'#ffd23f':'rgba(29,20,64,.5)');
      text(ctx,c?c.ganada?c.t.toFixed(1).replace('.',',')+' s':'Llegó al '+c.parte+' %':'Sin correr',x,y+162*u,17*u,'#fff');ctx.globalAlpha=1});
    const y=alto?h*.15+224*u:h*.3,otro=MOTEROS[1-yo].n,g=fase==='final'?campeon(D):D.ultimo;
    const l=fase==='pasa'?[`¡Turno de ${MOTEROS[yo].n}!`,D.turno?`Pásale el móvil a ${MOTEROS[yo].n}`:donde(),D.turno?`Corres contra la moto de ${otro}`:`Corre ${MOTEROS[yo].n} y después ${otro}`]
      :fase==='ronda'?[g===null?'¡Empate!':`¡Ronda para ${MOTEROS[g].n}!`,`Ahora sale primero ${MOTEROS[yo].n}`,`No sueltes el móvil, ${MOTEROS[yo].n}`]
      :[g===null?'¡Empate!':`¡Gana ${MOTEROS[g].n}!`,g===null?'¡Qué carrera tan igualada!':'¡Bien corrido los dos!',''];
    text(ctx,l[0],w/2,y,(alto?34:36)*u,'#ffd23f');text(ctx,l[1],w/2,y+34*u,21*u);if(l[2])text(ctx,l[2],w/2,y+61*u,17*u,'#90e0ef');
  }
  function endGame(){
    if(D){finTurno();return}
    if(propia){finPropia();return}
    running=false;fin=true;R.quita();const jugada=nivel,J=rivales[0]?.jefe?rivales[0]:null,gana=s.ganada&&(!J||puesto(s,rivales)===1); // a un jefe hay que ganarle para pasar
    const m=gana?medallas(s):[false,false,false],n=m.filter(Boolean).length,stars=gana?2+n:s.dist>s.metaX/2?2:1; // llegar da 3; cada medalla extra, 1 más
    const antes=saldo(guardado),lugar=s.ganada?puesto(s,rivales):0,premio=J?gana?PREMIO[0]+20:0:lugar?PREMIO[lugar-1]:0;
    const nuevo=!!(J&&gana&&ganaCasco(guardado,J));if(J)perdidas[jugada]=gana?0:(perdidas[jugada]||0)+1;if(nuevo){sfx('ovacion');fx.fiesta(cv.width)}
    if(gana){guardado.med[nivel]=Math.max(guardado.med[nivel]||0,n);guardado.max=Math.max(guardado.max,nivel+1)}
    const delta=conLiga()?apuntaLiga(guardado,lugar||4):null;if(delta?.sube){sfx('ovacion');fx.fiesta(cv.width)}
    guardado.gan+=s.coins+premio;guardado.tru+=s.trucos;guarda();
    addStars(stars);
    res={delta,ventaja:J?null:ventaja(s,rivales),m,jefe:J,nuevo,ganada:s.ganada,t:s.t,obj:tiempoMedalla(),jugada,lugar,orden:clasificacion(s,rivales),premio,cogidas:s.coins,nuevas:saldo(guardado)-antes-s.coins-premio-(delta?.sube?PREMIO_SUBIR:0)};
    hud.textContent=`${gana?'¡Pantalla '+jugada+' superada!':s.ganada?'Ha ganado '+J.el.replace('El','el'):s.reason+' · '+Math.floor(100*s.dist/s.metaX)+'% del camino'}${cv.width>cv.height&&cv.clientWidth>700?' · '+Math.round(s.score)+' pts':''}\u00a0· +${stars} estrellas`;
    if(gana&&!copaHook.fn)nivel++;
    start.textContent=gana&&nivel>jugada?'▶ Pantalla '+nivel:J?'▶ Revancha':'▶ Otra vez';start.style.top=cv.width<cv.height?'70%':'83%';start.style.display='block';elegir();
  }
  // Una pista propia da las monedas que se cogen y su récord, pero ni medallas ni premio por puesto: una muy corta no puede ser un atajo
  function finPropia(){
    running=false;fin=true;R.quita();const p=guardado.pistas[propia.id],mejor=!!(s.ganada&&p&&apuntaTiempo(p,s.t)),lugar=s.ganada?puesto(s,rivales):0,stars=s.ganada&&propia.t.length>5?2:1;
    guardado.gan+=s.coins;guardado.tru+=s.trucos;guarda();addStars(stars);if(mejor){sfx('win');fx.fiesta(cv.width)}
    res={propia:true,mejor,rec:p?p.r:0,ganada:s.ganada,t:s.t,lugar,orden:clasificacion(s,rivales),premio:0,cogidas:s.coins,nuevas:0};
    hud.textContent=`${s.ganada?'¡'+propia.nombre+' superada!':s.reason+' · '+Math.floor(100*s.dist/s.metaX)+'% del camino'}\u00a0· +${stars} estrella${stars>1?'s':''}`;
    start.textContent='▶ Otra vez';start.style.top=cv.width<cv.height?'70%':'83%';start.style.display='block';elegir();
  }
  // Resultado: podio, tres medallas con lo que hay que hacer para ganar cada una y las monedas
  const caras=Object.fromEntries(CORREDORES.map(q=>[q.id,'data:image/svg+xml,'+encodeURIComponent(rivalSVG(q.id,120,'feliz'))]));
  function resultado(){
    const w=cv.width,h=cv.height,d=devicePixelRatio,alto=w<h,k=alto?Math.min(1.15,w/(400*d)):Math.min(1.15,w/(900*d),h/(400*d));
    ctx.fillStyle='rgba(29,20,64,.5)';ctx.fillRect(0,0,w,h);
    const J=res.jefe;text(ctx,J?res.lugar===1?`¡HAS GANADO ${J.a.toUpperCase()}!`:res.ganada?`${J.el} ha llegado antes`:'¡Casi! Inténtalo otra vez':['¡Casi! Inténtalo otra vez','¡HAS GANADO!','¡Segundo puesto!','¡Tercer puesto!','¡Has llegado! 4.º puesto'][res.lugar],w/2,h*(alto?J?.255:.2:.25),(alto?30:36)*d*k,'#ffd23f');
    // Por cuánto: con la diferencia a la vista, dan ganas de volver a intentarlo
    const coma=x=>Math.abs(x).toFixed(1).replace('.',','),dif=res.ventaja?res.ventaja>0?`Por ${coma(res.ventaja)} segundos`:`A ${coma(res.ventaja)} segundos del primero`:'',L0=res.delta,liga=!L0?'':L0.sube?`¡Subes a la Liga de ${L0.sube.n}! +${PREMIO_SUBIR} monedas`:`${L0.mas<0?'−':'+'}${Math.abs(L0.mas)} en la ${textoLiga(guardado.liga)}`;
    if(dif||liga)text(ctx,L0?.sube?liga:[dif,liga].filter(Boolean).join(' · '),w/2,alto?h*.7+66*d:h*.25+27*d*k,Math.min(19*d*k,w/(alto?28:30)),L0?.sube?'#4ee06b':'#90e0ef');
    // Podio: 2.º, 1.º y 3.º; el cuarto espera al lado
    const px=alto?w/2:w*.29,py=alto?h*.41:h*.64,u=d*k;
    if(J)caraACara(J,alto?px:w*.415,py,alto?u:u*.8);else [[1,-78,44,'#dfe5ec'],[0,0,66,'#ffd23f'],[2,78,30,'#ffb27a']].forEach(([i,dx,a,col])=>{const q=res.orden[i],x=px+dx*u;
      ctx.beginPath();ctx.roundRect(x-37*u,py-a*u,74*u,a*u,[8*u,8*u,0,0]);ctx.fillStyle=col;ctx.fill();ctx.lineWidth=3*u;ctx.strokeStyle='#1d1440';ctx.stroke();
      ctx.font=`${20*u}px 'Lilita One',system-ui`;ctx.textAlign='center';ctx.fillStyle='#1d1440';ctx.fillText(i+1+'.º',x,py-a*u+22*u);
      if(q.id==='yo'){ctx.save();ctx.translate(x,py-a*u-26*u);ctx.scale(1.5*u,1.5*u);viste(piel);casco(ctx,0,0,0);ctx.restore()}else drawImg(ctx,caras[q.id],x,py-a*u-28*u,58*u,58*u);
      text(ctx,q.n,x,py+18*u,15*u,q.id==='yo'?'#4ee06b':'#fff')});
    const mx=alto?w/2:w*(J?.755:.71),my=alto?h*.505:h*.43;
    if(res.propia){ctx.fillStyle='rgba(29,20,64,.8)';ctx.beginPath();ctx.roundRect(mx-150*u,my-28*u,300*u,92*u,14*u);ctx.fill();
      text(ctx,res.mejor?'¡Nuevo récord!':res.ganada?'Tu tiempo: '+tiempo(res.t):'¡Tú puedes!',mx,my+8*u,25*u,res.mejor?'#4ee06b':'#fff');text(ctx,res.rec?'Récord de la pista: '+tiempo(res.rec):'Llega a la meta para tener récord',mx,my+42*u,17*u,'#90e0ef')}
    else [[J?'Ganar '+J.a:'Llegar a la meta',''],['Sin caídas',''],['En '+tiempo(res.obj),res.ganada?'Tú: '+tiempo(res.t):'']].forEach(([a,b],i)=>{const x=mx+(i-1)*122*u;
      ctx.fillStyle='rgba(29,20,64,.8)';ctx.beginPath();ctx.roundRect(x-58*u,my-28*u,116*u,92*u,14*u);ctx.fill();
      ctx.globalAlpha=res.m[i]?1:.28;drawStarShape(ctx,x,my,21*u,res.m[i]?'#ffd23f':'#adb5bd');ctx.globalAlpha=1;
      text(ctx,a,x,my+39*u,13.5*u);if(b)text(ctx,b,x,my+56*u,13*u,'#90e0ef')});
    const tot=res.cogidas+res.premio+res.nuevas,partes=[res.cogidas&&'recogidas '+res.cogidas,res.premio&&'puesto '+res.premio,res.nuevas&&'medallas '+res.nuevas].filter(Boolean);
    text(ctx,`+${tot} monedas`,mx,my+90*u,23*u,'#ffd23f');if(partes.length>1)text(ctx,partes.join(' · '),mx,my+110*u,14*u);
  }
  // Contra un jefe no hay podio: el ganador, más grande, y el casco que se lleva
  function caraACara(J,px,py,u){const yo=res.lugar===1,t=performance.now()/1000,bota=Math.abs(Math.sin(t*4))*9*u;
    [[piel,'Tú',-72,yo],[aspecto(J),J.corto,72,!yo]].forEach(([p,n,dx,g])=>{const x=px+dx*u,y=py-58*u;ctx.fillStyle=g?'#ffd23f':'rgba(29,20,64,.8)';ctx.beginPath();ctx.roundRect(x-66*u,y-56*u,132*u,132*u,18*u);ctx.fill();ctx.lineWidth=3*u;ctx.strokeStyle='#1d1440';ctx.stroke();ctx.globalAlpha=g?1:.75;cabeza(p,x,y+10*u-(g?bota:0),g?2.1*u:1.7*u);ctx.globalAlpha=1;text(ctx,n,x,y+66*u,18*u,g?'#fff':'#c9c3dc')});
    text(ctx,res.nuevo?`¡Te llevas el casco ${J.de}!`:yo?'¡Qué carrera!':'Un truco al saltar lo marea',px,py+40*u,18*u,res.nuevo?'#4ee06b':'#90e0ef')}
  function efectos(e,px,py,d){
    escena.evento(e,s);
    if(e==='rampa')sfx('publico');else if(e==='voltereta'||e==='salto-largo'||e==='meta')sfx('ovacion');else if(e==='caida')sfx('uy');
    if(e==='moneda'){sfx('coin');moneda(px,py,d);fx.burst(px,py,'#ffd23f',6,240)}
    else if(e==='turbo-carga'){sfx('turbo');fx.pop(px,py-40*d,'¡Turbo cargado!','#ff9f1c')}
    else if(e==='hundida'){sfx('splash');fx.pop(px,py-60*d,'¡Levanta la rueda!','#90e0ef')}
    else if(e==='bache'){sfx('land');haptic(12)}
    else if(e==='rebufo'){if(reloj-rebT>6||reloj<rebT){rebT=reloj;fx.pop(px,py-60*d,'¡A rebufo! Corres más','#90e0ef')}}
    else if(e==='tope'){sfx('crash');haptic(40);di('¡Espera a que vuelva el tronco!')}
    else if(e==='vuelca'){sfx('land');haptic(20)}
    else if(e==='empujado'){sfx('land');haptic(60);fx.pop(px,py-60*d,'¡Te empujan!','#ff9f1c')}
    else if(e==='mojado'){sfx('splash');haptic(60);fx.pop(px,py-60*d,'¡Te han mojado!','#90e0ef')}
    else if(e.startsWith('caja-')){sfx('coin');haptic(20);di(e==='caja-globo'?'¡Un globo de agua! Tíralo':'¡Un charco! Déjalo atrás')}
    else if(e==='patina'){sfx('bad');fx.pop(px,py-60*d,'¡Patinas! Suelta gas','#90e0ef')}
    else if(e==='muelle'){sfx('turbo');haptic(30);fx.pop(px,py-60*d,'¡Boing!','#ff8fc7')}
    else if(e==='meta'){sfx('win');haptic(60);['#ffd23f','#ff8fc7','#90e0ef','#4ee06b'].forEach(c=>fx.burst(px,py,c,14,620))}
    else if(e==='rampa'){sfx('pop');haptic(18)}
    else if(e==='toma'){sfx('land');haptic(15)}
    else if(e==='caballito')fx.pop(px,py-50*d,'¡Caballito!','#4ee06b');
    else if(e==='caballito-fin')fx.pop(px,py-50*d,'¡Qué equilibrio!','#4ee06b');
    else if(e==='peligro')warnT=.35;
    else if(e==='tira'){sfx('pop');di('¡Cuidado, una trampa!')}
    else if(e==='avisa'){haptic(15);di('¡Pulsa ATRÁS!')}
    else if(e==='trampa-bien'){sfx('coin');haptic(20);fx.pop(px,py-60*d,`¡Por encima! +${PAGA_TRAMPA} monedas`,'#4ee06b')}
    else if(e==='trampa-mal'){sfx('splash');haptic(50);escena.evento('salpica-'+(rivales[0]?.tira||'charco'),s);fx.pop(px,py-60*d,'¡Levanta la rueda!','#90e0ef')}
    else if(e.startsWith('trucos-')){sfx('ovacion');haptic(40);const n=+e.slice(7);if(rivales[0]?.jefe&&marea(rivales[0],n))di(`¡${rivales[0].el} se marea!`);fx.pop(px,py-124*d,(n>1?'¡'+n+' trucos!':'¡Truco!')+' · +'+PAGA_TRUCO*n+' monedas','#ffd23f');fx.burst(px,py,'#ff8fc7',14,480)}
    else if(e.startsWith('truco-')){sfx('pop');haptic(15);cv.width>cv.height?fx.pop(px-125*d,py-20*d,TRUCOS[e.slice(6)].n,'#ff8fc7'):fx.pop(px,py-88*d,TRUCOS[e.slice(6)].n,'#ff8fc7')}
    else if(e.startsWith('superado-'))fx.pop(px,py-50*d,SUPERADO[e.slice(9)]+' +25','#ffd23f');
    else if(e==='voltereta'){sfx('win');haptic(50);fx.pop(px,py-88*d,'¡Voltereta! +120','#ff8fc7');
      ['#ffd23f','#ff8fc7','#90e0ef'].forEach(c=>fx.burst(px,py,c,14,560))}
    else if(e==='salto-largo')fx.pop(px,py-88*d,'¡Salto largo! +60','#90e0ef');
    else if(e==='aterrizaje')fx.pop(px,py-88*d,s.combo>1?'¡Perfecto x'+Math.min(5,s.combo)+'! +'+30*Math.min(5,s.combo):'¡Aterrizaje perfecto! +30','#4ee06b');
    else if(e==='brusco'){sfx('bad');haptic(35);fx.pop(px,py-88*d,'¡Uy, casi!','#ff9f1c')}
    else if(e.startsWith('choque-')&&OBSTACULOS[e.slice(7)]?.foso){sfx('splash');haptic(60)}
    else if(e==='caida'){sfx('crash');haptic(90)}
    else if(e==='bote-moto'||e==='bote-piloto')sfx('land');
    else if(e==='vuelve')fx.pop(px,py-50*d,MAX_CAIDAS-s.hits===1?'¡Última oportunidad!':'¡Arriba, tú puedes!','#4ee06b');
  }
  function adelantos(){if(!s.meta)for(const q of rivales){const antes=q.delante;if(q.s.x>s.x+60)q.delante=true;else if(q.s.x<s.x-60)q.delante=false;if(antes!==q.delante&&reloj>2.5)di(q.delante?'¡Te pasa '+q.corto+'!':'¡Adelantas a '+q.corto+'!')}}
  // Un fotograma de una carrera en línea. El tiempo es el del reloj de verdad: ni una pausa ni un móvil lento lo paran
  function enRed(now,d){
    const t=L.reloj(),p=escena.pos(),real=Math.min(.4,Math.max(0,(now-redT)/1000));redT=now;
    if(t<0){const n=Math.ceil(cuenta/.8);cuenta=-t;if(Math.ceil(cuenta/.8)<n&&n<5)sfx('semaforo')}
    else{if(cuenta>0){cuenta=0;sfx('salida')}reloj=t;avisoT=Math.max(0,avisoT-real);input.rebufo=rebufo(s,rivales);
      for(let q=Math.min(real,t);q>1e-4;q-=.04)for(const e of stepMoto(s,input,Math.min(q,.04))){if(e==='caida'){caidas++;s.hits=Math.min(s.hits,MAX_CAIDAS-2)}if(e==='meta'){s.t=L.reloj();L.llegue||sala.llego(s.t)}efectos(e,p.x,p.y,d)}
      if(!L)return;if(!s.meta)s.t=t;for(const{r,e}of L.sufre(real))r?loDeOtro(r,e):efectos(e,p.x,p.y,d);L.cuenta(s,input)}
    for(const{r:q,e}of L.avanza(real)){if(e==='trampa-mal'||e==='mojado'||e==='empujado'){loDeOtro(q,e);continue}escena.evento(e,q.s);if(e==='caida'&&Math.abs(q.s.x-s.x)<900)di('¡Se cae '+q.corto+'!')}
    if(t>0)adelantos();son.sigue();const gas=input.gas||s.turboOn;ruge.pon(revoluciones(cuenta>0?(gas?500:0):s.v,580,gas,s.air),gas,s.crash||s.meta?0:1);
    hud.textContent=`${tiempo(s.t)}${cv.width>cv.height?' · '+Math.round(Math.abs(s.v)*KMH)+' km/h':''}${caidas?' · caídas '+caidas:''}`;
  }
  let redT=0,caidas=0;const paraRed=()=>{L=null;pelea=null;running=false;ruge.pon(0,false,0);hud.textContent=''};
  function enLinea(){unlock();preparaMoto();propia=null;fin=false;hud.textContent='';
    const panel=abreLinea(box,{guardado,deja:()=>box._deja(),para:paraRed,
      corre:(c,S)=>{sala=S;L=c;s=c.conMoto(newMoto(c.n,S.miMoto()));rivales=c.rivales;pelea=c.pelea;S.alGolpe=({r,j})=>{const mio=j.a===S.id;if(j.q==='charco')di('¡'+r.corto+' deja un charco!');else if(mio)di(j.q==='globo'?'¡'+r.corto+' te tira un globo!':'¡'+r.corto+' te empuja!')};S.miParte=()=>Math.max(0,Math.min(99,Math.floor(100*s.dist/s.metaX)));cuenta=Math.max(.01,-c.reloj());reloj=0;avisoT=0;warnT=0;rebT=0;caidas=0;redT=performance.now();son.reset();Object.keys(input).forEach(k=>input[k]=false);fx.clear();escena.reset();piel=vestida(guardado);running=true;elegir();start.style.display='none'},
      // Monedas por el puesto y por lo recogido, puntos de liga y premio de la copa. lugarCopa: 0 si la copa no ha acabado
      acaba:(orden,lugar,lugarCopa)=>{const corrio=!!L,coge=s.coins,llego=!!(lugar&&orden[lugar-1].t);paraRed();if(!corrio||!lugar)return'';
        const gana=(llego?PREMIO[lugar-1]:0)+(lugarCopa?PREMIO_COPA[lugarCopa-1]:0),x=apuntaLiga(guardado,llego?lugar:4);guardado.gan+=coge+gana;guardado.tru+=s.trucos;if(lugarCopa===1)guardado.vic++;guarda();addStars(llego?lugar===1?4:3:1);
        if(lugar===1||lugarCopa===1||x.sube){sfx('ovacion');fx.fiesta(cv.width)}return`+${coge+gana} monedas · ${x.sube?`¡Subes a la Liga de ${x.sube.n}! +${PREMIO_SUBIR} monedas`:`${x.mas<0?'−'+-x.mas:'+'+x.mas} en la liga`}`},
      cascos:b=>{if(b.gano)for(const q of b.gano)ganaCascoMio(guardado,q.dis,q.nm);else pierdeCasco(guardado,b.pierdo,b.quien);guarda();piel=vestida(guardado)},guarda:()=>{guarda();piel=vestida(guardado)},
      sale:()=>{if(L)paraRed();sala=null;if(!cv.isConnected)return;start.style.display='block';pon()}});
    sala=sala||{};return panel}
  // Un solo bucle: también anima el paisaje y el público antes de salir y al terminar.
  function loop(now){
    if(!cv.isConnected){removeEventListener('keydown',kd);removeEventListener('keyup',ku);ruge.para();return}
    const dt=Math.min(.04,Math.max(0,(now-last)/1000)),d=devicePixelRatio;last=now;
    if(obra){requestAnimationFrame(loop);return}
    warnT=Math.max(0,warnT-dt);
    ponTruco(running&&s.air);
    if(E)clase(dt,escena.pos(),d);
    else if(running&&L)enRed(now,d);
    else if(running){
      if(sigPal>0)sigPal-=dt;if(!D&&sigPal<=0&&(!pal||mon/2>=pal.en.length))palabra();
      const p=escena.pos();
      if(cuenta>0){const n=Math.ceil(cuenta/.8);cuenta-=dt;if(cuenta<=0)sfx('salida');else if(Math.ceil(cuenta/.8)<n&&n<5)sfx('semaforo')}
      else{input.rebufo=!D&&rebufo(s,rivales);if(D&&!D.turno)graba(cinta,input,dt);for(const e of stepMoto(s,input,dt))efectos(e,p.x,p.y,d);
        reloj+=dt;avisoT=Math.max(0,avisoT-dt);
        for(const{r:q,e}of D&&D.turno?avanza(rivales[0],reloj):correnRivales(rivales,s.x,dt,reloj)){escena.evento(e,q.s);if(e==='caida'&&Math.abs(q.s.x-s.x)<900)di('¡Se cae '+q.corto+'!')}
        if(rivales[0]?.jefe)for(const e of pasoJefe(rivales[0],s,dt))efectos(e,p.x,p.y,d);
        if(pelea)for(const{r,e}of pelea.pasa(reloj,dt))r?loDeOtro(r,e):efectos(e,p.x,p.y,d);
        adelantos()}
      son.sigue();const gas=input.gas||s.turboOn;ruge.pon(revoluciones(cuenta>0?(gas?500:0):s.v,580,gas,s.air),gas,s.crash||s.meta?0:1);
      hud.textContent=`${tiempo(s.t)} · ${cv.width>cv.height?Math.round(Math.abs(s.v)*KMH)+' km/h · ':''}caídas ${s.hits}/${MAX_CAIDAS}`;
    }
    const cubre=!running&&!D&&!fin&&!sala;if(cubre)portada(dt);else escena.draw(ctx,cv.width,cv.height,s,E&&E.pide?{}:input,E&&E.pide?0:dt,running,piel,rivales,running?pelea:null,reloj);ponJugada();
    if(E){if(s.crash&&s.crash.t>.25&&cv.width>cv.height)text(ctx,s.reason,cv.width/2,cv.height*.42,34*d,'#ffd23f')}
    else if(running)marcadores();
    else if(D)entreTurnos();
    else if(fin)resultado();
    fx.draw(ctx,dt);
    if(running&&!E&&!L&&s.over)endGame();
    requestAnimationFrame(loop);
  }
  // Mandos grandes: el cuerpo (ATRÁS y ADELANTE) a la izquierda, el motor (TURBO y GAS) a la derecha.
  const box=cv.parentElement;
  const DIB={'ATRÁS':'<path d="M20 17A9 9 0 1 0 4 12"/><path d="M1 8l3 5 5-3"/>','ADELANTE':'<path d="M4 17A9 9 0 1 1 20 12"/><path d="M23 8l-3 5-5-3"/>','TURBO':'<path d="M13 2L5 13h6l-1 9 9-12h-7z" fill="#fff"/>','GAS':'<path d="M12 21V5M5 11l7-7 7 7"/>','¡EMPUJA!':'<path d="M3 12h13M11 6l6 6-6 6M21 4v16"/>','CHARCO':'<path d="M12 3c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11z" fill="#35a7ff"/>','GLOBO':'<circle cx="12" cy="10" r="7" fill="#35a7ff"/><path d="M10 20l2-3 2 3z"/>','TRUCO':'<path d="M12 2l3 6.5 7 .8-5.2 4.8 1.4 7L12 17.7 5.8 21.1l1.4-7L2 9.3l7-.8z" fill="#fff"/>'};
  const mk=(label,css,col,size)=>{const b=document.createElement('button');b.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true" style="display:block;width:46%;margin:0 auto 1px" fill="none" stroke="#1d1440" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">${DIB[label]}</svg>${label}`;
    b.className='moto-mando';b.style.cssText=`position:absolute;${css};z-index:6;width:min(${size}px,20vw);height:min(${size}px,20vw);border-radius:50%;background:${col};border:4px solid #fff;font-family:'Lilita One',system-ui;font-size:min(1rem,3.5vw);line-height:1;color:#1d1440;touch-action:none;user-select:none;-webkit-user-select:none;padding:0`;
    box.appendChild(b);return b};
  const Izq=n=>`left:calc(min(${n}px,${n/4.2}vw) + env(safe-area-inset-left))`,Der=n=>`right:calc(min(${n}px,${n/4.6}vw) + env(safe-area-inset-right))`,B=n=>`bottom:calc(${n}px + env(safe-area-inset-bottom))`;
  const hold=(b,key)=>{const on=e=>{e.preventDefault();input[key]=true;b.style.transform='scale(.93)'};
    const off=()=>{input[key]=false;b.style.transform=''};
    b.onpointerdown=on;b.onpointerup=b.onpointerleave=b.onpointercancel=off;b.oncontextmenu=e=>e.preventDefault()};
  const MANDO={};hold(MANDO.lean=mk('ATRÁS',Izq(12)+';'+B(14),'rgba(144,224,239,.9)',88),'lean');hold(MANDO.fwd=mk('ADELANTE',Izq(112)+';'+B(14),'rgba(255,209,102,.92)',88),'fwd');
  // En el aire, el botón del TURBO es el de los trucos. Quien ya venía con el turbo pulsado lo sigue usando: el truco pide volver a tocar.
  const bT=mk('TURBO',Der(126)+';'+B(14),'rgba(255,159,28,.9)',84),caraT=bT.innerHTML;let enAire=false;
  function ponTruco(v){if(v===enAire)return;enAire=v;input.truco=false;bT.innerHTML=v?caraT.replace(/(<svg[^>]*>)[\s\S]*?<\/svg>/,'$1'+DIB.TRUCO+'</svg>').replace('TURBO','TRUCO'):caraT;bT.style.background=v?'rgba(255,143,199,.95)':'rgba(255,159,28,.9)'}
  const pisa=()=>{if(s.air&&running)input.truco=true;else input.turbo=true};
  MANDO.turbo=bT;hold(bT,'turbo');bT.onpointerdown=e=>{e.preventDefault();pisa();bT.style.transform='scale(.93)'};
  bT.onpointerup=bT.onpointerleave=bT.onpointercancel=()=>{input.turbo=input.truco=false;bT.style.transform=''};
  hold(MANDO.gas=mk('GAS',Der(13)+';'+B(14),'rgba(78,224,107,.9)',100),'gas');
  // Empujón, charco o globo: un botón encima del GAS que aparece cuando hace falta
  const bJ=mk('¡EMPUJA!',Der(13)+';'+B(128),'rgba(255,111,181,.95)',88);bJ.classList.add('moto-juega');bJ.hidden=true;let caraJ='';bJ.onpointerdown=e=>{e.preventDefault();juega()};bJ.oncontextmenu=e=>e.preventDefault();
  function ponJugada(){const j=running&&pelea&&!s.over?pelea.puede(reloj):null,k=j?j.q+(j.no?'!':''):'';if(k===caraJ)return;caraJ=k;bJ.hidden=!j;if(!j)return;const n=JUGADAS[j.q];bJ.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true" style="display:block;width:46%;margin:0 auto 1px" fill="none" stroke="#1d1440" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">${DIB[n]}</svg>${n}`;bJ.style.opacity=j.no?.45:1}
  // El garaje y el mapa: solo con la moto parada y fuera de los campeonatos
  const menu=document.createElement('div');menu.className='moto-menu';menu.innerHTML=`<button><span>Garaje</span><b></b>${MONEDA}</button><button><span>Mapa</span><b></b>${ESTRELLA}</button><button class="m-esc"><span>Escuela</span></button><button class="m-pis"><span>Mis pistas</span></button><button class="moto-linea"><img src="${artPath('globe-with-meridians')}" alt=""><span>En línea</span></button>`;menu.classList.add('con-pistas');box.appendChild(menu);
  const[taller,plano,aula,mias,linea]=menu.children;linea.onclick=()=>{sfx('click');start.style.display='none';enLinea();elegir()};aula.onclick=()=>{sfx('click');escuela()};menu.onclick=e=>e.stopPropagation();
  taller.onclick=()=>{sfx('click');garaje(box,guardado,()=>{guarda();piel=vestida(guardado)},elegir,{...DE_MOTO,mundo:mundoDe(P()).id})};
  plano.onclick=()=>{sfx('click');mapaMoto(box,guardado,nivel,piel,n=>{propia=null;fin=false;nivel=n;pon()})};
  // Mis pistas: se montan, se corren solo o por turnos. Al volver se queda en la pantalla de antes
  const conPista=id=>{obra=false;propia=paraCorrer(guardado.pistas[id],id);fin=false;hud.textContent=''};
  mias.onclick=()=>{sfx('click');obra=true;constructorPistas(box,guardado,piel,{guarda,sale:()=>{obra=false;propia=null;fin=false;hud.textContent='';pon()},corre:id=>{conPista(id);pon();start.click()},dos:id=>{conPista(id);duelo()}})};
  const dos=document.createElement('button');dos.className='lp-dos moto-dos';box.appendChild(dos);dos.onclick=e=>{e.stopPropagation();sfx('click');if(E)acabaEscuela(false);else if(novato()&&!D){guardado.esc=1;guarda();start.click()}else D?solo():duelo()};
  // Elegir pantalla entre las ya desbloqueadas (en la Copa la fija la ronda)
  const elige=[-1,1].map(q=>{const b=document.createElement('button');b.textContent='▶';b.setAttribute('aria-label',q<0?'Pantalla anterior':'Pantalla siguiente');b.className='moto-elige';
    b.style.cssText=`position:absolute;left:calc(50% + ${q}*min(170px,36vw));top:27%;transform:translate(-50%,-70%)${q<0?' scaleX(-1)':''};z-index:5;width:54px;height:54px;padding:0;border-radius:50%;border:3px solid #fff;background:rgba(29,20,64,.8);color:#ffd23f;font-size:1.3rem;touch-action:manipulation`;
    b.onclick=e=>{e.stopPropagation();sfx('click');fin=false;if(propia)propia=null;else nivel=Math.max(1,Math.min(guardado.max,nivel+q));pon()};box.appendChild(b);return b});
  function pon(){s=nueva();parrilla();escena.reset();start.style.top=ALTO();demo=null;elegir()}
  function elegir(){menu.style.display=running||D||sala||copaHook.fn?'none':'';linea.style.display=novato()||fin?'none':'';aula.style.display=fin?'none':'';mias.style.display=novato()||fin&&cv.width<cv.height?'none':'';dos.hidden=(running||fin||!!sala||!!copaHook.fn)&&!E;box.classList.toggle('en-escuela',!!E);box.classList.toggle('en-portada',!running&&!D&&!fin);if(!running&&!D&&!fin)start.textContent=novato()?'▶ Aprender a llevarla':'▶ Empezar';cartel.hidden=!E;box.classList.toggle('en-duelo',!!D);dos.textContent=E?'Saltar':novato()?'Ya sé: a correr':D?'1 jugador':'2 jugadores';taller.querySelector('b').textContent=saldo(guardado);taller.classList.toggle('m-nuevo',puedeMejorar(guardado));plano.querySelector('b').textContent=totalMedallas(guardado);elige.forEach((b,i)=>{b.style.display=!running&&!fin&&!D&&!sala&&!copaHook.fn&&(i?nivel<guardado.max:nivel>1)?'block':'none'})}
  elegir();
  const KEYS={ArrowUp:'gas',w:'gas',ArrowLeft:'lean',a:'lean',ArrowRight:'fwd',d:'fwd',' ':'turbo'};
  const kd=e=>{if((e.key==='ArrowDown'||e.key==='s')&&running&&box.isConnected){e.preventDefault();if(!e.repeat)juega();return}const k=KEYS[e.key];if(k&&box.isConnected){e.preventDefault();if(k!=='turbo')input[k]=true;else if(!e.repeat)pisa()}};
  const ku=e=>{const k=KEYS[e.key];if(k)input[k]=false;if(k==='turbo')input.truco=false};
  addEventListener('keydown',kd);addEventListener('keyup',ku);
  start.style.top=ALTO();cv.addEventListener('lp-resize',()=>{if(box.classList.contains('en-portada'))start.style.top=ALTO()});
  start.onclick=()=>{if(!D&&!fin&&novato()){escuela();return}if(!cartel.hidden)decir('');if(D){if(!salida())return;s=nueva()}else{s=nueva();parrilla()}cuenta=rivales[0]?.jefe?6.2:2.4;preparaMoto();sfx('semaforo');son.reset();warnT=0;fin=false;Object.keys(input).forEach(k=>input[k]=false);fx.clear();escena.reset();running=true;sigPal=0;pal=null;elegir();start.style.display='none'};
  requestAnimationFrame(loop);
}

// Carrera de puentes: recoge fichas de tu color y construye tu puente
// Mecánica inspirada en los juegos de puentes de Poki/MSN, con nombre y dibujos propios.
function drawRunnerShape(ctx,x,y,s,col,carry,walk,dir,nombre,gorro){
  ctx.save();ctx.translate(x,y);ctx.scale(s,s);
  // Sombra
  ctx.fillStyle='rgba(29,20,64,.28)';ctx.beginPath();ctx.ellipse(0,30,26,8,0,0,7);ctx.fill();
  // Pila de fichas a la espalda
  const shown=Math.min(carry,12);
  for(let i=0;i<shown;i++){
    const sway=Math.sin(walk*2-i*.7)*2.2;
    ctx.fillStyle=col;ctx.beginPath();
    ctx.roundRect(-17+sway,-34-i*8.5,34,9,4);ctx.fill();
    ctx.lineWidth=2;ctx.strokeStyle='rgba(29,20,64,.65)';ctx.stroke();
    ctx.fillStyle='rgba(255,255,255,.45)';ctx.fillRect(-13+sway,-32.5-i*8.5,10,2.6);
  }
  const bob=Math.abs(Math.sin(walk))*4;
  ctx.translate(0,-bob);
  // Pies
  ctx.fillStyle='#1d1440';
  [-1,1].forEach(sd=>{const fx=sd*13+Math.sin(walk+(sd>0?0:Math.PI))*9;
    ctx.beginPath();ctx.ellipse(fx,29,11,6.5,0,0,7);ctx.fill()});
  // Cuerpo bolita
  const g=ctx.createRadialGradient(-9,-16,6,0,0,36);g.addColorStop(0,'#ffffff');g.addColorStop(.25,col);g.addColorStop(1,col);
  ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,30,0,7);ctx.fill();
  ctx.lineWidth=4;ctx.strokeStyle='rgba(29,20,64,.65)';ctx.stroke();
  // Barriga clara
  ctx.fillStyle='rgba(255,255,255,.82)';ctx.beginPath();ctx.ellipse(0,14,16,12,0,0,7);ctx.fill();
  // Brazos
  ctx.strokeStyle=col;ctx.lineWidth=11;ctx.lineCap='round';
  [-1,1].forEach(sd=>{ctx.beginPath();ctx.moveTo(sd*26,2);
    ctx.lineTo(sd*38,10+Math.sin(walk+(sd>0?Math.PI:0))*8);ctx.stroke()});
  // Cara
  const ex=Math.max(-4,Math.min(4,dir.x*4)),ey=Math.max(-3,Math.min(3,dir.y*3));
  ctx.fillStyle='#fff';[-11,11].forEach(ox=>{ctx.beginPath();ctx.arc(ox+ex,-8+ey,8.5,0,7);ctx.fill()});
  ctx.fillStyle='#1d1440';[-11,11].forEach(ox=>{ctx.beginPath();ctx.arc(ox+ex*1.5,-8+ey*1.5,4.2,0,7);ctx.fill();
    ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(ox+ex*1.5-1.4,-9.5+ey*1.5,1.5,0,7);ctx.fill();ctx.fillStyle='#1d1440'});
  ctx.fillStyle='rgba(255,143,171,.8)';[-20,20].forEach(cx=>{ctx.beginPath();ctx.arc(cx,4,6,0,7);ctx.fill()});
  ctx.strokeStyle='#1d1440';ctx.lineWidth=3.5;
  ctx.beginPath();ctx.arc(ex,2,10,.15*Math.PI,.85*Math.PI);ctx.stroke();
  if(gorro){ctx.save();ctx.translate(0,38);ctx.scale(.64,.64);pintaGorro(ctx,gorro,performance.now()/1000);ctx.restore()}
  else{ctx.fillStyle='#1d1440';ctx.beginPath();ctx.arc(0,-24,19,Math.PI,0);ctx.fill();
    ctx.beginPath();ctx.ellipse(14,-24,15,5,.15,0,7);ctx.fill();drawStarShape(ctx,0,-33,7,'#ffd23f')}
  if(nombre){
    const ay=-80-Math.min(carry,12)*8.5+Math.sin(performance.now()/280)*4;
    ctx.fillStyle='#ffd23f';ctx.strokeStyle='#1d1440';ctx.lineWidth=3;
    ctx.beginPath();ctx.moveTo(0,ay+20);ctx.lineTo(-13,ay);ctx.lineTo(13,ay);ctx.closePath();ctx.fill();ctx.stroke();
    text(ctx,nombre,0,ay-8,20,'#fff');
  }
  ctx.restore();
}

export function bridgeRace(app,back){ // en el mapa (pantalla n) cada carrera tiene sus islas y sus trampas; a dos, la pantalla se parte. En los campeonatos, la carrera clásica
  const{cv,ctx,hud,start}=shell(app,'Carrera de puentes',icon('bridge'),back),box=cv.parentElement,fx=fxMake(),d=()=>devicePixelRatio;box.classList.add('puentes');
  const esc=escenaPuentes({sprite:(c,k,x,y,a,b)=>drawImg(c,KENNEY_GAMES[k],x,y,a,b),img:fluentImg,estrella:drawStarShape,text,listo:()=>Object.values(KENNEY_GAMES).every(k=>imgOf(k).naturalWidth),
    corredor:(c,a,n)=>drawRunnerShape(c,a.x,a.y,1,a.col,a.lleva,a.paso,a.mareo>0?{x:0,y:0}:a.dir,n,a.gorro)});
  let pantalla=copaHook.fn?0:abiertasPu(load()),fallos=0,gana=0,fin=null,dos=false,rondas=[],running=false,cd=0,descanso=0,parts=[],msg=['',''],msgT=[0,0],cams=[null,null];
  const nueva=()=>{cams=[null,null];parts=[];msgT=[0,0];esc.puesto.clear();fx.clear();s=dos?creaPu(pistaDuelo(rondas.length),{dos:true}):creaPu(pantalla,{fallos,vel:copaHook.vel})};let s;nueva();
  const joy=[null,null],keys={},ac=new AbortController(),mitad=()=>dos,zona=i=>dos?campoDe(i,cv.width,cv.height):{w:cv.width,h:cv.height,x:0,y:0,gira:false};
  // En el nivel experto, tres carteles en la isla: pasar por el correcto da 4 fichas de golpe
  const R=retos(box,{textos:true});let pre=[],proxP=0;
  const islaDe=a=>s.m.islas.findIndex(([p,q])=>a.x>=p&&a.x<q);
  function ponPregunta(k){const q=R.nueva(),p=s.actores[0],[a,b]=s.m.islas[k],xs=[.36,.58,.8].map(z=>a+z*(b-a)).sort(()=>Math.random()-.5);pre=q.ops.map((op,i)=>({op,x:xs[i],y:[172,300,440][i],k}));pre.forEach(t=>{for(let v=0;v<30&&s.m.trampas.some(o=>o.k==='geiser'&&Math.hypot(o.x-t.x,o.y-t.y)<90);v++)t.x=a+(.34+Math.random()*.48)*(b-a)});pre.forEach(t=>{if(Math.hypot(t.x-p.x,t.y-p.y)<80)t.x+=t.x>(a+b)/2?-150:150})}
  function mira(p,dt){if(!_exp||dos)return;const k=islaDe(p);if(R.q&&k>=0&&pre.length&&pre[0].k!==k){pre=[];R.quita();proxP=.5}
    if(!R.q){proxP-=dt;if(proxP<=0&&!p.hecho&&k>=0&&k<s.m.islas.length-1)ponPregunta(k);return}
    const t=pre.find(t=>Math.abs(t.x-p.x)<52&&Math.abs(t.y-p.y)<34);if(!t)return;pre=[];R.responde(t.op.ok);proxP=t.op.ok?4:5;
    if(t.op.ok){p.lleva=Math.min(MAX_PU,p.lleva+4);sfx('coin');haptic(20);chispas(t.x,t.y,'#ffd23f',12);di(0,'¡Bien! +4 fichas',1.1)}else{sfx('bad');haptic(30)}}
  const chispas=(x,y,col,n)=>{for(let k=0;k<n;k++)parts.push({x,y,vx:(Math.random()-.5)*200,vy:-40-Math.random()*110,life:.6,col,r:3+Math.random()*4})},di=(i,t,seg)=>{msg[i]=t;msgT[i]=seg};
  function sucesos(){for(const e of s.ev){const a=e.a,yo=a&&a.yo;
    if(e.k==='pon'){esc.puesto.set(e.id,performance.now()/1000);chispas(e.x,e.y,a.col,7);if(yo)nota(520+e.c*40,.07,.06)}
    if(e.k==='coge'){parts.push({x:e.x,y:e.y-14,vx:0,vy:-70,life:.4,col:a.col,r:5});if(yo)nota(760+a.lleva*35,.06,.055)}
    if(e.k==='sin'&&msgT[a.i]<=0){di(a.i,'¡Sin fichas! Vuelve a por más',1.4);nota(180,.14,.08)}
    if(e.k==='golpe'){chispas(a.x,a.y-20,'#fff',10);if(yo){sfx('crash');haptic(50);di(a.i,{cangrejo:'¡Ay, un cangrejo!',bola:'¡Bola de nieve!',geiser:'¡Cómo quema!'}[e.de],1.2)}}
    if(e.k==='pulpo'){chispas(e.x,e.y,'#bfeaff',16);sfx('land');if(!dos)di(0,'¡El pulpo ha roto un tablón!',1.3)}
    if(e.k==='bota'&&yo){sfx('coin');haptic(20);di(a.i,'¡A toda velocidad!',1.1)}
    if(e.k==='llega'&&!yo&&!dos&&msgT[0]<=0)di(0,`${a.n} ha llegado ${a.puesto}º`,1.6)}}
  function end(){running=false;pre=[];R.quita();joy[0]=joy[1]=null;
    if(dos){const g=puestoPu(s,0)<puestoPu(s,1)?0:1;rondas.push(g);sfx('win');const z=zona(g);if(!z.gira)fx.fiesta(cv.width,60);
      if(ganaDuelo(rondas)<0){descanso=3;return}box.classList.replace('fruta-dos','fruta-fin');try{addStars(2)}catch(e){}start.textContent='▶ Revancha';start.style.display='block';pon();return}
    const place=s.actores[0].puesto,stars=estrellasPu(place),tarde=s.fin==='tiempo';gana=0;
    if(pantalla){gana=medallasDePu(place);fallos=gana?0:fallos+1;if(gana){const p=load();apuntaMedallasPu(p,pantalla,gana);save(p)}}
    fin=place===1?gana&&pantalla===PANTALLAS_PU.length?'¡Has ganado el mapa!':'¡Has ganado!':`${tarde?'Tiempo · ':''}Puesto ${place}º de 4`;if(place<4)fx.fiesta(cv.width,place===1?110:60);
    addStars(stars);hud.textContent=`${Math.floor(s.t)} segundos\u00a0· +${stars} estrellas`;start.textContent=gana&&pantalla<PANTALLAS_PU.length?'▶ Siguiente':'▶ Otra carrera';start.style.display='block';pon()}
  const eje=(a,b)=>(keys[b]?1:0)-(keys[a]?1:0),flechas=()=>[eje('ArrowLeft','ArrowRight'),eje('ArrowUp','ArrowDown')],letras=()=>[eje('a','d'),eje('w','s')];
  function mandos(){const t=dos?[letras(),flechas()]:[flechas().map((v,i)=>v||letras()[i])];return t.map((v,i)=>joy[i]?[joy[i].dx,joy[i].dy]:v)}
  function avanzaTodo(dt){
    if(cd>0){const a=Math.ceil(cd/.8);cd-=dt;const b=Math.ceil(cd/.8);if(cd<=0){nota(880,.2,.09);[0,1].forEach(i=>di(i,'¡YA!',.7))}else if(b<a||cd+dt>=2.4)nota(440,.08,.06);return}
    const p=s.actores[0];avanzaPu(s,dt,mandos());sucesos();mira(p,dt);if(pantalla&&!dos&&AYUDA_PU[pantalla]&&s.t-dt<.75&&s.t>=.75)di(0,AYUDA_PU[pantalla],2.6);
    if(s.fin)end()}
  function vista(i,dt,t,now){
    const z=zona(i),{w,h}=z,a=s.actores[i],u=unidad(w,h),c=camaraPu(w,h,a.x,s.m.ancho,running?cams[i]:null,mitad());cams[i]=c.cam;
    ctx.save();ctx.beginPath();ctx.rect(z.x,z.y,w,h);ctx.clip();if(z.gira){ctx.translate(z.x+w,z.y+h);ctx.rotate(Math.PI)}else ctx.translate(z.x,z.y);
    esc.pinta(ctx,w,h,t,s,c,{yo:i,nombres:!dos&&(!running||cd>0),sobre:()=>{pre.forEach(k=>letrero(ctx,k.op,k.x,k.y+Math.sin(t*3+k.x)*3,k.op.art?76:Math.max(74,k.op.t.length*17+22),k.op.art?66:50,1.15))}});
    ctx.save();ctx.translate(c.ox,c.oy);ctx.scale(c.s,c.s);parts.forEach(p=>{ctx.globalAlpha=Math.max(0,Math.min(1,p.life*1.8));ctx.fillStyle=p.col;ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,7);ctx.fill()});ctx.restore();ctx.globalAlpha=1;
    // Por dónde va cada uno, con un trazo por río
    const bw=Math.min(w*.72,440*u),bx=(w-bw)/2,by=h-22*u,f=x=>bx+12*u+Math.min(1,x/(s.m.meta+18))*(bw-24*u);ctx.fillStyle='rgba(29,20,64,.6)';ctx.beginPath();ctx.roundRect(bx,by-10*u,bw,20*u,10*u);ctx.fill();ctx.fillStyle='rgba(120,205,255,.55)';s.m.rios.forEach(r=>ctx.fillRect(f(r.x0),by-4*u,f(r.x1)-f(r.x0),8*u));
    [...s.actores].reverse().forEach(b=>{ctx.fillStyle=b.col;ctx.beginPath();ctx.arc(f(b.x),by,(b.i===i?9:6)*u,0,7);ctx.fill();ctx.lineWidth=2*u;ctx.strokeStyle='#fff';ctx.stroke()});
    const j=joy[i];if(j&&running){ctx.save();ctx.scale(d(),d());ctx.fillStyle='rgba(29,20,64,.35)';ctx.beginPath();ctx.arc(j.bx,j.by,54,0,7);ctx.fill();ctx.strokeStyle='rgba(255,255,255,.85)';ctx.lineWidth=4;ctx.stroke();ctx.fillStyle='rgba(255,210,63,.95)';ctx.beginPath();ctx.arc(j.bx+j.dx*38,j.by+j.dy*38,26,0,7);ctx.fill();ctx.strokeStyle='#1d1440';ctx.stroke();ctx.restore()}
    if(dos&&ganaDuelo(rondas)<0){const g=[0,1].map(k=>rondas.filter(r=>r===k).length);ctx.fillStyle='rgba(29,20,64,.7)';ctx.beginPath();ctx.roundRect(w/2-104*u,10*u,208*u,38*u,19*u);ctx.fill();text(ctx,a.n,w/2-62*u,37*u,23*u,i?'#ff8f9a':'#8fcaff');text(ctx,`${a.lleva} fichas`,w/2+14*u,36*u,18*u);for(let k=0;k<2;k++)drawStarShape(ctx,w/2+(66+k*23)*u,29*u,9*u,k<g[i]?'#ffd23f':'#6b5a7a')}
    const arriba=dos?84*u:Math.max(104*u,92*d());
    if(running&&cd>0){text(ctx,String(Math.ceil(cd/.8)),w/2,h*.5,92*u*(1+(cd/.8%1)*.25),'#ffd23f');if(dos)text(ctx,`Ronda ${rondas.length+1}`,w/2,h*.5-100*u,30*u)}
    else if(msgT[i]>0&&running){const g=24*u;ctx.font=`${g}px 'Lilita One',system-ui`;const k=Math.min(1,(w-60*u)/ctx.measureText(msg[i]).width),tw=ctx.measureText(msg[i]).width*k;ctx.fillStyle='rgba(29,20,64,.88)';ctx.beginPath();ctx.roundRect(w/2-tw/2-18*u,arriba-28*u,tw+36*u,40*u,20*u);ctx.fill();ctx.strokeStyle='#ffd23f';ctx.lineWidth=3*u;ctx.stroke();text(ctx,msg[i],w/2,arriba,g*k,'#ffd23f')}
    if(dos&&!running){ctx.fillStyle='rgba(29,20,64,.38)';ctx.fillRect(0,0,w,h);const m=h*.5,ga=rondas.at(-1)===i,todo=ganaDuelo(rondas)>=0;if(rondas.length){text(ctx,ga?todo?'¡Has ganado!':'¡Ronda para ti!':todo?'¡Buena carrera!':'¡Casi!',w/2,m-20*u,42*u,ga?'#ffd23f':'#fff');const g=[0,1].map(k=>rondas.filter(r=>r===k).length);text(ctx,`${g[i]} a ${g[1-i]}`,w/2,m+18*u,26*u)}}
    ctx.restore();
  }
  function paso(dt,now){
    dt/=copaHook.vel;const t=now/1000; // en los campeonatos solo se aceleran los rivales
    msgT=msgT.map(m=>m-dt);parts=parts.filter(p=>{p.life-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=260*dt;return p.life>0});
    if(running)avanzaTodo(dt);else if(descanso>0&&(descanso-=dt)<=0)sale();
    (dos?[0,1]:[0]).forEach(i=>vista(i,dt,t,now));const w=cv.width,h=cv.height,u=unidad(w,h);
    if(dos){ctx.fillStyle='#1d1440';const g=6*u;if(w>h)ctx.fillRect(w/2-g/2,0,g,h);else ctx.fillRect(0,h/2-g/2,w,g)}
    else if(running)hud.textContent=cd>0?pantalla?tituloPu(pantalla):'¡Cruza el río!':`Fichas ${s.actores[0].lleva} · Puesto ${puestoPu(s)}º · ${Math.floor(s.t)}s`;
    else{const sub=fin?pantalla?gana?`${gana} de 3 medallas`:'Llega entre los tres primeros':'':pantalla?AYUDA_PU[pantalla]||tituloPu(pantalla):_exp?'Coge fichas azules y pasa por la respuesta: ¡4 fichas de golpe!':'Coge fichas azules, haz tu puente y llega a la META';
      cartel(ctx,w,h,fin||(pantalla?`Carrera ${pantalla} · ${MUNDOS_PU[s.m.mundo].n}`:'¡Cruza el río!'),sub,now,w>h?w-300*d():w*.9);
      if(fin&&pantalla)for(let i=0;i<3;i++)drawStarShape(ctx,w/2+(i-1)*52*u,h*.5-(i===1?117:112)*u,(i===1?20:17)*u,i<gana?'#ffd23f':'#6b5a7a')}
    fx.draw(ctx,dt)}
  function sale(){nueva();fin=null;pre=[];proxP=1.2;R.quita();cd=2.4;descanso=0;running=true;start.style.display='none';if(dos){box.classList.remove('fruta-fin');box.classList.add('fruta-dos');hud.textContent=''}pon()}
  start.onclick=()=>{if(dos){if(ganaDuelo(rondas)>=0)rondas=[]}else if(gana&&pantalla<PANTALLAS_PU.length)pantalla++;gana=0;sale()};
  // Mapa y dos jugadores: solo con la partida parada y fuera de los campeonatos
  const menu=document.createElement('div');menu.className='moto-menu';menu.innerHTML=`<button><span>Mapa</span><b></b>${ESTRELLA}</button><button></button>`;menu.onclick=e=>e.stopPropagation();if(!copaHook.fn)box.appendChild(menu);
  const[plano,otro]=menu.children;
  function pon(){menu.style.display=running||descanso>0?'none':'';plano.querySelector('b').textContent=totalMedallas({med:medallasPu(load())});otro.textContent=dos?'1 jugador':'2 jugadores'}
  function irA(n){dos=false;rondas=[];box.classList.remove('fruta-fin','fruta-dos');if(n!==pantalla)fallos=0;pantalla=n;fin=null;gana=0;hud.textContent='';start.textContent='▶ Empezar';nueva();pon()}
  plano.onclick=()=>{sfx('click');const p=load();mapa(box,{max:abiertasPu(p),med:medallasPu(p)},pantalla,irA,{total:PANTALLAS_PU.length,ambiente:ISLAS,zona:i=>mundoPu(i+1),fondo:'#5cc3e6',yo:c=>{c.width=116;c.height=104;drawRunnerShape(c.getContext('2d'),58,58,1.1,'#2f9bff',0,0,{x:1,y:0},'')}})};
  otro.onclick=()=>{sfx('click');if(dos){irA(pantalla);return}dos=true;rondas=[];fallos=0;sale()};pon();
  bucle(cv,paso);
  // Joystick: tocar en cualquier sitio y arrastrar. A dos, cada uno en su mitad; el dedo se queda en la mitad en la que se apoyó
  const punto=(e,i)=>{const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)*d(),y=(e.clientY-r.top)*d();return dentroDe(zona(i),x,y).map(v=>v/d())};
  cv.onpointerdown=e=>{if(!running)return;const r=cv.getBoundingClientRect(),i=dos?cualDe(e.clientX-r.left,e.clientY-r.top,r.width,r.height):0;if(joy[i])return;cv.setPointerCapture&&e.pointerId!==undefined&&cv.setPointerCapture(e.pointerId);const[x,y]=punto(e,i);joy[i]={bx:x,by:y,dx:0,dy:0,id:e.pointerId}};
  cv.onpointermove=e=>{const i=joy.findIndex(j=>j&&j.id===e.pointerId);if(i<0)return;const j=joy[i],[x,y]=punto(e,i);let dx=x-j.bx,dy=y-j.by;const l=Math.hypot(dx,dy),max=54;
    if(l>max){j.bx=x-dx/l*max;j.by=y-dy/l*max;dx=x-j.bx;dy=y-j.by}const m=Math.hypot(dx,dy);if(m<8)j.dx=j.dy=0;else{const k=Math.min(1,m/max);j.dx=dx/m*k;j.dy=dy/m*k}};
  const suelta=e=>{const i=joy.findIndex(j=>j&&j.id===e.pointerId);if(i>=0)joy[i]=null};
  cv.onpointerup=cv.onpointercancel=suelta;
  const tecla=v=>e=>{if(!cv.isConnected)return ac.abort();keys[e.key.length===1?e.key.toLowerCase():e.key]=v};addEventListener('keydown',tecla(true),{signal:ac.signal});addEventListener('keyup',tecla(false),{signal:ac.signal});
}
