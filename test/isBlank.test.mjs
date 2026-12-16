import { test } from 'node:test';
import assert from 'node:assert/strict';
import { isBlank } from '../src/isBlank.mjs';

test('isBlank is true for an empty string', () => {
  assert.equal(isBlank(''), true);
});

test('isBlank is true for whitespace only', () => {
  assert.equal(isBlank(' \t\n'), true);
});

test('isBlank is false for text with content', () => {
  assert.equal(isBlank(' a '), false);
});
