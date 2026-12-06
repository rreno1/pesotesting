"""Audit OSM street extracts against original snapshots and independently supplied DPWH GeoJSON.

Requires Shapely and pyproj for offline validation only. Does not modify data.
"""
import argparse
from pathlib import Path
import hashlib, json, math, re, statistics, xml.etree.ElementTree as ET
from shapely.geometry import LineString, Point, box, shape
from shapely.ops import transform, unary_union
from pyproj import Transformer
cli=argparse.ArgumentParser(description=__doc__)
cli.add_argument('sources',type=Path,help='Directory of osm-KEY-pilot.osm and KEY-dpwh.json inputs')
cli.add_argument('keys',nargs='+',help='Street preview keys to audit')
args=cli.parse_args()
if not all(re.fullmatch(r'[a-z][a-z0-9-]*',key) for key in args.keys):cli.error('invalid pilot key')
src=args.sources
data=Path(__file__).resolve().parent.parent/'src/features/offline-map/data'
out={}
for key in args.keys:
 p=json.loads((data/f'{key}-streets.json').read_text())
 center=(p['bounds'][0]+p['bounds'][2])/2
 utm=min(60,int((center+180)//6)+1)
 target=f'EPSG:{32600+utm}'
 project=Transformer.from_crs('EPSG:4326',target,always_xy=True).transform
 raw=src/f'osm-{key}-pilot.osm'
 assert hashlib.sha256(raw.read_bytes()).hexdigest()==p['inputSha256']
 root=ET.parse(raw).getroot(); ways={int(e.attrib['id']):{t.get('k'):t.get('v') for t in e.iterfind('tag')} for e in root.iterfind('way')}
 window=box(*p['bounds']); clip=transform(project,window)
 groups={i:0 for i in range(4)}; seen=set(); major=[]; allroads=[]
 for kind,name,id,flat in p['lines']:
  assert id in ways and len(flat)%2==0 and len(flat)>=4
  t=ways[id]; assert t.get('access') not in ('private','no')
  coords=list(zip(flat[::2],flat[1::2]))
  assert all(window.covers(Point(c)) for c in coords)
  assert all(c!=d for c,d in zip(coords,coords[1:]))
  identity=(kind,min(tuple(coords),tuple(coords[::-1]))); assert identity not in seen,(key,id)
  seen.add(identity); groups[kind]+=1
  line=transform(project,LineString(coords))
  assert line.is_valid and not line.is_empty and line.length>0
  if kind==0:major.append(line)
  if kind in (0,1,2):allroads.append(line)
 national=unary_union(major); full=unary_union(allroads)
 ref=json.loads((src/f'{key}-dpwh.json').read_text())
 d=[]; dd=[]; names=set(); length=0; details=[]
 for f in ref['features']:
  g=transform(project,shape(f['geometry'])).intersection(clip)
  parts=[g] if g.geom_type=='LineString' else [h for h in getattr(g,'geoms',[]) if h.geom_type=='LineString']
  ds=[]
  for h in parts:
   if h.length<10:continue
   names.add(f['properties']['ROAD_NAME']); length+=h.length
   n=max(1,math.ceil(h.length/40))
   for j in range(n):
    v=h.interpolate((j+.5)/n,normalized=True)
    d.append(national.distance(v)); dd.append(full.distance(v)); ds.append(national.distance(v))
  if ds:details.append({'road':f['properties']['ROAD_NAME'],'samples':len(ds),'p50_m':round(statistics.median(ds),1),'max_m':round(max(ds),1)})
 if not d:raise ValueError(f'{key}: no DPWH line samples inside the preview bounds')
 s=sorted(d)
 out[key]={'parts_by_class':groups,'source_way_ids':len({a[2] for a in p['lines']}),'named_road_labels':len({a[1] for a in p['lines'] if a[1]}),'approx_box_km2':round(clip.area/1e6,2),'independent_dpwh_names':sorted(names),'dpwh_sample_points':len(d),'dpwh_sampled_km':round(length/1000,2),'nearest_osm_major_p50_m':round(statistics.median(s),1),'nearest_osm_major_p95_m':round(s[math.ceil(len(s)*.95)-1],1),'nearest_osm_major_max_m':round(max(s),1),'nearest_any_road_p50_m':round(statistics.median(dd),1),'section_results':details}
print(json.dumps(out,ensure_ascii=False,indent=2))
