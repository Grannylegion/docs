import { test } from 'node:test';
import assert from 'node:assert/strict';
import { isExportAuthorized } from '../src/utils/exportAuth.ts';
const example = 'a'.repeat(32);
test('reject unset, placeholder, too short or missing secrets', () => {
  assert.equal(isExportAuthorized(undefined, example), false);
  assert.equal(isExportAuthorized('password', 'password'), false);
  assert.equal(isExportAuthorized(example, undefined), false);
});
test('allow exact match only, reject mismatched length and arrays', () => {
  assert.equal(isExportAuthorized(example, example), true);
  assert.equal(isExportAuthorized(example, 'b'.repeat(32)), false);
  assert.equal(isExportAuthorized(example, 'a'), false);
  assert.equal(isExportAuthorized(example, [example]), false);
});
