"""Bundle reviewed full-resolution worldwide coastline or road LineString GeoJSON without simplification.

Input should be an RFC 7946 WGS84 extract of the full-resolution OSMCoastline lines
or a licensed surveyed shoreline, NOT land polygon boundaries or a simplified layer.
Provide source, retrieval date and independently checked SHA-256. Input geometry
must already have been spatially extracted using the declared source's resolution.
No arbitrary smoothing, polygon closures, coordinate rounding or invented geometry.
"""
import argparse
import hashlib
import json
import math
from pathlib import Path
from collections import defaultdict
from datetime import date

def package(raw, sha256, source, retrieved, license, layer='coastline'):
    if hashlib.sha256(raw).hexdigest()!=sha256.lower():
        raise ValueError("Source checksum mismatch")
    date.fromisoformat(retrieved)
    if not source.strip() or not license.strip():
        raise ValueError("Missing attribution or redistribution license")
    data=json.loads(raw)
    if data.get("type")!="FeatureCollection" or data.get("crs"):
        raise ValueError("Expected RFC 7946 WGS84 line features")
    tiles=defaultdict(list)
    index=0
    for feature in data["features"]:
        geom=feature.get("geometry") or {}
        properties=feature.get('properties') or {}
        highway=properties.get('highway')
        if layer=='roads' and (not isinstance(highway,str) or highway in ('construction','proposed','abandoned','disused','raceway','platform','elevator')): continue
        coordinates=geom.get("coordinates")
        lines=[coordinates] if geom.get("type")=="LineString" else coordinates if geom.get("type")=="MultiLineString" else None
        if not lines: raise ValueError("Expected coastline lines, not polygon rings")
        for line in lines:
            if len(line)<2: raise ValueError("Short coastline line")
            for p in line:
                if len(p)!=2 or any(type(v) not in (int,float) or not math.isfinite(v) for v in p):
                    raise ValueError("Invalid coordinate")
                if not -180<=p[0]<=180 or not -90<=p[1]<=90:
                    raise ValueError("Outside WGS84 coordinate range")
            if any(abs(a[0]-b[0])>180 for a,b in zip(line,line[1:])):
                raise ValueError('Split antimeridian crossings at ±180 before import; do not draw a world-spanning segment')
            # Overlap one vertex between chunks to preserve every original segment.
            for start in range(0,len(line)-1,127):
                chunk=line[start:start+128]
                west,east=min(p[0] for p in chunk),max(p[0] for p in chunk)
                south,north=min(p[1] for p in chunk),max(p[1] for p in chunk)
                path="".join(("M" if i==0 else "L")+str(lon)+" "+str(-lat) for i,(lon,lat) in enumerate(chunk))
                row={"id":str(index),"bounds":[west,-north,east,-south],"path":path}
                if layer=="roads":
                    row.update(kind=0 if highway in ("motorway","trunk","primary","secondary","tertiary","motorway_link","trunk_link","primary_link","secondary_link","tertiary_link") else 2 if highway in ("footway","path","cycleway","steps","track","bridleway") else 1, name=str(properties.get("name") or ""), sourceId=str(feature.get("id") or properties.get("osm_id") or ""), access=str(properties.get("access") or "unknown"), bridge=str(properties.get("bridge") or "unknown"), tunnel=str(properties.get("tunnel") or "unknown"), highway=highway)
                index+=1
                for x in range(min(179,math.floor(west)),min(179,math.floor(east))+1):
                    for y in range(min(89,math.floor(south)),min(89,math.floor(north))+1):
                        tiles[y,x].append(row)
    if not tiles: raise ValueError("No accepted geographic lines")
    return {f"{y}_{x}":dict(source=source,retrieved=retrieved,license=license,sourceSha256=sha256.lower(),paths=paths) for (y,x),paths in tiles.items()}

def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument("input",type=Path)
    p.add_argument("--sha256",required=True)
    p.add_argument("--source",required=True)
    p.add_argument("--retrieved",required=True)
    p.add_argument("--license",required=True)
    p.add_argument('--layer',choices=['coastline','roads'],default='coastline')
    p.add_argument('--output',type=Path)
    a=p.parse_args()
    tiles=package(a.input.read_bytes(),a.sha256,a.source,a.retrieved,a.license,a.layer)
    if a.output is None:a.output=Path(__file__).resolve().parent.parent/'src/features/offline-map/data'/a.layer
    a.output.mkdir(parents=True,exist_ok=True)
    if any(a.output.glob("*.json")):
        raise ValueError("Use an empty output directory to prevent mixing snapshots")
    for key,tile in tiles.items():
        (a.output/(key+".json")).write_text(json.dumps(tile,separators=(",",":"),allow_nan=False)+"\n",encoding="utf-8")
    print(a.layer+" tiles:",len(tiles))
if __name__=="__main__":main()
