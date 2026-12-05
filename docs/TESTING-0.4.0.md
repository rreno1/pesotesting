# v0.4.0 stability acceptance
- Fresh start: default chat; visit Maps, refresh, verify Maps stays open; browser Back returns to previous module. At the root screen the operating system may leave the app; browser history is not forcibly trapped.
- Map: built-in Natural Earth overview visible without network or WebGL. Online detail connects asynchronously; unavailable tiles trigger fallback. Check pan, zoom, country search, selecting a point, saved waypoints and online street layers.
- Offline: wait for the verified app cache to finish installation before disconnecting; reopen and navigate every module. Read built-in reference summaries, search saved encyclopedia introductions, read imported documents, and use utilities. External links, worldwide streets, terrain, new Wikipedia content and online routing require internet.
- Existing saved document and storage keys are unchanged. Imported content is not independently verified. Offline storage can be evicted by the browser.
- Build checks: TypeScript strict mode and unused code checks, then Vite production build. Browser regression tests are needed in addition to compilation.
