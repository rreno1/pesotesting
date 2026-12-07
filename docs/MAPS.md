# Online Maps — canonical architecture

Maps is online-only. Knowledge, guides, agriculture and other existing offline modules are unchanged. Do not reintroduce offline geographic packs, custom renderers, geographic persistent caching or unsupported emergency-ready claims.

## Implementation
- Lazy React / MapLibre GL JS with OpenFreeMap Liberty vector tiles. OSM / OpenMapTiles attribution retained. Black background, white geographic features, rounded line joins, green center reticle, top-right location card. Source geometry is not artificially smoothed. Tile resolution, overzoom, coverage, Web Mercator polar limit and source accuracy remain constraints.
- A reticle selects WGS84 coordinates; opt-in device location watches report horizontal accuracy and coordinates separately from the reticle, and allow recentering. Browser geolocation may use signals other than GPS. No persistent location history. Search accepts place text or valid latitude/longitude. Location lookup uses Photon and 90 m Copernicus GLO-90 via Open-Meteo; nearest mapped address is not an exact address or verified containment. Unknowns remain unknown.
- Philippine administrative hierarchy: PSA GeoRisk indicative June 2016 polygon point intersection (region, province, city, barangay). Single unique polygon only; historical administrative names may differ from current PSGC. Street and postal code remain nearest-feature estimates.
- National roads: DPWH RBIA small, user-triggered envelope query (500-feature cap, reject incomplete output). Amber reference lines, cleared on map movement. Not local-road verification.
- Maritime: optional Marine Regions/VLIZ global EEZ raster overlay; separately, NAMRIA Philippine archipelagic baselines and EEZ vector sources (green and amber). Claims may overlap; these are source representations, not adjudications or nautical charts. Ferry lines from OSM only where mapped; no schedules or navigational guarantee.
- Nearby resources: explicit 5 km Overpass query (300 element cap), sorted straight-line distance, up to three candidates per category. Hospital/clinic, emergency assembly/evacuation, fire/police and mapped water. Not verified open, accessible, nearest or potable.
- Reference routing: OSRM/FOSSGIS car and foot endpoints, explicit origin and destination. Reject endpoint snaps beyond 100 m. No live closures, hazards, schedules, turn-by-turn or emergency-safe guarantee. Route status identifies destination.
- Abort stale requests on movement/unmount where applicable; 22-second provider timeout, 96-tile in-memory cache cap per source, optional overlays, no persistent geographical datasets. Browser HTTP cache is controlled by browser/provider; legacy app map cache and old shell generations removed on service-worker activation. Preserve unrelated storage, bookmarks and personal documents.

## Provider configuration
VITE_MAP_STYLE_URL, VITE_MAP_GEOCODER_URL (Photon-compatible), VITE_MAP_ELEVATION_URL (Open-Meteo-compatible), VITE_MAP_OVERPASS_URL, VITE_MAP_CAR_ROUTE_URL and VITE_MAP_WALK_ROUTE_URL (OSRM-compatible full route endpoint). No secrets in VITE variables. Public Photon, Overpass and FOSSGIS endpoints are shared fair-use services with no emergency SLA; Open-Meteo default is noncommercial. Configure licensed or managed services before commercial/sustained production use. Tile, selected and route coordinates may reach external providers.

## Source documentation
- https://openfreemap.org/quick_start/
- https://openmaptiles.org/docs/schema/
- https://github.com/komoot/photon/blob/master/docs/api-v1.md
- https://open-meteo.com/en/docs/elevation-api
- https://portal.georisk.gov.ph/arcgis/rest/services/PSA/Barangay/MapServer/layers
- https://services1.arcgis.com/IwZZTMxZCmAmFYvF/ArcGIS/rest/services/Road_Classification/FeatureServer/1
- https://marineregions.org/webservices.php
- https://services1.arcgis.com/a6ZiHo6on1rCIXAc/ArcGIS/rest/services/ph_arch_baselines/FeatureServer
- https://services1.arcgis.com/a6ZiHo6on1rCIXAc/ArcGIS/rest/services/EEZ/FeatureServer
- https://wiki.openstreetmap.org/wiki/Overpass_API
- https://routing.openstreetmap.de/about.html

## Validation and release gates
Run npm install, npm run build (includes npm run test:map), npx playwright install chromium, npm run test:map-browser and npm run test:browser. Mocked tests exercise application logic, not live provider correctness. Record actual provider results and independently compare known land/coast/road/address control points, current PSGC records and maritime claims. Test live GPS granted/denied on physical devices, poor network, mobile frame rates and memory, external CORS/service availability, overzoom and global address gaps. No emergency navigation release claim without these checks; no provider can guarantee absolute completeness. No verification is implied by a successful build.
