/* Two geometry buffers let the graphics card interpolate between consecutive
   mathematical surfaces. This code has no network or library dependencies. */
function createSurface(gl) {
  const vertex = `
    precision highp float;
    attribute vec4 positionA, positionB, normalA, normalB;
    uniform mat3 rotation;
    uniform vec2 screen, origin;
    uniform float radius, pixel, phase, blend, scatter, light;
    uniform mediump float thread;
    varying lowp vec4 tint;
    varying mediump float point;
    vec3 palette(float h) {
      vec3 a,b,c,d,e,f,g;
      if(light > 0.5) {
        a=vec3(216.,72.,8.); b=vec3(214.,46.,16.); c=vec3(205.,24.,71.);
        d=vec3(162.,25.,132.); e=vec3(107.,45.,187.); f=vec3(54.,68.,181.); g=vec3(16.,97.,181.);
      } else {
        a=vec3(255.,180.,102.); b=vec3(255.,110.,62.); c=vec3(255.,80.,107.);
        d=vec3(230.,82.,164.); e=vec3(157.,104.,255.); f=vec3(102.,138.,255.); g=vec3(104.,195.,255.);
      }
      float n=clamp(h*6.,0.,6.);
      vec3 rgb=mix(a,b,min(n,1.));
      rgb=mix(rgb,c,clamp(n-1.,0.,1.));
      rgb=mix(rgb,d,clamp(n-2.,0.,1.));
      rgb=mix(rgb,e,clamp(n-3.,0.,1.));
      rgb=mix(rgb,f,clamp(n-4.,0.,1.));
      return mix(rgb,g,clamp(n-5.,0.,1.))/255.;
    }
    void main() {
      vec4 v=mix(positionA,positionB,blend);
      vec4 normal=mix(normalA,normalB,blend);
      vec3 p=rotation*v.xyz;
      vec3 N=rotation*normal.xyz;
      float rnd=v.w;
      float wave=sin(phase*1.36+dot(v.xyz,vec3(.95,-.54,-.36)));
      vec2 xy=p.xy*(1.+.035*p.z);
      float depth=clamp(.51+p.z*.225,0.,1.);
      float intensity=clamp(.65*N.z-.44*N.y+.39,0.,1.);
      float hue=.44+p.x*.115+p.y*.092-p.z*.056+.065*wave;
      float alpha=(.2+.8*depth)*(.13+.7*intensity+.085*(1.+wave))*(.68+.32*rnd);
      float diam=pixel*(.48+.38*depth+.18*intensity+.27*rnd+.15*normal.w);
      if(normal.w < -.5) {
        xy=p.xy+vec2(sin(rnd*457.+phase*.53),cos(rnd*312.+phase*.66))*.12;
        alpha=(.16+.63*rnd)*(.72+.28*sin(phase*1.9+rnd*442.))*.65;
        diam=pixel*(.4+rnd)*.66;
        hue=.47+p.x*.098+p.y*.085;
      }
      alpha*=mix(1.7,1.52,light);
      if(thread>.5) {
        alpha=mix(.14,.28,normal.w)*(1.-min(1.,scatter*8.));
        hue=.48+xy.x*.114+xy.y*.09;
      } else if(scatter>0.) {
        xy+=vec2(rnd-.5,sin(rnd*534.)) * vec2(3.,1.28)*scatter;
      }
      vec2 pos=(origin+radius*xy)/screen*2.-1.;
      gl_Position=vec4(pos.x,-pos.y,0.,1.);
      gl_PointSize=max(1.,diam*1.42);
      point=gl_PointSize;
      tint=vec4(palette(hue),clamp(alpha*min(1.,diam),0.,1.));
    }`;
  const fragment = `
    precision mediump float;
    uniform mediump float thread;
    varying lowp vec4 tint;
    varying mediump float point;
    void main() {
      float a=tint.a;
      if(thread<.5) {
        float r=length(gl_PointCoord-.5);
        a*=1.-smoothstep(max(.05,.5-.9/point),.51,r);
      }
      gl_FragColor=vec4(tint.rgb,a);
    }`;
  function compile(type,code) {
    const shader=gl.createShader(type);
    gl.shaderSource(shader,code);
    gl.compileShader(shader);
    if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(shader));
    return shader;
  }
  const program=gl.createProgram();
  gl.attachShader(program,compile(gl.VERTEX_SHADER,vertex));
  gl.attachShader(program,compile(gl.FRAGMENT_SHADER,fragment));
  gl.linkProgram(program);
  if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);
  const a=gl.createBuffer(),b=gl.createBuffer(),lines=gl.createBuffer();
  const loc={};
  for(const name of ['rotation','screen','origin','radius','pixel','phase','blend','scatter','light','thread']){
    loc[name]=gl.getUniformLocation(program,name);
  }
  gl.enable(gl.BLEND);
  gl.clearColor(0,0,0,0);
  let length=0,stitches=0;
  function upload(buffer,data,suffix) {
    gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
    gl.bufferData(gl.ARRAY_BUFFER,data,gl.STATIC_DRAW);
    for(const [name,offset] of [['position',0],['normal',16]]) {
      const attrib=gl.getAttribLocation(program,name+suffix);
      gl.enableVertexAttribArray(attrib);
      gl.vertexAttribPointer(attrib,4,gl.FLOAT,false,32,offset);
    }
  }
  return {
    prepare(from,to,rings,sides) {
      upload(a,from,'A');upload(b,to,'B');
      const path=[];
      for(let j=0;j<sides;j+=4){
        for(let i=0;i<rings;i++)path.push(i*sides+j,((i+1)%rings)*sides+j);
      }
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,lines);
      gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(path),gl.STATIC_DRAW);
      stitches=path.length;
      length=to.length/8;
    },
    render(w,h,rotation,center,radius,pixel,phase,blend,scatter,light) {
      if(gl.isContextLost())return;
      gl.viewport(0,0,w,h);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.blendFuncSeparate(gl.SRC_ALPHA,light?gl.ONE_MINUS_SRC_ALPHA:gl.ONE,gl.ONE,light?gl.ONE_MINUS_SRC_ALPHA:gl.ONE);
      gl.uniformMatrix3fv(loc.rotation,false,rotation);
      gl.uniform2f(loc.screen,w,h);
      gl.uniform2f(loc.origin,w*.5,h*center);
      gl.uniform1f(loc.radius,radius);
      gl.uniform1f(loc.pixel,pixel);
      gl.uniform1f(loc.phase,phase);
      gl.uniform1f(loc.blend,blend);
      gl.uniform1f(loc.scatter,scatter);
      gl.uniform1f(loc.light,light?1:0);
      gl.uniform1f(loc.thread,0);
      gl.drawArrays(gl.POINTS,0,length);
      gl.uniform1f(loc.thread,1);
      gl.drawElements(gl.LINES,stitches,gl.UNSIGNED_SHORT,0);
    }
  };
}
/* Parametric art. The same geometry drives WebGL and the lighter Canvas fallback. */
function startParticleStudio() {
  const $ = id => document.getElementById(id);
  let el = $('field'), gpu, gl, ctx;
  try {
    gl=el.getContext('webgl',{alpha:true,antialias:false,depth:false,stencil:false,powerPreference:'low-power'});
    if (gl && gl.createProgram) gpu=createSurface(gl);
  } catch {
    // A canvas already given a GL context needs a fresh surface for a 2D fallback.
    const copy=el.cloneNode(false);
    el.replaceWith(copy);
    el=copy;
  }
  if(!gpu)ctx=el.getContext('2d');
  if(!gpu && !ctx){
    el.replaceWith(Object.assign(document.createElement('img'),{src:'images/web-portfolio.svg',alt:'Trefoil knot'}));
    for (const id of ['next','prev','motion']) $(id).hidden=true;
    return;
  }
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  const names=['Trefoil knot','Twisted loop','Orbit weave'];
  const {sin,cos,hypot,PI,min,max,floor,exp} = Math, TAU=2*PI;
  const clamp=v=>min(1,max(0,v)), smooth=v=>v*v*(3-2*v);
  const mix=(x,y,t)=>x+(y-x)*t;
  let mode=0, tilt=.17, spin=-.15, phase=0, px=0, py=0, pointer=null;
  let paused=reduce.matches,pending=0,visible=true,last=0,scatter=0,light=false;
  let width,height,density,rings,sides,size,cloud,previous,part=1;
  let center=.521,scale=1,angle=-.31,startCenter=center,startScale=scale,startAngle=angle;
  let vx=0,vy=0,moved=0,held=false,modal=false,dirty=false;
  const matrix=new Float32Array(9);
  const norm=a=>{const r=hypot(...a);return a.map(v=>v/r)};
  const cross=([x,y,z],[a,b,c])=>[y*c-z*b,z*a-x*c,x*b-y*a];
  function curve(t) {
    if(mode===1)return [2.4*cos(t),1.85*sin(2*t),1.35*sin(t)];
    if(mode===2)return [(1.98+.84*cos(5*t))*cos(2*t),(1.98+.84*cos(5*t))*sin(2*t),1.24*sin(5*t)];
    return [sin(t)+2*sin(2*t),cos(t)-2*cos(2*t),1.22*sin(3*t)];
  }
  function geometry() {
    // One deterministic sample sequence gives corresponding vertices on all forms.
    let seed=127;
    const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
    const total=rings*sides;
    const map=new Float32Array((total+Math.ceil(total/11))*8);
    let at=0,mist=total*8;
    for(let i=0;i<rings;i++) {
      const t=TAU*i/rings, c=curve(t), before=curve(t-.001);
      const n=norm(curve(t+.001).map((v,j)=>v-before[j]));
      const a=norm(cross(n,[0,0,1])),b=cross(a,n);
      const R=mode===2 ? .475:mode===1 ? .79:.76;
      for(let j=0;j<sides;j++){
        const v=TAU*(j/sides+i/rings)+.35*sin(3*t);
        const u=cos(v),w=sin(v);
        const nx=a[0]*u+b[0]*w,ny=a[1]*u+b[1]*w,nz=a[2]*u+b[2]*w;
        const r=R*(1+.085*sin(t*3+1.5)+.036*cos(v*5+4*t)+.014*random());
        map[at++]=c[0]+r*nx;map[at++]=c[1]+r*ny;map[at++]=c[2]+r*nz;
        map[at++]=random();map[at++]=nx;map[at++]=ny;map[at++]=nz;map[at++]=j%8===0?1:0;
        if((i*sides+j)%11===0) {
          const d=r+.98*random()**3;
          map[mist++]=c[0]+d*nx;map[mist++]=c[1]+d*ny;map[mist++]=c[2]+d*nz;
          map[mist++]=random();mist+=3;map[mist++]=-1;
        }
      }
    }
    return map;
  }
  function currentGeometry() {
    if(part>=1)return cloud;
    const t=smooth(part);
    return cloud.map((v,i)=>mix(previous[i],v,t));
  }
  function resize(){
    const b=el.getBoundingClientRect();
    if(!b.width || !b.height)return;
    const small=b.width<540;
    density=min(devicePixelRatio||1,2);
    const w=Math.round(b.width*density), h=Math.round(b.height*density);
    if(w===width && h===height)return;
    width=el.width=w;height=el.height=h;
    size=min(width/7.9,height/7.8);
    const count=gpu?(small?324:474):(small?220:320);
    if(rings!==count){
      rings=count;
      sides=gpu?(small?57:80):(small?40:54);
      part=1;
      previous=cloud=geometry();
      gpu?.prepare(previous,cloud,rings,sides);
    }
    draw();
  }
  function draw(){
    if(!cloud || held)return;
    const t=smooth(part);
    center=mix(startCenter,mode===0 ? .521:.5,t);
    scale=mix(startScale,mode===1?1.115:mode===2?1.07:1,t);
    angle=mix(startAngle,mode===0?-.31:-.19,t);
    const ca=cos(angle+.115*sin(phase*.45)),sa=sin(angle+.115*sin(phase*.45));
    const cb=cos(tilt+.24*sin(phase*.63)),sb=sin(tilt+.24*sin(phase*.63));
    const cc=cos(spin+.23*sin(phase*.49)),sc=sin(spin+.23*sin(phase*.49));
    matrix.set([ca*cc-sa*sb*sc,sa*cc+ca*sb*sc,-cb*sc,-sa*cb,ca*cb,sb,ca*sc+sa*sb*cc,sa*sc-ca*sb*cc,cb*cc]);
    const pixel=max(.94,size*(gpu ? .023*474/rings : .032*320/rings));
    const spread=scatter+.085*sin(part*PI);
    if(gpu)gpu.render(width,height,matrix,center,scale*size,pixel,phase,t,spread,light);
    else drawCanvas(pixel,t,spread);
  }
  // Canvas uses a precomputed palette and a smaller sample, retaining the same controls.
  const palettes=[
    [[255,180,102],[255,110,62],[255,80,107],[230,82,164],[157,104,255],[102,138,255],[104,195,255]],
    [[216,72,8],[214,46,16],[205,24,71],[162,25,132],[107,45,187],[54,68,181],[16,97,181]]
  ].map(base=>Array.from({length:48},(_,index)=>{
    const x=index/47*(base.length-1), a=min(base.length-2,floor(x));
    return 'rgb('+base[a].map((v,k)=>Math.round(mix(v,base[a+1][k],x-a))).join(',')+')';
  }));
  function palette(){
    const next=document.documentElement.dataset.theme==='light';
    if(next===light)return;
    light=next;draw();
  }
  const frames=new Float32Array(35000);
  let interpolated;
  function drawCanvas(pixel,t,spread) {
    const [xx,yx,zx,xy,yy,zy,xz,yz,zz]=matrix;
    const colors=palettes[light?1:0],cx=width*.5,cy=height*center,r=scale*size;
    let points=cloud;
    if(t<1){
      if(interpolated?.length!==cloud.length)interpolated=new Float32Array(cloud.length);
      for(let i=0;i<cloud.length;i++)interpolated[i]=mix(previous[i],cloud[i],t);
      points=interpolated;
    }
    ctx.clearRect(0,0,width,height);
    ctx.globalCompositeOperation=light?'source-over':'lighter';
    for(let i=0;i<points.length;i+=8){
      const x=points[i],y=points[i+1],z=points[i+2],rnd=points[i+3];
      const nx=points[i+4],ny=points[i+5],nz=points[i+6],fibre=points[i+7];
      const u=xx*x+xy*y+xz*z,v=yx*x+yy*y+yz*z,d=zx*x+zy*y+zz*z;
      const normal=zx*nx+zy*ny+zz*nz,side=yx*nx+yy*ny+yz*nz;
      const wave=sin(phase*1.36+x*.95-y*.54-z*.36);
      let X=u*(1+.035*d),Y=v*(1+.035*d);
      const depth=clamp(.51+d*.225);
      const hue=clamp(.44+u*.115+v*.092-d*.056+.065*wave);
      const bright=clamp(.65*normal-.44*side+.39);
      let alpha=(.2+.8*depth)*(.13+.7*bright+.085*(1+wave))*(.68+.32*rnd);
      let len=pixel*(.48+.38*depth+.18*bright+.27*rnd+.15*fibre);
      if(fibre<0){
        X=u+sin(rnd*457+phase*.53)*.12;Y=v+cos(rnd*312+phase*.66)*.12;
        alpha=(.16+.63*rnd)*(.72+.28*sin(phase*1.9+rnd*442))*.65;
        len=pixel*(.4+rnd)*.66;
      }
      if(spread>.001){X+=(rnd-.5)*spread*3;Y+=sin(rnd*534)*spread*1.28}
      X=X*r+cx;Y=Y*r+cy;
      if(fibre>=0){frames[i/4]=X;frames[i/4+1]=Y}
      ctx.fillStyle=colors[floor(47*hue)];
      ctx.globalAlpha=clamp(alpha*(light?1.4:1.55));
      ctx.fillRect(X-len*.5,Y-len*.5,len,len);
    }
    ctx.lineWidth=max(.55,density*.5);
    for(let j=0;j<sides;j+=4){
      for(let i=0;i<rings;i+=12){
        const id=(i*sides+j)*2;
        ctx.strokeStyle=colors[floor(47*clamp(.48+.114*(frames[id]-cx)/r+.09*(frames[id+1]-cy)/r))];
        ctx.globalAlpha=(j%8===0 ? .38:.17)*(1-clamp(spread*5));
        ctx.beginPath();ctx.moveTo(frames[id],frames[id+1]);
        for(let l=i+1;l<=min(i+12,rings);l++){
          const idx=((l%rings)*sides+j)*2;
          ctx.lineTo(frames[idx],frames[idx+1]);
        }
        ctx.stroke();
      }
    }
    ctx.globalAlpha=1;
    ctx.globalCompositeOperation='source-over';
  }
  function running(){return visible && !modal && !document.hidden && !held && (!paused || scatter>0 || dirty)}
  function schedule(){if(!pending && running())pending=requestAnimationFrame(loop)}
  function loop(now){
    pending=0;
    if(!running()){last=0;return}
    const elapsed=last?now-last:16.67;
    if(dirty || elapsed >= (gpu?14:31) || !last){
      const dt=min(.055,max(0,elapsed/1000));
      dirty=false;last=now;
      if(!paused){
        phase+=dt;
        if(pointer===null){
          const decay=exp(-5.3*dt);
          spin+=vx*(1-decay)/5.3;tilt+=vy*(1-decay)/5.3;vx*=decay;vy*=decay;
        }
      }
      if(part<1)part=min(1,part+dt/.82);
      if(scatter){scatter*=exp(-4.8*dt);if(scatter<.002)scatter=0}
      draw();
    }
    schedule();
  }
  function toggle(stop){
    paused=stop;
    vx=vy=0;
    if(stop && (scatter || part<1)){scatter=0;part=1;draw()}
    $('motion').classList.toggle('still',paused);
    $('motion').setAttribute('aria-label',paused?'Play animation':'Pause animation');
    schedule();
  }
  function change(delta){
    mode=(mode+delta+names.length)%names.length;
    $('form').textContent=names[mode];$('fig').textContent='Fig. 0'+(mode+1);
    if(!cloud){resize();return}
    previous=currentGeometry();cloud=geometry();
    gpu?.prepare(previous,cloud,rings,sides);
    startAngle=angle;startCenter=center;startScale=scale;
    part=paused||reduce.matches?1:0;scatter=0;vx=vy=0;
    if(part===1)draw();
    schedule();
  }
  function disperse(){
    if(!reduce.matches && !paused){scatter=1.15;schedule()}
    else {spin+=.5;draw()}
  }
  $('prev').onclick=()=>change(-1);$('next').onclick=()=>change(1);
  $('motion').onclick=()=>toggle(!paused);
  el.addEventListener('pointerdown',e=>{
    if(!e.isPrimary || e.button!==0)return;
    el.setPointerCapture(e.pointerId);pointer=e.pointerId;
    px=e.clientX;py=e.clientY;vx=vy=0;moved=e.timeStamp;
  });
  el.addEventListener('pointermove',e=>{
    if(e.pointerId!==pointer)return;
    const dx=(e.clientX-px)*.011,dy=(e.clientY-py)*.011;
    spin+=dx;tilt+=dy;px=e.clientX;py=e.clientY;
    if(!paused && !reduce.matches){
      const dt=max(.008,((e.timeStamp-moved)||16)/1000);
      vx=mix(vx,min(4,max(-4,dx/dt)),.45);
      vy=mix(vy,min(4,max(-4,dy/dt)),.45);
    }
    moved=e.timeStamp;dirty=true;schedule();
  });
  function release(e){
    if(!e || e.type==='pointercancel' || e.timeStamp-moved>80)vx=vy=0;
    pointer=null;
  }
  el.onlostpointercapture=release;
  el.onpointercancel=release;
  el.ondblclick=disperse;
  el.onkeydown=e=>{
    if(e.key==='Enter'){disperse();return}
    if(!['ArrowUp','ArrowDown','ArrowRight','ArrowLeft'].includes(e.key))return;
    e.preventDefault();vx=vy=0;
    spin+=e.key==='ArrowRight' ? .2:e.key==='ArrowLeft'?-.2:0;
    tilt+=e.key==='ArrowUp'?-.2:e.key==='ArrowDown' ? .2:0;draw();
  };
  if(gpu) {
    el.addEventListener('webglcontextlost',e=>{e.preventDefault();held=true});
    el.addEventListener('webglcontextrestored',()=>{
      gpu=createSurface(gl);if(cloud)gpu.prepare(previous,cloud,rings,sides);
      held=false;draw();schedule();
    });
  }
  window.addEventListener('sculpture', e=>{visible=e.detail;if(visible){resize();schedule()}});
  window.addEventListener('palette',palette);
  document.addEventListener('visibilitychange',schedule);
  window.addEventListener('portfolio-modal',event=>{modal=event.detail;schedule()});
  reduce.addEventListener?.('change',()=>toggle(reduce.matches));
  if(typeof ResizeObserver==='function')new ResizeObserver(resize).observe(el);
  else window.addEventListener('resize',resize);
  if(typeof IntersectionObserver==='function')new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;schedule()}).observe(el);
  palette();resize();toggle(paused);
}

// Defer the WebGL context and geometry until the visitor chooses this scene.
if (document.getElementById('field').closest?.('[hidden]')) {
  window.addEventListener('sculpture', startParticleStudio, {once:true});
} else {
  startParticleStudio();
}
