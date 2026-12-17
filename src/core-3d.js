import {CORE_PIECES,makeCoreMesh} from './core-geometry.js';
const vertex=`#version 300 es
precision highp float;
layout(location=0) in vec3 aPosition;layout(location=1) in vec3 aNormal;layout(location=2) in float aSurface;
uniform mat4 uProjection;uniform mat3 uRotation;uniform vec3 uOffset;uniform float uDistance;
out vec3 vPosition;out vec3 vNormal;out vec3 vLocal;out float vSurface;
void main(){vec3 p=uRotation*(aPosition+uOffset);vPosition=p+vec3(0.,0.,-uDistance);vNormal=normalize(uRotation*aNormal);vLocal=aPosition;vSurface=aSurface;gl_Position=uProjection*vec4(vPosition,1.);}
`;
const fragment=`#version 300 es
precision highp float;
in vec3 vPosition;in vec3 vNormal;in vec3 vLocal;in float vSurface;
uniform vec3 uColor;uniform float uTime;out vec4 outColor;
float hash(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){
 vec3 n=normalize(vNormal),v=normalize(-vPosition),r=reflect(-v,n);
 vec3 key=normalize(vec3(-.65,.85,1.3)),fill=normalize(vec3(.95,-.3,.6)),rim=normalize(vec3(.3,.2,-1.));
 float lam=max(dot(n,key),0.),f=max(dot(n,fill),0.),edge=pow(1.-max(dot(n,v),0.),2.);
 float spec=pow(max(dot(reflect(-key,n),v),0.),46.),spec2=pow(max(dot(reflect(-fill,n),v),0.),74.);
 float env=exp(-pow((r.y+.16)*4.,2.))*.30+exp(-pow((r.x-.72)*7.,2.))*.32+exp(-pow((r.y-.72)*6.,2.))*.45;
 float grainPhase=vLocal.x*136.0+vLocal.y*.8;
 float grainAA=1.0-smoothstep(.45,2.4,fwidth(grainPhase));
 float brush=.96+.035*sin(grainPhase)*grainAA;
 float panelLight=.77+.25*smoothstep(-1.3,1.4,vLocal.y-vLocal.x*.35);
 float sweep=exp(-pow((vLocal.x+vLocal.y*.42-sin(uTime*.4)*1.7)*3.2,2.))*.20;
 vec3 color=uColor*(.18+lam*.63+f*.23+env*.65)*brush*panelLight+vec3(.85,.94,1.)*(spec*.57+spec2*.32+edge*.22+sweep);
 color+=vec3(.13,.35,.78)*max(dot(n,rim),0.)*.28;
 if(vSurface>1.5)color+=vec3(.34,.48,.63)*.24;
 if(vSurface>.5&&vSurface<1.5)color*=.68;
 color=pow(max(color,vec3(0.)),vec3(.87));outColor=vec4(min(color,vec3(1.)),1.);
}`;
const orbitV=`#version 300 es
precision highp float;
layout(location=0) in vec3 aPosition;uniform mat4 uProjection;uniform mat3 uRotation;uniform float uDistance;
void main(){vec3 p=uRotation*aPosition;gl_Position=uProjection*vec4(p+vec3(0.,0.,-uDistance),1.);gl_PointSize=3.5;}`;
const orbitF=`#version 300 es
precision mediump float;uniform vec4 uColor;out vec4 outColor;void main(){outColor=uColor;}`;
function program(gl,vs,fs){
 const shaders=[vs,fs].map((source,i)=>{const s=gl.createShader(i?gl.FRAGMENT_SHADER:gl.VERTEX_SHADER);gl.shaderSource(s,source);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS)){const msg=gl.getShaderInfoLog(s);gl.deleteShader(s);throw Error(msg)}return s});
 const p=gl.createProgram();shaders.forEach(s=>gl.attachShader(p,s));gl.linkProgram(p);shaders.forEach(s=>gl.deleteShader(s));if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));return p;
}
const perspective=(aspect)=>{const f=1/Math.tan(Math.PI*39/360),n=.1,far=50;return new Float32Array([f/aspect,0,0,0,0,f,0,0,0,0,(far+n)/(n-far),-1,0,0,2*far*n/(n-far),0])};
const rotation=(x,y,z)=>{const cx=Math.cos(x),sx=Math.sin(x),cy=Math.cos(y),sy=Math.sin(y),cz=Math.cos(z),sz=Math.sin(z);return new Float32Array([cz*cy,sz*cy,-sy,cz*sy*sx-sz*cx,sz*sy*sx+cz*cx,cy*sx,cz*sy*cx+sz*sx,sz*sy*cx-cz*sx,cy*cx])};
function mount(){
 const canvas=document.querySelector('#core-live-3d'),hero=document.querySelector('.cinematic-hero'),toggle=document.querySelector('#motion-toggle'),replay=document.querySelector('#replay-intro');
 if(!canvas||!hero||!toggle)return;
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 let gl;try{gl=canvas.getContext('webgl2',{alpha:true,antialias:true,depth:true,premultipliedAlpha:true,powerPreference:'low-power'})}catch{return}
 if(!gl)return;
 let meshProgram,orbitProgram,meshes,orbitVAO,orbitBuffer,loc,orbitLoc;
 try{
  meshProgram=program(gl,vertex,fragment);orbitProgram=program(gl,orbitV,orbitF);
  const locations=(p,keys)=>Object.fromEntries(keys.map(k=>[k,gl.getUniformLocation(p,k)]));
  loc=locations(meshProgram,['uProjection','uRotation','uOffset','uDistance','uColor','uTime']);
  orbitLoc=locations(orbitProgram,['uProjection','uRotation','uDistance','uColor']);
  meshes=CORE_PIECES.map(piece=>{const mesh=makeCoreMesh(piece),vao=gl.createVertexArray(),buffer=gl.createBuffer();gl.bindVertexArray(vao);gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,mesh.vertices,gl.STATIC_DRAW);for(let i=0;i<3;i++){gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,i===2?1:3,gl.FLOAT,false,28,i*12)}return {...mesh,vao,buffer,count:mesh.vertices.length/7}});
  orbitVAO=gl.createVertexArray();orbitBuffer=gl.createBuffer();gl.bindVertexArray(orbitVAO);gl.bindBuffer(gl.ARRAY_BUFFER,orbitBuffer);gl.bufferData(gl.ARRAY_BUFFER,129*3*4,gl.DYNAMIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,3,gl.FLOAT,false,12,0);
 }catch(e){console.warn('AtlasCore 3D fallback:',e.message);return}
 const cursor={x:0,y:0},view={x:0,y:0};let visible=false,lost=false,raf=0,last=0,clock=0,assembly=reduce.matches?1:0,dirty=true,projection=perspective(1),distance=4.95;
 const paused=()=>reduce.matches||toggle.getAttribute('aria-pressed')==='true';
 const active=()=>visible&&!document.hidden&&!lost;
 const rings=new Float32Array(129*3);
 function resize(){
  const r=canvas.getBoundingClientRect(),w=Math.max(r.width,1),h=Math.max(r.height,1),ratio=Math.min(devicePixelRatio||1,1.65,Math.sqrt(1.45e6/(w*h)));
  canvas.width=Math.max(1,Math.round(w*ratio));canvas.height=Math.max(1,Math.round(h*ratio));projection=perspective(w/h);distance=w/h<.8?5.7:4.95;dirty=false;
 }
 function render(now){
  raf=0;if(!active())return;
  if(dirty)resize();
  if(!paused()&&last&&now-last<30){raf=requestAnimationFrame(render);return}
  const dt=last?Math.min(.05,(now-last)/1000):0;last=now;
  if(paused())assembly=1;
  else{clock+=dt;assembly=Math.min(1,assembly+(hero.classList.contains('is-opening')?0:dt/1.7));view.x+=(cursor.x-view.x)*.065;view.y+=(cursor.y-view.y)*.065}
  const easing=1-Math.pow(1-assembly,3),angleX=-.15+view.y*.16+Math.sin(clock*.45)*.025,angleY=.20+view.x*.24+Math.sin(clock*.33)*.075;
  const matrix=rotation(angleX,angleY,-.025);
  gl.viewport(0,0,canvas.width,canvas.height);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.enable(gl.DEPTH_TEST);gl.disable(gl.BLEND);
  gl.useProgram(meshProgram);gl.uniformMatrix4fv(loc.uProjection,false,projection);gl.uniformMatrix3fv(loc.uRotation,false,matrix);gl.uniform1f(loc.uDistance,distance);gl.uniform1f(loc.uTime,clock);
  meshes.forEach((m,i)=>{const spread=(1-easing)*(.73+i*.05);gl.uniform3f(loc.uOffset,m.center[0]*spread,m.center[1]*spread,(1-easing)*(i-2)*.22);gl.uniform3fv(loc.uColor,m.color);gl.bindVertexArray(m.vao);gl.drawArrays(gl.TRIANGLES,0,m.count)});
  gl.useProgram(orbitProgram);gl.uniformMatrix4fv(orbitLoc.uProjection,false,projection);gl.uniform1f(orbitLoc.uDistance,distance);gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false);
  gl.bindVertexArray(orbitVAO);gl.bindBuffer(gl.ARRAY_BUFFER,orbitBuffer);
  for(let k=0;k<2;k++){
   const r=1.62+k*.16,tilt=rotation(.76+k*.35,.14,-.44+k*.55);
   for(let i=0;i<=128;i++){let t=i/128*Math.PI*2;rings[i*3]=Math.cos(t)*r;rings[i*3+1]=Math.sin(t)*r;rings[i*3+2]=0}
   gl.bufferSubData(gl.ARRAY_BUFFER,0,rings);gl.uniformMatrix3fv(orbitLoc.uRotation,false,tilt);gl.uniform4f(orbitLoc.uColor,.28,.65,1,.2);gl.drawArrays(gl.LINE_STRIP,0,129);
   gl.uniform4f(orbitLoc.uColor,.47,.85,1,.88);const idx=Math.floor((clock*.11+k*.39)%1*128);gl.drawArrays(gl.POINTS,idx,1);
  }
  gl.depthMask(true);gl.disable(gl.BLEND);if(canvas.dataset.ready!=='true'){if(gl.getError()!==gl.NO_ERROR){hero.classList.remove('has-live-core');return}hero.classList.add('has-live-core');canvas.dataset.ready='true'}
  if(!paused())raf=requestAnimationFrame(render);
 }
 function wake(){cancelAnimationFrame(raf);raf=0;last=0;if(active())raf=requestAnimationFrame(render)}
 new IntersectionObserver(([e])=>{visible=e.isIntersecting;wake()},{threshold:.05}).observe(canvas);
 new ResizeObserver(()=>{dirty=true;wake()}).observe(canvas);
 new MutationObserver(wake).observe(toggle,{attributes:true,attributeFilter:['aria-pressed']});
 hero.addEventListener('pointermove',e=>{if(paused()||e.pointerType==='touch')return;const r=hero.getBoundingClientRect();cursor.x=(e.clientX-r.left)/r.width*2-1;cursor.y=(e.clientY-r.top)/r.height*2-1});hero.addEventListener('pointerleave',()=>{cursor.x=cursor.y=0});
 replay?.addEventListener('click',()=>{if(!paused()){assembly=0;wake()}});
 reduce.addEventListener('change',wake);document.addEventListener('visibilitychange',wake);
 canvas.addEventListener('webglcontextlost',()=>{lost=true;hero.classList.remove('has-live-core');canvas.dataset.ready='false';wake()});
}
mount();
