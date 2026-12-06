"""Audit road pack integrity, geometry, and nearest-line agreement with a separate DPWH snapshot."""
import argparse
from pathlib import Path
import gzip, hashlib,json, math,statistics
from collections import Counter,defaultdict
from pyproj import Transformer
from shapely.geometry import LineString,box,shape
from shapely.ops import transform,unary_union

project=Transformer.from_crs('EPSG:4326','EPSG:32651',always_xy=True).transform
inverse=Transformer.from_crs('EPSG:32651','EPSG:4326',always_xy=True).transform
parser=argparse.ArgumentParser(description=__doc__)
parser.add_argument('references',type=Path,help='Directory with {key}-dpwh.geojson exports in WGS84')
parser.add_argument('--pack-dir',type=Path,default=Path('src/features/offline-map/data/region-roads'))
args=parser.parse_args()
folder=args.pack_dir
receipt=json.loads((folder/'manifest.json').read_text())
result={}
for m in receipt['packs']:
 key=m['key']
 data=(folder/m['file']).read_bytes()
 assert hashlib.sha256(data).hexdigest()==m['sha256'] and len(data)==m['size']
 raw=gzip.decompress(data);assert len(raw)==m['rawSize']
 pack=json.loads(raw);assert pack['sourceSha256']==receipt['sourceSha256'] and pack['crs']=='EPSG:4326'
 assert len(pack['lines'])==m['lines']
 west,south,east,north=m['bounds']
 window=box(*m['bounds'])
 projected_window=transform(project,window)
 road_types=Counter()
 metric_lines=[]; has_id=defaultdict(set); exact=set()
 for cls,name,way,flat,road_type,access,bridge,tunnel in pack['lines']:
  points=tuple(zip(flat[::2],flat[1::2]))
  assert len(flat)%2==0 and len(points)>=2 and all(a!=b for a,b in zip(points,points[1:]))
  assert all(west<=x<=east and south<=y<=north for x,y in points)
  assert access not in ('private','no') and way>0
  identity=(cls,name,min(points,points[::-1]),road_type,access,bridge,tunnel)
  assert identity not in exact, identity
  exact.add(identity);road_types[road_type]+=1
  geom=transform(project,LineString(points));assert geom.is_valid and geom.length>0
  metric_lines.append((cls,geom))
  for end in [points[0],points[-1]]:
   has_id[end].add(way)
 major=unary_union([g for cls,g in metric_lines if cls==0])
 allroads=unary_union([g for _,g in metric_lines])
 dpwh=args.references/(key+'-dpwh.geojson')
 features=json.loads(dpwh.read_text())['features']
 have=[]; absolute=[];byroad={};length=0
 for f in features:
  if f.get('geometry') is None:continue
  g=transform(project,shape(f['geometry'])).intersection(projected_window)
  parts=[g] if g.geom_type=='LineString' else [h for h in getattr(g,'geoms',[]) if h.geom_type=='LineString']
  for h in parts:
   if h.length<20:continue
   highway=f['properties']['ROAD_NAME'];length+=h.length
   for i in range(math.ceil(h.length/40)):
    p=h.interpolate((i+.5)/math.ceil(h.length/40),normalized=True)
    d=major.distance(p);have.append(d);absolute.append(allroads.distance(p));byroad.setdefault(highway,[]).append((d,p))
 assert len(have)>=45, ('not enough independently referenced national centerline samples',key)
 stats=lambda a:dict(p50_m=round(statistics.median(a),1),p95_m=round(sorted(a)[math.ceil(.95*len(a))-1],1),max_m=round(max(a),1),share_within_30_m=round(sum(d<=30 for d in a)/len(a),3))
 worst=[]
 for road,values in byroad.items():
  d,p=max(values,key=lambda d:d[0])
  worst.append({'name':road,'samples':len(values),'worst_m':round(d,1),'where':list(inverse(p.x,p.y))})
 result[key]={'approximate_bbox_km2':round(projected_window.area/1e6,2),'lines':m['lines'],'classes':m['byKind'],'way_ids':len({r[2] for r in pack['lines']}),'counts_by_osm_type':road_types,'shared_coordinate_endpoints_across_way_ids':sum(len(x)>1 for x in has_id.values()),'endpoint_claim':'Coordinate coincidences only: not routing evidence; bridge, tunnel, and access are not reconciled.','packed_bytes':len(data),'decoded_bytes':len(raw),'reference_sha256':hashlib.sha256(dpwh.read_bytes()).hexdigest(),'reference_km_clipped_to_box':round(length/1000,2),'reference_samples':len(have),'nearest_osm_major':stats(have),'nearest_osm_any':stats(absolute),'road_maxima':sorted(worst,key=lambda d:-d['worst_m'])}
print(json.dumps(result,ensure_ascii=False,indent=2))
