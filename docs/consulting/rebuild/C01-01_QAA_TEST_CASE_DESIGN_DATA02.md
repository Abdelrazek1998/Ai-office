# QAA-01 — Executable Test Case Design for DATA-02

**Task:** C01-01-QA-02  
**Date:** 2026-12-19  
**Status:** TEST DESIGN ONLY — NOT EXECUTED  
**Independent verifier:** IVV-01  
**Security reviewer:** AS-01

## 1. Test execution contract

Every future run must record:
- Exact branch and commit SHA.
- Browser/OS/version and viewport.
- Preconditions and controlled fixture IDs.
- Steps and expected result.
- Actual result, screenshot/log/trace artifact and timestamp.
- Pass/fail/blocked/not-run status.
- Tester and independent verifier.
- No test is PASS until evidence is read back and independently checked.

Use disposable synthetic fixtures only. Never use customer evidence or personal data.

## 2. Planned cases

| Test ID | Scenario | Expected result | Severity if fail |
|---|---|---|---|
| T-DATA-ALIAS-001 | Exact-match all canonical process labels | Every exact label resolves without alias | High |
| T-DATA-ALIAS-002 | Five approved lexical aliases | 12 candidate occurrences resolve only after approved registry exists; original label retained | High |
| T-DATA-ALIAS-003 | Sixteen unresolved labels | Remain visible as unresolved; no silent drop or default mapping | Critical |
| T-DATA-ALIAS-004 | Packaging ambiguity | "تعبئة" never defaults to primary or secondary | Critical |
| T-DATA-ALIAS-005 | Storage ambiguity | "تخزين" never defaults to raw or finished product | Critical |
| T-DATA-ALIAS-006 | Checklist filter/count regression | Every group remains visible when applicable; counts reconcile | High |
| T-DATA-ALIAS-007 | Alias superseded/rejected | Inactive alias is not used; original label remains traceable | High |
| T-IMPORT-001 | Valid current-version import | Candidate validates, durable write/readback succeeds, then active state swaps | Critical |
| T-IMPORT-002 | Malformed JSON | Import rejected; active and persisted state unchanged | High |
| T-IMPORT-003 | Unsupported future schema version | Import rejected with clear message; no mutation | High |
| T-IMPORT-004 | Legacy unversioned backup | Explicit compatibility path; no silent current-schema assumption | High |
| T-IMPORT-005 | Duplicate IDs | Candidate rejected; no overwrite or silent regeneration | Critical |
| T-IMPORT-006 | Orphan audit/NC/question references | Candidate rejected or quarantined for explicit repair; no silent link deletion | Critical |
| T-IMPORT-007 | localStorage quota exception on write | Old active state retained; prior persisted data unchanged where browser permits | Critical |
| T-IMPORT-008 | SecurityError on write | Old active state retained; explicit failure message | Critical |
| T-IMPORT-009 | Write succeeds, read-back fails | PERSISTENCE_UNCERTAIN; edits/export blocked; no success claim | Critical |
| T-IMPORT-010 | Restore attempt also fails | Degraded state remains explicit; block writes/export; require reload/reconciliation | Critical |
| T-IMPORT-011 | Oversized file and nested oversized fields | Rejected within documented limits; no browser freeze | High |
| T-IMPORT-012 | Imported HTML/script-like strings | Rendered as inert text; no script execution or DOM injection | Critical |
| T-IMPORT-013 | Imported URL with dangerous scheme | Rejected or rendered as plain text; never navigated automatically | Critical |
| T-IMPORT-014 | Save timestamp/reviewer spoofing | Imported attribution is not treated as authenticated approval | High |
| T-IMPORT-015 | Export after successful import | Export round-trip preserves schema version, source labels and IDs | High |
| T-IMPORT-016 | Reload after success/failure | Reload state matches the last confirmed durable state | Critical |

## 3. Evidence requirements

- T-DATA-ALIAS-001..007 require a fixture generated from all 15 checklist groups and all 47 current mismatch occurrences.
- T-IMPORT-001..016 require controlled storage adapters or browser test hooks that can deterministically simulate quota, SecurityError, read-back and restore failures. Do not monkeypatch production behavior in a way that changes user data.
- HTML injection tests must cover each dynamic HTML sink and each context (text/attribute/URL/CSS), not just one sample.
- A successful happy-path import does not close negative-path tests.

## 4. QAA-01 disposition

**TEST DESIGN ACCEPTED FOR IVV REVIEW; NOT RUN.** Current app source remains unchanged. Test cases cannot be reported as passed until implementation authorization, a deterministic test harness, exact-commit execution and independent verification exist.
