import {mkdir,readFile,writeFile,stat,rename,mkdtemp,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {execFileSync} from 'node:child_process';
import {PMTiles} from 'pmtiles';
import {VectorTile} from '@mapbox/vector-tile';
import Pbf from 'pbf';
const snapshot='20261122_124456_pt';
const archive='https://btrfs.openfreemap.com/areas/planet/'+snapshot+'/tiles.pmtiles';
const out='public/maps';
const packs=[{id:'world',name:'World overview',maxzoom:4},{id:'philippines',name:'Philippines regional overview',bounds:[116,4,127,21],maxzoom:9},{id:'hilongos-bato',name:'Hilongos–Bato, Leyte',bounds:[124.65,10.27,124.85,10.44],maxzoom:14},{id:'tacloban-palo',name:'Tacloban–Palo, Leyte',bounds:[124.93,11.17,125.06,11.30],maxzoom:14}];
const ok=async p=>{try{return (await stat(p)).size>0}catch{return false}};
await mkdir(out,{recursive:true});
const temp=await mkdtemp(join(tmpdir(),'cyberscout-map-build-'));
try{
 if(!(await Promise.all(packs.map(p=>ok(join(out,p.id+'.pmtiles'))))).every(Boolean)){
  const cli=process.env.PMTILES_CLI||join(temp,'pmtiles');
  if(!process.env.PMTILES_CLI){
   if(process.platform!=='linux')throw Error('Set PMTILES_CLI to an installed pmtiles CLI on this development platform.');
   const arch=process.arch==='arm64'?'arm64':'x86_64',version='1.31.2';
   const u='https://github.com/protomaps/go-pmtiles/releases/download/v'+version+'/go-pmtiles_'+version+'_Linux_'+arch+'.tar.gz';
   const response=await fetch(u,{signal:AbortSignal.timeout(60000)});if(!response.ok)throw Error('Unable to download PMTiles CLI: '+response.status);
   const file=join(temp,'cli.tar.gz');await writeFile(file,Buffer.from(await response.arrayBuffer()));execFileSync('tar',['-xzf',file,'-C',temp]);
  }
  for(const p of packs){const dest=join(out,p.id+'.pmtiles');if(await ok(dest))continue;const args=['extract',archive,dest+'.tmp','--maxzoom='+p.maxzoom,'--download-threads=4'];if(p.bounds)args.push('--bbox='+p.bounds.join(','));console.log('Packaging '+p.name);execFileSync(cli,args,{stdio:'inherit',timeout:150000});await rename(dest+'.tmp',dest)}
 }
 const fonts=join(out,'fonts','Noto Sans Regular');await mkdir(fonts,{recursive:true});
 for(const range of ['0-255','256-511','8192-8447','8448-8703']){const dest=join(fonts,range+'.pbf');if(await ok(dest))continue;const r=await fetch('https://tiles.openfreemap.org/fonts/Noto%20Sans%20Regular/'+range+'.pbf',{signal:AbortSignal.timeout(20000)});if(!r.ok)throw Error('Missing map font '+range+': '+r.status);await writeFile(dest,Buffer.from(await r.arrayBuffer()))}
 const points=[];const seen=new Set();
 const xy=(lon,lat,z)=>[Math.floor((lon+180)/360*2**z),Math.floor((1-Math.asinh(Math.tan(lat*Math.PI/180))/Math.PI)/2*2**z)];
 for(const p of packs.filter(x=>x.bounds)){
  const data=await readFile(join(out,p.id+'.pmtiles'));const pm=new PMTiles({getKey:()=>p.id,getBytes:async(o,l)=>({data:data.subarray(o,o+l).buffer.slice(data.byteOffset+o,data.byteOffset+o+l)})});
  const z=p.maxzoom,[w,s,e,n]=p.bounds,[x0,y0]=xy(w,n,z),[x1,y1]=xy(e,s,z);
  for(let x=x0;x<=x1;x++)for(let y=y0;y<=y1;y++){
   const result=await pm.getZxy(z,x,y);if(!result)continue;const tile=new VectorTile(new Pbf(new Uint8Array(result.data)));
   for(const layerName of ['place','transportation_name']){const layer=tile.layers[layerName];if(!layer)continue;for(let i=0;i<layer.length;i++){
    const f=layer.feature(i),props=f.properties,name=String(props['name:en']||props.name||'');if(!name)continue;
    const g=f.toGeoJSON(x,y,z).geometry;let c;if(g.type==='Point')c=g.coordinates;else if(g.type==='LineString')c=g.coordinates[Math.floor(g.coordinates.length/2)];else if(g.type==='MultiLineString'){const line=g.coordinates[0];c=line?.[Math.floor(line.length/2)]}if(!c)continue;
    const [lon,lat]=c.map(v=>Math.round(v*100000)/100000);if(lon<w||lon>e||lat<s||lat>n)continue;const key=layerName+':'+name+':'+Math.round(lon*1000)+':'+Math.round(lat*1000);if(seen.has(key))continue;seen.add(key);points.push({name,kind:layerName==='place'?'place':'street',lat,lon,region:p.name})
   }}
  }
 }
 await writeFile(join(out,'index.json'),JSON.stringify(points));
 const manifest={snapshot,source:archive,license:'ODbL-1.0',packs:await Promise.all(packs.map(async p=>({...p,bytes:(await stat(join(out,p.id+'.pmtiles'))).size}))),indexEntries:points.length};
 if(manifest.packs.reduce((n,p)=>n+p.bytes,0)>45*1024*1024)throw Error('Packaged map assets exceed 45 MB budget.');
 await writeFile(join(out,'manifest.json'),JSON.stringify(manifest));console.log('Bundled map manifest:',JSON.stringify(manifest));
}finally{await rm(temp,{recursive:true,force:true})}
