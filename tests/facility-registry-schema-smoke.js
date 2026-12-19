'use strict';
const assert=require('node:assert/strict');
const schema=require('../docs/consulting/audit-library/facility-registry.schema.v1.json');
assert.equal(schema.$schema,'https://json-schema.org/draft/2020-12/schema');
assert.equal(schema.properties.schemaVersion.const,'1.0');
assert.equal(schema.properties.integrityMode.const,'local-editable-not-tamper-proof');
for(const name of ['organizations','facilities','scopes','productFamilies','products','processes','lines','auditContexts']){
 assert.ok(schema.required.includes(name),name+' must be required');
 assert.equal(schema.properties[name].type,'array',name+' must be an array');
 assert.ok(schema.properties[name].maxItems>0,name+' must have a bounded size');
}
for(const name of ['organization','facility','scope','productFamily','product','process','line','auditContext','changeEvent']){
 assert.ok(schema.$defs[name],name+' schema definition must exist');
}
assert.equal(schema.$defs.facility.allOf[1].properties.organizationId.type,'string');
assert.equal(schema.$defs.auditContext.properties.integrityMode.const,'local-editable-not-tamper-proof');
assert.deepEqual(schema.$defs.auditContext.properties.scopeBasis.enum,['facility-wide','registered-scope']);
assert.ok(schema.$defs.auditContext.required.includes('scopeBasis'),'scope basis must be explicit in every normalized audit context');
assert.equal(schema.$defs.base.properties.reviewStatus.const,'not-reviewed','normalized records cannot claim review acceptance');
assert.ok(schema.required.includes('changeEvents'),'change event history must be part of registry data');
assert.equal(schema.$defs.changeEvent.properties.actorLabel.const,'local-unverified');
assert.equal(schema.$defs.changeEvent.properties.integrityMode.const,'local-editable-not-tamper-proof');
console.log('Facility registry schema smoke tests passed.');
