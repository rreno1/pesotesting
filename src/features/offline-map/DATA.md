# Offline map sources

The map has no online tile, live geocoding, traffic, or GPS service. During normal first-time offline provisioning the application's own service worker caches every packaged file. The overview initially fits the Philippines with a green selection reticle. The world remains accessible by zooming out. World cities can be searched. Bundled street data is limited to Philippine extracts; close zoom outside them does not imply available street data.

## Global land and Philippine coast
OpenStreetMap coastline land polygons processed by OSMCoastline (osmdata.openstreetmap.de), downloaded 2026-12-06 UTC. The release uses the provider's simplified land polygons in EPSG:3857, then two further simplification tolerances for world and city-oriented display. Results are reprojected to longitude/latitude and quantized; they are **not survey-grade at street scale**, not legal territory or maritime boundaries. Original retrieval date, SHA-256, modifications and license are in each packaged layer. © OpenStreetMap contributors; ODbL 1.0. OpenStreetMap map data is downloadable from the small credit control, as the same derived data the app uses.

## City anchors
[Overture Maps Foundation Divisions](https://docs.overturemaps.org/guides/divisions/) release `2026-11-18.0`, [release source and download instructions](https://docs.overturemaps.org/getting-data/), SHA-256 `79aaaa2d150336110d825675fa89c8c8531aa7a5f61db5c89ff6828c4a34c9a4`. ODbL 1.0; © OpenStreetMap contributors, Overture Maps Foundation; also see [upstream credits](https://docs.overturemaps.org/attribution/#divisions) for geoBoundaries, Esri Community Maps and Land Information New Zealand. Download the same derived locality records by selecting a locality and clicking **Source data**.

This build packages 36,874 locality reference points (1,730 with source code PH, formerly 519), totaling 991,772 compressed bytes. Positions come from each feature's original WGS84 point, rounded to six decimals, not its bounding-box center. In addition to cities, larger populated places, and Philippine towns, the extraction has up to two published locality records for each sparsely represented source region. Explicit perspective-tagged rows are excluded; custom upstream territory codes are retained in the export without assigning sovereignty in the interface. Missing names or addresses are not fabricated. Coverage is uneven: compared with the former index the ISO-code slots for Western Sahara, Palestine, and Vatican City are not retained; some Palestinian localities such as Gaza and Nablus appear under source-specific codes. No complete coverage, legal jurisdiction, address, or city-center accuracy is implied.

Both Bontoc municipalities were matched to the [PSA Mountain Province registry](https://psa.gov.ph/classification/psgc/citimuni/1404400000) and [Southern Leyte registry](https://psa.gov.ph/classification/psgc/citimuni/0806400000) for identity, not coordinate accuracy. Search gives Philippine province/region context where Overture provides a single unambiguous hierarchy. Local-script names and accent-insensitive matching assist search without changing displayed spellings.

## Philippine street previews
OpenStreetMap map API, December 6 UTC snapshots. Street browsing covers eight bounded extracts: central Manila, Cebu City, Davao City, Hilongos, Tacloban, and the town centers of Bontoc (Mountain Province), Janiuay (Iloilo), and Talakag (Bukidnon). Each packaged JSON includes exact input bounds, SHA-256, source URL, omissions, attribution and ODbL 1.0 license. They contain selected streets and coastline linework, not municipal boundaries. Do not infer access, safe routes or closures. No turn-by-turn directions. DPWH publications independently name Ormoc–Baybay–Southern Leyte boundary road, Avenida Veteranos, and Justice Romualdez Street; that corroborates these names, not the whole geometry.

## Reproduction
Run scripts/package-verified-world.py with osm-land3857.zip (provider simplified land archive), scripts/package-overture-localities.py against the pinned Divisions GeoParquet using DuckDB 1.4.3, and scripts/package-philippines-preview.py with the specified OpenStreetMap XML bounding-box snapshots. Use the recorded retrieval date and input SHA-256 when reproducing published layers. Global medium data is chunked gzip with lossless storage; it is decompressed locally after retrieval from Cache Storage. No external network calls are needed for maps after first-time provisioning.

## Location accuracy and data gaps
The target card shows WGS84 coordinates and only the address components actually supported by the packaged records. No nearest-city inference for arbitrary points. Street selections use proximity to mapped line segments and road search uses an interpolated point on the road. Full street addresses and nationwide administrative containment are not bundled. The partial maritime and administratively reviewed label exceptions are described below; the optional recovered elevation payload is not committed. Do not interpret missing elevation as zero. Planned sources: NAMRIA administrative and maritime datasets subject to license, PSA PSGC for official names and codes, OSM address features, and Copernicus GLO-30 DEM for surface heights relative to EGM2008. These planned sources are not current runtime data.

### Optional detail layer contract
`scripts/package-map-location.py` prepares licensed, locally supplied WGS84 administrative polygons (one finest-level administrative area per feature, with independently verified address hierarchy) and Copernicus GLO-30 EGM2008 GeoTIFFs into one-degree indexed release assets. The client loads only the selected tile from its existing offline shell and rejects ambiguous overlapping administrative addresses. Elevation uses the containing raster cell, reports surface height, and leaves missing cells unknown. This is preparation infrastructure only: no source tiles have yet been supplied. Nationwide raster storage and service-worker capacity must be measured before publishing; the JSON encoding is suitable for limited validation, not an optimized national release. Sources: https://www.namria.gov.ph/ ; https://psa.gov.ph/classification/psgc ; https://documentation.dataspace.copernicus.eu/APIs/SentinelHub/Data/DEM.html ; https://download.geofabrik.de/asia/philippines/ .

## Maritime reference layer (partial)
The Philippines–Indonesia EEZ delimitation is bundled from Article I of UN treaty registration 55946 (signed 23 May 2014, effective 1 August 2019). Eight original WGS84 points were cross-checked against the Philippine Senate's certified treaty text and the UN Treaty Series reproduction. Segments are densified on the WGS84 ellipsoid by Vincenty's inverse/direct method at intervals of at most 5 km, rounded to eight decimal places for rendering. This is an agreed EEZ segment, not a complete national maritime boundary, territorial sea, continental shelf or safe sailing route. https://treaties.un.org/Pages/showDetails.aspx?clang=_en&objid=0800000280562a05 ; https://ldr.senate.gov.ph/sites/default/files/2023-01/3009826848%21.pdf . Remaining archipelagic baselines and zones require official NAMRIA geometries; the public RA 9522 HTML table contains apparent coordinate transcription errors and is not suitable for copying wholesale. The NAMRIA Hydrography Branch FeatureServer advertises the official baseline layer, but its geometry response could not be retrieved in this session. Never construct a substitute national boundary with guessed offsets. See https://static.un.org/depts/los/LEGISLATIONANDTREATIES/STATEFILES/PHL.htm for deposits and agreements, including the 2026 Bajo de Masinloc chart. The map is a reference only and not an official nautical chart or live emergency routing tool.

Taps now preserve the exact map coordinate without snapping to nearby city labels or roads. Search results still identify named reference points, not a user's GPS position. Coordinate display precision does not establish positional accuracy.

## Maritime layer admission and coordinate search
The offline renderer now supports distinct legal line styles and only consumes reviewed bundled WGS84 linework. `scripts/package-maritime.py` requires a SHA-256, source URL, review date and redistribution license, rejects non-line geometry, malformed/axis-swapped coordinates and out-of-region values; this is a structural gate, not proof of legal accuracy. Baselines: https://services1.arcgis.com/a6ZiHo6on1rCIXAc/arcgis/rest/services/ph_arch_baselines/FeatureServer/0 ; EEZ: https://services1.arcgis.com/a6ZiHo6on1rCIXAc/arcgis/rest/services/EEZ/FeatureServer ; legal record: https://www.un.org/depts/los/LEGISLATIONANDTREATIES/STATEFILES/PHL.htm . No new official geometry was obtained. Do not calculate blanket 12/24/200 nautical mile limits from incomplete baselines; adjacent states and applicable agreements must be accounted for. Search accepts explicit decimal latitude, longitude in WGS84; these are reference coordinates, not a GPS reading.

## Performance and shoreline resolution
Pointer and wheel updates are coalesced to animation frames, with the final pending view flushed on gesture transitions. City and polygon culling uses cached spatial indexes; static paths are memoized. The legacy land packages are generalized at 18 km and 1.8 km preparation tolerances from an already simplified input. They remain overview-only; at street scale the renderer suppresses the generalized geometry and draws only the local OSM coastline ways where present (clipped and rounded to five decimal places). Missing detailed coverage is explicitly indicated, not inferred from the blank background. No full-resolution national shoreline has been acquired. OSMCoastline full-resolution WGS84 source: https://osmdata.openstreetmap.de/data/coastlines.html ; NAMRIA hydrographic surveys and official charts: https://www.namria.gov.ph/products.aspx . Even full source resolution is not a guarantee of 100% positional accuracy, especially for changing or tidal shorelines.

A full-resolution coastline import is now supported by `scripts/package-coastline.py`. The importer retains all source segments and numeric vertices, validates WGS84 regional extent and SHA-256, chunks lines without smoothing and indexes them by one-degree tile. At close zoom the app loads only intersecting bundled tiles and uses a single source snapshot; absent tiles fall back to local extracts. No empty tile is treated as proof of inland coverage. No national full-resolution tiles were available in this session. Importing a source does not establish survey accuracy or certification; check publication date, resolution, tidal datum and redistribution rights independently.

## Global detailed road and coastline scope
The detailed line importer and viewer now accept worldwide WGS84 geometry, including both hemispheres and polar latitudes. Antimeridian-crossing input must be explicitly split at the dateline; the importer rejects an unsplit crossing rather than draw a spurious line across the world. The shared tile loader displays available tiles as partial coverage, not evidence of a complete area. `scripts/package-coastline.py --layer roads` accepts reviewed road LineString or MultiLineString GeoJSON with OSM highway tags and preserves source vertices, names, source IDs, access, bridge, tunnel and classification attributes when supplied. No roads are inferred from disconnected lines or classified as safe routes. DPWH RBIA national-road reference: https://services1.arcgis.com/IwZZTMxZCmAmFYvF/ArcGIS/rest/services/Road_Classification/FeatureServer/1 ; regional OSM extracts: https://download.geofabrik.de/ ; full global shoreline source: https://osmdata.openstreetmap.de/data/coastlines.html . Global street-level zoom is allowed; if geometry is missing, explicit coverage warnings remain. Full-resolution global data and nationwide Philippine roads are still not bundled; build storage and offline provisioning limits need testing before large releases. This is not a navigation graph.

Imported roads retain local pilot extracts as a fallback; duplicate OSM way IDs entirely contained in a pilot are omitted from the imported display, while larger imported ways may overlap at pilot edges. Imported and legacy coastlines can overlap; source coverage has not been independently reconciled. No claim of complete worldwide coverage is made. Source revisions must be reviewed before mixing releases.

## Location lookup safeguards
Points exactly on an administrative boundary, in overlapping distinct administrative areas, or outside known polygons return no administrative address. Missing, malformed, unattributed or wrong-datum DEM tiles return unknown, never fabricated zero; legitimate zero and negative surface heights are retained. Failed local asset reads may be retried. Run `npm run test:map-location` for synthetic edge cases; this does not verify real-world boundary geometry or elevation. No new source data was obtained in this revision.

## Recovered r6 pilot (restricted, not deployed)
The archived `v0.4.0-geo-pilot-20261206-r6` manifest SHA-256 is `a826f51c54e18e6aa2c9dcf62d857b1ee86ff5fb739f1efe903990a69044995c`. All 301 payload files passed checksum/size checks; both reconstructed SQLite databases matched their layer hashes and passed SQLite quick_check. The administrative data is indicative (42,010 barangays, 16 review-required); its pinned PSA registry mirror was not directly authenticated. Atabay and Marangog polygon label anchors are not survey control points. The separate regional feature database is ODbL; no regional maritime record is promoted to a legal boundary.

`python scripts/recover-r6-elevation.py ARCHIVE` stages and verifies the original Copernicus GLO-30 N10 E124 block dataset into `data/elevation-r6` before a build. All 225 blocks decoded to 12,960,000 finite float32 cells in the recovered archive. No reprojecting or resampling is applied. The optional reader uses exact source-grid offsets, checks SHA-256 before decompression, and bounds memory to eight decoded blocks. It does not substitute legacy DEM values inside recovered coverage if an exact block is missing or invalid. Elevation represents EGM2008 digital surface height, not surveyed terrain, bathymetry, or GPS height. Full Copernicus notices and source URL remain in the manifest. The binary assets are not committed in this code-only revision; no production readiness or full geographic coverage is implied. Nationwide administrative/road/coast integration is still pending.

## Hilongos administrative anchor pilot
All 51 barangay names and 10-digit codes were checked against the PSA municipality registry on 2026-12-07 (https://psa.gov.ph/classification/psgc/barangays/0803719000). The pinned admin SQLite database was reconstructed from 73 individually verified archive chunks and matched its layer SHA-256. Each Hilongos polygon passed Shapely validity checks; its source anchor, transformed to EPSG:32651, fell in exactly its own polygon when queried against the entire archived administrative R-tree. The eight-decimal published coordinates passed the same unique containment test. These are indicative polygon label anchors, not official coordinates or legal boundaries. Search now includes all 51 records with municipality/province context and supports PSGC codes; medium-scale labels are culled and decluttered. No arbitrary point is assigned a barangay using these anchors. Nationwide polygon lookup and independently surveyed accuracy remain pending. Geometry attribution: NAMRIA and PSA via UN OCHA HDX COD-AB (2023-11-06), adapted by James Faeldon v1.0.1, CC BY 3.0 IGO; names/codes verified against PSA (CC BY 4.0).

## Audited expansion across Luzon, Visayas, and Mindanao
December 6 UTC OSM map API snapshots, clipped and rounded to five decimals, add 494 line parts in approximately 20.1 km² of town-center windows. These include mapped local roads, paths and tracks. The count is not 494 named roads and does not measure coverage of whole municipalities. Source URLs, input SHA-256, WGS84 bounds and ODbL 1.0 notices ship in the extracts. PSA separately confirms the municipal identities of [Bontoc, Mountain Province](https://psa.gov.ph/classification/psgc/barangays/1404404000), [Janiuay, Iloilo](https://psa.gov.ph/classification/psgc/barangays/0603023000) and [Talakag, Bukidnon](https://psa.gov.ph/classification/psgc/barangays/1001320000). PSGC does not certify road geometry.

Reproduce with: python scripts/package-philippines-preview.py INPUT_DIRECTORY 2026-12-06 --only bontoc janiuay talakag

| Window | Major / local / path-class parts | DPWH sample points | Median / 95th-percentile / maximum nearest-major-road offset |
| --- | ---: | ---: | ---: |
| Bontoc, Luzon | 29 / 43 / 86 | 186 | 2.1 / 7.8 / 59.1 m |
| Janiuay, Visayas | 30 / 129 / 25 | 140 | 2.1 / 6.3 / 7.0 m |
| Talakag, Mindanao | 13 / 84 / 55 | 84 | 1.8 / 4.8 / 57.7 m |

Cross-check (scripts/audit-philippines-preview.py; Shapely and pyproj are audit-only): clip the [DPWH national road layer](https://services1.arcgis.com/IwZZTMxZCmAmFYvF/ArcGIS/rest/services/Road_Classification/FeatureServer/1) to each window, project both sets to WGS84 / UTM zone 51N, sample each reference section about every 40 m, and measure to the nearest displayed OSM major-road segment. This is agreement with an independent reference, not surveyed error, one-to-one road matching, or auditing of local roads or paths. DPWH linework is not redistributed. Bontoc motorpool/barracks and Talakag outliers remain unresolved; no connector was inferred. Further rural coverage requires regional imports and independent tests. Worldwide major-road data, national street coverage, full administrative layers and expanded maritime lines are still pending.

## Expanded regional road references

Three bounded windows augment, but do not replace, the previously reviewed town-center previews for Bontoc (Mountain Province), Janiuay (Iloilo), and Talakag (Bukidnon). At street zoom the app draws only paths intersecting the viewport and clips the regional layer out of an active town-center preview. Like the core map they are automatically cached at first provisioning. This adds about 135 KiB across three compressed assets (476 KiB decoded in aggregate); the browser validates each pack against a pinned SHA-256 and decoded size before indexing local geometry. It keeps at most three decoded windows. At a street-scale selection within a regional preview, **Source data** provides its ODbL-derived road records and any active town-center layer. Windows are not administrative borders; there are still eight areas with street detail, three with larger regional extents. Neither buildings, turns, access, closures, nor all minor ways are verified.

Regenerate with `scripts/package-ph-regional-roads.py` against the [Geofabrik Philippines extract](https://download.geofabrik.de/asia/philippines/) pinned to 2026-12-05 21:22 UTC and SHA-256 `d92c14781dc6ed76326e9b7e895aac8051a9345ce38b89cb5a1681bb289d161d`. © OpenStreetMap contributors, ODbL 1.0. Geometry is WGS84, clipped to the bounds and rounded to six decimal places, not interpreted as a routing graph. Explicit private/no-access ways are omitted; absence of those tags does not establish access. Road classes, original way IDs and selected grade/access tags remain in the data for inspection.

The three windows total about 299 km² of map bounds (not an area of independently verified road coverage), containing 1,304 mapped line parts: 162 main roads, 809 other road parts, and 333 track/footway/path/cycleway/steps parts. For independent checking against the [DPWH National Road Network](https://services1.arcgis.com/IwZZTMxZCmAmFYvF/ArcGIS/rest/services/Road_Classification/FeatureServer/1), 1,572 points sampled about every 40 m across 62.6 km of national roads were compared to the nearest mapped major OSM line. Bontoc/Janiuay/Talakag medians were 1.9/2.0/1.8 m and respective 95th percentiles 13.4/5.6/7.2 m. Maximum differences were 59.0/7.0/58.8 m. This checks nearest-line agreement, not same-road identity, access, routing, or the accuracy of individual local roads and footpaths. Unresolved differences were retained as limitations, never filled with invented connectors. Regenerate the check with `scripts/audit-ph-regional-roads.py` and a dated WGS84 DPWH GeoJSON export for each window.

### Janiuay pedestrian routing preview

This first graph is a bounded, OSM-based **walking** profile, not vehicle or
marine navigation. Read `data/janiuay-walk-manifest.json` for the exact OSM extract date,
SHA, WGS84 bounds and asset digests. `scripts/package-ph-pedestrian-graph.py`
produces a deterministic gzip; `Walking data (ODbL)` exports the graph and
source receipt from the app. Only matching OSM node IDs connect road edges.
The recipe omits private/no/conditional/permissive or uncertain modes of access,
unhandled explicit foot turn restrictions, fords, non-pedestrian trunk roads,
and certain barriers; existing general vehicle one-way flags are not a walking
restriction on ordinary shared streets. It does not infer links to remote
places, from viewpoint proximity, between layers at an overpass, or across
regional pack boundaries. Routes are shortest permitted distances in the
provided graph, not guaranteed fastest, safest, accessible, or walkable
in today's conditions. No GPS, traffic, route alternatives, verified crossings
or spoken turn-by-turn guidance. The source is not an access or road-safety
survey. Don't use for marine navigation or as emergency dispatch guidance.

Release checks for this preview: 502 vertices and 976 directed edges across 99
source ways in a roughly 4.6 km² window; the graph is fragmented and the window
is not a coverage claim. All graph edges matched consecutive source OSM node
IDs and coordinates; test routes at 328.8 m, 363.0 m and 910.5 m matched an
independent shortest-path calculation on that same graph. Philippine public
records confirm Lutero Street and central public facilities; see the
[municipality's public market order](https://janiuay.gov.ph/wp-content/uploads/2020/11/eo30-2020-min.pdf)
and [LANDBANK directory](https://www.landbank.com/storage/uploads/files/library/lbp-freedom-of-information-manual-2026/lbp-freedom-of-information-manual-2026-2026-01-22-8b002219.pdf#page=69).
The existing DPWH comparisons are only for national roads, **not** a positional
or walking-access validation of these local route segments. All directions on
this preview remain advisory community map data, with no verified path
continuity beyond the included graph.

### Detailed physical shoreline pilots

At street scale, two new bounded packages carry **1,870 shoreline vertices
across 47 line parts** (15,173 compressed bytes total), preserving OSM source
way IDs and every internal vertex. Only intersections with each window edge
introduce clipped endpoints. The full raw vertices are available offline with
**Shoreline data**. Loader checks SHA-256, exact decompressed lengths, extent and
feature counts, and renders only intersecting features. Legacy detail remains
outside the active pilot. This does not alter any maritime limit.

Source: [Geofabrik's 2026-12-05 Philippine OpenStreetMap extract](https://download.geofabrik.de/asia/philippines/philippines-261205.osm.pbf),
pinned in coast-pilots/manifest.json; WGS84; ODbL 1.0. Run
`python scripts/package-ph-coast-pilots.py PHILIPPINES_PBF src/features/offline-map/data/coast-pilots`
with PyOsmium and Shapely. The exact source is tagged physical `natural=coastline`,
not an official high-water or territorial limit.

Independent comparison: [USGS/Esri Global Islands](https://www.usgs.gov/publications/global-islands)
(30 m, 2014 Landsat composites), clipped to the same windows, without
redistributing the reference files. Sample points at 80 m along each clipped
line in UTM 51N and measure to the nearest line from the other dataset. These
are inter-source differences, not surveyed errors. Date, tide, ports and
classification can cause mismatches and are not resolved by nearest-line tests.

| Window | USGS → OSM samples / median / p95 | OSM → USGS samples / median / p95 |
| --- | ---: | ---: |
| Corregidor | 210 / 16.4 m / 40.1 m | 244 / 18.9 m / 65.3 m |
| Camiguin | 791 / 14.0 m / 44.1 m | 821 / 14.2 m / 43.8 m |
| Mactan, not published | 1,142 / 33.3 m / 646.1 m | 1,342 / 29.6 m / 342.8 m |

Camiguin has a localized mismatch of up to 515.1 m near 124.79209 E, 9.13119 N
in the older USGS boundary; Corregidor source-to-reference maximum is 188.3 m
near 120.56078 E, 14.38566 N. Mactan, including nearby reclaimed/coastal areas,
needs newer independent imagery before publishing a shoreline package. No
claim is made about what caused individual outliers. It is not safe to route
boats or infer present tide, boundaries, or access from this layer.

### Central Bontoc walking preview

The Bontoc pack is a second disconnected coverage area, not a link to Janiuay
or a statewide travel network. The compressed graph is 23,766 bytes, covering
120.969–120.985° E, 17.080–17.095° N, from the OSM API snapshot of Dec 6,
2026 (source URL, source SHA-256 and package SHA-256 are in the manifest).
It contains 999 source nodes and 1,934 directed edges. There are 33 weakly
connected components; the largest contains 285 nodes. No links were added
to close gaps. The app rejects cross-pack routes and does not guess a route
between components. The user can export the pinned ODbL 1.0 graph in-app.

Checked every graph vertex and consecutive source-way segment against the
pinned raw extract, including whitelisted access flags and explicit directional
flags. An independent Bellman–Ford pass found 51.2 m for the Public Market /
Maligcong and Mainit stop case, and 74.6 m for the mapped Sagada stop / Central
Fire Station case. The market-to-fire-station case is not connected in this
pack. [PIA](https://pia.gov.ph/news/p52-5-m-lgsf-funds-for-bontoc-8-development-projects-4-completed/)
corroborates the Public Market's identity; this is not independent confirmation
of either entrance or of pedestrian access. Earlier DPWH national-road centerline
agreement (p95 7.8 m in the broader Bontoc pilot) does not validate these local
streets. Selection snaps to mapped nodes within 35 m, not to a surveyed entrance
or a verified crossing. These are software-checked route examples only; no
field survey, live navigation, or emergency clearance.

Rebuild and audit from the original snapshot:
```sh
python scripts/package-ph-pedestrian-graph.py osm-bontoc-pilot.osm src/features/offline-map/data/bontoc-walk.pack --pilot bontoc
python scripts/audit-bontoc-walking.py osm-bontoc-pilot.osm src/features/offline-map/data/bontoc-walk.pack tests/fixtures/bontoc-walking-cases.json
```

### Central Talakag walking preview

Bounded at 124.590–124.612° E, 8.222–8.241° N, from the pinned Dec 6, 2026 OSM
API extract. The 5,895-byte ODbL 1.0 pack has 225 source nodes and 424 directed
edges in 14 weakly connected components (largest: 94 nodes), all on mapped
residential or unclassified roads. It does not cover the whole municipality.
No highway crossings, footpaths, or join links were assumed. Package and
source digests and bounds are in the manifest; export the exact graph in-app.

An independent XML audit checked every source node, segment and mapped
direction; Bellman–Ford measured 124.8 m between example points near the mapped
transport terminal and market and 117.3 m from the market-side example toward
Barangay 4. A terminal-to-town-center example is disconnected and returns no
route. Fixture points near features are not entrances or an access survey.
The [EMB regional environmental report](https://r10.emb.gov.ph/wp-content/uploads/2024/04/EMB-X-RSOBER-2019.pdf#page=238)
references a public market area in Talakag, but does not certify its map location
or pedestrian access. The earlier DPWH national-road comparison is not
verification of these residential routes. The preview does not assess
current road conditions or suitability for emergencies.

```sh
python scripts/package-ph-pedestrian-graph.py osm-talakag-pilot.osm src/features/offline-map/data/talakag-walk.pack --pilot talakag
python scripts/audit-bontoc-walking.py osm-talakag-pilot.osm src/features/offline-map/data/talakag-walk.pack tests/fixtures/talakag-walking-cases.json tests/fixtures/talakag-walking-disconnected.json
node tests/pedestrian-bontoc.mjs talakag
```
