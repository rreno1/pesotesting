import type {Map as GLMap,GeoJSONSource} from 'maplibre-gl';
import {administrativeOverlay} from '../../core/location/administrative';
const empty={type:'FeatureCollection' as const,features:[]};
export function attachAdministrativeOverlay(map:GLMap){
 let alive=true,revision=0,timer:ReturnType<typeof setTimeout>|undefined;
 function update(){const current=++revision;if(timer)clearTimeout(timer);timer=setTimeout(async()=>{if(!alive||!map.isStyleLoaded())return;const p=map.getSource('ph-admin') as GeoJSONSource|undefined,l=map.getSource('ph-admin-labels') as GeoJSONSource|undefined;if(!p||!l)return;const b=map.getBounds(),box:[number,number,number,number]=[b.getWest(),b.getSouth(),b.getEast(),b.getNorth()];
 if(map.getZoom()<11||box[2]<116||box[0]>127||box[3]<4||box[1]>21||box[2]-box[0]>3||box[3]-box[1]>3){p.setData(empty);l.setData(empty);return}
 try{const result=await administrativeOverlay(box);if(alive&&current===revision&&map.getSource('ph-admin')===p){p.setData(result.polygons);l.setData(result.labels)}}catch{if(alive&&current===revision&&map.getSource('ph-admin')===p){p.setData(empty);l.setData(empty)}}
 },120)}
 map.on('moveend',update);map.on('style.load',update);map.on('load',update);
 return ()=>{alive=false;revision++;if(timer)clearTimeout(timer);map.off('moveend',update);map.off('style.load',update);map.off('load',update)}
}
