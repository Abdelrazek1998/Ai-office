# AS-01 — Static Source Security Review / C01-01

**Task:** C01-01-SEC-01 follow-up  
**Owner:** AS-01  
**Date:** 2026-12-19  
**Status:** STATIC SOURCE REVIEW ONLY — NOT A SECURITY CLEARANCE  
**Reviewers:** INSP-SEC-06, IA-01

## 1. Scope inspected

Canonical `docs/consulting/app.js` (104,511 characters at inspected branch state), specifically:
- LocalStorage load/save and normalization.
- JSON import/export and restore confirmation.
- Dynamic HTML rendering sinks (`innerHTML`).
- Escaping helper `esc()`.
- Audit reference verification display.
- Search/filter data handling.

No runtime exploit testing, browser execution, fuzzing, SAST/DAST or production testing was performed.

## 2. Positive controls observed

- `esc()` escapes ampersand, angle brackets, quotes and apostrophes.
- Most dynamic record values inserted into HTML templates are passed through `esc()`.
- Import limits file size to 10 MiB and caps audit/NC/document counts.
- Import requires arrays for audits, NCs and docs and presents a preview before explicit confirmation.
- `normalizeDB()` filters record shapes and constrains many strings/arrays; question references are reset to `needs-review` during normalization.
- The audit UI explicitly renders a warning that numeric references need checking against the controlled reference copy unless the field is verified.
- No `eval()`, `insertAdjacentHTML`, `outerHTML` or `DOMParser` use was found in the sampled source.

These are source observations, not proof that all input paths are safe.

## 3. Findings

| ID | Severity | Finding | Required action |
|---|---|---|---|
| AS-SRC-01 | High | Several `innerHTML` template sinks exist. Most dynamic values appear escaped, but all sinks and every interpolated value require a complete sink-to-source review. | Create exhaustive sink inventory; verify constants vs user-controlled values and add regression tests. |
| AS-SRC-02 | High | Import validates top-level arrays/counts and size, but no explicit versioned schema contract or checksum is evidenced in the inspected path. | Versioned schema validation, integrity metadata and malformed nested-object tests. |
| AS-SRC-03 | High | Confirm-import replaces in-memory `db` before calling `save()`. If save fails, the prior LocalStorage record may remain, but the active session has already switched to the imported object. | Stage normalized import separately; persist atomically or preserve old in-memory state on save failure; test quota/storage exception. |
| AS-SRC-04 | Medium | Import normalization caps lengths and strips/normalizes fields, but unknown keys and migration semantics need explicit review. | Document schema version and migration policy; test legacy and unexpected fields. |
| AS-SRC-05 | High | LocalStorage contains all audit data in the browser profile and is not encrypted or authenticated by the application. | Keep explicit local-only warning; avoid sensitive data on shared devices; do not call it a secure evidence repository. |
| AS-SRC-06 | High | Reviewer and owner values are text fields; no authenticated identity or permission enforcement. | Label role/name as attribution only; no claim of enforced independence. |
| AS-SRC-07 | Medium | Export is a direct JSON download; no integrity checksum or signed provenance is evidenced. | Add integrity/version metadata in a future approved architecture; user warning about exported sensitive data. |
| AS-SRC-08 | Medium | Service-worker cache behavior can retain old app assets after update. | Exact-HEAD offline/cache update and stale asset test. |
| AS-SRC-09 | Medium | Dynamic HTML sink audit is partial, not exhaustive. | Complete all sinks including report, docs, NC, selectors and reference catalogue before any security pass. |

## 4. Reference display integrity

- Canonical reference library declares `exactClauseMappingEnabled: false`.
- The app contains 62 PRP clause candidates, each tagged `needs-review`.
- The audit render path displays a message that numeric references need verification against the controlled source copy when not verified.
- `normalizeDB()` resets general reference verification to `needs-review` for imported audit questions.
- This is a positive guardrail, but exact display/export/report behavior must still be tested. No candidate may be promoted to verified without authorized source review.

## 5. AS-01 disposition

**PARTIAL / NOT CLEARED.** The static review found useful escaping and import safeguards, plus a potential active-session state consistency issue when save fails after import normalization. Do not run against real customer data. No changes to application source were made.

**Return path:** AS-01 findings → DSA-01 owner response and proposed fix plan → PM-01 plan check → OP-01 operational impact → INSP-SEC-06/IVV-01/IA-01 retest → Board → GM-01.
