// Canonical AtlasCore A–Core mark: coordinates from src/mark.svg, not a redesigned logo.
export const CORE_PIECES = [
 {name:'titanium',color:[.79,.84,.9],svg:[[16,36],[64,8],[84,19],[37,46],[37,78],[16,66]]},
 {name:'blue',color:[.025,.30,.94],svg:[[68,35],[89,23],[112,36],[112,63],[95,53]]},
 {name:'silver',color:[.52,.62,.74],svg:[[95,53],[112,63],[112,91],[95,102]]},
 {name:'teal',color:[.01,.66,.56],svg:[[16,72],[64,100],[81,90],[81,50],[93,57],[93,98],[64,120],[16,92]]},
 {name:'inner',color:[.62,.72,.82],svg:[[42,48],[64,35],[81,45],[81,55],[64,46],[42,59]]}
];
export const area = p=>p.reduce((a,v,i)=>{const w=p[(i+1)%p.length];return a+v[0]*w[1]-w[0]*v[1]},0)/2;
const cross=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
const within=(p,a,b,c)=>cross(a,b,p)>=-1e-9&&cross(b,c,p)>=-1e-9&&cross(c,a,p)>=-1e-9;
export function triangulate(p){
 const remaining=p.map((_,i)=>i),out=[];
 if(area(p)<0)remaining.reverse();
 for(let guard=0;remaining.length>3&&guard<p.length*p.length;guard++){
  let cut=false;
  for(let i=0;i<remaining.length;i++){
   const a=remaining[(i+remaining.length-1)%remaining.length],b=remaining[i],c=remaining[(i+1)%remaining.length];
   if(cross(p[a],p[b],p[c])<=1e-10)continue;
   if(remaining.some(j=>j!==a&&j!==b&&j!==c&&within(p[j],p[a],p[b],p[c])))continue;
   out.push([a,b,c]);remaining.splice(i,1);cut=true;break;
  }
  if(!cut)throw new Error('Invalid or self-intersecting polygon');
 }
 if(remaining.length!==3)throw new Error('Triangulation incomplete');
 out.push([...remaining]);return out;
}
const norm=v=>{const m=Math.hypot(...v)||1;return v.map(x=>x/m)};
const sub=(a,b)=>a.map((v,i)=>v-b[i]);
const vecCross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
function inset(p,d){
 return p.map((q,i)=>{
  const prev=p[(i+p.length-1)%p.length],next=p[(i+1)%p.length];
  const a=norm([-(q[1]-prev[1]),q[0]-prev[0]]),b=norm([-(next[1]-q[1]),next[0]-q[0]]);
  const dot=a[0]*b[0]+a[1]*b[1],den=Math.max(.35,1+dot);
  return [q[0]+d*(a[0]+b[0])/den,q[1]+d*(a[1]+b[1])/den];
 });
}
export function makeCoreMesh(piece){
 let outline=piece.svg.map(([x,y])=>[(x-64)/48,(64-y)/48]);
 if(area(outline)<0)outline.reverse();
 const face=inset(outline,.021),tri=triangulate(face),depth=.28,bevel=.036;
 const rings=[{p:face,z:depth/2},{p:outline,z:depth/2-bevel},{p:outline,z:-depth/2+bevel},{p:face,z:-depth/2}];
 const data=[];
 function triangle(a,b,c,normal,surface){for(const v of [a,b,c])data.push(...v,...normal,surface)}
 function quad(a,b,c,d,surface){const n=norm(vecCross(sub(b,a),sub(c,a)));triangle(a,b,c,n,surface);triangle(a,c,d,n,surface)}
 for(const [a,b,c] of tri){
  triangle([...face[a],rings[0].z],[...face[b],rings[0].z],[...face[c],rings[0].z],[0,0,1],0);
  triangle([...face[c],rings[3].z],[...face[b],rings[3].z],[...face[a],rings[3].z],[0,0,-1],0);
 }
 for(let r=0;r<rings.length-1;r++)for(let i=0;i<outline.length;i++){
  const j=(i+1)%outline.length,top=rings[r],bottom=rings[r+1];
  quad([...top.p[i],top.z],[...bottom.p[i],bottom.z],[...bottom.p[j],bottom.z],[...top.p[j],top.z],r===1?1:2);
 }
 const center=outline.reduce((a,v)=>[a[0]+v[0]/outline.length,a[1]+v[1]/outline.length],[0,0]);
 return {name:piece.name,color:piece.color,center,outline,face,triangles:tri,vertices:new Float32Array(data)};
}
