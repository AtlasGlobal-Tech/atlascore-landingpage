/* React Bits Threads — source shaders vendored separately, lifecycle adapted to AtlasCore. */
import {LINE_VERTEX,LINE_FRAGMENT,SCREEN_VERTEX,SCREEN_FRAGMENT} from './threads-shaders.js';
const canvas=document.querySelector('#network-threads'),stage=document.querySelector('#network-map'),toggle=document.querySelector('#motion-toggle');
if(canvas&&stage)mount();
function mount(){
 let gl;try{gl=canvas.getContext('webgl2',{alpha:true,premultipliedAlpha:true,antialias:false,depth:false,stencil:false,powerPreference:'low-power'})}catch{return}
 if(!gl)return;
 const program=(v,f)=>{const p=gl.createProgram();for(const [type,src]of [[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));gl.attachShader(p,s);gl.deleteShader(s)}gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));return p};
 let lp,sp;try{lp=program(LINE_VERTEX,LINE_FRAGMENT);sp=program(SCREEN_VERTEX,SCREEN_FRAGMENT)}catch(e){console.warn('AtlasCore Threads fallback:',e.message);return}
 const makeVao=(p,name,data)=>{const vao=gl.createVertexArray();gl.bindVertexArray(vao);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(data),gl.STATIC_DRAW);const loc=gl.getAttribLocation(p,name);gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);return vao};
 const strip=[];for(let i=0;i<=120;i++)strip.push(i/120,-1,i/120,1);
 const lv=makeVao(lp,'aPoint',strip),sv=makeVao(sp,'aPosition',[-1,-1,3,-1,-1,3]);
 const tex=gl.createTexture(),fb=gl.createFramebuffer();gl.bindTexture(gl.TEXTURE_2D,tex);for(const [k,v]of [[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v);
 const uniforms=new Map();const loc=(p,n)=>{const key=(p===lp?'l':'s')+n;if(!uniforms.has(key))uniforms.set(key,gl.getUniformLocation(p,n));return uniforms.get(key)};
 const set=(p,n,...a)=>gl['uniform'+a.length+'f'](loc(p,n),...a);
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');let frame=0,last=0,time=0,visible=false,lost=false,mouse=[.5,.5],target=[.5,.5],dirty=true;
 const paused=()=>reduce.matches||toggle?.getAttribute('aria-pressed')==='true';
 function resize(){const r=canvas.getBoundingClientRect(),d=Math.min(1.25,devicePixelRatio||1,1100/Math.max(r.width,r.height,1));canvas.width=Math.max(1,Math.round(r.width*d));canvas.height=Math.max(1,Math.round(r.height*d));gl.bindTexture(gl.TEXTURE_2D,tex);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,canvas.width,canvas.height,0,gl.RGBA,gl.UNSIGNED_BYTE,null);gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,tex,0);dirty=false}
 function render(now){
  frame=0;if(lost||!visible||document.hidden)return;if(dirty)resize();
  if(last&&now-last<40&&!paused()){frame=requestAnimationFrame(render);return}
  const dt=last?Math.min(.08,(now-last)/1000):0;last=now;if(!paused()){time+=dt*.83;mouse=mouse.map((v,i)=>v+(target[i]-v)*.06)}
  const w=canvas.width,h=canvas.height,a=-.33,c=Math.cos(a),s=Math.sin(a),length=Math.abs(w*c)+Math.abs(h*s),across=Math.abs(w*s)+Math.abs(h*c);
  gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.viewport(0,0,w,h);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.useProgram(lp);
  for(const [n,v]of Object.entries({uTime:time,uAmplitude:1.8,uDistance:.73,uCount:56,uThickness:.68,uSoftness:1.3,uWaves:1.2,uSplit:.01,uFray:.36,uSeed:2.42,uTaper:.5}))set(lp,n,v);
  set(lp,'uResolution',w,h);set(lp,'uFrame',length,across);set(lp,'uMouse',...mouse);set(lp,'uTurn',c,s);set(lp,'uPart',0,0,0,1);set(lp,'uColor',.07,.23,.52);set(lp,'uAccent',.16,.62,.64);gl.bindVertexArray(lv);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,242,56);
  gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.disable(gl.BLEND);gl.clear(gl.COLOR_BUFFER_BIT);gl.useProgram(sp);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,tex);gl.uniform1i(loc(sp,'uLines'),0);set(sp,'uResolution',w,h);set(sp,'uFade',.45);set(sp,'uOpacity',.72);set(sp,'uCurve',1.1);gl.bindVertexArray(sv);gl.drawArrays(gl.TRIANGLES,0,3);
  if(canvas.dataset.ready!=='true'){if(gl.getError()!==gl.NO_ERROR){lost=true;return}canvas.dataset.ready='true'}
  if(!paused())frame=requestAnimationFrame(render)
 }
 function wake(){cancelAnimationFrame(frame);frame=0;last=0;if(!lost&&visible&&!document.hidden)frame=requestAnimationFrame(render)}
 new ResizeObserver(()=>{dirty=true;wake()}).observe(canvas);new IntersectionObserver(([e])=>{visible=e.isIntersecting;wake()},{threshold:.05}).observe(canvas);
 stage.addEventListener('pointermove',e=>{if(paused()||e.pointerType==='touch')return;const r=stage.getBoundingClientRect();target=[(e.clientX-r.left)/r.width,1-(e.clientY-r.top)/r.height]},{passive:true});stage.addEventListener('pointerleave',()=>{target=[.5,.5]});document.addEventListener('visibilitychange',wake);reduce.addEventListener('change',wake);
 if(toggle)new MutationObserver(wake).observe(toggle,{attributes:true,attributeFilter:['aria-pressed']});
 canvas.addEventListener('webglcontextlost',()=>{lost=true;canvas.dataset.ready='false';wake()});
}
