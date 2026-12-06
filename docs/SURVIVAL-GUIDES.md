# Editorial survival guides – initial implementation

The initial edition includes 17 original articles with dedicated hash routes, locally bundled SVG cover illustrations, source links, section navigation, a field checklist, local bookmarks and full-text search. Vite includes the guide assets in the existing service worker bundle; confirm the shell is ready before relying on offline access. No maps are introduced. Version remains 0.4.0.

Editorial scope is not complete: additional dedicated topics include landslides, compass navigation, knots, mental resilience, expanded first aid and more detailed subject-specific practical techniques. All prior survival reference titles now have a corresponding editorial guide. Original illustrative SVG covers are not photographs. The inline decision sequences are topic-specific but are not full technical illustrations. The source links are provided for further reading; independent expert review, image accessibility review, production build and real offline browser validation are required before claiming release readiness. Imported data is not deleted; existing pack notes are no longer rendered on the survival listing.

## Editorial photography revision

Photo source catalogue contains Wikimedia Commons files, with author and license credits. Build-time retrieval and WebP conversion place only successfully acquired images in the Vite asset graph and existing offline precache. The application makes no runtime requests for photographs. SVG cover fallback remains for failed downloads. Use STRICT_GUIDE_PHOTOS=1 to require all photographs to be packaged. Images are not claimed to be bundled until build logs report the count; visual/offline regression remains necessary. Article prose is unchanged, with editorial typography, responsive table of contents, photo captions and topic-specific inline figures.

## Expanded field-manual edition

All 17 articles now contain practical decision examples, analogies, preparation sequences, pitfalls, tips and recovery guidance, for 12760 words in 169 sections. First-line indentation is applied to narrative prose. All 17 primary cover photos are now mandatory build assets: a failed download blocks release instead of silently accepting an illustrated fallback. Optional inline imagery may still be unavailable. Content links are included, but independent clinical, rescue and editorial review is pending. Existing v0.4.0 scope retained.
