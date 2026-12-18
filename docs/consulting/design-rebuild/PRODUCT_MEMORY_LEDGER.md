# Product Memory Ledger — Design Rebuild

This file is the continuity record for the redesign. Update it after every material decision or completed stage.

## Fixed user constraints
- User wants a truly professional, art-directed app, not a basic dashboard or a superficial palette change.
- Wants to inspect the app as a user, not read code.
- No paid APIs, subscriptions, CDNs, external fonts, or hidden costs.
- Preserve existing functions and local data.
- Arabic-first, RTL, mobile-first in practical use.
- Do not claim independent staff or background execution. Roles are coordinated review responsibilities.
- Do not claim a deploy or visual test without evidence.

## Approved design thesis
Premium Industrial Editorial Console: graphite / midnight teal, process-green accent, restrained brass, precise grid, editorial typography, technical diagrams and data-led visual hierarchy. The direction is selected as the target for implementation; it is not yet visually validated in a browser.

## Current known product behavior
- Local storage database variable: db, key name defined in app.js.
- Existing flows: setup assessment, audit item statuses/evidence/clause fields, NC/CAPA form and status, document cards/add, report print, JSON backup/restore.
- Existing factory annotations are illustrative and use data-factory-zone receive/process/pack.
- No cloud synchronization. Local device storage only.
- Existing document library entries are starter descriptions, not complete approved SOPs.
- Clause mapping is manual; unverified references must remain visibly unverified.

## Decisions and rationale
- Replace layered contradictory CSS with one coherent stylesheet rather than append another override layer. Reason: current cascade contains conflicting hard-coded light surfaces and text colors.
- Preserve app.js and current HTML data hooks during the first visual redesign pass. Reason: minimize data and behavior regression risk.
- Build diagrams as local inline SVG/CSS. Reason: offline support and no external dependency.
- Metrics must be derived from actual db state; never use fabricated sample numbers in live dashboard.

## Rejected approaches
- Merely darken the palette or increase card radius.
- Generic gradient-card admin dashboard.
- Stock photos as the main product identity.
- Decorative charts with invented values.
- Fake 3D or animated avatars that distract from audit tasks.
- Any paid/remote dependency.

## Stage tracking
- Stage 0 source inspection: started; key HTML/CSS/JS/tokens/manifest/service worker inspected.
- Stage 1 user journeys and information architecture: defined in DESIGN_REBUILD_BRIEF.md; needs implementation review.
- Stage 2 art direction: target selected; browser visual review pending.
- Stage 3 design tokens: existing tokens need consolidation.
- Stage 4–8: pending implementation and validation.

## Open risks / unknowns
- No browser viewport automation is available in the current workflow; visual QA may be limited to source inspection unless a browser runner is discovered.
- GitHub Pages deployment must be verified from Actions after commit.
- Existing localStorage migration must be avoided unless needed; no migration currently planned.
- FSSC / ISO clause mapping remains manual pending licensed source verification.

## Update protocol
After each completed step append: date, files changed, commit SHA, what was verified, what remains unverified, and the next gate. Never rewrite a pending item as complete without evidence.
