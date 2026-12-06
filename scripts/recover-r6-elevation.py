"""Recover the pinned r6 Copernicus block dataset without changing source cells.

Usage: python scripts/recover-r6-elevation.py ARCHIVE --output DIR
Output must not exist. Default output is the current map's data/elevation-r6.
The archive is a restricted pilot; extraction does not authorize production release.
"""
import argparse
import hashlib
import json
from pathlib import Path, PurePosixPath
import tarfile
import tempfile

MANIFEST_SHA = "a826f51c54e18e6aa2c9dcf62d857b1ee86ff5fb739f1efe903990a69044995c"

def recover(archive, output):
    output = Path(output)
    if output.exists():
        raise ValueError("Refusing to replace existing elevation data")
    output.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory(dir=output.parent) as tmp:
        stage = Path(tmp) / "elevation"
        stage.mkdir()
        seen = set()
        with tarfile.open(archive, "r|gz") as tar:
            first = tar.next()
            if first is None or first.name != "manifest.json" or not first.isfile() or first.size > 1000000:
                raise ValueError("Expected pinned manifest first")
            raw = tar.extractfile(first).read()
            if hashlib.sha256(raw).hexdigest() != MANIFEST_SHA:
                raise ValueError("Unexpected archive manifest")
            manifest = json.loads(raw)
            specs = manifest["files"]
            # Iterate with next() to avoid replaying the first member.
            while (member := tar.next()) is not None:
                if member.isdir():
                    continue
                if not member.isfile() or member.name in seen or member.name not in specs:
                    raise ValueError("Unexpected archive member: " + member.name)
                spec = specs[member.name]
                if member.size != spec["bytes"]:
                    raise ValueError("Size mismatch: " + member.name)
                raw = tar.extractfile(member).read()
                if hashlib.sha256(raw).hexdigest() != spec["sha256"]:
                    raise ValueError("Checksum mismatch: " + member.name)
                seen.add(member.name)
                if member.name.startswith("elevation/"):
                    parts = PurePosixPath(member.name).parts
                    if len(parts) != 2 or parts[1] in (".", ".."):
                        raise ValueError("Invalid elevation filename")
                    (stage / parts[1]).write_bytes(raw)
            if seen != set(specs):
                raise ValueError("Missing archive payloads")
        dem = json.loads((stage / "manifest.json").read_text())
        if dem["encoding"] != "gzip-float32-le" or dem["vertical_crs"] != "EPSG:3855 (EGM2008)":
            raise ValueError("Unexpected raster format or vertical datum")
        expected = {"manifest.json"} | {b["file"] for b in dem["blocks"].values()}
        if {f.name for f in stage.iterdir()} != expected:
            raise ValueError("Unexpected elevation block inventory")
        for b in dem["blocks"].values():
            raw = (stage / b["file"]).read_bytes()
            if len(raw) != b["bytes"] or hashlib.sha256(raw).hexdigest() != b["sha256"]:
                raise ValueError("Raster block mismatch")
        if output.exists():
            raise ValueError("Output already exists")
        stage.rename(output)
    return len(seen), len(dem["blocks"])

if __name__ == "__main__":
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("archive", type=Path)
    p.add_argument("--output", type=Path, default=Path(__file__).resolve().parent.parent / "src/features/offline-map/data/elevation-r6")
    a = p.parse_args()
    print("Verified %d archive payloads; recovered %d exact raster blocks" % recover(a.archive, a.output))
