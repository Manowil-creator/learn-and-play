import { addStars } from './progress.js';

function shell(app,title,icon,back){
  app.innerHTML=`<section class="mission"><div class="mission-head"><h2>${icon} ${title}</h2><div class="game-tools"><button id="exit-game">✕ Salir</button></div></div>
  <div style="position:relative;width:100%;height:min(74vh,660px);border-radius:1.5rem;overflow:hidden;box-shadow:0 18px 40px rgba(20,33,61,.25);background:#1d1440;touch-action:none;user-select:none;-webkit-user-select:none">
  <canvas id="cv" style="width:100%;height:100%;display:block"></canvas>
  <div id="hud" style="position:absolute;top:12px;left:50%;transform:translateX(-50%);background:#1d1440;color:#ffd23f;font-family:'Lilita One',system-ui;font-size:1.25rem;padding:.4rem 1.1rem;border-radius:999px;border:3px solid #ffd23f;white-space:nowrap"></div>
  <button id="start" style="position:absolute;left:50%;top:62%;transform:translate(-50%,-50%);background:#4ee06b;color:#1d1440;border:4px solid #1d1440;border-radius:999px;font-family:'Lilita One',system-ui;font-size:1.8rem;padding:.7rem 2.4rem;box-shadow:0 6px 0 #1d1440;cursor:pointer">▶ START</button>
  </div></section>`;
  app.querySelector('#exit-game').onclick=back;
  const cv=app.querySelector('#cv'),ctx=cv.getContext('2d');
  function resize(){const r=cv.parentElement.getBoundingClientRect();cv.width=r.width*devicePixelRatio;cv.height=r.height*devicePixelRatio}
  resize();addEventListener('resize',resize);
  return{cv,ctx,hud:app.querySelector('#hud'),start:app.querySelector('#start')};
}
function bg(ctx,w,h,c1,c2){const g=ctx.createLinearGradient(0,0,0,h);g.addColorStop(0,c1);g.addColorStop(1,c2);ctx.fillStyle=g;ctx.fillRect(0,0,w,h)}
function text(ctx,t,x,y,size,col='#fff'){ctx.fillStyle=col;ctx.font=`${size}px 'Lilita One',system-ui`;ctx.textAlign='center';ctx.fillText(t,x,y)}

// 🍉 Corta la fruta: un solo gesto, deslizar
export function fruitSlice(app,back){
  const{cv,ctx,hud,start}=shell(app,'Corta la fruta','🍉',back);
  const fruits=['🍉','🍎','🍊','🍓','🍍','🥝','🍑'];
  let items=[],score=0,lives=3,running=false,last=0,spawn=0,trail=[];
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
      ctx.strokeStyle='#ffd23f';ctx.lineWidth=5*d;ctx.lineCap='round';ctx.beginPath();
      trail.forEach((p,i)=>i?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y));ctx.stroke();
    }
    if(running)requestAnimationFrame(draw);
  }
  function end(){running=false;const stars=Math.max(1,Math.floor(score/6));addStars(stars);hud.textContent=`🏁 ${score} pts · +${stars} ⭐`;start.textContent='▶ Otra vez';start.style.display='block'}
  start.onclick=()=>{items=[];score=0;lives=3;running=true;last=performance.now();start.style.display='none';hud.textContent='0 pts · ⭕⭕⭕';requestAnimationFrame(draw)};
  requestAnimationFrame(draw);
  cv.onpointermove=e=>{if(!running)return;const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)*devicePixelRatio,y=(e.clientY-r.top)*devicePixelRatio;
    trail.push({x,y});if(trail.length>14)trail.shift();
    items=items.filter(it=>{if(Math.hypot(it.x-x,it.y-y)<58*devicePixelRatio){
      if(it.bomb){lives--;score=Math.max(0,score-5);if(lives<=0)end()}else score++;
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
