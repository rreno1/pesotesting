# CyberScout architecture

## Dependency direction
Entry point → app shell → feature screens → core adapters/shared UI. The chat hook owns conversation state at app level so switching modules does not interrupt chat. Map and chat use one browser location adapter. Document blobs remain in IndexedDB; preferences and other existing records use the same localStorage keys. AI keys remain in memory only.

## Adding features
Place a module UI, domain logic and provider adapters under src/features/<name>. Reusable browser/hardware integration goes in src/core. Shared presentation primitives go in src/shared/ui. Do not introduce native platform dependencies into feature UI. Add module registration in src/app/modules.ts.

## Cleanup release
Moved and split original files, removed unused icon imports, stale placeholder and map-label CSS, extracted shared GPS and offline registration, and centralized version text. No database migration or intentional feature deletion. Future desktop adapters, offline datasets, UI tests and source-content verification remain outstanding.
