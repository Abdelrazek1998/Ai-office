# AS-01 — Security Review of Refined Import Transaction Design

**Task:** C01-01-SEC-02 partial review  
**Date:** 2026-12-19  
**Status:** CONDITIONAL DESIGN REVIEW — NOT SECURITY CLEARANCE  
**Independent reviewer:** INSP-SEC-06 / IA-01

## 1. Security boundary

The import file is untrusted input. File size and top-level collection checks are useful but insufficient. Nested values, prototype-sensitive keys, unexpected types, oversized strings, duplicate identifiers and cross-record references require explicit validation. Imported text must remain text and must be escaped at every dynamic HTML sink.

## 2. Review of proposed controls

| Proposed control | Security assessment | Required detail |
|---|---|---|
| Parse into isolated candidate | ACCEPT | No candidate values may mutate live state before commit |
| Versioned schema | ACCEPT | Reject unknown future versions; define legacy conversion path |
| Nested schema validation | ACCEPT | Explicit allowlist of keys/types/enums and maximum lengths |
| Duplicate ID rejection | ACCEPT | Unique within each entity collection; do not silently regenerate |
| Orphan reference validation | ACCEPT | Reject or quarantine with user-visible repair; never silently drop |
| Single-key LocalStorage write | CONDITIONAL | LocalStorage is not a secure transactional database |
| Read-back verification | ACCEPT WITH LIMITS | Parse/validate readback; does not guarantee future durability |
| Persistence-uncertain state | REQUIRED | Block mutation/export until reload/reconciliation |
| Rollback previous blob | CONDITIONAL | Restoration can fail; never claim guaranteed rollback |
| Diagnostic logging | REQUIRED LIMIT | Never log evidence text or full imported blob |

## 3. Additional threat controls

1. Use plain JSON parsing; do not merge imported objects into privileged prototypes or executable configuration.
2. Normalize to a newly constructed allowlisted object; avoid retaining unknown properties through broad object spread for untrusted imports.
3. Ensure every interpolated string reaches a context-appropriate encoder. HTML text, attribute, URL and CSS contexts require different handling.
4. Reject dangerous URL schemes in any imported link-like fields; prefer plain text where links are not required.
5. Do not trust imported timestamps, reviewer names or approval fields as proof of identity or authorization.
6. Do not let imported role labels bypass reviewer separation.
7. Consider storage quota and browser SecurityError as expected failure modes, not exceptional impossibilities.
8. Clear candidate objects from application state after failed import; avoid exposing partial candidate data.
9. If read-back/restore fails, persist an explicit in-memory degraded state and block writes/exports until the user reloads and reconciles.
10. Add CSP and Trusted Types only after compatibility analysis; do not claim they exist now.

## 4. Security disposition

**CONDITIONAL DESIGN ACCEPTANCE.** The refined proposal is directionally safer than the current behavior, but no implementation or dynamic tests exist. AS-01 remains NOT CLEARED. The complete 21-sink review and exact sink-to-source proof are still required before any security pass. No code was changed.
