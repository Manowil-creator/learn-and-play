import { addStars as _addStars } from './progress.js';
import { sfx, haptic, isMuted, setMuted, unlock, isHapticOn, setHaptic } from './audio.js';
import { icon, artPath } from './art.js';
import { KENNEY_ANIMALS } from './kenney-animals.js';
import { KENNEY_GAMES } from './kenney-games.js';
import { buildShot, routePos, classify, keeperSaves } from './trayectoria.js';
import { newMoto, stepMoto, groundH, baseH, obstaclesNear, pickupsNear, rampsNear } from './moto.js';
const RAF=typeof window!=='undefined'?window.requestAnimationFrame.bind(window):cb=>setTimeout(cb,16); // el original: la pausa lo envuelve
let _autoPause=null;if(typeof document!=='undefined')document.addEventListener('visibilitychange',()=>{if(document.hidden&&_autoPause)_autoPause()});
// Gancho de la Copa Estrella: copa.js lo rellena para enterarse del resultado de cada partida.
export const copaHook={fn:null};let _game='';
function addStars(n,g){const r=_addStars(n,g||_game);sfx('win');haptic(40);if(copaHook.fn)copaHook.fn(n);return r}

function shell(app,title,icon,back){
  _game=title;
  app.innerHTML=`<section class="mission"><div class="mission-head"><h2>${icon} ${title}</h2><div class="game-tools"><button id="exit-game">✕ Salir</button></div></div>
  <div style="position:relative;width:100%;height:min(74vh,660px);border-radius:1.5rem;overflow:hidden;box-shadow:0 18px 40px rgba(20,33,61,.25);background:#1d1440;touch-action:none;user-select:none;-webkit-user-select:none">
  <canvas id="cv" role="img" aria-label="${title}" style="width:100%;height:100%;display:block"></canvas>
  <div id="hud" style="position:absolute;top:12px;left:50%;transform:translateX(-50%);background:#1d1440;color:#ffd23f;font-family:'Lilita One',system-ui;font-size:1.25rem;padding:.4rem 1.1rem;border-radius:999px;border:3px solid #ffd23f;white-space:nowrap"></div>
  <button id="start" style="position:absolute;left:50%;top:62%;transform:translate(-50%,-50%);background:#4ee06b;color:#1d1440;border:4px solid #1d1440;border-radius:999px;font-family:'Lilita One',system-ui;font-size:1.8rem;padding:.7rem 2.4rem;box-shadow:0 6px 0 #1d1440;cursor:pointer">▶ START</button>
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
  function drawMenu(){pauseMenu.innerHTML=`<h3>Pausa</h3><button id="pz-go">▶ Seguir jugando</button><button id="pz-how">${mi('red-question-mark')} Cómo se juega</button><button id="pz-snd">${mi('speaker-high-volume')} Sonido: ${isMuted()?'no':'sí'}</button><button id="pz-vib">${mi('mobile-phone')} Vibración: ${isHapticOn()?'sí':'no'}</button><button id="pz-out">${mi('door')} Salir</button>`;
    const q=s=>pauseMenu.querySelector(s);q('#pz-go').onclick=()=>setPaused(false);q('#pz-how').onclick=()=>{pauseMenu.hidden=true;tutorial(true)};
    q('#pz-snd').onclick=()=>{setMuted(!isMuted());paintMute();drawMenu()};q('#pz-vib').onclick=()=>{setHaptic(!isHapticOn());drawMenu()};q('#pz-out').onclick=()=>{hold(false);goBack()}}
  const pb=document.createElement('button');pb.id='pause-btn';pb.setAttribute('aria-label','Pausa');pb.innerHTML='<span class="lp-pause-bars" aria-hidden="true"><i></i><i></i></span>';pb.style.cssText=mb.style.cssText.replace(/right:calc\(12px/,'right:calc(70px');pb.onclick=e=>{e.stopPropagation();setPaused(true)};box.appendChild(pb);
  _autoPause=()=>{if(box.isConnected&&!paused)setPaused(true)};
  const TUT={"Corta la fruta": ["swipe", "Desliza el dedo para cortar la fruta. ¡Cuidado con las bombas!"], "Burbujas": ["tap", "Toca las burbujas con estrella. Las bombas restan puntos."], "Memoria": ["tap", "Toca las cartas y encuentra las parejas iguales con pocos movimientos."], "Simón dice": ["tap", "Mira la secuencia de colores y repítela en el mismo orden."], "Alimenta a la rana": ["swipe", "Desliza el dedo sobre la cuerda para cortarla y que el caramelo llegue a la rana."], "Ordena las bolas": ["tap", "Toca un tubo y luego otro para mover las bolas. Cada tubo, de un solo color."], "2048": ["swipe", "Desliza para mover los números. Junta los iguales hasta llegar a 2048."], "Penaltis": ["swipe", "Desliza y levanta el dedo donde quieras que vaya el balón: abajo, raso; arriba, alto. ¡Si trazas una curva, el balón curva!"], "Moto de colinas": ["tap", "GAS para correr, SALTO para esquivar rocas, troncos y barriles (¡3 choques y se acabó!), RUEDA para levantar la rueda sin pasarte, FRENO para parar y TURBO cuando tengas rayos. Las rampas naranjas lanzan lejos."], "Esquiva el tráfico": ["tap", "Cambia de carril para esquivar los coches y coge las estrellas."], "Carrera de puentes": ["tap", "Mueve el joystick, recoge fichas azules y cruza el río antes que tus rivales."]};
  function tutorial(force){const tt=TUT[title];if(!tt)return;let seen={};try{seen=JSON.parse(localStorage.getItem('learn-and-play-tut')||'{}')}catch{}
    if(!force&&seen[title])return;
    const d=document.createElement('div');d.className='lp-tut';d.innerHTML=`<img class="lp-hand ${tt[0]}" src="${artPath('index-pointing-up')}" alt="" draggable="false"><p>${tt[1]}</p><button>¡Entendido!</button>`;box.appendChild(d);hold(true);
    d.querySelector('button').onclick=()=>{d.remove();hold(false);seen[title]=1;try{localStorage.setItem('learn-and-play-tut',JSON.stringify(seen))}catch{}}}
  tutorial(false);
  if(!document.getElementById('lp-fs-css')){const s=document.createElement('style');s.id='lp-fs-css';
    s.textContent='.lp-fs{position:fixed!important;inset:0;width:100vw!important;height:100vh!important;height:100dvh!important;border-radius:0!important;box-shadow:none!important;z-index:99990}.lp-fs #exit-fs{display:flex!important;align-items:center;justify-content:center;top:calc(12px + env(safe-area-inset-top))!important;left:calc(12px + env(safe-area-inset-left))!important}.lp-fs #hud{top:calc(12px + env(safe-area-inset-top))!important}';document.head.append(s)}
  const goBack=()=>{if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});back()};
  app.querySelector('#exit-game').onclick=goBack;
  app.querySelector('#exit-fs').onclick=goBack;
  const startBtn=app.querySelector('#start');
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
function drawStarShape(ctx,x,y,r,col='#ffd23f'){
  ctx.save();ctx.translate(x,y);ctx.beginPath();
  for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*.45:r;
    ctx[i?'lineTo':'moveTo'](Math.cos(a)*rr,Math.sin(a)*rr)}
  ctx.closePath();ctx.fillStyle=col;ctx.fill();ctx.lineWidth=r*.12;ctx.strokeStyle='#1d1440';ctx.stroke();ctx.restore();
}
const FRUIT_ART={sandia:'watermelon',manzana:'red-apple',naranja:'tangerine',fresa:'strawberry',pina:'pineapple',kiwi:'kiwi-fruit',melocoton:'peach'};
function drawFruitShape(ctx,type,x,y,r,rot=0,half=0){
  const size=r*2.35;
  ctx.save();ctx.translate(x,y);ctx.rotate(rot);
  if(half){ctx.beginPath();ctx.rect(half<0?-size/2:0,-size/2,size/2,size);ctx.clip()}
  const im=imgOf(artPath(FRUIT_ART[type]||'red-apple'));
  if(im.complete&&im.naturalWidth)ctx.drawImage(im,-size/2,-size/2,size,size);
  else{ctx.fillStyle='#ff4d6d';ctx.beginPath();ctx.arc(0,0,r,0,7);ctx.fill()}
  ctx.restore();
}
function drawBombShape(ctx,x,y,r,rot=0){
  if(!fluentImg(ctx,'bomb',x,y,r*2.5,rot)){ctx.save();ctx.translate(x,y);ctx.fillStyle='#212529';
    ctx.beginPath();ctx.arc(0,0,r,0,7);ctx.fill();ctx.restore()}
}
function drawCandyShape(ctx,x,y,r,rot=0){
  if(!fluentImg(ctx,'candy',x,y,r*2.6,rot)){ctx.save();ctx.translate(x,y);ctx.fillStyle='#ff4d6d';
    ctx.beginPath();ctx.arc(0,0,r,0,7);ctx.fill();ctx.restore()}
}
function drawFrogShape(ctx,x,y,s,state='idle',t=0){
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
  if(state==='open'){
    ctx.strokeStyle='#ff6b9d';ctx.lineWidth=13;ctx.lineCap='round';
    ctx.beginPath();ctx.moveTo(0,-6);ctx.quadraticCurveTo(6,-58,0,-96);ctx.stroke();
    ctx.fillStyle='#ff8fab';ctx.beginPath();ctx.arc(0,-100,13,0,7);ctx.fill();
  }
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
  ctx.restore();
}
function drawHeartShape(ctx,x,y,r,col='#ff4d6d'){
  ctx.save();ctx.translate(x,y);ctx.fillStyle=col;ctx.beginPath();
  ctx.moveTo(0,r*.95);
  ctx.bezierCurveTo(-r*1.5,r*.05,-r*.85,-r*1.05,0,-r*.35);
  ctx.bezierCurveTo(r*.85,-r*1.05,r*1.5,r*.05,0,r*.95);
  ctx.fill();ctx.lineWidth=r*.14;ctx.strokeStyle='rgba(29,20,64,.5)';ctx.stroke();ctx.restore();
}

function bg(ctx,w,h,c1,c2){
  const g=ctx.createLinearGradient(0,0,0,h);g.addColorStop(0,c1);g.addColorStop(1,c2);ctx.fillStyle=g;ctx.fillRect(0,0,w,h);
  const T=performance.now()/1000,d=devicePixelRatio||1;ctx.fillStyle='#fff';
  for(let i=0;i<22;i++){const x=(Math.sin(i*12.9898)*.5+.5)*w+Math.sin(T*.3+i)*14*d,y=h*1.1-((T*(.012+(i%5)*.006)*h+i*.137*h)%(h*1.2)),r=(10+(i%6)*9)*d;
    ctx.globalAlpha=.06+(i%4)*.03;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill()}
  ctx.globalAlpha=1;const v=ctx.createRadialGradient(w/2,h/2,Math.min(w,h)*.35,w/2,h/2,Math.max(w,h)*.75);
  v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(10,5,30,.45)');ctx.fillStyle=v;ctx.fillRect(0,0,w,h)}
function text(ctx,t,x,y,size,col='#fff'){ctx.font=`${size}px 'Lilita One',system-ui`;ctx.textAlign='center';ctx.lineJoin='round';
  ctx.lineWidth=Math.max(2,size*.16);ctx.strokeStyle='#1d1440';ctx.strokeText(t,x,y);ctx.fillStyle=col;ctx.fillText(t,x,y)}

// Efectos compartidos: partículas (burst) y textos flotantes (pop). draw() se llama cada fotograma.
function fxMake(){const ps=[];return{
  burst(x,y,c,n=14,v=420){const d=devicePixelRatio;for(let k=0;k<n;k++){const a=Math.random()*6.28,s=(.3+Math.random())*v*d;ps.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,r:(2+Math.random()*4)*d,c,t:0})}},
  pop(x,y,s,c='#ffd23f'){ps.push({x,y,s,c,t:0});sfx(String(s)[0]==='-'?'bad':'good')},
  clear(){ps.length=0},
  draw(ctx,dt){const d=devicePixelRatio;for(let i=ps.length-1;i>=0;i--){const p=ps[i];p.t+=dt;if(p.t>.8){ps.splice(i,1);continue}
    ctx.globalAlpha=1-p.t/.8;if(p.s!==undefined)text(ctx,p.s,p.x,p.y-p.t*80*d,28*d,p.c);else{p.vy+=700*d*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;ctx.fillStyle=p.c;ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,7);ctx.fill()}}ctx.globalAlpha=1}}}

// Para juegos por turnos: kick() redibuja ~0.85 s con partículas tras cada jugada.
function kickMake(ctx,fx,draw){let raf=0,until=0,lt=0;const tick=now=>{const dt=Math.min(.05,(now-lt)/1000);lt=now;draw();fx.draw(ctx,dt);raf=now<until?requestAnimationFrame(tick):0};
  return()=>{until=performance.now()+850;lt=performance.now();if(!raf)raf=requestAnimationFrame(tick)}}

// Corta la fruta: un solo gesto, deslizar
export function fruitSlice(app,back){
  const{cv,ctx,hud,start}=shell(app,'Corta la fruta',icon('watermelon'),back);
  const fruits=['sandia','manzana','naranja','fresa','pina','kiwi','melocoton'];
  const juiceCol={sandia:'#ff4d6d',manzana:'#e63946',naranja:'#ff9f1c',fresa:'#ff4d6d',pina:'#ffd23f',kiwi:'#80b918',melocoton:'#ffb4a2'};
  let items=[],halves=[],drops=[],pops=[],trail=[],score=0,lives=3,running=false,last=0,spawn=0,shake=0,prev=null;
  const D=()=>devicePixelRatio;
  const showHud=()=>{hud.textContent=`${score} pts · ${'✕'.repeat(3-lives)}${'○'.repeat(Math.max(0,lives))}`};
  hud.textContent='Desliza para cortar la fruta';
  function spawnItem(){const w=cv.width,h=cv.height,d=D(),bomb=Math.random()<Math.min(.26,.1+score*.004);
    items.push({x:w*(.15+Math.random()*.7),y:h+60,vx:(Math.random()-.5)*220*d,vy:-(h*.95+Math.random()*h*.25),e:bomb?'bomba':fruits[Math.floor(Math.random()*fruits.length)],bomb,rot:0})}
  function splash(x,y,c,n,v){const d=D();for(let k=0;k<n;k++)drops.push({x,y,vx:(Math.random()-.5)*v*d,vy:(Math.random()-.6)*v*d,r:(3+Math.random()*6)*d,c})}
  function draw(now){
    const w=cv.width,h=cv.height,d=D();
    ctx.save();if(shake>0){shake=Math.max(0,shake-.016);const s=16*d*shake*3;ctx.translate((Math.random()-.5)*s,(Math.random()-.5)*s)}
    bg(ctx,w,h,'#2b1055','#7597de');
    if(!running){drawFruitShape(ctx,'sandia',w/2,h*.34,58*d);text(ctx,'Desliza el dedo para cortar la fruta',w/2,h*.52,24*d)}
    else{
      const dt=Math.min(.04,(now-last)/1000);last=now;spawn-=dt;
      if(spawn<=0){spawn=Math.max(.36,.8-score*.012);spawnItem();if(score>15&&Math.random()<.3)spawnItem()}
      items=items.filter(it=>{it.vy+=h*1.15*dt;it.x+=it.vx*dt;it.y+=it.vy*dt;it.rot+=dt*2;
        if(it.bomb)drawBombShape(ctx,it.x,it.y,34*d,it.rot);else drawFruitShape(ctx,it.e,it.x,it.y,36*d,it.rot);
        if(it.y>h+80&&!it.bomb){lives--;showHud();if(lives<=0)end();return false}
        return it.y<h+90});
      halves=halves.filter(hf=>{hf.vy+=h*1.15*dt;hf.x+=hf.vx*dt;hf.y+=hf.vy*dt;hf.rot+=hf.vr*dt;drawFruitShape(ctx,hf.e,hf.x,hf.y,36*d,hf.rot,hf.side);return hf.y<h+90});
      drops=drops.filter(dr=>{dr.vy+=h*1.3*dt;dr.x+=dr.vx*dt;dr.y+=dr.vy*dt;ctx.fillStyle=dr.c;ctx.beginPath();ctx.arc(dr.x,dr.y,dr.r,0,7);ctx.fill();return dr.y<h+30});
      pops=pops.filter(p=>{p.t+=dt;if(p.t>.8)return false;ctx.globalAlpha=1-p.t/.8;text(ctx,p.s,p.x,p.y-p.t*70*d,30*d,'#ffd23f');ctx.globalAlpha=1;return true});
      trail=trail.filter(p=>now-p.t<180);
      ctx.lineCap='round';ctx.strokeStyle='#fff';ctx.shadowColor='#ffd23f';ctx.shadowBlur=14*d;
      for(let i=1;i<trail.length;i++){ctx.globalAlpha=i/trail.length;ctx.lineWidth=(2+6*i/trail.length)*d;ctx.beginPath();ctx.moveTo(trail[i-1].x,trail[i-1].y);ctx.lineTo(trail[i].x,trail[i].y);ctx.stroke()}
      ctx.shadowBlur=0;ctx.globalAlpha=1;
    }
    ctx.restore();
    if(running)requestAnimationFrame(draw);
  }
  function end(){running=false;const stars=Math.max(1,Math.floor(score/6));try{addStars(stars)}catch(e){}hud.textContent=`★ ${score} pts · +${stars} estrellas`;start.textContent='▶ Otra vez';start.style.display='block'}
  start.onclick=()=>{items=[];halves=[];drops=[];pops=[];trail=[];prev=null;shake=0;score=0;lives=3;running=true;last=performance.now();start.style.display='none';showHud();requestAnimationFrame(draw)};
  // El corte se comprueba a lo largo de todo el trazo (antes solo en el punto final: los deslizamientos rápidos atravesaban la fruta)
  function cut(ax,ay,bx,by){const d=D();let n=0;
    items=items.filter(it=>{const dx=bx-ax,dy=by-ay,l2=dx*dx+dy*dy||1,k=Math.max(0,Math.min(1,((it.x-ax)*dx+(it.y-ay)*dy)/l2));
      if(Math.hypot(it.x-(ax+k*dx),it.y-(ay+k*dy))>=58*d)return true;
      if(it.bomb){sfx('bad');haptic(60);lives--;score=Math.max(0,score-5);shake=.35;splash(it.x,it.y,'#ff4d5e',18,520);pops.push({x:it.x,y:it.y,t:0,s:'-5'});if(lives<=0)end();return false}
      score++;n++;
      halves.push({x:it.x-8*d,y:it.y,vx:-190*d,vy:it.vy*.55,rot:it.rot,vr:-3.2,e:it.e,side:-1},{x:it.x+8*d,y:it.y,vx:190*d,vy:it.vy*.55,rot:it.rot,vr:3.2,e:it.e,side:1});
      splash(it.x,it.y,juiceCol[it.e]||'#ffd23f',16,560);return false});
    if(n>0){sfx('pop');haptic(10)}
    if(n>=2){score+=n;pops.push({x:bx,y:by,t:0,s:`¡Combo x${n}!`})}
    if(running)showHud()}
  cv.onpointermove=e=>{if(!running)return;const r=cv.getBoundingClientRect(),d=D(),x=(e.clientX-r.left)*d,y=(e.clientY-r.top)*d;
    trail.push({x,y,t:performance.now()});if(prev)cut(prev.x,prev.y,x,y);prev={x,y}};
  cv.onpointerup=cv.onpointerleave=()=>{prev=null;trail=[]};
  cv.addEventListener('lp-resize',()=>{if(!running)draw(performance.now())});
  requestAnimationFrame(draw);
}

// Burbujas: tocar la burbuja con la estrella
export function bubbles(app,back){
  const{cv,ctx,hud,start}=shell(app,'Burbujas',icon('bubbles'),back);
  const fx=fxMake();let items=[],score=0,time=30,running=false,last=0,spawn=0,combo=0,flash=0;
  hud.textContent='Toca las burbujas con estrella';
  const bubble=(it,d)=>{ctx.fillStyle=it.gold?'rgba(255,210,63,.45)':'rgba(255,255,255,.35)';ctx.beginPath();ctx.arc(it.x,it.y,it.r,0,7);ctx.fill();
    ctx.strokeStyle='rgba(255,255,255,.9)';ctx.lineWidth=3*d;ctx.stroke();ctx.fillStyle='rgba(255,255,255,.7)';ctx.beginPath();ctx.arc(it.x-it.r*.35,it.y-it.r*.35,it.r*.16,0,7);ctx.fill();
    if(it.star){if(!fluentImg(ctx,'star',it.x,it.y,it.r*1.25))drawStarShape(ctx,it.x,it.y,it.r*.55,it.gold?'#fff3b0':'#ffd23f')}else drawBombShape(ctx,it.x,it.y,it.r*.52)};
  function end(){running=false;const stars=Math.max(1,Math.floor(score/5));addStars(stars);hud.textContent=`★ ${score} pts · +${stars} estrellas`;start.textContent='▶ Otra vez';start.style.display='block'}
  function draw(now){
    const w=cv.width,h=cv.height,d=devicePixelRatio,dt=Math.min(.04,(now-last)/1000);
    bg(ctx,w,h,'#00b4d8','#90e0ef');
    if(!running){bubble({x:w/2,y:h*.34,r:52*d,star:true},d);text(ctx,'Toca las burbujas con estrella',w/2,h*.52,24*d)}
    else{
      last=now;time-=dt;spawn-=dt;const lvl=Math.min(1,1-time/30);
      if(time<=0)end();
      if(spawn<=0){spawn=.6-.3*lvl;const gold=Math.random()<.07;items.push({x:w*(.1+Math.random()*.8),y:h+50,r:(26+Math.random()*22)*d,v:(120+Math.random()*120+lvl*110)*d,ph:Math.random()*6,star:gold||Math.random()<.75,gold})}
      items=items.filter(it=>{it.y-=it.v*dt;it.ph+=dt*3;it.x+=Math.sin(it.ph)*30*d*dt*10;bubble(it,d);return it.y>-70});
      fx.draw(ctx,dt);
      if(flash>0){flash-=dt;ctx.fillStyle=`rgba(255,77,94,${Math.max(0,flash)})`;ctx.fillRect(0,0,w,h)}
      if(running)hud.textContent=`${score} pts · ${Math.ceil(time)}s${combo>=3?' · combo x'+combo:''}`;
    }
    if(running)requestAnimationFrame(draw);
  }
  start.onclick=()=>{items=[];fx.clear();score=0;time=30;combo=0;flash=0;running=true;last=performance.now();start.style.display='none';requestAnimationFrame(draw)};
  requestAnimationFrame(draw);
  cv.addEventListener('lp-resize',()=>{if(!running)draw(performance.now())});
  // Una burbuja por toque; estrella dorada = 3 pts; 3 seguidas = bonus +1; la bomba resta y reinicia el combo
  cv.onpointerdown=e=>{if(!running)return;const r=cv.getBoundingClientRect(),d=devicePixelRatio,x=(e.clientX-r.left)*d,y=(e.clientY-r.top)*d;let hit=false;
    items=items.filter(it=>{if(hit||Math.hypot(it.x-x,it.y-y)>=it.r+14*d)return true;hit=true;
      if(it.star){combo++;const pts=(it.gold?3:1)+(combo>=3?1:0);score+=pts;fx.burst(it.x,it.y,it.gold?'#ffd23f':'#fff',14,420);fx.pop(it.x,it.y,'+'+pts,it.gold?'#ffd23f':'#fff')}
      else{combo=0;score=Math.max(0,score-3);flash=.5;fx.burst(it.x,it.y,'#ff4d5e',16,520);fx.pop(it.x,it.y,'-3','#ff4d5e')}
      return false});
    if(!hit)combo=0};
}

// Memoria de animales: cartas con sprites Kenney Animal Pack Remastered (CC0, ver creditos.html)
export function emojiMemory(app,back){
  const{cv,ctx,hud,start}=shell(app,'Memoria de animales',icon('brain'),back);
  const animals=KENNEY_ANIMALS.map(a=>{const img=new Image();img.src=a.src;return{...a,img}});
  let cards=[],open=[],matched=0,moves=0,running=false,lock=false;
  hud.textContent='Encuentra las parejas de animales';
  const fx=fxMake();let lt=0;function loop(now){const dt=Math.min(.05,(now-lt)/1000);lt=now;draw();fx.draw(ctx,dt);if(running)requestAnimationFrame(loop)}
  function deal(){cards=[...animals,...animals].sort(()=>Math.random()-.5).map(a=>({a,up:false,done:false}));open=[];matched=0;moves=0}
  function drawAnimal(a,x,y,s){if(a.img.complete&&a.img.naturalWidth){const k=Math.min(s/a.img.naturalWidth,s/a.img.naturalHeight),w=a.img.naturalWidth*k,h=a.img.naturalHeight*k;ctx.drawImage(a.img,x-w/2,y-h/2,w,h)}else drawStarShape(ctx,x,y,s*.32)}
  function draw(){
    const w=cv.width,h=cv.height,d=devicePixelRatio;bg(ctx,w,h,'#3a0ca3','#7209b7');
    const cols=4,rows=3,gap=14*d,cw=Math.min((w-gap*5)/cols,(h-gap*4)/rows*.82),ch=cw*1.18;
    const x0=(w-(cw*cols+gap*(cols-1)))/2,y0=(h-(ch*rows+gap*(rows-1)))/2+20*d;
    cards.forEach((c,i)=>{const x=x0+(i%cols)*(cw+gap),y=y0+Math.floor(i/cols)*(ch+gap);c.x=x;c.y=y;c.w=cw;c.h=ch;
      ctx.fillStyle=c.done?'#4ee06b':c.up?'#fff':'#ffd23f';ctx.beginPath();ctx.roundRect(x,y,cw,ch,18*d);ctx.fill();
      ctx.lineWidth=4*d;ctx.strokeStyle='#1d1440';ctx.stroke();
      if(c.up||c.done)drawAnimal(c.a,x+cw/2,y+ch/2,cw*.86);else drawStarShape(ctx,x+cw/2,y+ch/2,cw*.26)});
    if(!running){drawAnimal(animals[0],w/2,h*.32,120*d);text(ctx,'Encuentra las 6 parejas de animales',w/2,h*.55,24*d)}
  }
  animals.forEach(a=>{a.img.onload=()=>draw()});
  start.onclick=()=>{deal();fx.clear();running=true;start.style.display='none';hud.textContent='0 movimientos';lt=performance.now();requestAnimationFrame(loop)};
  deal();draw();
  cv.addEventListener('lp-resize',()=>{if(!running)draw()});
  cv.onpointerdown=e=>{if(!running||lock)return;const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)*devicePixelRatio,y=(e.clientY-r.top)*devicePixelRatio;
    const c=cards.find(c=>!c.up&&!c.done&&x>c.x&&x<c.x+c.w&&y>c.y&&y<c.y+c.h);if(!c)return;
    c.up=true;open.push(c);draw();
    if(open.length===2){moves++;hud.textContent=moves+' movimientos';
      if(open[0].a.id===open[1].a.id){open.forEach(o=>{o.done=true;fx.burst(o.x+o.w/2,o.y+o.h/2,'#ffd23f',14,420)});fx.pop(cv.width/2,cv.height*.12,'¡Pareja de '+open[0].a.label+'!','#4ee06b');matched++;open=[];draw();
        if(matched===animals.length){running=false;const stars=moves<=10?5:moves<=14?4:3;addStars(stars);hud.textContent=`★ ${moves} movimientos · +${stars} estrellas`;start.textContent='▶ Otra vez';start.style.display='block'}}
      else{lock=true;open.forEach(o=>fx.burst(o.x+o.w/2,o.y+o.h/2,'#ff4d5e',6,220));setTimeout(()=>{open.forEach(o=>o.up=false);open=[];lock=false;draw()},750)}}};
}

// Simón dice sencillo
export function simon(app,back){
  const{cv,ctx,hud,start}=shell(app,'Simón dice',icon('music'),back);
  const cols=['#ff4d5e','#2f9bff','#4ee06b','#ffd23f'];let seq=[],step=0,running=false,showing=false,lit=-1;
  hud.textContent='Repite la secuencia';
  function draw(){
    const w=cv.width,h=cv.height,d=devicePixelRatio;bg(ctx,w,h,'#1d1440','#3a0ca3');
    const s=Math.min(w,h)*.30,gap=16*d,x0=w/2-s-gap/2,y0=h/2-s-gap/2+16*d;
    cols.forEach((c,i)=>{const x=x0+(i%2)*(s+gap),y=y0+Math.floor(i/2)*(s+gap);
      ctx.fillStyle=c;ctx.globalAlpha=lit===i?1:.55;ctx.beginPath();ctx.roundRect(x,y,s,s,26*d);ctx.fill();ctx.globalAlpha=1;
      ctx.lineWidth=lit===i?7*d:4*d;ctx.strokeStyle='#fff';ctx.stroke();
      ctx.fillStyle='rgba(255,255,255,.92)';ctx.beginPath();ctx.arc(x+s/2,y+s/2,s*.30,0,7);ctx.fill();
      fluentImg(ctx,['star','heart','music','balloon'][i],x+s/2,y+s/2,s*.46)});
    if(!running){drawStarShape(ctx,w/2,h*.30,44*d);text(ctx,'Mira y repite los colores',w/2,h*.48,24*d)}
  }
  const fx=fxMake();let lt=0;function loop(now){const dt=Math.min(.05,(now-lt)/1000);lt=now;draw();fx.draw(ctx,dt);if(running)requestAnimationFrame(loop)}
  function beep(i){try{const a=new(window.AudioContext||window.webkitAudioContext)(),o=a.createOscillator(),g=a.createGain();o.frequency.value=[392,494,587,784][i];o.connect(g);g.connect(a.destination);g.gain.value=.12;o.start();o.stop(a.currentTime+.22)}catch(e){}}
  function show(){showing=true;let i=0;hud.textContent='Mira…';
    const iv=setInterval(()=>{if(i>=seq.length){clearInterval(iv);lit=-1;showing=false;step=0;hud.textContent='Tu turno · nivel '+seq.length;draw();return}
      lit=seq[i];beep(lit);draw();setTimeout(()=>{lit=-1;draw()},Math.max(180,330-seq.length*12));i++},Math.max(300,560-seq.length*22))}
  start.onclick=()=>{seq=[Math.floor(Math.random()*4)];fx.clear();running=true;start.style.display='none';lt=performance.now();requestAnimationFrame(loop);setTimeout(show,450)};
  draw();
  cv.onpointerdown=e=>{if(!running||showing)return;const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)*devicePixelRatio,y=(e.clientY-r.top)*devicePixelRatio;
    const w=cv.width,h=cv.height,d=devicePixelRatio,s=Math.min(w,h)*.30,gap=16*d,x0=w/2-s-gap/2,y0=h/2-s-gap/2+16*d;
    let idx=-1;cols.forEach((c,i)=>{const cx=x0+(i%2)*(s+gap),cy=y0+Math.floor(i/2)*(s+gap);if(x>cx&&x<cx+s&&y>cy&&y<cy+s)idx=i});
    if(idx<0)return;fx.burst(x0+(idx%2)*(s+gap)+s/2,y0+Math.floor(idx/2)*(s+gap)+s/2,cols[idx],12,380);lit=idx;beep(idx);draw();setTimeout(()=>{lit=-1;draw()},220);
    if(idx===seq[step]){step++;if(step===seq.length){seq.push(Math.floor(Math.random()*4));fx.pop(w/2,h*.12,'¡Nivel '+seq.length+'!');hud.textContent='Nivel '+seq.length;setTimeout(show,700)}}
    else{fx.burst(w/2,h/2,'#ff4d5e',30,600);running=false;const stars=Math.max(1,seq.length-1);addStars(stars);hud.textContent=`★ Nivel ${seq.length} · +${stars} estrellas`;start.textContent='▶ Otra vez';start.style.display='block'}};
}

// Alimenta a la rana: corta la cuerda (estilo Cut the Rope)
export function cutRope(app,back){
  const{cv,ctx,hud,start}=shell(app,'Alimenta a la rana',icon('candy'),back);
  let candy,ropes,stars,level=1,running=false,trail=[],won=false,eatT=0,hearts=[];const fx=fxMake();let frogX=0;
  hud.textContent='Corta la cuerda y dale el caramelo a la rana';
  function setup(){
    const w=cv.width,h=cv.height;
    candy={x:w*.5,y:h*.30,vx:0,vy:0,r:34*devicePixelRatio};
    ropes=[{ax:w*.28,ay:h*.12,cut:false},{ax:w*.72,ay:h*.12,cut:false}];
    if(level>=3)ropes.push({ax:w*.5,ay:h*.08,cut:false});
    stars=[{x:w*.5,y:h*.52,got:false},{x:w*.36,y:h*.66,got:false},{x:w*.64,y:h*.66,got:false}];
    // Desde el nivel 2 la rana cambia de sitio y las estrellas marcan el camino
    frogX=w*(.5+(level>1?Math.sin(level*2.3)*.28:0));
    stars=[{x:w*.5,y:h*.5,got:false},{x:(w*.5+frogX)/2,y:h*.66,got:false},{x:frogX,y:h*.74,got:false}];
    won=false;
  }
  function draw(){
    const w=cv.width,h=cv.height,d=devicePixelRatio;
    bg(ctx,w,h,'#fefae0','#faedcd');
    // Rana que abre la boca cuando el caramelo se acerca
    const nearFrog=running&&Math.hypot(frogX-candy.x,h*.88-candy.y)<h*.34;
    const frogState=eatT>0?'eat':(nearFrog?'open':'idle');
    drawFrogShape(ctx,frogX,h*.90,d*(nearFrog&&eatT<=0?1.12:1),frogState,performance.now()/1000);
    hearts=hearts.filter(ht=>{ht.y-=1.6*d;ht.life-=0.016;drawHeartShape(ctx,ht.x,ht.y,15*d,'#37b24d');return ht.life>0});
    stars.forEach(s=>{if(!s.got)drawStarShape(ctx,s.x,s.y,22*d)});
    ropes.forEach(r=>{if(r.cut)return;ctx.strokeStyle='#8a5a2b';ctx.lineWidth=4*d;ctx.beginPath();ctx.moveTo(r.ax,r.ay);ctx.lineTo(candy.x,candy.y);ctx.stroke();
      ctx.fillStyle='#6c757d';ctx.beginPath();ctx.arc(r.ax,r.ay,10*d,0,7);ctx.fill()});
    if(eatT<=0||eatT>.55)drawCandyShape(ctx,candy.x,candy.y,candy.r*(eatT>0?.55:1),Math.sin(performance.now()/600)*.25);
    ctx.strokeStyle='#ff4d5e';ctx.lineWidth=4*d;ctx.lineCap='round';ctx.beginPath();
    trail.forEach((p,i)=>i?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y));ctx.stroke();
    if(!running){drawFrogShape(ctx,w/2,h*.36,d,'open',performance.now()/1000);drawCandyShape(ctx,w/2,h*.36-118*d,30*d);text(ctx,'Desliza para cortar la cuerda',w/2,h*.48,24*d,'#1d1440')}
  }
  let last=0;
  function loop(now){
    if(!running)return;
    const dt=Math.min(.04,(now-last)/1000);last=now;
    const w=cv.width,h=cv.height,d=devicePixelRatio;
    const attached=ropes.filter(r=>!r.cut);
    if(attached.length){
      // Péndulo simple hacia el centro de anclajes
      const cx=attached.reduce((a,r)=>a+r.ax,0)/attached.length;
      candy.vx+=(cx-candy.x)*2.2*dt;candy.vx*=.995;candy.x+=candy.vx*dt*8;
      candy.y+=Math.sin(now/500)*.3*d;
    }else{
      candy.vy+=h*1.6*dt;candy.x+=candy.vx*dt*8;candy.y+=candy.vy*dt;
    }
    stars.forEach(s=>{if(!s.got&&Math.hypot(s.x-candy.x,s.y-candy.y)<52*d){s.got=true;fx.burst(s.x,s.y,'#ffd23f',10,360);fx.pop(s.x,s.y,'+1');hud.textContent='¡Estrella! Nivel '+level}});
    if(eatT>0)eatT-=dt;
    if(!won&&Math.hypot(frogX-candy.x,h*.88-candy.y)<84*d){
      won=true;eatT=1.1;candy.x=frogX;candy.y=h*.86;fx.burst(frogX,h*.82,'#37b24d',18,420);
      for(let k=0;k<8;k++)hearts.push({x:frogX+(Math.random()-.5)*160*d,y:h*.82,life:1+Math.random()});
      const got=stars.filter(s=>s.got).length;const pts=got+2;addStars(pts);
      hud.textContent=`¡Ñam! Nivel ${level} · ${got} estrellas · +${pts}`;
      level++;setTimeout(()=>{setup();hud.textContent='Nivel '+level+' · corta la cuerda'},1400);
    }
    if(candy.y>h+70&&!won){hud.textContent='Se cayó. Otra vez…';setTimeout(setup,900);candy.y=-9999}
    draw();fx.draw(ctx,dt);requestAnimationFrame(loop);
  }
  start.onclick=()=>{level=1;setup();running=true;last=performance.now();start.style.display='none';hud.textContent='Nivel 1 · corta la cuerda';requestAnimationFrame(loop)};
  setup();draw();
  cv.onpointermove=e=>{if(!running)return;const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)*devicePixelRatio,y=(e.clientY-r.top)*devicePixelRatio;
    const prev=trail[trail.length-1];trail.push({x,y});if(trail.length>12)trail.shift();
    if(prev)ropes.forEach(rp=>{if(rp.cut)return;
      // Distancia del segmento de corte a la cuerda: muestreo simple
      for(let t=0;t<=1;t+=.1){const lx=rp.ax+(candy.x-rp.ax)*t,ly=rp.ay+(candy.y-rp.ay)*t;
        if(Math.hypot(lx-x,ly-y)<26*devicePixelRatio){rp.cut=true;break}}})};
  cv.onpointerup=cv.onpointerleave=()=>trail=[];
}

// Ordena las bolas (estilo Ball Sort)
export function ballSort(app,back){
  const{cv,ctx,hud,start}=shell(app,'Ordena las bolas',icon('tube'),back);
  const cols=['#ff4d5e','#2f9bff','#4ee06b','#ffd23f'];
  let tubes=[],sel=-1,moves=0,running=false;const hist=[],fx=fxMake(),kick=kickMake(ctx,fx,draw);
  hud.textContent='Cada tubo, un solo color';
  function deal(){
    let balls=[];cols.forEach((c,i)=>{for(let k=0;k<4;k++)balls.push(i)});
    balls.sort(()=>Math.random()-.5);
    tubes=[];for(let t=0;t<4;t++)tubes.push(balls.slice(t*4,t*4+4));
    tubes.push([]);tubes.push([]);sel=-1;moves=0;hist.length=0;fx.clear();
  }
  function geom(){const w=cv.width,h=cv.height,d=devicePixelRatio,tw=Math.min(w/7.2,86*d),th=tw*3.1,gap=tw*.32;
    return{tw,th,gap,x0:(w-(tw*6+gap*5))/2,y0:h*.30}}
  function draw(){
    const w=cv.width,h=cv.height,d=devicePixelRatio;bg(ctx,w,h,'#14213d','#3a0ca3');
    const{tw,th,gap,x0,y0}=geom();
    tubes.forEach((tube,i)=>{const x=x0+i*(tw+gap);
      ctx.strokeStyle=sel===i?'#ffd23f':'rgba(255,255,255,.85)';ctx.lineWidth=sel===i?6*d:4*d;
      ctx.beginPath();ctx.roundRect(x,y0,tw,th,16*d);ctx.stroke();
      tube.forEach((b,j)=>{const cy=y0+th-(j+.62)*(tw*.92);
        ctx.fillStyle=cols[b];ctx.beginPath();ctx.arc(x+tw/2,cy,tw*.36,0,7);ctx.fill();
        ctx.lineWidth=3*d;ctx.strokeStyle='#1d1440';ctx.stroke();
        ctx.fillStyle='rgba(255,255,255,.55)';ctx.beginPath();ctx.arc(x+tw/2-tw*.13,cy-tw*.13,tw*.10,0,7);ctx.fill()});
      if(sel===i&&tube.length){const b=tube[tube.length-1];
        ctx.fillStyle=cols[b];ctx.beginPath();ctx.arc(x+tw/2,y0-34*d,tw*.36,0,7);ctx.fill();ctx.strokeStyle='#ffd23f';ctx.stroke()}
    });
    if(!running){drawStarShape(ctx,w/2,h*.32,44*d);text(ctx,'Toca un tubo y luego otro',w/2,h*.50,24*d)}
  }
  function wonGame(){return tubes.slice(0,4).every(t=>t.length===4&&t.every(b=>b===t[0]))}
  start.onclick=()=>{deal();running=true;start.style.display='none';hud.textContent='0 movimientos';draw()};
  deal();draw();
  const ub=document.createElement('button');ub.textContent='↶ Deshacer';ub.style.cssText="position:absolute;left:18px;bottom:18px;z-index:6;padding:.7rem 1rem;border-radius:1.2rem;background:#ffd23f;border:3px solid #fff;font-family:'Lilita One',system-ui;color:#1d1440";
  cv.parentElement.appendChild(ub);ub.onclick=()=>{const m=hist.pop();if(!m||!running)return;for(let k=0;k<m.n;k++)tubes[m.f].push(tubes[m.t].pop());sel=-1;kick()};
  cv.onpointerdown=e=>{if(!running)return;const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)*devicePixelRatio;
    const{tw,gap,x0}=geom();let idx=-1;
    tubes.forEach((t,i)=>{const tx=x0+i*(tw+gap);if(x>tx-gap/2&&x<tx+tw+gap/2)idx=i});
    if(idx<0)return;
    if(sel<0){if(tubes[idx].length){sel=idx;draw()}return}
    if(sel===idx){sel=-1;draw();return}
    const from=tubes[sel],to=tubes[idx],ball=from[from.length-1];
    if(to.length<4&&(!to.length||to[to.length-1]===ball)){
      // Mover todas las iguales de arriba que quepan
      let n=0;while(from.length&&from[from.length-1]===ball&&to.length<4){to.push(from.pop());n++}
      moves++;hud.textContent=moves+' movimientos';hist.push({f:sel,t:idx,n});sel=-1;
      if(to.length===4&&to.every(b=>b===to[0])){const g=geom(),cx=g.x0+idx*(g.tw+g.gap)+g.tw/2;fx.burst(cx,g.y0+g.th/2,cols[to[0]],16,420);fx.pop(cx,g.y0,'¡Tubo!','#4ee06b')}
      kick();
      if(wonGame()){running=false;const stars=moves<=14?6:moves<=20?5:4;addStars(stars);
        hud.textContent=`★ ¡Ordenado en ${moves}! +${stars} estrellas`;start.textContent='▶ Otra vez';start.style.display='block'}
    }else{sel=idx;draw()}
  };
}

// 2048 sencillo
export function game2048(app,back){
  const{cv,ctx,hud,start}=shell(app,'2048',icon('numbers'),back);
  let grid=[],score=0,running=false,won=false;const fx=fxMake(),kick=kickMake(ctx,fx,draw);
  hud.textContent='Desliza y suma iguales';
  const palette={2:'#eee4da',4:'#ede0c8',8:'#f2b179',16:'#f59563',32:'#f67c5f',64:'#f65e3b',128:'#edcf72',256:'#edcc61',512:'#edc850',1024:'#edc53f',2048:'#edc22e'};
  function add(){const empty=[];grid.forEach((v,i)=>{if(!v)empty.push(i)});if(empty.length)grid[empty[Math.floor(Math.random()*empty.length)]]=Math.random()<.9?2:4}
  function draw(){
    const w=cv.width,h=cv.height,d=devicePixelRatio;bg(ctx,w,h,'#faf8ef','#eee4da');
    const s=Math.min(w,h)*.78,cell=s/4,gap=10*d,x0=(w-s)/2,y0=(h-s)/2+18*d;
    ctx.fillStyle='#bbada0';ctx.beginPath();ctx.roundRect(x0-gap,y0-gap,s+gap*2,s+gap*2,18*d);ctx.fill();
    grid.forEach((v,i)=>{const x=x0+(i%4)*cell,y=y0+Math.floor(i/4)*cell;
      ctx.fillStyle=v?palette[v]||'#3c3a32':'rgba(238,228,218,.35)';
      ctx.beginPath();ctx.roundRect(x+gap/2,y+gap/2,cell-gap,cell-gap,12*d);ctx.fill();
      if(v)text(ctx,String(v),x+cell/2,y+cell*.62,cell*(v<100?.42:v<1000?.34:.27),v<=4?'#776e65':'#fff')});
    if(!running){drawStarShape(ctx,w/2,h*.30,44*d);text(ctx,'Desliza para sumar hasta 2048',w/2,h*.48,24*d,'#776e65')}
  }
  function slide(row){let a=row.filter(Boolean);for(let i=0;i<3;i++)if(a[i]&&a[i]===a[i+1]){a[i]*=2;score+=a[i];a.splice(i+1,1)}while(a.length<4)a.push(0);return a}
  // Fin de partida solo si no quedan huecos NI fusiones posibles (antes terminaba al llenarse el tablero)
  function canMove(){if(grid.includes(0))return true;for(let i=0;i<16;i++){if(i%4<3&&grid[i]===grid[i+1])return true;if(i<12&&grid[i]===grid[i+4])return true}return false}
  function move(dir){
    const before=grid.join(','),s0=score;
    for(let i=0;i<4;i++){
      let idx=dir==='left'?[0,1,2,3].map(c=>i*4+c):dir==='right'?[3,2,1,0].map(c=>i*4+c):dir==='up'?[0,1,2,3].map(r=>r*4+i):[3,2,1,0].map(r=>r*4+i);
      const out=slide(idx.map(j=>grid[j]));idx.forEach((j,k)=>grid[j]=out[k]);
    }
    if(grid.join(',')!==before){add();hud.textContent=score+' pts';if(score>s0){fx.pop(cv.width/2,cv.height*.1,'+'+(score-s0),'#f67c5f');fx.burst(cv.width/2,cv.height/2,'#f2b179',10,380)}kick();
      if(grid.includes(2048)&&!won){won=true;fx.burst(cv.width/2,cv.height/2,'#edc22e',30,700);hud.textContent='¡2048! '+score+' pts';addStars(8)}
      else if(!canMove()){running=false;const stars=Math.max(1,Math.floor(score/300));addStars(stars);
        hud.textContent=`★ ${score} pts · +${stars} estrellas`;start.textContent='▶ Otra vez';start.style.display='block'}}
  }
  start.onclick=()=>{won=false;fx.clear();grid=Array(16).fill(0);score=0;add();add();running=true;start.style.display='none';hud.textContent='0 pts';draw()};
  grid=Array(16).fill(0);draw();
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
function drawKeeperShape(ctx,x,y,s,dive=0){
  // dive: -1 izquierda, 0 centro, 1 derecha; personaje bolita con guantes
  ctx.save();ctx.translate(x,y);ctx.rotate(dive*.85);ctx.scale(s,s);
  ctx.fillStyle='#1d1440';
  [-1,1].forEach(sd=>{ctx.beginPath();ctx.ellipse(sd*20,58,15,9,sd*.3,0,7);ctx.fill()}); // botas
  ctx.fillStyle='#212529';ctx.fillRect(-24,26,48,30); // pantalón
  const g=ctx.createLinearGradient(0,-40,0,34);g.addColorStop(0,'#ffd23f');g.addColorStop(1,'#ff9f1c');
  ctx.fillStyle=g;ctx.beginPath();ctx.roundRect(-34,-38,68,72,22);ctx.fill();
  ctx.lineWidth=4;ctx.strokeStyle='rgba(29,20,64,.6)';ctx.stroke();
  // Brazos con guantes
  [-1,1].forEach(sd=>{
    const gx=sd*(dive===sd?78:58),gy=dive===sd?-52:-18;
    ctx.strokeStyle='#ff9f1c';ctx.lineWidth=17;ctx.lineCap='round';
    ctx.beginPath();ctx.moveTo(sd*30,-24);ctx.lineTo(gx,gy);ctx.stroke();
    ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(gx,gy,17,0,7);ctx.fill();
    ctx.lineWidth=3.5;ctx.strokeStyle='rgba(29,20,64,.6)';ctx.stroke();
    ctx.strokeStyle='#ff4d5e';ctx.lineWidth=4;ctx.beginPath();ctx.arc(gx,gy,11,0,7);ctx.stroke();
  });
  // Cabeza
  ctx.fillStyle='#ffcf9f';ctx.beginPath();ctx.arc(0,-66,30,0,7);ctx.fill();
  ctx.lineWidth=4;ctx.strokeStyle='rgba(29,20,64,.6)';ctx.stroke();
  ctx.fillStyle='#5a3a1a';ctx.beginPath();ctx.arc(0,-80,30,Math.PI,0);ctx.fill();
  ctx.fillStyle='#fff';[-11,11].forEach(ex=>{ctx.beginPath();ctx.arc(ex,-68,8,0,7);ctx.fill()});
  ctx.fillStyle='#1d1440';[-11,11].forEach(ex=>{ctx.beginPath();ctx.arc(ex+(dive*3),-68,4,0,7);ctx.fill()});
  ctx.fillStyle='rgba(255,143,171,.8)';[-20,20].forEach(cx=>{ctx.beginPath();ctx.arc(cx,-54,6,0,7);ctx.fill()});
  ctx.strokeStyle='#1d1440';ctx.lineWidth=3.5;ctx.lineCap='round';
  ctx.beginPath();ctx.arc(0,-58,10,.15*Math.PI,.85*Math.PI);ctx.stroke();
  ctx.restore();
}
function drawMotoShape(ctx,x,y,s,ang=0,col='#ff4d5e'){
  ctx.save();ctx.translate(x,y);ctx.rotate(ang);ctx.scale(s,s);
  // Ruedas
  [-46,46].forEach(wx=>{
    ctx.fillStyle='#212529';ctx.beginPath();ctx.arc(wx,26,21,0,7);ctx.fill();
    ctx.fillStyle='#adb5bd';ctx.beginPath();ctx.arc(wx,26,10,0,7);ctx.fill();
    ctx.strokeStyle='#495057';ctx.lineWidth=3;
    for(let i=0;i<3;i++){const a=i*Math.PI/3+performance.now()/160;
      ctx.beginPath();ctx.moveTo(wx-Math.cos(a)*17,26-Math.sin(a)*17);ctx.lineTo(wx+Math.cos(a)*17,26+Math.sin(a)*17);ctx.stroke()}
  });
  // Chasis
  ctx.strokeStyle=col;ctx.lineWidth=11;ctx.lineCap='round';
  ctx.beginPath();ctx.moveTo(-46,26);ctx.lineTo(-8,-8);ctx.lineTo(34,-14);ctx.lineTo(46,26);ctx.stroke();
  ctx.fillStyle=col;ctx.beginPath();ctx.ellipse(2,-16,34,13,-.12,0,7);ctx.fill();
  ctx.lineWidth=3.5;ctx.strokeStyle='rgba(29,20,64,.6)';ctx.stroke();
  ctx.fillStyle='#1d1440';ctx.beginPath();ctx.roundRect(-34,-30,42,11,6);ctx.fill(); // asiento
  ctx.strokeStyle='#495057';ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(38,-34);ctx.lineTo(46,26);ctx.stroke();
  ctx.beginPath();ctx.moveTo(38,-34);ctx.lineTo(26,-42);ctx.stroke();
  // Piloto bolita con casco
  ctx.strokeStyle='#2f9bff';ctx.lineWidth=13;
  ctx.beginPath();ctx.moveTo(-12,-34);ctx.lineTo(6,-58);ctx.stroke(); // torso
  ctx.beginPath();ctx.moveTo(6,-58);ctx.lineTo(30,-40);ctx.stroke(); // brazo
  ctx.beginPath();ctx.moveTo(-12,-34);ctx.lineTo(8,-12);ctx.stroke(); // pierna
  ctx.fillStyle='#ffd23f';ctx.beginPath();ctx.arc(12,-76,21,0,7);ctx.fill();
  ctx.lineWidth=3.5;ctx.strokeStyle='rgba(29,20,64,.6)';ctx.stroke();
  ctx.fillStyle='#1d1440';ctx.beginPath();ctx.roundRect(14,-84,20,11,6);ctx.fill(); // visera
  ctx.fillStyle='#ff4d5e';ctx.beginPath();ctx.arc(12,-76,21,Math.PI*1.05,Math.PI*1.75);ctx.lineTo(12,-76);ctx.fill();
  ctx.restore();
}
function drawCarSideShape(ctx,x,y,s,col='#ff4d5e'){
  ctx.save();ctx.translate(x,y);ctx.scale(s,s);
  ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.ellipse(0,34,86,12,0,0,7);ctx.fill();
  const g=ctx.createLinearGradient(0,-46,0,30);g.addColorStop(0,col);g.addColorStop(1,'#1d1440');
  ctx.fillStyle=g;ctx.beginPath();
  ctx.moveTo(-84,22);ctx.quadraticCurveTo(-88,-6,-58,-12);ctx.quadraticCurveTo(-38,-44,2,-46);
  ctx.quadraticCurveTo(44,-46,62,-14);ctx.quadraticCurveTo(90,-8,86,22);ctx.closePath();ctx.fill();
  ctx.lineWidth=4;ctx.strokeStyle='rgba(29,20,64,.65)';ctx.stroke();
  ctx.fillStyle='rgba(144,224,239,.95)';
  ctx.beginPath();ctx.roundRect(-34,-40,34,24,8);ctx.fill();
  ctx.beginPath();ctx.roundRect(6,-40,34,24,8);ctx.fill();
  ctx.fillStyle='#ffd23f';ctx.beginPath();ctx.ellipse(80,2,9,7,0,0,7);ctx.fill();
  ctx.fillStyle='#ff4d5e';ctx.beginPath();ctx.ellipse(-80,2,8,7,0,0,7);ctx.fill();
  ctx.fillStyle='#fff';ctx.beginPath();ctx.roundRect(-16,8,32,13,4);ctx.fill();
  text(ctx,'HERO',0,18,10,'#1d1440');
  [-52,52].forEach(wx=>{
    ctx.fillStyle='#212529';ctx.beginPath();ctx.arc(wx,28,19,0,7);ctx.fill();
    ctx.fillStyle='#e9ecef';ctx.beginPath();ctx.arc(wx,28,10,0,7);ctx.fill();
    ctx.strokeStyle='#495057';ctx.lineWidth=3;
    for(let i=0;i<3;i++){const a=i*Math.PI/3+performance.now()/120;
      ctx.beginPath();ctx.moveTo(wx-Math.cos(a)*15,28-Math.sin(a)*15);ctx.lineTo(wx+Math.cos(a)*15,28+Math.sin(a)*15);ctx.stroke()}
  });
  ctx.restore();
}

// Penaltis: desliza para disparar (estilo Penalty Shooters)
export function penalties(app,back){
  const{cv,ctx,hud,start}=shell(app,'Penaltis',icon('soccer'),back);
  let shk=0,down=false,shots=0,goals=0,running=false,ball=null,keeper={dive:0,x:0},msg='',path=[],res=[];const fx=fxMake();
  hud.textContent='Desliza y levanta el dedo donde quieras chutar';
  function reset(){ball=null;keeper.dive=0;keeper.x=0;msg=''} // el portero vuelve al centro (antes se quedaba donde se tiró)
  function draw(){
    const w=cv.width,h=cv.height,d=devicePixelRatio;
    ctx.save();if(shk>0){shk=Math.max(0,shk-.016);const s=14*d*shk*3;ctx.translate((Math.random()-.5)*s,(Math.random()-.5)*s)}
    bg(ctx,w,h,'#74c69d','#2d6a4f');
    // Franjas de césped
    ctx.fillStyle='rgba(255,255,255,.07)';
    for(let i=0;i<6;i+=2)ctx.fillRect(0,h*i/6,w,h/6);
    // Grada
    ctx.fillStyle='#1d1440';ctx.fillRect(0,0,w,h*.14);
    for(let i=0;i<90;i++){ctx.fillStyle=['#ffd23f','#ff8fc7','#90e0ef','#fff'][i%4];
      ctx.beginPath();ctx.arc((i*97)%w,14*d+((i*53)%(h*.11)),4*d,0,7);ctx.fill()}
    // Portería
    const gx=w*.14,gy=h*.16,gw=w*.72,gh=h*.46;
    ctx.fillStyle='rgba(255,255,255,.16)';ctx.fillRect(gx,gy,gw,gh);
    ctx.strokeStyle='rgba(255,255,255,.45)';ctx.lineWidth=1.6*d;
    for(let x=gx;x<=gx+gw;x+=34*d){ctx.beginPath();ctx.moveTo(x,gy);ctx.lineTo(x,gy+gh);ctx.stroke()}
    for(let y=gy;y<=gy+gh;y+=30*d){ctx.beginPath();ctx.moveTo(gx,y);ctx.lineTo(gx+gw,y);ctx.stroke()}
    ctx.strokeStyle='#fff';ctx.lineWidth=9*d;ctx.lineCap='round';
    ctx.beginPath();ctx.moveTo(gx,gy+gh);ctx.lineTo(gx,gy);ctx.lineTo(gx+gw,gy);ctx.lineTo(gx+gw,gy+gh);ctx.stroke();
    // Área y punto de penalti
    ctx.strokeStyle='rgba(255,255,255,.8)';ctx.lineWidth=4*d;
    ctx.strokeRect(w*.28,gy+gh,w*.44,h*.16);
    ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(w/2,h*.86,6*d,0,7);ctx.fill();
    // Portero
    const kx=w/2+keeper.x,ky=gy+gh-58*d;
    // Portero Kenney Toon Characters; si el sprite no cargó, el dibujo propio de reserva
    if(!drawImg(ctx,KENNEY_GAMES.keeper,kx,ky-38*d,168*d,224*d,keeper.dive*.72))drawKeeperShape(ctx,kx,ky,d,keeper.dive);
    // Balón
    if(ball)drawBallShape(ctx,ball.x,ball.y,ball.r,ball.rot);
    else drawBallShape(ctx,w/2,h*.86,30*d);
    ctx.strokeStyle='#ffd23f';ctx.lineWidth=5*d;ctx.lineCap='round';ctx.beginPath();
    path.slice(-24).forEach((p,i)=>i?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y));ctx.stroke();
    for(let i=0;i<5;i++){ctx.fillStyle=i<res.length?(res[i]?'#4ee06b':'#ff4d5e'):'rgba(255,255,255,.35)';ctx.beginPath();ctx.arc(w-(5-i)*26*d,h*.07,9*d,0,7);ctx.fill();ctx.lineWidth=2*d;ctx.strokeStyle='#1d1440';ctx.stroke()}
    if(msg)text(ctx,msg,w/2,h*.72,52*d,'#ffd23f');
    if(down&&path.length>1&&!ball&&running){const R=buildShot(path,w/2,h*.86,gy+gh,gy-70*d,w); // guía: ruta del balón (con su curva) y punto de destino
      ctx.setLineDash([12*d,10*d]);ctx.strokeStyle='rgba(255,255,255,.9)';ctx.lineWidth=4*d;ctx.beginPath();R.r.forEach((p,i)=>i?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y));ctx.stroke();ctx.setLineDash([]);
      ctx.strokeStyle='#ffd23f';ctx.lineWidth=5*d;ctx.beginPath();ctx.arc(R.T.x,R.T.y,16*d,0,7);ctx.moveTo(R.T.x-24*d,R.T.y);ctx.lineTo(R.T.x+24*d,R.T.y);ctx.moveTo(R.T.x,R.T.y-24*d);ctx.lineTo(R.T.x,R.T.y+24*d);ctx.stroke()}
    if(!running){drawBallShape(ctx,w/2,h*.32,52*d);text(ctx,'Desliza hacia la portería',w/2,h*.48,24*d)}
    ctx.restore();
  }
  let last=0;
  function loop(now){
    if(!running)return;
    const dt=Math.min(.04,(now-last)/1000);last=now;
    const w=cv.width,h=cv.height,d=devicePixelRatio;
    if(!ball)keeper.x=Math.sin(now/650)*w*.07; // el portero se mueve mientras espera
    if(ball&&!ball.done){
      const gx=w*.14,gy=h*.16,gw=w*.72,gh=h*.46;
      ball.s=Math.min(ball.R.len,ball.s+ball.sp*dt);ball.t+=dt;const P=routePos(ball.R,ball.s);ball.x=P.x;ball.y=P.y;ball.r=Math.max(15*d,ball.r-26*d*dt);ball.rot+=dt*7;
      if(ball.t>.18){const vmax=w*.62,step=Math.max(-vmax*dt,Math.min(vmax*dt,ball.kt-keeper.x));keeper.x=Math.max(-gw*.44,Math.min(gw*.44,keeper.x+step))} // reacciona con retraso y a velocidad limitada
      if(ball.s>=ball.R.len||ball.t>3.5){
        ball.done=true;shots++;
        const kind=classify(ball.x,ball.y,gx,gy,gw,gh,d),saved=kind==='gol'&&keeperSaves(ball.x,ball.y,w/2+keeper.x,gy+gh,d,keeper.dive!==0);
        if(kind==='gol'&&!saved){goals++;shk=.4;msg='¡GOOOL!';['#ffd23f','#ff8fc7','#90e0ef','#4ee06b'].forEach(c=>fx.burst(ball.x,ball.y,c,14,640))}
        else if(saved){msg='¡Parada del portero!';fx.burst(ball.x,ball.y,'#fff',10,300)}
        else{msg=kind==='poste'?'¡Al poste!':kind==='alto'?'¡Por encima del larguero!':'¡Fuera!';if(kind==='poste')fx.burst(ball.x,ball.y,'#fff',8,260)}
        res.push(kind==='gol'&&!saved);
        hud.textContent=`Penalti ${Math.min(shots+1,5)}/5 · Goles ${goals}`;
        setTimeout(()=>{
          if(shots>=5){running=false;const stars=Math.max(1,goals*2);addStars(stars);
            hud.textContent=`Final: ${goals}/5 goles · +${stars} estrellas`;
            start.textContent='▶ Otra tanda';start.style.display='block';shots=0;goals=0}
          reset();draw();
        },1250);
      }
    }
    draw();fx.draw(ctx,dt);requestAnimationFrame(loop);
  }
  start.onclick=()=>{shots=0;goals=0;res=[];fx.clear();reset();running=true;last=performance.now();start.style.display='none';
    hud.textContent='Penalti 1/5 · Goles 0';requestAnimationFrame(loop)};
  draw();
  function shoot(p){const w=cv.width,h=cv.height,d=devicePixelRatio,gx=w*.14,gy=h*.16,gw=w*.72,gh=h*.46,R=buildShot(p,w/2,h*.86,gy+gh,gy-70*d,w),secs=Math.max(.05,(p[p.length-1].t-p[0].t)/1000);
    const sp=Math.max(h*.95,Math.min(h*2.1,R.len/secs*.9)); // la velocidad sale de lo rápido que deslizas
    // El portero adivina el lado con probabilidad creciente; si no, se tira a un sitio al azar. No llega a todo: su velocidad y su alcance son limitados.
    const guess=Math.random()<Math.min(.75,.25+shots*.12),kt=Math.max(-gw*.44,Math.min(gw*.44,guess?R.T.x-w/2+(Math.random()-.5)*gw*.12:(Math.random()-.5)*gw*.8));
    keeper.dive=Math.abs(kt)>gw*.08?Math.sign(kt):0;
    ball={x:w/2,y:h*.86,r:30*d,R,s:0,sp,t:0,kt,rot:0,done:false};msg='';sfx('pop');haptic(15)}
  const pt=e=>{const r=cv.getBoundingClientRect(),d=devicePixelRatio;return{x:(e.clientX-r.left)*d,y:(e.clientY-r.top)*d,t:performance.now()}};
  cv.onpointerdown=e=>{if(!running||ball)return;down=true;path=[pt(e)];try{cv.setPointerCapture(e.pointerId)}catch{}};
  cv.onpointermove=e=>{if(!down)return;path.push(pt(e));if(path.length>240)path.splice(1,1);draw()};
  cv.onpointercancel=()=>{down=false;path=[]};
  cv.onpointerup=e=>{if(!down)return;down=false;path.push(pt(e));const p=path;path=[];if(!running||ball)return;
    if((p[p.length-1].y-p[0].y)/devicePixelRatio>-36)return; // hay que deslizar hacia arriba
    shoot(p)};
}

// Moto de colinas: gas, freno, caballito, saltos, obstáculos y turbo (física en moto.js)
function drawRockShape(ctx,x,y,s){
  ctx.save();ctx.translate(x,y);ctx.scale(s,s);
  ctx.fillStyle='rgba(29,20,64,.25)';ctx.beginPath();ctx.ellipse(0,4,46,10,0,0,7);ctx.fill();
  const g=ctx.createLinearGradient(0,-64,0,0);g.addColorStop(0,'#ced4da');g.addColorStop(1,'#6c757d');
  ctx.fillStyle=g;ctx.beginPath();
  ctx.moveTo(-44,0);ctx.lineTo(-34,-38);ctx.lineTo(-12,-60);ctx.lineTo(18,-52);ctx.lineTo(40,-26);ctx.lineTo(44,0);ctx.closePath();ctx.fill();
  ctx.lineWidth=4;ctx.strokeStyle='rgba(29,20,64,.6)';ctx.stroke();
  ctx.strokeStyle='rgba(255,255,255,.65)';ctx.lineWidth=4;ctx.lineCap='round';
  ctx.beginPath();ctx.moveTo(-24,-34);ctx.lineTo(-8,-50);ctx.moveTo(8,-44);ctx.lineTo(26,-24);ctx.stroke();
  ctx.restore();
}
function drawLogShape(ctx,x,y,s){
  ctx.save();ctx.translate(x,y);ctx.scale(s,s);
  ctx.fillStyle='rgba(29,20,64,.25)';ctx.beginPath();ctx.ellipse(0,4,58,10,0,0,7);ctx.fill();
  ctx.fillStyle='#9c6644';ctx.beginPath();ctx.roundRect(-56,-42,112,42,18);ctx.fill();
  ctx.lineWidth=4;ctx.strokeStyle='rgba(29,20,64,.6)';ctx.stroke();
  ctx.strokeStyle='rgba(90,58,26,.8)';ctx.lineWidth=3.5;
  [-30,0,30].forEach(lx=>{ctx.beginPath();ctx.moveTo(lx,-40);ctx.quadraticCurveTo(lx+6,-21,lx,-3);ctx.stroke()});
  ctx.fillStyle='#e6ccb2';ctx.beginPath();ctx.ellipse(52,-21,13,20,0,0,7);ctx.fill();
  ctx.strokeStyle='#9c6644';ctx.beginPath();ctx.ellipse(52,-21,7,12,0,0,7);ctx.stroke();
  ctx.fillStyle='#40916c';ctx.beginPath();ctx.ellipse(-38,-46,16,8,-.5,0,7);ctx.ellipse(-18,-50,13,7,.4,0,7);ctx.fill();
  ctx.restore();
}
function drawPuddleShape(ctx,x,y,s,t){
  ctx.save();ctx.translate(x,y);ctx.scale(s,s);
  const g=ctx.createRadialGradient(0,-4,6,0,0,62);g.addColorStop(0,'#90e0ef');g.addColorStop(1,'#2f9bff');
  ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(0,0,64,15,0,0,7);ctx.fill();
  ctx.lineWidth=3.5;ctx.strokeStyle='rgba(29,20,64,.45)';ctx.stroke();
  ctx.strokeStyle='rgba(255,255,255,.85)';ctx.lineWidth=3.5;ctx.lineCap='round';
  const o=Math.sin(t*3)*8;
  ctx.beginPath();ctx.moveTo(-38+o,-4);ctx.lineTo(-8+o,-4);ctx.moveTo(6-o,3);ctx.lineTo(34-o,3);ctx.stroke();
  ctx.restore();
}
function drawBoltShape(ctx,x,y,s,rot=0){
  ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.scale(s,s);
  ctx.fillStyle='#ffd23f';ctx.beginPath();
  ctx.moveTo(8,-34);ctx.lineTo(-16,6);ctx.lineTo(-2,6);ctx.lineTo(-10,34);ctx.lineTo(18,-8);ctx.lineTo(3,-8);ctx.closePath();ctx.fill();
  ctx.lineWidth=4;ctx.lineJoin='round';ctx.strokeStyle='#1d1440';ctx.stroke();
  ctx.restore();
}
function drawBarrelShape(ctx,x,y,s){
  ctx.save();ctx.translate(x,y);ctx.scale(s,s);
  ctx.fillStyle='rgba(29,20,64,.25)';ctx.beginPath();ctx.ellipse(0,4,40,9,0,0,7);ctx.fill();
  const g=ctx.createLinearGradient(-30,0,30,0);g.addColorStop(0,'#d90429');g.addColorStop(.5,'#ef476f');g.addColorStop(1,'#b3001b');
  ctx.fillStyle=g;ctx.beginPath();ctx.roundRect(-30,-66,60,66,10);ctx.fill();
  ctx.lineWidth=4;ctx.strokeStyle='rgba(29,20,64,.6)';ctx.stroke();
  ctx.fillStyle='#1d1440';ctx.fillRect(-30,-50,60,9);ctx.fillRect(-30,-24,60,9);
  ctx.fillStyle='rgba(255,255,255,.85)';ctx.beginPath();ctx.roundRect(-18,-62,10,54,5);ctx.fill();
  ctx.restore();
}
export function hillMoto(app,back){
  const{cv,ctx,hud,start}=shell(app,'Moto de colinas',icon('moto'),back);
  let s=newMoto(),running=false,last=0,mi=0,warnT=0;const fx=fxMake();
  const input={gas:false,brake:false,lean:false,turbo:false,jump:false};
  hud.textContent='GAS para correr · SALTO esquiva obstáculos';
  function draw(){
    const w=cv.width,h=cv.height,d=devicePixelRatio,cssH=h/d;
    const ys=d*Math.min(1,cssH/700);              // escala vertical: que las colinas quepan en pantallas bajas
    ctx.save();
    if(s.shake>0)ctx.translate((Math.random()-.5)*16*d*s.shake,(Math.random()-.5)*10*d*s.shake);
    bg(ctx,w,h,'#90e0ef','#fefae0');
    ctx.fillStyle='#ffd23f';ctx.beginPath();ctx.arc(w*.88,h*.14,38*d,0,7);ctx.fill();
    ctx.fillStyle='rgba(255,255,255,.92)';
    [[.16,.14],[.42,.09],[.66,.17]].forEach(c=>{const cx=((c[0]*w-s.x*.12*d)%(w+220*d)+w+220*d)%(w+220*d)-110*d;
      ctx.beginPath();ctx.ellipse(cx,h*c[1],62*d,22*d,0,0,7);ctx.ellipse(cx+42*d,h*c[1]+6*d,44*d,17*d,0,0,7);ctx.fill()});
    const baseY=h*.66,px=w*.34,Y=wx=>baseY-groundH(wx)*ys;
    // Colinas lejanas
    ctx.fillStyle='rgba(116,198,157,.55)';ctx.beginPath();ctx.moveTo(0,h);
    for(let sx=0;sx<=w;sx+=18){const wx=s.x+(sx-px)/d;ctx.lineTo(sx,baseY-110*ys-groundH(wx*.55)*ys*.7)}
    ctx.lineTo(w,h);ctx.closePath();ctx.fill();
    // Suelo
    ctx.fillStyle='#7f5539';ctx.beginPath();ctx.moveTo(0,h);
    for(let sx=0;sx<=w;sx+=10){const wx=s.x+(sx-px)/d;ctx.lineTo(sx,Y(wx))}
    ctx.lineTo(w,h);ctx.closePath();ctx.fill();
    ctx.strokeStyle='#40916c';ctx.lineWidth=15*d;ctx.lineCap='round';ctx.beginPath();
    for(let sx=0;sx<=w;sx+=10){const wx=s.x+(sx-px)/d;sx===0?ctx.moveTo(sx,Y(wx)):ctx.lineTo(sx,Y(wx))}
    ctx.stroke();
    // Rampas naranjas: cuña sobre la colina con flechas de despegue
    rampsNear(s.x).forEach(r=>{const x0=px+(r.x-s.x)*d,x1=px+(r.x+r.L-s.x)*d;if(x1<-60*d||x0>w+60*d)return;
      ctx.fillStyle='#ff8a3d';ctx.beginPath();ctx.moveTo(x0,Y(r.x));
      for(let k=0;k<=r.L;k+=14)ctx.lineTo(px+(r.x+k-s.x)*d,Y(r.x+k));
      ctx.lineTo(x1,baseY-baseH(r.x+r.L)*ys);ctx.closePath();ctx.fill();
      ctx.lineWidth=4*d;ctx.strokeStyle='rgba(29,20,64,.55)';ctx.stroke();
      ctx.strokeStyle='#fff3b0';ctx.lineWidth=6*d;ctx.lineCap='round';
      [.35,.6,.85].forEach(f=>{const cx=px+(r.x+r.L*f-s.x)*d,cy=Y(r.x+r.L*f)-4*d;
        ctx.beginPath();ctx.moveTo(cx-13*d,cy+7*d);ctx.lineTo(cx+3*d,cy-8*d);ctx.lineTo(cx+15*d,cy+5*d);ctx.stroke()})});
    // Obstáculos
    const t=performance.now()/1000;
    obstaclesNear(s.x).forEach(o=>{const sx=px+(o.x-s.x)*d;if(sx<-120*d||sx>w+120*d)return;
      const sy=Y(o.x)+4*d;
      if(o.type==='roca')drawRockShape(ctx,sx,sy,d);
      else if(o.type==='tronco')drawLogShape(ctx,sx,sy,d);
      else if(o.type==='barril')drawBarrelShape(ctx,sx,sy,d);
      else drawPuddleShape(ctx,sx,sy,d,t)});
    // Monedas y rayos de turbo
    pickupsNear(s.x).forEach(p=>{if(s.done[p.id])return;const sx=px+(p.x-s.x)*d;if(sx<-60*d||sx>w+60*d)return;
      const sy=Y(p.x)-p.h*ys+Math.sin(t*4+p.x)*4*d;
      if(p.type==='turbo'){ctx.fillStyle='rgba(255,210,63,.35)';ctx.beginPath();ctx.arc(sx,sy,30*d,0,7);ctx.fill();
        drawBoltShape(ctx,sx,sy,d,Math.sin(t*5)*.18)}
      else{ctx.fillStyle='#ffd23f';ctx.beginPath();ctx.arc(sx,sy,17*d,0,7);ctx.fill();
        ctx.lineWidth=3.5*d;ctx.strokeStyle='#b08900';ctx.stroke();drawStarShape(ctx,sx,sy,10*d,'#fff3b0')}});
    // Moto (con llama de turbo y líneas de velocidad)
    const my=baseY-s.y*ys-30*d;
    if(s.turboOn&&running){
      ctx.strokeStyle='rgba(255,255,255,.75)';ctx.lineWidth=4*d;ctx.lineCap='round';
      for(let i=0;i<5;i++){const ly=my-70*d+i*34*d,lx=px-(120+Math.random()*160)*d;
        ctx.beginPath();ctx.moveTo(lx,ly);ctx.lineTo(lx+90*d,ly);ctx.stroke()}
      const fl=(46+Math.random()*38)*d;
      ctx.save();ctx.translate(px-72*d,my+8*d);ctx.rotate(-s.pitch);
      const fg=ctx.createLinearGradient(0,0,-fl,0);fg.addColorStop(0,'#fff3b0');fg.addColorStop(.5,'#ff9f1c');fg.addColorStop(1,'rgba(255,77,94,0)');
      ctx.fillStyle=fg;ctx.beginPath();ctx.moveTo(0,-15*d);ctx.lineTo(-fl,0);ctx.lineTo(0,15*d);ctx.closePath();ctx.fill();ctx.restore();
    }
    if(!drawImg(ctx,artPath('motorcycle'),px,my-16*d,190*d,190*d,-s.pitch))drawMotoShape(ctx,px,my,d,-s.pitch);
    // Barras de gasolina y turbo bajo el HUD
    if(running){
      const bw=Math.min(w*.4,340*d),bx=w/2-bw/2,by=64*d;
      const bar=(yy,val,col,label)=>{ctx.fillStyle='rgba(29,20,64,.75)';ctx.beginPath();ctx.roundRect(bx,yy,bw,17*d,9*d);ctx.fill();
        ctx.fillStyle=col;if(val>1){ctx.beginPath();ctx.roundRect(bx+3*d,yy+3*d,(bw-6*d)*Math.min(1,val/100),11*d,6*d);ctx.fill()}
        text(ctx,label,bx-8*d,yy+14*d,15*d,'#1d1440')};
      ctx.textAlign='right';
      bar(by,s.fuel,s.fuel<25?'#ff4d5e':'#4ee06b','Gasolina');
      bar(by+23*d,s.turbo,'#ff9f1c','Turbo');
      ctx.textAlign='center';
      if(warnT>0)text(ctx,'¡Cuidado, te pasas!',w/2,h*.30,34*d,'#ff4d5e');
    }
    if(!running){if(!drawImg(ctx,artPath('motorcycle'),w/2,h*.32,240*d,240*d,-.28))drawMotoShape(ctx,w/2,h*.34,d*1.25,-.28);
      text(ctx,'Saltos, rampas, caballitos y turbo',w/2,h*.50,26*d,'#1d1440')}
    ctx.restore();
  }
  function endGame(){
    running=false;const stars=Math.max(1,Math.min(12,1+Math.floor(s.score/650)));
    addStars(stars);
    hud.textContent=`${s.reason} · ${Math.floor(s.dist/50)} m · ${Math.round(s.score)} pts · +${stars} estrellas`;
    start.textContent='▶ Otra vez';start.style.display='block';draw();
  }
  function loop(now){
    if(!running)return;
    const dt=Math.min(.04,(now-last)/1000);last=now;
    const d=devicePixelRatio,px=cv.width*.34,py=cv.height*.66-s.y*d*Math.min(1,(cv.height/d)/700)-40*d;
    warnT=Math.max(0,warnT-dt);
    for(const e of stepMoto(s,input,dt)){
      if(e==='moneda'){sfx('coin');fx.burst(px,py,'#ffd23f',8,300)}
      else if(e==='turbo-carga'){sfx('turbo');fx.pop(px,py-40*d,'¡Turbo cargado!','#ff9f1c')}
      else if(e==='salto'){sfx('pop');haptic(12)}
      else if(e==='brinco'){sfx('pop');haptic(10)}
      else if(e==='rampa'){sfx('good');haptic(18);fx.pop(px,py-80*d,'¡Rampa!','#ff8a3d')}
      else if(e==='caballito')fx.pop(px,py-70*d,'¡Caballito!','#4ee06b');
      else if(e==='caballito-fin')fx.pop(px,py-70*d,'¡Qué equilibrio!','#4ee06b');
      else if(e==='peligro')warnT=.35;
      else if(e==='voltereta'){sfx('win');haptic(50);fx.pop(px,py-80*d,'¡Voltereta! +120','#ffd23f');
        ['#ffd23f','#ff8fc7','#90e0ef'].forEach(c=>fx.burst(px,py,c,14,560))}
      else if(e==='salto-largo'){sfx('good');fx.pop(px,py-70*d,'¡Salto largo! +60','#90e0ef')}
      else if(e==='aterrizaje'){sfx('good');fx.pop(px,py-60*d,'¡Aterrizaje perfecto! +30','#4ee06b')}
      else if(e==='brusco'){sfx('bad');haptic(35);fx.burst(px,py+30*d,'#d4a373',12,300)}
      else if(e.startsWith('choque-')){haptic(45);
        if(e==='choque-charco'){sfx('splash');fx.burst(px,py+36*d,'#90e0ef',16,380);fx.pop(px,py-50*d,'¡Charco!','#90e0ef')}
        else{sfx('crash');fx.burst(px,py,'#ced4da',14,420);fx.pop(px,py-60*d,(e==='choque-roca'?'¡Roca!':e==='choque-barril'?'¡Barril!':'¡Tronco!')+' Choque '+s.hits+'/3','#ff4d5e')}}
      else if(e==='caida'){sfx('crash');haptic(80);fx.burst(px,py,'#ff4d5e',22,560)}
    }
    const m=Math.floor(s.dist/5000);
    if(m>mi){mi=m;fx.pop(cv.width/2,cv.height*.24,'¡'+m*100+' m!','#ffd23f')}
    hud.textContent=`${Math.floor(s.dist/50)} m · ${Math.round(s.score)} pts · ${s.coins} monedas · choques ${s.hits}/3 · ${Math.round(Math.abs(s.v)*.36)} km/h`;
    draw();fx.draw(ctx,dt);
    if(s.over){endGame();return}
    requestAnimationFrame(loop);
  }
  // Mandos grandes: FRENO y RUEDA a la izquierda, TURBO y GAS a la derecha
  const box=cv.parentElement;
  const mk=(label,side,bottom,col,size)=>{const b=document.createElement('button');b.textContent=label;
    b.style.cssText=`position:absolute;${side}:calc(16px + env(safe-area-inset-${side}));bottom:${bottom}px;z-index:6;min-width:${size}px;min-height:${size}px;border-radius:50%;background:${col};border:4px solid #fff;font-family:'Lilita One',system-ui;font-size:1.05rem;color:#1d1440;touch-action:none;user-select:none;-webkit-user-select:none`;
    box.appendChild(b);return b};
  const mkAt=(label,css,col,size)=>{const b=document.createElement('button');b.textContent=label;
    b.style.cssText=`position:absolute;${css};z-index:6;min-width:${size}px;min-height:${size}px;border-radius:50%;background:${col};border:4px solid #fff;font-family:'Lilita One',system-ui;font-size:1.05rem;color:#1d1440;touch-action:none;user-select:none;-webkit-user-select:none;padding:0`;
    box.appendChild(b);return b};
  const bJump=mkAt('SALTO','left:calc(134px + env(safe-area-inset-left));bottom:16px','rgba(255,209,102,.96)',92);
  const bGas=mk('GAS','right',16,'rgba(78,224,107,.94)',112),
        bTurbo=mk('TURBO','right',142,'rgba(255,159,28,.94)',88),
        bBrake=mk('FRENO','left',16,'rgba(255,77,94,.94)',104),
        bLean=mk('RUEDA','left',134,'rgba(144,224,239,.94)',92);
  const hold=(b,key)=>{const on=e=>{e.preventDefault();input[key]=true;b.style.transform='scale(.93)'};
    const off=()=>{input[key]=false;b.style.transform=''};
    b.onpointerdown=on;b.onpointerup=b.onpointerleave=b.onpointercancel=off};
  hold(bGas,'gas');hold(bBrake,'brake');hold(bLean,'lean');hold(bTurbo,'turbo');hold(bJump,'jump');
  const KEYS={ArrowRight:'gas',d:'gas',ArrowLeft:'brake',a:'brake',ArrowUp:'lean',w:'lean',ArrowDown:'jump',s:'jump',' ':'turbo'};
  const kd=e=>{const k=KEYS[e.key];if(k&&box.isConnected){input[k]=true;e.preventDefault()}};
  const ku=e=>{const k=KEYS[e.key];if(k)input[k]=false};
  addEventListener('keydown',kd);addEventListener('keyup',ku);
  start.onclick=()=>{s=newMoto();mi=0;warnT=0;Object.keys(input).forEach(k=>input[k]=false);fx.clear();running=true;last=performance.now();start.style.display='none';
    hud.textContent='0 m · 0 pts';requestAnimationFrame(loop)};
  draw();
}

// Esquiva el tráfico: desliza para cambiar de carril
export function traffic(app,back){
  const{cv,ctx,hud,start}=shell(app,'Esquiva el tráfico',icon('car'),back);
  let lane=1,carX=1,score=0,time=45,running=false,cars=[],spawn=0,last=0,crashes=0,flash=0;const fx=fxMake();
  const cols=['carBlue','carYellow','carGreen','carBlack','carRed'];
  hud.textContent='Desliza o toca a los lados';
  function draw(){
    const w=cv.width,h=cv.height,d=devicePixelRatio;
    bg(ctx,w,h,'#386641','#2d6a4f');
    const roadW=Math.min(w*.72,560*d),rx=(w-roadW)/2,laneW=roadW/3;
    ctx.fillStyle='#343a40';ctx.fillRect(rx,0,roadW,h);
    ctx.fillStyle='#fff';ctx.fillRect(rx,0,8*d,h);ctx.fillRect(rx+roadW-8*d,0,8*d,h);
    ctx.fillStyle='#ffd23f';
    const off=(performance.now()/6)%90*d;
    [1,2].forEach(i=>{for(let y=-90*d+off;y<h;y+=90*d)ctx.fillRect(rx+laneW*i-4*d,y,8*d,52*d)});
    // Conos Kenney en los arcenes, bajando con la carretera
    for(let i=0;i<6;i++){const cy=((performance.now()/4+i*180*d)%(h+160*d))-80*d;
      drawImg(ctx,KENNEY_GAMES.cone,rx-34*d,cy,52*d,52*d);drawImg(ctx,KENNEY_GAMES.cone,rx+roadW+34*d,cy+90*d,52*d,52*d)}
    cars.forEach(c=>{const cx=rx+laneW*(c.lane+.5);
      if(c.star){if(!fluentImg(ctx,'star',cx,c.y,64*d))drawStarShape(ctx,cx,c.y,26*d,'#ffd23f')}
      else if(!drawImg(ctx,KENNEY_GAMES[c.col],cx,c.y,86*d,158*d,Math.PI))drawCarSideShape(ctx,cx,c.y,d*.92,'#2f9bff')});
    if(!drawImg(ctx,KENNEY_GAMES.carRed,rx+laneW*(carX+.5),h*.84,94*d,174*d))drawCarSideShape(ctx,rx+laneW*(carX+.5),h*.84,d*1.05,'#ff4d5e');
    if(!running){if(!drawImg(ctx,KENNEY_GAMES.carRed,w/2,h*.34,110*d,204*d))drawCarSideShape(ctx,w/2,h*.34,d*1.3,'#ff4d5e');
      text(ctx,'Desliza o toca a los lados',w/2,h*.50,24*d)}
  }
  function loop(now){
    if(!running)return;
    const dt=Math.min(.04,(now-last)/1000);last=now;
    const w=cv.width,h=cv.height,d=devicePixelRatio,roadW=Math.min(w*.72,560*d),rx=(w-roadW)/2,laneW=roadW/3;
    time-=dt;spawn-=dt;
    carX+=(lane-carX)*Math.min(1,dt*9);
    if(spawn<=0){spawn=Math.max(.55,1.05-score*.012);
      cars.push({lane:Math.floor(Math.random()*3),y:-90*d,col:cols[Math.floor(Math.random()*cols.length)],counted:false,star:score>6&&Math.random()<.14})}
    cars=cars.filter(c=>{
      c.y+=(330+score*7)*d*dt;
      if(!c.counted&&c.y>h*.84){c.counted=true;
        const hit=Math.abs(c.lane-carX)<.55;
        if(c.star){if(hit){score+=3;time=Math.min(60,time+2);fx.burst(rx+laneW*(carX+.5),h*.84,'#ffd23f',14,420);fx.pop(rx+laneW*(carX+.5),h*.78,'+3 ★ +2s','#ffd23f')}}
        else if(hit){crashes++;score=Math.max(0,score-4);flash=.6;fx.burst(rx+laneW*(carX+.5),h*.84,'#ff4d5e',18,480);fx.pop(rx+laneW*(carX+.5),h*.78,'-4','#ff4d5e')}
        else{const near=Math.abs(c.lane-carX)<1.2;score+=near?3:2;fx.pop(rx+laneW*(c.lane+.5),h*.78,near?'¡Casi! +3':'+2',near?'#ffd23f':'#4ee06b')}}
      return c.y<h+110*d});
    hud.textContent=`${score} pts · ${Math.ceil(Math.max(0,time))}s · choques ${crashes}`;
    if(time<=0){running=false;const stars=Math.max(1,Math.floor(score/8));addStars(stars);
      hud.textContent=`Final: ${score} pts · +${stars} estrellas`;
      start.textContent='▶ Otra vez';start.style.display='block'}
    draw();fx.draw(ctx,dt);if(flash>0){flash-=dt;ctx.fillStyle=`rgba(255,77,94,${Math.max(0,flash)*.6})`;ctx.fillRect(0,0,w,h)}
    if(running)requestAnimationFrame(loop);
  }
  start.onclick=()=>{fx.clear();flash=0;lane=1;carX=1;score=0;time=45;cars=[];crashes=0;running=true;last=performance.now();
    start.style.display='none';hud.textContent='0 pts · 45s';requestAnimationFrame(loop)};
  draw();
  let sx=0;
  cv.onpointerdown=e=>{sx=e.clientX};
  cv.onpointerup=e=>{if(!running)return;const dx=e.clientX-sx;
    const r=cv.getBoundingClientRect(),dir=Math.abs(dx)<24?(e.clientX-r.left<r.width/2?-1:1):(dx>0?1:-1);
    lane=Math.max(0,Math.min(2,lane+dir))};
}

// Carrera de puentes: recoge fichas de tu color y construye tu puente
// Mecánica inspirada en los juegos de puentes de Poki/MSN, con nombre y dibujos propios.
function drawRunnerShape(ctx,x,y,s,col,carry,walk,dir,isPlayer){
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
  // Gorra
  ctx.fillStyle='#1d1440';ctx.beginPath();ctx.arc(0,-24,19,Math.PI,0);ctx.fill();
  ctx.beginPath();ctx.ellipse(14,-24,15,5,.15,0,7);ctx.fill();
  drawStarShape(ctx,0,-33,7,'#ffd23f');
  if(isPlayer){
    const ay=-80-Math.min(carry,12)*8.5+Math.sin(performance.now()/280)*4;
    ctx.fillStyle='#ffd23f';ctx.strokeStyle='#1d1440';ctx.lineWidth=3;
    ctx.beginPath();ctx.moveTo(0,ay+20);ctx.lineTo(-13,ay);ctx.lineTo(13,ay);ctx.closePath();ctx.fill();ctx.stroke();
    text(ctx,'TÚ',0,ay-8,17,'#1d1440');
  }
  ctx.restore();
}

export function bridgeRace(app,back){
  const{cv,ctx,hud,start}=shell(app,'Carrera de puentes',icon('bridge'),back);
  // Mundo lógico 1000x600, escalado a la pantalla
  const W=1000,H=600,RIVER_X=392,FINISH_X=768,CELLS=10,CELL=(FINISH_X-RIVER_X)/CELLS;
  const LANES=[168,300,432];
  const DEFS=[
    {col:'#2f9bff',dark:'#1663b8',name:'Tú',player:true,speed:232},
    {col:'#ff4d5e',dark:'#c22536',name:'Rojo',speed:138,lane:0},
    {col:'#37b24d',dark:'#1e7a34',name:'Verde',speed:146,lane:1},
    {col:'#b04dff',dark:'#7b2cbf',name:'Morado',speed:132,lane:2},
  ];
  let actors=[],tokens=[],bridges=[],parts=[],confetti=[];
  let cd=0,running=false,finished=false,last=0,elapsed=0,joy=null,keys={},finishOrder=[],msg='',msgT=0,audio=null;
  hud.textContent='Recoge fichas azules y cruza el río';
  const ac=new AbortController();

  function beep(freq,dur=.09,vol=.07){
    try{
      audio=audio||new(window.AudioContext||window.webkitAudioContext)();
      if(audio.state==='suspended')audio.resume();
      const o=audio.createOscillator(),g=audio.createGain();
      o.frequency.value=freq;o.type='sine';o.connect(g);g.connect(audio.destination);
      g.gain.setValueAtTime(vol,audio.currentTime);
      g.gain.exponentialRampToValueAtTime(.001,audio.currentTime+dur);
      o.start();o.stop(audio.currentTime+dur);
    }catch(e){}
  }
  function spawnToken(colorIdx){
    return{color:colorIdx,x:56+Math.random()*300,y:86+Math.random()*428,
      bob:Math.random()*6.28,respawn:0};
  }
  function setup(){
    actors=DEFS.map((d,i)=>({...d,idx:i,x:110,y:[240,120,360,480][i],
      carry:0,walk:Math.random()*6,dir:{x:1,y:0},done:false,place:0,
      state:'collect',target:null,pause:0,need:10+Math.floor(Math.random()*3),think:Math.random()*.3}));
    tokens=[];
    for(let c=0;c<4;c++)for(let i=0;i<9;i++)tokens.push(spawnToken(c));
    bridges=LANES.map(()=>Array(CELLS).fill(-1));
    parts=[];confetti=[];finishOrder=[];elapsed=0;finished=false;msg='';joy=null;
  }
  function laneAt(y){let best=-1,bd=1e9;LANES.forEach((ly,i)=>{const d=Math.abs(y-ly);if(d<bd){bd=d;best=i}});return bd<=40?best:-1}
  function cellAt(x){return Math.floor((x-RIVER_X)/CELL)}
  // ¿Puede el actor estar en (nx,ny)? Construye si hace falta y tiene fichas.
  function tryMove(a,nx,ny){
    ny=Math.max(64,Math.min(H-52,ny));
    if(nx<RIVER_X){a.x=Math.max(42,nx);a.y=ny;return true}
    if(nx>=FINISH_X){
      // Ya viene cruzando el puente (paso máximo por frame << ancho del río):
      // dejarle salir a la isla aunque se haya desviado de la calle del puente.
      a.x=Math.min(W-44,nx);a.y=ny;return true;
    }
    const li=laneAt(ny);
    if(li<0){ // choca con el borde del río: desliza en vertical
      if(a.x<RIVER_X)a.y=ny;
      return false;
    }
    const ci=cellAt(nx);
    if(ci>=0&&ci<CELLS&&bridges[li][ci]<0){
      if(a.carry<=0){
        if(a.player&&msgT<=0){msg='¡Sin fichas! Vuelve a por más';msgT=1.4;beep(180,.14,.08)}
        return false;
      }
      a.carry--;bridges[li][ci]=a.idx;
      for(let k=0;k<7;k++)parts.push({x:RIVER_X+ci*CELL+CELL/2,y:LANES[li],
        vx:(Math.random()-.5)*130,vy:-40-Math.random()*90,life:.55,col:DEFS[a.idx].col,r:3+Math.random()*4});
      if(a.player)beep(520+ci*40,.07,.06);
    }
    a.x=nx;a.y=LANES[li]+Math.max(-26,Math.min(26,ny-LANES[li]));
    return true;
  }
  function moveActor(a,vx,vy,dt){
    const sp=Math.hypot(vx,vy);if(sp<1)return;
    a.dir={x:vx/sp,y:vy/sp};a.walk+=dt*11*Math.min(1,sp/a.speed);
    // Ejes por separado para deslizar por los bordes
    tryMove(a,a.x+vx*dt,a.y);
    tryMove(a,a.x,a.y+vy*dt);
  }
  function pickup(a){
    tokens.forEach(t=>{
      if(t.respawn>0||t.color!==a.idx||a.carry>=16)return;
      if(Math.hypot(t.x-a.x,t.y-a.y)<32){
        a.carry++;t.respawn=3;
        parts.push({x:t.x,y:t.y-14,vx:0,vy:-70,life:.4,col:DEFS[a.idx].col,r:5});
        if(a.player)beep(760+a.carry*35,.06,.055);
      }
    });
  }
  function progress(a){return a.done?2:a.x/W}
  function playerPlace(){
    const sorted=[...actors].sort((p,q)=>progress(q)-progress(p));
    return sorted.findIndex(a=>a.player)+1;
  }
  function aiThink(a,dt){
    if(a.done)return{x:0,y:0};
    a.think-=dt;
    const li=a.lane,built=bridges[li].filter(v=>v>=0).length,left=CELLS-built;
    if(a.state==='collect'&&a.carry>=a.need)a.state='cross';
    if(a.state==='cross'&&a.carry<=0&&a.x<FINISH_X&&left>0)a.state='collect';
    let tx,ty;
    if(a.state==='collect'){
      if(a.x>=RIVER_X){tx=300;ty=LANES[li]} // volver a la isla
      else{
        if(!a.target||a.target.respawn>0||a.think<=0){
          a.think=.5;
          const near=tokens.filter(t=>t.color===a.idx&&t.respawn<=0)
            .sort((p,q)=>Math.hypot(p.x-a.x,p.y-a.y)-Math.hypot(q.x-a.x,q.y-a.y)).slice(0,3);
          a.target=near.length?near[Math.floor(Math.random()*near.length)]:null;
        }
        if(a.target){tx=a.target.x;ty=a.target.y}else{tx=200;ty=300}
      }
    }else{
      tx=FINISH_X+90;ty=LANES[li];
      if(Math.abs(a.y-LANES[li])>8&&a.x<RIVER_X-70){tx=a.x;ty=LANES[li]}
    }
    if(a.pause>0){a.pause-=dt;return{x:0,y:0}}
    if(Math.random()<dt*.12)a.pause=.6+Math.random()*.9; // despistes ganables
    const dx=tx-a.x,dy=ty-a.y,d=Math.hypot(dx,dy)||1;
    const gap=Math.max(-.15,Math.min(.3,(progress(actors[0])-progress(a))*.5)),sp=a.speed*(a.state==='collect'?.85:1)*(1+gap); // los rivales aprietan si vas por delante
    return{x:dx/d*sp,y:dy/d*sp};
  }
  function endRace(place,timeout=false){
    if(finished)return;finished=true;running=false;
    const stars=place===1?6:place===2?4:place===3?3:2;
    addStars(stars);
    hud.textContent=timeout?`Tiempo · Puesto ${place}º de 4 · +${stars} estrellas`
      :place===1?`¡Has ganado! · +${stars} estrellas`:`Puesto ${place}º de 4 · +${stars} estrellas`;
    start.textContent='▶ Otra carrera';start.style.display='block';
    for(let k=0;k<90;k++)confetti.push({x:Math.random()*W,y:-20-Math.random()*260,
      vx:(Math.random()-.5)*70,vy:120+Math.random()*170,rot:Math.random()*6,
      col:['#ffd23f','#ff4d5e','#2f9bff','#37b24d','#b04dff'][k%5],life:3.4});
    beep(place===1?880:520,.22,.09);setTimeout(()=>beep(place===1?1174:659,.26,.09),160);
    draw();confettiLoop();
  }
  function update(dt){
    elapsed+=dt;if(msgT>0)msgT-=dt;
    tokens.forEach(t=>{if(t.respawn>0){t.respawn-=dt;if(t.respawn<=0)Object.assign(t,spawnToken(t.color))}});
    // Jugador: joystick o teclado
    const p=actors[0];let vx=0,vy=0;
    if(joy){vx=joy.dx*p.speed;vy=joy.dy*p.speed}
    if(keys.ArrowLeft||keys.a)vx-=p.speed;
    if(keys.ArrowRight||keys.d)vx+=p.speed;
    if(keys.ArrowUp||keys.w)vy-=p.speed;
    if(keys.ArrowDown||keys.s)vy+=p.speed;
    const m=Math.hypot(vx,vy);if(m>p.speed){vx=vx/m*p.speed;vy=vy/m*p.speed}
    if(!p.done)moveActor(p,vx,vy,dt);
    actors.slice(1).forEach(a=>{const v=aiThink(a,dt);moveActor(a,v.x,v.y,dt)});
    actors.forEach(a=>{
      pickup(a);
      if(!a.done&&a.x>=FINISH_X+18){
        a.done=true;a.place=finishOrder.length+1;finishOrder.push(a.idx);
        if(a.player)endRace(a.place);
        else if(msgT<=0){msg=`${a.name} ha llegado ${a.place}º`;msgT=1.6}
      }
    });
    parts=parts.filter(pt=>{pt.life-=dt;pt.x+=pt.vx*dt;pt.y+=pt.vy*dt;pt.vy+=260*dt;return pt.life>0});
    if(running&&!finished){
      hud.textContent=`Fichas ${p.carry} · Puesto ${playerPlace()}º · ${Math.floor(elapsed)}s`;
      if(elapsed>150)endRace(playerPlace(),true);
    }
  }
  function draw(){
    const w=cv.width,h=cv.height,d=devicePixelRatio;
    const s=Math.min(w/W,h/H),ox=(w-W*s)/2,oy=(h-H*s)/2;
    bg(ctx,w,h,'#1d1440','#1d1440');
    ctx.save();ctx.translate(ox,oy);ctx.scale(s,s);
    const t=performance.now()/1000;
    // Río
    const rg=ctx.createLinearGradient(RIVER_X,0,FINISH_X,0);
    rg.addColorStop(0,'#00b4d8');rg.addColorStop(.5,'#0096c7');rg.addColorStop(1,'#00b4d8');
    ctx.fillStyle=rg;ctx.fillRect(0,0,W,H);
    ctx.strokeStyle='rgba(255,255,255,.5)';ctx.lineWidth=4;ctx.lineCap='round';
    for(let i=0;i<16;i++){
      const wy=36+i*37,wx=RIVER_X+26+((i*83+t*46)%(FINISH_X-RIVER_X-70));
      ctx.beginPath();ctx.arc(wx,wy,15,Math.PI*.15,Math.PI*.85);ctx.stroke();
      ctx.beginPath();ctx.arc(wx+34,wy,15,Math.PI*.15,Math.PI*.85);ctx.stroke();
    }
    // Islas
    const island=(x,iw)=>{
      ctx.fillStyle='#e9c46a';ctx.beginPath();ctx.roundRect(x-14,34,iw+28,H-68,44);ctx.fill();
      ctx.fillStyle='#57cc5e';ctx.beginPath();ctx.roundRect(x,48,iw,H-96,38);ctx.fill();
      ctx.lineWidth=5;ctx.strokeStyle='rgba(29,20,64,.35)';ctx.stroke();
      ctx.fillStyle='rgba(255,255,255,.20)';
      for(let i=0;i<12;i++){ctx.beginPath();
        ctx.ellipse(x+30+((i*67)%Math.max(60,iw-50)),90+((i*113)%(H-180)),24,9,0,0,7);ctx.fill()}
    };
    island(18,RIVER_X-36);
    island(FINISH_X+16,W-FINISH_X-34);
    [[64,92,'treeLarge',92],[330,84,'treeSmall',64],[70,516,'treeSmall',64],[336,520,'treeLarge',92],
     [190,66,'rock',58],[884,520,'treeLarge',92],[952,96,'treeSmall',64],[852,84,'rock',54]]
      .forEach(([tx,ty,k,sz])=>drawImg(ctx,KENNEY_GAMES[k],tx,ty,sz,sz));
    // Meta a cuadros
    for(let r=0;r<12;r++)for(let c=0;c<2;c++){
      ctx.fillStyle=(r+c)%2?'#1d1440':'#fff';
      ctx.fillRect(FINISH_X+30+c*18,86+r*36,18,36);
    }
    drawStarShape(ctx,FINISH_X+132,120,34);
    text(ctx,'META',FINISH_X+132,196,34,'#1d1440');
    // Entradas de puente
    LANES.forEach(ly=>{
      ctx.fillStyle='#8a5a2b';
      ctx.beginPath();ctx.roundRect(RIVER_X-26,ly-34,30,68,8);ctx.fill();
      ctx.beginPath();ctx.roundRect(FINISH_X-4,ly-34,30,68,8);ctx.fill();
    });
    // Puentes construidos: tablones del color de quien los puso
    bridges.forEach((row,li)=>row.forEach((owner,ci)=>{
      if(owner<0)return;
      const x=RIVER_X+ci*CELL,y=LANES[li];
      ctx.fillStyle='rgba(29,20,64,.30)';
      ctx.beginPath();ctx.roundRect(x+3,y-24,CELL-4,54,9);ctx.fill();
      ctx.fillStyle=DEFS[owner].col;
      ctx.beginPath();ctx.roundRect(x+2,y-30,CELL-4,60,9);ctx.fill();
      ctx.lineWidth=3.5;ctx.strokeStyle='rgba(29,20,64,.65)';ctx.stroke();
      ctx.fillStyle='rgba(255,255,255,.4)';ctx.fillRect(x+7,y-24,CELL-14,7);
      ctx.fillStyle=DEFS[owner].dark;
      ctx.beginPath();ctx.arc(x+CELL/2,y,6,0,7);ctx.fill();
    }));
    // Fichas en la isla
    tokens.forEach(tk=>{
      if(tk.respawn>0)return;
      const bobY=Math.sin(t*3.4+tk.bob)*3.5;
      ctx.fillStyle='rgba(29,20,64,.25)';
      ctx.beginPath();ctx.ellipse(tk.x,tk.y+13,17,5,0,0,7);ctx.fill();
      ctx.fillStyle=DEFS[tk.color].col;
      ctx.beginPath();ctx.roundRect(tk.x-19,tk.y-9+bobY,38,18,7);ctx.fill();
      ctx.lineWidth=3;ctx.strokeStyle='rgba(29,20,64,.65)';ctx.stroke();
      ctx.fillStyle='rgba(255,255,255,.55)';ctx.fillRect(tk.x-13,tk.y-5+bobY,13,4);
    });
    // Partículas
    parts.forEach(pt=>{ctx.globalAlpha=Math.max(0,pt.life*1.8);ctx.fillStyle=pt.col;
      ctx.beginPath();ctx.arc(pt.x,pt.y,pt.r,0,7);ctx.fill();ctx.globalAlpha=1});
    // Personajes ordenados por Y
    [...actors].sort((a,b)=>a.y-b.y).forEach(a=>
      drawRunnerShape(ctx,a.x,a.y,1,a.col,a.carry,a.walk,a.dir,a.player));
    ctx.fillStyle='rgba(29,20,64,.55)';ctx.beginPath();ctx.roundRect(240,12,520,26,13);ctx.fill();
    actors.forEach(a=>{const px=252+Math.min(1,a.x/(FINISH_X+18))*496;ctx.fillStyle=a.col;ctx.beginPath();ctx.arc(px,25,a.player?10:7,0,7);ctx.fill();ctx.lineWidth=2;ctx.strokeStyle='#fff';ctx.stroke()});
    // Joystick flotante
    if(joy&&running){
      ctx.fillStyle='rgba(29,20,64,.35)';ctx.beginPath();ctx.arc(joy.bx,joy.by,62,0,7);ctx.fill();
      ctx.strokeStyle='rgba(255,255,255,.85)';ctx.lineWidth=4;ctx.stroke();
      ctx.fillStyle='rgba(255,210,63,.95)';ctx.beginPath();
      ctx.arc(joy.bx+joy.dx*42,joy.by+joy.dy*42,30,0,7);ctx.fill();
      ctx.strokeStyle='#1d1440';ctx.stroke();
    }
    if(msg&&msgT>0){
      ctx.fillStyle='rgba(29,20,64,.88)';
      const tw=ctx.measureText(msg).width;
      ctx.beginPath();ctx.roundRect(W/2-260,64,520,58,29);ctx.fill();
      ctx.strokeStyle='#ffd23f';ctx.lineWidth=4;ctx.stroke();
      text(ctx,msg,W/2,103,32,'#ffd23f');
    }
    if(finished){
      confetti.forEach(c=>{ctx.save();ctx.translate(c.x,c.y);ctx.rotate(c.rot);
        ctx.fillStyle=c.col;ctx.fillRect(-8,-4,16,8);ctx.restore()});
      const place=actors[0].place||playerPlace();
      ctx.fillStyle='rgba(29,20,64,.90)';
      ctx.beginPath();ctx.roundRect(W/2-300,84,600,104,34);ctx.fill();
      ctx.strokeStyle='#ffd23f';ctx.lineWidth=5;ctx.stroke();
      text(ctx,place===1?'¡HAS GANADO!':`Puesto ${place}º de 4`,W/2,150,54,'#ffd23f');
      drawStarShape(ctx,W/2-262,128,30);drawStarShape(ctx,W/2+262,128,30);
    }
    if(!running&&!finished){
      ctx.fillStyle='rgba(29,20,64,.90)';
      ctx.beginPath();ctx.roundRect(150,52,700,104,30);ctx.fill();
      ctx.strokeStyle='#ffd23f';ctx.lineWidth=4;ctx.stroke();
      text(ctx,'Recoge fichas azules y construye tu puente',W/2,96,29,'#fff');
      text(ctx,'Llega primero a la meta · Mueve con el pulgar',W/2,136,25,'#ffd23f');
    }
    ctx.restore();
  }
  let raf=0;
  function loop(now){
    if(!running)return;
    if(!cv.isConnected){running=false;ac.abort();return} // se salió del juego sin pulsar Salir
    const dt=Math.min(.04,(now-last)/1000||.016);last=now;
    if(cd>0){cd-=dt;msg=cd>1.6?'3':cd>.8?'2':'1';msgT=.2;if(cd<=0){msg='¡YA!';msgT=.7;beep(880,.2,.09)}else if(Math.abs(cd%.8)<dt)beep(440,.08,.06);draw();raf=requestAnimationFrame(loop);return}
    update(dt);draw();
    if(running)raf=requestAnimationFrame(loop);
  }
  function confettiLoop(){
    if(!finished||!cv.isConnected)return;
    confetti=confetti.filter(c=>{c.life-=.016;c.x+=c.vx*.016;c.y+=c.vy*.016;c.rot+=.12;return c.life>0&&c.y<H+30});
    draw();
    if(confetti.length)requestAnimationFrame(confettiLoop);
  }
  const stop=()=>{running=false;cancelAnimationFrame(raf)};
  app.querySelector('#exit-game').addEventListener('click',stop);
  app.querySelector('#exit-fs').addEventListener('click',stop);
  start.onclick=()=>{
    setup();cd=2.4;running=true;last=performance.now();start.style.display='none';
    hud.textContent='Fichas 0 · Puesto 1º · 0s';
    beep(660,.1,.07);
    cancelAnimationFrame(raf);raf=requestAnimationFrame(loop);
  };
  setup();draw();
  // Gancho de prueba: permite verificar la partida automatizada (posición, fichas, puentes)
  window.__lpBridge=()=>({running,finished,elapsed,
    actors:actors.map(a=>({x:Math.round(a.x),y:Math.round(a.y),carry:a.carry,done:a.done,place:a.place,player:!!a.player})),
    bridges:bridges.map(r=>[...r]),
    tokens:tokens.filter(t=>t.color===0&&t.respawn<=0).map(t=>({x:Math.round(t.x),y:Math.round(t.y)}))});
  // Joystick: tocar en cualquier sitio y arrastrar
  function toWorld(e){
    const r=cv.getBoundingClientRect();
    const s=Math.min(r.width/W,r.height/H);
    return{x:(e.clientX-r.left-(r.width-W*s)/2)/s,y:(e.clientY-r.top-(r.height-H*s)/2)/s};
  }
  cv.onpointerdown=e=>{
    if(!running)return;
    cv.setPointerCapture&&e.pointerId!==undefined&&cv.setPointerCapture(e.pointerId);
    const p=toWorld(e);joy={bx:p.x,by:p.y,dx:0,dy:0,id:e.pointerId};
  };
  cv.onpointermove=e=>{
    if(!joy||e.pointerId!==joy.id)return;
    const p=toWorld(e);let dx=p.x-joy.bx,dy=p.y-joy.by;
    const d=Math.hypot(dx,dy),max=62;
    if(d>max){joy.bx=p.x-dx/d*max;joy.by=p.y-dy/d*max;dx=p.x-joy.bx;dy=p.y-joy.by}
    const m=Math.hypot(dx,dy);
    if(m<8){joy.dx=0;joy.dy=0}else{const k=Math.min(1,m/max);joy.dx=dx/m*k;joy.dy=dy/m*k}
  };
  const endJoy=e=>{if(joy&&e.pointerId===joy.id)joy=null};
  cv.onpointerup=endJoy;cv.onpointercancel=endJoy;cv.onpointerleave=endJoy;
  addEventListener('keydown',e=>{keys[e.key]=true},{signal:ac.signal});
  addEventListener('keyup',e=>{keys[e.key]=false},{signal:ac.signal});
}
