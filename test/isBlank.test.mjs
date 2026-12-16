import { test } from 'node:test';
import assert from 'node:assert/strict';
import { isBlank } from '../src/isBlank.mjs';

test('isBlank', () => {
  assert.equal(isBlank(''), true);
  assert.equal(isBlank(' \t\n'), true);
  assert.equal(isBlank(' a '), false);
});
