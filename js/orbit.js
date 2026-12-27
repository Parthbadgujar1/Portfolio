/* The three scenes work locally. An inactive scene never owns an animation loop. */
(() => {
  const $ = id => document.getElementById(id);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const panorama = document.querySelector('.panorama');
  const topbar = document.querySelector('.topbar');
  const tabs = [...document.querySelectorAll('[data-scene]')];
  let scene = 'orbit';
  const map = $('starmap');
  let sky = map, ctx = sky.getContext('2d');
  const pause = $('sky-pause');
  let suspended = reduced.matches;
  let inView = true, modal = false, particles = false;
  let frame = 0, time = 0, last = 0, w = 0, h = 0;
  const isDay = () => document.documentElement.dataset.theme === 'light';
  const header = () => topbar.classList.toggle('scrolled', scrollY > 12);
  header();
  addEventListener('scroll',header,{passive:true});
  const local = new Intl.DateTimeFormat('en-GB',{hour:'2-digit',minute:'2-digit',timeZone:'Asia/Kolkata'});
  function tick(){
    const date = new Date();
    $('clock').dateTime = date.toISOString();
    $('clock').textContent = local.format(date) + ' IST';
  }
  tick();setInterval(tick,15000);

  // Gliding birds alternate longer still stretches with short wing strokes.
  const flock = [[0,0,1],[-44,20,.85],[-78,43,.59],[-117,56,.7],[-32,-18,.72],[-89,-34,.59],[-137,-41,.42]];
  const {sin,cos,PI}=Math;
  // Fixed positions, depth-dependent drift and a pair of occasional meteor trails.
  // Coordinates are continuous when animation is paused and restarted.
  let aimX=0,aimY=0,dx=0,dy=0;
  panorama.addEventListener('pointermove',e=>{
    if(scene!=='orbit'||e.pointerType!=='mouse'||suspended)return;
    const rect=panorama.getBoundingClientRect();
    aimX=2*((e.clientX-rect.left)/rect.width)-1;
    aimY=2*((e.clientY-rect.top)/rect.height)-1;
  },{passive:true});
  panorama.addEventListener('pointerleave',()=>{aimX=0;aimY=0});
  function drawStars(){
    const day=isDay();
    dx+=(aimX-dx)*.09;dy+=(aimY-dy)*.09;
    ctx.clearRect(0,0,w,h);
    const count=Math.min(160,Math.floor(w*h/6000));
    for(let i=1;i<=count;i++){
      const z=1+(i*7%13)/3;
      const x=(i*.618034%1)*w+dx*z*2+sin(i*2+time*.29)*z;
      const y=(i*.414214%1)*h+dy*z*2+cos(i*5+time*.24)*z;
      if(w>710 && x>w*.65 || w<=710 && y>h*.6) continue;
      const r=(.52+(i%7)/11);
      ctx.globalAlpha=(day?.26:.54)*(.68+.32*cos(i+time*1.7));
      ctx.fillStyle=day?'#007bbc':(i%4?'#9bd7ff':'#e8faff');
      ctx.beginPath();ctx.arc(x,y,r,0,PI*2);ctx.fill();
      if(i%13===0){
        ctx.fillRect(x-3.3,y-.52,6.6,1.04);
        ctx.fillRect(x-.52,y-3.3,1.04,6.6);
      }
    }
    const t=(time+6)%10;
    if(t<1.5){
      const x=w*(.47-t*.18),y=h*(.05+t*.19);
      const length=Math.min(w*.1,115);
      const tail=ctx.createLinearGradient(x,y,x+length,y-length*.52);
      const color=day?'#008edb':'#93eaff';
      tail.addColorStop(0,color);tail.addColorStop(1,color+'00');
      ctx.globalAlpha=.58*sin(t*PI/1.5);
      ctx.strokeStyle=tail;ctx.lineWidth=1.4;ctx.beginPath();
      ctx.moveTo(x,y);ctx.lineTo(x+length,y-length*.52);ctx.stroke();
    }
    ctx.globalAlpha=1;
  }

  function render() {
    if (!ctx || !w || !h || particles) return;
    if(scene==='orbit'){drawStars();return}
    const day = isDay();
    const k=w/1817;
    ctx.clearRect(0,0,w,h);
    if (!day) {
      for (let i=1;i<=98;i++){
        const x=(.11+(i*.414214)%.8)*w, y=((i*.2387)%.43)*h;
        ctx.globalAlpha=.38+.28*sin(time*1.4+i*64);
        ctx.fillStyle=i%7?'#fff6d5':'#ffbd88';
        const r=(.6+(i%5)*.27)*Math.max(.65,k);
        ctx.fillRect(x,y,r,r);
      }
    }
    ctx.globalAlpha=1;
    const x0=w*(.59+.038*sin(time*.24));
    const y0=h*(.254+.031*cos(time*.35));
    for(let i=0;i<flock.length;i++){
      const [dx,dy,size]=flock[i];
      const beat=(time+i*1.75)%7;
      const flap=sin(time*(6.4+i*.21)+i*2.3)*Math.min(1,Math.max(0,(sin(beat/7*PI*2)-.23)*2.7));
      const reach=13.5+1.2*flap, rise=-5.5+6.4*flap;
      ctx.save();
      ctx.translate(x0+(dx+7*sin(time*.65+i))*k,y0+(dy+5*sin(time*.79+i))*k);
      ctx.rotate(-.17+.15*cos(i*1.9+time*.6));ctx.scale(k*size,k*size);
      ctx.fillStyle=day?'#221e19':'#cfd6df';
      ctx.globalAlpha=(day?.88:.69)*(.72+.28*size);
      ctx.beginPath();
      ctx.moveTo(-reach,rise);
      ctx.quadraticCurveTo(-4,rise-1,0,-1.1);
      ctx.quadraticCurveTo(4,rise-3,reach+1,rise-2);
      ctx.quadraticCurveTo(4,rise+1,1,1);
      ctx.lineTo(.4,2.2);ctx.lineTo(-1,1);ctx.quadraticCurveTo(-6,rise+1,-reach,rise);
      ctx.fill();ctx.restore();
    }
  }
  function resize(){
    if(!ctx || particles)return;
    const rect=sky.getBoundingClientRect();
    w=rect.width;h=rect.height;
    if (!w || !h) return;
    const density=Math.min(1.75,devicePixelRatio || 1,2200/w);
    sky.width=Math.round(w*density);sky.height=Math.round(h*density);
    ctx.setTransform(density,0,0,density,0,0);render();
  }
  function running(){return ctx && !suspended && inView && !modal && !particles && !document.hidden}
  function animate(now){
    frame=0;
    if(!running()){last=0;return}
    if(!last || now-last>=40){
      time+=last?Math.min(90,now-last)/1000:0;
      last=now;render();
    }
    schedule();
  }
  function schedule(){
    panorama.classList.toggle('resting',document.hidden || !inView || modal || suspended);
    if(!frame && running())frame=requestAnimationFrame(animate);
  }
  function sync(){
    pause.setAttribute('aria-label',(suspended?'Play':'Pause')+' scene animation');
    pause.title=pause.getAttribute('aria-label');
    pause.classList.toggle('paused',suspended);
    panorama.classList.toggle('quiet',suspended);
    schedule();
  }
  function setScene(name) {
    if (scene === name || !tabs.some(tab => tab.dataset.scene === name)) return;
    const previous = scene;
    scene=name;
    particles=scene==='particle';
    for(const tab of tabs) {
      const active=tab.dataset.scene===scene;
      tab.setAttribute('aria-pressed',String(active));
      panorama.classList.toggle(tab.dataset.scene+'-view',active);
    }
    $('sculpture').hidden=!particles;
    $('cockpit').hidden=name!=='orbit';
    sky=scene==='orbit' ? map : $('sky');
    ctx=sky.getContext('2d');
    pause.hidden=particles || !ctx;
    if(particles || previous==='particle') {
      window.dispatchEvent(new CustomEvent('sculpture',{detail:particles}));
    }
    window.dispatchEvent(new CustomEvent('scene',{detail:scene}));
    if(!particles){last=0;resize();sync()}
    // A tall mobile scene can grow or shrink. Keep the controls within reach.
    const top = Math.max(0,panorama.offsetHeight-innerHeight);
    if (scrollY>top+10 || top>scrollY+60) {
      window.scrollTo({top,behavior:reduced.matches?'instant':'smooth'});
    }
  }
  for(const tab of tabs) tab.onclick=()=>setScene(tab.dataset.scene);
  pause.hidden=!ctx;
  pause.onclick=()=>{suspended=!suspended;sync()};
  reduced.addEventListener?.('change',()=>{suspended=reduced.matches;sync()});
  if('ResizeObserver' in window){
    const observer=new ResizeObserver(resize);
    observer.observe(map);observer.observe($('sky'));
  }else addEventListener('resize',resize);
  if('IntersectionObserver' in window)new IntersectionObserver(([entry])=>{
    inView=entry.isIntersecting;schedule();
  }).observe(panorama);
  window.addEventListener('palette',render);
  document.addEventListener('visibilitychange',schedule);
  window.addEventListener('portfolio-modal',e=>{modal=e.detail;schedule()});
  resize();sync();

  const paths={
    recruiters:['Selected work','I’m looking for remote roles in machine learning and data science.','Experience','#experience'],
    students:['Learn by doing','Start with a small experiment, then follow the same idea through my code and books.','Both books','#writing'],
    collaborators:['Build with me','These are the questions I’m working on. Pick one to see the prototype and how we could test it.','Get in touch','#contact']
  };
  const buttons=Array.from(document.querySelectorAll('[data-audience]'));
  function select(key) {
    for (const button of buttons){
      const selected=button.dataset.audience===key;
      button.setAttribute('aria-pressed',String(selected));
      $(button.dataset.audience).hidden=!selected;
    }
    const [heading,intro,label,href]=paths[key];
    $('path-heading').textContent=heading;
    $('path-intro').textContent=intro;
    $('path-jump').querySelector('span').textContent=label;
    $('path-jump').href=href;
    if(!reduced.matches && Element.prototype.animate){
      Array.from($(key).children).forEach((card,i)=>{
        card.animate([{opacity:.38,transform:'translateY(10px)'},{opacity:1,transform:'translateY(0)'}],
        {duration:330,delay:i*45,easing:'ease-out',fill:'backwards'});
      });
    }
  }
  buttons.forEach(button=>button.onclick=()=>select(button.dataset.audience));

  // The exercise uses an invented four-week series. No model or API call is needed.
  const money=new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',minimumFractionDigits:0,maximumFractionDigits:2});
  function forecast(){
    const last=Number($('expense').value);
    const data=[900,1000,1100,last].sort((a,b)=>a-b);
    const average=(3000+last)/4, median=(data[1]+data[2])/2;
    $('amount').textContent=money.format(last);
    $('expense').setAttribute('aria-valuetext',money.format(last));
    $('average').textContent=money.format(average);
    $('median').textContent=money.format(median);
    $('avg-bar').style.width=(average/2250*100)+'%';
    $('med-bar').style.width=(median/2250*100)+'%';
    $('explain').textContent=last>1100?'Once week four exceeds ₹1,100, the middle pair stays at ₹1,000 and ₹1,100. Only the mean keeps rising.':
      last<900?'Below ₹900, the middle pair stays at ₹900 and ₹1,000. The median stays at ₹950.':
      'Week four falls between ₹900 and ₹1,100. It’s one of the middle two values, so it affects both forecasts.';
  }
  $('expense').oninput=forecast;
  $('reset-example').onclick=()=>{$('expense').value='3000';forecast()};
  forecast();
})();
