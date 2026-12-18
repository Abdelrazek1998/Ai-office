# Repository Reconciliation Plan

**Date:** 2026-12-18  
**Canonical target:** `Abdelrazek1998/Ai-office`  
**Reference/source repository:** `Abdelrazek1998/Office-ai`

## Verified state

- `Ai-office` is reachable and write access is verified.
- The target contains a partial set of governance and role files, including OFFICE_CHARTER.md, AGENTS.md, ROSTER.md, selected role charters, and ZERO_COST_POLICY.md.
- The target now also contains KM-01 continuity controls and the activity/handoff ledger.
- `Office-ai` contains the developed AI Office baseline, including role definitions, workflows, FSSC 22000 V7 workstream, dashboard, design system, upstream skills register, and the mandatory zero-cost policy.
- Read and write access to both repositories was verified in this review by creating and reading back this plan file.

## Migration rules

1. Preserve `Ai-office` as the canonical target because it is the repository identified in the prior project instructions.
2. Treat `Office-ai` as the source of existing work until the migration is complete and verified.
3. Do not delete, rename, or overwrite source files in either repository during migration.
4. Migrate in small batches; after each batch, fetch the target files and compare their contents.
5. Keep public-repository hygiene: no factory confidential records, personal identifiers, passwords, tokens, or private operational evidence.
6. Enforce the zero-cost policy: no paid APIs, subscriptions, metered services, card-required trials, paid hosting, or potentially billable cloud resources.
7. Do not claim the target is fully migrated or operational until write access, file parity, and local dashboard checks are verified.

## Next execution sequence

- Continue the first governance/role batch by comparing all target files with the source and filling only confirmed gaps.
- Migrate governance and role files first.
- Migrate workflows, templates, office controls, and knowledge policies next.
- Migrate the FSSC 22000 V7 project documentation after checking for sensitive site-specific data.
- Migrate the static dashboard and design assets last; validate links, role counts, and JavaScript syntax.
- Record a final parity checklist with any intentionally excluded files.

## Current status — refreshed 2026-12-18

**PARTIAL MIGRATION — NOT COMPLETE.** Live recursive Git tree comparison:

- Canonical target `Ai-office`: 76 tracked files.
- Reference source `Office-ai`: 65 tracked files.
- Shared paths: 60; 32 byte-identical blob contents; 28 have intentional or unreviewed differences.
- Source-only paths: 5.
- Target-only paths: 16.

**Four source-only FSSC files are withheld from direct migration pending privacy-safe rewrite:**
1. `FOOD_CHAIN_CATEGORY_ASSESSMENT.md` contains user career-context and site-location references.
2. `PROJECT_BRIEF.md` contains user professional-history and location context.
3. `OPS-001_OPERATIONAL_REVIEW.md` names an employer and describes a specific operational incident.
4. `PROVISIONAL_PRODUCTION_LINE_LAYOUT_MODEL.md` names an employer/site and repeats the incident and site-specific line details.

These files were inspected in the source repository. They must not be copied verbatim into the public target. Any future sanitized replacement must remove employer identity, incident details, personal career context and unverified site-specific assertions while preserving only generic reusable methods. No such replacement has been created in this review.

The fifth source-only path, `TEST_WRITE_ACCESS.md`, is a temporary write-test artifact and is intentionally not migrated.

**Target-only paths** include the continuity ledger, IA-002/IA-003 review and CAPA records, laboratory plan/matrix/forms/source register, validator/tests, IVV-002 report, quality-review template and migration record. These are not source parity defects; they are target-side additions.

**Privacy correction:** the public laboratory master plan's user-history-derived product-family examples were removed and replaced with an explicit statement that no site product family is confirmed. The public principal profile and career-advisor charter were previously sanitized. No private site evidence is authorized for this repository.

**Live parity refresh — 2026-12-18:** A fresh recursive Git tree comparison of both `main` branches found 76 target blobs, 65 source blobs, 60 common paths, 30 identical blobs and 30 differing blobs. This supersedes the prior 32-identical / 28-different snapshot. The changed-path list was captured for controlled semantic reconciliation; no source files were copied or overwritten during this check. A first-pass content comparison of AGENTS.md, OFFICE_CHARTER.md and README.md confirms that target-side changes are intentional governance/continuity enhancements rather than missing source content. The target AGENTS.md and README.md now explicitly enforce KM-01 continuity and evidence-backed handoffs; OFFICE_CHARTER.md adds an independent-review quality gate. Remaining 27 changed paths still require semantic review.

**Next gate:** IA-003 first-pass desk review is complete for all review-eligible target files. Obtain independent human review of IA-003 and IA-01-authored review records; reconcile target-only additions and all 28 changed common paths; then prepare a privacy-safe migration decision. Do not claim full migration or start another dashboard/FSMS build until these gates and Principal approval are satisfied. Public deployment remains unapproved.
