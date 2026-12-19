# HR-01 Assignment Matrix — C01-01 Cycle 120

**Date:** 2026-12-19  
**Authorization:** GM-C01-01-120-01  
**Status:** ASSIGNMENTS FOR DOCUMENTARY WORK ONLY  
**Rule:** Each row has a distinct owner, department manager and independent reviewer. Role IDs are virtual task roles; no human credential or employment claim is made.

| ID | Work package / deliverable | Employee owner | Department manager | Independent reviewer | Evidence boundary |
|---|---|---|---|---|---|
| C120-01 | Official free-source and licensing register | RA-STD-01 | FS-01 | INSP-STD-02 | Publisher-hosted content only; no inferred access rights |
| C120-02 | FSSC V7 scheme / BoS decision register | FS-FSSC-01 | FS-01 | INSP-STD-02 | Separate scheme and decision versions |
| C120-03 | Codex CXC 1-1969 (2023) source and HACCP learning map | FS-CODEX-01 | FS-01 | INSP-FS-01 | Official FAO/WHO text; guidance separated from site hazard analysis |
| C120-04 | ISO 22000 and ISO 22002 public metadata / preview boundaries | FS-ISO-01 | FS-01 | INSP-STD-02 | No paid full-text reconstruction |
| C120-05 | BRCGS Issue 9 free sample and guidance limitations | FS-BRC-01 | FS-01 | INSP-STD-02 | Sample/interpretation guide not treated as auditable standard |
| C120-06 | Cross-standard relationship taxonomy and confidence rules | FS-MAP-01 | PM-01 | INSP-DATA-03 | No equivalence without exact evidence on both sides |
| C120-07 | Inspection, PRP, CCP/OPRP, NC/CAPA and handover workflow review | OP-01 | OP-01-MGR | INSP-OPS-08 | Site-specific authority/limits remain unknown |
| C120-08 | Data integrity, evidence provenance and recovery invariants | FE-01 | DSA-01 | INSP-DATA-03 | Design review only; no schema/persistence change |
| C120-09 | Security input boundaries and privacy evidence map | AS-01 | AS-01-MGR | INSP-SEC-06 | Static/read-only inspection; no source fix |
| C120-10 | UX control/state and accessibility acceptance map | UX-AR-01 | UI-DS-01 | INSP-UX-05 | No UI change or accessibility clearance claim |
| C120-11 | KPI lineage and cohort semantics review | ES-01 | ES-01-MGR | INSP-PROD-04 | No source repair; C100-D01 remains open |
| C120-12 | QA fixture readiness, local runtime and zero-cost evidence | QAA-01 | DV-01 | INSP-QA-07 | No tests, downloads, installs or hosted CI |

## HR competence gate

For each owner, the department manager must check:
- exact task scope and source corpus;
- a worked example with traceable evidence;
- edition awareness and legal-access limitations;
- known unknowns and prohibited inferences;
- conflict-of-interest / reviewer independence;
- independent challenge result.

A virtual role title is not evidence of competence. Where required expertise or source access cannot be demonstrated, the deliverable must be BLOCKED or LIMITED, not filled by assumption.

## Manager and reviewer control

- FS-01 integrates standard-specific source and interpretation work.
- PM-01 integrates cross-standard mapping and whole-product dependencies but does not self-review.
- OP-01, DSA-01, AS-01, UI-DS-01, ES-01 and DV-01 are department managers for their assigned workstreams; manager IDs are not reused as owners or independent reviewers in the same row.
- PCH-01 and IA-01 audit assignment governance and conflicts.
- Independent inspectors may STOP, REORIENT or REWORK any workstream that becomes one-sided or exceeds the authorized scope.

## HR disposition

Assignments are accepted for bounded documentary work only. No normative content, implementation, test or release authority is implied.
