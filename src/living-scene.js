/* Perspective field and ecosystem paths. All movement is ornamental, never live telemetry. */
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const toggle=document.querySelector('#motion-toggle');
const hero=document.querySelector('.cinematic-hero');
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const lerp=(a,b,t)=>a+(b-a)*t;
const hash=n=>{const x=Math.sin(n*127.1+311.7)*43758.5453123;return x-Math.floor(x)};
const paused=()=>reduced.matches||toggle?.getAttribute('aria-pressed')==='true';
function scene(canvas,paint,container=canvas.parentElement){
 const ctx=canvas?.getContext('2d');if(!ctx)return;
 let width=1,height=1,visible=false,frame=0,last=0,clock=0,first=true;
 const pointer={x:0,y:0,tx:0,ty:0};
 function draw(now){
  frame=0;if(!visible||document.hidden)return;
  if(last&&now-last<29&&!paused()){frame=requestAnimationFrame(draw);return}
  const dt=last?Math.min(.06,(now-last)/1000):0;last=now;
  if(!paused()){clock+=dt;pointer.x=lerp(pointer.x,pointer.tx,.055);pointer.y=lerp(pointer.y,pointer.ty,.055)}
  ctx.clearRect(0,0,width,height);paint(ctx,width,height,clock,pointer,dt);
  if(first){canvas.dataset.ready='true';first=false}
  if(!paused())frame=requestAnimationFrame(draw);
 }
 function wake(){if(frame)cancelAnimationFrame(frame);frame=0;last=0;if(visible&&!document.hidden)frame=requestAnimationFrame(draw)}
 function resize(){const r=canvas.getBoundingClientRect();width=Math.max(r.width,1);height=Math.max(r.height,1);const dpr=Math.min(devicePixelRatio||1,1.5,Math.sqrt(1800000/(width*height)));canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);wake()}
 new ResizeObserver(resize).observe(canvas);new IntersectionObserver(([e])=>{visible=e.isIntersecting;wake()},{threshold:0.02}).observe(canvas);
 container.addEventListener('pointermove',e=>{if(paused()||e.pointerType==='touch')return;const r=container.getBoundingClientRect();pointer.tx=clamp((e.clientX-r.left)/r.width*2-1,-1,1);pointer.ty=clamp((e.clientY-r.top)/r.height*2-1,-1,1)},{passive:true});
 container.addEventListener('pointerleave',()=>{pointer.tx=pointer.ty=0});
 document.addEventListener('visibilitychange',wake);reduced.addEventListener('change',wake);
 if(toggle)new MutationObserver(wake).observe(toggle,{attributes:true,attributeFilter:['aria-pressed']});
 resize();return {wake,reset(){clock=0;wake()}};
}
let openingAge=7;
const stars=Array.from({length:190},(_,i)=>({a:hash(i+4)*Math.PI*2,r:.18+hash(i+53)*1.15,z:hash(i+333),speed:.045+hash(i+830)*.065,tint:hash(i+120)}));
const field=document.querySelector('#living-field');
const space=field&&scene(field,(g,w,h,t,p,dt)=>{
 const mobile=w<801,cx=w*(mobile?.50:.735)+p.x*13,cy=h*(mobile?.22:.45)+p.y*10;
 const s=Math.min(w,h)*(mobile?.61:.70);
 if(!paused())openingAge+=dt;else openingAge=7;
 const intensity=openingAge<2.8?1+Math.pow(1-openingAge/2.8,2)*3.2:1;
 const camera=openingAge<2.8?openingAge/2.8:1;
 const aura=g.createRadialGradient(cx,cy,4,cx,cy,s*.83);
 aura.addColorStop(0,'rgba(77,168,255,.15)');aura.addColorStop(.27,'rgba(29,113,217,.10)');aura.addColorStop(.7,'rgba(10,48,110,.04)');aura.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=aura;g.fillRect(0,0,w,h);
 const light=(x)=>mobile?1:clamp((x/w-.23)*2.1,.05,1);
 // Perspective travel: regularly spaced rings and streaks receding toward the Core.
 for(let k=0;k<14;k++){
  const z=(k/14+t*.032*intensity)%1,depth=.19+z*2.1,rr=s*.12/depth;
  const a=.19*Math.pow(1-z,1.1);
  g.beginPath();g.ellipse(cx,cy,rr*2.4,rr*1.55,-.22,0,Math.PI*2);g.strokeStyle=`rgba(94,172,244,${a})`;g.lineWidth=.75;g.stroke();
 }
 for(const v of stars){
  const z=(v.z+t*v.speed*intensity)%1,inv=1/(.16+z*2.6),tail=1/(.16+Math.min(1,z+.012*intensity)*2.6),angle=v.a+t*.018;
  const x=cx+Math.cos(angle)*v.r*s*.45*inv,y=cy+Math.sin(angle)*v.r*s*.34*inv;
  const x2=cx+Math.cos(angle)*v.r*s*.45*tail,y2=cy+Math.sin(angle)*v.r*s*.34*tail;
  if(x<-30||x>w+30||y<-30||y>h+30)continue;
  const a=light(x)*(1-z)*(.24+.47*v.tint)*(.65+.35*camera);
  const rgb=v.tint>.85?'225,184,115':v.tint>.55?'94,221,207':'113,184,255';
  g.strokeStyle=`rgba(${rgb},${a})`;g.lineWidth=.6+v.tint*.8;g.beginPath();g.moveTo(x,y);g.lineTo(x2,y2);g.stroke();
  if(v.tint>.75){g.fillStyle=`rgba(${rgb},${a})`;g.fillRect(x-1,y-1,2,2)}
 }
 // Fiber paths curve around a dimensional focal point; controlled, not random glitter.
 for(let i=0;i<8;i++){
  const a=i*Math.PI/4+t*.035,r=s*(.49+i*.015);
  g.beginPath();g.ellipse(cx,cy,r,r*.22,-.45+i*.12,0,Math.PI*2);g.strokeStyle='rgba(85,166,235,.09)';g.stroke();
  const x=Math.cos(a)*r,y=Math.sin(a)*r*.22,rot=-.45+i*.12,xx=cx+x*Math.cos(rot)-y*Math.sin(rot),yy=cy+x*Math.sin(rot)+y*Math.cos(rot);
  g.fillStyle=i%3===0?'#d9ba83':'#8fdaff';g.beginPath();g.arc(xx,yy,1.35,0,Math.PI*2);g.fill();
 }
},hero);
document.querySelector('#replay-intro')?.addEventListener('click',()=>{if(!paused()){openingAge=0;space?.reset()}});
if(hero?.classList.contains('is-opening'))openingAge=0;

// Ecosystem diagram: native buttons retain keyboard, touch and no-JS navigation.
const map=document.querySelector('#network-map');
const links=[...document.querySelectorAll('.network-node')];
const detail=document.querySelector('#network-detail');
const products={
 core:{title:'AtlasCore Engine',scope:'Engineering foundation / sandbox',body:'A common orchestration layer for events, operational context, policy and audit. Each application must authenticate independently.',href:'/architecture',cta:'Explore architecture'},
 wallet:{title:'AtlasWallet',scope:'Development / watch-only foundation',body:'Wallet infrastructure with private signing boundaries. Transaction assembly, signing and broadcast remain separate release gates.',href:'/ecosystem#wallet',cta:'Wallet architecture',domain:'https://atlaswallet.org'},
 depix:{title:'DePiX.Center',scope:'Proposed integration',body:'PIX and DePix integration concept for compatible wallets and independently approved providers. No live conversion is offered here.',href:'/ecosystem#ramps',cta:'Integration model',domain:'https://depix.center'},
 xpay:{title:'XPay',scope:'Client application / roadmap',body:'Independent payment-facing application. Integration requires authenticated tenant APIs and its own release validation.',href:'/ecosystem#applications',cta:'Client application boundaries'},
 pix:{title:'PixBrasil',scope:'Client application / roadmap',body:'Brazil-focused payment application. AtlasCore integration is subject to its separate deployment and operational checks.',href:'/ecosystem#applications',cta:'Client application boundaries'},
 pagar:{title:'PagarPix',scope:'Planned application',body:'A proposed application for PIX payment experiences. Implementation and integration remain separate from the institutional site.',href:'/ecosystem#applications',cta:'Client application boundaries'}
};
let selected='core';
function select(key){
 const info=products[key];if(!info||!detail)return;selected=key;
 links.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.node===key)));
 detail.querySelector('[data-network-title]').textContent=info.title;
 detail.querySelector('[data-network-scope]').textContent=info.scope;
 detail.querySelector('[data-network-body]').textContent=info.body;
 const a=detail.querySelector('[data-network-link]');a.href=info.href;a.textContent=info.cta+' ↗';
 const external=detail.querySelector('[data-network-domain]');external.hidden=!info.domain;if(info.domain){external.href=info.domain;external.textContent=new URL(info.domain).hostname+' ↗'}else external.removeAttribute('href');
 networkScene?.wake();
}
const mapCanvas=document.querySelector('#network-canvas');
const networkScene=mapCanvas&&scene(mapCanvas,(g,w,h,t)=>{
 const bounds=mapCanvas.getBoundingClientRect();
 const center=b=>{const r=b.getBoundingClientRect();return [r.left-bounds.left+r.width/2,r.top-bounds.top+r.height/2]};
 const core=links.find(b=>b.dataset.node==='core');if(!core)return;
 const [cx,cy]=center(core);
 const glow=g.createRadialGradient(cx,cy,8,cx,cy,Math.min(w,h)*.5);glow.addColorStop(0,'#257baf45');glow.addColorStop(1,'#07111c00');g.fillStyle=glow;g.fillRect(0,0,w,h);
 for(let j=0;j<links.length;j++){
  const b=links[j];if(b===core)continue;const [x,y]=center(b),hot=selected===b.dataset.node||selected==='core';
  const mx=(cx+x)/2,my=(cy+y)/2,dx=x-cx,dy=y-cy;
  const qx=mx-dy*.12,qy=my+dx*.12;
  g.beginPath();g.moveTo(cx,cy);g.quadraticCurveTo(qx,qy,x,y);g.strokeStyle=hot?'#5ba5de83':'#41617d38';g.lineWidth=hot?1.3:.7;g.stroke();
  for(let k=0;k<2;k++){
   const f=(t*.22+j*.13+k*.5)%1,f1=1-f,xx=f1*f1*cx+2*f1*f*qx+f*f*x,yy=f1*f1*cy+2*f1*f*qy+f*f*y;
   g.beginPath();g.arc(xx,yy,hot?2.3:1.3,0,Math.PI*2);g.fillStyle=hot?'#a1e1ff':'#49799c';g.fill();
  }
 }
},map);
links.forEach(b=>b.addEventListener('click',()=>select(b.dataset.node)));
select('core');
