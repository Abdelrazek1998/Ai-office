# AS-01 — Prototype Status Attribute Remediation Proposal SEC-05

**Date:** 2026-12-19  
**Status:** REMEDIATION DESIGN ONLY — NO SOURCE CHANGE  
**Owner:** FE-01  
**Security manager:** DSA-01  
**Independent reviewer:** INSP-SEC-06

## Finding

AS-PROT-01: docs/consulting/prototype/studio.js line 35 interpolates x.status raw into a class attribute. State is hydrated from LocalStorage. A malformed or tampered stored status can alter the attribute context. Static evidence does not prove exploitability, but the raw interpolation is unsafe and must be removed before the prototype is promoted or reused.

## Proposed remediation

1. Define a closed immutable status enum from the exact supported states in the prototype.
2. On hydration, validate status against the enum; invalid/missing values become a neutral invalid-state representation, not a class token.
3. Resolve class names only through a fixed enum-to-class map; never concatenate stored status into a class attribute.
4. Resolve visible labels through a fixed enum-to-label map; unknown values render a safe "غير محدد" state and trigger a local diagnostic code.
5. Ensure the class map is application-owned and cannot be overridden by imported state.
6. Validate all persisted record fields and size limits at the hydration boundary; do not rely on rendering-time escaping alone.
7. Do not trust imported reviewer, approval or timestamp labels as authenticated identity.

## Required tests

- Each valid enum maps to exactly one expected fixed class.
- Missing, null, number, object, array and unknown string statuses map to neutral state.
- Quote-breaking and markup-looking status strings cannot create attributes, elements or event handlers.
- Reload after tampered LocalStorage data preserves safe rendering and emits only an allowlisted diagnostic code.
- No arbitrary status value appears in className/class attribute.
- Run separately against prototype route in an isolated synthetic profile; preserve original user data.

## Reachability and risk

The prototype index.html directly loads studio.js, so the surface is reachable from a repository HTML entry point. This does not establish that the route is currently deployed, but it is not safe to call archived without route/deployment evidence. Treat as a remediation candidate before reuse or promotion.

## Disposition

**PROPOSED FOR FE-01 IMPLEMENTATION PLANNING ONLY.** No code edit or test run. Security HOLD remains until exact-commit remediation and independent tests.
