import assert from 'node:assert/strict';
import { test } from 'node:test';
import { squish } from '../src/squish.mjs';

test('trims the text and replaces every run of whitespace inside it by one space', () => {
  assert.equal(squish('  a \t b\n\nc '), 'a b c');
});

test('returns an empty string for an empty text', () => {
  assert.equal(squish(''), '');
});

test('returns an empty string for a text of whitespace only', () => {
  assert.equal(squish(' \t\n '), '');
});
