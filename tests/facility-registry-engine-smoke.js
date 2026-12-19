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
const edited=registry.updateEntity(made.registry,'facilities','FAC-1',{name:'Jeddah Main Plant',city:'Jeddah'},audits,'2026-12-19T01:00:00Z','تصحيح الاسم بعد مراجعة سجل الموقع');
assert.equal(edited.facilities[0].name,'Jeddah Main Plant');
assert.equal(edited.auditContexts[0].snapshot.facilityName,'Jeddah Plant','editing a master record must not rewrite a historical context snapshot');
assert.equal(edited.changeEvents.length,1);
assert.equal(edited.changeEvents[0].action,'metadata-updated');
assert.equal(edited.changeEvents[0].actorLabel,'local-session-unverified');
assert.match(edited.changeEvents[0].beforeSnapshot,/Jeddah Plant/);
assert.match(edited.changeEvents[0].afterSnapshot,/Jeddah Main Plant/);
assert.throws(()=>registry.updateEntity(made.registry,'facilities','FAC-1',{name:'Missing rationale'},audits),/سببًا واضحًا/);
assert.throws(()=>registry.updateEntity(edited,'products','PRD-1',{familyId:'PF-OTHER'},audits),/علاقات السجل/);
assert.throws(()=>registry.setEntityStatus(edited,'organizations','ORG-1','inactive',audits),/أوقف المنشآت التابعة/);
assert.throws(()=>registry.setEntityStatus(edited,'processes','PROC-1','inactive',audits),/أزل العملية من الخطوط النشطة/);
const inactiveProduct=registry.setEntityStatus(edited,'products','PRD-1','inactive',audits,'2026-12-19T01:01:00Z','إيقاف المنتج بعد انتهاء اعتماده');
assert.equal(inactiveProduct.products.find(x=>x.id==='PRD-1').status,'inactive');
assert.deepEqual(inactiveProduct.auditContexts[0].productIds,['PRD-1'],'inactivation must preserve historical audit-context references');
const reactivated=registry.setEntityStatus(inactiveProduct,'products','PRD-1','active',audits,'2026-12-19T01:02:00Z','إعادة التفعيل بعد استكمال التحقق الداخلي');
const archived=registry.setEntityStatus(reactivated,'products','PRD-1','archived',audits,'2026-12-19T01:03:00Z','أرشفة المنتج بعد إيقاف استخدامه');
assert.throws(()=>registry.setEntityStatus(archived,'products','PRD-1','active',audits),/لا يمكن إعادة تفعيله/);
const inactiveParentFixture={organizations:[{id:'ORG-P',name:'Parent'}],facilities:[{id:'FAC-P',organizationId:'ORG-P',name:'Inactive facility',status:'inactive'}],productFamilies:[{id:'PF-P',facilityId:'FAC-P',name:'Inactive family',status:'inactive'}],products:[{id:'PRD-P',facilityId:'FAC-P',familyId:'PF-P',name:'Inactive product',status:'inactive'}],processes:[{id:'PROC-P',facilityId:'FAC-P',name:'Inactive process',status:'inactive'}],lines:[{id:'LINE-P',facilityId:'FAC-P',name:'Inactive line',processIds:['PROC-P'],status:'inactive'}]};
const inactiveParent=registry.normalizeRegistry(inactiveParentFixture);
assert.throws(()=>registry.setEntityStatus(inactiveParent,'products','PRD-P','active',audits),/منشأة أو مؤسسة غير نشطة/,'a child product cannot be reactivated under an inactive facility');
const activeFacilityInactiveFamily=registry.normalizeRegistry({...inactiveParentFixture,facilities:[{id:'FAC-P',organizationId:'ORG-P',name:'Active facility'}]});
assert.throws(()=>registry.setEntityStatus(activeFacilityInactiveFamily,'products','PRD-P','active',audits),/عائلة منتجات غير نشطة/,'a product cannot be reactivated under an inactive family');
const activeFacilityInactiveProcess=registry.normalizeRegistry({...inactiveParentFixture,facilities:[{id:'FAC-P',organizationId:'ORG-P',name:'Active facility'}],processes:[{id:'PROC-P',facilityId:'FAC-P',name:'Inactive process',status:'inactive'}]});
assert.throws(()=>registry.setEntityStatus(activeFacilityInactiveProcess,'lines','LINE-P','active',audits),/عملية غير نشطة/,'a line cannot be reactivated while its process is inactive');
assert.ok(archived.changeEvents.length>=4,'metadata and status changes must be recorded with rationale');
const importedLog=registry.normalizeRegistry({...archived,changeEvents:archived.changeEvents.map(x=>({...x,actorLabel:'CEO',origin:'verified',integrityMode:'tamper-proof'}))});
assert.ok(importedLog.changeEvents.every(x=>x.actorLabel==='local-unverified'&&x.origin==='imported-unverified'&&x.integrityMode==='local-editable-not-tamper-proof'),'imported change events must be explicitly untrusted');
const secondContext=registry.createAuditContext(made.registry,{auditId:'AUD-1',facilityId:'FAC-2'},audits,'2026-12-19T01:04:00Z');
assert.equal(secondContext.context.auditId,'AUD-1');
assert.equal(secondContext.context.facilityId,'FAC-2');
assert.equal(secondContext.registry.auditContexts.length,2,'one audit must support multiple explicit facility contexts');
assert.throws(()=>registry.createAuditContext(made.registry,{auditId:'AUD-1',facilityId:'FAC-1',scopeId:'SCP-1',productIds:['PRD-1'],processIds:['PROC-1'],lineIds:['LINE-1']},audits),/مسجل بالفعل/,'an identical duplicate context must be rejected');

assert.throws(()=>registry.createAuditContext(normalized,{auditId:'AUD-1',facilityId:'FAC-1',productIds:['PRD-2']},audits),/غير صالح/);
assert.throws(()=>registry.createAuditContext(normalized,{auditId:'AUD-1',facilityId:'FAC-1',processIds:['PROC-2']},audits),/غير صالح/);
assert.throws(()=>registry.createAuditContext(normalized,{auditId:'AUD-1',facilityId:'FAC-1',lineIds:['LINE-1']},audits),/يجب أن تتضمن/);
assert.throws(()=>registry.createAuditContext(normalized,{auditId:'AUD-1',facilityId:'FAC-2',scopeId:'SCP-1'},audits),/نطاق المنشأة غير صالح/);
const inconsistentImported=registry.normalizeRegistry({organizations:[{id:'ORG-I',name:'Inactive org',status:'inactive'}],facilities:[{id:'FAC-I',organizationId:'ORG-I',name:'Active facility',status:'active'}],productFamilies:[{id:'PF-I',facilityId:'FAC-I',name:'Inactive family',status:'inactive'}],products:[{id:'PRD-I',facilityId:'FAC-I',familyId:'PF-I',name:'Active product',status:'active'}]});
assert.throws(()=>registry.createAuditContext(inconsistentImported,{auditId:'AUD-1',facilityId:'FAC-I'},audits),/أصلحها قبل إنشاء سياق جديد/,'context creation must fail closed on imported relationship inconsistencies');
const invalid=registry.normalizeRegistry({...raw,facilities:[...raw.facilities,{id:'FAC-X',organizationId:'MISSING',name:'Orphan'}]});
assert.ok(registry.validateRegistry(invalid,audits).some(e=>e.includes('missing organization')));
const sanitized=registry.normalizeRegistry({organizations:[{id:'ORG-X',name:'X',isVerified:true,approval:{approved:true}}]});
assert.equal(Object.hasOwn(sanitized.organizations[0],'isVerified'),false);
assert.equal(Object.hasOwn(sanitized.organizations[0],'approval'),false);
const duplicateErrors=registry.validateRegistry({...raw,organizations:[...raw.organizations,{id:'ORG-1',name:'Duplicate'}]},audits);
assert.ok(duplicateErrors.some(e=>e.includes('duplicate organizations id ORG-1')));
const inconsistentErrors=registry.validateRegistry(inconsistentImported,audits);
assert.ok(inconsistentErrors.some(e=>e.includes('active facility FAC-I has inactive organization')),'import validation must detect active facility under inactive organization');
assert.ok(inconsistentErrors.some(e=>e.includes('active product PRD-I has inactive product family')),'import validation must detect active product under inactive family');
const legacy=registry.normalizeRegistry({});
assert.equal(legacy.facilities.length,0,'legacy text must not be promoted into verified facilities');
console.log('Facility registry engine smoke tests passed.');
