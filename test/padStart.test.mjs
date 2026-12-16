import assert from 'node:assert/strict';
import { test } from 'node:test';
import { padStart } from '../src/padStart.mjs';

test('fills the start of a text with the given fill up to the width', () => {
  assert.equal(padStart('7', 3, '0'), '007');
});

test('fills with spaces by default', () => {
  assert.equal(padStart('abc', 6), '   abc');
});

test('returns a text of exactly the width unchanged', () => {
  assert.equal(padStart('abcd', 4, '.'), 'abcd');
});

test('returns a text longer than the width unchanged', () => {
  assert.equal(padStart('abcdef', 3, '.'), 'abcdef');
});
