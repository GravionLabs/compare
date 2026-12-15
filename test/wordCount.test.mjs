import assert from 'node:assert/strict';
import { test } from 'node:test';
import { wordCount } from '../src/wordCount.mjs';

test('counts the words of a text separated by spaces', () => {
  assert.equal(wordCount('one two three'), 3);
});

test('returns 0 for an empty text', () => {
  assert.equal(wordCount(''), 0);
});

test('returns 0 for a text without words', () => {
  assert.equal(wordCount('  ,, -- '), 0);
});

test('counts a word with an apostrophe or a hyphen once', () => {
  assert.equal(wordCount("don't stop"), 2);
  assert.equal(wordCount('a well-known fact'), 3);
});

test('counts letters beyond ASCII', () => {
  assert.equal(wordCount('Grüße aus Köln'), 3);
});

test('counts runs of whitespace and punctuation as separators', () => {
  assert.equal(wordCount('  one,\ttwo\n\nthree!  '), 3);
});
