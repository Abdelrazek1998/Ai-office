# FE-01 Employee Packet — Source Lineage and Audit Snapshot Requirements

**Date:** 2026-12-19

## Minimum source record

- Stable source ID and publisher.
- Document title, edition/version, revision/date.
- Official URL and retrieval timestamp.
- Publication/effective dates where present.
- Access class and rights decision status.
- Exact section/paragraph/page locator.
- Reviewer, review timestamp and verification state.
- Supersedes/superseded-by relationship.
- Impacted templates/content and approval state.

## Integrity requirements

1. Never overwrite the source version used by a completed audit.
2. Every assessment must retain a source snapshot reference and locator.
3. A new BoS decision must be a separately versioned object, not silently merged into Scheme V7.
4. A source with unknown rights or uncertain edition cannot supply embedded normative text.
5. A stale source should remain historically visible but be marked OUTDATED for new use.
6. Every imported/exported record must preserve source ID, version, locator and provenance.
7. Failed import or conflict must not partially overwrite an approved audit record.

## Status

These are data-contract requirements only. No schema, IndexedDB store, migration, transaction or backup/restore implementation was created. C100-D04 and C100-D10 remain OPEN.
