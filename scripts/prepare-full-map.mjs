import {mkdir,readFile,writeFile,stat,open,mkdtemp,rm,rename} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {execFileSync} from 'node:child_process';
import {PMTiles} from 'pmtiles';
import {VectorTile} from '@mapbox/vector-tile';
import Pbf from 'pbf';
import {createHash} from 'node:crypto';
const snapshot='20261122_124456_pt',bounds=[116,4,127,21],z=14,chunkSize=8*1024*1024;
const root='public/maps/full/'+snapshot,manifestPath=join(root,'manifest.json');
await mkdir(root,{recursive:true});
try{const m=JSON.parse(await readFile(manifestPath,'utf8'));if(m.snapshot===snapshot&&m.chunkSize===chunkSize&&m.files?.length&& (await Promise.all(m.files.map(async f=>(await stat(join(root,f.name))).size===f.bytes))).every(Boolean)){console.log('Full Philippines map already packaged:',m.bytes,m.indexEntries);process.exit(0)}}catch{}
const temp=await mkdtemp(join(tmpdir(),'cyberscout-full-map-'));
try{
const cli=process.env.PMTILES_CLI||join(temp,'pmtiles');
if(!process.env.PMTILES_CLI){if(process.platform!=='linux')throw Error('Set PMTILES_CLI to installed pmtiles CLI');const arch=process.arch==='arm64'?'arm64':'x86_64',version='1.31.2';const u='https://github.com/protomaps/go-pmtiles/releases/download/v'+version+'/go-pmtiles_'+version+'_Linux_'+arch+'.tar.gz';const r=await fetch(u,{signal:AbortSignal.timeout(60000)});if(!r.ok)throw Error('PMTiles CLI download failed');const f=join(temp,'cli.tar.gz');await writeFile(f,Buffer.from(await r.arrayBuffer()));execFileSync('tar',['-xzf',f,'-C',temp])}
const archive=join(temp,'philippines.pmtiles');
if(process.env.CYBERSCOUT_PH_ARCHIVE){console.log('Using supplied archive for local development');const {copyFile}=await import('node:fs/promises');await copyFile(process.env.CYBERSCOUT_PH_ARCHIVE,archive)}else execFileSync(cli,['extract','https://btrfs.openfreemap.com/areas/planet/'+snapshot+'/tiles.pmtiles',archive,'--bbox='+bounds.join(','),'--maxzoom=14','--download-threads=8'],{stdio:'inherit',timeout:240000});
const bytes=(await stat(archive)).size;if(bytes<100000000||bytes>800000000)throw Error('Unexpected full map size: '+bytes);
const fd=await open(archive,'r'),files=[];const hash=b=>createHash('sha256').update(b).digest('hex');
try{
 for(let off=0,i=0;off<bytes;off+=chunkSize,i++){const b=Buffer.allocUnsafe(Math.min(chunkSize,bytes-off));const {bytesRead}=await fd.read(b,0,b.length,off);if(bytesRead!==b.length)throw Error('Short archive read');const name='part-'+String(i).padStart(3,'0')+'.bin';await writeFile(join(root,name),b);files.push({name,bytes:b.length,sha256:hash(b)})}
 const pm=new PMTiles({getKey:()=>snapshot+'-ph',getBytes:async(o,l)=>{const b=Buffer.allocUnsafe(Math.min(l,bytes-o));const {bytesRead}=await fd.read(b,0,b.length,o);return {data:b.buffer.slice(b.byteOffset,b.byteOffset+bytesRead)}}});
 const h=await pm.getHeader();if(h.maxZoom!==14)throw Error('Archive lacks zoom 14');
 const xy=(lon,lat)=>[Math.floor((lon+180)/360*2**z),Math.floor((1-Math.asinh(Math.tan(lat*Math.PI/180))/Math.PI)/2*2**z)];
 const [w,s,e,n]=bounds,[x0,y0]=xy(w,n),[x1,y1]=xy(e,s);const seen=new Set(),points=[];
 // Process in small batches; only name-bearing street/place features enter index.
 for(let x=x0;x<=x1;x++){for(let y=y0;y<=y1;y+=16){const tiles=await Promise.all(Array.from({length:Math.min(16,y1-y+1)},(_,i)=>pm.getZxy(z,x,y+i)));for(let k=0;k<tiles.length;k++){const result=tiles[k];if(!result)continue;const tile=new VectorTile(new Pbf(new Uint8Array(result.data)));for(const layerName of ['place','transportation_name']){const layer=tile.layers[layerName];if(!layer)continue;for(let j=0;j<layer.length;j++){const f=layer.feature(j),p=f.properties,name=String(p['name:en']||p.name||'');if(!name)continue;const g=f.toGeoJSON(x,y+k,z).geometry;let c;if(g.type==='Point')c=g.coordinates;else if(g.type==='LineString')c=g.coordinates[Math.floor(g.coordinates.length/2)];else if(g.type==='MultiLineString'){const line=g.coordinates[0];c=line?.[Math.floor(line.length/2)]}if(!c)continue;const [lon,lat]=c.map(v=>Math.round(v*1e5)/1e5);if(lon<w||lon>e||lat<s||lat>n)continue;const key=layerName+':'+name+':'+Math.round(lon*1000)+':'+Math.round(lat*1000);if(seen.has(key))continue;seen.add(key);points.push({name,kind:layerName==='place'?'place':'street',lat,lon,region:'Philippines'})}}}}if((x-x0)%100===0)console.log('Index columns',x-x0,'/',x1-x0,'entries',points.length)}
 const index=Buffer.from(JSON.stringify(points));await writeFile(join(root,'index.json'),index);files.push({name:'index.json',bytes:index.length,sha256:hash(index)});const manifest={snapshot,chunkSize,bytes,bounds,maxzoom:14,indexEntries:points.length,totalBytes:files.reduce((a,b)=>a+b.bytes,0),files};await writeFile(manifestPath+'.tmp',JSON.stringify(manifest));await rename(manifestPath+'.tmp',manifestPath);console.log('Full Philippines package:',JSON.stringify({...manifest,files:files.length}));
}finally{await fd.close()}
}finally{await rm(temp,{recursive:true,force:true})}
