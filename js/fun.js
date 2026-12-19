import { addStars } from './progress.js';

function shell(app,title,icon,back){
  app.innerHTML=`<section class="mission"><div class="mission-head"><h2>${icon} ${title}</h2><div class="game-tools"><button id="exit-game">✕ Salir</button></div></div>
  <div style="position:relative;width:100%;height:min(74vh,660px);border-radius:1.5rem;overflow:hidden;box-shadow:0 18px 40px rgba(20,33,61,.25);background:#1d1440;touch-action:none;user-select:none;-webkit-user-select:none">
  <canvas id="cv" style="width:100%;height:100%;display:block"></canvas>
  <div id="hud" style="position:absolute;top:12px;left:50%;transform:translateX(-50%);background:#1d1440;color:#ffd23f;font-family:'Lilita One',system-ui;font-size:1.25rem;padding:.4rem 1.1rem;border-radius:999px;border:3px solid #ffd23f;white-space:nowrap"></div>
  <button id="start" style="position:absolute;left:50%;top:62%;transform:translate(-50%,-50%);background:#4ee06b;color:#1d1440;border:4px solid #1d1440;border-radius:999px;font-family:'Lilita One',system-ui;font-size:1.8rem;padding:.7rem 2.4rem;box-shadow:0 6px 0 #1d1440;cursor:pointer">▶ START</button>
  <button id="exit-fs" aria-label="Salir del juego" style="position:absolute;top:12px;left:12px;z-index:6;min-width:52px;min-height:52px;border-radius:50%;background:rgba(29,20,64,.85);color:#ffd23f;border:3px solid #ffd23f;font-size:1.3rem;font-family:'Lilita One',system-ui;cursor:pointer">✕</button>
  </div></section>`;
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
  function resize(){const r=cv.parentElement.getBoundingClientRect();cv.width=r.width*devicePixelRatio;cv.height=r.height*devicePixelRatio}
  resize();addEventListener('resize',resize);document.addEventListener('fullscreenchange',()=>setTimeout(resize,120));
  return{cv,ctx,hud:app.querySelector('#hud'),start:app.querySelector('#start')};
}
function bg(ctx,w,h,c1,c2){const g=ctx.createLinearGradient(0,0,0,h);g.addColorStop(0,c1);g.addColorStop(1,c2);ctx.fillStyle=g;ctx.fillRect(0,0,w,h)}
function text(ctx,t,x,y,size,col='#fff'){ctx.fillStyle=col;ctx.font=`${size}px 'Lilita One',system-ui`;ctx.textAlign='center';ctx.fillText(t,x,y)}

// 🍉 Corta la fruta: un solo gesto, deslizar
export function fruitSlice(app,back){
  const{cv,ctx,hud,start}=shell(app,'Corta la fruta','🍉',back);
  const fruits=['🍉','🍎','🍊','🍓','🍍','🥝','🍑'];
  let items=[],halves=[],drops=[],score=0,lives=3,running=false,last=0,spawn=0,trail=[];
  hud.textContent='Desliza para cortar 🍉';
  function draw(now){
    const w=cv.width,h=cv.height,d=devicePixelRatio;
    bg(ctx,w,h,'#2b1055','#7597de');
    text(ctx,'🍉',w/2,h*.38,90*d);
    text(ctx,'Desliza el dedo para cortar la fruta',w/2,h*.52,24*d);
    if(running){
      const dt=Math.min(.04,(now-last)/1000);last=now;spawn-=dt;
      if(spawn<=0){spawn=.75;const bomb=Math.random()<.16;items.push({x:w*(.15+Math.random()*.7),y:h+60,vx:(Math.random()-.5)*220*d,vy:-(h*.95+Math.random()*h*.25),e:bomb?'💣':fruits[Math.floor(Math.random()*fruits.length)],bomb,rot:0})}
      items=items.filter(it=>{it.vy+=h*1.15*dt;it.x+=it.vx*dt;it.y+=it.vy*dt;it.rot+=dt*2;
        ctx.save();ctx.translate(it.x,it.y);ctx.rotate(it.rot);text(ctx,it.e,0,26*d,64*d);ctx.restore();
        if(it.y>h+80&&!it.bomb){lives--;hud.textContent=`${score} pts · ${'❌'.repeat(3-lives)}${'⭕'.repeat(lives)}`;if(lives<=0)end();return false}
        return it.y<h+90});
      halves=halves.filter(hf=>{hf.vy+=h*1.15*dt;hf.x+=hf.vx*dt;hf.y+=hf.vy*dt;hf.rot+=hf.vr*dt;
        ctx.save();ctx.translate(hf.x,hf.y);ctx.rotate(hf.rot);
        ctx.beginPath();ctx.rect(hf.side<0?-70*d:0,-70*d,70*d,140*d);ctx.clip();
        text(ctx,hf.e,0,26*d,64*d);ctx.restore();return hf.y<h+90});
      drops=drops.filter(dr=>{dr.vy+=h*1.3*dt;dr.x+=dr.vx*dt;dr.y+=dr.vy*dt;
        ctx.fillStyle=dr.c;ctx.beginPath();ctx.arc(dr.x,dr.y,dr.r,0,7);ctx.fill();return dr.y<h+30});
      ctx.strokeStyle='#ffd23f';ctx.lineWidth=5*d;ctx.lineCap='round';ctx.beginPath();
      trail.forEach((p,i)=>i?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y));ctx.stroke();
    }
    if(running)requestAnimationFrame(draw);
  }
  function end(){running=false;const stars=Math.max(1,Math.floor(score/6));addStars(stars);hud.textContent=`🏁 ${score} pts · +${stars} ⭐`;start.textContent='▶ Otra vez';start.style.display='block'}
  start.onclick=()=>{items=[];halves=[];drops=[];score=0;lives=3;running=true;last=performance.now();start.style.display='none';hud.textContent='0 pts · ⭕⭕⭕';requestAnimationFrame(draw)};
  requestAnimationFrame(draw);
  cv.onpointermove=e=>{if(!running)return;const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)*devicePixelRatio,y=(e.clientY-r.top)*devicePixelRatio;
    trail.push({x,y});if(trail.length>14)trail.shift();
    items=items.filter(it=>{if(Math.hypot(it.x-x,it.y-y)<58*devicePixelRatio){
      if(it.bomb){lives--;score=Math.max(0,score-5);for(let k=0;k<18;k++)drops.push({x:it.x,y:it.y,vx:(Math.random()-.5)*520*devicePixelRatio,vy:(Math.random()-.7)*520*devicePixelRatio,r:(3+Math.random()*5)*devicePixelRatio,c:'#ff4d5e'});if(lives<=0)end()}
      else{score++;
        halves.push({x:it.x-8*devicePixelRatio,y:it.y,vx:-190*devicePixelRatio,vy:it.vy*.55,rot:it.rot,vr:-3.2,e:it.e,side:-1});
        halves.push({x:it.x+8*devicePixelRatio,y:it.y,vx:190*devicePixelRatio,vy:it.vy*.55,rot:it.rot,vr:3.2,e:it.e,side:1});
        const juice={'🍉':'#ff4d6d','🍎':'#e63946','🍊':'#ff9f1c','🍓':'#ff4d6d','🍍':'#ffd23f','🥝':'#80b918','🍑':'#ffb4a2'}[it.e]||'#ffd23f';
        for(let k=0;k<16;k++)drops.push({x:it.x,y:it.y,vx:(Math.random()-.5)*560*devicePixelRatio,vy:(Math.random()-.6)*560*devicePixelRatio,r:(3+Math.random()*6)*devicePixelRatio,c:juice});}
      hud.textContent=`${score} pts · ${'❌'.repeat(3-lives)}${'⭕'.repeat(Math.max(0,lives))}`;return false}return true})};
  cv.onpointerup=cv.onpointerleave=()=>trail=[];
}

// 🫧 Burbujas: tocar la burbuja con la estrella
export function bubbles(app,back){
  const{cv,ctx,hud,start}=shell(app,'Burbujas','🫧',back);
  let items=[],score=0,time=30,running=false,last=0,spawn=0;
  hud.textContent='Toca las burbujas ⭐';
  function draw(now){
    const w=cv.width,h=cv.height,d=devicePixelRatio;
    bg(ctx,w,h,'#00b4d8','#90e0ef');
    text(ctx,'🫧',w/2,h*.38,90*d);text(ctx,'Toca las burbujas con estrella',w/2,h*.52,24*d);
    if(running){
      const dt=Math.min(.04,(now-last)/1000);last=now;time-=dt;spawn-=dt;
      if(time<=0){running=false;const stars=Math.max(1,Math.floor(score/5));addStars(stars);hud.textContent=`🏁 ${score} pts · +${stars} ⭐`;start.textContent='▶ Otra vez';start.style.display='block'}
      if(spawn<=0){spawn=.55;items.push({x:w*(.1+Math.random()*.8),y:h+50,r:(26+Math.random()*22)*d,v:(120+Math.random()*120)*d,star:Math.random()<.75})}
      items=items.filter(it=>{it.y-=it.v*dt;
        ctx.fillStyle='rgba(255,255,255,.35)';ctx.beginPath();ctx.arc(it.x,it.y,it.r,0,7);ctx.fill();
        ctx.strokeStyle='rgba(255,255,255,.9)';ctx.lineWidth=3*d;ctx.stroke();
        text(ctx,it.star?'⭐':'💣',it.x,it.y+it.r*.35,it.r*.9);
        return it.y>-70});
      hud.textContent=`${score} pts · ${Math.ceil(time)}s`;
    }
    if(running)requestAnimationFrame(draw);
  }
  start.onclick=()=>{items=[];score=0;time=30;running=true;last=performance.now();start.style.display='none';requestAnimationFrame(draw)};
  requestAnimationFrame(draw);
  cv.onpointerdown=e=>{if(!running)return;const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)*devicePixelRatio,y=(e.clientY-r.top)*devicePixelRatio;
    items=items.filter(it=>{if(Math.hypot(it.x-x,it.y-y)<it.r+14*devicePixelRatio){score+=it.star?1:-3;score=Math.max(0,score);return false}return true})};
}

// 🧠 Memoria sencilla
export function emojiMemory(app,back){
  const{cv,ctx,hud,start}=shell(app,'Memoria','🧠',back);
  const emojis=['🦊','🚀','🍎','⚽','🎸','🐢'];let cards=[],open=[],matched=0,moves=0,running=false,lock=false;
  hud.textContent='Encuentra las parejas';
  function deal(){cards=[...emojis,...emojis].sort(()=>Math.random()-.5).map(e=>({e,up:false,done:false}));open=[];matched=0;moves=0}
  function draw(){
    const w=cv.width,h=cv.height,d=devicePixelRatio;bg(ctx,w,h,'#3a0ca3','#7209b7');
    const cols=4,rows=3,gap=14*d,cw=Math.min((w-gap*5)/cols,(h-gap*4)/rows*.82),ch=cw*1.18;
    const x0=(w-(cw*cols+gap*(cols-1)))/2,y0=(h-(ch*rows+gap*(rows-1)))/2+20*d;
    cards.forEach((c,i)=>{const x=x0+(i%cols)*(cw+gap),y=y0+Math.floor(i/cols)*(ch+gap);c.x=x;c.y=y;c.w=cw;c.h=ch;
      ctx.fillStyle=c.done?'#4ee06b':c.up?'#fff':'#ffd23f';ctx.beginPath();ctx.roundRect(x,y,cw,ch,18*d);ctx.fill();
      ctx.lineWidth=4*d;ctx.strokeStyle='#1d1440';ctx.stroke();
      text(ctx,c.up||c.done?c.e:'⭐',x+cw/2,y+ch*.62,cw*.52)});
    if(!running){text(ctx,'🧠',w/2,h*.38,90*d);text(ctx,'Encuentra las 6 parejas',w/2,h*.52,24*d)}
  }
  start.onclick=()=>{deal();running=true;start.style.display='none';hud.textContent='0 movimientos';draw()};
  deal();draw();
  cv.onpointerdown=e=>{if(!running||lock)return;const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)*devicePixelRatio,y=(e.clientY-r.top)*devicePixelRatio;
    const c=cards.find(c=>!c.up&&!c.done&&x>c.x&&x<c.x+c.w&&y>c.y&&y<c.y+c.h);if(!c)return;
    c.up=true;open.push(c);draw();
    if(open.length===2){moves++;hud.textContent=moves+' movimientos';
      if(open[0].e===open[1].e){open.forEach(o=>o.done=true);matched++;open=[];draw();
        if(matched===6){running=false;const stars=moves<=10?5:moves<=14?4:3;addStars(stars);hud.textContent=`🏁 ${moves} movimientos · +${stars} ⭐`;start.textContent='▶ Otra vez';start.style.display='block'}}
      else{lock=true;setTimeout(()=>{open.forEach(o=>o.up=false);open=[];lock=false;draw()},750)}}};
}

// 🎵 Simón dice sencillo
export function simon(app,back){
  const{cv,ctx,hud,start}=shell(app,'Simón dice','🎵',back);
  const cols=['#ff4d5e','#2f9bff','#4ee06b','#ffd23f'];let seq=[],step=0,running=false,showing=false,lit=-1;
  hud.textContent='Repite la secuencia';
  function draw(){
    const w=cv.width,h=cv.height,d=devicePixelRatio;bg(ctx,w,h,'#1d1440','#3a0ca3');
    const s=Math.min(w,h)*.30,gap=16*d,x0=w/2-s-gap/2,y0=h/2-s-gap/2+16*d;
    cols.forEach((c,i)=>{const x=x0+(i%2)*(s+gap),y=y0+Math.floor(i/2)*(s+gap);
      ctx.fillStyle=c;ctx.globalAlpha=lit===i?1:.55;ctx.beginPath();ctx.roundRect(x,y,s,s,26*d);ctx.fill();ctx.globalAlpha=1;
      ctx.lineWidth=lit===i?7*d:4*d;ctx.strokeStyle='#fff';ctx.stroke()});
    if(!running){text(ctx,'🎵',w/2,h*.34,90*d);text(ctx,'Mira y repite los colores',w/2,h*.48,24*d)}
  }
  function beep(i){try{const a=new(window.AudioContext||window.webkitAudioContext)(),o=a.createOscillator(),g=a.createGain();o.frequency.value=[392,494,587,784][i];o.connect(g);g.connect(a.destination);g.gain.value=.12;o.start();o.stop(a.currentTime+.22)}catch(e){}}
  function show(){showing=true;let i=0;hud.textContent='👀 Mira…';
    const iv=setInterval(()=>{if(i>=seq.length){clearInterval(iv);lit=-1;showing=false;step=0;hud.textContent='👆 Tu turno · nivel '+seq.length;draw();return}
      lit=seq[i];beep(lit);draw();setTimeout(()=>{lit=-1;draw()},330);i++},560)}
  start.onclick=()=>{seq=[Math.floor(Math.random()*4)];running=true;start.style.display='none';draw();setTimeout(show,450)};
  draw();
  cv.onpointerdown=e=>{if(!running||showing)return;const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)*devicePixelRatio,y=(e.clientY-r.top)*devicePixelRatio;
    const w=cv.width,h=cv.height,d=devicePixelRatio,s=Math.min(w,h)*.30,gap=16*d,x0=w/2-s-gap/2,y0=h/2-s-gap/2+16*d;
    let idx=-1;cols.forEach((c,i)=>{const cx=x0+(i%2)*(s+gap),cy=y0+Math.floor(i/2)*(s+gap);if(x>cx&&x<cx+s&&y>cy&&y<cy+s)idx=i});
    if(idx<0)return;lit=idx;beep(idx);draw();setTimeout(()=>{lit=-1;draw()},220);
    if(idx===seq[step]){step++;if(step===seq.length){seq.push(Math.floor(Math.random()*4));hud.textContent='✅ Nivel '+seq.length;setTimeout(show,700)}}
    else{running=false;const stars=Math.max(1,seq.length-1);addStars(stars);hud.textContent=`🏁 Nivel ${seq.length} · +${stars} ⭐`;start.textContent='▶ Otra vez';start.style.display='block'}};
}

// 🍬 Alimenta a la rana: corta la cuerda (estilo Cut the Rope)
export function cutRope(app,back){
  const{cv,ctx,hud,start}=shell(app,'Alimenta a la rana','🍬',back);
  let candy,ropes,stars,level=1,running=false,trail=[],won=false,eatT=0,hearts=[];
  hud.textContent='Corta la cuerda y dale el caramelo a la rana';
  function setup(){
    const w=cv.width,h=cv.height;
    candy={x:w*.5,y:h*.30,vx:0,vy:0,r:34*devicePixelRatio};
    ropes=[{ax:w*.28,ay:h*.12,cut:false},{ax:w*.72,ay:h*.12,cut:false}];
    if(level>=3)ropes.push({ax:w*.5,ay:h*.08,cut:false});
    stars=[{x:w*.5,y:h*.52,got:false},{x:w*.36,y:h*.66,got:false},{x:w*.64,y:h*.66,got:false}];
    won=false;
  }
  function draw(){
    const w=cv.width,h=cv.height,d=devicePixelRatio;
    bg(ctx,w,h,'#fefae0','#faedcd');
    // Rana que abre la boca cuando el caramelo se acerca
    const nearFrog=running&&Math.hypot(w*.5-candy.x,h*.88-candy.y)<h*.30;
    const frogScale=eatT>0?1+Math.sin(eatT*18)*.12:(nearFrog?1.18:1);
    ctx.save();ctx.translate(w*.5,h*.92);ctx.scale(frogScale,frogScale);
    text(ctx,eatT>0?'😋':'🐸',0,0,86*d);ctx.restore();
    if(nearFrog&&eatT<=0)text(ctx,'👅',w*.5,h*.80,44*d);
    hearts=hearts.filter(ht=>{ht.y-=1.6*d;ht.life-=0.016;text(ctx,'💚',ht.x,ht.y,30*d);return ht.life>0});
    stars.forEach(s=>{if(!s.got)text(ctx,'⭐',s.x,s.y,40*d)});
    ropes.forEach(r=>{if(r.cut)return;ctx.strokeStyle='#8a5a2b';ctx.lineWidth=4*d;ctx.beginPath();ctx.moveTo(r.ax,r.ay);ctx.lineTo(candy.x,candy.y);ctx.stroke();
      ctx.fillStyle='#6c757d';ctx.beginPath();ctx.arc(r.ax,r.ay,10*d,0,7);ctx.fill()});
    if(eatT<=0||eatT>.55)text(ctx,'🍬',candy.x,candy.y+candy.r*.75,candy.r*1.7*(eatT>0?.55:1));
    ctx.strokeStyle='#ff4d5e';ctx.lineWidth=4*d;ctx.lineCap='round';ctx.beginPath();
    trail.forEach((p,i)=>i?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y));ctx.stroke();
    if(!running){text(ctx,'🍬',w/2,h*.34,90*d);text(ctx,'Desliza para cortar la cuerda',w/2,h*.48,24*d,'#1d1440')}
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
    stars.forEach(s=>{if(!s.got&&Math.hypot(s.x-candy.x,s.y-candy.y)<52*d){s.got=true;hud.textContent='⭐ ¡Estrella! Nivel '+level}});
    if(eatT>0)eatT-=dt;
    if(!won&&Math.hypot(w*.5-candy.x,h*.88-candy.y)<84*d){
      won=true;eatT=1.1;candy.x=w*.5;candy.y=h*.86;
      for(let k=0;k<8;k++)hearts.push({x:w*.5+(Math.random()-.5)*160*d,y:h*.82,life:1+Math.random()});
      const got=stars.filter(s=>s.got).length;const pts=got+2;addStars(pts);
      hud.textContent=`🐸 ¡Ñam! Nivel ${level} · ${got}⭐ · +${pts} estrellas`;
      level++;setTimeout(()=>{setup();hud.textContent='Nivel '+level+' · corta la cuerda'},1400);
    }
    if(candy.y>h+70&&!won){hud.textContent='😅 Se cayó. Otra vez…';setTimeout(setup,900);candy.y=-9999}
    draw();requestAnimationFrame(loop);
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

// 🧪 Ordena las bolas (estilo Ball Sort)
export function ballSort(app,back){
  const{cv,ctx,hud,start}=shell(app,'Ordena las bolas','🧪',back);
  const cols=['#ff4d5e','#2f9bff','#4ee06b','#ffd23f'];
  let tubes=[],sel=-1,moves=0,running=false;
  hud.textContent='Cada tubo, un solo color';
  function deal(){
    let balls=[];cols.forEach((c,i)=>{for(let k=0;k<4;k++)balls.push(i)});
    balls.sort(()=>Math.random()-.5);
    tubes=[];for(let t=0;t<4;t++)tubes.push(balls.slice(t*4,t*4+4));
    tubes.push([]);tubes.push([]);sel=-1;moves=0;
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
    if(!running){text(ctx,'🧪',w/2,h*.36,90*d);text(ctx,'Toca un tubo y luego otro',w/2,h*.50,24*d)}
  }
  function wonGame(){return tubes.slice(0,4).every(t=>t.length===4&&t.every(b=>b===t[0]))}
  start.onclick=()=>{deal();running=true;start.style.display='none';hud.textContent='0 movimientos';draw()};
  deal();draw();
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
      moves++;hud.textContent=moves+' movimientos';sel=-1;draw();
      if(wonGame()){running=false;const stars=moves<=14?6:moves<=20?5:4;addStars(stars);
        hud.textContent=`🏁 ¡Ordenado en ${moves}! +${stars} ⭐`;start.textContent='▶ Otra vez';start.style.display='block'}
    }else{sel=idx;draw()}
  };
}

// 🔢 2048 sencillo
export function game2048(app,back){
  const{cv,ctx,hud,start}=shell(app,'2048','🔢',back);
  let grid=[],score=0,running=false;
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
    if(!running){text(ctx,'🔢',w/2,h*.34,90*d);text(ctx,'Desliza para sumar hasta 2048',w/2,h*.48,24*d,'#776e65')}
  }
  function slide(row){let a=row.filter(Boolean);for(let i=0;i<3;i++)if(a[i]&&a[i]===a[i+1]){a[i]*=2;score+=a[i];a.splice(i+1,1)}while(a.length<4)a.push(0);return a}
  function move(dir){
    const before=grid.join(',');
    for(let i=0;i<4;i++){
      let idx=dir==='left'?[0,1,2,3].map(c=>i*4+c):dir==='right'?[3,2,1,0].map(c=>i*4+c):dir==='up'?[0,1,2,3].map(r=>r*4+i):[3,2,1,0].map(r=>r*4+i);
      const out=slide(idx.map(j=>grid[j]));idx.forEach((j,k)=>grid[j]=out[k]);
    }
    if(grid.join(',')!==before){add();hud.textContent=score+' pts';draw();
      if(grid.includes(2048)){hud.textContent='🏆 ¡2048! '+score+' pts';addStars(8)}
      else if(!grid.includes(0)){running=false;const stars=Math.max(1,Math.floor(score/300));addStars(stars);
        hud.textContent=`🏁 ${score} pts · +${stars} ⭐`;start.textContent='▶ Otra vez';start.style.display='block'}}
  }
  start.onclick=()=>{grid=Array(16).fill(0);score=0;add();add();running=true;start.style.display='none';hud.textContent='0 pts';draw()};
  grid=Array(16).fill(0);draw();
  let sx=0,sy=0;
  cv.onpointerdown=e=>{sx=e.clientX;sy=e.clientY};
  cv.onpointerup=e=>{if(!running)return;const dx=e.clientX-sx,dy=e.clientY-sy;
    if(Math.max(Math.abs(dx),Math.abs(dy))<24)return;
    move(Math.abs(dx)>Math.abs(dy)?(dx>0?'right':'left'):(dy>0?'down':'up'))};
}
