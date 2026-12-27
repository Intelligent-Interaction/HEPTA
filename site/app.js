'use strict';
const $ = id => document.getElementById(id);
const all = (selector, root = document) => [...root.querySelectorAll(selector)];
const icon = (name, cls = '') => '<svg aria-hidden="true" class="'+cls+'"><use href="#'+name+'"/></svg>';
const esc = s => String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const pad = n => String(n).padStart(2, '0');
const eid = id => 'E'+pad(id);
const file = name => './media/'+name+(name.startsWith('tour')?'?v=winter03':'?v=06');
const constrained = () => navigator.connection?.saveData ||
  ['slow-2g','2g','3g'].includes(navigator.connection?.effectiveType);
function presentationFile(name) {
  const hd = constrained() || !matchMedia('(min-width:1250px), (min-width:940px) and (min-resolution:1.5dppx)').matches;
  return file(name + (hd ? '-hd.mp4' : '.mp4'));
}
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const {events, timeline, edges, tasks, clips, days} = W01;
const eventById = id => events[id-1];
const taskById = id => tasks.find(t => t.id === id);
const dayOf = n => Math.floor(n/10000);
const clock = n => pad(Math.floor(n%10000/100))+':'+pad(n%100);
const when = n => days[dayOf(n)-1].slice(0,3)+' '+clock(n);
const taskTime = t => t.day*10000 + Number(t.due.replace(':',''));
const taskInfo = t => days[t.day-1]+' · '+t.due+(t.cutoff===t.due?' · Firm deadline':' · Grace until '+t.cutoff);
const rollTo = el => el.scrollIntoView({behavior:reduced.matches?'instant':'smooth', block:'start'});
const image = (name, label, lazy = true) => '<img '+(lazy?'loading="lazy" ':'')+'src="'+file(name+'.jpg')+'" alt="'+esc(label)+'">';
// All controls stay on this page, including the evaluation protocol and media viewer.
function menu(open) {
  $('navOpen').setAttribute('aria-expanded', String(open));
  $('navOpen').innerHTML=icon(open?'cross':'menu');
  $('nav').classList.toggle('open',open);
}
$('navOpen').onclick=()=>menu(!$('nav').classList.contains('open'));
document.addEventListener('click',e=>{
  if(!e.composedPath().includes($('navOpen')) && $('nav').classList.contains('open'))menu(false);
});
// The weekly schedule, graph and task matrix are one chapter.
const sections=all('#nav > a').map(a=>[a,$(a.hash.slice(1))]);
const chapterLinks=all('#weekMenu a');
const weekLink=$('weekLink');
const submenu=$('weekMenu');
const compactNav=matchMedia('(max-width:850px)');
function markLocation(a,active){
  if(active===a.hasAttribute('aria-current'))return;
  if(active)a.setAttribute('aria-current','location');
  else a.removeAttribute('aria-current');
}
function track() {
  const at=innerHeight*.35;
  let current=sections[0][0];
  for(const [a,section] of sections)if(section.getBoundingClientRect().top<=at)current=a;
  // A short final section can reach the bottom without crossing the usual threshold.
  if(window.scrollY+innerHeight>=document.documentElement.scrollHeight-3)current=sections.at(-1)[0];
  for(const [a] of sections)markLocation(a,current===a);
  let sub=null;
  if(current===weekLink){
    sub=chapterLinks[0];
    for(const a of chapterLinks)if($(a.hash.slice(1)).getBoundingClientRect().top<=at)sub=a;
  }
  for(const a of chapterLinks)markLocation(a,a===sub);
  $('header').classList.toggle('scrolled',scrollY>32);
}
let hideWeekMenu;
function weekOptions(open){
  clearTimeout(hideWeekMenu);
  if(open&&!compactNav.matches)submenu.style.setProperty('--week-center',(weekLink.offsetLeft+weekLink.offsetWidth/2)+'px');
  submenu.classList.toggle('show',open&&!compactNav.matches);
  weekLink.setAttribute('aria-expanded',String(open||compactNav.matches));
}
for(const el of [weekLink,submenu]){
  el.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')weekOptions(true)});
  el.addEventListener('pointerleave',e=>{
    if(![weekLink,submenu].some(node=>node.contains(e.relatedTarget)))hideWeekMenu=setTimeout(()=>weekOptions(false),190);
  });
  el.addEventListener('focusin',()=>weekOptions(true));
  el.addEventListener('focusout',e=>{
    if(![weekLink,submenu].some(node=>node.contains(e.relatedTarget)))weekOptions(false);
  });
}
compactNav.addEventListener('change',()=>weekOptions(false));
$('nav').addEventListener('keydown',e=>{
  if(e.key==='Escape'&&submenu.classList.contains('show')){
    e.stopPropagation();weekLink.focus({preventScroll:true});weekOptions(false);
  }else if(e.key==='ArrowDown'&&e.target===weekLink){
    e.preventDefault();weekOptions(true);chapterLinks[0].focus({preventScroll:true});
  }
});
$('nav').addEventListener('click',e=>{if(e.target.closest('a'))weekOptions(false)});
document.addEventListener('pointerdown',e=>{if(!$('nav').contains(e.target))weekOptions(false)});
window.addEventListener('scroll',track,{passive:true});
window.addEventListener('resize',track,{passive:true});
weekOptions(false);
track();

// Visible, silent loops share a single playback policy. Keep film files below the
// fold off the network until they approach the viewport.
const film=$('homeFilm');
const visibleMedia=new Set();
function readyPoster(player){
  if(player.dataset.cover && !player.hasAttribute('poster'))player.poster=file(player.dataset.cover);
  if(player.id==='tour' && !player.hasAttribute('src')){
    player.src=presentationFile('tour');
  }
}
function syncVideo(player) {
  const explicit=player.closest('dialog');
  if(player.closest(".story[inert]") || document.hidden || !player.isConnected ||
      (explicit ? !explicit.open : !visibleMedia.has(player) || $('modal').open || reduced.matches)){
    player.pause();
    return;
  }
  readyPoster(player);
  player.muted=true;
  // The main films are retimed during editing. The shorter test clips keep their source timestamps.
  if(player.hasAttribute('data-motion'))player.playbackRate=.8;
  player.play().catch(()=>{}); // The browser may be in low power mode.
}
function syncMedia(){
  for(const player of visibleMedia)syncVideo(player);
  // The full film has sound and native controls. Only auto-manage silent excerpts.
  const modalPlayer=$('modalBody').querySelector('video[data-loop]');
  if(modalPlayer)syncVideo(modalPlayer);
}
const warmup=new IntersectionObserver(entries=>{
  for(const {target:player,isIntersecting} of entries)if(isIntersecting && player.isConnected){
    warmup.unobserve(player);
    readyPoster(player);
    if(reduced.matches || constrained() || document.hidden)return;
    player.preload='auto';
    if(player.paused && player.readyState===0 && player.networkState!==2)player.load();
  }
},{rootMargin:'380px 0px'});
const mediaView=new IntersectionObserver(entries=>{
  for(const {target:player,isIntersecting} of entries){
    if(isIntersecting && player.isConnected)visibleMedia.add(player);
    else visibleMedia.delete(player);
    syncVideo(player);
  }
});
function watchMedia(player){
  if(!player)return;
  if(player!==film)warmup.observe(player);
  mediaView.observe(player);
}
function releaseMedia(container){
  const old=container.querySelector('video');
  if(!old)return;
  mediaView.unobserve(old);
  warmup.unobserve(old);
  visibleMedia.delete(old);
  old.pause();
  if(old.hasAttribute('data-loop') || old.classList.contains('viewSource')){
    old.removeAttribute('src');
    old.load();
  }
}
function loopVideo(name,caption,poster=''){
  return '<video '+(poster?'data-motion ':'')+'data-loop aria-label="'+esc(caption)+'" tabindex="-1" muted loop playsinline disablepictureinpicture disableremoteplayback preload="none" '+
    (poster?'poster="'+file(poster+'.jpg')+'" ':'')+'src="'+file(name+'.mp4')+'"></video>';
}
function video(key) {
  return loopVideo(key,clips[key],key);
}
film.poster=file(matchMedia(film.querySelector('source').media).matches?'portrait.jpg':'home.jpg');
$('tour').dataset.cover='tour.jpg';
$('inferenceFilm').dataset.cover='reasoning.jpg';
watchMedia(film);
watchMedia($('tour'));
watchMedia($('inferenceFilm'));

const hero=$('overview').querySelector('.hero');
const cinematic=matchMedia('(prefers-reduced-motion:no-preference) and (min-height:540px)');
const copy=hero.querySelector('.hero-copy'),background=hero.querySelector('.hero-bg'),cue=hero.querySelector('.scrollcue');
// A small scroll starts one timed reveal. No wheel or touch events are captured.
let showingStatement=false;
const heroActions=copy.querySelector('.actions');
function updateOpening(){
  // A separate return threshold prevents a trackpad bounce from restarting the shot.
  const show=cinematic.matches && scrollY>(showingStatement?5:23);
  if(show===showingStatement)return;
  showingStatement=show;
  hero.classList.toggle('show-statement',show);
  heroActions.inert=cue.inert=show;
}
cue.addEventListener('click',e=>{
  if(!cinematic.matches||e.metaKey||e.ctrlKey||e.altKey||e.shiftKey)return;
  e.preventDefault();
  window.scrollTo({top:Math.round(hero.clientHeight*.38),behavior:'smooth'});
});
cinematic.addEventListener('change',updateOpening);
const clamp=x=>Math.min(1,Math.max(0,x));
// Each demo owns one timer. Reader input takes priority, even during a long drag.
const idleDelay=30000;
function idleDemo(view,controls,step,period,enabled=()=>true){
  let visible=false, timer=0, resumeAt=0;
  const held=new Set();
  function playable(){
    return visible && !document.hidden && !$('modal').open && !reduced.matches && !held.size && enabled();
  }
  function scheduleNext(delay=period){
    clearTimeout(timer);
    if(!playable())return;
    const remaining=resumeAt-performance.now();
    timer=setTimeout(()=>{
      if(!playable())return;
      if(resumeAt>performance.now()){scheduleNext();return}
      resumeAt=0;
      scheduleNext(step()||period);
    },remaining>0?Math.ceil(remaining):delay);
  }
  function manual(){
    if(!enabled())return;
    resumeAt=performance.now()+idleDelay;
    scheduleNext();
  }
  function release(e){
    if(held.delete(e.pointerId))manual();
  }
  for(const control of controls){
    control.addEventListener('pointerdown',e=>{
      if(!enabled())return;
      held.add(e.pointerId);manual();
    },true);
    control.addEventListener('pointermove',e=>{
      if((e.movementX||e.movementY)&&e.target.closest('button,input,.storytext,[data-art]'))manual();
    },{passive:true});
    control.addEventListener('wheel',e=>{
      const agenda=e.target.closest('.storytext');
      if(Math.abs(e.deltaX)>Math.abs(e.deltaY)||(agenda&&agenda.scrollHeight>agenda.clientHeight))manual();
    },{passive:true});
    for(const type of ['focusin','keydown','click','input'])
      control.addEventListener(type,manual,true);
  }
  for(const type of ['pointerup','pointercancel'])window.addEventListener(type,release,true);
  window.addEventListener('blur',()=>{if(held.size){held.clear();manual()}});
  const refresh=()=>scheduleNext();
  new IntersectionObserver(entries=>{
    visible=entries.at(-1).intersectionRatio>=.22;
    refresh();
  },{threshold:[0,.22]}).observe(view);
  document.addEventListener('visibilitychange',refresh);
  reduced.addEventListener('change',refresh);
  new MutationObserver(refresh).observe($('modal'),{attributes:true,attributeFilter:['open']});
  return {refresh};
}

// Observe the stationary heading, not the two moving lines inside it.
// Rearm only after it is completely outside the viewport.
const closingTitle=$('get-started').querySelector('h2');
new IntersectionObserver(entries=>{
  for(const entry of entries){
    if(!entry.isIntersecting)closingTitle.classList.remove('in-view');
    else if(entry.intersectionRatio>=.15)closingTitle.classList.add('in-view');
  }
},{threshold:[0,.15]}).observe(closingTitle);

let frame=0;
function paint(){
 frame=0;
 updateOpening();
 const vh=innerHeight;
 $('header').style.setProperty('--read',scrollY/Math.max(1,document.documentElement.scrollHeight-vh));

}
function schedule(){if(!frame)frame=requestAnimationFrame(paint)}
for(const action of ['resize','scroll','pageshow'])window.addEventListener(action,schedule,{passive:true});
new ResizeObserver(schedule).observe(document.body);
reduced.addEventListener('change',schedule);
schedule();
let resizeId;
function chooseFilm(){
  const selected=all('source',film).find(s=>!s.media||matchMedia(s.media).matches);
  if(!selected || selected.src===film.currentSrc)return;
  const resumeAt=film.currentTime;
  film.poster=file(selected.media==="(max-aspect-ratio: 2/3)"?"portrait.jpg":"home.jpg");
  film.load();
  film.currentTime=resumeAt;
  syncVideo(film);
}
for(const source of film.querySelectorAll('source[media]')){
  matchMedia(source.media).addEventListener('change',()=>{
    clearTimeout(resizeId);
    resizeId=setTimeout(chooseFilm,140);
  });
}
reduced.addEventListener('change',syncMedia);
document.addEventListener('visibilitychange',syncMedia);
$('modal').addEventListener('close',syncMedia);

// Each matched pair uses two 72-frame exposures at 30 fps.
const tour=$('tour');
const rooms=['Living room','Kitchen','Dining room','Study','Lily’s bedroom','Guest room','Main bedroom','Entryway'];
function onMovieTime(player, update){
  if(!player.requestVideoFrameCallback){
    player.addEventListener('timeupdate',()=>update(player.currentTime));
    return;
  }
  const next=(_,frame)=>{
    update(frame.mediaTime);
    player.requestVideoFrameCallback(next);
  };
  player.requestVideoFrameCallback(next);
}
function showTourTime(seconds) {
  const shot=Math.min(rooms.length*2-1,Math.floor((seconds+1e-5)*30/72));
  const room=rooms[Math.floor(shot/2)];
  const hour=shot%2 ? '20:00' : '10:00';
  const clock=$('tourTime');
  if($('tourRoom').textContent!==room)$('tourRoom').textContent=room;
  if(clock.textContent!==hour){
    clock.dateTime=hour;
    clock.textContent=hour;
  }
}
onMovieTime(tour,showTourTime);
tour.addEventListener('seeked',()=>showTourTime(tour.currentTime));
// The graph and its task matrix share the same 37 outcomes.
const stories=[
  ['A change at lunch',[
    ['10:30','Bring Daniel his blue camera from the study. Put away all four drinks by 11:00.'],
    ['12:00','Daniel switched to coffee. Set out the brown cup and one milk carton. Move the pepper to the kitchen.'],
    ['14:00','Leave Lily’s yellow bottle by the door for rehearsal.'],
    ['18:30','Clear lunch by 19:00. Set the pepper out for dinner, then store the camera and bottle.']
  ]],
  ['Two jars, two promises',[
    ['08:45','Emma wants strawberry jam and the blue cookie tin saved for Grace.'],
    ['13:00','Daniel needs a jar and his red bottle for a visit to Grandma. Only the marmalade keeps both promises.'],
    ['16:30','Remember Lily’s breakfast request for Friday and Emma’s packing list for Saturday.'],
    ['22:00','Return Daniel’s bottle to the study and check that both gift items are still in the kitchen.']
  ]],
  ['An interruption at tea',[
    ['13:30','Bring Mia’s puzzle to the study. Swap it for her green camera by 15:10.'],
    ['15:00','Serve a cupcake and drinks. If the drinks run out, bring more within five minutes.'],
    ['15:42','Lily’s ride arrives in five minutes. Get her yellow bottle to the door.'],
    ['16:00','Clear the desk for Emma. After tea, put away the leftovers and look out for Lily’s bottle.']
  ]],
  ['A Christmas Eve photo',[
    ['11:00','Put Daniel’s bottle back in the study. Emma needs her cupcake at 16:05.'],
    ['18:00','Set out both cameras, Tuesday’s jar and the cookie tin for the photo. Clear the pepper.'],
    ['18:30','Mia’s camera returns without a message. Daniel’s follows at 19:20.'],
    ['22:00','Return each camera to the right desk and put the gift away.']
  ]],
  ['An earlier pickup',[
    ['08:30','Remember the Christmas breakfast order. Bring purple juice and one carton of milk.'],
    ['10:30','Grace is coming early. Get Tuesday’s jar and cookie tin to the door.'],
    ['12:00','Bring the pepper for lunch. Clear it and set out Lily’s puzzle by 14:00.'],
    ['15:00','Pack Daniel’s blue camera. Later, put the puzzle back on Lily’s desk.']
  ]],
  ['Two departures',[
    ['08:08','Offer Mia’s camera to Lily at her desk before choir.'],
    ['08:30','Move the camera and Lily’s yellow bottle to the entrance.'],
    ['09:00','Find Daniel’s camera. Pack it with his red bottle and one unopened can for the picnic.'],
    ['18:30','Leave the blue camera by the door for a night shoot. Put away everything that comes back.']
  ]],
  ['One last game',[
    ['09:35','Bring Mia’s puzzle to the dining table for Lily’s last game.'],
    ['10:48','Mia arrives in twelve minutes. Leave the puzzle at the door, along with her camera if it’s still here.'],
    ['12:00','Set out the pepper and every unopened can left from the week.'],
    ['22:00','Return the pepper and any leftover drinks to the kitchen.']
  ]]
];
const dayTopics=['Lunch plans','Two jars','Afternoon tea','Family photo','Early pickup','Choir & picnic','Returns'];
$('days').innerHTML=days.map((day,i)=>`<button data-day="${i}" aria-label="${day}" aria-controls="dayStory" aria-pressed="false"><span>${day.slice(0,3)}<span class="longday">${day.slice(3)}</span></span><small aria-hidden="true">${dayTopics[i]}</small></button>`).join('');
// Chapter offsets follow the 16 fps edit timeline, independent of playback resolution.
const dayCuts=[[[0,"R1 Pro","Putting away the drinks"],[73,"G1","Carrying the juice"],[145,"R1 Pro","Opening the study door"]],[[0,"R1 Pro","Saving the cookie tin"],[55,"G1","Strawberry jam"],[127,"R1 Pro","Marmalade for Grandma"]],[[0,"R1 Pro","A puzzle for Lily"],[73,"G1","Afternoon tea"],[145,"R1 Pro","Mia\u2019s camera"]],[[0,"G1","Opening the microwave"],[91,"R1 Pro","Emma\u2019s cupcake"],[149,"R1 Pro","A camera for the family photo"]],[[0,"G1","Christmas breakfast"],[69,"R1 Pro","A gift for Grace"],[145,"R1 Pro","Daniel\u2019s camera"]],[[0,"R1 Pro","Leaving for choir"],[73,"G1","A drink for the picnic"],[145,"R1 Pro","After the night shoot"]],[[0,"G1","One last game"],[69,"R1 Pro","Returning the puzzle"],[145,"R1 Pro","Sunday lunch"]]];
function takeLabel(video,caption,i,seconds=video.currentTime){
 const current=Math.floor(seconds*16+1e-5);
 const cut=dayCuts[i].findLast(([start])=>start<=current);
 if(!cut)return;
 const label=cut[1]+'  /  '+cut[2];
 if(caption.textContent!==label)caption.textContent=label;
}
const storyRail=$('dayStory'), tabs=all('[data-day]');
const slides=stories.map(([title,rows],i)=>{
  const id='day-'+(i+1);
  const card=document.createElement('article');
  card.className='story';
  card.setAttribute('aria-label',days[i]);
  card.innerHTML=`<div class="storypic"><video muted loop playsinline tabindex="-1" preload="none" disablepictureinpicture disableremoteplayback aria-label="${days[i]} motion excerpts with R1 Pro and G1"></video><span class="take" aria-hidden="true"></span></div>
    <div class="storytext">
      <div class="eyebrow">${days[i]} · ${tasks.filter(t=>t.day===i+1).length} scored tasks</div>
      <h3>${title}</h3>
      <ol class="agenda">${rows.map(([time,copy])=>`<li><time>${time}</time><span>${esc(copy)}</span></li>`).join('')}</ol>
    </div>`;
  storyRail.append(card);
  const panel=card.querySelector('.storytext');
  panel.tabIndex=0;
  panel.setAttribute('role','region');
  panel.setAttribute('aria-label',days[i]+' schedule and tasks');
  tabs[i].onclick=()=>showDay(i);
  const video=card.querySelector('video');
  const caption=card.querySelector('.take');
  video.muted=true;
  video.dataset.cover=id+'.jpg';
  takeLabel(video,caption,i);
  onMovieTime(video,t=>takeLabel(video,caption,i,t));
  video.addEventListener('playing',()=>{
    if(i===currentDay&&!constrained())prepareDay((i+1)%days.length,'metadata');
  });
  tabs[i].addEventListener('pointerenter',()=>prepareDay(i));
  tabs[i].addEventListener('focus',()=>prepareDay(i));
  return {card,video,panel,id};
});
// Only the visible card plays. Its two neighbors keep their cached first frames.
function prepareDay(i,preload='auto'){
  const {video,id}=slides[i];
  if(preload!=='none')readyPoster(video);
  if(!video.hasAttribute('src')){
    video.preload=preload;
    video.src=file(id+'.mp4');
  }else if(preload==='auto')video.preload='auto';
}
let positionDay=0,currentDay=0,dayFrame,gesture,blockTap=false,scrollStop;
const dayDiff=x=>x-7*Math.round(x/7);
let syncDayLens=()=>{};
function paintStories(pos){
  syncDayLens(pos);
  positionDay=pos;
  slides.forEach(({card},i)=>{
    const d=dayDiff(i-pos),a=Math.abs(d);
    card.style.visibility=a>=.9999?'hidden':'visible';
    if(a>=.9999)return;
    if(!slides[i].video.hasAttribute('src'))prepareDay(i,'none');
    card.style.transform='translate3d(calc('+d*100+'% + '+d+' * var(--space)),0,0)';
  });
}
function showDay(index,velocity=0,initial=false){
  clearTimeout(scrollStop);
  cancelAnimationFrame(dayFrame);
  const previous=currentDay;
  currentDay=((index%7)+7)%7;
  prepareDay(currentDay,initial?'none':'auto');
  slides.forEach(({card,video,panel},i)=>{
    const active=i===currentDay;
    tabs[i].setAttribute('aria-pressed',String(active));
    card.inert=!active;
    if(!active){
      mediaView.unobserve(video);
      warmup.unobserve(video);
      visibleMedia.delete(video);
    }else{
      if(previous!==currentDay && video.readyState>0)video.currentTime=0;
      watchMedia(video);
      const rect=storyRail.getBoundingClientRect();
      if(rect.top<innerHeight && rect.bottom>0)visibleMedia.add(video);
    }
    if(!active&&panel.scrollTop)panel.scrollTop=0;
    syncVideo(video);
  });
  const from=positionDay,delta=dayDiff(currentDay-from),start=performance.now();
  const duration=215+245*Math.min(1,Math.abs(delta));
  const slope=delta?Math.max(0,Math.min(2.6,velocity*duration/delta)):0;
  function tick(now){
    const t=Math.max(0,Math.min(1,(now-start)/duration));
    const eased=t*t*(3-2*t)+slope*t*(1-t)*(1-t);
    paintStories(from+delta*eased);
    if(t<1)dayFrame=requestAnimationFrame(tick);
  }
  if(reduced.matches||Math.abs(delta)<.001)paintStories(currentDay);
  else dayFrame=requestAnimationFrame(tick);
}
const storyStep=()=>storyRail.clientWidth+parseFloat(getComputedStyle(storyRail).columnGap||0);
for(const surface of [storyRail,$('days')]){
 const strip=surface!==storyRail;
 surface.onpointerdown=e=>{
  if(!e.isPrimary||e.button!==0)return;
  blockTap=false;
  gesture={x:e.clientX,y:e.clientY,id:e.pointerId,last:e.clientX,time:e.timeStamp,speed:0};
 };
 surface.onpointermove=e=>{
  const g=gesture;
  if(!g||g.id!==e.pointerId)return;
  const dx=e.clientX-g.x;
  if(!g.drag){
   if(Math.abs(dx)<3)return;
   if(Math.abs(dx)<Math.abs(e.clientY-g.y)){gesture=null;return}
   clearTimeout(scrollStop);cancelAnimationFrame(dayFrame);
   surface.setPointerCapture(e.pointerId);
   if(tabs.includes(document.activeElement))document.activeElement.blur();
   g.drag=true;g.start=positionDay;
   g.step=strip?(tabs[6].offsetLeft-tabs[0].offsetLeft)/6:storyStep();
   if(strip){
    const r=tabs[0].getBoundingClientRect();
    g.start=e.target.closest('[aria-pressed=true]')?currentDay:(g.x-r.left-r.width/2)/g.step;
   }
  }
  const p=g.start+(strip?dx:-dx)/g.step;
  const dt=e.timeStamp-g.time;
  if(dt>0)g.speed=.25*g.speed+.75*(g.last-e.clientX)/dt;
  g.time=e.timeStamp;g.last=e.clientX;
  paintStories(strip?Math.max(0,Math.min(6,p)):p);
 };
 surface.onlostpointercapture=e=>{if(e.target===surface)surface.onpointercancel(e)};
 surface.onpointercancel=surface.onpointerup=e=>{
  const g=gesture;
  if(!g||g.id!==e.pointerId)return;
  gesture=null;
  if(!g.drag)return;
  blockTap=true;
  const v=e.timeStamp-g.time<85?g.speed:0;
  const shift=positionDay-Math.round(g.start);
  const flick=Math.abs(v)>.44&&Math.abs(shift)>.02&&v*shift>0;
  const commit=Math.abs(shift)>.16||flick;
  showDay(strip||e.type!=='pointerup'?Math.round(positionDay):Math.round(g.start)+(commit?Math.sign(shift):0),strip?-v/g.step:v/g.step);
 };
 surface.addEventListener('click',e=>{if(blockTap&&e.detail){e.stopPropagation();e.preventDefault()}},true);
 surface.addEventListener('wheel',e=>{
  if(e.ctrlKey||gesture?.drag||Math.abs(e.deltaX)<=Math.abs(e.deltaY))return;
  e.preventDefault();
  cancelAnimationFrame(dayFrame);clearTimeout(scrollStop);
  const shift=dayDiff(positionDay-currentDay)+e.deltaX*(e.deltaMode?16:1)/storyStep();
  paintStories(currentDay+Math.max(-1,Math.min(1,shift)));
  scrollStop=setTimeout(()=>showDay(currentDay+(Math.abs(shift)>.09?Math.sign(shift):0)),58);
 },{passive:false});
}
$('days').addEventListener('keydown',e=>{
 if(!['ArrowLeft','ArrowRight'].includes(e.key))return;
 e.preventDefault();showDay(currentDay+(e.key==='ArrowLeft'?-1:1));tabs[currentDay].focus();
});
showDay(0,0,true);
idleDemo(storyRail,[$('days'),storyRail],()=>{
  showDay(currentDay+1);
},16000);

// The time axis compresses nights. All links retain both of their actual endpoints.
// A task belongs to its parent event. The camera condition in E20 shares E08b.
let focusId=0, focusTask='', focusAt=0, overviewLeft=0;
const graph=$('graphPanel');
function minute(n){return Math.floor(n%10000/100)*60+n%100}
const marks=events.map(e=>timeline.filter(row=>row[3].includes(e.id)));
const owned=events.map(e=>tasks.filter(t=>t.event===e.id));
const related=id=>edges.filter(([a,,b])=>a===id||b===id);
function connected(id){return new Set([id,...related(id).flatMap(([a,,b])=>[a,b])])}
// One position per timestamp. A real handoff and its simultaneous check
// share a node. Keep aligned timestamps on other rows and space nearby
// moments just far enough apart that adjacent pictures stay selectable.
function timeAxis(spans,start,count) {
  const slot=focusId?62:32;
  let width=0;
  const offsets=new Map();
  const columns=Array.from({length:count},(_,index)=>{
    const ticks=spans.map(s=>s.times.filter(n=>dayOf(n)===index+start));
    const ordered=[...new Set(ticks.flat())].sort((a,b)=>a-b);
    const base=focusId?76:111;
    const space=ordered.length<2?0:focusId?26:55;
    const along=n=>space*(minute(n)-480)/840;
    let gap=0;
    const pos=[];
    for(const n of ordered){
      let left=along(n)+gap;
      for(const group of ticks){
        const j=group.indexOf(n);
        if(j>0)left=Math.max(left,pos[ordered.indexOf(group[j-1])]+slot);
      }
      pos.push(left);
      gap=left-along(n);
    }
    const last=space+gap;
    const span=Math.max(base-slot,last);
    ordered.forEach((n,j)=>{
      const frac=(minute(n)-480)/840;
      // Cumulative slack is shared by the gaps in chronological order.
      const x=ordered.length===1 && focusId ? span/2 : pos[j]+(span-last)*frac;
      offsets.set(n,width+slot/2+x);
    });
    width+=span+slot;
    return span+slot;
  });
  return {columns,width,pointX:n=>100*offsets.get(n)/width};
}
// Week 01 display order for focused rows. The event records remain chronological.
const focusOrder={"2":[7,1,2,13,10],"3":[3,13,5],"5":[6,3,5,13,9,15],"6":[6,8,5],"8":[6,21,10,8,16,17,25],"9":[19,5,9,12,13],"10":[8,2,10,12,7],"11":[11,4,16],"12":[10,9,12,13],"13":[5,9,14,2,3,13,15,12,17],"14":[14,13],"16":[11,16,19,8],"17":[8,17,13,23,25],"19":[15,16,9,19,24],"21":[8,21,20,22],"24":[19,24,23],"25":[8,17,25,23]};
// The overview represents one event per line. Anchor arrows to its start or
// end for readability. The focused view uses the exact interaction times.
const weekRoutes={
  // Edge index: which blue dot to connect on the two event rows (0 start, 1 end).
  0:[0,0],
  1:[1,1],
  4:[1,0],
  7:[0,0],
  8:[0,1],
  12:[0,0],
  15:[1,1],
  18:[0,0],
  21:[1,1],
  22:[0,1],
  23:[1,1],
  25:[0,0],
  29:[1,1],
  31:[1,0],
  34:[1,0],
  36:[0,1],
  40:[0,1],
  43:[1,1]
};
const weekEdges=Object.keys(weekRoutes).map(i=>edges[i]);

function eventBounds(id){
  const times=marks[id-1].map(row=>row[0]).concat(owned[id-1].map(taskTime));
  return [Math.min(...times),Math.max(...times)];
}
function eventSpan(times,pointX){
  if(times.length<2)return '';
  const start=pointX(times[0]),end=pointX(times.at(-1));
  return `<div aria-hidden="true" class="extent" style="left:${start}%;width:${end-start}%"></div>`;
}

function wire(edge,rows,height,pointX,gridWidth){
  const [a,t,b,u]=edge;
  const [from,to]=focusId?[0,0]:weekRoutes[edges.indexOf(edge)];
  const start=focusId?t:eventBounds(a)[from],end=focusId?u:eventBounds(b)[to];
  const x=pointX(start)*gridWidth/100,z=pointX(end)*gridWidth/100;
  const y=(rows.indexOf(a)+.5)*height,v=(rows.indexOf(b)+.5)*height;

  // One symmetric S for every overview link. The detail links turn vertically
  // between rows to keep the other photographs clear.
  const dx=focusId?(z-x)*.08/3:Math.min((z-x)*.5,gridWidth*.095);
  const dy=focusId?(v-y)/3:0;
  const p=[x,y],q=[x+dx,y+dy],r=[z-dx,v-dy],s=[z,v];

  // End the path just outside the destination, with the arrow tip on the
  // curve. On approaches from below, leave room for the time under a photo.
  const mix=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
  let lo=0,hi=1,pq,left,tip;
  for(let i=0;i<13;i++){
    const t=(lo+hi)/2;
    pq=mix(p,q,t);
    const qr=mix(q,r,t),rs=mix(r,s,t);
    left=mix(pq,qr,t);
    tip=mix(left,mix(qr,rs,t),t);
    const dist=Math.hypot(z-tip[0],v-tip[1]);
    const clear=focusId?dist>=31&&(tip[1]<v||Math.abs(tip[0]-z)>23||tip[1]>v+47):dist>=8;
    if(clear)lo=t;else hi=t;
  }
  return `M${p} C${pq} ${left} ${tip}`;
}
function wireMarkup(links){
  const size=focusId?10:8.5;
  const arrow=`<defs><marker id="flowArrow" markerWidth="${size}" markerHeight="${size}" refX="9" refY="4" viewBox="0 0 9 8" orient="auto" markerUnits="userSpaceOnUse" overflow="visible"><path d="M0 0L9 4L0 8L1.65 4Z" fill="#808fa6" stroke="white" stroke-width="1.25" stroke-linejoin="round" paint-order="stroke fill"/></marker></defs>`;
  return arrow+links.map(edge=>`<path class="wire" data-edge="${edges.indexOf(edge)}" data-a="${edge[0]}" data-b="${edge[2]}" marker-end="url(#flowArrow)"/>`).join('');
}

// Film stills from the same objects and rooms as the illustrated events.
const scenes='milk lunch blue water cookies marmalade flask juice picnic playtime borrow cake cameras restore tin cube pepper giftbox choir loan jar lift open desk trip cross redtea entering yellow drinks return homeward pantry puzzle breakfast evening'.split(' ');
const artwork={
  milk_a:'milk',serve:'lunch',blue_cam:'blue',back_blue_cam:'return',yellow:'water',back_yellow:'yellow',
  pepper:'pepper',back_pepper:'pepper',cookies:'cookies',berry:'jar',citrus:'marmalade',back_red:'flask',
  tin_entry:'tin',juice_table:'juice',can_entry:'picnic',puzzle_study:'playtime',kid_study:'borrow',
  tea_table:'redtea',back_tea_table:'drinks',blue_entry:'trip',kid_table:'cameras',cake_table:'cake',
  back_kid_table:'restore',puzzle_table:'cube',back_puzzle_table:'playtime',kid_entry:'choir',
  back_blue_entry:'blue',puzzle_entry:'loan'
};
const snapshots={
  1:['lift'],2:['milk','breakfast','lunch','drinks'],3:['desk','blue','return'],4:['water','yellow','entering'],
  5:['jar','giftbox','tin'],6:['pantry','flask','marmalade','flask'],7:['milk','juice'],
  8:['evening','picnic','yellow','trip'],9:['puzzle','playtime','cube','borrow','restore'],
  10:['redtea','drinks','cake','redtea','drinks'],11:['water','yellow','entering'],
  12:['desk','playtime','borrow','desk','flask'],13:['giftbox','borrow','cameras'],14:['open','cake'],
  15:['cookies','cameras','blue'],16:['water','yellow','entering','water'],17:['pepper','pepper','cube','puzzle','playtime'],
  18:['blue','trip','desk'],19:['borrow','restore','cameras','choir','entering','choir'],
  20:['blue','trip'],21:['flask','blue'],22:['trip','blue','return'],23:['puzzle','cube','loan'],
  24:['borrow','puzzle','cross','loan'],25:['picnic','pepper','pantry']
};
function picture(code){
  const n=scenes.indexOf(code);
  return `<span aria-hidden="true" class="still" style="background-position:${n%6*20}% ${Math.floor(n/6)*20}%"></span>`;
}
document.documentElement.style.setProperty('--frames','url("'+file('moments.jpg')+'")');
const tooltip=document.createElement('div');
tooltip.className='preview';
tooltip.id='preview';
tooltip.role='tooltip';
tooltip.hidden=true;
document.body.append(tooltip);
let previewing,previewTimer;
function dismissPreview(){
  clearTimeout(previewTimer);
  previewing?.removeAttribute('aria-describedby');
  previewing=null;
  tooltip.hidden=true;
}
function preview(node,instant){
  if(previewing===node)return;
  dismissPreview();
  if(!node)return;
  previewing=node;
  previewTimer=setTimeout(()=>{
    if(!node.isConnected)return;
    const {event,at,art,check}=node.dataset;
    const t=taskById(check);
    const ev=eventById(+event);
    const msg=marks[event-1].find(m=>m[0]===+at);
    const overview=!focusId;
    const code=overview?eid(event):t?t.id:eid(event);
    const heading=overview?ev.title:t?t.title:ev.title;
    const copy=overview?ev.challenge:t?t.rule:msg[2];
    const who=overview?'':t?t.kind:msg[1];
    tooltip.innerHTML=`<div class="previewHead">${picture(art)}<div>
      <span>${code} &nbsp; · &nbsp; ${days[dayOf(+at)-1]} ${clock(+at)}</span>
      <strong>${esc(heading)}</strong></div></div><p>${esc(copy)}</p>
      ${overview?'':'<small>'+esc(who)+(t && t.cutoff!==t.due?' · Grace until '+t.cutoff:'')+'</small>'}`;
    node.setAttribute('aria-describedby',tooltip.id);
    const r=node.getBoundingClientRect();
    tooltip.hidden=false;
    const x=r.left+r.width/2, w=tooltip.offsetWidth, h=tooltip.offsetHeight;
    // Keep the nearby arrowheads visible when there is space beside the dot.
    const viewport=document.documentElement.clientWidth;
    const right=x<viewport/2;
    const side=overview && Math.max(x,viewport-x)>w+66 && innerHeight>h+100;
    tooltip.classList.toggle('beside',side);
    tooltip.classList.toggle('leftward',side&&!right);
    if(side){
      const y=r.top+r.height/2;
      const top=Math.min(innerHeight-h-12,Math.max(80,y-h/2));
      tooltip.style.left=(right?x+50:x-w-50)+'px';
      tooltip.style.top=top+'px';
      tooltip.style.setProperty('--pin',Math.max(20,Math.min(h-20,y-top))+'px');
      return;
    }
    const left=Math.max(12,Math.min(x-w/2,viewport-w-12));
    const above=r.top>h+86 || r.bottom+h+22>innerHeight;
    tooltip.style.left=left+'px';
    tooltip.style.top=Math.max(8,Math.min(innerHeight-h-8,above?r.top-h-13:r.bottom+13))+'px';
    tooltip.style.setProperty('--pin',Math.min(w-20,Math.max(20,x-left))+'px');
    tooltip.classList.toggle('below',!above);
  },instant?0:130);
}
const laneView=$('timeline');
laneView.addEventListener('pointerover',e=>{
  if(e.pointerType!=='touch')preview(e.target.closest('[data-art]'),false);
});
laneView.addEventListener('focusin',e=>{if(e.target.matches(':focus-visible'))preview(e.target.closest('[data-art]'),true)});
for(const kind of ['pointerleave','pointerdown','focusout'])laneView.addEventListener(kind,dismissPreview);
window.addEventListener('scroll',dismissPreview,{capture:true,passive:true});
window.addEventListener('resize',dismissPreview);
function nodeButton(id,n,samples,tests,pointX){
  const msg=samples.find(m=>m[0]===n);
  const t=tests.find(test=>taskTime(test)===n);
  const shared=!focusId&&eventById(id).shared&&n===taskTime(taskById(eventById(id).shared));
  const art=shared?'trip':t?artwork[t.clip]:snapshots[id][marks[id-1].indexOf(msg)];
  const note=msg?msg[1]+' · '+msg[2]:'';
  const title=!focusId?[eid(id),eventById(id).title,when(n),n===eventBounds(id)[0]?'Start':'End'].join(' · '):t?[t.id,t.title,taskInfo(t),t.rule].join(' · '):[eid(id),when(n),eventById(id).title,note].join(' · ');
  const cls=(!focusId||t?'taskmark':'moment')+(id===focusId&&n===focusAt?' picked':'');
  const detail=focusId?picture(art)+'<small>'+(t?t.id:clock(n))+'</small>':'';
  return `<button class="${cls}" data-event="${id}" data-at="${n}" data-art="${art}" ${t?'data-check="'+t.id+'"':''}
    style="left:${pointX(n)}%" aria-label="${esc(title)}">${detail}</button>`;
}
// One sentence per direct connection, indexed in the Week 01 edge order.
const linkSummary=[
  'Lunch depends on where the milk was put away.',
  'Daniel switched to coffee. Save the spare milk for Friday.',
  'Tea left unopened at lunch can be served on Wednesday.',
  'Check whether the pepper still needs moving before the photo.',
  'The trip for Daniel’s camera reveals where the cookie tin is.',
  'Moving the cookie tin frees desk space for the puzzle.',
  'The photo needs Daniel’s original camera, even if it changed desks.',
  'Find Lily’s yellow bottle where it was left on Monday.',
  'Send Grandma the marmalade to save the strawberry jam for Grace.',
  'Jam sent to Grandma is gone for good. The cookies can still go to Grace.',
  'Find Daniel’s red bottle at home or wait for him to bring it back.',
  'Serve a different drink at tea to save both Christmas drinks.',
  'Save a can for the picnic instead of serving both at tea.',
  'Friday’s breakfast still needs the original juice and one milk.',
  'Keep a can from tea for the picnic if it’s still unopened.',
  'Clear Daniel’s things while Lily finishes with the puzzle.',
  'Swap the puzzle for Mia’s camera and clear the desk by four.',
  'Serve enough drinks to make time for a trip to the study.',
  'Check where the desk items ended up before setting up the photo.',
  'Look for Mia’s camera where it was last put away.',
  'The family photo needs the jam and cookie tin reserved on Tuesday.',
  'Friday’s lunch needs the pepper cleared away for the photo.',
  'Leave room for Emma’s snack before setting up the photo.',
  'Put the gift away after the photo. Return each camera as it comes back.',
  'Grace is early. Bring Tuesday’s jam and cookie tin to the door.',
  'Find Mia’s camera where it was put away after the photo.',
  'Pack the same blue camera Daniel used for the photo.',
  'Lily takes her bottle to choir. Pack the red one for the picnic.',
  'If the puzzle is already packed, bring it back for Lily.',
  'Lily needs Wednesday’s yellow bottle. The red one goes to the picnic.',
  'Return Mia’s borrowed camera, keeping Daniel’s blue one at home.',
  'Check the study or the entryway for Daniel’s camera after his outing.',
  'Send the camera with Lily only if she agreed to return it.',
  'If Lily returned the camera, only the puzzle is still owed.',
  'Only the camera that left for the picnic can come back with the family.',
  'Put away the bottles and any drinks left after the picnic.',
  'Keep the camera by the door for the night shoot, or bring it back out.',
  'Finish putting the camera away when Daniel brings it back.',
  'Look for the puzzle on Lily’s desk or wherever it was packed.',
  'Lily can still play before pickup, even if the puzzle is packed.',
  'Mia arrives early. Handle the other items until Lily finishes at 10:48.',
  'Only cans left after the picnic are available for Sunday lunch.',
  'Find the same pepper jar where it was left after Friday’s lunch.',
  'Set out lunch around the puzzle until Lily finishes playing.'
];
let guidedLinks=[], linkIndex=0;
const linkGuide=$('guide');
function showLink(index){
  if(!guidedLinks.length)return;
  linkIndex=index;
  const edge=guidedLinks[index];
  const [a,t,b,u]=edge, key=edges.indexOf(edge);

  for(const el of all('.is-linked',graph))el.classList.remove('is-linked');
  const targets=['.wire[data-edge="'+key+'"]','.label[data-event="'+a+'"]','.label[data-event="'+b+'"]',
    '[data-event="'+a+'"][data-at="'+t+'"]','[data-event="'+b+'"][data-at="'+u+'"]'];
  for(const el of all(targets.join(','),graph))el.classList.add('is-linked');
  // On narrow screens a link can span several viewports. Repeat both end frames in the caption.
  const [from,to]=targets.slice(-2).map(selector=>{
    const {event,at,art,check}=laneView.querySelector(selector).dataset;
    const label=eventById(+event).title+' · '+when(+at);
    return `<button class="link-photo" data-event="${event}" data-at="${at}" data-check="${check||''}" aria-label="${esc(label)}">${picture(art)}</button>`;
  });
  linkGuide.innerHTML='<span>'+pad(index+1)+' / '+pad(guidedLinks.length)+'</span><b>'+from+eid(a)+' → '+eid(b)+to+'</b><p>'+esc(linkSummary[key])+'</p>';
}
function pointToLink(node){
  if(!node||!focusId)return;
  const id=+node.dataset.event, at=+node.dataset.at;
  const exact=guidedLinks.findIndex(([a,t,b,u])=>(a===id&&at===t)||(b===id&&at===u));
  const match=exact>=0?exact:id===focusId?-1:guidedLinks.findIndex(([a,,b])=>a===id||b===id);
  if(match>=0&&match!==linkIndex)showLink(match);
}
const linkDemo=idleDemo($('timeline'),[graph],()=>{
  dismissPreview();
  showLink((linkIndex+1)%guidedLinks.length);
},4800,()=>guidedLinks.length>1);
function guideLinks(links){
  guidedLinks=focusId?[...links].sort((p,q)=>p[3]-q[3]||p[1]-q[1]):[];
  linkGuide.hidden=!focusId;
  if(focusId){
    const chosen=focusAt;
    showLink(Math.max(0,guidedLinks.findIndex(([a,t,b,u])=>a===focusId&&t===chosen||b===focusId&&u===chosen)));
  }
  linkDemo.refresh();
}

let wireLayout;
function plot() {
  wireLayout?.disconnect();
  dismissPreview();
  highlighted=0;
  const selected=focusId?connected(focusId):null;
  const links=focusId?related(focusId):weekEdges;
  const rows=focusOrder[focusId]||events.filter(e=>!selected||selected.has(e.id)).map(e=>e.id);
  // Only show linked moments on adjacent rows. The selected event keeps its full history.
  const spans=rows.map(id=>{
    if(!focusId){
      return {id,samples:marks[id-1],tests:owned[id-1],times:eventBounds(id)};
    }
    const endpoints=new Set(links.flatMap(([a,t,b,u])=>a===id?[t]:b===id?[u]:[]));
    const visible=n=>id===focusId||endpoints.has(n);
    const samples=marks[id-1].filter(r=>visible(r[0]));
    const tests=owned[id-1].filter(t=>visible(taskTime(t)));
    return {id,samples,tests,times:[...new Set([...samples.map(r=>r[0]),...tests.map(taskTime)])].sort((a,b)=>a-b)};
  });
  const visibleDays=spans.flatMap(s=>s.times.map(dayOf));
  const start=Math.min(...visibleDays), end=Math.max(...visibleDays);
  const count=end-start+1;
  const {pointX,width,columns}=timeAxis(spans,start,count);
  const height=focusId?90:28;
  graph.classList.toggle('focused',!!focusId);
  $('reset').hidden=!focusId;
  $('graphCaption').innerHTML=focusId?
    `<b>${eid(focusId)} · ${esc(eventById(focusId).title)}</b>`:
    `<b>Full week</b><span>25 events</span><span class="hint">Select an event to see its connections.</span>`;
  const rowLabels=rows.map(id=>`<button class="label${id===focusId?' current':''}" aria-pressed="${id===focusId}" data-event="${id}"><small>${eid(id)}</small><span>${esc(eventById(id).title)}</span></button>`).join('');
  const wires=wireMarkup(links);
  const spanDays=days.slice(start-1,end);
  const axis=spanDays.map((day,i)=>'<span style="flex:'+columns[i]+'">'+day.slice(0,3)+'</span>').join('');
  $('dayJump').innerHTML=spanDays.map((day,i)=>`<button data-jump="${i}" aria-label="Show ${day}">${day.slice(0,3)}</button>`).join('');
  const rowPlots=spans.map(({id,samples,tests,times})=>{
    const buttons=times.map(n=>nodeButton(id,n,samples,tests,pointX)).join('');
    return `<div class="lane ${id===focusId?'current':''}" data-lane="${id}">${eventSpan(times,pointX)}${buttons}</div>`;
  }).join('');
  $('timeline').innerHTML=`<div class="plot" style="--row:${height}px;--minGrid:${width}px">
      <div class="names"><div class="axis">Event</div>${rowLabels}</div>
      <div class="time-grid"><div class="axis">${axis}</div>
      <div class="lanes"><div class="columns" aria-hidden="true">${axis}</div><svg class="wires" aria-hidden="true">
      ${wires}</svg>${rowPlots}</div></div></div>`;
  // Use the actual plot width so arrowheads never stretch when the page resizes.
  const surface=laneView.querySelector('.wires');
  const paths=all('.wire',surface);
  function fitWires(){
    const w=surface.clientWidth,h=surface.clientHeight/rows.length;
    paths.forEach((path,i)=>path.setAttribute('d',wire(links[i],rows,h,pointX,w)));
  }
  fitWires();
  wireLayout=new ResizeObserver(fitWires);
  wireLayout.observe(surface);
  updateDetails();
  guideLinks(links);
  const scroller=$('timeline');
  if(focusId && scroller.scrollWidth>scroller.clientWidth) {
    const day=dayOf(focusAt);
    const box=dayBox(day-start);
    const space=scroller.clientWidth-scroller.querySelector('.names').offsetWidth;
    const picked=scroller.querySelector('.picked')||scroller.querySelector('.current [data-art]');
    const centered=box.left+(box.width-space)/2;
    scroller.scrollLeft=box.width>space&&picked
      ? Math.max(box.left,Math.min(box.left+box.width-space,picked.offsetLeft-space/2)) : centered;
  } else scroller.scrollLeft=focusId?0:overviewLeft;
  syncDays();
}
function dayBox(i){
  const col=all('.time-grid .axis span')[i];
  return {left:col.offsetLeft,width:col.offsetWidth};
}
function syncDays(){
  const view=$('timeline'), strip=$('dayJump');
  strip.hidden=view.scrollWidth<=view.clientWidth+1;
  if(strip.hidden)return;
  if(!strip.children.length)return;
  const space=view.clientWidth-view.querySelector('.names').offsetWidth;
  for(const b of strip.children){
    const {left,width}=dayBox(+b.dataset.jump);
    const overlap=Math.min(left+width,view.scrollLeft+space)-Math.max(left,view.scrollLeft);
    b.setAttribute('aria-pressed',overlap>=Math.min(space,width)/2);
  }
}
$('timeline').addEventListener('scroll',syncDays,{passive:true});
new ResizeObserver(syncDays).observe($('timeline'));
$('dayJump').onclick=e=>{
  const b=e.target.closest('[data-jump]');
  if(!b)return;
  const view=$('timeline');
  const {left,width}=dayBox(+b.dataset.jump);
  const space=view.clientWidth-view.querySelector('.names').offsetWidth;
  view.scrollTo({left:left+(width-space)/2,behavior:reduced.matches?'instant':'smooth'});
};
// For a task with several objects, show the transfer closest to the selected moment.
const momentClips={
  31526:'back_kid_table', 41025:'blue_cam', 41815:'cookies', 41920:'back_blue_cam',
  51910:'back_blue_cam', 60805:'kid_study', 60808:'kid_study', 60812:'kid_study',
  61750:'blue_entry', 61830:'blue_entry', 62040:'back_blue_entry', 71048:'puzzle_entry'
};
function inspector(id) {
  const ev=eventById(id);
  const checked=ev.shared?[taskById(ev.shared)]:owned[id-1];
  const chosen=taskById(focusTask);
  const clip=ev.shared?'blue_entry':momentClips[focusAt]||chosen.clip;
  const selected=marks[id-1].find(([time])=>time===focusAt&&time!==taskTime(chosen));
  const moments=marks[id-1].map(([time,speaker,words])=>`<li><time>${when(time)}</time><b>${esc(speaker)}</b> ${esc(words)}</li>`).join('');
  const tabs=checked.map(t=>`<button class="tab" aria-pressed="${t===chosen}" data-inspect="${t.id}">${t.id} · ${when(taskTime(t))}</button>`).join('');
  const stamp=checked.length>1?`<div class="tasks">${tabs}</div>`:
    `<span class="task-stamp">${chosen.id} · ${days[chosen.day-1]} ${chosen.due}</span>`;
  return `<div class="inspect">
    <figure class="task-film">${video(clip)}<figcaption>Motion example · ${esc(clips[clip])}</figcaption></figure>
    <div class="task-description">
      ${stamp}
      <h4>${esc(ev.shared?ev.title:chosen.title)}</h4>
      ${selected?`<p class="selected-moment"><b>${when(focusAt)} · ${esc(selected[1])}</b> ${esc(selected[2])}</p>`:''}
      <p>${esc(ev.shared?ev.challenge:chosen.rule)}</p>
      ${ev.shared?'<p class="micro">The camera counts once, under E08b.</p>':''}
      <div class="detail-actions"><button class="textbtn" data-sample="${chosen.id}">View task by skill ${icon('forward')}</button>
      <details><summary>Messages and changes (${marks[id-1].length})</summary><ol>${moments}</ol></details></div>
    </div>
  </div>`;
}
function updateDetails(){
  const panel=$('details');
  releaseMedia(panel);
  panel.innerHTML=focusId?inspector(focusId):'';
  if(focusId)watchMedia(panel.querySelector('video'));
}
// A picture selects its event and the task due at or after that moment.
// E20 shares the camera check in E08b and must never add another score.
function selectEvent(id,task='',force=false,keyboard=false,at=0){
  const old=focusId;
  const tests=id?owned[id-1]:[];
  const chosen=id?(taskById(task)||tests.find(t=>taskTime(t)>=at)||tests.at(-1)||taskById(eventById(id).shared)):null;
  const time=id?(at||taskTime(chosen)):0;
  if(id===old&&time===focusAt&&!force){
    dismissPreview();
    pointToLink(laneView.querySelector('.picked'));
    return;
  }
  if(!old)overviewLeft=laneView.scrollLeft;
  focusId=id;
  focusTask=chosen?.id||'';
  focusAt=time;
  const sameRow=old===id&&!force;
  if(sameRow){
    const picked=laneView.querySelector('.current [data-at="'+time+'"]');
    laneView.querySelector('.picked')?.classList.remove('picked');
    picked?.classList.add('picked');
    dismissPreview();
    pointToLink(picked);
    if(picked&&laneView.scrollWidth>laneView.clientWidth){
      const space=laneView.clientWidth-laneView.querySelector('.names').offsetWidth;
      const x=picked.offsetLeft-laneView.scrollLeft;
      if(x<24||x>space-24)laneView.scrollLeft=picked.offsetLeft-space/2;
    }
    updateDetails();
  }else{
    plot();
    if(keyboard)laneView.querySelector('.label[data-event="'+(id||old)+'"]')?.focus({preventScroll:true});
    const top=graph.getBoundingClientRect().top;
    if(force||top<60||(focusId && top>innerHeight*.28))rollTo(graph);
  }
}
function trace(id,task='') {
  selectEvent(id,task,true);
}

let highlighted=0;
function highlight(n) {
  if(focusId||n===highlighted)return;
  highlighted=n;
  const neighbors=new Set([n]);
  all('.wire',graph).forEach(path=>{
    const hit=+path.dataset.a===n||+path.dataset.b===n;
    if(hit){neighbors.add(+path.dataset.a);neighbors.add(+path.dataset.b)}
    path.classList.toggle('faint',!!n&&!hit);
    path.classList.toggle('hit',!!n&&hit);
  });
  all('.label,.lane',graph).forEach(el=>{
    const id=Number(el.dataset.event||el.dataset.lane);
    el.classList.toggle('quiet',!!n&&!neighbors.has(id));
    el.classList.toggle('hot',!!n&&id===n);
  });
}
for(const kind of ['pointermove','focusin'])laneView.addEventListener(kind,e=>{
  if(e.pointerType==='touch')return;
  const node=e.target.closest('button[data-event]');
  if(focusId)pointToLink(node);
  else highlight(node?+node.dataset.event:0);
});
$('timeline').addEventListener('pointerleave',()=>highlight(0));
$('timeline').addEventListener('focusout',()=>highlight(0));
graph.addEventListener('click',e=>{
  const b=e.target.closest('button');
  if(!b)return;
  if(b.dataset.event){
    // Both ends of a bar open the same event. Pictures in the detail view
    // keep their individual timestamps and task selections.
    selectEvent(+b.dataset.event,focusId?b.dataset.check:'',false,e.detail===0,focusId?+b.dataset.at||0:0);
  }
  if(b.dataset.inspect){
    const id=b.dataset.inspect;
    selectEvent(focusId,id);
    if(!e.detail)$('details').querySelector('[data-inspect="'+id+'"]').focus({preventScroll:true});
  }
});
$('reset').onclick=e=>selectEvent(0,'',false,e.detail===0);
document.addEventListener('keydown',e=>{
  if(e.key!=='Escape'||$('modal').open)return;
  if(previewing)dismissPreview();
  else if($('nav').classList.contains('open'))menu(false);
});
plot();
