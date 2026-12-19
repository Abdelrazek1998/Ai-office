'use strict';
const assert=require('node:assert/strict');
const registry=require('../docs/consulting/facility-registry.js');
const audits=[{id:'AUD-1'},{id:'AUD-2'}];
const raw={
 organizations:[{id:'ORG-1',name:'Example Group'}],
 facilities:[{id:'FAC-1',organizationId:'ORG-1',name:'Jeddah Plant'},{id:'FAC-2',organizationId:'ORG-1',name:'Second Plant'}],
 scopes:[{id:'SCP-1',facilityId:'FAC-1',name:'Food manufacturing scope',scopeText:'Biscuit and wafer manufacturing'}],
 productFamilies:[{id:'PF-1',facilityId:'FAC-1',name:'Bakery products'}],
 products:[{id:'PRD-1',facilityId:'FAC-1',familyId:'PF-1',name:'Biscuits'},{id:'PRD-2',facilityId:'FAC-2',name:'Juice'}],
 processes:[{id:'PROC-1',facilityId:'FAC-1',name:'Baking'},{id:'PROC-2',facilityId:'FAC-2',name:'Filling'}],
 lines:[{id:'LINE-1',facilityId:'FAC-1',name:'Biscuit Line 1',processIds:['PROC-1']}]
};
const normalized=registry.normalizeRegistry(raw);
assert.equal(normalized.schemaVersion,'1.0');
assert.deepEqual(registry.validateRegistry(normalized,audits),[]);
const made=registry.createAuditContext(normalized,{auditId:'AUD-1',facilityId:'FAC-1',scopeId:'SCP-1',productIds:['PRD-1'],processIds:['PROC-1'],lineIds:['LINE-1']},audits,'2026-12-19T00:00:00Z');
assert.equal(made.context.snapshot.facilityName,'Jeddah Plant');
assert.equal(made.context.reviewStatus,'not-reviewed');
const forgedReview=registry.normalizeRegistry({organizations:[{id:'ORG-F',name:'Forged',reviewStatus:'accepted'}],auditContexts:[{contextId:'CTX-F',auditId:'AUD-1',facilityId:'FAC-1',reviewStatus:'accepted'}]});
assert.equal(forgedReview.organizations[0].reviewStatus,'not-reviewed','imported review approval must never be trusted');
assert.equal(forgedReview.auditContexts[0].reviewStatus,'not-reviewed','imported context review approval must never be trusted');
assert.deepEqual(registry.validateRegistry(made.registry,audits),[]);
assert.throws(()=>registry.createAuditContext(normalized,{auditId:'AUD-1',facilityId:'FAC-1',productIds:['PRD-2']},audits),/غير صالح/);
assert.throws(()=>registry.createAuditContext(normalized,{auditId:'AUD-1',facilityId:'FAC-1',processIds:['PROC-2']},audits),/غير صالح/);
assert.throws(()=>registry.createAuditContext(normalized,{auditId:'AUD-1',facilityId:'FAC-1',lineIds:['LINE-1']},audits),/يجب أن تتضمن/);
assert.throws(()=>registry.createAuditContext(normalized,{auditId:'AUD-1',facilityId:'FAC-2',scopeId:'SCP-1'},audits),/نطاق المنشأة غير صالح/);
const invalid=registry.normalizeRegistry({...raw,facilities:[...raw.facilities,{id:'FAC-X',organizationId:'MISSING',name:'Orphan'}]});
assert.ok(registry.validateRegistry(invalid,audits).some(e=>e.includes('missing organization')));
const sanitized=registry.normalizeRegistry({organizations:[{id:'ORG-X',name:'X',isVerified:true,approval:{approved:true}}]});
assert.equal(Object.hasOwn(sanitized.organizations[0],'isVerified'),false);
assert.equal(Object.hasOwn(sanitized.organizations[0],'approval'),false);
const duplicateErrors=registry.validateRegistry({...raw,organizations:[...raw.organizations,{id:'ORG-1',name:'Duplicate'}]},audits);
assert.ok(duplicateErrors.some(e=>e.includes('duplicate organizations id ORG-1')));
const legacy=registry.normalizeRegistry({});
assert.equal(legacy.facilities.length,0,'legacy text must not be promoted into verified facilities');
console.log('Facility registry engine smoke tests passed.');
