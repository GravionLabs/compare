import assert from 'node:assert/strict';
import { test } from 'node:test';
import { wordWrap } from '../src/wordWrap.mjs';

test('breaks the text at spaces into lines of at most width characters', () => {
  assert.equal(wordWrap('the quick brown fox', 10), 'the quick\nbrown fox');
});

test('keeps a word longer than width alone on its line, uncut', () => {
  assert.equal(wordWrap('a supercalifragilistic b', 5), 'a\nsupercalifragilistic\nb');
});

test('keeps existing line breaks and wraps each paragraph on its own', () => {
  assert.equal(
    wordWrap('the quick brown\nfox jumps over', 10),
    'the quick\nbrown\nfox jumps\nover',
  );
});

test('counts a run of spaces as one space and leaves no line starting or ending with a space', () => {
  assert.equal(wordWrap('  the   quick  brown ', 10), 'the quick\nbrown');
});

test('throws a RangeError when width is below 1', () => {
  assert.throws(() => wordWrap('the quick', 0), RangeError);
  assert.throws(() => wordWrap('the quick', -3), RangeError);
});
