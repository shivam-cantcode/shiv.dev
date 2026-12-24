/* Persistent gallery for the portfolio's Barba shell. Media loads on entry only. */
(() => {
  const works = [
    ['Higanbana','red spider lilies · python / numba'],
    ['Abyss','drifting medusae · canvas'],
    ['Sakura','wind through the branches · canvas']
  ];
  const dialog=document.createElement('dialog');
  dialog.id='misprints';
  dialog.setAttribute('aria-label','Misprints, a collection of moving artworks');
  dialog.setAttribute('data-lenis-prevent','');
  dialog.innerHTML=`
    <canvas aria-hidden="true"></canvas><div class="art-shade"></div>
    <div class="art-header">
      <button class="leave">← return<span class="return-label"> to reality</span></button>
      <div><button class="replay">replay</button><button class="play"></button></div>
    </div>
    <aside class="lily-note" role="status" hidden></aside>
    <div class="art-footer"><div aria-live="polite"><h2></h2><p></p></div>
    <div class="art-select" role="group" aria-label="Other artworks"></div></div>`;
  document.body.append(dialog);
  const $=s=>dialog.querySelector(s);
  const screen=$('canvas'), ctx=screen.getContext('2d',{alpha:false});
  const thumb=document.createElement('canvas'), tiny=thumb.getContext('2d',{willReadFrequently:true});
  const movie=document.createElement('video'), cover=new Image();
  movie.defaultMuted=true;movie.playsInline=true;movie.muted=true;movie.loop=true;
  const tau=2*Math.PI, sin=Math.sin, cos=Math.cos;
  const random=i=>Math.abs(sin(i*405.29+1.3)*7891)%1;
  let w,h,active=0,paused=false,elapsed=0,last=0,raf=0,timer=0,door,from=[],gesture;
  function lily(){
    const c=document.querySelector('.lily-door canvas');
    if(!c)return;
    const g=c.getContext('2d');g.clearRect(0,0,260,300);
    g.strokeStyle=g.fillStyle='#d52b19';g.lineCap='round';
    g.beginPath();g.moveTo(106,287);g.quadraticCurveTo(141,194,126,144);g.lineWidth=6;g.stroke();
    for(let i=0;i<26;i++){
      const x=23+210*random(i),y=13+72*random(i+82);
      g.beginPath();g.moveTo(126,150);g.quadraticCurveTo(125+(x-125)*1.13,111,x,y);g.lineWidth=2.5;g.stroke();
      g.beginPath();g.ellipse(x,y,6,3,x/50,0,tau);g.fill();
      g.save();g.translate(125,148);g.rotate(.1+i*2.4);
      g.scale(.55+.53*random(i+4),.72);g.beginPath();
      g.moveTo(0,0);g.bezierCurveTo(25,-62,122,-47,90,0);
      g.bezierCurveTo(76,16,54,-3,77,-9);g.bezierCurveTo(67,3,99,0,81,-21);
      g.quadraticCurveTo(50,-44,0,0);g.fill();g.restore();
    }
  }
  function glow(x,y,r,inside,outside){
    const g=ctx.createRadialGradient(x,y,0,x,y,r);
    g.addColorStop(0,inside);g.addColorStop(1,outside);
    ctx.fillStyle=g;ctx.fillRect(x-r,y-r,2*r,2*r);
  }
  function dot(x,y,r,color){
    ctx.fillStyle=color;ctx.beginPath();ctx.arc(x,y,r,0,tau);ctx.fill();
  }
  function abyss(t){
    ctx.fillStyle='#02091e';ctx.fillRect(0,0,w,h);
    glow(w*.43,-h*.2,h*1.22,'#126277','#02133300');
    for(let j=0;j<7;j++){
      const r=h*[.052,.036,.06,.095,.036,.078,.137][j];
      ctx.save();ctx.translate(w*[.12,.32,.84,.78,.63,.21,.49][j]+sin(t*.3+j)*r*.34,
        h*[.23,.16,.21,.58,.66,.51,.35][j]+r*.19*cos(t*.65+j));
      ctx.rotate(.21*sin(j*4+t*.28));ctx.scale(r,r);
      const beat=sin(t*1.8+j),a=.86+.09*beat;
      glow(0,0,1.9,'#53ebff60','#228bff00');
      ctx.globalCompositeOperation='lighter';
      for(let n=0;n<24;n++){
        const base=(n/24-.5)*1.4*a;
        ctx.beginPath();
        for(let k=0;k<55;k++){
          const s=k/54, y=s*(1.1+random(n)*1.75);
          ctx.lineTo(base*(1-s*.57)+.17*sin(y*4-t*1.7+n*.2)*s+.31*s*sin(t*.8+y*2),y);
        }
        ctx.strokeStyle=n%4?'#5185d45c':'#b688ffa6';ctx.lineWidth=n%4?.009:.023;ctx.stroke();
      }
      const bell=ctx.createLinearGradient(0,-.84,0,.23);
      bell.addColorStop(0,'#a1dfff');bell.addColorStop(.32,'#4770db88');bell.addColorStop(.75,'#ab64d944');bell.addColorStop(1,'#f190fd');
      ctx.beginPath();ctx.ellipse(0,0,a,.75-.1*beat,0,Math.PI,tau);
      for(let n=60;n>=0;n--)ctx.lineTo(a*(n/30-1),.05*sin(n*1.4)+.12*sin(n/60*Math.PI));
      ctx.closePath();ctx.fillStyle=bell;ctx.fill();
      ctx.strokeStyle='#68bcea';ctx.lineWidth=.012;ctx.stroke();
      for(let k=-6;k<7;k++){
        ctx.beginPath();ctx.moveTo(0,-.75+.1*beat);ctx.quadraticCurveTo(k*.136,-.6,k*a/6,.05);
        ctx.strokeStyle='#7fffee49';ctx.stroke();
      }
      ctx.restore();
    }
    for(let i=0;i<350;i++)dot(random(i)*w,((random(i+400)-t*.009+100)%1)*h,random(i+10)*2,'#baffff75');
  }
  function sakura(t){
    const sky=ctx.createLinearGradient(0,0,0,h);
    ['#252349','#a36184','#ffbd99','#603e6b'].forEach((c,i)=>sky.addColorStop(i/3,c));
    ctx.fillStyle=sky;ctx.fillRect(0,0,w,h);
    glow(.68*w,.4*h,.4*h,'#ffd9bbad','#ff9e6b00');dot(.68*w,.4*h,h*.118,'#ffeed6');
    for(let j=0;j<4;j++){
      ctx.fillStyle=['#94526a','#744764','#503855','#271e3e'][j];ctx.beginPath();ctx.moveTo(0,h);
      for(let k=0;k<=300;k++)ctx.lineTo(w*k/300,h*(.61+j*.065+.06*sin(k*.032+4*j)+.021*cos(k*.1+j)+.007*random(k)));
      ctx.lineTo(w,h);ctx.fill();
    }
    function branch(x,y,len,angle,depth,key){
      const X=x+cos(angle)*len,Y=y+sin(angle)*len;
      ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(x+(X-x)*.38,y+(Y-y)*.64,X,Y);
      ctx.lineWidth=Math.max(1,len*.12*depth/5);ctx.lineCap='round';ctx.strokeStyle='#271527';ctx.stroke();
      if(depth>0){
        for(let n=0;n<3;n++)branch(X,Y,len*(.57+.19*random(key+n)),angle+(n-1)*.55+.34*(random(key+10)-.5)+.022*sin(t+key),depth-1,key*3+n);
      }else for(let i=0;i<7;i++){
        dot(X+(random(key+i)-.5)*h*.058,Y+(random(key*2+i)-.5)*h*.046,h*(.002+.006*random(key+i+3)),['#da7896','#ffadc5','#ffe2dc','#f096b0'][i%4]);
      }
    }
    branch(-.05*w,.8*h,.32*h,-1.13,5,2);
    branch(.97*w,-.07*h,.17*h,2.3,4,8);
    for(let i=0;i<100;i++){
      const x=((random(i)+t*.032)%1)*w,y=((random(i+20)+t*.064)%1)*h;
      ctx.fillStyle='#ffd1da';ctx.beginPath();ctx.ellipse(x+12*sin(t+i),y,2+random(i+61)*6,1.9,t+i,0,tau);ctx.fill();
    }
  }
  // On small screens, build a stable glyph grid once per reveal. Resampling
  // moving video on every frame makes neighboring glyphs flicker.
  let compact=false, grid=null, pendingSize=false;
  const smooth=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x);};
  function mobileReveal(){
    if(!grid){
      grid=document.createElement('canvas');
      grid.width=w;grid.height=h;
      const ink=grid.getContext('2d');
      ink.font='bold 13px monospace';ink.textBaseline='top';
      tiny.drawImage(screen,0,0,thumb.width,thumb.height);
      const data=tiny.getImageData(0,0,thumb.width,thumb.height).data;
      for(let k=0;k<data.length/4;k++){
        const r=data[k*4],g=data[k*4+1],b=data[k*4+2],v=Math.max(r,g,b);
        if(v<30)continue;
        ink.fillStyle='rgb('+r*1.4+','+g*1.4+','+b*1.4+')';
        ink.fillText('..:;=+*x#%@'[Math.floor(v*10/255)],k%thumb.width*8,Math.floor(k/thumb.width)*13);
      }
    }
    const opacity=1-smooth((elapsed-2.4)/2.6);
    ctx.save();
    ctx.globalAlpha=opacity;
    ctx.fillStyle='#040615';ctx.fillRect(0,0,w,h);
    if(elapsed<1.5){
      ctx.font='bold 13px monospace';ctx.textBaseline='top';ctx.fillStyle='#fff3da';
      const lift=smooth(elapsed/1.5);
      ctx.globalAlpha=1-lift;
      // One character per title cell, without thousands of overlapping copies.
      from.forEach(([x,y],i)=>ctx.fillText('+=#%*'[i%5],x+lift*12*sin(y*.035),y-lift*26));
    }
    const rise=smooth((elapsed-.35)/1.45);
    ctx.globalAlpha=rise*opacity;
    ctx.drawImage(grid,0,Math.round((1-rise)*h*.045));
    ctx.restore();
  }
  function size(){
    pendingSize=false;
    compact=Math.min(innerWidth,innerHeight)<700 || matchMedia('(pointer: coarse)').matches;
    grid=null;
    const scale=Math.min(devicePixelRatio||1,(compact?1080:1800)/Math.max(innerWidth,innerHeight));
    screen.width=w=Math.round(innerWidth*scale);screen.height=h=Math.round(innerHeight*scale);
    thumb.width=Math.ceil(w/8);thumb.height=Math.ceil(h/13);
  }
  function sampleTitle(){

    const cols=thumb.width,rows=thumb.height;
    tiny.fillStyle='black';tiny.fillRect(0,0,cols,rows);
    tiny.fillStyle='white';tiny.textBaseline='middle';
    for(const line of document.querySelectorAll('.poster-title .l1,.poster-title .l2')){
      const box=line.getBoundingClientRect(),css=getComputedStyle(line);
      tiny.font='900 '+Math.max(4,parseFloat(css.fontSize)*rows/innerHeight)+'px '+css.fontFamily;
      tiny.fillText(line.textContent.toUpperCase(),box.left*cols/innerWidth,(box.top+box.height/2)*rows/innerHeight,box.width*cols/innerWidth);
    }
    const pixels=tiny.getImageData(0,0,cols,rows).data;
    from=[];
    for(let k=0;k<pixels.length;k+=4)if(pixels[k]>50)from.push([k/4%cols*8,Math.floor(k/4/cols)*13]);
    if(!from.length){

      for(let i=0;i<350;i++)from.push([random(i)*w,random(i+3)*h]);
    }
  }
  function paint(){
    if(pendingSize && (active || elapsed>=5)){size();sampleTitle();}
    if(active===1)return abyss(elapsed);
    if(active===2)return sakura(elapsed);
    // A decoded first frame does not mean the browser allowed playback.
    const moving=!movie.error && movie.readyState>=2 && movie.videoWidth &&
      (!movie.paused || paused) && movie.currentTime>0;
    const src=moving || (!cover.naturalWidth && movie.readyState>=2) ? movie : cover;
    const sw=src.videoWidth||src.naturalWidth,sh=src.videoHeight||src.naturalHeight;
    ctx.fillStyle='#040615';ctx.fillRect(0,0,w,h);
    if(!sw)return;
    // Keep the moon and main bloom in frame on portrait and ultrawide screens.
    const drift=src===cover ? .018*(1-cos(elapsed*.36)) : 0;
    const s=(1+drift)*Math.min(Math.max(w/sw,h/sh),w/(sw*.53),h/(sh*.82));
    const dx=(w-sw*s)*.425,dy=(h-sh*s)*.5;
    if(dx>0){
      ctx.drawImage(src,0,0,1,sh,0,dy,dx+1,sh*s);
      ctx.drawImage(src,sw-1,0,1,sh,dx+sw*s-1,dy,w,sh*s);
    }
    ctx.drawImage(src,dx,dy,sw*s,sh*s);
    if(src===cover){
      // Keep the field alive under media restrictions or during buffering.
      ctx.save();
      ctx.fillStyle='#ff2942';
      for(let i=1;i<=32;i++){
        const phase=i*2.4+elapsed;
        const x=w*((random(i)+elapsed*.025+.04*sin(phase)+1)%1);
        const y=dy+sh*s*((random(i+17)+elapsed*(.04+.04*random(i+8)))%1);
        const r=w*(.002+.005*random(i+60));
        ctx.globalAlpha=.55+.35*sin(phase);
        ctx.beginPath();ctx.ellipse(x,y,r,r*(.32+.2*cos(phase)),phase,0,tau);ctx.fill();
      }
      ctx.restore();
    }
    if(dy>0){
      const edge=ctx.createLinearGradient(0,0,0,h);
      const margin=dy/h;
      edge.addColorStop(0,'#040615');
      edge.addColorStop(margin,'#040615');
      edge.addColorStop(margin+.07,'#04061500');
      edge.addColorStop(1-margin-.12,'#04061500');
      edge.addColorStop(1-margin,'#040615');
      ctx.fillStyle=edge;ctx.fillRect(0,0,w,h);
    }
    if(elapsed>=5){grid=null;return;}
    if(compact)return mobileReveal();
    tiny.drawImage(screen,0,0,thumb.width,thumb.height);
    const data=tiny.getImageData(0,0,thumb.width,thumb.height).data;
    const p=Math.min(1,elapsed/1.65),move=p*p*(3-2*p);
    const fade=Math.min(1,(5-elapsed)/1.9);
    ctx.globalAlpha=fade;ctx.fillStyle='#040514';ctx.fillRect(0,0,w,h);
    ctx.font='bold 13px monospace';ctx.textBaseline='top';
    for(let k=0;k<data.length/4;k++){
      const r=data[k*4],g=data[k*4+1],b=data[k*4+2],v=Math.max(r,g,b);
      if(v<30 && move>.8)continue;
      const a=from[(k*1831)%from.length],x=k%thumb.width*8,y=Math.floor(k/thumb.width)*13;
      const bend=sin(p*Math.PI)*82;
      ctx.fillStyle=move<.25?'#f7f2e5':'rgb('+r*1.4+','+g*1.4+','+b*1.4+')';
      ctx.fillText('..:;=+*x#%@'[Math.floor(v*10/255)],a[0]*(1-move)+move*x+bend*sin(k),a[1]*(1-move)+move*y+bend*cos(k*.7));
    }
    ctx.globalAlpha=1;
  }
  function tick(now){
    if(!dialog.open)return;
    // Avoid a time jump after the browser suspends a background tab.
    if(document.hidden){last=now;raf=requestAnimationFrame(tick);return;}
    if(!paused && (active || movie.readyState>=2 || cover.naturalWidth)){
      elapsed+=Math.max(0,Math.min(active || compact ? .1 : 1,(now-last)/1000));paint();
    }
    last=now;raf=requestAnimationFrame(tick);
  }
  function startMovie(){
    // The reveal has its own clock. Only explicit pause or reduced motion stops it.
    movie.play().catch(()=>{ /* paint() uses the animated cover instead. */ });
  }
  function playback(opening=false){
    $('.play').textContent=paused?'play':'pause';
    if(active||paused)movie.pause();
    else if(!opening)startMovie();
  }
  const note=$('.lily-note');
  let noteTimer;
  function hideNote(){
    clearTimeout(noteTimer);
    note.getAnimations().forEach(animation=>animation.cancel());
    note.hidden=true;
    note.textContent='';
  }
  function welcome(){
    note.hidden=false;
    note.textContent='when i have a little time to myself, i write code that grows flowers.';
    if(!REDUCED.matches){
      note.animate([{opacity:0},{opacity:1,offset:.16},{opacity:1,offset:.83},{opacity:0}],{duration:5000,fill:'both'});
    }
    noteTimer=setTimeout(hideNote,5000);
  }
  function select(i,replay=false,opening=false){
    hideNote();grid=null;
    active=(i+works.length)%works.length;
    elapsed=REDUCED.matches&&!replay?5:0;paused=REDUCED.matches&&!replay;
    if(!active && !opening && movie.readyState)movie.currentTime=0;
    $('h2').textContent=works[active][0];$('p').textContent=works[active][1];
    [...$('.art-select').children].forEach((b,j)=>b.setAttribute('aria-pressed',String(j===active)));
    last=performance.now();paint();playback(opening);
  }
  function enter(button){
    if(dialog.open||timer)return;
    door=button;
    const secret=button.matches('.lily-door');
    if(secret){
    const a=CAT.getBoundingClientRect(),b=door.getBoundingClientRect();
    CAT.classList.add('perched');
    CAT.style.transform='translate('+(catOffsetX+b.right-a.left)+'px,'+(catOffsetY+b.bottom-a.bottom)+'px)';
    }
    if(!movie.src){movie.src='misprints/field.mp4';cover.src='misprints/lily.jpg';}
    // Request inline playback within the tap, before the cat animation delay.
    if(movie.readyState)movie.currentTime=0;
    if(!REDUCED.matches)startMovie();
    timer=setTimeout(()=>{
      timer=0;if(!door.isConnected){movie.pause();resetCat();return;}size();sampleTitle();dialog.showModal();lenis?.stop();
      if(!REDUCED.matches)dialog.animate([{opacity:0},{opacity:1}],{duration:650});
      select(0,false,true);welcome();raf=requestAnimationFrame(tick);
    },REDUCED.matches||!secret?0:390);
  }
  cover.onload=movie.onerror=movie.onloadeddata=()=>{if(dialog.open&&!active)paint();};

  dialog.onclose=()=>{
    hideNote();grid=null;
    movie.pause();cancelAnimationFrame(raf);resetCat();lenis?.start();
    door?.focus({preventScroll:true});
    if(location.search.includes('art=higanbana'))history.replaceState(history.state,'',location.pathname+location.hash);
  };
  $('.leave').onclick=()=>dialog.close();
  $('.play').onclick=()=>{paused=!paused;playback();};
  $('.replay').onclick=()=>select(active,true);
  works.forEach(([name],i)=>{
    const b=document.createElement('button');b.textContent=name.toLowerCase();
    b.onclick=()=>select(i);$('.art-select').append(b);
  });
  dialog.onkeydown=e=>{
    if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();select(active+(e.key==='ArrowRight'?1:-1));}
  };
  dialog.addEventListener('touchstart',e=>{gesture=e.touches[0].clientX;},{passive:true});
  dialog.addEventListener('touchend',e=>{
    const dx=e.changedTouches[0].clientX-gesture;if(Math.abs(dx)>65)select(active-Math.sign(dx));
  });
  document.addEventListener('visibilitychange',()=>{last=performance.now();});
  let resizeFrame;
  window.addEventListener('resize',()=>{
    cancelAnimationFrame(resizeFrame);
    resizeFrame=requestAnimationFrame(()=>{
      if(!dialog.open)return;
      // Mobile address bars change viewport height mid-reveal. Keep the grid
      // intact until the transition finishes, but rotate immediately.
      if(compact && !active && elapsed<5 && (innerWidth>innerHeight)===(w>h)){
        pendingSize=true;return;
      }
      size();sampleTitle();paint();
    });
  });
  document.addEventListener('click',e=>{const trigger=e.target.closest('.lily-door,[data-open-art]');if(trigger)enter(trigger);});
  window.addEventListener('sheet-ready',lily);
  lily();
  const direct=document.querySelector('.lily-door');
  if(direct&&new URLSearchParams(location.search).get('art')==='higanbana')window.addEventListener('DOMContentLoaded',()=>enter(direct));
})();
