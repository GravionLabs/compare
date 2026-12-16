import assert from 'node:assert/strict';
import { test } from 'node:test';
import { isBlank } from '../src/isBlank.mjs';

test('the empty text is blank', () => {
  assert.equal(isBlank(''), true);
});

test('a text of whitespace only is blank', () => {
  assert.equal(isBlank(' \t\n'), true);
});

test('a text with a character between spaces is not blank', () => {
  assert.equal(isBlank(' a '), false);
});

test('a missing text throws', () => {
  assert.throws(() => isBlank(undefined), TypeError);
});
