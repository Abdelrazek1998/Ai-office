# FE-01 — Refined Data Relationship and Deletion Rules / DATA-04

**Date:** 2026-12-19  
**Employee owner:** FE-01  
**Department manager:** DSA-01  
**Status:** DESIGN CONTRIBUTION — NO SCHEMA OR CODE CHANGE

## 1. Refinement delivered

FE-01 reviewed the independent inspector comments and converted them into explicit constraints:

- Process parent hierarchy: each process has zero or one parent; reject self-parent; run ancestor traversal to prevent cycles before commit.
- Standard editions: unique (sourceId, editionCode); old/new supersession pair unique; no self-supersession.
- Branching supersession: allow multiple successor editions only when official publisher evidence documents a split/branch/amendment and independent review approves the relationship. Otherwise mark lineage CONFLICTED and block automatic selection.
- Impact assessment: each target is a distinct requirement or audit snapshot; no mixed opaque reference field.
- Alias identity: exact original label plus namespace/source context is unique; normalized search key is not identity; each occurrence has a stable ID and immutable locator snapshot.
- DataManagementAction: confirmation binds to exact dataScopeId, included entity families, selected record IDs, dependency graph version and count summary. Any change invalidates the preview.
- Backup checksum: detects accidental corruption only; it does not authenticate who created the backup.
- Clear/delete: no silent cascade; linked evidence, findings, CAPA and document records must be previewed and either block deletion or be included in an explicitly confirmed purge scope.

## 2. LocalStorage gate

Current LocalStorage single-blob persistence cannot guarantee transaction semantics or rollback. No destructive clear/delete or import replacement should be implemented until an isolated design proves staged serialization, write, readback, prior-state preservation and recovery behavior. If rollback/readback cannot be verified, block the destructive operation and expose recovery-required state.

## 3. FE-01 disposition

**DELIVERED FOR DSA-01 REVIEW.** No source, schema, data, CSS or HTML change.
