import {useEffect,useMemo,useState} from 'react';
import type {Bounds} from './spatial-index';
type Path={id:string;bounds:Bounds;path:string;kind?:number;name?:string;sourceId?:string;access?:string;bridge?:string;tunnel?:string};
type Tile={source:string;retrieved:string;sourceSha256:string;paths:Path[]};
const urls=import.meta.glob('./data/{coastline,roads}/*.json',{eager:true,import:'default',query:'?url'}) as Record<string,string>;
const cache=new Map<string,Promise<Tile|undefined>>();
function load(layer:string,key:string){
 const url=urls['./data/'+layer+'/'+key+'.json'];if(!url)return Promise.resolve(undefined);
 let p=cache.get(url);if(!p){p=fetch(url).then(r=>r.ok?r.json():undefined).catch(()=>undefined);cache.set(url,p);if(cache.size>24)cache.delete(cache.keys().next().value!);}
 return p;
}
export function tileKeys([west,top,east,bottom]:Bounds){
 const keys:string[]=[];
 for(let x=Math.max(-180,Math.floor(west));x<=Math.min(179,Math.floor(east));x++)for(let y=Math.max(-90,Math.floor(-bottom));y<=Math.min(89,Math.floor(-top));y++)keys.push(y+'_'+x);
 return keys.length<=12?keys:[];
}
function useLayer(layer:string,bounds:Bounds,enabled:boolean){
 const keys=enabled?tileKeys(bounds):[],key=keys.join(';');
 const [loaded,setLoaded]=useState<{key:string;tiles:[string,Tile][]}>();
 useEffect(()=>{
  if(!key)return;
  let active=true;
  void Promise.all(key.split(';').map(async k=>[k,await load(layer,k)] as const)).then(items=>{
   if(!active)return;
   const tiles:[string,Tile][]=items.filter((item):item is readonly [string,Tile]=>!!item[1]&&Array.isArray(item[1].paths)).map(([k,t])=>[k,t]);
   // Never combine conflicting snapshots within a layer.
   setLoaded({key,tiles:new Set(tiles.map(([,t])=>t.sourceSha256)).size<=1?tiles:[]});
  });
  return()=>{active=false};
 },[layer,key]);
 const tiles=loaded?.key===key?loaded.tiles:undefined;
 const result=useMemo(()=>{
  if(!tiles?.length)return;
  const paths=new Map<string,Path>();
  for(const [,tile] of tiles)for(const row of tile.paths)paths.set(row.id,row);
  const present=new Set(tiles.map(([k])=>k));
  return {paths:[...paths.values()],source:tiles[0][1].source+' · '+tiles[0][1].retrieved,covers:(b:number[])=>{const k=tileKeys([b[0],-b[3],b[2],-b[1]]);return k.length>0&&k.every(x=>present.has(x))}};
 },[tiles]);
 if(!enabled||!key||!result)return;
 const [l,t,r,b]=bounds;
 // Presence of a tile is not proof of completeness. Preserve local extracts unless verified full coverage is available.
 return {source:result.source,covers:(_b:number[])=>false,paths:result.paths.filter(p=>p.bounds[0]<=r&&p.bounds[2]>=l&&p.bounds[1]<=b&&p.bounds[3]>=t)};
}
export const useDetailedCoastline=(bounds:Bounds,enabled:boolean)=>useLayer('coastline',bounds,enabled);
export const useDetailedRoads=(bounds:Bounds,enabled:boolean)=>useLayer('roads',bounds,enabled);
