# IIC — Five-Step Balance Review / ISEP Cycle 01

**Review ID:** IIC-C01-STEP05  
**Date:** 2026-12-19  
**Reviewed:** WP-A inventory, HR workforce assessment, ISEP Cycle 01 plan, OP-01 operational review  
**Reviewers:** INSP-PROD-04, INSP-DATA-03, INSP-STD-02, INSP-FS-01, INSP-UX-05, INSP-SEC-06, INSP-QA-07, INSP-OPS-08  
**Status:** REORIENTED PLAN ACCEPTABLE FOR BOUNDED PLANNING ONLY

## 1. Balance assessment

| Domain | Included in plan | Inspector challenge |
|---|---|---|
| Product coverage | C01-01 | Must map all journeys, not just six navigation areas |
| Design/UX/accessibility | C01-02, C01-09 | Include real screen states and operational interruptions |
| Frontend/engineering | C01-03, C01-09 | Do not confuse source inventory with tested runtime |
| Data architecture/integrity | C01-03, C01-06 | Record-level duplicate/conflict/relationship checks remain necessary |
| Standards/source integrity | C01-05, C01-06 | HOLD remains; source existence is not content verification |
| Food-safety operational logic | C01-05, C01-07 | Use hypothetical context until site scope and evidence are known |
| Inspection/CAPA/evidence | C01-01, C01-07, C01-09 | Test lifecycle and independent effectiveness review |
| Security/privacy | C01-08 | LocalStorage/shared-device/export risks must be explicit |
| HR/competence | C01-04 | No credentials or competence claims without sample evidence |
| QA/release | C01-09, C01-10 | Exact-HEAD evidence; no implied release readiness |
| Operations | C01-07 | Shift continuity, handoffs and offline interruption |
| Reporting/document control | C01-01, C01-07 | No planned document treated as an existing record; no unsupported metrics |

## 2. Findings

- IIC-C01-05-01 / HIGH / INSP-PROD-04: Six app areas are not sufficient as the coverage unit. Require capabilities and user journeys under each area, including roles, states, data, dependencies and test evidence.
- IIC-C01-05-02 / HIGH / INSP-DATA-03: FSSC register/reference IDs matching is a structural cross-check only. It must not be described as validation of record content.
- IIC-C01-05-03 / CRITICAL / INSP-STD-02: No normative catalogue promotion until each exact edition/clause and access/license is verified from an authorized source.
- IIC-C01-05-04 / HIGH / INSP-FS-01: No real-site audit or hazard-control conclusion without site/product/process evidence.
- IIC-C01-05-05 / HIGH / INSP-UX-05: Design state inventory must include mobile/desktop, keyboard, dialog focus, empty/error/unsaved/offline and interruption states.
- IIC-C01-05-06 / HIGH / INSP-SEC-06: LocalStorage is not a secure evidence repository; include device-sharing, browser profile, export leakage, tampering and recovery threat scenarios.
- IIC-C01-05-07 / HIGH / INSP-QA-07: Existing CI passes are historical and scoped; run only against the exact current HEAD and report what is not tested.
- IIC-C01-05-08 / HIGH / INSP-OPS-08: Add shift handover and operational re-entry after interruption to the end-to-end scenario.

## 3. Reorientation instructions

PM-01 must amend C01-01, C01-02, C01-03, C01-07, C01-08 and C01-09 with the above explicit acceptance criteria. OP-01's conditional approval is valid only for planning/read-only work. HR-01 must reconcile the roster count: the current table has 13 role rows (not 14); no duplicate FS-FSSC-01 should be created if the existing FS-01 role is only a general FSSC specialist.

## 4. Inspector decision

**REORIENT / CONDITIONAL PASS** for the revised plan as a bounded planning and read-only cycle. No broad implementation, no standards content promotion, no merge/deployment. All critical restrictions remain.

The next cycle step is PM-01 revision of the integrated plan, followed by independent readback and the formal Board gate only after ten evidence-backed steps.
