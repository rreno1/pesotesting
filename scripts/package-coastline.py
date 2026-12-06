"""Bundle reviewed full-resolution Philippine coastline LineString GeoJSON without simplification.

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

def package(raw, sha256, source, retrieved, license):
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
        coordinates=geom.get("coordinates")
        lines=[coordinates] if geom.get("type")=="LineString" else coordinates if geom.get("type")=="MultiLineString" else None
        if not lines: raise ValueError("Expected coastline lines, not polygon rings")
        for line in lines:
            if len(line)<2: raise ValueError("Short coastline line")
            for p in line:
                if len(p)!=2 or any(type(v) not in (int,float) or not math.isfinite(v) for v in p):
                    raise ValueError("Invalid coordinate")
                if not 110<=p[0]<=140 or not -2<=p[1]<=26:
                    raise ValueError("Outside expected Philippine region; check CRS and axis order")
            # Overlap one vertex between chunks to preserve every original segment.
            for start in range(0,len(line)-1,127):
                chunk=line[start:start+128]
                west,east=min(p[0] for p in chunk),max(p[0] for p in chunk)
                south,north=min(p[1] for p in chunk),max(p[1] for p in chunk)
                path="".join(("M" if i==0 else "L")+str(lon)+" "+str(-lat) for i,(lon,lat) in enumerate(chunk))
                row={"id":str(index),"bounds":[west,-north,east,-south],"path":path}
                index+=1
                for x in range(math.floor(west),math.floor(east)+1):
                    for y in range(math.floor(south),math.floor(north)+1):
                        tiles[y,x].append(row)
    if not tiles: raise ValueError("No coastline lines")
    return {f"{y}_{x}":dict(source=source,retrieved=retrieved,license=license,sourceSha256=sha256.lower(),paths=paths) for (y,x),paths in tiles.items()}

def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument("input",type=Path)
    p.add_argument("--sha256",required=True)
    p.add_argument("--source",required=True)
    p.add_argument("--retrieved",required=True)
    p.add_argument("--license",required=True)
    p.add_argument("--output",type=Path,default=Path(__file__).resolve().parent.parent/"src/features/offline-map/data/coastline")
    a=p.parse_args()
    tiles=package(a.input.read_bytes(),a.sha256,a.source,a.retrieved,a.license)
    a.output.mkdir(parents=True,exist_ok=True)
    if any(a.output.glob("*.json")):
        raise ValueError("Use an empty output directory to prevent mixing snapshots")
    for key,tile in tiles.items():
        (a.output/(key+".json")).write_text(json.dumps(tile,separators=(",",":"),allow_nan=False)+"\n",encoding="utf-8")
    print("Coastline tiles:",len(tiles))
if __name__=="__main__":main()
