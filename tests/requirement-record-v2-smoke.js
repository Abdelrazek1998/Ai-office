'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const schema = JSON.parse(fs.readFileSync(path.join(root, 'docs/consulting/audit-library/requirement-record.schema.v2.json'), 'utf8'));
const fixture = JSON.parse(fs.readFileSync(path.join(root, 'tests/fixtures/requirement-record-v2.demo.json'), 'utf8'));

assert.equal(schema.$schema, 'https://json-schema.org/draft/2020-12/schema');
assert.equal(schema.properties.schemaVersion.const, '2.0');
for (const key of ['schemaVersion','requirementId','source','locator','sourceVerification','rights','interpretation','applicability','review','publicationStatus']) {
  assert.ok(schema.required.includes(key), 'missing required field: ' + key);
  assert.ok(Object.hasOwn(fixture, key), 'fixture missing required field: ' + key);
}
assert.equal(fixture.publicationStatus, 'demonstration');
assert.equal(fixture.sourceVerification, 'unverified');
assert.equal(fixture.locator.locatorStatus, 'unverified');
assert.equal(fixture.rights.productUseStatus, 'not-assessed');
assert.equal(fixture.interpretation.normativeForce, 'unknown');
assert.equal(fixture.applicability.status, 'not-assessed');
assert.equal(fixture.review.status, 'not-reviewed');
assert.match(fixture.interpretation.originalExplanation, /Demonstration placeholder/);
assert.equal(schema.additionalProperties, false);
assert.equal(schema.$defs.relationship.properties.equivalenceClaim.const, false);
console.log('PASS: Requirement Record v2 structural guardrails and demonstration fixture.');
console.log('LIMIT: This dependency-free smoke test is not a complete JSON Schema validator.');
