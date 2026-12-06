"""Package the Offline Map from OSM coastline polygons and GeoNames city anchors.

Inputs: simplified-land-polygons-complete-3857.zip (local name osm-land3857.zip)
from osmdata.openstreetmap.de and cities15000.zip from download.geonames.org.
Requires GDAL only at preparation time, not on the deployed site.
"""
import hashlib
import gzip
import json
from pathlib import Path
import subprocess
import sys
import tempfile
import zipfile

root=Path(sys.argv[1])
date=sys.argv[2]
out=Path(__file__).resolve().parent.parent/'src/features/offline-map/data'
land=root/'osm-land3857.zip'
cityfile=root/'cities15000.zip'
def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()
def save(name,item): (out/name).write_text(json.dumps(item,ensure_ascii=False,separators=(',',':'))+'\n')
def fmt(x,n=3):return f'{x:.{n}f}'.rstrip('0').rstrip('.') if abs(x)>=10**-n/2 else '0'
with tempfile.TemporaryDirectory() as tmp:
 tmp=Path(tmp)
 with zipfile.ZipFile(land) as z:
  z.extractall(tmp)
  shp=next(tmp.rglob('*.shp'))
  readme=next(tmp.rglob('README.txt')).read_text(errors='replace')[:4000]
 for item,tolerance,precision in [('world-outline.json',18000,2),('world-medium.json',1800,3)]:
  dest=tmp/'shape.geojson'
  dest.unlink(missing_ok=True)
  subprocess.run(['ogr2ogr','-f','GeoJSON',str(dest),str(shp),'-simplify',str(tolerance),'-t_srs','EPSG:4326','-skipfailures'],check=True)
  rows=[]
  for f in json.loads(dest.read_text())['features']:
   g=f.get('geometry')
   if not g or g['type'] not in ('MultiPolygon','Polygon'):continue
   for polygon in [g['coordinates']] if g['type']=='Polygon' else g['coordinates']:
    if len(polygon[0])<4:continue
    xy=[(x,-y) for x,y in polygon[0]]
    box=[round(min(p[0] for p in xy),3),round(min(p[1] for p in xy),3),round(max(p[0] for p in xy),3),round(max(p[1] for p in xy),3)]
    if max(box[2]-box[0],box[3]-box[1])<(0.18 if precision==2 else .025):continue
    path=''.join(''.join(('M' if i==0 else 'L')+fmt(x,precision)+' '+fmt(-y,precision) for i,(x,y) in enumerate(ring))+'Z' for ring in polygon)
    rows.append([*box,path])
  assert len(rows)>100
  save(item,{'source':'https://osmdata.openstreetmap.de/data/land-polygons.html','input':'simplified-land-polygons-complete-3857.zip','license':'ODbL 1.0','licenseUrl':'https://opendatacommons.org/licenses/odbl/1-0/','copyright':'© OpenStreetMap contributors','retrieved':date,'inputSha256':sha(land),'inputReadme':readme,'changes':'Simplified for display, reprojected from Web Mercator, rounded, and minor polygons culled. Not for legal boundaries, precise shoreline or route navigation.','land':rows})
  print(item,len(rows))
places=[]
with zipfile.ZipFile(cityfile) as z:
 for ln in z.read('cities15000.txt').decode('utf-8').splitlines():
  a=ln.split('\t')
  if len(a)<19 or a[6]!='P' or a[7] in {'PPLX','PPLH','PPLQ'}:continue
  name=a[1];country=a[8];lat=float(a[4]);lon=float(a[5]);pop=int(a[14] or '0')
  if not name or len(country)!=2 or abs(lon)>180 or abs(lat)>85:continue
  rank=0 if a[7]=='PPLC' else 1 if pop>=500000 else 2 if pop>=100000 else 3
  places.append([name,country,round(lon,4),round(lat,4),rank,pop])
places.sort(key=lambda r:(r[4],-r[5],r[0]))
assert len(places)>20000
for i in range(4):
 part=places[i::4]
 save(f'world-cities-{i}.json',{'source':'https://download.geonames.org/export/dump/cities15000.zip','license':'CC BY 4.0','retrieved':date,'inputSha256':sha(cityfile),'changes':'Filtered and rounded settlement anchors, not jurisdictions or survey points.','places':part})
def compress(name,tag,chunk):
 src=out/name
 raw=gzip.compress(src.read_bytes(),compresslevel=9,mtime=0)
 for i in range(0,len(raw),chunk):
  (out/f'{tag}-{i//chunk:02}.pack').write_bytes(raw[i:i+chunk])
 src.unlink()
compress('world-medium.json','osm-medium',300000)
for i in range(4):compress(f'world-cities-{i}.json',f'geonames-{i}',250000)
print('city orientation anchors',len(places))
