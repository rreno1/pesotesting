"""Package pinned Natural Earth 1:110m land contours for the offline map."""
import hashlib
import json
import sys
from pathlib import Path

source=Path(sys.argv[1])
obj=json.loads(source.read_text())
polygons=[]
for item in obj['features']:
 geom=item['geometry']
 if geom['type']=='Polygon':polygons.append(geom['coordinates'])
 elif geom['type']=='MultiPolygon':polygons.extend(geom['coordinates'])
 else:raise ValueError('Unexpected land feature')
def number(x):
 value=format(x,'.2f').rstrip('0').rstrip('.')
 return value if value not in ('-0','') else '0'
def ring_path(ring):
 out=[]
 for i,(x,y) in enumerate(ring):
  out.append(('M' if i==0 else 'L')+number(x)+' '+number(-y))
 return ''.join(out)+'Z'
assert len(polygons)>100
data={'version':'Natural Earth 4.0.0 land, repository tag v5.1.2','scale':'1:110m','license':'Public domain',
 'source':'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/v5.1.2/geojson/ne_110m_land.geojson',
 'sourceSha256':hashlib.sha256(source.read_bytes()).hexdigest(),'polygons':len(polygons),
 'path':''.join(ring_path(ring) for polygon in polygons for ring in polygon)}
target=Path(__file__).resolve().parent.parent/'src/features/offline-map/data/world-outline.json'
target.write_text(json.dumps(data,separators=(',',':'))+'\n')
