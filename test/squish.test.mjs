import { test } from 'node:test';
import assert from 'node:assert/strict';
import { squish } from '../src/squish.mjs';

test('trims and collapses runs of whitespace', () => {
  assert.equal(squish('  a \t b\n\nc '), 'a b c');
});

test('keeps the empty text empty', () => {
  assert.equal(squish(''), '');
});
