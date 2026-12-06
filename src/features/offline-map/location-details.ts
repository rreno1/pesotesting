// Optional release-bundled location data. Never use live geocoding.
import {resolveAddress,resolveElevation} from './location-rules.mjs';
import {lookupRecoveredElevation} from './recovered-elevation';
export type LocationDetails={address?:string;elevation?:number};
const assets=import.meta.glob('./data/location/*.json',{eager:true,import:'default',query:'?url'}) as Record<string,string>;
const pending=new Map<string,Promise<unknown>>();
function load(key:string):Promise<unknown>{
 const url=assets['./data/location/'+key+'.json'];if(!url)return Promise.resolve(undefined);
 let entry=pending.get(key);
 if(entry){pending.delete(key);pending.set(key,entry);return entry;}
 const request:Promise<unknown>=fetch(url).then(r=>{if(!r.ok)throw new Error('Location tile unavailable');return r.json()}).catch(()=>{
  if(pending.get(key)===request)pending.delete(key);
  return undefined;
 });
 pending.set(key,request);if(pending.size>12)pending.delete(pending.keys().next().value!);
 return request;
}
export async function lookupLocation(lon:number,lat:number):Promise<LocationDetails>{
 if(!Number.isFinite(lon)||!Number.isFinite(lat)||Math.abs(lon)>180||Math.abs(lat)>90)return {};
 const key=Math.floor(lat)+'_'+Math.floor(lon);
 const [admin,recovered]=await Promise.all([load('admin_'+key),lookupRecoveredElevation(lon,lat)]);
 const elevation=recovered.covered?recovered.elevation:resolveElevation(await load('dem_'+key),lon,lat);
 return {address:resolveAddress(admin,lon,lat),elevation};
}
