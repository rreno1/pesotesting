import {memo,useCallback,useEffect,useMemo,useRef,useState} from 'react';
import type {KeyboardEvent,PointerEvent} from 'react';
import {Crosshair, Search, X} from 'lucide-react';
import world from './data/world-outline.json';
import manila from './data/manila-streets.json';
import cebu from './data/cebu-streets.json';
import davao from './data/davao-streets.json';
import hilongos from './data/hilongos-streets.json';
import barangays from './data/hilongos-admin-anchors.json';
import tacloban from './data/tacloban-streets.json';
import bontoc from './data/bontoc-streets.json';
import janiuay from './data/janiuay-streets.json';
import talakag from './data/talakag-streets.json';
import {unpack} from './local-data';
import {lookupLocation, type LocationDetails} from './location-details';
import {maritimeLines, maritimeLegend} from './maritime';
import {parseCoordinate} from './coordinates';
import {SpatialIndex,type Bounds} from './spatial-index';
import {useDetailedCoastline,useDetailedRoads} from './coastline';
import {useRegionalRoads} from './regional-roads';
import {walkingPack,walkingCoverage,walkingName} from './pedestrian-pack';
import {walkingRoute,type RoutePoint,type WalkingResult} from './pedestrian-routing.mjs';
import {useCoastlinePilots} from './coast-pilots';
import './offline-map.css';

type Point=[number,number];
type View={x:number;y:number;w:number;h:number};
type City=[string,string,number,number,number,number,string,string];
const localitySource={source:"Overture Maps Foundation Divisions 2026-11-18.0",license:"ODbL 1.0",licenseUrl:"https://opendatacommons.org/licenses/odbl/1-0/",attribution:"© OpenStreetMap contributors, Overture Maps Foundation; see upstream attribution for geoBoundaries, Esri Community Maps, and LINZ",columns:["name","sourceRegionCode","lon","lat","rank","population","localName","sourceAdminLabel"]};
type Land=[number,number,number,number,string];
type Road=[number,string,number,number[]];
type Pilot=typeof hilongos;
const pilots={manila,cebu,davao,hilongos,tacloban,bontoc,janiuay,talakag};
const areas=Object.entries(pilots) as [keyof typeof pilots,Pilot][];
type Area='world'|'philippines'|keyof typeof pilots;
type Target={at:Point;name:string;detail:string;address?:string};
const initial:View={x:-184,y:-86,w:368,h:178};
const philippinesView:View={x:114.5,y:-21.5,w:16,h:19.6};
const isPhilippines=([x,y]:Point)=>x>=116&&x<=127&&y>=-22&&y<=-4;
const philippinesTarget:Target={at:[122.3,-12.35],name:'Philippines',detail:'Country',address:'Philippines'};
type LandData=Omit<typeof world,'land'>&{land:Land[]};
const emptyCities:City[]=[];
const emptyRoads=formatRoads();
const landBounds=(row:Land):Bounds=>[row[0],row[1],row[2],row[3]];
const cityBounds=(row:City):Bounds=>[row[2],-row[3],row[2],-row[3]];
const worldIndex=new SpatialIndex(world.land as Land[],landBounds,10);
const CoastPolygon=memo(function CoastPolygon({row}:{row:Land}){return <path d={row[4]} fillRule="evenodd" className="offline-map-world" vectorEffect="non-scaling-stroke"/>});
const StaticLine=memo(function StaticLine({d,className}:{d:string;className:string}){return <path d={d} className={className} vectorEffect="non-scaling-stroke"/>});
const MaritimeLayer=memo(function MaritimeLayer(){return <g data-layer="maritime-boundaries" aria-label="Maritime reference boundaries"><title>Available maritime reference layers; coverage is incomplete</title>{maritimeLines.map(line=><path key={line.id} d={line.path} className={'offline-map-maritime maritime-'+line.kind} vectorEffect="non-scaling-stroke"><title>{line.name+' · '+line.source}</title></path>)}</g>});
const countryNames=new Intl.DisplayNames(['en'],{type:'region'});
const placeCountry=(code:string)=>/^X[A-Z]$/.test(code)?undefined:countryNames.of(code);
const path=(coords:number[])=>coords.reduce((d,v,i)=>i%2?d+' '+(-v):d+(i===0?'M':'L')+v,'');

function extent(p:Pilot):View{
 const [west,south,east,north]=p.bounds;
 return {x:west-.003,y:-north-.003,w:east-west+.006,h:north-south+.006};
}
function center(v:View):Point{return [v.x+v.w/2,v.y+v.h/2]}
const clamp=(n:number,lo:number,hi:number)=>Math.max(lo,Math.min(hi,n));
function limit(v:View):View{
 const [x,y]=center(v);
 const w=v.w,h=v.h;
 return {w,h,x:clamp(x,-180,180)-w/2,y:clamp(y,-90,90)-h/2};
}
function zoomed(v:View,home:View,ratio:number,p:Point=center(v)):View{
 const min=.009;
 const newWidth=clamp(v.w*ratio,min,home.w*1.15), scale=newWidth/v.w;
 return limit({x:p[0]+(v.x-p[0])*scale,y:p[1]+(v.y-p[1])*scale,w:newWidth,h:v.h*scale});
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
  let remaining=length/2,mid:Point=[coords[0],-coords[1]];
  for(let k=2;k<coords.length;k+=2){const dx=coords[k]-coords[k-2],dy=coords[k+1]-coords[k-1],seg=Math.hypot(dx,dy);if(seg&&remaining<=seg){mid=[coords[k-2]+dx*remaining/seg,-(coords[k-1]+dy*remaining/seg)];break}remaining-=seg;}
  const k=keyName(name);
  const prior=names.get(k);
  if(!prior||prior.length<length)names.set(k,{name,index:i,at:mid,kind,d,length});
 }
 return {layers,named:[...names.values()].sort((a,b)=>a.name.localeCompare(b.name,'en-PH'))};
}

export function OfflineMap(){
 const [area,setArea]=useState<Area>('philippines');
 const [view,setView]=useState<View>(philippinesView);
 const [query,setQuery]=useState('');
 const [cityList,setCityList]=useState<City[]>(emptyCities);
 const [medium,setMedium]=useState<LandData>();
 const [cityLoading,setCityLoading]=useState(true);
 const [searchOpen,setSearchOpen]=useState(false);
 const [viewport,setViewport]=useState({width:800,height:600,measured:false});
 const aspect=viewport.width/viewport.height;
 const firstSize=useRef(true);
 const pixel=view.w/viewport.width;
 const [option,setOption]=useState(-1);
 const [target,setTarget]=useState<Target>(philippinesTarget);
 const [selected,setSelected]=useState<number>();
 const [walkFrom,setWalkFrom]=useState<{at:RoutePoint;name:string}>();
 const [walk,setWalk]=useState<WalkingResult>();
 const [walkBusy,setWalkBusy]=useState(false);
 const [walkUnavailable,setWalkUnavailable]=useState(false);
 const walkRun=useRef(0);
 const [location,setLocation]=useState<{key:string;details:LocationDetails}>();
 const svg=useRef<SVGSVGElement>(null);
 const pointers=useRef(new Map<number,Point>());
 const tap=useRef<{id:number;p:Point}|null>(null);
 const gesture=useRef<{view:View;mid:Point;distance:number}|null>(null);
 const frame=useRef(0);
 const gestureFrame=useRef(0);
 const pendingView=useRef<View>();
 const tapTime=useRef<{at:Point;time:number}>();
 const viewRef=useRef(view);
 const commitView=useCallback((next:View)=>{viewRef.current=next;setView(next)},[]);
 const flushGesture=useCallback(()=>{if(gestureFrame.current)cancelAnimationFrame(gestureFrame.current);gestureFrame.current=0;const next=pendingView.current;pendingView.current=undefined;if(next)commitView(next)},[commitView]);
 const queueView=useCallback((next:View)=>{pendingView.current=next;if(!gestureFrame.current)gestureFrame.current=requestAnimationFrame(flushGesture)},[flushGesture]);
 const stop=useCallback(()=>{if(frame.current)cancelAnimationFrame(frame.current);frame.current=0},[]);
 useEffect(()=>()=>{stop();if(gestureFrame.current)cancelAnimationFrame(gestureFrame.current)},[stop]);
 useEffect(()=>{if(option>=0)document.getElementById('offline-map-match-'+option)?.scrollIntoView({block:'nearest'});},[option]);
 useEffect(()=>{
  const el=svg.current;if(!el)return;
  const ro=new ResizeObserver(([entry])=>{const {width,height}=entry.contentRect;if(width>0&&height>0)setViewport(old=>old.measured&&old.width===width&&old.height===height?old:{width,height,measured:true})});
  ro.observe(el);return()=>ro.disconnect();
 },[]);
 useEffect(()=>{
  if(!viewport.measured)return;
  stop();flushGesture();
  const v=viewRef.current,initialFit=firstSize.current;firstSize.current=false;const [x,y]=initialFit?philippinesTarget.at:center(v);const w=initialFit?Math.max(philippinesView.w,philippinesView.h*aspect):v.w;const h=w/aspect;commitView({...v,w,x:x-w/2,y:y-h/2,h});
 },[aspect,viewport.measured,stop,flushGesture,commitView]);
 useEffect(()=>{
  let active=true;
  const timer=window.setTimeout(()=>{
   Promise.all([0,1,2,3].map(i=>unpack<{places:City[]}>('overture-'+i)))
    .then(parts=>{if(active)setCityList(parts.flatMap(p=>p.places).sort((a,b)=>a[4]-b[4]||b[5]-a[5]));})
    .catch(()=>{}).finally(()=>{if(active)setCityLoading(false)});
   void unpack<LandData>('osm-medium').then(d=>{if(active)setMedium(d)}).catch(()=>{});
  },50);
  return()=>{active=false;window.clearTimeout(timer)};
 },[]);
 const home=initial;
 const [cx,cy]=center(view);
 const nearby=view.w<=Math.max(.10,.075*aspect)?areas.find(([,p])=>{const [w,s,e,n]=p.bounds;return cx>=w-.002&&cx<=e+.002&&-cy>=s-.002&&-cy<=n+.002}):undefined;
 const pilot=nearby?.[1];
 const pilotKey=nearby?.[0];
 const roadCatalog=useMemo(()=>areas.map(([key,p])=>[key,p,formatRoads(p)] as const),[]);
 const roads=roadCatalog.find(([key])=>key===pilotKey)?.[2]??emptyRoads;
 const selectedRoad=selected!==undefined&&pilot&&pilotKey===area?(pilot.lines as Road[])[selected]:undefined;
 const details=selectedRoad&&selectedRoad[0]!==3?{d:path(selectedRoad[3])}:undefined;
 const term=keyName(query);
 const results=useMemo(()=>term.length>=2?roadCatalog.flatMap(([key,p,r])=>r.named.filter(row=>keyName(row.name).includes(term)).map(row=>({key,p,row}))).slice(0,6):[],[term,roadCatalog]);
 const barangayResults=useMemo(()=>term.length>=2?barangays.anchors.filter(b=>keyName(b.name).includes(term)||b.code===term).sort((a,b)=>Number(keyName(b.name)===term)-Number(keyName(a.name)===term)||Number(keyName(b.name).startsWith(term))-Number(keyName(a.name).startsWith(term))||a.name.localeCompare(b.name,'en-PH')).slice(0,8):[],[term]);
 const areaResults=searchOpen&&term?areas.filter(([key,p])=>keyName(key+' '+p.area).includes(term)):[];
 const localityKey=(name:string)=>keyName(name.normalize('NFKD').replace(/\p{M}+/gu,''));
 const localities=useMemo(()=>cityList.map(c=>({c,names:[localityKey(c[0]),localityKey(c[6])].filter(Boolean)})),[cityList]);
 const cityResults=useMemo(()=>{
  const q=localityKey(term);
  if(q.length<2)return [];
  const score=(a:{names:string[]})=>a.names.includes(q)?2:a.names.some(n=>n.startsWith(q))?1:0;
  return localities.filter(a=>a.names.some(n=>n.includes(q)))
    .sort((a,b)=>score(b)-score(a)||Number(b.c[1]==='PH')-Number(a.c[1]==='PH')||a.c[4]-b.c[4]||b.c[5]-a.c[5]).slice(0,6).map(a=>a.c);
 },[term,localities]);
 const mediumIndex=useMemo(()=>medium?new SpatialIndex(medium.land,landBounds,5):undefined,[medium]);
 const cityIndex=useMemo(()=>new SpatialIndex(cityList,cityBounds,5),[cityList]);
 const bounds:Bounds=[view.x,view.y,view.x+view.w,view.y+view.h];
 // Never magnify kilometre-generalized coastline into a street-level shoreline.
 const streetScale=pixel<.0002;
 const fullCoast=useDetailedCoastline(bounds,streetScale);
 const coastPilot=useCoastlinePilots(bounds,streetScale);
 const fullRoads=useDetailedRoads(bounds,streetScale);
 const regional=useRegionalRoads(bounds,streetScale);
 const coastDetail=streetScale?roadCatalog.filter(([,p,r])=>{const [w,s,e,n]=p.bounds;return !!r.layers[3]&&w<=bounds[2]&&e>=bounds[0]&&-n<=bounds[3]&&-s>=bounds[1]}):[];
 const land=useMemo(()=>streetScale?[]:(view.w>48||!mediumIndex?worldIndex:mediumIndex).query([view.x,view.y,view.x+view.w,view.y+view.h]),[view,mediumIndex,streetScale]);
 const cities=useMemo(()=>{
  if(pilot||view.w>115)return [] as City[];
  const threshold=view.w>60?0:view.w>23?1:view.w>8?2:3;
  const selected:City[]=[], occupied=new Set<string>();
  const gx=Math.max(pixel*104,view.w*.07),gy=pixel*30;
  for(const city of cityIndex.query([view.x,view.y,view.x+view.w,view.y+view.h])){
   const [name,,x,lat,rank]=city,y=-lat;
   if(!name||rank>threshold||x<view.x||x>view.x+view.w||y<view.y||y>view.y+view.h)continue;
   const key=Math.floor((x-view.x)/gx)+':'+Math.floor((y-view.y)/gy);
   if(occupied.has(key))continue;occupied.add(key);selected.push(city);
   if(selected.length===38)break;
  }
  return selected;
 },[pilot,view,cityIndex,pixel]);
 const barangayLabels=useMemo(()=>{
  if(view.w>.32||view.w<.055)return [];
  const occupied:{l:number;r:number;t:number;b:number}[]=[];
  return barangays.anchors.filter(b=>{
   const x=b.lon,y=-b.lat,half=pixel*Math.max(18,b.name.length*3.5),box={l:x-half,r:x+half,t:y-pixel*16,b:y+pixel*4};
   if(box.l<view.x||box.r>view.x+view.w||box.t<view.y||box.b>view.y+view.h||occupied.some(a=>box.l<a.r&&box.r>a.l&&box.t<a.b&&box.b>a.t))return false;
   occupied.push(box);return true;
  });
 },[view,pixel]);
 const showNames=useMemo(()=>{
  const spaced:{left:number;right:number;top:number;bottom:number}[]=[];
  const list=[];
  const size=pixel*11, margin=size*.6;
  const ordered=[...roads.named].sort((a,b)=>a.kind-b.kind||b.length-a.length);
  for(const r of ordered){
   if(r.kind>0&&view.w>.062)continue;
   const [x,y]=r.at;
   const bounds={left:x-margin,right:x+r.name.length*size*.58+margin,top:y-size*1.55,bottom:y+margin};
   if(bounds.left<view.x||bounds.right>view.x+view.w||bounds.top<view.y||bounds.bottom>view.y+view.h)continue;
   if(spaced.some(b=>bounds.left<b.right&&bounds.right>b.left&&bounds.top<b.bottom&&bounds.bottom>b.top))continue;
   spaced.push(bounds);list.push(r);
  }
  return list.slice(0,12);
 },[roads,view,pixel]);
 function fly(at:Point,width:number){
  stop();flushGesture();const h=width/aspect;
  const dst={x:at[0]-width/2,y:at[1]-h/2,w:width,h};
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){commitView(dst);return;}
  const from=viewRef.current,[x0,y0]=center(from), began=performance.now();
  const distance=Math.hypot(x0-at[0],y0-at[1]);
  const mid=Math.min(250,Math.max(from.w,width,distance*.85));
  const mix=(a:number,b:number,t:number)=>a+(b-a)*t;
  const tick=(now:number)=>{
   const time=Math.min(1,(now-began)/520);const t=time*time*(3-2*time);
   if(time===1){frame.current=0;commitView(dst);return;}
   const w=Math.exp(t<.5?mix(Math.log(from.w),Math.log(mid),t*2):mix(Math.log(mid),Math.log(width),(t-.5)*2));
   const current={x:mix(x0,at[0],t)-w/2,y:mix(y0,at[1],t)-w/aspect/2,w,h:w/aspect};commitView(current);
   frame.current=requestAnimationFrame(tick);
  };
  frame.current=requestAnimationFrame(tick);
 }
 function finish(next:Area,t:Target,w:number,index?:number){
  setArea(next);setTarget(t);setSelected(index);setQuery('');setOption(-1);setSearchOpen(false);
  svg.current?.focus({preventScroll:true});
  fly(t.at,w);
 }
 function choose(next:Area){
  const p=next==='world'||next==='philippines'?undefined:pilots[next];
  if(p){const v=extent(p);finish(next,{at:center(v),name:p.area,detail:'Offline street area',address:p.area+', Philippines'},Math.max(v.w,v.h*aspect));}
  else finish(next,philippinesTarget,Math.max(philippinesView.w,philippinesView.h*aspect));
 }
 function chooseCity(c:City){
  const [name,country,x,lat]=c;
  finish(country==='PH'?'philippines':'world',{at:[x,-lat],name,detail:'Locality reference point'}, .32);
 }
 const coordinate=parseCoordinate(query);
 const matches=[
  ...(coordinate?[{id:'coordinate',title:coordinate[0].toFixed(6)+', '+coordinate[1].toFixed(6),detail:'WGS84 · latitude, longitude',pick:()=>finish(isPhilippines([coordinate[1],-coordinate[0]])?'philippines':'world',{at:[coordinate[1],-coordinate[0]],name:'Selected point',detail:'Exact map selection'}, .035)}]:[]),
  ...('philippines'.includes(term)&&term.length>=2?[{id:'PH',title:'Philippines',detail:'Country',pick:()=>choose('philippines')}]:[]),
  ...areaResults.map(([k,p])=>({id:k,title:p.area,detail:'Offline street area',pick:()=>choose(k)})),
  ...barangayResults.map(b=>({id:'psgc:'+b.code,title:b.name,detail:'Barangay · Hilongos, Leyte',pick:()=>finish('hilongos',{at:[b.lon,-b.lat],name:b.name,detail:'Indicative barangay label anchor',address:b.name+', Hilongos, Leyte, Eastern Visayas, Philippines'},.065)})),
  ...results.map(({key,p,row})=>({id:key+':'+row.index,title:row.name,detail:p.area+' · Street',pick:()=>finish(key,{at:row.at,name:row.name,detail:'Mapped street',address:row.name+', '+p.area+', Philippines'},.019,row.index)})),
  ...cityResults.map((c,i)=>({id:'city:'+i,title:c[0],detail:['Locality',c[7],placeCountry(c[1])].filter(Boolean).join(' · '),pick:()=>chooseCity(c)}))
 ];
 const coord=useCallback((x:number,y:number):Point|undefined=>{
  const el=svg.current;const m=el?.getScreenCTM();if(!el||!m)return undefined;
  const p=el.createSVGPoint();p.x=x;p.y=y;const q=p.matrixTransform(m.inverse());return [q.x,q.y];
 },[]);
 useEffect(()=>{
  const el=svg.current;if(!el)return;
  const onWheel=(e:WheelEvent)=>{e.preventDefault();stop();const v=pendingView.current??viewRef.current;const box=el.getBoundingClientRect();if(!box.width||!box.height)return;const p:Point=[v.x+(e.clientX-box.left)/box.width*v.w,v.y+(e.clientY-box.top)/box.height*v.h];const delta=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?box.height:1);queueView(zoomed(v,home,Math.exp(clamp(delta,-180,180)*.0018),p));};
  el.addEventListener('wheel',onWheel,{passive:false});
  return()=>el.removeEventListener('wheel',onWheel);
 },[home,stop,queueView]);
 function resetGesture(){
  const r=[...pointers.current.values()];if(!r.length){gesture.current=null;return}
  const second=r[1]??r[0];gesture.current={view:viewRef.current,mid:[(r[0][0]+second[0])/2,(r[0][1]+second[1])/2],distance:Math.hypot(r[0][0]-second[0],r[0][1]-second[1])};
 }
 function pointerDown(e:PointerEvent<SVGSVGElement>){
  if(e.pointerType==='mouse'&&e.button!==0)return;
  stop();flushGesture();setSearchOpen(false);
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
  const anchor:Point=[g.view.x+(g.mid[0]-box.left)/scale-dx,g.view.y+(g.mid[1]-box.top)/scale-dy];
  queueView(g.distance>2&&dist>2?zoomed(v,home,g.distance/dist,anchor):limit(v));
 }
 function pointerEnd(e:PointerEvent<SVGSVGElement>){
  flushGesture();
  if(e.type==='pointerup'&&tap.current?.id===e.pointerId&&pointers.current.size===1){
   const at=coord(e.clientX,e.clientY);
   if(e.pointerType!=='mouse'){const then=tapTime.current,now=performance.now();tapTime.current={at:[e.clientX,e.clientY],time:now};if(then&&now-then.time<330&&Math.hypot(then.at[0]-e.clientX,then.at[1]-e.clientY)<24){commitView(zoomed(viewRef.current,home,.65,at));tapTime.current=undefined;}}
   if(at&&Math.abs(at[0])<=180&&Math.abs(at[1])<=90){
    // Tapping always preserves the actual geographic point; search selects named anchors.
    setSelected(undefined);
    setTarget({at,name:'Selected point',detail:'Exact map selection'});

   }
  }
  if(tap.current?.id===e.pointerId)tap.current=null;
  pointers.current.delete(e.pointerId);resetGesture();
 }
 function onKey(e:KeyboardEvent<SVGSVGElement>){
  stop();flushGesture();
  if(e.key==='+'||e.key==='='||e.key==='-'){e.preventDefault();commitView(zoomed(viewRef.current,home,e.key==='-'?1.25:.8));return}
  const dirs:Record<string,Point>={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]};
  const d=dirs[e.key];if(d){e.preventDefault();{const v=viewRef.current;commitView(limit({...v,x:v.x+v.w*d[0]*.12,y:v.y+v.h*d[1]*.12}))}}
 }
 function downloadCoast(){
  if(!coastPilot)return;
  const blob=new Blob([JSON.stringify(coastPilot.data)],{type:'application/json'});
  const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=coastPilot.receipt.id+'-shoreline-odbl.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),500);
 }
 function download(){
  const localities=target.detail==='Locality reference point'&&cityList.length>0;
  const useRegion=!localities&&regional&&regional.paths.length>0;
  const data=localities?{...localitySource,places:cityList}:useRegion
   ?{regional:regional.data,localPreview:pilot??null}:pilot??(view.w>48||!medium?world:medium);
  const url=URL.createObjectURL(new Blob([JSON.stringify(data)],{type:'application/json'}));
  const a=document.createElement('a');a.href=url;a.download=(localities?'overture-localities':useRegion?regional.meta.key+'-regional-roads':pilot?pilotKey+'-streets':'osm-land')+'-odbl.json';a.click();window.setTimeout(()=>URL.revokeObjectURL(url),500);
 }
 const radius=pixel*12;
 const coverage=streetScale?(regional?.paths.length?'Expanded regional road extract · partial coverage':fullRoads?'Imported roads · partial coverage':pilot?'Local street extract · partial coverage':'Detailed road coverage unavailable'):isPhilippines([cx,cy])?'Philippine overview · limited detail':'World overview · limited detail';
 const [tx,ty]=target.at;
 const locationKey=tx+','+ty;
 useEffect(()=>{let active=true;void lookupLocation(tx,-ty).then(details=>{if(active)setLocation({key:locationKey,details})});return()=>{active=false}},[tx,ty,locationKey]);
 const resolved=location?.key===locationKey?location.details:undefined;
 const address=resolved?.address??target.address;
 const precision=target.detail==='Exact map selection'?'Selected map point · not GPS':target.detail==='Mapped street'?'Mapped street reference point':target.detail==='Indicative barangay label anchor'?'Indicative barangay anchor · not GPS':'Place reference point';
 const elevation=resolved?.elevation;
 const walkPoint:RoutePoint=[tx,-ty];
 const walkRegion=walkingCoverage(walkPoint);
 const currentWalkPack=walkFrom?walkingCoverage(walkFrom.at):walkRegion;
 const canRoute=!!walkRegion&&walkRegion===currentWalkPack;
 useEffect(()=>{walkRun.current++;setWalk(undefined);setWalkBusy(false);setWalkUnavailable(false)},[tx,ty]);
 function clearWalk(){
  walkRun.current++;
  setWalkFrom(undefined);setWalk(undefined);setWalkBusy(false);setWalkUnavailable(false);
 }
 async function routeToTarget(){
  if(!walkFrom||!currentWalkPack||!canRoute)return;
  const run=++walkRun.current;
  setWalk(undefined);setWalkUnavailable(false);setWalkBusy(true);
  try{
   const {graph}=await walkingPack(currentWalkPack);
   if(walkRun.current!==run)return;
   setWalk(walkingRoute(graph,walkFrom.at,walkPoint));
  }catch{if(walkRun.current===run)setWalkUnavailable(true)}
  finally{if(walkRun.current===run)setWalkBusy(false)}
 }
 async function exportWalkingData(){
  if(!currentWalkPack)return;
  try {
   const {data}=await walkingPack(currentWalkPack);
   const url=URL.createObjectURL(new Blob([JSON.stringify({...data,license:'ODbL 1.0',attribution:'© OpenStreetMap contributors'})],{type:'application/json'}));
   const a=document.createElement('a');a.href=url;a.download=currentWalkPack+'-pedestrian-odbl.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),500);
  }catch{setWalkUnavailable(true)}
 }
 const routeText=walkUnavailable?'Offline route data is unavailable.':walk?.status==='outside'?'Both points must be in the same walking preview.':walk?.status==='no-access-point'?'Select closer to a mapped walking point.':walk?.status==='same-point'?'Choose a different destination.':walk?.status==='no-route'?'No connected route was found in this pack.':'';
 const distanceLabel=(meters:number)=>meters<1000?Math.round(meters)+' m':(meters/1000).toFixed(2)+' km';
 const coordinates=Math.abs(ty).toFixed(5)+'°'+(ty>0?'S':'N')+'  '+Math.abs(tx).toFixed(5)+'°'+(tx<0?'W':'E');
 return <main className="offline-map" aria-label="Offline map">
  <div className="offline-map-stage">
    <svg ref={svg} className="offline-map-canvas" viewBox={[view.x,view.y,view.w,view.h].join(' ')} aria-label={pilot?pilot.area+' offline streets':regional?.paths.length?regional.meta.label+' offline streets':area==='world'?'World offline overview':'Philippines offline overview'} role="img" tabIndex={0}
     onPointerDown={pointerDown} onPointerMove={pointerMove} onPointerUp={pointerEnd} onPointerCancel={pointerEnd} onLostPointerCapture={pointerEnd}
     onDoubleClick={e=>{if(!('pointerType' in e.nativeEvent)||e.nativeEvent.pointerType==='mouse')commitView(zoomed(viewRef.current,home,.65,coord(e.clientX,e.clientY)))}} onKeyDown={onKey}>
     <g data-layer={area==='world'?'world-overview':'philippines-overview'} aria-hidden="true">
      {land.map(row=><CoastPolygon key={worldIndex.key(row)??mediumIndex?.key(row)} row={row}/>)}
      {cities.map(([name,country,lon,lat],i)=><g key={name+country+i}>
       <circle cx={lon} cy={-lat} r={pixel*1.8} className="offline-map-city-dot"/>
       <text x={lon+pixel*5} y={-lat-pixel*5} fontSize={pixel*11} className="offline-map-city-label">{name}</text>
      </g>)}
     </g>
     <MaritimeLayer/>
     {streetScale&&<g data-layer="local-coastline">
      {coastPilot&&<defs><clipPath id="coast-pilot-mask"><path clipRule="evenodd" d={`M${bounds[0]-1} ${bounds[1]-1}H${bounds[2]+1}V${bounds[3]+1}H${bounds[0]-1}Z M${coastPilot.frame[0]} ${coastPilot.frame[1]}H${coastPilot.frame[2]}V${coastPilot.frame[3]}H${coastPilot.frame[0]}Z`}/></clipPath></defs>}
      <g clipPath={coastPilot?'url(#coast-pilot-mask)':undefined}>{coastDetail.map(([key,,r])=><StaticLine key={key} d={r.layers[3]} className="offline-map-coast-detail"/>)}{fullCoast?.paths.map(row=><StaticLine key={row.id} d={row.path} className="offline-map-coast-detail"/>)}</g>
      {coastPilot&&<g data-layer="coastline-pilot" data-pack={coastPilot.receipt.id} aria-label={coastPilot.receipt.label+' mapped shoreline'}>
       <title>{coastPilot.receipt.label+' · physical shoreline, not a legal boundary'}</title>
       {coastPilot.paths.map(row=><StaticLine key={row.id} d={row.path} className="offline-map-coast-detail"/>)}
      </g>}
     </g>}
     {streetScale&&fullRoads&&<g data-layer="imported-roads" aria-label="Imported road reference lines">{fullRoads.paths.filter(row=>!pilot||!row.sourceId||!(pilot.lines as Road[]).some(([, ,id])=>String(id)===row.sourceId?.replace(/^way\//,''))||row.bounds[0]<pilot.bounds[0]||row.bounds[2]>pilot.bounds[2]||row.bounds[1]<-pilot.bounds[3]||row.bounds[3]>-pilot.bounds[1]).map(row=><StaticLine key={row.id} d={row.path} className={'offline-map-road road-'+(row.kind??1)}/>)}</g>}
     {!!regional?.paths.length&&<g data-layer="regional-roads" data-pack={regional.meta.key} aria-label={regional.meta.label+' · OpenStreetMap road reference'}>
      <title>{regional.meta.label+' · dated OpenStreetMap extract, not routing or access guidance'}</title>
      {pilot&&<defs><clipPath id="regional-road-preview-cutout"><path clipRule="evenodd" d={`M${bounds[0]-1} ${bounds[1]-1}H${bounds[2]+1}V${bounds[3]+1}H${bounds[0]-1}ZM${pilot.bounds[0]} ${-pilot.bounds[3]}H${pilot.bounds[2]}V${-pilot.bounds[1]}H${pilot.bounds[0]}Z`}/></clipPath></defs>}
      <g clipPath={pilot?'url(#regional-road-preview-cutout)':undefined}>
       {[2,1,0].map(k=><StaticLine key={k} d={regional.paths.filter(r=>r.kind===k).map(r=>r.path).join('')} className={'offline-map-road road-'+k}/>)}
      </g>
     </g>}
     {pilot&&<g data-layer="philippine-streets">
      {[2,1,0].map(k=><StaticLine key={k} d={roads.layers[k]} className={'offline-map-road road-'+k}/>)}
      {details&&<path d={details.d} className="offline-map-highlight" vectorEffect="non-scaling-stroke"/>}
      {showNames.map(r=><text key={r.index} x={r.at[0]} y={r.at[1]-pixel*5} fontSize={pixel*11} className="offline-map-street-label">{r.name}</text>)}
     </g>}
     {barangayLabels.length>0&&<g data-layer="barangay-anchors" aria-label="Indicative Hilongos barangay label anchors"><title>PSA names and codes; indicative NAMRIA-derived polygon anchors, not survey points</title>{barangayLabels.map(b=><g key={b.code}><circle cx={b.lon} cy={-b.lat} r={pixel*1.5} className="offline-map-city-dot"/><text x={b.lon} y={-b.lat-pixel*5} textAnchor="middle" fontSize={pixel*11} className="offline-map-city-label">{b.name}</text></g>)}</g>}
     {walk?.status==='ok'&&<g data-layer="walking-route" aria-hidden="true">
      <path d={walk.points.map(([x,y],i)=>(i?'L':'M')+x+' '+(-y)).join('')} className="offline-map-walk-path" vectorEffect="non-scaling-stroke"/>
      <circle cx={walk.start.at[0]} cy={-walk.start.at[1]} r={pixel*4} className="offline-map-walk-end"/>
      <circle cx={walk.end.at[0]} cy={-walk.end.at[1]} r={pixel*4} className="offline-map-walk-end"/>
     </g>}
     <g className="offline-map-reticle" transform={'translate('+tx+' '+ty+')'} aria-hidden="true">
      <path d={'M'+(-radius)+' 0H'+(-radius*.38)+'M'+radius*.38+' 0H'+radius+'M0 '+(-radius)+'V'+(-radius*.38)+'M0 '+radius*.38+'V'+radius} vectorEffect="non-scaling-stroke"/>
      <circle r={pixel*1.5} className="reticle-dot"/>
     </g>
    </svg>
    <form className="offline-map-find" role="search" onSubmit={e=>{e.preventDefault();matches[option<0?0:option]?.pick();}}>
     <div className="offline-map-searchbar">
      <Search size={18} aria-hidden="true"/><input value={query} onFocus={()=>setSearchOpen(true)} onChange={e=>{setQuery(e.target.value);setOption(-1);setSearchOpen(true)}} aria-label="Find a city or mapped street" placeholder="Place or coordinates" role="combobox" aria-autocomplete="list" aria-expanded={searchOpen&&term.length>=2} aria-controls="offline-map-results" aria-activedescendant={searchOpen&&option>=0&&matches[option]?'offline-map-match-'+option:undefined} onKeyDown={e=>{if(e.key==='Escape'){setSearchOpen(false);setOption(-1)}else if((e.key==='ArrowDown'||e.key==='ArrowUp')&&matches.length){e.preventDefault();setOption(v=>v<0?(e.key==='ArrowDown'?0:matches.length-1):(v+(e.key==='ArrowDown'?1:-1)+matches.length)%matches.length)}}}/>
      {query&&<button type="button" aria-label="Clear map search" onClick={e=>{setQuery('');setOption(-1);e.currentTarget.parentElement?.querySelector('input')?.focus()}}><X size={16}/></button>}
     </div>
     <div id="offline-map-results" className="offline-map-results" role="listbox" aria-label="Map search results" hidden={!searchOpen||term.length<2}>
      {matches.map((m,i)=><div key={m.id} id={'offline-map-match-'+i} role="option" aria-selected={i===option} onPointerDown={e=>e.preventDefault()} onClick={m.pick}><span>{m.title}</span><small>{m.detail}</small></div>)}
      {!matches.length&&<p role="status">{cityLoading?'Loading offline places…':'No matching place in the offline map.'}</p>}
     </div>
    </form>
    <aside className="offline-map-target" aria-label="Selected location" aria-live="polite">
     <div><div className="offline-map-target-title"><Crosshair size={15} aria-hidden="true"/><strong>{target.name}</strong></div><dl><div><dt>Coordinates · WGS84</dt><dd>{coordinates}<small>{precision}</small></dd></div><div><dt>Address</dt><dd>{address??"Not available offline"}{address&&<small>{resolved?.address?"Administrative area only":target.detail==="Indicative barangay label anchor"?"Named administrative reference only":"Partial location only"}</small>}</dd></div><div><dt>Elevation</dt><dd>{elevation!==undefined?`${Math.round(elevation)} m`:"Not available offline"}{elevation!==undefined&&<small>Copernicus DEM · EGM2008 surface height</small>}</dd></div></dl><small className="offline-map-coverage">{coverage}</small>
     {currentWalkPack&&<div className="offline-map-walk">
      <span>Walking preview · {walkingName(currentWalkPack)}</span>
      {!walkFrom?<button type="button" onClick={()=>{setWalkFrom({at:walkPoint,name:target.name});setWalk(undefined);setWalkUnavailable(false)}}>Set walk start</button>:<>
       <small>Start: {walkFrom.name}. Select a destination on the map or in search.</small>
       <button type="button" disabled={walkBusy||!canRoute} onClick={()=>void routeToTarget()}>{walkBusy?'Finding route…':'Route to selected point'}</button>
       {!canRoute&&<small>Destination is outside this walking preview.</small>}
       <button type="button" onClick={clearWalk}>Clear route</button>
      </>}
      {routeText&&<small role="status">{routeText}</small>}
      {walk?.status==='ok'&&<div className="offline-map-walk-summary" role="status">
       <strong>{distanceLabel(walk.meters)} mapped walk</strong>
       <ol>{walk.sections.map((section,i)=><li key={i}>{section.label} · {distanceLabel(section.meters)}</li>)}</ol>
       <small>Start and finish snap to nearby mapped points. Connections from selected spots to those points are not verified. No live GPS, conditions, or crossing assurance. Follow signs and local advice.</small>
      </div>}
      <button type="button" onClick={()=>void exportWalkingData()}>Walking data (ODbL)</button>
     </div>}</div>
    </aside>
    <div className="offline-map-credit">
     <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap</a><a href="https://docs.overturemaps.org/attribution/#divisions" title="Locality reference points, not political, surveyed or address data">Overture Maps Foundation</a>
     <button type="button" onClick={download}>Source data</button><a href={barangays.registrySource} title="PSA registry; map anchors derived from indicative NAMRIA/HDX polygons">PSA · NAMRIA/HDX</a><span className="offline-map-maritime-credit">{maritimeLegend}</span>{coastPilot&&<button type="button" onClick={downloadCoast}>Shoreline data</button>}<span className="offline-map-coast-status">{streetScale?(coastPilot?'Detailed OSM shoreline · '+coastPilot.receipt.label:fullCoast?'Imported shoreline · partial coverage':coastDetail.length?'Local OSM shoreline · partial':'Detailed shoreline unavailable'):'Generalized coastline · overview only'}</span><span className="offline-map-safety">{walkRegion?'Not for marine navigation · partial routing coverage':'Reference map · not for navigation'}</span>
    </div>
  </div>
 </main>;
}
