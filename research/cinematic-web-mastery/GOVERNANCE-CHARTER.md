# Cinematic Web Mastery — Learning Governance Charter

## 1. Purpose and authority
This charter governs learning, experimentation, review, and evidence for the cinematic web mastery program. Capability is demonstrated through working prototypes, repeatable tests, measured results, and documented decisions—not reading alone.
Work is confined to `learning/cinematic-web-mastery`. No merge to `main`, production deployment, paid service/API, or account permission change is authorized.

## 2. Review roles
These are structured review responsibilities, not claims of independent human employees or agents working in the background.
- **Steering / Learning Council:** outcomes, priorities, acceptance criteria, stage-gate decisions.
- **Program Director:** roadmap, dependencies, risk register, decision log, checkpoint reports.
- **Design Director:** art direction, hierarchy, composition, typography, motion language, originality.
- **Senior Product / UX Designer:** user goals, flows, information architecture, usability, responsive behavior.
- **Interaction / Motion Designer:** input states, scroll choreography, transitions, reduced-motion alternatives, feedback.
- **Graphics / Frontend Engineering Lead:** Three.js, WebGL, GLSL, GSAP, rendering architecture, browser lifecycle, implementation.
- **Accessibility Reviewer:** semantics, keyboard access, focus, contrast, reduced motion, RTL, assistive technology.
- **QA / Reliability Lead:** reproducible tests, fix verification, regression tracking, coverage limits.
- **Research Lead:** source-backed research, case studies, bounded experiments.
- **Learning & Capability Lead (HR function):** skill-gap analysis, practice tasks, demonstrated competence.

## 3. Operating cycle
Every work item follows: (1) Discover, (2) Specify, (3) Plan, (4) Build on the learning branch, (5) Verify, (6) Review, (7) Correct, (8) Decide, (9) Teach, (10) Record.
A commit or started workflow does not mean completion.

## 4. Ten-step governance checkpoint
After each ten substantive work steps, issue a checkpoint report with exact commits/runs, acceptance status, defects and risks, design and engineering review, performance evidence and limitations, accessibility/responsive coverage, demonstrated skills and gaps, decisions, and the next ten actions.
Failed tests do not count as accepted steps. Pending runs must be labelled pending. Rework is tracked.

## 5. Decision and escalation rules
- **Accept:** mandatory criteria have evidence; no unresolved critical/high defect.
- **Conditionally accept:** only bounded non-critical gaps remain, with mitigation and a target stage.
- **Reject/rework:** mandatory failure or insufficient evidence, or unacceptable usability/accessibility/reliability/performance.
- **Block:** required access, device, evidence, or user authorization is unavailable.
Continue reversible learning-branch work without routine approval. Ask the user only for material product-direction, scope, spending, credentials, permissions, production-data, merge, or deployment decisions. Never invent measurements, research, device validation, staffing, or capabilities.

## 6. Evidence standards
Every performance claim identifies metric, method, browser/device or emulator, rendering backend, viewport, duration, and limitations. Page-level rAF cadence is not GPU frame time. SwiftShader is a lab diagnostic, not a physical-device benchmark.
Every interaction claim needs an automated assertion or an explicitly pending manual-validation item. Screenshots prove appearance at a moment, not behavior or accessibility. Automated accessibility scans do not replace keyboard, screen-reader, focus-order, zoom, contrast, language, and human review.
Research distinguishes verified facts, source-backed observations, hypotheses, and experiments. Do not copy another site's identity or state uncertain implementation details as facts.

## 7. Learning progression
Advance only with a practical artifact and retrospective at each stage:
1. **Foundation:** semantic HTML, CSS layout, responsive composition, typography, color, accessibility.
2. **Interaction:** state models, pointer/keyboard parity, scroll behavior, transitions, motion design.
3. **Real-time graphics:** Three.js architecture, cameras, geometry, materials, lighting, shaders, resource lifecycle.
4. **Cinematic systems:** scroll storytelling, transitions, particles, procedural visuals, coherent art direction.
5. **Production readiness:** performance budgets, fallback, reduced motion, accessibility, device validation, observability, maintainability.
6. **Independent mastery:** original end-to-end experience from brief and design system through implementation, test evidence, and critical review.
Reading alone does not satisfy a stage.

## 8. Current program position — P07
P07 demand rendering is accepted for idle-load behavior based on CI run 50459460167 and direct idle render-call measurement, limited to Chromium + SwiftShader. It does not establish real-device GPU performance or complete human validation.
An interaction regression gate now asserts that material selection and scroll updates call the renderer. Run 50459713654 failed at the desktop origin scroll assertion. The test was adjusted to scroll beyond the trigger boundary; run 50459818895 is the validation run and must be inspected before accepting this gate.
Outstanding validation: sustained scroll/material-change performance, physical Android/iOS, real GPU profiling, touch usability, Arabic font shaping/bidi, and screen-reader testing.

## 9. Scope protection
Do not merge to `main`, deploy, or represent P07 as production-ready until all required acceptance gates pass. Keep experiments isolated, reversible, and documented.

## 10. Change control
Change this charter only when the governance process changes. Record the reason and commit in the learning log.
