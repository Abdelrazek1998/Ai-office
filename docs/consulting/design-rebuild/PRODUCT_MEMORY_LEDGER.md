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


## Implementation log — continuation, 2026-12-18
- Additional source: Impeccable by pbakaus. Repository metadata checked: 127,866 stars, Apache-2.0. Selected upstream skill and reference guidance copied under `design-skills/impeccable/` with its license and attribution. It is reference material only; no upstream CLI, detector, or browser overlay is claimed installed or run.
- Impeccable source/reference commits: 74710a9d7636f7b5634501b48a065fb23bf43bb5 (README), 37076e439e4748fc2429bc5cf4023afdf283a663 (LICENSE), plus the six reference-file commits recorded in GitHub history.
- Navigation icon commit: aadacfb35d098d37f1e9749e5a27518d4e00f4ac; style commit: 0a09be8b0d986db3e38cc60e887d80a32ab89738.
- Mobile navigation and caption refinement: 88a79c5015b7fb641df38d85f619548ee7e77b57.
- Searchable product/process pickers: markup 3ba747d597627e18a76d1b8616807d5b024a93bc, wiring 5eef2445d99b4367674923b806ff979f5e7260fe, styling 1e4c34bdecd228f48d63171a42371bb2739f58c4.
- Setup form grouping: markup 244ec7ccd1377bdcc28b3e3c8889613a2decea85, styling 037f5e9a029027abe299ea505361f0ebb52c1eb9.
- Document authoring workspace: markup 4c597497eeccfc4987a5a491da5db37df7b697d4, implementation edc5bdf6cd603da9ccb6bf5ebd1620185a9296aa, styling 97140ea6c59f58a14bea4a3ee0de8f7ca7fc4a39.
- CAPA evidence gates and status history: markup 3281171a37b3bc3ba934b9471f73d12eafcfede1, logic 02f60b17db60193528806fc4edbae464efa71e6a, styling 4a5884a62d8019b49588dc4a63b3b6258bc1f732.
- CAPA edit workflow: markup 0de1c2da6edc50ad74fccb5b417f54ffee49f5da, logic 9d1d39b512fb8b263a5cff289b28dd5a0fc11196, styling 0bf1e8553aae1494e1ac5b5aaa3c7eae1272fe36.
- CI source quality workflow: initial 8a64da55da0cd0e48d087b6f2686aac344ec56fe; regex correction 04cd2d1b52a1fb6138ad1fb8d48db9689a1785f5. No Actions run was returned for these commits, so CI execution is not verified.
- Service worker cache currently fsco-shell-v19 after the latest app assets.
- Static source checks after the major additions: 111 HTML IDs, no duplicate IDs, no missing static JS ID selectors, no duplicate HTML attributes, CSS braces balanced (413/413 at that check), JS braces balanced (128/128 at that check), all required feature hooks present.
- Not verified: JS runtime execution, visual rendering, touch/keyboard interaction, browser console, offline reload, PDF printing, and Pages deployment. These require a real browser / successful Actions or Pages evidence.
- Next priority: validate all interactive flows in a browser; improve save-state/backup recovery and field-level validation; test legacy localStorage records and document/NC migration behavior.


## Consolidated stage status — 2026-12-18
- Stage 0 baseline inventory: complete for current HTML/CSS/JS/tokens/service worker and static hook inventory.
- Stage 1 information architecture: documented; page-level flows implemented in part, but the setup is grouped rather than a full wizard.
- Stage 2 art direction: Premium Industrial Editorial Console selected and applied; desktop/mobile screenshots reviewed.
- Stage 3 design system: semantic dark tokens and consolidated CSS applied. CI now checks 12 semantic color pairs against 4.5:1 contrast.
- Stage 4 shell: desktop/mobile navigation, inline SVG icons, local-save indicator and responsive navigation implemented.
- Stage 5 page work: home data visualization, searchable setup pickers, audit evidence binding correction, document authoring, CAPA editing and stage gates, backup/restore preview implemented.
- Stage 6 visualizations: live audit coverage and CAPA status distribution derive from local records; isometric SVG factory illustration uses interactive zone hotspots and restrained CSS perspective. It is not a true 3D scene.
- Stage 7 data/offline: local save timestamp, unsaved-change warning, backward-compatible document code normalization, restore normalization, and service worker fsco-shell-v28.
- Stage 8 QA: Playwright browser smoke suite and source checks passed in GitHub Actions run 50243556076 on source commit 016cdf009fd2b4d10d2ef83f87438a24bea0a17b. Tests cover setup/pickers, audit evidence, CAPA gates/edit, document editor, backup/restore, legacy backup normalization, 5 viewport widths, local persistence, offline reload and browser console/page errors.
- Static quality report: 118 HTML IDs, 99 static JS selector IDs, 450 balanced CSS blocks; no duplicate IDs or missing selector hooks; 12 contrast pairs checked.
- Playwright 1.66.1 is installed only in the CI runner; no runtime package, API, CDN or paid service was added.
- Team role assignment and sequential handoff rules are documented in TEAM_OPERATING_MODEL.md.
- Screenshot and test evidence are documented in VISUAL_QA_REPORT.md.
- Current source updates are committed. GitHub Pages publication is not verified; do not claim the public URL is current.
- Remaining: full field-level validation, complete multi-step wizard, licensed/versioned clause mapping, authenticated approval model, manual keyboard/screen-reader review, print/PDF QA, and verified Pages deployment.

## Update protocol
After each completed step append: date, files changed, commit SHA, what was verified, what remains unverified, and the next gate. Never rewrite a pending item as complete without evidence.

## Latest verification — 2026-12-18
- Added inline field-level validation: invalid required controls receive aria-invalid, an associated inline message and aria-describedby; errors clear when corrected.
- Added CI browser assertions for invalid-field feedback and recovery.
- Updated GitHub Actions to Node.js 24-compatible major versions: checkout v7, setup-node v7 and upload-artifact v7. Official setup-node guidance documents the Node 24-compatible v7 line. <https://github.com/actions/setup-node>
- Latest quality run: https://github.com/Abdelrazek1998/Ai-office/actions/runs/50243948650 — run 45, completed successfully.
- Latest tested workflow commit: 67b195441b1f0f12e428339f98b6275ba9cb6c47.
- Latest service worker cache: fsco-shell-v29.

## Accessibility and latest CI pass — 2026-12-18
- Inline validation now attaches an accessible error message to invalid required fields using aria-invalid and aria-describedby; the error clears when the field becomes valid.
- Browser test verifies keyboard focus visibility, prefers-reduced-motion behavior, and required-field error recovery.
- Latest successful workflow: https://github.com/Abdelrazek1998/Ai-office/actions/runs/50244151614 (run 46).
- Screenshot artifact from the same successful run: https://github.com/Abdelrazek1998/Ai-office/actions/runs/50244151614/artifacts/17203430634.
- CI uses checkout v7, setup-node v7, upload-artifact v7; Playwright remains CI-only.
- Runtime app cache: fsco-shell-v29.
