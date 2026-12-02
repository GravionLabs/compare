import assert from 'node:assert/strict';
import { test } from 'node:test';
import { truncate } from '../src/truncate.mjs';

test('cuts the text to max - 1 characters and appends an ellipsis', () => {
  assert.equal(truncate('abcdef', 4), 'abc…');
});

test('returns the text unchanged when it is shorter than max', () => {
  assert.equal(truncate('abc', 4), 'abc');
});

test('returns the text unchanged when its length equals max', () => {
  assert.equal(truncate('abcd', 4), 'abcd');
});

test('returns an empty text unchanged', () => {
  assert.equal(truncate('', 3), '');
});

test('returns only the ellipsis when max is 1', () => {
  assert.equal(truncate('abcdef', 1), '…');
});
