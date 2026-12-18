# Phase 1 — Step 09: Offline Persistence and Recovery Model

**Owner:** DSA-01  
**Operational review:** OP-01  
**Independent validation:** IVV-01 / IA-01  
**Constraint:** 0 SAR / 0 USD; no billable backend or cloud dependency.

## 1. Current state observed

The current application stores the normalized workspace object in browser LocalStorage and exports/imports JSON backups. The service worker caches the application shell. The README explicitly states that data is browser/device-specific and there is no cloud sync or account system.

This means local storage is not a cross-device backup, not a shared team database and not a guaranteed archival system.

## 2. Target offline-first behavior

- The application shell loads from local assets after initial online installation.
- Audit setup, inspection, filters, findings, CAPA and document editing work without a network connection.
- The user sees a persistent local-only/offline status.
- Save state distinguishes saved, unsaved, save-failed and storage-near-limit conditions.
- Export creates a versioned backup package.
- Import first validates and previews record counts, schema version, warnings, conflicts and data size.
- Existing data is not overwritten until the user explicitly confirms.
- A failed import leaves the existing workspace unchanged.
- A recovery path is available if a migration fails.
- The user is reminded that local data may be lost if browser storage is cleared, device is lost or browser storage is evicted.

## 3. Storage design recommendation for technical validation

Evaluate IndexedDB as the primary structured local database because it supports larger structured datasets and asynchronous transactions than LocalStorage. Keep LocalStorage for small preferences only (e.g. UI preferences and compact filter presets), not the main audit database.

The final choice must be benchmarked against the current app and target devices. No library is mandatory if browser-native APIs are sufficient.

## 4. Backup package requirements

- Explicit schema version and application version.
- Export timestamp and record counts.
- Establishment, audit, requirement assessment, finding, CAPA, document and revision data.
- Evidence metadata and binary payloads only where storage limits and browser support allow.
- Integrity metadata/checksum where feasible.
- No hidden credentials, tokens or external service secrets.
- Human-readable validation report before import.
- Size limit and malformed/hostile input rejection.
- Optional split export for large attachments, with clear linkage.
- Backup filename and format version remain stable and documented.

## 5. Migration and conflict handling

1. Detect legacy LocalStorage data.
2. Offer a migration preview with counts and warnings.
3. Never silently overwrite legacy data.
4. Write the new data into a staging database/transaction.
5. Verify required relationships and counts.
6. Commit the new schema only after successful validation.
7. Keep a rollback/export copy until migration is accepted.
8. If data from multiple backups is merged in a future version, detect ID collisions and conflicting edits; never use last-write-wins silently.

## 6. Service worker and asset caching

- Cache only same-origin, approved application assets.
- Use versioned cache names and a controlled update flow.
- Do not cache sensitive customer data in the shell cache.
- Never silently serve an old application shell while claiming it is current.
- Test first install, update, offline reload, failed asset fetch and recovery.
- All required core assets must be available locally; no CDN dependency.

## 7. Security and privacy

- Treat imported JSON as untrusted input.
- Validate types, sizes, identifiers and nested arrays.
- Escape user-controlled strings before rendering.
- Avoid storing secrets in browser storage.
- Clearly explain that local-only storage does not provide server-side access control or encryption guarantees.
- Do not send audit evidence or customer/site data to remote services.

## 8. Step 09 acceptance

- [x] Current persistence limitations documented.
- [x] Offline behavior and user-facing status defined.
- [x] Backup, restore, migration and rollback requirements defined.
- [x] Local-first storage recommendation made without adding a paid dependency.
- [x] Privacy and untrusted-import controls included.
- [ ] Storage migration and browser recovery tests: later implementation/validation.
