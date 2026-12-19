# UX-AR-01 / UI-DS-01 — Cycle 170 Step 05: Applicability and Audit-Link UX Specification

**Date:** 2026-12-19  
**Status:** IA / WIREFLOW SPECIFICATION COMPLETE; USER RESEARCH NOT PERFORMED.

## 1. Target tasks

The new journey must help a food-safety professional:
1. identify the actual facility, products, processes and production lines;
2. select a source edition and requirement revision;
3. understand whether applicability has been assessed for this facility/process;
4. record rationale and site evidence references;
5. link a draft requirement snapshot to an audit as a non-authoritative reference;
6. retain source/revision lineage if the requirement or source changes.

No customer interview, card sort, tree test or moderated usability session is evidenced. The flow is a domain-based hypothesis, not observed user research.

## 2. Proposed navigation

- Setup: facility → site → products → processes → lines.
- Library: sources and editions → requirements → revision history → applicability.
- Audit: select audit scope → attach draft requirement reference → inspect site evidence independently.
- NC/CAPA: if a finding is raised, it links to the audit evidence and exact requirement revision as contextual reference only; it does not inherit a pass/fail result from the draft.
- Reports: count draft references and unresolved applicability as workflow status only; never present them as verified coverage or compliance percentage.

## 3. Applicability decision flow

1. Select one facility (required).
2. Optionally select product, process and line.
3. Select exact requirement revision.
4. Choose one status: Not assessed / In scope / Out of scope / Conditional / Needs site evidence.
5. Enter rationale (required for a decision).
6. Add evidence references (optional, but required by policy before claiming a verified site-specific conclusion).
7. Record decision role and timestamp.
8. Human review remains pending unless a named competent reviewer and evidence exist.

No status is inferred from sector, product name or similar clauses. A decision for one facility does not propagate to another.

## 4. Audit-link interaction

- Link target is a specific revision snapshot.
- Link state is fixed to `DRAFT_REFERENCE_ONLY`.
- Prominent warning: “مرجع مسودة فقط — ليس معيار تفتيش معتمدًا”.
- Display source, edition, clause locator, interpretation revision and applicability state.
- Do not offer Pass / Fail / N/A controls on the draft-reference card.
- Do not include draft references in audit completion, compliance scores, NCR thresholds or management KPIs.
- If source is superseded or applicability needs evidence, show a visible warning and require review before any later authoritative use.
- If there are no approved criteria, show an explicit empty state; never substitute demo questions.

## 5. Screen states

| State | Required UI |
|---|---|
| No sources | Explain that no verified source edition is available; link to source register |
| No requirements | Explicit empty state; do not generate sample clauses |
| Draft | “غير معتمد” label, rights and verification blockers |
| Metadata only | “بيانات الناشر مسجلة فقط” — not clause verification |
| Superseded source | Warning and impact-review action; no silent remap |
| Applicability not assessed | “لم يتم تقييم الانطباق على هذا الموقع” |
| Needs site evidence | Show missing rationale/evidence references |
| Audit linked | DRAFT_REFERENCE_ONLY warning; excluded from scoring |
| Offline | Local-only saved state and pending sync explicitly not shown as cloud sync |
| Invalid / duplicate reference | Inline validation, preserve existing record, do not overwrite |
| Unsaved edits | Persistent unsaved indicator and safe discard/continue choice |

## 6. Accessibility / responsive criteria

- RTL-first, semantic headings, associated labels and fieldset/legend for grouped choices.
- Keyboard-only navigation for source picker, applicability status and audit link.
- Focus returns to invoking control after dialogs.
- Validation errors are announced and linked to fields.
- Warning is text, not color alone.
- Touch targets at least 44px where practical.
- No horizontal overflow at 320/360/390/tablet/desktop.
- Respect prefers-reduced-motion.
- Screen-reader review of expanded details, filter results, empty state and draft warning remains mandatory.

## 7. UX disposition

**PASS** for the proposed task flow and interaction requirements.

**NOT VALIDATED** by representative users or assistive-technology testing. Implementation must be independently reviewed and browser-tested in Steps 06–09.
