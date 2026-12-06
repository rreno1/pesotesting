"""Compare an extracted Philippine OSM shoreline to independent USGS island polygons.
Run with Shapely and pyproj from the directory containing ph-coast.raw.geojson
and WGS84 query exports {corregidor,mactan,camiguin}-{0,1,2}.geojson.
Do not redistribute any source unless its license allows it.
"""
from pathlib import Path
import json, statistics
from shapely.geometry import box,shape,LineString
from shapely.ops import transform
from shapely import STRtree
from pyproj import Transformer
W={'corregidor':(120.558,14.372,120.633,14.418),'mactan':(123.914,10.240,124.035,10.345),'camiguin':(124.605,9.075,124.843,9.254)}
def lines(g):
 if g.is_empty: return
 if g.geom_type=='LineString':
  if g.length:yield g
 elif g.geom_type in ('MultiLineString','GeometryCollection'):
  for s in g.geoms:yield from lines(s)
def exterior(g):
 if g.geom_type=='Polygon':yield LineString(g.exterior.coords)
 elif g.geom_type in ('MultiPolygon','GeometryCollection'):
  for s in g.geoms:yield from exterior(s)
def distances(s,t):
 tree=STRtree(t); result=[]
 for ln in s:
  for d in range(0,int(ln.length),80):
   x=ln.interpolate(d);result.append(x.distance(t[int(tree.nearest(x))]))
 return dict(samples=len(result),median_m=round(statistics.median(result),1),p95_m=round(sorted(result)[int(.95*len(result))-1],1),max_m=round(max(result),1),above_100_m=sum(v>100 for v in result))
data=json.loads(Path('ph-coast.raw.geojson').read_text())
for key,b in W.items():
 rect=box(*b)
 osm=[(f['properties']['osm_id'],seg) for f in data['features'] for seg in lines(shape(f['geometry']).intersection(rect))]
 usgs=[]
 for layer in (0,1,2):
  for f in json.loads(Path(f'{key}-{layer}.geojson').read_text()).get('features',[]):
   for s in exterior(shape(f['geometry'])):usgs.extend(lines(s.intersection(rect)))
 tx=Transformer.from_crs('EPSG:4326','EPSG:32651',always_xy=True).transform
 route=[transform(tx,s) for i,s in osm];ref=[transform(tx,s) for s in usgs]
 print(key,len(osm),sum(len(s.coords) for i,s in osm),len(usgs),round(sum(s.length for s in route)),distances(ref,route),distances(route,ref),flush=True)
