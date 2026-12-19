# Board Hearing — C01-01 Cycle 170 / Step 10

**Date:** 2026-12-19  
**Branch:** `rebuild/consulting-app-from-zero`  
**Hearing baseline:** implementation code tested at `e53d5f9705d974f15fe16363ab2d58ae1399b351`; subsequent changes in this hearing are documentary only.  
**Chair:** PCH-01  
**Executive decision owner:** GM-01  
**Status:** HEARING COMPLETE; MATERIAL LIMITATIONS AND DISSENT RECORDED.

## 1. Decision before the Board

Determine whether Cycle 170's controlled local lifecycle implementation can be accepted with limitations, whether Cycle 170 can close, and what scope is authorized next. This is not a release or certification decision.

## 2. Evidence tabled

1. Cycle 170 Step 01–05 records: opening baseline, HR assignment/competence, D19 scan, lifecycle data model and UX workflow.
2. Step 06 implementation: local requirement revisions, change events, source editions, applicability decisions, draft-only audit links and source supersession impact.
3. Step 07 implementation: applicability capture with facility/audit snapshot reference, optional product/process text, status, rationale and evidence-reference fields.
4. Step 08 implementation: exact-revision audit link fixed as DRAFT_REFERENCE_ONLY, excluded from scoring and prohibited from setting pass/fail.
5. Step 09 QA/security review and CI evidence:
   - App Quality run 50439790526: SUCCESS at `e53d5f9705d974f15fe16363ab2d58ae1399b351`.
   - Requirement lifecycle invariant run 50439790543: SUCCESS at the same commit.
   - Toolchain/axe run 50439455914: SUCCESS; zero automated violations across six canonical route states at 390px and 1440px.
   - D19 scanner: 542/542 text-like files scanned; zero read errors; 142 overlapping lexical occurrences.
6. Exact branch HEAD at hearing opening: `a6e8b54c60e3c0df8974b7c872bc4940753451b7`.

## 3. Department positions

| Role / function | Position | Evidence and limits |
|---|---|---|
| KM-01 | PASS | Branch HEAD, Operating Board, continuity and GM records reconciled. Historical Cycle160 supplementary notes are explicitly classified as post-close notes, not Cycle160 steps. |
| HR-01 | PASS WITH LIMITATIONS | Virtual owner/manager/reviewer separation retained. No human hiring, credentials, competence or independent professional reviewer established. |
| RA-STD-01 / IA-01 | PASS PARTIAL | Full text-like scan completed with zero read errors. D19 remains OPEN for deployed Pages runtime, browser caches, LocalStorage, binary assets and external copies. |
| DSA-01 / FE-01 | PASS WITH LIMITATIONS | Revision lineage, migration, applicability, source editions and supersession controls implemented. Local-only; no authenticated or tamper-proof event store. |
| UX-AR-01 / UI-DS-01 | PASS WITH LIMITATIONS | RTL lifecycle workspace and audit warning rendered; axe-core zero automated violations in tested route/viewport matrix. User research, manual keyboard/screen-reader and full lifecycle journey remain outstanding. |
| AS-01 | CONDITIONAL PASS | Imported approval/rights/reviewer claims are downgraded; draft link constraints are enforced. No server authorization, authenticated actors, secure evidence storage or full penetration test. |
| OP-01 / FS-01 | PARTIAL | Site applicability is captured as a draft. Facility reference is currently an audit snapshot proxy; product/process are free text; no canonical facility/process model or actual site verification. |
| QAA-01 / IVV-01 | PASS FOR TESTED SCOPE | Syntax, schema/engine tests, browser regression, D19 scan, offline shell and desktop/mobile filter-collapse checks pass. Dedicated end-to-end lifecycle browser journey and lifecycle-bearing backup round-trip remain follow-ups. |
| PM-01 | ACCEPT WITH LIMITATIONS | The implemented scope matches the controlled local draft objective but does not close broader product readiness. |
| Independent Inspector Council | CONDITIONAL PASS / STOP FOR RELEASE | Accept local draft feature only. STOP/HOLD normative promotion, production use, scoring from draft links, multi-user evidence and public release. |
| PCH-01 | ACCEPT WITH CONDITIONS | Preserve defects, rights, competence, security, evidence and release boundaries; authorize next bounded cycle only. |

## 4. Material objections and dissent

1. **Human competence:** all role names remain virtual. No qualified human has approved the interpretations or applicability decisions.
2. **Data integrity:** browser storage and JSON backups are editable; no immutable audit log, signature or authenticated actor exists.
3. **Applicability model:** audit snapshot is a proxy for facility; product/process values are free text; line-level linkage is not implemented.
4. **Normative rights:** public metadata does not grant digital integration rights. ISO/BRCGS product-use permissions remain unresolved; Codex non-commercial licence does not clear commercial adaptation.
5. **D19:** text-like repository coverage is complete for the scanned commit, but deployed runtime and external consumers remain outside the scan.
6. **UX validation:** automated axe results do not replace user research or manual assistive-technology testing.
7. **Lifecycle test coverage:** engine invariants pass; a complete browser journey across create, revise, applicability, audit link, supersession and backup/restore is not yet proven.

No objection was withdrawn by inference. The Inspector STOP/HOLD for production release is preserved.

## 5. Board recommendation

**ACCEPT WITH LIMITATIONS** the Cycle 170 local draft workflow and its automated evidence. Recommend closing Cycle 170 and authorizing Cycle 180 on the same isolated rebuild branch, focused on facility master data, full lifecycle end-to-end tests, lifecycle backup/restore, security, manual accessibility and D19 runtime scope.

**RELEASE HOLD** remains mandatory. No merge, deployment, public replacement, main-branch change, paid service, API, billing, secret, account/permission/Pages/connector change is authorized.
