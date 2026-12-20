// Scratch-canvas sampling keeps the exact user-supplied mark. No trip to a network or other engine.
const ease=p=>{p=Math.max(0,Math.min(1,p));return p*p*(3-2*p);};
const clamp=(p,a,b)=>Math.max(a,Math.min(b,p));
export function makeCoreParticlePainter(img,canvas) {
  const N=720, pad=198, size=N+pad*2, step=8;
  canvas.width=canvas.height=size;
  const ctx=canvas.getContext('2d',{alpha:true});
  const source=document.createElement('canvas');source.width=source.height=N;
  const s=source.getContext('2d',{willReadFrequently:true});
  if(!ctx||!s||!img.naturalWidth)return null;
  s.drawImage(img,0,0,N,N);
  const {data}=s.getImageData(0,0,N,N);
  const hash=(x,y)=>{const v=Math.sin(x*41.197+y*67.313)*43758.5453;return v-Math.floor(v);};
  const parts=[];
  for(let y=4;y<N-4;y+=step)for(let x=4;x<N-4;x+=step){
    const index=(y*N+x)*4,alpha=data[index+3];
    if(alpha<157)continue;
    const seed=hash(x,y), blue=hash(y,x);
    const tone=i=>Math.max(52,Math.min(255,data[index+i]+[30,54,65][i]));
    parts.push({x,y,seed,blue,r:.75+seed*2.5,color:`rgb(${tone(0)},${tone(1)},${tone(2)})`});
  }
  let trajectory=[];
  function begin(u=.5,v=.5){
    const x0=u*N,y0=v*N;
    trajectory=parts.map(a=>{
      const dx=a.x-x0,dy=a.y-y0,dist=Math.hypot(dx,dy),n=dist/N;
      const angle=Math.atan2(dy,dx)+(a.blue-.5)*1.36;
      const force=47+163*a.seed+51*(1-Math.min(1,n));
      return {...a,delay:.46*n+.11*a.blue,dx:Math.cos(angle)*force,dy:Math.sin(angle)*force};
    });
  }
  function paint(t){
    const fade=ease((t-.15)/.86)*(1-ease((t-1.49)/1.04));
    ctx.clearRect(0,0,size,size);
    ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1-.80*fade;
    ctx.drawImage(source,pad,pad);
    ctx.globalCompositeOperation='lighter';
    let visible=0,spread=0;
    for(const a of trajectory){
      const d=ease((t-a.delay)/.89)*(1-ease((t-1.29-.55*a.delay)/1.26));
      if(d<.037)continue;
      const turn=d*(a.blue-.5)*.85,cs=Math.cos(turn),sn=Math.sin(turn);
      const x=pad+a.x+d*(a.dx*cs-a.dy*sn),y=pad+a.y+d*(a.dx*sn+a.dy*cs)-Math.sin(d*Math.PI)*14;
      ctx.fillStyle=a.color;ctx.globalAlpha=Math.min(1,d*4)*(.36+a.seed*.59);
      ctx.beginPath();ctx.arc(x,y,a.r*(.7+d*.65),0,Math.PI*2);ctx.fill();
      if(a.seed>.96){ctx.globalAlpha*=.14;ctx.beginPath();ctx.arc(x,y,a.r*2.35,0,Math.PI*2);ctx.fill();}
      visible++;spread+=d;
    }
    ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1;
    return {visible,fade,spread};
  }
  return {begin,paint,parts:parts.length};
}

