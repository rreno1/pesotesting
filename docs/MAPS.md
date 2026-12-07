# Online Maps — canonical architecture
Maps is online-only. Other modules remain offline-first. Do not reintroduce geographic packs, custom renderers or persistent tile storage.
- Lazy React module, MapLibre GL JS, OpenFreeMap Liberty vector tiles (OSM / OpenMapTiles attribution retained). Round joins do not alter coordinates; source generalization still limits precision. Bounded in-memory tile cache.
- Reticle selects WGS84 coordinates. Explicit search and lookup use Photon; elevation uses Open-Meteo Copernicus GLO-90. Reverse address is a nearby mapped feature, not containment proof. Missing fields remain unavailable. Barangay and region hierarchy are not independently verified.
- Opt-in browser location watch displays reported accuracy and updates marker; initial fix recenters. Stops on unmount, retry, offline or user request. Location may use sources other than GPS. Selected coordinates can reach third-party providers.
- Configure VITE_MAP_STYLE_URL, VITE_MAP_GEOCODER_URL (Photon-compatible), VITE_MAP_ELEVATION_URL (Open-Meteo-compatible). No secrets in VITE variables. Photon public demo is fair-use, not SLA; configure managed/self-hosted service for production demand. Open-Meteo default is noncommercial only.
- Service worker retains application/knowledge assets, not external geographic data. Activation retires older app shells and legacy map-download caches; preserves unrelated data and documents.
## Outstanding accuracy work
PSA/NAMRIA boundary and address verification, DPWH road cross-checks, authoritative maritime boundaries, ferry routes, verified survival POIs, routing, worldwide address completeness and higher-resolution elevation are unfinished. Not a sole emergency or marine navigation system. No guarantee of complete street/coastline detail.
## Validation
Run npm install, npm run build, npm run test:browser. Test GPS granted/denied, disconnect/reconnect, provider failures, slow network, mobile memory and gestures, and independently compare boundaries and addresses against official data before release.
