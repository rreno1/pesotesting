"""Package explicitly licensed WGS84 administrative GeoJSON and Copernicus DEM GeoTIFFs.
Usage: python scripts/package-map-location.py admin boundaries.geojson
       python scripts/package-map-location.py dem Copernicus_DEM.tif
DEM mode needs rasterio and numpy. No network requests; input provenance must be verified before release.
"""
import argparse
import json
import math
from pathlib import Path
from collections import defaultdict
p=argparse.ArgumentParser()
p.add_argument("mode",choices=["admin","dem"])
p.add_argument("input",type=Path)
p.add_argument("--source",required=True,help="Verified dataset title/version and license")
a=p.parse_args()
out=Path(__file__).resolve().parent.parent/"src/features/offline-map/data/location"
out.mkdir(parents=True,exist_ok=True)
def write(name,obj):
    (out/(name+".json")).write_text(json.dumps(obj,ensure_ascii=False,separators=(",",":"),allow_nan=False),encoding="utf-8")
if a.mode=="admin":
    data=json.loads(a.input.read_text(encoding="utf-8"))
    if data.get("type")!="FeatureCollection": raise ValueError("Expected WGS84 GeoJSON FeatureCollection")
    tiles=defaultdict(list)
    for feature in data["features"]:
        g=feature.get("geometry") or {}
        address=feature.get("properties",{}).get("address")
        if not isinstance(address,str) or not address.strip(): raise ValueError("Every feature requires a verified full administrative hierarchy in properties.address")
        polygons=[g["coordinates"]] if g.get("type")=="Polygon" else g.get("coordinates") if g.get("type")=="MultiPolygon" else None
        if not polygons: raise ValueError("Expected nonempty polygons")
        for polygon in polygons:
            points=[pt for ring in polygon for pt in ring]
            if not points or any(not(-180<=x<=180 and -90<=y<=90) for x,y in points): raise ValueError("Expected two-dimensional WGS84 coordinates")
            west,east=min(x for x,y in points),max(x for x,y in points)
            south,north=min(y for x,y in points),max(y for x,y in points)
            if east-west>180: raise ValueError("Split antimeridian-crossing geometries before packaging")
            for lat in range(math.floor(south),math.floor(north)+1):
                for lon in range(math.floor(west),math.floor(east)+1):
                    tiles[lat,lon].append({"address":address,"polygons":[polygon]})
    for (lat,lon),areas in tiles.items(): write(f"admin_{lat}_{lon}",{"source":a.source,"areas":areas})
else:
    import numpy as np
    import rasterio
    from rasterio.warp import reproject,transform_bounds,Resampling
    from rasterio.transform import from_origin
    n=3600
    step=1/n
    with rasterio.open(a.input) as src:
        west,south,east,north=transform_bounds(src.crs,"EPSG:4326",*src.bounds)
        for lat in range(math.floor(south),math.ceil(north)):
            for lon in range(math.floor(west),math.ceil(east)):
                values=np.full((n,n),np.nan,dtype=np.float32)
                reproject(rasterio.band(src,1),values,src_nodata=src.nodata,dst_transform=from_origin(lon,lat+1,step,step),dst_crs="EPSG:4326",dst_nodata=np.nan,resampling=Resampling.nearest)
                if not np.isfinite(values).any(): continue
                flat=[round(float(v),1) if np.isfinite(v) else None for v in values.ravel()]
                write(f"dem_{lat}_{lon}",{"source":a.source,"datum":"EGM2008","west":lon,"north":lat+1,"step":step,"width":n,"height":n,"values":flat})
