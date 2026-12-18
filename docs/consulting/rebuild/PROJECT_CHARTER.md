# Project Charter — Food Safety Consulting App Rebuild

**Project ID:** FSA-REBUILD-2026-01  
**Owner:** Principal (user)  
**Delivery lead:** OP-01 (virtual role, session-based)  
**Executive authority:** GM-01; escalation through PCH-01  
**Branch:** `rebuild/consulting-app-from-zero`  
**Status:** Planning / Phase 1 only  
**Budget ceiling:** 0 SAR / 0 USD

## Purpose
Rebuild the consulting application as a professional, Arabic-first food-safety operations workspace. It must support establishment scoping, standards-aware inspection, evidence, NC/CAPA, controlled documents, reporting, and offline-first use. The product must be useful in real workflows, not merely visually impressive.

## Outcomes
1. Reliable, dependent filters that determine the applicable audit scope.
2. Inspection records with evidence and verified standard/version/clause references.
3. NC/CAPA workflow with evidence and independent effectiveness verification.
4. Real document authoring, revision, approval-state, preview and export workflow.
5. Traceable reports that do not overstate conformity or certification.
6. Safe local persistence, backup/restore and offline behavior.
7. A fully new dark visual system with purposeful 3D, professional avatars and contextual visual assets.
8. Responsive, accessible and performant experience from small mobile screens to desktop.

## Non-negotiable constraints
- Zero cost; no billing exposure, paid APIs, trials, subscriptions or metered services.
- No secrets or private factory data in the public repository.
- No invented standard clauses, requirements, evidence, metrics, factory layouts or test results.
- No deployment, merge, publication or irreversible external action without explicit approval.
- Preserve useful domain logic only after audit; replace the old visual interface.
- Core work must remain usable offline and without WebGL/3D support.
- Virtual roles are work-accountability structures, not autonomous background agents.

## Delivery model
Three phases of ten controlled work steps each. Hold a documented review meeting after steps 10, 20 and 30. No phase transition without evidence, review findings, decisions and assigned corrective actions.

## Scope boundaries
In scope: rebuild of the consulting application and supporting validation/documentation.  
Out of scope unless separately approved: paid cloud backend, live AI API integration, real-time multi-user collaboration, certification decisions, and publishing confidential customer/site information.

## Release definition
A release candidate is eligible only after all critical requirements pass, data migration and backup/restore are verified, browser tests pass at target viewports, independent review is closed or explicitly accepted, and the Principal approves release.

## Principal communication contract

The Principal is the product owner and evaluates the application as an end user; the Principal is not expected to select frameworks, libraries, hosting architecture, coding patterns or implementation details.

- Technical specialists debate options, validate current tools and licenses, test prototypes and document trade-offs internally.
- DSA-01 owns the technical recommendation; IVV-01 independently challenges feasibility and quality; IA-01 checks cost, privacy, licensing and governance; OP-01 checks operational fit; GM-01 resolves the internal recommendation.
- The Principal receives plain-language product decisions: what the user will experience, what problem it solves, what limitations remain, and whether any approval is required.
- Ask the Principal technical questions only when a user preference, legal right, budget, privacy boundary or irreversible product decision cannot be inferred safely.
- Do not shift routine technology selection or debugging decisions to the Principal.
- The Principal judges working screens and real workflows, not code terminology. Never claim "professional-grade" based on a technology name alone; demonstrate it through usability, visual craft, reliability, accessibility, performance and test evidence.
