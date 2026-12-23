# TR-01 — Training & Capability Context Register

**Document ID:** AO-TR-CTX-001  
**Owner:** TR-01 — Training & Capability Development Manager  
**Supervisor:** HR-01  
**Coordination:** KM-01, GM-01, relevant technical role  
**Status:** DRAFT — initial baseline  
**Last reviewed:** 2026-12-23  
**Privacy classification:** Public-safe training methodology; no private personal data

## 1. Purpose

Develop and verify the practical capability of the AI-Office's virtual roles so they can produce better project outcomes. Training here means improving role instructions, reference knowledge, tool workflows, reusable methods, practical performance and review criteria. It does **not** mean retraining or changing the underlying model weights.

The objective is not to accumulate tutorials or prototypes. It is to prove that a role can independently complete a defined task during an active, tool-enabled session, within its permissions and constraints, and produce a reviewable deliverable.

## 2. Relationship with other roles

- HR-01 owns role architecture, workforce capability strategy and TR-01 supervision.
- TR-01 maintains the capability matrix, training plans, exercises, assessments and re-test evidence.
- KM-01 retrieves prior work, provides context/handoff briefs, controls durable records and records verified training outcomes.
- GM-01 assigns practical work, reviews deliverables and decides ACCEPT / REVISE / HOLD / ESCALATE.
- IVV-01 or another competent independent reviewer verifies assessment methods where needed.
- The Principal approves changes that affect cost, access, privacy, external commitments or other approval-gated boundaries.

TR-01 does not create roles or grant permissions. HR-01 must first establish a documented capability gap and check existing roles.

## 3. Training cycle

1. **Context:** receive the current KM-01 Context & Handoff Brief.
2. **Role analysis:** inspect the role charter, assigned task, existing evidence and acceptance criteria.
3. **Gap diagnosis:** distinguish knowledge gaps, tool limitations, missing permissions, unclear requirements and execution defects.
4. **Training design:** set one measurable competency, learning resource, practical exercise and pass/fail rubric.
5. **Practice:** complete a real, bounded task in a safe branch or sandbox.
6. **Assessment:** test output quality, factual accuracy, evidence, edge cases, security, privacy, cost and reproducibility.
7. **Review:** GM-01 or an independent competent reviewer records ACCEPT / REVISE / HOLD.
8. **Re-test:** correct failures and repeat the same acceptance criteria.
9. **Knowledge handoff:** submit actual work, tests, links, commit IDs, limitations and next steps to KM-01.
10. **Update:** KM-01 records only read-back-verified outcomes; HR-01 updates the capability matrix.

## 4. Competency status

Use these states; do not assign numerical proficiency without assessment evidence:
- **UNASSESSED:** no practical assessment completed.
- **FOUNDATION:** understands core concepts; practical execution not yet consistent.
- **PRACTICED:** completed a bounded exercise with recorded evidence.
- **VERIFIED:** passed defined acceptance criteria and independent review where required.
- **REASSESSMENT DUE:** tools, standards, dependencies or task scope changed.
- **BLOCKED:** missing access, evidence, environment or approval.

A successful CI run is evidence only for the tests and environment it actually exercised. It is not proof of production readiness or real-device compatibility.

## 5. Training priorities for AI-Office

### Priority A — Office operations and governance
- Task decomposition, owner assignment, acceptance criteria and risk tracking.
- Evidence labels and approval boundaries.
- Handoff discipline, action logs, decision records and no false completion claims.
- Distinguish a role prompt from an autonomous agent or background process.

### Priority B — Knowledge management and continuity
- Retrieval of relevant conversation context and repository state.
- Source-of-truth selection, version control, conflict handling and privacy-safe summaries.
- Structured closeouts, cross-role briefs and change control.
- Avoid storing credentials, sensitive personal data or confidential employer/site evidence in public Git.

### Priority C — Digital systems and engineering
- HTML/CSS/JavaScript fundamentals and existing project architecture.
- Responsive/mobile-first UI, Arabic RTL, keyboard and accessibility.
- API and data architecture, security, authorization and failure handling.
- Testing strategy, debugging, performance and lifecycle management.
- Free/open-source tool selection with zero-cost and no-billing-risk verification.

### Priority D — Specialist work and product-specific delivery
- Source quality and research verification.
- Food Safety Consulting Office application: understand its offline MVP architecture, local-only data model, generic checklist limitations, audit/NC workflows, privacy boundaries and validation needs. Never imply it provides cloud sync, AI judgments, multi-user access control or certification decisions unless separately implemented and tested.
- Independent validation and audit impartiality.
- Food-safety technical work only within controlled sources and confirmed site evidence.
- Role-specific training must not exceed the role's competence or authority.

## 6. Existing cinematic web practice stream

This is a separate capability-development stream, not the production AI-Office application.

| Prototype | Competency practiced | Evidence/status |
|---|---|---|
| P01 | Three.js cinematic hero | Implemented in learning branch; lab-only evidence |
| P02 | Scroll-directed 3D with GSAP/ScrollTrigger | Implemented in learning branch |
| P03 | GLSL image transition | Implemented in learning branch |
| P04 | Fixed-step particle simulation and refresh-rate consistency | Unit tests in learning stream |
| P05 | Raycaster interaction with keyboard equivalent | Implemented in learning branch |
| P06 | Arabic RTL composition | Implemented; real Arabic shaping/screen-reader validation remains outstanding |
| P07 | Integrated Arabic-first cinematic experience | Automated smoke tests; real-device/GPU validation remains outstanding |
| P08 | Product configurator with state model and resource lifecycle | CI run 50460603407 was the last known successful run in the prior training record; verify live before relying on status |
| P09 | Noor Atelier commercial lighting experience | CI run 50461057283 completed successfully; real-device/GPU and production checks remain outstanding |

Training record caveats:
- Chromium/SwiftShader metrics are not real GPU measurements.
- Emulated mobile viewports are not physical Android/iOS testing.
- Automated axe checks do not replace manual accessibility and screen-reader review.
- Arabic font shaping, bidi, touch behavior, real device thermal/memory behavior and long-session profiling require separate verification.
- Do not merge or deploy learning prototypes without explicit approval.

## 7. Required training record for each exercise

- Training ID and target role.
- Competency being tested.
- KM-01 context brief reference.
- Learning source and source date/version.
- Exercise brief and constraints.
- Acceptance criteria written before execution.
- Actual artifact and repository path.
- Tests run, environment, logs and results.
- Reviewer and review decision.
- Defects, rework and re-test evidence.
- Remaining limitations and reassessment trigger.
- KM-01 ledger entry and next-role handoff.

## 8. Prohibited training claims

- Do not claim model-weight retraining or permanent model specialization.
- Do not claim independent background employees, continuous monitoring or autonomous execution unless a real runtime is implemented and tested.
- Do not equate reading a reference, generating a prototype, or passing one smoke test with professional mastery.
- Do not add paid tools, paid APIs, card-required trials or billable infrastructure.
- Do not train against or publish confidential factory, employer, customer or personal data.

## 9. Immediate TR-01 work

1. Establish a baseline capability matrix for existing roster roles.
2. Identify overlaps between HR-01, CLA-01 and TR-01; keep user career coaching under CLA-01 and role capability training under TR-01.
3. Prioritize training from actual project defects and failed acceptance criteria.
4. Convert the next real AI-Office work package into a practical competency assessment.
5. Send each verified result to KM-01 for durable handoff and HR-01 for capability review.


## 10. Cinematic training transfer — AO-CINE-001

**Status:** DESIGN SPECIFICATION CREATED; product implementation HOLD.

- The P01–P09 learning stream is now mapped to concrete AI-Office product surfaces and engineering decisions in `projects/AI_OFFICE_CINEMATIC_INTEGRATION/IMPLEMENTATION_PLAN.md`.
- Transfer is selective: semantic DOM, Arabic RTL, explicit interaction states, coordinated motion, reduced-motion, resource lifecycle, progressive enhancement and real-device validation are adopted as engineering requirements.
- Heavy Three.js/GLSL effects are not approved as default UI. Any WebGL work is limited to an optional, lazy-loaded welcome/portfolio enhancement with a static fallback and full resource cleanup.
- The consulting application retains its separate FIELDNOTES identity and operational clarity; cinematic motion lessons may transfer, but the brand/theme must not be homogenized.
- The current IA-003 independent-review and Principal decision gates remain in force. No production UI code was changed under this training item.

**Next practical assessment:** After the portfolio gate is closed, DSA-01 must deliver the semantic dashboard shell and responsive component/state inventory first. IVV-01 independently verifies keyboard operation, RTL, reduced-motion, workflow regression and physical-device behavior. TR-01 records the artifact, exact tests, reviewer outcome and any re-test.


## ES-01 capability assessment — ES-TEST-001 — 2026-12-23

- **Role:** ES-01 Executive Secretary.
- **Training owner:** TR-01; **HR oversight:** HR-01; **delivery review:** GM-01; **continuity:** KM-01.
- **Competency tested:** evidence-faithful minutes, decision/action extraction, owner assignment, missing-data handling, approval boundaries and escalation.
- **Evidence:** `training/assessments/ES-TEST-001_EXERCISE.md` and `training/assessments/ES-TEST-001_OUTPUT.md`.
- **Result:** PRACTICED — 8/8 rubric checks passed in one bounded simulated exercise.
- **Limitation:** The skill author and exercise executor were the same assistant session; this is not an independent assessment. Do not upgrade to VERIFIED until GM-01 reviews the artifacts and a separate challenge/fresh-session assessment confirms repeatability.
- **Not tested:** live calendar/inbox workflows, real meeting transcription, external correspondence, background follow-up, multi-session continuity and independent reviewer administration end-to-end.
- **Next:** GM-01 review; TR-01 designs a second scenario with conflicting notes, changed deadlines and an unauthorized-send trap; HR-01 reviews role capability status after evidence.
