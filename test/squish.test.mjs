import assert from 'node:assert/strict';
import { test } from 'node:test';
import { squish } from '../src/squish.mjs';

test('trims and replaces every inner run of whitespace by one space', () => {
  assert.equal(squish('  a \t b\n\nc '), 'a b c');
});

test('returns the empty text unchanged', () => {
  assert.equal(squish(''), '');
});
