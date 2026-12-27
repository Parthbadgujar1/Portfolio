/* The two scenes share a heading, links and theme. Neither needs a network connection. */
(() => {
  const $ = id => document.getElementById(id);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const panorama = document.querySelector('.panorama');
  const topbar = document.querySelector('.topbar');
  const mode = $('view');
  const pause = $('sky-pause');
  const sky = $('sky');
  const ctx = sky.getContext('2d');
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
  function render() {
    if (!ctx || !w || !h) return;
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
    if(!ctx)return;
    const rect=sky.getBoundingClientRect();
    w=rect.width;h=rect.height;
    if (!w || !h) return;
    const density=Math.min(2,devicePixelRatio || 1,2400/w);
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
    if(!frame && running())frame=requestAnimationFrame(animate);
  }
  function sync(){
    pause.setAttribute('aria-label',(suspended?'Play':'Pause')+' landscape animation');
    pause.title=pause.getAttribute('aria-label');
    pause.classList.toggle('paused',suspended);
    panorama.classList.toggle('quiet',suspended);
    schedule();
  }
  mode.onclick=()=>{
    particles=!particles;
    panorama.classList.toggle('particle-view',particles);
    $('sculpture').hidden=!particles;
    pause.hidden=particles || !ctx;
    mode.querySelector('span').textContent=particles?'Landscape view':'Particle view';
    mode.setAttribute('aria-expanded',String(particles));
    window.dispatchEvent(new CustomEvent('sculpture',{detail:particles}));
    if(!particles){resize();schedule()}
    // Keep the chosen scene in sight even if the visitor has scrolled partway down.
    const top = Math.max(0, panorama.offsetHeight-innerHeight);
    if (scrollY>top+10 || (particles && top>scrollY+60)) {
      window.scrollTo({top,behavior:reduced.matches?'instant':'smooth'});
    }
  };
  pause.hidden=!ctx;
  pause.onclick=()=>{suspended=!suspended;sync()};
  reduced.addEventListener?.('change',()=>{suspended=reduced.matches;sync()});
  if('ResizeObserver'in window)new ResizeObserver(resize).observe(sky);
  else addEventListener('resize',resize);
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
