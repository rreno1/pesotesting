# Offline map sources

The map has no online tile, live geocoding, traffic, or GPS service. During normal first-time offline provisioning the application's own service worker caches every packaged file. The overview initially fits the Philippines with a green selection reticle. The world remains accessible by zooming out. A world city can be zoomed and searched, but street data is never enabled outside the Philippines.

## Global land and Philippine coast
OpenStreetMap coastline land polygons processed by OSMCoastline (osmdata.openstreetmap.de), downloaded 2026-12-06 UTC. The release uses the provider's simplified land polygons in EPSG:3857, then two further simplification tolerances for world and city-oriented display. Results are reprojected to longitude/latitude and quantized; they are **not survey-grade at street scale**, not legal territory or maritime boundaries. Original retrieval date, SHA-256, modifications and license are in each packaged layer. © OpenStreetMap contributors; ODbL 1.0. OpenStreetMap map data is downloadable from the small credit control, as the same derived data the app uses.

## City anchors
GeoNames cities15000 snapshot downloaded 2026-12-06 UTC, CC BY 4.0, retains city names, country code, rounded coordinates, and population/rank for labeling. This is a gazetteer of settlement anchors, not a source of building locations or land boundaries. No barangay label guesses. Extract filtered and sorted, and available as bundled local archive files.

## Philippine street previews
OpenStreetMap map API, December 6 UTC snapshots. Street browsing covers bounded extracts in central Manila, Cebu City, Davao City, Hilongos and Tacloban. Each packaged JSON includes exact input bounds, SHA-256, source URL, omissions, attribution and ODbL 1.0 license. They contain selected streets and coastline linework, not municipal boundaries. Do not infer access, safe routes or closures. No turn-by-turn directions. DPWH publications independently name Ormoc–Baybay–Southern Leyte boundary road, Avenida Veteranos, and Justice Romualdez Street; that corroborates these names, not the whole geometry.

## Reproduction
Run scripts/package-verified-world.py with osm-land3857.zip (provider simplified land archive) and cities15000.zip (GeoNames) in the input directory, then scripts/package-philippines-preview.py with the specified OpenStreetMap XML bounding-box snapshots. Use the recorded retrieval date and input SHA-256 when reproducing published layers. Global medium data is chunked gzip with lossless storage; it is decompressed locally after retrieval from Cache Storage. No external network calls are needed for maps after first-time provisioning.

## Location accuracy and data gaps
The target card shows WGS84 coordinates and only the address components actually supported by the packaged records. No nearest-city inference for arbitrary points. Street selections use proximity to mapped line segments and road search uses an interpolated point on the road. Full addresses, administrative containment, maritime boundaries and elevation are not yet bundled. Do not interpret missing elevation as zero. Planned sources: NAMRIA administrative and maritime datasets subject to license, PSA PSGC for official names and codes, OSM address features, and Copernicus GLO-30 DEM for surface heights relative to EGM2008. These planned sources are not current runtime data.
