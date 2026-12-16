import assert from 'node:assert/strict';
import { test } from 'node:test';
import { isBlank } from '../src/isBlank.mjs';

test('an empty text is blank', () => {
  assert.equal(isBlank(''), true);
});

test('a text of only whitespace is blank', () => {
  assert.equal(isBlank(' \t\n'), true);
});

test('a text with a non-whitespace character is not blank', () => {
  assert.equal(isBlank(' a '), false);
});

test('a missing text is rejected', () => {
  assert.throws(() => isBlank(undefined), TypeError);
});
