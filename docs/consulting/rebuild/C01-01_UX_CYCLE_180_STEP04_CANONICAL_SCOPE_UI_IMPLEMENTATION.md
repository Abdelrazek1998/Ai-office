# C01-01 Cycle 180 / Step 04 — Canonical Facility Registry and Audit-Context UI

**Date:** 2026-12-19  
**Owner:** UX-01 / FE-01  
**Contributors:** DSA-01, OP-01, FS-01, AS-01  
**Authority:** GM-C01-01-170-10  
**Branch:** `rebuild/consulting-app-from-zero`  
**Implementation baseline:** `8e9db56652f31450020f738288d79672e8c691ec`  
**Verified integration head:** `681b2cd294f538be1d432a1e0e28c36cbecc0a81`  
**CI:** [Run 50443116856](https://github.com/Abdelrazek1998/Ai-office/actions/runs/50443116856) — SUCCESS  
**Status:** ACCEPTED FOR THE TESTED LOCAL WORKFLOW; MASTER-DATA ADMINISTRATION STILL PARTIAL

## 1. Delivered interface

The Arabic RTL lifecycle workspace now provides local create-and-select controls for:
- organization/company;
- facility/site;
- facility scope;
- product family;
- product;
- process;
- production line and its process relationships.

It provides audit-context capture against an existing audit, facility, optional registered scope, and selected products/processes/lines belonging to that facility. The context stores a point-in-time display snapshot and stable entity IDs.

The applicability workflow uses the selected audit context and only offers product/process/line entries captured in that context. The lifecycle engine validates canonical IDs against the context and exact audit/facility relationship. Decisions remain `not-reviewed`; draft audit links remain `draft-reference-only`, excluded from scoring, and unable to set pass/fail.

## 2. Boundaries retained

This is not yet a complete master-data administration console:
- existing entities cannot yet be amended through a governed edit workflow;
- no controlled inactivation/archive workflow;
- no searchable registry listing/detail and review queue;
- no authenticated reviewer identity or approval evidence;
- one audit context per audit remains the current engine constraint;
- scope remains optional at context creation; no default is inferred.

The registry and snapshots remain browser-local, editable and non-tamper-proof. Imported approval/review claims are discarded; normalized registry review state is forced to `not-reviewed`.

## 3. Corrective selector defect

The audit selector was reconstructed during lifecycle rendering, and the selected audit was restored only after context filtering. This could display contexts for the wrong audit.

Corrected by restoring the selected audit before deriving its context list. A source-level regression assertion verifies the ordering. The integrated browser run at the verified head passed the audit-context create/select workflow.

## 4. Acceptance evidence

Run `50443116856` passed at exact head `681b2cd294f538be1d432a1e0e28c36cbecc0a81`:
- JavaScript syntax validation;
- requirement and lifecycle data-contract smoke tests;
- facility registry engine/schema tests;
- D19 scan: 558/558 text-like files, zero read errors, 147 lexical matches;
- browser regression;
- HTML hooks, CSS structure and offline cache checks;
- desktop/mobile workspace-filter collapse contract.

The browser regression covered canonical entity creation, audit-context snapshot, requirement revision, canonical applicability, draft-only audit link, source edition supersession and impact review, and lifecycle data preservation through backup/restore. The test also retained hostile-backup sanitization and legacy-backup normalization coverage.

D19 lexical counts: obsolete workspace URL 8; obsolete PDF name 9; Codex DOI 26; CXC identifier 80; suspect locator 19.11.3 = 24. Matches are lexical indicators, not automatically defects. Deployed runtime, browser cache, LocalStorage, binary assets and external copies remain outside this scan.

## 5. Disposition

Step 04 is accepted for the tested local create/select workflow only. It does not close the inspector's master-data administration, scope-optional or one-context-per-audit findings. Cycle 180 remains open and release hold remains in force.
