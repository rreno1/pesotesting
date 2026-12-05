import maplibregl from 'maplibre-gl';
import {PMTiles,type Source} from 'pmtiles';
import world from './data/world.json';
import {isMisplacedMarangog} from './mapCorrections';
import {fullMapReady,readFullBytes,readFullIndex} from './fullMapData';
import type {Position} from '../../core/location/types';
export type PackId='philippines-full'|'world'|'philippines'|'hilongos-bato'|'tacloban-palo';
export const PACKS=[{id:'philippines-full',name:'Philippines · full street detail',bounds:[116,4,127,21],maxzoom:14},{id:'world',name:'World overview',maxzoom:4},{id:'philippines',name:'Philippines regional overview',bounds:[116,4,127,21],maxzoom:9},{id:'hilongos-bato',name:'Hilongos–Bato, Leyte',bounds:[124.65,10.27,124.85,10.44],maxzoom:14},{id:'tacloban-palo',name:'Tacloban–Palo, Leyte',bounds:[124.93,11.17,125.06,11.30],maxzoom:14}] as const;
export function choosePack(lon:number,lat:number,zoom:number):PackId{if(fullMapReady()&&zoom>=4&&lon>=116&&lon<=127&&lat>=4&&lat<=21)return 'philippines-full';for(const p of [...PACKS].reverse().filter(p=>p.id!=='philippines-full')){if('bounds'in p&&zoom>= (p.maxzoom===14?9:4)){const [w,s,e,n]=p.bounds;if(lon>=w&&lon<=e&&lat>=s&&lat<=n)return p.id}}return 'world'}
export function packInfo(id:PackId){return PACKS.find(p=>p.id===id)!}
class LocalArchive implements Source{
 private buffer?:Promise<ArrayBuffer>;
 constructor(private id:PackId){}
 getKey(){return 'cyberscout:'+this.id}
 async getBytes(offset:number,length:number){if(this.id==='philippines-full')return readFullBytes(offset,length);const load=this.buffer??=fetch('/maps/'+this.id+'.pmtiles').then(r=>{if(!r.ok)throw Error('Packaged map missing');return r.arrayBuffer()}).catch(e=>{this.buffer=undefined;throw e});const b=await load;return {data:b.slice(offset,offset+length)}}
}
const archives=new Map<PackId,PMTiles>();let registered=false;
export function registerPackProtocol(){if(registered)return;maplibregl.addProtocol('fieldpack',async(req,controller)=>{const m=/^fieldpack:\/\/([^/]+)\/(\d+)\/(\d+)\/(\d+)$/.exec(req.url);if(!m)throw Error('Invalid local tile URL');const id=m[1] as PackId;if(!PACKS.some(p=>p.id===id))throw Error('Unknown local map pack');let archive=archives.get(id);if(!archive){archive=new PMTiles(new LocalArchive(id));archives.set(id,archive)}const tile=await archive.getZxy(+m[2],+m[3],+m[4],controller.signal);return {data:tile?.data??new ArrayBuffer(0)}});registered=true}
type Entry={name:string;kind:'street'|'place'|'country';lat:number;lon:number;region:string};
let index:Promise<Entry[]>|undefined,fullIndex:Promise<Entry[]>|undefined;
async function entries(){if(fullMapReady())return fullIndex??=readFullIndex().catch(e=>{fullIndex=undefined;throw e});return index??=fetch('/maps/index.json').then(r=>{if(!r.ok)throw Error('Local place index missing');return r.json() as Promise<Entry[]>}).catch(e=>{index=undefined;throw e})}
export async function searchPack(q:string){const text=q.trim().toLowerCase();if(!text)return [];const data=await entries();const countries:Entry[]=world.features.flatMap(f=>{const a=f.properties.label;return Array.isArray(a)&&a.length===2?[{name:f.properties.name,kind:'country',lon:a[0],lat:a[1],region:'World'}]:[]});const matches=[...data,...countries].filter(e=>e.name.toLowerCase().includes(text)&&!isMisplacedMarangog(e.name,e)).sort((a,b)=>Number(b.name.toLowerCase()===text)-Number(a.name.toLowerCase()===text)||Number(a.kind==='street')-Number(b.kind==='street'));const seen=new Set<string>();const unique:Entry[]=[];for(const e of matches){const key=e.name+'|'+e.kind+'|'+Math.round(e.lat*10)+'|'+Math.round(e.lon*10);if(seen.has(key))continue;seen.add(key);unique.push(e);if(unique.length===8)break}return unique.map(e=>({name:e.name,position:{lat:e.lat,lon:e.lon},zoom:e.kind==='country'?5:e.kind==='street'?17:15,region:e.region}))}

export async function lookupPack(p:Position){const data=await entries();const metric=(e:Entry)=>Math.hypot((e.lon-p.lon)*Math.cos(p.lat*Math.PI/180),e.lat-p.lat)*111000;let street:Entry|undefined,place:Entry|undefined;for(const e of data){const d=metric(e);if(e.kind==='street'&&d<130&&(!street||d<metric(street)))street=e;if(e.kind==='place'&&!isMisplacedMarangog(e.name,e)&&d<2500&&(!place||d<metric(place)))place=e}return {street:street?.name,place:place?.name,region:street?.region||place?.region}}
