import treaty from './data/ph-id-eez.json';
type Kind='agreed-eez'|'archipelagic-baseline'|'territorial-sea'|'contiguous-zone'|'eez-limit'|'continental-shelf'|'claim';
type Layer={id:string;name:string;source:string;datum:'WGS84';kind:Kind;lines:number[][][]};
const kinds:Kind[]=['agreed-eez','archipelagic-baseline','territorial-sea','contiguous-zone','eez-limit','continental-shelf','claim'];
const imports=import.meta.glob('./data/maritime/*.json',{eager:true,import:'default'}) as Record<string,unknown>;
function valid(value:unknown):value is Layer{
 if(!value||typeof value!=='object')return false;
 const a=value as Layer;
 return typeof a.id==='string'&&typeof a.name==='string'&&typeof a.source==='string'&&a.datum==='WGS84'&&kinds.includes(a.kind)&&Array.isArray(a.lines)&&a.lines.length>0&&a.lines.every(line=>Array.isArray(line)&&line.length>=2&&line.every(p=>Array.isArray(p)&&p.length===2&&p.every(Number.isFinite)&&Math.abs(p[0])<=180&&Math.abs(p[1])<=90));
}
const layers:Layer[]=[{id:treaty.id,name:treaty.name,source:treaty.source,datum:'WGS84',kind:'agreed-eez',lines:[treaty.coordinates]},...Object.values(imports).filter(valid)];
export const maritimeLines=layers.flatMap(layer=>layer.lines.map((coords,i)=>({id:layer.id+':'+i,name:layer.name,source:layer.source,kind:layer.kind,path:coords.map(([lon,lat],j)=>(j?'L':'M')+lon+' '+(-lat)).join(' ')})));
export const maritimeLegend='Maritime reference · '+layers.length+' layer'+(layers.length===1?' (PH–Indonesia EEZ only)':'s · partial coverage');
