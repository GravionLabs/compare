import assert from 'node:assert/strict';
import { test } from 'node:test';
import { isBlank } from '../src/isBlank.mjs';

test('empty text is blank', () => {
  assert.equal(isBlank(''), true);
});

test('text of only whitespace is blank', () => {
  assert.equal(isBlank(' \t\n'), true);
});

test('text with a letter between spaces is not blank', () => {
  assert.equal(isBlank(' a '), false);
});

test('rejects a missing text', () => {
  assert.throws(() => isBlank(undefined), TypeError);
});
