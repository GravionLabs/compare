import { test } from 'node:test';
import assert from 'node:assert/strict';
import { squish } from '../src/squish.mjs';

test('trims and replaces inner whitespace runs with one space', () => {
  assert.equal(squish('  a \t b\n\nc '), 'a b c');
});

test('empty text stays empty', () => {
  assert.equal(squish(''), '');
});
