"""Prepare the ODbL Overture locality index from the pinned division GeoParquet."""
import argparse
import gzip
import hashlib
import json
import re
import math
import struct
import unicodedata
from pathlib import Path
import duckdb

p=argparse.ArgumentParser()
p.add_argument('source',type=Path)
p.add_argument('--output-dir',type=Path,default=Path('src/features/offline-map/data'))
args=p.parse_args()
source_sha = '79aaaa2d150336110d825675fa89c8c8531aa7a5f61db5c89ff6828c4a34c9a4'
with args.source.open('rb') as src:
    if hashlib.file_digest(src,'sha256').hexdigest() != source_sha:
        p.error('Unexpected Overture division release. Review a different source before using it.')
c=duckdb.connect()
# Read the actual source WKB point, never a bbox midpoint or polygon centroid.
q="""
WITH localities AS (
 SELECT id,names, country, geometry, hierarchies, class,
        coalesce(cartography.prominence,0) AS prominence, coalesce(population,0) AS pop,
        class='city' OR coalesce(population,0)>=15000 OR (country='PH' AND class='town') AS standard,
        row_number() OVER (PARTITION BY country ORDER BY
          CASE WHEN len(capital_of_divisions)>0 THEN 1 ELSE 0 END DESC,
          coalesce(cartography.prominence,0) DESC, coalesce(population,0) DESC,id) AS choice
 FROM read_parquet(?)
 WHERE subtype='locality' AND country IS NOT NULL AND names.primary IS NOT NULL
 AND perspectives IS NULL
)
SELECT id,names.primary,names.common['en'],country,geometry,prominence,pop,hierarchies
FROM localities
WHERE standard OR choice<=2
ORDER BY prominence DESC,pop DESC,id
"""
seen=set()
places=[]
skipped_geometry=0
raw=c.execute(q,[str(args.source)]).fetchall()
for ident,native,en,country,geometry,prom,pop,hierarchies in raw:
    if not geometry or len(geometry)!=21 or geometry[0] not in (0,1):
        skipped_geometry+=1
        continue
    typ,lon,lat=struct.unpack(('<' if geometry[0] else '>')+'Idd',geometry[1:])
    if typ!=1 or not math.isfinite(lon) or not math.isfinite(lat):
        skipped_geometry+=1
        continue
    native=unicodedata.normalize('NFC',native.strip())
    name=unicodedata.normalize('NFC',(en or native).strip())
    if not re.fullmatch('[A-Z]{2}',country) or not name or not (-180<=lon<=180 and -90<=lat<=90):
        continue
    key=(name.casefold(),country,round(lon,6),round(lat,6))
    if key in seen:
        continue
    seen.add(key)
    rank=0 if prom>=90 else 1 if prom>=76 else 2 if prom>=55 else 3
    # Use hierarchy as search disambiguation, not as an address or boundary claim.
    parents=set()
    if country=='PH':
        for chain in (hierarchies or []):
            for parent in reversed(chain):
                if parent['subtype'] in ('county','region') and parent['name']:
                    parents.add(parent['name'])
                    break
    label=next(iter(parents)) if len(parents)==1 else ''
    places.append([name,country,round(lon,6),round(lat,6),rank,pop,native if native!=name else '',label])
assert len(places)>31000, len(places)
checks={'Tokyo':('JP',139.76,35.68),'London':('GB',-.128,51.51),'Nairobi':('KE',36.82,-1.29),
        'Cebu City':('PH',123.90,10.29),'Davao City':('PH',125.61,7.06),
        'Manila':('PH',120.98,14.59),'Tacloban':('PH',125.01,11.24),'Hilongos':('PH',124.75,10.37)}
for n,(c,x,y) in checks.items():
    assert any(v[0]==n and v[1]==c and abs(v[2]-x)<.025 and abs(v[3]-y)<.025 for v in places),n
for old in args.output_dir.glob('overture-*.pack'):
    old.unlink()
# First level gives four independently decodable shards. Second level limits individual file transfer size.
for i in range(4):
    subset=places[i::4]
    out=gzip.compress(json.dumps({'places':subset},ensure_ascii=False,separators=(',',':')).encode(),mtime=0)
    for j,start in enumerate(range(0,len(out),120000)):
        (args.output_dir/f'overture-{i}-{j:02}.pack').write_bytes(out[start:start+120000])
print('source SHA256',source_sha)
print('discarded non-point or invalid geometry',skipped_geometry)
print('localities',len(places),'countries/territories',len({row[1] for row in places}),'Philippines',sum(row[1]=='PH' for row in places))
