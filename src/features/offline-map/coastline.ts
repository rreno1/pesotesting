import {useEffect,useMemo,useState} from 'react';
import type {Bounds} from './spatial-index';

type Path={id:string;bounds:Bounds;path:string};
type Tile={source:string;retrieved:string;sourceSha256:string;paths:Path[]};
const urls=import.meta.glob('./data/coastline/*.json',{eager:true,import:'default',query:'?url'}) as Record<string,string>;
const cache=new Map<string,Promise<Tile|undefined>>();
function load(key:string){
 const url=urls['./data/coastline/'+key+'.json'];if(!url)return Promise.resolve(undefined);
 let p=cache.get(key);if(!p){p=fetch(url).then(r=>r.ok?r.json():undefined).catch(()=>undefined);cache.set(key,p);if(cache.size>12)cache.delete(cache.keys().next().value!);}
 return p;
}
function tileKeys([west,top,east,bottom]:Bounds){
 if(west<110||east>140||top< -26||bottom>2)return [];
 const keys:string[]=[];
 for(let x=Math.floor(west);x<=Math.floor(east);x++)for(let y=Math.floor(-bottom);y<=Math.floor(-top);y++)keys.push(y+'_'+x);
 return keys.length<=12?keys:[];
}
export function useDetailedCoastline(bounds:Bounds,enabled:boolean){
 const keys=enabled?tileKeys(bounds):[],key=keys.join(';');
 const [loaded,setLoaded]=useState<{key:string;tiles:Tile[]}>();
 useEffect(()=>{
  if(!key)return;
  let active=true;
  void Promise.all(key.split(';').map(load)).then(tiles=>{
   if(active&&tiles.every((t):t is Tile=>!!t&&Array.isArray(t.paths))&&new Set(tiles.map(t=>t.sourceSha256)).size===1)setLoaded({key,tiles});
  });
  return()=>{active=false};
 },[key]);
 const tiles=loaded?.key===key?loaded.tiles:undefined;
 const result=useMemo(()=>{
  if(!tiles?.length)return;
  const paths=new Map<string,Path>();
  for(const tile of tiles)for(const row of tile.paths)paths.set(row.id,row);
  return {source:tiles[0].source+' · '+tiles[0].retrieved,paths:[...paths.values()]};
 },[tiles]);
 if(!enabled||!key||!result)return;
 const [l,t,r,b]=bounds;
 return {source:result.source,paths:result.paths.filter(p=>p.bounds[0]<=r&&p.bounds[2]>=l&&p.bounds[1]<=b&&p.bounds[3]>=t)};
}
