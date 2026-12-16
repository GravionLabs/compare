import { test } from 'node:test';
import assert from 'node:assert/strict';
import { squish } from '../src/squish.mjs';

test('trims and replaces each whitespace run by one space', () => {
  assert.equal(squish('  a \t b\n\nc '), 'a b c');
});

test('returns the empty text unchanged', () => {
  assert.equal(squish(''), '');
});
