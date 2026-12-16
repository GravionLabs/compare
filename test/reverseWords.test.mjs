import assert from 'node:assert/strict';
import { test } from 'node:test';
import { reverseWords } from '../src/reverseWords.mjs';

test('reverses the order of the words and joins them by one space', () => {
  assert.equal(reverseWords('a b  c'), 'c b a');
});

test('returns an empty string for an empty text', () => {
  assert.equal(reverseWords(''), '');
});

test('returns a single word unchanged', () => {
  assert.equal(reverseWords('one'), 'one');
});

test('drops leading and trailing spaces and treats runs of spaces as one separator', () => {
  assert.equal(reverseWords('  hello   big world  '), 'world big hello');
});
