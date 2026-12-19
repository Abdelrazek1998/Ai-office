# INSP-SEC-06 — Independent Review of Whole-Repository Sink Inventory SEC-03

**Date:** 2026-12-19  
**Decision:** CONDITIONAL PASS FOR LEXICAL INVENTORY ONLY; SECURITY HOLD

## Evidence reviewed

- Exact tree at 14688fdf0c3417498b076168b4001acb1aebb2c3.
- Whole-repository lexical inventory of 15 HTML/JS/CSS files.
- Canonical app.js 21-sink inventory.
- Prior static source review and refined import security review.

## Findings

1. The inventory correctly distinguishes canonical app.js (21), docs/app.js (10) and prototype/studio.js (8), totalling 39 direct .innerHTML assignments.
2. The scanned patterns found no direct outerHTML assignment, insertAdjacentHTML, document.write, eval, new Function, srcdoc assignment or setAttribute inline-handler pattern in the scanned blobs.
3. The method is lexical and does not prove absence of indirect/computed sinks, event attributes embedded in HTML strings, DOM APIs used through aliases, unsafe URL navigation, CSS injection or browser parser edge cases.
4. The 10 sinks in docs/app.js and 8 in prototype/studio.js have not received complete sink-to-source/context review. Their status is inventory-only.
5. The canonical app.js inventory remains based on an earlier source snapshot; revalidation against the current source tree and all 21 assignments is still required.
6. The tree was complete for the listed file extensions at the inspected commit; this does not prove that all assets loaded at runtime are present in that tree or that external/browser extensions are irrelevant.
7. The proposed import design addresses key failure modes but no runtime fault injection, fuzzing, SAST/DAST or penetration test has occurred.

## Required actions

- AS-01: produce per-sink source, data provenance, output context and encoder proof for all 39 assignments.
- FE-01: confirm reachability/usage of docs/app.js and prototype/studio.js from the product navigation/build; classify active, legacy or demonstration.
- AS-01: scan HTML strings for inline event attributes and unsafe href/src values; review CSS/URL contexts.
- QAA-01: add isolated tests for imported script-like values, attribute-breaking payloads and dangerous URL schemes.
- IVV-01: independently verify exact-commit test evidence.
- INSP-SEC-06: review the complete sink-to-source matrix after remediation.

## Inspector decision

**CONDITIONAL PASS** for the lexical inventory only. Security remains **HOLD / NOT CLEARED**. No code change or release authorization.
