# AS-01 — Cycle 100 Exact Source-to-Sink Traceability Plan

**Date:** 2026-12-19  
**Cycle:** C01-01 / Cycle 100 Step 03  
**Employee owner:** AS-01  
**Department manager:** DSA-01  
**Independent reviewer:** INSP-SEC-06  
**Status:** PARTIAL STATIC MAPPING — SECURITY HOLD

## Exact source baseline

- Canonical script: \`docs/consulting/app.js\`
- Blob SHA: \`f667ed3b42ae35ab030f37857e13cdc7c653fd15\`
- Canonical entry: \`docs/consulting/index.html\`
- Entry SHA: \`363a707f57b185de1b7ddbcc737699c0eb36864a\`
- Prototype script SHA: \`76be00e8ccb98c14238893dddc8af02f119e1211\`

## Canonical app direct assignment locations

A fresh exact-blob lexical scan found 18 source lines containing direct \`.innerHTML =\` assignments in \`docs/consulting/app.js\`. Some lines contain more than one assignment; the prior lexical total of 21 direct assignment tokens is not contradicted by the 18 line count. The 21 token count remains a count, not a vulnerability count.

| Line | Sink family / context | Preliminary review |
|---:|---|---|
| 151 | Picker options | Dynamic value and label pass through esc(); placeholder is a fixed caller string but requires call-site validation |
| 212 | Recent audit rows | Audit fields escaped; score is derived numeric value |
| 224 | Insight status bars | Dynamic markup construction; inspect all labels/values and numeric bounds |
| 230 | NC stage chart | Dynamic stage labels and counts; inspect source and encoding |
| 236 | Module picker | Module IDs/names/descriptions are internal constants; fixed enum allowlist still required |
| 243 | Product/process picker | Values and labels escaped |
| 246 | Selected chips | Values and text escaped |
| 324 | FSSC reference index | Fields escaped; underlying normative content remains unverified |
| 382 | NC audit options | IDs, organization and standard escaped |
| 386 | NC list | Dynamic template; full nested interpolation review required |
| 472 | CAPA advisor | Title, severity and field values escaped; key values require fixed allowlist |
| 478 | NC question options | Dynamic option template; full field-by-field review required |
| 525 | Document preview | Depends on docPreviewHTML implementation and all content encoders |
| 533 | Document list | Dynamic fields escaped |
| 545 | Document preview after save | Depends on docPreviewHTML implementation |
| 547 | Input listener | Contains a render path; exact nested assignment count/context requires AST-level review |
| 553 | Report preview | Depends on reportHTML implementation and all data encoders |

The above table is a line-oriented locator, not a complete one-row-per-token mapping. The 21 individual token contexts still require AST/statement-level extraction and exact source-to-input tracing. Escaping evidence in selected lines does not establish whole-app safety.

## Prototype finding

In \`docs/consulting/prototype/studio.js\`, the requirement status class interpolation uses raw \`x.status\` in generated class markup. Status is currently drawn from an internal set in normal UI flow, but imported/tampered state and future changes require explicit allowlisting. No remediation was applied.

## Required safe remediation design

- Text nodes: use textContent.
- Attributes: set DOM properties/attributes after type and value validation.
- Class names: map enum values through a fixed object allowlist; unknown values use a neutral class.
- URLs: allowlist schemes and destinations independently from HTML escaping.
- Rich document preview: prefer DOM construction and text nodes; if rich HTML is necessary, use an approved sanitizer with explicit policy and test cases.
- Never trust localStorage/imported JSON merely because it was previously written by the app.

## AS-01 disposition

**PARTIAL STATIC REVIEW; SECURITY HOLD.** Complete token-level source trace, AST review, prototype safe-state remediation, independent review and dynamic isolated tests remain open. No code change, SAST/DAST or security clearance.
