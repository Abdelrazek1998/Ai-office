# Baseline UX / Design Critique — source inspection

Date: 2026-12-18
Target: docs/consulting/index.html, app.css, app.js
Method: single-context source review and static checks. No browser rendering, live interaction, or screenshot evidence was available; visual findings below are therefore framed as source-level risks, not verified pixel defects.

## Product mode
Operate — users complete high-stakes technical tasks: define scope, assess requirements, capture evidence, manage nonconformities, and produce reports. Product familiarity and error prevention outrank novelty.

## Findings

### F1 — P1 — Document library action is not a document workflow
Location: `renderDocs()` / `[data-doc]` click handler in app.js.
Evidence: the action opens an alert with the code, title, description and a disclaimer that it is only a short description, not a complete SOP.
Impact: users may reasonably expect to open, fill, edit, print or export a usable procedure/record. The current label “عرض / نسخ محتوى مختصر” signals a capability, but delivers only an alert.
Required fix: create a document detail workspace with version/status/owner/approver fields, editable sections, linked records, preview, print and export. Clearly label templates as drafts until approved.

### F2 — P1 — Product scope and process multi-selects are difficult on touch screens
Location: setup form `#products` and `#processes`.
Evidence: native multiple-select controls with `size=4`; helper copy tells mobile users to long-press.
Impact: hidden selection affordance and poor discoverability; selection can be cumbersome and error-prone on mobile.
Required fix: replace the visible control with searchable grouped checkbox/chip pickers while retaining a compatible data model or synchronizing selected values into the existing fields. Add selected-count feedback and clear-all.

### F3 — P1 — Clause traceability is manual and not guarded by verified reference data
Location: audit question reference grid and NC clause fields.
Evidence: clause, subclause and related requirements are free-text inputs; the UI already warns that exact mapping needs verification.
Impact: typographical errors and unsupported clause references can enter reports.
Required fix: versioned mapping library with source/version metadata, verified status, applicability notes and manual override audit trail. Until source mappings are licensed and verified, preserve explicit “unverified/manual” state; never auto-infer a clause.

### F4 — P1 — CAPA workflow is not yet a controlled lifecycle
Location: NC form and `renderNC()`.
Evidence: status is a selectable label, but there are no explicit stage gates requiring containment evidence, root-cause evidence, action owner, due date, implementation evidence, effectiveness criteria and independent verification before closure.
Impact: a record can be moved to “مغلقة بعد التحقق” without the interface enforcing the required proof.
Required fix: guided lifecycle with mandatory evidence at each gate, role separation for verification, overdue/escalation visibility and immutable event history. Do not silently allow closure when verification evidence is missing.

### F5 — P2 — Setup screen exposes many decisions at once
Location: `#setup-form`.
Evidence: company identity, industry, products, processes, standard, audit type, date and modules are all visible in one long form.
Impact: increased cognitive load and higher chance of incomplete or incorrect scope.
Required fix: progressive sections: identity → activity/products → process lines → reference/type → audit modules. Preserve a visible scope summary and back navigation.

### F6 — P2 — Home metrics need explicit denominators and careful interpretation
Location: home stats and audit score.
Evidence: counters distinguish assessed items and open cases, while the percentage is calculated from applicable yes/no answers; NA and pending are handled separately.
Impact: users can mistake the percentage for an overall compliance score or certification pass/fail.
Required fix: label the metric precisely (e.g. “مطابقة البنود المقيمة”) and show its denominator and exclusions. Keep the internal-assessment disclaimer adjacent to the result.

### F7 — P2 — Data loss and local-only constraints need stronger workflow cues
Location: localStorage persistence and backup/restore.
Evidence: records are stored only in this browser/device; backup exists but is manual.
Impact: browser cleanup or device change can destroy the working file.
Required fix: visible last-save state, unsaved-change guard, backup reminder, restore preview and backup validation. Never imply cloud sync.

### F8 — P2 — Form errors are mostly transient toast/browser validation
Location: setup, NC and document forms.
Evidence: custom validation often uses a toast; field-level recovery guidance is limited.
Impact: users may not know which field needs correction, especially after a long form.
Required fix: inline field errors, focus first invalid field, preserve entered data, explain recovery, and announce errors to assistive technology.

### F9 — P2 — The dashboard needs empty, partial and stale states
Location: home metrics and insight modules.
Evidence: zero-data empty messages exist, but there is no explicit “data freshness / last saved” indicator or state for partially complete assessments.
Impact: an empty dashboard may feel inactive, and users cannot distinguish a current snapshot from an old one.
Required fix: show local save timestamp, active assessment status, next action and data freshness without inventing timestamps.

### F10 — P2 — Current QA evidence is source-only
Location: responsive CSS, focus, color tokens, motion.
Evidence: breakpoints and reduced-motion CSS exist; no browser screenshot, touch test, contrast calculation or console/network evidence was obtained.
Impact: source intent cannot prove rendered correctness.
Required fix: run actual browser checks at 320, 360, 390, 768, 1024 and desktop; test keyboard and touch; measure contrast and inspect overflow.

## Improvements already made in this pass
- Consolidated the previously layered CSS into one visual system.
- Introduced semantic tokens for graphite, teal, process-green, brass and risk states.
- Added data-driven coverage and CAPA stage bars from actual local records.
- Replaced navigation text glyphs with consistent inline SVG line icons.
- Corrected a duplicate `class` attribute on the FSSC deadline notice.
- Improved mobile navigation from six compressed columns to a two-row three-column grid.
- Corrected factory annotation caption placement.
- Added source-level checks: 74 HTML IDs, no duplicate IDs, no missing static JS ID selectors, no duplicate HTML attributes after correction, and balanced CSS/JS brace counts.

## Next execution order
1. Build the searchable products/processes picker and multi-step setup.
2. Build document detail/editor/preview with version control.
3. Enforce CAPA lifecycle gates and evidence requirements.
4. Improve audit score semantics and result explanation.
5. Add local save state, backup reminders and restore preview.
6. Add inline validation and accessibility announcements.
7. Run browser/device QA and resolve every P0/P1 finding.

## Explicit limitations
This is not a visual screenshot critique. Browser rendering and GitHub Pages deployment have not been verified. The app remains an internal assessment aid, not a certification decision system.

## Remediation status after first implementation pass
- F1 Document library action: **partially remediated**. Cards now open a local document authoring workspace with editable sections, revision counter, preview, print/PDF and TXT export. Formal approval authority and role permissions are not implemented; status text is a local declaration only.
- F2 Product/process selection: **remediated at source level**. Replaced long-press native multi-select with searchable checkbox pickers, selected chips, clear-all and synchronization to the existing select fields used by the audit data model.
- F3 Clause traceability: **open**. Manual clause entry remains intentionally explicit; verified, versioned clause mapping still requires licensed source validation.
- F4 CAPA lifecycle: **partially remediated**. Added containment, root-cause, action, implementation evidence, effectiveness evidence, verifier, edit mode, stage gates and status history. There is no authenticated role separation; a typed verifier name is not identity proof.
- F5 Setup cognitive load: **partially remediated**. Added four clear scope sections and searchable pickers; it is not yet a multi-step wizard.
- F6 Metric interpretation: **partially remediated**. Added data-driven coverage and status distribution; final score labels and denominators still need full review.
- F7 Local data resilience: **open**. Backup remains manual; last-save status, unsaved-change warning and restore preview are still needed.
- F8 Field-level validation: **open**. Existing browser/toast validation remains; full inline error handling is pending.
- F9 Data freshness and partial states: **partially remediated**. The new insight modules show local data counts and explicit empty states; last-save time is not yet displayed.
- F10 Browser QA: **open**. Static source checks pass, but no browser rendering or device test has been performed.

## Final verification update — 2026-12-18
- Browser smoke tests now pass for setup, pickers, audit evidence, CAPA stage gates and edit flow, document authoring, backup/restore preview, legacy backup normalization, local persistence and offline reload.
- Viewport widths 320, 360, 390, 768 and 1024 CSS pixels passed the page-level horizontal-overflow check.
- CI source checks report 118 HTML IDs, 99 static JS selector IDs and 450 balanced CSS blocks; no duplicate IDs, missing static selector hooks or duplicate HTML attributes.
- Twelve semantic token color pairs passed the 4.5:1 contrast threshold. This is not a full WCAG audit.
- Screenshots reviewed for desktop home, mobile home, audit execution, CAPA and document editor.
- Remaining gaps are listed in VISUAL_QA_REPORT.md. GitHub Pages deployment, print/PDF output and manual assistive-technology review remain unverified.

## Additional remediation
- Added inline field-level error messages with aria-invalid and aria-describedby; correction clears the error.
- Browser smoke test now verifies required-field error display and recovery.

- Keyboard focus visibility and reduced-motion behavior now have automated browser assertions; this is not a full screen-reader audit.
