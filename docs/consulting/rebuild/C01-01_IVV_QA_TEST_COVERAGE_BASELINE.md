# IVV-01 / QAA-01 — Requirement-to-Test Coverage Baseline

**Task:** C01-01-QA-01/02  
**Status:** TEST PLAN BASELINE — NO NEW TEST EXECUTION CLAIMED  
**Owner:** IVV-01  
**Employee:** QAA-01  
**Independent challenger:** INSP-QA-07

| Test group | Requirements / journey | Existing evidence | Required exact-HEAD test |
|---|---|---|---|
| Q-SETUP | FR-001/002, J-01/J-02 | Source smoke tests and app code | create/edit/reopen; cascading invalidation; reload persistence |
| Q-FILTER | FR-003 | Source has search/global filters | combinations, reset, empty result, counts, save/restore filter |
| Q-AUDIT | FR-004/005/006/007, J-03 | Static source and prior limited smoke tests | status/evidence save, clause provisional label, evidence linkage, resume |
| Q-NC | FR-008/009, J-04 | Prototype and canonical source; prior prototype review | sequential gate negative cases, RCA/action/evidence/effectiveness, independent reviewer limits |
| Q-LIB | FR-013/014, J-05 | Library route source | draft/revision/status/history, export and print |
| Q-BACKUP | FR-011, J-06 | Canonical source contains JSON export/import | valid round-trip, cancel, malformed, oversized, wrong schema, corrupt, storage failure, atomicity |
| Q-OFFLINE | FR-012, J-07 | service worker and PWA source | first install, offline reload, cache update, interrupted session and re-entry |
| Q-ROLE | FR-015, J-08 | static role fields only | ensure UI does not claim authentication or enforced segregation |
| Q-METRIC | FR-018 | local metric source | empty data, denominator, scope, period and source record drill-down |
| Q-RESP | NFR-004/010 | CSS and previous screenshots | 320/360/390/768/1024/desktop route states |
| Q-A11Y | NFR-005 | axe/test source and focus styles | keyboard-only, dialog focus, labels, errors, contrast, reduced motion; manual AT caveat |
| Q-SEC | NFR-002/003/006 | import source, security docs | XSS/untrusted import, no remote calls, storage failures, secret scan |

## Evidence protocol
Each run must record exact commit SHA, environment, browser/version, viewport, preconditions, steps, expected/actual, screenshots/logs, result (PASS/FAIL/BLOCKED), tester and independent reviewer. No test is passed from source inspection alone.

## Existing limitations
- Prior toolchain axe and quality runs were accepted for DEV-ENV-001 only.
- Prior prototype smoke run does not establish canonical app behavior.
- No current exact-HEAD browser run is claimed in this packet.
- Manual assistive technology, full SAST/DAST and production security remain separate gates.
