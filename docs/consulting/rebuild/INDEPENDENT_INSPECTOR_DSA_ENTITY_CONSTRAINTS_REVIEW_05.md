# INSP-DATA-03 / INSP-SEC-06 — Independent Review of DSA Entity Constraints and Failure Matrix

**Date:** 2026-12-19  
**Decision:** CONDITIONAL PASS FOR DESIGN DETAIL; SCHEMA APPROVAL WITHHELD

## 1. Data integrity review — INSP-DATA-03

- StandardSource/StandardEdition separation is appropriate; uniqueness of sourceId + editionCode and explicit supersession links are required.
- Audit snapshot immutability is correctly specified; old audits must not silently adopt new editions.
- ProcessAlias and AliasOccurrence identities are distinct from source array-position locators.
- Clear/delete action model includes scope preview, backup implication, confirmation and readback.
- Foreign-key constraints, cascade behavior and orphan handling are described at concept level but need entity-by-entity cardinality and delete policy.
- RetentionPolicyMetadata is informational only and must not be represented as legally compliant retention.
- LocalStorage import failure matrix is honest about the absence of multi-record transaction guarantees.

**Required refinement:** add exact FK cardinalities, uniqueness constraints for source/edition and alias/occurrence, and explicit deletion policy for every linked entity. Define whether audit events and source snapshots are preserved, archived or included in a selected clear scope.

## 2. Security review — INSP-SEC-06

- Imported verification, reviewer, license and timestamp fields are correctly treated as untrusted.
- Diagnostic payload limits are appropriate.
- The LocalStorage readback/restore matrix must not assume that restoring a previous blob always succeeds.
- No source implementation, dynamic fault injection or security test exists.

## 3. Inspector decision

**CONDITIONAL PASS** for design detail only. Schema implementation remains HOLD. Return to DSA-01 for relationship cardinalities and delete policy; return to PM-01/OP-01 for integrated scope and operational review. No data/code changes or security clearance.
