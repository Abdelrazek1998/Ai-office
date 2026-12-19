# Independent Inspector Review — DATA-04 Refinement and QA Fixture Register

**Date:** 2026-12-19  
**Checkpoint:** C01-01 Cycle 70 / Step 07  
**Inspectors:** INSP-DATA-03, INSP-SEC-06, INSP-QA-07  
**Decision:** CONDITIONAL PASS FOR DESIGN ONLY; IMPLEMENTATION HOLD

## INSP-DATA-03 — DATA-04

- Cardinalities and process-cycle prevention are explicit at design level.
- Edition identity and branching supersession rules are explicit; source evidence and independent review are mandatory.
- Typed ImpactTarget prevents ambiguous mixed references.
- Delete policy defaults to archive/block and prohibits silent cascade.
- Preview digest binds selected scope and dependency graph, but a concurrent-change/version check is still missing.
- Process traversal failure/limits and corrupted legacy graph handling need deterministic behavior.
- Partial backup creation and backup integrity/authenticity distinction need precise state definitions.
- LocalStorage cannot guarantee multi-record transaction/rollback; destructive operations remain blocked.

**Disposition:** CONDITIONAL PASS FOR DESIGN DETAIL; SCHEMA HOLD.

## INSP-SEC-06 — Security and privacy

- Imported confirmation or reviewer metadata is untrusted and cannot authorize a destructive action.
- Backup checksum detects corruption but does not prove producer authenticity.
- Diagnostics need an explicit allowlist and must exclude evidence, identifiers, credentials and full payloads.
- No implementation, dynamic tests or security clearance exist.

**Disposition:** SECURITY HOLD.

## INSP-QA-07 — QA fixtures

- 39 unique fixture IDs exist and map to 21 canonical, 10 general and 8 prototype sinks.
- Fixture classes are appropriate at a broad level, but exact per-ID values and expected DOM assertions are not yet written.
- Source line references must be re-resolved at the test commit.
- No isolated fixture harness, reset mechanism or test evidence exists.

**Disposition:** CONDITIONAL PASS FOR TEST DESIGN; NOT RUN.

## Inspector direction

1. DSA-01 adds optimistic concurrency/version binding to the destructive preview and deterministic failure states.
2. AS-01 specifies allowlisted diagnostics and the prototype status enum remediation proposal.
3. QAA-01 creates a per-fixture manifest with exact synthetic fields, expected DOM assertions and reset instructions.
4. PM-01 integrates these as one cross-department packet; OP-01 checks user-visible failure and recovery semantics.

No schema/code/CSS/HTML change, no normative promotion, no test pass, no merge or deployment.
