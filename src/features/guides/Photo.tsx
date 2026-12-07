import {useState} from 'react';
type PhotoInfo={id:string;file:string;credit:string;license:string;licenseUrl:string;caption:string};
const local=import.meta.glob('./photos/*.webp',{eager:true,query:'?url',import:'default'}) as Record<string,string>;
const manifests=import.meta.glob('./photos/available.json',{eager:true,import:'default'}) as Record<string,PhotoInfo[]>;
const available=manifests['./photos/available.json']||[];
const byId=new Map(available.map(p=>[p.id,p]));
const info=(id:string)=>byId.get(id);
const url=(id:string)=>local['./photos/'+id+'.webp'];
export const hasPhoto=(id:string)=>Boolean(info(id)&&url(id));
export function Photo({id,fallback,className,decorative=false,priority=false}:{id:string;fallback?:string;className?:string;decorative?:boolean;priority?:boolean}){const [failed,setFailed]=useState(false);const p=info(id);const real=!failed&&p&&url(id);const src=real?url(id):fallback;if(!src)return null;return <img src={src} alt={decorative?'':real?p?.caption:'Topic illustration'} className={className} loading={priority?'eager':'lazy'} decoding="async" onError={()=>setFailed(true)} data-photo={real?'true':'false'}/>}
export function Figure({id,fallback,hero=false}:{id:string;fallback?:string;hero?:boolean}){const p=info(id);if(!hasPhoto(id)&&!fallback)return null;return <figure className={hero?'editorial-hero':'editorial-figure'}><Photo id={id} fallback={fallback} className={hero?'guide-hero':undefined} priority={hero}/>{p&&hasPhoto(id)?<figcaption>{p.caption} <span>Photo: <a href={'https://commons.wikimedia.org/wiki/File:'+encodeURIComponent(p.file.replaceAll(' ','_'))} target="_blank" rel="noopener noreferrer">{p.credit}</a> · <a href={p.licenseUrl} target="_blank" rel="noopener noreferrer">{p.license}</a> · resized; cover display may crop.</span></figcaption>:<figcaption>CyberScout topic illustration · photograph unavailable in this build.</figcaption>}</figure>}
