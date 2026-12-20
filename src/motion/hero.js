import {makeCoreParticlePainter} from './core-particles.js';

const hero=document.querySelector('.living-hero');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const toggle=document.querySelector('#motion-toggle');
const trigger=document.querySelector('#core-trigger');
const hint=document.querySelector('#core-hint');
const emblem=trigger.parentElement;
const img=emblem.querySelector('img');
const fragments=document.querySelector('#core-fragments');
const backdrop=document.querySelector('.hero-atmosphere');
let tubeCanvas=document.querySelector('#hero-tubes');
let visible=false, paused=false, failed=false, engine, observer, ticket=0, tubeTimer=0, particleFrame=0, painter;
const enabled=()=>!reduced.matches&&!paused;
const playing=()=>enabled()&&visible&&!document.hidden;

function stopBurst(){
 if(particleFrame)cancelAnimationFrame(particleFrame);
 particleFrame=0; fragments.hidden=true;hero.dataset.coreBurst='idle';
}
function stopTubes(){
 ticket++;clearTimeout(tubeTimer);observer?.disconnect();observer=null;
 if(engine){try{engine.dispose();}catch{}engine=null;}
 if(hero.dataset.tubes!=='still'){
  const next=tubeCanvas.cloneNode(false);next.removeAttribute('width');next.removeAttribute('height');tubeCanvas.replaceWith(next);tubeCanvas=next;
 }
 hero.dataset.tubes='still';
}
async function startTubes(){
 if(failed||!playing()||hero.dataset.tubes!=='still')return;
 const id=++ticket;
 hero.dataset.tubes='loading';
 try{
  const {default: tubes}=await import('./tubes1.min.js');
  if(id!==ticket||!playing())return;
  engine=tubes(tubeCanvas,{tubes:{
   colors:['#12376d','#087ff5','#1dd8c0','#c9e0ed'],
   lights:{intensity:195,colors:['#2774ff','#0a3fab','#0cdec7','#dbeeff']}
  },sleepRadiusX:Math.round(backdrop.clientWidth*.42),sleepRadiusY:Math.round(backdrop.clientHeight*.27),sleepTimeScale1:.77,sleepTimeScale2:1.09});
  const renderer=engine.three;
  const fit=()=>{
   const w=backdrop.clientWidth,h=backdrop.clientHeight;
   if(!w||!h)return;
   const ratio=Math.min(devicePixelRatio||1,1.15,Math.sqrt(9e5/(w*h)));
   renderer.minPixelRatio=renderer.maxPixelRatio=ratio;
   engine.options.sleepRadiusX=Math.round(w*.42);
   engine.options.sleepRadiusY=Math.round(h*.27);
   renderer.resize();
  };
  observer=new ResizeObserver(fit);observer.observe(backdrop);fit();
  const fallback=()=>{if(id===ticket){failed=true;stopTubes();}};
  tubeCanvas.addEventListener('webglcontextlost',fallback,{once:true});
  tubeTimer=setTimeout(fallback,12000);
  const previous=renderer.onAfterRender;
  renderer.onAfterRender=(timing)=>{
   previous?.(timing);
   if(id!==ticket)return;
   if(hero.dataset.tubes!=='motion'){
    clearTimeout(tubeTimer);hero.dataset.tubes='motion';
   }
  };
 }catch{if(id===ticket){failed=true;stopTubes();}}
}
function sync(){
 document.documentElement.classList.toggle('experience-paused',!enabled());
 toggle.hidden=reduced.matches;toggle.textContent=paused?'Resume motion':'Pause motion';
 toggle.setAttribute('aria-pressed',String(!enabled()));
 trigger.disabled=!playing()||!painter;hint.hidden=trigger.disabled;
 if(playing())startTubes();else{
  stopBurst();
  if(hero.dataset.tubes!=='still')stopTubes();
 }
}
trigger.addEventListener('click',e=>{
 if(trigger.disabled||particleFrame)return;
 const r=emblem.getBoundingClientRect();
 const at=(v)=>Math.min(.87,Math.max(.13,v));
 const x=e.detail?at((e.clientX-r.left)/r.width):.5;
 const y=e.detail?at((e.clientY-r.top)/r.height):.5;
 painter.begin(x,y);painter.paint(0);
 hero.dataset.burstOrigin=x.toFixed(3)+','+y.toFixed(3);
 fragments.hidden=false;hero.dataset.coreBurst='active';
 let start;
 function render(time){
  start??=time;
  if(!playing()||time-start>=3120){stopBurst();return;}
  painter.paint((time-start)/1000);
  particleFrame=requestAnimationFrame(render);
 }
 particleFrame=requestAnimationFrame(render);
});
img.decode().then(()=>{painter=makeCoreParticlePainter(img,fragments);sync();}).catch(()=>{});
toggle.addEventListener('click',()=>{paused=!paused;sync();});
reduced.addEventListener('change',sync);
document.addEventListener('visibilitychange',sync);
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync();},{threshold:.04}).observe(hero);
sync();

// Scroll treatment is progressive: content never depends on JS or an animation.
const reveals=new IntersectionObserver(entries=>{
 for(const entry of entries)if(entry.isIntersecting){
  reveals.unobserve(entry.target);
  if(enabled())entry.target.animate([{transform:'translateY(12px)'},{transform:'translateY(0)'}],{duration:540,easing:'cubic-bezier(.22,1,.36,1)'});
 }
},{threshold:0,rootMargin:'0px 0px -36px 0px'});
document.querySelectorAll('[data-reveal]').forEach(section=>reveals.observe(section));
const flow=document.querySelector('#value-video');
const flowToggle=document.querySelector('#flow-toggle');
let wantsFlow=false, seesFlow=false;
function syncFlow(){
 flowToggle.hidden=reduced.matches;
 flowToggle.disabled=paused;
 flowToggle.setAttribute('aria-pressed',String(wantsFlow&&enabled()));
 flowToggle.textContent=paused?'Motion paused':wantsFlow?'Pause video':'Play video';
 if(wantsFlow&&seesFlow&&enabled()&&!document.hidden){
  flow.play().catch(()=>{wantsFlow=false;syncFlow();});
 }else flow.pause();
}
flowToggle.addEventListener('click',()=>{wantsFlow=!wantsFlow;syncFlow();});
toggle.addEventListener('click',syncFlow);
reduced.addEventListener('change',syncFlow);
document.addEventListener('visibilitychange',syncFlow);
new IntersectionObserver(([entry])=>{seesFlow=entry.isIntersecting;syncFlow();},{threshold:.15}).observe(flow.parentElement);
syncFlow();
