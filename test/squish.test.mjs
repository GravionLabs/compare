import assert from 'node:assert/strict';
import { test } from 'node:test';
import { squish } from '../src/squish.mjs';

test('trims and collapses runs of whitespace into one space', () => {
  assert.equal(squish('  a \t b\n\nc '), 'a b c');
});

test('returns an empty string for an empty text', () => {
  assert.equal(squish(''), '');
});
