# AS-01 — Current-HEAD Reachability and Sink Count Revalidation

**Date:** 2026-12-19  
**Cycle:** C01-01 / Cycle 90 Step 03  
**Employee owner:** AS-01  
**Department manager:** DSA-01  
**Independent reviewer:** INSP-SEC-06  
**Status:** STATIC READBACK — SECURITY HOLD

## Exact current branch readback

Branch: rebuild/consulting-app-from-zero

| Source | Current blob SHA | Direct innerHTML assignment count | Reachability evidence |
|---|---|---:|---|
| docs/app.js | e8f73b9b4952ff1631b800f70752bb82e295efb3 | 10 | docs/index.html loads app.js |
| docs/consulting/app.js | f667ed3b42ae35ab030f37857e13cdc7c653fd15 | 21 | docs/consulting/index.html loads app.js |
| docs/consulting/prototype/studio.js | 76be00e8ccb98c14238893dddc8af02f119e1211 | 8 | docs/consulting/prototype/index.html loads studio.js |

Total: 39 direct innerHTML assignments across three source files. Counts were obtained by lexical pattern count of direct .innerHTML assignments; they are not proof of safe/unsafe behavior and do not cover computed sinks or every indirect DOM API.

## Reachability and finding status

- General app, canonical consulting app and prototype each have repository HTML entry points.
- The prototype raw x.status class interpolation remains a concrete unsafe pattern from the earlier source review.
- No source remediation has been applied.
- No current browser runtime or production deployment status is inferred from repository reachability.

## Remaining evidence required

1. Re-read all 39 assignment contexts at exact execution commit.
2. Map each dynamic value to source and encoder/validator.
3. Confirm URL scheme validation separately from HTML escaping.
4. Check all HTML entry points, service worker references and navigation paths.
5. Execute isolated fixtures only after harness implementation and approval.

## AS-01 disposition

**STATIC READBACK ACCEPTED; SECURITY HOLD.** No SAST/DAST, dynamic test, exploitability confirmation, source fix or production security clearance.
