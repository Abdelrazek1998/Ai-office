# Independent Inspector Review — HR Register and DSA Current-State Map

**Review ID:** IIC-C01-01-CH-02  
**Date:** 2026-12-19  
**Reviewed:** `C01-01_HR_CONSOLIDATED_ROLE_COMPETENCE_REGISTER.md`, `C01-01_DSA_ENTITY_ROUTE_DATA_MAP.md`, revised capability matrix  
**Reviewers:** INSP-PROD-04, INSP-DATA-03, INSP-SEC-06, IA-01  
**Decision:** REWORK LIMITED ITEMS; ACCEPT AS PLANNING BASELINES ONLY

## Findings

### HR register
- **HR-02-01 / HIGH:** Register now distinguishes 13 core roster roles, seven specialists, eight inspectors, design roles and engineering roles. However, the design section labels "8" in the original draft while listing PDD-01 plus eight specialist roles; HR corrected the count to nine leadership/specialist roles. The current readback must confirm the corrected count and no duplicate UX-01/QA-DES-01 identity.
- **HR-02-02 / HIGH:** Competence remains not evidenced for most specialist and design/engineering roles. Do not use role titles as proof of capability.
- **HR-02-03 / MEDIUM:** Reviewer independence matrix should be machine-readable or a formal role/task conflict table before implementation.

### DSA entity map
- **DATA-02-01 / HIGH:** The route-to-data map is source-based and accurately distinguishes LocalStorage current state from proposed IndexedDB model.
- **DATA-02-02 / HIGH:** The conceptual entity chain is not yet reconciled to exact runtime object keys and actual nested schema. It must remain conceptual until source-level object shape and representative persisted records are inspected.
- **DATA-02-03 / HIGH:** Relationship provenance, edition snapshots, append-only history and record ownership remain unimplemented/unverified.
- **SEC-02-01 / HIGH:** The threat map must be checked against all dynamic HTML sinks and import parsing/normalization code before security risk can be reduced.

### Revised coverage matrix
- **PROD-02-01 / MEDIUM:** J-09 to J-11 are correctly labelled candidate gaps, not approved requirements. PM-01 must submit them for scope decision rather than silently adding product scope.
- **PROD-02-02 / HIGH:** Every existing functional requirement must ultimately have test IDs and exact acceptance evidence, not just route association.

## Inspector decision

**CONDITIONAL PASS** for planning and baseline use. The HR and DSA packets may return to PM-01 for integration with findings open. No implementation or security clearance is granted.

## Required corrections
1. HR-01 attach role/task reviewer conflict table and confirm corrected count by readback.
2. DSA-01 inspect actual persisted object shape and key data flows from source; no data mutation.
3. AS-01 identify dynamic HTML insertion sinks and import trust boundary; safe source review only.
4. PM-01 add test IDs to each FR/NFR and hold J-09 to J-11 as proposed scope questions.
5. All department heads keep competence and test evidence status explicit.
