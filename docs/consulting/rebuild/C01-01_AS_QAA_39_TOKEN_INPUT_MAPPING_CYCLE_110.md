# AS-01 + QAA-01 — 39 Direct innerHTML Token / Fixture Mapping at Exact Source SHAs

**Date:** 2026-12-19  
**Cycle:** C01-01 / Cycle 110 Step 03  
**Security owner:** AS-01  
**QA owner:** QAA-01  
**Department manager:** DSA-01 / IVV-01 (respective workstreams)  
**Independent reviewers:** INSP-SEC-06 / INSP-QA-07  
**Status:** STATIC TOKEN INVENTORY COMPLETE — INPUT-BOUNDARY / RUNTIME VALIDATION PARTIAL

## 1. Exact source baseline

| Source file | Blob SHA | Direct assignment tokens | Source lines |
|---|---|---:|---|
| docs/consulting/app.js | f667ed3b42ae35ab030f37857e13cdc7c653fd15 | 21 | 151, 212, 224, 230, 236, 243, 246, 324, 339 (4 tokens), 382, 386, 472, 478, 525, 533, 545, 547, 553 |
| docs/app.js | e8f73b9b4952ff1631b800f70752bb82e295efb3 | 10 | 20 (2), 22 (2), 24 (2), 26 (2), 28 (2) |
| docs/consulting/prototype/studio.js | 76be00e8ccb98c14238893dddc8af02f119e1211 | 8 | 30, 33, 35, 36 (2), 38 (2), 39 |
| **Total** | | **39** | **31 source lines** |

The counts are direct lexical \`.innerHTML =\` tokens. This is not a count of vulnerabilities and does not include every possible DOM sink.

## 2. Canonical consulting app — 21 tokens

| Token / fixture | Line | Render target and source fields | Preliminary context assessment |
|---|---:|---|---|
| CAN-01 | 151 | Filter option list; \`unique[].value/label\`, fixed caller placeholder | Dynamic option value/label use esc(); verify placeholder call sites and select semantics |
| CAN-02 | 212 | Recent audit rows; audit id/org/industry/standard/date plus derived score | Record strings escaped; numeric score derived; source is LocalStorage audit records |
| CAN-03 | 224 | Insight status bars; fixed state labels and counts from audit question statuses | Fixed labels and derived counts; validate numeric bounds and state enum |
| CAN-04 | 230 | NC stage bars; fixed stage labels and counts from NC records | Fixed labels/derived counts; cohort denominator defect is separately recorded as C100-D01 |
| CAN-05 | 236 | Module picker; hard-coded modules id/name/description | Internal constants; validate module ID allowlist and static provenance |
| CAN-06 | 243 | Product/process picker options; select option values and text | esc() applied; source is existing select options and selected state |
| CAN-07 | 246 | Selected product/process chips; option text/value | esc() applied; values feed data attributes and labels |
| CAN-08 | 324 | FSSC V7 index cards; id/page/title/scope/paragraphs/subclauses/crossReferences | esc() applied; content remains normatively unverified; no standards accuracy claim |
| CAN-09 | 339 | Score statistics; yes/no/na/pending numeric counts | Numeric derived values and fixed labels |
| CAN-10 | 339 | Section tabs; section id/name and item counts | ID/name escaped; counts derived; active class is internal state comparison |
| CAN-11 | 339 | Question cards; question, references, clause/subclause, related clauses, FSSC values, evidence, IDs | Most dynamic strings escaped; helper-generated FSSC options require separate review |
| CAN-12 | 339 | Reference catalogue box; reference names and fixed verification messages | Reference names escaped; source library linkage and verification semantics need review |
| CAN-13 | 382 | NC audit select options; audit id/org/standard | esc() applied; source is local audit collection |
| CAN-14 | 386 | NC cards; description, grade, clause, owner, due, related clauses, evidence, CAPA fields and history | Full nested template review required; dynamic fields must each be context-escaped and status allowlisted |
| CAN-15 | 472 | CAPA advisor; title, severity, fields, warning, apply key | Text fields escaped; \`key\` must be constrained to known CAPA fields |
| CAN-16 | 478 | NC question select options; question id and section/question label | esc() applied; source is audit section/question records |
| CAN-17 | 525 | Document preview; \`docPreviewHTML(d)\` | Sink safety depends on every field and encoder inside docPreviewHTML; requires dedicated review |
| CAN-18 | 533 | Document list; type/revision/title/description/code/state/id | esc() applied; revision numeric; source is local document collection |
| CAN-19 | 545 | Document preview after save; \`docPreviewHTML(d)\` | Same helper dependency as CAN-17 |
| CAN-20 | 547 | Live document editor preview; draft title/code/type/state/approver/date and content fields | Same helper dependency; keystroke-driven preview increases exposure to imported/local values |
| CAN-21 | 553 | Report preview; \`reportHTML()\` | Requires review of all reportHTML interpolation and data lineage |

## 3. General app — 10 tokens

| Token / fixture | Line | Render target and source fields | Preliminary context assessment |
|---|---:|---|---|
| GEN-01 | 20 | Empty task-list placeholder | Fixed literal |
| GEN-02 | 20 | Task row; title, owner and done state from LocalStorage | title/owner escaped; done is boolean-derived fixed label |
| GEN-03 | 22 | Empty project-list placeholder | Fixed literal |
| GEN-04 | 22 | Project row; name, description and status from LocalStorage | name/description escaped; status selected through option value, verify allowlist |
| GEN-05 | 24 | Empty CAPA-list placeholder | Fixed literal |
| GEN-06 | 24 | CAPA row; title, cause, action, owner and status from LocalStorage | Text fields escaped; status must remain a fixed allowed option |
| GEN-07 | 26 | Audit list clear operation | Assigns empty string; no dynamic data |
| GEN-08 | 26 | Audit item row; static auditItems label | Label escaped; user note is assigned to textarea value property later, not this HTML string |
| GEN-09 | 28 | Empty document-list placeholder | Fixed literal |
| GEN-10 | 28 | Document row; title, code, reviewer and version from LocalStorage | Text fields escaped; version display escaped; status option value requires allowlist |

## 4. Prototype — 8 tokens

| Token / fixture | Line | Render target and source fields | Preliminary context assessment |
|---|---:|---|---|
| PROT-01 | 30 | Select reset; assigns empty string then uses createElement/textContent for options | Safe construction pattern for option text; no dynamic HTML in the assignment |
| PROT-02 | 33 | Scope summary; site, industry, facility, product, process, audit type and standard | Dynamic display strings escaped |
| PROT-03 | 35 | Requirement list; requirement id/area/text/status | **Open unsafe enum interpolation:** raw x.status enters class and statusLabels lookup; explicit allowlist required |
| PROT-04 | 36 | Empty requirement detail placeholder | Fixed literal |
| PROT-05 | 36 | Requirement detail; id/text/area/standard/clause/verification and evidence | Display fields escaped; inspect remainder of template for all dynamic segments |
| PROT-06 | 38 | Empty CAPA list placeholder | Fixed literal |
| PROT-07 | 38 | CAPA cards; title/id/source/stage/closed state and progress classes | Text fields escaped; stage/class enum mapping needs explicit bounds/allowlist |
| PROT-08 | 39 | CAPA edit modal; id/title/containment/cause/action and other form values | Values escaped into textarea/text contexts; verify every field and modal lifecycle |

## 5. Cross-cutting source/input boundaries

- Canonical and general app records are read from LocalStorage; stored values must be treated as untrusted, including data previously written by the app.
- Import JSON is a direct external input boundary and can populate audits, NCs and documents.
- User-entered form fields feed local records and later render paths.
- Prototype state is persisted locally; tampered or malformed storage can bypass assumptions about internal enum values.
- Hard-coded question banks and FSSC index records are source-controlled constants but are not verified normative content.
- DOM text/attribute/class/URL contexts require different validation/encoding; HTML escaping alone is not a universal defense.

## 6. Remaining verification

1. Review full function bodies for CAN-14, CAN-17, CAN-19, CAN-20, CAN-21 and PROT-05/07/08.
2. Resolve every fixture to the exact user/import/storage field and route trigger.
3. Confirm fixed enum allowlists for status, grade, module, CAPA stage and apply keys.
4. Review URL handling separately; this inventory covers innerHTML only.
5. Create deterministic synthetic fixtures and isolated runtime assertions only after cost/isolation gates.
6. Independent security review must challenge the token map; QA must confirm fixture-to-token mapping.

## 7. Disposition

**STATIC TOKEN INVENTORY COMPLETE: 39/39. INPUT-BOUNDARY VALIDATION PARTIAL. SECURITY HOLD. QA NOT RUN.** No source remediation, harness execution, hosted CI, security clearance or release approval is claimed.
