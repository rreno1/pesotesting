"""Package reviewed geographic slices from the pinned Philippine OSM shoreline.

Run with PyOsmium and Shapely. Original coastline way IDs and coordinates
are retained. Only clipping adds boundary vertices. No legal lines or water
level models are inferred.
"""
import argparse,gzip,hashlib,json,math
from pathlib import Path
import osmium
from shapely.geometry import LineString,box

SOURCE='https://download.geofabrik.de/asia/philippines/philippines-261205.osm.pbf'
SHA='d92c14781dc6ed76326e9b7e895aac8051a9345ce38b89cb5a1681bb289d161d'
DATE='2026-12-05T21:22:02Z'
AREAS={
 'corregidor':('Corregidor island group',(120.558,14.372,120.633,14.418)),
 'camiguin':('Camiguin and nearby shores',(124.605,9.075,124.843,9.254)),
}
def lines(g):
 if g.is_empty:return
 if g.geom_type=='LineString':
  if g.length:yield g
 elif g.geom_type in ('MultiLineString','GeometryCollection'):
  for item in g.geoms:yield from lines(item)
def extract(source):
 with source.open('rb') as f:
  if hashlib.file_digest(f,'sha256').hexdigest()!=SHA:raise ValueError('Unexpected PBF')
 out=[]
 proc=(osmium.FileProcessor(str(source),osmium.osm.NODE|osmium.osm.WAY).with_locations('flex_mem')
       .with_filter(osmium.filter.EntityFilter(osmium.osm.WAY)).with_filter(osmium.filter.TagFilter(('natural','coastline'))))
 for w in proc:
  if w.tags.get('natural')!='coastline' or not all(n.location.valid() for n in w.nodes):continue
  pts=[[n.location.lon,n.location.lat] for n in w.nodes]
  if len(pts)>1:out.append({'type':'Feature','properties':{'osm_id':w.id,'natural':'coastline'},'geometry':{'type':'LineString','coordinates':pts}})
 return out
def pack(features,output):
 dest=Path(output);dest.mkdir(parents=True,exist_ok=True); result=[]
 for key,(name,bounds) in AREAS.items():
  rect=box(*bounds);rows=[]
  for f in sorted(features,key=lambda f:f['properties']['osm_id']):
   pts=f['geometry']['coordinates']
   if f['geometry']['type']!='LineString' or f['properties'].get('natural')!='coastline':raise ValueError('Expected coastline ways')
   for p in pts:
    if len(p)!=2 or not all(math.isfinite(v) for v in p) or not -180<=p[0]<=180 or not -90<=p[1]<=90:raise ValueError('Invalid WGS84 vertex')
   for x in lines(LineString(pts).intersection(rect)):
    rows.append([f['properties']['osm_id'],list(map(list,x.coords))])
  data={'id':key,'label':name,'schema':1,'bounds':bounds,'license':'ODbL 1.0','attribution':'© OpenStreetMap contributors','source':SOURCE,'date':DATE,'sourceSha256':SHA,'lines':rows}
  raw=json.dumps(data,ensure_ascii=False,separators=(',',':')).encode(); compressed=gzip.compress(raw,mtime=0)
  file=key+'-shore.pack';(dest/file).write_bytes(compressed)
  result.append(dict(id=key,label=name,bounds=bounds,file=file,size=len(compressed),rawSize=len(raw),sha256=hashlib.sha256(compressed).hexdigest(),lines=len(rows),vertices=sum(len(r[1]) for r in rows)))
 (dest/'manifest.json').write_text(json.dumps({'source':SOURCE,'date':DATE,'sha256':SHA,'packs':result},indent=2)+'\n')
 print(json.dumps(result))
if __name__=='__main__':
 p=argparse.ArgumentParser();p.add_argument('source',type=Path);p.add_argument('output');p.add_argument('--pre-extracted',action='store_true')
 a=p.parse_args()
 if a.pre_extracted:
  # Optional pinned intermediate for reproducing this public release quickly.
  raw=a.source.read_bytes()
  if hashlib.sha256(raw).hexdigest()!='5269e37ac33b9af0d598dda7417e481389d24778a328fb10b41869fd6a33b052':raise ValueError('Unexpected shoreline GeoJSON')
  features=json.loads(raw)['features']
 else:features=extract(a.source)
 pack(features,a.output)
