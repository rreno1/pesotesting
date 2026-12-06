"""Extract bounded, offline street references from the verified Geofabrik Philippines PBF.

Requires pyosmium. This is a display extract, not a routing or access dataset.
"""
import argparse
import gzip
import hashlib
import json
from pathlib import Path

import osmium

SOURCE = 'https://download.geofabrik.de/asia/philippines/philippines-261205.osm.pbf'
SHA = 'd92c14781dc6ed76326e9b7e895aac8051a9345ce38b89cb5a1681bb289d161d'
DATE = '2026-12-05T21:22:02Z'
BANDS = {
    'bontoc': ('Bontoc surroundings, Mountain Province', (120.945, 17.053, 121.020, 17.119)),
    'janiuay': ('Janiuay surroundings, Iloilo', (122.460, 10.908, 122.550, 10.995)),
    'talakag': ('Talakag surroundings, Bukidnon', (124.540, 8.185, 124.660, 8.285)),
}
MAJOR = {'motorway', 'trunk', 'primary', 'secondary', 'tertiary'}
LOCAL = {'unclassified', 'residential', 'living_street', 'service', 'pedestrian', 'road'}
TRAIL = {'path', 'footway', 'cycleway', 'track', 'steps'}

def segment(a, b, rect):
    x, y = a
    dx, dy = b[0]-x, b[1]-y
    w, s, e, n = rect
    lo, hi = 0.0, 1.0
    for p,q in ((-dx,x-w),(dx,e-x),(-dy,y-s),(dy,n-y)):
        if p == 0:
            if q < 0:
                return None
        elif p < 0:
            lo = max(lo,q/p)
        else:
            hi = min(hi,q/p)
        if lo > hi:
            return None
    pair = tuple((round(x+t*dx,6),round(y+t*dy,6)) for t in (lo,hi))
    return None if pair[0] == pair[1] else pair

def lines(nodes, rect):
    prior = []
    for a,b in zip(nodes,nodes[1:]):
        pair = segment(a,b,rect) if a is not None and b is not None else None
        if pair and prior and prior[-1] == pair[0]:
            prior.append(pair[1])
        else:
            if prior:
                yield prior
            prior = list(pair) if pair else []
    if prior:
        yield prior

def build(source, output):
    with source.open('rb') as f:
        if hashlib.file_digest(f, 'sha256').hexdigest() != SHA:
            raise ValueError('Unexpected input snapshot')
    rows = {key: [] for key in BANDS}
    omitted_missing_nodes = 0
    # flex_mem uses a sparse native index; no dependency on the online API.
    for way in osmium.FileProcessor(str(source), osmium.osm.NODE | osmium.osm.WAY).with_locations('flex_mem').with_filter(osmium.filter.EntityFilter(osmium.osm.WAY)):
        tags = way.tags
        highway = tags.get('highway', '')
        if tags.get('area') == 'yes' or tags.get('access') in ('private','no') or tags.get('private') in ('yes','true','1'):
            continue
        if (kind := (0 if highway.removesuffix('_link') in MAJOR else 1 if highway in LOCAL else 2 if highway in TRAIL else -1)) < 0:
            continue
        name = tags.get('name','').strip()[:120]
        if name.casefold() == 'private road':
            continue
        nodes = [(n.location.lon,n.location.lat) if n.location.valid() else None for n in way.nodes]
        pts = [p for p in nodes if p is not None]
        if len(pts) < 2:
            omitted_missing_nodes += 1
            continue
        west,east = min(x for x,y in pts),max(x for x,y in pts)
        south,north = min(y for x,y in pts),max(y for x,y in pts)
        for key,(_,rect) in BANDS.items():
            w,s,e,n = rect
            if west > e or east < w or south > n or north < s:
                continue
            for line in lines(nodes,rect):
                flat = [v for pair in line for v in pair]
                # Retain the original way identity and classification; never snap disconnected ways together.
                rows[key].append([kind,name,way.id,flat,highway,tags.get('access',''),tags.get('bridge',''),tags.get('tunnel','')])
    output.mkdir(parents=True,exist_ok=True)
    manifests = []
    for key,(label,bounds) in BANDS.items():
        records = sorted(rows[key],key=lambda a:(a[0],a[2],a[3]))
        assert len(records)>100 and sum(r[0]==2 for r in records)>12, (key,len(records))
        # Exact reversed duplicates with identical classification/display/grade metadata are not exported twice.
        identity = set()
        distinct = []
        for r in records:
            point_pairs = tuple(zip(r[3][::2],r[3][1::2]))
            ident = (r[0],r[1],min(point_pairs,point_pairs[::-1]),*r[4:])
            if ident in identity:
                continue
            identity.add(ident); distinct.append(r)
        obj = {'key':key,'label':label,'bounds':bounds,'crs':'EPSG:4326','source':SOURCE,
               'sourceSha256':SHA,'snapshot':DATE,'license':'ODbL 1.0',
               'licenseUrl':'https://opendatacommons.org/licenses/odbl/1-0/',
               'attribution':'© OpenStreetMap contributors',
               'notes':'Selected mapped lines, clipped and rounded; excludes explicitly private or no-access roads. Not a routing, property, closure, or access product.',
               'columns':['kind','name','osmWayId','lonLatPairs','highway','accessTag','bridgeTag','tunnelTag'],
               'lines':distinct}
        raw = json.dumps(obj,ensure_ascii=False,separators=(',',':'),allow_nan=False).encode()
        blob = gzip.compress(raw,compresslevel=9,mtime=0)
        assert len(blob)<500_000, ('Subdivision needed',key,len(blob))
        name = f'{key}.roads.gz'
        (output/name).write_bytes(blob)
        manifests.append({'key':key,'label':label,'bounds':bounds,'file':name,'size':len(blob),'rawSize':len(raw),'sha256':hashlib.sha256(blob).hexdigest(),'lines':len(distinct),'byKind':[sum(r[0]==k for r in distinct) for k in range(3)],'duplicateLinesRemoved':len(records)-len(distinct)})
    receipt = {'schema':1,'source':SOURCE,'sourceSha256':SHA,'snapshot':DATE,'missingNodeWaysInEntireSource':omitted_missing_nodes,'packs':manifests}
    (output/'manifest.json').write_text(json.dumps(receipt,ensure_ascii=False,indent=2)+'\n')
    print(json.dumps(manifests,ensure_ascii=False))

if __name__=='__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('source',type=Path)
    parser.add_argument('output',type=Path)
    args=parser.parse_args()
    build(args.source,args.output)
