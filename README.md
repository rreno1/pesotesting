# RR: CyberScout Field Deck

Web prototype of an offline-first emergency knowledge and navigation companion. The eventual desktop application targets macOS and dedicated minimal Linux.

## Run
```sh
npm install
npm run dev
npm run build
```

## Current scope
- AI-first chat shell and modular navigation.
- Deterministic location command using browser geolocation, not a language model.
- MapLibre online vector map with a monochrome theme, green target, top-right selection card, zoom and location controls.
- User-triggered online reverse geocoding using OpenStreetMap Nominatim; no background requests. Public service is suitable only for light prototype use; replace with a dedicated provider or local index before production. Coordinates are sent to the lookup provider only when requested.
- Altitude shows browser-reported value when available; offline terrain elevation is not implemented.
- Remaining modules are explicitly labeled placeholders.

No real AI, offline map packs, offline routing, first-aid content or survival reference packs are bundled. Do not rely on the prototype in emergencies. Native adapters, permissions, offline data and testing will be added later.

Map data: © OpenStreetMap contributors; online map provider: OpenFreeMap. Preserve attribution when changing providers.

## v0.2.0
Searchable curated reference index, online Wikipedia search with locally saved introductions, local document import/export/delete (IndexedDB), emergency checklist, unit conversion and settings. Chat can surface references by keyword, not generative AI. Explicit online map lookup can retrieve approximate terrain elevation (Copernicus/Open-Meteo). Browser storage is not an encrypted vault. Full offline assets and emergency-grade verification remain future work.

## v0.3.0
Local chat history, user-configured OpenAI-compatible connections (OpenRouter session key or loopback server), service-worker shell precache, document reader (PDF/image/plain text), local waypoints and online map lookup improvements. No AI key or model is bundled. Hosted AI sends prompts to the chosen provider, which may charge. Offline shell does not include global tiles or new online results. Browser data can be cleared; do not use as an emergency-ready system.

## Architecture (v0.3.1)
- app/: shell, module registry, version
- core/: browser GPS adapter, local storage, offline shell registration
- features/: chat, maps, library, encyclopedia, documents, utilities, settings
- shared/ui/: reusable loading indicator
- styles/: separate base, chat, map, module, reader and responsive styles

Feature screens are lazy-loaded except chat. Data keys, service worker path, provider settings and map functionality are preserved. See docs/ARCHITECTURE.md for maintenance notes.

## v0.4.0
Offline data manager: three built-in source-attributed preparedness notes, imported plain-text knowledge packs, local regional GeoJSON rendering, storage estimates and persistence request. No full worldwide vector tile pack, offline routing or address index is included. Imported sources are unverified, and map data must be supplied by the user under appropriate license. See docs/OFFLINE-DATA.md.

## Packaged maps (v0.4.0)
The build automatically extracts four PMTiles datasets from a pinned official OpenFreeMap downloadable archive. All maps use the same MapLibre style and controls. The service worker pre-caches the local archives, glyphs and offline name index; no user imports. World/Philippines overview and Hilongos–Bato/Tacloban–Palo street detail are bundled. The browser prototype is not a full-world offline street map. Run `npm run prepare:maps` on Linux or set PMTILES_CLI to an installed CLI on other platforms. See docs/PACKAGED-MAPS.md.

## Philippines map package (v0.4.0)
Maps automatically switches between online and packaged vector tiles, with nationwide Philippines zoom-14 coverage after its separate verified download. See docs/PHILIPPINES-MAPS.md.

## Administrative boundaries (v0.4.0)
Bundled indicative Philippine barangay geography, local point-in-polygon lookup, PSGC search and shared map overlay. See docs/ADMINISTRATIVE-MAPS.md. Run `npm run test:geo` after preparing the map data.
