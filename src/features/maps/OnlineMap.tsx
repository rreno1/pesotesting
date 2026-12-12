import {Button,Input,Select} from '../../shared/ui/SystemUI';
import {useEffect,useRef,useState} from 'react';
import maplibregl from 'maplibre-gl';
import type {Map as LibreMap,StyleSpecification,Marker} from 'maplibre-gl';
import {json,barangayAt,nearby,coordinateInput,namriaLayer,dpwhRoads,routeBetween,MARINE,prepareMapStyle,cancelPendingMapStyle,distance} from './providers';
import type {Nearby} from './providers';
import {isPhilippineAddress,localityField,mayBeInPhilippines,regionFields} from './locationDetails';
import {Spinner} from '../../shared/ui/Spinner';
import {Crosshair,Search,LocateFixed,Plus,Minus} from 'lucide-react';
import 'maplibre-gl/dist/maplibre-gl.css';
import './maps.css';

type Point={lat:number;lon:number};
type Place={geometry?:{coordinates?:number[]};properties?:Record<string,unknown>};
type Result={features?:Place[]};
const GEOCODER=(import.meta.env.VITE_MAP_GEOCODER_URL||'https://photon.komoot.io').replace(/\/$/,'');
const ELEVATION=import.meta.env.VITE_MAP_ELEVATION_URL||'https://api.open-meteo.com/v1/elevation';
const start={lat:12.35,lon:122.3};
const display=(v:unknown)=>typeof v==='string'&&v.trim()?v:'Not available';
function tactical(style:StyleSpecification){
 for(const l of style.layers){
  if(l.type==='raster')l.layout={...l.layout,visibility:'none'};
  if(l.type==='background')l.paint={'background-color':'#000'};
  if(l.type==='fill'){const s='source-layer' in l?l['source-layer']:'';l.paint={'fill-color':s==='water'?'#050505':s==='building'?'#202020':'#0b0b0b','fill-outline-color':s==='water'?'#dedede':s==='building'?'#626262':'#161616'};}
  if(l.type==='line'){const paint={...l.paint};delete paint['line-pattern'];const s='source-layer' in l?l['source-layer']:'';l.paint={...paint,'line-color':s==='boundary'?'#a0a0a0':s==='transportation'?'#dedede':'#b0b0b0'};l.layout={...l.layout,'line-join':'round','line-cap':'round'};}
  if(l.type==='line'&&l.id.toLowerCase().includes('ferry'))l.paint={...l.paint,'line-color':'#b3b3b3','line-dasharray':[2,3]};
  if(l.type==='symbol')l.paint={...l.paint,'text-color':'#fff','text-halo-color':'#000','text-halo-width':1.3};
  if(l.type==='fill-extrusion')l.paint={...l.paint,'fill-extrusion-color':'#252525'};
 }
 return style;
}
export function OnlineMap(){
 const host=useRef<HTMLDivElement>(null),map=useRef<LibreMap|null>(null),requests=useRef<AbortController|null>(null),watch=useRef<number|null>(null),marker=useRef<Marker|null>(null);
 const [survival,setSurvival]=useState<Nearby[]>([]),[survivalStatus,setSurvivalStatus]=useState('Search mapped resources within 5 km.'),[barangay,setBarangay]=useState<Awaited<ReturnType<typeof barangayAt>>>(null),[boundaryStatus,setBoundaryStatus]=useState(''),[marine,setMarine]=useState(false),[gpsFix,setGpsFix]=useState<Point|null>(null);
 const survivalRequest=useRef<AbortController|null>(null),maritimeRequest=useRef<AbortController|null>(null);
 const roadRequest=useRef<AbortController|null>(null),routeRequest=useRef<AbortController|null>(null);
 const [roadStatus,setRoadStatus]=useState(''),[routeStart,setRouteStart]=useState<Point|null>(null),[routeMode,setRouteMode]=useState<'car'|'foot'>('foot'),[routeStatus,setRouteStatus]=useState('');
 const [phMarine,setPhMarine]=useState(false),[phMarineStatus,setPhMarineStatus]=useState(''),[moving,setMoving]=useState(false);
 const [cardOpen,setCardOpen]=useState(()=>window.matchMedia('(min-width: 800px) and (min-height: 600px)').matches);
 const [online,setOnline]=useState(navigator.onLine),[retry,setRetry]=useState(0),[ready,setReady]=useState(false),[error,setError]=useState(''),[point,setPoint]=useState(start),[query,setQuery]=useState(''),[places,setPlaces]=useState<Place[]>([]),[address,setAddress]=useState<Record<string,unknown>|null>(null),[height,setHeight]=useState<number|null>(null),[details,setDetails]=useState('Select Look up location for address and elevation.'),[gps,setGps]=useState(''),[tracking,setTracking]=useState(false),[busy,setBusy]=useState(false);
 const [searching,setSearching]=useState(false),[searchStatus,setSearchStatus]=useState(''),[cameraLoading,setCameraLoading]=useState(false);
 function fly(point:Point,zoom=16){const m=map.current;if(!m)return;m.stop();const c=m.getCenter().wrap();setCameraLoading(true);if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)m.jumpTo({center:[point.lon,point.lat],zoom});else m.flyTo({center:[point.lon,point.lat],zoom,duration:Math.min(1250,Math.max(450,450+Math.log1p(distance({lat:c.lat,lon:c.lng},point)/1000)*95)),essential:false});if(!m.isMoving()&&m.areTilesLoaded())setCameraLoading(false);}
 function stopGps(){if(watch.current!==null){navigator.geolocation.clearWatch(watch.current);watch.current=null}marker.current?.remove();marker.current=null;setGpsFix(null)}
 useEffect(()=>{const update=()=>setOnline(navigator.onLine);window.addEventListener('online',update);window.addEventListener('offline',update);return()=>{window.removeEventListener('online',update);window.removeEventListener('offline',update)}},[]);
 useEffect(()=>{
  setReady(false);setSearching(false);setSearchStatus('');setCameraLoading(false);setError('');setAddress(null);setHeight(null);setTracking(false);setGps('');setBusy(false);setPlaces([]);setPoint(start);setBarangay(null);setBoundaryStatus('');setSurvival([]);setSurvivalStatus('Search mapped resources within 5 km.');setMarine(false);setPhMarine(false);setPhMarineStatus('');setMoving(false);setRoadStatus('');setRouteStart(null);setRouteStatus('');
  if(!online||!host.current)return;
  let active=true,instance:LibreMap|undefined;
  void prepareMapStyle().then(style=>{
   if(!active||!host.current)return;
   const m=new maplibregl.Map({container:host.current,style:tactical(structuredClone(style)),center:[start.lon,start.lat],zoom:5,maxZoom:20,maxTileCacheZoomLevels:3,fadeDuration:70,cancelPendingTileRequestsWhileZooming:true,renderWorldCopies:false,pitchWithRotate:false,dragRotate:false,touchPitch:false,maxPitch:0,attributionControl:{compact:true}});
   instance=m;map.current=m;m.touchZoomRotate.disableRotation();
   const enable=()=>{if(active)setReady(true)};m.once('style.load',enable);m.once('load',enable);
   m.on('error',()=>{if(active)setError(current=>current||'Some map data could not load. Check connection or retry.')});
   m.on('idle',()=>{if(active&&!m.isMoving())setCameraLoading(false)});
   m.on('dragstart',()=>{if(active)setCameraLoading(false)});
   m.on('movestart',()=>{if(!active)return;if(routeRequest.current){routeRequest.current.abort();routeRequest.current=null;setRouteStatus('Map view changed. Calculate again.');}setMoving(true);setSearching(false);setSearchStatus('');roadRequest.current?.abort();if(m.getLayer('dpwh-roads'))m.removeLayer('dpwh-roads');if(m.getSource('dpwh-roads'))m.removeSource('dpwh-roads');setRoadStatus('');requests.current?.abort();survivalRequest.current?.abort();setBarangay(null);setBoundaryStatus('');setSurvival([]);setSurvivalStatus('Search mapped resources within 5 km.');setAddress(null);setHeight(null);setPlaces([]);setBusy(false);});
   m.on('moveend',()=>{if(!active)return;setMoving(false);if(m.areTilesLoaded())setCameraLoading(false);requests.current?.abort();const c=m.getCenter().wrap();setPoint(previous=>previous.lat===c.lat&&previous.lon===c.lng?previous:{lat:c.lat,lon:c.lng});setDetails('Select Look up location for this point.');});
  }).catch(()=>{if(active)setError('Online map unavailable. Check connection or retry.')});
  return()=>{active=false;cancelPendingMapStyle();requests.current?.abort();survivalRequest.current?.abort();maritimeRequest.current?.abort();roadRequest.current?.abort();routeRequest.current?.abort();stopGps();instance?.remove();map.current=null};
 },[online,retry]);
 function begin(){requests.current?.abort();const c=new AbortController();requests.current=c;setBusy(true);return c}
 async function lookup(){
  if(!ready||busy||moving)return;const c=begin();setAddress(null);setHeight(null);setDetails('Looking up location…');
  const params=new URLSearchParams({lat:String(point.lat),lon:String(point.lon),limit:'1'});
  const dem=new URL(ELEVATION);dem.searchParams.set('latitude',String(point.lat));dem.searchParams.set('longitude',String(point.lon));
  const inPhilippines=mayBeInPhilippines(point);
  const boundary=inPhilippines?barangayAt(point,c.signal).then(value=>({value,failed:false}),()=>({value:null,failed:true})):null;
  const [a,e]=await Promise.allSettled([json<Result>(GEOCODER+'/reverse?'+params,c.signal),json<{elevation?:number[]}>(dem.href,c.signal)]);
  if(c.signal.aborted)return;
  const props=a.status==='fulfilled'?a.value.features?.[0]?.properties:null;
  const h=e.status==='fulfilled'?e.value.elevation?.[0]:null;
  setAddress(props||null);setHeight(typeof h==='number'&&Number.isFinite(h)?h:null);setDetails((props?'Address: nearby mapped feature, not exact containment. ':'Address provider returned no result. ')+(typeof h==='number'?'Elevation: 90 m DEM estimate.':'Elevation unavailable.'));
  if(boundary||(props&&isPhilippineAddress(props))){const result=await (boundary??barangayAt(point,c.signal).then(value=>({value,failed:false}),()=>({value:null,failed:true})));if(!c.signal.aborted){setBarangay(result.value);setBoundaryStatus(result.failed?'PSA/NAMRIA boundary service unavailable.':result.value?'PSA/NAMRIA indicative boundary, June 2016; not current legal verification.':'No unique PSA/NAMRIA indicative barangay match.');}}if(!c.signal.aborted)setBusy(false);
 }
 async function search(){
  if(!ready||!query.trim())return;const coordinate=coordinateInput(query);if(coordinate){requests.current?.abort();setBusy(false);setSearching(false);setSearchStatus('');setPlaces([]);fly(coordinate);return;}const c=begin();setPlaces([]);setSearching(true);setSearchStatus('Searching places…');
  try{const r=await json<Result>(GEOCODER+'/api?'+new URLSearchParams({q:query.trim(),limit:'5'}),c.signal);if(!c.signal.aborted){setPlaces(r.features||[]);setSearchStatus(r.features?.length?'Choose a search result.':'No mapped results.');}}
  catch{if(!c.signal.aborted)setSearchStatus('Search provider unavailable.')}finally{if(!c.signal.aborted){setBusy(false);setSearching(false);}}
 }
 function choose(p:Place){const [lon,lat]=p.geometry?.coordinates||[];if(Number.isFinite(lon)&&Number.isFinite(lat)&&Math.abs(lat)<=85&&Math.abs(lon)<=180){setPlaces([]);setSearchStatus('');fly({lat,lon})}}
 function toggleGps(){
  if(tracking){stopGps();setTracking(false);setGps('GPS stopped');return}
  if(!window.isSecureContext||!navigator.geolocation){setGps('Device location unavailable.');return}
  setTracking(true);setGps('Acquiring device location…');let first=true;
  watch.current=navigator.geolocation.watchPosition(position=>{
   if(!map.current)return;const {latitude,longitude,accuracy}=position.coords;
   if(!Number.isFinite(latitude)||!Number.isFinite(longitude)||!Number.isFinite(accuracy)||Math.abs(latitude)>85||Math.abs(longitude)>180){setGps('Device fix invalid or outside supported map projection.');return;}
   setGps('Device location · '+latitude.toFixed(6)+', '+longitude.toFixed(6)+' · reported accuracy ±'+Math.round(accuracy)+' m');setGpsFix({lat:latitude,lon:longitude});
   if(!marker.current)marker.current=new maplibregl.Marker({color:'#71f59c'}).setLngLat([longitude,latitude]).addTo(map.current);else marker.current.setLngLat([longitude,latitude]);
   if(first){first=false;fly({lat:latitude,lon:longitude})}
  },err=>{stopGps();setTracking(false);setGps('Device location unavailable: '+(err.code===1?'permission denied':'no fix'));},{enableHighAccuracy:true,maximumAge:0,timeout:15000});
 }
 async function findSurvival(){if(!ready||!online||moving||survivalStatus==='Searching…')return;survivalRequest.current?.abort();const c=new AbortController();survivalRequest.current=c;setSurvival([]);setSurvivalStatus('Searching…');try{const results=await nearby(point,c.signal);if(!c.signal.aborted){setSurvival(results);setSurvivalStatus(results.length?'Mapped candidates, not verified or guaranteed nearest.':'No mapped candidates returned; this does not mean none exist.');}}catch{if(!c.signal.aborted)setSurvivalStatus('Nearby resource service unavailable or incomplete.');}}
 function toggleMarine(){const m=map.current;if(!m||!ready)return;try{if(marine){if(m.getLayer('marine-eez'))m.removeLayer('marine-eez');if(m.getSource('marine-eez'))m.removeSource('marine-eez');setMarine(false);}else{m.addSource('marine-eez',{type:'raster',tiles:[MARINE],tileSize:256,maxzoom:10,attribution:'Marine Regions / VLIZ — reference boundaries'});m.addLayer({id:'marine-eez',type:'raster',source:'marine-eez',paint:{'raster-opacity':0.8}});setMarine(true);}}catch{setError('Maritime overlay unavailable.');}}
 async function togglePhMarine(){const m=map.current;if(!m||!ready)return;
  if(phMarine){for(const id of ['namria-baselines','namria-eez']){if(m.getLayer(id))m.removeLayer(id);if(m.getSource(id))m.removeSource(id)}setPhMarine(false);setPhMarineStatus('');return;}
  if(phMarineStatus==='Loading NAMRIA…')return;
  maritimeRequest.current?.abort();const c=new AbortController();maritimeRequest.current=c;setPhMarineStatus('Loading NAMRIA…');
  try{const [base,eez]=await Promise.all([namriaLayer('ph_arch_baselines',c.signal),namriaLayer('EEZ',c.signal)]);if(c.signal.aborted||map.current!==m)return;
   for(const [id,data,color] of [['namria-baselines',base,'#71f59c'],['namria-eez',eez,'#f2bd68']] as const){m.addSource(id,{type:'geojson',data});m.addLayer({id,type:'line',source:id,paint:{'line-color':color,'line-width':1.5,'line-dasharray':[3,2]}});}
   setPhMarine(true);setPhMarineStatus('NAMRIA: green baselines, amber Philippine EEZ. National source; not a determination of disputed claims or navigation safety.');
  }catch{if(!c.signal.aborted){for(const id of ['namria-baselines','namria-eez']){if(m.getLayer(id))m.removeLayer(id);if(m.getSource(id))m.removeSource(id)}setPhMarineStatus('NAMRIA maritime service unavailable.');}}
 }
 async function checkRoads(){const m=map.current;if(!m||!ready||moving||roadStatus==='Loading DPWH…')return;roadRequest.current?.abort();const c=new AbortController();roadRequest.current=c;setRoadStatus('Loading DPWH…');
  try{const data=await dpwhRoads(point,c.signal);if(c.signal.aborted||map.current!==m)return;if(m.getLayer('dpwh-roads'))m.removeLayer('dpwh-roads');if(m.getSource('dpwh-roads'))m.removeSource('dpwh-roads');if(data.features.length){m.addSource('dpwh-roads',{type:'geojson',data});m.addLayer({id:'dpwh-roads',type:'line',source:'dpwh-roads',paint:{'line-color':'#f2bd68','line-width':2,'line-opacity':0.8}});}setRoadStatus(data.features.length?'DPWH RBIA national-road reference shown in amber; local roads are not covered by this source.':'No DPWH national-road features returned in this area.');}catch{if(!c.signal.aborted)setRoadStatus('DPWH road data unavailable or incomplete.');}}
 function removeRoute(){routeRequest.current?.abort();routeRequest.current=null;const m=map.current;if(m?.getLayer('reference-route'))m.removeLayer('reference-route');if(m?.getSource('reference-route'))m.removeSource('reference-route');}
 function clearRoute(){removeRoute();setRouteStart(null);setRouteStatus('');}
 async function findRoute(){const m=map.current;if(!m||!routeStart||moving||routeStatus==='Requesting route…')return;routeRequest.current?.abort();const c=new AbortController();routeRequest.current=c;setRouteStatus('Requesting route…');
  if(m.getLayer('reference-route'))m.removeLayer('reference-route');if(m.getSource('reference-route'))m.removeSource('reference-route');
  try{const r=await routeBetween(routeStart,point,routeMode,c.signal);if(c.signal.aborted||map.current!==m)return;m.addSource('reference-route',{type:'geojson',data:{type:'Feature',geometry:r.geometry,properties:{}}});m.addLayer({id:'reference-route',type:'line',source:'reference-route',layout:{'line-join':'round','line-cap':'round'},paint:{'line-color':'#71f59c','line-width':3}});setRouteStatus((r.distance/1000).toFixed(2)+' km · '+Math.ceil(r.duration/60)+' min estimated to '+point.lat.toFixed(5)+', '+point.lon.toFixed(5)+'. Endpoint connections, closures and hazards unverified.');}catch{if(!c.signal.aborted)setRouteStatus('Route unavailable or endpoints not reliably connected. No route drawn.');}finally{if(routeRequest.current===c)routeRequest.current=null;}}
 const p=address||{};
 const fields=[['Coordinates',point.lat.toFixed(6)+', '+point.lon.toFixed(6)],['Country',barangay?'Philippines':display(p.country)],...regionFields(point,p,barangay),['Province / County',display(barangay?.prov_name||p.county)],['Municipality / City',display(barangay?.city_name||p.city)],localityField(point,p,barangay),['Street',display(p.street)],['ZIP / Postal code',display(p.postcode)],['Elevation',height===null?'Not available':Math.round(height)+' m · DEM']];
 return <main className="online-map" aria-label="Online map">
 <div ref={host} className="online-map-canvas" aria-label="Interactive world map"/>
 {online&&ready&&<span className="online-map-reticle" aria-hidden="true"/>}
 {(!online||!ready)&&<div className="ui-card online-map-message" role="status">{!online?'Maps require an internet connection. Other Field Deck modules remain available offline.':error||'Loading online map…'}{online&&error&&<Button onClick={()=>setRetry(n=>n+1)}>Retry</Button>}</div>}
 <div className="online-map-tools"><h1 className="ui-label ui-eyebrow online-map-eyebrow">Maps · Geographic navigation</h1><form onSubmit={e=>{e.preventDefault();void search()}}><Input aria-label="Search places" value={query} onChange={e=>{setQuery(e.target.value);setPlaces([]);setSearchStatus('');if(searching){requests.current?.abort();setSearching(false);setBusy(false);}}} placeholder="Place or lat, lon" disabled={!online||!ready}/><Button type="submit" variant="icon" aria-label={searching?"Searching places":"Search"} disabled={!online||!ready||!query.trim()}>{searching?<Spinner label="Searching places"/>:<Search size={18}/>}</Button></form>{searchStatus&&<div className="online-map-search-status" role="status">{searchStatus}</div>}{places.length>0&&<div className="online-map-results">{places.map((place,i)=><Button key={i} onClick={()=>choose(place)}>{['name','street','city','state','country'].map(k=>place.properties?.[k]).filter(v=>typeof v==='string').join(', ')||'Unnamed mapped feature'}</Button>)}</div>}</div>
 <div className="online-map-navigation" aria-label="Map controls"><Button variant="icon" aria-label="Zoom in" title="Zoom in" disabled={!ready} onClick={()=>map.current?.zoomIn()}><Plus size={20}/></Button><Button variant="icon" aria-label="Zoom out" title="Zoom out" disabled={!ready} onClick={()=>map.current?.zoomOut()}><Minus size={20}/></Button><Button variant="icon" aria-label={tracking?'Stop GPS':'Start GPS'} aria-pressed={tracking} disabled={!online||!ready} onClick={toggleGps}>{tracking&&!gpsFix&&gps==='Acquiring device location…'?<Spinner label="Acquiring GPS"/>:<Crosshair size={18}/>}</Button>{gpsFix&&<Button variant="icon" aria-label="Recenter GPS" title="Recenter GPS" onClick={()=>fly(gpsFix)}><LocateFixed size={19}/></Button>}</div>
 {online&&ready&&(cameraLoading||gps)&&<div className="online-map-activity" role="status">{cameraLoading?<><Spinner label="Loading map"/> {moving?"Moving to location…":"Loading map tiles…"}</>:gps}</div>}
 <aside className="ui-card online-map-card" aria-label="Location information"><details open={cardOpen} onToggle={e=>setCardOpen(e.currentTarget.open)}><summary>Location information</summary><dl>{fields.map(([label,value])=><div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl><Button variant="primary" disabled={!online||!ready||busy||moving} onClick={()=>void lookup()}>Look up location</Button><p role="status">{moving?'Moving map…':details}</p>{boundaryStatus&&<p role="status">{boundaryStatus}</p>}{gps&&<p role="status">{gps}</p>}<details><summary>Map layers</summary><Button disabled={!ready} aria-pressed={marine} onClick={toggleMarine}>{marine?'Hide':'Show'} maritime boundaries</Button>{marine&&<p>Marine Regions / VLIZ reference EEZ lines; claims may overlap. Not a nautical chart. <a href="https://namria.gov.ph/">NAMRIA</a></p>}<Button disabled={!ready||phMarineStatus==='Loading NAMRIA…'} aria-pressed={phMarine} onClick={()=>void togglePhMarine()}>{phMarine?'Hide':'Show'} Philippine maritime limits</Button>{phMarineStatus&&<p role="status">{phMarineStatus}</p>}</details><details><summary>Roads and routes</summary><Button disabled={!ready||moving||roadStatus==='Loading DPWH…'||point.lat<4||point.lat>22||point.lon<116||point.lon>128} onClick={()=>void checkRoads()}>Check Philippine national roads</Button>{roadStatus&&<p role="status">{roadStatus}</p>}<Button disabled={!ready||moving} onClick={()=>{clearRoute();setRouteStart(point);setRouteStatus('Start selected. Move reticle to destination.')}}>Set route start</Button><label> Travel mode <Select value={routeMode} onChange={e=>{removeRoute();setRouteMode(e.target.value==='car'?'car':'foot');setRouteStatus('Mode changed. Calculate again.');}}><option value="foot">Walking</option><option value="car">Driving</option></Select></label><Button disabled={!ready||moving||!routeStart||routeStatus==='Requesting route…'} onClick={()=>void findRoute()}>Calculate reference route</Button><Button disabled={!routeStart} onClick={clearRoute}>Clear route</Button>{routeStatus&&<p role="status">{routeStatus}</p>}<small>OSRM / FOSSGIS · OpenStreetMap. <a href="https://www.openstreetmap.org/">Fix the map</a>. Not live or emergency-safe routing; ferry schedules and road conditions are not verified.</small></details><details><summary>Survival information</summary><Button disabled={!ready||!online||moving||survivalStatus==='Searching…'} onClick={()=>void findSurvival()}>Find nearby resources</Button><p role="status">{survivalStatus}</p><ul className="survival-results">{survival.map(item=><li key={item.id}><Button onClick={()=>fly({lat:item.lat,lon:item.lon},17)}>{item.name} · {item.category} · {(item.meters/1000).toFixed(1)} km straight-line</Button></li>)}</ul><p>OSM mapped candidates only. Confirm access, opening and evacuation status with local authorities. Never assume mapped water is safe to drink. Distances are not routes. Not for sole emergency or marine navigation.</p></details><small>Address: Photon / OpenStreetMap · Elevation: <a href="https://open-meteo.com/en/docs/elevation-api">Open-Meteo / Copernicus GLO-90</a>. Selected coordinates may be sent to map services.</small></details>{ready&&error&&<p className="state-warning">{error} <Button onClick={()=>setRetry(n=>n+1)}>Retry</Button></p>}</aside>
 </main>
}
