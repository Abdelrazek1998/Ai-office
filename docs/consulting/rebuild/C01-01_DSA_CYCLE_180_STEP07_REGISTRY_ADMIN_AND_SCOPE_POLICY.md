# C01-01 Cycle 180 / Step 07 — Safe Registry Administration and Explicit Scope Policy

**Date:** 2026-12-19  
**Owners:** DSA-01 / FE-01 / UX-01  
**Implementation head:** `ecfd3062b72337b09d77a43824e5b3d79983f865`  
**App Quality:** [Run 50443800753](https://github.com/Abdelrazek1998/Ai-office/actions/runs/50443800753) — SUCCESS  
**Lifecycle invariants:** [Run 50443800767](https://github.com/Abdelrazek1998/Ai-office/actions/runs/50443800767) — SUCCESS  
**Status:** ACCEPTED FOR THE TESTED LOCAL CONTROLS; HUMAN REVIEW GOVERNANCE REMAINS OPEN

## 1. Registry edit and status controls

Added engine operations:
- `updateEntity`: edits only supported descriptive/metadata fields, retains stable entity IDs, revalidates the resulting registry relationships, and updates the local timestamp.
- `setEntityStatus`: supports active, inactive and archived states. The UI exposes reversible active/inactive status; archived is terminal at the engine layer and is not exposed as a UI action.
- Parent-child safeguards prevent inactivating an organization with active facilities, a facility with active child records, a product family with active products, or a process referenced by active lines.
- No hard-delete operation was added.
- Historical audit-context snapshots are not rewritten when a master entity is renamed or inactivated. Historical applicability validation accepts an existing referenced entity even if it later becomes inactive; new decisions still require active entities.

The UI provides entity selection, name/code/description editing, and activate/deactivate controls. It clearly states that records remain unreviewed and that the local workflow does not provide a human approval or verification claim.

## 2. Multiple audit contexts

Removed the former one-context-per-audit restriction. A single audit may now hold multiple explicit facility contexts, each with its own context ID, facility ID, optional scope and point-in-time snapshot. Applicability selection filters by audit and lets the user select the intended context; contexts are not merged.

## 3. Explicit scope basis

Added a derived `scopeBasis` value:
- `registered-scope` when a registered facility scope is selected;
- `facility-wide` when no narrower scope is selected.

The basis is normalized from the actual scope ID rather than trusting imported claims, stored on audit contexts and applicability decisions, declared in schemas, and displayed in the UI. Facility-wide context labels explicitly warn that they do not establish applicability to a narrower sub-scope. No scope is inferred.

## 4. Verification evidence

At exact implementation head `ecfd3062b72337b09d77a43824e5b3d79983f865`:
- App Quality run `50443800753`: SUCCESS — syntax, data-contract smoke tests, D19, Playwright browser regression, HTML/CSS/offline checks and desktop/mobile filter-collapse checks.
- Lifecycle invariant run `50443800767`: SUCCESS.
- Browser tests cover two contexts under one audit, facility-wide and registered-scope UI labels, metadata editing, parent deactivation rejection, product soft-inactivation/reactivation, and preservation of historical snapshots.
- D19: 559/559 text-like files, zero read errors, 149 lexical matches (8 obsolete URL, 9 obsolete PDF name, 26 DOI, 80 CXC identifier, 26 suspect locator). Lexical matches are not automatically defects.

## 5. Boundaries and unresolved controls

- All registry data remains local, editable and not tamper-proof.
- There is no authenticated reviewer identity, independent review queue, digital signature, approval authority or verified evidence record. `reviewStatus` remains `not-reviewed`.
- UI edits are descriptive only; relationship IDs are not editable through the UI.
- No deletion or full audit trail of every metadata edit is claimed.
- Multi-context browser coverage uses controlled fixtures, not a representative real-site acceptance exercise.
- Manual screen-reader/assistive-technology validation remains outstanding.

## 6. Disposition

Step 07 is accepted for the tested local edit, status and scope/context controls. Do not represent local notes or statuses as human approval. Keep release hold and continue to independent inspector challenge before closing these findings.
