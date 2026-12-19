# GM-01 Executive Authorization — C01-01 Cycle 160 Step 01

**Date:** 2026-12-19  
**Decision ID:** GM-C01-01-160-01  
**Principal authorization:** explicit instruction to continue and build; confirmation of licensed standards access and non-profit intended use.  
**Branch:** `rebuild/consulting-app-from-zero`  
**Opening HEAD:** `b9b96090c012f3019bc76ba180ad4aaedfa93cc0`

## 1. Decision

**AUTHORIZE CONTROLLED IMPLEMENTATION ON THE ISOLATED REBUILD BRANCH; KEEP RELEASE ON HOLD.**

The Cycle 150 implementation hold is superseded only to the extent of reversible application source, schema, catalogue, tests and documentation changes on `rebuild/consulting-app-from-zero`. This is a new Principal instruction, not an inferred relaxation.

## 2. Permitted scope

- Implement the independent requirement interpretation data model and user interface.
- Add source/edition metadata and original Atlas-authored explanations after source verification.
- Improve inspection, applicability, evidence, NC/CAPA, reporting and local persistence workflows.
- Remediate security, accessibility, data-integrity and test defects.
- Run local, free, reproducible tests using existing tools where available.
- Use official public web sources for current metadata and public guidance; use the Principal's licensed copies as the source of truth for exact licensed clause verification when supplied/consulted lawfully.

## 3. Prohibited scope remains

- No merge to main, deployment, public release or replacement of the published application.
- No paid service, trial, metered API, billing, new account connection or secret handling.
- No repository permission, collaborator, security, Pages, connector or account setting changes.
- No destructive changes to main, git history or unrelated branches.
- No full-text copying, source-PDF embedding or unlicensed redistribution.
- No restricted source text ingestion into AI unless the applicable terms expressly permit it.
- No claim of human competence, certification, full standards coverage, site compliance, production security or release readiness without evidence.

## 4. Mandatory release gates

C100-D01..D10, C120-D11..D15 and C140-D19 remain OPEN. Security, accessibility, QA, runtime, data integrity/restore and operational readiness remain unapproved until independently evidenced. Any implementation that touches a blocked boundary must stop and return for review.

## 5. Immediate next action

PM-01 proceeds with Cycle 160 Step 02 HR evidence reconciliation and Step 03 source/edition/right-status verification. D19 content scanning and the requirement model are next. The requirement navigator must be integrated into the actual audit journey; it must not become an isolated catalogue.

**GM-01:** Authorization is limited to the isolated branch. Release remains HOLD.
