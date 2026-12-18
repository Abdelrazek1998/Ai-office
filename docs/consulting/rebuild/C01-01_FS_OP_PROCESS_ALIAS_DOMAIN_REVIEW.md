# FS-01 + OP-01 — Domain Review of Process Alias Proposal

**Task:** C01-01-DATA-02 review  
**Date:** 2026-12-19  
**Status:** CONDITIONAL ACCEPTANCE OF FIVE LEXICAL CANDIDATES ONLY; NO SOURCE CHANGE  
**Input:** `C01-01_DSA_PROCESS_ALIAS_AND_IMPORT_REMEDIATION_PROPOSAL.md`

## 1. Review principles

A process label is a process-scope descriptor, not a harmless display string. An alias must not collapse distinct steps, hazard contexts, control measures or industry applicability. A proposed match is not proof that the checklist itself is technically correct or standards-backed.

## 2. Lexical candidates

The following are accepted as same-wording separator variants for the purpose of preparing a controlled alias record, subject to exact original-label preservation:

| Source label | Proposed canonical option | Occurrences | Review decision |
|---|---|---:|---|
| خلط وعجن | خلط/عجن | 5 | ACCEPT LEXICAL ONLY |
| طبخ وتسخين | طبخ/تسخين | 2 | ACCEPT LEXICAL ONLY |
| بسترة وتعقيم | بسترة/تعقيم | 3 | ACCEPT LEXICAL ONLY |
| تبريد وتجميد | تبريد/تجميد | 1 | ACCEPT LEXICAL ONLY |
| طحن وغربلة | طحن/غربلة | 1 | ACCEPT LEXICAL ONLY |

The accepted lexical candidates cover 12 occurrences across five labels. They do not validate process applicability, checklist content, hazard analysis, CCP/OPRP classification or normative references.

## 3. Rejected automatic mapping

All other unmatched labels remain unresolved. Specific prohibitions:
- "تعبئة" cannot default to primary or secondary packaging.
- "تخزين" cannot default to raw material or finished product storage.
- "تبريد" cannot default to combined cooling/freezing.
- "تشكيل" cannot default to moulding.
- "تجهيز", "تحضير", "تقديم", "تتبيل", "عصر", "معالجة المياه", "تحبيب", "طباعة" and "قص" require scope clarification or a new canonical process.
- "خلط" cannot automatically become "خلط/عجن".

## 4. Operational acceptance criteria

Before any alias is consumed by the UI:
1. Each approved alias has a unique ID and explicit industry/product scope.
2. The original label remains available for audit trail and export.
3. Unresolved values remain visible with an explicit warning.
4. Filtering must not omit checklist groups or imply non-applicability.
5. An alias cannot change the technical meaning or evidence expectation of a checklist question.
6. Tests prove all 47 occurrences are accounted for, including the unresolved cases.

## 5. Department-head disposition

**CONDITIONAL ACCEPTANCE** of the five lexical candidates as proposals for the controlled alias register. The 21-label/47-occurrence mismatch is not closed because 16 labels remain unresolved and no alias registry has been implemented or independently accepted. No source changes authorized.

