import { test } from 'node:test';
import assert from 'node:assert/strict';
import { isBlank } from '../src/isBlank.mjs';

test('empty text is blank', () => {
  assert.equal(isBlank(''), true);
});

test('whitespace-only text is blank', () => {
  assert.equal(isBlank(' \t\n'), true);
});

test('text with a non-whitespace character is not blank', () => {
  assert.equal(isBlank(' a '), false);
});

test('a non-string is rejected', () => {
  assert.throws(() => isBlank(null), TypeError);
});
