/* Integrated into AtlasCore website, adapted from React Bits LightRays and SpotlightCard.
 * Copyright (c) 2026 David Haz. MIT + Commons Clause; see /src/react-bits-LICENSE.txt.
 * Shader retained; DOM lifecycle adapted to the existing dependency-free static page.
 */
const MAX_PULSES = 4;
const VERTEX = `#version 300 es
const vec2 corners[3] = vec2[3](vec2(-1.0, -1.0), vec2(3.0, -1.0), vec2(-1.0, 3.0));
void main() {
  gl_Position = vec4(corners[gl_VertexID], 0.0, 1.0);
}`;

const FRAGMENT = `#version 300 es
precision highp float;
uniform vec2 uResolution;
uniform float uScale;
uniform float uTime;
uniform vec2 uSource;
uniform vec2 uAim;
uniform float uReach;
uniform vec3 uColor;
uniform float uSpread;
uniform float uLength;
uniform float uFade;
uniform float uSaturation;
uniform float uPulsating;
uniform float uNoise;
uniform float uDistortion;
uniform float uDensity;
uniform float uSharpness;
uniform float uGlow;
uniform float uHaze;
uniform float uAtmosphere;
uniform float uIntensity;
uniform vec4 uShadow;
uniform vec4 uPulses[${MAX_PULSES}];
uniform vec2 uIntro;
uniform float uLight;
uniform float uOpacity;
out vec4 fragColor;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float valueNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = p - i;
  vec2 w = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), w.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), w.x), w.y);
}

float shape(float strength, float width) {
  float edge = max(mix(0.5, 0.08, uSharpness), width);
  return mix(strength, smoothstep(0.62 - edge, 0.62 + edge, strength), uSharpness);
}

void main() {
  vec2 coord = vec2(gl_FragCoord.x, uResolution.y - gl_FragCoord.y) / uScale;
  vec2 delta = coord - uSource;
  float distance = length(delta);
  vec2 dir = delta / max(distance, 1e-4);
  float cosAngle = dot(dir, uAim);
  float angle = cosAngle + uDistortion * sin(uTime * 2.0 + distance * 0.02) * 0.2;
  float slope = fwidth(angle);
  float depth = distance / uReach;

  float source = exp(-depth * depth * 9.0) * 0.9 + exp(-depth * 3.2) * 0.25;
  float glowLight = uGlow * source * smoothstep(-0.2, 0.6, cosAngle);
  float spread = pow(max(angle, 0.0), 1.0 / uSpread);
  float lengthFalloff = clamp(1.0 - distance / (uReach * uLength), 0.0, 1.0);
  float fadeFalloff = clamp(1.0 - distance / (uReach * uFade), 0.5, 1.0);
  float envelope = spread * lengthFalloff * fadeFalloff;
  float reveal = uIntensity * uIntro.y * (1.0 - smoothstep(uIntro.x - 0.35, uIntro.x, depth));
  if ((envelope * 1.6 + glowLight) * reveal < 0.0015) {
    fragColor = vec4(0.0);
    return;
  }

  float phaseA = angle * 36.2214 * uDensity + uTime * 1.5;
  float phaseB = -angle * 21.11349 * uDensity + uTime * 1.5;
  float phaseC = angle * 22.3991 * uDensity + uTime * 1.1;
  float phaseD = -angle * 18.0234 * uDensity + uTime * 1.1;
  float strengthA = clamp(0.75 + 0.15 * sin(phaseA) + 0.2 * cos(phaseB), 0.0, 1.0);
  float strengthB = clamp(0.75 + 0.15 * sin(phaseC) + 0.2 * cos(phaseD), 0.0, 1.0);
  float widthA = abs(0.15 * 36.2214 * cos(phaseA) + 0.2 * 21.11349 * sin(phaseB)) * uDensity * slope;
  float widthB = abs(0.15 * 22.3991 * cos(phaseC) + 0.2 * 18.0234 * sin(phaseD)) * uDensity * slope;
  float pulseA = uPulsating > 0.5 ? 0.8 + 0.2 * sin(uTime * 4.5) : 1.0;
  float pulseB = uPulsating > 0.5 ? 0.8 + 0.2 * sin(uTime * 3.3) : 1.0;
  float rayLight = envelope * (0.5 * shape(strengthA, widthA) * pulseA + 0.4 * shape(strengthB, widthB) * pulseB);

  if (uHaze > 0.0) {
    float around = atan(uAim.x * dir.y - uAim.y * dir.x, cosAngle);
    vec2 drift = vec2(around * 2.2 + uTime * 0.035, depth * 2.6 - uTime * 0.11);
    float fog = 0.65 * valueNoise(drift * vec2(3.0, 1.0)) + 0.35 * valueNoise(drift * vec2(7.0, 2.3) + 4.1);
    rayLight *= mix(1.0, 0.25 + 1.2 * fog, uHaze);
  }

  if (uShadow.z > 0.0) {
    vec2 toCursor = uShadow.xy - uSource;
    float cursorDistance = length(toCursor);
    float along = dot(delta, toCursor) / max(cursorDistance * cursorDistance, 1e-4);
    float side = abs(delta.x * toCursor.y - delta.y * toCursor.x) / max(cursorDistance, 1e-4);
    float trail = max(along - 1.0, 0.0);
    float width = uShadow.w * along + 0.22 * trail * cursorDistance;
    float behind = smoothstep(0.97, 1.25, along) * exp(-trail * 1.1);
    float shade = (1.0 - smoothstep(width * 0.3, width * 1.6, side)) * behind;
    rayLight *= 1.0 - uShadow.z * 0.62 * shade;
  }

  float boost = 0.0;
  for (int i = 0; i < ${MAX_PULSES}; i++) {
    vec4 wave = uPulses[i];
    if (wave.z <= 0.0) continue;
    float x = (depth - wave.x) / wave.y;
    boost += wave.z * exp(-x * x);
  }
  float light = (rayLight * (1.0 + boost) + glowLight) * reveal;

  if (uNoise > 0.0) {
    float n = fract(sin(dot(coord * 0.02 + uTime * 0.1, vec2(12.9898, 78.233))) * 43758.5453123);
    light *= 1.0 - uNoise + uNoise * n;
  }

  float near = clamp(1.2 - distance / (uResolution.y / uScale), 0.0, 1.0);
  vec3 tint = mix(vec3(0.9), vec3(0.1, 0.3, 0.5) + near * vec3(0.8, 0.6, 0.5), uAtmosphere);
  float gray = dot(tint, vec3(0.299, 0.587, 0.114));
  vec3 hue = max(mix(vec3(gray), tint, uSaturation), 0.0) * uColor;

  float grain = (fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) - 0.5) / 255.0;
  if (uLight > 0.5) {
    vec3 color = hue * light;
    float energy = max(color.r, max(color.g, color.b));
    vec3 tone = clamp(1.0 - (1.0 - hue / max(max(hue.r, max(hue.g, hue.b)), 1e-4)) * 1.8, 0.0, 1.0);
    float warm = clamp((min(tone.r, tone.g) - tone.b) * 2.0, 0.0, 1.0);
    vec3 ink = tone * (mix(0.66, 0.94, warm) - 0.1 * smoothstep(0.4, 1.2, energy));
    float density = clamp(0.82 * (1.0 - exp(-1.5 * energy * energy)) * uOpacity + grain, 0.0, 1.0);
    fragColor = vec4(ink * density, density);
    return;
  }
  float level = light < 0.75 ? light : 0.75 + 0.25 * (1.0 - exp(-(light - 0.75) / 0.25));
  float top = max(hue.r, max(hue.g, hue.b));
  hue = mix(hue, vec3(top), smoothstep(0.8, 1.0, level) * 0.45);
  vec3 shown = clamp(hue * level, 0.0, 1.0) * level;
  fragColor = vec4(clamp(shown + grain, 0.0, level) * uOpacity, level * uOpacity);
}`;


const compile = (gl, type, source) => {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    console.error(gl.getShaderInfoLog(shader));
    gl.deleteShader(shader);
    return null;
  }
  return shader;
};

const link = gl => {
  const vertex = compile(gl, gl.VERTEX_SHADER, VERTEX);
  const fragment = compile(gl, gl.FRAGMENT_SHADER, FRAGMENT);
  const program = vertex && fragment ? gl.createProgram() : null;
  if (!vertex || !fragment || !program) {
    if (vertex) gl.deleteShader(vertex);
    if (fragment) gl.deleteShader(fragment);
    return null;
  }
  gl.attachShader(program, vertex);
  gl.attachShader(program, fragment);
  gl.linkProgram(program);
  gl.deleteShader(vertex);
  gl.deleteShader(fragment);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    console.error(gl.getProgramInfoLog(program));
    gl.deleteProgram(program);
    return null;
  }
  const uniforms = {};
  const count = gl.getProgramParameter(program, gl.ACTIVE_UNIFORMS);
  for (let index = 0; index < count; index++) {
    const info = gl.getActiveUniform(program, index);
    if (info) uniforms[info.name.replace(/\[0\]$/, '')] = gl.getUniformLocation(program, info.name);
  }
  return { program, uniforms };
};


const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

const falloff = (color, softness) => {
  const soft = clamp(softness, 0, 1);
  const core = (1 - soft) ** 1.5 * 0.85;
  const stop = (alpha, at) =>
    `color-mix(in srgb, ${color} ${(alpha * 100).toFixed(2)}%, transparent) ${(at * 100).toFixed(2)}%`;
  const list = [stop(1, 0)];
  for (let i = 0; i <= 14; i++) {
    const t = core + ((1 - core) * i) / 14;
    const g = (t - core) / (1 - core);
    const smooth = 1 - g * g * (3 - 2 * g);
    const glow = Math.exp(-4.6 * g * g) * (1 - g ** 6);
    list.push(stop(smooth + (glow - smooth) * soft, t));
  }
  return list.join(', ');
};




/** Render the React Bits light field within the cinematic hero. */
function mountRays(canvas, hero, toggle) {
  if (!canvas || !hero || !toggle) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const gl = canvas.getContext('webgl2', {alpha:true,premultipliedAlpha:true,antialias:false,depth:false,powerPreference:'low-power'});
  const shader = gl && link(gl);
  if (!shader) { canvas.hidden = true; return; }
  const vao=gl.createVertexArray(),u=shader.uniforms;
  const cursor={x:.75,y:.45},aim={x:.75,y:.45};
  const pulses=new Float32Array(16);
  let visible=false,lost=false,raf=0,last=0,time=0,width=1,height=1,scale=1,needsResize=true;
  const paused=()=>reduced.matches||toggle.getAttribute('aria-pressed')==='true';
  const active=()=>visible&&!document.hidden&&!lost;
  function resize(){
    const r=hero.getBoundingClientRect();width=Math.max(r.width,1);height=Math.max(r.height,1);
    scale=Math.min(devicePixelRatio||1,1.25,Math.sqrt(1.15e6/(width*height)));
    canvas.width=Math.max(1,Math.round(width*scale));canvas.height=Math.max(1,Math.round(height*scale));
    needsResize=false;
  }
  function render(now){
    raf=0;if(!active())return;
    if(needsResize)resize();
    if(!paused()&&last&&now-last<32){raf=requestAnimationFrame(render);return}
    const dt=last?Math.min((now-last)/1000,.05):0;last=now;
    if(!paused()){time+=dt*.7;aim.x+=(cursor.x-aim.x)*.085;aim.y+=(cursor.y-aim.y)*.085}
    const sx=width*.91,sy=-height*.12,dx=-.37+(aim.x-.75)*.18,dy=.93+(aim.y-.45)*.08,mag=Math.hypot(dx,dy);
    gl.viewport(0,0,canvas.width,canvas.height);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.useProgram(shader.program);gl.bindVertexArray(vao);
    gl.uniform2f(u.uResolution,canvas.width,canvas.height);gl.uniform1f(u.uScale,scale);gl.uniform1f(u.uTime,time);
    gl.uniform2f(u.uSource,sx,sy);gl.uniform2f(u.uAim,dx/mag,dy/mag);gl.uniform1f(u.uReach,Math.max(width,height));
    gl.uniform3f(u.uColor,.34,.70,1);gl.uniform1f(u.uSpread,.53);gl.uniform1f(u.uLength,1.85);gl.uniform1f(u.uFade,1.5);
    gl.uniform1f(u.uSaturation,1);gl.uniform1f(u.uPulsating,0);gl.uniform1f(u.uNoise,0);gl.uniform1f(u.uDistortion,.08);
    gl.uniform1f(u.uDensity,2.1);gl.uniform1f(u.uSharpness,.72);gl.uniform1f(u.uGlow,.52);gl.uniform1f(u.uHaze,.16);
    gl.uniform1f(u.uAtmosphere,.65);gl.uniform1f(u.uIntensity,1.38);
    gl.uniform4f(u.uShadow,0,0,0,16);gl.uniform4fv(u.uPulses,pulses);gl.uniform2f(u.uIntro,2.6,1);
    gl.uniform1f(u.uLight,0);gl.uniform1f(u.uOpacity,.81);gl.drawArrays(gl.TRIANGLES,0,3);
    canvas.dataset.ready='true';if(!paused())raf=requestAnimationFrame(render);
  }
  function wake(){if(raf)cancelAnimationFrame(raf);raf=0;last=0;if(active())raf=requestAnimationFrame(render)}
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;wake()},{threshold:.04}).observe(hero);
  new ResizeObserver(()=>{needsResize=true;wake()}).observe(hero);
  new MutationObserver(wake).observe(toggle,{attributes:true,attributeFilter:['aria-pressed']});
  hero.addEventListener('pointermove',e=>{if(paused()||e.pointerType==='touch')return;const r=hero.getBoundingClientRect();cursor.x=(e.clientX-r.left)/r.width;cursor.y=(e.clientY-r.top)/r.height});
  hero.addEventListener('pointerleave',()=>{cursor.x=.75;cursor.y=.45});
  reduced.addEventListener('change',wake);document.addEventListener('visibilitychange',wake);
  canvas.addEventListener('webglcontextlost',()=>{lost=true;canvas.hidden=true;wake()});
}

/** SpotlightCard's gradient falloff and layered edge: integrated, not a standalone component distribution. */
function mountSpotlight(card) {
  card.classList.add('rb-spotlight');
  const color=card.classList.contains('warm-card')?'#e9b378':card.classList.contains('teal-card')?'#62e8d0':'#56a9ff';
  const light=document.createElement('span'),edge=document.createElement('span');
  light.className='rb-card-light';edge.className='rb-card-edge';
  light.setAttribute('aria-hidden','true');edge.setAttribute('aria-hidden','true');
  card.prepend(light);card.append(edge);
  const fill=falloff(color,.78),rim=falloff(color,.95);
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  let frame=0,point={x:0,y:0},target={x:0,y:0},first=true,focus=false,inside=false;
  function draw(){
    frame=0;const factor=reduced.matches?1:.22;
    point.x+=(target.x-point.x)*factor;point.y+=(target.y-point.y)*factor;
    light.style.background=`radial-gradient(circle 320px at ${point.x.toFixed(1)}px ${point.y.toFixed(1)}px, ${fill})`;
    edge.style.background=`radial-gradient(circle 210px at ${point.x.toFixed(1)}px ${point.y.toFixed(1)}px, ${rim})`;
    if(Math.abs(point.x-target.x)+Math.abs(point.y-target.y)>.7)frame=requestAnimationFrame(draw);
  }
  function update(x,y){target={x,y};if(first){point={...target};first=false}if(!frame)frame=requestAnimationFrame(draw)}
  function state(){card.classList.toggle('rb-hot',inside||focus);if(!inside&&!focus){first=true;card.style.removeProperty('--tilt-x');card.style.removeProperty('--tilt-y')}}
  card.addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;const r=card.getBoundingClientRect();inside=true;update(e.clientX-r.left,e.clientY-r.top);state();if(!reduced.matches){card.style.setProperty('--tilt-x',`${((e.clientY-r.top)/r.height-.5)*-4}deg`);card.style.setProperty('--tilt-y',`${((e.clientX-r.left)/r.width-.5)*4}deg`)}});
  card.addEventListener('pointerleave',()=>{inside=false;state()});
  card.addEventListener('focusin',()=>{focus=true;const r=card.getBoundingClientRect();update(r.width/2,r.height/2);state()});
  card.addEventListener('focusout',e=>{if(!card.contains(e.relatedTarget)){focus=false;state()}});
}
mountRays(document.querySelector('#core-light-rays'),document.querySelector('.cinematic-hero'),document.querySelector('#motion-toggle'));
document.querySelectorAll('.interactive-card').forEach(mountSpotlight);
const motionControl=document.querySelector('#motion-toggle');
if(motionControl)new MutationObserver(()=>document.documentElement.classList.toggle('experience-paused',motionControl.getAttribute('aria-pressed')==='true')).observe(motionControl,{attributes:true,attributeFilter:['aria-pressed']});
const visualObserver=new IntersectionObserver(entries=>entries.forEach(e=>e.target.classList.toggle('visual-in-view',e.isIntersecting)),{threshold:.05});
document.querySelectorAll('.card-art,.eco-art').forEach(e=>visualObserver.observe(e));
