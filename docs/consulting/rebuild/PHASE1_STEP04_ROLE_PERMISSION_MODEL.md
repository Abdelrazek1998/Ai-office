# Phase 1 — Step 04: User Roles and Permission Model

**Owner:** DSA-01  
**Operational review:** OP-01  
**Food-safety review:** FS-01  
**Independent review:** IA-01 / IVV-01

## Product roles

| Role | Primary purpose | Allowed actions in the product model | Restrictions |
|---|---|---|---|
| Principal / Product Owner | Owns the workspace and business decisions | Configure workspace, assign responsibilities, review and approve controlled outputs | Approval is explicit; no hidden publication or paid service |
| Workspace Administrator | Maintains configuration and user/role setup where authentication exists | Manage settings, users and permissions | Must not alter audit evidence silently |
| Lead Auditor | Defines audit scope and leads assessment | Create audit, assign scope, review findings, finalize audit report | Cannot certify conformity or approve their own CAPA effectiveness |
| Auditor / Inspector | Executes inspection | Assess assigned requirements, record evidence, raise findings | Cannot delete/alter finalized evidence without an audit trail |
| Food Safety Reviewer | Reviews technical interpretation and requirement mapping | Review applicability, source/version/clause mapping, findings and evidence | Cannot mark unverified reference as verified without source evidence |
| CAPA Owner | Implements correction and corrective action | Enter containment, root cause, action plan, due date and implementation evidence | Cannot independently verify own effectiveness |
| Independent Verifier | Checks implementation and effectiveness | Review evidence and approve/reject effectiveness | Must be different from the CAPA owner |
| Document Author | Creates and revises procedures/forms | Draft, edit and submit revisions | Cannot mark a document approved unless granted approver role |
| Document Approver | Controls document release | Approve/reject revisions and define effective date | Cannot approve own authored revision |
| Read-only Viewer | Reviews approved information | View permitted audits, reports and controlled documents | No edit, delete or approval permissions |

## Permission design principles

1. Least privilege: grant only actions required for the assigned role.
2. Separation of duties: author ≠ approver; CAPA owner ≠ effectiveness verifier.
3. Immutable evidence trail: changes to findings, references, approvals and verification must be attributable and reviewable.
4. Explicit scope: permissions are limited to the selected workspace/site and audit where a multi-user backend exists.
5. No implied security: the current static/offline build cannot enforce authenticated multi-user authorization. This matrix is a target domain model until a secure backend is approved and implemented.
6. Local-only clarity: show that local records are on this browser/device and are not shared with a team.
7. No access escalation from UI hiding alone; backend authorization is required for any future multi-user release.

## Sensitive operations requiring elevated authorization

- Delete an audit or permanently remove evidence.
- Replace an imported backup over existing records.
- Approve or withdraw a controlled document.
- Verify CAPA effectiveness or close a finding.
- Change a verified reference mapping or source edition.
- Export a report containing confidential customer/site information.
- Enable cloud sync, identity provider, external integrations or publication.

## Permission test scenarios

- Auditor cannot approve own CAPA effectiveness.
- CAPA owner cannot mark their own action independently verified.
- Document author cannot approve their own revision.
- Viewer cannot edit or delete any record.
- User cannot see or change another site’s records without explicit permission.
- A static/local deployment never presents these target roles as enforced multi-user security.

## Step 04 acceptance

- [x] Roles and sensitive operations are identified.
- [x] Separation-of-duty controls are specified.
- [x] Current static app limitation is explicit.
- [ ] Map roles to actual UI permissions and backend enforcement only after architecture and authentication decisions.
