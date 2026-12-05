import type {StyleSpecification,LayerSpecification} from 'maplibre-gl';
const STYLE='https://tiles.openfreemap.org/styles/liberty';
export async function loadStyle():Promise<StyleSpecification>{
 const res=await fetch(STYLE);if(!res.ok)throw Error('Map style unavailable');const style=await res.json() as StyleSpecification;
 const layers=style.layers.filter(l=>!(/building|housenumber|poi|hillshade|satellite|landuse|landcover|park/i.test(l.id)||('source-layer' in l&&/building|poi|landuse|landcover/i.test(String(l['source-layer'])))));
 style.layers=layers.map(l=>{
 const id=l.id.toLowerCase(); const copy={...l,paint:{...('paint' in l?l.paint:{})}} as LayerSpecification;
 const paint=(copy as unknown as {paint:Record<string,unknown>}).paint;
 if(l.type==='background')paint['background-color']='#090b0c';
 if(l.type==='fill'){paint['fill-color']=id.includes('water')?'#090b0c':'#14191c';paint['fill-outline-color']='#555e64';delete paint['fill-pattern'];}
 if(l.type==='line'){paint['line-color']=/boundary|admin/.test(id)?'#717b80':/water/.test(id)?'#78858d':/motorway|trunk|primary/.test(id)?'#e1e5e8':'#9aa4aa';delete paint['line-pattern'];}
 if(l.type==='symbol'){paint['text-color']='#e5e9eb';paint['text-halo-color']='#090b0c';paint['text-halo-width']=1.5; if('layout' in copy){const layout={...copy.layout} as Record<string,unknown>;delete layout['icon-image'];(copy as unknown as {layout:Record<string,unknown>}).layout=layout;}}
 return copy;
 });return style;
}
