// Canonical facility applicability linkage regression; run through consulting-quality.yml.
'use strict';
const assert=require('node:assert/strict');
const life=require('../docs/consulting/requirement-lifecycle.js');
const registryEngine=require('../docs/consulting/facility-registry.js');
const requirementEngine=require('../docs/consulting/requirement-engine.js');
const fixture=require('./fixtures/requirement-record-v2.demo.json');
const audit={id:'AUD-CANON-1'};
const registry=registryEngine.normalizeRegistry({
 organizations:[{id:'ORG-1',name:'Example Organization'}],
 facilities:[{id:'FAC-1',organizationId:'ORG-1',name:'Main Facility'},{id:'FAC-2',organizationId:'ORG-1',name:'Other Facility'}],
 scopes:[{id:'SCP-1',facilityId:'FAC-1',name:'Manufacturing Scope'}],
 productFamilies:[{id:'PF-1',facilityId:'FAC-1',name:'Bakery Products'}],
 products:[{id:'PRD-1',facilityId:'FAC-1',familyId:'PF-1',name:'Biscuits'},{id:'PRD-2',facilityId:'FAC-2',name:'Juice'}],
 processes:[{id:'PROC-1',facilityId:'FAC-1',name:'Baking'}],
 lines:[{id:'LINE-1',facilityId:'FAC-1',name:'Line 1',processIds:['PROC-1']}]
});
const made=registryEngine.createAuditContext(registry,{auditId:audit.id,facilityId:'FAC-1',scopeId:'SCP-1',productIds:['PRD-1'],processIds:['PROC-1'],lineIds:['LINE-1']},[audit],'2026-12-19T02:00:00Z');
const requirement=requirementEngine.normalizeRecord({...fixture,requirementId:'REQ-1'});
const bundle=life.normalizeBundle({},[requirement],[audit],requirementEngine,'2026-12-19T02:00:00Z');
const revisionId=bundle.requirementRevisions[0].revisionId;
const input={revisionId,auditContextId:made.context.contextId,auditId:audit.id,facilityId:'FAC-1',scopeId:'SCP-1',productId:'PRD-1',processId:'PROC-1',lineId:'LINE-1',status:'in-scope',rationale:'The selected process and product are present in the facility scope.'};
const result=life.recordApplicability(bundle,input,'2026-12-19T02:01:00Z',made.registry,[audit]);
assert.equal(result.decision.facilityRef,'FAC-1');
assert.equal(result.decision.facilityId,'FAC-1');
assert.equal(result.decision.auditContextId,made.context.contextId);
assert.equal(result.decision.entitySnapshot.facilityName,'Main Facility');
assert.equal(result.decision.entitySnapshot.productName,'Biscuits');
assert.equal(result.decision.reviewStatus,'not-reviewed');
assert.equal(result.decision.scopeBasis,'registered-scope');
assert.equal(result.decision.entitySnapshot.scopeBasis,'registered-scope');
const facilityWide=registryEngine.createAuditContext(made.registry,{auditId:audit.id,facilityId:'FAC-2',productIds:['PRD-2']},[audit],'2026-12-19T02:02:30Z');
assert.equal(facilityWide.context.scopeBasis,'facility-wide');
assert.equal(facilityWide.registry.auditContexts.length,2,'a single audit can hold multiple explicit facility contexts');
const facilityWideDecision=life.recordApplicability(bundle,{...input,auditContextId:facilityWide.context.contextId,facilityId:'FAC-2',scopeId:'',productId:'PRD-2',processId:'',lineId:'',rationale:'Facility-wide applicability basis; no narrower scope was selected.'},'2026-12-19T02:03:00Z',facilityWide.registry,[audit]);
assert.equal(facilityWideDecision.decision.scopeBasis,'facility-wide');
assert.equal(facilityWideDecision.decision.entitySnapshot.scopeBasis,'facility-wide');
const inactiveHistoricalRegistry={...made.registry,products:made.registry.products.map(p=>p.id==='PRD-1'?{...p,status:'inactive'}:p)};
assert.deepEqual(life.validateBundle(result.bundle,[audit],inactiveHistoricalRegistry),[],'historical decisions must remain valid when a referenced entity is later inactivated');

assert.deepEqual(life.validateBundle(result.bundle,[audit],made.registry),[]);
assert.throws(()=>life.recordApplicability(bundle,{...input,facilityId:'FAC-2'},'2026-12-19T02:01:00Z',made.registry,[audit]),/لا تطابق سياق المراجعة/);
assert.throws(()=>life.recordApplicability(bundle,{...input,productId:'PRD-2'},'2026-12-19T02:01:00Z',made.registry,[audit]),/غير صالح أو لا يتبع المنشأة المحددة/);
assert.throws(()=>life.recordApplicability(bundle,{...input,auditId:'AUD-OTHER'},'2026-12-19T02:01:00Z',made.registry,[audit]),/لا يطابق المراجعة المحددة/);
assert.throws(()=>life.recordApplicability(bundle,{...input,scopeId:''},'2026-12-19T02:01:00Z',made.registry,[audit]),/النطاق لا يطابق/);
const inactiveOwnerRegistry={...made.registry,organizations:made.registry.organizations.map(o=>({...o,status:'inactive'}))};
assert.throws(()=>life.recordApplicability(bundle,input,'2026-12-19T02:01:00Z',inactiveOwnerRegistry,[audit]),/المؤسسة المالكة/,'applicability must reject an active facility whose owner is inactive');
const inactiveFamilyRegistry={...made.registry,productFamilies:[{id:'PF-1',facilityId:'FAC-1',name:'Inactive family',status:'inactive'}]};
assert.throws(()=>life.recordApplicability(bundle,input,'2026-12-19T02:01:00Z',inactiveFamilyRegistry,[audit]),/عائلة المنتجات/,'applicability must reject a product whose family is inactive');
const tampered={...result.bundle,applicabilityDecisions:result.bundle.applicabilityDecisions.map(d=>({...d,productId:'PRD-2'}))};
assert.ok(life.validateBundle(tampered,[audit],made.registry).some(e=>e.includes('invalid applicability productId')));
const normalized=life.normalizeBundle(result.bundle,[],[audit],requirementEngine,'2026-12-19T02:02:00Z',made.registry);
assert.equal(normalized.applicabilityDecisions[0].facilityId,'FAC-1');
assert.equal(normalized.applicabilityDecisions[0].entitySnapshot.facilityName,'Main Facility');
// UI regression: restore the selected audit before deriving its facility contexts.
const fs=require('node:fs');
const appSource=fs.readFileSync(require.resolve('../docs/consulting/app.js'),'utf8');
const auditRenderStart=appSource.indexOf('function renderRequirementLifecycle(){');
const auditSelectBuild=appSource.indexOf('auditSel.innerHTML=',auditRenderStart);
const auditRestore=appSource.indexOf('auditSel.value=oldAudit;',auditSelectBuild);
const contextFilter=appSource.indexOf('filter(c=>c.auditId===auditSel.value)',auditSelectBuild);
assert.ok(auditSelectBuild>=0&&auditRestore>auditSelectBuild&&contextFilter>auditRestore,'selected audit must be restored before resolving its facility contexts');
console.log('Canonical applicability linkage smoke tests passed.');
