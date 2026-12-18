# Repository Reconciliation Plan

**Date:** 2026-12-18  
**Canonical target:** `Abdelrazek1998/Ai-office`  
**Reference/source repository:** `Abdelrazek1998/Office-ai`

## Verified state

- `Ai-office` is reachable and its default-branch `README.md` currently contains only the repository title.
- `Ai-office` does not currently contain the known `employees/ROSTER.md` or `office/ZERO_COST_POLICY.md` paths.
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

- Write permission is verified; proceed with the first content migration batch.
- Migrate governance and role files first.
- Migrate workflows, templates, office controls, and knowledge policies next.
- Migrate the FSSC 22000 V7 project documentation after checking for sensitive site-specific data.
- Migrate the static dashboard and design assets last; validate links, role counts, and JavaScript syntax.
- Record a final parity checklist with any intentionally excluded files.

## Current status

**Planning only.** No files have yet been copied from `Office-ai` to `Ai-office` as part of this reconciliation.
