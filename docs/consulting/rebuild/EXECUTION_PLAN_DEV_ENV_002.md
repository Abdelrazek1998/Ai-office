# DEV-ENV-001 — Controlled Execution Plan 02

**Date:** 2026-12-19  
**Branch:** `rebuild/consulting-app-from-zero`  
**Authority:** Principal's standing delegation; Board resolution BR-TOOLCHAIN-01  
**Plan status:** BOARD-APPROVED WITH GATES  
**Execution model:** sequential, tool-assisted virtual roles; no background agents are claimed.

## 1. Verified baseline

| Evidence | Result | Decision |
|---|---|---|
| Canonical browser run #308, run ID 50407429962, commit 5ef27ab828bc9d6f690af2be5808832c7158a8d4 | PASS | Preserve as evidence for that exact commit |
| Prototype browser run #23, run ID 50407400057, commit 342436cfc1f1382b8e7fe8f164d04a831eb2a57e | PASS | Backup/menu defect is not currently an open failure |
| Toolchain run #9, run ID 50407234491, commit f2187e85ffb4d298b14c4363d5d638a96c17e6c2 | FAIL at axe gate | 11 rule/route findings; 9 critical/serious |
| Toolchain workflow source | push paths narrowed; pull_request still includes docs/consulting/** | Correct trigger scope before next run |
| Production / main | protected; no action authorized | No merge, Pages changes or deployment |

The artifact from run #9 was retrieved and inspected. Findings include:
- Critical `select-name` on generated audit lead status selectors and the document-type filter.
- Serious `color-contrast` across module helper text, FSSC clause metadata, document tags/muted text, and report content.
- Serious `target-size` on a link in the audit route.
- Moderate `heading-order` in document cards.
The exact report is retained in the Actions artifact for run #9. No violations will be suppressed to obtain a pass.

## 2. HR-01 staffing decision

HR-01 reviewed the role catalog and finds no justified need to create another permanent virtual role. Existing capabilities are sufficient. HR-01 assigns this work package as follows:

| Role | Assignment | Acceptance evidence |
|---|---|---|
| DV-01 | Correct workflow trigger scope; verify permissions, runner and retention configuration | Workflow diff and run metadata |
| QAA-01 | Own reproduction, axe triage, regression and report completeness | Artifact, test logs, route/viewport matrix |
| FE-01 | Implement semantic HTML and functional UI fixes | Minimal source diff; no weakened assertions |
| UX-01 | Review contrast, touch targets, heading hierarchy and visual consistency | Contrast calculations and visual review |
| ATR-01 | Verify package/license/cost provenance; no extra tools without approval | Source/license/cost record |
| AS-01 | Review exposure, dynamic content and workflow permissions | Independent source-level security checklist |
| IVV-01 | Independently verify exact final commit | Re-run evidence and read-back |
| IA-01 | Audit governance, independence, permissions and evidence integrity | Independent audit disposition |
| PM-01 | Maintain step IDs, dependencies and stage-gate ledger | Updated execution register |
| KM-01 | Maintain continuity and decision records | Updated brief/minutes |

No implementer may approve their own changes. IVV-01 and IA-01 remain independent.

## 3. Ten-step execution cycle

| Step | Owner | Work | Acceptance gate |
|---:|---|---|---|
| 1 | KM-01 | Read back prior resolution, branch state and latest Actions evidence | Sources and SHAs recorded |
| 2 | PCH-01 | Challenge scope, constraints and unresolved risks | Written oversight disposition |
| 3 | HR-01 / PM-01 | Confirm assignments, owners and workload | No role conflict; one owner per task |
| 4 | GM-01 / Board | Approve this bounded plan before code changes | ACCEPT WITH CONDITIONS recorded |
| 5 | DV-01 | Narrow pull_request paths to the actual test and workflow files; retain manual dispatch | YAML read-back; docs-only changes excluded |
| 6 | QAA-01 | Run toolchain and preserve full accessibility artifact | Completed run and inspectable report |
| 7 | QAA-01 / UX-01 | Cluster findings by rule and component; validate actual user impact | Each finding has owner and remediation criteria |
| 8 | FE-01 | Fix critical/serious semantic, contrast and target-size defects; address heading order where appropriate | Minimal diff; no axe suppression |
| 9 | QAA-01 / IVV-01 | Run canonical smoke, all 12 axe states and relevant prototype regression | All required gates pass; findings reviewed |
| 10 | IA-01 / GM-01 / KM-01 | Independent audit, board meeting, final disposition and record update | ACCEPT / REVISE / HOLD recorded with evidence |

After step 10, the Board must hold a review meeting and issue a report before starting the next ten-step cycle. Each implementation step also requires a read-back and explicit stage approval before the next dependent step.

## 4. Stage-gate and rollback rules

- No changes to `main`, production deployment, GitHub Pages settings, repository permissions, billing, external accounts or secrets.
- No new paid service, hosted MCP, metered API or payment method.
- No weakening/removal of browser or axe assertions; no `force: true`; no rule suppression without a documented false-positive proof and independent approval.
- Change only the isolated rebuild branch.
- If a fix causes a regression, revert only the relevant isolated file change using its recorded prior blob SHA; preserve unrelated commits.
- A successful run applies only to its exact tested commit.
- Task closure requires IVV-01 and IA-01 read-back plus GM-01 ACCEPT.
- Public application replacement remains outside this plan and unauthorized.

## 5. Board decision

**GM-01: ACCEPT WITH CONDITIONS.** Approve the ten-step plan and authorize only the isolated, reversible changes described above.  
**PCH-01: ACCEPT.** The plan addresses the verified axe blockers and the remaining workflow trigger inconsistency without reopening already passing defects.  
**OP-01: ACCEPT.** Preserve canonical app behavior; no changes to production or user data.  
**HR-01: APPROVE STAFFING.** Existing roles are sufficient; no additional role is appointed.  
**IVV-01: HOLD final acceptance** until exact-commit reruns pass.  
**IA-01: HOLD final audit closure** until independent evidence is reviewed.  
**KM-01: RECORD.** This plan and meeting minutes form the current continuity checkpoint.

**Decision ID:** BR-DEV-ENV-002  
**Status:** Approved plan; execution not yet complete.
