# C01-01 Cycle 180 / Step 04 — Canonical Facility Registry and Audit-Context UI

**Date:** 2026-12-19  
**Owner:** UX-01 / FE-01  
**Contributors:** DSA-01, OP-01, FS-01, AS-01  
**Authority:** GM-C01-01-170-10  
**Branch:** `rebuild/consulting-app-from-zero`  
**Implementation head:** `8e9db56652f31450020f738288d79672e8c691ec`  
**Follow-up corrective commit:** `bd37086031dafd0948ad9803589e77b950c14906`  
**Current verification candidate:** `0e468e518c83ee6f4ed0a4b41bde86cde14c0184`  
**Status:** PARTIAL UI IMPLEMENTATION; EXACT-HEAD CI PENDING

## 1. Delivered interface

The requirement lifecycle workspace now contains a local master-data form for:
- organization/company;
- facility/site;
- facility scope;
- product family;
- product;
- process;
- production line and its process relationships.

It also contains an audit-context capture form to select:
- an existing audit;
- a facility;
- an optional registered facility scope;
- products, processes and lines belonging to that facility.

The UI uses the facility registry engine, preserves stable IDs, rejects invalid cross-facility relationships, persists into the existing local database, and shows the review state as not reviewed. The audit context captures a point-in-time display snapshot.

The applicability workflow selects the audit context and only exposes product/process/line entries captured in that context. The lifecycle engine validates canonical IDs against the context and exact audit/facility relationship. Decisions remain unreviewed and do not become audit pass/fail criteria.

## 2. Current implementation boundary

This is a create-and-select interface, not yet a complete master-data administration console:
- no edit/update workflow for existing entities;
- no controlled inactivation/archive workflow;
- no searchable registry listing or detail view;
- no human review/approval queue;
- no canonical multi-site audit-context support (the engine currently permits one context per audit);
- no dedicated full browser journey test for create → context → applicability → draft link → source supersession.

The optional scope field permits creation of a context without a scope. That context can be used for facility-level references, but a clause applicability decision that requires a specific scope must carry the exact scope ID. No default scope is inferred.

## 3. Corrective UI defect found during source review

The audit selector was rebuilt during lifecycle rendering, but the selected audit value was restored after the context list had already been filtered. This could show contexts belonging to the first/default audit rather than the selected audit.

Corrected in commit `bd37086031dafd0948ad9803589e77b950c14906` by restoring the selected audit before deriving its context list. The service-worker shell cache was advanced from `fsco-shell-v67` to `fsco-shell-v68` in commit `450ac240fb251cb5d7eeda069f31239d7e2e0fb3`.

A regression assertion was added to `tests/requirement-lifecycle-facility-scope-smoke.js` to verify the ordering contract.

## 4. Acceptance evidence and limits

At implementation head `8e9db56652f31450020f738288d79672e8c691ec`, the CI run `50441564601` had passed:
- JavaScript syntax checks;
- requirement/data contract smoke tests;
- D19 repository scan.

Browser regression and remaining static/offline checks were still in progress at the last observed status. The corrective commits triggered a fresh workflow; run `50441726019` was queued at the last readback. Therefore no exact-current-head integrated pass is claimed.

## 5. Exit criteria

Step 04 remains partial until:
1. current-head CI passes after the selector-order fix;
2. browser tests cover create/select flows, keyboard operation and mobile layout;
3. registry records can be reviewed and safely amended/inactivated without destructive history loss;
4. representative multi-site and scope-variation journeys are validated;
5. all data remains clearly local, editable and unverified.
