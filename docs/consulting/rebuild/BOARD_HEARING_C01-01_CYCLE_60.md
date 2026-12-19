# Board Hearing — C01-01 Data, Design and QA Integrity Cycle 60

**Meeting ID:** BR-C01-01-60  
**Date:** 2026-12-19  
**Chair:** PCH-01  
**Executive:** GM-01  
**Planning Department Manager:** PM-01  
**Secretary:** ES-01  
**Continuity:** KM-01  
**Status:** SESSION-BASED ALL-ROLE HEARING

## 1. Governance timing deviation

Cycle 60 Board review was due after ten work steps but was convened after additional design/security/QA work. This delay is recorded as a governance deviation. The reason was completion of the source-cascade correction, DSA constraint review, 39 sink subcases and independent verification. This does not excuse the missed checkpoint. The next cycle must use a numbered work-step ledger and pause at step 5 and step 10. No role may continue adding work past a gate without recording a Board/inspector disposition.

## 2. KM-01 continuity readback

- Board Cycle 50 and GM Cycle 50 decisions remain in force.
- PM-01 remains Planning Department Manager.
- FR-019..021 are now mapped in the canonical matrix to proposed entities, routes, owners and test IDs.
- DSA-01 proposed source/edition, retention/clear and help/recovery entities and a LocalStorage failure matrix; no schema or code changed.
- PDD-01 found a second app.css root block at lines 248–258. Effective root palette is teal/green; prior "blue-led" characterization was incomplete and corrected.
- app.css has 248 literal hex occurrences and 152 distinct strings; selector-level token map remains incomplete.
- AS-01 identified 39 direct innerHTML assignments across three JS files; prototype line 35 raw x.status class interpolation is a potential unsafe attribute-context issue.
- QAA-01 defined 30 parent test cases and 39 sink-specific subcases; all NOT RUN.
- No source/CSS/HTML/catalogue data changes, merge, deployment or live replacement.

## 3. All-role hearing register

These are session-based virtual role positions, not human attendance or autonomous background work.

### Core management and office roles (13)

| Role | Position | Board treatment |
|---|---|---|
| PCH-01 | Notes missed timing gates; requires strict numbered-step ledger and retains independent challenge. | Corrective action |
| GM-01 | Maintains implementation HOLD and requires evidence-based gates. | Accepted |
| PDD-01 | Corrected effective palette analysis; token usage inventory still partial. | REWORK |
| OP-01 | Source, retention and recovery flows need explicit operational acceptance. | Conditional |
| HR-01 | 29-row task structure remains reconciled; competence evidence not established. | Accepted with limits |
| FS-01 | No alias semantic mapping or normative content promoted. | Conditional |
| PM-01 | Planning matrix now maps FR-019..021; remaining NFR and capability traceability open. | Partial |
| RA-01 | Scope/NFR addendum accepted for planning; not implementation. | Accepted with limits |
| ES-01 | Gap/action register and meeting records preserve unresolved issues. | Accepted |
| KM-01 | Must enforce step counter and continuity readback; no background agent claim. | Directed |
| DSA-01 | Data entity constraints and import failure model remain design-only. | Conditional |
| CLA-01 | No relevant product task. | NOT AFFECTED |
| IVV-01 | 30 parent cases and 39 subcases read back; no tests run. | Partial |

### Standards specialists (7)

| Role | Position | Board treatment |
|---|---|---|
| FS-ISO-01 | No source-verified clause-level sample. | HOLD |
| FS-FSSC-01 | FSSC structure only; normative content unverified. | HOLD |
| FS-PRP-01 | Sector applicability evidence not established. | HOLD |
| FS-CODEX-01 | No site-specific HACCP hazard analysis. | HOLD |
| FS-BRC-01 | Authorized source/competence evidence absent. | HOLD |
| FS-MAP-01 | No verified cross-standard relationship graph. | NOT IMPLEMENTED |
| RA-STD-01 | Source access/version/license register incomplete. | PARTIAL |

### Independent inspectors (8)

| Role | Position | Board treatment |
|---|---|---|
| INSP-FS-01 | Process aliases are lexical candidates only. | Conditional |
| INSP-STD-02 | Metadata lifecycle does not verify clauses or applicability. | HOLD |
| INSP-DATA-03 | Data entity constraints need final cardinality and delete policy. | REWORK |
| INSP-PROD-04 | FR-019..021 traceability improved; capability scope still open. | Conditional |
| INSP-UX-05 | Cascade correction accepted; selector-level mapping and user validation open. | REWORK |
| INSP-SEC-06 | 39 sink contexts need proof; prototype attribute interpolation finding open. | SECURITY HOLD |
| INSP-QA-07 | 30 parent cases / 39 subcases are planned only. | NOT RUN |
| INSP-OPS-08 | Runtime deletion, supersession and recovery flows untested. | Conditional |

### Product design and UX roles (9)

| Role | Position | Board treatment |
|---|---|---|
| UX-RS-01 | No user research for new journey placement. | Open |
| UX-AR-01 | Proposed sub-workspaces remain unvalidated. | Partial |
| PD-SR-01 | MASTER remains target direction; no redesign approved. | Partial |
| UI-DS-01 | Selector-level component/token map incomplete. | REWORK |
| IX-DS-01 | State transitions for source, retention and recovery proposed only. | Partial |
| DS-ENG-01 | Two app.css root blocks and 152 distinct hex strings need mapping. | REWORK |
| A11Y-01 | Contrast spot checks do not prove rendered WCAG conformance. | Open |
| QA-DES-01 | No current visual screenshot baseline. | NOT RUN |
| UX-01 | No exact-commit responsive/visual runtime validation. | NOT RUN |

### Engineering, DevOps, QA and security roles (4)

| Role | Position | Board treatment |
|---|---|---|
| FE-01 | Data design and sink reachability input only; no code changes. | Partial |
| DV-01 | Offline/dependency/cost evidence remains planning-level. | Partial |
| QAA-01 | 30 parent cases and 39 sink subcases; fixture IDs still needed. | NOT RUN |
| AS-01 | Whole-tree lexical and context review; no security clearance. | NOT CLEARED |

**Participation accounting:** 41 role positions: 13 core, 7 standards, 8 inspectors, 9 design/UX, 4 engineering/QA/security.

## 4. Board challenge and dissent

- INSP-UX-05: earlier PDD source review missed a second root block; full selector-level map is required before design implementation.
- INSP-DATA-03: source/retention entity delete/cascade semantics are not yet fully specified.
- INSP-SEC-06: prototype status interpolation must be tracked; all sink contexts need exact proof.
- INSP-QA-07: 39 subcases still need deterministic fixture IDs; no execution.
- INSP-PROD-04: route placement and new requirements remain proposals until scope and test traceability are complete.
- IA-01: local role labels are not authentication; diagnostics and data clear need strict privacy controls.
- OP-01: persistence uncertainty and partial clear must never be presented as successful.
- INSP-STD-02: source edition metadata cannot promote normative content.

## 5. Board resolution BR-C01-01-60

**Decision: REORIENT / ACCEPT DOCUMENTARY DESIGN WITH LIMITATIONS; HOLD IMPLEMENTATION.**

Approved bounded next work:
1. PM-01 completes product capability/NFR mapping and records all dependencies; no orphan objective.
2. DSA-01 completes exact entity cardinalities, unique constraints and delete/cascade policy; preserve audit snapshots.
3. PDD-01/DS-ENG-01 map all 248 hex occurrences/152 distinct strings by selector and semantic purpose; reconcile both root blocks and component overrides in a proposal only.
4. AS-01/FE-01 completes source-to-sink proof for all 39 assignments and proposes correction for prototype status interpolation.
5. QAA-01 assigns deterministic fixture IDs to all 39 subcases and maps all 30 parent tests; IVV-01 independently reviews.
6. OP-01 defines operational acceptance for source supersession, scoped clear, failure recovery and shift handover.
7. HR-01 maintains assignment/competence records.
8. KM-01 maintains step counter; no work past step 5 or 10 without the relevant review.

Not approved:
- Any application source, CSS, HTML, catalogue data or schema change.
- IndexedDB migration, alias registry or implementation.
- Normative standards content promotion.
- Paid services, trials, metered APIs, billing or spend.
- Account/security settings, permissions, secrets, GitHub Pages or connector changes.
- Main branch changes, merge, deployment or live replacement.

## 6. Required sequence

Employee deliverables → department manager review/integration → PM-01 plan integration → OP-01 operational review → independent inspectors/IVV/IA → Board → GM-01 → KM-01.

**Meeting close:** C01-01 remains PARTIAL / OPEN. Implementation NOT AUTHORIZED. Security NOT CLEARED. Accessibility NOT CLEARED. QA NOT RUN.
