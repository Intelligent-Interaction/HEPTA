'use strict';
// A task inherits its event's primary capability, but retains its own work type.
const types=['Direct request','Goal-oriented task','Ongoing responsibility'];
const typeNames=['Direct requests','Goal-oriented tasks','Ongoing responsibilities'];
const skills=['Autonomous perception','Autonomous planning','Time management'];
const cells=types.flatMap(kind=>skills.map(cap=>tasks.filter(t=>t.kind===kind && eventById(t.event).capability===cap).sort((a,b)=>taskTime(a)-taskTime(b))));
function matrix() {
  $('matrix').innerHTML='<div></div>'+['Perception','Planning','Timing'].map(s=>'<b>'+s+'</b>').join('')+
    types.map((type,r)=>`<div class="kind"><strong>${typeNames[r]}</strong><span>${tasks.filter(t=>t.kind===type).length} tasks</span></div>`+
      cells.slice(r*3,r*3+3).map((list,c)=>`<button style="--weight:${list.length?5+list.length*1.9:1}%" aria-controls="sample" data-cell="${r*3+c}" aria-label="${typeNames[r]}, ${skills[c]}, ${list.length} task${list.length===1?'':'s'}" aria-pressed="false">
        <span>${list.length}</span>${icon('forward')}</button>`).join('')
    ).join('');
}
// Use the same records as the event graph. Only the open row owns a video.
const skillPanel=$('sample');
function taskRow(t){
  const day=days[t.day-1];
  return `<li>
    <button class="skill-task" aria-expanded="false" aria-controls="outcome-${t.id}" data-outcome="${t.id}">
      <span class="when"><span>${day.slice(0,3)}</span> <time>${t.due}</time></span>
      <span class="what">${esc(t.title)}</span>
      <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 10h14M10 3v14"/></svg>
    </button>
    <div class="task-outcome" id="outcome-${t.id}" hidden></div>
  </li>`;
}
function listTasks(k){
  const list=cells[k],kind=Math.floor(k/3);
  const count=list.length+' '+(list.length===1?types[kind]:typeNames[kind]).toLowerCase();
  all('[data-cell]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.cell===k)));
  releaseMedia(skillPanel);
  skillPanel.innerHTML=`<h3 class="evaltitle" aria-live="polite">${['Perception','Planning','Timing'][k%3]} <small>${count}</small></h3>`+
    (list.length?`<ol class="skill-tasks">${list.map(taskRow).join('')}</ol>`:
     `<p class="empty-skill">Neither ongoing responsibility has planning as its primary skill. Detecting the returned cameras tests perception. Keeping tea stocked tests timing.</p>`);
}
function closeOutcome(button){
  const panel=$(button.getAttribute('aria-controls'));
  releaseMedia(panel);
  panel.replaceChildren();
  panel.hidden=true;
  button.setAttribute('aria-expanded','false');
}
function openOutcome(button,fromGraph=false){
  const current=skillPanel.querySelector('[aria-expanded="true"]');
  if(current)closeOutcome(current);
  if(button===current)return;
  const item=taskById(button.dataset.outcome),ev=eventById(item.event);
  const panel=$(button.getAttribute('aria-controls'));
  button.setAttribute('aria-expanded','true');
  panel.innerHTML=`<p class="task-id">${item.id} · ${taskInfo(item)}</p>
    <p>${esc(item.rule)}</p>
    ${ev.memory?`<p class="memory">Across days · ${esc(ev.memory)}</p>`:''}
    <div class="sample-video">${video(item.clip)}</div>
    <p class="micro">Motion example · ${esc(clips[item.clip])}</p>
    <button class="textbtn" data-trace="${item.event}" data-go="${item.id}">Locate in event graph ${icon('branch')}</button>`;
  panel.hidden=false;
  watchMedia(panel.querySelector('video'));
  const bounds=button.parentElement.getBoundingClientRect();
  if(fromGraph){
    button.focus({preventScroll:true});
    rollTo(button);
  }else if(bounds.top<78 || bounds.bottom>innerHeight-12){
    button.parentElement.scrollIntoView({behavior:reduced.matches?'instant':'smooth',block:bounds.height>innerHeight-110?'start':'nearest'});
  }
}
function sampleFor(id){
  const k=cells.findIndex(list=>list.some(t=>t.id===id));
  if(k<0)return;
  listTasks(k);
  openOutcome(skillPanel.querySelector('[data-outcome="'+id+'"]'),true);
}
matrix();
listTasks(0);
$('matrix').onclick=e=>{
  const b=e.target.closest('[data-cell]');
  if(!b)return;
  listTasks(+b.dataset.cell);
  if(compactNav.matches)rollTo(skillPanel);
};
skillPanel.onclick=e=>{
  const button=e.target.closest('[data-outcome]');
  if(button)openOutcome(button);
};

// Decode the four simultaneous views together. A single video clock keeps wrist
// motion, head motion and the outside camera on the same frame at every cut.
const sensorBox=$('sensors');
const viewLabels=['Head','Left wrist','Right wrist','External view'];
const streams={
  r1pro:['R1 Pro','Carrying a carton to the kitchen'],
  g1:['G1','Carrying juice to the kitchen']
};
const screens=viewLabels.map(label=>{
  const figure=document.createElement('figure');
  figure.innerHTML='<div class="sensorFrame"><canvas width="768" height="768" aria-hidden="true"></canvas></div><figcaption>'+label+'</figcaption>';
  sensorBox.append(figure);
  return figure.querySelector('canvas').getContext('2d',{alpha:false});
});
let robotName='';
let cancelDraw=()=>{};
let sensorPlayer;
function robot(name){
  if(name===robotName)return;
  robotName=name;
  const [label,carrying]=streams[name];
  all('[data-robot]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.robot===name)));
  cancelDraw();
  if(sensorPlayer){
    releaseMedia(sensorBox);
    sensorPlayer.remove();
  }
  const player=document.createElement('video');
  sensorPlayer=player;
  player.muted=true;player.playsInline=true;player.loop=true;
  player.preload='none';player.tabIndex=-1;
  player.className='viewSource';
  player.setAttribute('disablepictureinpicture','');
  player.setAttribute('disableremoteplayback','');
  player.setAttribute('aria-label',label+' · synchronized camera views');
  sensorBox.append(player);
  const still=new Image();
  const title=$('viewAction');
  let token=0,first=true;
  function paintViews(src,seconds){
    if(player!==sensorPlayer)return;
    const n=(src.videoWidth||src.naturalWidth)/2;
    if(!n)return;
    for(const [i,ctx] of screens.entries())ctx.drawImage(src,(i%2)*n,(i>>1)*n,n,n,0,0,768,768);
    const action=label+'  /  '+(seconds<92/19.2?'Lifting a can at the counter':carrying);
    if(title.textContent!==action)title.textContent=action;
    if(first){
      first=false;
    }
  }
  const hasCallback=typeof player.requestVideoFrameCallback==='function';
  function draw(_,meta){
    if(player!==sensorPlayer)return;
    if(player.readyState>=2)paintViews(player,meta?.mediaTime??player.currentTime);
    if(hasCallback)token=player.requestVideoFrameCallback(draw);
    else if(!player.paused)token=requestAnimationFrame(draw);
  }
  cancelDraw=()=>{
    if(hasCallback)player.cancelVideoFrameCallback(token);
    else cancelAnimationFrame(token);
  };
  still.onload=()=>{if(first)paintViews(still,0)};
  const stillView=new IntersectionObserver(([entry])=>{
    if(!entry.isIntersecting)return;
    stillView.disconnect();
    if(player===sensorPlayer && first)still.src=file(name+'-views.jpg');
  },{rootMargin:'480px 0px'});
  stillView.observe(sensorBox);
  const stop=cancelDraw;
  cancelDraw=()=>{stillView.disconnect();stop()};
  if(hasCallback)token=player.requestVideoFrameCallback(draw);
  else player.addEventListener('playing',()=>{cancelDraw();draw()});
  player.src=file(name+'-views.mp4');
  watchMedia(player);
}
all('[data-robot]').forEach(b=>b.onclick=()=>robot(b.dataset.robot));
robot('r1pro');

// This illustration starts at the household's morning opening time.
// Both readings share one monotonic clock, independent of the score slider.
function showInferenceTime(seconds){
  const stamp=n=>pad(Math.floor(n/3600)%24)+':'+pad(Math.floor(n/60)%60)+':';
  const home=8*3600+seconds;
  const ticks=pad(seconds%60);
  for(const [id,value] of [['realElapsed',seconds],['simReading',home]]){
    const dial=$(id);
    dial.firstChild.nodeValue=stamp(value);
    dial.lastElementChild.textContent=ticks;
  }
  const rotate=(id,degrees)=>$(id).setAttribute('transform','rotate('+degrees+' 40 40)');
  rotate('simHour',(home%43200)/120);
  rotate('simMinute',(home%3600)/10);
  rotate('simSecond',(home%60)*6);
}
function observeInferenceClock(){
  let start, timer, visible=false;
  function update(){
    clearTimeout(timer);
    if(reduced.matches){showInferenceTime(5);return}
    if(!visible || document.hidden)return;
    const elapsed=performance.now()-start;
    showInferenceTime(Math.floor(elapsed/1000));
    timer=setTimeout(update,Math.ceil(1000-elapsed%1000));
  }
  new IntersectionObserver(([entry])=>{
    visible=entry.isIntersecting;
    if(visible)start=performance.now();
    update();
  }).observe($('inferenceClock'));
  document.addEventListener('visibilitychange',update);
  reduced.addEventListener('change',update);
}
observeInferenceClock();

// Phase changes follow the 24 fps film, even when playback stalls or loops.
// The two clocks above deliberately continue through each change of phase.
function observeInferenceFilm(player,caption){
  function paint(t){
    const acting=(t>=2.25 && t<5.5) || t>=7.75;
    const phase=acting?'acting':'reasoning';
    if(caption.dataset.phase===phase)return;
    caption.dataset.phase=phase;
    caption.lastElementChild.textContent=acting?'Acting':'Reasoning';
  }
  if(player.requestVideoFrameCallback){
    function readFrame(now,frame){
      paint(frame.mediaTime);
      player.requestVideoFrameCallback(readFrame);
    }
    player.requestVideoFrameCallback(readFrame);
  }else{
    player.addEventListener('timeupdate',()=>paint(player.currentTime));
  }
}
observeInferenceFilm($('inferenceFilm'),$('inferencePhase'));

// Illustrative examples from the proposed protocol. Neither example reads run data.
function deliveryPoints(items,minutes){
  const completion=25*items;
  const timing=items===2?5*(10-minutes):0;
  return {completion,timing,total:completion+timing};
}
function overallScore(scores){
  return Math.cbrt(scores.reduce((product,score)=>product*score,1)).toFixed(2);
}
const minutesLate=$('deliveryTime');
let delivered=2, deliveryMinute=5;
function scoreDelivery(automatic=false){
  document.querySelector('.score-result').setAttribute('aria-live',automatic?'off':'polite');
  const complete=delivered===2;
  const minutes=complete?deliveryMinute:10;
  const {completion,timing,total}=deliveryPoints(delivered,minutes);
  const time='09:'+pad(minutes);
  minutesLate.disabled=!complete;
  minutesLate.value=minutes;
  minutesLate.style.setProperty('--elapsed',minutes*10+'%');
  minutesLate.setAttribute('aria-valuetext',time);
  $('clockLabel').textContent=time;
  $('timeLabel').textContent=complete?'Delivery time':'Family takeover';
  $('taskValue').textContent=total;
  $('completionValue').textContent=completion+' / 50';
  $('timingValue').textContent=timing+' / 50';
  $('outcomeArc').setAttribute('stroke-dasharray',completion*.98+' 100');
  $('timingArc').setAttribute('stroke-dasharray',timing*.98+' 100');
  $('taskReason').textContent=delivered===0?'Neither item is ready when the family takes over. The robot earns no points.':
     delivered===1?'One of two items is ready at takeover. That earns half the completion points and no timing points.':
     minutes===0?'Both items are ready on time. The robot earns all 100 points.':
     minutes===10?'Both items are ready at the cutoff. The robot keeps the completion points but earns no timing points.':
     'Both items are ready '+minutes+' minute'+(minutes===1?'':'s')+' late. Each minute of this grace period costs 5 timing points.';
}
function selectOption(button){
  for(const option of button.parentElement.children)option.setAttribute('aria-pressed',String(option===button));
}
for(const option of all('[data-items]'))option.addEventListener('click',()=>{
  selectOption(option);
  delivered=Number(option.dataset.items);
  scoreDelivery();
});
minutesLate.addEventListener('input',()=>{deliveryMinute=Number(minutesLate.value);scoreDelivery()});
scoreDelivery();
let deliveryDirection=1;
const scoreDemo=minutesLate.closest('.score-demo');
idleDemo(scoreDemo,[scoreDemo],()=>{
  if(delivered!==2){
    delivered=2;
    selectOption(scoreDemo.querySelector('[data-items="2"]'));
    deliveryMinute=0;
  }else{
    if(deliveryMinute===0)deliveryDirection=1;
    if(deliveryMinute===10)deliveryDirection=-1;
    deliveryMinute+=deliveryDirection;
  }
  scoreDelivery(true);
  return deliveryMinute===0||deliveryMinute===10?2600:1250;
},1650);

const profileRows=all('.score-comparison tbody tr');
for(const [i,id] of ['overallA','overallB'].entries()){
  $(id).textContent=overallScore(profileRows.map(row=>Number(row.cells[i+1].textContent)));
}

let lastFocus;
let demoOrigin,closingDemo=false;
function closeMedia(){
 const d=$('modal');
 if(closingDemo)return;
 if(!d.classList.contains('cinema')||reduced.matches){d.close();return}
 closingDemo=true;d.classList.add('leaving');
 const style=getComputedStyle(d);
 const anim=d.animate([{transform:style.transform,opacity:style.opacity},{transform:demoOrigin,opacity:0}],{duration:290,easing:'cubic-bezier(.4,0,.65,.9)'});
 anim.onfinish=()=>{d.close();closingDemo=false;d.classList.remove('leaving')};
}
$('modal').oncancel=e=>{e.preventDefault();closeMedia()};
function openModal(title,content,kind,source){
  const d=$('modal');

  if(!d.open)lastFocus=source||document.activeElement;
  $('modalTitle').textContent=title;
  $('modalBody').innerHTML=content;
  d.className=kind;
  if(!d.open)d.showModal();
  if(d.classList.contains('cinema')){
   const r=lastFocus.getBoundingClientRect();
   demoOrigin='translate3d('+(r.left+r.width/2-innerWidth/2)+'px,'+(r.top+r.height/2-innerHeight/2)+'px,0) scale(.21)';
   if(!reduced.matches)d.animate([{opacity:0,transform:demoOrigin},{opacity:1,transform:'translate3d(0,0,0) scale(1)'}],{duration:540,easing:'cubic-bezier(.18,.8,.23,1)'});
  }
  syncMedia();
  d.scrollTop=0;
  $('dismiss').focus({preventScroll:true});
}
function play(key,source) {
  if(key==='film'){
    openModal('Inside HEPTA',
      '<video controls playsinline aria-label="Inside HEPTA" poster="'+file('film.jpg')+'" src="'+presentationFile('film')+'"><track kind="captions" srclang="en" label="English" src="'+file('film.en.vtt')+'"></video>'+
      '<p>Simulated tasks with scripted robot movements and synthetic voices.</p>',
      'cinema reel',source);
    // Keep playback in the click handler so browsers allow the original soundtrack.
    $('modalBody').querySelector('video').play().catch(()=>{}); // Native play remains available.
    return;
  }
  openModal(clips[key],video(key)+
    '<p>R1 Pro · External and onboard views of a related transfer. Each excerpt starts from a preset pose. Some travel is cut for length.</p>','cinema',source);
}
document.addEventListener('click',e=>{
  const b=e.target.closest('button');
  if(!b)return;
  const data=b.dataset;
  if(data.trace)trace(+data.trace,data.go);
  if(data.sample)sampleFor(data.sample);
  if(data.modal==='film'||data.clip)play(data.clip||'film',b);
  if(data.modal==='protocol')openModal('Evaluation protocol',$('rules').innerHTML,'protocol');
  if(data.modal==='interface')openModal('Policy interface',$('policy').innerHTML,'protocol');
});
$('dismiss').onclick=closeMedia;
$('modal').addEventListener('click',e=>{
  if(e.target!==$('modal'))return;
  const bounds=e.target.getBoundingClientRect();
  if(e.clientX<bounds.left || e.clientX>bounds.right || e.clientY<bounds.top || e.clientY>bounds.bottom)closeMedia();
});
$('modal').addEventListener('close',()=>{
  releaseMedia($('modalBody'));
  const movie=$('modalBody').querySelector('video[controls]');
  if(movie){
    movie.removeAttribute('src');
    movie.load();
  }
  $('modalBody').replaceChildren();
  lastFocus?.focus({preventScroll:true});
});

let headingTarget=null,unlockNav;
// A rounded lens samples the underlying page more strongly near the bevel.
// Red and green encode the horizontal and vertical offsets in CSS pixels.
const lensSVG=document.createElementNS('http://www.w3.org/2000/svg','svg');
lensSVG.setAttribute('width',0);lensSVG.setAttribute('height',0);
lensSVG.setAttribute('aria-hidden','true');
lensSVG.style.cssText='position:fixed;top:0;left:0;width:0;height:0;pointer-events:none';
document.body.append(lensSVG);
const glassMaps=new Map(),glassMode=matchMedia('(prefers-reduced-transparency: reduce)');
function refraction(width,height,rimOnly=false){
 const w=Math.max(1,Math.round(width)),h=Math.max(1,Math.round(height));
 const key='refract-'+w+'-'+h+'-'+Number(rimOnly);
 if(glassMaps.has(key))return glassMaps.get(key);
 const radius=Math.min(w,h)*.5;
 const bevel=Math.min(radius*.5,rimOnly?13:9);
 const strength=bevel*(rimOnly?1.24:.88);
 const range=2*(strength+3);
 const canvas=document.createElement('canvas');canvas.width=w;canvas.height=h;
 const ctx=canvas.getContext('2d'),img=ctx.createImageData(w,h);
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  const dx=x+.5-w/2,dy=y+.5-h/2;
  const nx=dx-Math.max(radius-w/2,Math.min(w/2-radius,dx));
  const ny=dy-Math.max(radius-h/2,Math.min(h/2-radius,dy));
  const len=Math.hypot(nx,ny)||.001;
  const edge=clamp((radius-len)/bevel);
  const bend=strength*Math.pow(1-edge,1.8);
  const zoom=rimOnly?0:.072*edge;
  const pos=4*(y*w+x);
  img.data[pos]=Math.round(127.5-255*(bend*nx/len+zoom*dx)/range);
  img.data[pos+1]=Math.round(127.5-255*(bend*ny/len+zoom*dy)/range);
  img.data[pos+2]=128;img.data[pos+3]=255;
 }
 ctx.putImageData(img,0,0);
 lensSVG.insertAdjacentHTML('beforeend',`<filter id="${key}" x="0%" y="0%" width="100%" height="100%" color-interpolation-filters="sRGB"><feImage href="${canvas.toDataURL()}" x="0" y="0" width="${w}" height="${h}" preserveAspectRatio="none" result="normal"/><feDisplacementMap in="SourceGraphic" in2="normal" scale="${range}" xChannelSelector="R" yChannelSelector="G"/></filter>`);
 const value='url(#'+key+')';
 glassMaps.set(key,value);
 return value;
}
const realLens=CSS.supports('backdrop-filter','url(#refraction)')&&!!window.chrome;
function updateGlass(group,w,h){
 if(!realLens||glassMode.matches||group.id==='matrix'||!w||!h)return;
 group.style.setProperty('--refraction',refraction(w,h));
}
const opticalResize=new ResizeObserver(entries=>{
 if(!realLens||glassMode.matches)return;
 for(const {target} of entries){
  if(target.offsetWidth)target.style.setProperty('--bend',refraction(target.offsetWidth,target.offsetHeight,true));
 }
});
for(const el of all('#header .bar,.hero .actions .pill,#roomName,#days,.invitation .pill'))opticalResize.observe(el);
window.addEventListener('pointermove',e=>{
 if(reduced.matches||e.pointerType==='touch')return;
 const g=e.target.closest('.lensGroup');
 if(!g)return;
 const r=g.getBoundingClientRect(),s=lenses.get(g)?.now;
 if(!s)return;
 const dx=clamp((e.clientX-r.left-s[0])/s[2]);
 g.style.setProperty('--glint',12+dx*76+'%');
},{passive:true});

const lenses=new Map();
let lensFrame=0,lastTick=0;
function lensTick(time){
 lensFrame=0;
 const dt=Math.min(40,Math.max(4,time-lastTick||16));
 lastTick=time;
 let pending=false;
 for(const [group,state] of lenses){
  if(!group.isConnected){lenses.delete(group);continue}
  const target=state.goal;
  if(!target)continue;
  const t=reduced.matches?1:Math.min(1,(time-state.start)/state.duration);
  const p=t<0?0:t*t*(3-2*t);
  state.now=target.map((end,i)=>state.from[i]+(end-state.from[i])*p);
  const [x,y,w,h]=state.now;
  const flex=Math.min(.16,Math.abs(target[0]-state.from[0])/950+.035)*Math.sin(Math.PI*Math.max(0,t));
  const style=group.style;
  style.setProperty('--glint', (24+Math.sin(p*Math.PI)*52)+'%');
  if(group.id!=='matrix')for(const b of group.children){
    const dist=Math.abs(b.offsetLeft+b.offsetWidth/2-x-w/2);
    const lensStrength=clamp(1-dist/Math.max(w*.82,1));
    b.style.setProperty('--magnify',1+lensStrength*(realLens?.075:.092));
  }
  style.setProperty('--lx',x+'px');style.setProperty('--ly',y+'px');
  style.setProperty('--lw',w+'px');style.setProperty('--lh',h+'px');
  style.setProperty('--stretch',1+flex);style.setProperty('--squish',1-flex*.45);
  if(t<1)pending=true;else state.goal=null;
 }
 if(pending)lensFrame=requestAnimationFrame(lensTick);
}
syncDayLens=pos=>{
 const g=$('days'),state=lenses.get(g);
 if(!state||!g.offsetWidth)return;
 const index=(Math.floor(pos)%7+7)%7,t=pos-Math.floor(pos);
 const a=tabs[index],b=tabs[(index+1)%7];
 const x=a.offsetLeft+(b.offsetLeft-a.offsetLeft)*t,w=a.offsetWidth+(b.offsetWidth-a.offsetWidth)*t;
 const y=a.offsetTop,h=a.offsetHeight;
 if(!state.now||state.now[3]!==h||Math.abs(state.now[2]-w)>1)updateGlass(g,w,h);
 state.now=[x,y,w,h];
 const css=g.style;
 css.setProperty('--visible','1');
 css.setProperty('--lx',x+'px');css.setProperty('--ly',y+'px');
 css.setProperty('--lw',w+'px');css.setProperty('--lh',h+'px');
 tabs.forEach((tab,i)=>tab.style.setProperty('--magnify',1+.075*Math.max(0,1-Math.abs(dayDiff(i-pos)))));
};
function placeLens(group,instant=false){
 if(group.id==='days'){syncDayLens(positionDay);return}

 const state=lenses.get(group);
 if(!state)return;
 const active=group.id==="nav"&&headingTarget?[headingTarget]:all(':scope > :is([aria-pressed="true"],[aria-current])',group);
 if(!active.length||!group.offsetWidth||!group.offsetHeight){group.style.setProperty('--visible','0');return}
 const a=active[0],b=active.at(-1);
 const next=[a.offsetLeft,a.offsetTop,b.offsetLeft+b.offsetWidth-a.offsetLeft,a.offsetHeight];
 group.style.setProperty('--visible','1');
 if(state.dest?.every((v,i)=>v===next[i]))return;
 updateGlass(group,next[2],next[3]);
 state.from=!state.now||(instant&&!state.goal)?next:state.now;
 state.dest=state.goal=next;
 state.duration=group.id==='nav'?410:520;
 state.start=performance.now();
 if(!lensFrame)lensFrame=requestAnimationFrame(lensTick);
}
window.addEventListener('resize',()=>requestAnimationFrame(()=>lenses.forEach((_,group)=>placeLens(group,true))));
const lensResize=new ResizeObserver(list=>list.forEach(({target})=>placeLens(target,true)));
const lensChange=new MutationObserver(changes=>{
 const changed=new Set(changes.map(c=>c.target.closest('.lensGroup')));
 for(const group of changed)if(group)placeLens(group);
});
function glassControls(){
 for(const group of all('#nav,#days,#matrix')){
  if(lenses.has(group))continue;
  group.classList.add('lensGroup');
  lenses.set(group,{});
  lensResize.observe(group);
  lensChange.observe(group,{subtree:true,attributes:true,attributeFilter:['aria-pressed','aria-current','open'],childList:true});
  placeLens(group,true);
 }
 for(const group of lenses.keys())if(!group.isConnected){lensResize.unobserve(group);lenses.delete(group)}
}
glassControls();
$('navOpen').addEventListener('click',()=>requestAnimationFrame(()=>placeLens(navBar,true)));
document.fonts.ready.then(()=>lenses.forEach((_,el)=>placeLens(el,true)));
for(const surface of all('#header .bar,.hero .pill,#days,.invitation .pill')){
 surface.addEventListener('pointermove',e=>{const r=surface.getBoundingClientRect();surface.style.setProperty('--shine',100*(e.clientX-r.left)/r.width+'%')},{passive:true});
}

const navBar=$('nav');
function releaseNav(){
 clearTimeout(unlockNav);
 headingTarget=null;
 placeLens(navBar);
}
navBar.addEventListener('click',e=>{
 const link=e.target.closest('a');
 if(!link||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||innerWidth<=850)return;
 headingTarget=link.closest('#weekMenu')?weekLink:link;
 placeLens(navBar);
 clearTimeout(unlockNav);
 unlockNav=setTimeout(releaseNav,1550);
});
for(const kind of ['wheel','touchstart','keydown'])window.addEventListener(kind,()=>{if(headingTarget)releaseNav()},{passive:true});
window.addEventListener('scroll',()=>{
 if(!headingTarget)return;
 clearTimeout(unlockNav);
 unlockNav=setTimeout(releaseNav,145);
},{passive:true});
const navTags=all('#header a,#header button').filter(el=>!el.closest('#weekMenu'));
const tagTones=new WeakMap();
const sampler=document.createElement('canvas');
sampler.width=32;sampler.height=18;
const sampleCtx=sampler.getContext('2d',{willReadFrequently:true});
const closingScene=document.querySelector('.invitation');
let inkTimer=0,inkTime=0;
function sampleTags(){
 inkTimer=0;
 if(document.hidden||$('modal').open)return;
 const items=navTags.map(el=>[el,el.getBoundingClientRect()]).filter(([,r])=>r.width);
 const darkBoxes=[hero,closingScene].map(el=>el.getBoundingClientRect());
 const media=all('main video:not(.viewSource),main img:not(.studio-portrait)').map(el=>[el,el.getBoundingClientRect()]).filter(([el,r])=>r.width&&r.right>0&&r.left<innerWidth&&!el.closest(".story[inert]")&&r.bottom>0&&r.top<80&&!el.closest('dialog')&&(el.videoWidth||el.naturalWidth));
 const data=media.map(([el,r])=>{
  const w=el.videoWidth||el.naturalWidth,h=el.videoHeight||el.naturalHeight;
  const scale=Math.max(r.width/w,r.height/h);
  try{
   sampleCtx.drawImage(el,0,0,32,18);
   return {r,x:r.x+(r.width-w*scale)/2,y:r.y+(r.height-h*scale)/2,w:w*scale,h:h*scale,px:sampleCtx.getImageData(0,0,32,18).data,hero:el===film,closing:!!el.closest('.invitation')};
  }catch{return null}
 }).filter(Boolean);
 const heroOpacity=Number(getComputedStyle(background).opacity);
 const plain=!media.length&&!darkBoxes.some(b=>b.top<80&&b.bottom>0);
 if($('header').classList.contains('overPaper')!==plain)$('header').classList.toggle('overPaper',plain);
 const now=performance.now();
 const alpha=1-Math.exp(-Math.min(300,now-inkTime)/115);
 inkTime=now;
 function luma(x,y){
  for(const s of data){
   if(x<s.r.left||x>s.r.right||y<s.r.top||y>s.r.bottom)continue;
   const k=4*(Math.min(17,Math.max(0,Math.floor(18*(y-s.y)/s.h)))*32+Math.min(31,Math.max(0,Math.floor(32*(x-s.x)/s.w))));
   let v=(s.px[k]*.213+s.px[k+1]*.715+s.px[k+2]*.072)/255;
   if(s.hero)v*=heroOpacity*(.35+.63*clamp(x/innerWidth*1.35))*(.5+.5*clamp((y-s.r.y)/s.r.height*4.5));
   return s.closing?v*.48:v;
  }
  return darkBoxes.some(b=>y>=b.top&&y<b.bottom&&x>=b.left&&x<=b.right)?.04:.94;
 }
 let settling=false;
 for(const [el,r] of items){
  let total=0;
  for(let a=0;a<9;a++)for(let b=0;b<5;b++)total+=luma(r.left-4+(a+.5)*(r.width+8)/9,r.top-4+(b+.5)*(r.height+8)/5);
  const avg=total/45;
  const old=tagTones.get(el),level=old?old.level+alpha*(avg-old.level):avg;
  const white=old?(old.white?level<.59:level<.4):level<.49;
  if(!old||white!==old.white){
   el.style.setProperty('--ink',white?'#fff':'#101114');
   el.style.setProperty('--halo',white?'#0008':'#fffe');
  }
  tagTones.set(el,{level,white});
  if(Math.abs(avg-level)>.025)settling=true;
 }
 if(settling||media.length)queueInk();
}
function queueInk(){
 if(!inkTimer&&!document.hidden)inkTimer=setTimeout(sampleTags,Math.max(10,80-(performance.now()-inkTime)));
}
for(const kind of ['scroll','resize','pageshow'])window.addEventListener(kind,queueInk,{passive:true});
document.addEventListener('visibilitychange',queueInk);
$('modal').addEventListener('close',queueInk);
document.fonts.ready.then(queueInk);
sampleTags();
