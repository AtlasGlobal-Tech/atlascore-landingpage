import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile,stat} from 'node:fs/promises';
const routes=['/','/architecture','/security','/company','/ecosystem','/partners','/privacy','/terms','/team'];
const fileFor=path=>new URL('../dist'+(path==='/'?'/index.html':path.includes('.')?path:path+'/index.html'),import.meta.url);
test('institutional routes have unique metadata, one main heading and working internal references',async()=>{
 const titles=new Set();
 for(const route of routes){
  const html=await readFile(fileFor(route),'utf8');assert.equal((html.match(/<h1[ >]/g)||[]).length,1,route);
  const title=html.match(/<title>(.*?)<\/title>/)?.[1];assert.ok(title);assert.ok(!titles.has(title));titles.add(title);
  assert.ok(html.includes('name="description"'));assert.ok(html.includes('rel="canonical"'));assert.ok(html.includes('lang="en"'));
  const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);assert.equal(ids.length,new Set(ids).size,'duplicate id: '+route);
  for(const [,target]of html.matchAll(/(?:href|src)="([^"]+)"/g)){
   if(target.startsWith('#'))assert.ok(ids.includes(target.slice(1)),route+': missing '+target);
   else if(target.startsWith('/')){const [path,fragment]=target.split('#');assert.ok((await stat(fileFor(path))).isFile(),route+': broken '+target);if(fragment){const dest=await readFile(fileFor(path),'utf8');assert.ok(dest.includes(`id="${fragment}"`),route+': missing '+target);}}
   assert.ok(!target.startsWith('javascript:'));
  }
 }
});
test('visual examples and product scope are identified without live financial claims',async()=>{
 const home=await readFile(fileFor('/'),'utf8'),arch=await readFile(fileFor('/architecture'),'utf8');
 assert.ok(home.includes('CONCEPT VISUALIZATION'));assert.ok(home.includes('INTERACTIVE EXAMPLE'));
 assert.ok(home.includes('sandbox-only'));assert.ok(home.includes('Planned'));
 assert.ok(arch.includes('Implemented and tested foundation'));assert.ok(arch.includes('not implemented'));
});
test('self-contained site matches its no-tracking asset boundary',async()=>{
 for(const route of routes){const html=await readFile(fileFor(route),'utf8');
 assert.equal(/<iframe|<form|<script[^>]+src="https?:|<link[^>]+href="https?:/i.test(html.replace(/<link rel="canonical"[^>]*>/g,'')),false,route);}
 const js=await readFile(fileFor('/src/main.js'),'utf8');assert.equal(/\bfetch\s*\(|XMLHttpRequest|localStorage|document\.cookie/.test(js),false);
 const robots=await readFile(fileFor('/robots.txt'),'utf8');assert.ok(robots.includes('https://atlascore.digital/sitemap.xml'));
});

test('partner and portfolio pages disclose boundaries',async()=>{const partners=await readFile(fileFor('/partners'),'utf8'),ecosystem=await readFile(fileFor('/ecosystem'),'utf8');assert.ok(partners.includes('No live financial processing'));assert.ok(partners.includes('written release approval'));assert.ok(ecosystem.includes('Client seeds remain under client control'));assert.ok(ecosystem.includes('No provider approval'));});


test('original tubes and titanium identity share the hero with accessible motion controls',async()=>{
 const h=await readFile(fileFor('/'),'utf8');
 for(const id of ['hero-tubes','core-trigger','core-fragments','motion-toggle','flow-toggle'])assert.ok(h.includes('id="'+id+'"'),id);
 assert.ok(h.includes('/src/assets/atlascore-titanium-lockup.webp'));
 assert.ok(h.includes('/src/assets/atlascore-titanium-core.webp'));
 assert.ok(h.includes('aria-describedby="core-hint"'));
 assert.doesNotMatch(h,/id="(?:portal-video|core-live-3d|living-field|core-light-rays)"/);
 assert.equal((h.match(/<video[^>]*muted playsinline/g)||[]).length,1);
 assert.doesNotMatch(h,/<video[^>]*autoplay/);
 const j=await readFile(fileFor('/src/motion/hero.js'),'utf8');
 for(const s of ['prefers-reduced-motion','IntersectionObserver','visibilitychange',"import('./tubes1.min.js')",'engine.dispose()','makeCoreParticlePainter','webglcontextlost','3120'])assert.ok(j.includes(s),s);
 const css=await readFile(fileFor('/src/identity.css'),'utf8');assert.match(css,/atlascore-tubes-still\.webp/);
 for(const route of routes)assert.match(await readFile(fileFor(route),'utf8'),/atlascore-titanium-lockup\.webp/);
});

test('free React Bits visual effects remain first-party and preserve scope/navigation',async()=>{
 const home=await readFile(fileFor('/'),'utf8');
 assert.ok(home.includes('type="module" src="/src/react-bits-motion.js"'));
 assert.equal((home.match(/class="(?:eco-card )?interactive-card(?: [^"]*)?"/g)||[]).length,7);
 assert.equal((home.match(/class="card-link"/g)||[]).length,7);
 const motion=await readFile(fileFor('/src/react-bits-motion.js'),'utf8');
 for(const s of ['getContext(\'webgl2\'','IntersectionObserver','ResizeObserver','prefers-reduced-motion','webglcontextlost','document.hidden','falloff','aria-pressed'])assert.ok(motion.includes(s),s);
 const notice=await readFile(fileFor('/src/react-bits-LICENSE.txt'),'utf8');
 assert.ok(notice.includes('David Haz'));assert.ok(notice.includes('Commons Clause'));
 const css=await readFile(fileFor('/src/experience.css'),'utf8');
 for(const s of ['.rb-card-light','.rb-card-edge','prefers-reduced-motion','animation-play-state:paused','@media(max-width:520px)'])assert.ok(css.includes(s),s);
});


test('Editorial portfolio navigation use local assets and explicit scope',async()=>{
 const home=await readFile(fileFor('/'),'utf8');
 for(const id of ['network-map','network-canvas','network-threads','network-detail'])assert.ok(home.includes('id="'+id+'"'));
 assert.equal((home.match(/class="network-node"/g)||[]).length,6);
 assert.ok(home.includes('Conceptual relationships, not a real-time service status.'));
 const scene=await readFile(fileFor('/src/living-scene.js'),'utf8');
 for(const s of ["getContext('2d')",'aria-pressed','IntersectionObserver','visibilitychange','prefers-reduced-motion','https://depix.center','https://atlaswallet.org'])assert.ok(scene.includes(s),s);
 const threads=await readFile(fileFor('/src/threads-motion.js'),'utf8');
 for(const s of ["getContext('webgl2'",'drawArraysInstanced','webglcontextlost','IntersectionObserver','document.hidden','aria-pressed'])assert.ok(threads.includes(s),s);
 const shader=await readFile(fileFor('/src/threads-shaders.js'),'utf8');assert.ok(shader.includes('David Haz'));assert.ok(shader.includes('Perlin2D'));
});

test('Team presents three virtual identities with locally bundled optional 3D badges',async()=>{
 const home=await readFile(fileFor('/'),'utf8'),team=await readFile(fileFor('/team'),'utf8'),script=await readFile(fileFor('/src/team.js'),'utf8');
 assert.ok(home.includes('href="/team"'));
 for(const [key,name] of [['diana','Diana Alves'],['adrian','Adrian Costa'],['elisa','Elisa Moreira']]){
  assert.ok(team.includes(name));
  for(const side of ['front','back'])assert.ok((await stat(fileFor('/src/assets/team/'+key+'-'+side+'.webp'))).size>1000);
 }
 assert.ok(team.includes('fictional AI-generated characters'));
 assert.equal((team.match(/class="team-activate"/g)||[]).length,3);
 assert.equal((team.match(/class="team-reverse"/g)||[]).length,3);
 for(const s of ['prefers-reduced-motion','visibilitychange','dispose?.()','import(\'/src/team-runtime/team-lanyard.js\')'])assert.ok(script.includes(s),s);
 assert.ok((await stat(fileFor('/src/team-runtime/team-lanyard.js'))).size>10000);
});
