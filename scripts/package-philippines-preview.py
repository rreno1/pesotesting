"""Build revisioned local street previews from OpenStreetMap XML snapshots."""
import argparse
import hashlib
import json
import xml.etree.ElementTree as ET
from pathlib import Path

cli=argparse.ArgumentParser()
cli.add_argument('inputs',type=Path)
cli.add_argument('as_of',help='UTC snapshot retrieval date: YYYY-MM-DD')
cli.add_argument('--only', nargs='+', help='Optional subset of reviewed pilot keys to regenerate')
args=cli.parse_args()
out=Path(__file__).resolve().parent.parent/'src/features/offline-map/data'
out.mkdir(parents=True,exist_ok=True)
pilots=[
 ('hilongos','Hilongos town center, Leyte',[124.730,10.356,124.760,10.390]),
 ('tacloban','Central Tacloban, Leyte',[124.984,11.234,125.013,11.257]),
 ('manila','Old Manila',[120.966,14.582,120.985,14.601]),
 ('cebu','Central Cebu City',[123.895,10.294,123.906,10.307]),
 ('davao','Central Davao City',[125.603,7.064,125.616,7.078]),
 ('bontoc','Bontoc town center, Mountain Province',[120.966,17.077,120.988,17.098]),
 ('janiuay','Janiuay town center, Iloilo',[122.490,10.939,122.514,10.960]),
 ('talakag','Talakag town center, Bukidnon',[124.587,8.219,124.615,8.244])
]
if args.only and (unknown := set(args.only)-{p[0] for p in pilots}):
 cli.error('unknown pilot keys: '+', '.join(sorted(unknown)))

def hash_file(path):
 return hashlib.sha256(path.read_bytes()).hexdigest()
def save(path,data):
 (out/path).write_text(json.dumps(data,ensure_ascii=False,separators=(',',':'))+'\n',encoding='utf-8')
primary={'motorway','trunk','primary','secondary','tertiary','motorway_link','trunk_link','primary_link','secondary_link','tertiary_link'}
public={'unclassified','residential','living_street','service','pedestrian','road','footway','path','cycleway','steps','track'}
for key,title,bbox in pilots:
 if args.only and key not in args.only:continue
 file=args.inputs/f'osm-{key}-pilot.osm'
 root=ET.parse(file).getroot()
 xmin,ymin,xmax,ymax=bbox
 actual=root.find('bounds').attrib
 assert [float(actual[k]) for k in ('minlon','minlat','maxlon','maxlat')]==bbox
 nodes={e.get('id'):(float(e.get('lon')),float(e.get('lat'))) for e in root.iterfind('node')}
 records=[]
 def clip(a,b):
  x,y=a;dx=b[0]-x;dy=b[1]-y;lo,hi=0.0,1.0
  for p,q in ((-dx,x-xmin),(dx,xmax-x),(-dy,y-ymin),(dy,ymax-y)):
   if p==0:
    if q<0:return None
    continue
   r=q/p
   if p<0:lo=max(lo,r)
   else:hi=min(hi,r)
   if lo>hi:return None
  return tuple((round(x+delta*dx,5),round(y+delta*dy,5)) for delta in (lo,hi))
 for way in root.iterfind('way'):
  tags={t.get('k'):t.get('v') for t in way.iterfind('tag')}
  typ=tags.get('highway')
  if tags.get('access') in ['private','no'] or tags.get('name','').strip().casefold()=='private road':continue
  if tags.get('natural')=='coastline': cls=3
  elif typ in primary: cls=0
  elif typ in public and tags.get('access') not in ['private','no'] and not tags.get('private'): cls=2 if typ in ['footway','path','cycleway','steps','track'] else 1
  else:continue
  ids=[e.get('ref') for e in way.iterfind('nd')]
  lines=[]
  last=[]
  for a,b in zip(ids,ids[1:]):
   pair=clip(nodes[a],nodes[b]) if a in nodes and b in nodes else None
   if pair and pair[0]!=pair[1]:
    if last and last[-1]==pair[0]:last.append(pair[1])
    else:
     if last:lines.append(last)
     last=list(pair)
   else:
    if last:lines.append(last)
    last=[]
  if last:lines.append(last)
  name=tags.get('name','').strip()[:120] if cls!=3 else ''
  for line in lines:
   records.append([cls,name,int(way.get('id')),[v for pair in line for v in pair]])
 assert len(records)>80 and sum(1 for x in records if x[1])>=5, (key,len(records),sum(1 for x in records if x[1]))
 versions={'version':args.as_of,'bounds':bbox,'area':title,'copyright':'© OpenStreetMap contributors','license':'ODbL 1.0','licenseUrl':'https://opendatacommons.org/licenses/odbl/1-0/','source':'https://api.openstreetmap.org/api/0.6/map?bbox='+','.join(map(str,bbox)),'inputSha256':hash_file(file),'changes':'Filtered to selected road and coastline classes, clipped and rounded; other features and contributor metadata omitted. Not a routing graph.','lines':records}
 save(key+'-streets.json',versions)
 print(key,len(records),'ways or clipped parts',len({a[1] for a in records if a[1]}),'named streets')
