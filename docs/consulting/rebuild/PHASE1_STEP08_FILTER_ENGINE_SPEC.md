# Phase 1 — Step 08: Dependent Filter Engine Specification

**Owner:** DSA-01  
**Product review:** OP-01 / PM-01  
**Test owner:** IVV-01

## 1. User-facing filter hierarchy

The product filter model must follow the actual audit scope and not the accidental order of legacy form controls:

1. Food-chain activity / industry / category.
2. Establishment-specific product families.
3. Processes, production lines and relevant process stages.
4. Standards and source editions.
5. Applicable requirements / audit modules.
6. Assessment state, finding state, owner, date and evidence filters for operational review.

Some dimensions are cross-cutting rather than strict parent-child filters (e.g. standard edition, status, owner and date). The UI must make those distinctions clear.

## 2. Dependency rules

| Parent change | Recompute | Invalid child selection behavior |
|---|---|---|
| Industry/category | Product catalogue, process choices, sector PRP options and applicable references | Remove incompatible products/processes/references; explain what was cleared |
| Product | Compatible processes, hazards/applicability and requirement set | Remove processes and requirements no longer applicable |
| Process/line | Equipment, process-specific controls, relevant requirement set | Remove incompatible process-specific selections |
| Standard/edition | Requirement catalogue and clause mapping | Keep historical audit snapshot; new audit scope uses selected edition |
| Audit module | Visible requirement groups | Do not delete prior assessment data; hide only from the current view if excluded by scope |
| Date/status/owner | Visible audit/finding list | Filter result set only; never mutate saved audit data |

## 3. Filter behavior contract

- Search spans only the active scope and supported fields: establishment, products, processes, reference names/clauses, requirement text, evidence text, finding description and document metadata.
- Filters are composable; changing one dimension must preserve other still-valid selections.
- If a selection becomes invalid because a parent changed, clear it explicitly and announce the change.
- Counts must state what is counted (audits, requirements, findings, documents) and update from the same filtered dataset shown to the user.
- Empty results explain which active filters are restricting the view and offer one reset action.
- Invalid date ranges are rejected without changing the last valid filter state.
- Reset restores default filter state but does not delete or modify records.
- Saved filter presets are local and clearly marked as device-local.
- Sharing a filter copies filter criteria only, never establishment names, evidence or personal data.
- Mobile filter panel is collapsible, but active filter count and reset remain discoverable.
- Keyboard and screen-reader labels must identify filter purpose and dependencies.

## 4. Legacy implementation risks observed in source

- Legacy global filters are stored in LocalStorage under a separate key.
- Industry, section, product and process options are rebuilt from existing audits and the setup form's product/process option lists, rather than a single normalized catalogue service.
- The filter application calls several render functions directly, coupling filter state to UI rendering.
- Search behavior for audits/findings/documents is not perfectly symmetric; document filtering currently focuses on text search and does not apply every audit-specific dimension.
- A section filter and product/process filters have dependencies, but their current ordering and available options should be revalidated against the actual domain model.
- The filter code is embedded in the large app.js module and uses direct DOM selectors.

These are refactor targets, not proof that every user-visible filter currently fails.

## 5. Required automated test matrix

| Test ID | Scenario | Expected result |
|---|---|---|
| FIL-001 | Select category with valid and invalid product options | Only valid products offered |
| FIL-002 | Change category after selecting product/process | Invalid children cleared and announced |
| FIL-003 | Select product, then process | Only compatible processes offered |
| FIL-004 | Change standard edition in a new audit | Correct requirement set loads; prior audits remain unchanged |
| FIL-005 | Apply multiple filters | Visible records satisfy all active predicates |
| FIL-006 | Search clause and evidence text | Matching records appear in relevant view |
| FIL-007 | Search documents | Document results update without leaking unrelated records |
| FIL-008 | Empty result set | Clear empty state and reset available |
| FIL-009 | Reset filters | All records return; saved data unchanged |
| FIL-010 | Invalid from/to range | Change rejected and last valid state preserved |
| FIL-011 | Save and reload filter preset | Device-local preset restores safely |
| FIL-012 | Share filter criteria | No establishment or evidence content is copied |
| FIL-013 | Mobile viewport | Controls remain usable without horizontal overflow |
| FIL-014 | Keyboard-only operation | All controls reachable, labeled and operable |
| FIL-015 | Scope filter change after assessment | Existing assessment history remains intact |

## 6. Step 08 acceptance

- [x] Product hierarchy separated from cross-cutting operational filters.
- [x] Parent/child invalidation and historical-data rules defined.
- [x] Legacy risks documented without assuming failures.
- [x] Automated test scenarios specified.
- [ ] Engine implementation and test execution: build/verification phases.
