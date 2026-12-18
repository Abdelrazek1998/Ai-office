# Operations Studio v2 — superseding design decision

**Date:** 2026-12-18  
**Status:** IMPLEMENTED ON REVIEW BRANCH; NOT MERGED OR DEPLOYED  
**Branch:** `redesign/operations-studio-v2`

## Principal direction
The previous dark industrial/editorial treatment was rejected by the Principal as visually unacceptable. This decision supersedes the earlier Premium Industrial Editorial Console and FIELDNOTES visual direction for the consulting application.

## New direction
Build a calm, light operational workspace:
- White work surfaces on a cool neutral canvas.
- Deep blue as the primary action/navigation signal; orange reserved for focus and attention; semantic green/amber/red only for status.
- Strong Arabic RTL typography and clear section hierarchy.
- Less decorative chrome; prioritize the next operational task, records, evidence and status.
- Remove the illustrative factory scene from the first-screen visual hierarchy; do not replace it with fake 3D, stock imagery or decorative avatars.
- Use compact, meaningful team-role disclosures only as supporting context.
- Mobile-first navigation and single-column task forms.

## Preservation and implementation boundaries
- Preserve the vanilla HTML/CSS/JS architecture, existing HTML IDs and JS selectors.
- Preserve localStorage schema, audit evidence, CAPA lifecycle, document authoring, reports, backup/restore and offline behavior.
- No external fonts, images, CDNs, runtime dependencies, paid APIs, subscriptions or remote services.
- Do not claim authenticated approval, cloud sync, background agents, certification authority or site-specific factory configuration.
- A new service-worker cache version is required when shell styling changes.

## Implemented on the review branch
- Replaced `docs/consulting/app.css` with a new visual system.
- Replaced semantic tokens in `docs/consulting/design-system/tokens.css`.
- Updated app identity and browser theme metadata in `docs/consulting/index.html`.
- Updated installed-app colors/name in `manifest.webmanifest`.
- Bumped service-worker cache to `fsco-shell-v31`.

## Verification status
- Source read-back: completed for changed files.
- HTML ID count: 118; no duplicate IDs.
- Static JavaScript ID selectors: no missing HTML hooks.
- CSS brace balance: 253/253.
- Semantic contrast calculations: 12/12 pairs must meet 4.5:1; recheck after token edits.
- Automated browser smoke tests and screenshot review: pending Actions run.
- GitHub Pages deployment: not requested or verified.
