const cards=[...document.querySelectorAll('.team-person')];
const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
let active=null,dispose=null,generation=0;
function clear(message=''){
 const item=active; if(!item)return;
 generation++;dispose?.();dispose=null;active=null;
 item.classList.remove('is-live');
 const live=item.querySelector('.team-live-badge');live.replaceChildren();live.hidden=true;
 const button=item.querySelector('.team-activate');button.textContent='Explore 3D badge';button.setAttribute('aria-pressed','false');button.disabled=false;
 item.querySelector('.team-status').textContent=message;
}
for(const card of cards){
 const person=card.dataset.person,front='/src/assets/team/'+person+'-front.webp',back='/src/assets/team/'+person+'-back.webp';
 const button=card.querySelector('.team-activate'),reverse=card.querySelector('.team-reverse'),img=card.querySelector('.team-static-badge'),live=card.querySelector('.team-live-badge'),status=card.querySelector('.team-status');
 reverse.addEventListener('click',()=>{
  if(active===card)clear();
  const shown=reverse.getAttribute('aria-pressed')==='true';reverse.setAttribute('aria-pressed',String(!shown));img.src=shown?front:back;reverse.textContent=shown?'Show reverse':'Show front';
 });
 button.addEventListener('click',async()=>{
  if(active===card){clear();return;}
  clear();active=card;const token=++generation;button.disabled=true;status.textContent='Loading 3D…';
  try{
   const {mountBadge}=await import('/src/team-runtime/team-lanyard.js');if(active!==card||token!==generation)return;
   live.hidden=false;
   const reversed=reverse.getAttribute('aria-pressed')==='true';
   dispose=mountBadge(live,{front:reversed?back:front,back:reversed?front:back,strap:'/src/assets/team/strap.webp',metal:card.dataset.metal,color:card.dataset.color,reduced:motion.matches});
   await new Promise(resolve=>setTimeout(resolve,1200));if(active!==card||token!==generation)return;
   if(!live.querySelector('canvas')){clear('3D unavailable on this device. Use the static badge.');return;}
   card.classList.add('is-live');button.setAttribute('aria-pressed','true');button.textContent='Close 3D';button.disabled=false;status.textContent='Drag the badge or tap to turn it over.';
  }catch(error){if(active===card&&token===generation)clear('3D unavailable on this device. Use the static badge.');}
 });
}
motion.addEventListener('change',()=>clear('Motion preference updated.'));
document.addEventListener('visibilitychange',()=>{if(document.hidden)clear();});
