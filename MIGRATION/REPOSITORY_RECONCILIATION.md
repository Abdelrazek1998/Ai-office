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

## Current status

**PARTIAL MIGRATION — IN PROGRESS.** A subset of governance and role files is present in the target, and the memory/continuity controls have been added and read-back verified. The full source baseline has not been migrated. Existing files must be compared by content and SHA; do not infer that matching role files mean the complete office is present.
