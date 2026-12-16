import assert from 'node:assert/strict';
import { test } from 'node:test';
import { squish } from '../src/squish.mjs';

test('squishes whitespace', () => {
  assert.equal(squish('  a \t b\n\nc '), 'a b c');
  assert.equal(squish(''), '');
});
