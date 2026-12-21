import assert from 'node:assert/strict';
import { test } from 'node:test';
import { isBlank } from '../src/isBlank.mjs';

test('returns true for an empty text', () => {
  assert.equal(isBlank(''), true);
});

test('returns true for a text of only whitespace', () => {
  assert.equal(isBlank(' \t\n'), true);
});

test('returns false for a text with a non-whitespace character', () => {
  assert.equal(isBlank(' a '), false);
});
