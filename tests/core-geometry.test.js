import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {CORE_PIECES,area,makeCoreMesh} from '../src/core-geometry.js';
test('five mesh outlines exactly follow the approved SVG mark',async()=>{
 const svg=await readFile(new URL('../src/mark.svg',import.meta.url),'utf8');
 const paths=[...svg.matchAll(/<path d="([^"]+)"/g)].map(m=>{
  let x=0,y=0;const points=[];
  for(const [,cmd,args] of m[1].matchAll(/([MLHVZ])([^MLHVZ]*)/g)){
   const values=args.trim().split(/[ ,]+/).filter(Boolean).map(Number);
   if(cmd==='Z')continue;
   if(cmd==='V')y=values[0];else if(cmd==='H')x=values[0];else [x,y]=values;
   points.push([x,y]);
  }
  return points;
 });
 assert.deepEqual(CORE_PIECES.map(p=>p.svg),paths);
});
test('all concave front faces triangulate with conserved area; extruded normals are finite and normalized',()=>{
 for(const piece of CORE_PIECES){
  const m=makeCoreMesh(piece),polygonArea=area(m.face);
  assert.ok(polygonArea>0,piece.name);
  const triArea=m.triangles.reduce((s,t)=>s+area(t.map(i=>m.face[i])),0);
  assert.ok(Math.abs(triArea-polygonArea)<1e-8,piece.name);
  assert.equal(m.triangles.length,m.face.length-2);
  assert.equal(m.vertices.length%21,0);
  assert.ok([...m.vertices].every(Number.isFinite));
  for(let i=0;i<m.vertices.length;i+=7){assert.ok(Math.abs(Math.hypot(...m.vertices.slice(i+3,i+6))-1)<1e-6);assert.ok(Math.abs(m.vertices[i+2])<=.141)}
  assert.ok(m.vertices.some((x,i)=>i%7===2&&x>.13));
  assert.ok(m.vertices.some((x,i)=>i%7===2&&x<-.13));
 }
});
test('3D renderer ships with local fallback and pause controls',async()=>{
 const home=await readFile(new URL('../dist/index.html',import.meta.url),'utf8'),js=await readFile(new URL('../dist/src/core-3d.js',import.meta.url),'utf8');
 assert.ok(home.includes('id="core-live-3d"'));assert.ok(home.includes('src="/src/core-3d.js"'));assert.ok(home.includes('atlascore-cinematic-hero.webp'));
 for(const name of ['webgl2','DEPTH_TEST','drawArrays','IntersectionObserver','webglcontextlost','prefers-reduced-motion','has-live-core','document.hidden','aria-pressed'])assert.ok(js.includes(name),name);
});
