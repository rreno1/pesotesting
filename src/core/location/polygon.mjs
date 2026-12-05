// Shared WGS84 polygon operations. Boundary points are included deliberately.
export function ringRelation(point,ring){
 const [x,y]=point;let inside=false;
 for(let i=0,j=ring.length-1;i<ring.length;j=i++){
  const [ax,ay]=ring[j],[bx,by]=ring[i],dx=bx-ax,dy=by-ay;
  if(Math.abs(dx)+Math.abs(dy)>0&&Math.abs((x-ax)*dy-(y-ay)*dx)<=1e-10*Math.hypot(dx,dy)&&x>=Math.min(ax,bx)-1e-10&&x<=Math.max(ax,bx)+1e-10&&y>=Math.min(ay,by)-1e-10&&y<=Math.max(ay,by)+1e-10)return 2;
  if((ay>y)!==(by>y)&&x<(bx-ax)*(y-ay)/(by-ay)+ax)inside=!inside;
 }return inside?1:0;
}
export function polygonContains(point,polygon){
 const outer=ringRelation(point,polygon[0]);if(!outer)return false;
 return !polygon.slice(1).some(h=>ringRelation(point,h)===1);
}
export function contains(point,geometry){return (geometry.type==='Polygon'?[geometry.coordinates]:geometry.coordinates).some(p=>polygonContains(point,p))}
export function boundingBox(geometry){
 let w=Infinity,s=Infinity,e=-Infinity,n=-Infinity;
 for(const p of geometry.type==='Polygon'?[geometry.coordinates]:geometry.coordinates)for(const r of p)for(const [x,y] of r){w=Math.min(w,x);s=Math.min(s,y);e=Math.max(e,x);n=Math.max(n,y)}
 return [w,s,e,n]
}
export function interiorPoint(geometry){
 // Select a point on the widest interior scanline segment, not a centroid outside the polygon.
 let best=null,width=0;
 for(const p of geometry.type==='Polygon'?[geometry.coordinates]:geometry.coordinates){
  const [,s,,n]=boundingBox({type:'Polygon',coordinates:p});
  for(let k=0;k<13;k++){const y=s+(n-s)*(k+.5)/13;const xs=[];
   for(const r of p)for(let i=0,j=r.length-1;i<r.length;j=i++){const a=r[j],b=r[i];if((a[1]>y)!==(b[1]>y))xs.push(a[0]+(y-a[1])*(b[0]-a[0])/(b[1]-a[1]))}
   xs.sort((a,b)=>a-b);for(let i=0;i+1<xs.length;i++){const d=xs[i+1]-xs[i],candidate=[(xs[i]+xs[i+1])/2,y];if(d>width&&polygonContains(candidate,p)){width=d;best=candidate}}
  }
 }return best;
}
