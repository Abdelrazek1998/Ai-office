# UX-AR-01 Employee Packet — Source Citation and Stale-State Requirements

**Date:** 2026-12-19

## User-facing source states

- VERIFIED CURRENT: source publisher, edition, retrieval date and locator checked.
- VERIFIED HISTORICAL: valid for a historical assessment snapshot; not recommended for new assessments.
- OUTDATED: a newer publisher source exists; new normative use blocked pending review.
- UNVERIFIED: source identity or locator not confirmed.
- RIGHTS RESTRICTED / UNKNOWN: link-only; no text reproduction.
- ACCESS UNAVAILABLE: publisher source could not be reached at last check.
- METADATA ONLY: publisher confirms document identity/status, not full clause content.

## Interaction requirements

- Every citation opens the exact publisher source and shows edition/locator.
- Stale/unverified states must be visible before a user starts or submits an inspection.
- Keyboard users can reach source details, open links and return without losing form state.
- No color-only state indication; text label and icon/state description required.
- Screen reader announcement must include source title, version and status.
- Offline mode must not imply current verification; display last verified date.

## Acceptance boundary

No live UI or accessibility test was run. C100-D05 and C100-D09 remain open. This packet is a design requirement, not a validated interface.
