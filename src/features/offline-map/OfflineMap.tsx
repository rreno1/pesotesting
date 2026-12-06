import {useCallback,useEffect,useMemo,useRef,useState} from 'react';
import type {KeyboardEvent,PointerEvent} from 'react';
import {Crosshair, Globe2, MapPin, Minus, Plus, Search} from 'lucide-react';
import overview from './data/philippines-overview.json';
import world from './data/world-outline.json';
import hilongos from './data/hilongos-streets.json';
import tacloban from './data/tacloban-streets.json';
import './offline-map.css';

type Point=[number,number];
type View={x:number;y:number;w:number;h:number};
type Place=[string,number,number];
type Road=[number,string,number,number[]];
type Pilot=typeof hilongos;
const pilots={hilongos,tacloban};
type Area='world'|'philippines'|keyof typeof pilots;
type Target={at:Point;name:string;detail:string};
const initial:View={x:-184,y:-86,w:368,h:178};
const philippinesView:View={x:115.8,y:-21.5,w:13.4,h:17.1};
const philippinesTarget:Target={at:[122.3,-12.35],name:'Philippines',detail:'Focus area · Southeast Asia'};
const coordinates=(v:number,positive:string,negative:string,places:number)=>Math.abs(v).toFixed(places)+'° '+(v<0?negative:positive);
const cityList=overview.cities as Place[];
const path=(coords:number[])=>coords.reduce((d,v,i)=>i%2?d+' '+(-v):d+(i===0?'M':'L')+v,'');
const basePath=overview.polygons.map(p=>p.map(r=>path(r)+'Z').join('')).join('');
function extent(p:Pilot):View{
 const [west,south,east,north]=p.bounds;
 return {x:west-.003,y:-north-.003,w:east-west+.006,h:north-south+.006};
}
function center(v:View):Point{return [v.x+v.w/2,v.y+v.h/2]}
const clamp=(n:number,lo:number,hi:number)=>Math.max(lo,Math.min(hi,n));
function limit(v:View,home:View):View{
 const [x,y]=center(v);
 return {...v,x:clamp(x,home.x-home.w*.12,home.x+home.w*1.12)-v.w/2,y:clamp(y,home.y-home.h*.12,home.y+home.h*1.12)-v.h/2};
}
function zoomed(v:View,home:View,ratio:number,p:Point=center(v)):View{
 const newWidth=clamp(v.w*ratio,home.w*.16,home.w*1.15), scale=newWidth/v.w;
 return limit({x:p[0]+(v.x-p[0])*scale,y:p[1]+(v.y-p[1])*scale,w:newWidth,h:v.h*scale},home);
}
const keyName=(s:string)=>s.trim().toLocaleLowerCase('en-PH').replace(/\s+/g,' ');
function formatRoads(p?:Pilot){
 if(!p)return {layers:['','','',''],named:[] as {name:string;index:number;at:Point;kind:number;d:string;length:number}[]};
 const layers=['','','',''];
 const names=new Map<string,{name:string;index:number;at:Point;kind:number;d:string;length:number}>();
 for(const [i,[kind,name,,coords]] of (p.lines as Road[]).entries()){
  const d=path(coords);
  layers[kind]+=d;
  if(!name||kind===3)continue;
  let length=0;for(let k=2;k<coords.length;k+=2)length+=Math.hypot(coords[k]-coords[k-2],coords[k+1]-coords[k-1]);
  const mid=Math.floor((coords.length/2-1)/2)*2;
  const k=keyName(name);
  const prior=names.get(k);
  if(!prior||prior.length<length)names.set(k,{name,index:i,at:[coords[mid],-coords[mid+1]],kind,d,length});
 }
 return {layers,named:[...names.values()].sort((a,b)=>a.name.localeCompare(b.name,'en-PH'))};
}

export function OfflineMap(){
 const [area,setArea]=useState<Area>('world');
 const [view,setView]=useState<View>(initial);
 const [query,setQuery]=useState('');
 const [target,setTarget]=useState<Target>(philippinesTarget);
 const [selected,setSelected]=useState<number>();
 const svg=useRef<SVGSVGElement>(null);
 const pointers=useRef(new Map<number,Point>());
 const tap=useRef<{id:number;p:Point}|null>(null);
 const gesture=useRef<{view:View;mid:Point;distance:number}|null>(null);
 const viewRef=useRef(view);viewRef.current=view;
 const pilot=area==='world'||area==='philippines'?undefined:pilots[area];
 const home=useMemo(()=>pilot?extent(pilot):area==='philippines'?philippinesView:initial,[area,pilot]);
 const roads=useMemo(()=>formatRoads(pilot),[pilot]);
 const details=useMemo(()=>roads.named.find(r=>r.index===selected),[roads,selected]);
 const results=query.trim()?roads.named.filter(r=>keyName(r.name).includes(keyName(query))).slice(0,5):[];
 const showNames=useMemo(()=>{
  const spaced:{left:number;right:number;top:number;bottom:number}[]=[];
  const list=[];
  const size=view.w*.026, margin=size*.45;
  const ordered=[...roads.named].sort((a,b)=>a.kind-b.kind||b.length-a.length);
  for(const r of ordered){
   if(r.kind>0&&view.w>home.w*.78)continue;
   const [x,y]=r.at;
   const bounds={left:x-margin,right:x+r.name.length*size*.58+margin,top:y-size*1.55,bottom:y+margin};
   if(bounds.left<view.x||bounds.right>view.x+view.w||bounds.top<view.y||bounds.bottom>view.y+view.h)continue;
   if(spaced.some(b=>bounds.left<b.right&&bounds.right>b.left&&bounds.top<b.bottom&&bounds.bottom>b.top))continue;
   spaced.push(bounds);list.push(r);
  }
  return list.slice(0,12);
 },[roads,view,home]);
 function choose(next:Area){
  const p=next==='world'||next==='philippines'?undefined:pilots[next];
  const v=p?extent(p):next==='philippines'?philippinesView:initial;
  setArea(next);setView(v);setQuery('');setSelected(undefined);
  setTarget(p?{at:center(v),name:p.area,detail:'Philippine street preview'}:philippinesTarget);
 }
 function chooseRoad(index:number){
  const road=roads.named.find(r=>r.index===index);if(!road)return;
  const [x,y]=road.at;const w=home.w*.48,h=home.h*.48;
  setView(limit({x:x-w/2,y:y-h/2,w,h},home));setSelected(index);setQuery('');setTarget({at:road.at,name:road.name,detail:pilot?.area??'Philippine street preview'});
 }
 const coord=useCallback((x:number,y:number):Point|undefined=>{
  const el=svg.current;const m=el?.getScreenCTM();if(!el||!m)return undefined;
  const p=el.createSVGPoint();p.x=x;p.y=y;const q=p.matrixTransform(m.inverse());return [q.x,q.y];
 },[]);
 useEffect(()=>{
  const el=svg.current;if(!el)return;
  const onWheel=(e:WheelEvent)=>{e.preventDefault();const p=coord(e.clientX,e.clientY);setView(v=>zoomed(v,home,e.deltaY<0?.86:1.16,p));};
  el.addEventListener('wheel',onWheel,{passive:false});
  return()=>el.removeEventListener('wheel',onWheel);
 },[home,coord]);
 function resetGesture(){
  const r=[...pointers.current.values()];if(!r.length){gesture.current=null;return}
  const second=r[1]??r[0];gesture.current={view:viewRef.current,mid:[(r[0][0]+second[0])/2,(r[0][1]+second[1])/2],distance:Math.hypot(r[0][0]-second[0],r[0][1]-second[1])};
 }
 function pointerDown(e:PointerEvent<SVGSVGElement>){
  if(e.pointerType==='mouse'&&e.button!==0)return;
  const p:Point=[e.clientX,e.clientY];
  tap.current=pointers.current.size===0?{id:e.pointerId,p}:null;
  e.currentTarget.setPointerCapture(e.pointerId);pointers.current.set(e.pointerId,p);resetGesture();
 }
 function pointerMove(e:PointerEvent<SVGSVGElement>){
  if(!pointers.current.has(e.pointerId)||!gesture.current)return;
  if(tap.current&&Math.hypot(e.clientX-tap.current.p[0],e.clientY-tap.current.p[1])>6)tap.current=null;
  pointers.current.set(e.pointerId,[e.clientX,e.clientY]);
  const r=[...pointers.current.values()];const b=r[1]??r[0];const g=gesture.current;
  const box=svg.current?.getBoundingClientRect();if(!box)return;
  const scale=Math.min(box.width/g.view.w,box.height/g.view.h);
  if(!scale)return;
  const dx=((r[0][0]+b[0])/2-g.mid[0])/scale,dy=((r[0][1]+b[1])/2-g.mid[1])/scale;
  const v={...g.view,x:g.view.x-dx,y:g.view.y-dy};
  const dist=Math.hypot(r[0][0]-b[0],r[0][1]-b[1]);
  setView(g.distance>2&&dist>2?zoomed(v,home,g.distance/dist):limit(v,home));
 }
 function pointerEnd(e:PointerEvent<SVGSVGElement>){
  if(e.type==='pointerup'&&tap.current?.id===e.pointerId&&pointers.current.size===1){
   const at=coord(e.clientX,e.clientY);
   if(at&&Math.abs(at[0])<=180&&Math.abs(at[1])<=90){
    const near=area==='philippines'?cityList.find(([,lon,lat])=>Math.hypot(lon-at[0],-lat-at[1])<view.w*.025):undefined;
    setSelected(undefined);
    setTarget(near?{at:[near[1],-near[2]],name:near[0],detail:'Philippines · Overview location'}:{at,name:'Selected point',detail:pilot?pilot.area:'Map coordinates · Not a live location'});
   }
  }
  if(tap.current?.id===e.pointerId)tap.current=null;
  pointers.current.delete(e.pointerId);resetGesture();
 }
 function onKey(e:KeyboardEvent<SVGSVGElement>){
  if(e.key==='+'||e.key==='='||e.key==='-'){e.preventDefault();setView(v=>zoomed(v,home,e.key==='-'?1.25:.8));return}
  const dirs:Record<string,Point>={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]};
  const d=dirs[e.key];if(d){e.preventDefault();setView(v=>limit({...v,x:v.x+v.w*d[0]*.12,y:v.y+v.h*d[1]*.12},home))}
 }
 function download(){
  if(!pilot)return;
  const url=URL.createObjectURL(new Blob([JSON.stringify(pilot)],{type:'application/json'}));
  const a=document.createElement('a');a.href=url;a.download=area+'-streets-odbl.json';a.click();window.setTimeout(()=>URL.revokeObjectURL(url),500);
 }
 const [west,south,east,north]=pilot?.bounds??[0,0,0,0];
 const radius=view.w*.026;
 const [tx,ty]=target.at;
 const band=pilot?'Street preview':area==='world'?'World overview':'Philippines overview';
 const lat=coordinates(-ty,'N','S',pilot?5:2),lon=coordinates(tx,'E','W',pilot?5:2);
 return <main className="offline-map" aria-labelledby="offline-map-title">
  <div className="offline-map-top">
    <div><h1 id="offline-map-title">Offline map</h1><p>{band} · Offline</p></div>
    <div className="offline-map-areas" role="group" aria-label="Map area">
      <button type="button" aria-pressed={area==='world'} onClick={()=>choose('world')}><Globe2 size={16} aria-hidden="true"/> World</button>
      <button type="button" aria-pressed={area==='philippines'} onClick={()=>choose('philippines')}>Philippines</button>
      <button type="button" aria-pressed={area==='hilongos'} onClick={()=>choose('hilongos')}>Hilongos</button>
      <button type="button" aria-pressed={area==='tacloban'} onClick={()=>choose('tacloban')}>Tacloban</button>
    </div>
  </div>
  <div className="offline-map-stage">
    <svg ref={svg} className="offline-map-canvas" viewBox={[view.x,view.y,view.w,view.h].join(' ')} aria-label={pilot?pilot.area+' offline streets':area==='world'?'World offline overview':'Philippines offline overview'} role="img" tabIndex={0}
     onPointerDown={pointerDown} onPointerMove={pointerMove} onPointerUp={pointerEnd} onPointerCancel={pointerEnd} onLostPointerCapture={pointerEnd}
     onDoubleClick={e=>setView(v=>zoomed(v,home,.75,coord(e.clientX,e.clientY)))} onKeyDown={onKey}>
     {area==='world'&&<g data-layer="world-overview" aria-hidden="true">
      <path d={world.path} fillRule="evenodd" className="offline-map-world" vectorEffect="non-scaling-stroke"/>
      <path d={basePath} fillRule="evenodd" className="offline-map-world-ph" vectorEffect="non-scaling-stroke"/>
     </g>}
     {pilot?<g data-layer="philippine-streets">
      <rect x={west} y={-north} width={east-west} height={north-south} className="offline-map-coverage" vectorEffect="non-scaling-stroke"/>
      {[3,2,1,0].map(k=><path key={k} d={roads.layers[k]} className={'offline-map-road road-'+k} vectorEffect="non-scaling-stroke"/>)}
      {details&&<path d={details.d} className="offline-map-highlight" vectorEffect="non-scaling-stroke"/>}
      {showNames.map(r=><text key={r.index} x={r.at[0]} y={r.at[1]-view.w*.008} fontSize={view.w*.026} className="offline-map-street-label">{r.name}</text>)}
     </g>:area==='philippines'?<g data-layer="philippines-overview">
      <path d={basePath} fillRule="evenodd" className="offline-map-land" vectorEffect="non-scaling-stroke"/>
      {cityList.map(([name,lon,lat])=><g key={name} aria-hidden="true">
       <circle cx={lon} cy={-lat} r={view.w*.005} className="offline-map-city-dot"/>
       <text x={lon+view.w*.01} y={-lat-view.w*.008} fontSize={view.w*.021} className="offline-map-city-label">{name}</text>
      </g>)}
     </g>:null}
     <g className="offline-map-reticle" transform={'translate('+tx+' '+ty+')'} aria-hidden="true">
      <circle r={radius*1.5} className="reticle-outer" vectorEffect="non-scaling-stroke"/>
      <circle r={radius} className="reticle-inner" vectorEffect="non-scaling-stroke"/>
      <path d={'M'+(-radius*1.8)+' 0H'+(-radius*.58)+'M'+radius*.58+' 0H'+radius*1.8+'M0 '+(-radius*1.8)+'V'+(-radius*.58)+'M0 '+radius*.58+'V'+radius*1.8} vectorEffect="non-scaling-stroke"/>
      <circle r={radius*.15} className="reticle-dot"/>
     </g>
    </svg>
    <div className="offline-map-controls" role="group" aria-label="Zoom controls">
     <button type="button" aria-label="Zoom in" onClick={()=>setView(v=>zoomed(v,home,.78))}><Plus size={20}/></button>
     <button type="button" aria-label="Zoom out" onClick={()=>setView(v=>zoomed(v,home,1.28))}><Minus size={20}/></button>
     <button type="button" aria-label="Reset map view" onClick={()=>setView(home)}><MapPin size={18}/></button>
    </div>
    {pilot&&<div className="offline-map-find">
     <label><Search size={15} aria-hidden="true"/><input value={query} onChange={e=>setQuery(e.target.value)} aria-label="Find a mapped street" placeholder="Find a mapped street"/></label>
     {query.trim()&&<div className="offline-map-results">{results.length?results.map(r=><button key={r.index} type="button" onClick={()=>chooseRoad(r.index)}>{r.name}</button>):<p>No matching street in this pilot.</p>}</div>}
    </div>}
    <aside className="offline-map-target" aria-label="Selected map location" aria-live="polite">
     <div className="offline-map-target-label"><Crosshair size={14} aria-hidden="true"/> Selected location</div>
     <h2>{target.name}</h2>
     <p>{target.detail}</p>
     <p className="offline-map-coordinates">{lat}<span aria-hidden="true"> / </span>{lon}</p>
    </aside>
  </div>
  <p className="offline-map-limit">{pilot?'Street browsing pilot. Dashed outline marks this local extract. No routing or live conditions.':'Generalized geography, not legal boundaries. Street previews: Hilongos and Tacloban only.'}</p>
  <div className="offline-map-credit">
   {pilot?<><a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors</a><span>ODbL 1.0 · Snapshot {pilot.version} UTC</span><button type="button" onClick={download}>Download street data</button></>:
   <><a href={overview.url}>Made with Natural Earth</a><span>{area==='world'?'1:110m world land':overview.version+' · 1:10m generalized'}</span></>}
  </div>
 </main>;
}
