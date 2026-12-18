# Validation and Inspection Plan

## Validation principles
- Verify observable behavior, not source-code appearance alone.
- Separate implementation from independent verification.
- Every test has an ID, preconditions, steps, expected result, actual result, evidence reference and status.
- No standard clause or compliance statement is accepted without source/version verification.
- No test is marked passed without execution evidence.

## Severity
- **Critical:** data loss/corruption, security exposure, false standards/compliance claim, bypass of mandatory CAPA gate, or core workflow unusable.
- **Major:** a key workflow or dependent filter fails, evidence cannot be traced, or backup/restore is unreliable.
- **Minor:** non-blocking usability, layout or wording defect with a safe workaround.
- **Cosmetic:** visual defect that does not impair comprehension or operation.

Critical and Major findings block phase exit unless corrected and independently retested. Any exception requires a documented risk acceptance by the authorized decision owner; security, privacy and data-loss risks cannot be silently waived.

## Test layers

### 1. Static and source review
- HTML structure, semantic controls and RTL metadata.
- CSS token consistency, responsive rules and reduced-motion support.
- JavaScript event binding, state ownership and error handling.
- Dependency/license inventory and absence of unapproved external calls.
- No credentials, private source files or sensitive site data in public paths.

### 2. Unit and logic tests
- Parent/child filter changes, invalidation and reset.
- Search, counts, empty states and saved filter state.
- Audit scoring and status transitions.
- Evidence-required validation and traceability.
- NC/CAPA state gates and effectiveness verification.
- Document revision and approval-state rules.
- Backup normalization, malformed input rejection and round-trip integrity.

### 3. Browser and end-to-end tests
- New establishment → define scope → execute inspection → record evidence → raise NC → complete CAPA → verify effectiveness → generate report.
- Create/edit/revise/preview/export a controlled document.
- Export backup → import preview → confirm → verify records and references.
- Offline load, refresh and recovery.
- No uncaught console errors or unexplained network calls.

### 4. Responsive and accessibility tests
- Viewports: 320, 360, 390, 768, 1024 px and desktop.
- Keyboard-only navigation, visible focus, labels, validation announcements and touch targets.
- Contrast and readable Arabic typography.
- Reduced-motion mode.
- 3D unavailable/disabled fallback; core flows remain complete.

### 5. 3D and asset validation
- Every 3D scene must have a defined user task and a non-3D equivalent.
- Measure initial load, interaction responsiveness and memory on a low-powered mobile profile.
- Lazy-load scenes; do not block inspection, search or filters on rendering.
- Test no-WebGL, offline, reduced-motion and narrow-screen behavior.
- Verify all image/avatar/3D asset licenses and local availability; no remote asset dependency by default.
- Never present a generic scene as the customer's actual factory layout.

## Phase gates
- **Gate 1 (step 10):** scope, requirements, roles, workflows, source register, data model, filter rules and architecture baseline are coherent and traceable.
- **Gate 2 (step 20):** design/build outputs pass component checks and integration review.
- **Gate 3 (step 30):** independent verification complete, critical/major defects closed, release evidence assembled.

## Test record template
| Field | Value |
|---|---|
| Test ID / requirement ID | |
| Build commit | |
| Environment / viewport | |
| Preconditions / fixture | |
| Steps | |
| Expected result | |
| Actual result | |
| Evidence (screenshot/log/file) | |
| Result (Pass/Fail/Blocked) | |
| Tester / independent reviewer | |
| Defect ID / retest | |
