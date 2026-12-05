import {useEffect,useState,lazy,Suspense} from 'react';
import type {Position} from '../../core/location/types';
import {readMap,type LocalMap} from './localMapStore';
import {Spinner} from '../../shared/ui/Spinner';
import {WorldMap} from './WorldMap';
import {ErrorBoundary} from '../../shared/ui/ErrorBoundary';
import './map-tools.css';
const VectorMap=lazy(()=>import('./FieldMap').then(m=>({default:m.FieldMap})));
export function MapModule({target,openSettings}:{target?:Position;openSettings:()=>void}){
 const [data,setData]=useState<LocalMap>(),[mode,setMode]=useState<'online'|'local'>(()=>navigator.onLine?'online':'local'),[ready,setReady]=useState(false),[error,setError]=useState(''),[fallback,setFallback]=useState(false);
 useEffect(()=>{let active=true;readMap().then(x=>{if(active)setData(x)}).catch(()=>{});const offline=()=>{setMode(previous=>{if(previous==='local')return previous;setReady(false);setFallback(false);setError('');return 'local'})};window.addEventListener('offline',offline);return()=>{active=false;window.removeEventListener('offline',offline)}},[]);
 function choose(next:'online'|'local'){if(next===mode&&!fallback)return;setMode(next);setReady(false);setFallback(false);setError('')}
 function unavailable(reason:string){if(mode==='online'){setMode('local');setReady(false);setError('Live map unavailable · using packaged vector map.')}else{setFallback(true);setReady(false);setError(reason+' · using basic world overview. Street detail requires WebGL.')}}
 useEffect(()=>{if(ready||fallback)return;const timer=window.setTimeout(()=>unavailable('Map initialization timed out'),18000);return()=>clearTimeout(timer)},[mode,ready,fallback]);
 return <main className="map-module"><div className="map-mode"><button className={mode==='online'?'active':''} onClick={()=>choose('online')}>Online map</button><button className={mode==='local'?'active':''} onClick={()=>choose('local')}>Offline map</button><button className="map-data-link" onClick={openSettings}>Data</button></div>{error&&<div className="map-mode-notice" role="status">{error}</div>}<div className="map-stack"><div className="map-layer" hidden={ready}><WorldMap target={target} dataset={data}/></div>{!fallback&&<div className={'map-layer online-layer'+(ready?' ready':'')} aria-hidden={!ready}><ErrorBoundary key={mode} onBack={()=>unavailable('Vector map unavailable')}><Suspense fallback={null}><VectorMap key={mode} target={target} offline={mode==='local'} onReady={()=>setReady(true)} onUnavailable={unavailable}/></Suspense></ErrorBoundary></div>}{!ready&&!fallback&&<div className="map-connecting"><Spinner label="Loading map"/> Loading {mode==='local'?'packaged':'live'} vector map…</div>}</div></main>
}
