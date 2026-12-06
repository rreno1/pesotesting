// Pure offline lookup rules. Boundaries and contradictory coverage fail closed.
function ringRelation(lon,lat,ring){
 if(!Array.isArray(ring)||ring.length<4)return 'invalid';
 const valid=p=>Array.isArray(p)&&p.length===2&&p.every(Number.isFinite)&&Math.abs(p[0])<=180&&Math.abs(p[1])<=90;
 if(!ring.every(valid)||ring[0][0]!==ring[ring.length-1][0]||ring[0][1]!==ring[ring.length-1][1])return 'invalid';
 let inside=false,boundary=false;
 for(let i=1;i<ring.length;i++){
  const [x,y]=ring[i-1],[a,b]=ring[i],dx=a-x,dy=b-y;
  if(Math.abs(dx)>180)return 'invalid';
  const length=Math.hypot(dx,dy);
  if(length===0)continue;
  const t=((lon-x)*dx+(lat-y)*dy)/(length*length);
  if(t>=0&&t<=1&&Math.abs((lon-x)*dy-(lat-y)*dx)/length<=1e-10)boundary=true;
  if((y>lat)!==(b>lat)&&lon<(a-x)*(lat-y)/(b-y)+x)inside=!inside;
 }
 return boundary?'boundary':inside?'inside':'outside';
}
export function resolveAddress(tile,lon,lat){
 if(!tile||typeof tile.source!=='string'||!tile.source.trim()||!Array.isArray(tile.areas))return undefined;
 const addresses=new Set();
 for(const area of tile.areas){
  if(!area||typeof area.address!=='string'||!area.address.trim()||!Array.isArray(area.polygons)||!area.polygons.length)return undefined;
  for(const polygon of area.polygons){
   if(!Array.isArray(polygon)||!polygon.length)return undefined;
   const relations=polygon.map(r=>ringRelation(lon,lat,r));
   if(relations.includes('invalid')||relations.includes('boundary'))return undefined;
   if(relations[0]==='inside'&&!relations.slice(1).includes('inside'))addresses.add(area.address.trim());
  }
 }
 return addresses.size===1?[...addresses][0]:undefined;
}
export function resolveElevation(tile,lon,lat){
 if(!tile||typeof tile.source!=='string'||!tile.source.trim()||tile.datum!=='EGM2008')return undefined;
 const {west,north,step,width,height,values}=tile;
 if(![west,north,step].every(Number.isFinite)||step<=0||!Number.isSafeInteger(width)||!Number.isSafeInteger(height)||width<=0||height<=0||!Number.isSafeInteger(width*height)||!Array.isArray(values)||values.length!==width*height)return undefined;
 if(west< -180||north>90||west+step*width>180+1e-9||north-step*height< -90-1e-9)return undefined;
 const x=Math.floor((lon-west)/step),y=Math.floor((north-lat)/step);
 if(x<0||y<0||x>=width||y>=height)return undefined;
 const v=values[y*width+x];return typeof v==='number'&&Number.isFinite(v)?v:undefined;
}
