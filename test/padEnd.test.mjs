import assert from 'node:assert/strict';
import { test } from 'node:test';
import { padEnd } from '../src/padEnd.mjs';

test('fills the end of a text with spaces up to the width', () => {
  assert.equal(padEnd('abc', 6), 'abc   ');
});

test('fills with the given one-character fill', () => {
  assert.equal(padEnd('7', 3, '0'), '700');
});

test('returns a text of exactly the width unchanged', () => {
  assert.equal(padEnd('abcd', 4, '.'), 'abcd');
});

test('returns a text longer than the width unchanged', () => {
  assert.equal(padEnd('abcdef', 3, '.'), 'abcdef');
});

test('returns an empty text filled to the width', () => {
  assert.equal(padEnd('', 3, '-'), '---');
});

test('returns a width of 0 with an empty text unchanged', () => {
  assert.equal(padEnd('', 0), '');
});

test('counts an emoji as one character', () => {
  assert.equal(padEnd('🎉', 3, '.'), '🎉..');
});

test('counts a multi-code-point emoji as one character', () => {
  assert.equal(padEnd('👍🏽', 2, '.'), '👍🏽.');
  assert.equal(padEnd('👨‍👩‍👧', 2, '.'), '👨‍👩‍👧.');
});

test('counts a letter with a combining accent as one character', () => {
  assert.equal(padEnd('é', 3, '.'), 'é..');
});

test('accepts a multi-code-point emoji as the fill', () => {
  assert.equal(padEnd('a', 3, '👍🏽'), 'a👍🏽👍🏽');
});

test('throws a RangeError for a fill of two characters', () => {
  assert.throws(() => padEnd('a', 3, '..'), RangeError);
});

test('throws a RangeError for an empty fill', () => {
  assert.throws(() => padEnd('a', 3, ''), RangeError);
});

test('throws a RangeError for a fill of two emoji', () => {
  assert.throws(() => padEnd('a', 3, '🎉🎉'), RangeError);
});

test('throws a RangeError for a fill that is not one character even when no padding is needed', () => {
  assert.throws(() => padEnd('abcd', 2, '..'), RangeError);
});

test('throws a RangeError for a regional-indicator fill whose repeats merge into one character', () => {
  assert.throws(() => padEnd('a', 3, '\u{1F1E9}'), RangeError);
});

test('throws a RangeError for a regional-indicator fill that merges with a regional-indicator text', () => {
  assert.throws(() => padEnd('\u{1F1E9}', 3, '\u{1F1EA}'), RangeError);
});

test('throws a RangeError for a combining-mark fill that joins the text', () => {
  assert.throws(() => padEnd('a', 3, '́'), RangeError);
});
