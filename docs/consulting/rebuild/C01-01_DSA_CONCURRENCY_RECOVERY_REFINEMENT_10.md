# DSA-01 — DATA-05 Refinement: Revision Initialization, Canonical Digest and Recovery

**Date:** 2026-12-19  
**Cycle:** C01-01 / Cycle 80 Step 06  
**Employee owner:** FE-01  
**Department manager:** DSA-01  
**Independent reviewer:** INSP-DATA-03 / IA-01  
**Status:** DESIGN REFINEMENT — NO IMPLEMENTATION

## 1. Revision initialization and migration

- New workspace revision begins at 1 only after a successful initial durable commit.
- Imported workspace revision is never trusted as authority; migration validates schema and record relationships, then assigns a new local revision lineage.
- A migration must preserve original source revision as provenance metadata, not reuse it as current local concurrency state.
- Every committed mutation increments workspaceRevision exactly once.
- Entity revisions increment only for changed entities; dependencyGraphRevision increments whenever a relationship, parent, child, alias mapping, audit link or deletion scope changes.
- Revision overflow or malformed revision value is a hard integrity failure; do not wrap to zero.
- Missing revision in a legacy blob is treated as LEGACY_UNVERSIONED and requires explicit migration/validation before destructive or multi-step operations.

## 2. Canonical preview serialization and digest

The preview digest must be computed over a deterministic canonical representation containing:
- schema and digest format version;
- workspace ID and local revision lineage;
- action type and exact entity IDs sorted by stable bytewise order;
- entity family identifiers;
- dependency graph revision and sorted linked-record references;
- counts and archive/purge semantics;
- backup state/reference and manifest digest;
- preview expiry and policy version.

Canonicalization rules:
- UTF-8 encoding;
- stable object-key ordering;
- arrays sorted only where their semantics are set-like; ordered process/sequence arrays retain order;
- explicit null versus missing distinction;
- normalized numeric representation;
- no locale-dependent sorting;
- reject duplicate IDs and unsupported value types before digesting.

Digest algorithm must be a documented, browser-supported cryptographic hash selected after compatibility review. The digest binds the UI preview to its inputs; it is not authentication, authorization or proof of trusted origin.

## 3. Partial backup handling

- Backup creation writes to a temporary package namespace.
- Manifest lists each entity family, record count, payload length, schema version and checksum.
- If any family fails, state is PARTIAL; incomplete package is not promoted to a normal backup.
- Cleanup of temporary packages is best-effort and separately logged; failed cleanup remains visible and does not imply workspace data was cleared.
- A verified backup requires complete manifest readback and count reconciliation.
- Restore test must occur in an isolated workspace with referential-integrity checks.
- Backup authenticity remains unproven unless a separate trusted signing/identity design is approved; no secret keys are embedded in the client.

## 4. Corrupt graph and resource limits

- Detect self-links and cycles before dependency traversal.
- Apply explicit maximum node and edge limits derived from tested device budgets; limits must be configurable and documented.
- If traversal exceeds a limit, returns inconsistent counts or encounters a dangling reference, set DEPENDENCY_INTEGRITY_FAILED.
- Never truncate the dependency graph and continue a destructive action.
- Preserve the diagnostic code and safe counts only; do not log private record content.

## 5. Browser restart reconciliation

- On startup, compare persisted revision and checksum against the last confirmed commit marker.
- If they match, load the last confirmed state.
- If they differ or the marker is missing, enter PERSISTENCE_UNCERTAIN and freeze writes, clear, import and export until the user chooses a verified recovery path.
- Do not auto-select a backup based only on timestamp.
- A restore candidate must pass schema, checksum, manifest and relationship validation in an isolated staging area before activation.

## 6. DSA-01 disposition

**DESIGN REFINEMENT FOR REVIEW.** Current LocalStorage remains non-transactional; destructive actions disabled. No source/schema code, IndexedDB migration, backup or restore operation implemented.
