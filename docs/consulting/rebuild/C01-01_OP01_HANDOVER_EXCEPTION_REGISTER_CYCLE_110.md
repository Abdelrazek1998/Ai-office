# OP-01 — Cycle 110 P0 Handover and Recovery Exception Register

**Date:** 2026-12-19  
**Cycle:** C01-01 / Cycle 110 Step 04  
**Employee owner:** OP-01  
**Department manager:** GM-01  
**Independent reviewer:** INSP-OPS-08  
**Status:** OPERATIONAL EXCEPTION SPECIFICATION — NOT RUN

| Exception | Trigger | Immediate containment | Escalation / authority | Required record | Exit criteria |
|---|---|---|---|---|---|
| Incoming shift owner unavailable | Assigned incoming owner does not acknowledge handover | Keep critical actions with outgoing responsible role until manager accepts reassignment | Department manager / designated deputy | Attempts, time, open actions, interim owner, acknowledgement | Named accepting owner and next action recorded |
| Food-safety critical finding; owner unreachable | Evidence indicates immediate product/process risk | Apply site-approved containment and stop/release controls under authorized site procedure | Site food-safety authority and operations manager | Risk basis, lot/line scope, containment, contacts and decision | Authorized role accepts and verifies containment |
| Evidence save uncertain at shift change | Save failure, offline transition or browser restart | Do not overwrite, delete or export uncertain state | Operations manager + data steward | Last confirmed save, unsaved record IDs, attempted recovery | Reconciled durable state and owner acknowledgement |
| Multiple CAPAs assigned to one owner | Workload conflict or due-date collision | Prioritize immediate risk and record overdue exposure | Department manager; HR for capacity conflict | CAPA IDs, due dates, risk, reallocation rationale | Capacity plan and accepted owners |
| Source edition superseded during audit | New edition becomes effective or old source withdrawn | Preserve current audit snapshot; do not rewrite requirement reference | Standards owner + audit lead | Old/new edition, effective date, impact assessment | Controlled amendment or new audit decision |
| Restore package has orphan records | Parent audit/question missing or hash/count mismatch | Reject restore package; preserve original workspace | Data owner + independent reviewer | Manifest, orphan IDs, mismatch and checksum | Corrected package passes isolated restore reconciliation |

## Operational safeguards
- Site-specific response times and legal/contractual escalation thresholds must be supplied by the organization; no universal numeric deadline is invented.
- The user interface must distinguish containment from corrective action and effectiveness verification.
- Reassignment does not erase original accountability or event history.
- A shift handover is not accepted until incoming role acknowledges open actions and evidence state.
- Partial/uncertain persistence blocks destructive mutation and any claim that evidence is safely stored.

## OP-01 disposition
**ACCEPT EXCEPTION REGISTER FOR REVIEW ONLY.** No runtime, site drill, backup/restore test or operational readiness is claimed.
