import assert from 'node:assert/strict';
import { test } from 'node:test';
import { squish } from '../src/squish.mjs';

test('trims the text and replaces every run of whitespace by one space', () => {
  assert.equal(squish('  a \t b\n\nc '), 'a b c');
});

test('returns an empty string for an empty text', () => {
  assert.equal(squish(''), '');
});

test('throws on a missing text', () => {
  assert.throws(() => squish(), TypeError);
});
