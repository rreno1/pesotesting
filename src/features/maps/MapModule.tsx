import {useEffect,useRef,useState,lazy,Suspense} from 'react';
import type {Position} from '../../core/location/types';
import {readMap,type LocalMap} from './localMapStore';
import {Spinner} from '../../shared/ui/Spinner';
import {WorldMap} from './WorldMap';
import {ErrorBoundary} from '../../shared/ui/ErrorBoundary';
import {useFullMap,pauseFullMap,resumeFullMap} from './fullMapData';
import './map-tools.css';
const VectorMap=lazy(()=>import('./FieldMap').then(m=>({default:m.FieldMap})));
export function MapModule({target,openSettings}:{target?:Position;openSettings:()=>void}){
 const [data,setData]=useState<LocalMap>(),[mode,setMode]=useState<'online'|'local'>(()=>navigator.onLine?'online':'local'),[ready,setReady]=useState(false),[error,setError]=useState(''),[fallback,setFallback]=useState(false);
 const pack=useFullMap(),full=pack.phase==='ready',previous=useRef(full);
 const modeRef=useRef(mode);modeRef.current=mode;
 function choose(next:'online'|'local'){if(next===modeRef.current)return;modeRef.current=next;setMode(next);setReady(false);setFallback(false);setError('')}
 useEffect(()=>{let active=true;readMap().then(x=>{if(active)setData(x)}).catch(()=>{});const offline=()=>choose('local'),online=()=>choose('online');window.addEventListener('offline',offline);window.addEventListener('online',online);return()=>{active=false;window.removeEventListener('offline',offline);window.removeEventListener('online',online)}},[]);
 useEffect(()=>{if(previous.current!==full){previous.current=full;if(mode==='local'){setReady(false);setFallback(false)}}},[full,mode]);
 function unavailable(reason:string){if(mode==='online'){choose('local');setError('Live map unavailable · using packaged map.')}else{setFallback(true);setReady(false);setError(reason+' · basic world overview. Street detail needs WebGL and installed data.')}}
 useEffect(()=>{if(ready||fallback)return;const timer=window.setTimeout(()=>unavailable('Map initialization timed out'),18000);return()=>clearTimeout(timer)},[mode,ready,fallback,full]);
 const percent=pack.total?Math.round(pack.done/pack.total*100):0;
 return <main className="map-module"><div className="map-mode unified-map-bar"><span>Maps</span><small>{mode==='online'?'Online':'Offline'} · {full?'Philippines ready':'Regional coverage'}</small><button className="map-data-link" onClick={openSettings}>Data</button></div>{!full&&<div className="map-install" role="status"><div><span>{pack.message}</span>{pack.total>0&&<small>{Math.round(pack.done/1048576)} / {Math.round(pack.total/1048576)} MB · {percent}%</small>}</div>{pack.phase==='downloading'?<button onClick={pauseFullMap}>Pause</button>:pack.phase==='checking'?<Spinner label="Checking maps"/>:<button disabled={!navigator.onLine} onClick={resumeFullMap}>Resume</button>}{pack.total>0&&<progress value={pack.done} max={pack.total}/>}</div>}{error&&<div className="map-mode-notice" role="status">{error}</div>}<div className="map-stack"><div className="map-layer" hidden={ready}><WorldMap target={target} dataset={data}/></div>{!fallback&&<div className={'map-layer online-layer'+(ready?' ready':'')} aria-hidden={!ready}><ErrorBoundary key={mode} onBack={()=>unavailable('Vector map unavailable')}><Suspense fallback={null}><VectorMap key={mode+(mode==='local'?String(full):'')} target={target} offline={mode==='local'} onReady={()=>setReady(true)} onUnavailable={unavailable}/></Suspense></ErrorBoundary></div>}{!ready&&!fallback&&<div className="map-connecting"><Spinner label="Loading map"/> Loading map…</div>}</div></main>
}
