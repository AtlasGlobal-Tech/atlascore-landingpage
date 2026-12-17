/* Local, self-contained cinematic motion. No network requests beyond first-party media. */
(()=> {
 const hero=document.querySelector('.cinematic-hero');if(!hero)return;
 const portal=document.querySelector('#portal-video'),value=document.querySelector('#value-video'),toggle=document.querySelector('#motion-toggle'),replay=document.querySelector('#replay-intro'),flowToggle=document.querySelector('#flow-toggle'),canvas=document.querySelector('#core-orbits'),ctx=canvas?.getContext('2d');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let paused=reduced.matches,flowPaused=reduced.matches,opening=false,heroVisible=true,flowVisible=false,frame=0,closeTimer=0,fadeTimer=0,w=0,h=0,last=0,t=0,px=0,py=0;
 const stopOpening=()=>{clearTimeout(closeTimer);clearTimeout(fadeTimer);opening=false;hero.classList.remove('is-opening');replay.textContent='Replay opening';fadeTimer=setTimeout(()=>portal.pause(),950)};
 const playOpening=()=>{if(paused||reduced.matches||!heroVisible)return;clearTimeout(fadeTimer);clearTimeout(closeTimer);opening=true;portal.currentTime=0;hero.classList.add('is-opening');replay.textContent='Skip opening';portal.play().catch(stopOpening);closeTimer=setTimeout(stopOpening,1900)};
 function draw(now){frame=0;if(!ctx||!w||!h)return;if(now-last<28&&!paused){frame=requestAnimationFrame(draw);return}last=now;if(!paused)t+=.012;ctx.clearRect(0,0,w,h);const cx=w*(w<801?.69:.72),cy=h*(w<801?.24:.48),r=Math.min(w,h)*.42;for(let i=0;i<3;i++){let a=t*(i%2?-.6:1)+i*1.6;ctx.beginPath();ctx.ellipse(cx+px*9,cy+py*7,r*(1+i*.18),r*(.24+i*.087),-.24+i*.11,0,Math.PI*2);ctx.strokeStyle=['#4da6ff22','#56d9f11b','#5ae3cf16'][i];ctx.lineWidth=.75;ctx.stroke();for(let j=0;j<6;j++){const p=a+j*1.047,rx=r*(1+i*.18),ry=r*(.24+i*.087),ang=-.24+i*.11,x=Math.cos(p)*rx,y=Math.sin(p)*ry;const xx=cx+x*Math.cos(ang)-y*Math.sin(ang)+px*9,yy=cy+x*Math.sin(ang)+y*Math.cos(ang)+py*7;ctx.beginPath();ctx.arc(xx,yy,j===0?2:1,0,Math.PI*2);ctx.fillStyle=j===0?'#b3e8ffb0':'#69c6ff55';ctx.fill()}}if(!paused&&heroVisible&&!document.hidden&&!hero.classList.contains("has-live-core"))frame=requestAnimationFrame(draw)}
 function schedule(){if(frame)cancelAnimationFrame(frame);frame=0;if(heroVisible&&!document.hidden&&ctx&&!hero.classList.contains("has-live-core"))frame=requestAnimationFrame(draw)}
 function size(){if(!ctx)return;const rect=canvas.getBoundingClientRect(),dpr=Math.min(devicePixelRatio||1,1.5);w=rect.width;h=rect.height;canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);schedule()}
 function sync(){toggle.textContent=paused?'Resume motion':'Pause motion';toggle.setAttribute('aria-pressed',String(paused));if(paused)stopOpening();schedule()}
 function syncFlow(){flowToggle.textContent=flowPaused?'Play motion':'Pause motion';flowToggle.setAttribute('aria-pressed',String(flowPaused));if(!flowPaused&&flowVisible&&!document.hidden){value.play().catch(()=>{flowPaused=true;syncFlow()})}else value.pause()}
 toggle.addEventListener('click',()=>{paused=!paused;sync()});replay.addEventListener('click',()=>{if(opening){stopOpening();return}if(reduced.matches)return;paused=false;sync();playOpening()});flowToggle.addEventListener('click',()=>{flowPaused=!flowPaused;syncFlow()});
 hero.addEventListener('pointermove',e=>{const b=hero.getBoundingClientRect();px=(e.clientX-b.left)/b.width-.5;py=(e.clientY-b.top)/b.height-.5});hero.addEventListener('pointerleave',()=>{px=py=0});
 new IntersectionObserver(([e])=>{heroVisible=e.isIntersecting;if(!heroVisible&&opening)stopOpening();schedule()},{threshold:.08}).observe(hero);
 new IntersectionObserver(([e])=>{flowVisible=e.isIntersecting;syncFlow()},{threshold:.12}).observe(value.parentElement);
 if(ctx)new ResizeObserver(size).observe(canvas);
 if(ctx)new MutationObserver(schedule).observe(hero,{attributes:true,attributeFilter:["class"]});
 reduced.addEventListener('change',e=>{paused=flowPaused=e.matches;replay.hidden=e.matches;sync();syncFlow()});
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&opening)stopOpening();schedule();syncFlow()});
 replay.hidden=reduced.matches;size();sync();syncFlow();
 if(!reduced.matches&&!paused&&document.visibilityState==='visible'){try{if(!sessionStorage.getItem('atlascore-opening-seen')){sessionStorage.setItem('atlascore-opening-seen','1');playOpening()}}catch{playOpening()}}
})();

