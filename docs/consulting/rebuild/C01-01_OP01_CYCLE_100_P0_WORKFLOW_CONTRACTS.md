# OP-01 — Cycle 100 P0 Workflow Contracts and Handover Rules

**Date:** 2026-12-19  
**Cycle:** C01-01 / Cycle 100 Step 04  
**Employee owner:** OP-01  
**Department manager:** GM-01  
**Independent reviewer:** INSP-OPS-08  
**Status:** OPERATIONAL CONTRACT — NOT IMPLEMENTED OR EXECUTED

## 1. Audit scope freeze

Required record: organization/site, facility, department, line, products, processes, audit type, date, applicable standard edition and scope approval.  
Acceptance: audit snapshot is immutable after start; a scope change creates a controlled amendment with actor, reason, old/new values and impact. No verified source edition means reference status remains blocked/unverified.

## 2. Inspection evidence capture

Required record: audit ID, question/requirement ID, source edition and locator, observation, evidence type, capture time, author, process/line context and provenance.  
Acceptance: evidence is not detached from the observed requirement or silently overwritten; edits create history. A missing or unverified normative reference cannot be presented as verified audit criteria.

## 3. NC triage and CAPA

Required lifecycle: open → containment/correction → cause analysis → corrective action plan → implementation evidence → independent effectiveness verification → closure.  
Acceptance: each transition has required fields, owner, due date, evidence and event record. The implementer cannot verify their own effectiveness. Closure is blocked if any gate is missing. Severity must be based on documented scheme/customer/legal rules, not an invented generic mapping.

## 4. Shift handover

Minimum handover payload:
- Open audit and frozen scope/source edition.
- Open findings, severity rationale, containment and immediate safety actions.
- CAPA owner, due date, implementation status and independent verifier.
- Evidence references and unresolved capture/sync status.
- Equipment/line/process state relevant to the open issue.
- Escalation contact/role, next action and acceptance by incoming shift.

Handover is not complete if any open action lacks a named role owner, due date/trigger or next action. If the incoming owner is unavailable, escalate to the designated department manager; do not silently reassign.

## 5. Offline interruption and unsaved work

- Clearly distinguish last durable save from in-memory edits.
- If save fails or state is uncertain, freeze destructive actions and show exact unsaved status.
- On restart, reconcile against last confirmed durable state; never claim unsaved changes were recovered without evidence.
- Conflicting edits require explicit resolution; no silent last-write-wins for critical audit evidence.

## 6. Backup and restore

- Export package must include schema/version metadata, record counts, relationships and integrity manifest.
- Partial export is labelled PARTIAL and cannot be presented as a valid backup.
- Restore occurs in isolated test workspace, with referential integrity and count reconciliation.
- Original workspace remains untouched until restore verification passes.
- Record source package checksum and restore outcome.

## 7. Source edition supersession

- Preserve historical audit snapshot and exact edition reference.
- New edition requires independent source/competence/applicability verification.
- Generate impact list for open audits, questions, CAPAs and documents.
- Never rewrite historical audit references silently.

## OP-01 disposition

**ACCEPT AS OPERATIONAL CONTRACT ONLY.** Runtime implementation and all scenario tests remain NOT RUN. No operational readiness claim.
