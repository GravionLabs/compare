import { test } from 'node:test';
import assert from 'node:assert/strict';
import { formatList } from '../src/formatList.mjs';

test('joins three items with commas and "and"', () => {
  assert.equal(formatList(['a', 'b', 'c']), 'a, b and c');
});

test('joins two items with the given conjunction', () => {
  assert.equal(formatList(['a', 'b'], 'or'), 'a or b');
});

test('returns one item as it is', () => {
  assert.equal(formatList(['a']), 'a');
});

test('returns an empty string for an empty list', () => {
  assert.equal(formatList([]), '');
});

test('skips empty and whitespace-only items', () => {
  assert.equal(formatList(['a', ' ', 'b']), 'a and b');
  assert.equal(formatList(['', 'a', '\t\n', 'b']), 'a and b');
  assert.equal(formatList(['', '  ']), '');
});

test('throws when items is missing', () => {
  assert.throws(() => formatList(), TypeError);
});
