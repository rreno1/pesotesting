export type Bounds=[number,number,number,number];
/** Build once; retain dataset order and deduplicate rows spanning multiple cells. */
export class SpatialIndex<T>{
 private cells=new Map<string,number[]>();
 private ids=new Map<T,number>();
 private boxes:Bounds[];
 constructor(private rows:readonly T[],bounds:(row:T)=>Bounds,private step:number){
  this.boxes=rows.map(bounds);
  for(let i=0;i<rows.length;i++){this.ids.set(rows[i],i);const [l,t,r,b]=this.boxes[i];
   for(let x=Math.floor(l/step);x<=Math.floor(r/step);x++)for(let y=Math.floor(t/step);y<=Math.floor(b/step);y++){const key=x+':'+y;const cell=this.cells.get(key);if(cell)cell.push(i);else this.cells.set(key,[i]);}
  }
 }
 key(row:T){return this.ids.get(row)}
 query([l,t,r,b]:Bounds):T[]{
  const ids=new Set<number>(),s=this.step;
  for(let x=Math.floor(Math.max(-180,l)/s);x<=Math.floor(Math.min(180,r)/s);x++)for(let y=Math.floor(Math.max(-90,t)/s);y<=Math.floor(Math.min(90,b)/s);y++)for(const i of this.cells.get(x+':'+y)??[])ids.add(i);
  return [...ids].sort((a,b)=>a-b).filter(i=>{const [a,c,d,e]=this.boxes[i];return a<=r&&d>=l&&c<=b&&e>=t}).map(i=>this.rows[i]);
 }
}
