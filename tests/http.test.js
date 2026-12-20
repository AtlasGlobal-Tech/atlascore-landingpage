import test from 'node:test';
import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
test('preview serves extensionless pages and assets with safe HTTP behavior', {timeout:20000},async()=>{
 const child=spawn(process.execPath,['scripts/serve.js'],{env:{...process.env,PORT:'0'},stdio:['ignore','pipe','pipe']});
 try{
  const base=await new Promise((resolve,reject)=>{let out='';const timer=setTimeout(()=>reject(new Error('Preview startup timeout')),10000);
   child.once('error',e=>{clearTimeout(timer);reject(e);});
   child.stdout.on('data',chunk=>{out+=chunk;const m=out.match(/http:\/\/127\.0\.0\.1:\d+/);if(m){clearTimeout(timer);resolve(m[0]);}});
   child.once('exit',code=>{clearTimeout(timer);reject(new Error('Preview exited: '+code));});
  });
  for(const route of ['/','/architecture','/security','/company','/ecosystem','/partners','/privacy','/terms','/team']){
   const response=await fetch(base+route);assert.equal(response.status,200,route);assert.ok((await response.text()).match(/<h1[ >]/));
   assert.equal(response.headers.get('x-content-type-options'),'nosniff');assert.ok(response.headers.get('content-security-policy').includes("script-src 'self'"));
  }
  assert.ok((await fetch(base+'/src/main.js')).headers.get('content-type').includes('javascript'));
  assert.ok((await fetch(base+'/src/motion/hero.js')).headers.get('content-type').includes('javascript'));
  assert.equal((await fetch(base+'/src/assets/atlascore-cinematic-hero.webp',{method:'HEAD'})).headers.get('content-type'),'image/webp');
  for(const name of ['data-tunnel.mp4','value-flow.mp4']){const r=await fetch(base+'/src/assets/'+name,{method:'HEAD'});assert.equal(r.status,200);assert.equal(r.headers.get('content-type'),'video/mp4');}
  assert.equal((await fetch(base+'/company',{method:'HEAD'})).status,200);
  assert.equal((await fetch(base+'/company',{method:'POST'})).status,405);
  const missing=await fetch(base+'/does-not-exist');assert.equal(missing.status,404);assert.ok((await missing.text()).includes('Page not found'));
 }finally{child.kill();}
});

