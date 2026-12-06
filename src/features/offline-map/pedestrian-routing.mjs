const radius=6371008.8;
export const inBounds=([x,y],[w,s,e,n])=>Number.isFinite(x)&&Number.isFinite(y)&&x>=w&&x<=e&&y>=s&&y<=n;
export function earthDistance([x,y],[b,c]){
 const r=Math.PI/180, d=(c-y)*r,e=(b-x)*r;
 return 2*radius*Math.asin(Math.sqrt(Math.min(1,Math.sin(d/2)**2+Math.cos(y*r)*Math.cos(c*r)*Math.sin(e/2)**2)));
}
export function compileWalkingGraph(data){
 if(data.schema!==1||data.profile!=='walk'||!Array.isArray(data.nodes)||!Array.isArray(data.edges))throw Error('Invalid walking graph');
 const vertices=new Map(),adj=new Map();
 for(const [key,x,y] of data.nodes){
  if(!Number.isSafeInteger(key)||key<=0||vertices.has(key)||!inBounds([x,y],data.bounds))throw Error('Invalid graph node');
  vertices.set(key,[x,y]);adj.set(key,[]);
 }
 const edgeIds=new Set();
 for(const [u,v,way,name,kind,dm] of data.edges){
  const a=vertices.get(u),b=vertices.get(v),id=`${u}/${v}/${way}`;
  if(!a||!b||u===v||!Number.isSafeInteger(way)||way<=0||edgeIds.has(id)||typeof name!=='string'||name.length>100||typeof kind!=='string'||!Number.isSafeInteger(dm)||dm<1||Math.abs(earthDistance(a,b)-dm/10)>.25)throw Error('Invalid graph edge');
  edgeIds.add(id);adj.get(u).push({u,v,way,name,kind,meters:dm/10});
 }
 return {bounds:data.bounds,vertices,adj};
}
const snapLimit=35;
function closest(graph,p){
 let best=null,limit=snapLimit;
 for(const [id,at] of graph.vertices){const d=earthDistance(p,at);if(d<=limit){best={id,at,distance:d};limit=d}}
 return best;
}
export function walkingRoute(graph,origin,destination){
 if(!inBounds(origin,graph.bounds)||!inBounds(destination,graph.bounds))return {status:'outside'};
 const start=closest(graph,origin),end=closest(graph,destination);
 if(!start||!end)return {status:'no-access-point'};
 if(start.id===end.id)return {status:'same-point'};
 const dist=new Map([[start.id,0]]),back=new Map(),open=new Set([start.id]);
 while(open.size){
  let u,lowest=Infinity;for(const q of open){const z=dist.get(q);if(z<lowest){lowest=z;u=q}}
  open.delete(u);
  if(u===end.id)break;
  for(const edge of graph.adj.get(u)){
   const v=edge.v,z=lowest+edge.meters;
   if(z<(dist.get(v)??Infinity)){dist.set(v,z);back.set(v,edge);open.add(v)}
  }
 }
 if(!back.has(end.id))return {status:'no-route'};
 const edges=[];
 for(let u=end.id;u!==start.id;){const edge=back.get(u);edges.push(edge);u=edge.u}
 edges.reverse();
 const points=[start.at,...edges.map(e=>graph.vertices.get(e.v))],sections=[];
 for(const edge of edges){
  const label=edge.name||(edge.kind==='steps'?'Mapped steps':['path','footway'].includes(edge.kind)?'Unnamed footpath':'Unnamed mapped road');
  const prev=sections.at(-1);
  if(prev?.label===label)prev.meters+=edge.meters;
  else sections.push({label,meters:edge.meters});
 }
 return {status:'ok',points,edges,sections,meters:dist.get(end.id),start,end};
}
