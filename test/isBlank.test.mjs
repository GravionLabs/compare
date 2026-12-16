import { test } from 'node:test';
import assert from 'node:assert/strict';
import { isBlank } from '../src/isBlank.mjs';

test('empty string is blank', () => {
  assert.equal(isBlank(''), true);
});

test('whitespace only is blank', () => {
  assert.equal(isBlank(' \t\n'), true);
});

test('text with surrounding spaces is not blank', () => {
  assert.equal(isBlank(' a '), false);
});
