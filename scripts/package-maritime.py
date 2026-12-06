"""Import reviewed, licensed official WGS84 maritime linework without buffering or inventing geometry.
Run with a downloaded GeoJSON FeatureCollection, its independently verified SHA-256,
and a source, review date and redistribution license. No network access at runtime.
Use only the relevant legal limit line(s); do not convert arbitrary polygon rings to boundaries.
"""
import argparse
import hashlib
import json
import math
import re
from pathlib import Path
from urllib.parse import urlparse

KINDS=("archipelagic-baseline","territorial-sea","contiguous-zone","eez-limit","continental-shelf","claim","agreed-eez")
def import_layer(raw, *, expected_sha, id, name, kind, source, license, reviewed):
    if hashlib.sha256(raw).hexdigest()!=expected_sha.lower():
        raise ValueError("Source SHA-256 mismatch")
    if not re.fullmatch(r"[a-z0-9-]+",id) or kind not in KINDS:
        raise ValueError("Invalid id or boundary type")
    if not name.strip() or not license.strip() or urlparse(source).scheme!="https" or not urlparse(source).netloc:
        raise ValueError("Missing provenance")
    from datetime import date
    date.fromisoformat(reviewed)
    data=json.loads(raw)
    if data.get("type")!="FeatureCollection" or data.get("crs"):
        raise ValueError("Expected RFC 7946 WGS84 longitude/latitude GeoJSON")
    lines=[]
    for feature in data["features"]:
        geom=feature.get("geometry") or {}
        coords=geom.get("coordinates")
        group=[coords] if geom.get("type")=="LineString" else coords if geom.get("type")=="MultiLineString" else None
        if not group: raise ValueError("Only reviewed line features are accepted")
        for line in group:
            if not isinstance(line,list) or len(line)<2: raise ValueError("Short or empty line")
            for p in line:
                if not isinstance(p,list) or len(p)!=2 or any(type(v) not in (int,float) or not math.isfinite(v) for v in p):
                    raise ValueError("Invalid 2D coordinate")
                if not (110<=p[0]<=140 and -2<=p[1]<=26):
                    raise ValueError("Outside expected Philippine maritime region; check axis order")
            if len({tuple(p) for p in line})<2: raise ValueError("Degenerate line")
            lines.append(line)
    if not lines: raise ValueError("No maritime linework")
    return dict(id=id,name=name,kind=kind,source=source,license=license,reviewed=reviewed,sourceSha256=expected_sha.lower(),datum="WGS84",lines=lines)

def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument("input",type=Path)
    p.add_argument("--sha256",required=True)
    p.add_argument("--id",required=True)
    p.add_argument("--name",required=True)
    p.add_argument("--kind",choices=KINDS,required=True)
    p.add_argument("--source",required=True)
    p.add_argument("--license",required=True)
    p.add_argument("--reviewed",required=True)
    a=p.parse_args()
    layer=import_layer(a.input.read_bytes(),expected_sha=a.sha256,id=a.id,name=a.name,kind=a.kind,source=a.source,license=a.license,reviewed=a.reviewed)
    folder=Path(__file__).resolve().parent.parent/"src/features/offline-map/data/maritime"
    folder.mkdir(parents=True,exist_ok=True)
    (folder/(a.id+".json")).write_text(json.dumps(layer,separators=(",",":"),allow_nan=False)+"\n",encoding="utf-8")
if __name__=="__main__":main()
