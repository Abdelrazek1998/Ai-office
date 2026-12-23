# AI Office — Master Project Context

**Document ID:** AO-KM-CTX-001  
**Owner:** KM-01 — Knowledge & Continuity Manager  
**Contributors:** PCH-01, GM-01, HR-01, TR-01, DSA-01, PM-01  
**Status:** DRAFT — consolidated from repository records and user-approved operating constraints  
**Last reviewed:** 2026-12-23  
**Privacy classification:** Public-safe project context only

## 1. Mission and intended outcome

Build a practical, mobile-manageable virtual office that helps the Principal research, plan, analyze, create deliverables, coordinate defined virtual roles, maintain durable project records, and verify work. The office must operate through explicit responsibilities, task ownership, evidence, review, handoffs, and controlled approvals.

The objective is not a decorative dashboard or a collection of role prompts. The intended system must connect:
- A Principal-facing command/dashboard experience.
- Defined virtual roles with clear authority, scope, inputs, outputs, and reviewers.
- A central task lifecycle: intake → classify → prioritize → assign → execute → review → Principal decision where required → close → archive.
- A durable, traceable knowledge and decision record.
- Cross-role handoffs that prevent repeated work and contradictory decisions.
- HR-led capability management and practical training.
- Integrations only where technically available, authorized, secure, and genuinely zero-cost.

A role definition or UI prototype is not evidence of an autonomous agent, persistent synchronization, background execution, or a working integration.

## 2. Principal operating requirements

These are standing project constraints:
1. Evidence before assertion. Never invent sources, progress, tests, approvals, records, or completion.
2. Distinguish VERIFIED, USER-PROVIDED, REPORTED, ASSUMPTION, ESTIMATE, PLANNED, BLOCKED, PENDING VERIFICATION, and NOT TESTED.
3. Default communication: direct Egyptian Arabic; concise and practical.
4. Zero cost is mandatory: 0 SAR / 0 USD. No paid APIs, subscriptions, paid trials, payment-card trials, billable overages, usage-based cloud charges, paid domains/assets, or infrastructure with billing exposure.
5. Do not assume access to accounts, email, phone, files, cloud storage, or private services.
6. No public deployment, external messages, account connections, spending, permission changes, destructive actions, or disclosure of confidential information without explicit approval.
7. No credentials, tokens, passwords, identity documents, sensitive personal information, or confidential employer/customer/site records in a public repository.
8. The Principal remains final decision-maker. Specialist roles advise; they do not make binding real-world decisions.
9. No claims of continuous/background agents, notifications, schedulers, or sync unless implemented and tested.
10. Do not ask the Principal to repeat information already available; retrieve it through KM-01 and inspect the current source of truth.

## 3. Governance and authority

- **Principal:** final authority and approval for consequential or external actions.
- **PCH-01:** portfolio priorities, conflict resolution, oversight of GM-01, HR-01, KM-01, DSA-01 and CLA-01.
- **GM-01:** task routing, accountable delivery, quality gates, rejection/rework and closeout.
- **HR-01:** role architecture, staffing/capability review and oversight of TR-01.
- **KM-01:** mandatory context retrieval, knowledge control, cross-role briefs, handoff ledger and continuity.
- **TR-01:** role training, capability matrix, learning plans and practical competence evidence.
- **DSA-01:** architecture, integration feasibility, security, automation and technical testing.
- **PM-01:** dependencies, milestones, risks and delivery tracking.
- **RA-01:** independent source research and verification.
- **ES-01:** minutes, action logs and administrative records.
- **IVV-01:** validation/verification methods and evidence.
- **IA-01:** independent audit and follow-up; must not audit its own work.
- **FS-01 / OP-01 / CLA-01:** specialist advice within their defined scopes.

One accountable owner per task. Supporting roles must add distinct capability. HR must avoid unnecessary role proliferation.

## 4. Project workstreams and intended capabilities

### A. Office operating system
- Clear employee/role roster and reporting lines.
- Principal, Chief of Staff and General Manager governance.
- Task intake, assignment, status, dependencies, review and escalation.
- Decision register, risk/assumption register, action log and audit trail.
- Evidence-backed role closeouts and cross-role handoffs.

### B. Knowledge and continuity
- Retrieve prior relevant context before continuing work.
- Inspect the live repository and source records before stating current status.
- Maintain concise approved references, project context, decisions, task history and unresolved issues.
- Preserve source, date, owner, version, status and evidence.
- Prevent duplicates, stale instructions and silent overwrites.
- Store only privacy-safe, useful information in public Git.

### C. HR and training
- Maintain a role capability matrix and identify evidence-based skill gaps.
- Train existing roles before proposing new ones.
- Use practical work samples and acceptance criteria, not self-rated confidence alone.
- Record training modules, attempts, results, reviewer feedback and re-test outcomes.
- Keep user career learning distinct from training the virtual office's role capabilities.

### D. Digital platform
- Mobile-first and accessible dashboard.
- Clear visibility of task state, owners, blockers, approvals and evidence.
- Static/local prototype must label local-only storage and lack of cross-device sync.
- Backend, AI runtime, integrations, or automation may be added only after zero-cost, security, privacy and reliability review.
- Never embed secrets in client-side code.

### E. Food Safety Consulting Office application
- The repository also contains a distinct Arabic-first offline-capable static application under `docs/consulting/`. Its documented MVP includes food-chain activity selection, reference selection, audit modules, checklist states, an NC register, audit-timeline display, starter document catalogue, browser-local persistence, JSON backup/restore, print reporting and a service-worker shell cache.
- Its documented limits are material: no cloud sync, account system, backend, AI-generated judgments or multi-user access control. LocalStorage is browser/device-specific. Checklist prompts are generic starters, not complete licensed standards text or a full certification audit checklist. NC grading remains a human decision; the score is an internal progress indicator, not a certification pass/fail threshold.
- Keep this consulting application distinct from the virtual-office operating system. The role system does not automatically operate the consulting app unless a tested integration is implemented.

### F. Specialist projects
- Food-safety/FSSC work is a separate controlled workstream.
- Do not infer site scope, product families, lines, processes, incidents, legal name or implementation status from career history.
- Site-specific evidence requires authorized inputs and appropriate private storage.
- Software/UI competence does not establish food-safety conformity or certification.

## 5. Repository and migration facts

- Canonical target identified in migration records: `Abdelrazek1998/Ai-office`.
- Reference/source repository: `Abdelrazek1998/Office-ai`.
- Both repositories were confirmed **public** by live GitHub repository metadata on 2026-12-23. Treat all committed content and branches as internet-accessible.
- Migration record states migration is PARTIAL, not complete. It documents changed/shared paths and source-only material withheld for privacy-safe rewrite.
- Do not copy confidential or employer-specific material from the source repository into the target.
- Do not change `main`, merge, deploy, enable Pages, alter repository permissions, or change visibility without explicit approval.
- Continue work on a dedicated review branch; request review before any release.
- Reconcile repository contents file-by-file. Do not treat file counts or path existence as proof of semantic parity.

## 6. Current known project state

**VERIFIED from live repository inspection on 2026-12-23:**
- `Ai-office` main contains the office charter, roster, KM-01 role, HR-01 role, zero-cost policy, operating board, activity/handoff records, knowledge policy, and memory handoff protocol.
- The roster includes PCH-01, GM-01, HR-01, FS-01, PM-01, OP-01, RA-01, ES-01, KM-01, DSA-01, CLA-01, IVV-01 and IA-01. It did not contain a dedicated TR-01 training role at inspection.
- The dashboard record describes a static/local prototype; browser localStorage does not provide cross-device sync, invoke ChatGPT, or activate virtual employees.
- The operating board prioritizes review/reconciliation work before expanding the dashboard or FSMS build.
- FSSC site-specific work remains blocked pending verified site baseline and authorized evidence.
- Public repository privacy controls are mandatory.

**REPORTED / TRAINING BRANCH EVIDENCE:**
- Cinematic web practice branch `learning/cinematic-web-mastery` contains P01–P09 prototypes and a learning log.
- The latest recorded P09 smoke workflow run `50461057283` completed successfully in its CI environment. This does not prove real-device GPU performance, production readiness, accessibility sign-off, or live deployment.
- P01–P09 work is a capability-building stream, not the AI-Office production application.

## 7. Immediate priorities

1. Keep the continuity and privacy gate active; maintain this master context only with verified, privacy-safe updates.
2. Establish TR-01 as a role under HR-01 and link its learning register to KM-01's handoff process.
3. Continue the existing review-first workboard; do not bypass IA-003, migration reconciliation, or the Principal's portfolio gate.
4. Assess the dashboard's real capability and gaps before implementing additional UI or backend.
5. Propose a zero-cost, secure architecture only after checking current provider terms, card requirements, overages, limits, privacy, and fallback.
6. Keep all changes on dedicated branches until review and explicit approval.

## 8. Change-control rule

This document is a public-safe summary, not a personal dossier or private evidence store. Update it only from explicit Principal instructions or verified project records. Record unresolved conflicts as PENDING VERIFICATION. Never store credentials, sensitive personal information, or confidential site records here.
