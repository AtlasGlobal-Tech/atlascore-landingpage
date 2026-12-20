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
