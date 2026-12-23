# FIELDNOTES — Food Safety Consulting Office

Public UI preview / offline MVP. No backend, cloud sync, or multi-user authentication is included.

Arabic-first offline-capable static web application.

## Run
Open `index.html` in a modern browser. For installable/offline caching, serve it over HTTPS (e.g. GitHub Pages), open once while online, then use the installed app offline.

## Included in MVP 0.1
- Food-chain activity selection aligned to FSSC 22000 V7 categories/subcategories at a high-level.
- Reference selection (FSSC 22000 V7, ISO 22000, HACCP, BRCGS, ISO 9001, GMP/PRPs, customer/legal requirements).
- Selectable audit modules; start with any selected section.
- Checklist states: compliant, nonconformity, not applicable, not assessed.
- Transparent score: compliant / (compliant + nonconformity). Not applicable and not assessed are excluded; coverage is shown separately.
- NC register with FSSC V7 Minor/Major/Critical grading selected by the auditor, evidence, correction, root cause, corrective action, owner, due date, status.
- FSSC V7 certification-body timelines displayed separately from internal audit deadlines.
- Starter document catalogue (descriptive cards, not yet complete controlled procedures).
- LocalStorage persistence, JSON backup/restore, print report.
- Service worker shell cache.

## Important limits
- No cloud sync, account system, backend, AI-generated judgments, or multi-user access control.
- LocalStorage is device/browser-specific; export backups regularly.
- Checklist questions are initial generic prompts, not the full text of standards and not a complete certification audit checklist.
- The app does not reproduce copyrighted standard text. Add licensed clause references and controlled, reviewed content before professional deployment.
- NC grading is a human decision; no automatic grade assignment.
- Score is an internal progress indicator, not a certification pass/fail threshold.
- FSSC V7 deadlines are shown only when the user selects certification-audit context; they are not applied to internal audits.
