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


## Implementation log — 2026-12-18
- Files changed: DESIGN_REBUILD_BRIEF.md, PRODUCT_MEMORY_LEDGER.md, design-system/tokens.css, app.css, index.html, app.js, sw.js.
- Design brief commit: d9b5e910a33a4b584f8b80081430a62d75bfc508.
- Initial memory ledger commit: f841f4d87549386d77548cd3738394c4d50ce842.
- Tokens commit: 46750a5d63b5347fc2d69c137919af7b96b1250c.
- Main visual system commit: 740902dd05b742c65dc4f3c56446d851555f4509.
- Service worker v9 commit: e4dec1f672b568af2ef79d837ccad1600bc7dbe1.
- Live insight markup commit: b98efc04ed7740237018696bc5afde34e8070fca.
- Data-driven insight logic commit: 6defa5dd75df9ec660cd396e2615b90905b7d2d2.
- Insight component styling commit: b673dca53ff47394b00f73a5b8b5440c5666cf2b.
- Service worker v10 commit: 5a935f49000023f314580572213ec344f8a527b0.
- Verified: source files re-read; CSS brace counts balanced before insight styling; no duplicate HTML IDs; new insight IDs are present in markup; visual metrics are calculated from local db records and do not use invented sample counts.
- Not verified: browser execution, responsive visual rendering, keyboard walkthrough, real offline reload, Pages deployment. Latest Actions lookup returned no runs for the earlier service-worker commit.
- Next: inspect all page templates and behaviors, address accessibility and workflow gaps, then run the strongest available static and deployment checks.

## Update protocol
After each completed step append: date, files changed, commit SHA, what was verified, what remains unverified, and the next gate. Never rewrite a pending item as complete without evidence.
