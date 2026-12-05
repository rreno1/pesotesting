import type {Position} from '../../core/location/types';
type View={center:[number,number];zoom:number};
type Selection={point?:Position;current:boolean};
const selectionKey='cyberscout:map-selection',viewKey='cyberscout:online-map-view';
function read(key:string):unknown{try{return JSON.parse(sessionStorage.getItem(key)||'null')}catch{return null}}
function write(key:string,value:unknown){try{sessionStorage.setItem(key,JSON.stringify(value))}catch{/* optional session storage */}}
function validPoint(v:unknown):v is Position{if(!v||typeof v!=='object')return false;const p=v as Position;return Number.isFinite(p.lat)&&Number.isFinite(p.lon)&&Math.abs(p.lat)<=90&&Math.abs(p.lon)<=180&&(p.accuracy==null||Number.isFinite(p.accuracy))&&(p.altitude==null||Number.isFinite(p.altitude))}
export function readSelection():Selection{const v=read(selectionKey) as Partial<Selection>|null;return {point:validPoint(v?.point)?v.point:undefined,current:v?.current===true}}
export function writeSelection(point:Position|undefined,current:boolean){write(selectionKey,{point,current})}
export function readView():View|undefined{const v=read(viewKey) as View|null;if(!v||!Array.isArray(v.center)||v.center.length!==2||!v.center.every(Number.isFinite)||Math.abs(v.center[0])>180||Math.abs(v.center[1])>90||!Number.isFinite(v.zoom))return;return {center:v.center,zoom:Math.max(0,Math.min(19,v.zoom))}}
export function writeView(center:[number,number],zoom:number){write(viewKey,{center,zoom})}
