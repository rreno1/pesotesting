import {useEffect,useState} from 'react';
export const SNAPSHOT='20261122_124456_pt';
export const FULL_ROOT='/maps/full/'+SNAPSHOT+'/';
const CACHE='cyberscout-map-data-'+SNAPSHOT;
type Item={name:string;bytes:number;sha256:string};
export type FullManifest={snapshot:string;chunkSize:number;bytes:number;totalBytes:number;maxzoom:number;indexEntries:number;files:Item[]};
export type InstallState={phase:'checking'|'waiting'|'downloading'|'paused'|'ready'|'error';done:number;total:number;message:string};
let state:InstallState={phase:'checking',done:0,total:0,message:'Checking Philippines street data…'};
const listeners=new Set<(s:InstallState)=>void>();let job:Promise<void>|undefined;let controller:AbortController|undefined;let stopped=false;let manifest:FullManifest|undefined;
function publish(s:InstallState){state=s;for(const listener of listeners)listener(s)}
export const fullMapReady=()=>state.phase==='ready';
export const fullMapManifest=()=>manifest;
const url=(name:string)=>FULL_ROOT+name;
async function getManifest(cache:Cache){const saved=await cache.match(url('manifest.json'),{ignoreVary:true});let r=saved;if(!r){r=await fetch(url('manifest.json'),{cache:'no-store'});if(!r.ok)throw Error('Map manifest unavailable.');await cache.put(url('manifest.json'),r.clone())}const m=await r.json() as FullManifest;if(m.snapshot!==SNAPSHOT||m.maxzoom!==14||!m.files?.length||m.chunkSize!==8388608||m.totalBytes>900000000||m.files.some(f=>!(/^(part-\d{3}\.bin|index\.json)$/.test(f.name))||!Number.isInteger(f.bytes)||f.bytes<1||!(/^[a-f0-9]{64}$/.test(f.sha256))))throw Error('Invalid map package manifest.');return m}
async function install(force=false){if(job)return job;stopped=false;controller=new AbortController();const signal=controller.signal;job=(async()=>{let done=0,total=0;try{
if(!('caches'in window))throw Error('Offline storage unsupported.');
const cache=await caches.open(CACHE);manifest=await getManifest(cache);total=manifest.totalBytes;
const missing:Item[]=[];for(const f of manifest.files){const r=await cache.match(url(f.name),{ignoreVary:true});if(r&&r.headers.get('X-Map-SHA256')===f.sha256&&Number(r.headers.get('Content-Length'))===f.bytes)done+=f.bytes;else missing.push(f)}
if(!missing.length){publish({phase:'ready',done,total,message:'Philippines street data ready offline'});return}
if(stopped||!navigator.onLine){publish({phase:'waiting',done,total,message:'Connect to internet to finish Philippines maps'});return}
const connection=(navigator as Navigator&{connection?:{saveData?:boolean;type?:string}}).connection;
if(!force&&(connection?.saveData||connection?.type==='cellular')){publish({phase:'paused',done,total,message:'Large map download paused on mobile data'});return}
const estimate=await navigator.storage?.estimate().catch(()=>undefined);if(estimate?.quota!==undefined&&estimate.usage!==undefined&&estimate.quota-estimate.usage<total-done+32*1024*1024)throw Error('Not enough browser storage for full Philippines maps.');
publish({phase:'downloading',done,total,message:'Preparing full Philippines maps'});
const queue=[...missing];async function worker(){while(queue.length&&!signal.aborted){const f=queue.shift()!;const r=await fetch(url(f.name),{cache:'no-store',signal});if(!r.ok)throw Error('Map download failed: '+r.status);const data=await r.arrayBuffer();if(data.byteLength!==f.bytes)throw Error('Incomplete map chunk');const digest=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',data)),b=>b.toString(16).padStart(2,'0')).join('');if(digest!==f.sha256)throw Error('Map chunk checksum failed');if(signal.aborted)return;await cache.put(url(f.name),new Response(data,{headers:{'Content-Type':'application/octet-stream','Content-Length':String(f.bytes),'X-Map-SHA256':digest}}));done+=f.bytes;if(signal.aborted)return;publish({phase:'downloading',done,total,message:'Preparing full Philippines maps'})}}
const results=await Promise.allSettled([worker().catch(e=>{controller?.abort();throw e}),worker().catch(e=>{controller?.abort();throw e}),worker().catch(e=>{controller?.abort();throw e})]);const failed=results.find(r=>r.status==='rejected');if(failed?.status==='rejected')throw failed.reason;
if(signal.aborted||stopped){publish({phase:'paused',done,total,message:'Map download paused; completed data retained'});return}publish({phase:'ready',done,total,message:'Philippines street data ready offline'});
}catch(e){publish({phase:stopped?'paused':!navigator.onLine?'waiting':'error',done,total,message:stopped?'Map download paused; completed data retained':!navigator.onLine?'Waiting for internet; completed data retained':e instanceof Error?(e.name==='QuotaExceededError'||/quota exceeded/i.test(e.message)?'Browser storage limit reached. Smaller maps remain available. Use a regular browser tab with sufficient storage.':e.message):'Map setup failed'})}finally{job=undefined;controller=undefined}})();return job}
export function pauseFullMap(){stopped=true;controller?.abort();try{sessionStorage.setItem('cyberscout:pause-full-map','1')}catch{}}
export function resumeFullMap(){try{sessionStorage.removeItem('cyberscout:pause-full-map')}catch{}void install(true)}
export function useFullMap(automatic=true){const [s,set]=useState(state);useEffect(()=>{listeners.add(set);set(state);const begin=()=>{let pause=false;try{pause=sessionStorage.getItem('cyberscout:pause-full-map')==='1'}catch{}if(automatic&&!pause)void install();else if(state.phase==='checking')publish({...state,phase:'paused',message:'Full Philippines download paused'})};begin();window.addEventListener('online',begin);return()=>{listeners.delete(set);window.removeEventListener('online',begin)}},[automatic]);return s}
export async function readFullBytes(offset:number,length:number){const m=manifest;if(!m||!fullMapReady())throw Error('Full map not installed');const cache=await caches.open(CACHE),end=Math.min(offset+length,m.bytes),result=new Uint8Array(Math.max(0,end-offset));let at=offset;while(at<end){const i=Math.floor(at/m.chunkSize),within=at%m.chunkSize;const r=await cache.match(url('part-'+String(i).padStart(3,'0')+'.bin'),{ignoreVary:true});if(!r)throw Error('Offline map data missing');const b=await r.blob(),take=Math.min(end-at,b.size-within);if(take<=0)throw Error('Invalid map chunk');result.set(new Uint8Array(await b.slice(within,within+take).arrayBuffer()),at-offset);at+=take}return {data:result.buffer}}
export async function readFullIndex(){const cache=await caches.open(CACHE);const r=await cache.match(url('index.json'),{ignoreVary:true});if(!r)throw Error('Local name index missing');return r.json()}
