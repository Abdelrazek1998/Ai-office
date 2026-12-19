'use strict';
const assert = require('node:assert/strict');
const engine = require('../docs/consulting/requirement-engine.js');
const demo = require('./fixtures/requirement-record-v2.demo.json');
const clean = engine.normalizeRecord({...demo, injectedHtml:'<img src=x onerror=alert(1)>', rights:{status:'cleared',productUseStatus:'not-assessed'}});
assert.ok(clean);
assert.equal(clean.injectedHtml, undefined, 'unknown properties must be discarded');
assert.deepEqual(engine.publicationBlockers(clean).filter(x=>x.includes('حقوق')), ['حقوق استخدام المحتوى داخل المنتج غير مثبتة أو غير موثقة']);
assert.equal(engine.validateDraft(demo).valid, false, 'incomplete demo fixture must not validate as a draft');
const draft = engine.normalizeRecord({...demo,requirementId:'REQ-TEST-0001',source:{...demo.source,publisher:'Publisher',documentId:'DOC-1',title:'Test standard',edition:'2025',sourceType:'international-standard',officialUrl:'https://publisher.example/standard'},locator:{clauseIdentifier:'5.1',locatorStatus:'unverified'},interpretation:{...demo.interpretation,originalExplanation:'Original explanation written independently for this test record.'}});
assert.equal(engine.validateDraft(draft).valid, true);
assert.ok(engine.publicationBlockers(draft).length >= 6, 'draft must remain blocked from product publication');
assert.ok(engine.publicationBlockers(draft).some(x => x.includes('الإصدار المحلي')), 'local-only build must never claim formal approval');
const importedApproval = engine.normalizeRecord({
  ...draft,
  sourceVerification:'locator-verified',
  locator:{...draft.locator,locatorStatus:'verified-against-source'},
  rights:{...draft.rights,status:'cleared',productUseStatus:'cleared',aiProcessingStatus:'permitted',licenseIdentifier:'claimed licence',reviewedAt:'2026-12-19T00:00:00Z'},
  interpretation:{...draft.interpretation,status:'human-reviewed'},
  review:{status:'human-reviewed',humanReviewerName:'Unverified name',competenceEvidenceRef:'unverified-ref',reviewedAt:'2026-12-19T00:00:00Z',independenceCheck:'pass'},
  publicationStatus:'approved-for-product'
});
assert.equal(importedApproval.publicationStatus, 'blocked-competence', 'imported approval claims must be downgraded');
assert.equal(importedApproval.sourceVerification, 'unverified', 'imported locator verification must not be trusted');
assert.equal(importedApproval.locator.locatorStatus, 'unverified', 'imported verified clause claim must be downgraded');
assert.equal(importedApproval.rights.status, 'not-assessed', 'imported rights clearance must not be trusted');
assert.equal(importedApproval.rights.productUseStatus, 'not-assessed', 'imported product-use clearance must not be trusted');
assert.equal(importedApproval.interpretation.status, 'draft-original', 'imported human-review claim must be downgraded');
assert.equal(importedApproval.review.status, 'not-reviewed', 'imported reviewer status must not be trusted');
assert.equal(importedApproval.review.humanReviewerName, '', 'imported reviewer identity must not be trusted');
assert.ok(engine.publicationBlockers(importedApproval).length >= 6);
assert.equal(engine.filterRecords([draft],{search:'5.1'}).length,1);
assert.equal(engine.filterRecords([draft],{rights:'cleared'}).length,0);
console.log('PASS: requirement engine sanitization, draft validation, publication gates and filtering.');
