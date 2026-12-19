# OP-01 — P0 Operational Scenario and Acceptance Matrix

**Date:** 2026-12-19  
**Cycle:** C01-01 / Cycle 90 Step 04  
**Employee owner:** OP-01  
**Accountable manager:** GM-01  
**Independent reviewer:** INSP-OPS-08  
**Status:** OPERATIONAL DESIGN — NOT EXECUTED

## Core P0 scenarios

| Scenario | Preconditions | Expected operational behavior | Required evidence | Status |
|---|---|---|---|---|
| Audit start and scope freeze | Facility/process/product selected; applicable source version recorded | Audit snapshot freezes scope and edition references; changes require explicit controlled action | snapshot readback and source lineage | NOT RUN |
| Inspection evidence capture | Question and reference verified; user records observation | Evidence links to exact question, process, timestamp and source; unsupported claims remain flagged | evidence provenance and edit history | NOT RUN |
| NC creation and triage | Nonconformity supported by evidence | Severity, owner, due date and containment are explicit; no auto-closure | finding record and assignment | NOT RUN |
| CAPA lifecycle | Cause analysis and corrective action entered | Implementation, independent verification and effectiveness are separate gates | transition log and reviewer independence | NOT RUN |
| Shift handover | Open audit, NC/CAPA and due actions exist | Incoming shift receives exact owner, status, evidence, due date, escalation and next action | handover reconciliation | NOT RUN |
| Offline interruption | User loses connectivity or browser restarts | Last confirmed durable state is clear; uncertain state freezes writes and guides recovery | restart/recovery evidence | NOT RUN |
| Backup and restore | Synthetic workspace only | Backup verified by readback; restore tested in isolation; partial backup not called success | manifest, checksum, restore validation | NOT RUN |
| Source edition supersession | New source edition independently verified | Existing audit snapshots remain unchanged; impact review identifies affected open work | edition lineage and impact report | NOT RUN |

## Operational rules

- No CAPA closure without independent effectiveness verification.
- No evidence may be detached from its provenance or silently overwritten.
- A handover is incomplete if any open action lacks an owner or next action.
- A persistence-uncertain state blocks mutations and export until reconciled.
- No scenario may use real customer/site data in a synthetic test.

## Status

All scenarios remain NOT RUN. This is an operational acceptance design, not evidence of working runtime behavior.
