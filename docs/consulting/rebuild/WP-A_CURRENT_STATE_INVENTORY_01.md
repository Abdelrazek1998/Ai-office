# WP-A — Current-State Repository & Product Inventory 01

**Project:** FOOD SAFETY ATLAS / FSA-REBUILD-2026-01  
**Work package:** ISEP-001 / Stage 0 / WP-A  
**Task ID:** WP-A-INV-001  
**Inventory owner:** PM-01 (Planning Manager)  
**Evidence collection:** KM-01, DSA-01, OP-01 (tool-assisted readback)  
**Independent challenge required:** INSP-DATA-03, INSP-PROD-04, INSP-STD-02, INSP-FS-01, INSP-QA-07  
**Date:** 2026-12-19  
**Status:** INVENTORY BASELINE RECORDED — inspector challenge and GM-01 gate PENDING  
**Repository:** `Abdelrazek1998/Ai-office`  
**Branch:** `rebuild/consulting-app-from-zero`  
**Branch HEAD:** `de0e03c7ae8aeb434ebcb47e7fd3499ea48ff4db`  
**Tree SHA:** `391496c63da25a43290c22df0343787b75ace0f9`

## 1. Scope and method

- Read the current branch ref and commit metadata before inventory.
- Retrieved the recursive Git tree; GitHub returned `truncated=false`.
- Counted tracked tree entries and file blobs; listed every file path and blob SHA in Appendix A.
- Read the canonical application entry HTML, CSS/JS references, reference library, audit-library files, key rebuild plans/reviews, role roster, governance board, continuity brief, FSSC registers and portfolio-review record.
- Inspected source-level implementation for persistence and backup/import behavior.
- This is a repository/source inventory, not a live browser run, penetration test, standards audit, site audit or independent human review.

## 2. Repository baseline

| Measure | Observed |
|---|---:|
| Recursive tree entries | 224 |
| Tracked files (blobs) | 188 |
| Directories | 36 |
| Tree response truncated | No |
| Top-level file counts | `.agents`: 2; `.github`: 3; `AGENTS.md`: 1; `docs`: 111; `employees`: 14; `INTEGRATION`: 1; `knowledge`: 2; `MIGRATION`: 1; `OFFICE_CHARTER.md`: 1; `office`: 4; `projects`: 37; `README.md`: 1; `SECURITY.md`: 1; `tasks`: 1; `templates`: 2; `tests`: 3; `workflows`: 3 |

The branch HEAD is the commit that records the user's department task-decomposition/approval-chain clarification. The previous search result for the default branch was not used as this branch's baseline.

## 3. Canonical product source and runtime facts

The canonical application under `docs/consulting/` is a static Arabic RTL HTML/CSS/JavaScript application. `index.html` loads local `reference-library.js` followed by `app.js`. The main UI contains six primary work areas: home, setup, audit, NC/CAPA, document library and reports.

Observed in source:
- Browser-local persistence uses LocalStorage (`fsco_offline_v1` plus save/filter/backup metadata keys).
- No IndexedDB implementation was found in the canonical app source.
- No hosted backend, authentication, multi-user authorization or cloud synchronization is implemented in this branch's canonical app.
- JSON backup export exists.
- JSON restore/import exists with preview/confirmation and basic record-count/file-size checks. Source presence is not proof of a successful restore round-trip; that needs a browser test.
- The reference library is loaded as a local script, not fetched from a remote API.
- The UI and source are present; current product-wide browser verification must be tied to the exact branch HEAD and the relevant current test workflow before acceptance.

## 4. Actual data assets found — not empty, not yet authoritative

### 4.1 Audit library

| Asset | Observed content | Classification / restriction |
|---|---|---|
| `industry-catalog.json` | 18 industry/category options, 22 product options, 28 process options, 9 named standards/reference choices | PARTIALLY VERIFIED. Taxonomy/options exist; selecting a category does not itself prove site applicability or certification scope. |
| `process-checklists.json` | 15 checklist groups, 99 original questions | DEMONSTRATION / UNVERIFIED. File itself labels the content as draft; questions are not a complete or approved audit checklist and are not mapped one-by-one to verified clauses. |
| `requirement-record.schema.json` | Requirement record schema | PARTIALLY VERIFIED. Schema is a data contract, not populated normative knowledge. |
| `source-register.md` | Official source links and edition metadata for FSSC V7, ISO 22000, ISO 22002 parts and Codex | PARTIALLY VERIFIED. Source register exists; every source/version/access/license and live amendment state still needs independent recheck before release. |
| `clause-traceability-and-reporting.md` | Clause traceability, relationship and NC evidence/reporting rules | PARTIALLY VERIFIED. Policy document exists; it does not prove that individual catalogue items satisfy it. |
| `reference-library.js` | 10 standard metadata entries; FSSC V7 additional-requirement records; sector profile metadata | PARTIALLY VERIFIED. Code explicitly sets `mappingPolicy: "needs-review"` and `exactClauseMappingEnabled: false`. |

### 4.2 FSSC project registers

| Asset | Rows (excluding header) | Observed status |
|---|---:|---|
| `FSMS_REQUIREMENTS_MASTER_REGISTER.csv` | 20 | High-level requirement families; entries sampled show PENDING INFORMATION / site-scope evidence required. |
| `FSSC_ADDITIONAL_REQUIREMENTS_REGISTER.csv` | 18 | Clause-labelled FSSC V7 topics; entries sampled show PENDING SITE EVIDENCE / CLAUSE VERIFICATION. |
| `PRP_MASTER_PROGRAMME.csv` | 20 | Programme areas; status is PENDING INFORMATION, applicability/site evidence required. |
| `DOCUMENT_REGISTER.csv` | 37 | Document-control register; first rows explicitly PLANNED — NOT CREATED. Register entries are not proof that the controlled documents exist. |

The repository also contains FSSC methods, procedures, audit/verification frameworks, lab plans, corrective-action reports and work-package records. These are useful working assets, but the current site identity, scope/category, process/product baseline, legal/customer requirements and site records are not established. Do not convert templates or planned records into completed site evidence.

### 4.3 Important distinction

The earlier EBM-FS-001 finding accurately described the *prototype's 12-question demonstration catalogue*. It did not prove that every canonical or legacy repository data asset was empty. This Stage 0 inventory now confirms the existence of additional audit-library and FSSC project data. It does **not** promote those assets to verified normative content. The controlling HOLD remains in force until each relevant item is source-checked, mapped, reviewed and approved.

## 5. Design, engineering, workflow and QA assets

- Canonical product: `docs/consulting/index.html`, `app.css`, `app.js`, `reference-library.js`, `sw.js`, `manifest.webmanifest`.
- Separate exploratory prototype: `docs/consulting/prototype/`; its README marks sample data as demonstration, LocalStorage as non-production, and the process illustration as SVG rather than Three.js.
- Design system: `docs/consulting/design-system/` and Atlas design records in `docs/consulting/rebuild/`.
- UX/product specifications: user flows, personas/journeys, wireframes, design critiques, design director mandate, requirements and WBS.
- Tests: `tests/consulting-smoke.js`, `tests/consulting-accessibility.js`, `tests/consulting-prototype-smoke.js`, plus a lab-matrix Python test.
- Workflows: three GitHub Actions workflow files under `.github/workflows/`.
- The current code and test files need exact-HEAD execution and independent result review; the existence of test source is not a PASS.
- Design skills are stored with some license files and provenance references; individual source/license/redistribution checks are not complete.

## 6. Initial classification register

| Artifact / scope | Classification | Reason / next verification |
|---|---|---|
| Canonical app HTML/CSS/JS/PWA shell | PARTIALLY VERIFIED | Source exists; runtime behavior, browser state, mobile/keyboard and current exact-commit test status must be revalidated. |
| Audit industry/product/process catalog | PARTIALLY VERIFIED | Lists exist; category applicability and taxonomy need domain review. |
| 99 process checklist questions | DEMONSTRATION | Explicit draft; no verified clause mapping or complete audit coverage. |
| Standard metadata/reference library | PARTIALLY VERIFIED | Metadata present; exact clause mapping is deliberately disabled. |
| FSSC additional requirements register | PARTIALLY VERIFIED | 18 records exist; clause/site verification remains pending in the register. |
| ISO/FSMS requirement-family register | PARTIALLY VERIFIED | 20 high-level rows; site evidence/applicability pending. |
| PRP programme register | PARTIALLY VERIFIED | 20 programme rows; site applicability/evidence pending. |
| FSSC document register | PARTIALLY VERIFIED | 37 planned/register entries; several explicitly not created. |
| Prototype folder | DEMONSTRATION | Not the canonical product; sample UI and data only. |
| Data model implementation specification | PARTIALLY VERIFIED | Approved design specification, but IndexedDB and production data layer are not implemented. |
| Prior Phase 1 design/repository records | STALE | Historical baseline; superseded where newer Phase 2, ISEP-001, IIC and EBM decisions exist. Preserve as history, do not treat as current direction without reconciliation. |
| Atlas design system and product direction | PARTIALLY VERIFIED | Direction and source assets exist; final rendered acceptance and end-to-end product validation remain open. |
| Tests and CI workflows | PARTIALLY VERIFIED | Test sources/workflows exist; exact current HEAD run, billing safety and independent review need confirmation. |
| Employee roster and role charters | PARTIALLY VERIFIED | Role definitions exist; virtual roles are not proof of human credentials or actual independent background execution. |
| Third-party design skill references | PARTIALLY VERIFIED | Files exist; provenance/license review must be completed per source before redistribution/use claims. |
| FSSC site implementation materials | PARTIALLY VERIFIED | Draft frameworks and procedures exist; actual site-specific evidence and competent approval are missing. |
| Historical / superseded design concepts | STALE | Retained for decision traceability; not an implementation blueprint. |

No duplicate or conflict status is asserted solely from filenames. A content-level duplicate/conflict reconciliation remains an open action; no files were deleted or overwritten. Files not substantively read are marked UNVERIFIED rather than being upgraded merely because they exist in the tree.

## 7. HR / role coverage observations for HR-01

- `employees/ROSTER.md` lists 14 employee-role files/entries, including the core management, FS, research, architecture, QA assurance, HR, PM and KM roles.
- The seven specialist roles authorized by EBM-FS-001 and eight independent inspector roles were initially defined in separate charters/protocols; HR-01 has now consolidated them with design and engineering roles in `employees/ROSTER.md` at commit `804e04a49aaf29368439415aba7cb57e8e78fdd0`.
- The design-team subroles (UX Researcher, UX Architect, UI Designer, Interaction Designer, Design System Engineer, Accessibility Specialist, QA Designer) and development roles (FE-01, DV-01, QAA-01, AS-01) are not all reflected as individually named entries in the roster.
- HR-01 must complete role-by-role competence evidence, task eligibility and independent-review conflict checks; the consolidated roster and department mapping are now recorded. Do not claim credentials based on role labels.

## 8. Open risks and next task ownership

| ID | Finding / risk | Owner | Required evidence |
|---|---|---|---|
| WP-A-01 | Checklist questions are not clause-verified | FS-01 + FS specialists + RA-STD-01 | Bounded sample map, exact edition/clause, source/license and independent review |
| WP-A-02 | Cross-standard relationship map not verified | FS-MAP-01 | Directed relationship register with type, rationale, source and independent reviewer |
| WP-A-03 | LocalStorage is not the approved IndexedDB domain store | DSA-01 | Approved schema implementation, migrations, restore and integrity tests |
| WP-A-04 | Document register includes planned but non-existent procedures | PM-01 + document control owner | Reconcile register status with actual files and approval state |
| WP-A-05 | Role roster omits several specialist/inspector/design/engineering role IDs | HR-01 | Single role roster, department ownership, competence packs and reviewer-independence matrix |
| WP-A-06 | Exact-commit browser/visual/assistive technology evidence is incomplete | IVV-01 + QAA-01 + UX-01 | Current HEAD run IDs, reports, screenshots, manual review limitations |
| WP-A-07 | Potential duplicate/conflicting legacy data not fully reconciled | KM-01 + DSA-01 + INSP-DATA-03 | Content-level duplicate/conflict report; preserve all originals |
| WP-A-08 | Site-specific FSSC/FSMS assumptions lack authorized site baseline | FS-01 + OP-01 | Verified site scope, product/process/line records and authorized source evidence |

## 9. Stage 0 exit decision

**PM-01 recommendation:** inventory baseline recorded; continue to HR role reconciliation and independent inspector challenge.  
**INSP-DATA-03 / INSP-PROD-04 / INSP-STD-02 / INSP-FS-01 / INSP-QA-07:** not yet recorded in this document; their independent challenge is still required.  
**GM-01:** no Stage 1 authorization recorded in this document.  
**Release:** no merge, deployment, Pages settings change or live application replacement.

## Appendix A — Complete tracked-file manifest

The classification shown is per-file: PARTIALLY VERIFIED means the content was directly inspected but remains limited; DEMONSTRATION identifies explicitly illustrative/draft assets; STALE identifies superseded planning/design records; UNVERIFIED means only presence/path/blob was inventoried and substantive content review remains open. These are not independent approvals. Blob SHA is recorded to anchor the inventory to the exact tree.

| Path | Classification | Blob SHA |
|---|---|---|
| `.agents/skills/office-code-quality/SKILL.md` | PARTIALLY VERIFIED | `f4a17def31ee299b3d8ac87bd57eefe387090a54` |
| `.agents/skills/office-ui-review/SKILL.md` | PARTIALLY VERIFIED | `684558b60b6eb1a9bad746e63ed3ce03e1a5b8c6` |
| `.github/workflows/consulting-prototype-quality.yml` | PARTIALLY VERIFIED | `61ff6859eb4359a4eee8f93d4befd2d82cf85d2a` |
| `.github/workflows/consulting-quality.yml` | PARTIALLY VERIFIED | `5b2afdf9ab5aae536c1e5db3606925264e3f35ad` |
| `.github/workflows/consulting-toolchain-quality.yml` | PARTIALLY VERIFIED | `e9d9a403c123dbc151fd80c4497510a5459ad933` |
| `AGENTS.md` | PARTIALLY VERIFIED | `5ff54f1dcb557e636ae648f9724806349cd2ccc6` |
| `docs/app.js` | PARTIALLY VERIFIED | `e8f73b9b4952ff1631b800f70752bb82e295efb3` |
| `docs/consulting/app.css` | PARTIALLY VERIFIED | `506cc44a606808da09c823a7cc326700aa40e482` |
| `docs/consulting/app.js` | PARTIALLY VERIFIED | `f667ed3b42ae35ab030f37857e13cdc7c653fd15` |
| `docs/consulting/audit-library/clause-traceability-and-reporting.md` | PARTIALLY VERIFIED | `be4332a476379be09d2d5decfb6c761144207cd6` |
| `docs/consulting/audit-library/industry-catalog.json` | PARTIALLY VERIFIED | `33a84861bcd8004f3fc4cd2d09660c71116ccc36` |
| `docs/consulting/audit-library/process-checklists.json` | DEMONSTRATION | `a117a88e1fe7f4d501fe7391477ec93de8ae72cb` |
| `docs/consulting/audit-library/README.md` | PARTIALLY VERIFIED | `07fcd512d6ad18344c832e8535d1b48c932f8d81` |
| `docs/consulting/audit-library/requirement-record.schema.json` | PARTIALLY VERIFIED | `7aea3a3ec34209f45f4a17eaa064c50a536f0b48` |
| `docs/consulting/audit-library/source-register.md` | PARTIALLY VERIFIED | `b687e61b06947cf69d8acb6094fd863049eeaf39` |
| `docs/consulting/design-rebuild/BASELINE_CRITIQUE.md` | PARTIALLY VERIFIED | `2466ff81dba6ad36c1a05d24c7841ba04cc18433` |
| `docs/consulting/design-rebuild/DESIGN_REBUILD_BRIEF.md` | PARTIALLY VERIFIED | `5d68e6bc52a9ce4353cd6ae52fcb2ba9f60cc0f0` |
| `docs/consulting/design-rebuild/OPERATIONS_STUDIO_V2_DECISION.md` | STALE | `517616a9591e6365c7f04a3e6ccda79fd885e61e` |
| `docs/consulting/design-rebuild/PRODUCT_MEMORY_LEDGER.md` | PARTIALLY VERIFIED | `c2b9613726255e789d2e035bbb47fbd8a25343cf` |
| `docs/consulting/design-rebuild/README.md` | PARTIALLY VERIFIED | `526cd89eed8db375ae5f3e81fe89f446b63d582a` |
| `docs/consulting/design-rebuild/TEAM_OPERATING_MODEL.md` | PARTIALLY VERIFIED | `5310a1d0ac79824bbaf07b8ec4f149f3bda59332` |
| `docs/consulting/design-rebuild/VISUAL_QA_REPORT.md` | PARTIALLY VERIFIED | `cb8d3b011773aaf361c0afa5d429464fcb64c4e1` |
| `docs/consulting/design-skills/anti-slop/SKILL.md` | PARTIALLY VERIFIED | `902e0927699d7cd79a7f79fb6e5860614f152e1a` |
| `docs/consulting/design-skills/dashboard/SKILL.md` | PARTIALLY VERIFIED | `4265976c16ab8c9f1861893f7f47ef35628e519a` |
| `docs/consulting/design-skills/design-taste/LICENSE` | PARTIALLY VERIFIED | `337c94b7827f9ec3b3822cb03cc45a0015e1c8da` |
| `docs/consulting/design-skills/design-taste/SKILL.md` | PARTIALLY VERIFIED | `798ac9f4d18632543970b2f6ec0a483a3c2c3b1a` |
| `docs/consulting/design-skills/frontend-design/LICENSE.txt` | PARTIALLY VERIFIED | `f433b1a53f5b830a205fd2df78e2b34974656c7b` |
| `docs/consulting/design-skills/frontend-design/SKILL.md` | PARTIALLY VERIFIED | `a5333457c414d20d625f307df945842c0952ecc3` |
| `docs/consulting/design-skills/impeccable/LICENSE` | PARTIALLY VERIFIED | `bb3f6d23b1f8025514a62a12b51b47d73e3c9aa9` |
| `docs/consulting/design-skills/impeccable/README.md` | PARTIALLY VERIFIED | `7e8dd0d2aab7b105bddcc3c57fa4101d6c2e9595` |
| `docs/consulting/design-skills/impeccable/reference/audit.md` | PARTIALLY VERIFIED | `a1f597ab138d6d89f6e5f5bbc202667aa318bfb8` |
| `docs/consulting/design-skills/impeccable/reference/craft-floor.md` | PARTIALLY VERIFIED | `4eaede646c02d7b66e91ec1b6bb992411185f558` |
| `docs/consulting/design-skills/impeccable/reference/critique-rubric.md` | PARTIALLY VERIFIED | `525c60a3ba8b3edbcbcf1fb0de1104eb8168d2cf` |
| `docs/consulting/design-skills/impeccable/reference/critique.md` | PARTIALLY VERIFIED | `7d19a81a3c9df5fae1abf13240ee0f00efaef209` |
| `docs/consulting/design-skills/impeccable/reference/operate.md` | PARTIALLY VERIFIED | `8dff88f81077faa5d314782a02e07de154eb8e35` |
| `docs/consulting/design-skills/impeccable/SKILL.src.md` | PARTIALLY VERIFIED | `4853b9c2a14d6a5c5b9cb54cd97801d6681f3465` |
| `docs/consulting/design-skills/motion/SKILL.md` | PARTIALLY VERIFIED | `5b2e9f8defe331fa739407bae734622cc571e575` |
| `docs/consulting/design-skills/README.md` | PARTIALLY VERIFIED | `3ba9a952370fb68827862656e3aefcd560dfef6d` |
| `docs/consulting/design-skills/typography/SKILL.md` | PARTIALLY VERIFIED | `be40fac0d842194e2bf804323a24645b64c6d2de` |
| `docs/consulting/design-skills/ui-ux-pro-max/LICENSE` | PARTIALLY VERIFIED | `1e71cbf26660f31903807d099fe902c098fc7e4c` |
| `docs/consulting/design-skills/ui-ux-pro-max/pro-rules.md` | PARTIALLY VERIFIED | `8e4295f0f0dc514516b2ad6943e343877d394bb2` |
| `docs/consulting/design-skills/ui-ux-pro-max/quick-reference.md` | PARTIALLY VERIFIED | `c9e56cc0c60c311360c58f22256ba18c92e280dd` |
| `docs/consulting/design-skills/ui-ux-pro-max/SKILL.md` | PARTIALLY VERIFIED | `5345c6f08256e0d7ac5a107d4261cc69219f3d6d` |
| `docs/consulting/design-system/MASTER.md` | PARTIALLY VERIFIED | `72b824e529bd050fdc8b98ae51203fa6b328cdea` |
| `docs/consulting/design-system/quality-gates.md` | PARTIALLY VERIFIED | `5c2cb05046ac474554312b69d35c3d400f3282c2` |
| `docs/consulting/design-system/tokens.css` | PARTIALLY VERIFIED | `a5f071330e06b6e813509a944db40e5c6d330162` |
| `docs/consulting/index.html` | PARTIALLY VERIFIED | `363a707f57b185de1b7ddbcc737699c0eb36864a` |
| `docs/consulting/manifest.webmanifest` | PARTIALLY VERIFIED | `58b9adddbb55082888b1688898f8d4b2444df21a` |
| `docs/consulting/prototype/index.html` | DEMONSTRATION | `74276800b240dce6d749308536c291b4ac130883` |
| `docs/consulting/prototype/PROTOTYPE_SOURCE_REVIEW_01.md` | DEMONSTRATION | `91340c66bf91e72fd97722bac8eb21de22ef3cd5` |
| `docs/consulting/prototype/README.md` | DEMONSTRATION | `791ea67251df0347c99e5ad49f822bade50f5e3a` |
| `docs/consulting/prototype/studio.css` | DEMONSTRATION | `5d7e4c29b01e0f87bad45e836d5cb1055d00339b` |
| `docs/consulting/prototype/studio.js` | DEMONSTRATION | `76be00e8ccb98c14238893dddc8af02f119e1211` |
| `docs/consulting/README.md` | PARTIALLY VERIFIED | `19f30bfb9a299d5e9eb3cb108dd520a257ce73fe` |
| `docs/consulting/rebuild/ACCESSIBILITY_REVIEW_ITERATION_01.md` | PARTIALLY VERIFIED | `5c009b0e86296e2123dc5869768e5f1f72bd2354` |
| `docs/consulting/rebuild/BOARD_GOVERNANCE_ADDENDUM_01.md` | PARTIALLY VERIFIED | `b552d677aeeda1bf83456b549c4d37266d31902f` |
| `docs/consulting/rebuild/BOARD_MINUTES_BR-DEV-ENV-002.md` | PARTIALLY VERIFIED | `f6d5790bdbb004f1c2ee2355f66653c9ba55cf1e` |
| `docs/consulting/rebuild/BOARD_MINUTES_WP11A_01.md` | PARTIALLY VERIFIED | `917ff060f7e11c987b35336c4f9a4f74411b7b24` |
| `docs/consulting/rebuild/BOARD_RESOLUTION_BR-001.md` | PARTIALLY VERIFIED | `952faa883e1a99c3ec8f7cebdf6da0beb3a91d34` |
| `docs/consulting/rebuild/BOARD_RESOLUTION_BR-DEV-ENV-003.md` | PARTIALLY VERIFIED | `c441d65988ed31d540805f46004dcbbceb4d089f` |
| `docs/consulting/rebuild/BOARD_RESOLUTION_BR-TOOLCHAIN-01.md` | PARTIALLY VERIFIED | `e53f3f3283d9fa9e92dafc01084aa5af50ffc9e5` |
| `docs/consulting/rebuild/BOARD_REVIEW_PDD_DATA_01.md` | PARTIALLY VERIFIED | `7423ebc092ffca284151714fdbdb93baf1ebcd11` |
| `docs/consulting/rebuild/COST_AND_BUILD_PIPELINE_REVIEW.md` | PARTIALLY VERIFIED | `0cb94f5d4a099dcfe9e02e3ed6e618f832eb2815` |
| `docs/consulting/rebuild/CTRL_UX_METHOD_ADAPTATION_01.md` | PARTIALLY VERIFIED | `e46a07658445ae069a01f0aedb8aec0438decd88` |
| `docs/consulting/rebuild/CURRENT_PRODUCT_AUDIT_02.md` | PARTIALLY VERIFIED | `48a739d67691228f0acf36645b5c7436a3260095` |
| `docs/consulting/rebuild/DATA_ARCHITECTURE_DIRECTION_01.md` | PARTIALLY VERIFIED | `e70c238aecc9403357d724ce79b9fa8a905615f1` |
| `docs/consulting/rebuild/DATA_MODEL_IMPLEMENTATION_SPEC_01.md` | PARTIALLY VERIFIED | `a165d1a486fd4c40a5f86e65a4930ac2ce6e5353` |
| `docs/consulting/rebuild/DECISION_LOG.md` | PARTIALLY VERIFIED | `343f84b6c4104fda398bd012aec62e17ee25e2f3` |
| `docs/consulting/rebuild/DESIGN_SYSTEM_ATLAS_01.md` | PARTIALLY VERIFIED | `d7ae5bb8308ef2a191e595b395ce7a0989a82df3` |
| `docs/consulting/rebuild/DESIGN_TEAM_ACTIVATION_01.md` | PARTIALLY VERIFIED | `c43d2c08b7d336f47d6e521edf8669f9a2f6b5bf` |
| `docs/consulting/rebuild/DEVELOPMENT_TOOLCHAIN_ASSESSMENT_01.md` | PARTIALLY VERIFIED | `e53e80f0514a088d5a243b66485bffe3d2569ed7` |
| `docs/consulting/rebuild/EMERGENCY_BOARD_MEETING_EBM-FS-001.md` | PARTIALLY VERIFIED | `c14b149aa68045620ecf75f77b50e7d1442a4e0a` |
| `docs/consulting/rebuild/EXECUTION_LOG_DEV_ENV_001_CYCLE_02.md` | PARTIALLY VERIFIED | `5611dad1571fc684bcf9090281d39ce0815513c5` |
| `docs/consulting/rebuild/EXECUTION_PLAN_DEV_ENV_002.md` | PARTIALLY VERIFIED | `1691be557977119ca0018e6fe5f09696a0c2ee21` |
| `docs/consulting/rebuild/EXECUTION_PLAN_WP11A_01.md` | PARTIALLY VERIFIED | `ee76d1b0c026b7f391452768b06f0d524b348773` |
| `docs/consulting/rebuild/HR_SPECIALIST_ROLE_CHARTERS_FS-001.md` | PARTIALLY VERIFIED | `2824d036745f536543dac9cdeee6fbb764a7bba3` |
| `docs/consulting/rebuild/INDEPENDENT_INSPECTOR_COUNCIL_IIC-001.md` | PARTIALLY VERIFIED | `329178febd03fe7edc3f3cc52e1ad961e6454027` |
| `docs/consulting/rebuild/INDEPENDENT_INSPECTOR_REVIEW_IIC-RVW-001.md` | PARTIALLY VERIFIED | `ee56073409fa243c856959f62b1ea827320ca806` |
| `docs/consulting/rebuild/INFORMATION_ARCHITECTURE_USER_FLOWS_01.md` | PARTIALLY VERIFIED | `10eb016f890026962bc7d5aa892f78914c5d7965` |
| `docs/consulting/rebuild/INTEGRATED_SEQUENTIAL_EXECUTION_PLAN_ISEP-001.md` | PARTIALLY VERIFIED | `d63f746a04066e480f180da60c4cf951be6e6f14` |
| `docs/consulting/rebuild/IVV_PROTOTYPE_SOURCE_REVIEW_02.md` | PARTIALLY VERIFIED | `c0398d74ce7110b711c5b020952b8dd4fab6ec62` |
| `docs/consulting/rebuild/KM01_CONTINUITY_BRIEF_DEV_ENV_001.md` | PARTIALLY VERIFIED | `77baa49b8dddc4125430649e1fb380a3269e65a6` |
| `docs/consulting/rebuild/MEETING_TEMPLATE.md` | PARTIALLY VERIFIED | `f2480d23c729ace364b5e126821e0d4d2c80cdcf` |
| `docs/consulting/rebuild/PDD_DESIGN_CRITIQUE_01.md` | PARTIALLY VERIFIED | `4786573bb28ee8db2bd38ce5adcb644c323e9cbc` |
| `docs/consulting/rebuild/PHASE1_REVIEW_MEETING_01.md` | STALE | `b3f865a86fbac558de25ee9c836fe2716ecda71f` |
| `docs/consulting/rebuild/PHASE1_STEP01_REPOSITORY_INVENTORY.md` | STALE | `447d0c2847c0ef4765db010fbeecc74a91e400e2` |
| `docs/consulting/rebuild/PHASE1_STEP02_REUSE_CLASSIFICATION.md` | STALE | `49472f7bdc25ba23027fb762944255aeea08cf54` |
| `docs/consulting/rebuild/PHASE1_STEP03_PRODUCT_REQUIREMENTS.md` | STALE | `4ac68f7ead7c1fff3f8bc9fa39acc01a924c1d45` |
| `docs/consulting/rebuild/PHASE1_STEP04_ROLE_PERMISSION_MODEL.md` | STALE | `da49f62308fc14f3e4f02a70beeb313f8d93cb06` |
| `docs/consulting/rebuild/PHASE1_STEP05_END_TO_END_WORKFLOWS.md` | STALE | `d0db6bf1c47864421be380a36ba410460249bfaa` |
| `docs/consulting/rebuild/PHASE1_STEP06_STANDARDS_SOURCE_REGISTER.md` | STALE | `7073a8c4a0b20a2ea872eb99ceeea2f4705c3d59` |
| `docs/consulting/rebuild/PHASE1_STEP07_DATA_MODEL.md` | STALE | `abf1d068b24ecd9d99f16383381d5a432392034a` |
| `docs/consulting/rebuild/PHASE1_STEP08_FILTER_ENGINE_SPEC.md` | STALE | `8af75a60d8b32dcd0f96cb33faf9cf472f5ce9a3` |
| `docs/consulting/rebuild/PHASE1_STEP09_OFFLINE_PERSISTENCE_RECOVERY.md` | STALE | `934cc8bd06c908acf2deda55f6eb3007560eff49` |
| `docs/consulting/rebuild/PHASE1_STEP10_ARCHITECTURE_AND_TRACEABILITY.md` | STALE | `7685dc72986e94d40664dd3ba1bf6a264d5665a3` |
| `docs/consulting/rebuild/PHASE2_EXECUTION_DIRECTIVE_01.md` | PARTIALLY VERIFIED | `3606f13c2efd46c0464be7fa268331a405268c7a` |
| `docs/consulting/rebuild/PHASE2_PROGRESS_REPORT_01.md` | PARTIALLY VERIFIED | `32548c1966fe7d8f10ce20ed3439a9a78b8233d3` |
| `docs/consulting/rebuild/PHASE2_STEP11_DESIGN_SYSTEM_BRIEF.md` | PARTIALLY VERIFIED | `3319ae64745e9419af57c5e66e98d4a71a3800ce` |
| `docs/consulting/rebuild/PLAYWRIGHT_INTERACTION_COVERAGE_01.md` | PARTIALLY VERIFIED | `527c7cd69daccfcbdc8ddb5460591dea687a4aaa` |
| `docs/consulting/rebuild/PRODUCT_DESIGN_DIRECTOR_MANDATE_01.md` | PARTIALLY VERIFIED | `91bb59b6b21ece8169b2e1acb7bae55fb7c1ffd7` |
| `docs/consulting/rebuild/PROJECT_CHARTER.md` | PARTIALLY VERIFIED | `10a3df524f2530db2342e2c1b8d584cfacd97e4f` |
| `docs/consulting/rebuild/RESET_SCOPE.md` | PARTIALLY VERIFIED | `daa4cafcae00aef968c4ad76edb26dd2149370bc` |
| `docs/consulting/rebuild/RESPONSIBILITY_MATRIX.md` | PARTIALLY VERIFIED | `2453abf47743b90500ea3aa73cc24892f1234706` |
| `docs/consulting/rebuild/TECHNICAL_STACK_RECOMMENDATION.md` | PARTIALLY VERIFIED | `fe782e134e4749cc26da00dafcd49e35942b60c7` |
| `docs/consulting/rebuild/UX_RESEARCH_PERSONAS_JOURNEYS_01.md` | PARTIALLY VERIFIED | `2e2760ff04a737083f44a80b8b2ae55d0b9bb9a6` |
| `docs/consulting/rebuild/VALIDATION_PLAN.md` | PARTIALLY VERIFIED | `e67acd726c3d3e52e6d691384e19b1a5570b4069` |
| `docs/consulting/rebuild/VISUAL_CRITIQUE_ITERATION_01.md` | PARTIALLY VERIFIED | `a4cc42a02e4253e4c0dfbb11cb74757c93b60b87` |
| `docs/consulting/rebuild/WIREFRAMES_ALL_SCREENS_01.md` | PARTIALLY VERIFIED | `6d93baac9fe7dbc220f199b786ab1d80eda0ff05` |
| `docs/consulting/rebuild/WORK_BREAKDOWN_STRUCTURE.md` | PARTIALLY VERIFIED | `de471627f67e65b2769ac26822989f3c2a219a14` |
| `docs/consulting/reference-library.js` | PARTIALLY VERIFIED | `cdb671fd75517ea846f192e1a0825c7e644e61f5` |
| `docs/consulting/ROLE_SKILLS_CATALOG.md` | PARTIALLY VERIFIED | `99db1aea4e251dded8fc144e9411e5dffffb63ce` |
| `docs/consulting/sw.js` | PARTIALLY VERIFIED | `e44b1e30f04e4f698a1892699a74a9f5b00e6aed` |
| `docs/consulting/TEAM_SKILLS.md` | PARTIALLY VERIFIED | `fdfdcd925a23d1fbde984d477be26b030e8cee09` |
| `docs/DESIGN_SYSTEM.md` | PARTIALLY VERIFIED | `63167862921e3a4b3488d4e195d94de0876a9d32` |
| `docs/index.html` | PARTIALLY VERIFIED | `182b1b304e2dd99f41f217513da0083f48492cd0` |
| `docs/README.md` | PARTIALLY VERIFIED | `fbc767353f499d4678b5dd78edfb001a218237b8` |
| `docs/styles.css` | PARTIALLY VERIFIED | `67764b821778097567356c6a749a8d3862dafacf` |
| `employees/CAREER_ADVISOR.md` | PARTIALLY VERIFIED | `e5060b46a371952d8f3acdfefd69f8dd1e913410` |
| `employees/DIGITAL_SYSTEMS_ARCHITECT.md` | PARTIALLY VERIFIED | `e381b8601df935076da85883402915082061dfb2` |
| `employees/EXECUTIVE_SECRETARY.md` | PARTIALLY VERIFIED | `d942c7bf2466a0824559e5eb8a98b82bb74e8242` |
| `employees/FOOD_SAFETY_FSSC22000_V7.md` | PARTIALLY VERIFIED | `ae4c62251341eb944446c892f3b0da14bef3933c` |
| `employees/GENERAL_MANAGER.md` | PARTIALLY VERIFIED | `a4d836fe811e7de44bee82968e9400923c55a336` |
| `employees/HR_MANAGER.md` | PARTIALLY VERIFIED | `9f51d28dc2506b1377d1224a2fb5fa1ed65e4c9b` |
| `employees/INTERNAL_AUDIT_MANAGER.md` | PARTIALLY VERIFIED | `a613050dc4a9f334f8aeec561450938366a0c346` |
| `employees/INTERNAL_VALIDATION_MANAGER.md` | PARTIALLY VERIFIED | `356ca8e6687761d7d4766352a9af7281d0a217c5` |
| `employees/KNOWLEDGE_MANAGER.md` | PARTIALLY VERIFIED | `57c60cd8fe265f4098ad5f202655a94b972f4bb4` |
| `employees/OPERATIONS_MANAGER.md` | PARTIALLY VERIFIED | `bdf5d51b998c95a80765f0c080d136e257df8ec5` |
| `employees/PERSONAL_CHIEF_OF_STAFF.md` | PARTIALLY VERIFIED | `ea9e527a5d65077221887086669a08af22641bec` |
| `employees/PROJECT_MANAGER.md` | PARTIALLY VERIFIED | `837292141be8d247b24c01b8fe463758bdb07b5a` |
| `employees/RESEARCH_ANALYST.md` | PARTIALLY VERIFIED | `8c1ebeca616542eb9cc5cb555d51d8fa85d62d91` |
| `employees/ROSTER.md` | PARTIALLY VERIFIED | `01b73da455ae41fe7e9bdfdd904193b212fd66fb` |
| `INTEGRATION/UPSTREAM_SKILLS_REGISTER.md` | PARTIALLY VERIFIED | `840e92b92912faca0cb266a66753cdb32067014d` |
| `knowledge/KNOWLEDGE_POLICY.md` | PARTIALLY VERIFIED | `5a9e8d23d14a2cd330cf1315741ba56b5abc5bea` |
| `knowledge/PRINCIPAL_WORKING_PROFILE.md` | PARTIALLY VERIFIED | `929f92041695f2e2eaac0d1dbfc557fbc3d5aa4d` |
| `MIGRATION/REPOSITORY_RECONCILIATION.md` | PARTIALLY VERIFIED | `cc8b4df2858cd66c9dc553ffc3d01715a8dd227a` |
| `OFFICE_CHARTER.md` | PARTIALLY VERIFIED | `09f144cd2ec881f307827a5fa1c8cc14858fa4d3` |
| `office/ACTIVITY_AND_HANDOFF_LEDGER.md` | PARTIALLY VERIFIED | `cae749d945a8d6dd24fd54a80e5025ea3f733487` |
| `office/DECISION_AND_ESCALATION_POLICY.md` | PARTIALLY VERIFIED | `ba918c8e2ddfa68cbfca6e064942f8fcfd12df57` |
| `office/OPERATING_BOARD.md` | PARTIALLY VERIFIED | `c7ca9112688a75f2dd9b4b9ca193f33aef277ff4` |
| `office/ZERO_COST_POLICY.md` | PARTIALLY VERIFIED | `5d552cc035294c298229ddb93bc6758d2703ddec` |
| `projects/FSSC22000_V7/DOCUMENT_REGISTER.csv` | PARTIALLY VERIFIED | `a323bd818652b8f9a031a1ab2017f89cc8bb5a09` |
| `projects/FSSC22000_V7/FSMS_REQUIREMENTS_MASTER_REGISTER.csv` | PARTIALLY VERIFIED | `b6a6fde86274f812c3a1f1b2dbe431f8a43de4be` |
| `projects/FSSC22000_V7/FSSC_ADDITIONAL_REQUIREMENTS_REGISTER.csv` | PARTIALLY VERIFIED | `ab3cbd650ba423b759cc4231d4aa14b59d45795d` |
| `projects/FSSC22000_V7/GAP_ASSESSMENT_METHOD.md` | PARTIALLY VERIFIED | `bc4c9142d97a5019b9457e0579d0bdaa58af8c10` |
| `projects/FSSC22000_V7/HACCP_STUDY_METHOD.md` | PARTIALLY VERIFIED | `1b435448fa99b28078db2bcccd2099a1d037346e` |
| `projects/FSSC22000_V7/IA-002_CORRECTIVE_ACTION_PLAN.md` | PARTIALLY VERIFIED | `c5d4e72e12430d6644b52acaa034f8653c8e3d91` |
| `projects/FSSC22000_V7/IA-002_REPOSITORY_AND_FSMS_DOCUMENT_REVIEW.md` | PARTIALLY VERIFIED | `603d580e869359d3263723d073b7c0c401154f26` |
| `projects/FSSC22000_V7/IA-003_FULL_PORTFOLIO_REVIEW_AND_MANAGEMENT_CAPA.md` | PARTIALLY VERIFIED | `875765020fa7f50f15276c36e623d5f204d2e9d0` |
| `projects/FSSC22000_V7/IA-01_INTERNAL_AUDIT_CHECKLIST.md` | PARTIALLY VERIFIED | `ef79e22b461db1eaab9fb360ba38844dc8f6dc7d` |
| `projects/FSSC22000_V7/INTERNAL_ASSURANCE_FRAMEWORK.md` | PARTIALLY VERIFIED | `fa907f62dd24a36a34aee4a7bacc2e726b2b0555` |
| `projects/FSSC22000_V7/IVV-002_FSSC_ADDITIONAL_REQUIREMENTS_TECHNICAL_CROSSCHECK.md` | PARTIALLY VERIFIED | `61b7f5bad57f0f41fe1071fd27adc11d4125de37` |
| `projects/FSSC22000_V7/IVV-01_VALIDATION_VERIFICATION_CHECKLIST.md` | PARTIALLY VERIFIED | `0783ccc2c072d7c8bed14f65d4be74e6029d06a3` |
| `projects/FSSC22000_V7/LAB-003_MANAGEMENT_QUALITY_AND_INTERNAL_INSPECTION_REPORT.md` | PARTIALLY VERIFIED | `41f3184f486ed5dd766df527e3c5f6867ca3be1c` |
| `projects/FSSC22000_V7/LAB-004_CORRECTIVE_ACTION_AND_EFFECTIVENESS_PLAN.md` | PARTIALLY VERIFIED | `c824ca1c36cdd666f826e13aee3968d78bd074a5` |
| `projects/FSSC22000_V7/LAB-F-01_MASTER_SAMPLING_TESTING_MATRIX.csv` | PARTIALLY VERIFIED | `b3640b23f0def41f30f870d1eeef1f1b00de84ad` |
| `projects/FSSC22000_V7/LABORATORY_FORMS_AND_REGISTERS_PACK.md` | PARTIALLY VERIFIED | `53b7846ed387dd72090f748aa3cabf60dab4813d` |
| `projects/FSSC22000_V7/LABORATORY_SOURCE_REGISTER_AND_COMPLIANCE_REVIEW.md` | PARTIALLY VERIFIED | `fd9c4d7c789b290c3b075b06cc0f14a90b3bd0b0` |
| `projects/FSSC22000_V7/LABORATORY_TESTING_MASTER_PLAN.md` | PARTIALLY VERIFIED | `b27c57da0bfa3b4279173875ee6e3cd15e43bea6` |
| `projects/FSSC22000_V7/MASTER_IMPLEMENTATION_PLAN.md` | PARTIALLY VERIFIED | `b8a3293f968f5f8c3ba8a082fda788df34f06dc7` |
| `projects/FSSC22000_V7/NONCONFORMING_PRODUCT_AND_PRODUCT_HOLD_PROCEDURE.md` | PARTIALLY VERIFIED | `33f93fb2c68d23aa9c176f9f446c699794bfde7d` |
| `projects/FSSC22000_V7/OPEN_ITEMS.md` | PARTIALLY VERIFIED | `f326698fd817d21f8bd59e689bd4b23fe2016fd8` |
| `projects/FSSC22000_V7/PRP_APPLICABILITY_FRAMEWORK.md` | PARTIALLY VERIFIED | `e3b5ee800ad2603ac39fe342713efc22f7082107` |
| `projects/FSSC22000_V7/PRP_MASTER_PROGRAMME.csv` | PARTIALLY VERIFIED | `9c5a350a2b54b523be891d656eef7f57c206f418` |
| `projects/FSSC22000_V7/README.md` | PARTIALLY VERIFIED | `f5d2767b2de7810dbf4c35d13dd6014570339dac` |
| `projects/FSSC22000_V7/SITE_DATA_REQUEST.md` | PARTIALLY VERIFIED | `ee63ff513fd171fe295adbc68d5b099afd2d6f1f` |
| `projects/FSSC22000_V7/SUPPLIER_APPROVAL_AND_MONITORING_PROCEDURE.md` | PARTIALLY VERIFIED | `c2977a139fe55b6d177d95de01f98c9926d8558e` |
| `projects/FSSC22000_V7/TASK-FSMS-001.md` | PARTIALLY VERIFIED | `1977a97e14effe3b3cdc213ed6f40c4898f53631` |
| `projects/FSSC22000_V7/TASK-FSMS-002.md` | PARTIALLY VERIFIED | `71396bf0862b20aee030a91ec6d080a83b83bb24` |
| `projects/FSSC22000_V7/TASK-FSMS-003_SCOPE_AND_SITE_BASELINE.md` | PARTIALLY VERIFIED | `cc9bd16672c2a59a11ef91d7cadf8f56f356ea90` |
| `projects/FSSC22000_V7/TASK-FSMS-004_REQUIREMENTS_AND_PRP_MAPPING.md` | PARTIALLY VERIFIED | `9b5b1f2a413cb11e6b05800d5a9d41162fccab88` |
| `projects/FSSC22000_V7/TASK-FSMS-005_HACCP_STUDIES.md` | PARTIALLY VERIFIED | `02d8a475239ed26261e0cc3ce68e2213ba170956` |
| `projects/FSSC22000_V7/TASK-FSMS-006_FSSC_ADDITIONAL_REQUIREMENTS.md` | PARTIALLY VERIFIED | `1c246912cad4cf76fa1219c41ff9c60dd243fc4b` |
| `projects/FSSC22000_V7/TASK-FSMS-007_INTERNAL_ASSURANCE.md` | PARTIALLY VERIFIED | `99af89633f729b91986f260c54aad009bcf85bb2` |
| `projects/FSSC22000_V7/tests/test_validate_lab_matrix.py` | PARTIALLY VERIFIED | `b70528aec3e380e2b5a728ed3a8396f4c4cd01a1` |
| `projects/FSSC22000_V7/tools/validate_lab_matrix.py` | PARTIALLY VERIFIED | `320382ed234b6e238556e614b8cce352c91dfdf7` |
| `projects/FSSC22000_V7/TRACEABILITY_WITHDRAWAL_RECALL_PROCEDURE.md` | PARTIALLY VERIFIED | `4495edc93baf6728ac41f0fd0a680fd532010b83` |
| `projects/FSSC22000_V7/V7_SOURCE_CONTROL_REGISTER.md` | PARTIALLY VERIFIED | `408b12717ed46585528274b78058c6d23e60c146` |
| `README.md` | PARTIALLY VERIFIED | `d6b5847b0106eaa9c1f0421eecb74fcaa918f754` |
| `SECURITY.md` | PARTIALLY VERIFIED | `dd74dab21472ddc605e9470ae221b0d2876c9786` |
| `tasks/DSA-001_FREE_MOBILE_OFFICE_ASSESSMENT.md` | PARTIALLY VERIFIED | `e605d18a344f03a07a32e512af8d8864b755731e` |
| `templates/QUALITY_REVIEW_REPORT.md` | PARTIALLY VERIFIED | `39c4e7d1caa804ef48f3aeca981bdbc070a1168e` |
| `templates/TASK_CARD.md` | PARTIALLY VERIFIED | `544e8abaa6fc55d5283715bbbf9c3f260bd6ca92` |
| `tests/consulting-accessibility.js` | PARTIALLY VERIFIED | `86221a63970a4e0302b75bbad0bc282fe561fd96` |
| `tests/consulting-prototype-smoke.js` | PARTIALLY VERIFIED | `02d14583dab18011ecc10491fd38d45226f84026` |
| `tests/consulting-smoke.js` | PARTIALLY VERIFIED | `ab36b1097704623ca83989497dd68a62909582bb` |
| `workflows/KNOWLEDGE_MEMORY_HANDOFF_PROTOCOL.md` | PARTIALLY VERIFIED | `a2732fb1bb63509cd606001135486609b0d79661` |
| `workflows/SESSION_OPERATING_LOOP.md` | PARTIALLY VERIFIED | `1e5e4753ac401839409fd3833598b8d0f8849453` |
| `workflows/TASK_WORKFLOW.md` | PARTIALLY VERIFIED | `de3238bc8acdfba0c62a42d9bf63412e9d22f3a3` |

## Appendix B — Limitations

- Inventory scope is the 188 tracked files present in the recursive tree at the recorded tree SHA. It does not include untracked local files, private external drives, connected accounts or inaccessible files.
- Content was inspected in depth for the key application/data/governance assets named above; not every one of the 188 files has received a substantive section-by-section review.
- No live browser execution, external human review, site inspection, full security scan, standards licensing audit, or real customer usability study was performed in this inventory.
- The GitHub commit is unsigned; repository readback proves stored content and commit identity, not a cryptographic signature or human credential.
